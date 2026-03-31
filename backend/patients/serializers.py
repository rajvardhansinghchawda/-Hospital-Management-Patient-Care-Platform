from rest_framework import serializers
from .models import Patient, PatientHistory


class PatientHistorySerializer(serializers.ModelSerializer):
    recorded_by_name = serializers.CharField(
        source='recorded_by.get_full_name', read_only=True, default=''
    )

    class Meta:
        model = PatientHistory
        fields = ['id', 'note', 'recorded_by', 'recorded_by_name', 'recorded_at']
        read_only_fields = ['id', 'recorded_by', 'recorded_at']


class PatientSerializer(serializers.ModelSerializer):
    history = PatientHistorySerializer(many=True, read_only=True)
    bed_number = serializers.CharField(source='bed.bed_number', read_only=True, default=None)
    ward_type = serializers.CharField(source='bed.ward_type', read_only=True, default=None)

    class Meta:
        model = Patient
        fields = [
            'id', 'name', 'age', 'condition', 'ward', 'status',
            'admitted_at', 'discharged_at', 'bed', 'bed_number', 'ward_type',
            'hospital', 'history',
        ]
        read_only_fields = ['id', 'admitted_at', 'discharged_at']
