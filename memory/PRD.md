# Street Tales Productions — PRD

## Original problem
Award-worthy website for **Street Tales Productions** (real Indian film production co.), founded by Rajesh Kumar Yadav and Krishna Pandey. End-to-end film craft — from concept writing to final finishing — for films, series and shows. Awwwards-caliber execution: kinetic hero with masked reveals, editorial marquee, numbered manifesto chapters, filmography with spotlight-clipped cards, founders spreads, journal, contact form, admin dashboard.

## Personas
- **Studio / streamer commissioner** browsing filmography & founders to evaluate partnership.
- **Producer / writer / director** submitting a project pitch via contact form.
- **Founders (admin)** reviewing enquiries in `/admin` dashboard.

## Architecture
- **Backend** — FastAPI (`/app/backend/server.py`), MongoDB (motor), JWT admin auth (bcrypt + pyjwt), Emergent-managed Resend for notification emails.
- **Frontend** — React 19 + React Router, Tailwind + shadcn/ui, framer-motion (scroll reveals + masked hero), Lenis smooth momentum scroll, react-fast-marquee, Sonner toaster, custom cursor.
- **Design** — Editorial luxury cinematic: Cormorant Garamond serif + Manrope sans, obsidian `#050505`, cream `#F7F5F0`, gold accent `#CBA36A`, fixed film-grain SVG overlay, vignette hero.

## Implemented (Aug 2025)
- ✅ Kinetic hero: line-by-line masked reveal, filmstrip parallax layer, vignette.
- ✅ Editorial marquee (react-fast-marquee) between sections.
- ✅ "The Craft" — 5 numbered manifesto chapters (Concept · Development · Production · Post · Finishing) with alternating spreads and scroll reveals.
- ✅ Filmography — 17 seeded credits (Delhi Crime, Boong, Sacred Games, Kaala Paani, Jaadugar, Cartel, etc.), category filters, spotlight-clipped cards, highlight bento tiles.
- ✅ Founders section — magazine-style spreads with pull-quotes.
- ✅ Journal — 3 seeded editorial posts.
- ✅ Contact form (name, email, subject, project stage, message) → MongoDB + Resend email → owner inbox.
- ✅ Sonner toasts, custom cursor with hover labels, Lenis smooth scroll.
- ✅ JWT admin auth. Seeded admin (`admin@streettales.co` / `StreetTales@2025`).
- ✅ `/admin/login` + `/admin` dashboard — inbox with stats, filters, detail pane, mark read/archived, reply-mailto, delete, logout.

## Backlog / Next
- **P1** — Wire the real founders' email into `OWNER_EMAIL` (backend `.env`) so enquiries land in Rajesh's inbox instead of the test address.
- **P1** — Replace placeholder Unsplash portraits with real founder photographs when supplied.
- **P2** — Individual film case-study pages (`/work/:slug`) with stills, credits, streaming links.
- **P2** — Blog CMS: allow admin to add/edit journal entries from the dashboard.
- **P2** — Newsletter capture (Resend audience) in the footer.
- **P3** — Casting / careers submission portal with file uploads (headshots, reels).
