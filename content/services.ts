export const SERVICES_COPY = {
  heading: "What can I design for you?",
  subline: "Choose the design package that fits your project.",
  customLine: "Need reels, motion or a website? Prices depend on the project.",
  customButton: "DM me 👋",
};

export type Service = { title: string; text: string; tag: string; href?: string };

export const SERVICES: Service[] = [
  {
    title: "Social Media Design",
    text: "Posts, Carousels, and Ads with a clear message and a consistent look, so people start recognising your brand as they scroll.",
    tag: "Social Media",
  },
  {
    title: "Flyer & Brochure Design",
    text: "I organise your offers, services, and business details into designs that are easy to read and ready to print.",
    tag: "Flyer",
  },
  {
    title: "Restaurant Menu & Packaging Design",
    text: "Menus that make choosing easy, and packaging that brings your restaurant's personality to every takeaway order.",
    tag: "Menu & Packaging",
  },
  {
    title: "Reels Editing & Motion Design",
    text: "I edit your footage and bring movement to your designs, creating reels and short videos that keep your message clear and interesting.",
    tag: "Editing & Motion",
  },
  {
    title: "Website Design",
    // Temporary text: replace later.
    text: "I design and build websites for small businesses and personal brands: clean layout, easy to read, and made to bring you messages, not just visits.",
    tag: "Website",
  },
  {
    title: "LinkedIn Branding",
    text: "I bring your banner, profile headshot, and profile content together so people quickly understand what you do and why they should work with you",
    tag: "LinkedIn",
    href: "/linkedin",
  },
];
