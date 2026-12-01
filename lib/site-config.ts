import type { Locale } from "@/lib/site-copy";

const whatsappNumber = process.env.IVENXR_WHATSAPP_NUMBER?.replace(/[\s()+.-]/g, "") ?? "";
const supportEmail = process.env.IVENXR_SUPPORT_EMAIL?.trim();
const supportPhoneLabel = process.env.IVENXR_SUPPORT_PHONE?.trim() ?? "";
const supportPhoneNumber = supportPhoneLabel.replace(/[\s()+.-]/g, "");
const metaStoreValue = process.env.IVENXR_META_STORE_URL?.trim();
const metaStoreUrl = metaStoreValue && URL.canParse(metaStoreValue) ? new URL(metaStoreValue) : null;
const defaultTutorialUrl = "https://youtu.be/hDJxI3vv3SA";

export const siteConfig = {
  demo: {
    email: "contato@grouptway.com",
    phone: { label: "(21) 97067-9109", href: "tel:+5521970679109" },
  },
  metaStoreUrl: metaStoreUrl?.protocol === "https:" ? metaStoreUrl.href : undefined,
  downloadUrls: {
    windows: process.env.IVENXR_DOWNLOAD_WINDOWS_URL?.trim() || process.env.IVENXR_DOWNLOAD_URL?.trim(),
    macos: process.env.IVENXR_DOWNLOAD_MACOS_URL?.trim(),
    linux: process.env.IVENXR_DOWNLOAD_LINUX_URL?.trim(),
  },
  tutorialUrls: {
    calibration: process.env.IVENXR_TUTORIAL_CALIBRATION_URL?.trim() || defaultTutorialUrl,
    project: process.env.IVENXR_TUTORIAL_PROJECT_URL?.trim() || defaultTutorialUrl,
    positioning: process.env.IVENXR_TUTORIAL_POSITIONING_URL?.trim() || defaultTutorialUrl,
    tools: process.env.IVENXR_TUTORIAL_TOOLS_URL?.trim() || defaultTutorialUrl,
  },
  supportEmail: supportEmail ? { label: supportEmail, href: `mailto:${supportEmail}` } : undefined,
  supportPhone: /^[1-9]\d{6,14}$/.test(supportPhoneNumber)
    ? { label: supportPhoneLabel, href: `tel:+${supportPhoneNumber}` }
    : undefined,
  whatsappNumber: /^[1-9]\d{6,14}$/.test(whatsappNumber) ? whatsappNumber : undefined,
  compatibleHeadsets: [] as string[],
  supportedFormats: [] as string[],
  documents: {
    "pt-BR": {
      terms: process.env.IVENXR_TERMS_PT_URL?.trim(),
      privacy: process.env.IVENXR_PRIVACY_PT_URL?.trim(),
    },
    en: {
      terms: process.env.IVENXR_TERMS_EN_URL?.trim(),
      privacy: process.env.IVENXR_PRIVACY_EN_URL?.trim(),
    },
    es: {
      terms: process.env.IVENXR_TERMS_ES_URL?.trim(),
      privacy: process.env.IVENXR_PRIVACY_ES_URL?.trim(),
    },
    fr: {
      terms: process.env.IVENXR_TERMS_FR_URL?.trim(),
      privacy: process.env.IVENXR_PRIVACY_FR_URL?.trim(),
    },
  } satisfies Record<Locale, { terms?: string; privacy?: string }>,
};

export function getWhatsAppHref(message: string) {
  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
    : undefined;
}
