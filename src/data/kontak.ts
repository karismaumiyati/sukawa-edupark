/** Isi `null` berarti belum dikonfirmasi: website menampilkan "Menunggu konfirmasi". */
export const kontak = {
  nama: "Sukawa Edupark",
  alamat: "Jl. Raya Bandongan–Mangli, Desa Kebonlegi, Kecamatan Kaliangkrik, Kabupaten Magelang, Jawa Tengah.",
  alamatTerurai: {
    jalan: "Jl. Raya Bandongan–Mangli, Desa Kebonlegi, Kecamatan Kaliangkrik",
    kabupaten: "Kabupaten Magelang",
    provinsi: "Jawa Tengah",
  },
  peta: "https://www.google.com/maps/search/?api=1&query=Sukawa+Edupark+Kebonlegi+Kaliangkrik&query_place_id=ChIJNcXwYwCbei4RPsZeer58o7k",
  petaSematan: "https://www.google.com/maps?q=Sukawa+Edupark+Kebonlegi+Kaliangkrik&hl=id&output=embed",
  /** Contoh isi: "Setiap hari, 08.00–16.00 WIB" */
  jamBuka: null as string | null,
  /** Angka saja dengan awalan 62, contoh bentuk: "628xxxxxxxxxx" */
  whatsapp: null as string | null,
  telepon: null as string | null,
  email: null as string | null,
  /** Nama akun tanpa @ */
  instagram: null as string | null,
  gerai: "Sukawa Ice Cream Etawa Milk berada di Jl. Soekarno Hatta, Sawitan, Kecamatan Mungkid, Kabupaten Magelang.",
};
