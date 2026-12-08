import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { StorefrontProvider } from "./context/StorefrontContext";
import BagDrawer from "./components/BagDrawer";
import QueryProvider from "./components/QueryProvider";
import WhatsAppFloat from "./components/WhatsappFloat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: "--font-serif",
})
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "ROYAL MAISON | Haute Parfumerie & Artisanal Ouds",
    template: "%s | ROYAL MAISON",
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  description: "Discover Royal Maison — an international luxury niche perfume house crafting small-batch Extraits de Parfum, aged Cambodian & Indian ouds, pure attars, and rare oriental fragrances.",
  keywords: [
    "Royal Maison",
    "luxury perfume",
    "niche fragrances",
    "royal oud",
    "extrait de parfum",
    "pure attar",
    "haute parfumerie",
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1A1A1A] font-sans">
        <QueryProvider>
          <StorefrontProvider>
            <Navbar />
            {children}
            <BagDrawer />
            <WhatsAppFloat />
            <Footer />
          </StorefrontProvider>
        </QueryProvider>
      </body>
    </html >
  );
}
