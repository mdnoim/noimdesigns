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
            // Badge/emblem logos (roughly square) need more height than wide wordmarks to look the same size
            const badge = l.width / l.height < 1.6;
            const h = badge ? 72 : 44;
            const name = l.name.startsWith("placeholder-")
              ? l.name.replace(/^placeholder-/, "Client logo ")
              : l.name.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
            return (
              <li key={i} aria-hidden={i >= logos.length} className="shrink-0">
                <Image
                  src={l.src}
                  alt={i < logos.length ? name : ""}
                  width={Math.round((l.width / l.height) * h)}
                  height={h}
                  className={`w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 ${
                    badge ? "h-14 sm:h-[72px]" : "h-9 sm:h-11"
                  }`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
