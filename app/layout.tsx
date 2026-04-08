import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import CartDrawer from "@/components/ui/CartDrawer";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import { SearchOverlay } from "@/components/ui/SearchOverlay";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boutique | The Art of Timeless Design",
  description: "Minimalist E-commerce Boutique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col bg-white text-gray-900 pb-20 md:pb-0">
        <NavBar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <MobileBottomNav />
      </body>
    </html>
  );
}
