"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Ikon } from "@/components/ilustrasi/Ikon";
import { Logo } from "@/components/ilustrasi/Hiasan";
import type { Butir } from "./menu";

export function Header({ menu }: { menu: Butir[] }) {
  const path = usePathname();
  const [hp, setHp] = useState(false);
  const [buka, setBuka] = useState<string | null>(null);
  const akar = useRef<HTMLElement>(null);
  const tutup = () => { setHp(false); setBuka(null); };

  useEffect(() => {
    const klik = (e: PointerEvent) => { if (!akar.current?.contains(e.target as Node)) { setBuka(null); setHp(false); } };
    const tombol = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const el = document.activeElement?.closest<HTMLElement>("[data-dropdown]");
      el?.querySelector<HTMLElement>("button")?.focus();
      setBuka(null); setHp(false);
    };
    document.addEventListener("pointerdown", klik);
    document.addEventListener("keydown", tombol);
    return () => { document.removeEventListener("pointerdown", klik); document.removeEventListener("keydown", tombol); };
  }, []);

  const aktif = (b: Butir) => b.href === "/" ? path === "/" : [b, ...(b.anak ?? [])].some((x) => path === x.href || path.startsWith(x.href + "/"));

  const panah = (e: React.KeyboardEvent<HTMLLIElement>, teks: string) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const li = e.currentTarget;
    setBuka(teks);
    requestAnimationFrame(() => {
      const a = [...li.querySelectorAll<HTMLElement>("ul a")];
      const i = a.indexOf(document.activeElement as HTMLElement);
      a[(i + (e.key === "ArrowDown" ? 1 : -1) + a.length) % a.length]?.focus();
    });
  };

  return (
    <header ref={akar} className="sticky top-0 z-40 bg-biru-pucat">
      <div className="wadah flex h-[70px] items-center justify-between gap-4">
        <Link href="/" onClick={tutup} aria-label="Sukawa Edupark, ke beranda"><Logo /></Link>
        <nav aria-label="Menu utama" className="hidden lg:block">
          <ul className="flex items-center gap-1 font-bold">
            {menu.map((b) => b.anak ? (
              <li key={b.teks} data-dropdown className="relative" onKeyDown={(e) => panah(e, b.teks)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setBuka(b.teks)} onPointerLeave={(e) => e.pointerType === "mouse" && setBuka(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setBuka((v) => (v === b.teks ? null : v)); }}>
                <button type="button" aria-expanded={buka === b.teks} aria-controls={`sub-${b.teks}`}
                  onClick={(e) => setBuka(buka === b.teks && e.detail === 0 ? null : b.teks)}
                  className={`flex min-h-12 items-center gap-1 rounded-full px-4 hover:bg-putih ${aktif(b) ? "bg-putih" : ""}`}>
                  {b.teks}<Ikon nama="bawah" className={`size-4 transition-transform duration-200 ${buka === b.teks ? "rotate-180" : ""}`} />
                </button>
                <ul id={`sub-${b.teks}`} hidden={buka !== b.teks} className="absolute top-full left-0 w-60 rounded-3xl bg-putih p-2 shadow-[0_12px_32px_rgb(30_58_138/.18)]">
                  {b.anak.map((a) => <li key={a.href}><Link href={a.href} onClick={tutup} aria-current={path === a.href ? "page" : undefined} className="block rounded-2xl px-4 py-2.5 hover:bg-pink-pucat aria-[current]:bg-pink">{a.teks}</Link></li>)}
                </ul>
              </li>
            ) : (
              <li key={b.teks}><Link href={b.href} aria-current={path === b.href ? "page" : undefined} className={`flex min-h-12 items-center rounded-full px-4 hover:bg-putih ${aktif(b) ? "bg-putih" : ""}`}>{b.teks}</Link></li>
            ))}
            <li className="ml-3"><Link href="/booking" className="tombol tombol-utama">Pesan Tiket</Link></li>
          </ul>
        </nav>
        <button type="button" className="grid size-12 place-items-center rounded-2xl bg-pink lg:hidden" aria-expanded={hp} aria-controls="menu-hp" aria-label={hp ? "Tutup menu" : "Buka menu"} onClick={() => { setHp(!hp); setBuka(null); }}><Ikon nama={hp ? "tutup" : "menu"} /></button>
      </div>
      <nav id="menu-hp" hidden={!hp} aria-label="Menu utama" className="max-h-[calc(100dvh-140px)] overflow-y-auto border-t-2 border-pink bg-putih lg:hidden">
        <ul className="wadah flex flex-col py-3 text-lg font-bold">
          {menu.map((b) => b.anak ? (
            <li key={b.teks}>
              <button type="button" aria-expanded={buka === b.teks} aria-controls={`hp-${b.teks}`} onClick={() => setBuka(buka === b.teks ? null : b.teks)} className="flex min-h-12 w-full items-center justify-between">{b.teks}<Ikon nama="bawah" className={`size-5 transition-transform duration-200 ${buka === b.teks ? "rotate-180" : ""}`} /></button>
              <ul id={`hp-${b.teks}`} hidden={buka !== b.teks} className="mb-2 rounded-3xl bg-pink-pucat p-2 text-[1.0625rem]">
                {b.anak.map((a) => <li key={a.href}><Link href={a.href} onClick={tutup} className="flex min-h-12 items-center px-3">{a.teks}</Link></li>)}
              </ul>
            </li>
          ) : <li key={b.teks}><Link href={b.href} onClick={tutup} className="flex min-h-12 items-center">{b.teks}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
