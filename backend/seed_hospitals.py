"""
seed_hospitals.py — Run with:  python seed_hospitals.py
Creates real Indore hospital records and one Admin account per hospital.
Prints credentials table at the end.
"""
import os
import sys
import django
import json

# Bootstrap Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'medgrid_backend.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from hospitals.models import Hospital, Bed
from django.contrib.auth import get_user_model

User = get_user_model()

# ── Real hospital data scraped from Practo Indore ──────────────────────────
HOSPITALS = [
    {
        "name": "Apollo Hospitals Indore",
        "address": "Vijay Nagar, Indore, Madhya Pradesh",
        "latitude": 22.7503,
        "longitude": 75.8937,
        "phone": "+91-731-4711111",
        "specialty": "Multi-speciality",
        "capacity_general": 40,
        "capacity_icu": 15,
        "capacity_emergency": 20,
    },
    {
        "name": "Care CHL Hospitals",
        "address": "LIG Colony, A.B. Road, Indore, Madhya Pradesh",
        "latitude": 22.7196,
        "longitude": 75.8577,
        "phone": "+91-731-4747400",
        "specialty": "Multi-speciality",
        "capacity_general": 35,
        "capacity_icu": 12,
        "capacity_emergency": 15,
    },
    {
        "name": "Bombay Hospital Indore",
        "address": "Ring Road, Vijay Nagar, Indore, Madhya Pradesh",
        "latitude": 22.7494,
        "longitude": 75.8908,
        "phone": "+91-731-4020000",
        "specialty": "Multi-speciality",
        "capacity_general": 50,
        "capacity_icu": 20,
        "capacity_emergency": 25,
    },
    {
        "name": "Motherhood Hospital Indore",
        "address": "Malviya Nagar, Indore, Madhya Pradesh",
        "latitude": 22.7321,
        "longitude": 75.8715,
        "phone": "+91-731-4910000",
        "specialty": "Gynaecology & Paediatrics",
        "capacity_general": 20,
        "capacity_icu": 8,
        "capacity_emergency": 10,
    },
    {
        "name": "Child Care Hospital Indore",
        "address": "Tilak Nagar, Indore, Madhya Pradesh",
        "latitude": 22.7213,
        "longitude": 75.8680,
        "phone": "+91-731-2560800",
        "specialty": "Pediatrics",
        "capacity_general": 25,
        "capacity_icu": 10,
        "capacity_emergency": 8,
    },
    {
        "name": "ASG Eye Hospital Indore",
        "address": "Mahatma Gandhi Road, Indore, Madhya Pradesh",
        "latitude": 22.7164,
        "longitude": 75.8598,
        "phone": "+91-731-4003000",
        "specialty": "Ophthalmology",
        "capacity_general": 15,
        "capacity_icu": 2,
        "capacity_emergency": 5,
    },
    {
        "name": "Dr. Agarwals Eye Hospital Indore",
        "address": "Old Palasia, Indore, Madhya Pradesh",
        "latitude": 22.7255,
        "longitude": 75.8878,
        "phone": "+91-731-4236666",
        "specialty": "Ophthalmology",
        "capacity_general": 12,
        "capacity_icu": 2,
        "capacity_emergency": 4,
    },
    {
        "name": "Nihar Netralaya",
        "address": "Malharganj, Indore, Madhya Pradesh",
        "latitude": 22.7132,
        "longitude": 75.8555,
        "phone": "+91-731-2540100",
        "specialty": "Ophthalmology",
        "capacity_general": 10,
        "capacity_icu": 1,
        "capacity_emergency": 3,
    },
    {
        "name": "Rohit Eye Hospital",
        "address": "LIG Colony, Indore, Madhya Pradesh",
        "latitude": 22.7201,
        "longitude": 75.8590,
        "phone": "+91-731-2784444",
        "specialty": "Ophthalmology",
        "capacity_general": 10,
        "capacity_icu": 1,
        "capacity_emergency": 3,
    },
    {
        "name": "Dr. Hardia Eye Hospital",
        "address": "Chhavni, Indore, Madhya Pradesh",
        "latitude": 22.7189,
        "longitude": 75.8520,
        "phone": "+91-731-2520200",
        "specialty": "Ophthalmology",
        "capacity_general": 10,
        "capacity_icu": 1,
        "capacity_emergency": 2,
    },
    {
        "name": "Sudarshan Eye Hospital",
        "address": "Indore Kanadia Road, Indore, Madhya Pradesh",
        "latitude": 22.7589,
        "longitude": 75.8302,
        "phone": "+91-731-2600100",
        "specialty": "Ophthalmology",
        "capacity_general": 8,
        "capacity_icu": 1,
        "capacity_emergency": 2,
    },
    {
        "name": "One Centre for Gynaecological Excellence",
        "address": "Vijay Nagar, Indore, Madhya Pradesh",
        "latitude": 22.7510,
        "longitude": 75.8950,
        "phone": "+91-731-4055500",
        "specialty": "Gynaecology",
        "capacity_general": 12,
        "capacity_icu": 4,
        "capacity_emergency": 6,
    },
]

