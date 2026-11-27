"""Custom permission classes."""
from rest_framework.permissions import BasePermission


class IsAdminStaff(BasePermission):
    """Allow access only to active staff/admin users."""

    message = "You do not have permission to access this resource."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_active and user.is_staff)


class IsSuperUser(BasePermission):
    """Allow access only to superusers (used for destructive actions)."""

    message = "Only a superuser can perform this action."

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_active and user.is_superuser)
