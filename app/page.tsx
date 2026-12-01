import { MainPage } from "@/components/pages/MainPage";
import { LinkedInPage } from "@/components/pages/LinkedInPage";
import { PreviewSwitch } from "@/components/PreviewSwitch";

export default function Home() {
  // Static preview build: both pages in one file, switched by #/linkedin (some preview hosts block page-to-page links).
  if (process.env.STATIC_EXPORT === "1") return <PreviewSwitch main={<MainPage />} linkedin={<LinkedInPage />} />;
  return <MainPage />;
}
