# Denvya landing page

Pre-launch landing page for Denvya Technologies Private Limited and the ORYN-1 concept.
Vite, React, TypeScript, Tailwind v4, three.js (React Three Fiber), GSAP ScrollTrigger, Lenis and Framer Motion.

## Run locally

```
npm install
npm run dev
```

Open the printed address (usually http://localhost:5173).

## Build

```
npm run build
npm run preview
```

`npm run assets` regenerates the logo and render cut-outs in `public/brand` from `brand-source`.

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel choose "Add New Project", import the repository and keep the detected settings:
   framework Vite, build command `npm run build`, output directory `dist`. `vercel.json` already sets these.
3. Deploy. Every push to the main branch redeploys.

Or from the terminal:

```
npm i -g vercel
vercel
```

## Meta Pixel

Set `VITE_META_PIXEL_ID` (see `.env.example`) in Vercel's environment variables and redeploy. The pixel loads only when the id is present and fires `PageView` on load and `Lead` on a waitlist submission.

## Notes

- The waitlist form only simulates a submission. Wire `onSubmit` in `src/components/sections/Waitlist.tsx` to your CRM endpoint before launch.
- Copy follows the pre-launch guardrails in the handoff: no clinical claims, concepts labelled as in development.
