"use client";
import { useState } from "react";
import type { FaqItem } from "@/content/faq";
import { FAQ_HEADING } from "@/content/faq";
import { Plus } from "../ui/icons";
import { Reveal } from "../ui/Reveal";

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" aria-labelledby="faq-title" className="mx-auto max-w-[880px] px-4 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <h2 id="faq-title" className="text-center text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
          {FAQ_HEADING}
        </h2>
      </Reveal>
      <ul className="mt-12 space-y-3">
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} className={`rounded-[22px] transition-colors duration-300 ${isOpen ? "bg-blue-ink text-white" : "bg-white ring-1 ring-line"}`}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold tracking-tight"
                >
                  {f.q}
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-white text-blue-ink" : "bg-mist text-navy"}`}>
                    <Plus className="size-4" />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <p className={`px-6 pb-6 ${isOpen ? "text-white" : "text-muted"}`}>{f.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
