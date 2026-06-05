// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { playfair, dmSans } from "./fonts"; // Import from fonts file

export const metadata: Metadata = {
  title: "Best Skincare Store in Kamalia | Face Wash, Serums & Beauty Products",
  description: "Buy premium skincare products in Kamalia including face wash, serums, moisturizers, beauty creams and more. Fast delivery, quality products and affordable prices.",
  keywords: [
    "skincare store Kamalia",
    "face wash Kamalia",
    "serum Kamalia",
    "beauty products Kamalia",
    "moisturizer Kamalia",
    "online cosmetics Kamalia",
    "beauty cream Kamalia",
    "skin care products Pakistan",
  ],
  openGraph: {
    title: "Best Skincare Store in Kamalia | Face Wash, Serums & Beauty Products",
    description: "Shop face wash, serums, moisturizers and beauty products online in Kamalia.",
    url: "https://kamaliabeautyhub.vercel.app",
    siteName: "kamaliabeautyhub",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/image6.png", // Remove 'public/' prefix
        width: 1200,
        height: 630,
        alt: "Skincare Products in Kamalia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Skincare Store in Kamalia | Face Wash, Serums & Beauty Products",
    description: "Buy face wash, serums, moisturizers and skincare products online in Kamalia.",
    images: ["/images/image6.png"], // Remove 'public/' prefix
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="flex flex-col min-h-full">{children}</body>
    </html>
  );
}