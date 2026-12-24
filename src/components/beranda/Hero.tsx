import { getImageProps } from "next/image";
import Link from "next/link";
import { foto } from "@/data/foto";

/** Dua potongan gambar: melebar untuk layar lebar, tegak untuk HP. Browser hanya mengunduh salah satunya. */
export function Hero() {
  const umum = { alt: foto["sumbing-etawa"].alt, sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: { srcSet: lebar } } = getImageProps({ ...umum, src: foto["sumbing-etawa"].src, width: 1672, height: 941 });
  const { props: { srcSet: tegak, ...img } } = getImageProps({ ...umum, src: foto["sumbing-etawa-ponsel"].src, width: 941, height: 1672 });
  return (
    <section className="relative h-[max(620px,calc(84svh-70px))] max-h-[820px] overflow-hidden bg-[#cfdffd] min-[480px]:max-lg:h-[120vw] min-[480px]:max-lg:max-h-none lg:h-[max(560px,calc(88svh-70px))]">
      <picture>
        <source media="(min-width: 1024px)" srcSet={lebar} sizes="100vw" />
        <source srcSet={tegak} sizes="100vw" />
        <img {...img} className="absolute inset-0 size-full object-cover object-bottom min-[480px]:max-lg:object-[center_60%] lg:object-[right_10%]" />
      </picture>
      <div className="wadah relative pt-9 md:pt-14">
        <div className="flex max-w-[36rem] flex-col items-start gap-4">
          <p className="font-slogan -rotate-2 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[.95] text-balance">Main ke kandang, pulang bawa cerita!</p>
          <h1>Dari kandang hingga es krim di lereng Sumbing</h1>
          <p className="hidden max-w-[30rem] sm:block">Ajak keluarga dan murid mengenal kambing etawa, pakannya, dan cara peternak memerah susu.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/booking" className="tombol tombol-utama">Pesan Tiket</Link>
            <Link href="/satwa" className="tombol tombol-pink">Kenali Satwa</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
