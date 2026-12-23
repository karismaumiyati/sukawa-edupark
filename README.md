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

Simpan foto WebP di `public/images`, lalu isi `foto: "/images/nama-foto.webp"` pada satwa atau artikel.

## Masih simulasi

Pembayaran, e-tiket, dan formulir kontak belum mengirim data ke mana pun.

## Deploy ke Vercel

Impor proyek di Vercel, lalu isi `NEXT_PUBLIC_SITE_URL` dengan alamat website agar sitemap dan Open Graph benar.
