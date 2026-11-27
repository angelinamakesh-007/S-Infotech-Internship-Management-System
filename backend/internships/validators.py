from django.conf import settings
from rest_framework import serializers


def validate_resume(file):
    """PDF only, max 5 MB. Checks extension, size AND the real PDF header bytes."""
    if not file.name.lower().endswith(".pdf"):
        raise serializers.ValidationError("Resume must be a PDF file.")
    if file.size > settings.MAX_RESUME_BYTES:
        raise serializers.ValidationError("Resume must be 5 MB or smaller.")
    header = file.read(5)
    file.seek(0)
    if header != b"%PDF-":
        raise serializers.ValidationError("The uploaded file is not a valid PDF.")
    return file


def normalise_mobile(value):
    """Return +91XXXXXXXXXX for a valid Indian mobile number, else raise."""
    import re
    cleaned = re.sub(r"[\s\-]", "", value)
    match = re.fullmatch(r"(?:\+91|91|0)?([6-9]\d{9})", cleaned)
    if not match:
        raise serializers.ValidationError("Enter a valid 10-digit Indian mobile number.")
    return "+91" + match.group(1)
