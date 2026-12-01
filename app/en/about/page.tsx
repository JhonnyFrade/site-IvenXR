import { AboutPage } from "@/components/about-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("en", "about");

export default function Page() {
  return <AboutPage locale="en" />;
}
