from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APITestCase

from internships.tests.helpers import create_staff

User = get_user_model()


class AuthTests(APITestCase):
    def setUp(self):
        self.staff = create_staff(email="admin@sinfotech.test")

    def test_login_with_username(self):
        res = self.client.post(reverse("auth-login"), {"username": "admin1", "password": "StrongPass#123"})
        self.assertEqual(res.status_code, 200)
        self.assertIn("access", res.data)
        self.assertIn("refresh", res.data)

    def test_login_with_email(self):
        res = self.client.post(
            reverse("auth-login"), {"username": "ADMIN@sinfotech.test", "password": "StrongPass#123"}
        )
        self.assertEqual(res.status_code, 200)

    def test_wrong_password_rejected(self):
        res = self.client.post(reverse("auth-login"), {"username": "admin1", "password": "nope"})
        self.assertEqual(res.status_code, 401)

    def test_non_staff_cannot_log_in(self):
        User.objects.create_user(username="student", password="StrongPass#123")
        res = self.client.post(reverse("auth-login"), {"username": "student", "password": "StrongPass#123"})
        self.assertEqual(res.status_code, 401)

    def test_refresh_and_logout_blacklists_token(self):
        login = self.client.post(reverse("auth-login"), {"username": "admin1", "password": "StrongPass#123"}).data
        refreshed = self.client.post(reverse("auth-refresh"), {"refresh": login["refresh"]})
        self.assertEqual(refreshed.status_code, 200)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login['access']}")
        new_refresh = refreshed.data["refresh"]
        self.assertEqual(self.client.post(reverse("auth-logout"), {"refresh": new_refresh}).status_code, 204)
        self.client.credentials()
        self.assertEqual(self.client.post(reverse("auth-refresh"), {"refresh": new_refresh}).status_code, 401)

    def test_me_requires_login(self):
        self.assertEqual(self.client.get(reverse("auth-me")).status_code, 401)
        self.client.force_authenticate(self.staff)
        self.assertEqual(self.client.get(reverse("auth-me")).status_code, 200)
