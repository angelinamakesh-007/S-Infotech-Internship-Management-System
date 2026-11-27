from django.urls import path

from .views import DashboardStatsView, ExportApplicationsView

urlpatterns = [
    path("dashboard/stats/", DashboardStatsView.as_view(), name="dashboard-stats"),
    path("dashboard/export-applications/", ExportApplicationsView.as_view(), name="dashboard-export"),
]
