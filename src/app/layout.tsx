import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devcoresystem.tech"),

  title: {
    default:
      "DevCore System | Software Development & AI Company in Lahore",
    template: "%s | DevCore System",
  },

  description:
    "DevCore System is a software development company in Lahore, Pakistan, delivering web development, mobile applications, AI agents, business automation, Shopify development, CRM, ERP and custom software solutions worldwide.",

  applicationName: "DevCore System",

  authors: [
    {
      name: "DevCore System",
      url: "https://devcoresystem.tech",
    },
  ],

  creator: "DevCore System",
  publisher: "DevCore System",

  category: "Technology",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DevCore System",
    title:
      "DevCore System | Software Development & AI Solutions",
    description:
      "Engineering intelligent software, scalable applications and digital solutions for businesses worldwide.",
    url: "https://devcoresystem.tech",

    images: [
      {
        url: "/images/hero.webp",
        alt: "DevCore System Software Development Company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DevCore System | Software & AI Solutions",
    description:
      "Modern software development, artificial intelligence and digital transformation services.",
    images: ["/images/hero.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <StructuredData />
      </body>
    </html>
  );
}