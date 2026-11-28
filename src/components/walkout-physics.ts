import Matter from "matter-js";

const { Bodies, Body, Composite, Engine, Events, Sleeping } = Matter;
export const frames = 265;
const windup = 16;
const hz = 120;
type Box = { x: number; y: number; w: number; h: number };
export function box(el: Element): Box {
  const r = el.getBoundingClientRect();
  return {
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
    w: r.width,
    h: r.height,
  };
}
function glyph(el: HTMLElement, ctx: CanvasRenderingContext2D) {
  const cell = box(el);
  const span = el.firstElementChild!;
  const style = getComputedStyle(span);
  ctx.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
  const m = ctx.measureText(span.textContent!.toUpperCase());
  // The entrance translates the inner span. Use its untransformed layout box.
  const padding = getComputedStyle(el);
  const r = {
    left: cell.x - cell.w / 2 + parseFloat(padding.paddingLeft),
    top: cell.y - cell.h / 2 + parseFloat(padding.paddingTop),
    height: (span as HTMLElement).offsetHeight,
  };
  const baseline =
    r.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
  const left = Math.max(
    cell.x - cell.w / 2 + 1,
    r.left - m.actualBoundingBoxLeft,
  );
  const right = Math.min(
    cell.x + cell.w / 2 - 1,
    r.left + m.actualBoundingBoxRight,
  );
  const top = Math.max(
    cell.y - cell.h / 2 + 1,
    baseline - m.actualBoundingBoxAscent,
  );
  const bottom = Math.min(
    cell.y + cell.h / 2 - 1,
    baseline + m.actualBoundingBoxDescent,
  );
  return {
    x: (left + right) / 2,
    y: (top + bottom) / 2,
    w: Math.max(2, right - left),
    h: Math.max(2, bottom - top),
  };
}
export function bake(
  orb: HTMLElement,
  letters: HTMLElement[],
  number: HTMLElement,
) {
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 0;
  const start = box(orb),
    sensor = box(number);
  const radius = start.w * 0.488;
  const ball = Bodies.circle(
    start.x - 30,
    start.y,
    radius,
    {
      density: 0.004,
      restitution: 0.35,
      friction: 0.05,
      frictionAir: 0,
      sleepThreshold: Infinity,
    },
    80,
  );
  const ctx = document.createElement("canvas").getContext("2d")!;
  const cells = letters.map(box);
  const ink = letters.map((el) => glyph(el, ctx));
  const bodies = ink.map((b) =>
    Bodies.rectangle(b.x, b.y, b.w, b.h, {
      chamfer: { radius: 3 },
      restitution: 0.25,
      friction: 0.4,
      frictionAir: 0.004,
      density: 0.001,
      sleepThreshold: Infinity,
    }),
  );
  const sign = Bodies.rectangle(sensor.x, sensor.y, sensor.w, sensor.h, {
    isSensor: true,
    isStatic: true,
  });
  Composite.add(engine.world, [ball, sign, ...bodies]);
  bodies.forEach((b) => Sleeping.set(b, true));
  const speed = (2400 * innerWidth) / 1440;
  const gravity = (2600 * innerWidth) / 1440;
  const seam =
    (cells[0].y +
      cells[
        letters.findIndex((el) => el.parentElement !== letters[0].parentElement)
      ].y) /
    2;
  const slope = Math.min(
    -0.015,
    Math.max(-0.16, (seam - start.y) / (ink[0].x - ball.position.x)),
  );
  Body.setVelocity(ball, { x: speed / 60, y: (speed * slope) / 60 });
  const stride = 3 * (1 + bodies.length) + 3;
  const data = new Float32Array(frames * stride);
  let first = frames,
    sensorHit = frames,
    step = 0,
    roll = 0,
    squash = 0.07,
    springSpeed = 0;
  let contact = { x: start.x, y: start.y };
  const struck = new Set<Matter.Body>();
  const launches = new Map<Matter.Body, number>();
  Events.on(engine, "collisionStart", ({ pairs }) => {
    for (const { bodyA: a, bodyB: b, collision } of pairs) {
      if (a === sign || b === sign) {
        if (a === ball || b === ball) sensorHit = Math.min(sensorHit, step);
        continue;
      }
      for (const body of [a, b]) if (body.isSleeping) Sleeping.set(body, false);
      if (a === ball || b === ball) {
        const letter = a === ball ? b : a;
        if (!struck.has(letter)) {
          struck.add(letter);
          launches.set(letter, collision.supports[0].y - letter.position.y);
        }
        if (first === frames) {
          first = step;
          contact = { ...(a === ball ? b : a).position };
        }
        springSpeed += Math.min(
          0.026,
          Math.abs(Body.getVelocity(a).x - Body.getVelocity(b).x) * 0.0007,
        );
      }
    }
  });
  let checkedGravity = false;
  for (step = 0; step < frames; step++) {
    const i = step * stride;
    if (step > windup) {
      for (const b of bodies)
        if (!b.isSleeping) {
          const v = Body.getVelocity(b);
          Body.setVelocity(b, { x: v.x, y: v.y + gravity / (60 * hz) });
        }
      const prev = ball.position.x;
      Engine.update(engine, 1000 / hz);
      // Use the velocity delivered by the contact solver, before the next frame.
      for (const [letter, contactOffset] of launches) {
        const index = bodies.indexOf(letter);
        const seed = ((index + 1) * 0.61803398875) % 1;
        const direction = cells[index].y < seam ? -1 : 1;
        const velocity = Body.getVelocity(letter);
        const ratio = 0.53 + 0.37 * seed;
        const x = Math.max(velocity.x, speed / 180);
        const y = direction * Math.max(direction * velocity.y, x * ratio);
        const limit = Math.min(1, (1.2 * speed / 60) / Math.hypot(x, y),
          direction < 0 ? Math.sqrt(2 * gravity * Math.max(1, cells[index].y * 0.8)) / (60 * Math.abs(y)) : 1);
        Body.setVelocity(letter, { x: x * limit, y: y * limit });
        const spin = (Math.sign(-contactOffset) || direction) * (4 + 6 * seed);
        Body.setAngularVelocity(letter, Body.getAngularVelocity(letter) + spin / 60);
      }
      launches.clear();
      roll += (ball.position.x - prev) / radius;
      springSpeed = (springSpeed - 0.17 * squash) * 0.77;
      squash += springSpeed;
    }
    const wind = Math.min(1, step / windup);
    data[i] = step <= windup ? -30 * wind * wind : ball.position.x - start.x;
    data[i + 1] = ball.position.y - start.y;
    data[i + 2] = ball.angle + roll;
    bodies.forEach((b, j) => {
      const k = i + 3 + j * 3,
        dx = ink[j].x - cells[j].x,
        dy = ink[j].y - cells[j].y;
      const c = Math.cos(b.angle),
        s = Math.sin(b.angle);
      data[k] = b.position.x - ink[j].x + dx - c * dx + s * dy;
      data[k + 1] = b.position.y - ink[j].y + dy - s * dx - c * dy;
      data[k + 2] = b.angle;
      if (
        process.env.NODE_ENV !== "production" &&
        !checkedGravity &&
        step > windup + 3 &&
        b.position.y > start.y + innerHeight &&
        b.position.y > ball.position.y + radius &&
        !engine.pairs.list.some(
          (p: Matter.Pair) => p.isActive && (p.bodyA === b || p.bodyB === b),
        )
      ) {
        const y = (idx: number) =>
          data[k + 1 - idx * stride] +
          Math.sin(data[k + 2 - idx * stride]) * dx +
          (Math.cos(data[k + 2 - idx * stride]) - 1) * dy;
        const drag = 1 - (0.004 * 60) / hz;
        const measured = ((y(0) - y(1)) / drag - (y(1) - y(2))) * hz * hz;
        if (Math.abs(measured / gravity - 1) > 0.05)
          console.warn("Walkout gravity", measured, gravity);
        checkedGravity = true;
      }
    });
    const shake = (hit: number, decay: number, freq: number) =>
      step < hit
        ? 0
        : Math.exp(-(step - hit) * decay) * Math.sin((step - hit) * freq);
    data[i + stride - 3] = step <= windup ? 0.07 * wind * wind : squash;
    data[i + stride - 2] = shake(sensorHit, 0.055, 0.34);
    data[i + stride - 1] = shake(first, 0.12, 0.84);
  }
  if (process.env.NODE_ENV !== "production") {
    const n = Math.min(3, first - windup - 1);
    if (n > 0) {
      const measured =
        ((data[(windup + n) * stride] - data[windup * stride]) * hz) / n;
      if (Math.abs(measured / speed - 1) > 0.05)
        console.warn("Walkout launch speed", measured, speed);
    }
  }
  Engine.clear(engine);
  return { data, stride, first, contact };
}
