import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("contact");

export default function ContactPage() {
  return <SitePage page="contact" />;
}
