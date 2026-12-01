import { TutorialsPage } from "@/components/tutorials-page";
import { getPageMetadata } from "@/lib/site-metadata";

export const metadata = getPageMetadata("fr", "tutorials");

export default function Page() {
  return <TutorialsPage locale="fr" />;
}
