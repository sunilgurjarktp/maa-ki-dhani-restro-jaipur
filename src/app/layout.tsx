import type { Metadata } from "next";
import { Cormorant_Garamond, Tiro_Devanagari_Hindi, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: ["400"],
  variable: "--font-tiro",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Maa Ki Dhani | स्वाद और संस्कृति के संग",
  description: "An authentic journey through the flavours, warmth and traditions of Rajasthan. More than a meal, it's an experience.",
  keywords: "Rajasthani restaurant, Rajasthani food, traditional Rajasthani food, Dhani restaurant, authentic Rajasthani cuisine, traditional thali",
};

import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${tiro.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playpen+Sans+Deva:wght@500&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat+Brush&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased bg-brand-sand text-brand-text overflow-x-hidden">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
