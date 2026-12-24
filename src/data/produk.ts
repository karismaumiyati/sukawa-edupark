import type { JenisGambar } from "@/components/ilustrasi/Gambar";
import type { NamaFoto } from "./foto";

export type Produk = { nama: string; teks: string; gambar: JenisGambar; foto?: NamaFoto; harga: number | null };

export const produk: Produk[] = [
  { nama: "Es krim susu kambing etawa", teks: "Kudapan dingin yang meraih penghargaan Krenova Kabupaten Magelang 2025.", gambar: "eskrim", foto: "es-krim", harga: null },
  { nama: "Susu bubuk", teks: "Susu kambing yang diolah menjadi bentuk bubuk.", gambar: "bubuk", foto: "susu-bubuk", harga: null },
  { nama: "Roti", teks: "Roti yang memakai susu sebagai salah satu bahannya.", gambar: "roti", foto: "roti-susu", harga: null },
];
