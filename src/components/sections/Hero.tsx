"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/scroll";
import { brand, hero } from "@/content/site";
import Emph from "@/components/ui/Emph";
import CTAButton from "@/components/ui/CTAButton";
import LazyVideo from "@/components/ui/LazyVideo";

/**
 * Scroll-to-fullscreen hero.
 * A full-viewport video is clipped (clip-path: inset) to a small box in the bottom-left,
 * then a scrubbed timeline opens the inset to 0 as the user scrolls through the 260vh section.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current!;
      const media = section.querySelector<HTMLElement>(".hero-media")!;

      // Intro: headline lines rise, details fade, video box drops in.
      gsap.set(".hero-line-inner", { yPercent: 115 });
      gsap.set([".hero-fade", ".hero-media-wrap"], { autoAlpha: 0 });
      const off = onIntroDone(() => {
        gsap
          .timeline({ delay: 0.15 })
          .to(".hero-line-inner", { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.1 })
          .fromTo(
            ".hero-media-wrap",
            { autoAlpha: 0, y: 80 },
            { autoAlpha: 1, y: 0, duration: 1.4, ease: "expo.out" },
            0.35,
          )
          .fromTo(
            ".hero-fade",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.08 },
            0.5,
          );
      });

      const mm = gsap.matchMedia();
      mm.add(
        {
          // GSAP only runs this when at least one condition matches, so include an always-true one.
          all: "all",
          isMobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isMobile, reduce } = ctx.conditions as { isMobile: boolean; reduce: boolean };

          // The text the box must stay below: the headline on desktop (sub-copy sits to the
          // right of the box), the whole copy stack (headline + sub + CTA) on mobile.
          const limitEl = section.querySelector<HTMLElement>(isMobile ? ".hero-cta" : "h1")!;
          // Measure relative to the sticky stage (always at viewport top while the hero is in play);
          // a sticky element's own offsetTop changes with scroll, so don't walk past it.
          const stage = section.querySelector<HTMLElement>(".hero-stage")!;

          const box = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const left = isMobile ? vw * 0.07 : vw * 0.04;
            const bottom = isMobile ? vh * 0.04 : vh * 0.06;
            const gap = isMobile ? 24 : 32;

            // offsetTop is layout-based, so it ignores the scroll-out transform on .hero-copy
            let textBottom = 0;
            for (let el: HTMLElement | null = limitEl; el && el !== stage; el = el.offsetParent as HTMLElement | null) {
              textBottom += el.offsetTop;
            }
            textBottom += limitEl.offsetHeight;

            const maxW = isMobile ? vw * 0.86 : Math.max(vw * 0.3, 320);
            const room = vh - bottom - textBottom - gap; // vertical space free under the text
            const h = Math.max(Math.min((maxW * 9) / 16, room), 120);
            const w = Math.min(maxW, (h * 16) / 9);
            return { t: vh - bottom - h, r: vw - left - w, b: bottom, l: left, rad: 22 };
          };

          const p = box();
          const apply = () => {
            media.style.clipPath = `inset(${p.t}px ${p.r}px ${p.b}px ${p.l}px round ${p.rad}px)`;
          };
          apply();

          if (reduce) {
            const onResize = () => {
              Object.assign(p, box());
              apply();
            };
            window.addEventListener("resize", onResize);
            return () => window.removeEventListener("resize", onResize);
          }

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            p,
            { t: () => box().t, r: () => box().r, b: () => box().b, l: () => box().l, rad: 22 },
            { t: 0, r: 0, b: 0, l: 0, rad: 0, duration: 1, ease: "power2.inOut", onUpdate: apply },
            0,
          )
            .fromTo(".hero-video-inner", { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
            .to(".hero-copy", { yPercent: -14, autoAlpha: 0, filter: "blur(10px)", duration: 0.55 }, 0.05)
            .to(".hero-box-label", { autoAlpha: 0, duration: 0.15 }, 0)
            .fromTo(".hero-shade", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7)
            .fromTo(
              ".hero-full-line",
              { autoAlpha: 0, yPercent: 60 },
              { autoAlpha: 1, yPercent: 0, duration: 0.3, stagger: 0.08 },
              0.78,
            )
            .to({}, { duration: 0.25 }); // hold at fullscreen
        },
      );

      return () => {
        off();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative h-[230vh] md:h-[260vh]">
      <div className="hero-stage sticky top-0 h-svh overflow-hidden">
        {/* ambient glow */}
        <div className="pointer-events-none absolute -top-[30vmax] -right-[20vmax] h-[70vmax] w-[70vmax] rounded-full bg-indigo/40 blur-[140px]" />
        <div className="pointer-events-none absolute top-1/2 -left-[20vmax] h-[40vmax] w-[40vmax] rounded-full bg-brand/10 blur-[120px]" />

        {/* copy */}
        <div className="hero-copy container-x relative z-10 flex h-full flex-col pt-28 pb-8 md:pt-32">
          <div className="hero-fade flex items-center justify-between text-[11px] tracking-[0.3em] text-muted uppercase md:text-xs">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
              {hero.eyebrow}
            </span>
            <span className="hidden md:inline">Scroll to explore ↓</span>
          </div>

          <h1 className="display mt-8 text-[min(13.5vw,7vh)] md:mt-10 md:text-[min(9.4vw,14vh)]">
            {hero.lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.05em]">
                <span className={`hero-line-inner block ${i === 1 ? "md:pl-[14vw]" : ""} ${i === 2 ? "md:text-right" : ""}`}>
                  <Emph text={line} className="serif-em text-brand lowercase" />
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-6 flex flex-col gap-6 md:mt-auto md:ml-auto md:w-[40%] md:pb-[2vh]">
            <p className="hero-fade max-w-md text-sm leading-relaxed text-paper/75 md:text-base [@media(max-width:767px)_and_(max-height:700px)]:hidden">
              {hero.sub}
            </p>
            <div className="hero-fade hero-cta">
              <CTAButton label={brand.ctaPrimary} />
            </div>
          </div>
        </div>

        {/* scroll-scaling video */}
        <div className="hero-media-wrap absolute inset-0 z-20">
          <div
            className="hero-media absolute inset-0 overflow-hidden bg-surface"
            style={{
              clipPath:
                "inset(calc(100vh - 6vh - 30vw * 9 / 16) 66vw 6vh 4vw round 22px)",
            }}
            data-cursor="Watch"
          >
            <div className="hero-video-inner h-full w-full scale-[1.3]">
              <LazyVideo src={hero.video.src} poster={hero.video.poster} eager />
            </div>
            <div className="hero-shade absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-ink/30 opacity-0" />

            <div className="hero-box-label pointer-events-none absolute bottom-[calc(6vh+1rem)] left-[calc(4vw+1rem)] flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[10px] tracking-[0.25em] uppercase backdrop-blur max-md:bottom-[calc(4vh+1rem)] max-md:left-[calc(7vw+1rem)]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Showreel
            </div>

            <div className="container-x pointer-events-none absolute inset-x-0 bottom-[10vh] md:bottom-[12vh]">
              {hero.fullscreenLine.map((l, i) => (
                <p
                  key={i}
                  className="hero-full-line display text-[11vw] opacity-0 md:text-[7vw]"
                >
                  <Emph text={l} className="serif-em text-brand lowercase" />
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
