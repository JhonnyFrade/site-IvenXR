import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site-frame";
import { getPageMetadata } from "@/lib/site-metadata";
import "../globals.css";
import "../theme.css";
import "../interactions.css";

export const metadata = getPageMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteFrame locale="en">{children}</SiteFrame>;
}
