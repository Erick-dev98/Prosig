import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import { Footer, Header } from "@/components/SharedMarkup";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: "ProSig Limited | GPS Tracking & Fleet Management",
    template: "%s | ProSig Limited",
  },
  description:
    "ProSig Limited provides GPS vehicle tracking, fleet management, and automotive security solutions for businesses and individuals in Kenya.",
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
  openGraph: {
    type: "website",
    siteName: "ProSig Limited",
    title: "ProSig Limited | GPS Tracking & Fleet Management",
    description:
      "GPS vehicle tracking, fleet management, and automotive security solutions for businesses and individuals in Kenya.",
    ...(SITE_URL ? { url: SITE_URL } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "ProSig Limited | GPS Tracking & Fleet Management",
    description:
      "GPS vehicle tracking, fleet management, and automotive security solutions for businesses and individuals in Kenya.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={rubik.variable}>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
