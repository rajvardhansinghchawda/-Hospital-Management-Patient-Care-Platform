"""
Reception Portal Views
Role required: reception
Hospital isolation: all queries scoped to request.user.hospital
"""
from django.db import transaction
from django.db.models import F
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import ExpressionWrapper, FloatField
from django.db.models.functions import ACos, Cos, Radians, Sin

from accounts.permissions import IsReception
from hospitals.models import Hospital, Bed, ActivityLog, Transfer
from hospitals.serializers import HospitalSerializer, BedSerializer, ActivityLogSerializer
from .models import Patient, PatientHistory
from .serializers import PatientSerializer, PatientHistorySerializer


def _get_hospital_scoped(request, pk):
    try:
        hospital = Hospital.objects.get(pk=pk, is_active=True)
    except Hospital.DoesNotExist:
        return None, Response({'detail': 'Hospital not found.'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.user.hospital_id != hospital.id:
        return None, Response({'detail': 'Forbidden.'}, status=status.HTTP_403_FORBIDDEN)
    
    return hospital, None


class ReceptionStateView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    def get(self, request, pk):
        hospital, err = _get_hospital_scoped(request, pk)
        if err:
            return err
        
        patients = Patient.objects.filter(hospital=hospital).prefetch_related('history')
        beds = Bed.objects.filter(hospital=hospital)
        activity = ActivityLog.objects.filter(hospital=hospital)[:20]
        
        # Group beds by ward type
        beds_by_ward = {
             'general': BedSerializer(beds.filter(ward_type='general'), many=True).data,
             'icu': BedSerializer(beds.filter(ward_type='icu'), many=True).data,
             'emergency': BedSerializer(beds.filter(ward_type='emergency'), many=True).data,
        }

        return Response({
            'hospital': {
                'id': hospital.id,
                'name': hospital.name
            },
            'patients': PatientSerializer(patients, many=True).data,
            'beds': beds_by_ward,
            'activity': ActivityLogSerializer(activity, many=True).data
        })


class PatientAdmitView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    @transaction.atomic
    def post(self, request):
        hospital = request.user.hospital
        if not hospital:
            return Response({'detail': 'User not associated with a hospital.'}, status=status.HTTP_400_BAD_REQUEST)

        data = request.data
        name = data.get('name')
        age = data.get('age')
        condition = data.get('condition')
        ward_type = data.get('wardType')
        bed_id = data.get('bedId')

        # Find a bed if not provided
        if not bed_id:
            bed = Bed.objects.filter(hospital=hospital, ward_type=ward_type, is_occupied=False).first()
            if not bed:
                return Response({'detail': f'No available beds in {ward_type} ward.'}, status=status.HTTP_400_BAD_REQUEST)
        else:
            try:
                bed = Bed.objects.get(pk=bed_id, hospital=hospital, is_occupied=False)
            except Bed.DoesNotExist:
                return Response({'detail': 'Selected bed is unavailable.'}, status=status.HTTP_400_BAD_REQUEST)

        # Create Patient
        patient = Patient.objects.create(
            hospital=hospital,
            name=name,
            age=age,
            condition=condition,
            bed=bed,
            ward=bed.get_ward_type_display(),
            status='admitted'
        )

        # Occupy Bed
        bed.is_occupied = True
        bed.occupied_by = patient
        bed.save()

        # Initial History
        PatientHistory.objects.create(
            patient=patient,
            note=f"Admitted to {bed.get_ward_type_display()} ward, Bed {bed.bed_number}.",
            recorded_by=request.user
        )

        # Activity Log
        ActivityLog.objects.create(
            hospital=hospital,
            action='ADMIT',
            patient_name=patient.name,
            description=f"Patient {patient.name} admitted to {ward_type}."
        )

        return Response({
            'patient': PatientSerializer(patient).data,
            'bed': BedSerializer(bed).data
        }, status=status.HTTP_201_CREATED)


class PatientConditionUpdateView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    def put(self, request, pk):
        try:
            patient = Patient.objects.get(pk=pk, hospital=request.user.hospital)
        except Patient.DoesNotExist:
            return Response({'detail': 'Patient not found.'}, status=status.HTTP_404_NOT_FOUND)

        new_condition = request.data.get('condition')
        note = request.data.get('note', f"Condition updated to {new_condition}.")

        patient.condition = new_condition
        patient.save()

        PatientHistory.objects.create(
            patient=patient,
            note=note,
            recorded_by=request.user
        )

        return Response(PatientSerializer(patient).data)


class PatientDischargeView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    @transaction.atomic
    def post(self, request, pk):
        try:
            patient = Patient.objects.select_related('hospital', 'bed').get(pk=pk, hospital=request.user.hospital)
        except Patient.DoesNotExist:
            return Response({'detail': 'Patient not found.'}, status=status.HTTP_404_NOT_FOUND)

        if patient.status == 'discharged':
            return Response({'detail': 'Patient already discharged.'}, status=status.HTTP_400_BAD_REQUEST)

        bed = patient.bed
        hospital = patient.hospital

        # Update Patient
        patient.status = 'discharged'
        patient.discharged_at = timezone.now()
        patient.bed = None
        patient.save()

        # Free Bed
        if bed:
            bed.is_occupied = False
            bed.occupied_by = None
            bed.save()

        # History
        PatientHistory.objects.create(
            patient=patient,
            note="Patient discharged.",
            recorded_by=request.user
        )

        # Activity Log
        ActivityLog.objects.create(
            hospital=hospital,
            action='DISCHARGE',
            patient_name=patient.name,
            description=f"Patient {patient.name} discharged."
        )

        return Response({
            'patient': PatientSerializer(patient).data,
            'bed': BedSerializer(bed).data if bed else None
        })


class NearbyHospitalsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        user_lat = float(request.query_params.get('lat', 28.6139))
        user_lon = float(request.query_params.get('lng', 77.2090))
        ward_type = request.query_params.get('wardType', 'general')
        radius = float(request.query_params.get('radius', 50)) # km

        # Haversine Formula in Django ORM
        # distance = 6371 * acos(cos(radians(user_lat)) * cos(radians(latitude)) * cos(radians(longitude) - radians(user_lon)) + sin(radians(user_lat)) * sin(radians(latitude)))
        
        hospitals = Hospital.objects.filter(is_verified=True, is_active=True)
        if request.user.is_authenticated and getattr(request.user, 'hospital_id', None):
            hospitals = hospitals.exclude(id=request.user.hospital_id)

        # Annotate with distance safely (will be None if coordinates are missing)
        hospitals = hospitals.annotate(
            distance=ExpressionWrapper(
                6371 * ACos(
                    Cos(Radians(user_lat)) * Cos(Radians(F('latitude'))) *
                    Cos(Radians(F('longitude')) - Radians(user_lon)) +
                    Sin(Radians(user_lat)) * Sin(Radians(F('latitude')))
                ),
                output_field=FloatField()
            )
        )

        results = []
        for h in hospitals:
            icu_total = h.capacity_icu
            icu_occ = Bed.objects.filter(hospital=h, ward_type='icu', is_occupied=True).count()
            icu_avail = max(0, icu_total - icu_occ)

            general_total = h.capacity_general
            general_occ = Bed.objects.filter(hospital=h, ward_type='general', is_occupied=True).count()
            general_avail = max(0, general_total - general_occ)

            results.append({
                'id': h.id,
                'name': h.name,
                'dist': round(h.distance, 1) if getattr(h, 'distance', None) is not None else 0,
                'icu': icu_avail,
                'icuTotal': icu_total,
                'general': general_avail,
                'generalTotal': general_total,
                'ventilator': True,
                'category': 'private',
                'location': h.address or 'Local Facility',
                'treatments': ['Emergency', 'General Ward', 'ICU Care'],
                'image': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80',
                'phone': h.phone
            })
        
        return Response(sorted(results, key=lambda x: x['dist']))


class TransferRequestView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    @transaction.atomic
    def post(self, request):
        patient_id = request.data.get('patientId')
        to_hospital_id = request.data.get('toHospitalId')
        ward_type = request.data.get('wardType', 'general')
        reason = request.data.get('reason', '')

        try:
            patient = Patient.objects.select_related('bed').get(pk=patient_id, hospital=request.user.hospital)
        except Patient.DoesNotExist:
            return Response({'detail': 'Patient not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        try:
            to_hospital = Hospital.objects.get(pk=to_hospital_id, is_active=True)
        except Hospital.DoesNotExist:
            return Response({'detail': 'Target hospital not found.'}, status=status.HTTP_404_NOT_FOUND)

        # Release current bed
        bed = patient.bed
        if bed:
            bed.is_occupied = False
            bed.occupied_by = None
            bed.save()
        
        patient.ward = "OUTGOING"
        patient.bed = None
        patient.status = 'admitted'   # still admitted until accepted
        patient.save()

        # Create Transfer record
        transfer = Transfer.objects.create(
            patient=patient,
            from_hospital=request.user.hospital,
            to_hospital=to_hospital,
            ward_type=ward_type,
            reason=reason,
            status='pending'
        )

        # Activity Log at origin hospital
        ActivityLog.objects.create(
            hospital=request.user.hospital,
            action='TRANSFER',
            patient_name=patient.name,
            description=f"Transfer request for {patient.name} to {to_hospital.name} — {ward_type.upper()} bed requested."
        )

        return Response({
            'detail': 'Transfer request sent to target hospital.',
            'transferId': transfer.id
        }, status=status.HTTP_201_CREATED)


# ──────────────────────────────────────────────────────────────────────────────
# GET /api/transfers/incoming/  — list all pending transfers TO my hospital
# ──────────────────────────────────────────────────────────────────────────────
class TransferIncomingView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    def get(self, request):
        hospital = request.user.hospital
        transfers = Transfer.objects.filter(
            to_hospital=hospital,
            status='pending'
        ).select_related('patient', 'from_hospital')

        data = [{
            'id': t.id,
            'patientId': t.patient.id,
            'patientName': t.patient.name,
            'patientAge': t.patient.age,
            'patientCondition': t.patient.condition,
            'fromHospital': t.from_hospital.name,
            'fromHospitalId': t.from_hospital.id,
            'wardType': t.ward_type,
            'reason': t.reason,
            'requestedAt': t.created_at.isoformat(),
        } for t in transfers]

        return Response(data)


# ──────────────────────────────────────────────────────────────────────────────
# POST /api/transfers/<pk>/accept/  — accept an incoming transfer
# ──────────────────────────────────────────────────────────────────────────────
class TransferAcceptView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    @transaction.atomic
    def post(self, request, pk):
        try:
            transfer = Transfer.objects.select_related('patient', 'from_hospital', 'to_hospital').get(
                pk=pk, to_hospital=request.user.hospital, status='pending'
            )
        except Transfer.DoesNotExist:
            return Response({'detail': 'Transfer not found or already handled.'}, status=status.HTTP_404_NOT_FOUND)

        patient = transfer.patient
        hospital = transfer.to_hospital
        ward_type = transfer.ward_type

        # Find an available bed in the requested ward at THIS hospital
        available_bed = Bed.objects.filter(
            hospital=hospital,
            ward_type=ward_type,
            is_occupied=False
        ).first()

        if not available_bed:
            return Response(
                {'detail': f'No available {ward_type} beds in this hospital. Cannot accept transfer.'},
                status=status.HTTP_409_CONFLICT
            )

        # Assign bed and move patient to this hospital
        available_bed.is_occupied = True
        available_bed.occupied_by = patient
        available_bed.save()

        patient.hospital = hospital
        patient.bed = available_bed
        patient.ward = ward_type
        patient.status = 'admitted'
        patient.save()

        # Mark transfer as accepted
        transfer.status = 'accepted'
        transfer.save()

        # Log at receiving hospital
        ActivityLog.objects.create(
            hospital=hospital,
            action='ADMIT',
            patient_name=patient.name,
            description=f"Transfer accepted: {patient.name} from {transfer.from_hospital.name} assigned to {ward_type.upper()} bed {available_bed.bed_number}."
        )

        # Log at sending hospital
        ActivityLog.objects.create(
            hospital=transfer.from_hospital,
            action='TRANSFER',
            patient_name=patient.name,
            description=f"Transfer of {patient.name} to {hospital.name} was accepted."
        )

        return Response({
            'detail': 'Transfer accepted. Patient admitted to this hospital.',
            'bed': available_bed.bed_number,
        }, status=status.HTTP_200_OK)


# ──────────────────────────────────────────────────────────────────────────────
# POST /api/transfers/<pk>/reject/  — reject an incoming transfer
# ──────────────────────────────────────────────────────────────────────────────
class TransferRejectView(APIView):
    permission_classes = [IsAuthenticated, IsReception]

    @transaction.atomic
    def post(self, request, pk):
        try:
            transfer = Transfer.objects.select_related('patient', 'from_hospital', 'to_hospital').get(
                pk=pk, to_hospital=request.user.hospital, status='pending'
            )
        except Transfer.DoesNotExist:
            return Response({'detail': 'Transfer not found or already handled.'}, status=status.HTTP_404_NOT_FOUND)

        transfer.status = 'rejected'
        transfer.save()

        # Log at receiving hospital
        ActivityLog.objects.create(
            hospital=request.user.hospital,
            action='TRANSFER',
            patient_name=transfer.patient.name,
            description=f"Transfer rejected: {transfer.patient.name} from {transfer.from_hospital.name} — no capacity."
        )

        # Log at sending hospital so they know
        ActivityLog.objects.create(
            hospital=transfer.from_hospital,
            action='TRANSFER',
            patient_name=transfer.patient.name,
            description=f"Transfer of {transfer.patient.name} was rejected by {request.user.hospital.name}."
        )

        return Response({'detail': 'Transfer rejected.'}, status=status.HTTP_200_OK)

