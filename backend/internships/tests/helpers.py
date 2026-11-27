"""Shared helpers for the backend tests."""
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile

User = get_user_model()

PDF_BYTES = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"


def make_pdf(name="resume.pdf", content=PDF_BYTES):
    return SimpleUploadedFile(name, content, content_type="application/pdf")


def application_payload(**overrides):
    data = {
        "full_name": "Asha Kumar",
        "email": "asha@example.com",
        "mobile": "9876543210",
        "college": "ABC Engineering College",
        "degree": "B.E.",
        "department": "Computer Science",
        "year_of_study": "3rd year",
        "graduation_year": 2028,
        "domain": "Software Development",
        "mode": "Online",
        "duration": "3 months",
        "reason": "I want real-world experience.",
        "skills": "Python, React",
        "consent_accuracy": True,
        "consent_privacy": True,
        "resume": make_pdf(),
    }
    data.update(overrides)
    return data


def create_staff(username="admin1", password="StrongPass#123", **extra):
    return User.objects.create_user(
        username=username, email=extra.pop("email", f"{username}@sinfotech.test"),
        password=password, is_staff=True, **extra,
    )
