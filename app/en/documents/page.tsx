import { DocumentsPage } from "@/components/documents-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("en", "documents");

export default function Page() {
  return <DocumentsPage locale="en" />;
}
