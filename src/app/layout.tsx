import type { Metadata, Viewport } from "next";
import { Anton, Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

const description =
  "Roakfield Business Consultants — a boutique consulting practice for strategy, branding, content, go-to-market and performance marketing. From boardroom thinking to hands-on execution.";

export const metadata: Metadata = {
  metadataBase: new URL("https://roakfield.com"),
  title: "Roakfield Business Consultants — From boardroom thinking to hands-on execution",
  description,
  keywords: [
    "business consulting",
    "branding",
    "personal branding",
    "go-to-market strategy",
    "performance marketing",
    "content studio",
    "GEO",
    "Noida",
  ],
  openGraph: {
    title: "Roakfield Business Consultants",
    description,
    type: "website",
    images: ["/videos/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07060b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${fraunces.variable} ${manrope.variable}`}>
      <body>
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <Header />
        {children}
        <Footer />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
