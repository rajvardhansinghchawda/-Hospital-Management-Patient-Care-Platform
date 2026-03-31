"""
Admin Portal Views + Supervisor Portal Views
"""
import math
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsAdmin, IsSupervisor, IsHospitalStaff
from hospitals.models import Hospital, Bed, Alert, Correction
from hospitals.serializers import (
    HospitalSerializer, AlertSerializer, CorrectionSerializer,
)
from patients.models import Patient

User = get_user_model()


def _get_hospital_scoped(request, pk, active_only=True):
    """Return (hospital, None) or (None, error_response)."""
    qs = Hospital.objects.filter(pk=pk)
    if active_only:
        qs = qs.filter(is_active=True)
    try:
        hospital = qs.get()
    except Hospital.DoesNotExist:
        return None, Response({'detail': 'Hospital not found.'}, status=status.HTTP_404_NOT_FOUND)
    if request.user.hospital_id != hospital.id:
        return None, Response({'detail': 'Forbidden.'}, status=status.HTTP_403_FORBIDDEN)
    return hospital, None


# ──────────────────────────────────────────────────────────────────────────────
# Admin: GET /api/analytics/hospital/<pk>
# ──────────────────────────────────────────────────────────────────────────────

class HospitalAnalyticsView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def get(self, request, pk):
        hospital, err = _get_hospital_scoped(request, pk)
        if err:
            return err

        today = timezone.now().date()
        days = [today - timedelta(days=i) for i in range(6, -1, -1)]  # oldest→newest

        from django.db.models import Q

        # 1 – Admissions per day
        admissions = [
            Patient.objects.filter(hospital=hospital, admitted_at__date=day).count()
            for day in days
        ]

        # 2 – Bed utilisation per ward type per day
        utilisation = []
        for day in days:
            row = {}
            for ward in ('general', 'icu', 'emergency'):
                total = Bed.objects.filter(hospital=hospital, ward_type=ward).count()
                # Count patients who were admitted on or before this day
                # AND were either not yet discharged OR discharged after this day
                occupied = Patient.objects.filter(
                    hospital=hospital,
                    bed__ward_type=ward,
                    admitted_at__date__lte=day,
                ).filter(
                    Q(status='admitted') | Q(discharged_at__date__gt=day)
                ).count()
                row[ward] = round((occupied / total * 100) if total else 0, 1)
            utilisation.append(row)

        # 3 – Live resource split (currently admitted patients by ward)
        resource_split = {
            ward: Patient.objects.filter(
                hospital=hospital, status='admitted', bed__ward_type=ward
            ).count()
            for ward in ('general', 'icu', 'emergency')
        }

        return Response({
            'admissions': admissions,
            'utilisation': utilisation,
            'resourceSplit': resource_split,
        })


# ──────────────────────────────────────────────────────────────────────────────
# Admin: GET /api/hospitals/<pk>/staff
# ──────────────────────────────────────────────────────────────────────────────

class HospitalStaffView(APIView):
    permission_classes = [IsAuthenticated, IsHospitalStaff]

    def get(self, request, pk):
        hospital, err = _get_hospital_scoped(request, pk)
        if err:
            return err

        staff = User.objects.filter(hospital=hospital).exclude(role='patient').values(
            'id', 'first_name', 'last_name', 'username', 'email', 'role', 'date_joined', 'is_active'
        )
        data = [
            {
                'id': u['id'],
                'name': (f"{u['first_name']} {u['last_name']}".strip()) or u['username'],
                'email': u['email'],
                'role': u['role'],
                'joined': u['date_joined'].isoformat(),
                'is_active': u['is_active'],
            }
            for u in staff
        ]
        return Response(data)


# ──────────────────────────────────────────────────────────────────────────────
# Admin: DELETE /api/staff/<pk>
# ──────────────────────────────────────────────────────────────────────────────

class StaffDeleteView(APIView):
    permission_classes = [IsAuthenticated, IsHospitalStaff]

    def delete(self, request, pk):
        try:
            target = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        if target.hospital_id != request.user.hospital_id:
            return Response({'detail': 'Forbidden.'}, status=status.HTTP_403_FORBIDDEN)
        target.hospital = None
        target.is_active = False
        target.save(update_fields=['hospital', 'is_active'])
        return Response(status=status.HTTP_204_NO_CONTENT)


# ──────────────────────────────────────────────────────────────────────────────
# Admin: PUT /api/hospitals/<pk>/settings
# ──────────────────────────────────────────────────────────────────────────────

