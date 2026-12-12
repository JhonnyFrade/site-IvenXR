import type { Locale } from "@/lib/locales";
import { en } from "@/lib/localized-copy/en";
import { ptBR } from "@/lib/localized-copy/pt-br";
import { es } from "@/lib/localized-copy/es";
import { fr } from "@/lib/localized-copy/fr";

export type { Locale } from "@/lib/locales";

export const navigation = ["overview", "features", "compatibility", "plans", "support"] as const;

const sectionIds = {
  "pt-BR": { overview: "apresentacao", features: "funcionalidades", compatibility: "compatibilidade", plans: "assinaturas", support: "suporte" },
  en: { overview: "overview", features: "features", compatibility: "compatibility", plans: "subscriptions", support: "support" },
  es: { overview: "presentacion", features: "funcionamiento", compatibility: "compatibilidad", plans: "suscripciones", support: "soporte" },
  fr: { overview: "presentation", features: "fonctionnement", compatibility: "compatibilite", plans: "abonnements", support: "assistance" },
} satisfies Record<Locale, Record<(typeof navigation)[number], string>>;

type LocalizedText<T> = T extends string ? string : {
  [Key in keyof T]: Key extends "id" | "link" ? T[Key] : LocalizedText<T[Key]>;
};

export type SiteTranslation = LocalizedText<typeof ptBR>;

export const siteCopy = { "pt-BR": ptBR, en, es, fr } satisfies Record<Locale, SiteTranslation>;

export function sectionId(locale: Locale, name: (typeof navigation)[number]) {
  return sectionIds[locale][name];
}
