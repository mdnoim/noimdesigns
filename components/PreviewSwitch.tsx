"use client";
import { useEffect, useState } from "react";
import { META } from "@/content/site";

/** Preview-only: shows the main or LinkedIn page based on the URL hash (#/linkedin or #/). */
export function PreviewSwitch({ main, linkedin }: { main: React.ReactNode; linkedin: React.ReactNode }) {
  const [page, setPage] = useState<"main" | "linkedin">("main");

  useEffect(() => {
    const read = () => {
      const h = window.location.hash;
      if (h.startsWith("#/linkedin")) return "linkedin" as const;
      if (h === "#/" || h === "") return "main" as const;
      return null; // a section anchor like #work: stay on the current page
    };
    const apply = () => {
      const next = read();
      if (!next) return;
      setPage((prev) => {
        if (prev !== next) window.scrollTo(0, 0);
        return next;
      });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    document.title = page === "linkedin" ? META.linkedin.title : META.main.title;
  }, [page]);

  return <div key={page}>{page === "linkedin" ? linkedin : main}</div>;
}
