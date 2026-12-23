export function Isian({ id, label, galat, bantu, children }: { id: string; label: string; galat?: string; bantu?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-extrabold">{label}</label>
      {children}
      {(galat || bantu) && <p id={`${id}-pesan`} className={`text-base ${galat ? "font-bold text-galat" : ""}`}>{galat || bantu}</p>}
    </div>
  );
}
export const atributIsian = (id: string, galat?: string, bantu?: string) => ({ id, name: id, "aria-invalid": !!galat, "aria-describedby": galat || bantu ? `${id}-pesan` : undefined, className: "isian" });
