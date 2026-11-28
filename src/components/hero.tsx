import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { KickButton, Walkout } from "./hero-ball";
import { PlayerCard } from "./player-card";
import "./walkout.css";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

// Set the initial curtain before paint. A failed hydration must still leave a usable page.
const firstVisit = `try{if(!location.hash&&!scrollY&&new URLSearchParams(location.search).get('view')!=='room'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('walkout-seen')){document.documentElement.dataset.walkoutFirst='';setTimeout(()=>delete document.documentElement.dataset.walkoutFirst,3500)}}catch{}`;

export function Hero() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: firstVisit }} />
      <Walkout
        name={
          <div className="walkout-name-depth">
            <p className="walkout-eyebrow">Backend · Infra · ML</p>
            <h1 id="hero-title" className="walkout-name">
              <span className="sr-only">{profile.name}</span>
              {[profile.firstName, profile.lastName].map((word, line) => (
                <span key={word} className="walkout-line" aria-hidden>
                  {[...word].map((letter, i) => (
                    <span key={i} className="walkout-mask">
                      <span className="walkout-letter" style={{ "--i": i + line * 2 } as CSSProperties}>{letter}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <span className="walkout-underline" aria-hidden />
          </div>
        }
        details={
          <div className="walkout-details">
            <p className="walkout-tagline">Computer Science at Carleton. Open to Summer 2027 internships.</p>
            <div className="walkout-actions">
              <KickButton />
              <a className="walkout-resume" href={profile.links.resume} download>
                <DownloadIcon width={16} height={16} /> Résumé
              </a>
              <ul aria-label="Contact links" className="walkout-social">
                {links.map(({ href, label, Icon, external }) => (
                  <li key={label}><a href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <Icon width={17} height={17} />
                  </a></li>
                ))}
              </ul>
            </div>
          </div>
        }
        card={<PlayerCard />}
      />
    </>
  );
}
