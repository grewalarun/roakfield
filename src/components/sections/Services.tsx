"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { services, servicesIntro } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import LazyVideo from "@/components/ui/LazyVideo";
import CTAButton, { Arrow } from "@/components/ui/CTAButton";
import KeepCase from "@/components/ui/KeepCase";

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
                    <h3 className="svc-reveal display text-[9.5vw] md:text-[min(4.2vw,8vh)]"><KeepCase text={s.title} /></h3>
                    <p className="svc-reveal mt-2 max-w-2xl font-serif text-lg leading-snug text-brand italic max-md:line-clamp-2 md:mt-3 md:text-[min(1.7vw,3.2vh)]">
                      {s.headline}
                    </p>
                    <ol className="svc-reveal mt-4 max-w-2xl space-y-1.5 md:mt-6 md:space-y-2.5">
                      {s.points.map((pt, j) => (
                        <li
                          key={pt}
                          className="flex gap-3 border-b border-line pb-1.5 text-[13px] leading-snug text-paper/80 md:pb-2.5 md:text-[min(1.05vw,2vh)]"
                        >
                          <span className="font-semibold text-brand tabular-nums">0{j + 1}</span>
                          {pt}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="svc-reveal flex flex-wrap items-center gap-3">
                    <Link
                      href={`/services/${s.slug}`}
                      data-cursor="hide"
                      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand px-6 py-3.5 text-sm font-semibold tracking-wide uppercase md:px-7 md:py-4"
                    >
                      <span className="absolute inset-0 translate-y-full rounded-[inherit] bg-paper transition-transform duration-500 ease-expo group-hover:translate-y-0" />
                      <span className="relative transition-colors duration-500 group-hover:text-ink">View service</span>
                      <Arrow className="relative transition-colors duration-500 group-hover:text-brand" />
                    </Link>
                    <CTAButton label="Start a project" variant="outline" magnetic={false} />
                  </div>
                </div>

                {/* right: video (links to the service page) */}
                <Link
                  href={`/services/${s.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  className="relative order-first block h-[22%] shrink-0 overflow-hidden md:order-none md:m-4 md:h-auto md:w-[42%] md:rounded-[20px]"
                  data-cursor="View"
                >
                  <div className="svc-video h-full w-full">
                    <LazyVideo src={s.video.src} poster={s.video.poster} />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-surface/70 to-transparent md:bg-linear-to-r md:from-surface/30" />
                  <span className="display absolute right-4 bottom-2 text-[22vw] leading-none text-paper/10 md:text-[11vw]">
                    {s.no}
                  </span>
                </Link>

                <div className="svc-shade pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
