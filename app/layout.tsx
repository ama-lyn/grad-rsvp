import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import { config } from "@/lib/config";
import { eventDate } from "@/lib/event";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = `${config.name}’s Graduation · ${eventDate.month} ${eventDate.year}`;
const description = `Open your invitation to ${config.name}’s graduation celebration at ${config.venue.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title,
  description,
  // The preview picture comes from app/og/route.tsx, drawn from lib/config.ts
  openGraph: { title, description, type: "website", images: [{ url: "/og", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf7ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}