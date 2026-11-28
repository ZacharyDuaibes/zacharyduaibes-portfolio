"use client";

import { useEffect } from "react";
import { EVENTS, scrollToTarget } from "@/lib/view";

const HOT = "data-hot";

/**
 * Wires the Highlights board: the card in view sets the formation, tabs jump
 * to a card, and dots and card details highlight each other on hover/focus.
 */
export function HighlightsController() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-highlights]");
    const pitch = section?.querySelector<HTMLElement>("[data-pitch]");
    if (!section || !pitch) return;
    const cards = [...section.querySelectorAll<HTMLElement>("[data-project-card]")];
    const tabs = [...section.querySelectorAll<HTMLAnchorElement>("[data-formation-tab]")];
    const dots = [...section.querySelectorAll<HTMLElement>("[data-dot]")];
    const wide = window.matchMedia("(min-width: 1024px)");
    let active = 0;
    let lockUntil = 0;

    const clearHot = () => section.querySelectorAll(`[${HOT}]`).forEach((el) => el.removeAttribute(HOT));
    const refOf = (dot: HTMLElement) => dot.dataset.refs?.split("|")[active] ?? "";
    const targetsFor = (ref: string) =>
      [...(cards[active]?.querySelectorAll<HTMLElement>("[data-ref]") ?? [])].filter((el) => el.dataset.ref === ref);

    const setActive = (i: number) => {
      if (i === active || i < 0 || i >= cards.length) return;
      active = i;
      clearHot();
      section.dataset.active = String(i);
      pitch.dataset.active = String(i);
      tabs.forEach((tab, t) => (t === i ? tab.setAttribute("aria-current", "true") : tab.removeAttribute("aria-current")));
    };
    section.dataset.active = "0";

    const goTo = (i: number) => {
      setActive(i);
      if (!wide.matches) return;
      lockUntil = performance.now() + 1400;
      scrollToTarget(cards[i]);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (performance.now() < lockUntil) return;
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(cards.indexOf(hit.target as HTMLElement));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    cards.forEach((card) => io.observe(card));

    const onTab = (e: MouseEvent) => {
      const tab = (e.target as HTMLElement).closest<HTMLElement>("[data-formation-tab]");
      if (!tab) return;
      e.preventDefault();
      goTo(Number(tab.dataset.formationTab));
    };

    const onOver = (e: Event) => {
      const el = e.target as HTMLElement;
      const dot = el.closest<HTMLElement>("[data-dot]");
      const ref = el.closest<HTMLElement>("[data-ref]");
      if (dot) {
        clearHot();
        dot.setAttribute(HOT, "");
        targetsFor(refOf(dot)).forEach((t) => t.setAttribute(HOT, ""));
      } else if (ref && cards[active]?.contains(ref)) {
        clearHot();
        ref.setAttribute(HOT, "");
        dots.filter((d) => refOf(d) === ref.dataset.ref).forEach((d) => d.setAttribute(HOT, ""));
      }
    };
    const onOut = (e: Event) => {
      const el = e.target as HTMLElement;
      if (el.closest("[data-dot],[data-ref]")) clearHot();
    };
    const onDotClick = (e: MouseEvent) => {
      const dot = (e.target as HTMLElement).closest<HTMLElement>("[data-dot]");
      if (!dot || wide.matches) return;
      const [target] = targetsFor(refOf(dot));
      if (target) scrollToTarget(target);
    };
    const onGoto = (e: Event) => {
      const i = Number((e as CustomEvent<number>).detail);
      setActive(i);
      lockUntil = performance.now() + 1400;
      scrollToTarget(wide.matches ? cards[i] : section);
    };

    section.addEventListener("click", onTab);
    pitch.addEventListener("click", onDotClick);
    section.addEventListener("pointerover", onOver);
    section.addEventListener("pointerout", onOut);
    section.addEventListener("focusin", onOver);
    section.addEventListener("focusout", onOut);
    window.addEventListener(EVENTS.highlightsGoto, onGoto);
    return () => {
      io.disconnect();
      section.removeEventListener("click", onTab);
      pitch.removeEventListener("click", onDotClick);
      section.removeEventListener("pointerover", onOver);
      section.removeEventListener("pointerout", onOut);
      section.removeEventListener("focusin", onOver);
      section.removeEventListener("focusout", onOut);
      window.removeEventListener(EVENTS.highlightsGoto, onGoto);
    };
  }, []);

  return null;
}
