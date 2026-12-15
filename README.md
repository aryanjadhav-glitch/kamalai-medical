# Kamalai Medical — Online Pharmacy Storefront

Mobile-responsive online ordering and catalog web application built for **Kamalai Medical** (Tilekar Nagar, Pune).

## Live Storefront & Pharmacy Details
- **Live URL:** https://aryanjadhav-glitch.github.io/kamalai-medical/
- **Address:** In front of Panachi Taki, R K Colony Rd, Tilekar Nagar, Yewale Wadi, Katraj, Pune 411048 (`CVVH+RCV`)
- **Store Hours:** 11:00 AM – 11:00 PM Daily
- **Maharashtra FDA Retail Drug License No.:** `MH-PZ3-540818`

## Features
- Live medicine search across 45+ everyday pharmacy items with `Rx Required` and `OTC` badges
- Custom medicine request bar for unlisted prescriptions
- Dynamic ₹149 free-delivery threshold calculator
- Structured order dispatch via WhatsApp (`+91 83083 36602`) with itemized billing and customer address capture
- Client-side customer profile, saved delivery addresses, and 1-click reorder history (`localStorage`)

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Client Storage:** Browser `localStorage`
- **Hosting:** GitHub Pages

## Payment Architecture & Known Limitations
- **Primary Checkout Flow:** Orders dispatch directly to the pharmacy's WhatsApp (`+91 83083 36602`) for SIM-verified customer confirmation and Pay on Delivery with zero gateway fees.
- **UPI QR Limitation:** The inline UPI QR module references a personal (`P2P`) VPA (`8308336602@ybl`) rather than a registered NPCI merchant (`P2M`) gateway, so mobile UPI apps restrict direct web-intent QR execution.
