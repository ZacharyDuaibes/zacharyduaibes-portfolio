import { playerStats, profile } from "@/content/profile";
import { ShirtFlip } from "./shirt-flip";

export function PlayerCard() {
  return (
    <aside
      aria-label="Player card"
      data-player-card
      className="player-card w-full max-w-[32rem] rounded-2xl border border-rm-navy/45 bg-white p-4 text-rm-navy shadow-[0_18px_45px_-35px_rgb(0_39_76/0.55)] lg:max-w-none"
    >
      <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[var(--player-shirt)_minmax(0,1fr)_auto]">
        <div className="aspect-square rounded-xl bg-[#f2f6fb] p-1.5">
          <ShirtFlip
            label={`Flip shirt: ${profile.lastName}, number ${profile.shirtNumber}`}
            name={profile.lastName}
            number={profile.shirtNumber}
          />
        </div>
        <div>
          <p className="player-card__name font-display text-xl font-extrabold uppercase leading-none tracking-tight">{profile.name}</p>
          <p className="mt-1.5 text-xs leading-snug text-[#324d67]">{profile.position}</p>
        </div>
        <p className="self-start font-display text-2xl font-black leading-none text-rm-blue" aria-label={`Number ${profile.shirtNumber}`}>
          {profile.shirtNumber}
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-rm-navy/15 pt-3">
        {playerStats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-xs leading-tight text-[#324d67]">{stat.label}</dt>
            <dd className="player-card__stat font-display text-xl font-black uppercase leading-none">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
