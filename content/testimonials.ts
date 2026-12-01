/**
 * SAMPLE DATA: replace with real reviews.
 * page: "main" shows on /, "linkedin" on /linkedin, "both" on both pages.
 * photo: optional path in /public/testimonials, e.g. "/testimonials/jane.jpg"
 */
export type Testimonial = {
  tag: string;
  quote: string;
  name: string;
  role: string;
  photo?: string;
  page: "main" | "linkedin" | "both";
};

export const TESTIMONIALS: Testimonial[] = [
  // ── Main page (8 incl. "both") ──
  { tag: "Speed", quote: "Sample review: The menu was ready faster than I expected and it looked great on the first try.", name: "Client Name", role: "Restaurant Owner, USA", page: "main" },
  { tag: "Quality", quote: "Sample review: Our listings posts finally look premium and consistent across every platform.", name: "Client Name", role: "Real Estate Agent, UAE", page: "main" },
  { tag: "Communication", quote: "Sample review: Quick replies, clear questions, and no back-and-forth confusion at all.", name: "Client Name", role: "Clinic Manager, UK", page: "main" },
  { tag: "First draft approved", quote: "Sample review: We approved the brochure on the very first draft. That never happens.", name: "Client Name", role: "Travel Agency Owner, Canada", page: "main" },
  { tag: "Creative ideas", quote: "Sample review: Came back with ideas for our launch posts we hadn't even thought of.", name: "Client Name", role: "Organic Brand Founder, USA", page: "main" },
  { tag: "On time", quote: "Sample review: Fifteen posts a month, every one delivered on schedule.", name: "Client Name", role: "Cafe Owner, UK", page: "main" },
  { tag: "Easy process", quote: "Sample review: I sent a voice note and a few photos. A day later I had a print-ready flyer.", name: "Client Name", role: "Founder, Canada", page: "both" },
  { tag: "Listens", quote: "Sample review: Listened carefully and turned my messy notes into something people actually read.", name: "Client Name", role: "Consultant, UAE", page: "both" },
  // ── LinkedIn page (6 incl. "both") ──
  { tag: "Quality", quote: "Sample review: My banner and Featured section finally explain what I do in two seconds.", name: "Client Name", role: "Business Coach, USA", page: "linkedin" },
  { tag: "Speed", quote: "Sample review: Full profile revamp done in two days. Recruiters started messaging that week.", name: "Client Name", role: "Product Manager, UK", page: "linkedin" },
  { tag: "First draft approved", quote: "Sample review: The headshot edit looked like me, just on a good day. Approved instantly.", name: "Client Name", role: "Founder, Canada", page: "linkedin" },
  { tag: "Communication", quote: "Sample review: Honest profile feedback before any design. Super helpful.", name: "Client Name", role: "Career Consultant, UAE", page: "linkedin" },
];
