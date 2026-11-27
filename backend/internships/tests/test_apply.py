import shutil
import tempfile
from unittest import mock

from django.core import mail
from django.test import override_settings
from django.urls import reverse
from rest_framework.test import APITestCase

from internships.models import EmailStatus, InternshipApplication

from .helpers import application_payload, make_pdf

TEMP_MEDIA = tempfile.mkdtemp()


@override_settings(MEDIA_ROOT=TEMP_MEDIA, ADMIN_NOTIFICATION_EMAIL="hr@sinfotech.test")
class ApplyTests(APITestCase):
    url = reverse("internship-apply")

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(TEMP_MEDIA, ignore_errors=True)
        super().tearDownClass()

    def post(self, **overrides):
        return self.client.post(self.url, application_payload(**overrides), format="multipart")

    def test_successful_application_is_saved_and_emails_sent(self):
        res = self.post()
        self.assertEqual(res.status_code, 201)
        self.assertEqual(set(res.data), {"reference_id", "full_name", "created_at"})  # nothing private leaked

        app = InternshipApplication.objects.get()
        self.assertTrue(app.reference_id.startswith("SIT-"))
        self.assertEqual(app.mobile, "+919876543210")
        self.assertEqual(app.status, "new")
        self.assertEqual(app.admin_email_status, EmailStatus.SENT)
        self.assertEqual(app.applicant_email_status, EmailStatus.SENT)

        subjects = sorted(m.subject for m in mail.outbox)
        self.assertEqual(
            subjects,
            ["Internship Application Received – S Infotech", "New Internship Application – S Infotech"],
        )
        admin_mail = next(m for m in mail.outbox if m.subject.startswith("New"))
        self.assertIn(app.reference_id, admin_mail.body)
        self.assertEqual(admin_mail.attachments, [])  # resume is never attached

    def test_reference_ids_are_unique(self):
        self.post()
        self.post(email="second@example.com")
        refs = InternshipApplication.objects.values_list("reference_id", flat=True)
        self.assertEqual(len(set(refs)), 2)

    def test_missing_required_fields(self):
        res = self.client.post(self.url, {}, format="multipart")
        self.assertEqual(res.status_code, 400)
        for field in ("full_name", "email", "mobile", "college", "resume", "consent_privacy"):
            self.assertIn(field, res.data["errors"])

    def test_invalid_email_and_mobile(self):
        res = self.post(email="not-an-email", mobile="12ab")
        self.assertEqual(res.status_code, 400)
        self.assertIn("email", res.data["errors"])
        self.assertIn("mobile", res.data["errors"])

    def test_consents_are_required(self):
        res = self.post(consent_accuracy=False, consent_privacy=False)
        self.assertEqual(res.status_code, 400)
        self.assertIn("consent_accuracy", res.data["errors"])
        self.assertIn("consent_privacy", res.data["errors"])

    def test_non_pdf_extension_rejected(self):
        res = self.post(resume=make_pdf("resume.docx"))
        self.assertEqual(res.status_code, 400)

    def test_fake_pdf_content_rejected(self):
        res = self.post(resume=make_pdf("resume.pdf", b"MZ this is an exe"))
        self.assertEqual(res.status_code, 400)
        self.assertIn("resume", res.data["errors"])

    def test_oversized_pdf_rejected(self):
        big = b"%PDF-" + b"0" * (5 * 1024 * 1024 + 10)
        res = self.post(resume=make_pdf("big.pdf", big))
        self.assertEqual(res.status_code, 400)
        self.assertEqual(InternshipApplication.objects.count(), 0)

    def test_duplicate_application_blocked(self):
        self.assertEqual(self.post().status_code, 201)
        res = self.post(resume=make_pdf())
        self.assertEqual(res.status_code, 400)
        self.assertIn("email", res.data["errors"])
        # A different domain is allowed.
        self.assertEqual(self.post(domain="Digital Marketing", resume=make_pdf()).status_code, 201)

    def test_honeypot_blocks_bots(self):
        res = self.post(website="http://spam.example")
        self.assertEqual(res.status_code, 400)
        self.assertEqual(InternshipApplication.objects.count(), 0)

    def test_email_failure_does_not_lose_application(self):
        with mock.patch("internships.services.notifications.send_mail", side_effect=OSError("SMTP down")):
            res = self.post()
        self.assertEqual(res.status_code, 201)
        app = InternshipApplication.objects.get()
        self.assertEqual(app.admin_email_status, EmailStatus.FAILED)
        self.assertEqual(app.applicant_email_status, EmailStatus.FAILED)
        self.assertIn("SMTP down", app.email_last_error)

    def test_retry_command_resends_failed_emails(self):
        from django.core.management import call_command

        with mock.patch("internships.services.notifications.send_mail", side_effect=OSError("down")):
            self.post()
        mail.outbox.clear()
        call_command("retry_failed_emails")
        app = InternshipApplication.objects.get()
        self.assertEqual(app.admin_email_status, EmailStatus.SENT)
        self.assertEqual(app.applicant_email_status, EmailStatus.SENT)
        self.assertEqual(len(mail.outbox), 2)

    def test_missing_admin_email_config_is_recorded(self):
        with override_settings(ADMIN_NOTIFICATION_EMAIL=""):
            self.assertEqual(self.post().status_code, 201)
        app = InternshipApplication.objects.get()
        self.assertEqual(app.admin_email_status, EmailStatus.FAILED)
        self.assertEqual(app.applicant_email_status, EmailStatus.SENT)
