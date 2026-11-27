"""Query-string filters for the admin application list."""
from datetime import datetime, time, timedelta

import django_filters
from django.utils import timezone

from .models import InternshipApplication


def _day_start(day):
    """Midnight at the start of `day` in the project's time zone."""
    return timezone.make_aware(datetime.combine(day, time.min))


class ApplicationFilter(django_filters.FilterSet):
    """
    ?status=new&domain=SEO&date_from=2026-01-01&date_to=2026-01-31

    Date filters use plain datetime ranges instead of the `__date` lookup, because
    MySQL needs its time-zone tables loaded for `__date` to work. This way the
    filters work on any fresh MySQL install.
    """

    date_from = django_filters.DateFilter(method="filter_date_from")
    date_to = django_filters.DateFilter(method="filter_date_to")

    class Meta:
        model = InternshipApplication
        fields = ["status", "domain", "mode"]

    def filter_date_from(self, queryset, name, value):
        return queryset.filter(created_at__gte=_day_start(value))

    def filter_date_to(self, queryset, name, value):
        # "to" is inclusive: everything before the start of the next day.
        return queryset.filter(created_at__lt=_day_start(value + timedelta(days=1)))
