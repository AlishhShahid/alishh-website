# Alishh & Co. — Agency Website

Animated one-page agency website with portfolio inside. Next.js App Router + TypeScript + Three.js 3D hero.

## Run locally
```bash
npm install
npm run dev   # http://localhost:3000
```

## Build
```bash
npm run build
npm start
```

## Deploy (Vercel)
Push this repo to GitHub, then in Vercel: Add New → Project → import the repo → Deploy.
Framework preset (Next.js) is auto-detected; no env vars or build settings needed.

## Structure
- `app/page.tsx` — all sections (hero, services, work, process, about, FAQ, CTA)
- `app/globals.css` — cream/dark-brown/gold design system + animations
- `components/Hero3D.tsx` — Three.js rotating gold torus knot + particles (reduced-motion aware)
- `components/Reveal.tsx` — scroll-reveal wrapper
- `public/work/` — portfolio covers (concept work labelled honestly in UI)
