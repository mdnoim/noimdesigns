import Link from "next/link";
import { FOOTER_LINE, SOCIALS } from "@/content/site";
import { SocialIcon } from "./ui/icons";

export function Footer({ links }: { links: { label: string; href: string }[] }) {
  return (
    <footer className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="mx-auto max-w-[1400px] rounded-[26px] bg-navy px-6 pb-8 pt-12 text-white sm:rounded-[32px] sm:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link href="/" className="text-3xl font-bold tracking-[-0.04em]">
            Noim<span className="text-yellow">.</span>
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-mono text-xs uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-yellow">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-0.5 hover:bg-yellow hover:text-navy"
                >
                  <SocialIcon name={s.icon} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/70">{FOOTER_LINE}</p>
      </div>
    </footer>
  );
}
