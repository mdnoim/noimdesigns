/**
 * Generates blue/white placeholder images in every asset folder.
 * Run: npm run placeholders
 * It never overwrites a file that already exists, so your real files are safe.
 * Gallery placeholders are named "placeholder-XX.jpg": delete them when you add real work.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const PUB = path.join(process.cwd(), "public");
const BLUE = "#008cff";
const NAVY = "#0b1b2e";
const YELLOW = "#ffed00";

const palettes = [
  ["#008cff", "#5cc2ff"],
  ["#0067d6", "#008cff"],
  ["#0b1b2e", "#0a4f8f"],
  ["#2aa4ff", "#bfe6ff"],
  ["#005fb8", "#38b6ff"],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function cardSvg({ w, h, title, sub, i = 0, accent = true }) {
  const [a, b] = palettes[i % palettes.length];
  const s = Math.min(w, h);
  const fs1 = Math.round(s * 0.085);
  const fs2 = Math.round(s * 0.038);
  const pad = Math.round(s * 0.07);
  const motif = i % 3;
  const shapes =
    motif === 0
      ? `<circle cx="${w * 0.78}" cy="${h * 0.28}" r="${s * 0.2}" fill="#fff" opacity=".14"/>
         <circle cx="${w * 0.78}" cy="${h * 0.28}" r="${s * 0.11}" fill="#fff" opacity=".22"/>`
      : motif === 1
        ? `<rect x="${pad}" y="${h * 0.2}" width="${w - pad * 2}" height="${h * 0.34}" rx="${s * 0.04}" fill="#fff" opacity=".16"/>`
        : `<path d="M0 ${h * 0.62} Q ${w * 0.5} ${h * 0.42} ${w} ${h * 0.6} L ${w} ${h} L 0 ${h} Z" fill="#fff" opacity=".12"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${shapes}
  ${accent ? `<rect x="${pad}" y="${pad}" width="${fs2 * 7}" height="${fs2 * 1.9}" rx="${fs2 * 0.95}" fill="${YELLOW}"/>
  <text x="${pad + fs2 * 3.5}" y="${pad + fs2 * 1.3}" font-family="DejaVu Sans Mono" font-size="${fs2 * 0.85}" fill="${NAVY}" text-anchor="middle">PLACEHOLDER</text>` : ""}
  <text x="${pad}" y="${h - pad - fs2 * 1.8}" font-family="Inter" font-weight="700" font-size="${fs1}" fill="#fff">${esc(title)}</text>
  <text x="${pad}" y="${h - pad}" font-family="DejaVu Sans Mono" font-size="${fs2}" fill="#fff" opacity=".85">${esc(sub)}</text>
</svg>`;
}

async function write(file, svg, fmt = "jpg") {
  if (fs.existsSync(file)) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const img = sharp(Buffer.from(svg));
  if (fmt === "png") await img.png().toFile(file);
  else await img.jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  return true;
}

const pad2 = (n) => String(n).padStart(2, "0");
let count = 0;
const make = async (rel, opts, fmt) => {
  if (await write(path.join(PUB, rel), cardSvg(opts), fmt)) count++;
};

/* Hero floating arc */
for (let i = 1; i <= 12; i++) {
  await make(`hero/floating/${pad2(i)}.jpg`, { w: 600, h: 750, title: "Design " + pad2(i), sub: "/hero/floating", i });
}

/* Work galleries: mixed sizes for masonry */
const sizes = [
  [1080, 1350],
  [1080, 1080],
  [1080, 1350],
  [1080, 1080],
];
const social = ["restaurant-food", "real-estate", "healthcare", "travel-tourism", "organic-brands", "other-brands"];
const socialNames = {
  "restaurant-food": "Restaurant & Food",
  "real-estate": "Real Estate",
  healthcare: "Healthcare",
  "travel-tourism": "Travel & Tourism",
  "organic-brands": "Organic Brands",
  "other-brands": "Other Brands",
};
for (const [si, s] of social.entries()) {
  for (let i = 1; i <= 4; i++) {
    const [w, h] = sizes[(i + si) % sizes.length];
    await make(`work/social-media/${s}/placeholder-${pad2(i)}.jpg`, {
      w, h, title: socialNames[s], sub: "Social Media Design", i: i + si,
    });
  }
}
const cats = [
  ["creative-design", "Creative Design", [[1080, 1350], [1080, 1080], [1200, 900]], 8],
  ["menu-design", "Menu Design", [[1240, 1754], [1240, 1754], [1754, 1240]], 8],
  ["flyer-brochure", "Flyer & Brochure", [[1240, 1754], [1754, 1240], [1240, 1754]], 8],
  ["rollup-banner", "Rollup Banner", [[850, 2000], [850, 2000]], 4],
  ["website-design", "Website Design", [[1600, 1000], [1600, 1200]], 6],
];
for (const [folder, name, sz, n] of cats) {
  for (let i = 1; i <= n; i++) {
    const [w, h] = sz[i % sz.length];
    await make(`work/${folder}/placeholder-${pad2(i)}.jpg`, { w, h, title: name, sub: `/work/${folder}`, i });
  }
}

