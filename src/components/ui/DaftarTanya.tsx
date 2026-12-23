import type { TanyaJawab } from "@/data/faq";
import { Ikon } from "@/components/ilustrasi/Ikon";

export function DaftarTanya({ isi }: { isi: TanyaJawab[] }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        {isi.map((f) => (
          <details key={f.tanya} className="group rounded-3xl bg-biru-pucat px-5">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-extrabold [&::-webkit-details-marker]:hidden">{f.tanya}<Ikon nama="bawah" className="size-5 transition-transform duration-200 group-open:rotate-180" /></summary>
            <p className="pb-5">{f.jawab}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: isi.map((f) => ({ "@type": "Question", name: f.tanya, acceptedAnswer: { "@type": "Answer", text: f.jawab } })) }} />
    </>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
