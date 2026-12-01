import { listAssets } from "@/lib/assets";
import { WORK_CATEGORIES, WORK_COPY } from "@/content/work";
import { SectionHeading } from "../ui/SectionHeading";
import { WorkGallery, type GalleryCategory } from "../work/WorkGallery";

export function Work() {
  const categories: GalleryCategory[] = WORK_CATEGORIES.map((c) => {
    if (!c.industries) return { ...c, industries: undefined, items: listAssets(`work/${c.folder}`) };
    const industries = c.industries.map((i) => ({
      id: i.id,
      label: i.label,
      items: listAssets(`work/${c.folder}/${i.folder}`),
    }));
    // "All" = files in the root folder + every industry folder
    const items = [...listAssets(`work/${c.folder}`), ...industries.flatMap((i) => i.items)];
    return { ...c, items, industries };
  });

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[1240px] px-4 py-20 sm:px-8 sm:py-28">
      <SectionHeading id="work-title" title={WORK_COPY.heading} subline={WORK_COPY.subline} />
      <div className="mt-10">
        <WorkGallery categories={categories} />
      </div>
    </section>
  );
}
