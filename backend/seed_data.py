"""
MedGrid Seed Data Script
========================
Run from the /backend directory with the venv activated:

    python seed_data.py

Requires:
  - Migrations already applied
  - PostGIS extension enabled in the database
  - DJANGO_SETTINGS_MODULE pointing to local settings (set below)
"""
import os
import sys
import django

# ── Bootstrap Django ────────────────────────────────────────────────────────
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'medgrid_backend.settings.local')
django.setup()

# ── Imports (after setup) ────────────────────────────────────────────────────
from django.utils import timezone
import datetime

from accounts.models import User
from hospitals.models import Hospital, Bed
from patients.models import Patient, PatientHistory
from bookings.models import Booking


def run():
    print("🌱  Starting MedGrid seed...")

    # ── 1. Hospitals ─────────────────────────────────────────────────────────
    h1, _ = Hospital.objects.get_or_create(
        name="Apollo City Hospital",
        defaults={
            'address': '12 Main Street, Mumbai, Maharashtra 400001',
            'latitude': 19.0760,
            'longitude': 72.8777,
            'phone': '+91-22-12345678',
            'is_verified': True,
            'capacity_general': 20,
            'capacity_icu': 5,
            'capacity_emergency': 10,
            'ai_threshold': 0.80,
        }
    )
    print(f"  ✔ Hospital: {h1.name}")

    h2, _ = Hospital.objects.get_or_create(
        name="Green Valley Medical Centre",
        defaults={
            'address': '88 Park Road, Delhi 110001',
            'latitude': 28.6139,
            'longitude': 77.2090,
            'phone': '+91-11-87654321',
            'is_verified': True,
            'capacity_general': 15,
            'capacity_icu': 3,
            'capacity_emergency': 5,
            'ai_threshold': 0.75,
        }
    )
    print(f"  ✔ Hospital: {h2.name}")

    # Save again to trigger signal if hospitals were just created
    # (get_or_create fires post_save with created=True — signal already ran)
    # If beds didn't get created (e.g. reopening an existing DB), force it:
    if not Bed.objects.filter(hospital=h1).exists():
        h1.is_verified = True
        h1.save()
    if not Bed.objects.filter(hospital=h2).exists():
        h2.is_verified = True
        h2.save()

    bed1_count = Bed.objects.filter(hospital=h1).count()
    bed2_count = Bed.objects.filter(hospital=h2).count()
    print(f"  ✔ Beds created — {h1.name}: {bed1_count}, {h2.name}: {bed2_count}")

    # ── 2. Staff Users ────────────────────────────────────────────────────────
    admin_user, created = User.objects.get_or_create(
        username='admin_apollo',
        defaults={
            'email': 'admin@apollo.med',
            'first_name': 'Rajan',
            'last_name': 'Mehta',
            'role': 'admin',
            'hospital': h1,
            'is_staff': True,
        }
    )
    if created:
        admin_user.set_password('Admin@1234')
        admin_user.save()
    print(f"  ✔ Admin user: {admin_user.username}")

    supervisor, created = User.objects.get_or_create(
        username='sup_apollo',
        defaults={
            'email': 'supervisor@apollo.med',
            'first_name': 'Priya',
            'last_name': 'Sharma',
            'role': 'supervisor',
            'hospital': h1,
        }
    )
    if created:
        supervisor.set_password('Sup@1234')
        supervisor.save()
    print(f"  ✔ Supervisor user: {supervisor.username}")

    receptionist, created = User.objects.get_or_create(
        username='rec_greenvalley',
        defaults={
            'email': 'reception@greenvalley.med',
            'first_name': 'Amit',
            'last_name': 'Singh',
            'role': 'reception',
            'hospital': h2,
        }
    )
    if created:
        receptionist.set_password('Rec@1234')
        receptionist.save()
    print(f"  ✔ Receptionist user: {receptionist.username}")

    patient_user, created = User.objects.get_or_create(
        username='patient_raj',
        defaults={
            'email': 'raj@example.com',
            'first_name': 'Raj',
            'last_name': 'Kumar',
            'role': 'patient',
        }
    )
    if created:
        patient_user.set_password('Patient@1234')
        patient_user.save()
    print(f"  ✔ Patient user: {patient_user.username}")

    # ── 3. Patients ───────────────────────────────────────────────────────────
    # Assign real beds from the auto-created set
    general_bed = Bed.objects.filter(hospital=h1, ward_type='general', is_occupied=False).first()
    icu_bed = Bed.objects.filter(hospital=h1, ward_type='icu', is_occupied=False).first()
    emergency_bed = Bed.objects.filter(hospital=h2, ward_type='emergency', is_occupied=False).first()

    p1, _ = Patient.objects.get_or_create(
        user=patient_user,
        defaults={
            'hospital': h1,
            'name': 'Raj Kumar',
            'age': 34,
            'condition': 'stable',
            'bed': general_bed,
            'ward': 'General',
            'status': 'admitted',
        }
    )
    if general_bed and p1.bed == general_bed:
        general_bed.is_occupied = True
        general_bed.occupied_by = p1
        general_bed.save()
    print(f"  ✔ Patient: {p1.name}")

    p2, _ = Patient.objects.get_or_create(
        name='Sunita Patel',
        hospital=h1,
        defaults={
            'age': 52,
            'condition': 'critical',
            'bed': icu_bed,
            'ward': 'ICU',
            'status': 'admitted',
        }
    )
    if icu_bed and p2.bed == icu_bed:
        icu_bed.is_occupied = True
        icu_bed.occupied_by = p2
        icu_bed.save()
    print(f"  ✔ Patient: {p2.name}")

    p3, _ = Patient.objects.get_or_create(
        name='Dev Anand',
        hospital=h2,
        defaults={
            'age': 28,
            'condition': 'recovering',
            'bed': emergency_bed,
            'ward': 'Emergency',
            'status': 'admitted',
        }
    )
    if emergency_bed and p3.bed == emergency_bed:
        emergency_bed.is_occupied = True
        emergency_bed.occupied_by = p3
        emergency_bed.save()
    print(f"  ✔ Patient: {p3.name}")

    # Patient history notes
    PatientHistory.objects.get_or_create(
        patient=p1,
        note="Patient admitted with mild chest discomfort. BP normal. Scheduled for ECG.",
        defaults={'recorded_by': admin_user}
    )
    PatientHistory.objects.get_or_create(
        patient=p2,
        note="Critical — post-op monitoring. Vitals unstable. ICU watch level 2.",
        defaults={'recorded_by': supervisor}
    )
    print("  ✔ Patient history notes added")

    # ── 4. Bookings ───────────────────────────────────────────────────────────
    today = datetime.date.today()

    bookings_data = [
        {
            'patient': patient_user,
            'hospital': h1,
            'booking_type': 'consultation',
            'doctor_name': 'Dr. Sneha Kapoor',
            'specialty': 'Cardiology',
            'slot_date': today + datetime.timedelta(days=2),
            'slot_time': datetime.time(10, 30),
            'status': 'confirmed',
            'notes': 'Follow-up cardiac consultation.',
        },
        {
            'patient': patient_user,
            'hospital': h2,
            'booking_type': 'admission',
            'doctor_name': 'Dr. Vikram Rao',
            'specialty': 'Orthopedics',
            'slot_date': today + datetime.timedelta(days=5),
            'slot_time': datetime.time(8, 0),
            'status': 'pending',
            'notes': 'Knee replacement surgery pre-admission.',
        },
        {
            'patient': admin_user,
            'hospital': h1,
            'booking_type': 'consultation',
            'doctor_name': 'Dr. Ananya Desai',
            'specialty': 'General Medicine',
            'slot_date': today + datetime.timedelta(days=1),
            'slot_time': datetime.time(14, 0),
            'status': 'confirmed',
            'notes': '',
        },
        {
            'patient': receptionist,
            'hospital': h2,
            'booking_type': 'emergency',
            'doctor_name': '',
            'specialty': 'Emergency',
            'slot_date': today,
            'slot_time': datetime.time(0, 0),
            'status': 'completed',
            'notes': 'Walk-in emergency — treated and discharged.',
        },
    ]

    for b_data in bookings_data:
        Booking.objects.get_or_create(
            patient=b_data['patient'],
            hospital=b_data['hospital'],
            slot_date=b_data['slot_date'],
            slot_time=b_data['slot_time'],
            defaults=b_data,
        )
    print(f"  ✔ {len(bookings_data)} bookings created")

    print("\n✅  Seed complete!")
    print("\nTest credentials:")
    print("  Admin      → username: admin_apollo    / password: Admin@1234")
    print("  Supervisor → username: sup_apollo      / password: Sup@1234")
    print("  Reception  → username: rec_greenvalley / password: Rec@1234")
    print("  Patient    → username: patient_raj     / password: Patient@1234")


if __name__ == '__main__':
    run()
