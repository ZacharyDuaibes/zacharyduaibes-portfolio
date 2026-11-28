import type { gsap as Gsap } from "gsap";
import { jumpToSection, scrollToTarget } from "@/lib/view";

export const PLAY_WALKOUT = "walkout:play";
export const WALKOUT_READY = "walkout:ready";
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const centre = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

export function buildWalkoutScroll(gsap: typeof Gsap, ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger, hero: HTMLElement, desktop: boolean) {
  const track = hero.parentElement!;
  const find = (selector: string) => hero.querySelector<HTMLElement>(selector)!;
  const orb = find(".walkout-orb");
  const letters = Array.from(hero.querySelectorAll<HTMLElement>(".walkout-mask"));
  const number = find(".walkout-number");
  const about = document.querySelector<HTMLElement>("#about > div");
  const distance = () => Math.round(innerHeight * 1.1);
  const wind = desktop ? 40 : 8;
  const clock = { strike: 0 };
  let travel = 0, rise = 0, arch = 0;
  const curve = (t: number) => rise * t - arch * Math.sin(Math.PI * t);
  const setX = gsap.quickSetter(orb, "x", "px");
  const setY = gsap.quickSetter(orb, "y", "px");
  const spin = gsap.quickSetter(find(".walkout-launch"), "rotation", "deg");
  const renderStrike = () => {
    const t = clock.strike;
    setX(-wind + travel * t);
    setY(curve(t));
    spin(t * (desktop ? 720 : 200));
  };

  function geometry() {
    const ball = centre(orb);
    const title = centre(find(".walkout-name"));
    const startX = ball.x - wind;
    travel = innerWidth + orb.offsetWidth - startX;
    rise = desktop ? (title.y - ball.y) / Math.max(.25, (title.x - startX) / travel) : -12;
    arch = desktop ? orb.offsetWidth * .13 : 4;
    const crossing = (x: number) => clamp((x - startX) / travel);
    return { ball, crossing };
  }

  const tl = gsap.timeline({ paused: true });
  function compose() {
    tl.progress(0).clear();
    const { ball, crossing } = geometry();
    const strikeTime = (t: number) => .132 + .638 * t;
    tl.to(orb, { x: -wind, scaleX: 1.08, scaleY: .9, duration: .132 }, 0)
      .to(orb, { scaleX: 1, scaleY: 1, duration: .12 }, .132)
      .fromTo(clock, { strike: 0 }, { strike: 1, duration: .638, ease: "none", onUpdate: renderStrike, immediateRender: false }, .132)
      .to(find(".walkout-ground"), { opacity: 0, duration: .15 }, .08)
      .to(find(".walkout-trail"), { opacity: .8, duration: .12 }, .14);
    letters.forEach((letter, i) => {
      const pos = centre(letter);
      const t = crossing(pos.x);
      const dy = pos.y - ball.y - curve(t);
      const slope = (rise - arch * Math.PI * Math.cos(Math.PI * t)) / travel;
      const separation = Math.abs(dy) / Math.hypot(1, slope);
      const force = desktop ? 80 + 320 * (1 - clamp(separation / orb.offsetWidth)) : 15;
      const seed = ((i + 1) * 16807 % 113) / 113;
      const side = dy >= 0 ? 1 : -1;
      const start = desktop ? strikeTime(t) : .18 + .016 * i;
      tl.to(letter, { x: force * (.27 + seed * .22), y: side * force * .85,
        rotation: side * (desktop ? 25 + seed * 95 : 6), duration: .22, ease: "power2.out" }, start)
        .to(letter, { opacity: 0, duration: .12 }, start + .08);
    });
    const bump = strikeTime(crossing(centre(number).x));
    tl.to(number, { x: 6, rotation: 1.6, duration: .04 }, bump)
      .to(number, { x: -4, rotation: -.9, duration: .045 }, bump + .04)
      .to(number, { x: 0, rotation: 0, duration: .08 }, bump + .085);
    for (const el of hero.querySelectorAll(".walkout-hud, .walkout-details, .walkout-card, .walkout-eyebrow, .walkout-underline")) {
      tl.to(el, { x: 18, y: -5, opacity: 0, duration: .2 }, strikeTime(crossing(centre(el).x)));
    }
    if (desktop) {
      tl.to(hero, { autoAlpha: 0, duration: .33, ease: "sine.inOut" }, .77);
      if (about) tl.fromTo(about, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .33 }, .77);
    }
  }

  compose();
  const sizeTrack = () => {
    track.style.height = distance() + document.querySelector("[data-nav]")!.getBoundingClientRect().height + "px";
  };
  if (desktop) sizeTrack();
  const trigger = desktop ? ScrollTrigger.create({
    trigger: track, pin: hero, pinSpacing: false, start: "top top", end: () => "+=" + distance(),
    animation: tl, scrub: true, onRefreshInit: () => { sizeTrack(); compose(); },
    onRefresh: self => { if (scrollY <= Math.max(0, self.start)) tl.progress(0); },
    onToggle: self => hero.toggleAttribute("data-shooting", self.isActive),
  }) : null;
  if (trigger && scrollY <= Math.max(0, trigger.start)) tl.progress(0);
  let playback: ReturnType<typeof gsap.to> | undefined;
  const interrupt = () => { playback?.kill(); playback = undefined; };
  const resetMobile = () => {
    if (!trigger && !playback && scrollY <= 3) tl.progress(0);
  };
  const play = (event: Event) => {
    event.preventDefault();
    interrupt();
    const cursor = { p: tl.progress() };
    playback = gsap.to(cursor, {
      p: 1, duration: (trigger ? 1.1 : .48) * (1 - cursor.p), ease: "none",
      onUpdate: () => {
        if (trigger) {
          scrollToTarget(trigger.start + cursor.p * (trigger.end - trigger.start), { immediate: true });
          trigger.update();
        }
        tl.progress(cursor.p);
      },
      onComplete: () => { playback = undefined; if (!trigger) jumpToSection("about"); },
    });
  };
  hero.addEventListener(PLAY_WALKOUT, play);
  window.addEventListener("scroll", resetMobile);
  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  return () => {
    interrupt();
    hero.removeEventListener(PLAY_WALKOUT, play);
    window.removeEventListener("scroll", resetMobile);
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    trigger?.kill();
    tl.revert();
    setX(0); setY(0); spin(0);
    hero.removeAttribute("data-shooting");
    track.style.removeProperty("height");
  };
}
