export const SERVICES_COPY = {
  heading: "What can I design for you?",
  subline: "Choose the design package that fits your project.",
  customLine: "Need reels, motion or any other custom design? Prices depend on the project.",
  customButton: "DM me 👋",
};

/**
 * Click target for each card:
 * - `pricingTab`: jumps to the pricing panel and opens that tab (id from content/pricing.ts)
 * - `href`: any other link (e.g. "/linkedin" or "#custom-quote")
 */
export type Service = { title: string; text: string; tag: string; href?: string; pricingTab?: string };

export const SERVICES: Service[] = [
  {
    title: "Social Media Design",
    text: "Posts, Carousels, and Ads with a clear message and a consistent look, so people start recognising your brand as they scroll.",
    tag: "Social Media",
    pricingTab: "social",
  },
  {
    title: "Flyer & Brochure Design",
    text: "I organise your offers, services, and business details into designs that are easy to read and ready to print.",
    tag: "Flyer",
    pricingTab: "print",
  },
  {
    title: "Restaurant Menu & Packaging Design",
    text: "Menus that make choosing easy, and packaging that brings your restaurant's personality to every takeaway order.",
    tag: "Menu & Packaging",
    pricingTab: "menu",
  },
  {
    title: "Reels Editing & Motion Design",
    text: "I edit your footage and bring movement to your designs, creating reels and short videos that keep your message clear and interesting.",
    tag: "Editing & Motion",
    href: "#custom-quote",
  },
  {
    title: "Website Design",
    // Temporary text: replace later.
    text: "I design and build websites for small businesses and personal brands: clean layout, easy to read, and made to bring you messages, not just visits.",
    tag: "Website",
    pricingTab: "web",
  },
  {
    title: "LinkedIn Branding",
    text: "I bring your banner, profile headshot, and profile content together so people quickly understand what you do and why they should work with you",
    tag: "LinkedIn",
    href: "/linkedin",
  },
];
