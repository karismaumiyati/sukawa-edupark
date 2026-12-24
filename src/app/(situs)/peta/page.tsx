import { Suspense } from "react";
import { PetaDariTautan } from "@/components/peta/PetaDariTautan";
import { PetaInteraktif } from "@/components/peta/PetaInteraktif";
import { KepalaHalaman } from "@/components/ui/KepalaHalaman";
import { PetaGoogle } from "@/components/ui/PetaGoogle";
import { kontak } from "@/data/kontak";
import { buatMeta } from "@/lib/situs";

export const metadata = buatMeta("Peta Sukawa Edupark", "Lihat denah contoh kandang, pemerahan, pengolahan susu, toko, toilet, dan parkir di Sukawa Edupark.", "/peta");

export default function Halaman() {
  return (
    <>
      <KepalaHalaman slogan="Jangan sampai nyasar!" judul="Peta Edupark" teks="Tekan titik di peta atau pilih dari daftar lokasi. Ini denah contoh: letak setiap tempat belum sesuai kondisi sebenarnya." gambar="kandang" foto="kandang" alt="Ilustrasi kandang kambing" />
      <section className="wadah py-10"><Suspense fallback={<PetaInteraktif />}><PetaDariTautan /></Suspense></section>
      <section className="wadah pt-8 pb-14"><h2>Menuju Edupark</h2><p className="mt-2 mb-6 max-w-[700px]">{kontak.alamat}</p><PetaGoogle /></section>
    </>
  );
}
