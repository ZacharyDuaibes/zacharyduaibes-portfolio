"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/profile";
import { EVENTS, scrollToTarget } from "@/lib/view";
import { Pitch } from "./pitch";
import { ProjectCardBody } from "./project-card-body";

/** One project at a time: tabs, the pitch of its parts, and its card. */
export function HighlightsBoard() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onGoto = (e: Event) => {
      const i = Number((e as CustomEvent<number>).detail);
      if (i >= 0 && i < projects.length) setActive(i);
      const section = document.getElementById("highlights");
      if (section) scrollToTarget(section);
    };
    window.addEventListener(EVENTS.highlightsGoto, onGoto);
    return () => window.removeEventListener(EVENTS.highlightsGoto, onGoto);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: projects.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + projects.length) % projects.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-10 lg:mt-12">
      <div role="tablist" aria-label="Projects" className="grid grid-cols-3 gap-2 sm:flex" onKeyDown={onKeyDown}>
        {projects.map((project, i) => (
          <button
            key={project.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`project-tab-${project.id}`}
            aria-selected={i === active}
            aria-controls={`project-${project.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="project-tab inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 text-[13px] font-semibold text-heading transition-[border-color,background-color] duration-200 hover:border-rm-blue sm:gap-2 sm:px-4 sm:text-sm"
          >
            <span className="project-tab__num font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            {project.short}
          </button>
        ))}
      </div>

      <div className="highlights-board mt-5">
        <div className="hidden md:block">
          <Pitch active={active} />
        </div>
        {projects.map((project, i) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            role="tabpanel"
            aria-labelledby={`project-tab-${project.id}`}
            hidden={i !== active}
            data-kit-card
            data-project-card={i}
            className="card min-w-0 rounded-[1.5rem] p-6 sm:p-7"
          >
            <ProjectCardBody project={project} index={i} />
          </article>
        ))}
      </div>
    </div>
  );
}
