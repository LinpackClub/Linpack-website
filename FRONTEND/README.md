# LINPACK Club — Frontend

Frontend web application for **LINPACK Club (VIT Bhopal University)**, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis.

## Tech Stack
- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion & Lenis smooth scroll
- **Icons:** Lucide React
- **Fonts:** Bricolage Grotesque, Newsreader, Geist, IBM Plex Mono

## Routes
| Route | Description |
| :--- | :--- |
| `/` | Landing page (hero, domains marquee, about walkthrough, tracks, interactive impact map, event calendar, member voices, query workbench, flagship highlights, team strip, FAQ, footer) |
| `/gallery` | Filterable event archive and photo gallery |
| `/team` | Faculty coordinator spotlight and core team roster (`/our-team` redirects here) |
| `/resources` | MATLAB & Overleaf/LaTeX starter guides and research spotlight |
| `/contact` | Contact form, campus info, and social links |

## Project Structure
```text
FRONTEND/
├── public/
│   └── linpack/          # Club logo, event posters, portraits, and gallery photos
└── src/
    ├── app/              # App Router pages, layout, and global theme styles
    ├── components/
    │   ├── Navbar.tsx    # Floating pill navbar with light/dark theme toggle
    │   ├── Footer.tsx    # Contact block, updates form, and footer horizon
    │   ├── PrixMarks.tsx # Wave dividers, circuit separator, and floating action button
    │   ├── SmoothScroll.tsx
    │   └── prix/         # Loader, cursor, scroll bar, theme provider, and homepage sections
    └── data/
        └── club.ts       # Centralized club content, events, team, resources, and FAQ responses
```

## Theme & Customization
- **Themes:** Dark mode by default (`data-theme="dark"`), switchable to light mode via the navbar toggle and persisted in `localStorage`.
- **Content:** Update club text, events, team roster, links, and resources in `src/data/club.ts`.
- **Media:** Replace assets inside `public/linpack/` keeping matching filenames.

## Commands
```bash
cd FRONTEND
npm install
npm run dev      # Start local development server (http://localhost:3000)
npm run build    # Create production build
npm run start    # Serve production build
npm run lint     # Run ESLint
```
