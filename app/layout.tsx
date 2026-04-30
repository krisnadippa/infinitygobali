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
  openGraph: {
    title: "Infinity Go Bali",
    description: "Your premium travel partner in Bali.",
    type: "website",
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

