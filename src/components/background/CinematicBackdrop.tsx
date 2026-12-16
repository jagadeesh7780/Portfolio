"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), {
  ssr: false,
  loading: () => null,
});

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return true;
}

export function CinematicBackdrop() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep navy-black base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0b132b_0%,#050811_65%)]" />

      {/* Soft cinematic light beams */}
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute -bottom-48 -right-32 h-[540px] w-[540px] rounded-full bg-amber-500/10 blur-[150px]" />
      <div className="absolute left-1/2 top-1/3 h-[360px] w-[680px] -translate-x-1/2 -rotate-12 rounded-full bg-cyan-400/[0.04] blur-[120px]" />

      {/* Lazy-loaded 3D neural network */}
      {!reducedMotion && (
        <div className="absolute inset-0 opacity-80">
          <NeuralCanvas />
        </div>
      )}

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
