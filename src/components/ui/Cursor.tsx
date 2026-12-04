"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Custom cursor: a dot plus a trailing ring.
 * Elements with data-cursor="play" | "view" | "<any label>" grow the ring into a labelled disc;
 * data-cursor="hide" hides the ring (used on buttons that have their own hover).
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    const d = dot.current!;
    const r = ring.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    let current = "";
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const mode = el?.dataset.cursor ?? (
        (e.target as HTMLElement).closest("a, button, [role=button], input, textarea, label")
          ? "link"
          : ""
      );
      if (mode === current) return;
      current = mode;

      if (mode === "hide") {
        gsap.to(r, { scale: 0.4, autoAlpha: 0, duration: 0.3 });
        gsap.to(d, { scale: 1, duration: 0.3 });
      } else if (mode === "link") {
        gsap.to(r, { width: 64, height: 64, autoAlpha: 1, scale: 1, backgroundColor: "rgba(244,242,238,0)", duration: 0.4 });
        gsap.to(d, { scale: 0, duration: 0.3 });
        label.current!.textContent = "";
      } else if (mode) {
        label.current!.textContent = mode;
        gsap.to(r, { width: 104, height: 104, autoAlpha: 1, scale: 1, backgroundColor: "#e3141b", borderColor: "#e3141b", duration: 0.45, ease: "expo.out" });
        gsap.to(d, { scale: 0, duration: 0.3 });
      } else {
        label.current!.textContent = "";
        gsap.to(r, { width: 36, height: 36, autoAlpha: 1, scale: 1, backgroundColor: "rgba(244,242,238,0)", borderColor: "rgba(244,242,238,0.5)", duration: 0.45, ease: "expo.out" });
        gsap.to(d, { scale: 1, duration: 0.3 });
      }
    };
    const leaveWindow = () => {
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
      shown = false;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leaveWindow);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leaveWindow);
      document.documentElement.classList.remove("has-cursor");
    };
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] grid h-9 w-9 place-items-center rounded-full border border-paper/50 opacity-0 mix-blend-normal"
      >
        <span
          ref={label}
          className="text-[11px] font-bold tracking-[0.2em] text-paper uppercase"
        />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[101] h-2 w-2 rounded-full bg-brand opacity-0"
      />
    </>
  );
}
