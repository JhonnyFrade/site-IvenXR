import { FaqPage } from "@/components/faq-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("fr", "faq");

export default function Page() {
  return <FaqPage locale="fr" />;
}
