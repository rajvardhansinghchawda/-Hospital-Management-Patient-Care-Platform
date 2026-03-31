import json
from channels.generic.websocket import AsyncWebsocketConsumer
from rest_framework_simplejwt.tokens import AccessToken
from django.contrib.auth import get_user_model
from channels.db import database_sync_to_async

User = get_user_model()

class HospitalConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.hospital_id = self.scope['url_route']['kwargs']['hospital_id']
        self.group_name = f'hospital_{self.hospital_id}'

        # Extract token from query string
        query_string = self.scope.get('query_string', b'').decode()
        token = None
        for param in query_string.split('&'):
            if param.startswith('token='):
                token = param.split('=')[1]
                break

        if not token:
            await self.close()
            return

        # Authenticate user
        try:
            access_token = AccessToken(token)
            user_id = access_token['user_id']
            self.user = await self.get_user(user_id)
        except Exception:
            await self.close()
            return

        # Verify role and hospital access
        if not await self.verify_access():
            await self.close()
            return

        # Join hospital group
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):
        # Leave hospital group
        if hasattr(self, 'group_name'):
            await self.channel_layer.group_discard(
                self.group_name,
                self.channel_name
            )

    async def receive(self, text_data):
        # Consumers only forward from the channel layer in this architecture
        pass

    async def broadcast_event(self, event):
        """
        Receive event from channel layer and send to WebSocket.
        Expected event keys: type, msg, hospital_id, data, timestamp
        """
        await self.send(text_data=json.dumps(event))

    @database_sync_to_async
    def get_user(self, user_id):
        try:
            return User.objects.get(pk=user_id)
        except User.DoesNotExist:
            return None

    @database_sync_to_async
    def verify_access(self):
        if not self.user:
            return False
        
        # Valid roles: admin, supervisor, reception
        if self.user.role not in ['admin', 'supervisor', 'reception']:
            return False
        
        # Must match hospital_id in URL
        if str(self.user.hospital_id) != str(self.hospital_id):
            return False
            
        return True
