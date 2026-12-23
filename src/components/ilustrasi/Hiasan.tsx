/** Pembatas section. `atas` = warna section sebelumnya, `isi` = warna section berikutnya. */
export function Bukit({ atas, isi, garis }: { atas: string; isi: string; garis?: string }) {
  return (
    <div aria-hidden="true" style={{ background: atas }} className="-mb-px">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-10 w-full md:h-20">
        {garis && <path d="M0 40C200 0 380 60 640 40S1120 0 1440 44v46H0Z" fill={garis} />}
        <path d="M0 62C220 20 420 84 700 58s520-34 740 8v24H0Z" fill={isi} />
      </svg>
    </div>
  );
}

const helai = (x: number, t: number, m: number) => `M${x} 60q${m} ${-t * 0.6} ${m * 2.2} ${-t}q${8 - m} ${t * 0.5} 12 ${t}z`;
export function Rumput({ atas, isi }: { atas: string; isi: string }) {
  let d = "M0 50h1440v14H0z";
  for (let i = 0; i < 96; i++) d += helai(i * 15 + ((i * 7) % 6), 20 + ((i * 13) % 28), ((i * 5) % 7) - 3);
  return (
    <div aria-hidden="true" style={{ background: atas }} className="-mb-px overflow-hidden">
      <svg viewBox="0 0 1440 62" preserveAspectRatio="xMidYMax slice" className="block h-11 w-full md:h-16"><path d={d} fill={isi} /></svg>
    </div>
  );
}

export function Bercak({ warna, className = "" }: { warna: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 220" className={`pointer-events-none absolute ${className}`}>
      <path d="M34 60C60 6 150 2 176 44s-10 92-66 96S10 112 34 60ZM216 96c26-22 68-6 64 28s-48 46-70 26-14-40 6-54ZM120 168c18-10 44 0 40 20s-36 24-48 10-6-24 8-30Z" fill={warna} />
    </svg>
  );
}

export function Logo({ terang = false }: { terang?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden="true">
        <path d="M24 2c13 0 22 8 21 22S36 46 24 46 2 38 3 24 11 2 24 2Z" fill="#f9c6d3" />
        <path d="M33 14c-5-5-14-4-18 3-4 6-6 11-5 14 2 3 7 2 10 0 6-3 13-3 14-8 1-4 0-7-1-9Z" fill="#1e3a8a" />
        <path d="M28 15c5-1 10 5 10 14 0 8-2 13-5 13s-4-7-5-13-3-11 0-14Z" fill="#2563eb" />
        <circle cx="21.5" cy="19" r="1.8" fill="#fff" />
      </svg>
      <span className={`font-judul text-[1.3rem] leading-none font-extrabold ${terang ? "text-putih" : "text-biru-tua"}`}>Sukawa <span className="block text-base font-bold">Edupark</span></span>
    </span>
  );
}
