"use client";

import { useEffect, useState } from "react";
import { loadRoom } from "@/lib/view";
import { useView } from "./view-toggle";

type RoomComponent = Awaited<ReturnType<typeof loadRoom>>["Room"];

/** The Dressing Room is code-split: it loads on first visit (or on hover of the toggle). */
export function RoomMount() {
  const view = useView();
  const [Room, setRoom] = useState<RoomComponent | null>(null);

  useEffect(() => {
    if (view !== "room" || Room) return;
    let live = true;
    loadRoom().then((mod) => live && setRoom(() => mod.Room));
    return () => {
      live = false;
    };
  }, [view, Room]);

  if (Room) return <Room />;
  if (view !== "room") return null;
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-7xl items-center px-5 pt-24 sm:px-8" role="status">
      <p className="font-mono text-sm uppercase tracking-[0.14em] text-muted">Opening the dressing room…</p>
    </div>
  );
}
