import { FormKontak } from "@/components/kontak/FormKontak";
import { ataumenunggu } from "@/components/ui/Contoh";
import { DaftarTanya } from "@/components/ui/DaftarTanya";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { PetaGoogle } from "@/components/ui/PetaGoogle";
import { BarisInfo } from "@/components/ui/BarisInfo";
import { faqKunjungan } from "@/data/faq";
import { kontak } from "@/data/kontak";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Kontak dan Lokasi", "Alamat Sukawa Edupark di Kebonlegi, Kaliangkrik, Magelang, beserta formulir pesan untuk keluarga, sekolah, dan rombongan.", "/kontak");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Sapa kami dulu, yuk" judul="Kontak" teks="Ada pertanyaan tentang kunjungan, kegiatan sekolah, atau kerja sama belajar? Tulis pesan atau cek lokasinya di sini." gambar="gerbang" foto="jalan-masuk" alt="Ilustrasi gerbang Sukawa di lereng Gunung Sumbing" />
      <section className="wadah grid gap-12 py-10 lg:grid-cols-2 lg:gap-16">
        <FormKontak />
        <div className="flex flex-col gap-6">
          <PetaGoogle />
          <dl className="flex flex-col gap-4 [&_dt]:font-extrabold">
            <BarisInfo ikon="pin" judul="Alamat Edupark">{kontak.alamat}</BarisInfo>
            <BarisInfo ikon="jam" judul="Jam buka" pink>{ataumenunggu(kontak.jamBuka)}</BarisInfo>
            <BarisInfo ikon="telepon" judul="WhatsApp">{kontak.whatsapp ? <a className="tautan" href={`https://wa.me/${kontak.whatsapp}`}>+{kontak.whatsapp}</a> : ataumenunggu(null)}</BarisInfo>
          </dl>
          <p className="rounded-3xl bg-pink p-5"><strong>Gerai es krim ada di lokasi lain.</strong> {kontak.gerai}</p>
        </div>
      </section>
      <section className="wadah pt-6 pb-14"><div className="max-w-[700px]"><h2 className="mb-5">Pertanyaan umum</h2><DaftarTanya isi={faqKunjungan} /></div></section>
    </>
  );
}
