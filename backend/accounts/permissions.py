from rest_framework import permissions

class IsPatient(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'patient')

class IsAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'admin')

class IsSupervisor(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'supervisor')

class IsReception(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == 'reception')

class IsHospitalStaff(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role in ['admin', 'supervisor', 'reception'])

class IsSameHospital(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # We assume the object being accessed either *is* a Hospital or *has* a hospital foreign key
        if getattr(obj, 'hospital', None):
            return obj.hospital == request.user.hospital
        # If the object itself is a Hospital instance
        return obj == request.user.hospital
