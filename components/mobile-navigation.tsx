"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type NavigationLink = { href: string; label: string };

export function NavigationLinks({ links, className, linkClassName, onNavigate }: {
  links: readonly NavigationLink[];
  className: string;
  linkClassName: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link href={href} aria-current={pathname === href ? "page" : undefined} className={linkClassName} onNavigate={onNavigate}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

type MobileNavigationProps = {
  label: string;
  openLabel: string;
  closeLabel: string;
  links: readonly NavigationLink[];
  languageLink: ReactNode;
};

export function MobileNavigation({
  label,
  openLabel,
  closeLabel,
  links,
  languageLink,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeAtDesktopWidth = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", closeAtDesktopWidth);
    return () => desktop.removeEventListener("change", closeAtDesktopWidth);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={openLabel}
        render={<Button variant="outline" size="icon-lg" className="xl:hidden" />}
      >
        <ListIcon aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="overflow-y-auto overscroll-contain data-[side=right]:w-[min(calc(100%_-_1rem),22rem)] motion-reduce:transition-none"
      >
        <SheetHeader className="flex-row items-center justify-between gap-4 border-b border-border px-5 py-3">
          <SheetTitle>{label}</SheetTitle>
          <SheetClose
            aria-label={closeLabel}
            render={<Button variant="ghost" size="icon-lg" />}
          >
            <XIcon aria-hidden="true" className="size-5" />
          </SheetClose>
        </SheetHeader>
        <nav aria-label={label} className="px-3 py-4">
          <NavigationLinks
            links={links}
            className="grid gap-1"
            linkClassName="flex min-h-10 items-center rounded-md px-3 text-sm font-medium hover:bg-muted focus-visible:bg-muted active:bg-accent aria-[current=page]:bg-muted aria-[current=page]:text-primary motion-safe:transition-colors"
            onNavigate={() => setOpen(false)}
          />
        </nav>
        <SheetFooter className="border-t border-border px-5">
          {languageLink}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
