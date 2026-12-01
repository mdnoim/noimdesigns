import { ogImage, ogSize } from "@/lib/og";
export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Noim: LinkedIn Profile Branding";
export default function Image() {
  return ogImage("Good at what you do?", "LinkedIn Branding", "Your profile should show it.");
}
