import { PAYMENT_METHODS } from "./site";

export type FaqItem = { q: string; a: string };

export const FAQ_HEADING = "Quick answers";

export const MAIN_FAQ: FaqItem[] = [
  { q: "Who do you work with?", a: "Restaurants, real estate brands, founders and growing businesses." },
  { q: "How long does it take?", a: "Most designs take 1–3 days. For bigger projects, I'll confirm the timeline before we start." },
  { q: "How many revisions?", a: "It depends on the package. Social media designs include 3 revision rounds. Print designs include unlimited revisions." },
  { q: "Do I get editable files?", a: "Yes. You get the source file plus PDF, PNG and JPG." },
  { q: "Do you write the text?", a: "I organise and polish your text. For LinkedIn, I write your headline and About too." },
  { q: "Do you work with clients outside Bangladesh?", a: "Yes. Most of my clients are in the USA, UK, UAE and Canada." },
  { q: "How do I pay?", a: PAYMENT_METHODS },
  { q: "How do we start?", a: "Send me a message with what you need and your deadline." },
];

export const LINKEDIN_FAQ: FaqItem[] = [
  { q: "Who is this for?", a: "Founders, coaches, consultants and professionals who use LinkedIn for work." },
  { q: "Do you write my headline and About?", a: "Yes, in the Complete LinkedIn Revamp." },
  { q: "Do I need a professional photo?", a: "No. Send me your best photo and I'll turn it into a clean profile headshot." },
  { q: "Will you post for me?", a: "No. I design, you post." },
  { q: "How long does it take?", a: "2–3 days for most packages." },
  { q: "How many revisions?", a: "Unlimited, until it feels like you." },
  { q: "How do I pay?", a: PAYMENT_METHODS },
  { q: "How do we start?", a: 'DM me "PROFILE" on LinkedIn.' },
];
