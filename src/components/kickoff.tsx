"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BASE_POSE, axisRotation, multiply, paintBall } from "@/lib/soccer-ball";
import { KICKOFF_GOAL_EVENT } from "./shirt-flip";
import { SoccerBall } from "./soccer-ball";

const STORAGE_KEY = "zd-kickoff";
const BALL = 40;

type Phase = "idle" | "prompt" | "kicking" | "done";

function inViewport(el: Element | null) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.top >= 0 && r.bottom <= innerHeight && r.width > 0;
}

/**
 * Optional kickoff ritual: a small non-blocking prompt. Space, K or a click
 * kicks the ball into the player card; Escape, Skip or scrolling dismisses it.
 * Once per session and never under prefers-reduced-motion.
 */
export function Kickoff() {
  const [phase, setPhase] = useState<Phase>("idle");
  const ballRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<Phase>("idle");

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setPhase("done");
  }, []);

  const kick = useCallback(() => {
    const wrap = ballRef.current;
    const svg = wrap?.querySelector<SVGSVGElement>("svg");
    if (!wrap || !svg || phaseRef.current !== "prompt") return;
    phaseRef.current = "kicking";
    setPhase("kicking");

    const shirt = document.querySelector("[data-kickoff-target]");
    const target = inViewport(shirt) ? shirt! : document.querySelector("[data-kickoff-dot]");
    const from = wrap.getBoundingClientRect();
    const to = target?.getBoundingClientRect() ?? from;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const lift = Math.min(260, Math.abs(dy) * 0.5 + 120);
    const endScale = Math.max(0.5, Math.min(1, to.width / BALL / 3));

    const frames: Keyframe[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const x = dx * t;
      const y = dy * t - lift * 4 * t * (1 - t);
      const s = 1 + (endScale - 1) * t;
      frames.push({ transform: `translate(${x}px, ${y}px) scale(${s})`, offset: t });
    }
    const duration = 950;
    const anim = wrap.animate(frames, { duration, easing: "cubic-bezier(0.3, 0.7, 0.4, 1)", fill: "forwards" });

    const distance = Math.hypot(dx, dy) + lift;
    const len = Math.hypot(dx, dy) || 1;
    const axis: [number, number, number] = [dy / len, -dx / len, 0.35];
    const start = performance.now();
    let raf = 0;
    const spin = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      paintBall(svg, multiply(axisRotation(axis, (eased * distance) / (BALL / 2)), BASE_POSE));
      if (t < 1) raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);

    anim.onfinish = () => {
      cancelAnimationFrame(raf);
      window.dispatchEvent(new Event(KICKOFF_GOAL_EVENT));
      if (target) {
        target.classList.add("goal-pulse");
        setTimeout(() => target.classList.remove("goal-pulse"), 1000);
      }
      finish();
    };
  }, [finish]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    const id = window.setTimeout(() => {
      if (scrollY < 40) setPhase("prompt");
    }, 1400);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return finish();
      const el = document.activeElement;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      const onControl = el && el !== document.body && el.matches("a, button, [tabindex]");
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "k" || (e.key === " " && !onControl)) {
        e.preventDefault();
        kick();
      }
    };
    const onScroll = () => {
      if (scrollY > 160) finish();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [phase, kick, finish]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      role="region"
      aria-label="Kickoff"
      className="kickoff fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
    >
      <div
        className={`flex items-center gap-1 rounded-full bg-rm-navy p-1.5 text-white shadow-[0_20px_50px_-20px_rgb(0_22_48/0.7)] ring-1 ring-white/15 transition-opacity duration-300 ${
          phase === "kicking" ? "kickoff--kicking" : ""
        }`}
      >
        <button
          type="button"
          onClick={kick}
          className="flex items-center gap-3 rounded-full py-1 pl-1 pr-4 text-left transition-colors hover:bg-white/10"
        >
          <span ref={ballRef} className="relative z-10 block size-10 shrink-0 will-change-transform">
            <SoccerBall id="kickoff" className="size-10" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold uppercase tracking-wide">
              <span className="text-rm-gold">Kick off</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#b9cbe3]">
              <span className="[@media(pointer:coarse)]:hidden">
                Press <kbd className="font-mono">K</kbd> or click
              </span>
              <span className="hidden [@media(pointer:coarse)]:inline">Tap the ball</span>
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={finish}
          className="rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b9cbe3] transition-colors hover:bg-white/10 hover:text-white"
        >
          Skip
          <span className="sr-only"> kickoff</span>
        </button>
      </div>
    </div>
  );
}
