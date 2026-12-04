"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { pillars } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";

export default function Pillars() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".pillar", {
        yPercent: 30,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".pillars", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 bg-ink py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-6">{pillars.eyebrow}</p>
        <SplitReveal as="h2" className="display max-w-[14ch] text-[15vw] md:text-[8vw]">
          {pillars.title}
        </SplitReveal>

        <div className="pillars mt-16 flex flex-col gap-4 md:mt-24 md:h-[72vh] md:flex-row">
          {pillars.items.map((p) => (
            <article
              key={p.no}
              className="pillar group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-8 transition-[flex-grow,background-color,border-color] duration-700 ease-expo md:flex-1 md:p-10 md:hover:flex-[1.8] md:hover:border-brand/50"
            >
              <div className="absolute inset-0 bg-linear-to-br from-indigo/70 via-indigo/20 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="display relative text-[28vw] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)] transition-[color] duration-700 group-hover:text-brand group-hover:[-webkit-text-stroke-color:var(--color-brand)] md:text-[9vw]">
                {p.no}
              </span>
              <div className="relative mt-10">
                <h3 className="display text-4xl md:text-[3vw]">{p.title}</h3>
                <p className="mt-4 max-w-md text-paper/70 transition-opacity duration-700 md:text-lg">
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
