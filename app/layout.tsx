import type { Metadata } from "next";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import { siteOrigin } from "./site-url";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-montserrat",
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
    icon: "/logo-parchment.png",
    apple: "/logo-parchment.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${jetBrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
