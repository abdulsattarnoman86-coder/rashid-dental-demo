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
import { BookingDialog } from "./booking-dialog";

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
    "Gentle, honest dental care in Karachi by Dr. Fahad. Book an appointment on WhatsApp for root canal, braces, whitening, implants and more.",
  applicationName: "Rashid Dental Clinic",
  openGraph: {
    title: "Rashid Dental Clinic — Karachi | Dr. Fahad",
    description:
      "Gentle, honest dental care in Karachi by Dr. Fahad. Book an appointment on WhatsApp.",
    type: "website",
    locale: "en_PK",
    siteName: "Rashid Dental Clinic",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e5f5c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable}`}>
        <DemoBar />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
        <BookingDialog />
      </body>
    </html>
  );
}
}
