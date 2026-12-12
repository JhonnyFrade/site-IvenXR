import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { siteCopy, type Locale } from "@/lib/site-copy";

export function ConverterDownloadButton({
  locale,
  variant = "default",
  className,
}: {
  locale: Locale;
  variant?: "default" | "outline";
  className?: string;
}) {
  const { download } = siteCopy[locale];
  const href = siteConfig.downloadUrl;
  const styles = buttonVariants({ size: "lg", variant, className });

  if (!href) {
    return (
      <button type="button" disabled className={styles}>
        <DownloadSimpleIcon aria-hidden="true" className="size-5" />
        {download.unavailable}
      </button>
    );
  }

  return (
    <a href={href} download className={styles}>
      <DownloadSimpleIcon aria-hidden="true" className="size-5" />
      {download.action}
    </a>
  );
}
