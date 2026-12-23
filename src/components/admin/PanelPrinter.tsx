"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { aturPrinter, awal, bacaPrinter, berlangganan, cetak, mulaiPrinter, sambungkan } from "@/lib/printer";
import { hariIni } from "@/lib/format";
import type { Lebar } from "@/lib/struk";

export const usePrinter = () => useSyncExternalStore(berlangganan, bacaPrinter, () => awal);

export function PanelPrinter() {
  const p = usePrinter();
  const [coba, setCoba] = useState(false);
  useEffect(() => { void mulaiPrinter(); }, []);
  const sibuk = p.status === "menyambung";
  const bisa = p.ble || p.serial;
  const uji = async () => { setCoba(true); await cetak({ kode: "UJI CETAK", tanggal: hariIni(), nama: "Uji cetak", lembaga: "", jumlah: 0, siswa: 0, pendamping: 0, total: 0, hargaContoh: false, tautan: location.origin }); setCoba(false); };

  return (
    <section aria-labelledby="judul-printer" className="mt-6 rounded-[2rem] bg-biru-pucat p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="judul-printer" className="text-2xl">Printer tiket</h2>
          <p role="status">{!p.siap ? "Memeriksa printer…" : !bisa ? "Browser ini tidak bisa menyambung ke printer Bluetooth. Pakai Chrome atau Edge di Android, Windows, atau Mac." : p.status === "tersambung" ? `Tersambung ke ${p.nama}` : sibuk ? `Menyambung ke ${p.nama}…` : p.nama ? `${p.nama} belum tersambung` : "Belum ada printer"}</p>
        </div>
        {p.siap && bisa && (
          <div className="flex flex-wrap gap-3">
            {p.status === "tersambung" && <button type="button" disabled={coba} onClick={uji} className="tombol tombol-putih">{coba ? "Mencetak…" : "Uji cetak"}</button>}
            {p.ble && <button type="button" disabled={sibuk} onClick={() => sambungkan("ble")} className={`tombol ${p.status === "tersambung" ? "tombol-putih" : "tombol-utama"}`}>{p.status === "tersambung" ? "Ganti printer" : "Sambungkan printer"}</button>}
            {p.serial && p.status !== "tersambung" && <button type="button" disabled={sibuk} onClick={() => sambungkan("serial")} className="tombol tombol-putih">Pilih printer yang sudah dipasangkan</button>}
          </div>
        )}
      </div>
      {p.pesan && <p role="alert" className="mt-3 font-bold text-galat">{p.pesan}</p>}
      {p.siap && bisa && (
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <label className="flex min-h-12 items-center gap-3 font-bold"><input type="checkbox" checked={p.otomatis} onChange={(e) => aturPrinter({ otomatis: e.target.checked })} className="size-6 accent-biru" />Cetak otomatis setelah dikonfirmasi</label>
          <label className="flex items-center gap-3 font-bold">Lebar kertas<select value={p.lebar} onChange={(e) => aturPrinter({ lebar: Number(e.target.value) as Lebar })} className="isian w-auto! font-normal"><option value={58}>58 mm</option><option value={80}>80 mm</option></select></label>
        </div>
      )}
      {p.siap && p.serial && p.status !== "tersambung" && <p className="mt-3">Kalau printer tidak muncul di daftar pertama, pasangkan dulu lewat pengaturan Bluetooth perangkat, lalu pakai tombol kedua.</p>}
    </section>
  );
}
