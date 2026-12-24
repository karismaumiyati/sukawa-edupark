import { Bercak, Bukit } from "@/components/ilustrasi/Hiasan";
import type { NamaFoto } from "@/data/foto";
import { Gambar, type JenisGambar } from "@/components/ilustrasi/Gambar";

export function KepalaHalaman({ judul, teks, gambar, alt, foto, slogan, bawah = "#ffffff", children }: {
  judul: string; teks: string; gambar: JenisGambar; alt: string; foto?: NamaFoto; slogan?: string; bawah?: string; children?: React.ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-pink">
        <Bercak warna="#fbdbe3" className="-top-10 -left-24 w-[26rem]" />
        <div className="wadah relative grid items-center gap-8 pt-10 pb-6 md:grid-cols-[7fr_5fr] md:gap-14 md:pt-14">
          <div className="flex flex-col items-start gap-4">
            {slogan && <p className="font-slogan -rotate-2 text-3xl leading-none">{slogan}</p>}
            <h1>{judul}</h1>
            <p className="max-w-[34rem]">{teks}</p>
            {children}
          </div>
          <Gambar jenis={gambar} alt={alt} foto={foto} utama className="organik-3 mx-auto aspect-[4/3] w-full max-w-[460px]" />
        </div>
      </section>
      <Bukit atas="#f9c6d3" isi={bawah} garis="#fbdbe3" />
    </>
  );
}
