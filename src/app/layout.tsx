import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anithium.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ANITHIUM — Engineering What Comes Next", template: "%s — ANITHIUM" },
  description: "ANITHIUM is an independent technology practice building thoughtful software, applied AI systems and digital products.",
  applicationName: "ANITHIUM",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ANITHIUM",
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent.",
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Software engineering, applied AI and technology products, built with intent."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f3"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
