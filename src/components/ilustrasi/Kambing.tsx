export type RupaKambing = "etawa" | "induk" | "pejantan" | "anak";

const warna = {
  etawa: { kepala: "#1e3a8a", telinga: "#3f62b8", bercak: "#1e3a8a" },
  induk: { kepala: "#ffffff", telinga: "#1e3a8a", bercak: "#f3a9bd" },
  pejantan: { kepala: "#1e3a8a", telinga: "#16295f", bercak: "#16295f" },
  anak: { kepala: "#ffffff", telinga: "#f3a9bd", bercak: "#5b86ee" },
};

/** Kambing menghadap kiri, kira-kira 330 x 345 satuan. Dipakai di dalam <svg>. */
export function Kambing({ rupa = "etawa", transform }: { rupa?: RupaKambing; transform?: string }) {
  const w = warna[rupa];
  const gelap = w.kepala !== "#ffffff";
  const anak = rupa === "anak";
  return (
    <g transform={transform}>
      <path d="M326 168C344 138 364 144 358 170 352 188 340 190 330 188Z" fill="#fff" />
      <path d="M172 232h20v92h-20zM296 232h20v92h-20z" fill="#d3e0fb" />
      <path d="M172 320h20v16h-20zM296 320h20v16h-20zM142 320h20v16h-20zM322 320h18v16h-18z" fill="#1e3a8a" />
      <path d="M120 170C150 145 270 140 320 160 350 175 352 225 335 245 300 265 170 262 135 245 115 225 108 190 120 170Z" fill="#fff" />
      <path d="M112 100C130 90 165 105 190 160L150 246C112 225 102 160 112 100Z" fill="#fff" />
      {rupa === "induk" && <path d="M236 246c0 32 8 40 14 46 4 5 10 4 11-3 4 3 8 3 12 0 1 7 8 8 12 3 6-7 13-15 13-46-20 6-42 6-62 0Z" fill="#f9c6d3" stroke="#e2819b" strokeWidth="3" />}
      <path d="M142 236h20v84h-20zM322 226h18v94h-18z" fill="#fff" />
      <path d="M232 151C262 146 300 150 318 160 330 184 308 204 284 196 258 190 236 178 232 151Z" fill={w.bercak} />
      {!anak && <path d="M196 214c16-10 34-2 32 12s-26 18-34 8-6-14 2-20Z" fill={w.bercak} />}
      <path d="M108 146C126 164 150 162 172 142L178 154C154 178 126 178 108 160Z" fill={rupa === "induk" ? "#2563eb" : "#f9c6d3"} />
      {!anak && <circle cx="136" cy="180" r="11" fill={rupa === "induk" ? "#2563eb" : "#f9c6d3"} />}
      {(rupa === "etawa" || rupa === "induk") && <path d="M132 52C138 22 172 14 190 36 172 34 158 44 152 66Z" fill="#9db8f3" />}
      {rupa === "pejantan" && <path d="M128 56C126 10 178-16 214 14 232 32 226 62 206 70 212 46 200 28 182 32 164 36 154 50 152 70Z" fill="#9db8f3" />}
      {!anak && <path d={rupa === "pejantan" ? "M84 136C80 172 90 196 106 210 112 182 112 150 104 128Z" : "M84 138C86 160 92 172 102 180 107 162 107 146 102 130Z"} fill={gelap ? w.kepala : "#d3e0fb"} />}
      <path d="M152 62C130 40 95 45 75 75 60 98 50 122 56 134 62 146 84 144 98 134 122 122 152 122 158 98 160 82 158 70 152 62Z" fill={w.kepala} />
      <path d={anak ? "M128 70C148 64 164 80 166 108 166 134 160 150 150 150 140 148 138 126 134 112 131 98 118 84 128 70Z" : "M128 70C152 64 172 90 174 132 175 168 168 194 155 196 142 193 138 162 134 132 131 108 118 84 128 70Z"} fill={w.telinga} />
      {gelap && <circle cx="102" cy="82" r="7.5" fill="#fff" />}
      <circle cx="101" cy="83" r="4.5" fill="#1e3a8a" />
      <path d="M62 126q6 5 13 1" fill="none" stroke={gelap ? "#f9c6d3" : "#1e3a8a"} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}
