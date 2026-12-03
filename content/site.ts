/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONSTANTS: edit links, contact details and shared copy here.
 *  Anything still marked {{LIKE_THIS}} is a placeholder you need to fill.
 *  (Search the project for "{{" to find every one.)
 * ─────────────────────────────────────────────────────────────
 */

export const WHATSAPP_NUMBER = "8801609505357";

/** Build a WhatsApp link with a prefilled message. */
export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL =
  "https://wa.me/8801609505357?text=Hi%2C%20I%27m%20interested%20in%20working%20with%20you.";

/** I may replace this with a booking link (Calendly / Cal.com) later. */
export const BOOK_CALL_URL = waLink("Hi Noim, I'd like to book a quick call.");

export const LINKEDIN_URL = "https://www.linkedin.com/in/mohdnoimuddin/";
export const INSTAGRAM_URL = "https://www.instagram.com/noim_designs_/";
export const FACEBOOK_URL = "https://www.facebook.com/share/1FH8PzAJVk/";
export const BEHANCE_URL = "https://www.behance.net/mohdnoimuddin";
export const LINKEDIN_KEYWORD = "PROFILE";
export const PAYMENT_METHODS =
  "Payoneer, bank transfer, or through Upwork/Fiverr. Whatever is easier for you. Full payment is needed before I start.";

/** "Let's begin" buttons open WhatsApp naming the package. */
export const packageLink = (packageName: string) =>
  waLink(`Hi Noim, I'm interested in the ${packageName} package.`);

/**
 * ── PLACEHOLDERS ────────────────────────────────────────────
 * Fill these in later. Each is also listed in README.md.
 */
export const PLACEHOLDERS = {
  /** Your live domain, e.g. "https://noimdesigns.com". Used for SEO + share images.
   *  Until set, Vercel's deployment URL is used automatically. */
  SITE_URL: "{{SITE_URL}}",
  /** Optional booking link (Calendly/Cal.com). If filled, it replaces BOOK_CALL_URL. */
  BOOKING_LINK: "https://calendly.com/mdnoimuddin/30-min-design-discovery-call",
  /** About section copy is temporary: edit ABOUT.paragraphs below. */
  ABOUT_COPY: "{{ABOUT_COPY}}",
  /** Website Design service card text is temporary: edit content/services.ts. */
  WEBSITE_SERVICE_TEXT: "{{WEBSITE_SERVICE_TEXT}}",
  /** Testimonials are SAMPLES: replace in content/testimonials.ts. */
  TESTIMONIALS: "{{TESTIMONIALS}}",
} as const;

const isFilled = (v: string) => !v.startsWith("{{");

export const BOOKING_URL = isFilled(PLACEHOLDERS.BOOKING_LINK)
  ? PLACEHOLDERS.BOOKING_LINK
  : BOOK_CALL_URL;

export const SITE_URL = isFilled(PLACEHOLDERS.SITE_URL)
  ? PLACEHOLDERS.SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

/* ── Shared copy ───────────────────────────────────────────── */

export const BRAND = { name: "Noim" };

export const PROOF_LINE = ["240+ clients", "4+ years", "5 countries"];

export const SOCIALS = [
  { label: "Instagram", href: INSTAGRAM_URL, icon: "instagram" },
  { label: "Facebook", href: FACEBOOK_URL, icon: "facebook" },
  { label: "Behance", href: BEHANCE_URL, icon: "behance" },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: "linkedin" },
] as const;

export const ABOUT = {
  label: "ABOUT ME",
  heading: "Hey, This is Noim 👋",
  paragraphs: [
    "I didn't start designing for money. I started because I was passionate about it. My first paid project came in the middle of 2022, and I was happy just to get it.",
    "Then I joined an agency and began working with restaurants, real estate, interior & hotel brands, and founders. That changed everything for me. I saw how much a menu, a brochure or a post can change the way people see a business.",
  ],
  highlightsLabel: "Where it stands today:",
  highlights: [
    "240+ brands served across the USA, UK, UAE, Canada & Australia",
    "2800+ social media designs, 135+ menus and 90+ brochures designed",
    "35+ restaurant brands and 28+ real estate brands",
  ],
  button: "Book a call (I don't bite)",
  badgeText: "GRAPHIC DESIGNER • 4+ YEARS • 240+ CLIENTS • ",
  stats: [
    { value: "4+", label: "Years of design experience" },
    { value: "240+", label: "Clients I've worked with" },
    { value: "135+", label: "Menus designed" },
    { value: "90+", label: "Brochures designed" },
  ],
};

export const FOOTER_LINE = "© 2026 Noim. Designed by me, obviously.";

/* ── Main page ─────────────────────────────────────────────── */

export const MAIN_NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faqs" },
];

export const MAIN_HERO = {
  headlineLine1: "Your brand has something to say.",
  headlineLine2Before: "I make sure people ",
  highlight: "see it.",
  subline:
    "I design social media posts, menus, flyers and brochures, and I also design and build websites for restaurants, real estate brands and growing businesses in the USA, UK, UAE and Canada.",
  primary: "Book a call (I don't bite)",
  secondary: "See my work",
};

export const LOGOS_LABEL = "Trusted by restaurants, real estate and growing brands";

export const LINKEDIN_TEASER = {
  tag: "LINKEDIN BRANDING",
  profileName: "Mohd Noim Uddin",
  profileHeadline: "Lead Creative Designer | Social Media, Menu & LinkedIn Branding",
  heading: "Get your profile seen on LinkedIn.",
  text: "Banner, headshot, Featured section, headline and About, all designed together so your profile tells one clear story.",
  button: "See LinkedIn packages →",
};

export const TESTIMONIALS_COPY = {
  heading: "Seen by clients. Said by clients.",
  subline: "Real words from people I've worked with.",
};

export const MAIN_CTA = {
  headline: "Let's make it clear. Then beautiful.",
  subline: "Want your brand to get seen? Send me a message.",
};

export const META = {
  /** browser tab title on every page */
  tabTitle: "Noim Designs",
  main: {
    title: "Noim | Graphic Designer for Social Media, Menus & Brochures",
    description:
      "Social media, menu, flyer and brochure design for restaurants, real estate brands and growing businesses.",
  },
  linkedin: {
    title: "Noim | LinkedIn Profile Branding",
    description:
      "LinkedIn banners, headshots, Featured sections, headline and About, designed together.",
  },
};
