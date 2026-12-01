import { SupportPage } from "@/components/support-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("en", "support");

export default function Page() {
  return <SupportPage locale="en" />;
}
