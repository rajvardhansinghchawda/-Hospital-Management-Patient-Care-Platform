from django.db import models
from django.conf import settings
from model_utils import FieldTracker


class Patient(models.Model):
    CONDITION_CHOICES = [
        ('stable', 'Stable'),
        ('critical', 'Critical'),
        ('recovering', 'Recovering'),
    ]
    STATUS_CHOICES = [
        ('admitted', 'Admitted'),
        ('discharged', 'Discharged'),
        ('transferred', 'Transferred'),
    ]

    # Optional link to a registered user account
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='patient_profile',
    )
    hospital = models.ForeignKey(
        'hospitals.Hospital',
        on_delete=models.CASCADE,
        related_name='patients',
    )
    name = models.CharField(max_length=255)
    age = models.PositiveSmallIntegerField()
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES, default='stable')

    # Bed assigned (FK to hospitals.Bed — string ref to avoid circular import)
    bed = models.ForeignKey(
        'hospitals.Bed',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='current_patient',
    )
    ward = models.CharField(max_length=50, blank=True, default='')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='admitted')

    admitted_at = models.DateTimeField(auto_now_add=True)
    discharged_at = models.DateTimeField(null=True, blank=True)

    tracker = FieldTracker(fields=['status', 'condition', 'bed'])

    class Meta:
        ordering = ['-admitted_at']

    def __str__(self):
        return f"{self.name} ({self.hospital.name})"


class PatientHistory(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='history')
    note = models.TextField()
    recorded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='patient_notes',
    )
    recorded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-recorded_at']
        verbose_name = 'Patient History Entry'
        verbose_name_plural = 'Patient History'

    def __str__(self):
        return f"Note for {self.patient.name} @ {self.recorded_at:%Y-%m-%d %H:%M}"
