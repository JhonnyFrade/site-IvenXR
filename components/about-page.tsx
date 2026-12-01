import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { siteCopy, type Locale } from "@/lib/site-copy";
import { sitePaths } from "@/lib/site-paths";
import eventStandImage from "@/public/ivenxr-estande.webp";
import structureImage from "@/public/ivenxr-demo-estruturas.webp";

export function AboutPage({ locale }: { locale: Locale }) {
  const { about, story, comparison, features, demo, tutorials } = siteCopy[locale];
  const paths = sitePaths[locale];

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-22">
      <div className="site-container grid gap-12 pt-7 pb-16 sm:gap-16 sm:pt-10 sm:pb-20">
        <header className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <div className="grid gap-3.5">
            <p className="text-sm font-medium text-primary">{about.heading}</p>
            <h1 className="page-title max-w-[19ch]">{story.heading}</h1>
            <p className="page-lead max-w-[58ch]">{story.paragraphs[0]}</p>
          </div>
          <figure>
            <div className="overflow-hidden rounded-xl border bg-muted">
              <Image
                src={eventStandImage}
                alt={story.imageAlt}
                loading="eager"
                fetchPriority="high"
                unoptimized
                className="aspect-[16/10] w-full object-cover object-[center_55%]"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">{about.standCaption}</figcaption>
          </figure>
        </header>

        <section aria-labelledby="about-details-heading" className="grid items-center gap-6 border-t border-border pt-8 lg:grid-cols-2 lg:gap-10 lg:pt-10">
          <div className="grid gap-3.5 lg:order-2">
            <h2 id="about-details-heading" className="section-title">{about.detailsHeading}</h2>
            <p className="max-w-[58ch] text-base/7 text-muted-foreground">{story.paragraphs[1]}</p>
            <ul className="grid gap-2.5">
              {comparison.mixedReality.points.map(point => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" weight="bold" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <div className="overflow-hidden rounded-xl border bg-muted">
              <Image src={structureImage} alt={features.items[1].imageAlt} unoptimized className="aspect-video w-full object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">{about.demoCaption}</figcaption>
          </figure>
        </section>

        <Card as="section" aria-labelledby="about-demo-heading">
          <CardContent className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="grid gap-2">
              <CardTitle as="h2" id="about-demo-heading">{demo.heading}</CardTitle>
              <CardDescription>{demo.description}</CardDescription>
            </div>
            <Link href={paths.tutorials} className={buttonVariants({ variant: "outline", size: "lg", className: "w-fit" })}>{tutorials.navLabel}</Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
