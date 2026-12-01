import { LINKEDIN_KEYWORD } from "./site";

export const LI_NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Packages", href: "#packages" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faqs" },
];

export const LI_BACK_LINK = "← Other designs";
export const LI_DM = `DM me "${LINKEDIN_KEYWORD}" 👋`;

export const LI_HERO = {
  sticker: "For founders, coaches & professionals on LinkedIn",
  headlineLine1: "Good at what you do?",
  headlineLine2Before: "Your profile ",
  highlight: "should show it.",
  subline: "Stop looking like everyone else on LinkedIn.",
  primary: `DM me "${LINKEDIN_KEYWORD}" on LinkedIn`,
  secondary: "See profile makeovers",
  note: "psst… recruiters and clients check this first 👀",
};

export const LI_WORK = {
  heading: "Profiles that got seen.",
  subline: "Banners, headshots and Featured sections from real profiles.",
  tabs: [
    { id: "banners", label: "Banners", folder: "banners" },
    { id: "headshots", label: "Headshots", folder: "headshots" },
    { id: "featured", label: "Featured Section", folder: "featured" },
    { id: "full-profile", label: "Full Profile", folder: "full-profile" },
    { id: "before-after", label: "Before / After", folder: "before-after" },
  ],
};

export const LI_PACKAGES = {
  heading: "Pick your package.",
  subline: "Everything is designed together, so your profile tells one clear story.",
  button: `DM me "${LINKEDIN_KEYWORD}"`,
  note: "I design and write your profile. I don't post or manage your account.",
  packages: [
    {
      name: "LinkedIn Starter",
      price: "$50",
      features: ["1 LinkedIn banner", "Profile headshot", "Unlimited revisions", "PNG & JPEG files", "2 days delivery"],
    },
    {
      name: "LinkedIn Brand Upgrade",
      price: "$100",
      recommended: true,
      badge: "BEST SELLING",
      features: ["1 LinkedIn banner", "Profile headshot", "2 Featured section designs", "Unlimited revisions", "PNG & JPEG files", "30 hours delivery"],
    },
    {
      name: "Complete LinkedIn Revamp",
      price: "$150",
      badge: "RECOMMENDED",
      badgeTone: "blue" as const,
      features: [
        "2 LinkedIn banners",
        "Profile headshot",
        "3 Featured section designs",
        "Headline + About section rewrite",
        "Profile positioning & visual direction",
        "Unlimited revisions",
        "PNG & JPEG files",
        "48 hours delivery",
      ],
    },
  ],
};

export const LI_PROCESS = {
  heading: "How it works",
  steps: [
    { title: `DM me "${LINKEDIN_KEYWORD}"`, text: "Send me your LinkedIn link and what you do." },
    { title: "Quick profile check", text: "I look at your profile and tell you honestly what's working and what's not." },
    { title: "Copy first, then design", text: "I write your profile copy first and send it to you for confirmation. Once you approve, I design your banner, headshot and Featured section." },
    { title: "Review & go live", text: "You give feedback, I adjust, and you upload everything with my simple guide." },
  ],
};

export const LI_CTA = {
  headline: "Let's fix your first impression.",
  subline: `DM me "${LINKEDIN_KEYWORD}" on LinkedIn and I'll take a look.`,
  primary: "DM me on LinkedIn",
  secondary: "WhatsApp",
};
