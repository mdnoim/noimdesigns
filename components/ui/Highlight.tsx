/**
 * Yellow marker that draws in behind highlighted words (pure CSS, no JS needed).
 * Text turns navy on the marker so it stays readable on blue or white.
 */
export function Highlight({ children, delay = 0.55 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap px-[0.12em]">
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-[0.02em] top-[0.16em] origin-left -rotate-[1.2deg] rounded-[0.18em] bg-yellow animate-[marker_0.7s_cubic-bezier(0.65,0,0.35,1)_both]"
        style={{ animationDelay: `${delay}s` }}
      />
      <span className="relative text-navy animate-[ink_0.35s_ease_both]" style={{ animationDelay: `${delay + 0.3}s` }}>
        {children}
      </span>
    </span>
  );
}
