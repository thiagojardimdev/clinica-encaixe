import type { Metadata, Viewport } from "next";
import { Figtree, Fredoka } from "next/font/google";
import { CLINICA } from "@/lib/clinica";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const titulo = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], weight: ["500", "600", "700"] });
const texto = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const descricao =
  "Site de demonstração de uma clínica fictícia de desenvolvimento infantil: especialidades, equipe e o guia Por onde começar.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Clínica Encaixe | Clínica fictícia (demonstração)",
  description: descricao,
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: CLINICA.completo,
    description: CLINICA.lema,
    locale: "pt_BR",
    type: "website",
    siteName: CLINICA.nome,
  },
  twitter: { card: "summary_large_image", title: CLINICA.completo, description: CLINICA.lema },
};

export const viewport: Viewport = { themeColor: "#fbf6ec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable} antialiased`}>
      <head>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.palavras .p>span{transform:none!important}.giz path{stroke-dashoffset:0!important}"}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
