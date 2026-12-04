"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { process } from "@/content/site";

/** Pinned horizontal scroll on desktop; plain vertical list on mobile / reduced motion. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>(".proc-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".proc-pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
          ".proc-progress",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0,
        );

        // each step's big number rises as it scrolls into view horizontally
        gsap.utils.toArray<HTMLElement>(".proc-step").forEach((step) => {
          gsap.from(step.querySelector(".proc-no"), {
            yPercent: 60,
            autoAlpha: 0,
            ease: "expo.out",
            duration: 1,
            scrollTrigger: {
              trigger: step,
              containerAnimation: tl,
              start: "left 80%",
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="relative z-10 bg-ink">
      <div className="proc-pin relative overflow-hidden py-24 md:flex md:h-svh md:items-center md:py-0">
        <div className="proc-track flex flex-col gap-6 px-[clamp(1.25rem,4vw,4rem)] md:flex-row md:gap-8 md:pr-[10vw]">
          <div className="flex shrink-0 flex-col justify-center md:w-[42vw]">
            <p className="eyebrow mb-6">{process.eyebrow}</p>
            <h2 className="display text-[15vw] md:text-[7.5vw]">{process.title}</h2>
            <p className="mt-6 max-w-sm text-paper/60">
              Four focused stages that take you from the first conversation to measurable, scalable growth.
            </p>
          </div>

          {process.steps.map((s) => (
            <article
              key={s.no}
              className="proc-step group relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:h-[66vh] md:w-[34vw] md:p-10"
            >
              <div className="absolute inset-0 bg-linear-to-br from-indigo/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="proc-no display relative text-[34vw] leading-[0.8] text-brand md:text-[13vw]">
                {s.no}
              </span>
              <div className="relative mt-10">
                <h3 className="display text-5xl md:text-[3.4vw]">{s.title}</h3>
                <p className="mt-4 max-w-sm text-paper/70 md:text-lg">{s.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="container-x absolute inset-x-0 bottom-8 hidden md:block">
          <div className="h-px w-full bg-line">
            <div className="proc-progress h-px origin-left scale-x-0 bg-brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
