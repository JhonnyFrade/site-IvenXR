import { AboutPage } from "@/components/about-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("pt-BR", "about");

export default function Page() {
  return <AboutPage locale="pt-BR" />;
}
