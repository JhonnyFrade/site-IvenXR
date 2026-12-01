import { DownloadSimpleIcon, FileTextIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";
import { siteCopy, type Locale } from "@/lib/site-copy";
import { sitePaths } from "@/lib/site-paths";

export function DocumentsPage({ locale }: { locale: Locale }) {
  const { documents: copy, download: downloadCopy } = siteCopy[locale];
  const { terms, privacy } = siteConfig.documents[locale];
  const documents = [
    { id: "terms", name: copy.terms, href: terms },
    { id: "privacy", name: copy.privacy, href: privacy },
    { id: "support-checklist", name: copy.guide, href: copy.guideHref, download: true },
  ];

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="site-container min-h-[52vh] scroll-mt-22 pt-10 pb-16 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto grid max-w-3xl justify-items-start gap-6 sm:gap-8">
        <header className="grid justify-items-start gap-3">
          <Link
            href={sitePaths[locale].home}
            className={buttonVariants({ variant: "outline" })}
          >
            {copy.backHome}
          </Link>
          <h1 className="page-title">{copy.heading}</h1>
        </header>
        <Card className="w-full py-0">
          <ul className="divide-y divide-border">
            {documents.map(({ id, name, href, download }) => (
              <li
                id={id}
                key={id}
                className="flex min-h-20 scroll-mt-22 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 motion-safe:transition-colors hover:bg-muted/55 focus-within:bg-muted/55 target:bg-primary/10 sm:px-6"
              >
                <div className="flex min-w-0 items-center gap-3 text-base font-medium">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-muted">
                    <FileTextIcon className="size-5" aria-hidden="true" />
                  </span>
                  {name}
                </div>
                {href ? (
                  <a
                    href={href}
                    download={download}
                    aria-label={`${download ? copy.guideAction : copy.open} · ${name}`}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    {download && <DownloadSimpleIcon aria-hidden="true" />}
                    {download ? copy.guideAction : copy.open}
                  </a>
                ) : (
                  <Badge variant="outline">{downloadCopy.unavailable}</Badge>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </main>
  );
}