class HospitalSettingsView(APIView):
    permission_classes = [IsAuthenticated, IsAdmin]

    def put(self, request, pk):
        hospital, err = _get_hospital_scoped(request, pk)
        if err:
            return err

        data = request.data
        errors = {}
        field_map = {
            'capacityGeneral': 'capacity_general',
            'capacityIcu': 'capacity_icu',
            'capacityEmergency': 'capacity_emergency',
        }
        for api_key, model_field in field_map.items():
            if api_key in data:
                val = data[api_key]
                if not isinstance(val, int) or val < 0:
                    errors[api_key] = 'Must be a non-negative integer.'
                else:
                    setattr(hospital, model_field, val)

        if 'aiThreshold' in data:
            try:
                val = float(data['aiThreshold'])
                if not (0.0 <= val <= 1.0):
                    raise ValueError
                hospital.ai_threshold = val
            except (ValueError, TypeError):
                errors['aiThreshold'] = 'Must be a float between 0.0 and 1.0.'

        if errors:
            return Response(errors, status=status.HTTP_400_BAD_REQUEST)

        hospital.save()
        return Response(HospitalSerializer(hospital).data)


# ──────────────────────────────────────────────────────────────────────────────
# Supervisor: GET /api/alerts/hospital/<pk>
# ──────────────────────────────────────────────────────────────────────────────

class HospitalAlertsView(APIView):
    permission_classes = [IsAuthenticated, IsSupervisor]

    def get(self, request, pk):
        hospital, err = _get_hospital_scoped(request, pk)
        if err:
            return err

        alerts = Alert.objects.filter(hospital=hospital)
        page_size = int(request.query_params.get('page_size', 20))
        page = int(request.query_params.get('page', 1))
        start, end = (page - 1) * page_size, page * page_size
        return Response({
            'count': alerts.count(),
            'page': page,
            'results': AlertSerializer(alerts[start:end], many=True).data,
        })


# ──────────────────────────────────────────────────────────────────────────────
# Supervisor: POST /api/corrections
# ──────────────────────────────────────────────────────────────────────────────

class CorrectionCreateView(APIView):
    permission_classes = [IsAuthenticated, IsSupervisor]

    def post(self, request):
        serializer = CorrectionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        alert_id = request.data.get('alert')
        try:
            alert = Alert.objects.get(pk=alert_id, hospital=request.user.hospital)
        except Alert.DoesNotExist:
            return Response({'alert': 'Alert not found or outside your hospital.'}, status=status.HTTP_403_FORBIDDEN)
        correction = serializer.save(submitted_by=request.user, alert=alert)
        return Response(CorrectionSerializer(correction).data, status=status.HTTP_201_CREATED)


# ──────────────────────────────────────────────────────────────────────────────
# Supervisor: GET /api/verifications/pending
# ──────────────────────────────────────────────────────────────────────────────

class VerificationsPendingView(APIView):
    permission_classes = [IsAuthenticated, IsSupervisor]

    def get(self, request):
        hospitals = Hospital.objects.filter(is_verified=False, is_active=True)
        data = [{
            'id': h.id,
            'name': h.name,
            'address': h.address,
            'phone': h.phone,
            'registered_at': h.created_at.isoformat(),
        } for h in hospitals]
        return Response(data)


# ──────────────────────────────────────────────────────────────────────────────
# Supervisor: POST /api/verifications/<pk>/approve
# ──────────────────────────────────────────────────────────────────────────────

class VerificationApproveView(APIView):
    permission_classes = [IsAuthenticated, IsSupervisor]

    def post(self, request, pk):
        try:
            hospital = Hospital.objects.get(pk=pk, is_active=True)
        except Hospital.DoesNotExist:
            return Response({'detail': 'Not found.'}, status=status.HTTP_404_NOT_FOUND)
        hospital.is_verified = True
        hospital.save()   # bed auto-creation signal fires
        return Response(HospitalSerializer(hospital).data)


# ──────────────────────────────────────────────────────────────────────────────
# Supervisor: POST /api/verifications/<pk>/reject
# ──────────────────────────────────────────────────────────────────────────────

class VerificationRejectView(APIView):
    permission_classes = [IsAuthenticated, IsSupervisor]

    def post(self, request, pk):
        try:
            hospital = Hospital.objects.get(pk=pk)
        except Hospital.DoesNotExist:
            return Response({'detail': 'Not found.'}, status=status.HTTP_404_NOT_FOUND)
        hospital.is_active = False
        hospital.save(update_fields=['is_active'])
        return Response({'detail': 'Hospital rejected and deactivated.'})
