import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TombolCetak } from "@/components/tiket/TombolCetak";
import { harga } from "@/data/harga";
import { kontak } from "@/data/kontak";
import { hariIni, rupiah, tanggalPanjang } from "@/lib/format";
import { cariDenganToken } from "@/lib/kunjungan";
import { jalurQR } from "@/lib/qr";
import { tautanTiket } from "@/lib/tiket";

export const metadata: Metadata = { title: "Tiket kunjungan", robots: { index: false, follow: false }, referrer: "no-referrer" };
// Status tiket bisa berubah, jadi jangan pernah disimpan di cache.
export const dynamic = "force-dynamic";

export default async function Halaman({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const k = /^[0-9a-f]{32}$/.test(token) ? await cariDenganToken(token) : null;
  if (!k) notFound();
  const lewat = k.tanggal < hariIni();
  const berlaku = k.status === "dikonfirmasi" && !lewat;
  const [judul, teks] = k.status === "dibatalkan" ? ["Kunjungan dibatalkan", "Tiket ini tidak berlaku. Buat pesanan baru kalau ingin berkunjung di tanggal lain."]
    : lewat ? ["Tanggal kunjungan sudah lewat", "Tiket ini tidak berlaku lagi."]
    : berlaku ? ["Tiket kunjungan", "Tunjukkan tiket ini kepada petugas saat datang."]
    : ["Menunggu konfirmasi", "Pengelola belum mengonfirmasi jadwal ini. Simpan alamat halaman ini: tiketnya muncul di sini setelah dikonfirmasi."];
  const qr = jalurQR(tautanTiket(k.token));
  return (
    <section className="wadah py-10 md:py-14">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center">{judul}</h1>
        <p className="mt-3 mb-6 text-center">{teks}</p>
        <div className="overflow-hidden rounded-[2.25rem] bg-biru-tua text-putih [print-color-adjust:exact]">
          <div className="p-6 pb-5 [overflow-wrap:anywhere]"><p className="font-judul text-3xl leading-tight font-extrabold">{tanggalPanjang(k.tanggal)}</p><p className="mt-1">{k.jumlah} orang, atas nama {k.nama}{k.lembaga && ` (${k.lembaga})`}</p></div>
          <div className="mx-2 mb-2 flex flex-col items-center gap-4 rounded-[1.9rem] bg-putih p-6 text-center text-biru-tua">
            {berlaku && <svg viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`} role="img" aria-label={`Kode QR tiket ${k.kode}`} className="w-52" shapeRendering="crispEdges"><path d={qr.d} fill="#1e3a8a" /></svg>}
            <p className="font-judul text-2xl font-extrabold">{k.kode}</p>
            {k.lembaga && <p>{k.siswa} siswa atau anggota, {k.pendamping} pendamping</p>}
            <p>Total {rupiah(k.total)}{!harga.terkonfirmasi && " (harga contoh)"}. Pembayaran tidak dilakukan lewat website.</p>
          </div>
        </div>
        <p className="mt-5">{kontak.alamat}</p>
        <div className="tanpa-cetak mt-5 flex flex-wrap gap-3">{berlaku && <TombolCetak />}{(lewat || k.status === "dibatalkan") ? <Link href="/booking" className="tombol tombol-utama">Pesan tiket baru</Link> : <a href={kontak.peta} target="_blank" rel="noreferrer" className="tombol tombol-pink">Buka petunjuk arah</a>}</div>
      </div>
    </section>
  );
}
