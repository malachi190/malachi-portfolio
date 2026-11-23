import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { siteOrigin } from "./site-url";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Malachi — Backend Engineer",
  description: "Portfolio of Malachi, a backend engineer.",
  openGraph: {
    title: "Malachi — Backend Engineer",
    description: "Portfolio of Malachi, a backend engineer.",
    url: "/",
    siteName: "Malachi — Backend Engineer",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/logo-white.png",
    apple: "/logo-white.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${instrument.variable} ${jetBrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
