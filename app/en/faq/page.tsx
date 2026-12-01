import { FaqPage } from "@/components/faq-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("en", "faq");

export default function Page() {
  return <FaqPage locale="en" />;
}
