"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { experience, profile, projects, sections } from "@/content/profile";
import { EVENTS, getView, goToItem, jumpToSection, setView, toggleView, trapTab } from "@/lib/view";

type Mode = "palette" | "shortcuts" | null;

type Command = {
  id: string;
  group: "Sections" | "Experience" | "Projects" | "Links" | "Actions";
  label: string;
  hint?: string;
  run: () => void;
};

const external = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");

function commands(): Command[] {
  return [
    ...sections.map((s, i) => ({
      id: `section-${s.key}`,
      group: "Sections" as const,
      label: s.label,
      hint: String(i + 1),
      run: () => jumpToSection(s.key),
    })),
    ...experience.map((role, i) => ({
      id: `role-${role.id}`,
      group: "Experience" as const,
      label: `${role.org}: ${role.title}`,
      hint: role.period,
      run: () => goToItem("role", i, role.id),
    })),
    ...projects.map((project, i) => ({
      id: `project-${project.id}`,
      group: "Projects" as const,
      label: project.name,
      hint: project.badge ?? project.date,
      run: () => goToItem("project", i, project.id),
    })),
    { id: "link-resume", group: "Links", label: "Download résumé (PDF)", run: () => window.open(profile.links.resume, "_blank") },
    { id: "link-github", group: "Links", label: "GitHub", hint: "github.com/ZacharyDuaibes", run: external(profile.links.github) },
    { id: "link-linkedin", group: "Links", label: "LinkedIn", run: external(profile.links.linkedin) },
    { id: "link-email", group: "Links", label: `Email ${profile.email}`, run: () => (window.location.href = `mailto:${profile.email}`) },
    {
      id: "action-view",
      group: "Actions",
      label: getView() === "room" ? "Switch to the Pitch" : "Switch to the Dressing room",
      hint: "D",
      run: () => void toggleView(),
    },
    {
      id: "action-theme",
      group: "Actions",
      label: document.documentElement.classList.contains("dark") ? "Switch to light mode" : "Switch to dark mode",
      run: () => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {}
      },
    },
    {
      id: "action-kick",
      group: "Actions",
      label: "Kick off",
      hint: "K",
      run: () => {
        if (getView() === "pitch") window.dispatchEvent(new Event(EVENTS.kick));
        else void setView("pitch");
      },
    },
  ];
}

const SHORTCUTS: [string, string][] = [
  ["K", "Kick off: send the ball into play"],
  ["D", "Switch between the Pitch and the Dressing room"],
  ["1 – 5", "Jump to About, Experience, Projects, Skills, Contact"],
  ["F", "Flip the open shirt"],
  ["Ctrl / ⌘ K", "Command palette"],
  ["Esc", "Close panels and dialogs"],
  ["?", "This list"],
];

function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      window.dispatchEvent(new Event(EVENTS.scrollLock));
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onDialogClose = () => {
      window.dispatchEvent(new Event(EVENTS.scrollUnlock));
      onClose();
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    // Browsers may ignore repeated Esc presses on a modal; close it ourselves.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      dialog.close();
    };
    dialog.addEventListener("close", onDialogClose);
    dialog.addEventListener("click", onBackdrop);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onDialogClose);
      dialog.removeEventListener("click", onBackdrop);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return ref;
}

function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog(open, onClose);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const all = useMemo(() => (open ? commands() : []), [open]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((c) => `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q));
  }, [all, query]);

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const run = (command?: Command) => {
    if (!command) return;
    ref.current?.close();
    // Let the dialog close and scrolling resume before navigating.
    requestAnimationFrame(() => command.run());
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((i) => Math.min(results.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(results.length - 1);
    else if (e.key === "Enter") run(results[active]);
    else return;
    e.preventDefault();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Command palette"
      data-lenis-prevent
      onKeyDown={(e) => trapTab(e, ref.current)}
      className="overlay-dialog palette m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-line bg-card p-0 text-ink shadow-[0_40px_80px_-30px_rgb(0_39_76/0.6)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-label="Search sections, roles, projects and links"
          placeholder="Jump to a section, role, project or link…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
        />
        <kbd className="kbd">Esc</kbd>
      </div>
      <ul id={listId} role="listbox" aria-label="Results" className="max-h-[min(26rem,60vh)] overflow-y-auto p-2">
        {results.length === 0 ? (
          <li className="px-3 py-6 text-center text-sm text-muted" role="presentation">
            Nothing matches “{query}”. Try “Ross”, “Polaris” or “contact”.
          </li>
        ) : null}
        {results.map((command, i) => {
          const header = command.group !== results[i - 1]?.group ? command.group : null;
          return (
            <li key={command.id} role="presentation">
              {header ? (
                <p className="px-3 pb-1 pt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted" aria-hidden>
                  {header}
                </p>
              ) : null}
              <div
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => run(command)}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-surface aria-selected:shadow-[inset_3px_0_0_var(--gold)]"
              >
                <span className="font-medium">{command.label}</span>
                {command.hint ? <span className="shrink-0 font-mono text-xs text-muted">{command.hint}</span> : null}
              </div>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}

function Shortcuts({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog(open, onClose);
  return (
    <dialog
      ref={ref}
      aria-labelledby="shortcuts-title"
      data-lenis-prevent
      onKeyDown={(e) => trapTab(e, ref.current)}
      className="overlay-dialog m-auto w-[min(30rem,calc(100vw-2rem))] rounded-2xl border border-line bg-card p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_39_76/0.6)]"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="shortcuts-title" className="font-display text-3xl font-black uppercase leading-none text-heading">
          Shortcuts
        </h2>
        <button
          type="button"
          autoFocus
          onClick={() => ref.current?.close()}
          className="grid size-10 place-items-center rounded-full border border-line hover:border-rm-blue"
          aria-label="Close shortcuts"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">Everything also works with a mouse or touch.</p>
      <dl className="mt-5 divide-y divide-line">
        {SHORTCUTS.map(([key, label]) => (
          <div key={key} className="flex items-center justify-between gap-4 py-2.5">
            <dt>
              <kbd className="kbd">{key}</kbd>
            </dt>
            <dd className="text-right text-sm">{label}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}

/** `session` changes on every open, so the palette starts fresh each time. */
export default function Overlays({ mode, session, onClose }: { mode: Mode; session: number; onClose: () => void }) {
  return (
    <>
      <Palette key={session} open={mode === "palette"} onClose={onClose} />
      <Shortcuts open={mode === "shortcuts"} onClose={onClose} />
    </>
  );
}
