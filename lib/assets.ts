import "server-only";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { Asset, BeforeAfterPair } from "./types";

const PUBLIC = path.join(process.cwd(), "public");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".svg", ".avif"]);
const VIDEO_EXT = new Set([".mp4", ".webm"]);

const byName = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function dims(abs: string) {
  try {
    const d = imageSize(fs.readFileSync(abs));
    return { width: d.width ?? 1200, height: d.height ?? 1200 };
  } catch {
    return { width: 1200, height: 1200 };
  }
}

/**
 * Reads every image/video in /public/<relDir> at build time, sorted by filename.
 * Videos use a same-name .jpg/.png/.webp as their poster (the poster is not listed separately).
 */
export function listAssets(relDir: string): Asset[] {
  const dir = path.join(PUBLIC, relDir);
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith(".") && fs.statSync(path.join(dir, f)).isFile())
    .sort(byName);

  const videoBases = new Set(
    files.filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase())).map((f) => path.parse(f).name),
  );
  const url = (f: string) => "/" + [relDir, f].join("/").split("/").map(encodeURIComponent).join("/");

  const out: Asset[] = [];
  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    const base = path.parse(f).name;
    if (VIDEO_EXT.has(ext)) {
      const posterFile = files.find(
        (p) => path.parse(p).name === base && IMAGE_EXT.has(path.extname(p).toLowerCase()),
      );
      const d = posterFile ? dims(path.join(dir, posterFile)) : { width: 1080, height: 1920 };
      out.push({ src: url(f), name: base, kind: "video", poster: posterFile ? url(posterFile) : undefined, ...d });
    } else if (IMAGE_EXT.has(ext) && !videoBases.has(base)) {
      out.push({ src: url(f), name: base, kind: "image", ...dims(path.join(dir, f)) });
    }
  }
  return out;
}

/** Pairs "name-before.jpg" with "name-after.jpg". */
export function listBeforeAfter(relDir: string): BeforeAfterPair[] {
  const all = listAssets(relDir);
  const map = new Map<string, Partial<BeforeAfterPair>>();
  for (const a of all) {
    const m = a.name.match(/^(.*)[-_ ](before|after)$/i);
    if (!m) continue;
    const key = m[1];
    const entry = map.get(key) ?? { name: key };
    entry[m[2].toLowerCase() as "before" | "after"] = a;
    map.set(key, entry);
  }
  return [...map.values()].filter((p): p is BeforeAfterPair => !!p.before && !!p.after);
}

export function fileExists(relPath: string) {
  return fs.existsSync(path.join(PUBLIC, relPath));
}
