import { BEHANCE_URL } from "./site";

export const WORK_COPY = {
  heading: "Featured Projects",
  subline: "Work that got seen. Pick a category.",
  loadMore: "Load more",
  pageSize: 9,
};

export type WorkCategory = {
  id: string;
  label: string;
  /** folder under /public/work */
  folder: string;
  tag: string;
  behance: string;
  /** optional sub-folders shown as filter chips */
  industries?: { id: string; label: string; folder: string }[];
};

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: "social-media",
    label: "Social Media Design",
    folder: "social-media",
    tag: "Social Media",
    behance:
      "https://www.behance.net/gallery/252213519/Social-Media-Design-Kacchi-Dine",
    industries: [
      { id: "restaurant-food", label: "Restaurant & Food", folder: "restaurant-food" },
      { id: "real-estate", label: "Real Estate", folder: "real-estate" },
      { id: "healthcare", label: "Healthcare", folder: "healthcare" },
      { id: "travel-tourism", label: "Travel & Tourism", folder: "travel-tourism" },
      { id: "organic-brands", label: "Organic Brands", folder: "organic-brands" },
      { id: "other-brands", label: "Other Brands", folder: "other-brands" },
    ],
  },
  { id: "creative-design", label: "Creative Design", folder: "creative-design", tag: "Creative", behance: BEHANCE_URL },
  {
    id: "menu-design",
    label: "Menu Design",
    folder: "menu-design",
    tag: "Menu",
    behance:
      "https://www.behance.net/gallery/252394425/Restaurant-Menu-Design-Fiverr-Client-Project",
  },
  {
    id: "flyer-brochure",
    label: "Flyer & Brochure Design",
    folder: "flyer-brochure",
    tag: "Flyer & Brochure",
    behance:
      "https://www.behance.net/gallery/251268555/Custom-Professional-Flyer-Designs-Print-Ready-Flyer",
  },
  { id: "rollup-banner", label: "Rollup Banner Design", folder: "rollup-banner", tag: "Rollup", behance: BEHANCE_URL },
  { id: "reels-motion", label: "Reels & Motion Design", folder: "reels-motion", tag: "Motion", behance: BEHANCE_URL },
  { id: "website-design", label: "Website Design", folder: "website-design", tag: "Website", behance: BEHANCE_URL },
];

export const BEHANCE_LINK_LABEL = "See more on Behance →";
