from django.db import models
from django.conf import settings


class Booking(models.Model):
    BOOKING_TYPE_CHOICES = [
        ('consultation', 'Consultation'),
        ('admission', 'Admission'),
        ('emergency', 'Emergency'),
    ]
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
        ('completed', 'Completed'),
    ]

    patient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='bookings',
    )
    hospital = models.ForeignKey(
        'hospitals.Hospital',
        on_delete=models.CASCADE,
        related_name='bookings',
    )
    booking_type = models.CharField(max_length=20, choices=BOOKING_TYPE_CHOICES, default='consultation')
    doctor_name = models.CharField(max_length=255, blank=True, default='')
    specialty = models.CharField(max_length=100, blank=True, default='')
    slot_date = models.DateField()
    slot_time = models.TimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    notes = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['slot_date', 'slot_time']

    def __str__(self):
        return f"{self.patient.get_full_name() or self.patient.username} → {self.hospital.name} [{self.slot_date}]"
