"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Asset } from "@/lib/types";
import { GalleryCard, EmptyFolder } from "./GalleryCard";
import { Lightbox } from "./Lightbox";
import { BEHANCE_LINK_LABEL, WORK_COPY } from "@/content/work";

export type GalleryCategory = {
  id: string;
  label: string;
  tag: string;
  folder: string;
  behance: string;
  items: Asset[];
  industries?: { id: string; label: string; items: Asset[] }[];
};

// Phones: categories sit in a 2-column grid card (like the pricing tabs), an odd last one spans both columns.
// From sm up: the original centred pill row.
const pill = (active: boolean) =>
  `min-h-11 rounded-full px-2 py-2.5 text-[13px] font-semibold leading-tight transition-all duration-300 [&:last-child:nth-child(odd)]:col-span-2 sm:min-h-0 sm:shrink-0 sm:px-4 sm:text-[13.5px] ${
    active
      ? "bg-blue-ink text-white shadow-[0_10px_24px_-12px_rgb(0_112_204/0.9)]"
      : "text-navy hover:bg-mist sm:bg-mist sm:hover:bg-line"
  }`;
// Phones: industry chips in a 3-column grid so every filter is visible without swiping.
const chip = (active: boolean) =>
  `flex min-h-10 items-center justify-center rounded-full border px-2 py-1.5 text-center font-mono text-[10.5px] uppercase leading-tight tracking-wider transition-colors sm:min-h-0 sm:shrink-0 sm:px-3.5 sm:text-[11px] ${
    active ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/40"
  }`;

export function WorkGallery({ categories }: { categories: GalleryCategory[] }) {
  const [catId, setCatId] = useState(categories[0]?.id);
  const [industry, setIndustry] = useState("all");
  const [count, setCount] = useState(WORK_COPY.pageSize);
  const [open, setOpen] = useState<number | null>(null);

  const cat = categories.find((c) => c.id === catId)!;
  const items = useMemo(() => {
    if (cat.industries && industry !== "all") return cat.industries.find((i) => i.id === industry)?.items ?? [];
    return cat.items;
  }, [cat, industry]);
  const tagFor = (a: Asset) => {
    if (!cat.industries) return cat.tag;
    const ind = cat.industries.find((i) => i.items.some((x) => x.src === a.src));
    return ind ? ind.label : cat.tag;
  };
  const shown = items.slice(0, count);

  const selectCat = (id: string) => {
    setCatId(id);
    setIndustry("all");
    setCount(WORK_COPY.pageSize);
  };

  return (
    <div>
      <div
        className="grid grid-cols-2 gap-1 rounded-[22px] bg-white p-1.5 shadow-lift ring-1 ring-navy/5 sm:flex sm:flex-wrap sm:justify-center sm:gap-2 sm:rounded-none sm:bg-transparent sm:p-0 sm:pb-2 sm:shadow-none sm:ring-0 lg:flex-nowrap"
        role="group"
        aria-label="Work categories"
      >
        {categories.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === catId} className={pill(c.id === catId)} onClick={() => selectCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {cat.industries && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid grid-cols-3 gap-2 py-1 sm:mt-3 sm:flex sm:flex-wrap sm:justify-center" role="group" aria-label="Industry filter">
              {[{ id: "all", label: "All" }, ...cat.industries].map((i) => (
                <button
                  key={i.id}
                  type="button"
                  aria-pressed={industry === i.id}
                  className={chip(industry === i.id)}
                  onClick={() => {
                    setIndustry(i.id);
                    setCount(WORK_COPY.pageSize);
                  }}
                >
                  {i.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10">
        {shown.length === 0 ? (
          <EmptyFolder folder={`work/${cat.folder}${industry !== "all" ? "/" + industry : ""}`} />
        ) : (
          <motion.ul
            key={catId + industry}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="columns-2 gap-3 lg:columns-3 sm:gap-5"
          >
            {shown.map((a, i) => (
              <li key={a.src} className="mb-3 break-inside-avoid sm:mb-5">
                <GalleryCard
                  asset={a}
                  tag={tagFor(a)}
                  label={`Open ${cat.label} project ${i + 1}`}
                  onOpen={() => setOpen(i)}
                />
              </li>
            ))}
          </motion.ul>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center gap-5">
        {items.length > count && (
          <button
            type="button"
            onClick={() => setCount((c) => c + WORK_COPY.pageSize)}
            className="rounded-full border-2 border-navy/15 bg-white px-7 py-3 font-semibold transition hover:-translate-y-0.5 hover:border-navy/40"
          >
            {WORK_COPY.loadMore}
          </button>
        )}
        <a href={cat.behance} target="_blank" rel="noopener noreferrer" className="group font-mono text-sm uppercase tracking-wider text-blue-ink">
          <span className="border-b border-blue-ink/30 pb-0.5 transition-colors group-hover:border-blue-ink">{BEHANCE_LINK_LABEL}</span>
        </a>
      </div>

      <Lightbox items={shown} index={open} onClose={() => setOpen(null)} onIndex={setOpen} label={cat.label} />
    </div>
  );
}
