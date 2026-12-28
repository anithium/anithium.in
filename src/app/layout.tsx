import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-family-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-family-mono", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anithium.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ANITHIUM — Engineering What Comes Next", template: "%s — ANITHIUM" },
  description: "ANITHIUM is an independent technology practice building thoughtful software, applied AI systems and digital products.",
  applicationName: "ANITHIUM",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    type: "website", siteName: "ANITHIUM",
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent.",
    url: "/", images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "ANITHIUM — Engineering what's next" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent.",
    images: ["/og-image.svg"]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F1EA"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" className={`${manrope.variable} ${mono.variable}`}><body>{children}</body></html>;
}
