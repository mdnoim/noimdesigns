import { Sky } from "../Sky";
import { EyeSticker, Sparkle } from "../ui/EyeSticker";
import { FloatingArc } from "./FloatingArc";
import type { Asset } from "@/lib/types";
import { PROOF_LINE } from "@/content/site";

export function SkyHero({
  sticker,
  title,
  subline,
  buttons,
  items,
  cloudsImage,
  note,
  arcLabel,
}: {
  sticker?: string;
  title: React.ReactNode;
  subline: string;
  buttons: React.ReactNode;
  items: Asset[];
  cloudsImage?: string;
  note?: string;
  arcLabel: string;
}) {
  return (
    <section aria-labelledby="hero-title" className="p-2 sm:p-3">
      <Sky cloudsImage={cloudsImage} className="rounded-[26px] sm:rounded-[32px]">
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-4 pb-10 pt-32 text-center sm:px-8 sm:pt-40 lg:pb-14">
          {/* stickers */}
          <EyeSticker className="absolute right-[5%] top-[44%] hidden rotate-6 sm:block lg:right-[16%] lg:top-[40%]" size={78} label="Get seen" />
          <Sparkle className="absolute left-[10%] top-[30%] hidden text-white/80 sm:block" size={22} />
          <Sparkle className="absolute left-[16%] top-[46%] hidden text-yellow sm:block" size={14} />

          <div className="relative z-10 animate-[rise_0.8s_cubic-bezier(0.22,1,0.36,1)_both]">
            {sticker && (
              <p className="mb-6 inline-block -rotate-2 rounded-full bg-yellow px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-navy shadow-soft sm:text-xs">
                {sticker}
              </p>
            )}
            <h1 id="hero-title" className="mx-auto max-w-[22ch] text-balance text-[2.5rem] font-bold leading-[1] tracking-[-0.045em] text-white sm:text-6xl lg:max-w-none lg:text-[4.4rem] xl:text-[4.9rem]">
              {title}
            </h1>
            <p className="mx-auto mt-6 max-w-[560px] text-pretty text-base text-white/90 sm:text-lg">{subline}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{buttons}</div>
          </div>

          <div className="relative mt-10 w-full sm:mt-12">
            {note && (
              <p className="pointer-events-none absolute -top-10 right-[2%] z-20 hidden max-w-[220px] rotate-[-4deg] text-left font-hand text-2xl leading-tight text-white lg:block">
                {note}
                <svg width="70" height="48" viewBox="0 0 70 48" className="ml-6 mt-1" aria-hidden>
                  <path d="M8 4c4 18 18 32 50 36m0 0-10-9m10 9-12 5" stroke="#ffed00" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            )}
            <FloatingArc items={items} label={arcLabel} />
          </div>
          {note && <p className="mt-2 -rotate-2 font-hand text-2xl text-white lg:hidden">{note}</p>}

          <p className="mt-6 rounded-full bg-navy/85 px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white backdrop-blur sm:text-[13px]">
            {PROOF_LINE.map((p, i) => (
              <span key={p}>
                {i > 0 && <span className="mx-2 opacity-60" aria-hidden>·</span>}
                {p}
              </span>
            ))}
          </p>
        </div>
      </Sky>
    </section>
  );
}
