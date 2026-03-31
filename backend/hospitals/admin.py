from django.contrib import admin
from .models import Hospital, Bed, ActivityLog, Transfer, Alert, Correction


class BedInline(admin.TabularInline):
    model = Bed
    extra = 0
    readonly_fields = ('ward_type', 'bed_number', 'is_occupied', 'occupied_by')
    can_delete = False


@admin.register(Hospital)
class HospitalAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'phone', 'is_verified', 'is_active', 'capacity_general', 'capacity_icu', 'capacity_emergency', 'created_at')
    list_filter = ('is_verified', 'is_active')
    search_fields = ('name', 'address', 'phone')
    readonly_fields = ('created_at',)
    inlines = [BedInline]


@admin.register(Bed)
class BedAdmin(admin.ModelAdmin):
    list_display = ('id', 'hospital', 'ward_type', 'bed_number', 'is_occupied', 'occupied_by')
    list_filter = ('hospital', 'ward_type', 'is_occupied')
    search_fields = ('hospital__name', 'bed_number')


@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display = ('id', 'hospital', 'action', 'patient_name', 'timestamp')
    list_filter = ('hospital', 'action')
    search_fields = ('patient_name', 'description')


@admin.register(Transfer)
class TransferAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'from_hospital', 'to_hospital', 'status', 'created_at')
    list_filter = ('status', 'from_hospital', 'to_hospital')


@admin.register(Alert)
class AlertAdmin(admin.ModelAdmin):
    list_display = ('id', 'hospital', 'type', 'severity', 'is_acknowledged', 'timestamp')
    list_filter = ('hospital', 'severity', 'is_acknowledged')


@admin.register(Correction)
class CorrectionAdmin(admin.ModelAdmin):
    list_display = ('id', 'alert', 'submitted_by', 'action', 'created_at')
