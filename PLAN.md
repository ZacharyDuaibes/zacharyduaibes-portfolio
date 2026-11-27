# Portfolio build plan — Zachary Duaibes

Single source of truth for content: `Zachary_Duaibes_Resume.pdf` (copied to `public/` for download).
Anything the resume doesn't cover is marked `TODO` in code instead of being invented.

## v5 plan: subtract

Goal: one clear focal point per section, no fact twice in a section, short copy. Keep the typography, palette, About layout, Skills jersey grid, Contact, command palette, mobile menu, Dressing Room, and the progress-line ball with its minute counter.

- [x] **Nav**: ZD logo, 5 section links, a compact Pitch/Room toggle (icon + short label), one Résumé button. Remove "No. 16", search and theme toggle (search stays on Ctrl/⌘K; dark mode moves into the palette). The minute rides with the ball on the progress line, inset so it never clips at 100%. Taller bar, solid with a subtle shadow once scrolled. No navy swap over dark sections. Mobile: logo, toggle, hamburger.
- [x] **Hero**: eyebrow "Backend · Infra · ML", the wordmark, the outlined 16 clearly to the right of the letters, one tagline that includes "open to Summer 2027 internships", Kick off (primary) and Résumé (secondary), and small icon links. Remove the pill, the centre circle, the Next Fixture strip and the player card (a compact card moves into About, without the GPA). The ball rests on its own spot. Kick off squashes it, spins it and arcs it into the progress line, then scrolls to About. Back at the top it returns to its spot and can be kicked again.
- [x] **Projects**: one project at a time behind tabs. A small portrait pitch on the left, the card on the right. 6 labelled dots per project, with the gold dot as the core. No legend, formation names or "me" marker. The card has a number, title, one-line description, 2 short bullets, a mini visual and a GitHub link (about 60 words). Mobile: tabs, then the card, with no pitch.
- [x] **Experience**: keep the horizontal timeline. Remove the commentary (ticker and inline) and the matchday labels and kits. Cards get 2 bullets max. Snap to each card after scrolling stops.
- [x] **Wording**: each section heading gets a plain subtitle (About, Experience, Projects, Skills, Contact). Skills drops the cap counts and position labels.
- [x] **Shortcuts**: no key chips on buttons; shortcuts are listed only in `?` and the palette. Esc always closes dialogs and panels.
- [x] **Dressing Room**: nav links jump to the matching room section, the navy shelf bar goes, and the Top 3 tag is readable.
- [x] Verify lint and build at 1440, 1024 and 390, plus reduced motion and Lighthouse; then commit and push.

v5 results: `npm run lint` and `npm run build` pass. Checked 1440×900, 1024×900 and 390×844, the Dressing Room, and reduced motion. No horizontal overflow and no console errors. Kick off flies into the progress line and can be replayed from the top. One wheel tick inside Experience stays on the same card. Esc closes the shortcut list, the palette and room panels.

| Preset (v5) | Performance | Accessibility | Best practices | SEO |
| ----------- | ----------- | ------------- | -------------- | --- |
| Mobile      | 91          | 100           | 100            | 100 |
| Desktop     | 100         | 100           | 100            | 100 |

## v4 plan: two views, "The Pitch" and "The Dressing Room"

Goal: the same content in two views, switched from the nav ("Pitch / Dressing room", key D). The Pitch is the scrolling match story; the Dressing Room is a calm grid a recruiter can scan in seconds. Keep the copy, Lenis + GSAP, the match-minute counter, the career timeline, and the contact section.

- [x] **Design system**: one blue (`#00529F`) plus one navy derived from it (`#00274C`; `#00182E` only as the dark-theme page background), gold as an accent only, red only for live dots. One card surface (white with a thin border on light sections, navy on dark). Labels are at least 12px and darker, and everything passes WCAG AA.
- [x] **Hero**: the giant 16 sits behind the name and is never clipped or covered. The player card is lighter (white with a navy border). The realistic SVG ball is the full stop of "DUAIBES". "Kick off" (or K) sends it up into the nav, where it becomes the scroll-progress ball. A "Next fixture" strip fills the bottom third.
- [x] **Season**: keep the pinned horizontal timeline. The ball passes from stop to stop as each card becomes active, with a one-line commentary caption built from résumé facts. Cards size to their content.
- [x] **Highlights**: a larger pitch in a two-column layout where the pitch stays in view (sticky), and one card style for all three projects. Each project's dots are its real components, labelled and grouped by layer, with the gold 16 as "me: my role". Dots and the card's chips and bullets highlight each other. Dots glide between formations. Tabs use short names. Each mini-visual sits inside its card, all at one size and tone.
- [x] **Squad**: bigger shirt icons, one colour per line, and the hover cards stay. **Contact**: the email sizes with `clamp()` so it never touches the edge.
- [x] **Dressing Room**: shirts on pegs (roles) and trophies on a shelf (projects), with About, Skills, and Contact also present. Clicking opens a focus-trapped side panel (native `<dialog>`) that closes with Esc. Shirts flip with F. Deep links like `/?view=room&item=ross-video` work. The view switch uses the View Transitions API, with no reload, and is instant under reduced motion. The room is lazy-loaded, so the Pitch view pays nothing for it.
- [x] **Controls**: K kick off, D switch view, 1–5 jump to sections (in either view), F flip, Esc close, ? shortcut list. A Ctrl/Cmd+K command palette lists sections, projects, roles, and links. Every action also has a visible button, and shortcuts appear only as subtle hints.
- [x] Verify lint and build; desktop at 1024, 1440, and 1920; mobile; reduced motion; keyboard; Lighthouse 90+. Then commit and push.

