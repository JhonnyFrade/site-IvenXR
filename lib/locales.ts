export const locales = {
  "pt-BR": { label: "Português", shortLabel: "PT" },
  en: { label: "English", shortLabel: "EN" },
  es: { label: "Español", shortLabel: "ES" },
  fr: { label: "Français", shortLabel: "FR" },
} as const;

export type Locale = keyof typeof locales;
