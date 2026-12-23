"use client";
import { useRef, useState } from "react";
import { titikPeta } from "@/data/peta";
import { Ikon } from "@/components/ilustrasi/Ikon";

const L = 800, T = 500;

export function PetaInteraktif({ awal }: { awal?: string }) {
  const [pilih, setPilih] = useState(awal ?? titikPeta[0].id);
  const [lihat, setLihat] = useState({ z: 1, x: L / 2, y: T / 2 });
  const tarik = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const titik = titikPeta.find((t) => t.id === pilih)!;
  const jepit = (z: number, x: number, y: number) => ({ z, x: Math.min(L - L / z / 2, Math.max(L / z / 2, x)), y: Math.min(T - T / z / 2, Math.max(T / z / 2, y)) });
  const zoom = (d: number) => setLihat((v) => { const z = Math.min(3, Math.max(1, v.z + d)); return jepit(z, d > 0 ? titik.x : v.x, d > 0 ? titik.y : v.y); });
  const keTitik = (id: string) => { const t = titikPeta.find((q) => q.id === id)!; setPilih(id); setLihat((v) => jepit(v.z, t.x, t.y)); };
  const w = L / lihat.z, h = T / lihat.z;
  const bulat = "grid size-12 place-items-center rounded-full bg-putih shadow-[0_2px_10px_rgb(30_58_138/.25)] disabled:opacity-50";
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="relative overflow-hidden rounded-[2rem] bg-[#cfdffd]">
          <svg ref={svg} viewBox={`${lihat.x - w / 2} ${lihat.y - h / 2} ${w} ${h}`} role="group" aria-label="Denah contoh Sukawa Edupark" className={`block aspect-[8/5] w-full ${lihat.z > 1 ? "cursor-grab touch-none" : ""}`}
            onPointerDown={(e) => { if (lihat.z > 1) tarik.current = { px: e.clientX, py: e.clientY, x: lihat.x, y: lihat.y }; }}
            onPointerMove={(e) => { const t = tarik.current; if (!t || !svg.current) return; const s = w / svg.current.clientWidth; setLihat((v) => jepit(v.z, t.x - (e.clientX - t.px) * s, t.y - (e.clientY - t.py) * s)); }}
            onPointerUp={() => { tarik.current = null; }} onPointerLeave={() => { tarik.current = null; }}>
            <path d="M240 130 390 30q22-16 44 0l160 110z" fill="#9db8f3" /><path d="m368 45 22-15q22-16 44 0l24 16-22 12-20-12-24 14z" fill="#fff" />
            <path d="M0 150C200 90 420 150 800 110v390H0Z" fill="#fbdbe3" />
            <path d="M0 300c160-60 300 20 460-20s240-60 340-30v250H0Z" fill="#fff1f4" />
            <path d="M-10 470C120 440 180 380 290 390S430 330 500 280s110 60 170 40 80 50 40 110-160 50-300 40" fill="none" stroke="#fff" strokeWidth="34" strokeLinecap="round" /><path d="M-10 470C120 440 180 380 290 390S430 330 500 280s110 60 170 40 80 50 40 110-160 50-300 40" fill="none" stroke="#f3a9bd" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
            <g fill="#7ba0f2">{[[70, 230], [120, 210], [170, 235], [340, 200], [385, 185], [730, 200], [760, 230], [570, 470], [60, 350]].map(([x, y]) => <path key={x} d={`M${x} ${y}c-22 0-20-34 0-50 20 16 22 50 0 50Zm-3 0h6v12h-6z`} />)}</g>
            <path d="m440 190 60-36 60 36v34H440z" fill="#fff" /><path d="m430 192 70-44 70 44-7 9-63-39-63 39z" fill="#1e3a8a" />
            <path d="M620 348h84v38h-84z" fill="#fff" /><path d="m612 350 50-26 50 26z" fill="#2563eb" /><path d="M250 300h72v32h-72z" fill="#fff" /><path d="M244 300h84l-10-20h-64z" fill="#f3a9bd" />
            {titikPeta.map((t) => {
              const ya = t.id === pilih;
              return (
                <g key={t.id} role="button" tabIndex={0} aria-label={t.nama} aria-pressed={ya} className="cursor-pointer" onClick={() => setPilih(t.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPilih(t.id); } }} transform={`translate(${t.x} ${t.y})`}>
                  <circle r="38" cy="-20" fill="transparent" />
                  <path d="M0 0C-22-26-26-34-26-46a26 26 0 0 1 52 0C26-34 22-26 0 0Z" fill={ya ? "#1e3a8a" : "#2563eb"} stroke="#fff" strokeWidth="4" /><circle cy="-46" r="10" fill={ya ? "#f9c6d3" : "#fff"} />
                  <text y="24" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1e3a8a" stroke="#fff" strokeWidth="5" paintOrder="stroke">{t.nama}</text>
                </g>
              );
            })}
          </svg>
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button type="button" aria-label="Perbesar peta" disabled={lihat.z >= 3} onClick={() => zoom(0.5)} className={bulat}><Ikon nama="tambah" /></button>
            <button type="button" aria-label="Perkecil peta" disabled={lihat.z <= 1} onClick={() => zoom(-0.5)} className={bulat}><Ikon nama="kurang" /></button>
          </div>
        </div>
        <div aria-live="polite" className="mt-4 rounded-3xl bg-pink p-5"><h2 className="text-2xl">{titik.nama}</h2><p className="mt-1">{titik.teks}</p></div>
      </div>
      <div>
        <h2 className="mb-3 text-2xl">Daftar lokasi</h2>
        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">{titikPeta.map((t) => <li key={t.id}><button type="button" aria-pressed={t.id === pilih} onClick={() => keTitik(t.id)} className="flex min-h-13 w-full items-center gap-2 rounded-2xl bg-biru-pucat px-4 text-left font-bold hover:bg-pink-pucat aria-pressed:bg-biru-tua aria-pressed:text-putih"><Ikon nama="pin" className="size-5" />{t.nama}</button></li>)}</ul>
      </div>
    </div>
  );
}
