import { DaftarSatwa } from "@/components/satwa/DaftarSatwa";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Satwa di Sukawa Edupark", "Kenali kambing etawa, induk perah, pejantan, dan anak kambing di Sukawa Edupark, Kaliangkrik, Magelang.", "/satwa");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Halo dari kandang!" judul="Kenali satwanya" teks="Amati telinga, bulu, dan gerak kambing. Pilih salah satu untuk membaca cerita dan aturan aman saat bertemu." gambar="etawa" foto="kawanan" alt="Ilustrasi kambing etawa" />
      <section className="wadah pt-8 pb-14"><DaftarSatwa /></section>
    </>
  );
}
