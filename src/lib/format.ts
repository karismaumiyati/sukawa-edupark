export const rupiah = (n: number) => "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/** "2026-12-23" menjadi "23 Desember 2026" */
export function tanggalPanjang(iso: string) {
  const [t, b, h] = iso.split("-").map(Number);
  return `${h} ${bulan[b - 1]} ${t}`;
}

export function hariIni() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
