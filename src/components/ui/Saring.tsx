"use client";
export function Saring<T extends string>({ label, pilihan, nilai, ubah }: { label: string; pilihan: readonly T[]; nilai: string; ubah: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {pilihan.map((p) => <button key={p} type="button" aria-pressed={p === nilai} onClick={() => ubah(p)} className="min-h-12 rounded-full bg-biru-pucat px-5 font-bold transition-colors hover:bg-pink-pucat aria-pressed:bg-biru-tua aria-pressed:text-putih">{p}</button>)}
    </div>
  );
}
