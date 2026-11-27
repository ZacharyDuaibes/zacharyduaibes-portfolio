// Classic 32-panel ball (truncated icosahedron) projected onto a sphere.
// Pure math with no DOM access, so the server can render a static frame and
// the motion bundle can repaint it as the ball rolls.

export type Vec = [number, number, number];
export type Mat = [Vec, Vec, Vec];
export type Panel = { d: string; fill: string };

const PHI = (1 + Math.sqrt(5)) / 2;
const LIGHT = normalize([-0.45, -0.6, 0.66]);
const EDGE_STEPS = 5;

function normalize([x, y, z]: Vec): Vec {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
}
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

function cyclicSigned(base: Vec): Vec[] {
  const out: Vec[] = [];
  const seen = new Set<string>();
  for (const sx of [1, -1])
    for (const sy of [1, -1])
      for (const sz of [1, -1]) {
        const v: Vec = [base[0] * sx, base[1] * sy, base[2] * sz];
        for (const p of [v, [v[1], v[2], v[0]], [v[2], v[0], v[1]]] as Vec[]) {
          const key = p.map((n) => n.toFixed(5)).join();
          if (!seen.has(key)) {
            seen.add(key);
            out.push(p);
          }
        }
      }
  return out;
}

type Face = { center: Vec; ring: Vec[]; dark: boolean };

function buildFaces(): Face[] {
  const verts = [
    ...cyclicSigned([0, 1, 3 * PHI]),
    ...cyclicSigned([1, 2 + PHI, 2 * PHI]),
    ...cyclicSigned([PHI, 2, 2 * PHI + 1]),
  ].map(normalize);

  const pentagonCenters = cyclicSigned([0, 1, PHI]).map(normalize);
  const hexagonCenters = [
    ...cyclicSigned([1, 1, 1]),
    ...cyclicSigned([0, PHI, 1 / PHI]),
  ].map(normalize);

  const face = (center: Vec, count: number, dark: boolean): Face => {
    const nearest = [...verts].sort((a, b) => dot(b, center) - dot(a, center)).slice(0, count);
    const u = normalize(cross(center, Math.abs(center[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
    const v = cross(center, u);
    nearest.sort((a, b) => Math.atan2(dot(a, v), dot(a, u)) - Math.atan2(dot(b, v), dot(b, u)));
    const ring: Vec[] = [];
    nearest.forEach((a, i) => {
      const b = nearest[(i + 1) % count];
      for (let s = 0; s < EDGE_STEPS; s++) {
        const t = s / EDGE_STEPS;
        ring.push(normalize([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]));
      }
    });
    return { center, ring, dark };
  };

  return [
    ...pentagonCenters.map((c) => face(c, 5, true)),
    ...hexagonCenters.map((c) => face(c, 6, false)),
  ];
}

const FACES = buildFaces();
export const PANEL_COUNT = FACES.length;

const apply = (m: Mat, p: Vec): Vec => [dot(m[0], p), dot(m[1], p), dot(m[2], p)];

export function multiply(a: Mat, b: Mat): Mat {
  const col = (j: number): Vec => [b[0][j], b[1][j], b[2][j]];
  return [0, 1, 2].map((i) => [dot(a[i], col(0)), dot(a[i], col(1)), dot(a[i], col(2))]) as Mat;
}

/** Rodrigues rotation about a (unit) axis. */
export function axisRotation(axis: Vec, angle: number): Mat {
  const [x, y, z] = normalize(axis);
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    [t * x * x + c, t * x * y - s * z, t * x * z + s * y],
    [t * x * y + s * z, t * y * y + c, t * y * z - s * x],
    [t * x * z - s * y, t * y * z + s * x, t * z * z + c],
  ];
}

/** Resting pose: a pentagon just off-centre, so the pattern reads instantly. */
export const BASE_POSE: Mat = multiply(
  axisRotation([0, 1, 0], 0.32),
  multiply(axisRotation([1, 0, 0], -0.22), axisRotation([1, 0, 0], Math.atan2(1, PHI)))
);

const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** Projects every panel for a given orientation. Hidden panels get an empty path. */
export function projectPanels(rotation: Mat): Panel[] {
  return FACES.map(({ center, ring, dark }) => {
    const n = apply(rotation, center);
    if (n[2] < -0.45) return { d: "", fill: "none" };
    let d = "";
    for (let i = 0; i < ring.length; i++) {
      const p = apply(rotation, ring[i]);
      let [x, y] = p;
      if (p[2] < 0) {
        const l = Math.hypot(x, y) || 1;
        x /= l;
        y /= l;
      }
      d += `${i ? "L" : "M"}${r3(x)} ${r3(y)}`;
    }
    const diffuse = Math.max(0, dot(n, LIGHT));
    const fill = dark
      ? `hsl(214 32% ${(9 + diffuse * 13).toFixed(1)}%)`
      : `hsl(212 24% ${(78 + diffuse * 22).toFixed(1)}%)`;
    return { d: `${d}Z`, fill };
  });
}

/** Repaints an SVG rendered by <SoccerBall>. Runs in the motion bundle only. */
export function paintBall(svg: SVGSVGElement, rotation: Mat) {
  const paths = svg.querySelectorAll<SVGPathElement>("[data-panel]");
  projectPanels(rotation).forEach((panel, i) => {
    const path = paths[i];
    if (!path) return;
    path.setAttribute("d", panel.d);
    path.setAttribute("fill", panel.fill);
  });
}
