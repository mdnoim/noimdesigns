"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PackageCard } from "./PackageCard";

type Pkg = Omit<React.ComponentProps<typeof PackageCard>, "button">;

/** Phones: compare every price at a glance, tap one to open its full card. Shows the recommended one first. */
export function PackagePicker({ packages, button, label }: { packages: Pkg[]; button: string; label: string }) {
  const [index, setIndex] = useState(() => Math.max(0, packages.findIndex((p) => p.recommended)));
  const pkg = packages[index];
  return (
    <div>
      <p className="mb-3 text-center text-sm font-medium text-white/90">Tap a package to see what&apos;s included</p>
      <div className={`grid gap-2 ${packages.length === 2 ? "grid-cols-2" : "grid-cols-3"}`} role="group" aria-label={`${label} packages`}>
        {packages.map((p, i) => {
          const on = i === index;
          return (
            <button
              key={p.name}
              type="button"
              aria-pressed={on}
              onClick={() => setIndex(i)}
              className={`relative flex min-h-[88px] flex-col items-center justify-center rounded-2xl px-1.5 py-3 text-center transition-all ${
                on ? "bg-yellow text-navy shadow-lift ring-2 ring-white" : "bg-white/15 text-white ring-1 ring-white/30"
              }`}
            >
              {p.recommended && (
                <span className={`absolute -top-2 rounded-full px-2 py-0.5 font-mono text-[9px] font-medium tracking-wider ${on ? "bg-navy text-white" : "bg-yellow text-navy"}`}>
                  POPULAR
                </span>
              )}
              <span className="text-[12px] font-semibold leading-tight">{p.name}</span>
              <span className="mt-1 text-lg font-bold leading-none tracking-[-0.03em]">{p.price}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={pkg.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6"
        >
          <PackageCard {...pkg} button={button} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