/* Reels: poster + short mp4 */
for (let i = 1; i <= 4; i++) {
  const poster = path.join(PUB, `work/reels-motion/placeholder-${pad2(i)}.jpg`);
  const isNew = await write(poster, cardSvg({ w: 720, h: 1280, title: "Reel " + pad2(i), sub: "Reels & Motion", i }));
  if (isNew) count++;
  const mp4 = poster.replace(/\.jpg$/, ".mp4");
  if (!fs.existsSync(mp4)) {
    try {
      execFileSync("ffmpeg", [
        "-y", "-loglevel", "error", "-loop", "1", "-i", poster, "-t", "4",
        "-vf", "scale=540:960,zoompan=z='min(zoom+0.0015,1.15)':d=100:s=540x960:fps=25",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4,
      ]);
      count++;
    } catch {
      console.warn("ffmpeg not available: skipped", mp4);
    }
  }
}

/* LinkedIn */
for (let i = 1; i <= 10; i++) {
  const kind = ["Banner", "Featured", "Headshot"][i % 3];
  const [w, h] = kind === "Banner" ? [800, 500] : kind === "Featured" ? [700, 700] : [600, 750];
  await make(`linkedin/hero/${pad2(i)}.jpg`, { w, h, title: "LinkedIn " + kind, sub: "/linkedin/hero", i });
}
for (let i = 1; i <= 6; i++) {
  await make(`linkedin/banners/placeholder-${pad2(i)}.jpg`, { w: 1584, h: 396, title: "LinkedIn Banner " + pad2(i), sub: "1584 × 396", i, accent: false });
  await make(`linkedin/headshots/placeholder-${pad2(i)}.jpg`, { w: 800, h: 800, title: "Headshot " + pad2(i), sub: "800 × 800", i });
  await make(`linkedin/featured/placeholder-${pad2(i)}.jpg`, { w: 1200, h: 627, title: "Featured " + pad2(i), sub: "1200 × 627", i });
}
for (let i = 1; i <= 3; i++) {
  await make(`linkedin/full-profile/placeholder-${pad2(i)}.jpg`, { w: 1200, h: 1500, title: "Full Profile " + pad2(i), sub: "/linkedin/full-profile", i });
}
const beforeSvg = (n) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
<rect width="1200" height="800" fill="#c9ced6"/><rect x="0" y="0" width="1200" height="300" fill="#aeb5bf"/>
<circle cx="200" cy="330" r="110" fill="#e6e9ee" stroke="#fff" stroke-width="10"/>
<rect x="80" y="480" width="460" height="34" rx="17" fill="#b5bcc6"/><rect x="80" y="540" width="640" height="24" rx="12" fill="#bfc5ce"/>
<text x="1120" y="110" font-family="Inter" font-weight="700" font-size="64" fill="#6b7685" text-anchor="end">Before ${n}</text></svg>`;
const afterSvg = (n) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="#5cc2ff"/></linearGradient></defs>
<rect width="1200" height="800" fill="#ffffff"/><rect width="1200" height="300" fill="url(#g)"/>
<text x="1120" y="200" font-family="Inter" font-weight="700" font-size="52" fill="#fff" text-anchor="end">Clear. Bold. Seen.</text>
<circle cx="200" cy="330" r="110" fill="${YELLOW}" stroke="#fff" stroke-width="10"/>
<rect x="80" y="480" width="460" height="34" rx="17" fill="${NAVY}"/><rect x="80" y="540" width="640" height="24" rx="12" fill="${BLUE}" opacity=".5"/>
<text x="1120" y="110" font-family="Inter" font-weight="700" font-size="64" fill="#fff" text-anchor="end">After ${n}</text></svg>`;
for (let i = 1; i <= 3; i++) {
  if (await write(path.join(PUB, `linkedin/before-after/placeholder-${pad2(i)}-before.jpg`), beforeSvg(i))) count++;
  if (await write(path.join(PUB, `linkedin/before-after/placeholder-${pad2(i)}-after.jpg`), afterSvg(i))) count++;
}

/* Logos (transparent PNG) */
const logoNames = ["Kacchi Dine", "Urban Nest", "CarePoint", "Sky Tours", "GreenLeaf", "Brick & Co", "Spice Route", "Harbor Homes"];
for (const [i, n] of logoNames.entries()) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="140">
  <rect x="10" y="30" width="80" height="80" rx="${i % 2 ? 40 : 20}" fill="${BLUE}"/>
  <text x="50" y="86" font-family="Inter" font-weight="700" font-size="44" fill="#fff" text-anchor="middle">${n[0]}</text>
  <text x="110" y="86" font-family="Inter" font-weight="700" font-size="40" fill="${NAVY}">${esc(n)}</text></svg>`;
  if (await write(path.join(PUB, `logos/placeholder-${pad2(i + 1)}.png`), svg, "png")) count++;
}

/* About photo (transparent cutout silhouette) */
const personSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100">
<path d="M450 140c95 0 160 78 160 180 0 80-40 150-100 175v30c120 20 250 90 290 200 25 70 30 200 30 375H70c0-175 5-305 30-375 40-110 170-180 290-200v-30c-60-25-100-95-100-175 0-102 65-180 160-180z" fill="${NAVY}"/>
<text x="450" y="900" font-family="Inter" font-weight="700" font-size="56" fill="#fff" text-anchor="middle">Your photo here</text>
<text x="450" y="960" font-family="DejaVu Sans Mono" font-size="28" fill="#fff" opacity=".8" text-anchor="middle">/public/about/noim.png</text></svg>`;
if (await write(path.join(PUB, "about/noim.png"), personSvg, "png")) count++;

fs.mkdirSync(path.join(PUB, "testimonials"), { recursive: true });
if (!fs.existsSync(path.join(PUB, "testimonials/.gitkeep"))) fs.writeFileSync(path.join(PUB, "testimonials/.gitkeep"), "");

console.log(`Placeholders: created ${count} file(s).`);
