from rest_framework import serializers

from internships.validators import normalise_mobile

from .constants import SERVICE_CHOICES
from .models import ContactEnquiry


class EnquiryCreateSerializer(serializers.ModelSerializer):
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)  # honeypot
    message = serializers.CharField(min_length=10, max_length=3000)

    class Meta:
        model = ContactEnquiry
        fields = ["name", "email", "phone", "service", "message", "budget", "website"]

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Spam detected.")
        return value

    def validate_phone(self, value):
        return normalise_mobile(value)

    def validate_service(self, value):
        if value not in SERVICE_CHOICES:
            raise serializers.ValidationError("Choose a service from the list.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)


class EnquiryAdminSerializer(serializers.ModelSerializer):
    """Staff may change only status and admin_notes."""
    class Meta:
        model = ContactEnquiry
        exclude = ["ip_address"]
        read_only_fields = ["name", "email", "phone", "service", "message", "budget",
                            "created_at", "updated_at"]
