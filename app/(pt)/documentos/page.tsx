import { DocumentsPage } from "@/components/documents-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("pt-BR", "documents");

export default function Page() {
  return <DocumentsPage locale="pt-BR" />;
}
