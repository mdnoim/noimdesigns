"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUTTON_LABEL, PRICING_TABS } from "@/content/pricing";
import { packageLink } from "@/content/site";
import { PackageCard } from "./PackageCard";
import { PackagePicker } from "./PackagePicker";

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
            <PackagePicker
              key={tab.id}
              label={tab.label}
              button={BUTTON_LABEL}
              packages={tab.packages.map((p) => ({ ...p, href: packageLink(p.name) }))}
            />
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
