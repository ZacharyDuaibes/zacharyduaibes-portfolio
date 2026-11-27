"use client";

import { useCallback, useEffect, useRef } from "react";
import { EVENTS, getView, jumpToSection, reducedMotion } from "@/lib/view";

type BallLib = typeof import("@/lib/soccer-ball");
let ballLib: Promise<BallLib> | null = null;
const loadBall = () => (ballLib ??= import("@/lib/soccer-ball"));

const IN_PLAY = "ball-in-play";
const SQUASH = 0.14;

/**
 * The hero ball, resting on its spot. Kick off (K or the button) squashes it,
 * spins it and arcs it up into the progress line, then the match starts at
 * About. Scrolling back to the top puts it back on the spot, ready to replay.
 */
export function HeroBall({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const kicking = useRef(false);

  const kick = useCallback(async () => {
    const ball = ref.current;
    const root = document.documentElement;
    if (!ball || kicking.current || getView() !== "pitch") return;
    if (root.classList.contains(IN_PLAY) || reducedMotion()) {
      jumpToSection("about");
      return;
    }
    const svg = ball.querySelector("svg");
    const target = document.querySelector("[data-ball='nav']");
    const from = ball.getBoundingClientRect();
    const to = target?.getBoundingClientRect();
    if (!svg || !to || from.width === 0) {
      jumpToSection("about");
      return;
    }
    kicking.current = true;
    root.classList.add("ball-kicking");
    const lib = await loadBall();
    // Leave the hero (it clips overflow) so the arc can reach the progress line.
    const host = ball.parentElement;
    const spot = document.createElement("span");
    spot.style.cssText = "display:block;width:100%;height:100%";
    host?.insertBefore(spot, ball);
    document.body.appendChild(ball);
    ball.style.position = "fixed";
    ball.style.left = `${from.left}px`;
    ball.style.top = `${from.top}px`;
    ball.style.width = `${from.width}px`;
    ball.style.height = `${from.height}px`;
    ball.style.zIndex = "70";
    const restore = () => {
      ball.style.position = "";
      ball.style.left = "";
      ball.style.top = "";
      ball.style.width = "";
      ball.style.height = "";
      ball.style.zIndex = "";
      if (host) host.insertBefore(ball, spot);
      spot.remove();
    };
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const end = to.width / from.width;
    const lift = Math.min(260, Math.abs(dy) * 0.35 + 120);

    const frames: Keyframe[] = [
      { transform: "translate(0, 0) scale(1, 1)", offset: 0 },
      { transform: `translate(0, ${from.height * 0.1}px) scale(1.22, 0.74)`, offset: SQUASH * 0.7 },
      { transform: `translate(0, ${-from.height * 0.08}px) scale(0.9, 1.12)`, offset: SQUASH },
    ];
    for (let i = 1; i <= 16; i++) {
      const k = i / 16;
      const x = dx * k;
      const y = dy * k - lift * 4 * k * (1 - k);
      const s = 1 + (end - 1) * k;
      frames.push({ transform: `translate(${x}px, ${y}px) scale(${s})`, offset: SQUASH + (1 - SQUASH) * k });
    }
    const duration = 1150;
    const flight = ball.animate(frames, { duration, easing: "cubic-bezier(0.3, 0.1, 0.35, 1)", fill: "forwards" });

    const len = Math.hypot(dx, dy) || 1;
    const axis: [number, number, number] = [dy / len, -dx / len, 0.35];
    const start = performance.now();
    let raf = 0;
    const spin = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const k = Math.max(0, (t - SQUASH) / (1 - SQUASH));
      const angle = (1 - (1 - k) ** 2) * 14;
      lib.paintBall(svg, lib.multiply(lib.axisRotation(axis, angle), lib.BASE_POSE));
      if (t < 1) raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);

    flight.onfinish = () => {
      cancelAnimationFrame(raf);
      root.classList.add(IN_PLAY);
      root.classList.remove("ball-kicking");
      kicking.current = false;
      jumpToSection("about");
      // Hold the ball at the line until it has faded out, then reset it on its spot.
      window.setTimeout(() => {
        flight.cancel();
        restore();
        lib.paintBall(svg, lib.BASE_POSE);
      }, 400);
    };
  }, []);

  useEffect(() => {
    const onKick = () => void kick();
    window.addEventListener(EVENTS.kick, onKick);
    const root = document.documentElement;
    let away = false;
    const io = new IntersectionObserver(([entry]) => {
      if (kicking.current) return;
      if (!entry.isIntersecting) {
        away = true;
        root.classList.add(IN_PLAY);
      } else if (away) {
        away = false;
        root.classList.remove(IN_PLAY);
      }
    });
    if (ref.current) io.observe(ref.current);
    const idle = window.setTimeout(() => void loadBall(), 4000);
    return () => {
      window.removeEventListener(EVENTS.kick, onKick);
      io.disconnect();
      clearTimeout(idle);
    };
  }, [kick]);

  return (
    <span
      ref={ref}
      data-hero-ball
      onClick={() => void kick()}
      className="hero-ball block size-full cursor-pointer will-change-transform"
      aria-hidden
    >
      {children}
    </span>
  );
}

export function KickButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTS.kick))}
      className="inline-flex h-12 items-center gap-2 rounded-full bg-rm-blue px-6 text-sm font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0 active:scale-[0.98]"
    >
      Kick off
    </button>
  );
}
