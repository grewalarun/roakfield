"use client";

import type Lenis from "lenis";

/** Module-level handle to the single Lenis instance (set by <SmoothScroll>). */
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

/**
 * The visible element for a selector. With Cache Components, Next keeps previously visited
 * pages mounted but hidden (React <Activity>), so ids like #contact can exist more than once.
 */
export function findVisible(selector: string): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    if (el.getClientRects().length > 0) return el;
  }
  return null;
}

export function scrollToTarget(target: string | number, offset = 0) {
  const dest = typeof target === "number" ? target : findVisible(target);
  if (dest === null) return;
  if (lenis) {
    lenis.scrollTo(dest, { offset, duration: 1.6 });
    return;
  }
  if (typeof dest === "number") {
    window.scrollTo({ top: dest, behavior: "smooth" });
  } else {
    dest.scrollIntoView({ behavior: "smooth" });
  }
}

/* Scroll positions per path, saved when leaving a page and restored on browser back/forward. */
const savedScroll = new Map<string, number>();
export const rememberScroll = () => savedScroll.set(location.pathname, window.scrollY);
export const getSavedScroll = (path: string) => savedScroll.get(path);

/**
 * Follow a site link. In-page anchors ("#about" or "/#about") smooth-scroll when the section
 * is on the current page; otherwise we route to the home page with the hash and
 * <SmoothScroll> scrolls to it after the route renders. Other paths are pushed as-is.
 */
export function navigateTo(href: string, push: (url: string) => void) {
  const hash = href.startsWith("#") ? href : href.startsWith("/#") ? href.slice(1) : null;
  if (hash && findVisible(hash)) {
    scrollToTarget(hash);
    return;
  }
  rememberScroll();
  push(hash ? "/" + hash : href);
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
