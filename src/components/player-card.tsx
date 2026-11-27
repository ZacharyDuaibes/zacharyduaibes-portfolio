import { playerStats, profile } from "@/content/profile";
import { ShirtFlip } from "./shirt-flip";

/** F1-style driver card, as a football player card. */
export function PlayerCard() {
  return (
    <aside
      aria-label="Player card"
      data-player-card
      className="relative w-full overflow-hidden rounded-[1.75rem] bg-rm-navy p-5 text-white shadow-[0_40px_80px_-40px_rgb(0_22_48/0.65)] ring-1 ring-white/10 sm:max-w-[21rem] lg:w-[19.5rem]"
    >
      <div className="pitch-bg absolute inset-0 opacity-70 [--pitch-line:rgb(255_255_255/0.06)]" aria-hidden />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-6xl font-black leading-[0.8] text-rm-gold">{profile.shirtNumber}</p>
          <div className="text-right font-mono text-[10px] uppercase tracking-[0.2em] text-[#b9cbe3]">
            <p>Player card</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-white">
              <span className="live-dot size-1.5 rounded-full bg-rm-red" aria-hidden />
              {profile.club}
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-[7.5rem_1fr] items-center gap-4 sm:block">
          <div
            data-kickoff-target
            className="relative aspect-square rounded-2xl bg-gradient-to-b from-rm-blue to-rm-navy p-2 ring-1 ring-white/10 sm:mx-auto sm:w-44"
          >
            <ShirtFlip
              label={`Flip shirt to see the back: ${profile.lastName}, number ${profile.shirtNumber}`}
              name={profile.lastName}
              number={profile.shirtNumber}
            />
          </div>

          <div className="sm:mt-4">
            <p className="font-display text-[1.9rem] font-extrabold uppercase leading-[0.9] tracking-tight">
              {profile.firstName}
              <span className="block text-rm-gold">{profile.lastName}</span>
            </p>
            <dl className="mt-3 grid gap-1 text-sm">
              <div className="flex gap-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#b9cbe3] [line-height:1.9]">Pos</dt>
                <dd className="font-medium">{profile.position}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#b9cbe3] [line-height:1.9]">Club</dt>
                <dd className="font-medium">{profile.club}</dd>
              </div>
            </dl>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-4 divide-x divide-white/10 rounded-2xl bg-white/[0.06] py-3 text-center ring-1 ring-white/10">
          {playerStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-1">
              <dt className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#b9cbe3]">{stat.label}</dt>
              <dd className="font-display text-2xl font-black leading-none text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}
