import Matter from "matter-js";

const { Bodies, Body, Composite, Engine, Events, Sleeping } = Matter;
export const frames = 181;
export const impactFrame = 16;
const launchFrame = impactFrame + 3;
const ramp = [0.46, 0.71, 0.85, 0.92, 0.96, 1];
const ballLayer = 1,
  waitingLayer = 2,
  hitLayer = 4,
  sensorLayer = 8;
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
    start.x - 34,
    start.y + 5,
    radius,
    {
      collisionFilter: {
        category: ballLayer,
        mask: waitingLayer | hitLayer | sensorLayer,
      },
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
      collisionFilter: { category: waitingLayer, mask: ballLayer },
      chamfer: { radius: 3 },
      restitution: 0.25,
      friction: 0.4,
      frictionAir: 0.004,
      density: 0.001,
      sleepThreshold: Infinity,
    }),
  );
  const sign = Bodies.rectangle(sensor.x, sensor.y, sensor.w, sensor.h, {
    collisionFilter: { category: sensorLayer, mask: ballLayer | hitLayer },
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
  // Aim the ball's centre at the seam at first contact, accounting for its
  // radius and the live ink bounds on both rows. Keep the wind-up offset.
  const contactX = Math.min(...ink.map(({ x, y, w, h }) => {
    const gap = Math.max(0, Math.abs(y - seam) - h / 2);
    return gap < radius ? x - w / 2 - Math.sqrt(radius ** 2 - gap ** 2) : Infinity;
  }));
  const slope = (seam - ball.position.y) / Math.max(1, contactX - ball.position.x);

  const stride = 3 * (1 + bodies.length) + 7;
  const data = new Float32Array(frames * stride);
  let first = frames,
    strength = 0,
    step = 0,
    roll = 0,
    squash = 0,
    springSpeed = 0;
  let contact = { x: start.x, y: start.y };
  const impacts: { frame: number; strength: number }[] = [];
  const normalizedSpeed = (body: Matter.Body) =>
    Math.min(1.25, (Body.getSpeed(body) * 60) / speed);
  const struck = new Set<Matter.Body>();
  const launches = new Map<Matter.Body, number>();
  Events.on(engine, "collisionStart", ({ pairs }) => {
    for (const { bodyA: a, bodyB: b, collision } of pairs) {
      if (a === sign || b === sign) {
        impacts.push({
          frame: step,
          strength: normalizedSpeed(a === sign ? b : a),
        });
        continue;
      }
      for (const body of [a, b]) if (body.isSleeping) Sleeping.set(body, false);
      if (a === ball || b === ball) {
        const letter = a === ball ? b : a;
        if (!struck.has(letter)) {
          struck.add(letter);
          letter.collisionFilter = {
            group: 0,
            category: hitLayer,
            mask: ballLayer | hitLayer | sensorLayer,
          };
          launches.set(letter, collision.supports[0].y - letter.position.y);
        }
        if (first === frames) {
          first = step;
          strength = normalizedSpeed(ball);
          contact = { ...(a === ball ? b : a).position };
        }
        springSpeed += Math.min(
          0.026,
          Math.abs(Body.getVelocity(a).x - Body.getVelocity(b).x) * 0.0007,
        );
      }
    }
  });
  const previous = ink.map(({ x, y }) => ({ x, y, angle: 0 }));
  let checkedGravity = false;
  for (step = 0; step < frames; step++) {
    const i = step * stride;
    if (step >= launchFrame) {
      const factor = ramp[step - launchFrame];
      if (factor !== undefined && !struck.size)
        Body.setVelocity(ball, {
          x: (factor * speed) / 60,
          y: (factor * speed * slope) / 60,
        });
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
        const limit = Math.min(
          1,
          (1.2 * speed) / 60 / Math.hypot(x, y),
          direction < 0
            ? Math.sqrt(2 * gravity * Math.max(1, cells[index].y * 0.8)) /
                (60 * Math.abs(y))
            : 1,
        );
        Body.setVelocity(letter, { x: x * limit, y: y * limit });
        const spin = (Math.sign(-contactOffset) || direction) * (4 + 6 * seed);
        Body.setAngularVelocity(
          letter,
          Body.getAngularVelocity(letter) + spin / 60,
        );
      }
      launches.clear();
      for (const [j, b] of bodies.entries()) {
        // Matter resolves penetration separately from velocity. Bound the actual
        // translation too, allowing for the mask centre rotating around the ink centre.
        const last = previous[j];
        const dx = b.position.x-last.x, dy = b.position.y-last.y;
        const length = Math.hypot(dx,dy);
        const pivot = Math.hypot(ink[j].x-cells[j].x,ink[j].y-cells[j].y);
        const rotationTravel = 2*pivot*Math.abs(Math.sin((b.angle-last.angle)/2));
        const budget = Math.max(0,1.28*speed/hz-rotationTravel);
        if (length > budget) Body.setPosition(b, {
          x:last.x+dx*budget/length, y:last.y+dy*budget/length
        });
        last.x=b.position.x; last.y=b.position.y; last.angle=b.angle;
        const limit = (1.2 * speed) / 60;
        if (Body.getSpeed(b) > limit) Body.setSpeed(b, limit);
      }
      roll +=
        ((ball.position.x - prev) / radius) *
        (1 + 0.8 * Math.max(0, 1 - (step - launchFrame) / 25));
      springSpeed = (springSpeed - 0.17 * squash) * 0.77;
      squash += springSpeed;
    }
    const wind = 1 - (1 - Math.min(1, step / 12)) ** 2;
    data[i] = step < launchFrame ? -34 * wind : ball.position.x - start.x;
    data[i + 1] = step < launchFrame ? 5 * wind : ball.position.y - start.y;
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
        step > launchFrame + 3 &&
        Body.getSpeed(b) < (1.18 * speed) / 60 &&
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
    const age = step - launchFrame;
    const stop = step >= impactFrame && age < 0;
    const stretch = age < 0 ? 0 : Math.max(0, 1 - age / 9);
    const velocity = Body.getVelocity(ball);
    const k = i + stride - 7;
    data[k] = stop
      ? 0.8
      : age < 0
        ? 1 + 0.06 * wind
        : 1 + 0.15 * stretch + squash;
    data[k + 1] = stop
      ? 1.15
      : age < 0
        ? 1 - 0.06 * wind
        : 1 - 0.08 * stretch - squash;
    data[k + 2] =
      age < 0 ? Math.atan(slope) : Math.atan2(velocity.y, velocity.x);
    let shift = 0,
      rotation = 0;
    for (const hit of impacts) {
      const t = step - hit.frame,
        s = hit.strength;
      const wave =
        Math.exp(-t * (0.075 - 0.035 * s)) * Math.cos(t * (0.34 + 0.12 * s));
      shift += (4 + 14 * s) * wave;
      rotation += (1.2 + 4.8 * s) * wave;
    }
    data[k + 3] = Math.max(-22, Math.min(22, shift));
    data[k + 4] = Math.max(-7, Math.min(7, rotation));
    const since = step - first;
    const shock =
      since < 0 ? 0 : Math.exp(-0.12 * since) * Math.cos(0.84 * since);
    data[k + 5] = (2 + 7 * strength) * shock;
    data[k + 6] = 0.15 * strength * shock;
  }
  Engine.clear(engine);
  return { data, stride, first, contact, start, radius, speed };
}
