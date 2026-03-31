from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'hospital', 'booking_type', 'doctor_name', 'slot_date', 'slot_time', 'status', 'created_at')
    list_filter = ('hospital', 'booking_type', 'status')
    search_fields = ('patient__username', 'patient__first_name', 'hospital__name', 'doctor_name')
    readonly_fields = ('created_at',)
