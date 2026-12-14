import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("faqs");

export default function FaqsPage() {
  return <SitePage page="faqs" />;
}
