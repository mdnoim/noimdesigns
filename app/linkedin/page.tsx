import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { SkyHero } from "@/components/hero/SkyHero";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/Footer";
import { LiPackages, LiProcess, LiWork } from "@/components/linkedin/LiSections";
import { Button } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";
import { LinkedIn, WhatsApp } from "@/components/ui/icons";
import { listAssets, fileExists } from "@/lib/assets";
import { LINKEDIN_URL, META, WHATSAPP_URL } from "@/content/site";
import { LI_BACK_LINK, LI_CTA, LI_DM, LI_HERO, LI_NAV } from "@/content/linkedin";
import { LINKEDIN_FAQ } from "@/content/faq";
import { TESTIMONIALS } from "@/content/testimonials";

export const metadata: Metadata = {
  title: META.linkedin.title,
  description: META.linkedin.description,
  alternates: { canonical: "/linkedin" },
  openGraph: { title: META.linkedin.title, description: META.linkedin.description, url: "/linkedin" },
  twitter: { card: "summary_large_image", title: META.linkedin.title, description: META.linkedin.description },
};

export default function LinkedInPage() {
  const heroItems = listAssets("linkedin/hero");
  const clouds = fileExists("hero/clouds.png") ? "/hero/clouds.png" : undefined;
  const testimonials = TESTIMONIALS.filter((t) => t.page === "linkedin" || t.page === "both");

  return (
    <>
      <Nav links={LI_NAV} backLink={{ label: LI_BACK_LINK, href: "/" }} cta={{ label: LI_DM, href: LINKEDIN_URL }} />
      <main id="main">
        <SkyHero
          sticker={LI_HERO.sticker}
          title={
            <>
              {LI_HERO.headlineLine1}{" "}
              <span className="lg:block">
                {LI_HERO.headlineLine2Before}
                <Highlight>{LI_HERO.highlight}</Highlight>
              </span>
            </>
          }
          subline={LI_HERO.subline}
          buttons={
            <>
              <Button href={LINKEDIN_URL} variant="yellow" arrow>{LI_HERO.primary}</Button>
              <Button href="#work" variant="glass">{LI_HERO.secondary}</Button>
            </>
          }
          items={heroItems}
          cloudsImage={clouds}
          note={LI_HERO.note}
          arcLabel="LinkedIn designs"
        />
        <LiWork />
        <About />
        <LiPackages />
        <LiProcess />
        <Testimonials items={testimonials} />
        <Faq items={LINKEDIN_FAQ} />
        <FinalCta
          headline={LI_CTA.headline}
          subline={LI_CTA.subline}
          buttons={
            <>
              <Button href={LINKEDIN_URL} variant="blue" icon={<LinkedIn />}>{LI_CTA.primary}</Button>
              <Button href={WHATSAPP_URL} variant="outline" icon={<WhatsApp />}>{LI_CTA.secondary}</Button>
            </>
          }
        />
      </main>
      <Footer links={LI_NAV} />
    </>
  );
}
