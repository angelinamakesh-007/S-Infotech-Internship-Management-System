# Installation
## Requirements
Python 3.11+, Node 18+, MySQL 8 (the `mysqlclient` package needs MySQL client libraries, e.g. `libmysqlclient-dev` on Ubuntu).

## Database
    CREATE DATABASE sinfotech CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    CREATE USER 'sinfotech'@'localhost' IDENTIFIED BY 'choose-a-strong-password';
    GRANT ALL ON sinfotech.* TO 'sinfotech'@'localhost';

## Backend
    cp .env.example .env     # set DJANGO_SECRET_KEY, DB_*, EMAIL_*, ADMIN_NOTIFICATION_EMAIL
    cd backend
    python -m venv venv && source venv/bin/activate
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py createsuperuser     # this is the admin login; no password is hardcoded
    python manage.py runserver

Generate a secret key: `python -c "from django.core.management.utils import get_random_secret_key as g; print(g())"`

## Gmail SMTP
Enable 2-step verification, create an App Password, then set EMAIL_HOST=smtp.gmail.com, EMAIL_PORT=587, EMAIL_USE_TLS=True, EMAIL_HOST_USER=<your address>, EMAIL_HOST_PASSWORD=<app password>, DEFAULT_FROM_EMAIL, ADMIN_NOTIFICATION_EMAIL. For local testing use EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend.
Retry failed emails: `python manage.py retry_failed_emails` (or the Resend button on an application).

## Frontend
    cd frontend && cp .env.example .env     # VITE_API_URL=http://localhost:8000/api
    npm install && npm run dev              # http://localhost:5173
    npm run build                           # production build in dist/

Admin portal: http://localhost:5173/admin
