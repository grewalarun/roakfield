"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { segments } from "@/content/site";
import SplitReveal from "@/components/ui/SplitReveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function WhoWeServe() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number>(0);
  const [hover, setHover] = useState<number | null>(null);

  // Cursor-following video preview (desktop only)
  useGSAP(
    () => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const el = preview.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      const list = root.current!.querySelector<HTMLElement>(".wws-list")!;
      const move = (e: PointerEvent) => {
        const r = list.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };
      list.addEventListener("pointermove", move);
      return () => list.removeEventListener("pointermove", move);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="who-we-serve" className="relative z-10 bg-ink py-28 md:py-40">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-6">Who we serve</p>
            <SplitReveal as="h2" className="display text-[15vw] md:text-[8vw]">
              Built for growth-minded leaders
            </SplitReveal>
          </div>
          <p className="text-paper/60 md:col-span-3 md:col-start-10 md:pb-4">
            Tap a segment to see the challenge we solve and how we help.
          </p>
        </div>

        <div className="wws-list relative mt-16 border-t border-line md:mt-24" onMouseLeave={() => setHover(null)}>
          {/* floating preview */}
          <div
            ref={preview}
            className={`pointer-events-none absolute top-0 left-0 z-20 hidden h-56 w-80 overflow-hidden rounded-2xl transition-[opacity,scale] duration-500 ease-expo md:block ${
              hover !== null && hover !== open ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          >
            <AnimatePresence initial={false}>
              {hover !== null && (
                <motion.video
                  key={hover}
                  src={segments[hover].video}
                  muted
                  loop
                  autoPlay
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              )}
            </AnimatePresence>
          </div>

          {segments.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.name} className="border-b border-line" onMouseEnter={() => setHover(i)}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`seg-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group flex w-full items-center gap-6 py-6 text-left md:py-8"
                >
                  <span className="text-sm font-semibold tracking-widest text-muted">0{i + 1}</span>
                  <span
                    className={`display flex-1 text-[10vw] transition-[color,transform] duration-500 ease-expo group-hover:translate-x-3 md:text-[5.4vw] ${
                      isOpen ? "text-brand" : "text-paper"
                    }`}
                  >
                    {s.name}
                  </span>
                  <span
                    className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-500 md:h-16 md:w-16 ${
                      isOpen ? "border-brand bg-brand" : "border-line group-hover:border-paper"
                    }`}
                  >
                    <span className="absolute h-0.5 w-4 bg-paper" />
                    <span
                      className={`absolute h-4 w-0.5 bg-paper transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`seg-${i}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 md:grid-cols-12 md:pb-12">
                        <div className="md:col-span-5 md:col-start-2">
                          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-muted uppercase">
                            The challenge
                          </p>
                          <p className="font-serif text-2xl leading-snug italic md:text-3xl">{s.challenge}</p>
                        </div>
                        <div className="rounded-2xl border border-brand/30 bg-brand/5 p-6 md:col-span-5 md:col-start-8">
                          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                            How we help
                          </p>
                          <p className="text-paper/85 md:text-lg">{s.help}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
