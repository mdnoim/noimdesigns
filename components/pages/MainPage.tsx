import { Nav } from "@/components/Nav";
import { SkyHero } from "@/components/hero/SkyHero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { LinkedInTeaser } from "@/components/sections/LinkedInTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";
import { LinkedIn, WhatsApp } from "@/components/ui/icons";
import { listAssets, fileExists } from "@/lib/assets";
import { BOOKING_URL, LINKEDIN_URL, MAIN_CTA, MAIN_HERO, MAIN_NAV, WHATSAPP_URL } from "@/content/site";
import { MAIN_FAQ } from "@/content/faq";
import { TESTIMONIALS } from "@/content/testimonials";

export function MainPage() {
  const heroItems = listAssets("hero/floating");
  const clouds = fileExists("hero/clouds.png") ? "/hero/clouds.png" : undefined;
  const testimonials = TESTIMONIALS.filter((t) => t.page === "main" || t.page === "both");

  return (
    <>
      <Nav links={MAIN_NAV} pill={{ label: "LinkedIn Branding", href: "/linkedin" }} cta={{ label: "DM me 👋", href: WHATSAPP_URL }} />
      <main id="main">
        <SkyHero
          title={
            <>
              {MAIN_HERO.headlineLine1}{" "}
              <span className="lg:block">
                {MAIN_HERO.headlineLine2Before}
                <Highlight>{MAIN_HERO.highlight}</Highlight>
              </span>
            </>
          }
          subline={MAIN_HERO.subline}
          buttons={
            <>
              <Button href={BOOKING_URL} variant="yellow" arrow>{MAIN_HERO.primary}</Button>
              <Button href="#work" variant="glass">{MAIN_HERO.secondary}</Button>
            </>
          }
          items={heroItems}
          cloudsImage={clouds}
          arcLabel="Selected designs"
        />
        <LogoMarquee />
        <Work />
        <About />
        <Services />
        <LinkedInTeaser />
        <Testimonials items={testimonials} />
        <Faq items={MAIN_FAQ} />
        <FinalCta
          headline={MAIN_CTA.headline}
          subline={MAIN_CTA.subline}
          buttons={
            <>
              <Button href={WHATSAPP_URL} variant="blue" icon={<WhatsApp />}>WhatsApp</Button>
              <Button href={LINKEDIN_URL} variant="outline" icon={<LinkedIn />}>LinkedIn</Button>
            </>
          }
        />
      </main>
      <Footer links={MAIN_NAV} />
    </>
  );
}
