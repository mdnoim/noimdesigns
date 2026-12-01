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

const pill = (active: boolean) =>
  `shrink-0 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
    active ? "bg-blue-ink text-white shadow-[0_10px_24px_-12px_rgb(0_112_204/0.9)]" : "bg-mist text-navy hover:bg-line"
  }`;
const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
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
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:flex-nowrap" role="group" aria-label="Work categories">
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
            <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="group" aria-label="Industry filter">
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
            className="columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            {shown.map((a, i) => (
              <li key={a.src} className="mb-5 break-inside-avoid">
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
