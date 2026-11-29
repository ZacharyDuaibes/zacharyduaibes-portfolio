"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { currentRoles, experience, profile, projects, skills, type Project, type Role } from "@/content/profile";
import { Tunnel } from "./tunnel";
import { EVENTS, markRoomRendered, setUrl, trapTab } from "@/lib/view";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ProjectCardBody } from "./project-card-body";
import { SectionHeading } from "./section-heading";
import { ShirtBackPrint } from "./shirt";

const SHIRT_PATH =
  "M41 8 Q60 15 79 8 L101 17 L116 42 L101 50 L96 44 L97 114 Q60 119 23 114 L24 44 L19 50 L4 42 L19 17 Z";

type Item = { kind: "role"; index: number; role: Role } | { kind: "project"; index: number; project: Project };

function findItem(id: string | null): Item | null {
  if (!id) return null;
  const r = experience.findIndex((role) => role.id === id);
  if (r >= 0) return { kind: "role", index: r, role: experience[r] };
  const p = projects.findIndex((project) => project.id === id);
  if (p >= 0) return { kind: "project", index: p, project: projects[p] };
  return null;
}

const isCurrent = (role: Role) => role.period.includes("Present");

/** Front of a hanging shirt: the employer is printed across the chest like a sponsor. */
function SponsorShirt({ sponsor, number }: { sponsor: string; number: string }) {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden>
      <path d={SHIRT_PATH} fill="#fff" stroke="#00274c" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M41 8 Q60 26 79 8" fill="none" stroke="#00529f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M4 42 L19 50 M116 42 L101 50" stroke="#00529f" strokeWidth="3" />
      <text x="82" y="40" textAnchor="middle" className="font-display" fontSize="11" fontWeight="900" fill="#00529f">
        {number}
      </text>
      <text
        x="60"
        y="70"
        textAnchor="middle"
        className="font-display"
        fontSize="13"
        fontWeight="800"
        letterSpacing="0.5"
        fill="#00274c"
        {...(sponsor.length > 9 ? { textLength: 62, lengthAdjust: "spacingAndGlyphs" } : {})}
      >
        {sponsor.toUpperCase()}
      </text>
    </svg>
  );
}

/** Trophy: a cup on a plinth. Polaris's podium finish gets the gold cup. */
function Trophy({ tone }: { tone: "gold" | "silver" | "outline" }) {
  const fill = tone === "gold" ? "#febe10" : tone === "silver" ? "#dbe5f0" : "transparent";
  const stroke = "#00274c";
  return (
    <svg viewBox="0 0 100 120" className="size-full" aria-hidden>
      <path
        d="M30 12 H70 V40 Q70 66 50 70 Q30 66 30 40 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
        strokeDasharray={tone === "outline" ? "5 4" : undefined}
      />
      <path d="M30 20 Q14 20 16 34 Q18 46 32 50 M70 20 Q86 20 84 34 Q82 46 68 50" fill="none" stroke={stroke} strokeWidth="2.5" />
      <path d="M45 70 H55 V86 H45 Z" fill={fill === "transparent" ? "#fff" : fill} stroke={stroke} strokeWidth="2.5" />
      <rect x="30" y="86" width="40" height="10" rx="2" fill="#00274c" />
      <rect x="24" y="96" width="52" height="16" rx="2" fill="#00529f" />
      {tone === "gold" ? (
        <path d="M50 24 L53.5 32.5 L62.5 33 L55.5 38.8 L57.8 47.5 L50 42.7 L42.2 47.5 L44.5 38.8 L37.5 33 L46.5 32.5 Z" fill="#00274c" />
      ) : null}
    </svg>
  );
}

