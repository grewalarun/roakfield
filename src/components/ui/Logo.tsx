import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="Roakfield"
      width={509}
      height={67}
      priority
      className={`h-auto w-[132px] md:w-[150px] ${className}`}
    />
  );
}

/** The circular "O" brand mark, drawn in SVG (indigo disc + red/white speed slashes). */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <clipPath id="rf-mark-clip">
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="var(--color-indigo)" />
      <g clipPath="url(#rf-mark-clip)">
        <path d="M-10 66 L62 30 L70 38 L-2 74 Z" fill="var(--color-brand)" />
        <path d="M-10 84 L50 54 L56 61 L-4 91 Z" fill="var(--color-paper)" />
      </g>
    </svg>
  );
}
