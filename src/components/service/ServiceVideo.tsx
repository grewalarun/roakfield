"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { brand, type Service } from "@/content/site";
import LazyVideo from "@/components/ui/LazyVideo";
import Magnetic from "@/components/ui/MagneticButton";
import CTAButton from "@/components/ui/CTAButton";
import KeepCase from "@/components/ui/KeepCase";

/**
 * Explainer video block. With a client explainer: poster + play button, then the MP4 with sound.
 * Without one yet: the muted stock loop and a consultation CTA.
 */
export default function ServiceVideo({ service }: { service: Service }) {
  const root = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const ex = service.explainer;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".sv-frame",
        { clipPath: "inset(12% 8% 12% 8% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          ease: "none",
          scrollTrigger: { trigger: ".sv-frame", start: "top 90%", end: "top 30%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  // Pause the explainer when it scrolls out of view.
  useEffect(() => {
    const v = player.current;
    if (!v || !playing) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && v.pause(), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);

  return (
    <section ref={root} id="service-video" className="relative z-10 scroll-mt-24 bg-ink pb-28 md:pb-40">
      <div className="container-x grid items-center gap-12 md:grid-cols-12">
        {/* message */}
        <div className="md:col-span-6">
          <p className="eyebrow mb-6">{ex ? "Watch the video" : "See how we help"}</p>
          <p className="text-3xl leading-snug font-semibold md:text-[3vw]">{service.watchLine}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <CTAButton label={brand.ctaPrimary} variant={ex ? "outline" : "solid"} />
            {ex && (
              <p className="text-xs tracking-[0.25em] text-muted uppercase">Sound on · <KeepCase text={service.title} /></p>
            )}
          </div>
        </div>

        {/* portrait (9:16) player — the explainers are vertical reels */}
        <div
          className="sv-frame relative mx-auto aspect-[9/16] w-full max-w-[min(100%,calc(82vh*9/16))] overflow-hidden rounded-[28px] border border-line bg-surface md:col-span-5 md:col-start-8"
          data-cursor={ex && !playing ? "Play" : undefined}
        >
          {ex && playing ? (
            <video
              ref={player}
              src={ex.src}
              poster={ex.poster}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="h-full w-full bg-black object-contain"
            />
          ) : (
            <>
              {ex?.poster ? (
                <Image src={ex.poster} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              ) : (
                <LazyVideo src={service.video.src} poster={service.video.poster} />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-ink/30" />

              <div className="absolute inset-0 grid place-items-center">
                {ex ? (
                  <Magnetic strength={0.4}>
                    <button
                      type="button"
                      data-cursor="hide"
                      onClick={() => setPlaying(true)}
                      aria-label={`Play video: ${service.title}`}
                      className="group relative grid h-24 w-24 place-items-center rounded-full bg-brand md:h-28 md:w-28"
                    >
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 motion-reduce:animate-none" />
                      <span className="absolute inset-0 scale-0 rounded-full bg-paper transition-transform duration-500 ease-expo group-hover:scale-100" />
                      <svg viewBox="0 0 24 24" className="relative ml-1 h-10 w-10 text-paper transition-colors duration-500 group-hover:text-brand" fill="currentColor" aria-hidden>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </Magnetic>
                ) : (
                  <span className="rounded-full border border-paper/30 bg-ink/60 px-4 py-2 text-[11px] tracking-[0.25em] uppercase backdrop-blur">
                    Full video coming soon
                  </span>
                )}
              </div>

              <p className="absolute bottom-6 left-6 text-xs tracking-[0.25em] text-paper/70 uppercase md:bottom-8 md:left-8">
                {service.no} — <KeepCase text={service.title} />
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
