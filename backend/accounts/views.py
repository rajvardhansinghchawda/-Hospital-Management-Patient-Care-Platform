from rest_framework import generics, status
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.views import TokenObtainPairView
from django.conf import settings
from django.contrib.auth import get_user_model

from .serializers import (
    CustomTokenObtainPairSerializer, 
    CustomRegisterSerializer, 
    UserSerializer
)

User = get_user_model()

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = CustomRegisterSerializer

    def create(self, request, *args, **kwargs):
        try:
            serializer = self.get_serializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            user = self.perform_create(serializer)
            
            # Manually create the JWT post-registration using our custom pair
            token_serializer = CustomTokenObtainPairSerializer()
            token = token_serializer.get_token(user)
            
            headers = self.get_success_headers(serializer.data)
            
            response_data = {
                'refresh': str(token),
                'access': str(token.access_token), # Fixed field name to match standard JWT
                'user': {
                    'id': user.id,
                    'name': user.username,
                    'email': user.email,
                    'role': user.role,
                    'hospitalId': user.hospital.id if user.hospital else None,
                    'hospitalName': user.hospital.name if user.hospital else None
                }
            }
            
            return Response(response_data, status=status.HTTP_201_CREATED, headers=headers)
        except serializers.ValidationError:
            # Re-raise so DRF's default handler returns field-specific errors (400)
            raise
        except Exception as e:
            import traceback
            traceback.print_exc() # Still print to server console for debugging
            return Response({"detail": str(e), "trace": traceback.format_exc() if settings.DEBUG else None}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def perform_create(self, serializer):
        return serializer.save()

class CurrentUserView(generics.GenericAPIView):
    permission_classes = (IsAuthenticated,)
    serializer_class = UserSerializer

    def get(self, request, *args, **kwargs):
        user = request.user
        return Response({
            'id': user.id,
            'name': user.username,
            'email': user.email,
            'role': user.role,
            'hospitalId': user.hospital.id if user.hospital else None,
            'hospitalName': user.hospital.name if user.hospital else None
        }, status=status.HTTP_200_OK)
