"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Asset, BeforeAfterPair } from "@/lib/types";
import { LI_WORK } from "@/content/linkedin";
import { ProfileFrame } from "../ProfileFrame";
import { GalleryCard, EmptyFolder } from "../work/GalleryCard";
import { Lightbox } from "../work/Lightbox";
import { BeforeAfter } from "./BeforeAfter";

export function LiWorkTabs({
  data,
  pairs,
  headshot,
}: {
  data: Record<string, Asset[]>;
  pairs: BeforeAfterPair[];
  headshot?: Asset;
}) {
  const tabs = LI_WORK.tabs;
  const [active, setActive] = useState(tabs[0].id);
  const [open, setOpen] = useState<number | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = data[active] ?? [];
  const tab = tabs.find((t) => t.id === active)!;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (i + d + tabs.length) % tabs.length;
    setActive(tabs[n].id);
    refs.current[n]?.focus();
  };

  return (
    <div>
      {/* Phones: tabs sit in a 2-column card (like the main work filters), no sideways swiping */}
      <div>
        <div
          role="tablist"
          aria-label="LinkedIn work"
          className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-[22px] bg-white p-1.5 shadow-lift ring-1 ring-navy/5 sm:flex sm:w-max sm:max-w-none sm:gap-2 sm:rounded-none sm:bg-transparent sm:p-0 sm:shadow-none sm:ring-0"
        >
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`li-tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls="li-panel"
              tabIndex={active === t.id ? 0 : -1}
              onKeyDown={(e) => onKey(e, i)}
              onClick={() => {
                setActive(t.id);
                setOpen(null);
              }}
              className={`min-h-11 rounded-full px-3 py-2.5 text-[13px] font-semibold leading-tight transition-all [&:last-child:nth-child(odd)]:col-span-2 sm:min-h-0 sm:shrink-0 sm:px-5 sm:text-sm ${
                active === t.id ? "bg-blue-ink text-white shadow-[0_10px_24px_-12px_rgb(0_112_204/0.9)]" : "text-navy hover:bg-mist sm:bg-mist sm:hover:bg-line"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id="li-panel"
          role="tabpanel"
          aria-labelledby={`li-tab-${active}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-8 sm:mt-10"
        >
          {active === "before-after" ? (
            pairs.length ? (
              <div className="grid gap-6 md:grid-cols-2">
                {pairs.map((p, i) => (
                  <BeforeAfter key={p.name} pair={p} index={i} />
                ))}
              </div>
            ) : (
              <EmptyFolder folder="linkedin/before-after" />
            )
          ) : items.length === 0 ? (
            <EmptyFolder folder={`linkedin/${tab.folder}`} />
          ) : active === "banners" ? (
            <ul className="grid gap-3 md:grid-cols-2 md:gap-6">
              {items.map((a, i) => (
                <li key={a.src}>
                  {/* Phones: just the banner strip, so the list stays short */}
                  <div className="md:hidden">
                    <GalleryCard asset={a} sizes="100vw" label={`Open banner ${i + 1}`} onOpen={() => setOpen(i)} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`Open banner ${i + 1}`}
                    className="hidden w-full text-left transition-transform duration-500 hover:-translate-y-1.5 md:block"
                  >
                    <ProfileFrame banner={a} headshot={headshot} sizes="600px" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className={active === "headshots" ? "grid grid-cols-2 gap-5 md:grid-cols-3" : "columns-2 gap-3 sm:gap-5 lg:columns-3"}>
              {items.map((a, i) => (
                <li key={a.src} className={active === "headshots" ? "" : "mb-3 break-inside-avoid sm:mb-5"}>
                  {active === "headshots" ? (
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      aria-label={`Open headshot ${i + 1}`}
                      className="group relative block aspect-square w-full overflow-hidden rounded-full shadow-soft ring-4 ring-white transition-transform duration-500 hover:-translate-y-1.5"
                    >
                      <Image src={a.src} alt="" fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </button>
                  ) : (
                    <GalleryCard asset={a} label={`Open ${tab.label} ${i + 1}`} onOpen={() => setOpen(i)} />
                  )}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>

      {active !== "before-after" && (
        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} label={tab.label} />
      )}
    </div>
  );
}
