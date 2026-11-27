from django.urls import path
from . import views

urlpatterns = [
    path("submit/", views.EnquirySubmitView.as_view(), name="enquiry-submit"),
    path("admin/enquiries/", views.EnquiryListView.as_view(), name="enquiry-list"),
    path("admin/enquiries/<int:pk>/", views.EnquiryDetailView.as_view(), name="enquiry-detail"),
]
