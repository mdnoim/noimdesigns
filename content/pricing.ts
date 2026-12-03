/** Add a new tab by adding another object to PRICING_TABS. */
export type Package = {
  name: string;
  price: string;
  recommended?: boolean;
  features: string[];
};
export type PricingTab = { id: string; label: string; packages: Package[] };

export const BUTTON_LABEL = "Let's Begin";
export const RECOMMENDED_LABEL = "RECOMMENDED";

export const PRICING_TABS: PricingTab[] = [
  {
    id: "social",
    label: "Social Media Design",
    packages: [
      {
        name: "Single Design",
        price: "$20",
        features: [
          "One custom design",
          "Consistent with your branding",
          "2 revision rounds",
          "PNG & JPEG files for upload",
          "1 day delivery",
        ],
      },
      {
        name: "Monthly Design",
        price: "$290",
        recommended: true,
        features: [
          "15 custom designs per month",
          "Content included: post ideas & captions",
          "Consistent with your brand style",
          "Multiple sizes/platform adaptations if needed",
          "Up to 3 revisions per design",
          "PNG & JPEG files for upload",
          "Designs delivered throughout the month",
        ],
      },
      {
        name: "Carousel",
        price: "$100",
        features: [
          "Up to 6 slides",
          "Custom design",
          "Optimized for LinkedIn / Instagram",
          "Consistent with your branding",
          "3 revision rounds",
          "PDF, JPEG & PNG files for upload",
          "3 days delivery",
        ],
      },
    ],
  },
  {
    id: "print",
    label: "Flyer & Brochure",
    packages: [
      {
        name: "Flyer Design",
        price: "$50–$100",
        features: [
          "Single or double-sided flyer",
          "Custom design",
          "Print-ready setup with files",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "2–3 days delivery",
        ],
      },
      {
        name: "Brochure Design",
        price: "$100–$200",
        features: [
          "Bi-fold or tri-fold brochure",
          "Custom design",
          "Print-ready setup with files",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "3–4 days delivery",
        ],
      },
      {
        name: "Roll-Up Banner Design",
        price: "$50",
        features: [
          "One custom roll-up banner",
          "Custom design",
          "Print-ready setup with files",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "3–4 days delivery",
        ],
      },
    ],
  },
  {
    id: "menu",
    label: "Restaurant Menu Design",
    packages: [
      {
        name: "Single-Sided Menu",
        price: "$50",
        features: [
          "Single-sided menu design",
          "Custom design",
          "Print-ready setup",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "2–3 days delivery",
        ],
      },
      {
        name: "Double-Sided Menu",
        price: "$80",
        features: [
          "Double-sided menu design",
          "Custom design",
          "Print-ready setup",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "2–3 days delivery",
        ],
      },
      {
        name: "Bi-Fold / Trifold Menu",
        price: "$100",
        recommended: true,
        features: [
          "Custom design",
          "Print-ready setup",
          "Unlimited revisions",
          "Source file, PDF, PNG & JPEG files",
          "2–3 days delivery",
        ],
      },
    ],
  },
  {
    id: "web",
    label: "Website Design",
    packages: [
      {
        name: "Landing Page",
        price: "$500",
        features: [
          "1-page website, custom design + development",
          "Mobile responsive",
          "Contact form + WhatsApp button",
          "Basic SEO, domain & hosting setup",
          "2 revision rounds",
          "5–7 days delivery",
        ],
      },
      {
        name: "Business Website",
        price: "$900",
        recommended: true,
        features: [
          "Up to 5 pages, custom design + development",
          "Easy content editing (CMS)",
          "Contact form, Google Maps, social links",
          "Basic SEO + speed optimization",
          "3 revision rounds",
          "10–14 days delivery",
        ],
      },
      {
        name: "Custom Full-Stack Website",
        price: "$1,800+",
        features: [
          "Up to 10 pages, front end + back end",
          "Admin dashboard & database",
          "Booking / online ordering / e-commerce",
          "Payment & email integrations",
          "SEO setup + 1 month support",
          "3–4 weeks delivery",
        ],
      },
    ],
  },
];
