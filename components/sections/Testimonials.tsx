import Image from "next/image";
import type { Testimonial } from "@/content/testimonials";
import { TESTIMONIALS_COPY } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";

const TAG_STYLES = ["bg-blue-ink text-white", "bg-yellow text-navy", "bg-navy text-white"];

function Card({ t, i, hidden }: { t: Testimonial; i: number; hidden?: boolean }) {
  const initials = t.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <li aria-hidden={hidden} className="w-[300px] shrink-0 sm:w-[360px]">
      <figure className="flex h-full flex-col rounded-[24px] bg-white p-6 shadow-soft ring-1 ring-navy/5">
        <span className={`self-start rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${TAG_STYLES[i % 3]}`}>{t.tag}</span>
        <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-navy">“{t.quote}”</blockquote>
        <figcaption className="mt-5 flex items-center gap-3">
          {t.photo ? (
            <Image src={t.photo} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
          ) : (
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-mist font-mono text-xs text-blue-ink">{initials}</span>
          )}
          <span>
            <span className="block text-sm font-semibold">{t.name}</span>
            <span className="block text-sm text-muted">{t.role}</span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

function Row({ items, reverse, offset }: { items: Testimonial[]; reverse?: boolean; offset: number }) {
  if (!items.length) return null;
  let filled = items;
  while (filled.length < 5) filled = [...filled, ...items];
  const loop = [...filled, ...filled];
  return (
    <div className="fade-x pause-on-hover overflow-hidden motion-reduce:overflow-x-auto">
      <ul
        className={`marquee-track flex w-max gap-5 py-3 motion-reduce:animate-none ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: `${filled.length * 9}s` }}
      >
        {loop.map((t, i) => (
          <Card key={i} t={t} i={(i % filled.length) + offset} hidden={i >= items.length} />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const a = items.filter((_, i) => i % 2 === 0);
  const b = items.filter((_, i) => i % 2 === 1);
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="overflow-hidden bg-blue py-20 sm:py-28">
      <div className="px-4">
        <SectionHeading id="testimonials-title" title={TESTIMONIALS_COPY.heading} subline={TESTIMONIALS_COPY.subline} tone="light" />
      </div>
      <div className="mt-12 space-y-3">
        <Row items={a} offset={0} />
        <Row items={b} reverse offset={1} />
      </div>
    </section>
  );
}
