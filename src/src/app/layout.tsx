import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import {
  DemoBar,
  SiteHeader,
  SiteFooter,
  FloatingWhatsApp,
} from "@/components/Chrome";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rashid Dental Clinic — Karachi | Dr. Fahad",
    template: "%s — Rashid Dental Clinic",
  },
  description:
    "Gentle, honest dentistry in Karachi. Dr. Fahad offers root canals, braces, whitening, implants and more at Rashid Dental Clinic.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e5f5c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <DemoBar />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
