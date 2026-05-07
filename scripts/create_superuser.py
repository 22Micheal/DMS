#!/usr/bin/env python
"""
Create a superuser for DocVault development.

Run this script after starting Docker:
    docker-compose exec backend python scripts/create_superuser.py

Or run Django shell:
    docker-compose exec backend python manage.py shell < scripts/create_superuser.py
"""
import os
import sys
import django

# Add project root to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'IDM.settings')
django.setup()

from apps.accounts.models import User, Department

# =============================================================================
# SUPERUSER CREDENTIALS (STUB VALUES FOR DEVELOPMENT)
# =============================================================================
SUPERUSER_EMAIL = "admin@docvault.local"
SUPERUSER_PASSWORD = "Admin123!"
SUPERUSER_FIRST_NAME = "Admin"
SUPERUSER_LAST_NAME = "User"
# =============================================================================


def create_default_department():
    """Create a default department if none exists."""
    dept, created = Department.objects.get_or_create(
        code="ADMIN",
        defaults={
            "name": "Administration",
        }
    )
    if created:
        print(f"Created department: {dept.name}")
    return dept


def create_superuser():
    """Create the superuser account."""
    # Check if user already exists
    if User.objects.filter(email=SUPERUSER_EMAIL).exists():
        print(f"Superuser already exists: {SUPERUSER_EMAIL}")
        user = User.objects.get(email=SUPERUSER_EMAIL)
        # Reset password in case it was forgotten
        user.set_password(SUPERUSER_PASSWORD)
        user.save()
        print(f"Password has been reset to: {SUPERUSER_PASSWORD}")
        return user

    # Create department first
    department = create_default_department()

    # Create superuser
    user = User.objects.create_superuser(
        email=SUPERUSER_EMAIL,
        password=SUPERUSER_PASSWORD,
        first_name=SUPERUSER_FIRST_NAME,
        last_name=SUPERUSER_LAST_NAME,
    )
    user.department = department
    user.role = "admin"
    user.must_change_password = False
    user.mfa_enabled = False  # Disable MFA for dev convenience
    user.save()

    print("=" * 60)
    print("SUPERUSER CREATED SUCCESSFULLY")
    print("=" * 60)
    print(f"Email:    {SUPERUSER_EMAIL}")
    print(f"Password: {SUPERUSER_PASSWORD}")
    print("=" * 60)
    print("WARNING: These are development credentials only!")
    print("=" * 60)

    return user


if __name__ == "__main__":
    create_superuser()
