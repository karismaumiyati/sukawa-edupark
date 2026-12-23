import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { AksiKunjungan } from "@/components/admin/AksiKunjungan";
import { PanelPrinter } from "@/components/admin/PanelPrinter";
import { Logo } from "@/components/ilustrasi/Hiasan";
import { harga } from "@/data/harga";
import type { Kunjungan, Status } from "@/lib/db";
import { hariIni, rupiah, tanggalPanjang } from "@/lib/format";
import { daftarKunjungan, perHalaman, pilihanStatus, pilihanWaktu, ringkasan, type Saringan } from "@/lib/kunjungan";
import { wajibMasuk } from "@/lib/sesi";
import { surelSiap } from "@/lib/surel";
import { tautanLokal, tautanSurel, tautanTiket, tautanWa } from "@/lib/tiket";
import { keluar } from "./aksi";

export const metadata: Metadata = { title: "Data kunjungan" };

const angka = (n: number) => n.toLocaleString("id-ID");
const namaHari = (iso: string) => new Date(iso).toLocaleDateString("id-ID", { weekday: "long", timeZone: "UTC" });
const waktuPesan = (iso: string) => new Date(iso).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });

function Baris({ k }: { k: Kunjungan }) {
  const rinci = [["Jenjang", k.jenjang], ["Kendaraan", k.kendaraan], ["Tujuan", k.tujuan]].filter(([, v]) => v);
  return (
    <li className="grid gap-x-6 gap-y-2 border-t-2 border-biru-pucat py-4 [overflow-wrap:anywhere] first:border-t-0 md:grid-cols-[1.7fr_1.3fr_1fr_1.1fr]">
      <div>
        <h3 className="text-xl">{k.lembaga || k.nama}</h3>
        {k.lembaga && <p>Pemesan: {k.nama}</p>}
        {rinci.map(([j, v]) => <p key={j}>{j}: {v}</p>)}
      </div>
      <p><strong>{angka(k.jumlah)} orang</strong>{k.jenis === "rombongan" && <><br />{k.siswa} siswa atau anggota, {k.pendamping} pendamping</>}</p>
      <p><a href={`https://wa.me/${k.telepon}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${k.nama}, ${k.telepon}`} className="tautan inline-block min-h-6">+{k.telepon}</a>{k.email && <><br />{k.email}</>}<br />{rupiah(k.total)}</p>
      <p><span className="font-bold">{k.kode}</span><br />Dipesan {waktuPesan(k.dibuat)}</p>
      <AksiKunjungan status={k.status} wa={tautanWa(k)} surel={k.email ? tautanSurel(k) : null} emailSiap={surelSiap()}
        struk={{ kode: k.kode, tanggal: k.tanggal, nama: k.nama, lembaga: k.lembaga, jumlah: k.jumlah, siswa: k.siswa, pendamping: k.pendamping, total: k.total, hargaContoh: !harga.terkonfirmasi, tautan: tautanTiket(k.token) }} />
    </li>
  );
}

