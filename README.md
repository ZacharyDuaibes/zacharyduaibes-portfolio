# zacharyduaibes-personalwebsite

Personal portfolio for Zachary Duaibes: backend, infrastructure, and ML engineer studying Computer Science at Carleton.

The site has two views of the same content, switched from the nav (**Pitch / Dressing room**, or press D):

- **The Pitch** (default) is the scrolling match story:
  - **Hero:** a giant "DUAIBES" with an outlined 16 behind it. The ball is the full stop: press **Kick off** (or K) and it flies into the nav, where it becomes the scroll-progress ball. A light player card sits alongside, and a "Next fixture" strip shows current roles and availability.
  - **Experience:** a pinned horizontal season. The ball is passed to each club as its card becomes active, with a line of commentary drawn from the résumé.
  - **Projects:** a top-down pitch whose players are each project's real components (keeper = foundation, defence = data and reliability, midfield = core logic, attack = interfaces), with the gold 16 as "me: my role". Hovering or focusing a dot highlights the matching chip or bullet in the card, and vice versa.
  - **Skills and Contact:** the squad sheet and the final whistle.
- **The Dressing Room** is a calm grid to scan quickly. Roles are shirts on pegs and projects are trophies on a shelf. Each opens a side panel (Esc closes it, F flips the shirt to "DUAIBES 16"), and every item is deep-linkable, e.g. `/?view=room&item=ross-video`.

Keyboard: K kick off, D switch view, 1–5 jump to a section, F flip, Esc close, ? lists shortcuts, and Ctrl/⌘ K opens a command palette. Everything also works with mouse or touch.

The palette uses the official Real Madrid colours: white `#FFFFFF`, blue `#00529F` with one navy derived from it, gold `#FEBE10` as an accent only, and red `#EE324E` for live dots.

The site uses no club logos or crests.

All content lives in `src/content/profile.ts` and comes from the résumé in `public/Zachary_Duaibes_Resume.pdf`. See `PLAN.md` for the design concept, build checklist, and open TODOs.

## Stack

- Next.js 16 (App Router), TypeScript, and Tailwind CSS v4
- GSAP + ScrollTrigger for the pinned and scrubbed scroll moments
- Lenis for smooth scrolling
- The View Transitions API for the Pitch / Dressing Room switch (instant when unsupported)
- `prefers-reduced-motion` gets simple fades with no smooth scrolling, pinning, flying ball, or view animation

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
