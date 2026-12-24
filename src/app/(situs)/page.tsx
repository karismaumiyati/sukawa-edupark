import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/beranda/Hero";
import { KartuArtikel } from "@/components/berita/KartuArtikel";
import { Gambar } from "@/components/ilustrasi/Gambar";
import { Bercak, Bukit, Rumput } from "@/components/ilustrasi/Hiasan";
import { BarisInfo } from "@/components/ui/BarisInfo";
import { KartuSatwa } from "@/components/satwa/KartuSatwa";
import { Carousel } from "@/components/ui/Carousel";
import { ataumenunggu, Contoh } from "@/components/ui/Contoh";
import { JsonLd } from "@/components/ui/DaftarTanya";
import { PetaGoogle } from "@/components/ui/PetaGoogle";
import { artikel } from "@/data/artikel";
import type { NamaFoto } from "@/data/foto";
import { harga } from "@/data/harga";
import { kegiatan } from "@/data/kegiatan";
import { kontak } from "@/data/kontak";
import { mitra } from "@/data/penghargaan";
import { produk } from "@/data/produk";
import { satwa } from "@/data/satwa";
import { rupiah } from "@/lib/format";
import { buatMeta, urlSitus } from "@/lib/situs";

const deskripsi = "Ajak keluarga dan murid mengenal kambing etawa, belajar tentang pemerahan susu, dan menelusuri cerita es krim Sukawa di Kaliangkrik, Magelang.";
const judul = "Sukawa Edupark – Wisata Edukasi Kambing Etawa di Magelang";
export const metadata: Metadata = { ...buatMeta(judul, deskripsi, "/"), title: { absolute: judul } };

const galeri: NamaFoto[] = ["pejantan-di-lereng", "bermain", "mencicipi-es-krim", "mata-etawa", "anak-beristirahat", "membawa-pakan"];

