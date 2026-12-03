import Image from "next/image";
import type { Asset } from "@/lib/types";

/** A mock LinkedIn profile: banner on top, round headshot overlapping, name/headline (or grey lines). */
export function ProfileFrame({
  banner,
  headshot,
  name,
  headline,
  className = "",
  sizes = "(min-width:1024px) 560px, 92vw",
}: {
  banner?: Asset;
  headshot?: Asset;
  /** real name + headline replace the grey placeholder lines */
  name?: string;
  headline?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[20px] bg-white shadow-lift ring-1 ring-navy/5 ${className}`}>
      <div className="relative aspect-[4/1] bg-gradient-to-r from-blue to-sky">
        {banner && <Image src={banner.src} alt="" fill sizes={sizes} className="object-cover" />}
      </div>
      <div className="relative px-[5%] pb-[5%]">
        <div className="relative -mt-[11%] aspect-square w-[24%] overflow-hidden rounded-full bg-line ring-2 ring-white sm:ring-4">
          {headshot ? (
            <Image src={headshot.src} alt="" fill sizes="140px" className="object-cover" />
          ) : (
            <svg viewBox="0 0 40 40" className="size-full text-[#c5cfdb]" aria-hidden>
              <circle cx="20" cy="15" r="7" fill="currentColor" />
              <path d="M6 38c1-8 7-12 14-12s13 4 14 12" fill="currentColor" />
            </svg>
          )}
        </div>
        {name ? (
          <div className="mt-3">
            <p className="text-lg font-bold leading-tight text-navy sm:text-xl">{name}</p>
            {headline && <p className="mt-1 text-sm text-muted sm:text-[15px]">{headline}</p>}
            <div className="mt-3 h-2.5 w-3/5 rounded-full bg-line" aria-hidden />
          </div>
        ) : (
          <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2" aria-hidden>
            <div className="h-2 w-2/5 rounded-full bg-[#d5dde7] sm:h-3" />
            <div className="h-1.5 w-4/5 rounded-full bg-line sm:h-2.5" />
            <div className="h-1.5 w-3/5 rounded-full bg-line sm:h-2.5" />
          </div>
        )}
      </div>
    </div>
  );
}
