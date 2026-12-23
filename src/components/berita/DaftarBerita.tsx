"use client";
import { useRef, useState } from "react";
import type { Artikel } from "@/data/artikel";
import { Ikon } from "@/components/ilustrasi/Ikon";
import { Saring } from "@/components/ui/Saring";
import { KartuArtikel } from "./KartuArtikel";

const PER_HALAMAN = 6;

export function DaftarBerita({ artikel }: { artikel: Artikel[] }) {
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [hal, setHal] = useState(1);
  const atas = useRef<HTMLParagraphElement>(null);
  const kata = cari.trim().toLowerCase();
  const cocok = artikel.filter((a) => (kategori === "Semua" || a.kategori === kategori) && `${a.judul} ${a.cuplikan}`.toLowerCase().includes(kata));
  const jumlah = Math.max(1, Math.ceil(cocok.length / PER_HALAMAN));
  const buka = (n: number) => { setHal(n); atas.current?.focus(); };
  const angka = "grid size-12 place-items-center rounded-full bg-biru-pucat font-extrabold hover:bg-pink-pucat aria-[current]:bg-biru-tua aria-[current]:text-putih disabled:opacity-45";
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="w-full max-w-md">
          <label htmlFor="cari-berita" className="mb-1.5 block font-extrabold">Cari berita</label>
          <div className="relative"><Ikon nama="cari" className="absolute top-3.5 left-4 size-5.5" /><input id="cari-berita" type="search" value={cari} onChange={(e) => { setCari(e.target.value); setHal(1); }} className="isian pl-12" /></div>
        </div>
        <Saring label="Kategori berita" pilihan={["Semua", ...new Set(artikel.map((a) => a.kategori))]} nilai={kategori} ubah={(k) => { setKategori(k); setHal(1); }} />
      </div>
      <p ref={atas} tabIndex={-1} role="status" className="mt-5 mb-6 font-bold outline-none">{cocok.length ? `${cocok.length} berita, halaman ${hal} dari ${jumlah}` : "Berita tidak ditemukan. Coba kata lain atau pilih Semua."}</p>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{cocok.slice((hal - 1) * PER_HALAMAN, hal * PER_HALAMAN).map((a) => <li key={a.slug}><KartuArtikel a={a} tingkat="h2" /></li>)}</ul>
      {jumlah > 1 && (
        <nav aria-label="Halaman berita" className="mt-10 flex justify-center gap-2">
          <button type="button" aria-label="Halaman sebelumnya" disabled={hal === 1} onClick={() => buka(hal - 1)} className={angka}><Ikon nama="kiri" /></button>
          {Array.from({ length: jumlah }, (_, i) => <button key={i} type="button" aria-label={`Halaman ${i + 1}`} aria-current={hal === i + 1 ? "page" : undefined} onClick={() => buka(i + 1)} className={angka}>{i + 1}</button>)}
          <button type="button" aria-label="Halaman berikutnya" disabled={hal === jumlah} onClick={() => buka(hal + 1)} className={angka}><Ikon nama="kanan" /></button>
        </nav>
      )}
    </>
  );
}
