import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import JsonLd from "@/components/JsonLd";
import Rodape from "@/components/Rodape";
import { SITE_URL, autor } from "@/lib/livros";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diego Vinicius | Escritor",
    template: "%s | Diego Vinicius",
  },
  description:
    "Site oficial do escritor Diego Vinicius. Conheça os livros e compre direto com o autor.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Diego Vinicius | Escritor",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "WebSite", name: "Diego Vinicius | Escritor", url: SITE_URL, inLanguage: "pt-BR" },
              { "@type": "Person", name: autor.nome, url: SITE_URL },
            ],
          }}
        />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
