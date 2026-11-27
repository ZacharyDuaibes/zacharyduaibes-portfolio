// Decorative CSS/SVG mockups for the project kit cards. They illustrate what
// each project does without pretending to be screenshots.

const mono = "font-mono text-[12px] leading-relaxed sm:text-[13px]";

export function TerminalMock() {
  return (
    <div
      className={`flex h-full min-h-[16rem] flex-col overflow-hidden rounded-2xl bg-[#0a1830] text-[#c9d6e8] shadow-[0_30px_60px_-30px_rgb(0_22_48/0.7)] ring-1 ring-white/10 ${mono}`}
      aria-hidden
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-rm-red" />
        <span className="size-2.5 rounded-full bg-rm-gold" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="ml-3 truncate text-[11px] text-[#8195b3]">zsh — ai-terminal-assistant</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-hidden p-5">
        <p className="truncate">
          <span className="text-rm-gold">❯</span> tar -xzvf release.tar.gz
        </p>
        <div className="rounded-lg border-l-2 border-rm-gold bg-white/[0.04] px-3 py-2">
          <p className="text-[10px] uppercase tracking-[0.2em] text-rm-gold">explain</p>
          <p className="mt-1 text-[#c9d6e8]">
            Extracts a gzip-compressed tar archive, listing each file as it unpacks.
          </p>
        </div>
        <div>
          <p className="truncate">
            <span className="text-rm-gold">❯</span> git ch
            <span className="text-white/35">eckout -b feature/</span>
            <span className="mock-caret mock-anim ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-[#c9d6e8]" />
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 text-[#8195b3]">
            {[0.92, 0.64, 0.38].map((score, i) => (
              <li key={score} className="flex items-center gap-3">
                <span className="w-4 text-right text-white/40">{i + 1}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-rm-gold/80"
                    style={{ width: `${score * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-[#8195b3]">ranked from 3 history sources</p>
        </div>
        <p className="mt-auto truncate text-[#8195b3]">
          <span className="text-rm-gold">✓</span> pytest · 77 passed · macOS + Linux
        </p>
      </div>
    </div>
  );
}

const holdings = [0.34, 0.24, 0.18, 0.14, 0.1];
const shocked = [0.29, 0.26, 0.19, 0.15, 0.11];

export function DashboardMock() {
  return (
    <div
      className="flex h-full min-h-[16rem] flex-col gap-4 overflow-hidden rounded-2xl bg-rm-navy/55 p-5 text-white ring-1 ring-white/15 backdrop-blur-sm"
      aria-hidden
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#d6e4f5]">
        <span>Holdings · by weight</span>
        <span className="rounded-full border border-white/25 px-2 py-0.5">Sample data</span>
      </div>

      <div className="flex flex-1 items-end gap-3 border-b border-white/15 pb-2">
        {holdings.map((w, i) => (
          <div key={i} className="flex h-full flex-1 flex-col justify-end gap-1">
            <div className="relative flex flex-1 items-end gap-1">
              <span
                className="mock-bar mock-anim block flex-1 rounded-t-md bg-white/85"
                style={
                  {
                    height: `${(w / holdings[0]) * 100}%`,
                    "--to": (shocked[i] / w).toFixed(2),
                    "--delay": `${i * 0.18}s`,
                  } as React.CSSProperties
                }
              />
              <span
                className="block flex-1 rounded-t-md bg-rm-gold"
                style={{ height: `${(shocked[i] / holdings[0]) * 100}%` }}
              />
            </div>
            <span className="text-center font-mono text-[10px] text-[#d6e4f5]">P{i + 1}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 font-mono text-[11px] text-[#d6e4f5]">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-sm bg-white/85" /> Current
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-sm bg-rm-gold" /> After shock
        </span>
      </div>

      <svg viewBox="0 0 200 48" className="dash-spark h-14 w-full" preserveAspectRatio="none">
        <path
          d="M0 30 L25 26 L50 28 L75 20 L100 22 L125 14 L150 30 L175 34 L200 31"
          fill="none"
          stroke="rgb(255 255 255 / 0.85)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M150 30 L175 34 L200 31 L200 48 L150 48 Z"
          fill="rgb(254 190 16 / 0.25)"
        />
        <line x1="150" y1="0" x2="150" y2="48" stroke="#febe10" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

const routes = [
  { d: "M40 230 C 110 200, 120 120, 200 110 S 320 60, 360 50", dur: "9s" },
  { d: "M30 70 C 90 90, 150 160, 230 170 S 330 230, 370 250", dur: "11s" },
  { d: "M60 270 C 140 260, 210 230, 250 160 S 300 90, 330 40", dur: "8s" },
];
const nodes: [number, number][] = [
  [200, 110],
  [230, 170],
  [118, 182],
];

export function FleetMapMock() {
  return (
    <div
      className="relative flex h-full min-h-[16rem] flex-col overflow-hidden rounded-2xl bg-rm-navy text-white shadow-[0_30px_60px_-30px_rgb(0_22_48/0.7)] ring-1 ring-rm-navy"
      aria-hidden
    >
      <svg data-smil viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <pattern id="fleet-grid" width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M25 0H0V25" fill="none" stroke="rgb(255 255 255 / 0.07)" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#fleet-grid)" />
        <path
          d="M-10 150 C 60 120, 120 210, 190 230 S 330 200, 410 260"
          fill="none"
          stroke="rgb(0 82 159 / 0.65)"
          strokeWidth="14"
        />
        {routes.map((r, i) => (
          <g key={i}>
            <path d={r.d} fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.2" />
            <path
              d={r.d}
              fill="none"
              stroke={i === 1 ? "#febe10" : "rgb(255 255 255 / 0.7)"}
              strokeWidth="1.4"
              className="mock-route mock-anim"
            />
            <g className="smil-drone">
              <circle r="4" fill={i === 1 ? "#febe10" : "#fff"} />
              <circle r="9" fill="none" stroke={i === 1 ? "#febe10" : "#fff"} strokeOpacity="0.35" />
              <animateMotion dur={r.dur} repeatCount="indefinite" path={r.d} />
            </g>
          </g>
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#febe10" />
            <path d="M1 -4 L-2 1 H1 L-1 4" fill="none" stroke="#002a57" strokeWidth="1.4" />
          </g>
        ))}
        <circle cx="360" cy="50" r="3" fill="#ee324e" />
      </svg>

      <div className="relative flex items-center justify-between gap-3 p-4 font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="rounded-full bg-rm-navy/80 px-2.5 py-1 ring-1 ring-white/15">Fleet view</span>
        <span className="rounded-full bg-rm-navy/80 px-2.5 py-1 text-rm-gold ring-1 ring-white/15">
          150+ drones
        </span>
      </div>
      <div className="relative mt-auto flex flex-wrap gap-2 p-4 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 rounded-full bg-rm-navy/85 px-2.5 py-1 ring-1 ring-white/15">
          <span className="size-2 rounded-sm bg-rm-gold" /> Charging nodes
        </span>
        <span className="rounded-full bg-rm-navy/85 px-2.5 py-1 ring-1 ring-white/15">
          4 API integrations
        </span>
      </div>
    </div>
  );
}
