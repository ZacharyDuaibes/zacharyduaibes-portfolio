"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { EVENTS, jumpToSection } from "@/lib/view";
import { WalkoutIntro } from "./walkout-intro";
import { WalkoutBall } from "./walkout-ball";
import { playWalkoutSound } from "./walkout-sound";

import { PLAY_WALKOUT } from "./walkout-scroll";

const IN_PLAY = "ball-in-play";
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
  const [entered, setEntered] = useState(false);
  const entrance = useRef<Animation[]>([]);
  const [hovered, setHovered] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [seen, setSeen] = useState(false);
  const [resting, setResting] = useState(true);

  const finish = useCallback(() => { setEntered(true); setIntroDone(true); }, []);
  const reveal = useCallback(() => {
    setEntered(true);
    // These animations belong to the elements themselves. A pin refresh can
    // reparent the hero without restarting a CSS entrance animation.
    if (hero.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const letters = [...hero.current.querySelectorAll<HTMLElement>(".walkout-letter")];
      entrance.current = letters.map(letter => letter.animate(
        [{ transform: "translateY(110%)" }, { transform: "none" }],
        { duration: 900, delay: Number(letter.style.getPropertyValue("--i")) * 45, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }
      ));
      const underline = hero.current.querySelector(".walkout-underline");
      if (underline) entrance.current.push(underline.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 550, delay: 1100, fill: "backwards" }
      ));
    }
    if (audible.current && audio.current) playWalkoutSound(audio.current, "crowd");
  }, []);

  useEffect(() => () => entrance.current.forEach(animation => animation.cancel()), []);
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
      setResting(window.scrollY <= 3);
      root.classList.toggle(IN_PLAY, window.scrollY > 3 && (!!section.closest(".pin-spacer") || section.getBoundingClientRect().bottom <= 72));
    };
    const kick = () => {
      if (audible.current && audio.current) playWalkoutSound(audio.current, "kick");
      if (section.dispatchEvent(new Event(PLAY_WALKOUT, { cancelable: true }))) jumpToSection("about");
    };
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
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      root.classList.remove(IN_PLAY);
      window.removeEventListener(EVENTS.kick, kick);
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
      <section ref={hero} id="top" data-hero className="walkout"
        data-entered={entered || undefined} data-intro-done={introDone || undefined} aria-labelledby="hero-title">
        <div className="walkout-frame">
          <div className="walkout-toprail walkout-hud">
            <span className="walkout-minute">MIN 0&apos;</span>
            <div className="walkout-switches">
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
                  <WalkoutBall night={false} active={seen && resting && introDone} hovered={hovered} />
                </div></div>
              </div>
            </div>
          </div>
          <div className="walkout-lower">{details}<span aria-hidden className="scroll-cue">Scroll<i /></span></div>
          <dl className="hero-stats walkout-hud">
            <div><dt>Carleton</dt><dd>3.90 GPA</dd></div>
            <div><dt>Since 2024</dt><dd>5 roles</dd></div>
            <div><dt>Open to internships</dt><dd>Summer 2027</dd></div>
          </dl>
        </div>
      </section>
    </div>
  </>;
}
