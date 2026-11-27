"use client";

import { useEffect } from "react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import type LenisInstance from "lenis";
import type { Vec } from "@/lib/soccer-ball";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerStatic = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type LenisCtor = typeof import("lenis").default;
type BallLib = typeof import("@/lib/soccer-ball");

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/**
 * Single client island that drives every scroll interaction. Sections stay
 * server-rendered and opt in through data attributes. GSAP, Lenis and the ball
 * renderer are loaded after first paint so they never block the hero.
 */
export function Motion() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }, ball] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
        import("@/lib/soccer-ball"),
      ]);
      if (cancelled) return;
      cleanup = init(gsap, ScrollTrigger, Lenis, ball);
    };

    const schedule =
      window.requestIdleCallback?.bind(window) ??
      ((cb: () => void) => window.setTimeout(cb, 200));
    const onLoad = () => schedule(() => void start(), { timeout: 1500 });
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  return null;
}

/** Returns a painter that rolls one rendered ball about its axis. */
function ballRoller(lib: BallLib, svg: SVGSVGElement | null) {
  if (!svg) return () => {};
  const axis = (svg.dataset.ballAxis ?? "0 0.57 0.82").split(" ").map(Number) as Vec;
  let last = Number.NaN;
  return (angle: number) => {
    if (Math.abs(angle - last) < 0.004) return;
    last = angle;
    lib.paintBall(svg, lib.multiply(lib.axisRotation(axis, angle), lib.BASE_POSE));
  };
}

