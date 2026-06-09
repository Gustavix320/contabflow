import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContabFlow | Automação para Escritórios Contábeis",
  description:
    "Plataforma para automatizar Imposto de Renda, documentos, atendimento no WhatsApp, checklists e gestão operacional para contadores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}