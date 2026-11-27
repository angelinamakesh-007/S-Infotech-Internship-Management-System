from django.contrib import admin

from .models import ApplicationNote, ApplicationStatusLog, InternshipApplication


@admin.register(InternshipApplication)
class InternshipApplicationAdmin(admin.ModelAdmin):
    list_display = ("reference_id", "full_name", "domain", "status", "created_at")
    list_filter = ("status", "domain")
    search_fields = ("reference_id", "full_name", "email")


admin.site.register(ApplicationNote)
admin.site.register(ApplicationStatusLog)
