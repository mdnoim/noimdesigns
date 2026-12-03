"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Close, Menu } from "./ui/icons";

type L = { label: string; href: string };

export function Nav({
  links,
  pill,
  backLink,
  cta,
}: {
  links: L[];
  pill?: L;
  backLink?: L;
  cta: L;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: underline the section in view
  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;
  const ext = (h: string) => (/^https?:/.test(h) ? { target: "_blank", rel: "noopener noreferrer" } : {});

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-5 sm:px-5 sm:pt-7">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 rounded-full px-4 transition-all duration-500 sm:px-6 ${
          solid ? "bg-white/80 text-navy shadow-soft backdrop-blur-xl" : "bg-transparent text-white"
        }`}
      >
        <div className="flex items-center gap-4">
          <a href="/" className="relative block h-10 w-[197px] shrink-0 sm:h-11 sm:w-[216px]" aria-label="Md. Noim Uddin, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-light.png" alt="" width={472} height={96} className={`absolute inset-0 size-full transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-dark.png" alt="" width={472} height={96} className={`absolute inset-0 size-full transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`} />
          </a>
          {backLink && (
            <a
              href={backLink.href}
              aria-label={backLink.label.replace(/^←\s*/, "")}
              title={backLink.label.replace(/^←\s*/, "")}
              className={`hidden whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors sm:inline-block ${
                solid ? "bg-mist text-navy hover:bg-line" : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {/* Between lg and xl the bar is tight, so only the arrow shows there */}
              <span className="hidden lg:inline xl:hidden" aria-hidden>←</span>
              <span className="lg:hidden xl:inline" aria-hidden>{backLink.label}</span>
            </a>
          )}
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative whitespace-nowrap px-2 py-2 font-mono text-[12px] uppercase tracking-[0.08em] xl:px-3 xl:tracking-[0.12em]"
            >
              {l.label}
              <span
                className={`absolute inset-x-2 bottom-1 xl:inset-x-3 h-[2px] origin-left rounded-full transition-transform duration-300 ${
                  solid ? "bg-blue" : "bg-yellow"
                } ${active === l.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              />
            </a>
          ))}
          {pill && (
            <a
              href={pill.href}
              className="ml-2 whitespace-nowrap rounded-full bg-yellow px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.08em] xl:tracking-[0.12em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {pill.label}
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={cta.href}
            {...ext(cta.href)}
            className={`hidden whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 sm:inline-block ${
              solid ? "bg-blue-ink text-white hover:bg-[#0064b8]" : "bg-white text-navy"
            }`}
          >
            {cta.label}
          </a>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-full lg:hidden ${solid ? "bg-mist" : "bg-white/15"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1400px] rounded-3xl bg-white p-4 text-navy shadow-lift lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-mono text-sm uppercase tracking-[0.12em] hover:bg-mist"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-4">
              {pill && (
                <a href={pill.href} onClick={() => setOpen(false)} className="rounded-full bg-yellow px-5 py-3 font-mono text-xs uppercase tracking-[0.12em]">
                  {pill.label}
                </a>
              )}
              {backLink && (
                <a href={backLink.href} onClick={() => setOpen(false)} className="rounded-full bg-mist px-5 py-3 font-mono text-xs uppercase tracking-[0.12em]">
                  {backLink.label}
                </a>
              )}
              <a href={cta.href} {...ext(cta.href)} className="rounded-full bg-blue-ink px-5 py-3 text-sm font-semibold text-white">
                {cta.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
