import "server-only";
import type { InValue } from "@libsql/client";
import { db, type Kunjungan, type Status } from "./db";
import { hariIni } from "./format";

export const pilihanWaktu = { mendatang: "Mendatang", "hari-ini": "Hari ini", lewat: "Sudah lewat", semua: "Semua" } as const;
export const pilihanStatus = { menunggu: "Menunggu konfirmasi", dikonfirmasi: "Dikonfirmasi", dibatalkan: "Dibatalkan" } as const;
export type Saringan = { status: "" | Status; waktu: keyof typeof pilihanWaktu; jenis: "" | Kunjungan["jenis"]; cari: string; hal: number };
export const perHalaman = 50;

export async function simpanKunjungan(k: Kunjungan) {
  const kolom = Object.keys(k);
  await (await db()).execute({ sql: `INSERT INTO kunjungan (${kolom.join(", ")}) VALUES (${kolom.map(() => "?").join(", ")})`, args: Object.values(k) });
}

/** Kunjungan yang dibatalkan tetap tampil, tetapi orangnya tidak dihitung. */
const hadir = "CASE WHEN status <> 'dibatalkan' THEN jumlah ELSE 0 END";

async function satu(sql: string, args: InValue[]) {
  const { rows: [r] } = await (await db()).execute({ sql, args });
  return r ? ({ ...r } as unknown as Kunjungan) : null;
}
export const cariDenganToken = (token: string) => satu("SELECT * FROM kunjungan WHERE token = ?", [token]);
export const cariDenganKode = (kode: string) => satu("SELECT * FROM kunjungan WHERE kode = ?", [kode]);
/** Mengembalikan null bila kode tidak ada atau statusnya memang sudah itu. */
export const ubahStatus = (kode: string, status: Status) => satu("UPDATE kunjungan SET status = ? WHERE kode = ? AND status <> ? RETURNING *", [status, kode, status]);

export async function daftarKunjungan(s: Saringan) {
  const syarat = ["1 = 1"], args: InValue[] = [];
  if (s.waktu !== "semua") { syarat.push(`tanggal ${{ mendatang: ">=", "hari-ini": "=", lewat: "<" }[s.waktu]} ?`); args.push(hariIni()); }
  if (s.jenis) { syarat.push("jenis = ?"); args.push(s.jenis); }
  if (s.status) { syarat.push("status = ?"); args.push(s.status); }
  if (s.cari) {
    const pola = (v: string) => `%${v.replace(/[\\%_]/g, "\\$&")}%`;
    const kolom = ["nama", "lembaga", "kode"].map((c) => { args.push(pola(s.cari)); return `${c} LIKE ? ESCAPE '\\'`; });
    // Nomor disimpan berawalan 62, jadi pencarian 0812 perlu diubah dulu.
    const angka = s.cari.replace(/[\s+-]/g, "");
    if (/^\d{3,}$/.test(angka)) { kolom.push("telepon LIKE ?"); args.push(`%${angka.replace(/^0/, "62")}%`); }
    syarat.push(`(${kolom.join(" OR ")})`);
  }
  const di = `FROM kunjungan WHERE ${syarat.join(" AND ")}`;
  const urut = s.waktu === "lewat" || s.waktu === "semua" ? "DESC" : "ASC";
  const [isi, hitung] = await (await db()).batch([
    { sql: `SELECT *, SUM(${hadir}) OVER (PARTITION BY tanggal) AS orang_hari ${di} ORDER BY tanggal ${urut}, dibuat LIMIT ${perHalaman} OFFSET ?`, args: [...args, (s.hal - 1) * perHalaman] },
    { sql: `SELECT COUNT(*) AS pesanan, COALESCE(SUM(${hadir}), 0) AS orang ${di}`, args },
  ], "read");
  // Baris libSQL bukan objek biasa, jadi disalin.
  const baris = isi.rows.map((r) => ({ ...r }) as unknown as Kunjungan & { orang_hari: number });
  return { baris, pesanan: Number(hitung.rows[0].pesanan), orang: Number(hitung.rows[0].orang) };
}

export async function ringkasan() {
  const kini = hariIni();
  const pekan = new Date(Date.parse(kini) + 6 * 864e5).toISOString().slice(0, 10);
  const { rows: [r] } = await (await db()).execute({
    sql: `SELECT COALESCE(SUM(CASE WHEN tanggal = ? THEN jumlah END), 0) AS hari,
      COALESCE(SUM(CASE WHEN tanggal <= ? THEN jumlah END), 0) AS pekan,
      COALESCE(SUM(jumlah), 0) AS semua,
      COUNT(CASE WHEN status = 'menunggu' THEN 1 END) AS menunggu FROM kunjungan WHERE tanggal >= ? AND status <> 'dibatalkan'`,
    args: [kini, pekan, kini],
  });
  return { hari: Number(r.hari), pekan: Number(r.pekan), semua: Number(r.semua), menunggu: Number(r.menunggu) };
}
