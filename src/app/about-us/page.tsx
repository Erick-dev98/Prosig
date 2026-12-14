import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("about");

export default function AboutPage() {
  return <SitePage page="about" />;
}
