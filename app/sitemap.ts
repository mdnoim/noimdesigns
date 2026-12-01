import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { SITE_URL } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/linkedin` }];
}
