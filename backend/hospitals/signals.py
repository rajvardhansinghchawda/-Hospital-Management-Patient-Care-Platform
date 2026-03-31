from django.db.models.signals import post_save
from django.dispatch import receiver
from realtime.tasks import broadcast_hospital_event
from .serializers import BedSerializer, AlertSerializer


@receiver(post_save, sender='hospitals.Hospital')
def auto_create_beds(sender, instance, created, **kwargs):
    """
    Automatically bulk-create Bed rows when a Hospital is verified.
    Uses ignore_conflicts=True so repeated saves of an already-verified
    hospital do NOT duplicate existing bed records.
    """
    if not instance.is_verified:
        return

    # Import here to avoid circular import at module level
    from .models import Bed

    beds_to_create = []

    ward_capacities = {
        'general': instance.capacity_general,
        'icu': instance.capacity_icu,
        'emergency': instance.capacity_emergency,
    }

    for ward_type, capacity in ward_capacities.items():
        for i in range(1, capacity + 1):
            beds_to_create.append(
                Bed(
                    hospital=instance,
                    ward_type=ward_type,
                    bed_number=str(i).zfill(3),  # e.g. "001", "002"
                )
            )

    if beds_to_create:
        Bed.objects.bulk_create(beds_to_create, ignore_conflicts=True)


@receiver(post_save, sender='hospitals.Bed')
def broadcast_bed_changes(sender, instance, created, **kwargs):
    if not created and instance.tracker.has_changed('is_occupied'):
        broadcast_hospital_event.delay(
            instance.hospital_id,
            'bed_update',
            f"Bed {instance.bed_number} occupied status changed.",
            {'bed': BedSerializer(instance).data}
        )


@receiver(post_save, sender='hospitals.Alert')
def broadcast_alert_changes(sender, instance, created, **kwargs):
    if created:
        broadcast_hospital_event.delay(
            instance.hospital_id,
            'alert',
            f"New {instance.severity} alert triggered.",
            {'alert': AlertSerializer(instance).data}
        )
    elif instance.tracker.has_changed('is_acknowledged'):
        broadcast_hospital_event.delay(
            instance.hospital_id,
            'alert_update',
            f"Alert acknowledged.",
            {'alert': AlertSerializer(instance).data}
        )
