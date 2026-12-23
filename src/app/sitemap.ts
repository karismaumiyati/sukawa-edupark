import type { MetadataRoute } from "next";
import { artikel } from "@/data/artikel";
import { satwa } from "@/data/satwa";
import { urlSitus } from "@/lib/situs";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/booking", "/satwa", "/konservasi", "/berita", "/peta", "/penghargaan", "/kontak", ...satwa.map((s) => `/satwa/${s.slug}`)].map((p) => ({ url: urlSitus + p })),
    ...artikel.map((a) => ({ url: `${urlSitus}/berita/${a.slug}`, lastModified: a.tanggal })),
  ];
}
