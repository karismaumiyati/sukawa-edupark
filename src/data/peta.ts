/** Posisi titik adalah contoh. Sesuaikan x dan y (0–800, 0–500) dengan denah asli. */
export type Titik = { id: string; nama: string; teks: string; x: number; y: number };

export const titikPeta: Titik[] = [
  { id: "parkir", nama: "Parkir", teks: "Tempat kendaraan pengunjung. Tanyakan akses bus sebelum datang dengan rombongan.", x: 130, y: 405 },
  { id: "toko", nama: "Toko", teks: "Gerai produk olahan. Tanyakan ketersediaan produk pada hari kunjungan.", x: 285, y: 340 },
  { id: "toilet", nama: "Toilet", teks: "Letak dan jumlah toilet menunggu konfirmasi pengelola.", x: 420, y: 415 },
  { id: "kandang", nama: "Kandang", teks: "Tempat mengenal kambing etawa dan memberi pakan bersama petugas.", x: 500, y: 225 },
  { id: "pemerahan", nama: "Pemerahan", teks: "Tempat melihat urutan kerja peternak saat ada sesi pemerahan.", x: 655, y: 270 },
  { id: "pengolahan", nama: "Pengolahan susu", teks: "Tempat mengenal bentuk olahan susu, seperti es krim, susu bubuk, dan roti.", x: 660, y: 395 },
];
