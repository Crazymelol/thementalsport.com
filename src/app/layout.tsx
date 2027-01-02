import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import StickyBar from "@/components/StickyBar";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import MetaPixel from "@/components/MetaPixel";
import GumroadCheckoutTracker from "@/components/GumroadCheckoutTracker";
import UtmCapture from "@/components/UtmCapture";
import AggregateTracker from "@/components/AggregateTracker";
import ConsentGoogleAnalytics from "@/components/ConsentGoogleAnalytics";
import { Analytics } from "@vercel/analytics/react";
import MotionChrome from "@/components/MotionChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thementalsport.com"),
  title: {
    default: "Giannis Notaras - Mental Performance Expert & Author",
    template: "%s | Giannis Notaras"
  },
  description: "Performance expert helping athletes and students overcome mental hurdles. Author of 8 books on mental toughness, confidence, and peak performance.",
  keywords: ["mental performance", "sports psychology", "mental toughness", "peak performance", "confidence building", "athlete mindset", "performance coaching", "Giannis Notaras"],
  authors: [{ name: "Giannis Notaras" }],
  creator: "Giannis Notaras",
  publisher: "Giannis Notaras",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thementalsport.com",
    siteName: "Giannis Notaras - Mental Performance Expert",
    title: "Giannis Notaras - Mental Performance Expert & Author",
    description: "Performance expert helping athletes and students overcome mental hurdles. Author of 8 books on mental toughness, confidence, and peak performance.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Giannis Notaras - Mental Performance Expert"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Giannis Notaras - Mental Performance Expert & Author",
    description: "Performance expert helping athletes and students overcome mental hurdles.",
    images: ["/og-image.png"],
    creator: "@giannisnotaras"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <MotionChrome />
        <Navbar />
        {children}
        <Footer />
        <ExitIntentPopup />
        <StickyBar />
        <UtmCapture />
        <MetaPixel />
        <GumroadCheckoutTracker />
        <CookieConsentBanner />
        <AggregateTracker />
        <Analytics />
        <ConsentGoogleAnalytics />
      </body>
    </html>
  );
}
