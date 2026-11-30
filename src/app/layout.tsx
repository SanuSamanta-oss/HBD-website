import type { Metadata, Viewport } from "next";
import { Nunito, Playfair_Display, Caveat } from "next/font/google";
import { BIRTHDAY_CONTENT } from "@/config/birthday-content";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: BIRTHDAY_CONTENT.pageTitle,
  description: BIRTHDAY_CONTENT.pageDescription,
  icons: {
    icon: "/images/logo-24.jpg",
    apple: "/images/logo-24.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF5F8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-pink-200 selection:text-rose-900">
        {children}
      </body>
    </html>
  );
}
