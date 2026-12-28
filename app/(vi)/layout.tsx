import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import ContactClickTracking from "../components/ContactClickTracking";
import { VI_ENABLED } from "../i18n/config";
import { fontClassName } from "../i18n/font";
import { GA_MEASUREMENT_ID, SITE_URL } from "../lib/site";
import "../globals.css";

/** The navy of the header, so the phone's browser bar matches the page. */
export const viewport: Viewport = { themeColor: "#0b1a28" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: VI_ENABLED ? undefined : { index: false, follow: false },
};

export default function VietnameseRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body className={fontClassName}>{children}</body>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      <ContactClickTracking />
    </html>
  );
}