function init(gsap: Gsap, ScrollTrigger: ScrollTriggerStatic, Lenis: LenisCtor, ball: BallLib) {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis: LenisInstance | null = null;
  const tick = (time: number) => lenis?.raf(time * 1000);

  if (!reduceMotion) {
    lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  // Ball-roll progress indicator in the nav: one CSS variable plus a repaint
  // of the ball so it rolls (distance / radius) as it travels.
  const progress = $("[data-scroll-progress]");
  const clock = $("[data-match-clock]");
  let minute = 0;
  const rollNavBall = reduceMotion ? () => {} : ballRoller(ball, $<SVGSVGElement>("[data-ball='nav']"));
  const progressTrigger = progress
    ? ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          progress.style.setProperty("--p", self.progress.toFixed(4));
          rollNavBall((self.progress * (progress.offsetWidth - 22)) / 11);
          const m = Math.round(self.progress * 90);
          if (clock && m !== minute) {
            minute = m;
            clock.textContent = `${m}'`;
          }
        },
      })
    : null;

  // Visual mockups only animate while their card is on screen.
  const smilSvgs = $$<SVGSVGElement>("svg[data-smil]");
  smilSvgs.forEach((svg) => svg.pauseAnimations());
  const visibility = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        const el = target as HTMLElement;
        el.dataset.inView = String(isIntersecting && !reduceMotion);
        $$<SVGSVGElement>("svg[data-smil]", el).forEach((svg) =>
          isIntersecting && !reduceMotion ? svg.unpauseAnimations() : svg.pauseAnimations()
        );
      });
    },
    { threshold: 0.15 }
  );
  $$("[data-kit-card]").forEach((card) => visibility.observe(card));

  // Kit card hover: tilt toward the cursor and move the highlight with it.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const tiltCards = finePointer && !reduceMotion ? $$("[data-tilt]") : [];
  const onTiltMove = (e: PointerEvent) => {
    const card = e.currentTarget as HTMLElement;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    card.style.setProperty("--rx", `${((0.5 - y) * 3).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((x - 0.5) * 4).toFixed(2)}deg`);
  };
  const onTiltLeave = (e: PointerEvent) => {
    const card = e.currentTarget as HTMLElement;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", onTiltMove);
    card.addEventListener("pointerleave", onTiltLeave);
  });

  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
      wide: "(min-width: 1024px) and (min-height: 720px)",
      tall: "(min-width: 1024px) and (min-height: 760px)",
    },
    (ctx) => {
      const { motion, reduce, wide, tall } = ctx.conditions as Record<string, boolean>;

      // Fallback: plain opacity fades, no transforms, pinning or scrubbing.
      if (reduce) {
        $$("[data-fade]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            duration: 0.6,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        return;
      }

      if (!motion) return;

      root.classList.add("motion-ready");

      // Moment 1 — hero: name lifts and shrinks, shirt-back and pitch parallax.
      const hero = $("[data-hero]");
      if (hero) {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          })
          .to("[data-hero-name]", { yPercent: -22, scale: 0.86, opacity: 0.15 }, 0)
          .to("[data-hero-numeral]", { yPercent: 30, rotate: -4 }, 0)
          .to("[data-hero-pitch]", { yPercent: 14 }, 0)
          .to("[data-hero-card]", { yPercent: -8 }, 0);

        // The player-card shirt turns to show the name and number as you leave the hero.
        gsap.fromTo(
          "[data-shirt-3d]",
          { "--scroll-flip": "0deg" },
          {
            "--scroll-flip": "180deg",
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "45% top", scrub: 0.5 },
          }
        );
      }

      // Scroll cue: the ball rolls down its track, spinning as it travels.
      const cue = $("[data-ball-cue]");
      if (hero && cue) {
        const rollCue = ballRoller(ball, $<SVGSVGElement>("svg", cue));
        const state = { y: 0 };
        const render = () => {
          cue.style.transform = `translate3d(0, ${state.y}px, 0)`;
          rollCue(state.y / 14);
        };
        const cueTl = gsap
          .timeline({ repeat: -1, repeatDelay: 0.25, onUpdate: render })
          .fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, 0)
          .fromTo(state, { y: 0 }, { y: 32, duration: 1.4, ease: "power2.inOut" }, 0)
          .to(state, { y: 38, duration: 0.45, ease: "power1.out" }, 1.4)
          .to(cue, { opacity: 0, duration: 0.45, ease: "none" }, 1.4);
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? cueTl.play() : cueTl.pause()),
        });
      }

      // About: words light up one by one as the paragraph scrolls through.
      $$("[data-scrub-text]").forEach((para) => {
        gsap.fromTo(
          $$(".scrub-word", para),
          { "--lit": 0 },
          {
            "--lit": 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: para, start: "top 82%", end: "bottom 48%", scrub: 0.6 },
          }
        );
      });

      // Section headings and small blocks rise in.
      ScrollTrigger.batch("[data-fade]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 32 },
            { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, overwrite: true }
          ),
      });

      // Moment 2 — career path: pin and scrub horizontally on large screens
      // while the ball dribbles from club stop to club stop.
      const season = $("[data-season]");
      const pin = $("[data-season-pin]");
      const track = $("[data-season-track]");
      const stops = $$("[data-stop]");
      const markStops = (reached: number, active: number) =>
        stops.forEach((stop, i) => {
          stop.dataset.reached = String(i <= reached);
          stop.dataset.active = String(i === active);
        });
      if (wide && season && pin && track && stops.length > 1) {
        season.dataset.horizontal = "true";
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const pathLength = () => stops[stops.length - 1].offsetLeft - stops[0].offsetLeft;
        const pathBall = $("[data-path-ball]");
        const rollPathBall = ballRoller(ball, $<SVGSVGElement>("[data-ball='season']"));
        const last = stops.length - 1;
        let lastActive = -1;

        const seasonTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
          onUpdate() {
            const p = this.progress();
            rollPathBall((p * pathLength()) / 14);
            const active = Math.min(last, Math.floor(p * last + 0.15));
            if (active !== lastActive) {
              lastActive = active;
              markStops(active, active);
            }
          },
        });

        seasonTl
          .to(track, { x: () => -distance() }, 0)
          .to("[data-season-progress]", { scaleX: 1 }, 0)
          .fromTo(pathBall, { x: 0 }, { x: pathLength }, 0);

        $$("[data-season-card]", track).forEach((card) => {
          gsap.fromTo(
            $(".career-card", card),
            { scale: 0.9, yPercent: 6 },
            {
              scale: 1,
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: seasonTl,
                start: "left 95%",
                end: "left 60%",
                scrub: true,
              },
            }
          );
        });
      } else {
        stops.forEach((stop, i) =>
          ScrollTrigger.create({
            trigger: stop,
            start: "top 70%",
            end: "bottom 70%",
            onToggle: (self) => {
              if (self.isActive) markStops(i, i);
              else if (self.direction < 0) markStops(i - 1, i - 1);
            },
          })
        );
      }

      // Moment 3 — highlights: pin the board; the team shifts shape into each
      // project's formation while that project's card swaps in.
      const highlights = $("[data-highlights]");
      const stackPin = $("[data-highlights-pin]");
      const boardGrid = $(".pitch-board");
      const pitchCol = $(".pitch-col");
      const slots = $$("[data-stack-card]");
      const tabs = $$<HTMLAnchorElement>("[data-formation-tab]");
      const setTab = (i: number) =>
        tabs.forEach((tab, j) => (j === i ? tab.setAttribute("aria-current", "true") : tab.removeAttribute("aria-current")));
      let removeTabs = () => {};
      let removeSizing = () => {};

      if (tall && highlights && stackPin && boardGrid && pitchCol && slots.length > 1) {
        highlights.dataset.pinned = "true";
        const n = slots.length;
        const dots = $$("[data-dot]");
        const labels = $$("[data-formation-label]");
        const spots = dots.map((dot) =>
          (dot.dataset.spots ?? "").split(" ").map((pair) => pair.split(",").map(Number))
        );

        const sizeVisual = () =>
          boardGrid.style.setProperty(
            "--visual-h",
            `${Math.max(150, boardGrid.clientHeight - pitchCol.offsetHeight - 20)}px`
          );
        sizeVisual();
        ScrollTrigger.addEventListener("refreshInit", sizeVisual);
        removeSizing = () => {
          ScrollTrigger.removeEventListener("refreshInit", sizeVisual);
          boardGrid.style.removeProperty("--visual-h");
        };

        gsap.set(slots.slice(1), { autoAlpha: 0 });
        gsap.set(labels.slice(1), { autoAlpha: 0 });
        let active = 0;
        const boardTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stackPin,
            start: "top top",
            end: () => `+=${(n - 1) * window.innerHeight * 0.9}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
          onUpdate() {
            const i = Math.min(n - 1, Math.max(0, Math.floor(this.time() + 0.25)));
            if (i !== active) setTab((active = i));
          },
        });

        for (let i = 1; i < n; i++) {
          const at = i - 0.5;
          const f = i % (spots[0]?.length || 1);
          boardTl
            .to(slots[i - 1], { autoAlpha: 0, y: -28, duration: 0.25 }, at)
            .fromTo(slots[i], { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, at + 0.2)
            .fromTo($("[data-kit-number]", slots[i]), { yPercent: 70 }, { yPercent: 0, duration: 0.3 }, at + 0.2)
            .to(labels[i - 1], { autoAlpha: 0, duration: 0.15 }, at)
            .to(labels[i], { autoAlpha: 1, duration: 0.15 }, at + 0.3);
          dots.forEach((dot, d) =>
            boardTl.to(
              dot,
              { left: `${spots[d][f][0]}%`, top: `${spots[d][f][1]}%`, duration: 0.5, ease: "power2.inOut" },
              at
            )
          );
        }
        boardTl.to({}, { duration: 0.5 });

        // Tabs jump to the point in the pin where that formation is set.
        const onTab = (e: MouseEvent) => {
          const st = boardTl.scrollTrigger;
          if (!st) return;
          // Keep Lenis's own anchor handling from scrolling to the hidden card.
          e.preventDefault();
          e.stopPropagation();
          const i = Number((e.currentTarget as HTMLElement).dataset.formationTab);
          const y = st.start + (i / boardTl.duration()) * (st.end - st.start) + 2;
          if (lenis) lenis.scrollTo(y, { duration: 1.1 });
          else window.scrollTo({ top: y, behavior: "auto" });
        };
        tabs.forEach((tab) => tab.addEventListener("click", onTab));
        removeTabs = () => tabs.forEach((tab) => tab.removeEventListener("click", onTab));
      } else {
        slots.forEach((slot, i) => {
          gsap.fromTo(
            slot,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: slot, start: "top 88%", once: true },
            }
          );
          ScrollTrigger.create({
            trigger: slot,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => self.isActive && setTab(i),
          });
        });
      }

      return () => {
        if (season) delete season.dataset.horizontal;
        if (highlights) delete highlights.dataset.pinned;
        stops.forEach((stop) => {
          delete stop.dataset.reached;
          delete stop.dataset.active;
        });
        removeTabs();
        removeSizing();
        setTab(0);
        root.classList.remove("motion-ready");
      };
    }
  );

  // Nav swaps to navy tokens over band sections. Created after the pins so
  // positions account for the pin spacers.
  const nav = $("[data-nav]");
  const bandTriggers: ScrollTriggerInstance[] = [];
  if (nav) {
    const sync = () => nav.classList.toggle("nav-on-band", bandTriggers.some((t) => t.isActive));
    $$("[data-band]").forEach((el) => {
      bandTriggers.push(
        ScrollTrigger.create({ trigger: el, start: "top 64px", end: "bottom 64px", onToggle: sync })
      );
    });
  }

  // Scrollspy: the nav marks the section currently on screen.
  const spyLinks = $$("[data-nav-link]");
  const spyTriggers = Array.from(new Set(spyLinks.map((a) => a.dataset.navLink!))).flatMap((id) => {
    const section = document.getElementById(id);
    if (!section) return [];
    const mark = (on: boolean) =>
      spyLinks
        .filter((a) => a.dataset.navLink === id)
        .forEach((a) => (on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    return [
      ScrollTrigger.create({ trigger: section, start: "top 45%", end: "bottom 45%", onToggle: (self) => mark(self.isActive) }),
    ];
  });

  // Layout settles once web fonts load; re-measure pinned distances.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    mm.revert();
    progressTrigger?.kill();
    bandTriggers.forEach((t) => t.kill());
    spyTriggers.forEach((t) => t.kill());
    spyLinks.forEach((a) => a.removeAttribute("aria-current"));
    visibility.disconnect();
    tiltCards.forEach((card) => {
      card.removeEventListener("pointermove", onTiltMove);
      card.removeEventListener("pointerleave", onTiltLeave);
    });
    nav?.classList.remove("nav-on-band");
    gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
