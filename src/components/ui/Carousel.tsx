"use client";
import { useRef } from "react";
import { Ikon } from "@/components/ilustrasi/Ikon";

/** Carousel dengan scroll-snap: digeser dengan sentuhan, tetikus, papan ketik, atau tombol. */
export function Carousel({ label, children }: { label: string; children: React.ReactNode[] }) {
  const jalur = useRef<HTMLUListElement>(null);
  const tarik = useRef<{ x: number; kiri: number; geser: boolean } | null>(null);
  const pindah = (arah: 1 | -1) => {
    const el = jalur.current;
    if (!el) return;
    const lebar = (el.firstElementChild as HTMLElement).offsetWidth + 24;
    const ujung = el.scrollWidth - el.clientWidth;
    const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ke = el.scrollLeft + arah * lebar;
    if (arah === 1 && el.scrollLeft >= ujung - 4) ke = 0;
    if (arah === -1 && el.scrollLeft <= 4) ke = ujung;
    el.scrollTo({ left: ke, behavior: tenang ? "auto" : "smooth" });
  };
  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={jalur} tabIndex={0} aria-label={`${label}, geser untuk melihat lainnya`}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pt-2 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button === 0) tarik.current = { x: e.clientX, kiri: e.currentTarget.scrollLeft, geser: false }; }}
        onPointerMove={(e) => {
          const t = tarik.current;
          if (!t) return;
          if (Math.abs(e.clientX - t.x) > 6 && !t.geser) { t.geser = true; e.currentTarget.style.scrollSnapType = "none"; }
          if (t.geser) e.currentTarget.scrollLeft = t.kiri - (e.clientX - t.x);
        }}
        onPointerUp={(e) => { e.currentTarget.style.scrollSnapType = ""; setTimeout(() => { tarik.current = null; }, 0); }}
        onPointerLeave={(e) => { e.currentTarget.style.scrollSnapType = ""; tarik.current = null; }}
        onClickCapture={(e) => { if (tarik.current?.geser) { e.preventDefault(); e.stopPropagation(); } }}
        onDragStart={(e) => e.preventDefault()}
      >
        {children.map((c, i) => <li key={i} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">{c}</li>)}
      </ul>
      <div className="flex gap-3">
        <button type="button" onClick={() => pindah(-1)} aria-label="Sebelumnya" className="grid size-12 place-items-center rounded-full bg-pink hover:bg-pink-pucat"><Ikon nama="kiri" /></button>
        <button type="button" onClick={() => pindah(1)} aria-label="Berikutnya" className="grid size-12 place-items-center rounded-full bg-pink hover:bg-pink-pucat"><Ikon nama="kanan" /></button>
      </div>
    </section>
  );
}
