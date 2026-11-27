import shutil
import tempfile

from django.test import override_settings
from django.urls import reverse
from rest_framework.test import APITestCase

from internships.models import ApplicationNote, ApplicationStatusLog, InternshipApplication

from .helpers import User, application_payload, create_staff, make_pdf

TEMP_MEDIA = tempfile.mkdtemp()


@override_settings(MEDIA_ROOT=TEMP_MEDIA, ADMIN_NOTIFICATION_EMAIL="hr@sinfotech.test")
class AdminApiTests(APITestCase):
    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(TEMP_MEDIA, ignore_errors=True)
        super().tearDownClass()

    def setUp(self):
        self.staff = create_staff()
        for name, email, domain in [
            ("Asha Kumar", "asha@example.com", "Software Development"),
            ("Bala Raj", "bala@example.com", "Digital Marketing"),
            ("Chitra Devi", "chitra@example.com", "Software Development"),
        ]:
            res = self.client.post(
                reverse("internship-apply"),
                application_payload(full_name=name, email=email, domain=domain, resume=make_pdf()),
                format="multipart",
            )
            assert res.status_code == 201, res.data
        self.first = InternshipApplication.objects.get(email="asha@example.com")

    def login(self, user=None):
        self.client.force_authenticate(user or self.staff)

    # ---- authorization ----------------------------------------------------
    def test_public_cannot_access_private_endpoints(self):
        pk = self.first.pk
        urls = [
            ("get", reverse("application-list")),
            ("get", reverse("application-detail", args=[pk])),
            ("patch", reverse("application-status", args=[pk])),
            ("post", reverse("application-notes", args=[pk])),
            ("get", reverse("application-resume", args=[pk])),
            ("post", reverse("application-resend-emails", args=[pk])),
        ]
        for method, url in urls:
            res = getattr(self.client, method)(url)
            self.assertEqual(res.status_code, 401, f"{method} {url}")

    def test_non_staff_user_is_forbidden(self):
        student = User.objects.create_user(username="student", password="StrongPass#123")
        self.login(student)
        self.assertEqual(self.client.get(reverse("application-list")).status_code, 403)
        self.assertEqual(self.client.get(reverse("application-resume", args=[self.first.pk])).status_code, 403)

    # ---- list / search / filter / sort / paginate --------------------------
    def test_list_is_paginated(self):
        self.login()
        res = self.client.get(reverse("application-list"), {"page_size": 2})
        self.assertEqual(res.data["count"], 3)
        self.assertEqual(len(res.data["results"]), 2)
        self.assertIsNotNone(res.data["next"])

    def test_search_by_name_email_and_reference(self):
        self.login()
        url = reverse("application-list")
        self.assertEqual(self.client.get(url, {"search": "Bala"}).data["count"], 1)
        self.assertEqual(self.client.get(url, {"search": "chitra@example"}).data["count"], 1)
        self.assertEqual(self.client.get(url, {"search": self.first.reference_id}).data["count"], 1)

    def test_filter_by_domain_status_and_date(self):
        self.login()
        url = reverse("application-list")
        self.assertEqual(self.client.get(url, {"domain": "Software Development"}).data["count"], 2)
        self.assertEqual(self.client.get(url, {"status": "selected"}).data["count"], 0)
        self.assertEqual(self.client.get(url, {"date_from": "2999-01-01"}).data["count"], 0)
        self.assertEqual(self.client.get(url, {"date_from": "2000-01-01", "date_to": "2999-01-01"}).data["count"], 3)

    def test_sorting(self):
        self.login()
        res = self.client.get(reverse("application-list"), {"ordering": "full_name"})
        names = [row["full_name"] for row in res.data["results"]]
        self.assertEqual(names, sorted(names))

    # ---- detail, status, notes ---------------------------------------------
    def test_detail_hides_file_path_and_ip(self):
        self.login()
        res = self.client.get(reverse("application-detail", args=[self.first.pk]))
        self.assertEqual(res.status_code, 200)
        self.assertNotIn("resume", res.data)
        self.assertNotIn("ip_address", res.data)
        self.assertTrue(res.data["has_resume"])

    def test_status_update_is_saved_and_logged(self):
        self.login()
        url = reverse("application-status", args=[self.first.pk])
        res = self.client.patch(url, {"status": "shortlisted"}, format="json")
        self.assertEqual(res.status_code, 200)
        self.first.refresh_from_db()
        self.assertEqual(self.first.status, "shortlisted")
        log = ApplicationStatusLog.objects.get()
        self.assertEqual((log.old_status, log.new_status, log.changed_by), ("new", "shortlisted", self.staff))

    def test_invalid_status_rejected(self):
        self.login()
        res = self.client.patch(reverse("application-status", args=[self.first.pk]), {"status": "hired"}, format="json")
        self.assertEqual(res.status_code, 400)

    def test_add_note(self):
        self.login()
        url = reverse("application-notes", args=[self.first.pk])
        self.assertEqual(self.client.post(url, {"text": "   "}, format="json").status_code, 400)
        res = self.client.post(url, {"text": "Strong profile."}, format="json")
        self.assertEqual(res.status_code, 201)
        note = ApplicationNote.objects.get()
        self.assertEqual(note.author, self.staff)

    # ---- resume ----------------------------------------------------------------
    def test_staff_can_download_resume(self):
        self.login()
        res = self.client.get(reverse("application-resume", args=[self.first.pk]))
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res["Content-Type"], "application/pdf")
        self.assertIn("attachment", res["Content-Disposition"])
        self.assertTrue(b"".join(res.streaming_content).startswith(b"%PDF-"))

    # ---- delete ------------------------------------------------------------------
    def test_only_superuser_can_delete(self):
        self.login()
        url = reverse("application-detail", args=[self.first.pk])
        self.assertEqual(self.client.delete(url).status_code, 403)
        root = User.objects.create_superuser("root", "root@sinfotech.test", "StrongPass#123")
        self.login(root)
        self.assertEqual(self.client.delete(url).status_code, 204)
        self.assertEqual(InternshipApplication.objects.count(), 2)

    def test_resend_emails_endpoint(self):
        self.login()
        res = self.client.post(reverse("application-resend-emails", args=[self.first.pk]))
        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.data["success"])
