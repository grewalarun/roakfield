"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { purpose } from "@/content/site";
import Emph from "@/components/ui/Emph";
import SplitReveal from "@/components/ui/SplitReveal";

export default function Purpose() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".rediscover-bar", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: { trigger: ".rediscover", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 overflow-hidden bg-ink py-28 md:py-40">
      <div className="pointer-events-none absolute top-1/3 -left-[25vmax] h-[60vmax] w-[60vmax] rounded-full bg-indigo/30 blur-[140px]" />
      <div className="container-x relative">
        <p className="eyebrow mb-10">{purpose.eyebrow}</p>
        <SplitReveal
          as="h2"
          className="max-w-[24ch] text-3xl leading-[1.15] font-semibold tracking-tight md:text-[3.4vw]"
        >
          <Emph text={purpose.statement} />
        </SplitReveal>

        <div className="rediscover relative mt-24 grid gap-8 md:mt-36 md:grid-cols-12">
          <div className="rediscover-bar absolute top-0 left-0 h-full w-1 bg-brand" />
          <SplitReveal
            as="h3"
            className="display pl-6 text-5xl md:col-span-6 md:pl-10 md:text-[5.4vw]"
          >
            {purpose.rediscover.title}
          </SplitReveal>
          <p className="pl-6 text-lg leading-relaxed text-paper/70 md:col-span-5 md:col-start-8 md:self-end md:pl-0 md:text-xl">
            {purpose.rediscover.text}
          </p>
        </div>
      </div>
    </section>
  );
}
