"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { pesanTiket } from "@/app/(situs)/booking/aksi";
import { harga } from "@/data/harga";
import { atributIsian, Isian } from "@/components/ui/Isian";
import { Ikon } from "@/components/ilustrasi/Ikon";
import { hariIni, rupiah, tanggalPanjang } from "@/lib/format";
import { emailSah, pesanEmail, pesanTelepon, teleponSah } from "@/lib/validasi";

type Jenis = "keluarga" | "rombongan";
const tab: { id: Jenis; teks: string }[] = [{ id: "keluarga", teks: "Perorangan/Keluarga" }, { id: "rombongan", teks: "Sekolah/Rombongan" }];
const syarat: Record<Jenis, string[]> = {
  keluarga: ["Kegiatan mengikuti jadwal peternak, kondisi hewan, dan arahan petugas.", "Tanyakan sesi yang tersedia, terutama jika ingin ikut pemerahan atau memandikan kambing."],
  rombongan: ["Siapkan jenjang kelas, jumlah siswa dan pendamping, serta tujuan pembelajaran.", "Sebutkan jenis kendaraan agar tim dapat memberi arahan akses.", "Pastikan sesi praktik memerah tersedia sebelum memasukkannya ke agenda kelas."],
};
const kosong = { tanggal: "", nama: "", telepon: "", email: "", lembaga: "", jenjang: "", kendaraan: "", tujuan: "" };
type Kunci = keyof typeof kosong | "jumlah";

function Penghitung({ id, label, nilai, ubah, min }: { id: string; label: string; nilai: number; ubah: (n: number) => void; min: number }) {
  const t = "grid size-12 place-items-center rounded-full bg-pink disabled:opacity-45";
  return (
    <div className="flex items-center justify-between gap-3 rounded-3xl bg-biru-pucat p-4">
      <label htmlFor={id} className="font-extrabold">{label}</label>
      <div className="flex items-center gap-2">
        <button type="button" aria-label={`Kurangi ${label.toLowerCase()}`} disabled={nilai <= min} onClick={() => ubah(nilai - 1)} className={t}><Ikon nama="kurang" /></button>
        <input id={id} type="number" inputMode="numeric" min={min} max={999} value={nilai} onChange={(e) => ubah(Math.min(999, Math.max(min, Math.floor(Number(e.target.value)) || min)))} className="isian w-20! px-2! text-center font-extrabold" />
        <button type="button" aria-label={`Tambah ${label.toLowerCase()}`} disabled={nilai >= 999} onClick={() => ubah(nilai + 1)} className={t}><Ikon nama="tambah" /></button>
      </div>
    </div>
  );
}

