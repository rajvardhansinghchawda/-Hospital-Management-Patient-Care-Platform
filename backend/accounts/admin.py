from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

class CustomUserAdmin(UserAdmin):
    model = User
    # Add 'role' and 'hospital' to the default UserAdmin fieldsets
    fieldsets = UserAdmin.fieldsets + (
        ('MedGrid Roles & Assignments', {'fields': ('role', 'hospital')}),
    )
    
    # Add them to the creation form as well
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('MedGrid Roles & Assignments', {
            'classes': ('wide',),
            'fields': ('role', 'hospital')}
        ),
    )
    
    # Show them in the list view
    list_display = ['username', 'email', 'role', 'hospital', 'is_staff']
    list_filter = ['role', 'is_staff', 'is_superuser', 'is_active']
    search_fields = ['username', 'email', 'role']

admin.site.register(User, CustomUserAdmin)
