import { GeistSans } from "geist/font/sans";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import "./globals.css";
import "./theme.css";
import "./interactions.css";

export const metadata = { title: "Página não encontrada | IvenXR" };

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={GeistSans.variable}>
      <body className="grid min-h-dvh place-items-center px-6 antialiased">
        <main className="grid justify-items-center gap-4 text-center">
          <p className="text-sm font-medium text-muted-foreground">404</p>
          <h1 className="page-title">Página não encontrada</h1>
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Voltar ao início
          </Link>
        </main>
      </body>
    </html>
  );
}
