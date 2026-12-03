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
      const bar = btn?.closest(".overflow-x-auto");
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
      <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Pricing" className="mx-auto flex w-max gap-1 rounded-full bg-white p-1.5 shadow-lift">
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
              className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${active === t.id ? "text-white" : "text-navy hover:bg-mist"}`}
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
          className="mt-14 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {tab.packages.map((p) => (
            <PackageCard key={p.name} {...p} href={packageLink(p.name)} button={BUTTON_LABEL} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
