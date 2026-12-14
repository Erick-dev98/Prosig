import { SitePage } from "@/components/SitePage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata("home");

export default function HomePage() {
  return <SitePage page="home" />;
}
