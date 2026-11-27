"use client";

import { useEffect, useState } from "react";
import { EVENTS, getView } from "@/lib/view";
import { ShirtBackPrint, ShirtFront } from "./shirt";

/** Kit shirt that flips front ↔ back on hover, focus, click, scroll, or F in the Pitch view. */
export function ShirtFlip({ label, name, number }: { label: string; name: string; number: string }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const onFlip = () => {
      if (getView() === "pitch" && !document.querySelector("dialog[open]")) setFlipped((v) => !v);
    };
    window.addEventListener(EVENTS.flip, onFlip);
    return () => window.removeEventListener(EVENTS.flip, onFlip);
  }, []);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((v) => !v)}
      className="shirt-flip group relative block size-full rounded-2xl [perspective:900px]"
    >
      <span data-shirt-3d className="shirt-3d relative block size-full">
        <span className="shirt-face absolute inset-0">
          <ShirtFront id="card-front" number={number} />
        </span>
        <span className="shirt-face shirt-face--back absolute inset-0">
          <ShirtBackPrint id="card-back" name={name} number={number} />
        </span>
      </span>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="pointer-events-none absolute bottom-1 right-1 rounded-full bg-rm-navy/80 px-2 py-0.5 font-mono text-xs uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        Flip
      </span>
    </button>
  );
}
