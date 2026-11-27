# zacharyduaibes-personalwebsite

Personal portfolio for Zachary Duaibes: backend, infrastructure, and ML engineer studying Computer Science at Carleton.

The theme uses the official Real Madrid colours (white `#FFFFFF`, gold `#FEBE10`, blue `#00529F`, with red `#EE324E` for tiny details) and shapes how you move through the page:

- **Hero:** a giant "DUAIBES" and an outlined 16, plus a player card whose shirt flips to show the name and number. It flips on hover, on click or keyboard, and as you scroll.
- **Kickoff:** an optional prompt (press K, or click or tap) kicks a ball into the player card. It shows once per session and never with reduced motion.
- **Nav:** a match clock (0'–90') that tracks scroll progress, and scrollspy that underlines the current section.
- **Experience:** a career path where each role is a club stop with its own kit, and the ball dribbles from stop to stop.
- **Projects:** a regulation top-down pitch. The team shifts between 4-3-3, 4-4-2, and 3-5-2 as each project card swaps in, with a gold 16 dot for Zachary. Each card has a qualitative "match rating" strip.
- **Skills:** the squad, with shirt-number badges, caps, and "Seen at" hover cards drawn from the résumé.

The site uses no club logos or crests.

All content lives in `src/content/profile.ts` and comes from the résumé in `public/Zachary_Duaibes_Resume.pdf`. See `PLAN.md` for the design concept, build checklist, and open TODOs.

## Stack

- Next.js 16 (App Router), TypeScript, and Tailwind CSS v4
- GSAP + ScrollTrigger for the pinned and scrubbed scroll moments
- Lenis for smooth scrolling
- `prefers-reduced-motion` gets simple fades with no smooth scrolling or pinning

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (pass -p to pick another port)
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