export default async function Halaman({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await wajibMasuk();
  const q = await searchParams;
  const ambil = (k: string) => (typeof q[k] === "string" ? q[k] : "");
  const s: Saringan = {
    waktu: Object.hasOwn(pilihanWaktu, ambil("waktu")) ? (ambil("waktu") as Saringan["waktu"]) : "mendatang",
    jenis: ambil("jenis") === "keluarga" || ambil("jenis") === "rombongan" ? (ambil("jenis") as Kunjungan["jenis"]) : "",
    status: Object.hasOwn(pilihanStatus, ambil("status")) ? (ambil("status") as Status) : "",
    cari: ambil("cari").trim().slice(0, 100),
    hal: Math.min(100000, Math.max(1, Math.floor(Number(ambil("hal"))) || 1)),
  };
  const [{ baris, pesanan, orang }, r] = await Promise.all([daftarKunjungan(s), ringkasan()]);
  const halaman = Math.max(1, Math.ceil(pesanan / perHalaman));
  const ke = (hal: number) => `/admin?${new URLSearchParams({ waktu: s.waktu, jenis: s.jenis, status: s.status, cari: s.cari, hal: String(hal) })}`;
  const disaring = s.waktu !== "mendatang" || !!s.jenis || !!s.status || !!s.cari;
  const perTanggal = [...new Set(baris.map((b) => b.tanggal))].map((t) => ({ t, isi: baris.filter((b) => b.tanggal === t) }));

  return (
    <>
      <div className="bg-biru-pucat">
        <div className="wadah flex min-h-[70px] items-center justify-between gap-4">
          <Link href="/" aria-label="Sukawa Edupark, ke website"><Logo /></Link>
          <form action={keluar}><button className="tombol tombol-putih">Keluar</button></form>
        </div>
      </div>
      <div className="wadah py-8 md:py-10">
        <h1>Data kunjungan</h1>
        <dl className="mt-6 grid overflow-hidden rounded-[2rem] bg-pink sm:grid-cols-3">
          {([["Datang hari ini", r.hari], ["7 hari ke depan", r.pekan], ["Semua yang akan datang", r.semua]] as const).map(([j, n]) => (
            <div key={j} className="flex items-baseline justify-between gap-3 px-6 py-3 sm:block sm:py-5"><dt>{j}</dt><dd className="font-judul shrink-0 text-2xl font-extrabold sm:text-3xl">{angka(n)} orang</dd></div>
          ))}
        </dl>

        {r.menunggu > 0 && <p className="mt-4">{angka(r.menunggu)} pesanan menunggu konfirmasi. <Link href="/admin?status=menunggu" className="tautan">Tampilkan</Link></p>}

        <PanelPrinter />
        {tautanLokal && <p className="mt-4 rounded-3xl bg-pink-pucat p-5"><strong>Tautan tiket belum bisa dibuka pelanggan.</strong> Website ini masih berjalan di komputer sendiri. Tiket online bisa dikirim setelah website tayang dan <code className="font-bold">NEXT_PUBLIC_SITE_URL</code> diisi.</p>}

        <Form action="/admin" className="mt-6 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_2fr_auto]">
          <label className="flex flex-col gap-1.5 font-extrabold">Waktu
            <select key={s.waktu} name="waktu" defaultValue={s.waktu} className="isian font-normal">{Object.entries(pilihanWaktu).map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
          </label>
          <label className="flex flex-col gap-1.5 font-extrabold">Jenis
            <select key={s.jenis} name="jenis" defaultValue={s.jenis} className="isian font-normal"><option value="">Semua jenis</option><option value="keluarga">Perorangan/Keluarga</option><option value="rombongan">Sekolah/Rombongan</option></select>
          </label>
          <label className="flex flex-col gap-1.5 font-extrabold">Status
            <select key={s.status} name="status" defaultValue={s.status} className="isian font-normal"><option value="">Semua status</option>{Object.entries(pilihanStatus).map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
          </label>
          <label className="flex flex-col gap-1.5 font-extrabold">Cari nama, lembaga, WhatsApp, atau kode
            <input key={s.cari} name="cari" type="search" defaultValue={s.cari} className="isian font-normal" />
          </label>
          <button className="tombol tombol-utama">Tampilkan</button>
        </Form>

        <p className="mt-6">{angka(pesanan)} pesanan, {angka(orang)} orang{disaring && <>. <Link href="/admin" className="tautan">Hapus saringan</Link></>}</p>
        {!harga.terkonfirmasi && <p>Nilai rupiah memakai harga contoh. Belum ada pembayaran yang diterima lewat website.</p>}

        {perTanggal.map(({ t, isi }) => (
          <section key={t} aria-labelledby={`t-${t}`} className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-2xl bg-biru-pucat px-5 py-3">
              <h2 id={`t-${t}`} className="text-2xl">{namaHari(t)}, {tanggalPanjang(t)}{t === hariIni() && " (hari ini)"}</h2>
              <p className="font-extrabold">{angka(Number(isi[0].orang_hari))} orang</p>
            </div>
            <ul className="px-5">{isi.map((k) => <Baris key={k.kode} k={k} />)}</ul>
          </section>
        ))}

        {!baris.length && (
          <div className="mt-6 rounded-[2rem] bg-pink-pucat p-7">
            <h2 className="text-2xl">{disaring ? "Tidak ada kunjungan yang cocok" : "Belum ada kunjungan mendatang"}</h2>
            <p className="mt-2">{disaring ? "Ubah kata pencarian atau pilih waktu lain." : "Pesanan dari halaman Pesan tiket akan muncul di sini."}</p>
          </div>
        )}

        {halaman > 1 && (
          <nav aria-label="Halaman data" className="mt-8 flex flex-wrap items-center gap-4">
            {s.hal > 1 && <Link href={ke(s.hal - 1)} className="tombol tombol-pink">Sebelumnya</Link>}
            <span>Halaman {s.hal} dari {halaman}</span>
            {s.hal < halaman && <Link href={ke(s.hal + 1)} className="tombol tombol-pink">Berikutnya</Link>}
          </nav>
        )}
      </div>
    </>
  );
}
