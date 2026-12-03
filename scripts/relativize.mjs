// Rewrites absolute paths in a static export (out/) to relative ones so it can be hosted from any folder.
import fs from "node:fs";
import path from "node:path";
const OUT = path.resolve(process.argv[2] ?? "out");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const folders = "hero|work|linkedin/|logos|about|testimonials|brand";
for (const f of walk(OUT)) {
  const ext = path.extname(f);
  if (![".html", ".css", ".js", ".txt"].includes(ext)) continue;
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  if (ext === ".css") s = s.replace(/\.\/_next\/static\/media\//g, "../media/").replace(/\/_next\/static\/media\//g, "../media/");
  if (ext !== ".css") s = s.replace(/(["'(\s\\])\/_next\//g, "$1./assets/");
  s = s.replace(new RegExp(`(["'(\\s])/(${folders.replace("linkedin/", "linkedin(?=/)")})(?=/)`, "g"), "$1./$2");
  s = s.replace(/(href=|"href\\?":)(\\?")\/linkedin\2/g, "$1$2#/linkedin$2");
  s = s.replace(/(href=|"href\\?":)(\\?")\/\2/g, "$1$2#/$2");
  if (s !== o) fs.writeFileSync(f, s);
}
// Some hosts reserve names starting with "_": move _next -> assets
if (fs.existsSync(path.join(OUT, "_next"))) fs.renameSync(path.join(OUT, "_next"), path.join(OUT, "assets"));
// Embed fonts into the CSS so hosts that block font files still show DM Sans / DM Mono / Caveat
for (const f of walk(path.join(OUT, "assets"))) {
  if (!f.endsWith(".css")) continue;
  const css = fs.readFileSync(f, "utf8").replace(/url\(\.\.\/media\/([^)]+\.woff2)\)/g, (_, name) => {
    const file = path.join(path.dirname(f), "..", "media", name);
    return fs.existsSync(file) ? `url(data:font/woff2;base64,${fs.readFileSync(file).toString("base64")})` : _;
  });
  fs.writeFileSync(f, css);
}
console.log("relativized", OUT);
