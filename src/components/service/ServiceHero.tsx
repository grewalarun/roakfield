"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { onIntroDone, scrollToTarget } from "@/lib/scroll";
import { brand, type Service } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import LazyVideo from "@/components/ui/LazyVideo";
import CTAButton from "@/components/ui/CTAButton";
import KeepCase from "@/components/ui/KeepCase";

export default function ServiceHero({ service, total }: { service: Service; total: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set(".sh-fade", { autoAlpha: 0, y: 24 });
      const off = onIntroDone(() =>
        gsap.to(".sh-fade", { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.3 }),
      );
      gsap.fromTo(
        ".sh-bg",
        { scale: 1.2 },
        {
          scale: 1.05,
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        },
      );
      return off;
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh flex-col overflow-hidden bg-ink">
      {/* background video */}
      <div className="sh-bg absolute inset-0 scale-[1.2]">
        <LazyVideo src={service.video.src} poster={service.video.poster} eager />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/75 to-ink/55" />
      <div className="pointer-events-none absolute -top-[30vmax] -right-[20vmax] h-[70vmax] w-[70vmax] rounded-full bg-indigo/40 blur-[140px]" />

      <div className="container-x relative mt-auto pt-32 pb-[9vh]">
        <nav aria-label="Breadcrumb" className="sh-fade mb-8 text-[11px] tracking-[0.25em] text-paper/60 uppercase md:text-xs">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/#services" className="hover:text-brand">
                Services
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-paper">
              <KeepCase text={service.title} />
            </li>
          </ol>
        </nav>

        <p className="sh-fade eyebrow mb-5">
          Service {service.no} <span className="text-muted">/ {String(total).padStart(2, "0")}</span>
        </p>

        <SplitReveal as="h1" onLoad className="display max-w-[16ch] text-[14vw] md:text-[min(8.5vw,15vh)]">
          <KeepCase text={service.title} />
        </SplitReveal>

        <p className="sh-fade mt-6 max-w-4xl font-serif text-2xl leading-snug text-brand italic md:text-[min(2.6vw,4.6vh)]">
          {service.headline}
        </p>

        <div className="sh-fade mt-10 flex flex-wrap items-center gap-4">
          <CTAButton label={brand.ctaPrimary} />
          <button
            type="button"
            onClick={() => scrollToTarget("#service-video")}
            className="group inline-flex items-center gap-3 rounded-full border border-paper/30 px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-colors hover:border-paper md:px-7 md:py-4"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            {service.explainer ? "Watch the video" : "See how we help"}
          </button>
        </div>
      </div>
    </section>
  );
}
