import Image from "next/image";

/**
 * Blue sky with soft code-drawn clouds that drift very slowly.
 * If /public/hero/clouds.png exists, pass its path as `cloudsImage` to use it instead.
 */
const puff = (x: string, y: string, w: string, h: string, a = 0.95) =>
  `radial-gradient(closest-side, rgb(255 255 255 / ${a}) 35%, rgb(255 255 255 / 0)) ${x} ${y} / ${w} ${h} no-repeat`;

const cloud = (a = 0.95) =>
  [
    puff("8%", "78%", "34%", "62%", a),
    puff("28%", "40%", "40%", "95%", a),
    puff("52%", "22%", "42%", "100%", a),
    puff("74%", "48%", "40%", "90%", a),
    puff("95%", "80%", "30%", "60%", a),
    puff("50%", "100%", "100%", "55%", a),
  ].join(",");

type CloudDef = { left: string; bottom: string; w: string; h: string; dur: string; delay: string; op: number };

const DEFAULT_CLOUDS: CloudDef[] = [
  { left: "-12%", bottom: "-6%", w: "58%", h: "38%", dur: "110s", delay: "-20s", op: 1 },
  { left: "50%", bottom: "-8%", w: "64%", h: "42%", dur: "130s", delay: "-60s", op: 1 },
  { left: "22%", bottom: "6%", w: "46%", h: "26%", dur: "95s", delay: "-35s", op: 0.85 },
  { left: "-6%", bottom: "26%", w: "30%", h: "16%", dur: "120s", delay: "-10s", op: 0.55 },
  { left: "72%", bottom: "30%", w: "26%", h: "14%", dur: "100s", delay: "-50s", op: 0.5 },
  { left: "36%", bottom: "-14%", w: "50%", h: "30%", dur: "140s", delay: "-80s", op: 1 },
];

export function Sky({
  className = "",
  cloudsImage,
  clouds = DEFAULT_CLOUDS,
  children,
}: {
  className?: string;
  cloudsImage?: string;
  clouds?: CloudDef[];
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ background: "linear-gradient(180deg, #008cff 0%, #1d9bff 38%, #6cc4ff 70%, #c4e8ff 100%)" }}
    >
      {/* soft sun glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-20%] -z-10 h-[70%] w-[80%] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgb(255 255 255 / 0.22), transparent)" }}
      />
      {cloudsImage ? (
        <Image src={cloudsImage} alt="" fill sizes="100vw" className="pointer-events-none -z-10 object-cover object-bottom" priority />
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {clouds.map((c, i) => (
            <div
              key={i}
              className="absolute animate-drift will-change-transform"
              style={{
                left: c.left,
                bottom: c.bottom,
                width: c.w,
                height: c.h,
                opacity: c.op,
                background: cloud(),
                ["--drift-duration" as string]: c.dur,
                animationDelay: c.delay,
              }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-[22%]" style={{ background: "linear-gradient(180deg, rgb(255 255 255 / 0), rgb(255 255 255 / 0.75))" }} />
        </div>
      )}
      {children}
    </div>
  );
}

export type { CloudDef };
