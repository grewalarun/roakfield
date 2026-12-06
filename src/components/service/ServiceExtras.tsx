"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { founder, process, whyUs } from "@/content/site";
import Emph from "@/components/ui/Emph";
import SplitReveal from "@/components/ui/SplitReveal";
import CTAButton from "@/components/ui/CTAButton";

/** Content reused from the home page: why Roakfield, the founder and the 4-step process (compact, no pinning). */
export default function ServiceExtras() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      for (const group of [".x-why", ".x-steps"]) {
        gsap.from(`${group} > *`, {
          y: 70,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: group, start: "top 82%" },
        });
      }
      gsap.fromTo(
        ".x-photo",
        { clipPath: "inset(100% 0% 0% 0% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".x-founder", start: "top 75%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 overflow-hidden bg-ink py-28 md:py-40">
      <div className="pointer-events-none absolute top-1/3 -left-[25vmax] h-[60vmax] w-[60vmax] rounded-full bg-indigo/25 blur-[140px]" />

      <div className="container-x relative">
        {/* why Roakfield */}
        <p className="eyebrow mb-6">The Roakfield advantage</p>
        <SplitReveal as="h2" className="display max-w-[18ch] text-[13vw] md:text-[6.4vw]">
          One partner, from boardroom to results
        </SplitReveal>
        <div className="x-why mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
          {whyUs.points.map((p, i) => (
            <article key={p.title} className="group relative overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:p-10">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-700 ease-expo group-hover:scale-y-100" />
              <div className="relative">
                <span className="display text-5xl text-brand transition-colors duration-700 group-hover:text-ink">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl md:text-[2.2vw]">{p.title}</h3>
                <p className="mt-3 text-paper/70 transition-colors duration-700 group-hover:text-paper">{p.text}</p>
              </div>
            </article>
          ))}
        </div>

        {/* founder strip */}
        <div className="x-founder mt-28 grid items-center gap-10 md:mt-40 md:grid-cols-12">
          <div className="x-photo relative aspect-[4/5] overflow-hidden rounded-[28px] md:col-span-4">
            <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
            <div className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
            <p className="absolute bottom-5 left-5 text-xs tracking-[0.25em] uppercase">{founder.name}</p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="eyebrow mb-6">From our founder</p>
            <blockquote className="text-3xl leading-snug font-semibold md:text-[3vw]">
              “<Emph text={founder.quote} />”
            </blockquote>
            <p className="mt-6 text-sm tracking-[0.2em] text-muted uppercase">
              {founder.name} — {founder.role}
            </p>
            <p className="mt-6 max-w-xl text-paper/70">{founder.bio[0]}</p>
            <div className="mt-8">
              <CTAButton label="Book a call with Raja" />
            </div>
          </div>
        </div>

        {/* process */}
        <div className="mt-28 md:mt-40">
          <p className="eyebrow mb-6">{process.eyebrow}</p>
          <SplitReveal as="h2" className="display max-w-[16ch] text-[13vw] md:text-[6.4vw]">
            {process.title}
          </SplitReveal>
          <div className="x-steps mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {process.steps.map((s) => (
              <article key={s.no} className="flex min-h-[18rem] flex-col justify-between rounded-[28px] border border-line bg-surface p-8">
                <span className="display text-7xl leading-[0.8] text-brand">{s.no}</span>
                <div className="mt-10">
                  <h3 className="display text-3xl">{s.title}</h3>
                  <p className="mt-3 text-paper/70">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
