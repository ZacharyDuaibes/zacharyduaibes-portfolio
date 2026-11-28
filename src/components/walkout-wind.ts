// All particle positions depend only on the sampled frame and launch geometry.
export function windLayer(hero: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.className = "walkout-wind";
  canvas.setAttribute("aria-hidden", "true");
  hero.append(canvas);
  const wake = canvas.cloneNode(false) as HTMLCanvasElement;
  wake.classList.add("walkout-wake");
  hero.prepend(wake);
  const travel = wake.getContext("2d");
  const ctx = canvas.getContext("2d");
  let w = 0,
    h = 0;
  function resize() {
    w = hero.clientWidth;
    h = hero.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    wake.width = canvas.width;
    wake.height = canvas.height;
    travel?.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const seed = (i: number) => ((i + 1) * 0.61803398875) % 1;
  function draw(
    age: number,
    x: number,
    y: number,
    r: number,
    angle: number,
    scaleX: number,
    scaleY: number,
    s: number,
    dx: number,
    baseX: number,
    baseY: number,
  ) {
    if (!ctx) return;
    travel?.clearRect(0, 0, w, h);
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
    ctx.restore();
    if (travel && s > 0) {
      travel.save();
      // Exclude the stretched silhouette from every travel stroke, including distant lines.
      travel.beginPath();
      travel.rect(0, 0, w, h);
      travel.ellipse(x, y, r*scaleX+3, r*scaleY+3, angle, 0, Math.PI*2);
      travel.clip("evenodd");
      travel.strokeStyle = white;
      travel.globalAlpha = 0.15 * s;
      travel.lineWidth = 1;
      for (let i = 0; i < 9; i++) {
        const z = seed(i),
          span = w * 1.4;
        const left =
          ((((seed(i + 37) * span - dx * (0.35 + 0.55 * z)) % span) + span) %
            span) -
          w * 0.2;
        const top = h * seed(i * 7 + 3) + 4 * Math.sin(dx / w + i);
        travel.beginPath();
        travel.moveTo(left, top);
        travel.lineTo(left + w * (0.045 + 0.09 * z) * s, top);
        travel.stroke();
      }
      travel.translate(x, y);
      travel.rotate(angle);
      for (let i = 0; i < 14; i++) {
        const z = seed(i),
          theta = (z - 0.5) * Math.PI * 48 / 180,
          c = Math.cos(theta),
          v = Math.sin(theta);
        const length = r * (0.3 + seed(i * 7) * 1.2) * s ** 1.3;
        const rear = r * (1.06 + .04 * seed(i+2));
        const ax = -rear * scaleX * c,
          ay = rear * scaleY * v,
          bx = ax - length,
          by = ay + v * length * 0.2;
        const grad = travel.createLinearGradient(ax, ay, bx, by);
        const accent = i === 3 || i === 11;
        grad.addColorStop(0, accent ? gold : white);
        grad.addColorStop(1, "transparent");
        travel.globalAlpha = (accent ? .1 : .4) * s;
        travel.strokeStyle = grad;
        travel.lineWidth = 1 + 1.5 * z;
        travel.beginPath();
        travel.moveTo(ax, ay);
        travel.lineTo(bx, by);
        travel.stroke();
      }
      travel.strokeStyle = white;
      travel.globalAlpha = 0.75 * Math.min(1, s);
      travel.lineWidth = 2;
      travel.beginPath();
      travel.arc(0, 0, r * scaleX * 1.06, -0.55, 0.55);
      travel.stroke();
      travel.restore();
    }

  }
  return { resize, draw, remove: () => { canvas.remove(); wake.remove(); } };
}
