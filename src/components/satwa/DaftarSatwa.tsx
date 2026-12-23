"use client";
import { useState } from "react";
import { satwa } from "@/data/satwa";
import { Ikon } from "@/components/ilustrasi/Ikon";
import { Saring } from "@/components/ui/Saring";
import { KartuSatwa } from "./KartuSatwa";

export function DaftarSatwa() {
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const kata = cari.trim().toLowerCase();
  const hasil = satwa.filter((s) => (kategori === "Semua" || s.kategori === kategori) && `${s.nama} ${s.ringkas}`.toLowerCase().includes(kata));
  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full max-w-md">
          <label htmlFor="cari-satwa" className="mb-1.5 block font-extrabold">Cari satwa</label>
          <div className="relative"><Ikon nama="cari" className="absolute top-3.5 left-4 size-5.5" /><input id="cari-satwa" type="search" value={cari} onChange={(e) => setCari(e.target.value)} className="isian pl-12" /></div>
        </div>
        <Saring label="Kelompok satwa" pilihan={["Semua", "Dewasa", "Anak"]} nilai={kategori} ubah={setKategori} />
      </div>
      <p role="status" className="mt-5 mb-6 font-bold">{hasil.length ? `${hasil.length} satwa ditampilkan` : "Satwa tidak ditemukan. Coba kata lain atau pilih Semua."}</p>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{hasil.map((s) => <li key={s.slug}><KartuSatwa s={s} tingkat="h2" /></li>)}</ul>
    </>
  );
}
