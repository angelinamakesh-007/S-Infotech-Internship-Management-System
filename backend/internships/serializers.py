from datetime import timedelta

from django.utils import timezone
from rest_framework import serializers

from .models import ApplicationNote, ApplicationStatus, ApplicationStatusLog, InternshipApplication
from .validators import normalise_mobile, validate_resume


class ApplicationCreateSerializer(serializers.ModelSerializer):
    """Public submission. `website` is a honeypot field that real users never see."""
    resume = serializers.FileField(validators=[validate_resume])
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = InternshipApplication
        fields = ["full_name", "email", "mobile", "date_of_birth", "gender", "city", "college", "degree",
                  "department", "year_of_study", "graduation_year", "domain", "mode", "duration",
                  "expected_start_date", "reason", "skills", "resume", "consent_accuracy",
                  "consent_privacy", "website"]

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Spam detected.")
        return value

    def validate_mobile(self, value):
        return normalise_mobile(value)

    def validate_graduation_year(self, value):
        if not 2000 <= value <= 2100:
            raise serializers.ValidationError("Enter a valid graduation year.")
        return value

    def validate_consent_accuracy(self, value):
        if not value:
            raise serializers.ValidationError("You must confirm that the information is accurate.")
        return value

    def validate_consent_privacy(self, value):
        if not value:
            raise serializers.ValidationError("Privacy consent is required.")
        return value

    def validate(self, attrs):
        recent = timezone.now() - timedelta(days=30)
        if InternshipApplication.objects.filter(email__iexact=attrs["email"], domain=attrs["domain"],
                                                created_at__gte=recent).exists():
            raise serializers.ValidationError({"email": "You have already applied for this domain recently."})
        return attrs

    def create(self, validated_data):
        validated_data.pop("website", None)
        validated_data["resume_original_name"] = validated_data["resume"].name[:255]
        return super().create(validated_data)


class ApplicationCreatedSerializer(serializers.ModelSerializer):
    """What the public gets back: no private data."""
    class Meta:
        model = InternshipApplication
        fields = ["reference_id", "full_name", "created_at"]


class NoteSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()

    class Meta:
        model = ApplicationNote
        fields = ["id", "text", "author_name", "created_at"]
        read_only_fields = ["id", "author_name", "created_at"]

    def get_author_name(self, obj):
        return obj.author.get_username() if obj.author else "Deleted user"

    def validate_text(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("Note cannot be empty.")
        return value


class StatusLogSerializer(serializers.ModelSerializer):
    changed_by_name = serializers.SerializerMethodField()

    class Meta:
        model = ApplicationStatusLog
        fields = ["old_status", "new_status", "changed_by_name", "changed_at"]

    def get_changed_by_name(self, obj):
        return obj.changed_by.get_username() if obj.changed_by else "Deleted user"


class ApplicationListSerializer(serializers.ModelSerializer):
    class Meta:
        model = InternshipApplication
        fields = ["id", "reference_id", "full_name", "email", "mobile", "college", "department",
                  "domain", "mode", "status", "created_at"]


class ApplicationDetailSerializer(serializers.ModelSerializer):
    """Full record for staff. The file path and IP address are never exposed."""
    has_resume = serializers.SerializerMethodField()
    notes = NoteSerializer(many=True, read_only=True)
    status_logs = StatusLogSerializer(many=True, read_only=True)

    class Meta:
        model = InternshipApplication
        exclude = ["resume", "ip_address"]

    def get_has_resume(self, obj):
        return bool(obj.resume)


class StatusUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=ApplicationStatus.choices)
