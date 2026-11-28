"use client";

import { useSyncExternalStore } from "react";
import { EVENTS, getView, loadRoom, setView, type View } from "@/lib/view";

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENTS.view, cb);
  return () => window.removeEventListener(EVENTS.view, cb);
};

export function useView(): View {
  return useSyncExternalStore(subscribe, getView, () => "pitch");
}

function PitchIcon() {
  return (
    <svg viewBox="0 0 20 14" className="hidden h-3.5 w-5 min-[370px]:block" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="1" y="1" width="18" height="12" rx="1.5" />
      <path d="M10 1v12" />
      <circle cx="10" cy="7" r="2.2" />
    </svg>
  );
}

function RoomIcon() {
  return (
    <svg viewBox="0 0 20 16" className="hidden h-4 w-5 min-[370px]:block" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M7 1.5 Q10 3 13 1.5 L17.5 3.5 L19 7.5 L16 8.5 L15.5 7 V15 H4.5 V7 L4 8.5 L1 7.5 L2.5 3.5 Z" />
    </svg>
  );
}

const options: { view: View; label: string; Icon: () => React.JSX.Element }[] = [
  { view: "pitch", label: "Pitch", Icon: PitchIcon },
  { view: "room", label: "Room", Icon: RoomIcon },
];

/** Pitch / Room: the two ways through the site. */
export function ViewToggle() {
  const view = useView();
  return (
    <div
      role="group"
      aria-label="View: Pitch scrolls the story, Room is the dressing-room grid"
      className="flex h-10 items-center rounded-full border border-line p-1"
      onPointerEnter={() => void loadRoom()}
      onFocus={() => void loadRoom()}
    >
      {options.map(({ view: v, label, Icon }) => (
        <button
          key={v}
          type="button"
          aria-pressed={view === v}
          onClick={() => void setView(v)}
          className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-ink-soft transition-colors duration-200 hover:text-heading aria-pressed:bg-rm-blue aria-pressed:text-white"
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
