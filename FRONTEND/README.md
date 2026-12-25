# LINPACK Club — VIT Bhopal University (Base Redesign)

A minimalist, monochrome editorial website built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling — inspired by Palomino's high-contrast black-and-white editorial rhythm.

## Routes Included
- `/` — Editorial landing page (Preloader curtain, Hero, Domains marquee, Selected Events 2×2 showcase, Key Figures counters, sticky stacking Tracks, Our Story split, Member Voices stage, Mega CTA curtain, White curtain-reveal Footer with photo-masked `LINPACK` wordmark).
- `/gallery` — Filterable Event Archive (`All`, `Competition`, `Educational`, `Entertainment`).
- `/team` — Faculty Coordinator spotlight & Core Team cards (`/our-team` automatically redirects to `/team`).
- `/resources` — Live MATLAB, Overleaf/LaTeX starter guides, templates, and research spotlight list.
- `/contact` — Editorial inquiry form, campus info, membership form link, and social channels.

## Updating Club Details Later
Almost everything lives in **one file**:
- **`src/data/club.ts`** — Club name, hero tagline, stats, events, tracks, testimonials, team roster, resources, and social links. Look for `// TODO:` comments marking fields carried over from the old site that may need updates (Hack Matrix final schedule/venue, LinkedIn URL, exact MatlabVerse date, updated team headshots, resource links).

### Replacing Imagery
Swap any file in **`public/images/`** (keeping the same filename) to plug in real club photos:
- `hero-bg.jpg` — Hero atmospheric background (16:9)
- `event-hackmatrix.jpg`, `event-matlabverse.jpg`, `event-latent.jpg`, `event-inaugural.jpg` — Event cards & gallery
- `track-matlab.jpg`, `track-overleaf.jpg`, `track-robotics.jpg`, `track-research.jpg` — Stacking track cards
- `story-editorial.jpg` — Our Story portrait photo
- `footer-mask.jpg` — Footer giant `LINPACK` masked texture

### Wiring Up the Contact Form
Update `handleSubmit` in `src/app/contact/page.tsx` with your preferred provider (Formspree, Resend, or a Next.js API route).

## Local Development
```bash
npm install
npm run dev
```

## Build & Deploy to Vercel
```bash
npm run build
npm start
```
Push this folder to your new GitHub repository and import it into Vercel — zero extra config required.
