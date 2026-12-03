"use client";
import { motion } from "framer-motion";

const TRAIL = "M18 200 C 70 200, 96 150, 140 150 C 196 150, 196 214, 160 214 C 124 214, 128 150, 190 128 C 250 106, 300 150, 350 118 C 380 98, 400 84, 424 74";
const draw = (delay: number, duration = 1.4) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration, delay, ease: [0.65, 0, 0.35, 1] as const },
});

/** Hand-drawn paper plane flying through soft clouds, drawn in on scroll. */
export function PaperPlane({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const light = tone === "light";
  const c = light
    ? { cloud: "rgb(255 255 255 / 0.9)", cloudStroke: "#ffffff", cloud2: "rgb(255 255 255 / 0.7)", trail: "#ffed00", plane: "#ffffff", planeFill: "rgb(255 255 255 / 0.18)" }
    : { cloud: "#eaf5ff", cloudStroke: "#9fd3ff", cloud2: "#f3f9ff", trail: "#008cff", plane: "#0b1b2e", planeFill: "#fff" };
  return (
    <svg viewBox="0 0 520 240" fill="none" className={className} aria-hidden>
      <defs>
        <mask id="trail-mask">
          <motion.path d={TRAIL} stroke="#fff" strokeWidth="8" strokeLinecap="round" {...draw(0.2, 1.6)} />
        </mask>
      </defs>
      {/* clouds */}
      <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
        <path d="M62 112h70a18 18 0 0 0-6-35 26 26 0 0 0-48-6 18 18 0 0 0-16 41Z" fill={c.cloud} stroke={c.cloudStroke} />
        <path d="M318 214h96a22 22 0 0 0-8-42 32 32 0 0 0-60-8 22 22 0 0 0-28 50Z" fill={c.cloud} stroke={c.cloudStroke} />
        <path d="M436 150h52a13 13 0 0 0-4-25 19 19 0 0 0-35-4 13 13 0 0 0-13 29Z" fill={c.cloud2} stroke={c.cloudStroke} />
      </g>
      {/* dotted trail */}
      <path d={TRAIL} stroke={c.trail} strokeWidth="3" strokeLinecap="round" strokeDasharray="0.5 10" mask="url(#trail-mask)" />
      {/* plane */}
      <motion.g
        initial={{ opacity: 0, x: -14, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 1.5 }}
        stroke={c.plane}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g className="animate-bob">
          <motion.path d="M424 72 L506 34 L478 110 L458 86 Z" fill={c.planeFill} {...draw(1.5, 0.8)} />
          <motion.path d="M458 86 L506 34" {...draw(1.9, 0.4)} />
          <motion.path d="M458 86 L452 106 L468 96" fill="#ffed00" {...draw(2.1, 0.4)} />
        </g>
      </motion.g>
    </svg>
  );
}
