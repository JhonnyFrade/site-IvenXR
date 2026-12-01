"use client";

import type { ReactNode } from "react";
import { AppleLogoIcon, DownloadSimpleIcon, LinuxLogoIcon, WindowsLogoIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Locale, siteCopy } from "@/lib/site-copy";
import type { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const platforms = [
  { id: "windows", label: "Windows", Icon: WindowsLogoIcon },
  { id: "macos", label: "macOS", Icon: AppleLogoIcon },
  { id: "linux", label: "Linux", Icon: LinuxLogoIcon },
] as const;

const rowClass = "flex min-h-14 items-center gap-3 rounded-md border border-border px-3.5 py-2.5 text-sm";

type DownloadCopy = (typeof siteCopy)[Locale]["download"];

export function ConverterDownload({
  children,
  copy,
  urls,
}: {
  children: ReactNode;
  copy: Pick<DownloadCopy, "versionTitle" | "versionHelp" | "unavailable" | "close">;
  urls: typeof siteConfig.downloadUrls;
}) {
  return (
    <Dialog>
      {children}
      <DialogContent closeLabel={copy.close}>
        <DialogHeader>
          <DialogTitle>{copy.versionTitle}</DialogTitle>
          <DialogDescription>{copy.versionHelp}</DialogDescription>
        </DialogHeader>
        <ul className="mt-5 grid gap-2">
          {platforms.map(({ id, label, Icon }) => {
            const href = urls[id];
            const platform = (
              <>
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                <span className="flex-1 font-medium">{label}</span>
              </>
            );

            return (
              <li key={id}>
                {href ? (
                  <a href={href} download className={cn(rowClass, "hover:bg-muted focus-visible:outline-offset-[-2px]")}>
                    {platform}
                    <DownloadSimpleIcon aria-hidden="true" className="size-4 text-primary" />
                  </a>
                ) : (
                  <div className={cn(rowClass, "text-muted-foreground")}>
                    {platform}
                    <Badge variant="outline">{copy.unavailable}</Badge>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

export function ConverterDownloadTrigger({
  label,
  variant = "default",
  className,
}: {
  label: string;
  variant?: "default" | "outline";
  className?: string;
}) {
  return (
    <DialogTrigger render={<Button type="button" size="lg" variant={variant} className={className} />}>
      <DownloadSimpleIcon aria-hidden="true" className="size-5" />
      {label}
    </DialogTrigger>
  );
}
