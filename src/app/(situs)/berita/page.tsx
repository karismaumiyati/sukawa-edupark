import { DaftarBerita } from "@/components/berita/DaftarBerita";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { artikel } from "@/data/artikel";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Berita Sukawa", "Kabar Sukawa Edupark, cerita kandang dan kebun, serta panduan menyiapkan kunjungan sekolah.", "/berita");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Ada kabar apa di lereng?" judul="Berita" teks="Kabar Sukawa, cerita dari kandang dan kebun, serta bacaan sebelum berkunjung." gambar="gerbang" foto="jalan-masuk" alt="Ilustrasi gerbang Sukawa" />
      <section className="wadah pt-8 pb-14"><DaftarBerita artikel={artikel} /></section>
    </>
  );
}
