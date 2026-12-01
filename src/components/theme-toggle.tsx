"use client";

import { SunIcon, MoonIcon } from "./icons";
import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("dark"), () => true);
  function choose(value: "dark" | "light") {
    document.documentElement.dataset.themeTransition = "enabled";
    document.documentElement.classList.toggle("dark", value === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#0A0B0F" : "#FAF9F6");
    try { localStorage.setItem("theme", value); } catch {}
  }
  const next = dark ? "light" : "dark";
  const Icon = dark ? SunIcon : MoonIcon;
  return <button type="button" aria-label={`Switch to ${next} mode`} onClick={() => choose(next)}
    className="grid size-11 place-items-center group rounded-full">
    <span className="grid size-7 place-items-center rounded-full border border-line group-hover:border-accent-ink">
      <Icon width={18} height={18} aria-hidden />
    </span>
  </button>;
}
