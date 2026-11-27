"use client";

import { useSyncExternalStore } from "react";
import { EVENTS, getView, loadRoom, openOverlay, setView, type View } from "@/lib/view";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENTS.view, cb);
  return () => window.removeEventListener(EVENTS.view, cb);
};

export function useView(): View {
  return useSyncExternalStore(subscribe, getView, () => "pitch");
}

const options: { view: View; label: string; short: string }[] = [
  { view: "pitch", label: "Pitch", short: "Pitch" },
  { view: "room", label: "Dressing room", short: "Room" },
];

/** PITCH / DRESSING ROOM: the two ways through the site. D toggles. */
export function ViewToggle() {
  const view = useView();
  return (
    <div
      role="group"
      aria-label="View"
      className="flex h-10 items-center rounded-full border border-line-strong bg-bg p-1"
      onPointerEnter={() => void loadRoom()}
      onFocus={() => void loadRoom()}
    >
      {options.map((option) => (
        <button
          key={option.view}
          type="button"
          aria-pressed={view === option.view}
          onClick={() => void setView(option.view)}
          className="h-8 rounded-full px-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors duration-200 hover:text-heading aria-pressed:bg-rm-blue aria-pressed:text-white"
        >
          <span className="xl:hidden">{option.short}</span>
          <span className="hidden xl:inline">{option.label}</span>
        </button>
      ))}
      <kbd className="kbd-hint mx-1.5 hidden xl:inline-grid">D</kbd>
    </div>
  );
}

export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => openOverlay("palette")}
      className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-rm-blue"
      aria-label="Open command palette (Ctrl or Command + K)"
      title="Search · Ctrl/⌘ K"
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    </button>
  );
}
