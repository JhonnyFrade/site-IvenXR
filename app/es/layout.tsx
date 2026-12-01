import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site-frame";
import { getPageMetadata } from "@/lib/site-metadata";
import "../globals.css";
import "../theme.css";
import "../interactions.css";

export const metadata = getPageMetadata("es");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteFrame locale="es">{children}</SiteFrame>;
}
