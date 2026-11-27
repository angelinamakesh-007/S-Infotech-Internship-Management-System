from django.http import FileResponse, Http404
from django.shortcuts import get_object_or_404
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, generics, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from accounts.permissions import IsAdminStaff, IsSuperUser

from .filters import ApplicationFilter
from .models import ApplicationStatusLog, InternshipApplication
from .serializers import (ApplicationCreatedSerializer, ApplicationCreateSerializer,
                          ApplicationDetailSerializer, ApplicationListSerializer, NoteSerializer,
                          StatusUpdateSerializer)
from .services.notifications import send_application_emails


def client_ip(request):
    return request.META.get("REMOTE_ADDR") or None


class ApplyView(APIView):
    """Public: submit an application. Rate-limited per IP."""
    permission_classes = [AllowAny]
    authentication_classes = []
    parser_classes = [MultiPartParser, FormParser]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "public_submit"

    def post(self, request):
        serializer = ApplicationCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        application = serializer.save(ip_address=client_ip(request))
        send_application_emails(application)  # never raises; the application is already saved
        return Response(ApplicationCreatedSerializer(application).data, status=status.HTTP_201_CREATED)


class ApplicationListView(generics.ListAPIView):
    """Staff: search, filter, sort and paginate."""
    queryset = InternshipApplication.objects.all()
    serializer_class = ApplicationListSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ApplicationFilter
    search_fields = ["full_name", "email", "reference_id"]
    ordering_fields = ["created_at", "full_name", "status", "domain", "college"]
    ordering = ["-created_at"]


class ApplicationDetailView(generics.RetrieveDestroyAPIView):
    """Staff can view. Only a superuser can permanently delete."""
    queryset = InternshipApplication.objects.prefetch_related("notes", "status_logs")
    serializer_class = ApplicationDetailSerializer

    def get_permissions(self):
        return [IsSuperUser()] if self.request.method == "DELETE" else [IsAdminStaff()]


class ApplicationStatusView(APIView):
    def patch(self, request, pk):
        application = get_object_or_404(InternshipApplication, pk=pk)
        serializer = StatusUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        new = serializer.validated_data["status"]
        if new != application.status:
            ApplicationStatusLog.objects.create(application=application, changed_by=request.user,
                                                old_status=application.status, new_status=new)
            application.status = new
            application.save(update_fields=["status", "updated_at"])
        return Response({"id": application.id, "status": application.status})


class ApplicationNoteView(APIView):
    def post(self, request, pk):
        application = get_object_or_404(InternshipApplication, pk=pk)
        serializer = NoteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(application=application, author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class ResumeDownloadView(APIView):
    """Staff-only download. Files live outside any public URL."""

    def get(self, request, pk):
        application = get_object_or_404(InternshipApplication, pk=pk)
        try:
            handle = application.resume.open("rb")
        except (FileNotFoundError, ValueError):
            raise Http404("Resume file not found.")
        return FileResponse(handle, as_attachment=True, content_type="application/pdf",
                            filename=f"{application.reference_id}_resume.pdf")


class ResendEmailsView(APIView):
    def post(self, request, pk):
        application = get_object_or_404(InternshipApplication, pk=pk)
        ok = send_application_emails(application)
        return Response({"success": ok, "admin_email_status": application.admin_email_status,
                         "applicant_email_status": application.applicant_email_status})
