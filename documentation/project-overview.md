# Project overview
- `frontend/` React 18 + Vite + React Router + Axios + Lucide icons. Public pages, application form (`components/internship/`), admin portal (`admin/`).
- `backend/` Django + DRF + Simple JWT + CORS. Apps: `accounts` (auth), `internships`, `enquiries`, `dashboard`.
- Resumes are stored in `backend/private_uploads/` (never served publicly) and downloaded only through a staff-only endpoint.
- Private endpoints require a JWT of an active staff user. Deleting an application requires a superuser.