export function Room() {
  const [item, setItem] = useState<Item | null>(null);
  const [flipped, setFlipped] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((id: string | null, from?: HTMLElement | null) => {
    const next = findItem(id);
    if (!next) {
      dialog.current?.close();
      return;
    }
    opener.current = from ?? (document.activeElement as HTMLElement | null);
    setFlipped(false);
    setItem(next);
    setUrl({ view: "room", item: id });
  }, []);

  useEffect(() => {
    markRoomRendered();
    const params = new URLSearchParams(location.search);
    const fromUrl = params.get("item");
    const raf = fromUrl ? requestAnimationFrame(() => open(fromUrl, document.getElementById(`room-item-${fromUrl}`))) : 0;

    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string | null>).detail;
      open(id, document.getElementById(`room-item-${id}`));
    };
    const onFlip = () => setFlipped((v) => !v);
    window.addEventListener(EVENTS.roomOpen, onOpen);
    window.addEventListener(EVENTS.flip, onFlip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(EVENTS.roomOpen, onOpen);
      window.removeEventListener(EVENTS.flip, onFlip);
    };
  }, [open]);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !item || el.open) return;
    el.showModal();
    el.querySelector<HTMLElement>("[data-panel-close]")?.focus();
    window.dispatchEvent(new Event(EVENTS.scrollLock));
  }, [item]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      window.dispatchEvent(new Event(EVENTS.scrollUnlock));
      setItem(null);
      if (new URLSearchParams(location.search).get("view") === "room") setUrl({ view: "room", item: null });
      opener.current?.focus({ preventScroll: true });
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === el) el.close();
    };
    el.addEventListener("close", onClose);
    el.addEventListener("click", onBackdrop);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("click", onBackdrop);
    };
  }, []);

  const siblings = item?.kind === "role" ? experience.map((r) => r.id) : projects.map((p) => p.id);
  const step = (dir: 1 | -1) => {
    if (!item) return;
    const id = siblings[(item.index + dir + siblings.length) % siblings.length];
    setFlipped(false);
    setItem(findItem(id));
    setUrl({ view: "room", item: id });
    opener.current = document.getElementById(`room-item-${id}`);
  };

  const facts = [
    { label: "School", value: profile.education.school },
    { label: "Degree", value: `${profile.education.degree} · ${profile.education.concentration}` },
    { label: "GPA", value: profile.education.gpa },
    { label: "Education dates", value: profile.education.period },
  ];

  return (
    <div data-room className="room px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-20 sm:gap-24">
        <section id="room-about" aria-labelledby="room-title" className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              The dressing room · No. {profile.shirtNumber}
            </p>
            <h1 id="room-title" className="mt-3 font-display text-[clamp(3rem,9vw,7rem)] font-black uppercase leading-[0.85] text-heading">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-snug text-ink-soft sm:text-xl">{profile.headline}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Links">
              <li>
                <a href={profile.links.resume} download className="room-link room-link--primary">
                  <DownloadIcon /> Resume
                </a>
              </li>
              <li>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="room-link">
                  <GitHubIcon /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="room-link">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="room-link">
                  <MailIcon /> Email
                </a>
              </li>
            </ul>
          </div>
          <div className="card grid gap-px overflow-hidden rounded-2xl bg-line p-0 sm:grid-cols-2">
            {[...facts, ...currentRoles].map((fact) => (
              <div key={fact.label} className="bg-card px-5 py-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{fact.label}</p>
                <p className="mt-1 font-medium leading-snug">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="room-experience" aria-labelledby="room-experience-title">
          <SectionHeading index="02" label="Experience" title="The kit rail" id="room-experience-title" />
          <p className="mt-4 max-w-xl text-ink-soft">Choose a shirt to see the role.</p>
          <ol className="peg-rail mt-10">
            {experience.map((role, i) => (
              <li key={role.id} className="peg">
                <button
                  type="button"
                  id={`room-item-${role.id}`}
                  aria-haspopup="dialog"
                  onClick={(e) => open(role.id, e.currentTarget)}
                  className="peg__button group"
                >
                  <span className="peg__hook" aria-hidden />
                  <span className="peg__shirt">
                    <SponsorShirt sponsor={role.short} number={String(i + 1).padStart(2, "0")} />
                  </span>
                  <span className="mt-3 block font-semibold leading-tight text-heading">{role.org}</span>
                  <span className="mt-0.5 block text-sm text-ink-soft">{role.title}</span>
                  <span className="mt-1.5 flex items-center justify-center gap-2 font-mono text-xs text-muted">
                    {isCurrent(role) ? <span className="live-dot size-1.5 rounded-full bg-rm-red" aria-hidden /> : null}
                    {role.period}
                    {isCurrent(role) ? <span className="sr-only">(current)</span> : null}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section id="room-projects" aria-labelledby="room-projects-title">
          <SectionHeading index="03" label="Projects" title="The trophy shelf" id="room-projects-title" />
          <p className="mt-4 max-w-xl text-ink-soft">Choose a trophy to see the project.</p>
          <ol className="shelf mt-10">
            {projects.map((project) => (
              <li key={project.id} className="shelf__slot">
                <button
                  type="button"
                  id={`room-item-${project.id}`}
                  aria-haspopup="dialog"
                  onClick={(e) => open(project.id, e.currentTarget)}
                  className="shelf__button group"
                >
                  <span className="shelf__trophy">
                    <Trophy tone={project.badge ? "gold" : project.planned ? "outline" : "silver"} />
                  </span>
                  <span className="shelf__plaque">
                    <span className="block font-display text-2xl font-black uppercase leading-none text-heading">{project.short}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{project.name}</span>
                    <span className="mt-2 block font-mono text-xs text-muted">{project.date}</span>
                    {project.badge ? (
                      <span className="mb-2 mt-3 inline-block rounded-full bg-rm-navy px-3 py-1.5 font-mono text-xs font-semibold text-gold">
                        {project.badge}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section id="room-skills" aria-labelledby="room-skills-title">
          <SectionHeading index="04" label="Skills" title="Squad sheet" id="room-skills-title" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.group} className="card rounded-2xl p-5">
                <h3 className="font-semibold">{group.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Tunnel />
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="room-panel-title"
        onKeyDown={(e) => trapTab(e, dialog.current)}
        className="room-panel overlay-dialog bg-bg text-ink"
      >
        {item ? (
          <div className="flex flex-col">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/95 px-5 py-3 backdrop-blur sm:px-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {item.kind === "role" ? `Shirt ${item.index + 1} of ${experience.length}` : `Trophy ${item.index + 1} of ${projects.length}`}
              </p>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => step(-1)} className="panel-btn" aria-label="Previous">
                  ‹
                </button>
                <button type="button" onClick={() => step(1)} className="panel-btn" aria-label="Next">
                  ›
                </button>
                <button
                  type="button"
                  data-panel-close
                  onClick={() => dialog.current?.close()}
                  className="panel-btn"
                  aria-label="Close panel (Esc)"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="px-5 py-6 sm:px-7 sm:py-8" data-kit-card data-in-view="true">
              {item.kind === "role" ? (
                <RolePanel role={item.role} index={item.index} flipped={flipped} onFlip={() => setFlipped((v) => !v)} />
              ) : (
                <>
                  <div className="room-panel__display mb-6 grid place-items-center rounded-2xl border border-line bg-surface py-3">
                    <div className="w-[clamp(6.5rem,22vw,9rem)]">
                      <Trophy tone={item.project.badge ? "gold" : item.project.planned ? "outline" : "silver"} />
                    </div>
                  </div>
                  <ProjectCardBody project={item.project} index={item.index} heading="h2" titleId="room-panel-title" />
                </>
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

function RolePanel({ role, index, flipped, onFlip }: { role: Role; index: number; flipped: boolean; onFlip: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] items-center gap-4 sm:grid-cols-[minmax(0,12.5rem)_minmax(0,1fr)] sm:gap-6">
        <div className="room-panel__display rounded-2xl border border-line bg-surface p-2 [perspective:900px] sm:p-3">
          <div className={`room-shirt relative aspect-square ${flipped ? "is-flipped" : ""}`}>
            <span className="room-shirt__face absolute inset-0">
              <SponsorShirt sponsor={role.short} number={String(index + 1).padStart(2, "0")} />
            </span>
            <span className="room-shirt__face room-shirt__face--back absolute inset-0">
              <ShirtBackPrint id={`room-${role.id}`} name={profile.lastName} number={profile.shirtNumber} />
            </span>
          </div>
        </div>
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
            {role.period}
            {isCurrent(role) ? <span className="live-dot size-1.5 rounded-full bg-rm-red" aria-hidden /> : null}
          </p>
          <h2 id="room-panel-title" className="mt-1 font-display text-[clamp(1.75rem,8vw,2.25rem)] font-black uppercase leading-[0.9] text-heading">
            {role.org}
          </h2>
          <p className="mt-2 font-medium">
            {role.title}
            {role.team ? <span className="text-muted"> · {role.team}</span> : null}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {role.location}
          </p>
          <button type="button" onClick={onFlip} aria-pressed={flipped} className="room-link mt-3 h-10 text-sm">
            Flip shirt
          </button>
        </div>
      </div>

      <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-[15px] leading-relaxed">
        {role.points.slice(0,2).map((point) => (
          <li key={point} className="relative pl-5">
            <span className="absolute left-0 top-[0.62em] size-2 rounded-full bg-rm-blue" aria-hidden />
            {point}
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech used">
        {role.stack.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>

      {role.href ? (
        <a href={role.href} target="_blank" rel="noopener noreferrer" className="room-link mt-6">
          Live site ↗<span className="sr-only">(opens {role.org} in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}