export function FormBooking() {
  const [jenis, setJenis] = useState<Jenis>("keluarga");
  const [tahap, setTahap] = useState<"isi" | "periksa" | "tiket">("isi");
  const [d, setD] = useState(kosong);
  const [orang, setOrang] = useState(2);
  const [siswa, setSiswa] = useState(20);
  const [pendamping, setPendamping] = useState(2);
  const [g, setG] = useState<Partial<Record<Kunci, string>>>({});
  const [hasil, setHasil] = useState({ kode: "", token: "" });
  const [kirim, setKirim] = useState<{ proses: boolean; galat?: string }>({ proses: false });
  const akar = useRef<HTMLDivElement>(null);
  const grup = jenis === "rombongan";
  const jumlah = grup ? siswa + pendamping : orang;
  const total = rupiah(jumlah * harga.tiketPerOrang);

  const isi = (k: keyof typeof kosong) => (e: { target: { value: string } }) => { setD({ ...d, [k]: e.target.value }); setG({ ...g, [k]: undefined }); };
  const ke = (t: typeof tahap) => { setTahap(t); requestAnimationFrame(() => { akar.current?.querySelector<HTMLElement>("[data-judul]")?.focus(); }); };

  const periksa = (e: React.FormEvent) => {
    e.preventDefault();
    const n: typeof g = {};
    if (!d.tanggal) n.tanggal = "Pilih tanggal kunjungan."; else if (d.tanggal < hariIni()) n.tanggal = "Tanggal ini sudah lewat. Pilih hari ini atau sesudahnya.";
    if (grup && !d.lembaga.trim()) n.lembaga = "Isi nama sekolah atau rombongan.";
    if (!d.nama.trim()) n.nama = "Isi nama pemesan.";
    if (!d.telepon.trim()) n.telepon = "Isi nomor WhatsApp."; else if (!teleponSah(d.telepon)) n.telepon = pesanTelepon;
    if (d.email.trim() && !emailSah(d.email)) n.email = pesanEmail;
    setG(n);
    const pertama = Object.keys(n)[0];
    if (pertama) akar.current?.querySelector<HTMLElement>(`[name="${pertama}"]`)?.focus(); else ke("periksa");
  };
  const simpan = async () => {
    if (kirim.proses) return;
    setKirim({ proses: true });
    const h = await pesanTiket({ jenis, ...d, orang, siswa, pendamping }).catch(() => ({ galat: "Pesanan belum tersimpan. Periksa sambungan internet, lalu coba lagi." }));
    if ("kode" in h) { setKirim({ proses: false }); setHasil(h); ke("tiket"); } else setKirim({ proses: false, galat: h.galat });
  };

  const ringkasan: [string, string][] = [
    ["Jenis", tab.find((t) => t.id === jenis)!.teks],
    ...(grup ? ([["Lembaga", d.lembaga], ...(d.jenjang ? [["Jenjang", d.jenjang]] : []), ["Peserta", `${siswa} siswa atau anggota, ${pendamping} pendamping`], ...(d.kendaraan ? [["Kendaraan", d.kendaraan]] : []), ...(d.tujuan ? [["Tujuan", d.tujuan]] : [])] as [string, string][]) : ([["Jumlah", `${orang} orang`]] as [string, string][])),
    ["Nama pemesan", d.nama], ["WhatsApp", d.telepon], ...(d.email.trim() ? ([["Email", d.email]] as [string, string][]) : []),
  ];

  if (tahap === "tiket") return (
    <div ref={akar} className="mx-auto max-w-xl">
      <h2 data-judul tabIndex={-1} className="mb-5 text-center outline-none">Pesanan tersimpan</h2>
      <div role="status" className="overflow-hidden rounded-[2.25rem] bg-biru-tua text-putih">
        <div className="p-6 pb-5 [overflow-wrap:anywhere]"><p className="font-judul text-3xl leading-tight font-extrabold">{tanggalPanjang(d.tanggal)}</p><p className="mt-1">{jumlah} orang, atas nama {d.nama}{grup && ` (${d.lembaga})`}</p></div>
        <div className="mx-2 mb-2 flex flex-col items-center gap-3 rounded-[1.9rem] bg-putih p-6 text-center text-biru-tua">
          <p className="font-judul text-2xl font-extrabold">{hasil.kode}</p>
          <p className="rounded-xl bg-pink px-4 py-2 font-extrabold">Menunggu konfirmasi pengelola</p>
        </div>
      </div>
      <p className="mt-5">Tiket muncul di halaman tiket setelah pengelola mengonfirmasi jadwal. Pengelola juga bisa mengirimnya lewat WhatsApp{d.email.trim() && " atau email"}. Simpan alamat halaman tiket itu.</p>
      <div className="mt-5 flex flex-wrap gap-3"><Link href={`/tiket/${hasil.token}`} className="tombol tombol-utama">Buka halaman tiket</Link><button type="button" onClick={() => { setD(kosong); setOrang(2); ke("isi"); }} className="tombol tombol-pink">Buat pesanan lain</button></div>
    </div>
  );

  if (tahap === "periksa") return (
    <div ref={akar} className="mx-auto flex max-w-xl flex-col gap-5">
      <h2 data-judul tabIndex={-1} className="outline-none">Periksa pesanan</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 rounded-[2rem] bg-biru-pucat p-6 [overflow-wrap:anywhere] [&_dt]:font-extrabold">
        <dt>Tanggal</dt><dd className="text-right">{tanggalPanjang(d.tanggal)}</dd>
        {ringkasan.map(([k, v]) => <div key={k} className="contents"><dt>{k}</dt><dd className="text-right">{v}</dd></div>)}
        <dt className="border-t-2 border-pink pt-3 text-xl">Total</dt><dd className="font-judul border-t-2 border-pink pt-3 text-right text-2xl font-extrabold">{total}</dd>
      </dl>
      <p className="rounded-3xl bg-pink p-5"><strong>Tidak ada pembayaran di website.</strong> Nama, kontak, dan rincian kunjungan disimpan agar pengelola bisa mengatur jadwal dan mengirim tiket.</p>
      {kirim.galat && <p role="alert" className="font-bold text-galat">{kirim.galat}</p>}
      <div className="flex flex-wrap gap-3"><button type="button" aria-disabled={kirim.proses} onClick={simpan} className="tombol tombol-utama">{kirim.proses ? "Menyimpan…" : "Simpan pesanan"}</button><button type="button" onClick={() => { setKirim({ proses: false }); ke("isi"); }} className="tombol tombol-pink">Ubah pesanan</button></div>
    </div>
  );

  return (
    <div ref={akar} className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <h2 data-judul tabIndex={-1} className="mb-4 outline-none">Siapa yang datang?</h2>
        <div role="tablist" aria-label="Jenis kunjungan" className="grid grid-cols-2 gap-2 rounded-[1.75rem] bg-biru-pucat p-2">
          {tab.map((t, i) => <button key={t.id} id={`tab-${t.id}`} role="tab" type="button" aria-selected={jenis === t.id} aria-controls="panel-booking" tabIndex={jenis === t.id ? 0 : -1} onClick={() => { setJenis(t.id); setG({}); }}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const l = tab[1 - i].id; setJenis(l); setG({}); document.getElementById(`tab-${l}`)?.focus(); } }}
            className="min-h-13 rounded-[1.35rem] px-2 leading-tight font-extrabold [overflow-wrap:anywhere] aria-selected:bg-biru-tua aria-selected:text-putih">{t.teks.split("/")[0]}/<wbr />{t.teks.split("/")[1]}</button>)}
        </div>
        <div id="panel-booking" role="tabpanel" aria-labelledby={`tab-${jenis}`}><form id="form-booking" noValidate onSubmit={periksa} className="mt-6 flex flex-col gap-5">
          <div className="rounded-3xl bg-pink-pucat p-5"><h3 className="mb-2">Syarat kunjungan</h3><ul className="list-disc space-y-1 pl-5">{syarat[jenis].map((s) => <li key={s}>{s}</li>)}</ul></div>
          <Isian id="tanggal" label="Tanggal kunjungan" galat={g.tanggal}><input {...atributIsian("tanggal", g.tanggal)} type="date" value={d.tanggal} onChange={isi("tanggal")} /></Isian>
          {grup ? <><Penghitung id="siswa" label="Siswa atau anggota" nilai={siswa} ubah={setSiswa} min={1} /><Penghitung id="pendamping" label="Pendamping" nilai={pendamping} ubah={setPendamping} min={0} /></> : <Penghitung id="orang" label="Jumlah orang" nilai={orang} ubah={setOrang} min={1} />}
          {grup && <>
            <Isian id="lembaga" label="Nama sekolah atau rombongan" galat={g.lembaga}><input {...atributIsian("lembaga", g.lembaga)} autoComplete="organization" value={d.lembaga} onChange={isi("lembaga")} /></Isian>
            <Isian id="jenjang" label="Jenjang kelas (boleh dikosongkan)"><select {...atributIsian("jenjang")} value={d.jenjang} onChange={isi("jenjang")}><option value="">Pilih jenjang</option>{["PAUD dan TK", "SD", "SMP dan SMA", "Mahasiswa dan komunitas"].map((j) => <option key={j}>{j}</option>)}</select></Isian>
            <Isian id="kendaraan" label="Jenis kendaraan (boleh dikosongkan)"><input {...atributIsian("kendaraan")} value={d.kendaraan} onChange={isi("kendaraan")} /></Isian>
            <Isian id="tujuan" label="Tujuan pembelajaran (boleh dikosongkan)"><textarea {...atributIsian("tujuan")} rows={3} value={d.tujuan} onChange={isi("tujuan")} /></Isian>
          </>}
          <Isian id="nama" label="Nama pemesan" galat={g.nama}><input {...atributIsian("nama", g.nama)} autoComplete="name" value={d.nama} onChange={isi("nama")} /></Isian>
          <Isian id="telepon" label="Nomor WhatsApp" galat={g.telepon} bantu="Diawali 08 atau 62"><input {...atributIsian("telepon", g.telepon, "ada")} type="tel" autoComplete="tel" value={d.telepon} onChange={isi("telepon")} /></Isian>
          <Isian id="email" label="Email (boleh dikosongkan)" galat={g.email} bantu="Isi kalau ingin tiket dikirim juga ke email"><input {...atributIsian("email", g.email, "ada")} type="email" autoComplete="email" value={d.email} onChange={isi("email")} /></Isian>
          <button className="tombol tombol-utama self-start lg:hidden">Periksa pesanan</button>
        </form></div>
      </div>
      <aside aria-label="Ringkasan" className="rounded-[2rem] bg-pink p-6 lg:sticky lg:top-24">
        <h2 className="text-2xl">Ringkasan</h2>
        <p className="mt-3">{jumlah} orang × {rupiah(harga.tiketPerOrang)}</p>
        <p className="font-judul text-4xl font-extrabold" aria-live="polite">{total}</p>
        {!harga.terkonfirmasi && <p className="mt-1">Harga contoh, menunggu konfirmasi pengelola.</p>}
        <button form="form-booking" className="tombol tombol-utama mt-5 hidden w-full lg:inline-flex">Periksa pesanan</button>
      </aside>
    </div>
  );
}
