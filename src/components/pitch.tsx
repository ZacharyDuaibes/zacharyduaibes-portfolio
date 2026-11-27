import { projects } from "@/content/profile";

/** Where each dot stands per project: w across the pitch, d from our goal (0) to theirs (100). Slot 0 is the gold core. */
const LAYOUTS: [number, number][][] = [
  [[50, 50], [24, 80], [76, 80], [24, 24], [76, 24], [50, 9]],
  [[50, 46], [22, 74], [78, 74], [26, 20], [74, 20], [50, 91]],
  [[50, 54], [22, 84], [78, 84], [24, 30], [76, 30], [50, 9]],
];
const SLOTS = 6;

const boards = projects.map((project, p) =>
  [{ label: project.core, planned: false }, ...project.dots].slice(0, SLOTS).map((dot, i) => ({
    label: dot.label,
    planned: Boolean(dot.planned),
    w: LAYOUTS[p][i][0],
    d: LAYOUTS[p][i][1],
  }))
);

const LINE = "rgb(255 255 255 / 0.7)";

/** Regulation markings on a 105 × 68 m pitch, landscape. */
function Markings() {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={i * 10.5} y="0" width="10.5" height="68" fill={i % 2 ? "rgb(255 255 255 / 0.035)" : "transparent"} />
      ))}
      <g fill="none" stroke={LINE} strokeWidth="0.3">
        <rect x="0" y="0" width="105" height="68" />
        <line x1="52.5" y1="0" x2="52.5" y2="68" />
        <circle cx="52.5" cy="34" r="9.15" />
        <rect x="0" y="13.84" width="16.5" height="40.32" />
        <rect x="88.5" y="13.84" width="16.5" height="40.32" />
        <rect x="0" y="24.84" width="5.5" height="18.32" />
        <rect x="99.5" y="24.84" width="5.5" height="18.32" />
        <path d="M16.5 26.69 A9.15 9.15 0 0 1 16.5 41.31" />
        <path d="M88.5 26.69 A9.15 9.15 0 0 0 88.5 41.31" />
      </g>
      <g fill={LINE}>
        <circle cx="52.5" cy="34" r="0.45" />
        <circle cx="11" cy="34" r="0.4" />
        <circle cx="94" cy="34" r="0.4" />
      </g>
    </>
  );
}

/**
 * Top-down pitch whose players are the active project's parts; the gold dot is
 * what the project is built around. Each dot carries its spot for every project
 * as CSS variables, so switching projects glides the same six dots.
 */
export function Pitch({ active }: { active: number }) {
  return (
    <div
      data-pitch
      data-active={active}
      className="pitch relative overflow-hidden rounded-2xl bg-rm-navy ring-1 ring-rm-navy"
    >
      <svg viewBox="-3 -3 111 74" preserveAspectRatio="none" className="pitch-lines pitch-lines--land absolute inset-0 size-full" aria-hidden>
        <Markings />
      </svg>
      <svg viewBox="-3 -3 74 111" preserveAspectRatio="none" className="pitch-lines pitch-lines--port absolute inset-0 size-full" aria-hidden>
        <g transform="translate(0 105) rotate(-90)">
          <Markings />
        </g>
      </svg>

      <ul className="pitch-field" aria-label={`Built from: ${boards[active].map((d) => (d.planned ? `${d.label} (planned)` : d.label)).join(", ")}`}>
        {Array.from({ length: SLOTS }, (_, i) => {
          const vars: Record<string, string> = {};
          boards.forEach((board, p) => {
            vars[`--d${p}`] = String(board[i].d);
            vars[`--w${p}`] = String(board[i].w);
          });
          return (
            <li key={i} className="pitch-slot" style={vars as React.CSSProperties} aria-hidden>
              <span className={`pitch-dot ${i === 0 ? "pitch-dot--core" : ""}`}>
                <span className="pitch-dot__mark" />
                {boards.map((board, p) => (
                  <span key={p} data-p={p} className={`pitch-dot__label ${board[i].planned ? "is-planned" : ""}`}>
                    {board[i].label}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      {boards[active].some((d) => d.planned) ? (
        <p className="absolute bottom-2 right-3 font-mono text-[11px] text-white/70" aria-hidden>
          Dashed = planned
        </p>
      ) : null}
    </div>
  );
}
