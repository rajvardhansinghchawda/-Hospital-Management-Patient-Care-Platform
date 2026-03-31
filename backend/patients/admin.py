from django.contrib import admin
from .models import Patient, PatientHistory


class PatientHistoryInline(admin.TabularInline):
    model = PatientHistory
    extra = 0
    readonly_fields = ('recorded_by', 'recorded_at')


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'age', 'hospital', 'ward', 'condition', 'status', 'admitted_at')
    list_filter = ('hospital', 'condition', 'status')
    search_fields = ('name', 'hospital__name')
    readonly_fields = ('admitted_at',)
    inlines = [PatientHistoryInline]


@admin.register(PatientHistory)
class PatientHistoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'recorded_by', 'recorded_at')
    list_filter = ('recorded_by',)
    search_fields = ('patient__name', 'note')
    readonly_fields = ('recorded_at',)
