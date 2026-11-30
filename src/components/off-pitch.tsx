"use client";

import { useState } from "react";
import { SectionHeading } from "./section-heading";

const anthemUrl = "https://open.spotify.com/embed/track/5pIy4qzGJmEElPppFxSN8W?utm_source=generator&theme=0";
const honours = [
  ["Madridista since", "2005"],
  ["Favourite player", "Cristiano Ronaldo"],
  ["Favourite match", "Any Clásico win"],
  ["Champions Leagues", "15"],
];
const hobbies = [
  ["In the Kitchen", "I cook and bake when I need a break from the screen."],
  ["In Motion", "Gym, swimming, and soccer when I can get a game."],
  ["Game Time", "Some video games. On a Madrid matchday, the match comes first."],
];

export function OffPitch() {
  const [anthemLoaded, setAnthemLoaded] = useState(false);

  return <section id="off-pitch" aria-labelledby="off-pitch-title" className="border-t border-line py-24 sm:py-32">
    <div className="site-container">
      <div className="off-pitch-grid">
        <div>
          <SectionHeading index="05" label="Off the Pitch" title="Madrid & me" id="off-pitch-title" />
          <p className="mt-6 text-lg text-ink-soft">I&apos;m a Madridista. When Madrid play, I watch.</p>
          {anthemLoaded ? (
            <iframe title="Hala Madrid y nada más — Spotify audio player" className="anthem-embed"
              height={80} src={anthemUrl} allow="autoplay; encrypted-media" />
          ) : (
            <button type="button" onClick={() => setAnthemLoaded(true)} className="anthem" aria-label="Load Hala Madrid y nada más on Spotify">
              <i aria-hidden /> Hala Madrid y nada más <span aria-hidden>▶</span>
            </button>
          )}
        </div>
        <dl className="off-pitch-stats">{honours.map(([label,value]) => <div className="card" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <div className="hobby-grid">{hobbies.map(([title,copy]) => <article key={title} className="card"><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div>
  </section>;
}
