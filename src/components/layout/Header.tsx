"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis, onIntroDone, scrollToTarget } from "@/lib/scroll";
import { brand } from "@/content/site";
import Logo from "@/components/ui/Logo";
import CTAButton from "@/components/ui/CTAButton";
import FullscreenMenu from "./FullscreenMenu";

export default function Header() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const pathname = usePathname();
  // Close the menu whenever the route changes (state adjusted during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useGSAP(
    () => {
      gsap.set(bar.current, { yPercent: -120 });
      const off = onIntroDone(() =>
        gsap.to(bar.current, { yPercent: 0, duration: 1, ease: "expo.out", delay: 0.6 }),
      );

      // Hide on scroll down, reveal on scroll up.
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          if (openRef.current) return;
          const hide = self.direction === 1 && self.scroll() > 240;
          gsap.to(bar.current, {
            yPercent: hide ? -120 : 0,
            duration: 0.6,
            ease: "expo.out",
            overwrite: "auto",
          });
          bar.current?.classList.toggle("is-scrolled", self.scroll() > 40);
        },
      });
      return () => {
        off();
        st.kill();
      };
    },
    { scope: root },
  );

  // Lock scroll, Esc to close, keep focus inside header+menu while open.
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      gsap.to(bar.current, { yPercent: 0, duration: 0.4 });
    } else {
      lenis?.start();
    }
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !root.current) return;
      const focusables = Array.from(
        root.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = () => {
    const r = toggleRef.current?.getBoundingClientRect();
    if (r) setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setOpen((o) => !o);
  };

  return (
    <header ref={root}>
      <div
        ref={bar}
        className="container-x fixed inset-x-0 top-0 z-[80] flex items-center justify-between py-4 transition-[background-color,backdrop-filter] duration-500 md:py-5 [&.is-scrolled]:bg-ink/60 [&.is-scrolled]:backdrop-blur-md"
      >
        <Link
          href="/"
          aria-label="Roakfield — home"
          onClick={(e) => {
            setOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              scrollToTarget(0);
            }
          }}
          className="relative z-10"
        >
          <Logo />
        </Link>

        <div className="relative z-10 flex items-center gap-3 md:gap-5">
          <div className="hidden md:block">
            <CTAButton
              label={brand.ctaPrimary}
              variant="outline"
              onClick={() => setOpen(false)}
              className="!py-3"
            />
          </div>
          <button
            ref={toggleRef}
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="group flex items-center gap-3 rounded-full bg-paper py-3 pr-3 pl-5 text-ink"
          >
            <span className="relative h-4 w-[3.6rem] overflow-hidden text-left text-xs font-bold tracking-[0.2em] uppercase">
              <span
                className={`block transition-transform duration-500 ease-expo ${open ? "-translate-y-full" : ""}`}
              >
                Menu
              </span>
              <span
                className={`absolute top-full left-0 block transition-transform duration-500 ease-expo ${open ? "-translate-y-full" : ""}`}
              >
                Close
              </span>
            </span>
            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-brand">
              <span
                className={`absolute h-[2px] w-3.5 bg-paper transition-transform duration-500 ease-expo ${open ? "rotate-45" : "-translate-y-[3px]"}`}
              />
              <span
                className={`absolute h-[2px] w-3.5 bg-paper transition-transform duration-500 ease-expo ${open ? "-rotate-45" : "translate-y-[3px]"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <FullscreenMenu open={open} origin={origin} onClose={() => setOpen(false)} />
    </header>
  );
}
