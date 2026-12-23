import { IkonKasar, type NamaIkon } from "@/components/ilustrasi/Ikon";

/** Satu baris di dalam <dl>: ikon, judul, dan isi. */
export const BarisInfo = ({ ikon, judul, pink, children }: { ikon: NamaIkon; judul: string; pink?: boolean; children: React.ReactNode }) => (
  <div className="relative min-h-13 pl-[4.25rem]">
    <dt className="font-extrabold"><span className="absolute top-0 left-0"><IkonKasar nama={ikon} pink={pink} /></span>{judul}</dt>
    <dd>{children}</dd>
  </div>
);
