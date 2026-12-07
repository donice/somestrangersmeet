import type { Metadata } from "next";
import { Damion, Geist_Pixel, Inter } from "next/font/google";
import logo from "@/assets/logo.svg";
import { SiteFooter } from "./_components/site-footer";
import { SiteNav } from "./_components/site-nav";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Geist_Pixel({
  weight: ["400"],
  variable: "--font-space-mono",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
});

const sarina = Damion({
  weight: "400",
  variable: "--font-sarina",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "somestrangersmeet",
  description: "somestrangersmeet",
  icons: {
    icon: logo.src,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceMono.variable} ${sarina.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
