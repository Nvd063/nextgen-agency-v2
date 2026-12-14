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
    default: "DevCore System | Engineering Digital Experiences",
    template: "%s | DevCore System",
  },

  description:
    "DevCore System delivers modern web development, mobile applications, custom software, AI automation and innovative digital solutions.",

  applicationName: "DevCore System",

  icons: {
    icon: "/images/logo.webp",
  },

  openGraph: {
    title: "DevCore System",
    description: "Engineering exceptional digital experiences.",
    url: "https://devcoresystem.tech",
    siteName: "DevCore System",
    images: ["/images/hero.webp"],
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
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