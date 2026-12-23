import { tanggalPanjang, rupiah } from "./format";
import { matriksQR } from "./qr";

export type Struk = { kode: string; tanggal: string; nama: string; lembaga: string; jumlah: number; siswa: number; pendamping: number; total: number; hargaContoh: boolean; tautan: string };
export type Lebar = 58 | 80;

/** Printer thermal hanya mengenal huruf dasar, jadi aksen dibuang dan huruf lain menjadi "?". */
const dasar = (v: string) => v.replace(/[–—]/g, "-").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7e]/g, "?");

function lipat(v: string, lebar: number) {
  const baris: string[] = [];
  let kini = "";
  for (let kata of dasar(v).split(/\s+/)) {
    if (kini && kini.length + 1 + kata.length > lebar) { baris.push(kini); kini = ""; }
    while (kata.length > lebar) { baris.push(kata.slice(0, lebar)); kata = kata.slice(lebar); }
    kini = kini ? `${kini} ${kata}` : kata;
  }
  return [...baris, kini];
}

/** Menyusun perintah ESC/POS untuk satu tiket. */
export function susunStruk(s: Struk, lebar: Lebar) {
  const kolom = lebar === 58 ? 32 : 48, titik = lebar === 58 ? 384 : 576;
  const keluar: number[] = [];
  const tulis = (v: string) => { for (const c of v) keluar.push(c.charCodeAt(0)); keluar.push(10); };
  const teks = (v: string) => lipat(v, kolom).forEach(tulis);
  const tengah = (ya: boolean) => keluar.push(0x1b, 0x61, ya ? 1 : 0);
  const tebal = (ya: boolean) => keluar.push(0x1b, 0x45, ya ? 1 : 0);
  const besar = (ya: boolean) => keluar.push(0x1d, 0x21, ya ? 0x11 : 0);
  const garis = () => tulis("-".repeat(kolom));
  const pasang = (k: string, v: string) => { const isi = dasar(v); if (k.length + 1 + isi.length <= kolom) tulis(k + " ".repeat(kolom - k.length - isi.length) + isi); else { tulis(k); lipat(v, kolom - 2).forEach((b) => tulis("  " + b)); } };

  keluar.push(0x1b, 0x40);
  tengah(true); besar(true); tulis("SUKAWA EDUPARK"); besar(false);
  tulis("Tiket kunjungan"); tengah(false); garis();
  tebal(true); pasang("Tanggal", tanggalPanjang(s.tanggal)); pasang("Jumlah", `${s.jumlah} orang`); tebal(false);
  if (s.lembaga) { pasang("Lembaga", s.lembaga); pasang("Siswa/anggota", String(s.siswa)); pasang("Pendamping", String(s.pendamping)); }
  pasang("Nama", s.nama);
  pasang("Total", rupiah(s.total));
  if (s.hargaContoh) tulis("(harga contoh)");
  garis();

  // QR sebagai gambar, karena banyak printer kecil tidak punya perintah QR sendiri.
  const { size, gelap } = matriksQR(s.tautan);
  const skala = Math.max(3, Math.floor(300 / size)), sisi = size * skala, geser = Math.floor((titik - sisi) / 2), bita = titik / 8;
  keluar.push(0x1d, 0x76, 0x30, 0, bita, 0, sisi & 255, sisi >> 8);
  for (let y = 0; y < sisi; y++) for (let b = 0; b < bita; b++) {
    let v = 0;
    for (let i = 0; i < 8; i++) if (gelap(Math.floor((b * 8 + i - geser) / skala), Math.floor(y / skala))) v |= 0x80 >> i;
    keluar.push(v);
  }
  keluar.push(10);
  tengah(true); tebal(true); tulis(s.kode); tebal(false);
  teks("Tunjukkan tiket ini kepada petugas."); tengah(false);
  keluar.push(0x1b, 0x64, 4);
  if (lebar === 80) keluar.push(0x1d, 0x56, 0x42, 0);
  return new Uint8Array(keluar);
}
