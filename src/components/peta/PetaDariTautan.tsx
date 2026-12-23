"use client";
import { useSearchParams } from "next/navigation";
import { titikPeta } from "@/data/peta";
import { PetaInteraktif } from "./PetaInteraktif";

/** Membuka titik dari tautan, contoh: /peta?titik=kandang */
export function PetaDariTautan() {
  const id = useSearchParams().get("titik");
  const awal = titikPeta.find((t) => t.id === id)?.id;
  return <PetaInteraktif key={awal} awal={awal} />;
}
