import { SupportPage } from "@/components/support-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("pt-BR", "support");

export default function Page() {
  return <SupportPage locale="pt-BR" />;
}
