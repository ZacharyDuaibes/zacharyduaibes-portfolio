"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { EVENTS, getView, isTyping, jumpToSection, reducedMotion } from "@/lib/view";
import { WalkoutIntro } from "./walkout-intro";
import { WalkoutBall } from "./walkout-ball";
import { playWalkoutSound } from "./walkout-sound";

const IN_PLAY = "ball-in-play";
const timeFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function OttawaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(timeFormat.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span>Ottawa · <time>{time || "––:––"}</time></span>;
}

function LightIcon() {
  return <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="m5 10 7-6 6 7-7 6zM9 18l-3 3m10-15 2-3m1 6 4-1m-4 5 3 2" />
  </svg>;
}

export function KickButton() {
  return <button type="button" className="walkout-kick" onClick={() => window.dispatchEvent(new Event(EVENTS.kick))}>
    Kick off
  </button>;
}

export function Walkout({ name, details, card }: { name: ReactNode; details: ReactNode; card: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const launch = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const audible = useRef(false);
  const [sound, setSound] = useState(false);
  const [held, setHeld] = useState(false);
  const [lights, setLights] = useState(false);
  const [entered, setEntered] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [seen, setSeen] = useState(false);
  const [resting, setResting] = useState(true);
  const night = held || lights;
  const finish = useCallback(() => { setIntroDone(true); }, []);
  const reveal = useCallback(() => {
    setEntered(true);
    if (audible.current && audio.current) playWalkoutSound(audio.current, "crowd");
  }, []);
  const toggleSound = async () => {
    const next = !audible.current;
    audible.current = next;
    setSound(next);
    if (!next) return;
    try {
      audio.current ??= new AudioContext();
      await audio.current.resume();
    } catch { audible.current = false; setSound(false); }
  };

  useEffect(() => {
    const section = hero.current!;
    const ball = launch.current!;
    const white = flash.current!;
    const root = document.documentElement;
    let flight: Animation | undefined;
    let wipe: Animation | undefined;
    let landing: Animation | undefined;
    let rider: HTMLDivElement | undefined;
    let kicking = false;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(section);

    const resetKick = () => {
      flight?.cancel();
      wipe?.cancel();
      landing?.cancel();
      rider?.remove();
      cancelAnimationFrame(frame);
      delete section.dataset.kicked;
      kicking = false;
    };
    const onScroll = () => {
      if (getView() !== "pitch") return;
      setResting(window.scrollY <= 3);
      if (window.scrollY <= 3) {
        if (section.hasAttribute("data-kicked")) resetKick();
        root.classList.remove(IN_PLAY);
      } else if (kicking && rider?.isConnected) {
        root.classList.remove(IN_PLAY);
      } else if (section.closest(".pin-spacer") || section.getBoundingClientRect().bottom <= 72 || kicking) {
        root.classList.add(IN_PLAY);
      } else root.classList.remove(IN_PLAY);
    };
    const kick = async () => {
      if (kicking || getView() !== "pitch") return;
      if (audible.current && audio.current) playWalkoutSound(audio.current, "kick");
      if (reducedMotion() || section.getBoundingClientRect().bottom < 100 || window.scrollY > 0.35 * innerHeight) {
        jumpToSection("about");
        return;
      }
      kicking = true;
      try {
        flight = ball.animate([
          { transform: "scale(1)" },
          { transform: "translateY(3%) scale(1.1,.85) rotate(-8deg)", offset: 120 / 720 },
          { transform: "translate(-8%, -4%) scale(1.25) rotate(25deg)", offset: 270 / 720 },
          { transform: "translate(-40%, -12%) scale(6) rotate(160deg)", filter: "blur(3px)" },
        ], { duration: 720, easing: "linear", fill: "forwards" });
        wipe = white.animate([{ opacity: 0 }, { opacity: 1, offset: 80 / 390 }, { opacity: 1, offset: 140 / 390 }, { opacity: 0 }], { duration: 390, delay: 560 });
        await flight.finished;
        section.dataset.kicked = "";
        jumpToSection("about");
        const navBall = document.querySelector<SVGSVGElement>("[data-ball='nav']");
        if (navBall) {
          // Follow the existing moving rider so the landing works at any scroll speed.
          rider = document.createElement("div");
          rider.className = "walkout-landing";
          rider.setAttribute("aria-hidden", "true");
          document.body.append(rider);
          const follow = () => {
            if (!rider?.isConnected) return;
            const to = navBall.getBoundingClientRect();
            rider.style.left = `${to.left}px`;
            rider.style.top = `${to.top}px`;
            frame = requestAnimationFrame(follow);
          };
          follow();
          landing = rider.animate([
            { transform: "translate(22vw,25vh) scale(6) rotate(-100deg)", opacity: 0 },
            { opacity: 1, offset: 0.28 },
            { transform: "none", opacity: 1 },
          ], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
          await landing.finished;
          rider.remove();
          cancelAnimationFrame(frame);
        }
        root.classList.add(IN_PLAY);
        await wipe.finished;
      } catch { /* Returning to the top or changing view cancels the flight. */ }
      finally { kicking = false; }
    };
    const shift = (event: KeyboardEvent) => {
      if (event.key !== "Shift" || isTyping(event.target) || getView() !== "pitch" || document.querySelector("dialog[open]")) return;
      setHeld(true);
    };
    const release = () => setHeld(false);
    const releaseShift = (e: KeyboardEvent) => { if (e.key === "Shift") release(); };
    const onView = () => { release(); resetKick(); root.classList.remove(IN_PLAY); };
    const media = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0, y = 0, targetX = 0, targetY = 0, glide = 0;
    const step = () => {
      x += (targetX - x) * .08;
      y += (targetY - y) * .08;
      section.style.setProperty("--dx", x + "px");
      section.style.setProperty("--dy", y + "px");
      glide = Math.abs(targetX - x) + Math.abs(targetY - y) > .025 ? requestAnimationFrame(step) : 0;
    };
    const parallax = (e: PointerEvent) => {
      if (!media.matches || e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - .5) * 36;
      targetY = ((e.clientY - rect.top) / rect.height - .5) * 36;
      if (!glide) step();
    };
    const center = () => {
      targetX = targetY = 0;
      if (!glide) step();
    };
    section.addEventListener("pointermove", parallax);
    section.addEventListener("pointerleave", center);
    media.addEventListener("change", center);
    window.addEventListener(EVENTS.kick, kick);
    window.addEventListener(EVENTS.view, onView);
    window.addEventListener("keydown", shift);
    window.addEventListener("keyup", releaseShift);
    window.addEventListener("blur", release);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      resetKick();
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.classList.remove(IN_PLAY);
      window.removeEventListener(EVENTS.kick, kick);
      window.removeEventListener(EVENTS.view, onView);
      window.removeEventListener("keydown", shift);
      window.removeEventListener("keyup", releaseShift);
      window.removeEventListener("blur", release);
      window.removeEventListener("scroll", onScroll);
      section.removeEventListener("pointermove", parallax);
      section.removeEventListener("pointerleave", center);
      cancelAnimationFrame(glide);
      media.removeEventListener("change", center);
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  return <>
    <WalkoutIntro sound={sound} toggleSound={toggleSound} onFinish={finish} onReveal={reveal} />
    <div className="walkout-track">
      <section ref={hero} id="top" data-hero className="walkout" data-night={night || undefined}
        data-entered={entered || undefined} data-intro-done={introDone || undefined} aria-labelledby="hero-title">
        <div className="walkout-frame">
          <div className="walkout-toprail walkout-hud">
            <span className="walkout-minute">MIN 0&apos;</span>
            <div className="walkout-switches">
              <button type="button" aria-pressed={night} onClick={() => setLights(!lights)}><LightIcon /> Floodlights</button>
              <button type="button" aria-pressed={sound} onClick={toggleSound}>Sound {sound ? "on" : "off"}</button>
            </div>
          </div>
          <div className="walkout-stage">
            <div className="walkout-number-scroll" aria-hidden><div className="walkout-number-depth"><span className="walkout-number">16</span></div></div>
            <div className="walkout-name-scroll">{name}</div>
            <div className="walkout-orb">
              <div className="walkout-orb-depth">
                <div className="walkout-ground" aria-hidden />
                <div ref={launch} className="walkout-launch" aria-hidden onClick={() => window.dispatchEvent(new Event(EVENTS.kick))}>
                  <WalkoutBall night={night} active={seen && resting} />
                </div>
                <canvas className="walkout-zoom-frame" aria-hidden width="480" height="480" />
              </div>
            </div>
          </div>
          <div className="walkout-lower">{details}<div className="walkout-card">{card}</div></div>
          <div className="walkout-foot walkout-hud"><OttawaClock /><span>Hala Madrid</span></div>
        </div>
        <div className="walkout-lines" aria-hidden />
      </section>
    </div>
    <div ref={flash} className="walkout-flash" aria-hidden />
  </>;
}
