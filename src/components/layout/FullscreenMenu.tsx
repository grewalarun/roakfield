"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { brand, nav, services, menuVideos } from "@/content/site";
import { useRouter } from "next/navigation";
import { getLenis, navigateTo } from "@/lib/scroll";
import CTAButton from "@/components/ui/CTAButton";

const EASE = [0.76, 0, 0.24, 1] as const;

// One background clip per nav item (cycles through service + menu clips).
const linkVideos = [
  menuVideos[0],
  "/videos/branding.mp4", // Products
  services[0].video.src,
  services[3].video.src,
  services[4].video.src,
  services[6].video.src,
  menuVideos[1],
];

export default function FullscreenMenu({
  open,
  origin,
  onClose,
}: {
  open: boolean;
  origin: { x: number; y: number };
  onClose: () => void;
}) {
  const [active, setActive] = useState<number | null>(null);

  const router = useRouter();
  const go = (href: string) => {
    onClose();
    getLenis()?.start();
    // let the menu start closing before we scroll / route
    setTimeout(() => navigateTo(href, router.push), 350);
  };

  const r = typeof window !== "undefined" ? Math.hypot(window.innerWidth, window.innerHeight) : 3000;
  const closed = `circle(0px at ${origin.x}px ${origin.y}px)`;
  const opened = `circle(${r}px at ${origin.x}px ${origin.y}px)`;

  return (
    <AnimatePresence onExitComplete={() => setActive(null)}>
      {open && (
        <motion.div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          className="fixed inset-0 z-[70] overflow-y-auto bg-ink"
          initial={{ clipPath: closed }}
          animate={{ clipPath: opened }}
          exit={{ clipPath: closed }}
          transition={{ duration: 0.95, ease: EASE }}
        >
          {/* background: indigo glow + hover video */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-1/3 -right-1/4 h-[90vmax] w-[90vmax] rounded-full bg-indigo/50 blur-[120px]" />
            <AnimatePresence>
              {active !== null && (
                <motion.video
                  key={active}
                  src={linkVideos[active]}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.15 }}
                  animate={{ opacity: 0.35, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
          </div>

          <div className="container-x relative flex min-h-full flex-col justify-between gap-12 pt-28 pb-10 md:pt-32">
            <nav aria-label="Primary">
              <ul className="group/list" onMouseLeave={() => setActive(null)}>
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-line">
                    <motion.a
                      href={`/${item.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.href);
                      }}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={`display flex items-baseline gap-4 py-2 text-[13vw] transition-[color,opacity,padding] duration-500 ease-expo hover:pl-4 hover:text-brand md:gap-8 md:text-[min(6.4vw,9vh)] md:hover:pl-10 ${
                        active !== null && active !== i ? "opacity-30" : ""
                      }`}
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-110%", transition: { duration: 0.45, ease: EASE, delay: i * 0.02 } }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.06 }}
                    >
                      <span className="font-sans text-xs font-semibold tracking-widest text-muted md:text-sm">
                        0{i + 1}
                      </span>
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="grid gap-8 text-sm md:grid-cols-4 md:items-end"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
            >
              <div>
                <p className="eyebrow mb-2">Phone</p>
                <a href={brand.phoneHref} className="hover:text-brand">
                  {brand.phone}
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2">Email</p>
                <a href={brand.emailHref} className="hover:text-brand">
                  {brand.email}
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2">Office</p>
                <p className="text-paper/80">
                  {brand.address[0]}
                  <br />
                  {brand.address[1]}
                </p>
              </div>
              <div className="md:justify-self-end">
                <CTAButton label={brand.ctaPrimary} onClick={() => go("#contact")} target="#contact" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
