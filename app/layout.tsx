import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export function generateMetadata(): Metadata {
  const faviconUrl = process.env.NEXT_PUBLIC_FAVICON_URL;
  return {
    title: "Quran Reader - القرآن الكريم",
    description:
      "Beautiful Quran reader with multiple reciters, English and Bengali translations, and interactive navigation",
    generator: "v0.app",
    icons: {
      icon: [
        faviconUrl
          ? { url: faviconUrl }
          : { url: "/favicon.png", type: "image/png" },
      ],
      apple: faviconUrl || "/apple-icon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`} suppressHydrationWarning={true}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
