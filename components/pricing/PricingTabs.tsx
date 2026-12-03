"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUTTON_LABEL, PRICING_TABS } from "@/content/pricing";
import { packageLink } from "@/content/site";
import { PackageCard } from "./PackageCard";

export function PricingTabs() {
  const [active, setActive] = useState(PRICING_TABS[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = PRICING_TABS.find((t) => t.id === active)!;
  // Mobile shows one package at a time: default to the recommended one
  const defaultPkg = (id: string) => Math.max(0, PRICING_TABS.find((t) => t.id === id)!.packages.findIndex((p) => p.recommended));
  const [picked, setPicked] = useState<Record<string, number>>({});
  const pkgIndex = picked[tab.id] ?? defaultPkg(tab.id);
  const pkg = tab.packages[pkgIndex];

  // Service cards (PricingLink) ask for a tab to be opened
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = PRICING_TABS.findIndex((t) => t.id === id);
      if (i < 0) return;
      setActive(id);
      // Centre the tab inside the (mobile) scrollable tab bar only; scrollIntoView would also
      // shift the overflow-hidden pricing panel.
      const btn = refs.current[i];
      const bar = btn?.closest(".no-scrollbar");
      if (btn && bar) {
        const b = btn.getBoundingClientRect();
        const s = bar.getBoundingClientRect();
        bar.scrollLeft += b.left + b.width / 2 - (s.left + s.width / 2);
      }
    };
    window.addEventListener("pricing:select", onSelect);
    return () => window.removeEventListener("pricing:select", onSelect);
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (i + d + PRICING_TABS.length) % PRICING_TABS.length;
    setActive(PRICING_TABS[n].id);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div className="no-scrollbar">
        <div
          role="tablist"
          aria-label="Pricing"
          className="mx-auto grid max-w-xl grid-cols-2 gap-1 rounded-[22px] bg-white p-1.5 shadow-lift lg:flex lg:w-max lg:max-w-none lg:rounded-full"
        >
          {PRICING_TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              onKeyDown={(e) => onKey(e, i)}
              onClick={() => setActive(t.id)}
              className={`relative min-h-11 rounded-full px-3 py-2.5 text-[13px] font-semibold leading-tight transition-colors sm:text-sm lg:px-6 ${active === t.id ? "text-white" : "text-navy hover:bg-mist"}`}
            >
              {active === t.id && (
                <motion.span layoutId="pricing-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-8 md:mt-14"
        >
          {/* Mobile: compare all prices at a glance, then open one package */}
          <div className="md:hidden">
            <p className="mb-3 text-center text-sm font-medium text-white/90">Tap a package to see what&apos;s included</p>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={`${tab.label} packages`}>
              {tab.packages.map((p, i) => {
                const on = i === pkgIndex;
                return (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked((m) => ({ ...m, [tab.id]: i }))}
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
                <PackageCard {...pkg} href={packageLink(pkg.name)} button={BUTTON_LABEL} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tablet & desktop: all packages side by side */}
          <div className="hidden items-stretch gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {tab.packages.map((p) => (
              <PackageCard key={p.name} {...p} href={packageLink(p.name)} button={BUTTON_LABEL} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
