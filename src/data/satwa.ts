import type { JenisGambar } from "@/components/ilustrasi/Gambar";
import type { NamaFoto } from "./foto";

export type Satwa = {
  slug: string;
  nama: string;
  kategori: "Dewasa" | "Anak";
  ringkas: string;
  deskripsi: string;
  gambar: JenisGambar;
  /** Nama foto dari data/foto.ts */
  foto?: NamaFoto;
  asal: string | null;
  makanan: string | null;
  ciriKhas: string | null;
  usiaHidup: string | null;
  jumlah: number | null;
  jadwal: string | null;
  titikPeta: string;
  amati: string;
  galeri: { gambar: JenisGambar; foto?: NamaFoto; teks: string }[];
};

const hijauan = "Hijauan yang disiapkan peternak";

export const satwa: Satwa[] = [
  {
    slug: "kambing-etawa", nama: "Kambing Etawa", kategori: "Dewasa", gambar: "etawa", foto: "kambing-etawa",
    ringkas: "Dari kambing inilah nama Sukawa berasal: Susu Kambing Etawa.",
    deskripsi: "Nama Sukawa merupakan singkatan dari Susu Kambing Etawa. Di kandang, perhatikan cara kambing memilih daun dan mengunyah makanannya.",
    asal: null, makanan: hijauan, ciriKhas: "Amati telinga, bulu, dan geraknya", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Daun mana yang dipilih kambing lebih dulu?",
    galeri: [
      { gambar: "etawa", foto: "kambing-etawa", teks: "Kambing etawa mengunyah daun" },
      { gambar: "etawa", foto: "mengunyah-rumput", teks: "Mengunyah rumput" },
      { gambar: "etawa", foto: "mata-etawa", teks: "Mata dan telinga dari dekat" },
      { gambar: "etawa", foto: "keluarga-etawa", teks: "Induk bersama anaknya" },
      { gambar: "etawa", foto: "induk-di-padang", teks: "Berjalan di lereng" },
      { gambar: "etawa", foto: "membawa-pakan", teks: "Peternak membawa pakan" },
    ],
  },
  {
    slug: "induk-perah", nama: "Induk Perah", kategori: "Dewasa", gambar: "induk", foto: "induk-perah",
    ringkas: "Induk yang susunya diperah, lalu diolah menjadi es krim dan produk lain.",
    deskripsi: "Perjalanan susu dimulai dari induk perah. Saat ada sesi pemerahan, perhatikan urutan kerja peternak serta cara mereka menjaga kebersihan tangan dan wadah susu.",
    asal: null, makanan: hijauan, ciriKhas: "Induk betina yang susunya diperah", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "pemerahan",
    amati: "Apa yang dibersihkan peternak sebelum memerah?",
    galeri: [
      { gambar: "induk", foto: "induk-perah", teks: "Induk perah" },
      { gambar: "induk", foto: "induk-minum", teks: "Waktunya minum" },
      { gambar: "induk", foto: "keluarga-etawa", teks: "Induk bersama anaknya" },
      { gambar: "induk", foto: "induk-di-padang", teks: "Berjalan di lereng" },
      { gambar: "induk", foto: "mengenal-pakan-kambing", teks: "Hijauan untuk pakan" },
      { gambar: "induk", foto: "susu-di-teras", teks: "Susu kambing" },
    ],
  },
  {
    slug: "pejantan", nama: "Pejantan", kategori: "Dewasa", gambar: "pejantan", foto: "pejantan",
    ringkas: "Kambing jantan dewasa. Bandingkan bentuk tubuhnya dengan induk perah.",
    deskripsi: "Pejantan adalah kambing jantan dewasa. Amati dari jarak yang ditunjukkan petugas, lalu bandingkan telinga, bulu, dan geraknya dengan induk perah.",
    asal: null, makanan: hijauan, ciriKhas: "Kambing jantan dewasa", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Apa bedanya pejantan dengan induk perah?",
    galeri: [
      { gambar: "pejantan", foto: "pejantan", teks: "Pejantan" },
      { gambar: "pejantan", foto: "pejantan-berjalan", teks: "Pejantan berjalan di padang" },
      { gambar: "pejantan", foto: "pejantan-di-lereng", teks: "Melihat dari lereng" },
      { gambar: "pejantan", foto: "pejantan-meramban", teks: "Menggapai daun di pohon" },
      { gambar: "pejantan", foto: "pejantan-di-pagar", teks: "Mengintip dari balik pagar" },
      { gambar: "pejantan", foto: "merawat-kambing-dan-kandang", teks: "Peternak merawat bulu kambing" },
    ],
  },
  {
    slug: "anak-kambing", nama: "Anak Kambing", kategori: "Anak", gambar: "anak", foto: "anak-kambing",
    ringkas: "Cari perbedaan yang terlihat antara anak kambing dan induknya.",
    deskripsi: "Apa perbedaan yang terlihat antara anak kambing dan induknya? Mulailah dari telinga, bulu, lalu cara mereka bergerak.",
    asal: null, makanan: null, ciriKhas: "Tubuhnya lebih kecil daripada induknya", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Bagian tubuh mana yang paling berbeda dari induknya?",
    galeri: [
      { gambar: "anak", foto: "anak-kambing", teks: "Anak kambing" },
      { gambar: "anak", foto: "bermain", teks: "Bermain di rumput" },
      { gambar: "anak", foto: "anak-beristirahat", teks: "Beristirahat di jerami" },
      { gambar: "anak", foto: "induk-dan-anak", teks: "Anak bersama induknya" },
      { gambar: "anak", foto: "mengunyah-rumput", teks: "Mengunyah rumput" },
      { gambar: "anak", foto: "tugas-menggambar-perjalanan-susu", teks: "Menggambar kambing sepulang berkunjung" },
    ],
  },
];

export const aturanAman = [
  "Ikuti arahan petugas saat berada di dekat ternak.",
  "Gunakan hanya pakan yang disediakan petugas.",
  "Dampingi anak selama sesi berlangsung.",
  "Tanyakan sesi yang tersedia sebelum berangkat, karena jadwal mengikuti kondisi hewan.",
];
