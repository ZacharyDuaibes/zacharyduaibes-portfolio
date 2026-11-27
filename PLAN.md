# Portfolio build plan — Zachary Duaibes

Single source of truth for content: `Zachary_Duaibes_Resume.pdf` (copied to `public/` for download).
Anything the resume doesn't cover is marked `TODO` in code instead of being invented.

## Design concept: "Matchday at the Bernabéu"

A bold, editorial portfolio that reads like a club's season programme, without any club marks.
Real Madrid shows up through palette, rhythm, and small football details, not logos or crests.

### Palette (white / gold / navy)

| Token        | Light ("home kit")   | Dark ("night match") | Use                              |
| ------------ | -------------------- | -------------------- | -------------------------------- |
| `--bg`       | `#F6F3EA` ivory      | `#060D1F` deep navy  | Page background (60%)            |
| `--surface`  | `#FFFFFF`            | `#0B1630`            | Cards                            |
| `--ink`      | `#0A1A3F` navy       | `#F4F1E8` ivory      | Primary text (30%)               |
| `--muted`    | `#4F5B76`            | `#9AA5BD`            | Secondary text (≥ 4.5:1)         |
| `--gold`     | `#C9A23A`            | `#E0B84C`            | Decorative accents (10%)         |
| `--gold-ink` | `#7A5C0E`            | `#E0B84C`            | Gold used as small text (AA)     |
| `--band`     | `#0A1A3F` navy band  | `#0B1630`            | Inverted "night" section (career)|

Dark mode follows the system by default, with a toggle that persists to `localStorage`.
An inline head script sets the class before first paint, so there's no flash.

### Fonts

- **Big Shoulders** (display): condensed, stadium-signage feel for huge headings and numerals.
- **Instrument Sans** (body): clean and readable.
- **JetBrains Mono** (labels): kit numbers, dates, tech-stack tags.

### Section layout

1. **Nav**: "ZD" monogram, section links, résumé link, theme toggle. Fixed, blurred background.
2. **Hero**: giant name revealed line by line, a headline (backend/infrastructure + ML engineer, Carleton CS), and links (GitHub, LinkedIn, email, résumé). A jersey-back accent reads "DUAIBES 28" (Class of 2028, from the résumé) with an outline "28" numeral behind it. A pitch-line SVG background moves with parallax. The scroll cue is a rolling ball.
3. **About**: short and personal, including Carleton facts and Real Madrid. The paragraph highlights word by word as you scroll.
4. **Career, "The Season"** (navy band): five matchdays in chronological order, Gov. of Canada → Ribbon → ZMWebdevs → Ross Video → COMP 2404 TA. On desktop the section pins and scrolls sideways, while a ball rolls along a "touchline" progress bar. On mobile it becomes a vertical timeline.
5. **Projects, "Highlights"**: three stacked cards that pin and slide over each other one at a time. Each card scales down a little as the next one arrives. Cards show the tech stack, description, and GitHub link.
6. **Skills, "Squad sheet"**: the four résumé categories as numbered squad lists with hover micro-interactions.
7. **Contact, "Final whistle"**: large CTA with email, LinkedIn, GitHub, and résumé, then the footer.

### Where football shows up

- A faint pitch-line grid (halfway line, centre circle, boxes) behind the hero and contact sections.
- The jersey-number accent ("28") and kit-number section indices (01–06).
- Career shown as a season of matchdays, plus a touchline progress bar.
- A ball-roll scroll indicator: a fixed top progress line where the ball rotates as it travels.
- "Hala Madrid" in About. No crests, logos, or club marks anywhere.

### Animation plan (Refokus-quality motion, applied selectively)

- **Lenis** smooth scrolling, synced to the GSAP ticker so ScrollTrigger stays in step.
- **Standout moment 1, Hero**: a CSS keyframe line reveal on load, so it runs at first paint and doesn't wait for JS (good for LCP). On scroll, a scrubbed timeline scales and lifts the name, the "28" numeral parallaxes, and the pitch grid drifts.
- **Standout moment 2, Career**: a pinned horizontal scrub on desktop (`gsap.matchMedia`, min-width 1024px). The touchline ball rolls with progress.
- **Standout moment 3, Projects**: a CSS-sticky stack (works without JS). A GSAP scrub scales and dims each previous card.
- **Supporting motion**: word-by-word scrub in About, batch fade-ups for headings, 150–300 ms hover micro-interactions.
- **`prefers-reduced-motion`**: no Lenis, no pinning, no scrubbing. Simple opacity fades only, and the hero shows instantly.
- **Performance**: animate only transforms and opacity, ship no images except the favicon, self-host fonts via `next/font`, keep the content server-rendered, and keep the animation code in one small client island.

### Tech

Next.js (App Router) + TypeScript + Tailwind CSS v4 + GSAP/ScrollTrigger + Lenis. Deploys to Vercel with zero config.
No component library: the site has no dialogs or forms, so the bundle stays lean for Lighthouse.

### Imported skills (`.cursor/skills/`, from spencerpauly/awesome-cursor-skills, CC0)

using-ui-stack, accessibility-auditing, responsive-testing, auditing-performance, dark-mode-testing, writing-copy, visual-qa-testing, seo-auditing.
Key rules followed: 8px spacing grid, 60-30-10 colour, ≥ 4.5:1 contrast, 44px touch targets, visible focus rings, skip link, semantic landmarks, one `h1`, metadata/OG/robots/sitemap, reduced motion.

## Build checklist

- [ ] Clean up: remove previously created site files (already removed in the earlier session; only README/.gitignore remained)
- [ ] Import skills into `.cursor/skills/`
- [ ] Scaffold Next.js + TS + Tailwind, install GSAP + Lenis
- [ ] Content module from résumé (`src/content/profile.ts`), with TODOs for gaps
- [ ] Design tokens, fonts, dark mode (no-flash script + toggle)
- [ ] Nav + skip link + scroll progress ball
- [ ] Hero (CSS reveal, scroll scrub, pitch background, jersey accent)
- [ ] About (word-by-word scrub)
- [ ] Career season timeline (pinned horizontal on desktop, vertical on mobile)
- [ ] Projects stacked pinned cards
- [ ] Skills squad sheet
- [ ] Contact + footer
- [ ] Reduced-motion fallbacks
- [ ] SEO: metadata, OG image, robots, sitemap, JSON-LD
- [ ] Résumé PDF in `public/`
- [ ] `npm run build` + `npm run lint` pass
- [ ] Check mobile (375px) and desktop (1440px) layouts, light and dark
- [ ] Lighthouse check (perf + a11y ≥ 90)
- [ ] README, commit, push, open PR

## TODOs (content not in the résumé)

_Filled in as the build progresses._
