"use client";
import { useState } from "react";
import { kontak } from "@/data/kontak";

/** Peta Google baru dimuat setelah diminta, supaya halaman tetap ringan. */
export function PetaGoogle() {
  const [buka, setBuka] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-biru-pucat md:aspect-[16/10] lg:max-h-[440px]">
      {buka ? (
        <iframe src={kontak.petaSematan} title="Peta lokasi Sukawa Edupark" className="absolute inset-0 size-full border-0" />
      ) : (
        <>
          <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true"><path d="M0 0h640v400H0z" fill="#dbe7fe" /><path d="M-20 310C120 250 200 330 330 250S520 90 680 110" fill="none" stroke="#fff" strokeWidth="22" /><path d="M170-20c30 120-20 190 60 300s60 90 70 140M460-10c-20 80 40 120 20 170" fill="none" stroke="#fff" strokeWidth="11" /><path d="M420 330c60-50 160-40 240 10v80H400z" fill="#f9c6d3" /></svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
            <button type="button" onClick={() => setBuka(true)} className="tombol tombol-utama">Tampilkan peta</button>
            <a href={kontak.peta} target="_blank" rel="noopener" className="rounded-full bg-putih px-4 py-2.5 font-bold text-biru-tua underline">Buka di Google Maps</a>
          </div>
        </>
      )}
    </div>
  );
}
