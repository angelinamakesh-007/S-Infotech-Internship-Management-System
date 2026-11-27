from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("django-admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/internships/", include("internships.urls")),
    path("api/contact/", include("enquiries.urls")),
    path("api/admin/", include("dashboard.urls")),
]
