import { satwa } from "@/data/satwa";

export type Butir = { teks: string; href: string; anak?: { teks: string; href: string }[] };

export const menu: Butir[] = [
  { teks: "Beranda", href: "/" },
  { teks: "Satwa", href: "/satwa", anak: [{ teks: "Semua satwa", href: "/satwa" }, ...satwa.map((s) => ({ teks: s.nama, href: `/satwa/${s.slug}` }))] },
  { teks: "Informasi", href: "/konservasi", anak: [
    { teks: "Konservasi & Edukasi", href: "/konservasi" }, { teks: "Berita", href: "/berita" }, { teks: "Peta", href: "/peta" }, { teks: "Penghargaan", href: "/penghargaan" },
  ] },
  { teks: "Kontak", href: "/kontak" },
];