v4 results: `npm run lint` and `npm run build` pass. I checked 1024×768, 1440×900, 1920×1080, and 390×844 in both views, plus dark mode, reduced motion, and the deep links `?view=room&item=ross-video` and `?view=room&item=polaris`. Nothing overflows horizontally and the console shows no errors. A scripted keyboard pass covered K, 1–5, D, F, ?, Ctrl+K, Esc with focus return, Tab staying inside panels, and the browser Back button.

| Preset (v4) | Performance | Accessibility | Best practices | SEO |
| ----------- | ----------- | ------------- | -------------- | --- |
| Mobile      | 93          | 100           | 100            | 100 |
| Desktop     | 100         | 100           | 100            | 100 |

Notes:

- **Season pin:** the horizontal season pin needs a viewport at least 1024×800. Shorter laptop screens get the vertical timeline with inline commentary, so the cards and caption always fit.
- **Highlights:** the pitch uses CSS `position: sticky` rather than a GSAP pin. Every dot holds its position in all three formations as CSS variables and glides with a composited transform, so no element crossfades. On phones the pitch turns portrait (attacking upward).
- **Lazy loading:** the Dressing Room, command palette, and shortcut sheet are separate chunks. The Room starts loading when you hover the toggle. The ball renderer loads on kick-off (or after idle) for the hero ball.

## v3 plan: the theme drives navigation and interaction

Goal: keep the structure, copy, and existing Lenis + GSAP motion, and make the football theme something you navigate and play with. A recruiter must still find experience and projects within 5 seconds, so the nav stays plain-language and nothing blocks the content.

Already done in v2: the Real Madrid palette tokens, the realistic rolling ball, and the content fixes (Dec 2027, Stock Decision Engine and its planned stack).

- [x] **Hero, player identity**: Mkhitaryan-style type with a small first name, a giant "DUAIBES", and a huge outlined 16. A shirt that flips from front to back ("DUAIBES 16") on hover, focus, click, and scroll. An F1-style player card shows the name, 16, position "Backend / Infra / ML", club "Carleton CS", and résumé-only stats (GPA 3.90, internships, Top 3 McGill AeroHacks).
- [x] **Kickoff ritual**: a small "Kick off" prompt after load. Pressing Space, Enter, or K, or clicking, kicks the ball into the player card and flips the shirt. It's skippable (Skip button, Escape, or just scrolling), shows once per session (sessionStorage), never appears with reduced motion, and never covers the content.
- [x] **Match clock nav**: scrollspy marks the current section (`aria-current`), and a match minute (0'–90') next to "No. 16" tracks page progress.
- [x] **Career path**: Season cards become club stops on a path. On desktop the path runs through the horizontal track and the ball dribbles along it. Each stop lights up as it's reached, and each card has a mini kit (home, away, or third) carrying the matchday number. On mobile it's a vertical timeline with nodes.
- [x] **Projects on the pitch**: an accurate top-down SVG pitch with thin white and gold lines on striped navy. A pinned scroll moves the player dots between 4-3-3, 4-4-2, and 3-5-2, with a gold 16 dot for me, while the project card swaps in. Cards keep the outlined number, kit tag, title, pitch, bullets, chips, and GitHub link, plus their visual and a qualitative "match rating" strip. Formation tabs (01/02/03) jump between projects from the keyboard. On mobile and with reduced motion, there's a small static pitch header above stacked cards and no pinning.
- [x] **Squad lineup**: skills as a lineup with shirt-number badges and hover cards listing where each skill appears on the résumé, derived from the role and project stacks.
- [x] Reduced motion, keyboard, and Lighthouse checks; build and lint; desktop and mobile screenshots; commit and push.

