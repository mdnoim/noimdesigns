import { FOOTER_LINE, SOCIALS } from "@/content/site";
import { SocialIcon } from "./ui/icons";

export function Footer({ links }: { links: { label: string; href: string }[] }) {
  return (
    <footer className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="mx-auto max-w-[1400px] rounded-[26px] bg-blue-ink px-5 pb-5 pt-7 text-white sm:rounded-[32px] sm:px-12 sm:pb-8 sm:pt-12">
        {/* Phones: logo + social icons share one row, links below, so the footer stays short */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 md:flex-nowrap md:gap-8">
          <a href="/" className="order-1 text-[26px] font-bold tracking-[-0.04em] sm:text-3xl">
            Noim<span className="text-yellow">.</span>
          </a>
          <nav aria-label="Footer" className="order-3 w-full md:order-2 md:w-auto">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-6 sm:gap-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:text-yellow sm:py-0 sm:text-xs sm:tracking-[0.14em]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="order-2 flex gap-1.5 sm:gap-2 md:order-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full bg-white/15 sm:size-11 transition-all hover:-translate-y-0.5 hover:bg-yellow hover:text-navy"
                >
                  <SocialIcon name={s.icon} className="size-4 sm:size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 border-t border-white/20 pt-4 text-[13px] text-white sm:mt-12 sm:pt-6 sm:text-sm">{FOOTER_LINE}</p>
      </div>
    </footer>
  );
}
