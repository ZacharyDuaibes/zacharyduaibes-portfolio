# zacharyduaibes-personalwebsite

Personal portfolio for Zachary Duaibes: backend, infrastructure, and ML engineer studying Computer Science at Carleton.

The theme is a matchday programme in white, gold, and navy, with pitch-line grids, a career "season" timeline, a jersey-number accent, and a ball-roll scroll indicator. The site uses no club logos or crests.

All content lives in `src/content/profile.ts` and comes from the résumé in `public/Zachary_Duaibes_Resume.pdf`. See `PLAN.md` for the design concept, build checklist, and open TODOs.

## Stack

- Next.js 16 (App Router), TypeScript, and Tailwind CSS v4
- GSAP + ScrollTrigger for the pinned and scrubbed scroll moments
- Lenis for smooth scrolling
- `prefers-reduced-motion` gets simple fades with no smooth scrolling or pinning

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run lint
npm run build && npm run start
```

## Deploy

Import the repo into [Vercel](https://vercel.com/new). The defaults work with no extra configuration. After the first deploy, set `siteUrl` in `src/content/profile.ts` to the production domain. That URL is used for canonical, Open Graph, and sitemap links.

## Updating content

Edit `src/content/profile.ts` to change experience, projects, skills, or links. To swap the résumé, replace `public/Zachary_Duaibes_Resume.pdf` and keep the file name.
