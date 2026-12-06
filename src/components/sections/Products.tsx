"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { products } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";
import LazyVideo from "@/components/ui/LazyVideo";
import CTAButton from "@/components/ui/CTAButton";
import KeepCase from "@/components/ui/KeepCase";

const total = String(products.items.length).padStart(2, "0");

/**
 * Sticky split layout (desktop): a sticky video frame on the left switches to whichever
 * product is crossing the middle of the viewport on the right.
 * Mobile: a plain stacked list with an inline video per product.
 */
export default function Products() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".prod-item");

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const triggers = items.map((item, i) =>
          ScrollTrigger.create({
            trigger: item,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => self.isActive && setActive(i),
          }),
        );
        return () => triggers.forEach((t) => t.kill());
      });

      if (!prefersReducedMotion()) {
        items.forEach((item) => {
          gsap.from(item.querySelectorAll(".prod-reveal"), {
            y: 40,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: item, start: "top 72%" },
          });
        });
      }

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="products" className="relative z-10 bg-ink py-28 md:py-40">
      <div className="pointer-events-none absolute top-0 right-0 h-[50vmax] w-[50vmax] rounded-full bg-indigo/25 blur-[140px]" />

      <div className="container-x relative">
        {/* header */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6">{products.eyebrow}</p>
            <div className="relative inline-block">
              <SplitReveal as="h2" className="display text-[19vw] md:text-[11vw]">
                {products.title}
              </SplitReveal>
              <span className="absolute top-[0.4em] -right-14 font-sans text-xl font-semibold text-brand md:-right-20 md:text-3xl">
                ({total})
              </span>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-paper/70 md:col-span-4 md:col-start-9 md:pb-6">
            {products.intro}
          </p>
        </div>

        <div className="mt-16 md:mt-24 md:grid md:grid-cols-12 md:gap-12">
          {/* sticky media (desktop) */}
          <div className="hidden md:col-span-5 md:block">
            <div
              className="sticky top-[12vh] h-[76vh] overflow-hidden rounded-[28px] border border-line bg-surface"
              data-cursor="View"
            >
              {products.items.map((p, i) => (
                <div
                  key={p.no}
                  aria-hidden={active !== i}
                  className={`absolute inset-0 transition-[opacity,scale] duration-1000 ease-expo motion-reduce:transition-none ${
                    active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                >
                  <LazyVideo src={p.video.src} poster={p.video.poster} playing={active === i} />
                </div>
              ))}
              <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-ink/40" />

              {/* rolling number */}
              <div className="absolute top-6 left-6 flex items-start gap-3 md:top-8 md:left-8">
                <div className="h-[0.95em] overflow-hidden text-[9vw]">
                  <div
                    className="transition-transform duration-700 ease-expo motion-reduce:transition-none"
                    // move by exactly one number's height (each row is 0.95em tall)
                    style={{ transform: `translateY(-${active * 0.95}em)` }}
                  >
                    {products.items.map((p) => (
                      <span
                        key={p.no}
                        className="display block h-[0.95em] leading-[0.95] text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)]"
                      >
                        {p.no}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="pt-1 text-sm font-semibold tracking-[0.2em] text-muted">/ {total}</span>
              </div>

              {/* active product label + progress */}
              <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8">
                <p className="font-serif text-2xl text-brand italic">{products.items[active].tagline}</p>
                <div className="mt-5 flex gap-2">
                  {products.items.map((p, i) => (
                    <span key={p.no} className="h-0.5 flex-1 overflow-hidden bg-paper/20">
                      <span
                        className={`block h-full origin-left bg-brand transition-transform duration-700 ease-expo ${
                          i <= active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* product list */}
          <div className="md:col-span-7">
            {products.items.map((p) => (
              <article
                key={p.no}
                className="prod-item flex flex-col justify-center border-t border-line py-12 first:border-t-0 md:min-h-[80vh] md:py-16 md:first:pt-0"
              >
                {/* inline video (mobile) */}
                <div className="relative mb-8 aspect-video overflow-hidden rounded-2xl md:hidden">
                  <LazyVideo src={p.video.src} poster={p.video.poster} />
                  <span className="display absolute bottom-2 left-4 text-6xl text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)]">
                    {p.no}
                  </span>
                </div>

                <p className="prod-reveal text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                  Product {p.no}
                  {"fullName" in p && p.fullName ? <span className="text-muted"> — <KeepCase text={p.fullName} /></span> : null}
                </p>
                <SplitReveal as="h3" className="display mt-4 text-[12vw] md:text-[5vw]">
                  <KeepCase text={p.name} />
                </SplitReveal>
                <p className="prod-reveal mt-3 font-serif text-3xl text-brand italic md:text-4xl">{p.tagline}</p>
                <p className="prod-reveal mt-6 max-w-2xl text-paper/75 md:text-lg">{p.intro}</p>

                <ul className="mt-8 space-y-4">
                  {p.points.map((pt) => (
                    <li
                      key={pt.lead}
                      className="prod-reveal flex gap-4 border-b border-line pb-4 text-paper/75 md:text-lg"
                    >
                      <span className="mt-0.5 text-brand" aria-hidden>
                        ✦
                      </span>
                      <span>
                        <strong className="font-semibold text-paper">{pt.lead}</strong> — {pt.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="prod-reveal mt-10">
                  <CTAButton label="Explore this product" variant="outline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
