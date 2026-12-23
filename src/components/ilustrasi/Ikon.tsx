const jalur = {
  menu: "M4 7.2c5-.6 11 .4 16 0M4 12c6 .5 10-.4 16 .1M4 17c5-.4 11 .5 16-.1",
  tutup: "M5.5 5.5 18.4 18.6M18.6 5.3 5.4 18.5",
  bawah: "m6 9.2 6 6 6.1-6.1",
  kiri: "m14.8 5-7 7.1 7.1 7",
  kanan: "m9.2 5 7 7.1-7.1 7",
  cari: "M10.5 4.2c8 .1 8.2 12.3 0 12.5S2.4 4.3 10.5 4.2ZM15.4 15.3l5 5",
  tambah: "M12 5.2c.2 5-.2 9 0 13.7M5.1 12c5 .2 9-.2 13.8 0",
  kurang: "M5.1 12c5 .2 9-.2 13.8 0",
  tiket: "M3.2 8.1c0-2 .6-2.4 2.4-2.3 5 .3 8-.2 13 0 1.9 0 2.2.6 2.2 2.3-2.9 1-2.9 6.6 0 7.7 0 1.8-.5 2.3-2.3 2.3-5-.2-8 .2-13 0-1.7 0-2.3-.5-2.3-2.3 2.9-1.1 2.9-6.7 0-7.7ZM14 8.5v1.6M14 13.2v1.7",
  pin: "M12 21c-4-4.6-6.7-7.7-6.6-11.2C5.6 1.2 18.5 1 18.6 9.7 18.6 13.4 16 16.5 12 21ZM12 7.5c3 0 3 4.5 0 4.6s-3-4.6 0-4.6Z",
  jam: "M12 3.3c11.6.2 11.7 17.3 0 17.5S.5 3.5 12 3.3ZM12 7.6v4.9l3.3 2",
  telepon: "M5 3.8c1.5-.6 2.7-.7 3.3.6l1.2 2.8c.6 1.5-.9 2-1.5 2.9 1.2 2.7 3.2 4.6 5.9 5.8.9-.6 1.5-2.1 2.9-1.5l2.9 1.3c1.3.6 1.1 1.9.5 3.3C16 24.5-.5 8 5 3.8Z",
} as const;
export type NamaIkon = keyof typeof jalur;

export const Ikon = ({ nama, className = "size-6" }: { nama: NamaIkon; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true"><path d={jalur[nama]} /></svg>
);

/** Ikon di atas bercak bertepi kasar. */
export const IkonKasar = ({ nama, pink = false }: { nama: NamaIkon; pink?: boolean }) => (
  <span className="relative grid size-13 shrink-0 place-items-center text-biru-tua">
    <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute inset-0"><path d="M29 3l6 3 7-1 4 6 7 4-1 8 5 6-4 7 1 8-7 4-4 7-8-1-6 5-7-4-8 1-3-7-7-4 1-8-4-7 5-6-1-8 7-4 4-7 7 1z" fill={pink ? "#f9c6d3" : "#cfdffd"} /></svg>
    <Ikon nama={nama} className="relative size-6" />
  </span>
);
