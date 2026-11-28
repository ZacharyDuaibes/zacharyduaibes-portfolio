import { playerStats, profile } from "@/content/profile";
import { ShirtFlip } from "./shirt-flip";

/** Player card: a light white card with a navy border, so it never fights the wordmark. */
export function PlayerCard() {
  return (
    <aside
      aria-label="Player card"
      data-player-card
      className="relative w-full rounded-2xl border-2 border-rm-navy bg-card p-4 text-ink shadow-[0_24px_50px_-34px_rgb(0_39_76/0.55)] dark:border-white/25 sm:max-w-[19rem] lg:w-[17rem]"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="grid size-11 place-items-center rounded-full bg-gold font-display text-2xl font-black leading-none text-rm-navy">
          {profile.shirtNumber}
        </p>
        <div className="text-right font-mono text-xs uppercase tracking-[0.12em] text-muted">
          <p>Player card</p>
          <p className="mt-0.5 font-semibold text-ink">{profile.club}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[6.5rem_1fr] items-center gap-4 sm:block">
        <div className="relative aspect-square rounded-xl bg-surface p-1.5 sm:mx-auto sm:w-32">
          <ShirtFlip
            label={`Flip shirt to see the back: ${profile.lastName}, number ${profile.shirtNumber}`}
            name={profile.lastName}
            number={profile.shirtNumber}
          />
        </div>

        <div className="sm:mt-3">
          <p className="font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight text-heading">
            {profile.firstName} {profile.lastName}
          </p>
          <dl className="mt-2 grid gap-0.5 text-sm">
            <div className="flex gap-2">
              <dt className="w-10 shrink-0 font-mono text-xs uppercase leading-5 text-muted">Pos</dt>
              <dd className="font-medium">{profile.position}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-10 shrink-0 font-mono text-xs uppercase leading-5 text-muted">Club</dt>
              <dd className="font-medium">{profile.club}</dd>
            </div>
          </dl>
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {playerStats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse bg-card px-3 py-2">
            <dt className="mt-1 text-xs leading-tight text-muted">{stat.label}</dt>
            <dd className="font-display text-xl font-black leading-none text-heading">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
