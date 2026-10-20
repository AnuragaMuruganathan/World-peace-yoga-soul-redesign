import type { Metadata, Viewport } from "next";
import { Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import FloatingActions from "@/components/FloatingActions";
import PromoPopup from "@/components/PromoPopup";
import MotionProvider from "@/components/MotionProvider";
import { SITE_URL } from "@/data/site";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  // 500 is still used by a few display lines (font-medium); 300 is unused.
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const description =
  "Yoga Alliance certified 100, 200, 300 and 500 hour Multi-Style and Kundalini yoga teacher training in Ubud, Bali. Residential, all-inclusive, beginner friendly.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yoga Teacher Training in Bali | World Peace Yoga School",
    template: "%s | World Peace Yoga School",
  },
  description,
  openGraph: {
    siteName: "World Peace Yoga School",
    locale: "en_US",
    type: "website",
    title: "Yoga Teacher Training in Bali | World Peace Yoga School",
    description,
    images: [
      {
        url: "/images/100-hour-yoga-teacher-training-course-in-bali-indonesia.webp",
        width: 1200,
        height: 765,
        alt: "Students practising yoga in the open-air shala at World Peace Yoga School, Ubud",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/**
 * Each route group renders its own <main> and footer: (classic) uses the
 * original footer, /v2 the editorial one. Nothing footer-related ships twice.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          {children}
          <FloatingActions />
          <PromoPopup />
        </MotionProvider>
      </body>
    </html>
  );
}
