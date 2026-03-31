from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Patient
from realtime.tasks import broadcast_hospital_event
from .serializers import PatientSerializer

@receiver(post_save, sender=Patient)
def broadcast_patient_changes(sender, instance, created, **kwargs):
    """
    Detects admission, discharge, and condition updates.
    """
    hospital_id = instance.hospital_id
    patient_data = PatientSerializer(instance).data
    
    if created:
        broadcast_hospital_event.delay(
            hospital_id, 
            'admission', 
            f"Patient {instance.name} admitted.", 
            {'patient': patient_data}
        )
    else:
        # Check status change
        if instance.tracker.has_changed('status'):
            if instance.status == 'discharged':
                broadcast_hospital_event.delay(
                    hospital_id,
                    'discharge',
                    f"Patient {instance.name} discharged.",
                    {'patient': patient_data}
                )
        
        # Check condition change
        elif instance.tracker.has_changed('condition'):
            broadcast_hospital_event.delay(
                hospital_id,
                'condition_update',
                f"Patient {instance.name} condition updated to {instance.condition}.",
                {'patient': patient_data}
            )
