"use client";

import { useState } from "react";
import Link from "next/link";
import { services, type Service } from "@/content/site";
import LazyVideo from "@/components/ui/LazyVideo";
import { Arrow } from "@/components/ui/CTAButton";
import KeepCase from "@/components/ui/KeepCase";

/** Previous / next service (wrapping) with hover video, plus a list of all services. */
export default function ServiceNav({ service }: { service: Service }) {
  const i = services.findIndex((s) => s.slug === service.slug);
  const prev = services[(i - 1 + services.length) % services.length];
  const next = services[(i + 1) % services.length];
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section aria-label="More services" className="relative z-10 border-t border-line bg-ink py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {[
            { s: prev, label: "Previous service", dir: "prev" },
            { s: next, label: "Next service", dir: "next" },
          ].map(({ s, label, dir }) => (
            <Link
              key={dir}
              href={`/services/${s.slug}`}
              onMouseEnter={() => setHover(dir)}
              onMouseLeave={() => setHover(null)}
              data-cursor="View"
              className={`group relative flex min-h-[16rem] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-8 md:min-h-[22rem] md:p-10 ${
                dir === "next" ? "md:items-end md:text-right" : ""
              }`}
            >
              <div
                className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-expo ${
                  hover === dir ? "scale-100 opacity-50" : "scale-110 opacity-0"
                }`}
              >
                <LazyVideo src={s.video.src} poster={s.video.poster} playing={hover === dir} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent" />
              <span className="relative inline-flex items-center gap-2 text-xs tracking-[0.25em] text-paper/70 uppercase">
                {dir === "prev" && <Arrow className="-rotate-[135deg]" />}
                {label} · {s.no}
                {dir === "next" && <Arrow className="rotate-45" />}
              </span>
              <span className="display relative text-[11vw] transition-colors duration-500 group-hover:text-brand md:text-[4vw]">
                <KeepCase text={s.title} />
              </span>
            </Link>
          ))}
        </div>

        <nav aria-label="All services" className="mt-14">
          <p className="mb-5 text-xs tracking-[0.25em] text-muted uppercase">All services</p>
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => {
              const current = s.slug === service.slug;
              return (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    aria-current={current ? "page" : undefined}
                    className={`inline-block rounded-full border px-4 py-2 text-xs tracking-wide transition-colors duration-300 ${
                      current
                        ? "border-brand bg-brand text-paper"
                        : "border-line text-paper/75 hover:border-paper/60 hover:text-paper"
                    }`}
                  >
                    {s.no} · {s.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
