import type { Metadata, Viewport } from "next";
import { Baloo_2, Caveat_Brush, Nunito_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { menu } from "@/components/layout/menu";
import { TiketMelayang } from "@/components/layout/TiketMelayang";
import { urlSitus } from "@/lib/situs";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-baloo", display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const caveat = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-caveat", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(urlSitus),
  title: { default: "Sukawa Edupark – Wisata Edukasi Kambing Etawa di Magelang", template: "%s | Sukawa Edupark" },
};
export const viewport: Viewport = { themeColor: "#eaf2ff" };

export default function TataLetak({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${baloo.variable} ${nunito.variable} ${caveat.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#isi" className="sr-only z-50 rounded-xl bg-putih p-4 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Langsung ke isi</a>
        <Header menu={menu} />
        <main id="isi" tabIndex={-1} className="outline-none">{children}</main>
        <Footer menu={menu} />
        <TiketMelayang />
      </body>
    </html>
  );
}
