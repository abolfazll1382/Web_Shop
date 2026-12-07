import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";

// Three type roles, used deliberately rather than decoratively:
//  - Inter (body/UI): the workhorse - stays legible in dense product grids.
//  - Space Grotesk (display): headlines and the wordmark.
//  - IBM Plex Mono (numerics): prices, ratings, SKUs, spec values - the
//    detail that ties the whole "read the spec sheet" concept together.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata = {
  metadataBase: new URL("https://caliber.example.com"),
  title: {
    default: "Caliber | Precision Retail for PC Games, Hardware, Sports & Appliances",
    template: "%s | Caliber",
  },
  description:
    "Caliber is a dark-theme, multi-category storefront for PC games, PC hardware, sports equipment, and home appliances - built with Next.js App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-void font-sans text-paper">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
