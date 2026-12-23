"use server";
import { randomBytes } from "node:crypto";
import { harga } from "@/data/harga";
import type { Jenis } from "@/lib/db";
import { hariIni } from "@/lib/format";
import { simpanKunjungan } from "@/lib/kunjungan";
import { emailSah, teleponSah } from "@/lib/validasi";

export type Pesanan = {
  jenis: Jenis; tanggal: string; nama: string; telepon: string; lembaga: string; jenjang: string; kendaraan: string; tujuan: string; email: string;
  orang: number; siswa: number; pendamping: number;
};
const gagal = { galat: "Pesanan belum tersimpan. Periksa sambungan internet, lalu coba lagi." };

/** Isian diperiksa ulang di sini karena siapa pun bisa memanggil aksi ini tanpa lewat formulir. */
export async function pesanTiket(p: Pesanan): Promise<{ kode: string; token: string } | { galat: string }> {
  const teks = (v: unknown, maks: number) => (typeof v === "string" ? v.trim().slice(0, maks) : "");
  const angka = (v: unknown, min: number) => (Number.isInteger(v) && (v as number) >= min && (v as number) <= 999 ? (v as number) : null);

  const grup = p?.jenis === "rombongan";
  const tanggal = teks(p?.tanggal, 10), nama = teks(p?.nama, 100), telepon = teks(p?.telepon, 25), email = teks(p?.email, 200), lembaga = grup ? teks(p.lembaga, 150) : "";
  const siswa = grup ? angka(p.siswa, 1) : 0, pendamping = grup ? angka(p.pendamping, 0) : 0;
  const jumlah = grup ? (siswa === null || pendamping === null ? null : siswa + pendamping) : angka(p?.orang, 1);
  const hari = /^\d{4}-\d{2}-\d{2}$/.test(tanggal) ? new Date(tanggal) : null;
  const tanggalSah = !!hari && !isNaN(+hari) && hari.toISOString().startsWith(tanggal) && tanggal >= hariIni();
  if (!tanggalSah || !nama || !teleponSah(telepon) || (email && !emailSah(email)) || (grup && !lembaga) || jumlah === null || siswa === null || pendamping === null)
    return { galat: "Ada isian yang belum sesuai. Pilih Ubah pesanan, lalu periksa tanggal, nama, nomor WhatsApp, dan email." };

  const kode = "SKW-" + randomBytes(4).toString("hex").toUpperCase(), token = randomBytes(16).toString("hex");
  try {
    await simpanKunjungan({
      kode, dibuat: new Date().toISOString(), jenis: grup ? "rombongan" : "keluarga", tanggal, nama,
      telepon: telepon.replace(/[\s+-]/g, "").replace(/^0/, "62"), lembaga,
      jenjang: grup ? teks(p.jenjang, 50) : "", kendaraan: grup ? teks(p.kendaraan, 100) : "", tujuan: grup ? teks(p.tujuan, 1000) : "",
      jumlah, siswa, pendamping, total: jumlah * harga.tiketPerOrang, email, status: "menunggu", token,
    });
    return { kode, token };
  } catch (e) {
    console.error("Gagal menyimpan kunjungan:", e);
    return gagal;
  }
}
