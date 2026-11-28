import type { gsap as Gsap } from "gsap";
import { scrollToTarget } from "@/lib/view";

export const PLAY_WALKOUT = "walkout:play";
export const WALKOUT_READY = "walkout:ready";

function buildKickTimeline(gsap: typeof Gsap, hero: HTMLElement, track: HTMLElement, isButtonKick: () => boolean) {
  const orb = hero.querySelector<HTMLElement>(".walkout-orb")!;
  const flash = document.querySelector<HTMLElement>(".walkout-flash")!;
  const distance = () => Math.round(innerHeight * 1.12);
  let x = 0, y = 0, scale = 1;
  function measure() {
    const previous = orb.style.transform;
    orb.style.transform = "none";
    const ball = orb.getBoundingClientRect();
    const stage = hero.getBoundingClientRect();
    const nav = document.querySelector("[data-nav]")!.getBoundingClientRect().height;
    x = stage.x + stage.width / 2 - ball.x - ball.width / 2;
    y = stage.y + (stage.height + nav) / 2 - ball.y - ball.height / 2;
    scale = 2.16 * Math.hypot(stage.width / 2, stage.height / 2) / orb.offsetWidth;
    orb.style.transform = previous;
    track.style.height = distance() + nav + "px";
  }
  measure();
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: track, pin: hero, pinSpacing: false, start: "top top", end: () => "+=" + distance(),
      scrub: true, invalidateOnRefresh: true, onRefreshInit: measure,
      onRefresh: self => {
        if (window.scrollY <= self.start) self.animation?.progress(0);
      },
    },
  });
  tl.to(orb, { scaleX: 1.1, scaleY: .85, duration: .12 })
    .to(orb, { x: () => x, y: () => y, scale: () => scale, filter: "blur(2px)", duration: .6, ease: "power2.in" })
    .to(flash, { opacity: 1, duration: .08, ease: "none" })
    .set(hero, { visibility: "hidden" })
    .to(flash, { opacity: 0, duration: .25 }, "+=.06");
  tl.to(orb, {
    rotation: 165, duration: .72, ease: "power2.in",
    modifiers: {
      rotation: (value: string) => {
        if (!isButtonKick()) return value;
        const time = tl.time();
        if (time <= .12) return `${-8 * time / .12}deg`;
        if (time <= .27) return `${-8 + 38 * (time - .12) / .15}deg`;
        return `${30 + 135 * Math.min(1, (time - .27) / .45) ** 3}deg`;
      },
    },
  }, 0);
  tl.to(orb.querySelector(".walkout-ground"), { opacity: 0, duration: .12 }, .12);
  const about = document.querySelector("#about > div");
  if (about) tl.fromTo(about, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .25 }, "<");
  return tl;
}

export function buildWalkoutScroll(gsap: typeof Gsap, hero: HTMLElement) {
  const track = hero.parentElement!;
  let playback: ReturnType<typeof gsap.to> | undefined;
  const timeline = buildKickTimeline(gsap, hero, track, () => !!playback);
  const trigger = timeline.scrollTrigger!;
  if (window.scrollY <= trigger.start) timeline.progress(0);
  const interrupt = () => { playback?.kill(); playback = undefined; };
  const play = (event: Event) => {
    event.preventDefault();
    interrupt();
    const cursor = { progress: 0 };
    // Drive the pin with the playback clock so there is only one ball and playhead.
    const seek = (progress: number) => {
      scrollToTarget(trigger.start + progress * (trigger.end - trigger.start), { immediate: true });
      trigger.update();
      timeline.progress(progress);
    };
    if (window.scrollY > trigger.start + 3) seek(1);
    else playback = gsap.to(cursor, {
      progress: 1, duration: timeline.duration(), ease: "none",
      onUpdate: () => seek(cursor.progress),
      onComplete: () => { playback = undefined; },
    });
  };
  hero.addEventListener(PLAY_WALKOUT, play);
  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  return () => {
    interrupt();
    hero.removeEventListener(PLAY_WALKOUT, play);
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    trigger.kill();
    timeline.kill();
    track.style.removeProperty("height");
  };
}
