"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { batalkan, kirimEmail, konfirmasi, type HasilEmail } from "@/app/admin/aksi";
import type { Status } from "@/lib/db";
import { bacaPrinter, cetak } from "@/lib/printer";
import type { Struk } from "@/lib/struk";
import { usePrinter } from "./PanelPrinter";

const teksStatus: Record<Status, string> = { menunggu: "Menunggu konfirmasi", dikonfirmasi: "Dikonfirmasi", dibatalkan: "Dibatalkan" };
const teksEmail: Record<HasilEmail, string> = { terkirim: "Email tiket terkirim.", gagal: "Email gagal terkirim. Periksa pengaturan email, lalu coba lagi.", lewati: "" };

export function AksiKunjungan({ status: asal, struk, wa, surel, emailSiap }: { status: Status; struk: Struk; wa: string; surel: string | null; emailSiap: boolean }) {
  const router = useRouter();
  const printer = usePrinter();
  // Status baru disimpan di sini supaya baris tidak hilang dari saringan sebelum tiketnya dikirim.
  const [lokal, setLokal] = useState<{ dari: Status; status: Status } | null>(null);
  const [sibuk, setSibuk] = useState("");
  const [kabar, setKabar] = useState<{ galat?: boolean; teks: string }>({ teks: "" });
  const status = lokal?.dari === asal ? lokal.status : asal;

  const jalankan = async (nama: string, kerja: () => Promise<void>) => {
    if (sibuk) return;
    setSibuk(nama); setKabar({ teks: "" });
    try { await kerja(); } catch { setKabar({ galat: true, teks: "Belum tersimpan. Periksa sambungan internet, lalu coba lagi." }); }
    setSibuk("");
  };
  const cetakTiket = async () => (await cetak(struk)) ? "Tiket dicetak." : "Tiket belum tercetak, lihat bagian Printer tiket.";
  const setuju = () => jalankan("konfirmasi", async () => {
    const h = await konfirmasi(struk.kode);
    if ("galat" in h) return setKabar({ galat: true, teks: h.galat });
    setLokal({ dari: asal, status: "dikonfirmasi" });
    const p = bacaPrinter();
    const cetakan = p.otomatis && p.nama ? await cetakTiket() : "";
    setKabar({ galat: h.email === "gagal", teks: ["Kunjungan dikonfirmasi.", cetakan, teksEmail[h.email]].filter(Boolean).join(" ") });
  });
  const tolak = () => { if (confirm(`Batalkan kunjungan ${struk.kode}? Tiket online-nya tidak berlaku lagi. Pelanggan tidak diberi tahu otomatis.`)) void jalankan("batal", async () => {
    const h = await batalkan(struk.kode);
    if ("galat" in h) return setKabar({ galat: true, teks: h.galat });
    setLokal({ dari: asal, status: "dibatalkan" }); router.refresh();
  }); };
  const email = () => jalankan("email", async () => { const h = await kirimEmail(struk.kode); setKabar("galat" in h ? { galat: true, teks: h.galat } : { galat: h.email !== "terkirim", teks: teksEmail[h.email] }); });

  const kecil = "tombol min-h-11! px-4! py-1.5!";
  return (
    <div className="md:col-span-full">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className={`rounded-xl px-3 py-1.5 font-extrabold ${status === "menunggu" ? "bg-pink" : status === "dikonfirmasi" ? "bg-biru-tua text-putih" : "bg-biru-pucat"}`}>{teksStatus[status]}</span>
        {status === "dikonfirmasi" ? <>
          {(printer.ble || printer.serial) && <button type="button" disabled={!!sibuk} onClick={() => jalankan("cetak", async () => { const teks = await cetakTiket(); setKabar({ teks, galat: teks !== "Tiket dicetak." }); })} className={`${kecil} tombol-utama`}>{sibuk === "cetak" ? "Mencetak…" : "Cetak tiket"}</button>}
          <a href={wa} target="_blank" rel="noreferrer" className={`${kecil} tombol-pink`}>Kirim ke WhatsApp</a>
          {surel && (emailSiap ? <button type="button" disabled={!!sibuk} onClick={email} className={`${kecil} tombol-pink`}>{sibuk === "email" ? "Mengirim…" : "Kirim ke email"}</button> : <a href={surel} className={`${kecil} tombol-pink`}>Tulis email</a>)}
          <a href={struk.tautan} target="_blank" rel="noreferrer" className={`${kecil} tombol-putih underline`}>Lihat tiket</a>
        </> : <button type="button" disabled={!!sibuk} onClick={setuju} className={`${kecil} tombol-utama`}>{sibuk === "konfirmasi" ? "Mengonfirmasi…" : status === "dibatalkan" ? "Konfirmasi lagi" : "Konfirmasi"}</button>}
        {status !== "dibatalkan" && <button type="button" disabled={!!sibuk} onClick={tolak} className={`${kecil} tombol-putih underline`}>{sibuk === "batal" ? "Membatalkan…" : "Batalkan"}</button>}
      </div>
      <p role="status" className={kabar.teks ? `mt-2 font-bold ${kabar.galat ? "text-galat" : ""}` : "sr-only"}>{kabar.teks}</p>
    </div>
  );
}
