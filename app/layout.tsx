import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { siteUrl } from "@/lib/facts";

const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "10 Strange Celebrity Facts",
    template: "%s · 10 Strange Celebrity Facts",
  },
  description:
    "Ten weird, surprising, and genuinely odd facts about celebrities — sourced, shareable, and built for your phone.",
  openGraph: {
    title: "10 Strange Celebrity Facts",
    description:
      "Ten weird, surprising, and genuinely odd facts about celebrities — sourced and shareable.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans min-h-dvh">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
