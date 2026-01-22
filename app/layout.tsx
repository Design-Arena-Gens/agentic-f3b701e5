import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";

import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-f3b701e5.vercel.app"),
  title: "BluePeak Affiliates | Performance Affiliate Marketing Agency",
  description:
    "BluePeak Affiliates pairs data-backed SEO, engaging content, and high-ROI PPC campaigns to deliver measurable growth for ambitious brands.",
  keywords: [
    "affiliate marketing agency",
    "performance marketing",
    "SEO",
    "content creation",
    "PPC management",
    "lead generation"
  ],
  openGraph: {
    title: "BluePeak Affiliates | Performance Affiliate Marketing Agency",
    description:
      "BluePeak Affiliates pairs data-backed SEO, engaging content, and high-ROI PPC campaigns to deliver measurable growth for ambitious brands.",
    url: "https://agentic-f3b701e5.vercel.app",
    siteName: "BluePeak Affiliates",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "BluePeak Affiliates | Performance Affiliate Marketing Agency",
    description:
      "BluePeak Affiliates pairs data-backed SEO, engaging content, and high-ROI PPC campaigns to deliver measurable growth for ambitious brands."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable}>
      <body>{children}</body>
    </html>
  );
}
