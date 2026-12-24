import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import CursorLight from "@/components/effects/CursorLight";
import CursorSilk from "@/components/effects/CursorSilk";
import PageChange from "@/components/effects/PageChange";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveals from "@/components/Reveals";
import { QuickAnswers } from "@/components/QuickAnswers";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fluxurious redesign (assignment)",
    template: "%s | Fluxurious redesign (assignment)",
  },
  description:
    "Product engineering studio delivering web applications, design systems, and cloud backends in focused 4-week sprints.",
  openGraph: {
    type: "website",
    siteName: "Fluxurious redesign (assignment)",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakarta.variable}`}>
      <body id="top" className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-gold-light focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <Navbar />
        <Reveals />
        <main id="main" className="w-full flex-1">
          <PageChange>{children}</PageChange>
        </main>
        <Footer />
        <QuickAnswers />
        <CursorSilk />
        <CursorLight />
      </body>
    </html>
  );
}
