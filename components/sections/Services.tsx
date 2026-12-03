import { SERVICES, SERVICES_COPY } from "@/content/services";
import { WHATSAPP_URL } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PricingTabs } from "../pricing/PricingTabs";
import { PricingLink } from "../pricing/PricingLink";
import { ArrowRight, Click } from "../ui/icons";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="px-2 py-20 sm:px-3 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-2 sm:px-5">
        <SectionHeading id="services-title" title={SERVICES_COPY.heading} subline={SERVICES_COPY.subline} />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const body = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-white/85">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-yellow text-navy transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-12 sm:size-10">
                    <ArrowRight className="size-4" />
                  </span>
                </div>
                <h3 className="mt-4 flex-1 text-[17px] font-bold leading-tight tracking-[-0.02em] text-white sm:mt-8 sm:flex-none sm:text-2xl sm:tracking-[-0.03em]">{s.title}</h3>
                {/* Description is hidden on phones to keep the grid short */}
                <p className="mt-3 hidden flex-1 text-[15px] leading-relaxed text-white sm:block">{s.text}</p>
                <span className="mt-4 inline-flex max-w-full items-center gap-1 self-start rounded-full bg-yellow py-1 pl-2.5 pr-2 font-mono text-[9.5px] uppercase leading-tight tracking-normal text-navy sm:mt-7 sm:gap-1.5 sm:py-1.5 sm:pl-3.5 sm:pr-3 sm:text-[11px] sm:tracking-wider">
                  {s.tag}
                  <Click className="size-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 sm:size-4" />
                </span>
              </>
            );
            const cls =
              "group flex h-full flex-col rounded-[20px] p-4 shadow-soft sm:rounded-[26px] sm:p-7 ring-4 ring-yellow/0 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift hover:ring-yellow focus-visible:ring-yellow";
            const bg = { background: "linear-gradient(160deg, #0074d9 0%, #0058a8 100%)" };
            return (
              <Reveal as="li" key={s.title} delay={(i % 3) * 0.07}>
                {s.pricingTab ? (
                  <PricingLink tab={s.pricingTab} className={cls} style={bg}>
                    {body}
                  </PricingLink>
                ) : (
                  <a href={s.href ?? "#pricing"} className={cls} style={bg}>
                    {body}
                  </a>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>

      <div id="pricing" style={{ overflow: "clip" }} className="relative mx-auto mt-16 max-w-[1400px] overflow-hidden rounded-[26px] bg-blue px-4 py-16 sm:rounded-[32px] sm:px-8 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-[1140px]">
          <PricingTabs />
          <div id="custom-quote" className="mx-auto mt-12 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-full bg-white/95 py-3 pl-6 pr-3 text-center shadow-soft sm:flex-row sm:text-left max-sm:rounded-[24px] max-sm:p-5">
            <p className="text-[15px] font-medium text-navy">{SERVICES_COPY.customLine}</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              {SERVICES_COPY.customButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
