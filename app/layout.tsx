import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OBANDA Resort & Restaurant | Kakamega, Kenya",
  description:
    "A family-run escape near Kakamega Forest. Discover restful rooms, Kenyan dining and warm spaces for celebrations.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "OBANDA Resort & Restaurant",
    description: "Where the Forest Meets Good Food.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}