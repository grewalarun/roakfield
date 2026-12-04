"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Infinite horizontal marquee. Scroll velocity speeds it up and scroll direction flips it.
 */
export default function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  /** seconds per loop */
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tween = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: speed, ease: "none", repeat: -1 },
      );

      let boostTl: gsap.core.Timeline | undefined;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const dir = self.direction; // 1 = down, -1 = up (reverses the loop)
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
          boostTl?.kill();
          boostTl = gsap
            .timeline()
            .to(tween, { timeScale: dir * boost, duration: 0.2 })
            .to(tween, { timeScale: dir, duration: 1.2, ease: "power2.out" }, "+=0.15");
        },
      });
      return () => {
        boostTl?.kill();
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`flex overflow-hidden ${className}`}>
      <div ref={track} className="flex shrink-0 will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
