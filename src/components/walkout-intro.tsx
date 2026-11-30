"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/view";

interface Props {
  onReveal: () => void;
  onFinish: () => void;
  sound: boolean;
  toggleSound: () => void;
}

export function WalkoutIntro({ onReveal, onFinish, sound, toggleSound }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const dialog = dialogRef.current!;
    const counter = counterRef.current!;
    const slots = Array.from(counter.children);
    const root = document.documentElement;
    const enter = () => {
      delete root.dataset.walkoutFirst;
      onFinish();
    };
    if (reducedMotion() || !root.hasAttribute("data-walkout-first")) {
      enter();
      return;
    }

    const small = matchMedia("(max-width: 767px)").matches;
    const total = small ? 1500 : 2450;
    const countTime = total * 0.59;
    const wipeTime = total * 0.33;
    const animations: Animation[] = [];
    let raf = 0;
    let finished = false;
    let wiping = false;
    let punched = false;
    const end = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      animations.forEach(a => a.cancel());
      dialog.close();
      enter();
    };
    skipRef.current = end;
    dialog.showModal();
    try { sessionStorage.setItem("walkout-seen", "1"); } catch {}
    const skipKey = (e: KeyboardEvent) => {
      if (!dialog.open || ["Tab", "Shift", "Control", "Meta", "Alt", "AltGraph", "CapsLock"].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (["Enter", " "].includes(e.key) && e.target instanceof HTMLButtonElement) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      end();
    };
    const blockScroll = (e: Event) => { if (dialog.open) e.preventDefault(); };
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("keydown", skipKey, true);
    dialog.addEventListener("wheel", blockScroll, { passive: false });
    dialog.addEventListener("touchmove", blockScroll, { passive: false });
    preference.addEventListener("change", end);
    const start = performance.now();
    const frame = (now: number) => {
      const needsPin=matchMedia("(min-width:1024px) and (min-height:580px)").matches;
      const waiting=needsPin && !document.querySelector("[data-hero]")?.closest(".pin-spacer");
      if (waiting && now-start >= total-wipeTime) {
        if (now-start > 4000) { end(); return; }
        raf=requestAnimationFrame(frame); return;
      }
      const elapsed = now - start;
      const t = Math.min(1, elapsed / countTime);
      const value = Math.min(16, Math.floor(17 * (1 - Math.pow(1 - t, 1.65))));
      const digits = String(value).padStart(2, "0");
      slots.forEach((slot, i) => {
        if (slot.textContent !== digits[i]) slot.textContent = digits[i];
      });
      if (value === 16 && !punched) {
        punched = true;
        animations.push(counter.animate([{ transform: "scale(1)" }, { transform: "scale(1.055)" }, { transform: "scale(1)" }], { duration: total * 0.09 }));
      }
      if (!wiping && elapsed >= total - wipeTime) {
        wiping = true;
        onReveal();
        dialog.dataset.wiping = "";
        const target = document.querySelector<HTMLElement>(".walkout-number")!;
        const first = counter.getBoundingClientRect();
        const last = target.getBoundingClientRect();
        const transform = `translate(${last.left - first.left}px,${last.top - first.top}px) scale(${last.width / first.width},${last.height / first.height})`;
        animations.push(counter.animate([{ transform: "none" }, { transform }], { duration: wipeTime, easing: "cubic-bezier(.65,0,.16,1)", fill: "forwards" }));
      }
      if (elapsed < total) raf = requestAnimationFrame(frame);
      else end();
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      animations.forEach(a => a.cancel());
      end();
      window.removeEventListener("keydown", skipKey, true);
      dialog.removeEventListener("wheel", blockScroll);
      dialog.removeEventListener("touchmove", blockScroll);
      preference.removeEventListener("change", end);
    };
  }, [onFinish, onReveal]);

  return (
    <dialog ref={dialogRef} className="walkout-intro" aria-label="Carleton CS walkout intro">
      <div className="walkout-curtain white" aria-hidden />
      <div className="walkout-curtain navy" aria-hidden />
      <div className="walkout-intro-center">
        <p className="walkout-intro-caption">Carleton CS · Walkout</p>
        <span ref={counterRef} className="walkout-counter" aria-hidden><span>0</span><span>0</span></span>
      </div>
      <div className="walkout-intro-controls">
        <button type="button" onClick={toggleSound} aria-pressed={sound}>Sound {sound ? "on" : "off"}</button>
        <button type="button" autoFocus onClick={() => skipRef.current()}>Skip</button>
      </div>
    </dialog>
  );
}
