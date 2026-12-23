import type { JenisGambar } from "@/components/ilustrasi/Gambar";

export type Produk = { nama: string; teks: string; gambar: JenisGambar; harga: number | null };

export const produk: Produk[] = [
  { nama: "Es krim susu kambing etawa", teks: "Kudapan dingin yang meraih penghargaan Krenova Kabupaten Magelang 2025.", gambar: "eskrim", harga: null },
  { nama: "Susu bubuk", teks: "Susu kambing yang diolah menjadi bentuk bubuk.", gambar: "bubuk", harga: null },
  { nama: "Roti", teks: "Roti yang memakai susu sebagai salah satu bahannya.", gambar: "roti", harga: null },
];
