"use client";
import { useActionState } from "react";
import { masuk } from "@/app/admin/aksi";
import { atributIsian, Isian } from "@/components/ui/Isian";

export function FormMasuk() {
  const [galat, aksi, proses] = useActionState(masuk, "");
  return (
    <form action={aksi} className="flex flex-col gap-5">
      <Isian id="sandi" label="Kata sandi" galat={galat}><input {...atributIsian("sandi", galat)} type="password" autoComplete="current-password" required /></Isian>
      <p role="status" className="sr-only">{galat}</p>
      <button disabled={proses} className="tombol tombol-utama">{proses ? "Memeriksa…" : "Masuk"}</button>
    </form>
  );
}
