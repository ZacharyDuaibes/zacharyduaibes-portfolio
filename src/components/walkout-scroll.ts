import type { gsap as Gsap } from "gsap";

// The hero itself is the mask. Its opening exposes the real page underneath,
// keeping About's text selection, landmarks, animation and anchors intact.
export function buildWalkoutScroll(gsap: typeof Gsap, hero: HTMLElement) {
  const track = hero.parentElement!;
  const orb = hero.querySelector<HTMLElement>(".walkout-orb")!;
  const frame = orb.querySelector<HTMLCanvasElement>(".walkout-zoom-frame")!;
  const context = frame.getContext("2d");
  const still = document.createElement("canvas");
  const source = still.getContext("2d");
  let captured = false;
  const pinDistance = () => Math.round(innerHeight * 1.35);
  const progress = { opening: 0 };
  let scale = 1, shiftX = 0, shiftY = 0;

  function measure() {
    const stage = hero.getBoundingClientRect();
    const previous = orb.style.transform;
    orb.style.transform = "none";
    const ball = orb.getBoundingClientRect();
    const navHeight = document.querySelector("[data-nav]")?.getBoundingClientRect().height ?? 72;
    shiftX = stage.left + stage.width / 2 - ball.left - ball.width / 2;
    shiftY = stage.top + (stage.height + navHeight) / 2 - ball.top - ball.height / 2;
    scale = 2.12 * Math.hypot(stage.width / 2, stage.height / 2) / orb.offsetWidth;
    orb.style.transform = previous;
    track.style.height = pinDistance() + "px";
  }
  function capture() {
    if (captured || !context || !source || hero.hasAttribute("data-kicked")) return;
    const live = orb.querySelector<HTMLCanvasElement>(".walkout-launch canvas");
    const poster = orb.querySelector("img");
    const surface = live && live.width && getComputedStyle(live.closest("span.absolute")!).opacity === "1" ? live : poster;
    if (!surface || (surface instanceof HTMLImageElement && !surface.naturalWidth)) return;
    frame.width = frame.height = still.width = still.height = Math.min(640, Math.ceil(orb.offsetWidth * devicePixelRatio));
    source.drawImage(surface, 0, 0, still.width, still.height);
    context.drawImage(still, 0, 0);
    captured = true;
    hero.dataset.zooming = "";
    if (progress.opening > 0) drawAperture();
  }
  function drawAperture() {
    const opening = progress.opening;
    if (context && captured) {
      // Clip a single ball-sized texture. The compositor handles its screen-sized zoom.
      // The transparent center shows the real page beneath the pinned hero.
      const size = frame.width;
      const path = new Path2D();
      path.rect(0, 0, size, size);
      path.moveTo(size / 2 + size * .52 * opening, size / 2);
      path.arc(size / 2, size / 2, size * .52 * opening, 0, Math.PI * 2);
      context.clearRect(0, 0, size, size);
      context.save();
      context.clip(path, "evenodd");
      context.drawImage(still, 0, 0);
      context.restore();
    }
    hero.toggleAttribute("data-open-tunnel", opening > 0);
    hero.style.pointerEvents = opening > .98 ? "none" : "";
  }
  measure();
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate() {
      if (this.progress() > 0) capture();
      else {
        captured = false;
        hero.removeAttribute("data-zooming");
      }
    },
    scrollTrigger: {
      trigger: track, pin: hero, pinSpacing: false, start: "top top", end: () => "+=" + pinDistance(),
      scrub: true, invalidateOnRefresh: true,
      onRefreshInit: measure, onRefresh: drawAperture,
    },
  });
  timeline
    .to(hero.querySelectorAll(".walkout-name-scroll,.walkout-details"), { yPercent: -27, opacity: 0, duration: .18 }, 0)
    .to(hero.querySelectorAll(".walkout-card,.walkout-hud,.walkout-ground"), { opacity: 0, duration: .34 }, 0)
    .to(hero.querySelector(".walkout-number-scroll"), { scale: 1.46, opacity: .18, duration: .25 }, .18)
    .to(orb, { scale: () => scale, x: () => shiftX, y: () => shiftY, transformOrigin: "50% 50%", duration: .27, ease: "power1.in" }, .43)
    .to(hero.querySelector(".walkout-lines"), { opacity: .22, duration: .20 }, .38)
    .to(progress, { opening: 1.02, duration: .30, onUpdate: drawAperture }, .70);
  const about = document.querySelector("#about > div");
  if (about) timeline.fromTo(about, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .10, ease: "power2.out" }, .90);

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    track.style.removeProperty("height");
    hero.removeAttribute("data-open-tunnel");
    hero.style.removeProperty("pointer-events");
    hero.removeAttribute("data-zooming");
  };
}
