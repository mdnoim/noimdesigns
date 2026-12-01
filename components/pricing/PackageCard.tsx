import { Check } from "../ui/icons";
import { RECOMMENDED_LABEL } from "@/content/pricing";

export function PackageCard({
  name,
  price,
  features,
  recommended,
  badge,
  badgeTone = "yellow",
  href,
  button,
}: {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
  /** custom badge text (e.g. "BEST SELLING"); defaults to RECOMMENDED when `recommended` */
  badge?: string;
  /** yellow = featured card with yellow ring; blue = secondary badge with blue ring */
  badgeTone?: "yellow" | "blue";
  href: string;
  button: string;
}) {
  const external = /^https?:/.test(href);
  return (
    <article
      className={`relative flex h-full flex-col rounded-[26px] bg-white p-7 text-navy transition-transform duration-500 hover:-translate-y-1 sm:p-8 ${
        recommended
          ? "shadow-[0_30px_60px_-24px_rgb(11_27_46/0.55)] ring-4 ring-yellow lg:-translate-y-3 lg:hover:-translate-y-4"
          : badge && badgeTone === "blue"
            ? "shadow-lift ring-4 ring-blue-ink"
            : "shadow-lift"
      }`}
    >
      {(recommended || badge) && (
        <span
          className={`absolute -top-3.5 right-6 rotate-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium tracking-wider shadow-soft ${
            badgeTone === "blue" && !recommended ? "bg-blue-ink text-white" : "bg-yellow text-navy"
          }`}
        >
          {badge ?? RECOMMENDED_LABEL}
        </span>
      )}
      <span className="self-start rounded-full bg-mist px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-blue-ink">{name}</span>
      <p className="mt-6 text-5xl font-bold tracking-[-0.045em]">{price}</p>
      <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
        {features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] leading-snug">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blue-ink text-white">
              <Check className="size-3" />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-all hover:-translate-y-0.5 ${
          recommended ? "bg-yellow text-navy" : "bg-navy text-white"
        }`}
        aria-label={`${button}: ${name}`}
      >
        {button}
        <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
      </a>
    </article>
  );
}
