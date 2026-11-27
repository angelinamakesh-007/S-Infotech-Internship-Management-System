"""Shared pagination class."""
from rest_framework.pagination import PageNumberPagination


class StandardPagination(PageNumberPagination):
    """10 records per page by default; clients may ask for up to 100."""

    page_size = 10
    page_size_query_param = "page_size"
    max_page_size = 100
