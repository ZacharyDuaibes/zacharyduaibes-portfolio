// Shared client-side navigation for the two views. No React here: the nav,
// keyboard shortcuts, command palette and motion layer all call into this.

export type View = "pitch" | "room";

export const EVENTS = {
  view: "view:change",
  kick: "kickoff:kick",
  flip: "shirt:flip",
  overlay: "overlay:open",
  roomOpen: "room:open",
  roomRendered: "room:rendered",
  seasonGoto: "season:goto",
  highlightsGoto: "highlights:goto",
  formation: "formation:set",
  scrollLock: "scroll:lock",
  scrollUnlock: "scroll:unlock",
} as const;

export const SECTION_KEYS = ["about", "season", "highlights", "squad", "contact"] as const;

const ROOM_IDS: Record<string, string> = {
  top: "room-about",
  about: "room-about",
  season: "room-experience",
  highlights: "room-projects",
  squad: "room-skills",
};

type LenisLike = {
  scrollTo: (target: number | HTMLElement, opts?: Record<string, unknown>) => void;
};
declare global {
  interface Window {
    __lenis?: LenisLike | null;
  }
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const getView = (): View => (document.documentElement.dataset.view === "room" ? "room" : "pitch");

/** The element a section key (or #hash) points to in the current view. */
export function sectionTarget(key: string): HTMLElement | null {
  const id = getView() === "room" ? (ROOM_IDS[key] ?? key) : key;
  return document.getElementById(id);
}

export function scrollToTarget(target: HTMLElement | number, opts: { immediate?: boolean } = {}) {
  const immediate = opts.immediate || reducedMotion();
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -64, immediate, duration: 1.1, force: true });
    return;
  }
  const y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
}

export function jumpToSection(key: string) {
  const el = sectionTarget(key);
  if (el) scrollToTarget(el);
}

export function setUrl(params: { view?: View; item?: string | null }, mode: "push" | "replace" = "replace") {
  const url = new URL(window.location.href);
  if (params.view === "room") url.searchParams.set("view", "room");
  if (params.view === "pitch") url.searchParams.delete("view");
  if (params.item === null || params.view === "pitch") url.searchParams.delete("item");
  else if (params.item) url.searchParams.set("item", params.item);
  url.hash = "";
  const next = `${url.pathname}${url.search}`;
  if (next === `${location.pathname}${location.search}`) return;
  if (mode === "push") history.pushState(null, "", next);
  else history.replaceState(null, "", next);
}

let roomModule: Promise<typeof import("@/components/room")> | null = null;
export const loadRoom = () => (roomModule ??= import("@/components/room"));

let roomRendered = false;
export const markRoomRendered = () => {
  roomRendered = true;
  window.dispatchEvent(new Event(EVENTS.roomRendered));
};

const waitForRoom = () =>
  new Promise<void>((resolve) => {
    if (roomRendered) return resolve();
    window.addEventListener(EVENTS.roomRendered, () => resolve(), { once: true });
    window.setTimeout(resolve, 800);
  });

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> };
};

/** Switches views in place: a View Transition when available, instant under reduced motion. */
export async function setView(
  view: View,
  opts: { history?: "push" | "replace" | "none"; item?: string } = {}
) {
  const open = () => {
    if (opts.item) window.dispatchEvent(new CustomEvent(EVENTS.roomOpen, { detail: opts.item }));
  };
  if (view === getView()) return open();
  if (view === "room") await loadRoom();

  const apply = async () => {
    document.documentElement.dataset.view = view;
    window.dispatchEvent(new CustomEvent(EVENTS.view, { detail: view }));
    if (view === "room") await waitForRoom();
    scrollToTarget(0, { immediate: true });
    window.scrollTo(0, 0);
  };

  if (opts.history !== "none") setUrl({ view, item: opts.item ?? null }, opts.history ?? "push");

  const doc = document as ViewTransitionDoc;
  if (doc.startViewTransition && !reducedMotion()) {
    await doc.startViewTransition(apply).finished.catch(() => {});
  } else {
    await apply();
  }
  open();
}

export const toggleView = () => setView(getView() === "room" ? "pitch" : "room");

export const openOverlay = (mode: "palette" | "shortcuts") =>
  window.dispatchEvent(new CustomEvent(EVENTS.overlay, { detail: mode }));

export const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/** Jump to a role or project in whichever view is showing. */
export function goToItem(kind: "role" | "project", index: number, id: string) {
  if (getView() === "room") {
    window.dispatchEvent(new CustomEvent(EVENTS.roomOpen, { detail: id }));
    return;
  }
  window.dispatchEvent(
    new CustomEvent(kind === "role" ? EVENTS.seasonGoto : EVENTS.highlightsGoto, { detail: index })
  );
}
