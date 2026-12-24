import Link from "next/link";
import { Gambar } from "@/components/ilustrasi/Gambar";
import { KerangkaSitus } from "@/components/layout/KerangkaSitus";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <KerangkaSitus><section className="wadah flex flex-col items-center gap-5 py-14 text-center">
      <Gambar jenis="anak" foto="anak-beristirahat" alt="Ilustrasi anak kambing" className="organik-1 aspect-square w-60" />
      <h1>Halaman ini tidak ada</h1>
      <p>Alamatnya mungkin salah ketik atau sudah dipindahkan.</p>
      <Link href="/" className="tombol tombol-utama">Ke beranda</Link>
    </section></KerangkaSitus>
  );
}
