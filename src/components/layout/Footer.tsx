"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { navigateTo, scrollToTarget } from "@/lib/scroll";
import { brand, nav, services } from "@/content/site";
import { Arrow } from "@/components/ui/CTAButton";
import { LogoMark } from "@/components/ui/Logo";

const WORD = ["R", "O", "A", "K", "F", "I", "E", "L", "D"];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".ft-letter", {
        yPercent: 100,
        ease: "expo.out",
        stagger: 0.05,
        duration: 1.4,
        scrollTrigger: { trigger: ".ft-word", start: "top 95%" },
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line bg-ink pt-20">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Roakfield Business Consultants</p>
          <p className="max-w-sm font-serif text-2xl leading-snug text-paper/90 italic">
            {brand.tagline}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-2">
          <p className="mb-4 text-xs tracking-[0.25em] text-muted uppercase">Explore</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={`/${n.href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(n.href, router.push);
                  }}
                  className="group inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-brand"
                >
                  <span className="h-px w-0 bg-brand transition-all duration-500 group-hover:w-5" />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services" className="md:col-span-3">
          <p className="mb-4 text-xs tracking-[0.25em] text-muted uppercase">Services</p>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-brand"
                >
                  <span className="h-px w-0 bg-brand transition-all duration-500 group-hover:w-5" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="mb-4 text-xs tracking-[0.25em] text-muted uppercase">Get in touch</p>
          <ul className="space-y-2 text-paper/80">
            <li>
              <a className="hover:text-brand" href={brand.phoneHref}>
                {brand.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href={brand.emailHref}>
                {brand.email}
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href={brand.mapHref} target="_blank" rel="noreferrer">
                {brand.address.join(", ")}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ft-word display mt-16 flex justify-center overflow-hidden pb-[1.5vw] leading-[0.85] text-brand select-none">
        {WORD.map((l, i) => (
          <span key={i} className="ft-letter inline-block text-[19vw]">
            {l === "O" ? (
              <LogoMark className="mx-[0.02em] inline-block h-[0.72em] w-[0.72em] align-[0.02em]" />
            ) : (
              l
            )}
          </span>
        ))}
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-line py-6 text-xs text-muted md:flex-row md:items-center">
        <p>© 2026 Roakfield Business Consultants. All rights reserved.</p>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="group inline-flex items-center gap-2 tracking-[0.2em] uppercase hover:text-paper"
        >
          Back to top
          <Arrow className="-rotate-45 transition-transform duration-500 group-hover:-translate-y-1" />
        </button>
      </div>
    </footer>
  );
}
