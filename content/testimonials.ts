/**
 * Main page reviews are client words supplied by Noim (lightly tidied, not rewritten).
 * LinkedIn page entries are still SAMPLES: replace them with real LinkedIn reviews.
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
  // ── Main page: client reviews ──
  { tag: "Since 2024", quote: "I've been working with Noim since 2024 on our full branding and our branch opening designs. He's great at ad design.", name: "Kutub Uddin", role: "Owner, Kacchi Dine · UAE", page: "main" },
  { tag: "Social Media Design", quote: "The designs fit our restaurant perfectly. Loved the colours and overall look.", name: "Sarah Mitchell", role: "Owner, The Olive Kitchen · London, UK", page: "main" },
  { tag: "Brochure Design", quote: "The property brochure turned out really well. Clean and professional.", name: "Michael Bennett", role: "Owner, Oakridge Properties · California, USA", page: "main" },
  { tag: "Fast delivery", quote: "Amazed by the quality, attention to detail and overall experience. Fast revisions, fast delivery.", name: "Danfer", role: "Owner, Big Daddy's · USA", page: "main" },
  { tag: "Menu design", quote: "Excellent experience! Noim did an amazing job creating a professional and visually appealing menu for my restaurant.", name: "Wafi Mohamed", role: "Fay Road Restaurant · USA", page: "main" },
  { tag: "Website Design", quote: "The website feels welcoming and professional. Really pleased with it.", name: "Rachel Adams", role: "Owner, Everwell Health · New York, USA", page: "main" },
  { tag: "Website Design", quote: "Our new website looks great and is much easier to navigate.", name: "Emily Clarke", role: "Owner, The Copper Spoon · Manchester, UK", page: "main" },
  { tag: "Gets the brief", quote: "Understands the objective every time.", name: "Oarslanboga", role: "Kebab Ye Restaurant · UK", page: "main" },
  { tag: "Menu design", quote: "Very happy with the menu work for my restaurant, Buster's Sanford.", name: "rkennerney", role: "Buster's Sanford · USA", page: "main" },
  { tag: "Website Design", quote: "Love how the website turned out. Simple, modern and easy to use.", name: "Jessica Morgan", role: "Owner, Prime Haven Estates · Arizona, USA", page: "main" },
  { tag: "Social Media Design", quote: "Loved the social media designs. Fresh, clean and consistent.", name: "Olivia Brown", role: "Owner, PureCare Dental · Bristol, UK", page: "main" },
  { tag: "Listens", quote: "Updated our menu to something modern and clean. Very vibrant. Took all of my direction and made something magical.", name: "jwoodshpe", role: "Hapeville Pizza · USA", page: "main" },
  { tag: "Easy to work with", quote: "Amazing to work with.", name: "threepcchicken", role: "3PC Chicken · USA", page: "main" },
  { tag: "Flyer Design", quote: "Good communication and great attention to detail. Happy with the final design.", name: "Robert Hayes", role: "Owner, Kensington Homes · Leeds, UK", page: "main" },
  // ── LinkedIn page: SAMPLES ──
  { tag: "Easy process", quote: "Sample review: I sent a voice note and a few photos. A day later I had a print-ready flyer.", name: "Client Name", role: "Founder, Canada", page: "linkedin" },
  { tag: "Listens", quote: "Sample review: Listened carefully and turned my messy notes into something people actually read.", name: "Client Name", role: "Consultant, UAE", page: "linkedin" },
  { tag: "Quality", quote: "Sample review: My banner and Featured section finally explain what I do in two seconds.", name: "Client Name", role: "Business Coach, USA", page: "linkedin" },
  { tag: "Speed", quote: "Sample review: Full profile revamp done in two days. Recruiters started messaging that week.", name: "Client Name", role: "Product Manager, UK", page: "linkedin" },
  { tag: "First draft approved", quote: "Sample review: The headshot edit looked like me, just on a good day. Approved instantly.", name: "Client Name", role: "Founder, Canada", page: "linkedin" },
  { tag: "Communication", quote: "Sample review: Honest profile feedback before any design. Super helpful.", name: "Client Name", role: "Career Consultant, UAE", page: "linkedin" },
];
