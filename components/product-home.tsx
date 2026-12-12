import Image from "next/image";
import Link from "next/link";
import { DownloadPanels } from "@/components/home/download-panels";
import { descriptionClass } from "@/components/home/styles";
import {
  CheckIcon,
  CreditCardIcon,
  FileTextIcon,
  MetaLogoIcon,
  StackIcon,
  UsersIcon,
  VirtualRealityIcon,
} from "@phosphor-icons/react/ssr";
import { AppCarousel } from "@/components/app-carousel";
import { ConverterDownloadButton } from "@/components/converter-download";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sectionId, siteCopy, type Locale } from "@/lib/site-copy";
import { siteConfig } from "@/lib/site-config";
import { sitePaths } from "@/lib/site-paths";
import { cn } from "@/lib/utils";
import appDemoImage from "@/public/ivenxr-app-demonstracao.jpeg";

export function ProductHome({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-22 [&_[id]]:scroll-mt-22">
      <div>
        <Hero locale={locale} />
        <div className="site-container pt-10 sm:pt-12 lg:pt-14">
          <DownloadPanels locale={locale} />
        </div>
      </div>

      <div className="site-container space-y-20 pt-20 pb-16 sm:space-y-24 sm:pt-24 sm:pb-20 lg:space-y-28 lg:pt-28 lg:pb-24">
        <ProjectComparison locale={locale} />
        <section
          id={sectionId(locale, "features")}
          aria-labelledby="features-heading"
          data-scroll-reveal
          className="grid gap-6 border-t border-border pt-8 sm:pt-10"
        >
          <div className="grid max-w-2xl gap-2">
            <h2 id="features-heading" className="section-title">{copy.features.heading}</h2>
            <p className={descriptionClass}>{copy.features.description}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.features.steps.map(({ title, description }, index) => (
              <li key={title} className="min-w-0">
                <Card className="h-full">
                  <CardHeader className="gap-3">
                    <span aria-hidden="true" className="font-mono text-xs tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <CardTitle as="h3">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ol>
          <AppCarousel copy={copy.features} />
        </section>
        <ProjectApplications locale={locale} />
        <CompatibilitySection locale={locale} />
        <Subscriptions locale={locale} />
        <LandingFaq locale={locale} />
        <DemoSection locale={locale} />
      </div>
    </main>
  );
}

function ProjectComparison({ locale }: { locale: Locale }) {
  const { comparison } = siteCopy[locale];

  return (
    <section aria-labelledby="comparison-heading" data-scroll-reveal className="grid gap-6 border-t border-border pt-8 sm:pt-10">
      <div className="grid max-w-2xl gap-2">
        <h2 id="comparison-heading" className="section-title">{comparison.heading}</h2>
        <p className={descriptionClass}>{comparison.description}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[comparison.current, comparison.mixedReality].map(({ heading, points }, index) => (
          <Card key={heading} className={index === 1 ? "ring-primary/40" : undefined}>
            <CardHeader>
              <CardTitle as="h3">{heading}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className={cn(descriptionClass, "grid list-disc gap-3 ps-5 marker:text-primary")}>
                {points.map(point => <li key={point}>{point}</li>)}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ProjectApplications({ locale }: { locale: Locale }) {
  const { story, about, applications } = siteCopy[locale];

  return (
    <>
      <section
        aria-labelledby="story-heading"
        data-scroll-reveal
        className="grid items-start gap-4 border-y border-border py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10"
      >
        <h2 id="story-heading" className="section-title">{story.heading}</h2>
        <div className="grid gap-3">
          <p className={cn(descriptionClass, "max-w-[62ch]")}>{story.paragraphs[0]}</p>
          <Link href={sitePaths[locale].about} className="inline-flex min-h-9 w-fit items-center rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline">{about.readMore}</Link>
        </div>
      </section>

      <section id={sitePaths[locale].applicationsId} aria-labelledby="applications-heading" data-scroll-reveal className="grid gap-6">
        <div className="grid max-w-2xl gap-2">
          <h2 id="applications-heading" className="section-title">{applications.heading}</h2>
          <p className={descriptionClass}>{applications.description}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {applications.items.map(({ title, description }) => (
            <li key={title} className="min-w-0">
              <Card className="h-full">
                <CardHeader className="gap-2">
                  <CardTitle as="h3">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function LandingFaq({ locale }: { locale: Locale }) {
  const { faq } = siteCopy[locale];
  const questions = faq.groups.find(group => group.id === "vr-app")?.items.filter(item => item.id !== "plans");

  return (
    <section aria-labelledby="landing-faq-heading" data-scroll-reveal className="grid gap-6 border-t border-border pt-8 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="landing-faq-heading" className="section-title">{faq.landingHeading}</h2>
        <Link href={sitePaths[locale].faq} className={buttonVariants({ variant: "outline", size: "lg" })}>{faq.allQuestions}</Link>
      </div>
      <Card className="py-0">
        <CardContent>
          <Accordion keepMounted>
            {questions?.map(({ id, question, answer }) => (
              <AccordionItem key={id} value={id}>
                <AccordionTrigger>{question}</AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-[66ch] text-muted-foreground">{answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}

function DemoSection({ locale }: { locale: Locale }) {
  const { demo } = siteCopy[locale];
  const { email, phone } = siteConfig.demo;
  const emailHref = `mailto:${email}?subject=${encodeURIComponent(demo.subject)}&body=${encodeURIComponent(demo.message)}`;

  return (
    <section id={sitePaths[locale].demoId} aria-labelledby="demo-heading" data-scroll-reveal>
      <Card className="py-8 text-center sm:py-12">
        <CardHeader className="justify-items-center gap-3">
          <h2 id="demo-heading" className="section-title">{demo.heading}</h2>
          <CardDescription className={cn(descriptionClass, "max-w-[60ch]")}>{demo.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <a href={emailHref} className="inline-flex min-h-9 items-center rounded-md text-sm font-medium break-all text-primary underline-offset-4 hover:underline">{email}</a>
          <a href={phone.href} className="inline-flex min-h-9 items-center rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline">{phone.label}</a>
        </CardContent>
      </Card>
    </section>
  );
}

function CompatibilitySection({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].compatibility;
  const supportHref = sitePaths[locale].support;
  const groups = [
    { title: copy.headsets, values: siteConfig.compatibleHeadsets, supportLabel: copy.headsetSupport, Icon: VirtualRealityIcon },
    { title: copy.formats, values: siteConfig.supportedFormats, supportLabel: copy.formatSupport, Icon: StackIcon },
  ];

  return (
    <Card
      as="section"
      id={sectionId(locale, "compatibility")}
      aria-labelledby="compatibility-heading"
      className="target:ring-primary/40 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center"
    >
      <CardHeader className="gap-2">
        <h2 id="compatibility-heading" className="section-title">{copy.heading}</h2>
        <CardDescription>{copy.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-2.5 sm:grid-cols-2">
          {groups.map(({ title, values, supportLabel, Icon }) => (
            <div key={title} className="min-w-0 rounded-lg border bg-background p-4">
              <dt className="flex items-center gap-2.5 text-base font-medium">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                {title}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground wrap-anywhere">
                {values.length ? values.join(", ") : (
                  <Link href={supportHref} className="rounded-sm font-medium text-primary underline-offset-4 hover:underline">
                    {supportLabel}
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}

function Subscriptions({ locale }: { locale: Locale }) {
  const { plans } = siteCopy[locale];

  return (
    <section
      id={sectionId(locale, "plans")}
      aria-labelledby="subscriptions-heading"
      data-scroll-reveal
      className="grid gap-6 border-t border-border pt-8 sm:gap-8 sm:pt-10"
    >
      <div className="grid max-w-2xl gap-2">
        <h2 id="subscriptions-heading" className="section-title">{plans.heading}</h2>
        <p className={descriptionClass}>{plans.description}</p>
      </div>

      <Card className="gap-0 py-0 ring-primary/30">
        <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <CardHeader className="gap-4 bg-primary/5 p-6 sm:p-8 lg:border-r lg:border-primary/10">
            <CardTitle as="h3" className="w-fit rounded-full border border-primary/20 bg-background px-3 py-1 text-primary">{plans.title}</CardTitle>
            <p className="text-4xl font-semibold tracking-tight sm:text-5xl"><span className="mr-2 text-xl font-medium text-muted-foreground">US$</span>39,99</p>
            <CardDescription className="max-w-sm">{plans.intro}</CardDescription>
            <div className="mt-2 flex items-start gap-3 rounded-lg border border-primary/15 bg-background p-4">
              <UsersIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="grid gap-1">
                <p className="font-medium">{plans.sessionTitle}</p>
                <p className="text-sm text-muted-foreground">{plans.sessionDescription}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <h4 className="mb-5 font-medium">{plans.included}</h4>
            <ul className="grid gap-4">
            {plans.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <CheckIcon className="size-3" weight="bold" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
            </ul>
          </CardContent>
        </div>
        <div className="grid gap-2 border-t border-border bg-muted/30 p-6 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8">
          <h4 className="font-medium">{plans.viewer}</h4>
          <p className="text-sm leading-relaxed text-muted-foreground">{plans.viewerDescription}</p>
        </div>
      </Card>
    </section>
  );
}

function MetaStoreLink({ locale }: { locale: Locale }) {
  const { hero } = siteCopy[locale];
  const { metaStoreUrl } = siteConfig;

  return (
    <a
      href={metaStoreUrl || "https://www.meta.com/experiences/"}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant: "link", className: "px-0" })}
    >
      <MetaLogoIcon aria-hidden="true" className="size-4" weight="bold" />
      {metaStoreUrl ? hero.storeDownload : hero.storeBrowse}
    </a>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const { hero, navigation, documents } = siteCopy[locale];
  const shortcuts = [
    { href: `#${sectionId(locale, "compatibility")}`, label: navigation.compatibility, Icon: StackIcon },
    { href: `#${sectionId(locale, "plans")}`, label: navigation.plans, Icon: CreditCardIcon },
    { href: sitePaths[locale].documents, label: documents.heading, Icon: FileTextIcon },
  ];

  return (
    <section
      id={sectionId(locale, "overview")}
      aria-labelledby="hero-heading"
      className="product-hero"
    >
      <div className="site-container product-hero-layout">
        <div className="min-w-0">
          <p className="mb-3 font-mono text-sm text-muted-foreground">{hero.category}</p>
          <h1 id="hero-heading" className="page-title max-w-[18ch]">{hero.title}</h1>
          <p className="page-lead mt-4 max-w-[46ch]">{hero.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <ConverterDownloadButton locale={locale} variant="outline" />
            <MetaStoreLink locale={locale} />
          </div>
          <nav aria-label={hero.shortcutsLabel} className="mt-3">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {shortcuts.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-8 items-center gap-1.5 rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:text-primary">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <figure className="product-hero-media rounded-xl">
          <Image
            src={appDemoImage}
            alt={hero.imageAlt}
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
        </figure>
      </div>
    </section>
  );
}
