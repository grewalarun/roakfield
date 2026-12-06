"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { about } from "@/content/site";
import Emph from "@/components/ui/Emph";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Manifesto: words fill in as you scroll.
      const split = SplitText.create(".about-manifesto", { type: "words", wordsClass: "about-word" });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".about-manifesto", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );

      gsap.from(".about-body", {
        y: 40,
        autoAlpha: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".about-body", start: "top 85%" },
      });

      // Stat cards
      gsap.from(".stat-card", {
        y: 80,
        autoAlpha: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".stats", start: "top 80%" },
      });

      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = Number(el.dataset.value);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
      });

      gsap.fromTo(
        ".stat-ring",
        { strokeDashoffset: 302 },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".stat-ring", start: "top 85%" },
        },
      );

      gsap.from(".stat-word span", {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: ".stat-word", start: "top 85%" },
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative z-10 bg-ink py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-10">{about.eyebrow}</p>
        <p className="about-manifesto max-w-[22ch] text-[8.5vw] leading-[1.05] font-semibold tracking-tight md:max-w-[26ch] md:text-[4.6vw]">
          <Emph text={about.manifesto} />
        </p>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
          <div className="about-body md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-paper/70 md:text-xl">{about.body}</p>
            <p className="mt-6 font-serif text-2xl leading-snug text-brand italic md:text-3xl">{about.signoff}</p>
          </div>
        </div>

        <div className="stats mt-20 grid gap-4 md:mt-28 md:grid-cols-3 md:gap-6">
          {about.stats.map((s) => (
            <article
              key={s.label}
              className="stat-card group relative overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-brand/60 md:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              <div className="relative flex h-40 items-center md:h-48">
                {s.kind === "count" && (
                  <p className="display text-[30vw] text-paper md:text-[10vw]">
                    <span className="stat-num" data-value={s.value}>
                      0
                    </span>
                    <span className="text-brand">{s.suffix}</span>
                  </p>
                )}
                {s.kind === "ring" && (
                  <div className="relative grid h-40 w-40 place-items-center md:h-48 md:w-48">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                      <circle cx="50" cy="50" r="48" fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
                      <circle
                        className="stat-ring"
                        cx="50"
                        cy="50"
                        r="48"
                        fill="none"
                        stroke="var(--color-brand)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="302"
                        strokeDashoffset="0"
                      />
                    </svg>
                    <p className="display text-6xl md:text-7xl">
                      <span className="stat-num" data-value={s.value}>
                        360
                      </span>
                      <span className="text-brand">{s.suffix}</span>
                    </p>
                  </div>
                )}
                {s.kind === "word" && (
                  <p className="stat-word display flex overflow-hidden text-[18vw] md:text-[6.4vw]">
                    {s.label.split("").map((c, i) => (
                      <span key={i} className={`inline-block ${c === "-" ? "text-brand" : ""}`}>
                        {c}
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                {s.kind === "word" ? "Execution" : s.label}
              </p>
              <p className="mt-2 text-paper/70">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
