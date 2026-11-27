# S Infotech – Corporate Website & Internship Application Management System

React (Vite) frontend + Django REST Framework backend + MySQL.

## Features
- Multi-page public site built from the original sudhaninfotech.com content
- Internship application form (PDF resume, validation, reference number, duplicate and spam protection)
- Admin portal (JWT login): dashboard stats, applications (search / filter / sort / paginate), status, notes, secure resume download, CSV export, contact enquiries
- Email to admin and applicant (failures never lose an application; retry command included)
- WhatsApp click-to-chat links (nothing is sent automatically)

## Quick start
See `documentation/installation-guide.md`. In short:

    cp .env.example .env            # fill in values
    cd backend && pip install -r requirements.txt
    python manage.py migrate && python manage.py createsuperuser
    python manage.py runserver
    cd ../frontend && cp .env.example .env && npm install && npm run dev

## Tests
    cd backend && python manage.py test        # see documentation/testing-guide.md

## Content gaps (need your input)
- Company statistics: the original site animates its counters from "0+", so real figures could not be read.
- Our Team, mission and vision: not on the original site, so not invented.
- Internship domains: the site lists none; the six company services (+ "Other") are used. Edit `backend/internships/constants.py` and `frontend/src/data/internshipOptions.js`.
- The site header says "Sudhan Infotech Pvt Ltd" while the body says "S Infotech"; confirm the preferred name.
