"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { purpose } from "@/content/site";
import Emph from "@/components/ui/Emph";
import SplitReveal from "@/components/ui/SplitReveal";
import LazyVideo from "@/components/ui/LazyVideo";
import { Arrow } from "@/components/ui/CTAButton";
import { scrollToTarget } from "@/lib/scroll";

export default function Purpose() {
  const root = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".program-card", {
        y: 120,
        autoAlpha: 0,
        rotate: (i: number) => (i ? 3 : -3),
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".programs", start: "top 80%" },
      });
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

        <div className="programs mt-20 grid gap-6 md:mt-28 md:grid-cols-2">
          {purpose.programs.map((p, i) => (
            <article
              key={p.no}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              data-cursor="Explore"
              className="program-card group relative flex min-h-[70vh] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:min-h-[78vh] md:p-12"
            >
              <div
                className={`absolute inset-0 transition-all duration-1000 ease-expo ${
                  hovered === i ? "scale-100 opacity-60" : "scale-110 opacity-20 md:opacity-0"
                }`}
              >
                <LazyVideo src={p.video.src} poster={p.video.poster} playing={hovered === i} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />

              <div className="relative flex items-start justify-between">
                <span className="display text-[24vw] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-brand)] md:text-[10vw]">
                  {p.no}
                </span>
                <span className="rounded-full border border-line px-4 py-2 text-[10px] tracking-[0.25em] uppercase backdrop-blur">
                  Program
                </span>
              </div>

              <div className="relative">
                <h3 className="display text-5xl md:text-[4.6vw]">{p.title}</h3>
                <p className="mt-5 max-w-lg text-paper/75 md:text-lg">{p.text}</p>
                <button
                  type="button"
                  onClick={() => scrollToTarget("#contact")}
                  className="mt-8 inline-flex items-center gap-3 border-b border-brand pb-1 text-sm font-semibold tracking-widest uppercase"
                >
                  Enquire about this program
                  <Arrow className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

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
