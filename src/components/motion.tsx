"use client";

import { useEffect } from "react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import type LenisInstance from "lenis";
import type { Vec } from "@/lib/soccer-ball";
import { buildWalkoutScroll, WALKOUT_READY } from "./walkout-scroll";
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
          progress.toggleAttribute("data-end",self.progress > .9);
          progress.style.setProperty("--p", self.progress.toFixed(4));
          if (self.scroll() > 8) root.dataset.scrolled = "";
          else delete root.dataset.scrolled;
          rollNavBall((self.progress * (progress.offsetWidth - 46)) / 11);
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
        heroDesktop: "(min-width: 1024px) and (min-height: 580px)",
        wide: "(min-width: 1024px) and (min-height: 740px)",
      },
      (ctx) => {
        const { motion, reduce, wide, heroDesktop } = ctx.conditions as Record<string, boolean>;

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

        const hero = $("[data-hero]");
        const clearWalkout = hero?.hasAttribute("data-intro-done") ? buildWalkoutScroll(gsap, ScrollTrigger, hero, heroDesktop) : null;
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

        // Project cards rise in as they arrive beside the pitch.
        const stackedPitch = window.matchMedia("(min-width: 1024px)").matches;
        $$("[data-project-card]").forEach((card) =>
          gsap.fromTo(
            card,
            { opacity: 0, y: stackedPitch ? 40 : 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: stackedPitch ? "top 90%" : "top bottom", once: true },
            }
          )
        );

        // Career path: pinned and scrubbed horizontally on large screens. Each
        // time a new club becomes active the ball is passed to it.
        const season = $("[data-season]");
        const pin = $("[data-season-pin]");
        const track = $("[data-season-track]");
        const stops = $$("[data-stop]");
        const progressDots = $$("[data-season-dot]");
        const markStops = (reached: number, active: number) => {
          stops.forEach((stop, i) => {
            stop.dataset.reached = String(i <= reached);
            stop.dataset.active = String(i === active);
          });
          progressDots.forEach((dot, i) => dot.toggleAttribute("data-current", i === active));
          if (season) season.toggleAttribute("data-at-end", active === stops.length - 1);
        };

        if (wide && season && pin && track && stops.length > 1) {
          season.dataset.horizontal = "true";
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const stopX = (i: number) => stops[i].offsetLeft - stops[0].offsetLeft;
          const pathBall = $("[data-path-ball]");
          const rollPathBall = ballRoller(ball, $<SVGSVGElement>("[data-ball='season']"));
          const last = stops.length - 1;
          let active = 0, startX = 0, startY = 0, height = 38;
          const flight = { progress: 1 };
          let pass: ReturnType<Gsap["to"]> | null = null;
          const render = () => {
            if (!pathBall) return;
            const offset = Number(gsap.getProperty(track, "x")) || 0;
            const p = flight.progress;
            const x = (1-p)*(startX-offset) + p*stopX(active);
            const y = (1-p)*startY - 4*height*p*(1-p);
            gsap.set(pathBall,{x,y});
            rollPathBall(x/14);
          };
          const passTo = (i:number, instant=false) => {
            const skip = Math.abs(active-i)>1;
            startX = Number(gsap.getProperty(track,"x")) + Number(pathBall && gsap.getProperty(pathBall,"x"));
            startY = Number(pathBall && gsap.getProperty(pathBall,"y"));
            const length = Math.abs(stopX(i)-stopX(active));
            height = skip ? Math.min(80,Math.max(48,.14*length)) : 38;
            active=i;
            markStops(i,i);
            pass?.kill();
            flight.progress=instant?1:0;
            render();
            if(!instant) pass=gsap.to(flight,{progress:1,duration:skip?.74:.8,ease:"none",onUpdate:render});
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
              onRefresh: () => passTo(active,true),
              onUpdate: self => {
                const raw = lenis?.targetScroll ?? self.scroll();
                const fraction = Math.max(0, Math.min(1,(raw-self.start)/(self.end-self.start)));
                const i=Math.round(fraction*last);
                if(i!==active)passTo(i);
              },
            },
            onUpdate:render,
          });
          seasonTl.to(track, { x: () => -distance() }, 0).to("[data-season-progress]", { scaleX: 1 }, 0);
          passTo(0, true);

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
            const st = seasonTl.scrollTrigger;
            if (!st) return false;
            const y = st.start + ((i + 0.05) / last) * (st.end - st.start);
            if (lenis) lenis.scrollTo(Math.min(y, st.end - 2), { duration: 1.2, force: true });
            else window.scrollTo({ top: y });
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
          clearWalkout?.();
          seasonGoto = null;
          if (season) {
            delete season.dataset.horizontal;
            delete season.dataset.atEnd;
          }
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

  // Rebuild scrollspy after the pins have set the section positions.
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
  window.addEventListener(WALKOUT_READY, setup);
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
    window.removeEventListener(WALKOUT_READY, setup);
    window.removeEventListener(EVENTS.roomRendered, setup);
    window.removeEventListener(EVENTS.seasonGoto, onSeasonGoto);
    window.removeEventListener(EVENTS.scrollLock, lock);
    window.removeEventListener(EVENTS.scrollUnlock, unlock);
    gsap.ticker.remove(tick);
    lenis?.destroy();
    window.__lenis = null;
  };
}
