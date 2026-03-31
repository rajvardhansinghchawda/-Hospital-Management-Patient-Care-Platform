from rest_framework import serializers
from .models import Hospital, Bed, ActivityLog, Transfer, Alert, Correction


class HospitalSerializer(serializers.ModelSerializer):
    total_capacity = serializers.ReadOnlyField()

    class Meta:
        model = Hospital
        fields = [
            'id', 'name', 'address', 'latitude', 'longitude', 'phone',
            'is_verified', 'is_active', 'capacity_general', 'capacity_icu',
            'capacity_emergency', 'ai_threshold', 'total_capacity', 'created_at',
        ]
        read_only_fields = ['id', 'created_at', 'total_capacity']


class BedSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bed
        fields = ['id', 'hospital', 'ward_type', 'bed_number', 'is_occupied', 'occupied_by']


class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = ['id', 'action', 'description', 'patient_name', 'timestamp']


class TransferSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transfer
        fields = [
            'id', 'patient', 'from_hospital', 'to_hospital',
            'ward_type', 'reason', 'status', 'created_at',
        ]


class AlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alert
        fields = ['id', 'hospital', 'type', 'message', 'severity', 'is_acknowledged', 'timestamp']


class CorrectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Correction
        fields = [
            'id', 'alert', 'submitted_by', 'action', 'reason',
            'affected_entity_id', 'affected_entity_type', 'created_at',
        ]
        read_only_fields = ['id', 'submitted_by', 'created_at']
