import { ogImage, ogSize } from "@/lib/og";
export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Noim: Graphic Designer for Social Media, Menus & Brochures";
export default function Image() {
  return ogImage("Your brand has something to say.", "Graphic Designer", "I make sure people see it.");
}
