"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { getLenis, getSavedScroll, isIntroDone, onIntroDone, rememberScroll, scrollToTarget, setLenis } from "@/lib/scroll";

export default function SmoothScroll() {
  const pathname = usePathname();
  const firstRoute = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: !prefersReducedMotion(),
      wheelMultiplier: 1,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Hold scrolling while the preloader runs.
    if (!isIntroDone()) lenis.stop();
    const off = onIntroDone(() => {
      lenis.start();
      ScrollTrigger.refresh();
    });

    // Web fonts change text metrics; recompute trigger positions once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Save the scroll position when leaving a page via an internal link (before the DOM swaps,
    // which would clamp scrollY), so browser back/forward can restore it.
    const onLinkClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (a && a.origin === location.origin && a.pathname !== location.pathname) rememberScroll();
    };
    const onPop = () => {
      popped.current = true;
    };
    document.addEventListener("click", onLinkClick, true);
    window.addEventListener("popstate", onPop);

    return () => {
      off();
      document.removeEventListener("click", onLinkClick, true);
      window.removeEventListener("popstate", onPop);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Route changes (client navigation): start at the top, a #hash target, or the saved position on back/forward.
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      // Direct load of "/#section": scroll there once the preloader is done.
      if (!location.hash) return;
      return onIntroDone(() => setTimeout(() => scrollToTarget(location.hash), 150));
    }

    const restoreTo = popped.current ? getSavedScroll(pathname) : undefined;
    popped.current = false;
    getLenis()?.scrollTo(0, { immediate: true, force: true });

    // Wait for the new page to replace the old one (the previous route can still be on screen
    // for a few frames) and for its ScrollTriggers to mount, then position the page.
    // A restore target is retried until the document is tall enough not to clamp it.
    let raf = 0;
    let frames = 0;
    const settle = () => {
      frames++;
      if (frames < 2) {
        raf = requestAnimationFrame(settle);
        return;
      }
      if (restoreTo !== undefined) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll < restoreTo && frames < 90) {
          raf = requestAnimationFrame(settle);
          return;
        }
        ScrollTrigger.refresh();
        // Lenis caches the scroll limit; re-measure so it doesn't clamp to the previous page's height.
        getLenis()?.resize();
        getLenis()?.scrollTo(restoreTo, { immediate: true, force: true });
      } else {
        ScrollTrigger.refresh();
        getLenis()?.resize();
        if (location.hash) scrollToTarget(location.hash);
      }
    };
    raf = requestAnimationFrame(settle);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
