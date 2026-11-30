"use client";

import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("dark"), () => true);
  function choose(value: "dark" | "light") {
    document.documentElement.classList.toggle("dark", value === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#0A0B0F" : "#FAF9F6");
    try { localStorage.setItem("theme", value); } catch {}
  }
  return <div role="group" aria-label="Colour theme" className="theme-pill">
    <button type="button" aria-pressed={dark} onClick={() => choose("dark")}>Dark</button>
    <button type="button" aria-pressed={!dark} onClick={() => choose("light")}>Light</button>
  </div>;
}
