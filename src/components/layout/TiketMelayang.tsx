"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ikon } from "@/components/ilustrasi/Ikon";

/** Desktop lebar: tiket tegak di tepi kanan, di luar lebar konten. HP dan tablet: tombol di bawah layar. */
export function TiketMelayang() {
  const path = usePathname();
  if (path === "/booking" || path.startsWith("/tiket/")) return null;
  return (
    <>
      <nav aria-label="Pesan tiket cepat" className="hidden tiket:block"><Link href="/booking" className="tanpa-cetak fixed right-0 bottom-8 z-30 hidden w-13 flex-col items-center gap-2 rounded-l-3xl border-2 border-r-0 border-putih bg-biru py-5 font-extrabold text-putih hover:bg-biru-gelap tiket:flex">
        <Ikon nama="tiket" /><span className="[writing-mode:vertical-rl]">Pesan Tiket</span>
      </Link></nav>
      <nav aria-label="Pesan tiket cepat" className="tanpa-cetak sticky bottom-0 z-30 bg-putih px-4 pt-2.5 pb-[calc(.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(30_58_138/.12)] lg:hidden">
        <Link href="/booking" className="tombol tombol-utama mx-auto flex max-w-md"><Ikon nama="tiket" />Pesan Tiket</Link>
      </nav>
    </>
  );
}
