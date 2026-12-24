import { semuaIlustrasiAI } from "@/data/foto";
import Link from "next/link";
import { kontak } from "@/data/kontak";
import { Logo, Rumput } from "@/components/ilustrasi/Hiasan";
import { ataumenunggu } from "@/components/ui/Contoh";
import type { Butir } from "./menu";

export function Footer({ menu }: { menu: Butir[] }) {
  const tautan = [...menu.filter((b) => !b.anak), ...menu.flatMap((b) => b.anak ?? []), { teks: "Pesan Tiket", href: "/booking" }];
  return (
    <footer className="mt-auto">
      <Rumput atas="transparent" isi="#1e3a8a" />
      <div className="bg-biru-tua text-putih">
        <div className="wadah grid gap-10 py-10 md:grid-cols-[1.2fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4"><Logo terang /><p>{kontak.alamat}</p><p><a className="inline-block py-1.5 font-bold underline" href={kontak.peta} target="_blank" rel="noopener">Buka di Google Maps</a></p></div>
          <dl className="grid content-start gap-3 [&_dt]:font-extrabold">
            <div><dt>Jam buka</dt><dd>{ataumenunggu(kontak.jamBuka)}</dd></div>
            <div><dt>WhatsApp</dt><dd>{kontak.whatsapp ? <a className="underline" href={`https://wa.me/${kontak.whatsapp}`}>+{kontak.whatsapp}</a> : ataumenunggu(null)}</dd></div>
            <div><dt>Email</dt><dd>{kontak.email ? <a className="underline" href={`mailto:${kontak.email}`}>{kontak.email}</a> : ataumenunggu(null)}</dd></div>
            <div><dt>Instagram</dt><dd>{kontak.instagram ? <a className="underline" href={`https://www.instagram.com/${kontak.instagram}`}>@{kontak.instagram}</a> : ataumenunggu(null)}</dd></div>
          </dl>
          <nav aria-label="Tautan halaman"><ul className="grid grid-cols-2 gap-x-6">{tautan.map((t) => <li key={t.href}><Link href={t.href} className="block py-2.5 hover:underline">{t.teks}</Link></li>)}</ul></nav>
        </div>
        <p className="wadah pb-8 text-base">© 2026 Sukawa Edupark{semuaIlustrasiAI && ". Gambar di website ini ilustrasi AI, bukan foto Sukawa."}</p>
      </div>
    </footer>
  );
}
