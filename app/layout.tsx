import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { home, sharedOpenGraph, siteName, siteUrl } from "./data/siteMetadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: home.title,
    template: `%s | ${siteName}`,
  },
  description: home.description,
  openGraph: {
    ...sharedOpenGraph,
    url: "/",
    title: home.ogTitle,
    description: home.ogDescription,
    images: [home.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: home.ogTitle,
    description: home.ogDescription,
    images: [home.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
