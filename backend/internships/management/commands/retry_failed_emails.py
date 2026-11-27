from django.core.management.base import BaseCommand
from django.db.models import Q

from internships.models import EmailStatus, InternshipApplication
from internships.services.notifications import send_application_emails


class Command(BaseCommand):
    help = "Retry notification emails that failed or are still pending. Run manually or from cron."

    def handle(self, *args, **options):
        pending = InternshipApplication.objects.filter(
            ~Q(admin_email_status=EmailStatus.SENT) | ~Q(applicant_email_status=EmailStatus.SENT))
        total = pending.count()
        for application in pending:
            send_application_emails(application)
        self.stdout.write(f"Retried {total} application(s).")
