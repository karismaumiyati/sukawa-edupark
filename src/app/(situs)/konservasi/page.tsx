import Link from "next/link";
import { KartuArtikel } from "@/components/berita/KartuArtikel";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { artikel } from "@/data/artikel";
import { bahanBelajar } from "@/data/kegiatan";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Konservasi & Edukasi", "Pelajari perawatan kambing, pakan hijauan, pengolahan kotoran menjadi pupuk, dan hubungan kandang dengan kebun di Sukawa.", "/konservasi");

const siklus = ["Peternak menyiapkan hijauan sebagai pakan kambing.", "Kotoran ternak dikumpulkan dan diolah menjadi pupuk.", "Pupuk dimanfaatkan untuk menanam hijauan.", "Hijauan yang dipanen kembali menjadi pakan ternak."];

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Kandang dan kebun, satu tim" judul="Konservasi & Edukasi" teks="Kambing makan hijauan dari kebun. Kotorannya diolah menjadi pupuk untuk menumbuhkan hijauan berikutnya. Di sini anak belajar melihat hubungan keduanya." gambar="kebun" foto="kebun-hijauan" alt="Ilustrasi kebun hijauan pakan kambing" />
      <section className="wadah py-10">
        <h2>Dari kebun, ke kandang, lalu kembali</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{siklus.map((t, i) => <li key={t} className={`rounded-[2rem] p-6 ${i % 2 ? "bg-pink" : "bg-biru-pucat"}`}><span className="font-judul text-4xl leading-none font-extrabold">{i + 1}</span><p className="mt-2">{t}</p></li>)}</ol>
      </section>
      <section className="wadah py-10"><h2 className="mb-6">Baca lebih dalam</h2><ul className="grid gap-6 md:grid-cols-2">{artikel.filter((a) => a.konservasi).map((a) => <li key={a.slug}><KartuArtikel a={a} /></li>)}</ul></section>
      <section className="wadah pt-10 pb-14">
        <h2>Bahan belajar untuk guru</h2>
        <dl className="mt-4">{bahanBelajar.map((b) => <div key={b.jenjang} className="grid gap-x-6 border-b-2 border-pink py-4 md:grid-cols-[16rem_1fr]"><dt className="font-extrabold">{b.jenjang}</dt><dd>{b.teks}</dd></div>)}</dl>
        <Link href="/berita/menyiapkan-kunjungan-sekolah" className="tombol tombol-pink mt-7">Siapkan kunjungan sekolah</Link>
      </section>
    </>
  );
}
