import Link from "next/link";
import { useId, type ReactNode } from "react";
import { DownloadSimpleIcon, HeadsetIcon } from "@phosphor-icons/react/ssr";
import { ConverterDownloadTrigger } from "@/components/converter-download";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionId, siteCopy, type Locale } from "@/lib/site-copy";
import { sitePaths } from "@/lib/site-paths";
import { iconTile } from "./styles";

export function DownloadPanels({ locale }: { locale: Locale }) {
  const { download, support, contact, documents } = siteCopy[locale];
  const primaryLinkClass = buttonVariants({ size: "lg" });
  const secondaryActionClass = buttonVariants({ variant: "link" });

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)]">
      <ConverterPanel
        id={sitePaths[locale].converterId}
        icon={<DownloadSimpleIcon aria-hidden="true" className="size-5" />}
        heading={download.heading}
        description={download.description}
      >
        <ConverterDownloadTrigger label={download.action} />
        <a href={`#${sectionId(locale, "compatibility")}`} className={secondaryActionClass}>
          {download.formats}
        </a>
      </ConverterPanel>

      <ConverterPanel
        id={sectionId(locale, "support")}
        icon={<HeadsetIcon aria-hidden="true" className="size-5" />}
        heading={support.heading}
        description={support.description}
      >
        <Link href={sitePaths[locale].support} className={primaryLinkClass}>
          <HeadsetIcon aria-hidden="true" className="size-5" />
          {contact.heading}
        </Link>
        <Link href={`${sitePaths[locale].documents}#support-checklist`} className={secondaryActionClass}>
          {documents.guide}
        </Link>
      </ConverterPanel>
    </div>
  );
}

function ConverterPanel({
  id,
  icon,
  heading,
  description,
  children,
}: {
  id?: string;
  icon: ReactNode;
  heading: string;
  description: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <Card
      as="section"
      id={id}
      aria-labelledby={headingId}
      className="card-hover target:ring-primary/50"
    >
      <CardHeader className="gap-3">
        <span className={iconTile}>{icon}</span>
        <div className="grid gap-1.5">
          <CardTitle as="h2" id={headingId}>{heading}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <CardFooter className="mt-auto flex-wrap gap-2">
        {children}
      </CardFooter>
    </Card>
  );
}
