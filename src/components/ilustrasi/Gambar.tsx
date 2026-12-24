import Image from "next/image";
import { foto as daftarFoto, type NamaFoto } from "@/data/foto";
import { Kambing } from "./Kambing";

export type JenisGambar =
  | "etawa" | "induk" | "pejantan" | "anak" | "keluarga" | "pakan" | "perah" | "kandang"
  | "eskrim" | "bubuk" | "roti" | "pupuk" | "kebun" | "gerbang" | "belajar" | "kerjasama" | "piala";

const merah: JenisGambar[] = ["induk", "anak", "perah", "kebun", "gerbang", "belajar", "bubuk"];
const tanpaBukit: JenisGambar[] = ["eskrim", "bubuk", "roti", "piala"];

const Daun = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 0C-16-18-14-44 0-62 14-44 16-18 0 0Z" fill="#5b86ee" stroke="#2563eb" strokeWidth="2" />
);
const Tanaman = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g><Daun x={x} y={y} r={-32} s={s} /><Daun x={x} y={y} s={s * 1.15} /><Daun x={x} y={y} r={32} s={s} /></g>
);

function Isi({ jenis }: { jenis: JenisGambar }) {
  switch (jenis) {
    case "etawa": case "induk": case "pejantan":
      return <Kambing rupa={jenis} transform="translate(62 32) scale(.74)" />;
    case "anak":
      return <Kambing rupa="anak" transform="translate(108 92) scale(.54)" />;
    case "keluarga":
      return <><Kambing rupa="etawa" transform="translate(128 44) scale(.68)" /><Kambing rupa="anak" transform="translate(6 142) scale(.4)" /></>;
    case "pakan":
      return <><Kambing rupa="etawa" transform="translate(130 40) scale(.7)" /><path d="M22 214h122l-14 62H36z" fill="#1e3a8a" /><Tanaman x={52} y={218} s={0.9} /><Tanaman x={84} y={218} /><Tanaman x={116} y={218} s={0.9} /></>;
    case "perah":
      return <><Kambing rupa="induk" transform="translate(120 34) scale(.72)" /><path d="M36 196h96l-10 78H46z" fill="#5b86ee" /><ellipse cx="84" cy="196" rx="48" ry="12" fill="#fff" stroke="#2563eb" strokeWidth="4" /><path d="M38 194c4-52 88-52 92 0" fill="none" stroke="#1e3a8a" strokeWidth="5" /></>;
    case "kandang":
      return <><path d="M60 128 200 50l140 78v142H60z" fill="#fff" /><path d="M40 136 200 44l160 92-12 18L200 70 52 154z" fill="#1e3a8a" /><path d="M94 176h212v94H94z" fill="#c9d9fb" /><Kambing rupa="etawa" transform="translate(120 150) scale(.36)" /><path d="M60 218h280v10H60zM60 250h280v10H60zM92 150h10v122H92zM298 150h10v122h-10z" fill="#5b86ee" /></>;
    case "eskrim":
      return <><path d="m146 156 108 0-46 116q-8 14-16 0z" fill="#5b86ee" /><path d="m162 176 58 44M152 160l88 58M238 176l-58 44M248 160l-86 56" stroke="#1e3a8a" strokeWidth="4" /><circle cx="200" cy="102" r="64" fill="#fff" /><path d="M134 112c-6 30 22 30 28 20 8 20 30 18 38 2 8 18 32 16 38 0 8 12 36 8 30-22C256 60 226 38 200 38s-58 22-66 74Z" fill="#f9c6d3" /><path d="M164 82c8-18 20-24 34-26" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" /></>;
    case "bubuk":
      return <><path d="M128 48h144l14 222H114z" fill="#2563eb" /><path d="M128 48h144l3 34H125z" fill="#1e3a8a" /><rect x="146" y="118" width="108" height="98" rx="22" fill="#fff" /><Kambing rupa="etawa" transform="translate(150 124) scale(.25)" /></>;
    case "roti":
      return <><path d="M92 240c-26 0-30-34-16-54C62 116 126 86 200 86s138 30 124 100c14 20 10 54-16 54z" fill="#f3a9bd" /><path d="M92 240c-26 0-30-34-16-54 20 22 228 22 248 0 14 20 10 54-16 54z" fill="#f9c6d3" /><path d="m148 118 20 34M196 108l14 38M244 112l12 32" stroke="#fff" strokeWidth="11" strokeLinecap="round" /></>;
    case "pupuk":
      return <><path d="M66 130c30-14 88-14 118 0l14 142H52z" fill="#fff" stroke="#5b86ee" strokeWidth="4" /><path d="M78 128c20-24 74-24 94 0z" fill="#1e3a8a" /><Daun x={125} y={232} s={0.9} /><path d="M214 272c10-40 150-40 160 0z" fill="#1e3a8a" /><Tanaman x={294} y={246} s={1.7} /></>;
    case "kebun":
      return <>{[0, 1, 2, 3].map((i) => <Tanaman key={"a" + i} x={70 + i * 88} y={212} s={0.8} />)}<path d="M20 214c100-14 260-14 360 0v14c-100-12-260-12-360 0z" fill="#1e3a8a" />{[0, 1, 2].map((i) => <Tanaman key={"b" + i} x={104 + i * 96} y={276} s={1.1} />)}<path d="M0 278c130-14 270-14 400 0v22H0z" fill="#1e3a8a" /></>;
    case "gerbang":
      return <><path d="M88 112h26v164H88zM286 112h26v164h-26z" fill="#1e3a8a" /><path d="M62 84c80-32 196-32 276 0v44c-80-30-196-30-276 0z" fill="#2563eb" /><text x="200" y="102" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff" fontFamily="var(--font-baloo), sans-serif">Sukawa</text><Kambing rupa="etawa" transform="translate(132 156) scale(.36)" /></>;
    case "belajar":
      return <><rect x="72" y="52" width="230" height="206" rx="14" fill="#fff" stroke="#5b86ee" strokeWidth="5" transform="rotate(-5 187 155)" /><Kambing rupa="etawa" transform="translate(98 72) rotate(-5) scale(.5)" /><g transform="rotate(32 320 180)"><path d="M308 74h26v154h-26z" fill="#f3a9bd" /><path d="m308 228 13 32 13-32z" fill="#fff" /><path d="m316 248 5 12 5-12z" fill="#1e3a8a" /><path d="M308 74h26V58q-13-10-26 0z" fill="#1e3a8a" /></g></>;
    case "kerjasama":
      return <><path d="M20 58c100 46 260 46 360 0" fill="none" stroke="#1e3a8a" strokeWidth="4" />{[60, 120, 180, 240, 300].map((x, i) => <path key={x} d={`M${x} ${[73, 85, 91, 89, 81][i]}l36 ${[7, 4, 0, -4, -9][i]}-16 40z`} fill={i % 2 ? "#fff" : "#f3a9bd"} />)}<Kambing rupa="etawa" transform="translate(16 128) scale(.44)" /><Kambing rupa="induk" transform="translate(386 128) scale(-.44 .44)" /></>;
    case "piala":
      return <><path d="M132 60H84c0 60 24 84 62 88M268 60h48c0 60-24 84-62 88" fill="none" stroke="#2563eb" strokeWidth="14" /><path d="M128 40h144c0 96-28 142-72 142s-72-46-72-142z" fill="#5b86ee" /><path d="M186 178h28v44h-28z" fill="#2563eb" /><rect x="142" y="220" width="116" height="42" rx="10" fill="#1e3a8a" /><path d="m200 70 11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#fff" /></>;
  }
}

