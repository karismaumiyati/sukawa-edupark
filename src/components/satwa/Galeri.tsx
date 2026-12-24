"use client";
import { useRef, useState } from "react";
import { Gambar } from "@/components/ilustrasi/Gambar";
import { Ikon } from "@/components/ilustrasi/Ikon";
import type { Satwa } from "@/data/satwa";

export function Galeri({ isi }: { isi: Satwa["galeri"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const pindah = (n: number) => setI((v) => (v + n + isi.length) % isi.length);
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {isi.map((g, n) => (
          <li key={n}><button type="button" aria-label={`Perbesar gambar: ${g.teks}`} onClick={() => { setI(n); dialog.current?.showModal(); }} className="kartu-angkat block w-full rounded-[1.75rem]"><Gambar jenis={g.gambar} foto={g.foto} alt="" sizes="(max-width: 768px) 50vw, 380px" className="aspect-[4/3] rounded-[1.75rem]" /></button></li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="Galeri gambar" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") pindah(1); if (e.key === "ArrowLeft") pindah(-1); }}
        className="m-auto w-[min(920px,94vw)] rounded-[2rem] bg-putih p-0 text-biru-tua backdrop:bg-[rgb(15_29_69/.8)]">
        <div className="p-3 md:p-4">
          <Gambar jenis={isi[i].gambar} foto={isi[i].foto} sizes="(max-width: 980px) 94vw, 900px" alt={`Ilustrasi: ${isi[i].teks}`} className="aspect-[4/3] max-h-[68dvh] w-full rounded-3xl" />
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3">
            <p aria-live="polite" className="font-bold">{isi[i].teks} ({i + 1} dari {isi.length})</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => pindah(-1)} aria-label="Gambar sebelumnya" className="grid size-12 place-items-center rounded-full bg-pink"><Ikon nama="kiri" /></button>
              <button type="button" onClick={() => pindah(1)} aria-label="Gambar berikutnya" className="grid size-12 place-items-center rounded-full bg-pink"><Ikon nama="kanan" /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Tutup galeri" className="grid size-12 place-items-center rounded-full bg-biru-pucat"><Ikon nama="tutup" /></button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
