"use client";

import { useEffect } from "react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import type LenisInstance from "lenis";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerStatic = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type LenisCtor = typeof import("lenis").default;

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/**
 * Single client island that drives every scroll interaction. Sections stay
 * server-rendered and opt in through data attributes. GSAP and Lenis are
 * loaded after first paint so they never block the hero.
 */
export function Motion() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      cleanup = init(gsap, ScrollTrigger, Lenis);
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

function init(gsap: Gsap, ScrollTrigger: ScrollTriggerStatic, Lenis: LenisCtor) {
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

  // Ball-roll progress indicator in the nav (cheap: one CSS variable).
  const progress = $("[data-scroll-progress]");
  const progressTrigger = progress
    ? ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => progress.style.setProperty("--p", self.progress.toFixed(4)),
      })
    : null;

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

      // Moment 1 — hero: name lifts and shrinks, numeral and pitch parallax.
      const hero = $("[data-hero]");
      if (hero) {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          })
          .to("[data-hero-name]", { yPercent: -22, scale: 0.86, opacity: 0.15 }, 0)
          .to("[data-hero-numeral]", { yPercent: 38, rotate: -4 }, 0)
          .to("[data-hero-pitch]", { yPercent: 14 }, 0);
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

      // Moment 3 — project stack: each card recedes as the next one slides over it.
      const cards = $$("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const inner = $("[data-card-inner]", card);
        const shade = $("[data-card-shade]", card);
        if (inner) {
          gsap.to(inner, {
            scale: 0.92,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          });
        }
        if (shade) {
          gsap.to(shade, {
            opacity: 0.3,
            ease: "power1.in",
            scrollTrigger: { trigger: next, start: "top 70%", end: "top 20%", scrub: true },
          });
        }
      });

      // Moment 2 — career season: pin and scrub horizontally on large screens.
      const season = $("[data-season]");
      const pin = $("[data-season-pin]");
      const track = $("[data-season-track]");
      if (wide && season && pin && track) {
        season.dataset.horizontal = "true";
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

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
        });

        seasonTl
          .to(track, { x: () => -distance() }, 0)
          .to("[data-season-progress]", { scaleX: 1 }, 0)
          .fromTo(
            "[data-season-ball]",
            { x: 0, rotate: 0 },
            { x: () => ($("[data-season-progress]")?.offsetWidth ?? 0) - 18, rotate: 1080 },
            0
          );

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

      return () => {
        if (season) delete season.dataset.horizontal;
        root.classList.remove("motion-ready");
      };
    }
  );

  // Nav swaps to navy tokens over band sections. Created after the pin so
  // positions account for the pin spacer.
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
    nav?.classList.remove("nav-on-band");
    gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
