"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { EVENTS, getView, isTyping, jumpToSection } from "@/lib/view";
import { WalkoutIntro } from "./walkout-intro";
import { WalkoutBall } from "./walkout-ball";
import { playWalkoutSound } from "./walkout-sound";

import { PLAY_WALKOUT } from "./walkout-scroll";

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

export function Walkout({ name, details }: { name: ReactNode; details: ReactNode }) {
  const hero = useRef<HTMLElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const audible = useRef(false);
  const [sound, setSound] = useState(false);
  const [held, setHeld] = useState(false);
  const [lights, setLights] = useState(false);
  const [entered, setEntered] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [seen, setSeen] = useState(false);
  const [resting, setResting] = useState(true);
  const night = held || lights;
  const finish = useCallback(() => { setEntered(true); setIntroDone(true); }, []);
  const reveal = useCallback(() => {
    setEntered(true);
    setRevealed(true);
    if (audible.current && audio.current) playWalkoutSound(audio.current, "crowd");
  }, []);

  useEffect(() => {
    if(!revealed)return;
    const timer=setTimeout(()=>setRevealed(false),1750);
    return ()=>clearTimeout(timer);
  },[revealed]);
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
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting));
    observer.observe(section);

    const onScroll = () => {
      updateParallax();
      if (getView() !== "pitch") return;
      setResting(window.scrollY <= 3);
      root.classList.toggle(IN_PLAY, window.scrollY > 3 && (!!section.closest(".pin-spacer") || section.getBoundingClientRect().bottom <= 72));
    };
    const kick = () => {
      if (getView() !== "pitch") return;
      if (audible.current && audio.current) playWalkoutSound(audio.current, "kick");
      if (section.dispatchEvent(new Event(PLAY_WALKOUT, { cancelable: true }))) jumpToSection("about");
    };
    const shift = (event: KeyboardEvent) => {
      if (event.key !== "Shift" || isTyping(event.target) || getView() !== "pitch" || document.querySelector("dialog[open]")) return;
      setHeld(true);
    };
    const release = () => setHeld(false);
    const releaseShift = (e: KeyboardEvent) => { if (e.key === "Shift") release(); };
    const onView = () => { release(); root.classList.remove(IN_PLAY); };
    const media = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0, y = 0, targetX = 0, targetY = 0, glide = 0;
    let pointerX = 0, pointerY = 0;
    const step = () => {
      x += (targetX - x) * .08;
      y += (targetY - y) * .08;
      section.style.setProperty("--dx", x + "px");
      section.style.setProperty("--dy", y + "px");
      glide = Math.abs(targetX - x) + Math.abs(targetY - y) > .025 ? requestAnimationFrame(step) : 0;
    };
    const updateParallax = () => {
      targetX = window.scrollY > 3 ? 0 : pointerX;
      targetY = window.scrollY > 3 ? 0 : pointerY;
      if (!glide) step();
    };
    const parallax = (e: PointerEvent) => {
      if (!media.matches || e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - .5) * 36;
      pointerY = ((e.clientY - rect.top) / rect.height - .5) * 36;
      updateParallax();
    };
    const center = () => {
      pointerX = pointerY = 0;
      updateParallax();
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
        data-entered={entered || undefined} data-revealed={revealed || undefined} data-intro-done={introDone || undefined} aria-labelledby="hero-title">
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
                <div className="walkout-squash"><div className="walkout-launch" aria-hidden onPointerEnter={event => setHovered(event.pointerType === "mouse")}
                  onPointerLeave={() => setHovered(false)} onClick={() => window.dispatchEvent(new Event(EVENTS.kick))}>
                  <WalkoutBall night={night} active={seen && resting && introDone} hovered={hovered} />
                </div></div>
              </div>
            </div>
          </div>
          <div className="walkout-lower">{details}<span aria-hidden className="scroll-cue">Scroll<i /></span></div>
          <div className="walkout-foot walkout-hud"><OttawaClock /><nav className="pitch-map" aria-label="Pitch minimap">{["about","season","highlights","squad","contact"].map((id,i)=><a key={id} href={"#"+id} aria-label={["About","Experience","Projects","Squad","Contact"][i]} title={["About","Experience","Projects","Squad","Contact"][i]}>{i+1}</a>)}</nav></div>
        </div>
      </section>
    </div>
  </>;
}
