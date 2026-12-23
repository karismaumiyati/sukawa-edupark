import type { Kunjungan } from "./db";
import { tanggalPanjang } from "./format";
import { urlSitus } from "./situs";

export const tautanTiket = (token: string) => `${urlSitus}/tiket/${token}`;
/** Tautan ke localhost tidak bisa dibuka dari HP pelanggan. */
export const tautanLokal = /\/\/(localhost|127\.)/.test(urlSitus);

export const pesanTiketTeks = (k: Kunjungan) =>
  `Halo ${k.nama}, kunjungan ke Sukawa Edupark sudah dikonfirmasi.\n\nTanggal: ${tanggalPanjang(k.tanggal)}\nJumlah: ${k.jumlah} orang\nKode: ${k.kode}\n\nBuka tiket: ${tautanTiket(k.token)}\n\nTunjukkan tiket ini kepada petugas saat datang.`;
export const tautanWa = (k: Kunjungan) => `https://wa.me/${k.telepon}?text=${encodeURIComponent(pesanTiketTeks(k))}`;
export const tautanSurel = (k: Kunjungan) => `mailto:${encodeURIComponent(k.email)}?subject=${encodeURIComponent(`Tiket Sukawa Edupark ${k.kode}`)}&body=${encodeURIComponent(pesanTiketTeks(k))}`;
