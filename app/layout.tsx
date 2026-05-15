import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIVYN Technologies | Inteligência que move decisões",
  description:
    "Soluções corporativas com inteligência artificial para produtividade, análise de dados, automação inteligente, dashboards executivos e decisões empresariais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-white text-slate-950">{children}</body>
    </html>
  );
}
