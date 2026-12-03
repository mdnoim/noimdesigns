import Image from "next/image";
import { listAssets } from "@/lib/assets";
import { LOGOS_LABEL } from "@/content/site";

export function LogoMarquee() {
  const logos = listAssets("logos");
  if (!logos.length) return null;
  const row = [...logos, ...logos];
  const dur = Math.max(25, logos.length * 5);
  return (
    <section aria-label="Clients" className="py-14 sm:py-16">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted">{LOGOS_LABEL}</p>
      <div className="fade-x pause-on-hover overflow-hidden">
        <ul className="marquee-track flex w-max animate-marquee items-center gap-14 sm:gap-20" style={{ ["--marquee-duration" as string]: `${dur}s` }}>
          {row.map((l, i) => {
            // Size by visual weight: square badges get more height than wide wordmarks so every logo looks
            // about the same size (height ≈ 92 / √aspect, kept between 38 and 72px; 80% of that on mobile).
            const h = Math.round(Math.min(72, Math.max(38, 92 / Math.sqrt(l.width / l.height))));
            const name = l.name.startsWith("placeholder-")
              ? l.name.replace(/^placeholder-/, "Client logo ")
              : l.name
                  .replace(/^\d+[-_ ]+/, "") // "05-flame-and-stack" -> "flame-and-stack" (numbers only set the order)
                  .replace(/[-_]+/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase());
            return (
              <li key={i} aria-hidden={i >= logos.length} className="shrink-0">
                <Image
                  src={l.src}
                  alt={i < logos.length ? name : ""}
                  width={Math.round((l.width / l.height) * h)}
                  height={h}
                  style={{ ["--h" as string]: `${h}px` }}
                  className="h-[calc(var(--h)*0.8)] w-auto transition-transform duration-300 hover:scale-105 sm:h-(--h)"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
