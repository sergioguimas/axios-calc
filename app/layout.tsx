import type { Metadata, Viewport } from "next";
import "./globals.css";

const description = "Custo real e preço de venda para impressão 3D em resina e filamento, com histórico de orçamentos.";

export const metadata: Metadata = {
  metadataBase: new URL("https://axios.solasoftware.com.br"),
  applicationName: "Axios Calc",
  title: { default: "Axios Calc · Oficina de custos 3D", template: "%s · Axios Calc" },
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Axios Calc",
    title: "Axios Calc · Oficina de custos 3D",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axios Calc · Oficina de custos 3D",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080D10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="dark">
      <body>{children}</body>
    </html>
  );
}