v3 results: lint and build pass. I checked 1440×900, 1366×768, and 390×844, in light and dark, with reduced motion and with keyboard-only use. Nothing overflows horizontally and the console shows no errors. On mobile the kickoff hint switches to "Tap the ball", the pitch becomes a static header above stacked cards, and the career path becomes a vertical timeline.

| Preset (v3) | Performance | Accessibility | Best practices | SEO |
| ----------- | ----------- | ------------- | -------------- | --- |
| Mobile      | 90–92       | 100           | 100            | 100 |
| Desktop     | 100         | 100           | 100            | 100 |

To keep mobile above 90, two things changed. The giant 16 is drawn as SVG paths, so it doesn't wait for the web font. The kickoff code loads only when it will actually show. GSAP and Lenis still load after the `load` event.

## Design concept: "Matchday at the Bernabéu"

A bold, editorial portfolio that reads like a club's season programme, without any club marks.
Real Madrid shows up through palette, rhythm, and small football details, not logos or crests.

### Palette (official Real Madrid colours, v2)

Brand tokens live as CSS variables (`--rm-white`, `--rm-gold`, `--rm-blue`, `--rm-red`, `--rm-navy`, `--rm-navy-deep`) and are exposed to Tailwind via `@theme inline` (`bg-rm-blue`, `text-rm-gold`, …).

| Token          | Light                | Dark                   | Use                                              |
| -------------- | -------------------- | ---------------------- | ------------------------------------------------ |
| `--bg`         | `#FFFFFF` white      | `#00182E` deep navy    | Page background (Madrid home kit)                |
| `--heading`    | `#00529F` blue       | `#FFFFFF`              | Headings, name, monogram                         |
| `--ink`        | `#00274C` navy       | `#FFFFFF`              | Body text                                        |
| `--muted`      | `#324D67` (8.8:1)    | `#A9C3DA` (9.8:1)      | Secondary text                                   |
| `--gold`       | `#FEBE10`            | `#FEBE10`              | Accents: dots, underlines, numbers, progress bar |
| `--accent-ink` | `#00529F` blue       | `#FEBE10` gold         | Small accent text (gold text never sits on white)|
| `--band`       | `#00274C` navy       | `#00274C`              | Dark sections (season, contact)                  |
| `--rm-red`     | `#EE324E`            | `#EE324E`              | Tiny details only: live dot, terminal light      |

Buttons are blue with white text (7.8:1). Gold text appears only on navy (8.6:1) or blue (4.7:1) backgrounds; on white, gold is decorative and outlined in navy.

Dark mode follows the system by default, with a toggle that persists to `localStorage`.
An inline head script sets the class before first paint, so there's no flash.

### Fonts

- **Big Shoulders** (display): condensed, stadium-signage feel for huge headings and numerals.
- **Instrument Sans** (body): clean and readable.
- **JetBrains Mono** (labels): kit numbers, dates, tech-stack tags.

### Section layout

1. **Nav**: "ZD" monogram, section links, résumé link, theme toggle. Fixed, blurred background.
2. **Hero**: giant name revealed line by line, a headline (backend/infrastructure + ML engineer, Carleton CS), and links (GitHub, LinkedIn, email, résumé). A subtle kit-style shirt-back reads "DUAIBES" over a gold "16" (navy outline), and the badge reads "DUAIBES · 16". A pitch-line SVG background moves with parallax. The scroll cue is a rolling ball.
3. **About**: short and personal, including Carleton facts and Real Madrid. The paragraph highlights word by word as you scroll.
4. **Career, "The Season"** (navy band): five matchdays in chronological order, Gov. of Canada → Ribbon → ZMWebdevs → Ross Video → COMP 2404 TA. On desktop the section pins and scrolls sideways, while a ball rolls along a "touchline" progress bar. On mobile it becomes a vertical timeline.
5. **Projects, "Highlights"**: a pinned section where three full-width kit cards (Home white, Away blue, Third gold) slide up and stack one at a time. Each card has an outlined number, a kit tag, title, one-line pitch, two bullets, tech chips (planned tech is dashed), a GitHub link, and a CSS/SVG visual: a terminal mockup, a holdings/price-shock dashboard, and a drone fleet map. Hover adds tilt, lift, gold glow, and a cursor-follow highlight. Mobile is a plain vertical stack.
6. **Skills, "Squad sheet"**: the four résumé categories as numbered squad lists with hover micro-interactions.
7. **Contact, "Final whistle"**: large CTA with email, LinkedIn, GitHub, and résumé, then the footer.

### Where football shows up

