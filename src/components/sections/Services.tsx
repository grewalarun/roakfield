"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { services, servicesIntro } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import LazyVideo from "@/components/ui/LazyVideo";
import CTAButton from "@/components/ui/CTAButton";

/**
 * Sticky stacking service cards.
 * Each card is `position: sticky` with a slightly larger top offset than the last, so they pile up.
 * As the next card slides over, the card underneath scales down and darkens (scrubbed).
 */
export default function Services() {
  const root = useRef<HTMLElement>(null);
  const total = String(services.length).padStart(2, "0");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card");

      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.querySelector(".svc-inner");
        const shade = card.querySelector(".svc-shade");

        // entrance of the card's content
        gsap.from(card.querySelectorAll(".svc-reveal"), {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: card, start: "top 70%" },
        });

        if (!next) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            // finish exactly when the next card reaches its own sticky offset
            end: () => `top ${parseFloat(getComputedStyle(next).top)}px`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        tl.to(inner, { scale: 0.9, ease: "none" }, 0)
          .to(shade, { opacity: 0.65, ease: "none" }, 0)
          .to(card.querySelector(".svc-video"), { scale: 1.15, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="relative z-10 bg-ink pt-28 pb-[12vh] md:pt-40">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6">What we do</p>
            <div className="relative inline-block">
              <SplitReveal as="h2" className="display text-[19vw] md:text-[11vw]">
                Our services
              </SplitReveal>
              <span className="absolute top-[0.4em] -right-14 font-sans text-xl font-semibold text-brand md:-right-20 md:text-3xl">
                ({total})
              </span>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-paper/70 md:col-span-4 md:col-start-9 md:pb-6">
            {servicesIntro}
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          {services.map((s, i) => (
            <div
              key={s.no}
              className="svc-card sticky mb-[8vh] last:mb-0"
              style={{ top: `calc(11vh + ${i * 1.15}rem)` }}
            >
              <article className="svc-inner relative flex h-[80svh] origin-top flex-col overflow-hidden rounded-[28px] border border-line bg-surface md:h-[76vh] md:flex-row">
                {/* left: copy */}
                <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 md:p-12">
                  <div className="svc-reveal flex items-center justify-between">
                    <span className="font-semibold tracking-[0.2em] text-brand">
                      {s.no}
                      <span className="text-muted"> / {total}</span>
                    </span>
                    <span className="hidden text-[10px] tracking-[0.3em] text-muted uppercase md:inline">
                      Roakfield — Service
                    </span>
                  </div>

                  <div>
                    <h3 className="svc-reveal display text-[11vw] md:text-[4.8vw]">{s.title}</h3>
                    <p className="svc-reveal mt-4 max-w-xl text-sm leading-relaxed text-paper/70 max-md:line-clamp-4 md:mt-6 md:text-lg">
                      {s.text}
                    </p>
                    <ul className="svc-reveal mt-5 flex flex-wrap gap-2 md:mt-6">
                      {s.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-line px-3 py-1.5 text-[11px] tracking-wide text-paper/80 uppercase"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="svc-reveal">
                    <CTAButton label="Start a project" variant="outline" magnetic={false} />
                  </div>
                </div>

                {/* right: video */}
                <div className="relative order-first h-[26%] shrink-0 overflow-hidden md:order-none md:m-4 md:h-auto md:w-[44%] md:rounded-[20px]" data-cursor="View">
                  <div className="svc-video h-full w-full">
                    <LazyVideo src={s.video.src} poster={s.video.poster} />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-surface/70 to-transparent md:bg-linear-to-r md:from-surface/30" />
                  <span className="display absolute right-4 bottom-2 text-[22vw] leading-none text-paper/10 md:text-[11vw]">
                    {s.no}
                  </span>
                </div>

                <div className="svc-shade pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
