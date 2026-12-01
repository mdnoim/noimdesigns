import type { NextConfig } from "next";

const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // STATIC_EXPORT=1 builds a plain static copy (used for previews); Vercel uses the normal build.
  ...(isExport ? { output: "export" as const } : {}),
  images: {
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
