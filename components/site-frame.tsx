import type { ReactNode } from "react";
import Image from "next/image";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import { LanguageLink } from "@/components/language-link";
import { MobileNavigation, NavigationLinks } from "@/components/mobile-navigation";
import { SupportMenu } from "@/components/support-menu";
import { Separator } from "@/components/ui/separator";
import { navigation, sectionId, siteCopy, type Locale } from "@/lib/site-copy";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";
import { sitePaths } from "@/lib/site-paths";
import brandLogo from "@/public/ivenxr-logo-transparente.webp";

function Brand({ href, compact = false }: { href: string; compact?: boolean }) {
  const width = compact ? 128 : 160;

  return (
    <Link className="relative inline-flex w-fit shrink-0 rounded-lg" href={href}>
      <Image
        src={brandLogo}
        alt="IvenXR"
        width={width}
        height={width / 4}
        loading="eager"
        unoptimized
      />
      <Image
        src={brandLogo}
        alt=""
        width={width}
        height={width / 4}
        loading="eager"
        unoptimized
        className="site-brand-light-wordmark"
      />
    </Link>
  );
}

export function SiteFrame({ children, locale }: { children: ReactNode; locale: Locale }) {
  const copy = siteCopy[locale];
  const { home: homeHref, documents: documentsHref, faq: faqHref, tutorials: tutorialsHref, about: aboutHref, converterId } = sitePaths[locale];
  const supportHref = sitePaths[locale].support;
  const whatsappHref = getWhatsAppHref(copy.contact.whatsappMessage);
  const links = navigation.map(name => ({
    href: name === "support" ? supportHref : `${homeHref}#${name === "overview" ? converterId : sectionId(locale, name)}`,
    label: copy.navigation[name],
  }));
  const menuLinks = [
    ...links,
    { href: aboutHref, label: copy.about.navLabel },
    { href: tutorialsHref, label: copy.tutorials.navLabel },
    { href: faqHref, label: copy.faq.navLabel },
    { href: documentsHref, label: copy.documents.heading },
  ];
  const languageProps = {
    locale,
    label: copy.languageMenu,
  };

  return (
    <html lang={locale} className={`${GeistSans.variable} ${GeistMono.variable} min-h-full antialiased motion-safe:scroll-smooth`}>
      <body className="min-h-screen">
        <a className="skip-link" href="#main-content">{copy.skipLink}</a>
        <header className="sticky top-0 z-20 border-b border-border bg-card supports-backdrop-filter:bg-card/95 supports-backdrop-filter:backdrop-blur-xl">
          <div className="site-container grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2 xl:grid-cols-[1fr_auto_1fr]">
            <Brand href={homeHref} compact />
            <nav aria-label={copy.navLabel} className="hidden xl:block">
              <NavigationLinks
                links={menuLinks}
                className="flex items-center gap-x-[clamp(0.625rem,1vw,1.25rem)] text-sm font-medium text-muted-foreground"
                linkClassName="block rounded-sm py-2.5 hover:text-primary focus-visible:text-primary aria-[current=page]:text-primary"
              />
            </nav>
            <div className="flex items-center gap-2 justify-self-end">
              <div className="hidden xl:block">
                <LanguageLink {...languageProps} />
              </div>
              <MobileNavigation
                label={copy.navLabel}
                openLabel={copy.openMenu}
                closeLabel={copy.closeMenu}
                links={menuLinks}
                languageLink={<LanguageLink {...languageProps} expanded />}
              />
            </div>
          </div>
        </header>

        {children}

        <SiteFooter
          locale={locale}
          homeHref={homeHref}
          supportHref={supportHref}
          navigationLinks={links}
          whatsappHref={whatsappHref}
        />
        <SupportMenu
          supportHref={supportHref}
          whatsappHref={whatsappHref}
          emailHref={siteConfig.supportEmail?.href}
          phoneHref={siteConfig.supportPhone?.href}
          faqHref={faqHref}
          faqLabel={copy.faq.navLabel}
          copy={copy.contact}
        />
      </body>
    </html>
  );
}

type FooterLink = { href: string; label: string; external?: boolean };

function SiteFooter({
  locale,
  homeHref,
  supportHref,
  navigationLinks,
  whatsappHref,
}: {
  locale: Locale;
  homeHref: string;
  supportHref: string;
  navigationLinks: FooterLink[];
  whatsappHref?: string;
}) {
  const copy = siteCopy[locale];
  const documents = siteConfig.documents[locale];
  const { documents: documentsHref, faq: faqHref, tutorials: tutorialsHref, about: aboutHref, converterId, applicationsId } = sitePaths[locale];
  const converterHref = `${homeHref}#${converterId}`;
  const groups: { label: string; links: FooterLink[] }[] = [
    {
      label: copy.footer.product,
      links: [
        { href: aboutHref, label: copy.about.navLabel },
        { href: converterHref, label: copy.footer.converter },
        { href: `${homeHref}#${applicationsId}`, label: copy.applications.navLabel },
        ...navigationLinks.filter(({ href }) => href !== supportHref && href !== converterHref),
      ],
    },
    {
      label: copy.navigation.support,
      links: [
        { href: supportHref, label: copy.footer.contact },
        { href: tutorialsHref, label: copy.tutorials.navLabel },
        { href: faqHref, label: copy.faq.heading },
        { href: `${documentsHref}#support-checklist`, label: copy.documents.guide },
        ...(whatsappHref ? [{ href: whatsappHref, label: "WhatsApp", external: true }] : []),
      ],
    },
    {
      label: copy.documents.heading,
      links: [
        { href: documentsHref, label: copy.footer.allDocuments },
        { href: documents.terms || `${documentsHref}#terms`, label: copy.documents.terms },
        { href: documents.privacy || `${documentsHref}#privacy`, label: copy.documents.privacy },
      ],
    },
  ];

  return (
    <footer className="site-footer border-t border-border">
      <div className="site-container grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:grid-cols-3 sm:gap-x-8 sm:py-14 lg:grid-cols-[minmax(13rem,1.45fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-full lg:col-span-1">
          <Brand href={homeHref} />
          <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">{copy.description}</p>
        </div>
        {groups.map(({ label, links }) => (
          <nav key={label} aria-label={label}>
            <h2 className="mb-3 text-sm font-semibold text-foreground">{label}</h2>
            <ul className="grid gap-2.5">
              {links.map(({ href, label: linkLabel, external }) => (
                <li key={linkLabel}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="rounded-sm text-sm leading-relaxed text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:text-primary"
                  >
                    {linkLabel}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-container">
        <Separator />
        <p className="pt-5 pb-24 text-sm text-muted-foreground">© IvenXR · Group Tway Immersive Solutions · {copy.hero.category}</p>
      </div>
    </footer>
  );
}
