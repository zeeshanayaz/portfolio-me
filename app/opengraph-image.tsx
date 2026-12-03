import { getSite } from "@/lib/data";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = getSite().title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  const site = getSite();
  return ogImage({ brand: site.brand, eyebrow: "Mobile · Web · AI", title: site.role, subtitle: site.name });
}
