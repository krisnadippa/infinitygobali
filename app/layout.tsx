import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Infinity Go Bali | Tour, Villa, Transportation & Pocket WiFi",
  description:
    "Infinity Go adalah mitra perjalanan terpercaya di Bali. Kami menyediakan layanan Tour Organizer, Villa & Hotel Reservation, Transportation, dan Pocket WiFi untuk pengalaman wisata Bali terbaik Anda.",
  keywords: [
    "travel bali",
    "tour organizer bali",
    "villa bali",
    "transportation bali",
    "pocket wifi bali",
    "infinity go bali",
  ],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Infinity Go Bali | Premium Travel Partner",
    description: "Discover the beauty of Bali with Infinity Go. Tour packages, villa bookings, and transportation services.",
    siteName: "Infinity Go Bali",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinity Go Bali",
    description: "Your premium travel partner in Bali.",
  },
};

import { LanguageProvider } from "./context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

