"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Player = { playVideo(): void; pauseVideo(): void; seekTo(seconds: number, ahead: boolean): void; destroy(): void };
type Options = { events: { onReady(e: {target: Player}): void; onStateChange(e: {data: number}): void; onError(): void } };
type Api = { Player: new (frame: HTMLIFrameElement, options: Options) => Player };
declare global {
  interface Window { YT?: Api; onYouTubeIframeAPIReady?: () => void }
}
let loading: Promise<Api> | undefined;
function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return loading ??= new Promise<Api>((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => { loading = undefined; script.remove(); reject(new Error("Player unavailable")); };
    document.head.append(script);
  });
}

export function Anthem() {
  const [loaded, setLoaded] = useState(false);
  const [state, setState] = useState(-1);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  useEffect(() => {
    if (!loaded) return;
    let disposed = false;
    loadApi().then(api => {
      if (disposed || !host.current) return;
      const frame = document.createElement("iframe");
      frame.title = "Hala Madrid y nada más";
      frame.allow = "autoplay; encrypted-media";
      frame.src = "https://www.youtube-nocookie.com/embed/jTVwKiK1uv0?enablejsapi=1&playsinline=1&start=0&rel=0&iv_load_policy=3&origin=" + encodeURIComponent(location.origin);
      host.current.replaceChildren(frame);
      player.current = new api.Player(frame, {events: {
        onReady: e => e.target.playVideo(),
        onStateChange: e => { if (!disposed) setState(e.data); },
        onError: () => { if (!disposed) setState(-2); }
      }});
    }).catch(() => { if (!disposed) setState(-2); });
    return () => { disposed = true; player.current?.destroy(); player.current = null; };
  }, [loaded]);
  if (!loaded) return <button className="anthem" onClick={() => { setState(-1); setLoaded(true); }}>▶ Hala Madrid y nada más</button>;
  const playing = state === 1 || state === 3;
  const dock = document.getElementById("anthem-control");
  return <div className="anthem-player">
    <div ref={host} className="size-full" />
    {state === 0 && <button onClick={() => { player.current?.seekTo(0,true); player.current?.playVideo(); }}>Replay anthem</button>}
    {state === -2 && <button onClick={() => setLoaded(false)}>Player unavailable · Close</button>}
    {dock && createPortal(<div className="anthem-pill" role="group" aria-label="Anthem controls">
      <button disabled={state < 0 && state !== -1} aria-label={playing ? "Pause anthem" : "Play anthem"} onClick={() => {
        if (playing) player.current?.pauseVideo();
        else {
          if (state === 0) player.current?.seekTo(0, true);
          player.current?.playVideo();
        }
      }}>{playing ? "Ⅱ" : "▶"}</button>
      <button aria-label="Stop and close anthem" onClick={() => setLoaded(false)}>×</button>
    </div>, dock)}
  </div>;
}
