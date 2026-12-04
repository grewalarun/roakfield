"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping background video that only plays while on screen.
 * With `eager`, the video preloads immediately (use for the hero only).
 */
export default function LazyVideo({
  src,
  poster,
  className = "",
  eager = false,
  playing = true,
}: {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
  /** extra gate, e.g. only play while hovered */
  playing?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const sync = () => {
      if (visible.current && playing) {
        if (v.preload !== "auto") v.preload = "auto";
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    sync();
    return () => io.disconnect();
  }, [playing]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      autoPlay={eager}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
