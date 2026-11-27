from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .models import ContactEnquiry
from .serializers import EnquiryAdminSerializer, EnquiryCreateSerializer


class EnquirySubmitView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "public_submit"

    def post(self, request):
        serializer = EnquiryCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(ip_address=request.META.get("REMOTE_ADDR") or None)
        return Response({"message": "Thank you! We will contact you soon."}, status=status.HTTP_201_CREATED)


class EnquiryListView(generics.ListAPIView):
    queryset = ContactEnquiry.objects.order_by("-created_at")
    serializer_class = EnquiryAdminSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["status", "service"]
    search_fields = ["name", "email", "phone", "service"]
    ordering_fields = ["created_at", "name", "status"]


class EnquiryDetailView(generics.RetrieveUpdateAPIView):
    queryset = ContactEnquiry.objects.all()
    serializer_class = EnquiryAdminSerializer
    http_method_names = ["get", "patch", "head", "options"]
