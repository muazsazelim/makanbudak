import type { Metadata } from "next";
import { site } from "@/content";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
