# zacharyduaibes-personalwebsite

Personal portfolio for Zachary Duaibes: backend, infrastructure, and ML engineer studying Computer Science at Carleton.

The site has two views of the same content, switched from the nav (**Pitch / Room**, or press D):

- **The Pitch** (default) is the scrolling page. Each section is one idea:
  - **Hero:** "ZACHARY DUAIBES", an outlined 16 set off to the right, and one line about Carleton and Summer 2027. **Kick off** (or K) squashes the ball, spins it, and arcs it onto the progress line, then scrolls to About. Scroll back to the top and it returns, ready to kick again.
  - **About:** a short paragraph, a compact player card (no GPA), and a few facts.
  - **Experience:** a horizontal timeline. Scrolling settles on one card at a time.
  - **Projects:** one project at a time. A small portrait pitch (six labelled parts, gold dot at the core) sits beside a short card.
  - **Skills and Contact:** the squad sheet and the final whistle.
- **The Dressing Room** is a calm grid. Roles are shirts on pegs and projects are trophies on a shelf. Each opens a panel (Esc closes it), and every item is deep-linkable, e.g. `/?view=room&item=ross-video`. The same five nav links jump to the matching shelf.

The progress ball carries the match minute with it. Dark mode lives in the command palette.

Keyboard: K kick off, D switch view, 1–5 jump to a section, F flip a shirt, Esc close, ? lists shortcuts, and Ctrl/⌘ K opens the command palette. Shortcut hints are not printed on the buttons. Everything also works with a mouse or touch.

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
