# Sukawa Edupark

Website eduwisata kambing etawa. Next.js (App Router), TypeScript, Tailwind CSS.

## Menjalankan

```
npm install
npm run dev
```

Buka http://localhost:3000. Untuk memeriksa hasil akhir: `npm run build`, lalu `npm start`.

## Mengisi data

Semua data ada di `src/data`. Nilai `null` tampil sebagai "Menunggu konfirmasi" di website.

| Berkas | Isi |
|---|---|
| `kontak.ts` | Alamat, jam buka, WhatsApp, email, Instagram |
| `harga.ts` | Harga tiket. Ubah `terkonfirmasi` menjadi `true` setelah dipastikan |
| `satwa.ts` | Satwa, fakta, jadwal, foto |
| `artikel.ts` | Berita dan artikel konservasi |
| `kegiatan.ts`, `produk.ts` | Kegiatan, bahan belajar, produk |
| `peta.ts` | Titik di denah |
| `penghargaan.ts` | Penghargaan dan mitra |

## Mengganti ilustrasi dengan foto

Semua gambar saat ini ilustrasi AI. Simpan foto WebP di `public/images/sukawa`, tambahkan nama dan keterangannya di `src/data/foto.ts`, lalu isi `foto: "nama-foto"` pada satwa, artikel, kegiatan, atau produk. Untuk mengganti foto yang sudah ada, timpa saja berkasnya dengan nama yang sama.

## Halaman admin

Pesanan dari `/booking` disimpan di database dan bisa dilihat di `/admin`.

1. Salin `.env.example` menjadi `.env.local`, lalu isi `ADMIN_PASSWORD` (paling sedikit 8 karakter).
2. Jalankan ulang website, buka http://localhost:3000/admin, lalu masuk.

Di komputer sendiri data tersimpan di `data/sukawa.db`. Berkas ini berisi data pribadi pengunjung dan tidak ikut ke GitHub.

### Konfirmasi, tiket online, dan email

Pesanan baru berstatus "Menunggu konfirmasi". Setelah admin memilih **Konfirmasi**, tiket di `/tiket/...` berlaku dan bisa dikirim:

- WhatsApp: tombol membuka obrolan dengan pesan dan tautan tiket yang sudah terisi, lalu admin menekan kirim.
- Email: terkirim otomatis kalau pelanggan mengisi email dan `EMAIL_PENGIRIM` serta `EMAIL_SANDI_APLIKASI` sudah diisi. Sandi aplikasi Gmail dibuat di https://myaccount.google.com/apppasswords.

### Printer thermal Bluetooth

Pakai Chrome atau Edge di Android, Windows, atau Mac. Tidak bisa di iPhone. Printer harus mendukung ESC/POS, lebar 58 atau 80 mm. Website harus dibuka lewat https atau localhost.

- **Sambungkan printer** untuk printer Bluetooth Low Energy (BLE).
- **Pilih printer yang sudah dipasangkan** untuk Bluetooth klasik. Pasangkan dulu di pengaturan perangkat. Setelah dipilih sekali, printer tersambung sendiri saat halaman dibuka lagi.

## Masih simulasi

Belum ada pembayaran di website, dan formulir kontak belum mengirim data ke mana pun.

## Deploy ke Vercel

Impor proyek di Vercel, lalu isi `NEXT_PUBLIC_SITE_URL` dengan alamat website agar sitemap dan Open Graph benar.

Isi juga `ADMIN_PASSWORD`, `TURSO_DATABASE_URL`, dan `TURSO_AUTH_TOKEN` dari database Turso (https://turso.tech). Tanpa database itu, pesanan di Vercel tidak bisa disimpan.
