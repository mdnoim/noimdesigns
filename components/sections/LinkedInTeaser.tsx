import { listAssets } from "@/lib/assets";
import { LINKEDIN_TEASER } from "@/content/site";
import { ProfileFrame } from "../ProfileFrame";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function LinkedInTeaser() {
  // Noim's own profile (public/linkedin/profile/banner.* + headshot.*); falls back to the gallery folders
  const profile = listAssets("linkedin/profile");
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
          <ProfileFrame
            banner={banner}
            headshot={headshot}
            name={LINKEDIN_TEASER.profileName}
            headline={LINKEDIN_TEASER.profileHeadline}
            className="rotate-[-3deg] transition-transform duration-700 hover:rotate-0" />
        </div>
      </Reveal>
    </section>
  );
}
