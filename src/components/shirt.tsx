import { profile } from "@/content/profile";

const SHIRT_PATH =
  "M41 8 Q60 15 79 8 L101 17 L116 42 L101 50 L96 44 L97 114 Q60 119 23 114 L24 44 L19 50 L4 42 L19 17 Z";

export const KITS = {
  home: { label: "Home kit", body: "#ffffff", trim: "#00529f", number: "#00529f" },
  away: { label: "Away kit", body: "#00529f", trim: "#febe10", number: "#febe10" },
  third: { label: "Third kit", body: "#febe10", trim: "#001630", number: "#001630" },
} as const;
export type KitName = keyof typeof KITS;
export const KIT_ROTATION: KitName[] = ["home", "away", "third"];

/** Small back-of-shirt badge in one of the three kits. */
export function MiniKit({ kit, number, className }: { kit: KitName; number: string; className?: string }) {
  const k = KITS[kit];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d={SHIRT_PATH} fill={k.body} stroke="#001630" strokeOpacity="0.55" strokeWidth="3" />
      <path d="M41 8 Q60 15 79 8" fill="none" stroke={k.trim} strokeWidth="5" />
      <path d="M4 42 L19 50 M116 42 L101 50" stroke={k.trim} strokeWidth="5" />
      <text
        x="60"
        y="92"
        textAnchor="middle"
        className="font-display"
        fontSize="62"
        fontWeight="900"
        fill={k.number}
      >
        {number}
      </text>
    </svg>
  );
}

/** Generic white home kit, front view. No crests or club marks. */
export function ShirtFront({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={SHIRT_PATH} />
        </clipPath>
        <linearGradient id={`${id}-shade`} x1="0" x2="1">
          <stop offset="0" stopColor="#001630" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#001630" stopOpacity="0" />
          <stop offset="1" stopColor="#001630" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <path d={SHIRT_PATH} fill="#fff" />
      <g clipPath={`url(#${id}-body)`}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={8 + i * 9} y="0" width="0.8" height="120" fill="#00529f" opacity="0.08" />
        ))}
        <rect x="0" y="0" width="120" height="120" fill={`url(#${id}-shade)`} />
        <path d="M4 42 L19 50 M116 42 L101 50" stroke="#febe10" strokeWidth="3" />
      </g>
      <path d="M41 8 Q60 26 79 8" fill="none" stroke="#00529f" strokeWidth="3" strokeLinejoin="round" />
      <text
        x="76"
        y="44"
        textAnchor="middle"
        className="font-display"
        fontSize="13"
        fontWeight="900"
        fill="#febe10"
        stroke="#002a57"
        strokeWidth="0.6"
        paintOrder="stroke"
      >
        {profile.shirtNumber}
      </text>
      <path d={SHIRT_PATH} fill="none" stroke="#002a57" strokeOpacity="0.25" strokeWidth="0.8" />
    </svg>
  );
}

/** Back of the shirt: name arched over the number, kit-print style. */
export function ShirtBackPrint({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden>
      <defs>
        <path id={`${id}-arc`} d="M30 37 Q60 29 90 37" />
        <clipPath id={`${id}-body`}>
          <path d={SHIRT_PATH} />
        </clipPath>
      </defs>
      <path d={SHIRT_PATH} fill="#fff" />
      <g clipPath={`url(#${id}-body)`}>
        <path d="M4 42 L19 50 M116 42 L101 50" stroke="#febe10" strokeWidth="3" />
      </g>
      <path d="M41 8 Q60 15 79 8" fill="none" stroke="#00529f" strokeWidth="3" />
      <text className="font-display" fontSize="9.5" fontWeight="800" letterSpacing="2.4" fill="#00529f">
        <textPath href={`#${id}-arc`} startOffset="50%" textAnchor="middle">
          {profile.lastName.toUpperCase()}
        </textPath>
      </text>
      <text
        x="60"
        y="98"
        textAnchor="middle"
        className="font-display"
        fontSize="64"
        fontWeight="900"
        fill="#febe10"
        stroke="#002a57"
        strokeWidth="1.1"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {profile.shirtNumber}
      </text>
      <path d={SHIRT_PATH} fill="none" stroke="#002a57" strokeOpacity="0.25" strokeWidth="0.8" />
    </svg>
  );
}
