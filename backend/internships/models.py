import secrets
import uuid

from django.conf import settings
from django.db import models
from django.utils import timezone

from . import constants as c


def resume_upload_path(instance, filename):
    """Random file name: uploaded names can never be guessed, collide or contain path tricks."""
    return f"resumes/{uuid.uuid4().hex}.pdf"


class ApplicationStatus(models.TextChoices):
    NEW = "new", "New"
    UNDER_REVIEW = "under_review", "Under Review"
    SHORTLISTED = "shortlisted", "Shortlisted"
    SELECTED = "selected", "Selected"
    REJECTED = "rejected", "Rejected"


class EmailStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    SENT = "sent", "Sent"
    FAILED = "failed", "Failed"


class InternshipApplication(models.Model):
    reference_id = models.CharField(max_length=30, unique=True, editable=False)
    # Personal
    full_name = models.CharField(max_length=120)
    email = models.EmailField()
    mobile = models.CharField(max_length=20)
    date_of_birth = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=20, blank=True, choices=c.GENDER_CHOICES)
    city = models.CharField(max_length=80, blank=True)
    # Education
    college = models.CharField(max_length=200)
    degree = models.CharField(max_length=120)
    department = models.CharField(max_length=120)
    year_of_study = models.CharField(max_length=20, choices=c.YEAR_CHOICES)
    graduation_year = models.PositiveSmallIntegerField()
    # Internship
    domain = models.CharField(max_length=60, choices=c.DOMAIN_CHOICES)
    mode = models.CharField(max_length=10, blank=True, choices=c.MODE_CHOICES)
    duration = models.CharField(max_length=20, blank=True, choices=c.DURATION_CHOICES)
    expected_start_date = models.DateField(null=True, blank=True)
    reason = models.TextField(blank=True)
    skills = models.TextField(blank=True)
    resume = models.FileField(upload_to=resume_upload_path)
    resume_original_name = models.CharField(max_length=255, blank=True)
    # Declarations
    consent_accuracy = models.BooleanField(default=False)
    consent_privacy = models.BooleanField(default=False)
    # Workflow
    status = models.CharField(max_length=20, choices=ApplicationStatus.choices, default=ApplicationStatus.NEW)
    admin_email_status = models.CharField(max_length=10, choices=EmailStatus.choices, default=EmailStatus.PENDING)
    applicant_email_status = models.CharField(max_length=10, choices=EmailStatus.choices, default=EmailStatus.PENDING)
    email_last_error = models.TextField(blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["status"]), models.Index(fields=["domain"]),
                   models.Index(fields=["email"]), models.Index(fields=["created_at"])]

    def save(self, *args, **kwargs):
        if not self.reference_id:
            self.reference_id = self._new_reference()
        super().save(*args, **kwargs)

    @staticmethod
    def _new_reference():
        while True:
            ref = f"SIT-{timezone.now().year}-{secrets.token_hex(3).upper()}"
            if not InternshipApplication.objects.filter(reference_id=ref).exists():
                return ref

    def __str__(self):
        return f"{self.reference_id} - {self.full_name}"


class ApplicationNote(models.Model):
    application = models.ForeignKey(InternshipApplication, related_name="notes", on_delete=models.CASCADE)
    author = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL, related_name="+")
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]


class ApplicationStatusLog(models.Model):
    """Audit trail of every status change."""
    application = models.ForeignKey(InternshipApplication, related_name="status_logs", on_delete=models.CASCADE)
    changed_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL, related_name="+")
    old_status = models.CharField(max_length=20, choices=ApplicationStatus.choices)
    new_status = models.CharField(max_length=20, choices=ApplicationStatus.choices)
    changed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-changed_at"]
