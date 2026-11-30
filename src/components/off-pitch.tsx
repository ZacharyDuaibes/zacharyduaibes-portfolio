"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SectionHeading } from "./section-heading";

const host = "https://www.youtube-nocookie.com";
const honours = [
  ["Madridista since", "2005"],
  ["Favourite player", "Cristiano Ronaldo"],
  ["Favourite match", "Any Clásico win"],
  ["Champions Leagues", "15"],
];
const hobbies = [
  ["In the Kitchen", "Cooking and baking give me a reason to step away from the screen and make something by hand."],
  ["In Motion", "Swimming, the gym and playing soccer are my favourite ways to move."],
  ["Game Time", "Sometimes that means gaming. On a Madrid matchday, it means football."],
];

export function OffPitch() {
  const iframe = useRef<HTMLIFrameElement>(null);
  const [origin, setOrigin] = useState("");
  const [playing, setPlaying] = useState(false);

  function command(func: string, args: string[] = []) {
    iframe.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), host);
  }

  function toggle() {
    if (!origin) {
      setOrigin(location.origin);
      setPlaying(true);
    } else {
      command(playing ? "pauseVideo" : "playVideo");
      setPlaying(!playing);
    }
  }

  useEffect(() => {
    if (!origin) return;
    function receive(event: MessageEvent) {
      if (event.origin !== host || event.source !== iframe.current?.contentWindow) return;
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (message.event === "onReady") command("addEventListener", ["onStateChange"]);
      if (message.event === "onStateChange" && [0, 1, 2].includes(message.info)) setPlaying(message.info === 1);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [origin]);

  return <section id="off-pitch" aria-labelledby="off-pitch-title" className="border-t border-line px-5 py-24 sm:px-8 sm:py-32">
    <div className="mx-auto max-w-7xl">
      <div className="off-pitch-grid">
        <div>
          <SectionHeading index="05" label="Off the Pitch" title="Madrid & me" id="off-pitch-title" />
          <p className="mt-6 text-lg text-ink-soft">I&apos;m a Madridista. When Madrid play, I watch.</p>
          <button type="button" onClick={toggle} className="anthem" aria-label={(playing ? "Pause" : "Play") + " Hala Madrid y nada más"}>
            <i aria-hidden data-playing={playing} /> Hala Madrid y nada más <span aria-hidden>{playing ? "Ⅱ" : "▶"}</span>
          </button>
          {origin && <iframe ref={iframe} title="Hala Madrid y nada más — anthem player" className="anthem-embed"
            allow="autoplay; encrypted-media" src={host + "/embed/jTVwKiK1uv0?enablejsapi=1&autoplay=1&playsinline=1&origin=" + encodeURIComponent(origin)}
            onLoad={() => iframe.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "anthem" }), host)} />}
        </div>
        <dl className="off-pitch-stats">{honours.map(([label,value]) => <div className="card" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <div className="hobby-grid">{hobbies.map(([title,copy]) => <article key={title} className="card"><h3>{title}</h3><p>{copy}</p></article>)}</div>
      {origin && createPortal(<div className="anthem anthem-floating">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause anthem" : "Play anthem"}>{playing ? "Ⅱ" : "▶"} Anthem</button>
        <button type="button" aria-label="Stop and close anthem" onClick={() => { setOrigin(""); setPlaying(false); }}>×</button>
      </div>, document.getElementById("anthem-dock")!)}
    </div>
  </section>;
}
