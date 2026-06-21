import type { Metadata } from "next";
import { Gabarito, Inter, VT323 } from "next/font/google";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

// Display: Gabarito (redondeada lúdica) — titulares y headings.
const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
  weight: "variable",
});

// Acento pixel: VT323 (terminal retro) — eyebrows, labels, meta. Nunca párrafos.
const pixel = VT323({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IA sin humo",
  description:
    "Aprende a elegir y usar IA en tu negocio, sin jerga ni promesas vacías.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${gabarito.variable} ${pixel.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans pt-16">
        <SiteHeader />
        {children}
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  );
}
