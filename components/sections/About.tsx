import Image from "next/image";
import { Sky, type CloudDef } from "../Sky";
import { Sparkle } from "../ui/EyeSticker";
import { fileExists } from "@/lib/assets";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { ABOUT, BOOKING_URL } from "@/content/site";

const archClouds: CloudDef[] = [
  { left: "-30%", bottom: "-8%", w: "110%", h: "34%", dur: "80s", delay: "-10s", op: 1 },
  { left: "30%", bottom: "-6%", w: "100%", h: "30%", dur: "95s", delay: "-40s", op: 1 },
  { left: "-10%", bottom: "38%", w: "60%", h: "14%", dur: "70s", delay: "-25s", op: 0.6 },
  { left: "55%", bottom: "55%", w: "50%", h: "12%", dur: "85s", delay: "-5s", op: 0.5 },
];

function RotatingBadge({ text }: { text: string }) {
  return (
    <div className="relative grid size-28 place-items-center overflow-hidden rounded-full bg-white shadow-lift sm:size-36">
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text className="fill-navy font-mono text-[13px] uppercase" textLength="470" lengthAdjust="spacing">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <Sparkle className="text-blue" size={40} />
    </div>
  );
}

export function About() {
  const photo = ["about/noim.webp", "about/noim.png"].find(fileExists);
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[440px]">
          {photo ? (
            <Image
              src={"/" + photo}
              alt="Md. Noim Uddin, graphic designer"
              width={1020}
              height={1039}
              sizes="(min-width:1024px) 440px, 90vw"
              className="h-auto w-full"
            />
          ) : (
            <Sky clouds={archClouds} className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[18px] shadow-lift" />
          )}
          <div className="absolute -right-1 -top-12 sm:-right-8 sm:-top-4">
            <RotatingBadge text={ABOUT.badgeText} />
          </div>
          <Sparkle className="absolute -left-4 top-1/3 text-blue" size={26} />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-ink">{ABOUT.label}</p>
          <h2 id="about-title" className="mt-4 text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
            {ABOUT.heading}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {ABOUT.paragraphs.map((p) => (
              <p key={p} className="text-pretty">{p}</p>
            ))}
          </div>
          <p className="mt-6 font-semibold text-navy">{ABOUT.highlightsLabel}</p>
          <ul className="mt-3 space-y-2.5 text-lg leading-snug text-muted">
            {ABOUT.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[3px] grid size-6 shrink-0 place-items-center rounded-full bg-yellow text-sm font-bold text-navy">
                  →
                </span>
                <span className="text-pretty">{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href={BOOKING_URL} variant="yellow" arrow>{ABOUT.button}</Button>
          </div>
        </Reveal>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
        {ABOUT.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="rounded-[24px] bg-blue-ink px-6 py-7">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">{s.value}</span>
              <span className="mt-2 block text-sm text-white sm:text-base">{s.label}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
