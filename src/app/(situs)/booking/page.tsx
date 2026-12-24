import { FormBooking } from "@/components/booking/FormBooking";
import { DaftarTanya } from "@/components/ui/DaftarTanya";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { faqKunjungan } from "@/data/faq";
import { harga } from "@/data/harga";
import { rupiah } from "@/lib/format";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Pesan Tiket Kunjungan", "Pesan tiket Sukawa Edupark untuk keluarga, sekolah, atau rombongan. Pilih tanggal dan jumlah orang, lalu terima tiket online setelah dikonfirmasi.", "/booking");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Yuk, ketemu kambingnya!" judul="Pesan tiket" teks="Pilih tanggal, isi jumlah orang, lalu periksa pesanan. Tiket online terbit setelah pengelola mengonfirmasi jadwal." gambar="keluarga" foto="induk-dan-anak" alt="Ilustrasi induk dan anak kambing">
        <p className="rounded-3xl bg-putih px-5 py-3"><strong className="font-judul text-2xl">{rupiah(harga.tiketPerOrang)}</strong> per orang{!harga.terkonfirmasi && <>. Harga contoh, menunggu konfirmasi.</>}</p>
      </KepalaHalaman>
      <section className="wadah py-10 md:py-14"><FormBooking /></section>
      <section className="tanpa-cetak wadah pb-14"><div className="max-w-[700px]"><h2 className="mb-5">Pertanyaan sebelum berkunjung</h2><DaftarTanya isi={faqKunjungan} /></div></section>
    </>
  );
}
