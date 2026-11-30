import { windLayer } from "./walkout-wind";
import type { gsap as Gsap } from "gsap";
import { jumpToSection, scrollToTarget } from "@/lib/view";

export const PLAY_WALKOUT = "walkout:play";
export const WALKOUT_READY = "walkout:ready";
const clamp = (n: number) => Math.max(0, Math.min(1, n));
export function buildWalkoutScroll(
  gsap: typeof Gsap,
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger,
  hero: HTMLElement,
  desktop: boolean,
) {
  const track = hero.parentElement!;
  const find = (selector: string) => hero.querySelector<HTMLElement>(selector)!;
  const orb = find(".walkout-orb");
  const letters = Array.from(
    hero.querySelectorAll<HTMLElement>(".walkout-mask"),
  );
  const number = find(".walkout-number");
  const about = document.querySelector<HTMLElement>("#about > div");
  const tl = gsap.timeline({ paused: true });
  let trigger: ReturnType<typeof ScrollTrigger.create> | undefined;
  let disposed = false;
  let restore = () => {};
  if (!desktop) {
    tl.to(
      orb,
      {
        x: () => innerWidth - orb.getBoundingClientRect().left + 20,
        duration: 0.48,
      },
      0,
    )
      .to(find(".walkout-launch"), { rotation: 190, duration: 0.48 }, 0)
      .to(
        letters,
        { x: 12, y: -8, opacity: 0, stagger: 0.009, duration: 0.2 },
        0.08,
      );
  } else
    void import("./walkout-physics").then(
      ({ bake, frames, box, impactFrame }) => {
        if (disposed) return;
        const frame = find(".walkout-frame");
        const squash = find(".walkout-squash");
        const launch = find(".walkout-launch");
        const extras = Array.from(
          hero.querySelectorAll<HTMLElement>(
            ".walkout-hud,.walkout-details,.walkout-card,.walkout-eyebrow,.walkout-underline",
          ),
        );
        const movers = [
          orb,
          launch,
          squash,
          frame,
          number,
          ...letters,
          ...extras,
        ];
        const wind = windLayer(hero);
        const ground = find(".walkout-ground");
        const elements = [...movers, ground, hero, ...(about ? [about] : [])];
        const saved = elements.map((el) => [
          el.style.transform,
          el.style.opacity,
          el.style.visibility,
        ]);
        restore = () => {
          wind.remove();
          elements.forEach((el, i) => {
            [el.style.transform, el.style.opacity, el.style.visibility] =
              saved[i];
          });
        };
        const transform = (el: Element) =>
          gsap.quickSetter(el, "css", "") as (value: object) => void;
        const setOrb = transform(orb),
          setSpin = transform(launch),
          setSquash = transform(squash);
        const setNumber = transform(number),
          setFrame = transform(frame);
        const setters = letters.map(transform),
          hud = extras.map(transform);
        const setHero = transform(hero),
          setAbout = about && transform(about);
        const setGround = transform(ground);
        const proxy = { f: 0 };
        function measure() {
          gsap.set(movers, { x: 0, y: 0, rotation: 0, scale: 1 });
          hero.style.setProperty("--dx", "0px");
          hero.style.setProperty("--dy", "0px");
          wind.resize();
          const bounds = hero.getBoundingClientRect();
          const shot = bake(orb, letters, number);
          const directions = extras.map((el) => {
            const r = box(el),
              x = r.x - shot.contact.x,
              y = r.y - shot.contact.y;
            const d = Math.hypot(x, y) || 1;
            return { x: (18 * x) / d, y: (18 * y) / d };
          });
          const speeds = new Float32Array(frames);
          const smoothed = new Float32Array(frames);
          let sum = 0;
          for (let n = impactFrame + 3; n < frames; n++) {
            const j = n * shot.stride, prev = j - shot.stride;
            speeds[n] = clamp(Math.hypot(shot.data[j]-shot.data[prev],shot.data[j+1]-shot.data[prev+1])*120/shot.speed);
            sum += speeds[n] - speeds[n-7];
            smoothed[n] = clamp(sum/7);
          }
          return { ...shot, directions, bounds, smoothed };
        }
        let shot = measure();
        function render() {
          const f = proxy.f,
            lower = Math.floor(f),
            t = f - lower;
          const { stride, data } = shot;
          const sample = (k: number) =>
            data[lower * stride + k] * (1 - t) +
            data[Math.min(frames - 1, lower + 1) * stride + k] * t;
          const deg = 180 / Math.PI;
          setOrb({ x: sample(0), y: sample(1) });
          const k = stride - 7,
            angle = sample(k + 2),
            shake = sample(k + 5);
          setSquash({
            rotation: angle * deg,
            scaleX: sample(k),
            scaleY: sample(k + 1),
          });
          setSpin({ rotation: (sample(2) - angle) * deg });
          setNumber({ x: sample(k + 3), rotation: sample(k + 4) });
          setFrame({ x: shake, y: -shake * 0.5, rotation: sample(k + 6) });
          const restX = shot.start.x - shot.bounds.left,
            restY = shot.start.y - shot.bounds.top;
          wind.draw(
            f - impactFrame,
            restX + sample(0) + shake,
            restY + sample(1) - shake * 0.5,
            shot.radius,
            angle,
            sample(k), sample(k+1),
            shot.smoothed[lower]*(1-t)+shot.smoothed[Math.min(frames-1,lower+1)]*t,
            sample(0),
            restX - 34,
            restY + 5,
          );
          setters.forEach((set, j) => {
            const k = 3 + j * 3;
            set({
              x: sample(k),
              y: sample(k + 1),
              rotation: deg * sample(k + 2),
            });
          });
          const shock = clamp((f - shot.first) / 36);
          hud.forEach((set, j) =>
            set({
              x: shock * shot.directions[j].x,
              y: shock * shot.directions[j].y,
              opacity: 1 - shock,
            }),
          );
          setGround({ opacity: 1 - clamp((f - 16) / 12) });
          const fade = clamp((f / (frames - 1) - 0.74) / 0.26);
          track.toggleAttribute("data-pass-through", fade > 0.05);
          setHero({ opacity: 1 - fade });
          setAbout?.({ opacity: fade, y: 24 * (1 - fade) });
        }
        tl.to(proxy, {
          f: frames - 1,
          duration: 1.5,
          ease: "none",
          onUpdate: render,
        });
        const distance = () => Math.round(innerHeight * 1.5);
        const size = () => {
          track.style.height =
            distance() +
            document.querySelector("[data-nav]")!.getBoundingClientRect()
              .height +
            "px";
        };
        size();
        trigger = ScrollTrigger.create({
          trigger: track,
          pin: hero,
          pinSpacing: false,
          start: "top top",
          end: () => "+=" + distance(),
          animation: tl,
          scrub: true,
          onRefreshInit: () => {
            size();
            shot = measure();
            render();
          },
          onRefresh: (self) => {
            tl.progress(scrollY <= 0 ? 0 : self.progress);
            render();
          },
          onToggle: (self) =>
            hero.toggleAttribute("data-shooting", self.isActive),
        });
        ScrollTrigger.refresh();
      },
    );
  let playback: ReturnType<typeof gsap.to> | undefined;
  const interrupt = () => {
    playback?.kill();
    playback = undefined;
  };
  const resetMobile = () => {
    if (!trigger && !playback && scrollY <= 3) tl.progress(0);
  };
  const play = (event: Event) => {
    if (desktop && !trigger) return;
    event.preventDefault();
    interrupt();
    const cursor = { p: tl.progress() };
    playback = gsap.to(cursor, {
      p: 1,
      duration: (trigger ? 1.5 : 0.48) * (1 - cursor.p),
      ease: "none",
      onUpdate: () => {
        if (trigger) {
          scrollToTarget(
            trigger.start + cursor.p * (trigger.end - trigger.start),
            { immediate: true },
          );
          trigger.update();
        }
        tl.progress(cursor.p);
      },
      onComplete: () => {
        playback = undefined;
        if (!trigger) jumpToSection("about");
      },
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
    disposed = true;
    restore();
    track.removeAttribute("data-pass-through");
    hero.removeAttribute("data-shooting");
    track.style.removeProperty("height");
  };
}
