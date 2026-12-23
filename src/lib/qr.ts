import QRCode from "qrcode";

export function matriksQR(isi: string) {
  const { size, data } = QRCode.create(isi, { errorCorrectionLevel: "M" }).modules;
  return { size, gelap: (x: number, y: number) => x >= 0 && y >= 0 && x < size && y < size && !!data[y * size + x] };
}
export function jalurQR(isi: string) {
  const { size, gelap } = matriksQR(isi);
  let d = "";
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (gelap(x, y)) d += `M${x} ${y}h1v1h-1z`;
  return { size, d };
}
