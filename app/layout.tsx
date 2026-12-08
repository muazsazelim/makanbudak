import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content";
import "./globals.css";

// Heading font, self-hosted. Licence: fonts/BricolageGrotesque-LICENSE.txt
const heading = localFont({ src: "./fonts/heading.woff2", weight: "200 800", variable: "--font-heading" });

export const metadata: Metadata = {
  metadataBase: new URL("https://makanbudak.my"),
  title: site.name,
  description: site.description,
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: site.name,
    description: site.description,
    images: ["/logo.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={heading.variable}>
      <body>{children}</body>
    </html>
  );
}
