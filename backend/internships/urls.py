from django.urls import path

from . import views

urlpatterns = [
    path("apply/", views.ApplyView.as_view(), name="internship-apply"),
    path("admin/applications/", views.ApplicationListView.as_view(), name="application-list"),
    path("admin/applications/<int:pk>/", views.ApplicationDetailView.as_view(), name="application-detail"),
    path("admin/applications/<int:pk>/status/", views.ApplicationStatusView.as_view(), name="application-status"),
    path("admin/applications/<int:pk>/notes/", views.ApplicationNoteView.as_view(), name="application-notes"),
    path("admin/applications/<int:pk>/resume/", views.ResumeDownloadView.as_view(), name="application-resume"),
    path("admin/applications/<int:pk>/resend-emails/", views.ResendEmailsView.as_view(), name="application-resend-emails"),
]
