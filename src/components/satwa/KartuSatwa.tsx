import Link from "next/link";
import { Gambar } from "@/components/ilustrasi/Gambar";
import type { Satwa } from "@/data/satwa";

export function KartuSatwa({ s, tingkat: Judul = "h3" }: { s: Satwa; tingkat?: "h2" | "h3" }) {
  return (
    <article className="kartu-angkat relative flex h-full flex-col gap-2">
      <Gambar jenis={s.gambar} foto={s.foto} alt="" className="organik-3 aspect-[4/3]" />
      <Judul className="mt-2 text-[1.4375rem]"><Link href={`/satwa/${s.slug}`} draggable={false} className="after:absolute after:inset-0 hover:underline">{s.nama}</Link></Judul>
      <p>{s.ringkas}</p>
    </article>
  );
}
