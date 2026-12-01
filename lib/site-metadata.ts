import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/locales";
import { siteCopy } from "@/lib/site-copy";
import { sitePaths, type SitePage } from "@/lib/site-paths";

const configuredUrl = process.env.IVENXR_SITE_URL?.trim();
const siteUrl = configuredUrl && URL.canParse(configuredUrl) ? new URL(configuredUrl) : undefined;
const origin = siteUrl?.protocol === "https:" ? siteUrl.origin : undefined;

export function getPageMetadata(locale: Locale, page: SitePage = "home"): Metadata {
  const copy = siteCopy[locale];
  const key = page === "support" ? "contact" : page;
  const content = key === "home" ? copy : copy[key];
  const title = key === "home"
    ? copy.title
    : `${key === "tutorials" ? copy.tutorials.navLabel : copy[key].heading} | IvenXR`;

  return {
    title,
    description: content.description,
    alternates: origin ? {
      canonical: new URL(sitePaths[locale][page], origin),
      languages: Object.fromEntries(
        (Object.keys(locales) as Locale[]).map(language => [language, new URL(sitePaths[language][page], origin)]),
      ),
    } : undefined,
  };
}
