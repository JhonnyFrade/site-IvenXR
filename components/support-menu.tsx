"use client";

import { EnvelopeSimpleIcon, HeadsetIcon, PhoneIcon, QuestionIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

type SupportMenuProps = {
  supportHref: string;
  whatsappHref?: string;
  emailHref?: string;
  phoneHref?: string;
  faqHref: string;
  faqLabel: string;
  copy: {
    heading: string;
    email: string;
    phone: string;
    openMenu: string;
    supportAction: string;
  };
};

export function SupportMenu({
  supportHref,
  whatsappHref,
  emailHref,
  phoneHref,
  faqHref,
  faqLabel,
  copy,
}: SupportMenuProps) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: supportHref, label: copy.supportAction, Icon: HeadsetIcon },
    { href: whatsappHref, label: "WhatsApp", Icon: WhatsappLogoIcon, external: true },
    { href: emailHref, label: copy.email, Icon: EnvelopeSimpleIcon },
    { href: phoneHref, label: copy.phone, Icon: PhoneIcon },
    { href: faqHref, label: faqLabel, Icon: QuestionIcon },
  ].filter(({ href }) => href);

  return (
    <div className="fixed end-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          aria-label={copy.openMenu}
          render={(
            <Button
              type="button"
              size="icon-lg"
              className="size-12 shadow-sm transition-none motion-safe:active:scale-100 sm:size-14"
            />
          )}
        >
          <HeadsetIcon aria-hidden="true" weight="duotone" className="size-6 sm:size-7" />
        </PopoverTrigger>
        <PopoverContent
          positionMethod="fixed"
          data-motion="none"
          side="top"
          align="end"
          sideOffset={12}
          className="max-h-(--available-height) max-w-[calc(100vw_-_2rem)] overflow-y-auto"
        >
          <PopoverTitle className="px-2">{copy.heading}</PopoverTitle>
          <ul className="grid gap-1">
            {links.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm hover:bg-accent focus-visible:bg-muted focus-visible:outline-offset-[-2px]"
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" weight="duotone" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}
