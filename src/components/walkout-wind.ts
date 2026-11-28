// All particle positions depend only on the sampled frame and launch geometry.
export function windLayer(hero: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "walkout-wind";
  canvas.setAttribute("aria-hidden", "true");
  hero.append(canvas);
  const ctx = canvas.getContext("2d");
  let w = 0,
    h = 0;
  function resize() {
    w = hero.clientWidth;
    h = hero.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const seed = (i: number) => ((i + 1) * 0.61803398875) % 1;
  function draw(
    age: number,
    x: number,
    y: number,
    r: number,
    angle: number,
    s: number,
    dx: number,
    baseX: number,
    baseY: number,
  ) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    if (age < 0 || x - r > w || x + r < 0) return;
    const gold = "#FEBE10",
      white = "#FFFFFF";
    ctx.save();
    if (age < 24) {
      const t = age / 24;
      ctx.globalAlpha = 1 - t;
      ctx.strokeStyle = white;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(
        baseX - r * 0.62,
        baseY + r * 0.88,
        r * (0.12 + 0.62 * t),
        r * (0.03 + 0.15 * t),
        0,
        0,
        2 * Math.PI,
      );
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const z = seed(i),
          a = Math.PI * (1.03 + 0.9 * z);
        ctx.fillStyle = i % 3 ? white : gold;
        ctx.beginPath();
        ctx.arc(
          baseX - r * 0.62 + Math.cos(a) * r * t * (0.5 + z),
          baseY + r * 0.88 + Math.sin(a) * r * t,
          r * (0.012 + 0.022 * z) * (1 - t),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      if (age < 8) {
        ctx.globalAlpha = 1 - age / 8;
        ctx.strokeStyle = gold;
        ctx.beginPath();
        ctx.arc(x, y, r * (1.02 + 0.012 * age), 0, 2 * Math.PI);
        ctx.stroke();
      }
    }
    if (s > 0) {
      ctx.strokeStyle = white;
      ctx.globalAlpha = 0.6 * Math.min(1, s);
      ctx.lineWidth = 1;
      for (let i = 0; i < 22; i++) {
        const z = seed(i),
          span = w * 1.4;
        const left =
          ((((seed(i + 37) * span - dx * (0.35 + 0.55 * z)) % span) + span) %
            span) -
          w * 0.2;
        const top = h * seed(i * 7 + 3);
        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(left + w * (0.045 + 0.09 * z) * s, top);
        ctx.stroke();
      }
      ctx.translate(x, y);
      ctx.rotate(angle);
      for (let i = 0; i < 18; i++) {
        const z = seed(i),
          theta = (z - 0.5) * 2.9,
          c = Math.cos(theta),
          v = Math.sin(theta);
        const length = r * (0.3 + seed(i * 7) * 1.2) * s ** 1.3;
        const ax = -r * c,
          ay = r * v,
          bx = ax - length,
          by = ay + v * length * 0.2;
        const grad = ctx.createLinearGradient(ax, ay, bx, by);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.18, i % 4 ? white : gold);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.85 * Math.min(1, s);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2 + 3 * z;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
      ctx.strokeStyle = white;
      ctx.globalAlpha = 0.75 * Math.min(1, s);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.05, -0.55, 0.55);
      ctx.stroke();
    }
    ctx.restore();
  }
  return { resize, draw, remove: () => canvas.remove() };
}
