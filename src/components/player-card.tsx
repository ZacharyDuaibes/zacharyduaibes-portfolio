import { playerStats, profile } from "@/content/profile";
import { ShirtFlip } from "./shirt-flip";

/** Compact player card for About: shirt, position and three career stats. */
export function PlayerCard() {
  return (
    <aside aria-label="Player card" data-player-card className="card relative w-full rounded-2xl p-4 text-ink">
      <div className="flex items-center gap-4">
        <div className="relative size-20 shrink-0 rounded-xl bg-surface p-1">
          <ShirtFlip
            label={`Flip shirt to see the back: ${profile.lastName}, number ${profile.shirtNumber}`}
            name={profile.lastName}
            number={profile.shirtNumber}
          />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">No. {profile.shirtNumber}</p>
          <p className="mt-1 font-display text-xl font-extrabold uppercase leading-none tracking-tight text-heading">
            {profile.position}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {playerStats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse bg-card px-3 py-2.5">
            <dt className="mt-1 text-xs leading-tight text-muted">{stat.label}</dt>
            <dd className="font-display text-xl font-black leading-none text-heading">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
