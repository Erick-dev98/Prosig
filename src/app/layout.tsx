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
    default: "ProSig Limited | Vehicle, Car Hire & Property Services",
    template: "%s | ProSig Limited",
  },
  description:
    "ProSig Limited offers car wrapping, car tints, paint protection film, lost key programming, car hire, and real estate management in Kenya.",
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
  openGraph: {
    type: "website",
    siteName: "ProSig Limited",
    title: "ProSig Limited | Vehicle, Car Hire & Property Services",
    description:
      "Car wrapping, car tints, paint protection film, lost key programming, car hire, and real estate management in Kenya.",
    ...(SITE_URL ? { url: SITE_URL } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "ProSig Limited | Vehicle, Car Hire & Property Services",
    description:
      "Car wrapping, car tints, paint protection film, lost key programming, car hire, and real estate management in Kenya.",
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
