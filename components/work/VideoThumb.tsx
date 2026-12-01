"use client";
import { useEffect, useRef, useState } from "react";
import type { Asset } from "@/lib/types";

/** Lazy video: loads only near the viewport, plays (muted) while in view or on hover. */
export function VideoThumb({ asset, className = "" }: { asset: Asset; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setLoad(true);
        if (reduce) return;
        if (e.intersectionRatio > 0.6) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: [0, 0.6], rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={load ? asset.src : undefined}
      poster={asset.poster}
      muted
      loop
      playsInline
      preload="none"
      width={asset.width}
      height={asset.height}
      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
      className={className}
      aria-hidden
    />
  );
}
