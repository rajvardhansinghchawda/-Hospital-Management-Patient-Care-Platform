from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = [
        ('patient', 'Patient'),
        ('admin', 'Admin'),
        ('supervisor', 'Supervisor'),
        ('reception', 'Reception'),
        ('ambulance', 'Ambulance'),
    ]

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    hospital = models.ForeignKey(
        'hospitals.Hospital', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='staff'
    )

    def __str__(self):
        return self.username
