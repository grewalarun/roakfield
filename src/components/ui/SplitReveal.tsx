"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { onIntroDone } from "@/lib/scroll";

/**
 * Masked line-by-line text reveal, triggered on scroll (or after the intro with `onLoad`).
 */
export default function SplitReveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  stagger = 0.08,
  onLoad = false,
  start = "top 85%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  onLoad?: boolean;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      let off = () => {};
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 });
          const tween = gsap.from(self.lines, {
            yPercent: 110,
            rotate: 2,
            duration: 1.2,
            ease: "expo.out",
            stagger,
            delay,
            paused: onLoad,
            scrollTrigger: onLoad ? undefined : { trigger: el, start, once: true },
          });
          if (onLoad) {
            off();
            off = onIntroDone(() => tween.play());
          }
          return tween;
        },
      });
      return () => {
        off();
        split.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`invisible ${className}`}>
      {children}
    </Tag>
  );
}
