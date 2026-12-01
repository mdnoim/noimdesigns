"use client";
import Image from "next/image";
import { useState } from "react";
import type { BeforeAfterPair } from "@/lib/types";

/** Draggable comparison slider. Uses a native range input, so it works with keyboard and touch. */
export function BeforeAfter({ pair, index }: { pair: BeforeAfterPair; index: number }) {
  const [pos, setPos] = useState(50);
  const { before, after } = pair;
  return (
    <figure className="overflow-hidden rounded-[22px] bg-white shadow-lift ring-1 ring-navy/5">
      <div className="relative select-none" style={{ aspectRatio: `${after.width} / ${after.height}` }}>
        <Image src={after.src} alt={`After ${index + 1}`} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before.src} alt={`Before ${index + 1}`} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">Before</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-yellow px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-navy">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-mono text-sm text-navy shadow-lift">
            ‹›
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Before and after comparison ${index + 1}`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
    </figure>
  );
}
