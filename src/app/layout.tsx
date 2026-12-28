import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-family-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-family-mono", display: "swap" });
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url).replace(/\/$/, "");

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteUrl,
  description: siteConfig.description,
  sameAs: [siteConfig.social.linkedin],
  logo: `${siteUrl}${siteConfig.assets.symbol}`
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ANITHIUM — Engineering What Comes Next", template: "%s — ANITHIUM" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent.",
    url: "/",
    images: [{ url: siteConfig.assets.socialPreview, width: 1200, height: 630, alt: "ANITHIUM — Engineering what's next" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent.",
    images: [siteConfig.assets.socialPreview]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F1EA"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const structuredData = JSON.stringify(organizationSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en" className={`${manrope.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
        {children}
      </body>
    </html>
  );
}
