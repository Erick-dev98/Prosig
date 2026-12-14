import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("services");

export default function ServicesPage() {
  return <SitePage page="services" />;
}
