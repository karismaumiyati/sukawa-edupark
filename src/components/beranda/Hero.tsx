import Link from "next/link";
import { Kambing } from "@/components/ilustrasi/Kambing";

export function Hero() {
  return (
    <section className="relative h-[max(620px,calc(84svh-70px))] max-h-[820px] overflow-hidden bg-[#cfdffd] md:h-[max(560px,calc(88svh-70px))]">
      <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 size-full">
        <circle cx="1210" cy="130" r="62" fill="#f9c6d3" />
        <g fill="#fff" className="hidden md:block"><path d="M700 118c10-34 54-36 68-10 24-18 58 0 54 28 24 4 22 34-2 34H684c-34 0-30-46 16-52Z" opacity=".8" /><path d="M1010 92c8-24 40-26 50-8 18-12 42 0 40 20 18 4 16 24-2 24H998c-24 0-22-32 12-36Z" opacity=".8" /></g>
        <path d="M250 580C480 490 640 340 770 214 800 184 828 176 850 194L884 218 912 200C940 192 962 214 990 244 1120 390 1260 480 1440 540V700H250Z" fill="#9db8f3" />
        <path d="M770 214C800 184 828 176 850 194L884 218 912 200C940 192 962 214 990 244 966 268 950 240 926 266 900 294 882 250 856 274 826 300 806 244 770 214Z" fill="#fff" />
        <path d="M0 510C220 440 420 510 640 530 900 555 1140 420 1440 460V700H0Z" fill="#fbdbe3" />
        <path d="M0 585C260 525 520 605 760 590 1000 575 1200 515 1440 555V700H0Z" fill="#7ba0f2" />
        <path d="M0 655C300 605 560 655 820 651 1080 647 1260 605 1440 633V700H0Z" fill="#2563eb" />
        <path d="M80 655q-4-20-14-28M86 655q2-24 0-34M92 655q6-18 16-24M560 668q-4-20-14-28M566 668q2-24 0-34M572 668q6-18 16-24M860 672q-4-20-14-28M866 672q2-24 0-34M872 672q6-18 16-24M1350 644q-4-20-14-28M1356 644q2-24 0-34M1362 644q6-18 16-24" stroke="#1e3a8a" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
      <svg viewBox="40 0 330 345" role="img" aria-label="Ilustrasi kambing etawa di lereng Gunung Sumbing" className="absolute right-[4%] bottom-6 w-[clamp(168px,26vw,390px)] md:right-[7%]"><Kambing rupa="etawa" /></svg>
      <svg viewBox="40 36 330 309" aria-hidden="true" className="absolute right-[calc(4%+150px)] bottom-4 w-[clamp(84px,12vw,170px)] md:right-[calc(7%+25vw)]"><Kambing rupa="anak" /></svg>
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
