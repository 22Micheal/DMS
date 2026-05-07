"""
Django management command to set up development environment.

Usage:
    python manage.py setup_dev

This creates:
    - Default departments
    - Default security classifications
    - Default document types
    - Superuser account
"""
from django.core.management.base import BaseCommand
from apps.accounts.models import User, Department, RoleDefinition
from apps.documents.models import (
    DocumentCategory, 
    DocumentType, 
    SecurityClassification,
    Tag,
)


class Command(BaseCommand):
    help = 'Set up development environment with default data and superuser'

    # ==========================================================================
    # DEVELOPMENT CREDENTIALS (STUB VALUES)
    # ==========================================================================
    SUPERUSER_EMAIL = "admin@docvault.local"
    SUPERUSER_PASSWORD = "Admin123!"
    SUPERUSER_FIRST_NAME = "Admin"
    SUPERUSER_LAST_NAME = "User"
    # ==========================================================================

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Setting up development environment...'))
        
        self.create_departments()
        self.create_roles()
        self.create_security_classifications()
        self.create_document_types()
        self.create_categories()
        self.create_tags()
        self.create_superuser()
        
        self.stdout.write(self.style.SUCCESS('\nDevelopment setup complete!'))
        self.print_credentials()

    def create_departments(self):
        """Create default departments."""
        departments = [
            ("ADMIN", "Administration"),
            ("IT", "Information Technology"),
            ("HR", "Human Resources"),
            ("FIN", "Finance"),
            ("LEGAL", "Legal"),
            ("OPS", "Operations"),
        ]
        
        for code, name in departments:
            dept, created = Department.objects.get_or_create(
                code=code,
                defaults={"name": name}
            )
            if created:
                self.stdout.write(f'  Created department: {name}')

    def create_roles(self):
        """Create default role definitions."""
        roles = [
            ("admin", "Administrator", "Full system access"),
            ("manager", "Manager", "Can manage documents and users in their department"),
            ("editor", "Editor", "Can create and edit documents"),
            ("viewer", "Viewer", "Read-only access to documents"),
            ("approver", "Approver", "Can approve workflow steps"),
        ]
        
        for code, name, description in roles:
            role, created = RoleDefinition.objects.get_or_create(
                code=code,
                defaults={"name": name, "description": description}
            )
            if created:
                self.stdout.write(f'  Created role: {name}')

    def create_security_classifications(self):
        """Create default security classifications."""
        classifications = [
            ("Public", 0, "Information available to anyone", "#22c55e"),
            ("Internal", 1, "Internal use only", "#3b82f6"),
            ("Confidential", 2, "Restricted to authorized personnel", "#f59e0b"),
            ("Secret", 3, "Highly restricted access", "#ef4444"),
        ]
        
        for name, level, description, colour in classifications:
            sec, created = SecurityClassification.objects.get_or_create(
                name=name,
                defaults={
                    "level": level,
                    "description": description,
                    "colour": colour,
                }
            )
            if created:
                self.stdout.write(f'  Created security classification: {name}')

    def create_document_types(self):
        """Create default document types."""
        doc_types = [
            ("CONTRACT", "Contract", "Legal contracts and agreements", 2555, True),
            ("POLICY", "Policy Document", "Company policies and procedures", 3650, True),
            ("REPORT", "Report", "Business reports and analytics", 1825, False),
            ("MEMO", "Memorandum", "Internal memos and communications", 365, False),
            ("INVOICE", "Invoice", "Financial invoices", 2555, False),
            ("MANUAL", "Manual", "User manuals and documentation", 3650, False),
        ]
        
        for code, name, description, retention_days, requires_approval in doc_types:
            dt, created = DocumentType.objects.get_or_create(
                code=code,
                defaults={
                    "name": name,
                    "description": description,
                    "default_retention_days": retention_days,
                    "requires_approval": requires_approval,
                }
            )
            if created:
                self.stdout.write(f'  Created document type: {name}')

    def create_categories(self):
        """Create default document categories."""
        categories = [
            ("Legal Documents", "legal-documents", "Contracts, agreements, legal filings"),
            ("Financial", "financial", "Invoices, budgets, financial reports"),
            ("Human Resources", "human-resources", "HR policies, employee documents"),
            ("Technical", "technical", "Technical documentation and manuals"),
            ("Marketing", "marketing", "Marketing materials and campaigns"),
            ("General", "general", "Miscellaneous documents"),
        ]
        
        for name, slug, description in categories:
            cat, created = DocumentCategory.objects.get_or_create(
                slug=slug,
                defaults={"name": name, "description": description}
            )
            if created:
                self.stdout.write(f'  Created category: {name}')

    def create_tags(self):
        """Create default tags."""
        tags = [
            ("urgent", "#ef4444"),
            ("review-needed", "#f59e0b"),
            ("approved", "#22c55e"),
            ("archived", "#6b7280"),
            ("draft", "#3b82f6"),
            ("final", "#8b5cf6"),
        ]
        
        for name, colour in tags:
            tag, created = Tag.objects.get_or_create(
                slug=name,
                defaults={"name": name.replace("-", " ").title(), "colour": colour}
            )
            if created:
                self.stdout.write(f'  Created tag: {name}')

    def create_superuser(self):
        """Create the superuser account."""
        admin_dept = Department.objects.filter(code="ADMIN").first()
        
        if User.objects.filter(email=self.SUPERUSER_EMAIL).exists():
            self.stdout.write(self.style.WARNING(
                f'  Superuser already exists: {self.SUPERUSER_EMAIL}'
            ))
            # Reset password
            user = User.objects.get(email=self.SUPERUSER_EMAIL)
            user.set_password(self.SUPERUSER_PASSWORD)
            user.save()
            self.stdout.write('  Password has been reset.')
            return

        user = User.objects.create_superuser(
            email=self.SUPERUSER_EMAIL,
            password=self.SUPERUSER_PASSWORD,
            first_name=self.SUPERUSER_FIRST_NAME,
            last_name=self.SUPERUSER_LAST_NAME,
        )
        user.department = admin_dept
        user.role = "admin"
        user.must_change_password = False
        user.mfa_enabled = False
        user.save()
        
        self.stdout.write(self.style.SUCCESS('  Created superuser account'))

    def print_credentials(self):
        """Print the login credentials."""
        self.stdout.write('')
        self.stdout.write('=' * 60)
        self.stdout.write(self.style.SUCCESS('SUPERUSER LOGIN CREDENTIALS'))
        self.stdout.write('=' * 60)
        self.stdout.write(f'Email:    {self.SUPERUSER_EMAIL}')
        self.stdout.write(f'Password: {self.SUPERUSER_PASSWORD}')
        self.stdout.write('=' * 60)
        self.stdout.write(self.style.WARNING(
            'WARNING: These are development credentials only!'
        ))
        self.stdout.write('=' * 60)
