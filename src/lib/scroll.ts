"use client";

import type Lenis from "lenis";

/** Module-level handle to the single Lenis instance (set by <SmoothScroll>). */
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

export function scrollToTarget(target: string | number, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.6 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

/* ------------------------------------------------------------------ */
/* Intro (preloader) gate: sections wait for this before animating in. */

let introDone = false;
const listeners = new Set<() => void>();

export const isIntroDone = () => introDone;

export function finishIntro() {
  if (introDone) return;
  introDone = true;
  // Dispatch on a fresh task: when called from a GSAP callback, the caller's gsap.context
  // (and its scoped selector) would otherwise still be active for the listeners' animations.
  setTimeout(() => {
    listeners.forEach((cb) => cb());
    listeners.clear();
  }, 0);
}

/** Runs `cb` once the intro has finished (immediately if it already has). */
export function onIntroDone(cb: () => void) {
  if (introDone) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
