"use client";

import { brand, cta } from "@/content/site";
import { scrollToTarget } from "@/lib/scroll";
import Marquee from "@/components/ui/Marquee";
import Magnetic from "@/components/ui/MagneticButton";

export default function CTABand() {
  return (
    <section className="relative z-10 overflow-hidden bg-brand py-16 text-paper md:py-24">
      <Marquee speed={30}>
        {[0, 1].map((k) => (
          <span key={k} className="display flex items-center gap-[4vw] pr-[4vw] text-[20vw] md:text-[12vw]">
            {cta.title}
            <span className="serif-em text-ink">✦</span>
          </span>
        ))}
      </Marquee>

      <div className="container-x mt-12 flex flex-col items-start justify-between gap-10 md:mt-16 md:flex-row md:items-center">
        <p className="max-w-xl text-lg md:text-2xl">{cta.text}</p>
        <Magnetic strength={0.4}>
          <button
            type="button"
            data-cursor="hide"
            onClick={() => scrollToTarget("#contact")}
            className="group relative grid h-40 w-40 place-items-center rounded-full bg-ink text-center md:h-48 md:w-48"
          >
            <span className="absolute inset-0 scale-0 rounded-full bg-paper transition-transform duration-700 ease-expo group-hover:scale-100" />
            <span className="relative px-6 text-sm font-bold tracking-[0.15em] uppercase transition-colors duration-500 group-hover:text-ink">
              {brand.ctaPrimary}
            </span>
          </button>
        </Magnetic>
      </div>
    </section>
  );
}
