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
    schedule(() => void start(), { timeout: 1200 });

    return () => {
      cancelled = true;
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
  const rollNavBall = reduceMotion ? () => {} : ballRoller(ball, $<SVGSVGElement>("[data-ball='nav']"));
  const progressTrigger = progress
    ? ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          progress.style.setProperty("--p", self.progress.toFixed(4));
          rollNavBall((self.progress * (progress.offsetWidth - 22)) / 11);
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
  const tiltCards = finePointer && !reduceMotion ? $$("[data-kit-card]") : [];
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
    },
    (ctx) => {
      const { motion, reduce, wide } = ctx.conditions as Record<string, boolean>;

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
          .to("[data-hero-pitch]", { yPercent: 14 }, 0);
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

      // Moment 2 — career season: pin and scrub horizontally on large screens.
      const season = $("[data-season]");
      const pin = $("[data-season-pin]");
      const track = $("[data-season-track]");
      if (wide && season && pin && track) {
        season.dataset.horizontal = "true";
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const progressBar = $("[data-season-progress]");
        const ballTravel = () => (progressBar?.offsetWidth ?? 0) - 28;
        const rollSeasonBall = ballRoller(ball, $<SVGSVGElement>("[data-ball='season']"));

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
            rollSeasonBall((this.progress() * ballTravel()) / 14);
          },
        });

        seasonTl
          .to(track, { x: () => -distance() }, 0)
          .to(progressBar, { scaleX: 1 }, 0)
          .fromTo("[data-season-ball]", { x: 0 }, { x: ballTravel }, 0);

        $$("[data-season-card]", track).forEach((card) => {
          gsap.fromTo(
            card,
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
      }

      // Moment 3 — highlights: pin the section and deal the kit cards on top
      // of each other; the card underneath recedes and dims.
      const highlights = $("[data-highlights]");
      const stackPin = $("[data-highlights-pin]");
      const cards = $$("[data-stack-card]");
      if (wide && highlights && stackPin && cards.length > 1) {
        highlights.dataset.pinned = "true";
        gsap.set(cards.slice(1), { yPercent: 112 });

        const stackTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stackPin,
            start: "top top",
            end: () => `+=${(cards.length - 1) * window.innerHeight * 0.95}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        cards.forEach((card, i) => {
          if (i === 0) return;
          const prev = cards[i - 1];
          const at = i - 1;
          stackTl
            .to(card, { yPercent: 0, ease: "power1.out" }, at)
            .fromTo($("[data-kit-number]", card), { yPercent: 60 }, { yPercent: 0 }, at)
            .fromTo($("[data-kit-visual]", card), { y: 80 }, { y: 0, ease: "power1.out" }, at)
            .to($("[data-card-inner]", prev), { scale: 0.92, yPercent: -3 }, at)
            .to($("[data-card-shade]", prev), { opacity: 0.28, ease: "power1.in" }, at);
        });
        stackTl.to({}, { duration: 0.25 });
      } else {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            }
          );
        });
      }

      return () => {
        if (season) delete season.dataset.horizontal;
        if (highlights) delete highlights.dataset.pinned;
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

  // Layout settles once web fonts load; re-measure pinned distances.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    mm.revert();
    progressTrigger?.kill();
    bandTriggers.forEach((t) => t.kill());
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
