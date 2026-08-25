import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono"
});

export const metadata: Metadata = {
  title: "João Arthur Klein — Desenvolvimento Web",
  description:
    "Sites, sistemas e SaaS desenvolvidos para empresas que querem vender mais e automatizar processos.",
  openGraph: {
    title: "João Arthur Klein — Desenvolvimento Web",
    description: "Sites, sistemas e SaaS sob medida.",
    locale: "pt_BR",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
