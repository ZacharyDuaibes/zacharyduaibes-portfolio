import { profile } from "@/content/profile";

/** [x, y] as % of a 105 × 68 m pitch, attacking left → right. */
type Spot = [number, number];

/**
 * Dot i moves from formation to formation, so each list is ordered to keep
 * paths short. Index 6 is number 16, the central midfielder in all three.
 */
export const FORMATIONS: { name: string; spots: Spot[] }[] = [
  {
    name: "4-3-3",
    spots: [
      [5, 50],
      [22, 14], [19, 37], [19, 63], [22, 86],
      [40, 27], [36, 50], [40, 73],
      [62, 17], [68, 50], [62, 83],
    ],
  },
  {
    name: "4-4-2",
    spots: [
      [5, 50],
      [22, 14], [19, 37], [19, 63], [22, 86],
      [43, 13], [38, 38], [38, 62],
      [64, 40], [64, 60], [43, 87],
    ],
  },
  {
    name: "3-5-2",
    spots: [
      [5, 50],
      [47, 10], [20, 27], [18, 50], [20, 73],
      [38, 31], [42, 50], [38, 69],
      [65, 38], [65, 62], [47, 90],
    ],
  },
];

export const STAR_INDEX = 6;

const LINE = "rgb(255 255 255 / 0.72)";

/** Regulation markings: 16.5 m boxes, 5.5 m boxes, 9.15 m circle and arcs. */
function PitchLines() {
  const stripes = Array.from({ length: 10 }, (_, i) => i);
  return (
    <svg viewBox="-4 -4 113 76" className="absolute inset-0 size-full" aria-hidden>
      <rect x="-4" y="-4" width="113" height="76" fill="#001c3d" />
      {stripes.map((i) => (
        <rect key={i} x={i * 10.5} y="0" width="10.5" height="68" fill={i % 2 ? "#00264f" : "#002b59"} />
      ))}
      <g fill="none" stroke={LINE} strokeWidth="0.35">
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
      <g fill="none" stroke="var(--rm-gold)" strokeWidth="0.45">
        <rect x="-1.8" y="30.34" width="1.8" height="7.32" />
        <rect x="105" y="30.34" width="1.8" height="7.32" />
      </g>
    </svg>
  );
}

/** Top-down pitch. Dots carry every formation in data-spots for the motion layer. */
export function Pitch({ className = "" }: { className?: string }) {
  return (
    <div data-pitch className={`relative aspect-[113/76] overflow-hidden rounded-2xl ring-1 ring-white/10 ${className}`}>
      <PitchLines />
      <div className="absolute inset-[5.26%_3.54%] [contain:layout]" aria-hidden>
        {FORMATIONS[0].spots.map(([x, y], i) => {
          const star = i === STAR_INDEX;
          return (
            <span
              key={i}
              data-dot
              data-spots={FORMATIONS.map((f) => f.spots[i].join(",")).join(" ")}
              className={`pitch-dot absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display font-black leading-none ${
                star
                  ? "z-10 size-[clamp(1.4rem,2.6vw,2rem)] bg-rm-gold text-[clamp(0.7rem,1.2vw,0.95rem)] text-rm-navy shadow-[0_0_0_4px_rgb(254_190_16/0.25)]"
                  : "size-[clamp(0.7rem,1.3vw,0.95rem)] bg-white shadow-[0_2px_6px_rgb(0_0_0/0.4)] ring-2 ring-rm-blue"
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {star ? profile.shirtNumber : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}
