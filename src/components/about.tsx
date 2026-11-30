"use client";

import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "./section-heading";

export function About() {
  return <section id="about" aria-labelledby="about-title" className="px-5 py-24 sm:px-8 sm:py-32">
    <div className="mx-auto max-w-7xl"><SectionHeading index="01" label="About" title="Off the ball" id="about-title"/>
      <div className="mt-12 grid gap-12 items-center lg:grid-cols-[1.15fr_1fr]">
        <div><p className="max-w-[45ch] text-lg leading-relaxed">I like building tools that take a repetitive job off someone&apos;s hands. My favourite part is figuring out what went wrong, then making the next run easier to understand.</p>
        <dl className="bio-meta">{[["School",profile.education.school],["Degree",profile.education.degree+" · "+profile.education.concentration],["Dates",profile.education.period]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <aside className="mt-8"><h3 className="font-display text-xl font-bold">Off the clock</h3>
        <ul className="my-3 flex flex-wrap gap-2">{["Cooking & baking","Gym","Swimming","Gaming","Playing soccer"].map(h=><li className="chip" key={h}>{h}</li>)}</ul>
        <p><a href="#off-pitch" className="editorial-link">Off the Pitch ↓</a></p></aside></div>
        <div><div className="about-player" onPointerMove={e=>{
          if(e.pointerType==="touch"||!matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;
          const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
          el.style.setProperty("--rx",((.5-y)*16)+"deg");el.style.setProperty("--ry",((x-.5)*16)+"deg");el.style.setProperty("--shine",x*100+"%");
        }} onPointerLeave={e=>e.currentTarget.removeAttribute("style")}>
          <div><Image src="/images/player-card.webp" width={1001} height={1572} sizes="(max-width: 767px) min(86vw, 340px), (max-width: 1200px) 38vw, 460px" onLoad={e=>{const img=e.currentTarget;img.parentElement?.style.setProperty("--card-mask", 'url("'+img.currentSrc+'")')}} alt="Zachary Duaibes FC26 TOTS-style player card: 16, SWE, GPA 3.90, 4th year, Carleton University"/></div>
        </div></div>
      </div></div></section>;
}
