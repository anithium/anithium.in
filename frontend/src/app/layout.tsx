import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://anithium.in"),
  title: { default: "ANITHIUM — Independent Technology Practice", template: "%s | ANITHIUM" },
  description: "ANITHIUM works across software engineering, cybersecurity, applied AI and dependable digital systems.",
  applicationName: "ANITHIUM",
  openGraph: {
    title: "ANITHIUM — Independent Technology Practice",
    description: "Thoughtful software, secure systems and applied AI built around real problems.",
    url: "https://anithium.in",
    siteName: "ANITHIUM",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ANITHIUM — Independent Technology Practice",
    description: "Thoughtful software, secure systems and applied AI built around real problems."
  },
};

export const viewport: Viewport = { themeColor: "#090B0E", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={spaceGrotesk.variable}>{children}</body></html>;
}
