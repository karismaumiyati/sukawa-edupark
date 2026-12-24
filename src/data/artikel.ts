import type { JenisGambar } from "@/components/ilustrasi/Gambar";
import type { NamaFoto } from "./foto";
import type { TanyaJawab } from "./faq";

export type Kategori = "Kabar Sukawa" | "Perawatan" | "Pakan" | "Pupuk" | "Lingkungan" | "Kunjungan";
export type Bagian = { judul: string; paragraf: string[]; daftar?: string[]; tabel?: { kepala: string[]; baris: string[][] } };
export type Artikel = {
  slug: string; judul: string; kategori: Kategori; gambar: JenisGambar; foto?: NamaFoto;
  tanggal: string; cuplikan: string; pembuka: string; bagian: Bagian[]; faq?: TanyaJawab[]; konservasi?: boolean;
};

/** Tanggal revisi naskah. Ganti per artikel dengan tanggal terbit sebenarnya. */
const naskah = "2026-12-23";

export const artikel: Artikel[] = [
  {
    slug: "kerja-sama-dengan-sucofindo", judul: "SUCOFINDO mendukung pusat pelatihan di Sukawa Edupark", kategori: "Kabar Sukawa", gambar: "kerjasama", foto: "kerja-sama-dengan-sucofindo", tanggal: naskah,
    cuplikan: "Dukungan melalui program TJSL mencakup pusat pelatihan, perawatan ternak, dan fasilitas pengolahan susu.",
    pembuka: "Pada 8 Agustus 2026, Sukawa Edupark memulai kerja sama dengan PT SUCOFINDO (Persero) melalui program Tanggung Jawab Sosial dan Lingkungan (TJSL).",
    bagian: [
      { judul: "Apa saja yang didukung?", paragraf: ["Kerja sama ini mencakup tiga pekerjaan."], daftar: ["Pengembangan pusat pelatihan.", "Perbaikan tata cara perawatan ternak yang memperhatikan kesejahteraan hewan.", "Penyediaan fasilitas pengolahan susu."] },
      { judul: "Ruang untuk belajar bersama", paragraf: ["Sekolah, perguruan tinggi, dan komunitas dapat mengajukan topik belajar atau penelitian terapan, mulai dari pakan dan pemeliharaan ternak hingga pengolahan susu.", "Sampaikan tujuan, jumlah peserta, dan waktu yang diusulkan agar tim dapat menilai kesesuaiannya."] },
    ],
  },
  {
    slug: "sukawa-edupark-dibuka", judul: "Sukawa Edupark dibuka di Kebonlegi", kategori: "Kabar Sukawa", gambar: "gerbang", foto: "sukawa-edupark-dibuka", tanggal: naskah,
    cuplikan: "Sejak 7 Februari 2026, keluarga bisa mengenal ternak dan olahan susu di lereng Gunung Sumbing.",
    pembuka: "Sukawa Edupark resmi diluncurkan pada 7 Februari 2026 di Desa Kebonlegi, Kecamatan Kaliangkrik, Kabupaten Magelang.",
    bagian: [
      { judul: "Yang bisa dikenal pengunjung", paragraf: ["Di lereng Gunung Sumbing, keluarga dapat mengenal ternak, mempelajari pengolahan susu, dan menikmati kuliner setempat."], daftar: ["Kambing etawa dan pakannya.", "Pekerjaan peternak di kandang.", "Olahan susu, seperti es krim, susu bubuk, dan roti."] },
      { judul: "Perjalanan Sukawa", paragraf: ["Edupark tumbuh dari gagasan mengenalkan susu kambing lewat es krim."], tabel: { kepala: ["Waktu", "Peristiwa"], baris: [["2025", "Es krim susu kambing etawa meraih Juara I Krenova Kabupaten Magelang"], ["7 Februari 2026", "Sukawa Edupark dibuka"], ["8 Agustus 2026", "Kerja sama dengan PT SUCOFINDO (Persero)"]] } },
    ],
    faq: [{ tanya: "Di mana lokasi Sukawa Edupark?", jawab: "Di Jl. Raya Bandongan–Mangli, Desa Kebonlegi, Kecamatan Kaliangkrik, Kabupaten Magelang." }, { tanya: "Apakah ini sama dengan gerai es krim di Sawitan?", jawab: "Tidak. Gerai Sawitan berada di Kecamatan Mungkid, sedangkan wisata peternakan ada di Kebonlegi." }],
  },
  {
    slug: "es-krim-sukawa-juara-krenova", judul: "Berawal dari es krim susu kambing", kategori: "Kabar Sukawa", gambar: "eskrim", foto: "es-krim-sukawa-juara-krenova", tanggal: naskah,
    cuplikan: "Es krim Sukawa meraih Juara I Krenova 2025. Dari sinilah gagasan wisata edukasi berkembang.",
    pembuka: "Bagaimana caranya agar anak-anak tertarik mencoba susu kambing etawa? Di Sukawa, jawabannya bermula dari es krim.",
    bagian: [
      { judul: "Juara I Krenova 2025", paragraf: ["Inovasi es krim susu kambing etawa meraih Juara I Krenova Kabupaten Magelang dalam kategori Agribisnis dan Ketahanan Pangan. Gagasan untuk mengenalkan susu kambing kemudian berkembang menjadi wisata edukasi."] },
      { judul: "Satu bahan, beragam olahan", paragraf: ["Lewat makanan yang akrab bagi anak-anak, keluarga dapat bertanya tentang asal bahan dan cara pengolahannya."], tabel: { kepala: ["Olahan", "Yang bisa dibandingkan"], baris: [["Es krim", "Susu dalam bentuk kudapan dingin"], ["Susu bubuk", "Susu dalam bentuk bubuk"], ["Roti", "Susu sebagai salah satu bahan"]] } },
    ],
  },
  {
    slug: "kandang-membantu-kebun", judul: "Bagaimana kandang membantu kebun?", kategori: "Lingkungan", gambar: "kebun", foto: "kandang-membantu-kebun", tanggal: naskah, konservasi: true,
    cuplikan: "Kandang dan kebun saling memberi. Hubungan ini menjadi contoh sederhana ekonomi sirkular.",
    pembuka: "Kambing makan hijauan yang tumbuh di kebun. Kotorannya kembali ke kebun sebagai pupuk. Hubungan antara keduanya menjadi contoh sederhana ekonomi sirkular.",
    bagian: [
      { judul: "Satu putaran dari kebun ke kandang", paragraf: ["Putaran ini terdiri atas empat langkah."], daftar: ["Peternak menyiapkan hijauan sebagai pakan kambing.", "Kotoran ternak dikumpulkan dan diolah menjadi pupuk.", "Pupuk dimanfaatkan untuk menanam hijauan.", "Hijauan yang dipanen kembali menjadi pakan ternak."] },
      { judul: "Peran warga sekitar", paragraf: ["Warga terlibat dalam kegiatan produksi dan wisata. Saat pengunjung mengenal cara merawat kambing atau mencoba olahan susu, mereka juga mengenal keterampilan masyarakat di balik produk lokal Magelang."] },
    ],
  },
  {
    slug: "merawat-kambing-dan-kandang", judul: "Melihat peternak merawat kambing dan kandangnya", kategori: "Perawatan", gambar: "kandang", foto: "merawat-kambing-dan-kandang", tanggal: naskah, konservasi: true,
    cuplikan: "Kebersihan kandang dan memandikan kambing adalah bagian dari pekerjaan peternak.",
    pembuka: "Merawat kambing tidak berhenti pada memberi makan. Cari tahu bagaimana peternak menjaga kebersihan kandang dan memandikan kambing.",
    bagian: [
      { judul: "Yang bisa diamati anak", paragraf: ["Ajak anak mencari jawaban atas pertanyaan ini di kandang."], daftar: ["Bagaimana peternak membersihkan kandang?", "Bagaimana kambing bergerak saat dimandikan?", "Mengapa tangan dan wadah susu perlu dijaga kebersihannya?"] },
      { judul: "Mengikuti kondisi hewan", paragraf: ["Kegiatan mengikuti jadwal peternak, kondisi hewan, dan arahan petugas. Tanyakan lebih dahulu sesi yang tersedia, terutama jika ingin ikut memandikan kambing."] },
    ],
  },
  {
    slug: "mengenal-pakan-kambing", judul: "Apa yang dimakan kambing hari ini?", kategori: "Pakan", gambar: "pakan", foto: "mengenal-pakan-kambing", tanggal: naskah, konservasi: true,
    cuplikan: "Ajak anak mengenali hijauan dan memperhatikan cara kambing memilih daun.",
    pembuka: "“Apa yang dimakan kambing hari ini?” Pertanyaan sederhana ini bisa menjadi awal kunjungan yang seru.",
    bagian: [
      { judul: "Perhatikan cara kambing makan", paragraf: ["Lihat cara kambing memilih daun dan mengunyah makanannya. Untuk anak yang lebih kecil, mulailah dengan mengenali pakan dari bentuk daunnya."] },
      { judul: "Saat sesi memberi pakan", paragraf: ["Sebelum mendekat ke kambing, ingat dua hal ini."], daftar: ["Gunakan pakan yang disediakan petugas.", "Ikuti arahan petugas untuk berinteraksi dengan ternak."] },
    ],
  },
  {
    slug: "kotoran-ternak-menjadi-pupuk", judul: "Dari kotoran ternak menjadi pupuk", kategori: "Pupuk", gambar: "pupuk", foto: "kotoran-ternak-menjadi-pupuk", tanggal: naskah, konservasi: true,
    cuplikan: "Kotoran ternak diolah menjadi pupuk, lalu dipakai untuk menumbuhkan hijauan berikutnya.",
    pembuka: "Kotoran ternak dapat diolah menjadi pupuk untuk tanaman pakan. Dengan begitu, tanaman yang tumbuh di kebun kembali memberi makan kambing.",
    bagian: [
      { judul: "Apa yang masuk, apa yang keluar", paragraf: ["Tabel ini membantu anak melihat hubungan kandang dengan kebun."], tabel: { kepala: ["Tempat", "Menerima", "Memberi"], baris: [["Kandang", "Hijauan untuk pakan", "Susu dan kotoran ternak"], ["Kebun", "Pupuk dari kotoran ternak", "Hijauan untuk pakan"]] } },
      { judul: "Tugas untuk siswa SMP dan SMA", paragraf: ["Bandingkan pemanfaatan susu dan kotoran ternak, lalu gambarlah hubungan kandang dengan kebun."] },
    ],
  },
  {
    slug: "menyiapkan-kunjungan-sekolah", judul: "Menyiapkan kunjungan sekolah ke Sukawa", kategori: "Kunjungan", gambar: "belajar", foto: "menyiapkan-kunjungan-sekolah", tanggal: naskah,
    cuplikan: "Data yang perlu disiapkan guru dan bahan belajar untuk setiap jenjang.",
    pembuka: "Merencanakan kunjungan sekolah? Siapkan tanggal, jenjang kelas, dan jumlah peserta agar tim Sukawa dapat membantu menyesuaikan kegiatan.",
    bagian: [
      { judul: "Data yang perlu disampaikan", paragraf: ["Kirimkan data berikut saat memesan."], daftar: ["Nama sekolah dan jenjang kelas.", "Jumlah siswa dan pendamping.", "Pilihan tanggal.", "Tujuan pembelajaran.", "Jenis kendaraan, agar tim dapat memberi arahan akses."] },
      { judul: "Bahan belajar per jenjang", paragraf: ["Pilih kegiatan yang sesuai dengan usia siswa."], tabel: { kepala: ["Jenjang", "Kegiatan"], baris: [["PAUD dan TK", "Menyebutkan bagian tubuh kambing, menirukan suaranya, dan mengenali pakan dari bentuk daun"], ["SD", "Mengurutkan gambar pakan, kambing, pemerahan, dan olahan susu"], ["SMP dan SMA", "Membandingkan pemanfaatan susu dan kotoran ternak"], ["Mahasiswa dan komunitas", "Mengusulkan topik, misalnya pengelolaan pakan atau pemasaran hasil ternak"]] } },
    ],
    faq: [{ tanya: "Apakah semua siswa bisa ikut memerah susu?", jawab: "Kesempatan praktik bergantung pada jadwal pemerahan, kondisi ternak, dan arahan petugas. Pastikan sesi ini tersedia sebelum memasukkannya ke agenda kelas." }],
  },
  {
    slug: "tugas-menggambar-perjalanan-susu", judul: "Menggambar perjalanan susu sepulang dari Sukawa", kategori: "Kunjungan", gambar: "perah", foto: "tugas-menggambar-perjalanan-susu", tanggal: naskah,
    cuplikan: "Satu tugas rumah sederhana agar anak menceritakan kembali yang dilihatnya di kandang.",
    pembuka: "Sepulang dari Sukawa, ajak anak menggambar perjalanan susu dari rumput hingga es krim.",
    bagian: [
      { judul: "Urutan gambarnya", paragraf: ["Anak boleh menggambar dalam empat kotak."], daftar: ["Rumput dan hijauan di kebun.", "Kambing yang sedang makan.", "Peternak yang memerah susu.", "Es krim susu kambing."] },
      { judul: "Ceritakan kembali", paragraf: ["Setelah selesai, minta anak menceritakan satu hal yang dilakukan peternak setiap hari."] },
    ],
  },
];
