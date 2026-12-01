import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subline,
  align = "center",
  tone = "dark",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subline?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  id?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className={`mb-4 font-mono text-xs uppercase tracking-[0.18em] ${tone === "light" ? "text-white" : "text-blue-ink"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`text-balance text-4xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem] ${
          tone === "light" ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subline && (
        <p className={`mt-4 ${tone === "light" ? "text-[19px] font-bold text-white" : "text-lg text-muted"} ${center ? "mx-auto" : ""} ${tone === "light" ? "max-w-3xl" : "max-w-xl"} text-pretty`}>
          {subline}
        </p>
      )}
    </Reveal>
  );
}
