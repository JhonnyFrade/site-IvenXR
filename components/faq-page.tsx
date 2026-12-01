import {
  ArrowRightIcon,
  DownloadSimpleIcon,
  HeadsetIcon,
  VirtualRealityIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionId, siteCopy, type Locale } from "@/lib/site-copy";
import { sitePaths } from "@/lib/site-paths";

const topicIcons = {
  converter: DownloadSimpleIcon,
  "vr-app": VirtualRealityIcon,
  help: HeadsetIcon,
};

export function FaqPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const { faq } = copy;
  const paths = sitePaths[locale];
  const supportHref = paths.support;
  const links = {
    converter: { href: `${paths.home}#${paths.converterId}`, label: copy.download.shortcut },
    app: { href: `${paths.home}#${sectionId(locale, "features")}`, label: copy.features.heading },
    applications: { href: `${paths.home}#${paths.applicationsId}`, label: copy.applications.heading },
    compatibility: { href: `${paths.home}#${sectionId(locale, "compatibility")}`, label: copy.compatibility.heading },
    plans: { href: `${paths.home}#${sectionId(locale, "plans")}`, label: copy.plans.heading },
    support: { href: supportHref, label: faq.supportAction },
    documents: { href: paths.documents, label: copy.documents.heading },
  };

  return (
    <main id="main-content" tabIndex={-1} className="min-h-[52vh] scroll-mt-22">
      <div className="site-container grid max-w-4xl gap-8 pt-10 pb-16 sm:gap-10 sm:pt-15 sm:pb-20">
        <header className="grid max-w-2xl gap-3">
          <h1 className="page-title">
            {faq.heading}
          </h1>
          <p className="page-lead max-w-[54ch]">
            {faq.description}
          </p>
        </header>

        <div className="grid min-w-0 gap-5">
          {faq.groups.map(({ id, title, items }, index) => {
            const Icon = topicIcons[id];
            const groupId = `faq-${id}`;

            return (
              <section key={id} id={groupId} aria-labelledby={`${groupId}-heading`} className="scroll-mt-24">
                <Card>
                  <CardHeader className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-muted">
                      <Icon aria-hidden="true" className="size-5" weight="duotone" />
                    </span>
                    <CardTitle as="h2" id={`${groupId}-heading`}>{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion keepMounted defaultValue={index === 0 ? [items[0].id] : undefined}>
                      {items.map(({ id: itemId, question, answer, link }) => (
                        <AccordionItem key={itemId} value={itemId}>
                          <AccordionTrigger>
                            {question}
                          </AccordionTrigger>
                          <AccordionContent className="grid justify-items-start gap-2">
                            <p className="max-w-[66ch] leading-relaxed text-muted-foreground">{answer}</p>
                            {link && (
                              <Link
                                href={links[link].href}
                                className={buttonVariants({ variant: "link", className: "px-0" })}
                              >
                                {links[link].label}
                                <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0" />
                              </Link>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </section>
            );
          })}

          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle as="h2">{faq.supportHeading}</CardTitle>
              <Link
                href={supportHref}
                className={buttonVariants()}
              >
                <HeadsetIcon aria-hidden="true" className="size-4" />
                {faq.supportAction}
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
