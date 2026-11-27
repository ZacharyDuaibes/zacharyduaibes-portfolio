"use client";

import { useEffect } from "react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import type LenisInstance from "lenis";
import type { Vec } from "@/lib/soccer-ball";
import { EVENTS, getView, sectionTarget } from "@/lib/view";

type Gsap = typeof import("gsap").gsap;
type ScrollTriggerStatic = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type LenisCtor = typeof import("lenis").default;
type BallLib = typeof import("@/lib/soccer-ball");

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));
const visible = (el: Element) => el.getClientRects().length > 0;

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
    // Wait until the browser is idle (or a few seconds) so the font paint and
    // first interaction are not stuck behind the scroll library.
    const onLoad = () => schedule(() => void start(), { timeout: 4000 });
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
    // Anchor links go through the view-aware handler in Controls, not Lenis.
    lenis = new Lenis({ lerp: 0.1, anchors: false, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }

  const lock = () => {
    lenis?.stop();
    root.classList.add("scroll-locked");
  };
  const unlock = () => {
    lenis?.start();
    root.classList.remove("scroll-locked");
  };
  window.addEventListener(EVENTS.scrollLock, lock);
  window.addEventListener(EVENTS.scrollUnlock, unlock);

  // Ball-roll progress indicator and match clock in the nav: one CSS variable
  // plus a repaint of the ball so it rolls (distance / radius) as it travels.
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
          if (self.scroll() > 8) root.dataset.scrolled = "";
          else delete root.dataset.scrolled;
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
  $$<SVGSVGElement>("svg[data-smil]").forEach((svg) => svg.pauseAnimations());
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

  let pitch: ReturnType<Gsap["matchMedia"]> | null = null;
  let seasonGoto: ((i: number) => boolean) | null = null;

  /** The Pitch view's scroll story. Torn down while the Dressing Room is open. */
  const buildPitch = () => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduce: "(prefers-reduced-motion: reduce)",
        wide: "(min-width: 1024px) and (min-height: 800px)",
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

        // Hero: name lifts and shrinks, the 16 and pitch drift, the card rises.
        const hero = $("[data-hero]");
        if (hero) {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
            })
            .to("[data-hero-name]", { yPercent: -18, scale: 0.9, opacity: 0.2 }, 0)
            .to("[data-hero-numeral]", { yPercent: 10 }, 0);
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

        // Career path: pinned and scrubbed horizontally on large screens. The
        // ball is passed to the active club, and scrolling settles on a card.
        const season = $("[data-season]");
        const pin = $("[data-season-pin]");
        const track = $("[data-season-track]");
        const stops = $$("[data-stop]");
        const markStops = (reached: number, active: number) =>
          stops.forEach((stop, i) => {
            stop.dataset.reached = String(i <= reached);
            stop.dataset.active = String(i === active);
          });

        let stopSnapping = () => {};
        if (wide && season && pin && track && stops.length > 1) {
          season.dataset.horizontal = "true";
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const stopX = (i: number) => stops[i].offsetLeft - stops[0].offsetLeft;
          const pathBall = $("[data-path-ball]");
          const rollPathBall = ballRoller(ball, $<SVGSVGElement>("[data-ball='season']"));
          const last = stops.length - 1;
          const state = { x: 0, y: 0 };
          const render = () => {
            if (pathBall) pathBall.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
            rollPathBall(state.x / 14);
          };
          let active = -1;
          let pass: ReturnType<Gsap["timeline"]> | null = null;

          const passTo = (i: number, instant = false) => {
            active = i;
            markStops(i, i);
            pass?.kill();
            if (instant) {
              state.x = stopX(i);
              state.y = 0;
              render();
            } else {
              pass = gsap
                .timeline({ onUpdate: render })
                .to(state, { x: stopX(i), duration: 0.8, ease: "power2.inOut" }, 0)
                .to(state, { y: -38, duration: 0.4, ease: "power2.out" }, 0)
                .to(state, { y: 0, duration: 0.4, ease: "power2.in" }, 0.4);
            }
          };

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
              onRefresh: () => active >= 0 && passTo(active, true),
            },
            onUpdate() {
              const i = Math.min(last, Math.floor(this.progress() * last + 0.15));
              if (i !== active) passTo(i);
            },
          });
          seasonTl.to(track, { x: () => -distance() }, 0);
          passTo(0, true);

          // Snap to the nearest card once scrolling pauses. Each card owns
          // enough scroll distance that one wheel tick cannot skip one.
          let idle = 0;
          let snapping = false;
          const onSeasonScroll = () => {
            const trigger = seasonTl.scrollTrigger;
            if (!trigger || snapping) return;
            const y = lenis?.scroll ?? window.scrollY;
            if (y < trigger.start || y > trigger.end) return;
            window.clearTimeout(idle);
            idle = window.setTimeout(() => {
              const triggerNow = seasonTl.scrollTrigger;
              if (!triggerNow || snapping) return;
              const yNow = lenis?.scroll ?? window.scrollY;
              if (yNow < triggerNow.start - 8 || yNow > triggerNow.end + 8) return;
              const span = Math.max(1, triggerNow.end - triggerNow.start);
              const dest = Math.min(last, Math.max(0, Math.round(((yNow - triggerNow.start) / span) * last)));
              const target = triggerNow.start + (dest / last) * span;
              if (Math.abs(target - yNow) < 8) return;
              snapping = true;
              const done = () => {
                snapping = false;
              };
              if (lenis) lenis.scrollTo(target, { duration: 0.4, force: true, lock: true, onComplete: done });
              else {
                window.scrollTo({ top: target, behavior: "smooth" });
                window.setTimeout(done, 450);
              }
            }, 180);
          };
          if (lenis) lenis.on("scroll", onSeasonScroll);
          else window.addEventListener("scroll", onSeasonScroll, { passive: true });
          stopSnapping = () => {
            window.clearTimeout(idle);
            if (lenis) lenis.off("scroll", onSeasonScroll);
            else window.removeEventListener("scroll", onSeasonScroll);
          };

          $$("[data-season-card]", track).forEach((card) => {
            gsap.fromTo(
              $(".career-card", card),
              { scale: 0.92, yPercent: 5 },
              {
                scale: 1,
                yPercent: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: seasonTl,
                  start: "left 95%",
                  end: "left 62%",
                  scrub: true,
                },
              }
            );
          });

          seasonGoto = (i) => {
            const trigger = seasonTl.scrollTrigger;
            if (!trigger) return false;
            snapping = true;
            const y = trigger.start + (i / last) * (trigger.end - trigger.start);
            const done = () => {
              snapping = false;
            };
            if (lenis) lenis.scrollTo(Math.min(y, trigger.end - 2), { duration: 1.1, force: true, lock: true, onComplete: done });
            else {
              window.scrollTo({ top: y });
              window.setTimeout(done, 50);
            }
            return true;
          };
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

        return () => {
          stopSnapping();
          seasonGoto = null;
          if (season) delete season.dataset.horizontal;
          stops.forEach((stop) => {
            delete stop.dataset.reached;
            delete stop.dataset.active;
          });
          root.classList.remove("motion-ready");
        };
      }
    );
    return mm;
  };

  // Marks the section on screen. Rebuilt per view, after the pins exist.
  const spyLinks = $$("[data-nav-link]");
  let shared: ScrollTriggerInstance[] = [];
  const buildShared = () => {
    const triggers: ScrollTriggerInstance[] = [];
    new Set(spyLinks.map((a) => a.dataset.navLink!)).forEach((id) => {
      const section = sectionTarget(id);
      if (!section || !visible(section)) return;
      const mark = (on: boolean) =>
        spyLinks
          .filter((a) => a.dataset.navLink === id)
          .forEach((a) => (on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      triggers.push(
        ScrollTrigger.create({ trigger: section, start: "top 45%", end: "bottom 45%", onToggle: (self) => mark(self.isActive) })
      );
    });
    return triggers;
  };

  const teardown = () => {
    pitch?.revert();
    pitch = null;
    shared.forEach((t) => t.kill());
    shared = [];
    spyLinks.forEach((a) => a.removeAttribute("aria-current"));
  };

  let raf = 0;
  const setup = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      teardown();
      if (getView() === "pitch") pitch = buildPitch();
      shared = buildShared();
      ScrollTrigger.refresh();
    });
  };
  setup();

  const onSeasonGoto = (e: Event) => {
    seasonGoto?.(Number((e as CustomEvent<number>).detail));
  };
  window.addEventListener(EVENTS.view, setup);
  window.addEventListener(EVENTS.roomRendered, setup);
  window.addEventListener(EVENTS.seasonGoto, onSeasonGoto);

  // Layout settles once web fonts load; re-measure pinned distances.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    cancelAnimationFrame(raf);
    teardown();
    progressTrigger?.kill();
    visibility.disconnect();
    window.removeEventListener(EVENTS.view, setup);
    window.removeEventListener(EVENTS.roomRendered, setup);
    window.removeEventListener(EVENTS.seasonGoto, onSeasonGoto);
    window.removeEventListener(EVENTS.scrollLock, lock);
    window.removeEventListener(EVENTS.scrollUnlock, unlock);
    gsap.ticker.remove(tick);
    lenis?.destroy();
    window.__lenis = null;
  };
}
