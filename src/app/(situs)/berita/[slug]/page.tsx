import Link from "next/link";
import { notFound } from "next/navigation";
import { KartuArtikel } from "@/components/berita/KartuArtikel";
import { foto } from "@/data/foto";
import { Gambar } from "@/components/ilustrasi/Gambar";
import { Ikon } from "@/components/ilustrasi/Ikon";
import { DaftarTanya, JsonLd } from "@/components/ui/DaftarTanya";
import { artikel } from "@/data/artikel";
import { tanggalPanjang } from "@/lib/format";
import { buatMeta, urlSitus } from "@/lib/situs";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => artikel.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = artikel.find((x) => x.slug === slug);
  return a ? buatMeta(a.judul, a.cuplikan, `/berita/${a.slug}`, "article") : {};
}

export default async function Halaman({ params }: Props) {
  const { slug } = await params;
  const i = artikel.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const a = artikel[i], sebelum = artikel[i - 1], sesudah = artikel[i + 1];
  const terkait = [...artikel.filter((x) => x !== a && x.kategori === a.kategori), ...artikel.filter((x) => x !== a && x.kategori !== a.kategori)].slice(0, 3);
  const url = `${urlSitus}/berita/${a.slug}`, u = encodeURIComponent(url), t = encodeURIComponent(a.judul);
  const bagikan = [["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`], ["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ["WhatsApp", `https://wa.me/?text=${t}%20${u}`], ["Telegram", `https://t.me/share/url?url=${u}&text=${t}`]];
  return (
    <>
      <article className="mx-auto w-full max-w-[calc(700px+2.5rem)] px-5 pt-10 md:pt-14">
        <p><Link href="/berita" className="tautan py-2">Berita</Link>, {a.kategori}</p>
        <h1 className="mt-3">{a.judul}</h1>
        <p className="mt-3"><time dateTime={a.tanggal}>{tanggalPanjang(a.tanggal)}</time></p>
        <Gambar jenis={a.gambar} foto={a.foto} alt={`Ilustrasi untuk artikel ${a.judul}`} utama sizes="700px" className="organik-3 mt-7 aspect-[16/10]" />
        {a.foto && <p className="mt-2 text-base">Gambar: ilustrasi AI, bukan foto kejadian.</p>}
        <p className="mt-8 text-xl leading-normal font-semibold">{a.pembuka}</p>
        {a.bagian.map((b) => (
          <section key={b.judul} className="mt-9 flex flex-col gap-4">
            <h2 className="text-[1.875rem]">{b.judul}</h2>
            {b.paragraf.map((p) => <p key={p}>{p}</p>)}
            {b.daftar && <ul className="list-disc space-y-1.5 pl-6 marker:text-biru">{b.daftar.map((d) => <li key={d}>{d}</li>)}</ul>}
            {b.tabel && (
              <div className="overflow-x-auto rounded-3xl border-2 border-pink" tabIndex={0} role="region" aria-label={`Tabel ${b.judul}`}>
                <table className="w-full border-collapse text-left text-base"><thead className="bg-pink"><tr>{b.tabel.kepala.map((k) => <th key={k} scope="col" className="px-4 py-3">{k}</th>)}</tr></thead>
                  <tbody>{b.tabel.baris.map((r) => <tr key={r[0]} className="even:bg-pink-pucat">{r.map((c, n) => n ? <td key={n} className="px-4 py-3 align-top">{c}</td> : <th key={n} scope="row" className="px-4 py-3 align-top font-extrabold">{c}</th>)}</tr>)}</tbody></table>
              </div>
            )}
          </section>
        ))}
        {a.faq && <section className="mt-10"><h2 className="mb-4 text-[1.875rem]">Tanya jawab</h2><DaftarTanya isi={a.faq} /></section>}
        <section aria-labelledby="bagikan" className="mt-10"><h2 id="bagikan" className="text-xl">Bagikan artikel ini</h2><ul className="mt-3 flex flex-wrap gap-2">{bagikan.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener" className="flex min-h-12 items-center rounded-full bg-biru-pucat px-5 font-bold hover:bg-pink">{n}</a></li>)}</ul></section>
        <nav aria-label="Artikel lain" className="mt-10 grid gap-4 border-t-2 border-pink pt-6 sm:grid-cols-2">
          {sebelum ? <Link href={`/berita/${sebelum.slug}`} className="flex items-center gap-3 rounded-3xl p-3 hover:bg-pink-pucat"><Ikon nama="kiri" /><span>Artikel sebelumnya<strong className="block">{sebelum.judul}</strong></span></Link> : <span className="hidden sm:block" />}
          {sesudah && <Link href={`/berita/${sesudah.slug}`} className="flex items-center justify-end gap-3 rounded-3xl p-3 text-right hover:bg-pink-pucat"><span>Artikel berikutnya<strong className="block">{sesudah.judul}</strong></span><Ikon nama="kanan" /></Link>}
        </nav>
        <aside className="organik-3 mt-10 flex flex-col items-start gap-3 bg-pink px-8 py-9 md:px-12"><h2 className="text-[1.875rem]">Lihat langsung di kandang</h2><p>Pilih tanggal dan ajak keluarga atau kelas Anda ke lereng Gunung Sumbing.</p><Link href="/booking" className="tombol tombol-utama">Pesan Tiket</Link></aside>
      </article>
      <section className="wadah pt-16 pb-14"><h2 className="mb-6">Artikel terkait</h2><ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{terkait.map((x) => <li key={x.slug}><KartuArtikel a={x} /></li>)}</ul></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.judul, description: a.cuplikan, datePublished: a.tanggal, inLanguage: "id-ID", mainEntityOfPage: url, image: a.foto ? `${urlSitus}${foto[a.foto].src}` : `${urlSitus}/opengraph-image`, author: { "@type": "Organization", name: "Sukawa Edupark", url: urlSitus }, publisher: { "@type": "Organization", name: "Sukawa Edupark" } }} />
    </>
  );
}
