import csv
from collections import Counter

from django.db.models import Count
from django.http import HttpResponse
from rest_framework.response import Response
from rest_framework.views import APIView

from enquiries.models import ContactEnquiry, EnquiryStatus
from internships.models import ApplicationStatus, InternshipApplication


class DashboardStatsView(APIView):
    """Live counts straight from the database (nothing hardcoded)."""

    def get(self, request):
        apps = InternshipApplication.objects
        counts = dict(apps.values_list("status").annotate(n=Count("id")))
        applications = {s.value: counts.get(s.value, 0) for s in ApplicationStatus}
        applications["total"] = sum(applications.values())

        enq_counts = dict(ContactEnquiry.objects.values_list("status").annotate(n=Count("id")))
        enquiries = {s.value: enq_counts.get(s.value, 0) for s in EnquiryStatus}
        enquiries["total"] = sum(enquiries.values())

        # Grouped in Python so it works on MySQL without time-zone tables.
        by_month = Counter(d.strftime("%Y-%m") for d in apps.values_list("created_at", flat=True))
        return Response({
            "applications": applications,
            "enquiries": enquiries,
            "by_domain": [{"domain": r["domain"], "total": r["total"]} for r in
                          apps.values("domain").annotate(total=Count("id")).order_by("-total")],
            "by_mode": [{"mode": r["mode"] or "Not specified", "total": r["total"]} for r in
                        apps.values("mode").annotate(total=Count("id")).order_by("-total")],
            "by_month": [{"month": m, "total": t} for m, t in sorted(by_month.items())],
        })


class ExportApplicationsView(APIView):
    """CSV export of applications (staff only)."""

    def get(self, request):
        response = HttpResponse(content_type="text/csv")
        response["Content-Disposition"] = 'attachment; filename="internship_applications.csv"'
        writer = csv.writer(response)
        writer.writerow(["Reference", "Name", "Email", "Mobile", "College", "Department", "Domain",
                         "Mode", "Status", "Submitted"])
        for a in InternshipApplication.objects.all():
            safe = lambda v: "'" + v if str(v).startswith(("=", "+", "-", "@")) else v  # block CSV formula injection
            writer.writerow([a.reference_id, safe(a.full_name), safe(a.email), safe(a.mobile), safe(a.college),
                             safe(a.department), a.domain, a.mode, a.status, a.created_at.strftime("%Y-%m-%d %H:%M")])
        return response
