"use client";

import Image from "next/image";
import { setView } from "@/lib/view";
import { SectionHeading } from "./section-heading";

const proof = [
  ["Now","TA for COMP 2404 at Carleton, co-founder of ZMWebdevs."],
  ["This year","Software Engineer Intern at Ross Video."],
  ["Before","Linux Systems Engineer Intern at Ribbon Communications; intern at the Government of Canada."],
  ["Also","Top 3 overall at McGill AeroHacks (Polaris), built ata, an AI terminal assistant for zsh."],
];

export function About() {
  return <section id="about" aria-labelledby="about-title" className="px-5 py-24 sm:px-8 sm:py-32">
    <div className="mx-auto max-w-7xl"><SectionHeading index="01" label="About" title="Off the ball" id="about-title"/>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div><p className="max-w-[30ch] text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-tight">I&apos;m a fourth-year Computer Science co-op student at Carleton. I work on backend, infrastructure and machine learning.</p>
        <dl className="mt-9">{proof.map(([label,value])=><div key={label} className="grid grid-cols-[6rem_1fr] gap-3 border-t border-line py-4"><dt className="font-mono text-xs uppercase tracking-wider">{label}</dt><dd>{value}</dd></div>)}</dl></div>
        <div><div className="about-player" onPointerMove={e=>{
          if(e.pointerType==="touch"||!matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;
          const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
          el.style.setProperty("--rx",((.5-y)*16)+"deg");el.style.setProperty("--ry",((x-.5)*16)+"deg");el.style.setProperty("--shine",x*100+"%");
        }} onPointerLeave={e=>e.currentTarget.removeAttribute("style")}>
          <div><Image src="/images/player-card.webp" width={1001} height={1572} sizes="(max-width:600px) 65vw, 250px" alt="Zachary Duaibes FC26 TOTS-style player card: 16, SWE, GPA 3.90, 4th year, Carleton University"/></div>
        </div><aside className="card mt-6 rounded-2xl p-5"><h3 className="font-display text-xl font-bold">Off the clock</h3>
        <ul className="my-3 flex flex-wrap gap-2">{["Cooking & baking","Gym","Swimming","Gaming","Playing soccer"].map(h=><li className="chip" key={h}>{h}</li>)}</ul>
        <p>Real Madrid whenever they&apos;re on. <a href="?view=room" onClick={e=>{e.preventDefault();void setView("room")}} className="underline">More in the Room →</a></p></aside></div>
      </div></div></section>;
}
