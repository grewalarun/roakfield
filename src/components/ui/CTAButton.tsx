"use client";

import { scrollToTarget } from "@/lib/scroll";
import Magnetic from "./MagneticButton";

type Variant = "solid" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid: "bg-brand text-paper",
  outline: "border border-paper/30 text-paper",
  ghost: "text-paper",
};

const fills: Record<Variant, string> = {
  solid: "bg-paper",
  outline: "bg-brand",
  ghost: "bg-brand",
};

/** Pill CTA with a rising fill and sliding arrow. Scrolls to `#contact` by default. */
export default function CTAButton({
  label,
  target = "#contact",
  variant = "solid",
  className = "",
  onClick,
  magnetic = true,
}: {
  label: string;
  target?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  magnetic?: boolean;
}) {
  const btn = (
    <button
      type="button"
      data-cursor="hide"
      onClick={() => {
        onClick?.();
        scrollToTarget(target);
      }}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide uppercase transition-colors duration-500 md:px-7 md:py-4 ${styles[variant]} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full rounded-[inherit] transition-transform duration-500 ease-expo group-hover:translate-y-0 ${fills[variant]}`}
      />
      <span
        className={`relative z-10 transition-colors duration-500 ${
          variant === "solid" ? "group-hover:text-ink" : ""
        }`}
      >
        {label}
      </span>
      <span className="relative z-10 grid h-6 w-6 place-items-center overflow-hidden">
        <Arrow className="transition-transform duration-500 ease-expo group-hover:translate-x-6 group-hover:-translate-y-6" />
        <Arrow
          className={`absolute -translate-x-6 translate-y-6 transition-transform duration-500 ease-expo group-hover:translate-x-0 group-hover:translate-y-0 ${
            variant === "solid" ? "text-brand" : ""
          }`}
        />
      </span>
    </button>
  );
  return magnetic ? <Magnetic strength={0.25}>{btn}</Magnetic> : btn;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
