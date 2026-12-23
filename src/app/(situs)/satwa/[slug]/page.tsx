import Link from "next/link";
import { notFound } from "next/navigation";
import { Galeri } from "@/components/satwa/Galeri";
import { KartuSatwa } from "@/components/satwa/KartuSatwa";
import { ataumenunggu } from "@/components/ui/Contoh";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { titikPeta } from "@/data/peta";
import { aturanAman, satwa } from "@/data/satwa";
import { buatMeta } from "@/lib/situs";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => satwa.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = satwa.find((x) => x.slug === slug);
  return s ? buatMeta(s.nama, `${s.ringkas} Baca fakta, aturan aman, dan cara menemuinya di Sukawa Edupark.`, `/satwa/${s.slug}`) : {};
}

export default async function Halaman({ params }: Props) {
  const { slug } = await params;
  const s = satwa.find((x) => x.slug === slug);
  if (!s) notFound();
  const titik = titikPeta.find((t) => t.id === s.titikPeta)!;
  const fakta: [string, React.ReactNode][] = [["Asal", ataumenunggu(s.asal)], ["Makanan", ataumenunggu(s.makanan)], ["Ciri khas", ataumenunggu(s.ciriKhas)], ["Usia hidup", ataumenunggu(s.usiaHidup)], ["Jumlah di Sukawa", s.jumlah ? `${s.jumlah} ekor` : ataumenunggu(null)]];
  return (
    <>
      <KepalaHalaman judul={s.nama} teks={s.deskripsi} gambar={s.gambar} foto={s.foto} alt={`${s.foto ? "Foto" : "Ilustrasi"} ${s.nama.toLowerCase()} di Sukawa Edupark`}>
        <Link href="/booking" className="tombol tombol-utama">Pesan Tiket</Link>
      </KepalaHalaman>
      <section className="wadah grid gap-8 py-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2>Fakta singkat</h2>
          <dl className="mt-4">{fakta.map(([k, v]) => <div key={k} className="grid gap-x-4 border-b-2 border-biru-pucat py-3 sm:grid-cols-[11rem_1fr]"><dt className="font-extrabold">{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="organik-3 mt-6 bg-pink px-8 py-7"><strong className="font-judul block text-xl">Coba amati di kandang</strong>{s.amati}</p>
        </div>
        <div className="flex flex-col gap-8">
          <div><h2>Jadwal interaksi</h2><p className="mt-3">{ataumenunggu(s.jadwal)}</p><p className="mt-2">Sesi mengikuti jadwal peternak, kondisi hewan, dan arahan petugas.</p></div>
          <div><h2>Aturan aman</h2><ul className="mt-3 list-disc space-y-1.5 pl-5">{aturanAman.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div><h2>Lokasi di peta</h2><p className="mt-3">{titik.nama}. {titik.teks}</p><Link href={`/peta?titik=${titik.id}`} className="tautan mt-1 inline-block py-2">Lihat {titik.nama.toLowerCase()} di peta</Link></div>
        </div>
      </section>
      <section className="wadah py-10"><h2 className="mb-1">Galeri</h2><p className="mb-6">Gambar masih berupa ilustrasi sampai foto asli tersedia.</p><Galeri isi={s.galeri} /></section>
      <section className="wadah pt-10 pb-14"><h2 className="mb-6">Satwa lainnya</h2><ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{satwa.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><KartuSatwa s={x} /></li>)}</ul></section>
    </>
  );
}
