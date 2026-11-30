# One Match

Zachary Duaibes’s portfolio brings his work, skills and life off the pitch into one match. Bernabéu Night is the default palette. The header remembers a visitor’s choice of Dark or Light.

The walkout counter opens the hero. Kick off or scroll to scrub the baked ball-and-letter simulation. On desktop, the Experience rail passes the ball through five roles and the Projects board changes formation with the active card. Reduced motion uses the ordinary document flow.

Press K to kick, 1–6 to jump to sections, ? for shortcuts, and Ctrl/⌘ K for the command palette.

## Stack

- Next.js 16 (App Router), TypeScript, and Tailwind CSS v4
- GSAP + ScrollTrigger for the pinned and scrubbed scroll moments
- Lenis for smooth scrolling
- Three.js for the hero ball and Matter.js for the baked desktop kick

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

The site deploys to Cloudflare Workers with OpenNext. In the Worker build settings use:

- Build command: `npx @opennextjs/cloudflare build`
- Deploy command: `npx @opennextjs/cloudflare deploy`

The Worker name in `wrangler.jsonc` is `zacharyduaibes-portfolio`, and the `WORKER_SELF_REFERENCE` binding uses that same name. Set `siteUrl` in `src/content/profile.ts` to the production domain. That URL is used for canonical, Open Graph, and sitemap links.

## Updating content

Edit `src/content/profile.ts` to change experience, projects, skills, or links. To swap the Resume, replace `public/Zachary_Duaibes_Resume.pdf` and keep the file name.
