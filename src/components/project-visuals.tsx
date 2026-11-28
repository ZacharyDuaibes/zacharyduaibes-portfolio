// Decorative CSS/SVG mockups inside the project cards. They illustrate what
// each project does without pretending to be screenshots. All three share one
// frame: same height (--visual-h), same navy surface, same type scale.

const frame =
  "relative flex h-full flex-col overflow-hidden rounded-xl bg-rm-navy font-mono text-xs leading-relaxed text-[#bcd2e6] ring-1 ring-rm-navy";

function Bar({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
      <span className="truncate uppercase tracking-[0.14em]">{title}</span>
      {aside}
    </div>
  );
}

export function TerminalMock() {
  return (
    <div className={frame}>
      <Bar
        title="zsh · ai-terminal-assistant"
        aside={
          <span className="flex shrink-0 gap-1.5">
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-rm-gold" />
          </span>
        }
      />
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 px-4 py-3">
        <p className="truncate text-white">
          <span className="text-rm-gold">❯</span> tar -xzvf release.tar.gz
        </p>
        <p className="line-clamp-2 border-l-2 border-rm-gold pl-3">
          Extracts a gzip-compressed tar archive, listing each file as it unpacks.
        </p>
        <p className="truncate text-white">
          <span className="text-rm-gold">❯</span> git ch
          <span className="text-white/60">eckout -b feature/</span>
          <span className="mock-caret mock-anim ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-[#bcd2e6]" />
        </p>
        <ul className="mt-auto flex items-center gap-2">
          {[0.92, 0.64, 0.38].map((score) => (
            <li key={score} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-rm-gold/85" style={{ width: `${score * 100}%` }} />
            </li>
          ))}
          <li className="shrink-0 pl-1">ranked</li>
        </ul>
      </div>
    </div>
  );
}

const holdings = [0.34, 0.24, 0.18, 0.14, 0.1];
const shocked = [0.29, 0.26, 0.19, 0.15, 0.11];

export function DashboardMock() {
  return (
    <div className={frame}>
      <Bar
        title="Weights · price shock"
        aside={<span className="shrink-0 rounded-full border border-white/25 px-2 py-0.5">Sample data</span>}
      />
      <div className="flex min-h-0 flex-1 items-end gap-3 px-4 pb-2 pt-3">
        {holdings.map((w, i) => (
          <div key={i} className="flex h-full flex-1 flex-col justify-end gap-1">
            <div className="flex min-h-0 flex-1 items-end gap-1">
              <span
                className="mock-bar mock-anim block flex-1 rounded-t bg-white/85"
                style={
                  {
                    height: `${(w / holdings[0]) * 100}%`,
                    "--to": (shocked[i] / w).toFixed(2),
                    "--delay": `${i * 0.18}s`,
                  } as React.CSSProperties
                }
              />
              <span className="block flex-1 rounded-t bg-rm-gold" style={{ height: `${(shocked[i] / holdings[0]) * 100}%` }} />
            </div>
            <span className="text-center">P{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 border-t border-white/10 px-4 py-2">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-sm bg-white/85" /> Current
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-sm bg-rm-gold" /> After shock
        </span>
      </div>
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
    <div className={frame}>
      <Bar title="Fleet view" aside={<span className="shrink-0 text-rm-gold">150+ drones</span>} />
      <div className="relative min-h-0 flex-1">
        <svg data-smil viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
          <defs>
            <pattern id="fleet-grid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M25 0H0V25" fill="none" stroke="rgb(255 255 255 / 0.07)" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fleet-grid)" />
          <path d="M-10 150 C 60 120, 120 210, 190 230 S 330 200, 410 260" fill="none" stroke="rgb(0 82 159 / 0.65)" strokeWidth="14" />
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
              <path d="M1 -4 L-2 1 H1 L-1 4" fill="none" stroke="#00274c" strokeWidth="1.4" />
            </g>
          ))}
        </svg>
      </div>
      <div className="flex gap-4 border-t border-white/10 px-4 py-2">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-sm bg-rm-gold" /> Charging nodes
        </span>
        <span>4 API integrations</span>
      </div>
    </div>
  );
}
