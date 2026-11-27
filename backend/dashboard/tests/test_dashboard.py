from django.urls import reverse
from rest_framework.test import APITestCase

from internships.models import InternshipApplication
from internships.tests.helpers import create_staff


def make(i, status, domain="Software Development"):
    return InternshipApplication.objects.create(
        full_name=f"Student {i}", email=f"s{i}@example.com", mobile="+919876543210",
        college="C", degree="B.E.", department="CSE", year_of_study="3rd year",
        graduation_year=2028, domain=domain, resume="resumes/x.pdf", status=status,
    )


class DashboardTests(APITestCase):
    def test_requires_staff(self):
        self.assertEqual(self.client.get(reverse("dashboard-stats")).status_code, 401)

    def test_stats_come_from_database(self):
        make(1, "new"); make(2, "new"); make(3, "selected", "Digital Marketing"); make(4, "rejected")
        self.client.force_authenticate(create_staff())
        data = self.client.get(reverse("dashboard-stats")).data
        apps = data["applications"]
        self.assertEqual(apps["total"], 4)
        self.assertEqual((apps["new"], apps["selected"], apps["rejected"], apps["shortlisted"], apps["under_review"]), (2, 1, 1, 0, 0))
        self.assertEqual({row["domain"]: row["total"] for row in data["by_domain"]},
                         {"Software Development": 3, "Digital Marketing": 1})

    def test_csv_export(self):
        make(1, "new")
        self.client.force_authenticate(create_staff())
        res = self.client.get(reverse("dashboard-export"))
        self.assertEqual(res.status_code, 200)
        self.assertIn("Student 1", res.content.decode())
