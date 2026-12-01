"use client";

import { CheckIcon, GlobeIcon } from "@phosphor-icons/react/ssr";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { locales, type Locale } from "@/lib/locales";
import { sitePages, sitePaths } from "@/lib/site-paths";
import { cn } from "@/lib/utils";

const languageChoices = Object.keys(locales) as Locale[];

export function LanguageLink({
  locale,
  label,
  expanded = false,
}: {
  locale: Locale;
  label: string;
  expanded?: boolean;
}) {
  const pathname = usePathname();
  const currentPaths = sitePaths[locale];
  const page = sitePages.find(name => pathname === currentPaths[name]) ?? "home";
  const choices = (
    <ul className="grid gap-1">
      {languageChoices.map(choice => (
        <li key={choice}>
          <a
            href={sitePaths[choice][page]}
            hrefLang={choice}
            lang={choice}
            aria-current={choice === locale ? "true" : undefined}
            className={cn(
              "flex min-h-9 items-center justify-between gap-2 rounded-md px-2 text-sm hover:bg-accent focus-visible:outline-offset-[-2px]",
              choice === locale && "bg-muted font-medium text-primary",
            )}
          >
            {locales[choice].label}
            {choice === locale && <CheckIcon aria-hidden="true" className="size-4" />}
          </a>
        </li>
      ))}
    </ul>
  );

  if (expanded) {
    return (
      <div className="grid gap-2">
        <p className="px-3 text-sm font-medium text-muted-foreground">{label}</p>
        {choices}
      </div>
    );
  }

  return (
    <Popover>
      <PopoverTrigger
        aria-label={label}
        title={label}
        render={<Button type="button" variant="ghost" size="lg" />}
      >
        <GlobeIcon aria-hidden="true" />
        {locales[locale].shortLabel}
      </PopoverTrigger>
      <PopoverContent align="end" side="bottom" sideOffset={8} className="w-44">
        <PopoverTitle className="px-2 text-muted-foreground">{label}</PopoverTitle>
        {choices}
      </PopoverContent>
    </Popover>
  );
}
