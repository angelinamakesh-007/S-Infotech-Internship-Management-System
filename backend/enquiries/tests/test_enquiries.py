from django.urls import reverse
from rest_framework.test import APITestCase

from enquiries.models import ContactEnquiry
from internships.tests.helpers import create_staff


def payload(**extra):
    data = {
        "name": "Ravi",
        "email": "ravi@example.com",
        "phone": "9123456780",
        "service": "E-Commerce",
        "message": "We need an online store for our shop.",
        "budget": "50,000",
    }
    data.update(extra)
    return data


class EnquiryTests(APITestCase):
    def test_public_can_submit(self):
        res = self.client.post(reverse("enquiry-submit"), payload(), format="json")
        self.assertEqual(res.status_code, 201)
        self.assertEqual(ContactEnquiry.objects.get().phone, "+919123456780")

    def test_validation_and_honeypot(self):
        url = reverse("enquiry-submit")
        self.assertEqual(self.client.post(url, payload(service="Cooking"), format="json").status_code, 400)
        self.assertEqual(self.client.post(url, payload(message="short"), format="json").status_code, 400)
        self.assertEqual(self.client.post(url, payload(website="x"), format="json").status_code, 400)
        self.assertEqual(ContactEnquiry.objects.count(), 0)

    def test_public_cannot_list(self):
        self.assertEqual(self.client.get(reverse("enquiry-list")).status_code, 401)

    def test_staff_can_search_update_status_and_notes(self):
        self.client.post(reverse("enquiry-submit"), payload(), format="json")
        self.client.post(reverse("enquiry-submit"), payload(name="Meena", email="m@example.com"), format="json")
        self.client.force_authenticate(create_staff())

        listing = self.client.get(reverse("enquiry-list"), {"search": "Meena"})
        self.assertEqual(listing.data["count"], 1)

        pk = ContactEnquiry.objects.get(name="Meena").pk
        res = self.client.patch(
            reverse("enquiry-detail", args=[pk]),
            {"status": "in_progress", "admin_notes": "Called client.", "name": "HACKED"},
            format="json",
        )
        self.assertEqual(res.status_code, 200)
        enquiry = ContactEnquiry.objects.get(pk=pk)
        self.assertEqual((enquiry.status, enquiry.admin_notes, enquiry.name), ("in_progress", "Called client.", "Meena"))
