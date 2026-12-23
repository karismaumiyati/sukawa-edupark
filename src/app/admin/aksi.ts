"use server";
import { redirect } from "next/navigation";
import { cariDenganKode, ubahStatus } from "@/lib/kunjungan";
import type { Kunjungan } from "@/lib/db";
import { kirimSurelTiket, surelSiap } from "@/lib/surel";
import { cobaMasuk, hapusSesi, wajibMasuk } from "@/lib/sesi";

export async function masuk(_: string, data: FormData) {
  let hasil;
  try { hasil = await cobaMasuk(String(data.get("sandi") ?? "")); }
  catch (e) { console.error("Gagal masuk admin:", e); return "Database tidak bisa dihubungi. Periksa pengaturannya, lalu coba lagi."; }
  if (hasil === "salah") return "Kata sandi salah. Periksa huruf besar dan kecilnya.";
  if (hasil === "terlalu-sering") return "Terlalu banyak percobaan. Coba lagi 15 menit lagi.";
  redirect("/admin");
}
export async function keluar() { await hapusSesi(); redirect("/admin/masuk"); }

export type HasilEmail = "terkirim" | "gagal" | "lewati";
type Hasil<T> = T | { galat: string };
const gagal = (e: unknown) => { console.error("Aksi admin gagal:", e); return { galat: "Belum tersimpan. Database tidak bisa dihubungi, coba lagi." }; };

async function surel(k: Kunjungan): Promise<HasilEmail> {
  if (!k.email || !surelSiap()) return "lewati";
  try { await kirimSurelTiket(k); return "terkirim"; } catch (e) { console.error("Email tiket gagal:", e); return "gagal"; }
}

export async function konfirmasi(kode: string): Promise<Hasil<{ email: HasilEmail }>> {
  await wajibMasuk();
  try {
    const k = await ubahStatus(String(kode), "dikonfirmasi");
    // Sudah dikonfirmasi sebelumnya, misalnya dari perangkat lain: jangan kirim email dua kali.
    if (!k) return (await cariDenganKode(String(kode))) ? { email: "lewati" } : { galat: "Pesanan ini tidak ditemukan. Muat ulang halaman." };
    return { email: await surel(k) };
  } catch (e) { return gagal(e); }
}
export async function batalkan(kode: string): Promise<Hasil<{ ok: true }>> {
  await wajibMasuk();
  try { await ubahStatus(String(kode), "dibatalkan"); return { ok: true }; } catch (e) { return gagal(e); }
}
export async function kirimEmail(kode: string): Promise<Hasil<{ email: HasilEmail }>> {
  await wajibMasuk();
  try {
    const k = await cariDenganKode(String(kode));
    return k?.status === "dikonfirmasi" ? { email: await surel(k) } : { galat: "Tiket baru bisa dikirim setelah kunjungan dikonfirmasi." };
  } catch (e) { return gagal(e); }
}
