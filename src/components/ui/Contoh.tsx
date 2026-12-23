export const Contoh = ({ children = "Contoh" }: { children?: React.ReactNode }) => (
  <span className="inline-block rounded-lg bg-pink px-2 py-0.5 text-[.9375rem] leading-snug font-bold text-biru-tua">{children}</span>
);

export const ataumenunggu = (v: string | null | undefined) => v ?? <Contoh>Menunggu konfirmasi</Contoh>;
