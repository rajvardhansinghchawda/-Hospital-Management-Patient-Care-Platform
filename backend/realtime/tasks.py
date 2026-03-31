from celery import shared_task
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from django.utils import timezone

@shared_task
def broadcast_hospital_event(hospital_id, event_type, message, data):
    """
    Publishes an event to the specific hospital's group.
    """
    channel_layer = get_channel_layer()
    event = {
        "type": "broadcast.event", # Matches the consumer's broadcast_event method
        "msg": message,
        "hospital_id": str(hospital_id),
        "data": data,
        "timestamp": timezone.now().isoformat()
    }
    
    # Note: type in group_send must be with dots for translation to the consumer method with underscores
    # "broadcast.event" -> broadcast_event()
    
    async_to_sync(channel_layer.group_send)(
        f'hospital_{hospital_id}',
        event
    )
