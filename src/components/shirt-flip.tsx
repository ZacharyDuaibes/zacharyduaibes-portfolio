"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { ShirtBackPrint, ShirtFront } from "./shirt";

export const KICKOFF_GOAL_EVENT = "kickoff:goal";

/** Kit shirt that flips front ↔ back on hover, focus, click, scroll, or kickoff. */
export function ShirtFlip() {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const onGoal = () => setFlipped(true);
    window.addEventListener(KICKOFF_GOAL_EVENT, onGoal);
    return () => window.removeEventListener(KICKOFF_GOAL_EVENT, onGoal);
  }, []);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`Flip the shirt to see the back: ${profile.lastName}, number ${profile.shirtNumber}`}
      onClick={() => setFlipped((v) => !v)}
      className="shirt-flip group relative block size-full rounded-2xl [perspective:900px]"
    >
      <span data-shirt-3d className="shirt-3d relative block size-full">
        <span className="shirt-face absolute inset-0">
          <ShirtFront id="card-front" />
        </span>
        <span className="shirt-face shirt-face--back absolute inset-0">
          <ShirtBackPrint id="card-back" />
        </span>
      </span>
      <span className="pointer-events-none absolute bottom-1 right-1 rounded-full bg-rm-navy/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        Flip
      </span>
    </button>
  );
}
