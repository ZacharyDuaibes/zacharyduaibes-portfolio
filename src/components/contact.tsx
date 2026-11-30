import { profile } from "@/content/profile";
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const [emailUser, emailDomain] = profile.email.split("@");

export function Contact() {
  return (
    <section
      id="contact"
      data-band
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-band py-24 text-band-ink sm:py-32 lg:py-40"
    >


      <div className="site-container contact-panel">
        <SectionHeading tone="band" index="06" label="Contact" title="Final whistle" id="contact-title" />

        <p data-fade className="mt-8 max-w-xl text-lg leading-relaxed text-band-muted sm:text-xl">
          Let’s talk roles, projects, or soccer.
        </p>

        <a
          data-fade
          href={`mailto:${profile.email}`}
          className="group mt-12 inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.5rem,5vw,4.5rem)] font-black uppercase leading-none tracking-[-0.01em] text-band-ink [overflow-wrap:anywhere] lg:whitespace-nowrap"
        >
          <span className="relative min-w-0">
            {emailUser}
            <wbr />@{emailDomain}
            <span
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
              aria-hidden
            />
          </span>
          <ArrowUpRightIcon
            className="size-[0.6em] shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            strokeWidth={2.4}
          />
        </a>

        <ul data-fade className="mt-12 flex flex-wrap gap-3" aria-label="Elsewhere">
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-band-line px-5 text-sm font-semibold transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <LinkedInIcon /> LinkedIn
            </a>
          </li>
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-band-line px-5 text-sm font-semibold transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <GitHubIcon /> GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.links.resume}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-rm-navy transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <DownloadIcon /> Download Resume
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer data-band className="bg-band pb-10 text-band-muted">
      <div className="site-container flex flex-col gap-4 border-t border-band-line pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.16em]">Hala Madrid y nada más</p>
        <a href="#top" className="inline-flex min-h-11 items-center hover:text-band-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
