from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "is_superuser"]


class AdminTokenSerializer(TokenObtainPairSerializer):
    """Log in with username OR email. Only active staff accounts receive tokens."""

    def validate(self, attrs):
        ident = attrs.get(self.username_field, "")
        if "@" in ident:
            user = User.objects.filter(email__iexact=ident).first()
            if user:
                attrs[self.username_field] = user.get_username()
        data = super().validate(attrs)
        if not self.user.is_staff:
            raise AuthenticationFailed("This account is not authorised for the admin portal.")
        data["user"] = UserSerializer(self.user).data
        return data
