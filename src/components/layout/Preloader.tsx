"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { finishIntro } from "@/lib/scroll";
import { LogoMark } from "@/components/ui/Logo";

const LETTERS = ["R", "O", "A", "K", "F", "I", "E", "L", "D"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        finishIntro();
        setDone(true);
        return;
      }
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      tl.to(counter, {
        v: 100,
        duration: 2,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .to(".pl-bar", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0)
        .from(".pl-letter", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06 }, 0.2)
        .from(".pl-mark", { rotate: -270, scale: 0, duration: 1.4, ease: "expo.out" }, 0.3)
        .to(".pl-letter", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.03 }, "+=0.15")
        .to(".pl-meta", { autoAlpha: 0, duration: 0.4 }, "<")
        .add(() => finishIntro(), "-=0.1")
        .to(root.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.1,
          ease: "expo.inOut",
        });
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 md:p-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden
    >
      <div className="pl-meta flex justify-between text-xs tracking-[0.3em] text-muted uppercase">
        <span>Roakfield Business Consultants</span>
        <span className="hidden md:inline">Strategy → Execution</span>
      </div>

      <div className="flex items-center justify-center">
        <div className="display flex items-center text-[17vw] leading-none text-brand md:text-[13vw]">
          {LETTERS.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <span className="pl-letter inline-block">
                {l === "O" ? (
                  <LogoMark className="pl-mark mx-[0.03em] inline-block h-[0.74em] w-[0.74em] align-[-0.02em]" />
                ) : (
                  l
                )}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="pl-meta flex items-end justify-between gap-6">
        <div className="h-px flex-1 bg-line">
          <div className="pl-bar h-px origin-left scale-x-0 bg-brand" />
        </div>
        <span ref={count} className="display text-6xl tabular-nums md:text-8xl">
          000
        </span>
      </div>
    </div>
  );
}
