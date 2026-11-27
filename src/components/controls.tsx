"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  EVENTS,
  getView,
  isTyping,
  jumpToSection,
  scrollToTarget,
  SECTION_KEYS,
  sectionTarget,
  setView,
  toggleView,
  type View,
} from "@/lib/view";

const Overlays = lazy(() => import("./overlays"));

type Overlay = "palette" | "shortcuts" | null;

/**
 * Keyboard shortcuts, view-aware anchor links and history. Renders nothing
 * until the command palette or shortcut sheet is first opened.
 */
export function Controls() {
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [session, setSession] = useState(0);
  const current = useRef<Overlay>(null);

  useEffect(() => {
    const open = (mode: Exclude<Overlay, null>) => {
      if (mode === "palette" && current.current !== "palette") setSession((n) => n + 1);
      current.current = mode;
      setOverlay(mode);
    };
    const onOverlay = (e: Event) => open((e as CustomEvent<"palette" | "shortcuts">).detail);

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("palette");
        return;
      }
      if (e.key === "Escape") {
        const dialogs = document.querySelectorAll<HTMLDialogElement>("dialog[open]");
        if (dialogs.length) {
          e.preventDefault();
          dialogs.forEach((d) => d.close());
        }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || isTyping(e.target)) return;
      if (document.querySelector("dialog[open]")) {
        if (e.key.toLowerCase() === "f") window.dispatchEvent(new Event(EVENTS.flip));
        return;
      }
      const key = e.key.toLowerCase();
      if (key === "k") {
        if (getView() === "pitch") window.dispatchEvent(new Event(EVENTS.kick));
      } else if (key === "d") {
        void toggleView();
      } else if (key === "f") {
        window.dispatchEvent(new Event(EVENTS.flip));
      } else if (e.key === "?") {
        open("shortcuts");
      } else if (/^[1-5]$/.test(e.key)) {
        jumpToSection(SECTION_KEYS[Number(e.key) - 1]);
      } else {
        return;
      }
      e.preventDefault();
    };

    // In-page links resolve against whichever view is showing.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const key = link?.getAttribute("href")?.slice(1);
      if (!link || !key || key === "main") return;
      e.preventDefault();
      const target = key === "top" && getView() === "pitch" ? null : sectionTarget(key);
      if (target) {
        scrollToTarget(target);
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      } else {
        scrollToTarget(0);
      }
    };

    // Without the horizontal pin, a role is just a card in the vertical timeline.
    const onSeasonGoto = (e: Event) => {
      if (document.querySelector("[data-season][data-horizontal='true']")) return;
      const cards = document.querySelectorAll<HTMLElement>("[data-season-card]");
      const card = cards[Number((e as CustomEvent<number>).detail)];
      if (card) scrollToTarget(card);
    };

    const onPop = () => {
      const params = new URLSearchParams(location.search);
      const view: View = params.get("view") === "room" ? "room" : "pitch";
      const item = params.get("item") ?? undefined;
      void setView(view, { history: "none", item });
      if (!item) window.dispatchEvent(new CustomEvent(EVENTS.roomOpen, { detail: null }));
    };

    window.addEventListener(EVENTS.overlay, onOverlay);
    window.addEventListener(EVENTS.seasonGoto, onSeasonGoto);
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(EVENTS.overlay, onOverlay);
      window.removeEventListener(EVENTS.seasonGoto, onSeasonGoto);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (session === 0 && overlay === null) return null;
  return (
    <Suspense fallback={null}>
      <Overlays mode={overlay} session={session} onClose={() => {
          current.current = null;
          setOverlay(null);
        }}
      />
    </Suspense>
  );
}
