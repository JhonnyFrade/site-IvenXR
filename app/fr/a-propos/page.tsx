import { AboutPage } from "@/components/about-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("fr", "about");

export default function Page() {
  return <AboutPage locale="fr" />;
}
