"use client";

import { useEffect, useState, type ComponentType } from "react";
import { kickoffWanted } from "@/lib/kickoff";

/** Loads the kickoff ritual only when it will actually show, after first paint. */
export function KickoffLoader() {
  const [Kickoff, setKickoff] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!kickoffWanted()) return;
    let live = true;
    const id = window.setTimeout(() => {
      if (window.scrollY > 40) return;
      void import("./kickoff").then((m) => live && setKickoff(() => m.Kickoff));
    }, 1100);
    return () => {
      live = false;
      clearTimeout(id);
    };
  }, []);

  return Kickoff ? <Kickoff /> : null;
}
