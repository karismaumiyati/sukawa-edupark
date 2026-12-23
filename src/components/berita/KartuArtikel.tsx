import Link from "next/link";
import { Gambar } from "@/components/ilustrasi/Gambar";
import type { Artikel } from "@/data/artikel";
import { tanggalPanjang } from "@/lib/format";

export function KartuArtikel({ a, tingkat: Judul = "h3" }: { a: Artikel; tingkat?: "h2" | "h3" }) {
  return (
    <article className="kartu-angkat relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-putih shadow-[0_2px_0_#cfdffd,0_0_0_1.5px_#dbe7fe]">
      <Gambar jenis={a.gambar} foto={a.foto} alt="" className="aspect-[16/10]" />
      <div className="flex grow flex-col items-start gap-2 p-5">
        <p className="text-base"><time dateTime={a.tanggal}>{tanggalPanjang(a.tanggal)}</time>, {a.kategori}</p>
        <Judul className="text-[1.375rem]"><Link href={`/berita/${a.slug}`} className="after:absolute after:inset-0">{a.judul}</Link></Judul>
        <p>{a.cuplikan}</p>
        <span className="tautan mt-auto pt-1" aria-hidden="true">Baca selengkapnya</span>
      </div>
    </article>
  );
}
