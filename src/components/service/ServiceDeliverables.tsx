"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Service } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import CTAButton from "@/components/ui/CTAButton";

export default function ServiceDeliverables({ service }: { service: Service }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".del-row").forEach((row) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 85%" } })
          .from(row.querySelector(".del-rule"), { scaleX: 0, duration: 1.2, ease: "expo.inOut" })
          .from(row.querySelectorAll(".del-in"), { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.2);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 border-t border-line bg-ink py-28 md:py-40">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-[14vh]">
            <p className="eyebrow mb-6">What we deliver</p>
            <SplitReveal as="h2" className="display text-[15vw] md:text-[6vw]">
              How we help
            </SplitReveal>
            <p className="mt-6 max-w-sm text-paper/60">
              {service.title}: {service.points.length} focus areas, delivered hands-on from strategy to execution.
            </p>
            <div className="mt-8">
              <CTAButton label="Start a project" variant="outline" />
            </div>
          </div>
        </div>

        <ol className="md:col-span-8">
          {service.points.map((pt, i) => (
            <li key={pt} className="del-row group relative py-8 md:py-12">
              <span className="del-rule absolute inset-x-0 bottom-0 h-px origin-left bg-line" />
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <div className="flex items-center gap-6 md:gap-10">
                <span className="del-in display w-[1.6em] shrink-0 text-6xl text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--color-brand)] group-hover:text-brand md:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="del-in text-2xl leading-snug font-semibold transition-transform duration-500 ease-expo group-hover:translate-x-2 md:text-[2.4vw]">
                  {pt}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
