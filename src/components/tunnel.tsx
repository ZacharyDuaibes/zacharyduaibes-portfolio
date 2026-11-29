"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

const host = "https://www.youtube-nocookie.com";
const plates = ["Madridista Since 2005","Favourite Player: Cristiano Ronaldo","Favourite Match: Any Clásico Win","15 Champions Leagues"];

export function Tunnel(){
  const [started,setStarted]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [origin,setOrigin]=useState("");
  const iframe=useRef<HTMLIFrameElement>(null);
  const send=(func:string,args:unknown[]=[])=>iframe.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func,args}),host);
  function toggle(){
    if(!started){setOrigin(location.origin);setStarted(true);setPlaying(true);return;}
    send(playing?"pauseVideo":"playVideo");setPlaying(!playing);
  }
  useEffect(()=>{
    if(!started)return;
    function receive(e:MessageEvent){
      if(e.origin!==host || e.source!==iframe.current?.contentWindow)return;
      try{
        const msg=JSON.parse(e.data);
        if(msg.event==="onReady")send("addEventListener",["onStateChange"]);
        if(msg.event==="onStateChange" && [0,1,2].includes(msg.info))setPlaying(msg.info===1);
      }catch{}
    }
    window.addEventListener("message",receive);
    return ()=>window.removeEventListener("message",receive);
  },[started]);
  return <section id="matchday" className="tunnel" aria-labelledby="tunnel-title">
    <Image src="/images/tunnel.jpg" alt="" fill sizes="100vw" className="tunnel-photo"/>
    <div className="tunnel-copy"><p className="font-mono text-xs uppercase tracking-[.2em] text-gold">05 · Matchday</p>
      <h2 id="tunnel-title" className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] font-black uppercase leading-none">The Tunnel</h2>
      <p className="my-5 text-lg">I&apos;m a Madridista. When Madrid play, I watch.</p>
      <ul className="tunnel-plates">{plates.map(text=><li key={text}>{text}</li>)}</ul>
      <button type="button" onClick={toggle} className="anthem" aria-label={(playing?"Pause":"Play")+" Hala Madrid y nada más"}><i aria-hidden data-playing={playing}/> Hala Madrid y nada más <span aria-hidden>{playing?"Ⅱ":"▶"}</span></button>
      {started && <iframe ref={iframe} title="Real Madrid anthem player" className="anthem-embed" allow="autoplay; encrypted-media"
      src={host+"/embed/jTVwKiK1uv0?enablejsapi=1&autoplay=1&playsinline=1&origin="+encodeURIComponent(origin)}
      onLoad={()=>iframe.current?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:"anthem"}),host)}/>}
    </div>
    <small className="tunnel-credit"><a href="https://commons.wikimedia.org/wiki/File:Euro_2008_players_tunnel_salzburg_1.jpg">Photo: Arne Müseler, Euro 2008 players tunnel Salzburg</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/de/">CC BY-SA 3.0 DE</a> (modified)</small>
    {started && createPortal(<>
      <div className="anthem anthem-floating"><button type="button" onClick={toggle} aria-label={playing?"Pause anthem":"Play anthem"}>{playing?"Ⅱ":"▶"} Anthem</button>
        <button type="button" aria-label="Stop and close anthem" onClick={()=>{setStarted(false);setPlaying(false)}}>×</button></div></>,document.body)}
  </section>
}