export default function Beranda() {
  return (
    <>
      <Hero />
      <section className="py-16 md:py-22">
        <div className="wadah grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-[480px]">
            <Gambar jenis="gerbang" foto="jalan-masuk" alt="Ilustrasi gerbang Sukawa di lereng Gunung Sumbing" className="organik-1 absolute top-0 left-0 size-[64%]" />
            <Gambar jenis="eskrim" foto="es-krim-kerucut" alt="Ilustrasi es krim susu kambing" className="organik-2 absolute top-[16%] right-0 size-[42%] border-[6px] border-putih" />
            <Gambar jenis="keluarga" foto="induk-dan-anak" alt="Ilustrasi induk dan anak kambing" className="organik-3 absolute right-[8%] bottom-0 h-[46%] w-[66%] border-[6px] border-putih" />
          </div>
          <div className="flex flex-col items-start gap-4">
            <h2>Berawal dari es krim susu kambing</h2>
            <p>Nama Sukawa merupakan singkatan dari Susu Kambing Etawa. Di Desa Kebonlegi, Sukawa mempertemukan peternak, keluarga, dan pelajar untuk mengenal asal pangan serta pekerjaan di balik setiap olahan susu.</p>
            <p>Es krimnya meraih Juara I Krenova Kabupaten Magelang 2025. Sejak 7 Februari 2026, keluarga bisa datang dan belajar langsung di Sukawa Edupark.</p>
            <Link href="/berita/es-krim-sukawa-juara-krenova" className="tautan py-2">Baca cerita Sukawa</Link>
          </div>
        </div>
      </section>

      <Bukit atas="#ffffff" isi="#f9c6d3" garis="#cfdffd" />
      <section className="relative overflow-hidden bg-pink pt-8 pb-14">
        <Bercak warna="#fbdbe3" className="top-0 -right-20 w-96" />
        <div className="wadah relative">
          <h2 className="max-w-xl">Apa yang dimakan kambing hari ini?</h2>
          <p className="mt-2 max-w-xl">Cari jawabannya di kandang. Kegiatan mengikuti jadwal peternak dan kondisi hewan.</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {kegiatan.filter((k) => k.diBeranda).map((k) => (
              <li key={k.judul} className="kartu-angkat relative overflow-hidden rounded-[2rem] bg-putih">
                <Gambar jenis={k.gambar} foto={k.foto} alt="" className="aspect-[4/3]" />
                <div className="p-5 pb-6"><h3><Link href={k.tautan} className="after:absolute after:inset-0 hover:underline">{k.judul}</Link></h3><p className="mt-2">{k.teks}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"><Link href="/booking" className="tombol tombol-utama">Pesan Tiket</Link><p><strong>{rupiah(harga.tiketPerOrang)} per orang</strong>{!harga.terkonfirmasi && " (harga contoh)"}</p></div>
        </div>
      </section>
      <Rumput atas="#f9c6d3" isi="#ffffff" />

      <section className="pt-10 pb-16">
        <div className="wadah">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2"><h2>Kenalan dengan penghuni kandang</h2><Link href="/satwa" className="tautan py-2">Lihat semua satwa</Link></div>
          <Carousel label="Satwa pilihan">{satwa.map((s) => <KartuSatwa key={s.slug} s={s} />)}</Carousel>
        </div>
      </section>

      <Bukit atas="#ffffff" isi="#fff1f4" garis="#f9c6d3" />
      <section className="bg-pink-pucat pt-8 pb-16">
        <div className="wadah grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <div className="flex flex-col gap-4"><h2>Satu bahan, beragam olahan</h2><p>Lewat es krim, keluarga dapat mengenal susu kambing etawa sekaligus bertanya tentang asal bahan dan cara pengolahannya.</p><p>Di kawasan Edupark terdapat gerai produk olahan dan restoran. Tanyakan pilihan menu dan ketersediaan produk pada hari kunjungan.</p><p>{kontak.gerai} Lokasinya berbeda dengan Edupark.</p></div>
          <ul className="flex flex-col gap-4">
            {produk.map((p, i) => (
              <li key={p.nama} className="flex items-center gap-4 rounded-[2rem] bg-putih p-3 pr-5 md:gap-6">
                <Gambar jenis={p.gambar} foto={p.foto} alt="" className={`${["organik-1", "organik-2", "organik-3"][i % 3]} aspect-square w-28 shrink-0 md:w-36`} />
                <div className="min-w-0"><h3>{p.nama}</h3><p className="mt-1">{p.teks}</p><p className="mt-2 font-extrabold">{p.harga ? rupiah(p.harga) : <Contoh>Harga menunggu konfirmasi</Contoh>}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="wadah">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-2"><h2>Kabar dari lereng Sumbing</h2><Link href="/berita" className="tautan py-2">Lihat semua berita</Link></div>
          <ul className="grid gap-6 md:grid-cols-2">{artikel.slice(0, 4).map((a) => <li key={a.slug}><KartuArtikel a={a} /></li>)}</ul>
        </div>
      </section>

      <Bukit atas="#ffffff" isi="#1e3a8a" garis="#f9c6d3" />
      <section className="bg-biru-tua pt-6 pb-14 text-putih">
        <div className="wadah">
          <h2>Ikuti Sukawa di Instagram</h2>
          <p className="mt-2 mb-7">{kontak.instagram ? <a className="font-bold underline" href={`https://www.instagram.com/${kontak.instagram}`}>@{kontak.instagram}</a> : <Contoh>Nama akun menunggu konfirmasi, gambar di bawah adalah contoh</Contoh>}</p>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">{galeri.map((g, i) => <li key={g}><Gambar jenis="etawa" foto={g} alt="" sizes="(max-width: 768px) 50vw, 380px" className={`${["organik-3", "rounded-[2rem]", "organik-2", "rounded-[2rem]", "organik-1", "organik-3"][i]} aspect-square md:aspect-[4/3]`} /></li>)}</ul>
        </div>
      </section>
      <Rumput atas="#1e3a8a" isi="#ffffff" />

      <section className="pt-10 pb-16">
        <div className="wadah">
          <h2>Didukung oleh</h2>
          <ul className="mt-5">{mitra.map((m) => <li key={m.nama} className="rounded-[2rem] bg-biru-pucat p-6 md:flex md:items-center md:justify-between md:gap-8"><div><h3>{m.nama}</h3><p className="mt-1 max-w-2xl">{m.peran}</p></div><Link href={m.tautan} className="tautan mt-2 inline-block shrink-0 py-2">Baca kerja samanya</Link></li>)}</ul>
          <div className="mt-16 grid items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-14">
            <PetaGoogle />
            <div><h2>Datang ke Kebonlegi</h2>
              <dl className="mt-5 flex flex-col gap-4 [&_dt]:font-extrabold">
                <BarisInfo ikon="pin" judul="Alamat">{kontak.alamat}</BarisInfo>
                <BarisInfo ikon="jam" judul="Jam buka" pink>{ataumenunggu(kontak.jamBuka)}</BarisInfo>
                <BarisInfo ikon="telepon" judul="Telepon dan WhatsApp">{kontak.whatsapp ? <a className="tautan" href={`https://wa.me/${kontak.whatsapp}`}>+{kontak.whatsapp}</a> : ataumenunggu(kontak.telepon)}</BarisInfo>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "LocalBusiness", name: kontak.nama, description: deskripsi, url: urlSitus, image: `${urlSitus}/opengraph-image`, hasMap: kontak.peta,
        address: { "@type": "PostalAddress", streetAddress: kontak.alamatTerurai.jalan, addressLocality: kontak.alamatTerurai.kabupaten, addressRegion: kontak.alamatTerurai.provinsi, addressCountry: "ID" },
        ...(kontak.whatsapp && { telephone: `+${kontak.whatsapp}` }), ...(kontak.email && { email: kontak.email }),
      }} />
    </>
  );
}
