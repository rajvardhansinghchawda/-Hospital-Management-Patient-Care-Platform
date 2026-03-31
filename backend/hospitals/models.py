from django.db import models
from django.utils import timezone
from django.conf import settings
from model_utils import FieldTracker


class Hospital(models.Model):
    name = models.CharField(max_length=255)
    address = models.TextField(blank=True, default='')
    # Storing as lat/lng floats — avoids GDAL dependency on Windows dev
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    is_verified = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)  # soft-delete by supervisor

    # Capacity per ward type
    capacity_general = models.PositiveIntegerField(default=0)
    capacity_icu = models.PositiveIntegerField(default=0)
    capacity_emergency = models.PositiveIntegerField(default=0)

    ai_threshold = models.FloatField(default=0.75)
    created_at = models.DateTimeField(default=timezone.now, editable=False)

    tracker = FieldTracker(fields=['is_verified', 'is_active', 'capacity_general', 'capacity_icu', 'capacity_emergency'])

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name

    @property
    def total_capacity(self):
        return self.capacity_general + self.capacity_icu + self.capacity_emergency


class Bed(models.Model):
    WARD_CHOICES = [
        ('general', 'General'),
        ('icu', 'ICU'),
        ('emergency', 'Emergency'),
    ]

    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='beds')
    ward_type = models.CharField(max_length=20, choices=WARD_CHOICES)
    bed_number = models.CharField(max_length=10)
    is_occupied = models.BooleanField(default=False)
    occupied_by = models.ForeignKey(
        'patients.Patient',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_bed_ref',
    )

    tracker = FieldTracker(fields=['is_occupied'])

    class Meta:
        unique_together = ('hospital', 'ward_type', 'bed_number')
        ordering = ['hospital', 'ward_type', 'bed_number']

    def __str__(self):
        return f"{self.hospital.name} — {self.get_ward_type_display()} Bed {self.bed_number}"


class ActivityLog(models.Model):
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='activity_logs')
    action = models.CharField(max_length=50)       # e.g. 'ADMIT', 'DISCHARGE', 'TRANSFER'
    description = models.TextField(blank=True, default='')
    patient_name = models.CharField(max_length=255, blank=True, default='')
    timestamp = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"[{self.action}] {self.hospital.name} @ {self.timestamp:%Y-%m-%d %H:%M}"


class Transfer(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('rejected', 'Rejected'),
    ]

    patient = models.ForeignKey(
        'patients.Patient', on_delete=models.CASCADE, related_name='transfers'
    )
    from_hospital = models.ForeignKey(
        Hospital, on_delete=models.CASCADE, related_name='outgoing_transfers'
    )
    to_hospital = models.ForeignKey(
        Hospital, on_delete=models.CASCADE, related_name='incoming_transfers'
    )
    ward_type = models.CharField(max_length=20)
    reason = models.TextField(blank=True, default='')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Transfer {self.patient} → {self.to_hospital.name} [{self.status}]"


class Alert(models.Model):
    SEVERITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    ]

    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='alerts')
    type = models.CharField(max_length=50)       # e.g. 'capacity', 'anomaly', 'demand'
    message = models.TextField()
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES, default='medium')
    is_acknowledged = models.BooleanField(default=False)
    timestamp = models.DateTimeField(default=timezone.now)

    tracker = FieldTracker(fields=['is_acknowledged'])

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"[{self.severity.upper()}] {self.type} — {self.hospital.name}"


class Correction(models.Model):
    alert = models.ForeignKey(Alert, on_delete=models.CASCADE, related_name='corrections')
    submitted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='corrections'
    )
    action = models.CharField(max_length=255)
    reason = models.TextField()
    affected_entity_id = models.IntegerField(null=True, blank=True)
    affected_entity_type = models.CharField(max_length=50, blank=True, default='')
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Correction on Alert#{self.alert_id} by {self.submitted_by}"
