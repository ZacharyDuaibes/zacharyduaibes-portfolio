"use client";

import { useEffect, useRef } from "react";
import { EVENTS, getView, jumpToSection, reducedMotion } from "@/lib/view";

let ballLib: Promise<typeof import("@/lib/soccer-ball")> | null = null;
const loadBall = () => (ballLib ??= import("@/lib/soccer-ball"));

const IN_PLAY = "ball-in-play";
const KICKING = "ball-kicking";
const SQUASH = 0.14;
const DURATION = 850;

export function HeroBall({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ball = ref.current;
    const spot = ball?.parentElement;
    if (!ball || !spot) return;
    const root = document.documentElement;
    let kicking = false;
    let raf = 0;
    let flight: Animation | undefined;
    let flying: SVGSVGElement | undefined;
    let generation = 0;
    let leftTop = window.scrollY > 8;

    const clearFlight = () => {
      generation++;
      cancelAnimationFrame(raf);
      flight?.cancel();
      flying?.remove();
      kicking = false;
      root.classList.remove(KICKING);
    };

    const kick = async () => {
      if (kicking || getView() !== "pitch") return;
      const source = ball.querySelector("svg");
      const target = document.querySelector("[data-ball='nav']");
      const from = ball.getBoundingClientRect();
      const to = target?.getBoundingClientRect();
      if (root.classList.contains(IN_PLAY) || reducedMotion() || !source || !to || !from.width) {
        jumpToSection("about");
        return;
      }

      kicking = true;
      const request = ++generation;
      try {
        const lib = await loadBall();
        if (request !== generation) return;
        const svg = source.cloneNode(true) as SVGSVGElement;
        flying = svg;
        svg.dataset.ball = "flight";
        svg.querySelectorAll("[id]").forEach((element) => {
          const original = element.id;
          element.id = `${original}-flight`;
          svg.querySelectorAll(`[clip-path="url(#${original})"],[fill="url(#${original})"]`).forEach((reference) => {
            const attribute = reference.hasAttribute("clip-path") ? "clip-path" : "fill";
            reference.setAttribute(attribute, `url(#${element.id})`);
          });
        });
        svg.classList.add("hero-ball-flight");
        Object.assign(svg.style, {
          left: `${from.left}px`,
          top: `${from.top}px`,
          width: `${from.width}px`,
          height: `${from.height}px`,
        });
        document.body.append(svg);
        root.classList.add(KICKING);

        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const endScale = to.width / from.width;
        const lift = Math.min(260, Math.abs(dy) * 0.35 + 95);
        const frames: Keyframe[] = [
          { transform: "translateY(0) scale(1)", offset: 0 },
          { transform: "translateY(4px) scale(1.2, 0.78)", offset: SQUASH * 0.55 },
          { transform: "translateY(-4px) scale(0.92, 1.1)", offset: SQUASH },
        ];
        for (let i = 1; i <= 16; i++) {
          const t = i / 16;
          const y = dy * t - lift * 4 * t * (1 - t);
          const scale = 1 + (endScale - 1) * t;
          frames.push({
            transform: `translate(${dx * t}px, ${y}px) scale(${scale})`,
            offset: SQUASH + (1 - SQUASH) * t,
          });
        }
        flight = svg.animate(frames, {
          duration: DURATION,
          easing: "cubic-bezier(0.3, 0.1, 0.35, 1)",
          fill: "forwards",
        });

        const travel = Math.hypot(dx, dy) || 1;
        const axis: [number, number, number] = [dy / travel, -dx / travel, 0.35];
        const start = performance.now();
        const spin = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const progress = Math.max(0, (t - SQUASH) / (1 - SQUASH));
          const angle = (1 - (1 - progress) ** 2) * 14;
          lib.paintBall(svg, lib.multiply(lib.axisRotation(axis, angle), lib.BASE_POSE));
          if (t < 1) raf = requestAnimationFrame(spin);
        };
        raf = requestAnimationFrame(spin);
        await flight.finished;
        if (request !== generation) return;
        root.classList.add(IN_PLAY);
        jumpToSection("about");
      } catch {
        if (request === generation) jumpToSection("about");
      } finally {
        if (request === generation) clearFlight();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (kicking || getView() !== "pitch") return;
      const passedSpot = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 72);
      root.classList.toggle(IN_PLAY, passedSpot);
    }, { rootMargin: "-72px 0px 0px" });
    observer.observe(spot);

    // A quick return can reach the top before the spot ever leaves the viewport.
    const onScroll = () => {
      if (getView() !== "pitch") return;
      if (window.scrollY > 8) leftTop = true;
      else if (leftTop) {
        leftTop = false;
        root.classList.remove(IN_PLAY);
      }
    };
    const onView = () => {
      clearFlight();
      root.classList.remove(IN_PLAY);
    };
    const onKick = () => void kick();
    ball.addEventListener("click", onKick);
    window.addEventListener(EVENTS.kick, onKick);
    window.addEventListener(EVENTS.view, onView);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      onView();
      observer.disconnect();
      ball.removeEventListener("click", onKick);
      window.removeEventListener(EVENTS.kick, onKick);
      window.removeEventListener(EVENTS.view, onView);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <span className="hero-spot__shadow" aria-hidden />
      <span ref={ref} data-hero-ball className="hero-ball relative block size-full cursor-pointer" aria-hidden>
        {children}
      </span>
    </>
  );
}

export function KickButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTS.kick))}
      className="inline-flex h-12 items-center rounded-full bg-rm-blue px-6 text-sm font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0 active:scale-[0.98]"
    >
      Kick off
    </button>
  );
}
