"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { Service } from "@/content/site";
import ScrubText from "@/components/ui/ScrubText";

export default function ServiceStory({ service }: { service: Service }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".ss-para", {
        y: 40,
        autoAlpha: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".ss-body", start: "top 82%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 bg-ink py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-10">The challenge</p>
        <ScrubText
          text={service.hook}
          className="max-w-[24ch] text-[8.5vw] leading-[1.05] font-semibold tracking-tight md:max-w-[28ch] md:text-[4.2vw]"
        />
        <div className="ss-body mt-16 grid gap-6 md:mt-24 md:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-paper/70 md:col-span-6 md:col-start-7 md:text-xl">
            {service.story.map((p) => (
              <p key={p} className="ss-para">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
