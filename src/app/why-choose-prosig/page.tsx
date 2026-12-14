import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("why");

export default function WhyChoosePage() {
  return <SitePage page="why" />;
}
