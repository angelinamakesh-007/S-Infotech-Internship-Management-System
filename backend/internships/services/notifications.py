"""
Email notifications for new internship applications.

Design rule: an email problem must NEVER lose or block an application.
Each send is wrapped in try/except, the outcome is stored on the application
(sent / failed + error text) and failures can be retried later from the admin
dashboard or with:  python manage.py retry_failed_emails
"""
import logging

from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone

from ..models import EmailStatus

logger = logging.getLogger("internships")


def _admin_message(application):
    submitted = timezone.localtime(application.created_at).strftime("%d %b %Y, %I:%M %p")
    link = f"{settings.FRONTEND_URL}/admin/applications/{application.id}"
    return (
        "A new internship application has been submitted.\n\n"
        f"Applicant name : {application.full_name}\n"
        f"Reference no.  : {application.reference_id}\n"
        f"Domain         : {application.domain}\n"
        f"College        : {application.college}\n"
        f"Submitted on   : {submitted}\n\n"
        f"Review it in the admin dashboard:\n{link}\n\n"
        "The resume is not attached. Download it securely from the dashboard."
    )


def _applicant_message(application):
    return (
        f"Dear {application.full_name},\n\n"
        "Thank you for applying for an internship at S Infotech. "
        "We have successfully received your application.\n\n"
        f"Your application reference number: {application.reference_id}\n"
        f"Internship domain: {application.domain}\n\n"
        "Our team will review your application and contact you if your profile "
        "matches our requirements. Please keep your reference number for future "
        "communication.\n\n"
        "Regards,\nS Infotech"
    )


def _send(subject, body, recipient):
    send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [recipient], fail_silently=False)


def send_application_emails(application):
    """
    Send both emails that still need sending and record the outcome.
    Safe to call repeatedly: emails already marked "sent" are skipped.
    Returns True when everything has been sent.
    """
    errors = []

    if application.admin_email_status != EmailStatus.SENT:
        recipient = settings.ADMIN_NOTIFICATION_EMAIL
        if not recipient:
            application.admin_email_status = EmailStatus.FAILED
            errors.append("ADMIN_NOTIFICATION_EMAIL is not configured.")
        else:
            try:
                _send("New Internship Application – S Infotech", _admin_message(application), recipient)
                application.admin_email_status = EmailStatus.SENT
            except Exception as exc:  # noqa: BLE001 - we must never crash the request
                application.admin_email_status = EmailStatus.FAILED
                errors.append(f"Admin email: {exc}")

    if application.applicant_email_status != EmailStatus.SENT:
        try:
            _send(
                "Internship Application Received – S Infotech",
                _applicant_message(application),
                application.email,
            )
            application.applicant_email_status = EmailStatus.SENT
        except Exception as exc:  # noqa: BLE001
            application.applicant_email_status = EmailStatus.FAILED
            errors.append(f"Applicant email: {exc}")

    application.email_last_error = "\n".join(errors)[:2000]
    application.save(
        update_fields=["admin_email_status", "applicant_email_status", "email_last_error", "updated_at"]
    )

    if errors:
        # Log the reference only - not personal data.
        logger.error("Email failure for %s: %s", application.reference_id, "; ".join(errors))
        return False
    return True
