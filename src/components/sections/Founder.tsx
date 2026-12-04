"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { founder } from "@/content/site";
import Emph from "@/components/ui/Emph";
import CTAButton from "@/components/ui/CTAButton";

export default function Founder() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Rotating title words (runs even with reduced motion, but without movement)
      const words = gsap.utils.toArray<HTMLElement>(".fd-title");
      const reduce = prefersReducedMotion();
      gsap.set(words, { yPercent: 100, autoAlpha: 0 });
      gsap.set(words[0], { yPercent: 0, autoAlpha: 1 });
      const cycle = gsap.timeline({ repeat: -1 });
      words.forEach((w, i) => {
        const nxt = words[(i + 1) % words.length];
        cycle
          .to(w, { yPercent: reduce ? 0 : -100, autoAlpha: 0, duration: 0.6, ease: "expo.in" }, "+=1.8")
          .fromTo(
            nxt,
            { yPercent: reduce ? 0 : 100, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out" },
          );
      });

      if (reduce) return;

      // Portrait reveal + parallax
      gsap.fromTo(
        ".fd-photo",
        { clipPath: "inset(100% 0% 0% 0% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".fd-photo", start: "top 80%" },
        },
      );
      gsap.fromTo(
        ".fd-photo-img",
        { yPercent: -8, scale: 1.2 },
        {
          yPercent: 8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: ".fd-photo", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.from(".fd-badge", {
        scale: 0,
        rotate: -90,
        duration: 1.2,
        ease: "back.out(1.6)",
        stagger: 0.15,
        scrollTrigger: { trigger: ".fd-photo", start: "top 50%" },
      });

      // Name: characters drop in
      const name = SplitText.create(".fd-name", { type: "chars", mask: "chars" });
      gsap.from(name.chars, {
        yPercent: 110,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.04,
        scrollTrigger: { trigger: ".fd-name", start: "top 85%" },
      });

      gsap.from(".fd-bio > *", {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".fd-bio", start: "top 80%" },
      });

      return () => name.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="founder" className="relative z-10 overflow-hidden bg-ink py-28 md:py-40">
      <div className="pointer-events-none absolute -right-[20vmax] bottom-0 h-[60vmax] w-[60vmax] rounded-full bg-indigo/35 blur-[140px]" />

      <div className="container-x relative grid gap-14 md:grid-cols-12 md:gap-10">
        {/* portrait */}
        <div className="relative md:col-span-5">
          <div className="md:sticky md:top-[12vh]">
            <div
              className="fd-photo relative aspect-[493/736] overflow-hidden rounded-[28px] bg-surface"
              data-cursor={founder.name.split(" ")[0]}
            >
              <Image
                src={founder.photo}
                alt={`${founder.name}, ${founder.role}`}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="fd-photo-img object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 text-xs tracking-[0.3em] text-paper/80 uppercase">
                Founder &amp; CEO
              </p>
            </div>

            <div className="fd-badge absolute -top-6 -right-4 grid h-28 w-28 place-items-center rounded-full bg-brand text-center md:-right-8 md:h-32 md:w-32">
              <p className="display text-4xl leading-none">30+</p>
              <p className="-mt-4 text-[10px] font-semibold tracking-[0.2em] uppercase">Years</p>
            </div>
            <div className="fd-badge absolute bottom-16 -left-3 rounded-full border border-line bg-ink/80 px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur md:-left-8">
              Ex-Apple · Ex-Bose
            </div>
          </div>
        </div>

        {/* story */}
        <div className="md:col-span-7 md:pl-6">
          <p className="eyebrow mb-6">{founder.eyebrow}</p>
          <h2 className="fd-name display text-[22vw] md:text-[10vw]">{founder.name}</h2>
          <p className="mt-4 text-sm tracking-[0.2em] text-muted uppercase">{founder.role}</p>

          <div className="relative mt-6 h-[1.3em] overflow-hidden font-serif text-3xl text-brand italic md:text-5xl">
            {founder.titles.map((t) => (
              <span key={t} className="fd-title absolute inset-x-0 top-0 block">
                {t}
              </span>
            ))}
          </div>

          <blockquote className="mt-12 border-l-2 border-brand pl-6 text-2xl leading-snug font-semibold md:text-4xl">
            “<Emph text={founder.quote} />”
          </blockquote>

          <div className="fd-bio mt-12 space-y-5 text-paper/70 md:text-lg">
            {founder.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-4">
              {founder.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-line bg-surface/60 px-4 py-2 text-xs tracking-wider text-paper uppercase"
                >
                  {h}
                </li>
              ))}
            </ul>
            <div className="pt-6">
              <CTAButton label="Book a call with Raja" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