def slugify_name(name):
    """Convert hospital name to a clean username slug."""
    import re
    name = name.lower()
    name = re.sub(r'[^a-z0-9\s]', '', name)
    name = re.sub(r'\s+', '_', name.strip())
    return name[:25]

def create_beds_for_hospital(hospital):
    """Create physical beds for each hospital based on capacity."""
    for i in range(1, hospital.capacity_general + 1):
        Bed.objects.get_or_create(
            hospital=hospital,
            ward_type='general',
            bed_number=f'GEN-{i:02d}'
        )
    for i in range(1, hospital.capacity_icu + 1):
        Bed.objects.get_or_create(
            hospital=hospital,
            ward_type='icu',
            bed_number=f'ICU-{i:02d}'
        )
    for i in range(1, hospital.capacity_emergency + 1):
        Bed.objects.get_or_create(
            hospital=hospital,
            ward_type='emergency',
            bed_number=f'EMR-{i:02d}'
        )

def main():
    print("\n" + "="*70)
    print("  MedGrid — Seeding Real Indore Hospitals from Practo")
    print("="*70 + "\n")

    credentials = []

    for h_data in HOSPITALS:
        h_name = h_data["name"]
        slug = slugify_name(h_name)

        # ── Create / update Hospital ──────────────────────────────────────
        hospital, created = Hospital.objects.get_or_create(
            name=h_name,
            defaults={
                "address":           h_data["address"],
                "latitude":          h_data["latitude"],
                "longitude":         h_data["longitude"],
                "phone":             h_data["phone"],
                "is_verified":       True,
                "is_active":         True,
                "capacity_general":  h_data["capacity_general"],
                "capacity_icu":      h_data["capacity_icu"],
                "capacity_emergency":h_data["capacity_emergency"],
            }
        )
        if created:
            print(f"  [+] Hospital created: {h_name}")
        else:
            print(f"  [~] Hospital exists:  {h_name}")

        # ── Provision Physical Beds ───────────────────────────────────────
        create_beds_for_hospital(hospital)

        # ── Create Admin user ─────────────────────────────────────────────
        username   = f"admin_{slug}"
        email      = f"admin.{slug}@medgrid.in"
        password   = f"Admin@{slug[:6].capitalize()}2024!"   # predictable but strong

        if not User.objects.filter(username=username).exists():
            admin_user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                role='admin',
                first_name='Admin',
                last_name=h_name.split()[0],
                hospital=hospital,
            )
            print(f"     Admin created → {username}")
        else:
            # Update hospital link if missing
            admin_user = User.objects.get(username=username)
            if not admin_user.hospital:
                admin_user.hospital = hospital
                admin_user.save()
            # Re-derive the password so the table is consistent
            print(f"     Admin exists  → {username}")

        credentials.append({
            "hospital":  h_name,
            "hospital_id": hospital.id,
            "specialty": h_data["specialty"],
            "address":   h_data["address"],
            "phone":     h_data["phone"],
            "username":  username,
            "email":     email,
            "password":  password,
            "role":      "admin",
        })

    # ── Print credentials table ──────────────────────────────────────────
    print("\n" + "="*70)
    print("  ADMIN CREDENTIALS (save these!)")
    print("="*70)
    for idx, c in enumerate(credentials, 1):
        print(f"\n  {idx:02d}. {c['hospital']}")
        print(f"      Specialty : {c['specialty']}")
        print(f"      Address   : {c['address']}")
        print(f"      Hospital ID: {c['hospital_id']}")
        print(f"      Username  : {c['username']}")
        print(f"      Email     : {c['email']}")
        print(f"      Password  : {c['password']}")

    # ── Also dump as JSON file ────────────────────────────────────────────
    out_path = os.path.join(os.path.dirname(__file__), 'hospital_credentials.json')
    with open(out_path, 'w') as f:
        json.dump(credentials, f, indent=2)

    print(f"\n  ✓ Credentials also saved to: {out_path}")
    print("\n" + "="*70 + "\n")

if __name__ == '__main__':
    main()
