import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://anithium.in"),
  title: { default: "ANITHIUM — Engineering What Comes Next", template: "%s | ANITHIUM" },
  description: "ANITHIUM is an independent technology practice engineering secure, intelligent and reliable software systems through custom software, web applications, applied AI, application security and cloud engineering.",
  applicationName: "ANITHIUM",
  openGraph: {
    title: "ANITHIUM — Engineering What Comes Next",
    description: "Engineering secure, intelligent and reliable software systems. Custom software, applied AI, secure APIs and cloud infrastructure.",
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
  return <html lang="en"><body className={`${inter.variable} ${spaceGrotesk.variable}`}>{children}</body></html>;
}
