"use client";

/** Link that scrolls to the pricing panel and opens the given tab (PricingTabs listens for "pricing:select"). */
export function PricingLink({
  tab,
  className,
  style,
  children,
}: {
  tab: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#pricing"
      className={className}
      style={style}
      onClick={() => window.dispatchEvent(new CustomEvent("pricing:select", { detail: tab }))}
    >
      {children}
    </a>
  );
}
