"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KambingTiket } from "@/components/ilustrasi/KambingTiket";
import { Ikon } from "@/components/ilustrasi/Ikon";

/** Desktop lebar: muka kambing dan kaleng susu di kanan bawah. HP dan tablet: tombol di bawah layar. */
export function TiketMelayang() {
  const path = usePathname();
  if (path === "/booking" || path.startsWith("/tiket/")) return null;
  return (
    <>
      <nav aria-label="Pesan tiket cepat" className="hidden tiket:block"><Link href="/booking" className="kt group tanpa-cetak fixed right-2 bottom-4 z-30 flex w-[clamp(6.5rem,9vw,8.75rem)] flex-col items-center rounded-3xl">
        <KambingTiket className="w-[88%] overflow-visible drop-shadow-[0_0_5px_#fff]" />
        <span className="relative -mt-3 w-full rounded-full border-2 border-putih bg-biru py-1.5 text-center text-base leading-tight font-extrabold whitespace-nowrap text-putih group-hover:bg-biru-gelap">Pesan Tiket</span>
      </Link></nav>
      <nav aria-label="Pesan tiket cepat" className="tanpa-cetak sticky bottom-0 z-30 bg-putih px-4 pt-2.5 pb-[calc(.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(30_58_138/.12)] lg:hidden">
        <Link href="/booking" className="tombol tombol-utama mx-auto flex max-w-md"><Ikon nama="tiket" />Pesan Tiket</Link>
      </nav>
    </>
  );
}
