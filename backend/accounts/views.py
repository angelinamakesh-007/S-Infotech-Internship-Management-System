from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from .permissions import IsAdminStaff
from .serializers import AdminTokenSerializer, UserSerializer


class LoginThrottle(AnonRateThrottle):
    rate = "30/hour"  # slows down password guessing


class LoginView(TokenObtainPairView):
    permission_classes = [AllowAny]
    throttle_classes = [LoginThrottle]
    serializer_class = AdminTokenSerializer


class LogoutView(APIView):
    """Blacklist the refresh token so it can never be used again."""

    permission_classes = [IsAdminStaff]

    def post(self, request):
        try:
            RefreshToken(request.data.get("refresh", "")).blacklist()
        except TokenError:
            pass  # already invalid - the goal (no usable token) is met
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    permission_classes = [IsAdminStaff]

    def get(self, request):
        return Response(UserSerializer(request.user).data)
