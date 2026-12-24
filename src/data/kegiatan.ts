import type { JenisGambar } from "@/components/ilustrasi/Gambar";
import type { NamaFoto } from "./foto";

export type Kegiatan = { judul: string; teks: string; gambar: JenisGambar; foto?: NamaFoto; tautan: string; diBeranda: boolean };

export const kegiatan: Kegiatan[] = [
  { judul: "Mengenal kambing etawa", teks: "Amati telinga, bulu, dan gerak kambing. Apa perbedaan yang terlihat antara anak kambing dan induknya?", gambar: "keluarga", foto: "mengenal-etawa", tautan: "/satwa/kambing-etawa", diBeranda: true },
  { judul: "Memberi pakan", teks: "Kenali hijauan yang diberikan peternak. Saat sesi berlangsung, gunakan pakan yang disediakan petugas.", gambar: "pakan", foto: "memberi-pakan", tautan: "/berita/mengenal-pakan-kambing", diBeranda: true },
  { judul: "Belajar tentang pemerahan", teks: "Mengapa peternak perlu menjaga kebersihan tangan dan wadah susu? Perhatikan urutan kerjanya saat ada sesi.", gambar: "perah", foto: "pemerahan", tautan: "/satwa/induk-perah", diBeranda: true },
  { judul: "Mengamati perawatan", teks: "Cari tahu bagaimana peternak menjaga kebersihan kandang dan memandikan kambing.", gambar: "kandang", foto: "merawat-kambing-dan-kandang", tautan: "/berita/merawat-kambing-dan-kandang", diBeranda: false },
  { judul: "Menelusuri olahan susu", teks: "Ikuti perjalanan susu setelah diperah dan kenali bentuk olahannya, seperti es krim, susu bubuk, dan roti.", gambar: "eskrim", foto: "mencicipi-es-krim", tautan: "/berita/es-krim-sukawa-juara-krenova", diBeranda: false },
];

export const bahanBelajar = [
  { jenjang: "PAUD dan TK", teks: "Sebutkan bagian tubuh kambing, tirukan suaranya, dan kenali pakan dari bentuk daun." },
  { jenjang: "SD", teks: "Urutkan gambar pakan, kambing, pemerahan, dan olahan susu." },
  { jenjang: "SMP dan SMA", teks: "Bandingkan pemanfaatan susu dan kotoran ternak, lalu gambar hubungan kandang dengan kebun." },
  { jenjang: "Mahasiswa dan komunitas", teks: "Usulkan topik seperti pengelolaan pakan, pencatatan produksi, atau pemasaran hasil ternak." },
];
