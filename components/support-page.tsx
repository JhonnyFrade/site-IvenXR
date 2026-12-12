import Link from "next/link";
import { DownloadSimpleIcon, EnvelopeSimpleIcon, PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getWhatsAppHref, siteConfig } from "@/lib/site-config";
import { siteCopy, type Locale } from "@/lib/site-copy";
import { sitePaths } from "@/lib/site-paths";

const action = buttonVariants({ variant: "outline", size: "lg" });

export function SupportPage({ locale }: { locale: Locale }) {
  const { contact, documents, faq, footer, support, tutorials } = siteCopy[locale];
  const paths = sitePaths[locale];
  const { supportEmail, supportPhone } = siteConfig;
  const whatsapp = getWhatsAppHref(contact.whatsappMessage);
  const channels = [
    { label: supportEmail?.label, href: supportEmail?.href, Icon: EnvelopeSimpleIcon },
    { label: supportPhone?.label, href: supportPhone?.href, Icon: PhoneIcon },
    { label: `WhatsApp: ${siteConfig.whatsappLabel}`, href: whatsapp, Icon: WhatsappLogoIcon, external: true },
  ].filter(channel => channel.href);
  if (!channels.length) {
    const email = siteConfig.demo.email;
    channels.push({ label: email, href: `mailto:${email}`, Icon: EnvelopeSimpleIcon });
  }

  return (
    <main id="main-content" tabIndex={-1} className="site-container grid max-w-4xl gap-7 pt-7 pb-16 sm:gap-9 sm:pt-10">
      <header className="grid gap-3">
        <h1 className="page-title">{contact.heading}</h1>
        <p className="page-lead max-w-[56ch]">{contact.description}</p>
      </header>

      <Card as="section" aria-labelledby="report-heading">
        <CardHeader className="gap-2">
          <CardTitle as="h2" id="report-heading">{support.heading}</CardTitle>
          <CardDescription className="max-w-[65ch]">{support.description} {contact.reportHint}</CardDescription>
        </CardHeader>
        <CardContent>
          <a href={documents.guideHref} download className={action}>
            <DownloadSimpleIcon aria-hidden="true" />{documents.guide}
          </a>
        </CardContent>
      </Card>

      <section aria-labelledby="channels-heading" className="grid gap-3">
        <h2 id="channels-heading" className="section-title">{footer.contact}</h2>
        <ul className="flex flex-wrap gap-2">
          {channels.map(({ label, href, Icon, external }) => (
            <li key={href}>
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={action}>
                <Icon aria-hidden="true" />{label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3 border-t border-border pt-5">
        <Link href={paths.faq} className={action}>{faq.heading}</Link>
        <Link href={paths.tutorials} className={action}>{tutorials.heading}</Link>
      </div>
    </main>
  );
}
