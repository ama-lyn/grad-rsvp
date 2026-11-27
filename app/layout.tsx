import type { Metadata, Viewport } from "next";
import "@fontsource/italiana/400.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import { config } from "@/lib/config";
import { eventDate } from "@/lib/event";
import "./globals.css";

const title = `${config.name}’s Graduation · ${eventDate.month} ${eventDate.year}`;
const description = `Open your invitation to ${config.name}’s graduation celebration at ${config.venue.name}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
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
