# API (JSON, base `/api`)
Errors: `{"message": "...", "errors": {field: [..]}}`. Private endpoints need `Authorization: Bearer <access>` from an active staff user (401 if missing, 403 if not staff).

| Method | Path | Access |
|---|---|---|
| POST | /auth/login/ (username or email + password) | public |
| POST | /auth/refresh/ , /auth/logout/ (blacklists refresh) | public / staff |
| GET | /auth/me/ | staff |
| POST | /internships/apply/ (multipart, returns reference_id, full_name, created_at) | public, rate-limited |
| GET | /internships/admin/applications/ ?search= &status= &domain= &mode= &date_from= &date_to= &ordering= &page= &page_size= | staff |
| GET, DELETE | /internships/admin/applications/{id}/ (DELETE: superuser) | staff |
| PATCH | .../{id}/status/ `{status}` | staff |
| POST | .../{id}/notes/ `{text}` | staff |
| GET | .../{id}/resume/ (PDF download) | staff |
| POST | .../{id}/resend-emails/ | staff |
| POST | /contact/submit/ | public, rate-limited |
| GET | /contact/admin/enquiries/ ?search= &status= | staff |
| GET, PATCH | /contact/admin/enquiries/{id}/ (only status, admin_notes) | staff |
| GET | /admin/dashboard/stats/ , /admin/dashboard/export-applications/ (CSV) | staff |
