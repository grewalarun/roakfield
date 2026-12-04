"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { whyUs } from "@/content/site";

export default function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Pinned hook: characters light up and the line scales in while scrolling the tall wrapper.
      const split = SplitText.create(".why-hook", { type: "words,chars" });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".why-pin", start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo(".why-hook", { scale: 0.8 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo(split.chars, { opacity: 0.08 }, { opacity: 1, stagger: 0.02, ease: "none", duration: 0.6 }, 0)
        .fromTo(".why-story p", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.2, duration: 0.4 }, 0.55);

      gsap.from(".why-point", {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".why-points", start: "top 80%" },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative z-10 bg-ink">
      <div className="why-pin relative h-[260vh]">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,10,140,0.45),transparent_65%)]" />
          <div className="container-x relative">
            <p className="eyebrow mb-8">{whyUs.eyebrow}</p>
            <h2 className="why-hook display origin-left text-[15vw] md:text-[9vw]">
              What if <span className="text-brand">leads</span> aren’t the{" "}
              <span className="serif-em text-brand">problem?</span>
            </h2>
            <div className="why-story mt-10 grid gap-6 text-paper/75 md:mt-14 md:grid-cols-2 md:gap-12 md:text-lg">
              {whyUs.story.map((s, i) => (
                <p key={i}>{s}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-x pb-28 md:pb-40">
        <div className="why-points grid gap-4 md:grid-cols-3 md:gap-6">
          {whyUs.points.map((p, i) => (
            <article
              key={p.title}
              className="why-point group relative overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:p-10"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-700 ease-expo group-hover:scale-y-100" />
              <div className="relative">
                <span className="display text-6xl text-brand transition-colors duration-700 group-hover:text-ink">
                  0{i + 1}
                </span>
                <h3 className="display mt-8 text-4xl md:text-[2.6vw]">{p.title}</h3>
                <p className="mt-4 text-paper/70 transition-colors duration-700 group-hover:text-paper">
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex items-center justify-center">
          <div className="relative grid h-44 w-44 place-items-center md:h-52 md:w-52">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="why-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text className="fill-paper text-[13px] font-semibold tracking-[0.3em] uppercase">
                <textPath href="#why-circle">{whyUs.badge} • {whyUs.badge} •</textPath>
              </text>
            </svg>
            <span className="display text-5xl text-brand">₹</span>
          </div>
        </div>
      </div>
    </section>
  );
}
