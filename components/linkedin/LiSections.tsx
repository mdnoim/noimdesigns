import { listAssets, listBeforeAfter } from "@/lib/assets";
import { LI_PACKAGES, LI_PROCESS, LI_WORK } from "@/content/linkedin";
import { LINKEDIN_URL } from "@/content/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PackageCard } from "../pricing/PackageCard";
import { PackagePicker } from "../pricing/PackagePicker";
import { LiWorkTabs } from "./LiWorkTabs";

export function LiWork() {
  const data = Object.fromEntries(LI_WORK.tabs.map((t) => [t.id, listAssets(`linkedin/${t.folder}`)]));
  const pairs = listBeforeAfter("linkedin/before-after");
  return (
    <section id="work" aria-labelledby="li-work-title" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="li-work-title" title={LI_WORK.heading} subline={LI_WORK.subline} />
      <div className="mt-10">
        <LiWorkTabs data={data} pairs={pairs} headshot={data["headshots"]?.[0]} />
      </div>
    </section>
  );
}

export function LiPackages() {
  return (
    <section id="packages" aria-labelledby="li-packages-title" className="px-2 py-8 sm:px-3">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[26px] bg-blue px-4 py-20 sm:rounded-[32px] sm:px-8 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-[1140px]">
          <SectionHeading id="li-packages-title" title={LI_PACKAGES.heading} subline={LI_PACKAGES.subline} tone="light" />
          {/* Phones: price picker + one card instead of three tall cards */}
          <div className="mt-10 md:hidden">
            <PackagePicker label="LinkedIn" button={LI_PACKAGES.button} packages={LI_PACKAGES.packages.map((p) => ({ ...p, href: LINKEDIN_URL }))} />
          </div>
          <div className="mt-16 hidden items-stretch gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {LI_PACKAGES.packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <PackageCard {...p} href={LINKEDIN_URL} button={LI_PACKAGES.button} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-xl rounded-full md:mt-12 bg-white px-6 py-3 text-center text-[15px] font-medium text-navy shadow-soft max-sm:rounded-[20px]">
            {LI_PACKAGES.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export function LiProcess() {
  return (
    <section id="process" aria-labelledby="li-process-title" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="relative">
        <SectionHeading id="li-process-title" title={LI_PROCESS.heading} />
      </div>
      <ol className="relative mx-auto mt-14 grid max-w-md gap-8 px-3 md:max-w-none md:grid-cols-4 md:gap-6 md:px-0">
        <span aria-hidden className="absolute left-[34px] top-2 h-[calc(100%-1rem)] w-[2px] bg-[repeating-linear-gradient(180deg,#008cff_0_6px,transparent_6px_14px)] md:left-[12%] md:right-[12%] md:top-[22px] md:h-[2px] md:w-auto md:bg-[repeating-linear-gradient(90deg,#008cff_0_6px,transparent_6px_14px)]" />
        {LI_PROCESS.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.1} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
            <span className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-full font-mono text-sm font-medium ring-8 ring-white ${i === 0 ? "bg-yellow text-navy" : "bg-blue-ink text-white"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-xl font-bold tracking-tight md:mt-5">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
