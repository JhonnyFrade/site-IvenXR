import { SupportPage } from "@/components/support-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("fr", "support");

export default function Page() {
  return <SupportPage locale="fr" />;
}
