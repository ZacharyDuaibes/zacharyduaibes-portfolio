"use client";

import Image from "next/image";
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const BallScene = lazy(() => import("./walkout-ball-scene"));

class BallFallback extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function WalkoutBall({ night, active }: { night: boolean; active: boolean }) {
  const host = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intersecting = false;
    const update = () => {
      setVisible(intersecting && !document.hidden);
      setMotion(!preference.matches);
    };
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      update();
    });
    if (host.current) observer.observe(host.current);
    update();
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const animate = motion && visible && active && !failed;
  useEffect(() => {
    if (!animate || load || !window.WebGL2RenderingContext) return;
    // Let the poster, fonts, and walkout finish before fetching the 3D renderer.
    let idle: number | undefined;
    const timer = window.setTimeout(() => {
      if (window.requestIdleCallback) {
        idle = window.requestIdleCallback(() => setLoad(true), { timeout: 1200 });
      } else {
        setLoad(true);
      }
    }, 1800);
    return () => {
      clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [animate, load]);

  return (
    <span ref={host} aria-hidden="true" className="relative block size-full pointer-events-none">
      <Image src="/walkout-ball.webp" alt="" width={768} height={768} unoptimized
        className="absolute inset-0 block size-full" loading="eager" draggable={false} />
      {load && motion && !failed && (
        <span className="absolute inset-0 block" style={{ opacity: ready ? 1 : 0 }}>
          <BallFallback onFailure={onFailure}>
            <Suspense fallback={null}>
              <BallScene night={night} active={animate} onFailure={onFailure} onReady={onReady} />
            </Suspense>
          </BallFallback>
        </span>
      )}
    </span>
  );
}
