import type { Metadata } from "next";
import { Nunito, Inter } from "next/font/google";
import { Header, Footer } from "@/components/layout";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mirakan — Kids Costume & Clothing Rentals",
    template: "%s | Mirakan",
  },
  description:
    "Rent adorable costumes and outfits for your kids. Traditional wear, fancy dress, festive outfits & more. Easy sizing, doorstep delivery, hassle-free returns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${inter.variable} font-body antialiased bg-off-white text-text`}
      >
        <CartProvider>
          <ToastProvider>
            <Header />
            <main className="min-h-[calc(100vh-4rem)]">{children}</main>
            <Footer />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
