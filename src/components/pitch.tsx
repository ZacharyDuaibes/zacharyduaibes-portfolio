import { profile, projects, type Component, type Project } from "@/content/profile";

type Line = Component["line"];

/** One player on the board: a real component of the project, or "me" (the gold 16). */
type Slot = { label: string; ref: string; line: Line; planned?: boolean; me?: boolean };

const DEPTH: Record<Line, number> = { keeper: 6, defence: 27, midfield: 50, attack: 73 };
const LINE_ORDER: Line[] = ["keeper", "defence", "midfield", "attack"];

/** Each line's players across the pitch, with me in the middle of midfield. */
function arrange(project: Project, me: Slot) {
  return LINE_ORDER.map((line) => {
    const players: Slot[] = project.lineup.filter((c) => c.line === line);
    if (line === "midfield") players.splice(Math.floor(players.length / 2), 0, me);
    return players;
  });
}

/** Outfield count per line, e.g. "4-3-3". */
export const formationName = (project: Project) =>
  (["defence", "midfield", "attack"] as Line[])
    .map((line) => project.lineup.filter((c) => c.line === line).length + (line === "midfield" ? 1 : 0))
    .join("-");

/**
 * depth/width (0–100) per slot: depth runs goal → attack, width across the pitch.
 * Components keep their lineup order so dot i is the same element in every
 * formation; me is always the last slot.
 */
function positions(project: Project) {
  const me: Slot = { label: `Me: ${project.pitchRole ?? project.role}`, ref: "role", line: "midfield", me: true };
  const lines = arrange(project, me);
  const place = (slot: Slot) => {
    const line = lines[LINE_ORDER.indexOf(slot.line)];
    const k = line.indexOf(slot);
    // Stagger crowded lines and make room around the keeper on the shorter pitch.
    const stagger = line.length >= 4 ? (k % 2 ? 1 : -1) : 0;
    const mobileStagger = slot.line === "defence" && stagger < 0 ? -5 : stagger * 7;
    const width = 8 + ((k + 0.5) / line.length) * 84;
    const centreBackOffset = slot.line === "defence" && line.length === 4 ? [0, -5, 5.5, 0][k] : 0;
    return {
      ...slot,
      d: DEPTH[slot.line] + stagger * (slot.me ? 2 : 4),
      mobileDepth: Math.max(9, DEPTH[slot.line] + mobileStagger),
      mobileWidth: width + centreBackOffset,
      w: width,
    };
  };
  return [...lines.flat().filter((s) => !s.me), me].map(place);
}

const boards = projects.map(positions);
const SLOT_COUNT = boards[0].length;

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
        <path d="M0 1 A1 1 0 0 0 1 0 M104 0 A1 1 0 0 0 105 1 M105 67 A1 1 0 0 0 104 68 M1 68 A1 1 0 0 0 0 67" />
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
 * Top-down pitch whose players are the active project's real components.
 * Every dot carries its position in all three formations as CSS variables, so
 * switching projects glides each dot (one element, no crossfade) to its new spot.
 * Landscape on wide screens, portrait (attacking upward) on phones.
 */
export function Pitch() {
  return (
    <div data-pitch data-active="0" className="pitch relative overflow-hidden rounded-2xl bg-rm-navy ring-1 ring-rm-navy">
      <svg viewBox="-3 -3 111 74" preserveAspectRatio="none" className="pitch-lines pitch-lines--land absolute inset-0 size-full" aria-hidden>
        <Markings />
      </svg>
      <svg viewBox="-3 -3 74 111" preserveAspectRatio="none" className="pitch-lines pitch-lines--port absolute inset-0 size-full" aria-hidden>
        <g transform="translate(0 105) rotate(-90)">
          <Markings />
        </g>
      </svg>

      <ul className="pitch-field" aria-label="Lineup: what the project is built from">
        {Array.from({ length: SLOT_COUNT }, (_, i) => {
          const vars: Record<string, string> = {};
          boards.forEach((board, p) => {
            vars[`--d${p}`] = String(board[i].d);
            vars[`--md${p}`] = String(board[i].mobileDepth);
            vars[`--w${p}`] = String(board[i].w);
            vars[`--mw${p}`] = String(board[i].mobileWidth);
          });
          const me = boards[0][i].me;
          return (
            <li key={i} className="pitch-slot" style={vars as React.CSSProperties}>
              <button
                type="button"
                data-dot
                data-refs={boards.map((b) => b[i].ref).join("|")}
                className={`pitch-dot ${me ? "pitch-dot--me" : ""}`}
              >
                <span className="pitch-dot__mark" aria-hidden>
                  {me ? profile.shirtNumber : null}
                </span>
                {boards.map((board, p) => (
                  <span
                    key={p}
                    data-p={p}
                    title={board[i].planned ? "Planned" : undefined}
                    className={`pitch-dot__label pitch-dot__label--${board[i].line} ${board[i].planned ? "is-planned" : ""}`}
                  >
                    {board[i].label}
                    {board[i].planned ? <span className="sr-only"> (planned)</span> : null}
                  </span>
                ))}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
