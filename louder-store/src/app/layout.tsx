import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LOUDER — Heavyweight hoodies, cut oversized",
    template: "%s — LOUDER",
  },
  description:
    "480 GSM fleece hoodies and sweats cut oversized in small runs. Sizes XS–3XL, shipped from Los Angeles.",
  openGraph: {
    title: "LOUDER — Heavyweight hoodies, cut oversized",
    description:
      "480 GSM fleece hoodies and sweats cut oversized in small runs. Sizes XS–3XL, shipped from Los Angeles.",
    images: [{ url: "/images/hero-main.jpg", width: 1200, height: 1500 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${archivo.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-chalk"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
