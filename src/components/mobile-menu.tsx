"use client";

import { useEffect, useId, useRef, useState } from "react";
import { profile } from "@/content/profile";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-gold active:scale-95"
      >
        <span className="relative block h-3 w-4" aria-hidden>
          <span
            className={`absolute left-0 top-0 h-[2px] w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
          />
          <span
            className={`absolute bottom-0 left-0 h-[2px] w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      <div
        id={id}
        hidden={!open}
        className="absolute inset-x-0 top-[4.5rem] border-b border-line bg-bg px-5 pb-6 pt-2 shadow-[0_24px_48px_-24px_rgb(0_39_76/0.35)]"
      >
        <ul className="flex flex-col">
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-nav-link={link.href.slice(1)}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-extrabold uppercase tracking-tight"
              >
                <span className="font-mono text-xs font-normal text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.links.resume}
          download
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-rm-blue text-sm font-semibold text-white"
        >
          Download résumé
        </a>
      </div>
    </div>
  );
}
