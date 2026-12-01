import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site-frame";
import { getPageMetadata } from "@/lib/site-metadata";
import "../globals.css";
import "../theme.css";
import "../interactions.css";

export const metadata = getPageMetadata("pt-BR");

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteFrame locale="pt-BR">{children}</SiteFrame>;
}
