# Noim Designs: portfolio

Two-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

- `/`: main design portfolio (social media, menus, flyers & brochures, rollups, reels, websites)
- `/linkedin`: landing page for LinkedIn profile branding clients

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where things live

| What | File |
| --- | --- |
| Links, WhatsApp/LinkedIn constants, About copy, stats, hero copy, SEO titles | `content/site.ts` |
| Work categories + Behance links | `content/work.ts` |
| Service cards | `content/services.ts` |
| Pricing tabs + packages (add a tab by adding an object) | `content/pricing.ts` |
| Testimonials (`page: "main" \| "linkedin" \| "both"`) | `content/testimonials.ts` |
| FAQ (both pages) | `content/faq.ts` |
| Everything on `/linkedin` | `content/linkedin.ts` |

## Placeholders to fill (`{{…}}`)

All are in `content/site.ts` → `PLACEHOLDERS`:

| Placeholder | What to do |
| --- | --- |
| `{{SITE_URL}}` | Your live domain, e.g. `https://noimdesigns.com` (used for SEO, sitemap and share images). Until set, the Vercel production URL is used automatically. |
| `{{BOOKING_LINK}}` | Optional Calendly / Cal.com link. When filled, every "Book a call" button uses it instead of WhatsApp. |
| `{{ABOUT_COPY}}` | The About text is temporary: edit `ABOUT.paragraphs` in `content/site.ts`. |
| `{{WEBSITE_SERVICE_TEXT}}` | The Website Design service card text is temporary: edit `content/services.ts`. |
| `{{TESTIMONIALS}}` | All reviews are **samples** ("Client Name", "Sample review: …"). Replace them in `content/testimonials.ts`. |

## How to replace placeholders (images & videos)

Galleries read the folders below **at build time**, sorted by filename (`01`, `02`, … `10` sort correctly).
Supported: images `.jpg .jpeg .png .webp` (logos can also be `.svg`); videos `.mp4` with a same-name `.jpg` poster (e.g. `reel-01.mp4` + `reel-01.jpg`).

1. Delete the `placeholder-*` files in the folder (hero files are named `01.jpg…12.jpg`, so just overwrite them).
2. Drop your files in.
3. Commit and push. Vercel redeploys automatically.

If a folder is empty, the site shows a friendly "Coming soon" card instead of breaking.

| Folder | Recommended size |
| --- | --- |
| `public/hero/floating/` | 8–12 images, ~600×750 (4:5). Wide images become wider cards. |
| `public/hero/clouds.png` | *Optional.* A transparent clouds PNG (~2400×1200) replaces the code-drawn clouds. |
| `public/logos/` | Client logos, transparent PNG/SVG, ~400×140 |
| `public/about/noim.webp` | Your cutout photo (transparent WebP or PNG named `noim.png`), shown as-is without a background shape |
| `public/brand/logo-light.png` / `logo-dark.png` | Nav logo: white text version (over the blue hero) and navy text version (on the white scrolled bar) |
| `public/work/social-media/<industry>/` | 1080×1350 or 1080×1080. Folders: `restaurant-food`, `real-estate`, `healthcare`, `travel-tourism`, `organic-brands`, `other-brands` |
| `public/work/creative-design/` | Any size, ~1200px wide |
| `public/work/menu-design/` | A4 ratio, ~1240×1754 |
| `public/work/flyer-brochure/` | A4 ratio, ~1240×1754 |
| `public/work/rollup-banner/` | ~850×2000 |
| `public/work/reels-motion/` | `.mp4` (H.264, ≤10 MB, 720×1280) + same-name `.jpg` poster |
| `public/work/website-design/` | ~1600×1000 screenshots |
| `public/linkedin/hero/` | Mix of banners, Featured cards and headshots for the arc |
| `public/linkedin/banners/` | 1584×396 |
| `public/linkedin/headshots/` | 800×800 (the first one is also used inside the mock profile frames) |
| `public/linkedin/featured/` | 1200×627 |
| `public/linkedin/full-profile/` | Full-page profile screenshots, ~1200×1500 |
| `public/linkedin/before-after/` | Pairs: `name-before.jpg` + `name-after.jpg` (same size, e.g. 1200×800) |
| `public/testimonials/` | Optional round client photos, 200×200; then set `photo: "/testimonials/name.jpg"` |

Need fresh placeholders again? `npm run placeholders` (never overwrites existing files).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to vercel.com → **Add New → Project** → import the repo. The framework is detected as Next.js; keep the defaults.
3. Click **Deploy**.
4. (Optional) **Settings → Domains** to add your domain, then set `{{SITE_URL}}` in `content/site.ts`.
