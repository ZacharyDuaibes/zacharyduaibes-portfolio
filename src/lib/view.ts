export const EVENTS = {
  kick: "kickoff:kick",
  overlay: "overlay:open",
  seasonGoto: "season:goto",
  highlightsGoto: "highlights:goto",
  formation: "formation:set",
  scrollLock: "scroll:lock",
  scrollUnlock: "scroll:unlock",
} as const;

export const SECTION_KEYS = ["about", "season", "highlights", "squad", "off-pitch", "contact"] as const;

type LenisLike = {
  scrollTo: (target: number | HTMLElement, opts?: Record<string, unknown>) => void;
};
declare global {
  interface Window {
    __lenis?: LenisLike | null;
  }
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function sectionTarget(key: string) {
  return document.getElementById(key);
}

export function scrollToTarget(target: HTMLElement | number, opts: { immediate?: boolean } = {}) {
  const immediate = opts.immediate || reducedMotion();
  // Lenis honours scroll-margin-top itself; the native fallback applies it here.
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { immediate, duration: 1.1, force: true });
    return;
  }
  const margin = typeof target === "number" ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || 64;
  const y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY - margin;
  window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}

export function jumpToSection(key: string) {
  const el = sectionTarget(key);
  if (el) scrollToTarget(el);
}

export const openOverlay = (mode: "palette" | "shortcuts") =>
  window.dispatchEvent(new CustomEvent(EVENTS.overlay, { detail: mode }));

export const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export function goToItem(kind: "role" | "project", index: number) {
  window.dispatchEvent(new CustomEvent(kind === "role" ? EVENTS.seasonGoto : EVENTS.highlightsGoto, { detail: index }));
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Keeps Tab cycling inside an open modal instead of escaping to the browser UI. */
export function trapTab(e: KeyboardEvent | React.KeyboardEvent, container: HTMLElement | null) {
  if (e.key !== "Tab" || !container) return;
  const items = [...container.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}
