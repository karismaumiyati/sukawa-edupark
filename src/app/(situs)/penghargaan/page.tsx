import Link from "next/link";
import { Gambar } from "@/components/ilustrasi/Gambar";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { penghargaan } from "@/data/penghargaan";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Penghargaan", "Penghargaan yang diterima Sukawa, termasuk Juara I Krenova Kabupaten Magelang 2025 untuk inovasi es krim susu kambing etawa.", "/penghargaan");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Dari es krim jadi juara" judul="Penghargaan" teks="Pengakuan untuk inovasi yang mengenalkan susu kambing etawa kepada lebih banyak orang." gambar="piala" foto="penghargaan" alt="Ilustrasi piala" />
      <section className="wadah pt-10 pb-14">
        {penghargaan.length ? (
          <ul className="flex flex-col gap-6">{penghargaan.map((p) => (
            <li key={p.nama + p.tahun} className="grid items-center gap-6 rounded-[2.25rem] bg-biru-pucat p-6 md:grid-cols-[220px_1fr] md:p-8">
              <Gambar jenis="eskrim" foto="penghargaan" alt="" className="organik-1 aspect-square w-full max-w-[220px]" />
              <div><h2>{p.nama}</h2><p className="mt-2">{p.rincian}</p><dl className="mt-4 flex flex-wrap gap-x-10 gap-y-2 [&_dt]:font-extrabold"><div><dt>Pemberi</dt><dd>{p.pemberi}</dd></div><div><dt>Tahun</dt><dd>{p.tahun}</dd></div></dl><Link href="/berita/es-krim-sukawa-juara-krenova" className="tautan mt-3 inline-block py-2">Baca ceritanya</Link></div>
            </li>
          ))}</ul>
        ) : <p className="font-judul text-3xl font-bold">Segera hadir</p>}
      </section>
    </>
  );
}
