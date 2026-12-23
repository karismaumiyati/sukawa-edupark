import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const nama = "sesi_admin";
const lama = 12 * 60 * 60;
const jendela = 15 * 60 * 1000;
const batasGagal = 8;

/** Kata sandi yang terlalu pendek dianggap belum diatur, supaya halaman admin tetap tertutup. */
const sandi = () => { const s = process.env.ADMIN_PASSWORD ?? ""; return s.length >= 10 ? s : null; };
export const sandiSiap = () => !!sandi();

const ringkas = (v: string) => createHash("sha256").update(v).digest();
const sama = (a: string, b: string) => timingSafeEqual(ringkas(a), ringkas(b));
const tanda = (habis: string, s: string) => createHmac("sha256", s).update(`sesi:${habis}`).digest("hex");

export async function sudahMasuk() {
  const s = sandi();
  const [habis, ttd] = ((await cookies()).get(nama)?.value ?? "").split(".");
  return !!s && !!habis && !!ttd && sama(ttd, tanda(habis, s)) && Number(habis) > Date.now();
}
export async function wajibMasuk() { if (!(await sudahMasuk())) redirect("/admin/masuk"); }

export async function cobaMasuk(isian: string): Promise<"ok" | "salah" | "terlalu-sering"> {
  const s = sandi();
  if (!s) return "salah";
  const h = await headers(), klien = await db(), kini = Date.now();
  const alamat = ringkas(h.get("x-forwarded-for")?.split(",")[0].trim() || "lokal").toString("hex");
  await klien.execute({ sql: "DELETE FROM gagal_masuk WHERE waktu < ?", args: [kini - jendela] });
  const { rows } = await klien.execute({ sql: "SELECT COUNT(*) AS n FROM gagal_masuk WHERE alamat = ?", args: [alamat] });
  if (Number(rows[0].n) >= batasGagal) return "terlalu-sering";
  if (!sama(isian, s)) {
    await klien.execute({ sql: "INSERT INTO gagal_masuk VALUES (?, ?)", args: [alamat, kini] });
    return "salah";
  }
  await klien.execute({ sql: "DELETE FROM gagal_masuk WHERE alamat = ?", args: [alamat] });
  const habis = String(kini + lama * 1000);
  (await cookies()).set(nama, `${habis}.${tanda(habis, s)}`, { httpOnly: true, sameSite: "lax", secure: h.get("x-forwarded-proto") === "https", path: "/admin", maxAge: lama });
  return "ok";
}
export async function hapusSesi() { (await cookies()).delete({ name: nama, path: "/admin" }); }
