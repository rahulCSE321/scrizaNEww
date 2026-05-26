import { Figtree, Martel, Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

/* ================= FONTS ================= */

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const martel = Martel({
  subsets: ["latin"],
  variable: "--font-martel",
  weight: ["400", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ================= METADATA ================= */

export const metadata = {
  title: "Scriza Private Limited - Innovative Software Solutions",
  description:
    "We provide cutting-edge software development services to help businesses stay ahead in today’s fast-paced digital world.",
  keywords:
    "software development, mobile app development, custom software, fintech development, travel software",
  authors: [{ name: "Scriza Private Limited" }],
  robots: "index, follow",
  openGraph: {
    title: "Scriza Private Limited - Innovative Software Solutions",
    description:
      "We provide cutting-edge software development services to help businesses stay ahead in today’s fast-paced digital world.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/Icon (1).png",
  },
};

import MobileStickyNav from "@/components/MobileStickyNav";
import ChatWidget from "@/components/ChatWidget";

/* ================= ROOT LAYOUT ================= */

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${figtree.variable} ${martel.variable} ${inter.variable} antialiased overflow-x-clip`}
      >
        {children}
        <MobileStickyNav />
        <ChatWidget />

        {/* Google Ads Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-11161889814"
          strategy="afterInteractive"
        />

        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11161889814');
          `}
        </Script>
      </body>
    </html>
  );
}
