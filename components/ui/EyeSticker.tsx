/** "Get seen" motif: a little eye with sparkles. Pure SVG, tiny idle wiggle. */
export function EyeSticker({
  className = "",
  size = 64,
  tone = "yellow",
  wiggle = true,
  label,
}: {
  className?: string;
  size?: number;
  tone?: "yellow" | "white" | "blue";
  wiggle?: boolean;
  label?: string;
}) {
  const bg = tone === "yellow" ? "#ffed00" : tone === "white" ? "#ffffff" : "#008cff";
  const ink = tone === "blue" ? "#ffffff" : "#0b1b2e";
  const iris = tone === "blue" ? "#ffed00" : "#008cff";
  return (
    <span
      className={`${/(^|\s)hidden(\s|$)/.test(className) ? "" : "inline-block"} ${wiggle ? "animate-wiggle" : ""} ${className}`}
      style={{ width: size, height: size }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none">
        <rect x="6" y="14" width="62" height="52" rx="26" fill={bg} stroke={ink} strokeWidth="3" transform="rotate(-8 37 40)" />
        <path d="M17 41c6-9 13.5-13.5 20-13.5S51 32 57 41c-6 9-13.5 13.5-20 13.5S23 50 17 41Z" fill="#fff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="37" cy="41" r="7.5" fill={iris} stroke={ink} strokeWidth="2.5" />
        <circle cx="37" cy="41" r="3" fill={ink} />
        <circle cx="39.6" cy="38.4" r="1.6" fill="#fff" />
        <path d="M66 6l2.2 5.8L74 14l-5.8 2.2L66 22l-2.2-5.8L58 14l5.8-2.2L66 6Z" fill={ink} />
        <path d="M71 56l1.2 3 3 1.2-3 1.2L71 64.6l-1.2-3.2-3-1.2 3-1.2L71 56Z" fill={ink} />
      </svg>
    </span>
  );
}

/** Small four-point sparkle */
export function Sparkle({ className = "", size = 18, color = "currentColor" }: { className?: string; size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 1.5 14.3 9.7 22.5 12l-8.2 2.3L12 22.5l-2.3-8.2L1.5 12l8.2-2.3L12 1.5Z" fill={color} />
    </svg>
  );
}
