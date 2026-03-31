from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from hospitals.models import Hospital

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    hospitalName = serializers.CharField(source='hospital.name', read_only=True)
    hospitalId = serializers.IntegerField(source='hospital.id', read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'hospitalId', 'hospitalName']

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Allow username field to be optional so we can support 'email' login
        self.fields[self.username_field].required = False

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Add custom claims to the JWT payload
        token['role'] = user.role
        token['hospitalId'] = user.hospital.id if user.hospital else None
        token['hospitalName'] = user.hospital.name if user.hospital else None
        token['name'] = user.username
        token['email'] = user.email
        return token

    def validate(self, attrs):
        # Frontend might send 'email' or 'username' in the 'username' field,
        # or it might send both but use email for the username key.
        username = attrs.get('username')
        email = attrs.get('email')
        
        # If username looks like an email, prioritize resolving it
        # to the actual database username.
        identity = username or email
        
        if identity and ("@" in identity):
            from django.contrib.auth import get_user_model
            User = get_user_model()
            try:
                user = User.objects.get(email=identity)
                attrs['username'] = user.username
            except User.DoesNotExist:
                # If we can't find by email, maybe they actually have an @ in their username?
                # We'll let super().validate try it.
                pass

        # Now attrs['username'] is set to the real username if found by email
        try:
            data = super().validate(attrs)
        except Exception as e:
            # Re-raise standard authentication errors (401)
            raise e

        user = self.user
        data['user'] = {
            'id': user.id,
            'name': user.username,
            'email': user.email,
            'role': user.role,
            'hospitalId': user.hospital.id if user.hospital else None,
            'hospitalName': user.hospital.name if user.hospital else None
        }
        data['access_token'] = data.pop('access')
        return data

from rest_framework.validators import UniqueValidator

class CustomRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    full_name = serializers.CharField(
        source='username',
        validators=[UniqueValidator(queryset=User.objects.all(), message="This name is already registered as a node identifier.")]
    )
    email = serializers.EmailField(
        validators=[UniqueValidator(queryset=User.objects.all(), message="This email is already in use.")]
    )
    first_name = serializers.CharField(required=False, allow_blank=True)
    last_name = serializers.CharField(required=False, allow_blank=True)
    hospitalName = serializers.CharField(write_only=True, required=False, allow_blank=True)
    hospitalId = serializers.IntegerField(write_only=True, required=False, allow_null=True)

    class Meta:
        model = User
        fields = ['full_name', 'email', 'password', 'role', 'first_name', 'last_name', 'hospitalName', 'hospitalId']

    def validate_role(self, value):
        valid_roles = dict(User.ROLE_CHOICES).keys()
        if value not in valid_roles:
            raise serializers.ValidationError(f"Invalid role. Must be one of: {', '.join(valid_roles)}")
        return value

    def validate(self, attrs):
        attrs = super().validate(attrs)
        role = attrs.get('role')
        request = self.context.get('request')
        user = getattr(request, 'user', None)

        if role == 'admin':
            if not user or not user.is_superuser:
                raise serializers.ValidationError({"role": "Only a Django Superuser can register a Hospital Admin."})
        elif role == 'supervisor':
            if not user or not user.is_authenticated or user.role != 'admin':
                raise serializers.ValidationError({"role": "Only an Admin can register a Supervisor."})
            # Inherit the admin's hospital
            attrs['hospitalId'] = user.hospital_id
            attrs['hospitalName'] = None
        elif role == 'reception':
            if not user or not user.is_authenticated or user.role != 'supervisor':
                raise serializers.ValidationError({"role": "Only a Supervisor can register a Receptionist."})
            # Inherit the supervisor's hospital
            attrs['hospitalId'] = user.hospital_id
            attrs['hospitalName'] = None
            
        return attrs

    def create(self, validated_data):
        hospital_name = validated_data.pop('hospitalName', None)
        hospital_id = validated_data.pop('hospitalId', None)
        role = validated_data.get('role')
        first_name = validated_data.get('first_name', '')
        last_name = validated_data.get('last_name', '')
        username = validated_data['username']
        
        # Heuristic: if names not provided, split the full_name (username)
        if not first_name and not last_name:
            parts = username.split(' ', 1)
            first_name = parts[0]
            last_name = parts[1] if len(parts) > 1 else ''

        hospital = None
        if hospital_id:
            hospital = Hospital.objects.filter(id=hospital_id).first()
        elif hospital_name:
            if role == 'admin':
                # Admins create new hospitals during sign-up
                hospital, _ = Hospital.objects.get_or_create(
                    name=hospital_name,
                    defaults={
                        'is_verified': True,
                        'capacity_general': 20,
                        'capacity_icu': 5,
                        'capacity_emergency': 10
                    }
                )
            else:
                # Other roles just join existing ones
                hospital = Hospital.objects.filter(name__iexact=hospital_name).first()
                if not hospital and role != 'patient':
                    raise serializers.ValidationError({"hospitalName": "Facility not found in the grid."})

        user = User.objects.create_user(
            username=username,
            email=validated_data['email'],
            password=validated_data['password'],
            role=role,
            first_name=first_name,
            last_name=last_name,
            hospital=hospital
        )
        return user
