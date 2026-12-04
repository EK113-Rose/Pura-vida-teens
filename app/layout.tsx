import type { Metadata, Viewport } from "next";
import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";

// Our two fonts: Fraunces (soft, warm headings) and Figtree (friendly, easy-to-read text).
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", axes: ["SOFT", "opsz"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "PuraVidaTeens · Teen help for families in Ojochal",
  description:
    "Two teens from Ojochal, Costa Rica, helping families with babysitting, pet sitting, cleaning, cooking, tutoring and house sitting.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1B2E1F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