/** Ilustrasi pengganti foto. Bila `foto` diisi, foto itu yang tampil dengan keterangannya sendiri; `alt` kosong berarti hiasan. */
export function Gambar({ jenis, alt, foto, className = "", sizes = "(max-width: 768px) 100vw, 380px", utama = false }: {
  jenis: JenisGambar; alt: string; foto?: NamaFoto; className?: string; sizes?: string; utama?: boolean;
}) {
  if (foto) {
    return <div className={`${className.includes("absolute") ? "" : "relative "}overflow-hidden ${className}`}><Image src={daftarFoto[foto].src} alt={alt && daftarFoto[foto].alt} fill sizes={sizes} preload={utama} className="object-cover" /></div>;
  }
  const pink = merah.includes(jenis);
  const polos = tanpaBukit.includes(jenis);
  return (
    <div className={`overflow-hidden ${className}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="block size-full" {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}>
        <path d="M0 0h400v300H0z" fill={pink ? "#fbdbe3" : "#cfdffd"} />
        {polos ? <path d="M54 170C30 90 110 26 190 30s176 48 160 140-90 112-160 110S78 250 54 170Z" fill={pink ? "#fff1f4" : "#eaf2ff"} /> : <>
          <path d="M40 210 178 92q22-16 44 0l150 118z" fill={pink ? "#fff1f4" : "#eaf2ff"} />
          <path d="M0 214c90-40 150-14 220-6s130-20 180-10v102H0z" fill={pink ? "#f3a9bd" : "#9db8f3"} />
          <path d="M0 258c100-22 260-22 400 0v42H0z" fill={pink ? "#ef9bb1" : "#7ba0f2"} />
        </>}
        <Isi jenis={jenis} />
      </svg>
    </div>
  );
}
