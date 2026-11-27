"""Custom exception handler so error responses have a consistent shape."""
from rest_framework.views import exception_handler


def api_exception_handler(exc, context):
    """Add a short, safe 'message' to every error response."""
    response = exception_handler(exc, context)
    if response is None:
        return None  # Unhandled errors fall through to Django's 500 page.

    data = response.data
    if isinstance(data, dict) and "detail" in data:
        response.data = {"message": str(data["detail"])}
    elif isinstance(data, dict):
        response.data = {"message": "Please correct the highlighted fields.", "errors": data}
    return response
