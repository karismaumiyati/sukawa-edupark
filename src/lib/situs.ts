import type { Metadata } from "next";

export const urlSitus = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export function buatMeta(judul: string, deskripsi: string, path: string, jenis: "website" | "article" = "website"): Metadata {
  return {
    title: judul,
    description: deskripsi,
    alternates: { canonical: path },
    openGraph: { title: judul, description: deskripsi, url: path, type: jenis, locale: "id_ID", siteName: "Sukawa Edupark", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: judul, description: deskripsi, images: ["/opengraph-image"] },
  };
}
