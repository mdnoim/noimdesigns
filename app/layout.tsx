import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Mono, Caveat } from "next/font/google";
import { Providers } from "@/components/Providers";
import { META, SITE_URL } from "@/content/site";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.main.title,
  description: META.main.description,
  openGraph: { type: "website", title: META.main.title, description: META.main.description, siteName: "Noim Designs" },
  twitter: { card: "summary_large_image", title: META.main.title, description: META.main.description },
};

export const viewport: Viewport = { themeColor: "#008cff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-yellow focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-navy">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