- A faint pitch-line grid (halfway line, centre circle, boxes) behind the hero and contact sections.
- The shirt-number accent (16) and kit-number section indices (01–05).
- Career shown as a season of matchdays, plus a touchline progress bar.
- A realistic 32-panel ball (truncated icosahedron projected onto a sphere, per-panel lighting) in the nav progress line, the hero scroll cue, and the season touchline. It is server-rendered SVG (static fallback, no JS) and the lazy motion bundle repaints it so it rolls with scroll.
- "Hala Madrid" in About. No crests, logos, or club marks anywhere.

### Animation plan (Refokus-quality motion, applied selectively)

- **Lenis** smooth scrolling, synced to the GSAP ticker so ScrollTrigger stays in step.
- **Standout moment 1, Hero**: a CSS keyframe line reveal on load, so it runs at first paint and doesn't wait for JS (good for LCP). On scroll, a scrubbed timeline scales and lifts the name, the shirt-back parallaxes, and the pitch grid drifts.
- **Standout moment 2, Career**: a pinned horizontal scrub on desktop (`gsap.matchMedia`, min-width 1024px). The touchline ball rolls with progress.
- **Standout moment 3, Projects**: a pinned GSAP card stack on desktop. Each kit card slides up over the previous one, which scales down and dims. Visual mockups only animate while on screen.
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

- [x] Clean up: remove previously created site files (already removed in the earlier session; only README/.gitignore remained)
- [x] Import skills into `.cursor/skills/`
- [x] Scaffold Next.js + TS + Tailwind, install GSAP + Lenis
- [x] Content module from résumé (`src/content/profile.ts`), with TODOs for gaps
- [x] Design tokens, fonts, dark mode (no-flash script + toggle)
- [x] Nav + skip link + scroll progress ball
- [x] Hero (CSS reveal, scroll scrub, pitch background, jersey accent)
- [x] About (word-by-word scrub)
- [x] Career season timeline (pinned horizontal on desktop, vertical on mobile)
- [x] Projects stacked pinned cards
- [x] Skills squad sheet
- [x] Contact + footer
- [x] Reduced-motion fallbacks
- [x] SEO: metadata, OG image, robots, sitemap, JSON-LD
- [x] Résumé PDF in `public/`
- [x] `npm run build` + `npm run lint` pass
- [x] Check mobile (375px) and desktop (1440px) layouts, light and dark
- [x] Lighthouse check (perf + a11y ≥ 90)
- [x] README, commit, push, open PR

## Status

Everything in the checklist is done. `npm run lint` and `npm run build` both pass with no errors.

Lighthouse on the production build (`next start`):

| Preset  | Performance | Accessibility | Best practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 93–98       | 100           | 100            | 100 |
| Desktop | 100         | 100           | 100            | 100 |

Mobile LCP is about 2.3–2.9 s, TBT about 120–190 ms, and CLS 0. GSAP, Lenis, and the ball renderer load lazily after first paint. Re-measured after the v2 palette, ball, and Highlights changes.

Layouts checked at 390×844 and 1440×900, in light and dark, with reduced motion, and with keyboard focus order. Nothing overflows horizontally and the console shows no errors.

## TODOs (content not in the résumé)

- [ ] **ZMWebdevs start month**: the résumé only says "2026 – Present" (`src/content/profile.ts`).
- [ ] **Production domain**: `siteUrl` is a placeholder (`https://zacharyduaibes.vercel.app`). Update it after deploying so canonical, OG, and sitemap URLs are correct.
- [ ] **Polaris link**: the résumé links the `fix/local-auth-sim-map` branch. The site links the repo root.
- [ ] **Stock Decision Engine**: shown as "In progress" because no date is known. Current stack is Python; planned stack is FastAPI, PostgreSQL, Redis, Docker, and Go/gRPC.
- [ ] **Résumé PDF**: the site shows graduation as Sep 2023 – Dec 2027, but `public/Zachary_Duaibes_Resume.pdf` still says Apr 2028. Replace the PDF with an updated copy.
- [ ] **Player-card stats**: the brief mentioned "4 internships/roles", but the résumé lists 3 internships and 5 roles, so the card shows 3 and 5 (computed from `experience`).
- [ ] **Dashboard mockup data**: the Stock Decision Engine visual uses clearly labelled sample data, not real holdings.
- [ ] **Project roles (gold 16 dot)**: "Built it", "Building it", and "Built the fleet dashboard" are worded from the résumé bullets. Confirm or adjust them in `projects[].role`.
- [ ] **Pitch lineups**: each project's dots (`projects[].lineup`) use only stack items and bullet facts from the résumé. Reorder or relabel them freely; formations are computed from the line counts.
- [ ] Optional: a headshot or project screenshots. None were provided, so the site uses only type and SVG.
- [ ] Known build notice: Next can't compute fallback metrics for Big Shoulders. This is harmless; CLS is 0.
