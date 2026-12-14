import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("industries");

export default function IndustriesPage() {
  return <SitePage page="industries" />;
}
