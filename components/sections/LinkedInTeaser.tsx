import Image from "next/image";
import { listAssets } from "@/lib/assets";
import { LINKEDIN_TEASER } from "@/content/site";
import { ProfileFrame } from "../ProfileFrame";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function LinkedInTeaser() {
  // Noim's own profile: a screenshot (public/linkedin/profile/screenshot.*) wins; otherwise banner.* + headshot.*
  // in a mock profile frame, falling back to the gallery folders
  const profile = listAssets("linkedin/profile");
  const shot = profile.find((a) => a.name === "screenshot");
  const banner = profile.find((a) => a.name === "banner") ?? listAssets("linkedin/banners")[0];
  const headshot = profile.find((a) => a.name === "headshot") ?? listAssets("linkedin/headshots")[0];
  return (
    <section aria-labelledby="li-teaser-title" className="px-4 py-8 sm:px-8">
      <Reveal className="mx-auto grid max-w-[1240px] items-center gap-12 overflow-hidden rounded-[28px] bg-[#e6f3ff] px-6 py-14 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-20">
        <div>
          <span className="inline-block rounded-full bg-yellow px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-navy">{LINKEDIN_TEASER.tag}</span>
          <h2 id="li-teaser-title" className="mt-5 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">{LINKEDIN_TEASER.heading}</h2>
          <p className="mt-4 max-w-md text-lg text-muted">{LINKEDIN_TEASER.text}</p>
          <div className="mt-8">
            <Button href="/linkedin" variant="blue">{LINKEDIN_TEASER.button}</Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          {shot ? (
            <div className="rotate-[-3deg] overflow-hidden rounded-[20px] bg-white shadow-lift ring-1 ring-navy/5 transition-transform duration-700 hover:rotate-0">
              <Image
                src={shot.src}
                alt={`${LINKEDIN_TEASER.profileName}'s LinkedIn profile`}
                width={shot.width}
                height={shot.height}
                sizes="(min-width:1024px) 500px, 92vw"
                className="block h-auto w-full"
              />
            </div>
          ) : (
            <ProfileFrame
              banner={banner}
              headshot={headshot}
              name={LINKEDIN_TEASER.profileName}
              headline={LINKEDIN_TEASER.profileHeadline}
              className="rotate-[-3deg] transition-transform duration-700 hover:rotate-0" />
          )}
        </div>
      </Reveal>
    </section>
  );
}
