import { ImageResponse } from "next/og";

export const alt = "Sukawa Edupark, wisata edukasi kambing etawa di lereng Gunung Sumbing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function GambarBagikan() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#cfdffd", color: "#1e3a8a" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        <circle cx="1070" cy="110" r="56" fill="#f9c6d3" /><path d="M420 520 800 190q36-30 72 0l328 280v160H420z" fill="#9db8f3" /><path d="m740 242 60-52q36-30 72 0l58 50-44 22-46-30-50 34z" fill="#fff" />
        <path d="M0 470c300-90 700 60 1200-60v220H0z" fill="#fbdbe3" /><path d="M0 560c300-60 800 40 1200-30v100H0z" fill="#2563eb" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", padding: "76px 80px", gap: 18 }}>
        <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>Sukawa Edupark</div>
        <div style={{ fontSize: 38, width: 620, lineHeight: 1.3 }}>Wisata edukasi kambing etawa di lereng Gunung Sumbing, Magelang</div>
      </div>
    </div>,
    size,
  );
}
