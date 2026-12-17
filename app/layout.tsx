import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { siteOrigin } from "./site-url";
import "./globals.css";

// Variable Archivo: width (62–125) is the main typographic device.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Only used inside diagrams, for real code identifiers.
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Malachi Okpleya, backend engineer";
const description =
  "Backend engineer working in Java and Spring Boot: APIs, services and data models, with React and Next.js on the product side.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Malachi Okpleya",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetBrainsMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
