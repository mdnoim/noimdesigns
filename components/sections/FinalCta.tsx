import { PaperPlane } from "./PaperPlane";
import { EyeSticker, Sparkle } from "../ui/EyeSticker";
import { Reveal } from "../ui/Reveal";
import { SOCIALS } from "@/content/site";
import { SocialIcon } from "../ui/icons";

export function FinalCta({ headline, subline, buttons }: { headline: string; subline: string; buttons: React.ReactNode }) {
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative overflow-hidden bg-white px-4 py-24 text-center sm:py-32">
      <Reveal className="relative mx-auto max-w-4xl">
        <PaperPlane className="mx-auto -mb-4 w-full max-w-[460px]" />
        <EyeSticker className="absolute -top-2 left-[4%] hidden sm:block" size={70} label="Get seen" />
        <Sparkle className="absolute right-[8%] top-[42%] text-yellow" size={26} />
        <h2 id="cta-title" className="text-balance font-hand text-6xl font-bold leading-[0.95] text-blue-ink sm:text-7xl lg:text-[6.5rem]">
          {headline}
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted">{subline}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">{buttons}</div>
        <ul className="mt-7 flex justify-center gap-3">
          {SOCIALS.filter((s) => s.icon !== "linkedin").map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-12 place-items-center rounded-full bg-mist text-navy transition-all hover:-translate-y-1 hover:bg-blue-ink hover:text-white"
              >
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
