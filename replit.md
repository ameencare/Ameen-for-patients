# Ameen Home Healthcare - Arabic RTL Web Application

## Overview
A modern Arabic RTL (Right-to-Left) mobile-first web application designed as a Linktree alternative for a home healthcare company. Built with vanilla HTML, CSS, and JavaScript without any frameworks.

## Project Structure
```
/
├── index.html          # Main HTML file with all pages
├── assets/
│   └── logo.png        # Ameen brand logo
├── css/
│   └── styles.css      # All styles with RTL support and animations
├── js/
│   └── main.js         # JavaScript for navigation and form handling
├── server.py           # Simple Python HTTP server
└── replit.md           # This documentation file
```

## Features
- **Home Page**: Bento-style widget dashboard with hero widget, services grid, navigation widgets, social icons, and info widgets
- **Services Section**: 7 clickable service cards (العلاج الطبيعي، العلاج الوظيفي، علاج النطق والبلع، التغذية العلاجية، زيارة الطبيب، التمريض، المرافق الصحي)
- **Service Detail Pages**: Individual pages for each service with full Arabic content, pricing, and booking CTA
- **Cost Calculator**: Treatment plan cost estimator for Physiotherapy and Occupational Therapy with step-by-step form, experience level selection, session duration/count, and instant calculation
- **Specialists Page**: Grid of 10 therapist cards with decorative corners, logo, photo frames, ratings, and full credentials
- **Booking Page**: Complete booking form with service selection

## Technical Details
- **Language**: Arabic (RTL layout)
- **Font**: Cairo (Google Fonts)
- **Color Palette**: Ameen brand gradient - Green (#3EB489) to Blue (#3B9FD8)
- **Design Style**: Bento-style widget dashboard with glassmorphism, varied widget sizes, status pills, and floating blur blobs
- **Widget Layout**: CSS Grid with responsive breakpoints - single column ≤480px, two columns 481px+
- **Responsive**: Mobile-first design with clamp-based typography
- **Brand Assets**: Logo stored in /assets/logo.png

## Running the Application
The application runs on a Flask HTTP server on port 5000.

```bash
python server.py
```

In production (deployment), it runs via gunicorn:
```bash
gunicorn --bind=0.0.0.0:5000 --reuse-port server:app
```

## Lovable (React) App Integration
A second React/TypeScript app (restore-hope-rtl) is merged under `/lovable/`.

- Source: `lovable/` (Vite + React + Tailwind + shadcn/ui)
- Build output: `lovable-dist/` (static files served by server.py)
- Accessible at: `/lovable/`
- Back-link to main site is in `lovable/src/components/Navbar.tsx`

### To rebuild after changes:
```bash
cd lovable && npm run build
```

## Recent Changes
- December 2024: Added 8 new therapists to specialists page (total 10 therapists with styled cards matching reference design)
- December 2024: Styled specialist cards with teal decorative corners, Ameen logo, photo frames with green accents
- December 2024: Added treatment plan cost calculator with pricing for initial assessment and therapy sessions
- December 2024: Added customer reviews carousel with swipe/touch support, auto-slide, and dot navigation
- December 2024: Added external booking integration - all booking buttons link to booking.ameen.care/enquire
- December 2024: Added free consultation button for 4 services (Physiotherapy, Occupational, Speech, Nutrition) linking to Airtable form
- December 2024: Added Services widget with 7 clickable service cards and individual service detail pages
- December 2024: Applied custom gradient background (#4399B4 → #7ABF8A) and solid white widgets
- December 2024: Redesigned to bento-style widget dashboard with varied widget sizes (hero, medium, small)
- December 2024: Updated with Ameen brand logo and green-to-blue gradient color palette
- Initial creation (December 2024)

## User Preferences
- Clean, professional UI
- Card-based design
- Arabic RTL layout
- Mobile-first approach
- No external frameworks
