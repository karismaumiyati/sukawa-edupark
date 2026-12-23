import "server-only";
import { mkdirSync } from "node:fs";
import { createClient, type Client } from "@libsql/client";

export type Jenis = "keluarga" | "rombongan";
export type Status = "menunggu" | "dikonfirmasi" | "dibatalkan";
export type Kunjungan = {
  kode: string; dibuat: string; jenis: Jenis; tanggal: string; nama: string; telepon: string;
  lembaga: string; jenjang: string; kendaraan: string; tujuan: string;
  jumlah: number; siswa: number; pendamping: number; total: number;
  email: string; status: Status;
  /** Bagian rahasia dari alamat tiket online. */
  token: string;
};

const skema = [
  `CREATE TABLE IF NOT EXISTS kunjungan (
    kode TEXT PRIMARY KEY, dibuat TEXT NOT NULL, jenis TEXT NOT NULL, tanggal TEXT NOT NULL,
    nama TEXT NOT NULL, telepon TEXT NOT NULL, lembaga TEXT NOT NULL, jenjang TEXT NOT NULL,
    kendaraan TEXT NOT NULL, tujuan TEXT NOT NULL, jumlah INTEGER NOT NULL, siswa INTEGER NOT NULL,
    pendamping INTEGER NOT NULL, total INTEGER NOT NULL)`,
  "CREATE INDEX IF NOT EXISTS kunjungan_tanggal ON kunjungan (tanggal)",
  "CREATE TABLE IF NOT EXISTS gagal_masuk (alamat TEXT NOT NULL, waktu INTEGER NOT NULL)",
];

/** Kolom yang ditambahkan setelah versi pertama. Database lama dilengkapi saat website dijalankan. */
const kolomBaru = { email: "''", status: "'menunggu'", token: "''" };

let siap: Promise<Client> | undefined;

/** Turso bila TURSO_DATABASE_URL diisi. Tanpa itu, berkas data/sukawa.db di komputer ini. */
export function db() {
  siap ??= buka().catch((e) => { siap = undefined; throw e; });
  return siap;
}

async function buka() {
  const url = process.env.TURSO_DATABASE_URL;
  // Berkas di server Vercel tidak bertahan, jadi lebih baik gagal daripada pesanan hilang diam-diam.
  if (!url && process.env.VERCEL) throw new Error("TURSO_DATABASE_URL belum diisi.");
  if (!url) mkdirSync("data", { recursive: true });
  const klien = createClient({ url: url || "file:data/sukawa.db", authToken: process.env.TURSO_AUTH_TOKEN });
  await klien.batch(skema, "write");
  const ada = (await klien.execute("PRAGMA table_info(kunjungan)")).rows.map((r) => r.name);
  for (const [k, v] of Object.entries(kolomBaru)) if (!ada.includes(k)) {
    // Dua server bisa melengkapi bersamaan; yang kedua boleh gagal karena kolomnya sudah ada.
    await klien.execute(`ALTER TABLE kunjungan ADD COLUMN ${k} TEXT NOT NULL DEFAULT ${v}`).catch((e) => { if (!/duplicate column/i.test(String(e))) throw e; });
  }
  await klien.batch([
    "UPDATE kunjungan SET token = lower(hex(randomblob(16))) WHERE token = ''",
    "CREATE UNIQUE INDEX IF NOT EXISTS kunjungan_token ON kunjungan (token)",
  ], "write");
  return klien;
}
