export const rupiah = (n: number) => "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

/** "2026-12-23" menjadi "23 Desember 2026" */
export function tanggalPanjang(iso: string) {
  const [t, b, h] = iso.split("-").map(Number);
  return `${h} ${bulan[b - 1]} ${t}`;
}

/** Tanggal hari ini di Magelang (WIB), di mana pun server atau perangkatnya. */
export const hariIni = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
