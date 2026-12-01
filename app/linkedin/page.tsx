import type { Metadata } from "next";
import { LinkedInPage } from "@/components/pages/LinkedInPage";
import { META } from "@/content/site";

export const metadata: Metadata = {
  title: META.linkedin.title,
  description: META.linkedin.description,
  alternates: { canonical: "/linkedin" },
  openGraph: { title: META.linkedin.title, description: META.linkedin.description, url: "/linkedin" },
  twitter: { card: "summary_large_image", title: META.linkedin.title, description: META.linkedin.description },
};

export default function Page() {
  return <LinkedInPage />;
}
