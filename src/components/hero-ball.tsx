"use client";

import { useCallback, useEffect, useRef } from "react";
import { EVENTS, getView, jumpToSection, reducedMotion } from "@/lib/view";

type BallLib = typeof import("@/lib/soccer-ball");
let ballLib: Promise<BallLib> | null = null;
const loadBall = () => (ballLib ??= import("@/lib/soccer-ball"));

const IN_PLAY = "ball-in-play";

/**
 * The hero ball (the full stop in "DUAIBES."). Kick off (K or the button) sends
 * it up into the nav, where it becomes the scroll-progress ball, then the match
 * starts at About. Scrolling past it without kicking just puts it in play.
 */
export function HeroBall({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const kicking = useRef(false);

  const kick = useCallback(async () => {
    const wrap = ref.current;
    const root = document.documentElement;
    if (!wrap || kicking.current || getView() !== "pitch") return;
    if (root.classList.contains(IN_PLAY) || reducedMotion()) {
      root.classList.add(IN_PLAY);
      jumpToSection("about");
      return;
    }
    kicking.current = true;
    const svg = wrap.querySelector("svg");
    const target = document.querySelector("[data-ball='nav']");
    const from = wrap.getBoundingClientRect();
    const to = target?.getBoundingClientRect();
    if (!svg || !to || from.width === 0) {
      root.classList.add(IN_PLAY);
      kicking.current = false;
      return;
    }
    const lib = await loadBall();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.width / from.width;
    const frames: Keyframe[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      // Drops onto the line, bounces once, then is chipped up into the nav.
      const bounce = t < 0.3 ? Math.sin((t / 0.3) * Math.PI) * -from.height * 0.6 : 0;
      const k = t < 0.3 ? 0 : (t - 0.3) / 0.7;
      const lift = Math.min(220, Math.abs(dy) * 0.4 + 80) * 4 * k * (1 - k);
      frames.push({
        transform: `translate(${dx * k}px, ${dy * k - lift + bounce}px) scale(${1 + (scale - 1) * k})`,
        offset: t,
      });
    }
    const duration = 1300;
    const anim = wrap.animate(frames, { duration, easing: "cubic-bezier(0.33, 0.6, 0.4, 1)" });
    const len = Math.hypot(dx, dy) || 1;
    const axis: [number, number, number] = [dy / len, -dx / len, 0.3];
    const start = performance.now();
    let raf = 0;
    const spin = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const angle = ((1 - (1 - t) ** 3) * (len + 200)) / (from.width / 2);
      lib.paintBall(svg, lib.multiply(lib.axisRotation(axis, angle), lib.BASE_POSE));
      if (t < 1) raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    anim.onfinish = () => {
      cancelAnimationFrame(raf);
      root.classList.add(IN_PLAY);
      kicking.current = false;
      jumpToSection("about");
    };
  }, []);

  useEffect(() => {
    const onKick = () => void kick();
    window.addEventListener(EVENTS.kick, onKick);
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
        document.documentElement.classList.add(IN_PLAY);
      }
    });
    if (el) io.observe(el);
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
      className="hero-ball relative inline-block size-[0.22em] shrink-0 cursor-pointer will-change-transform"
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
      className="inline-flex h-12 items-center gap-2 rounded-full bg-rm-blue px-5 text-sm font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0 active:scale-[0.98]"
    >
      Kick off
      <kbd className="kbd-hint">K</kbd>
    </button>
  );
}
