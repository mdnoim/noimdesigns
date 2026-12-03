import { PaperPlane } from "./PaperPlane";
import { Sparkle } from "../ui/EyeSticker";
import { Reveal } from "../ui/Reveal";
import { SOCIALS } from "@/content/site";
import { SocialIcon } from "../ui/icons";

/** Small outline cloud icon used as background texture. */
function CloudIcon({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 64 36" fill="none" className={className} style={style} aria-hidden>
      <path
        d="M14 33h36a10 10 0 0 0-2-19.8A14 14 0 0 0 21.5 9 10 10 0 0 0 14 33Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CLOUDS = [
  { cls: "left-[5%] top-[12%] w-20 sm:w-24", delay: "0s" },
  { cls: "right-[7%] top-[8%] w-16 sm:w-20", delay: "-1.2s" },
  { cls: "left-[12%] bottom-[16%] hidden w-20 sm:block", delay: "-2.1s" },
  { cls: "right-[12%] bottom-[22%] hidden w-28 sm:block", delay: "-0.6s" },
  { cls: "left-[38%] top-[4%] hidden w-12 md:block", delay: "-1.6s" },
  { cls: "right-[34%] bottom-[6%] hidden w-14 md:block", delay: "-2.6s" },
];

export function FinalCta({ headline, subline, buttons }: { headline: string; subline: string; buttons: React.ReactNode }) {
  return (
    <section id="contact" aria-labelledby="cta-title" className="px-2 pb-3 pt-10 sm:px-3 sm:pb-4 sm:pt-14">
      <div
        className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[26px] px-4 py-20 text-center sm:rounded-[32px] sm:py-28"
        style={{ background: "linear-gradient(165deg, #0a7fe6 0%, #0070cc 55%, #0062b8 100%)" }}
      >
        {/* texture: dot grid, soft circles, outline clouds, sparkles */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgb(255 255 255 / 0.16) 1px, transparent 1.5px)",
              backgroundSize: "22px 22px",
              maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 78%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 78%)",
            }}
          />
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-white/10" />
          {CLOUDS.map((c, i) => (
            <CloudIcon key={i} className={`absolute animate-bob text-white/25 ${c.cls}`} style={{ animationDelay: c.delay }} />
          ))}
          <Sparkle className="absolute left-[22%] top-[30%] text-white/40" size={16} />
          <Sparkle className="absolute right-[24%] top-[18%] text-yellow/80" size={14} />
          <Sparkle className="absolute bottom-[12%] left-[30%] text-white/30" size={12} />
        </div>

        <Reveal className="relative mx-auto max-w-4xl">
          <PaperPlane tone="light" className="mx-auto -mb-4 w-full max-w-[460px]" />
          <Sparkle className="absolute right-[8%] top-[42%] text-yellow" size={26} />
          <h2 id="cta-title" className="text-balance font-hand text-6xl font-bold leading-[0.95] text-white sm:text-7xl lg:text-[6.5rem]">
            {headline}
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg font-medium text-white">{subline}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">{buttons}</div>
          <ul className="mt-7 flex justify-center gap-3">
            {SOCIALS.filter((s) => s.icon !== "linkedin").map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-12 place-items-center rounded-full bg-white/15 text-white transition-all hover:-translate-y-1 hover:bg-white hover:text-blue-ink"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
