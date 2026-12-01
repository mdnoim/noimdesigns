"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Asset } from "@/lib/types";

const CARD_W = 190;

function cardSize(a: Asset) {
  const ratio = a.height / a.width;
  const h = Math.max(120, Math.min(250, CARD_W * ratio));
  const w = ratio < 0.7 ? 250 : CARD_W; // wide pieces (banners) get a wider card
  return { w, h: ratio < 0.7 ? Math.max(120, 250 * ratio) : h };
}

/**
 * Curved 3D arc of design cards (desktop) + auto-scrolling row (mobile).
 * Middle cards are bigger and face forward; side cards rotate away and shrink.
 */
export function FloatingArc({ items, label }: { items: Asset[]; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ t: 0, speed: 0.11, target: 0.11, visible: true });

  useEffect(() => {
    const el = wrap.current;
    if (!el || items.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = items.length;
    const step = 17; // degrees between cards
    let R = el.clientWidth * 0.62;
    const ro = new ResizeObserver(() => (R = el.clientWidth * 0.62));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (state.current.visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = state.current;
      if (!reduce && s.visible) {
        s.speed += (s.target - s.speed) * Math.min(1, dt * 4);
        s.t += dt * s.speed;
      }
      const time = now / 1000;
      for (let i = 0; i < N; i++) {
        const c = cards.current[i];
        if (!c) continue;
        let p = (((i - s.t) % N) + N) % N; // 0..N
        p = p - N / 2; // -N/2..N/2
        const th = (p * step * Math.PI) / 180;
        const x = R * Math.sin(th);
        const z = R * (Math.cos(th) - 1);
        const y = (1 - Math.cos(th)) * -70 + (reduce ? 0 : Math.sin(time * 0.9 + i * 1.3) * 6);
        const rot = p * step * 0.95;
        const edge = Math.abs(p * step);
        const op = edge > 66 ? Math.max(0, 1 - (edge - 66) / 14) : 1;
        c.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = String(1000 + Math.round(z));
        c.style.visibility = op < 0.01 ? "hidden" : "visible";
      }
      if (!reduce) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div aria-label={label} role="region">
      {/* Desktop arc */}
      <div
        ref={wrap}
        className="relative mx-auto hidden h-[360px] w-full max-w-[1200px] md:block"
        style={{ perspective: "1400px", perspectiveOrigin: "50% 30%" }}
        onMouseEnter={() => (state.current.target = 0)}
        onMouseLeave={() => (state.current.target = 0.11)}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {items.map((a, i) => {
            const { w, h } = cardSize(a);
            return (
              <div
                key={a.src}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="absolute left-1/2 top-1/2 overflow-hidden rounded-[18px] bg-white/90 p-1 shadow-[0_24px_50px_-20px_rgb(11_27_46/0.45)] will-change-transform"
                style={{ width: w, height: h, opacity: 0 }}
              >
                <div className="relative size-full overflow-hidden rounded-[14px]">
                  <Image src={a.poster ?? a.src} alt="" fill sizes="260px" className="object-cover" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile row */}
      <div className="fade-x relative -mx-4 overflow-hidden md:hidden">
        <div className="marquee-track flex w-max animate-marquee gap-3 py-4" style={{ ["--marquee-duration" as string]: "45s" }}>
          {[...items, ...items].map((a, i) => {
            const { w, h } = cardSize(a);
            return (
              <div
                key={i}
                className="relative shrink-0 overflow-hidden rounded-2xl bg-white/90 p-1 shadow-[0_18px_30px_-16px_rgb(11_27_46/0.45)]"
                style={{ width: w * 0.68, height: h * 0.68 }}
                aria-hidden={i >= items.length}
              >
                <div className="relative size-full overflow-hidden rounded-xl">
                  <Image src={a.poster ?? a.src} alt="" fill sizes="180px" className="object-cover" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
