import type { JenisGambar } from "@/components/ilustrasi/Gambar";

export type Satwa = {
  slug: string;
  nama: string;
  kategori: "Dewasa" | "Anak";
  ringkas: string;
  deskripsi: string;
  gambar: JenisGambar;
  /** Letakkan foto di public/images lalu isi, contoh: "/images/induk-perah.webp" */
  foto?: string;
  asal: string | null;
  makanan: string | null;
  ciriKhas: string | null;
  usiaHidup: string | null;
  jumlah: number | null;
  jadwal: string | null;
  titikPeta: string;
  amati: string;
  galeri: { gambar: JenisGambar; teks: string }[];
};

const hijauan = "Hijauan yang disiapkan peternak";

export const satwa: Satwa[] = [
  {
    slug: "kambing-etawa", nama: "Kambing Etawa", kategori: "Dewasa", gambar: "etawa",
    ringkas: "Dari kambing inilah nama Sukawa berasal: Susu Kambing Etawa.",
    deskripsi: "Nama Sukawa merupakan singkatan dari Susu Kambing Etawa. Di kandang, perhatikan cara kambing memilih daun dan mengunyah makanannya.",
    asal: null, makanan: hijauan, ciriKhas: "Amati telinga, bulu, dan geraknya", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Daun mana yang dipilih kambing lebih dulu?",
    galeri: [
      { gambar: "etawa", teks: "Kambing etawa di lereng" }, { gambar: "pakan", teks: "Kambing dan hijauan" }, { gambar: "kandang", teks: "Kandang kambing" },
      { gambar: "keluarga", teks: "Induk bersama anaknya" }, { gambar: "kebun", teks: "Kebun hijauan pakan" }, { gambar: "gerbang", teks: "Sukawa di lereng Gunung Sumbing" },
    ],
  },
  {
    slug: "induk-perah", nama: "Induk Perah", kategori: "Dewasa", gambar: "induk",
    ringkas: "Induk yang susunya diperah, lalu diolah menjadi es krim dan produk lain.",
    deskripsi: "Perjalanan susu dimulai dari induk perah. Saat ada sesi pemerahan, perhatikan urutan kerja peternak serta cara mereka menjaga kebersihan tangan dan wadah susu.",
    asal: null, makanan: hijauan, ciriKhas: "Induk betina yang susunya diperah", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "pemerahan",
    amati: "Apa yang dibersihkan peternak sebelum memerah?",
    galeri: [
      { gambar: "induk", teks: "Induk perah" }, { gambar: "perah", teks: "Wadah susu saat pemerahan" }, { gambar: "keluarga", teks: "Induk bersama anaknya" },
      { gambar: "pakan", teks: "Hijauan untuk induk" }, { gambar: "kandang", teks: "Kandang yang dijaga bersih" }, { gambar: "eskrim", teks: "Es krim susu kambing" },
    ],
  },
  {
    slug: "pejantan", nama: "Pejantan", kategori: "Dewasa", gambar: "pejantan",
    ringkas: "Kambing jantan dewasa. Bandingkan bentuk tubuhnya dengan induk perah.",
    deskripsi: "Pejantan adalah kambing jantan dewasa. Amati dari jarak yang ditunjukkan petugas, lalu bandingkan telinga, bulu, dan geraknya dengan induk perah.",
    asal: null, makanan: hijauan, ciriKhas: "Kambing jantan dewasa", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Apa bedanya pejantan dengan induk perah?",
    galeri: [
      { gambar: "pejantan", teks: "Pejantan di lereng" }, { gambar: "kandang", teks: "Kandang kambing" }, { gambar: "pakan", teks: "Waktu makan hijauan" },
      { gambar: "etawa", teks: "Kambing etawa" }, { gambar: "kebun", teks: "Kebun hijauan pakan" }, { gambar: "gerbang", teks: "Sukawa di lereng Gunung Sumbing" },
    ],
  },
  {
    slug: "anak-kambing", nama: "Anak Kambing", kategori: "Anak", gambar: "anak",
    ringkas: "Cari perbedaan yang terlihat antara anak kambing dan induknya.",
    deskripsi: "Apa perbedaan yang terlihat antara anak kambing dan induknya? Mulailah dari telinga, bulu, lalu cara mereka bergerak.",
    asal: null, makanan: null, ciriKhas: "Tubuhnya lebih kecil daripada induknya", usiaHidup: null, jumlah: null, jadwal: null, titikPeta: "kandang",
    amati: "Bagian tubuh mana yang paling berbeda dari induknya?",
    galeri: [
      { gambar: "anak", teks: "Anak kambing" }, { gambar: "keluarga", teks: "Anak bersama induknya" }, { gambar: "kandang", teks: "Kandang kambing" },
      { gambar: "induk", teks: "Induk kambing" }, { gambar: "kebun", teks: "Kebun hijauan" }, { gambar: "belajar", teks: "Menggambar kambing sepulang berkunjung" },
    ],
  },
];

export const aturanAman = [
  "Ikuti arahan petugas saat berada di dekat ternak.",
  "Gunakan hanya pakan yang disediakan petugas.",
  "Dampingi anak selama sesi berlangsung.",
  "Tanyakan sesi yang tersedia sebelum berangkat, karena jadwal mengikuti kondisi hewan.",
];
