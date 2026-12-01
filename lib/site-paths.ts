import type { Locale } from "@/lib/locales";

export const sitePages = ["home", "documents", "faq", "tutorials", "about", "support"] as const;
export type SitePage = (typeof sitePages)[number];

export const sitePaths = {
  "pt-BR": {
    home: "/",
    support: "/suporte",
    documents: "/documentos",
    faq: "/faq",
    tutorials: "/tutoriais",
    about: "/sobre",
    converterId: "conversor",
    applicationsId: "aplicacoes",
    demoId: "demonstracao",
  },
  en: {
    home: "/en",
    support: "/en/support",
    documents: "/en/documents",
    faq: "/en/faq",
    tutorials: "/en/tutorials",
    about: "/en/about",
    converterId: "converter",
    applicationsId: "applications",
    demoId: "demo",
  },
  es: {
    home: "/es",
    support: "/es/soporte",
    documents: "/es/documentos",
    faq: "/es/preguntas-frecuentes",
    tutorials: "/es/tutoriales",
    about: "/es/sobre",
    converterId: "conversor",
    applicationsId: "aplicaciones",
    demoId: "demostracion",
  },
  fr: {
    home: "/fr",
    support: "/fr/assistance",
    documents: "/fr/documents",
    faq: "/fr/faq",
    tutorials: "/fr/tutoriels",
    about: "/fr/a-propos",
    converterId: "convertisseur",
    applicationsId: "applications",
    demoId: "demonstration",
  },
} as const satisfies Record<Locale, Record<SitePage, string> & {
  converterId: string;
  applicationsId: string;
  demoId: string;
}>;
