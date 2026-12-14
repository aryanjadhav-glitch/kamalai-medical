# Kamalai Medical — Online Pharmacy Storefront

Mobile-responsive online ordering and catalog web application built for **Kamalai Medical** (Tilekar Nagar, Pune).

## Live Storefront
- **URL:** https://aryanjadhav-glitch.github.io/kamalai-medical/
- **Location:** In front of Panachi Taki, R K Colony Rd, Tilekar Nagar, Yewale Wadi, Katraj, Pune 411048

## Current Features (v1 — Static Production Build)
- Live medicine search across 45+ everyday pharmacy items with `Rx Required` and `OTC` badges
- Custom medicine request bar for unlisted prescriptions
- Dynamic ₹149 free-delivery threshold calculator
- Direct zero-fee UPI QR and mobile deep-link checkout (`8308336602@ybl`)
- Structured order dispatch via WhatsApp (`+91 83083 36602`) with itemized billing and customer address capture
- Client-side profile, saved delivery addresses, and 1-click reorder history

## Planned Upgrade (v2 — Full-Stack & AppSec)
- **Backend:** Python FastAPI REST API with JWT role-based authentication
- **Database:** PostgreSQL schema tracking medicine batches, expiry dates, stock levels, and order lifecycles
- **Testing & Security:** Automated `pytest` suite covering checkout integrity and OWASP Top 10 hardening
