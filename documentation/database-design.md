# Database (Django ORM, MySQL)
- `InternshipApplication`: unique `reference_id` (SIT-YYYY-XXXXXX), personal / education / internship fields, resume file, consents, `status`, per-email send status, timestamps. Indexes: status, domain, email, created_at.
- `ApplicationNote`: application, author, text, created_at.
- `ApplicationStatusLog`: application, changed_by, old/new status, changed_at.
- `ContactEnquiry`: name, email, phone, service, message, budget, status, admin_notes, timestamps.
- Users: Django's built-in `User` (staff flag controls admin access).
Export schema: `python manage.py sqlmigrate internships 0001`. Backup: `mysqldump sinfotech > backup.sql`.
