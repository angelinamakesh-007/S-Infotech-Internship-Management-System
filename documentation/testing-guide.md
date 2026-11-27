# Testing
    cd backend
    DB_ENGINE=sqlite DJANGO_DEBUG=True python manage.py test      # quick run on SQLite
    python manage.py test                                         # on MySQL (needs DB access to create test_sinfotech)

Verified in development (SQLite): 39 backend tests pass (submission, validation, PDF checks, duplicates, honeypot, email success/failure/retry, auth, permissions, filters, status, notes, resume download, enquiries, dashboard). The frontend production build succeeds, and a live curl check confirmed apply, login, stats, 401 on private routes and CORS.

NOT verified: MySQL, real SMTP delivery, browser/responsive behaviour, and automated frontend tests. Test these manually:
1. Submit the form with a valid PDF, a non-PDF, a >5 MB PDF and missing fields.
2. Log in at /admin, change a status, add a note, download the resume, resend emails.
3. Check layouts at phone, tablet and desktop widths.
