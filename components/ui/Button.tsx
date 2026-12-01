import Link from "next/link";
import { ArrowRight } from "./icons";

type Variant = "yellow" | "glass" | "blue" | "outline" | "dark" | "white";

const styles: Record<Variant, string> = {
  yellow: "bg-yellow text-navy shadow-[0_8px_24px_-10px_rgb(255_237_0/0.8)] hover:shadow-[0_14px_30px_-10px_rgb(255_237_0/0.9)]",
  glass: "glass text-white hover:bg-white/20",
  blue: "bg-blue-ink text-white shadow-[0_10px_24px_-12px_rgb(0_112_204/0.9)] hover:bg-[#0064b8]",
  outline: "border-2 border-navy/15 bg-white text-navy hover:border-navy/40",
  dark: "bg-navy text-white hover:bg-[#13304f]",
  white: "bg-white text-navy shadow-soft hover:shadow-lift",
};

const arrowCircle: Record<Variant, string> = {
  yellow: "bg-navy text-white",
  glass: "bg-white text-navy",
  blue: "bg-white text-blue-ink",
  outline: "bg-navy text-white",
  dark: "bg-yellow text-navy",
  white: "bg-blue-ink text-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  icon?: React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function Button({ href, children, variant = "yellow", arrow = false, icon, className = "", ariaLabel }: Props) {
  const external = /^https?:\/\//.test(href);
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full text-[15px] font-semibold tracking-tight transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${
    arrow ? "py-1.5 pl-6 pr-1.5" : "px-6 py-3"
  } ${styles[variant]} ${className}`;
  const inner = (
    <>
      {icon && <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">{icon}</span>}
      <span>{children}</span>
      {arrow && (
        <span className={`grid size-9 shrink-0 place-items-center rounded-full ${arrowCircle[variant]}`}>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
