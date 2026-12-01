import { FaqPage } from "@/components/faq-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("es", "faq");

export default function Page() {
  return <FaqPage locale="es" />;
}
