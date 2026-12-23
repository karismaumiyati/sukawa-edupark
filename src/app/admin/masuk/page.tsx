import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormMasuk } from "@/components/admin/FormMasuk";
import { Logo } from "@/components/ilustrasi/Hiasan";
import { sandiSiap, sudahMasuk } from "@/lib/sesi";

export const metadata: Metadata = { title: "Masuk admin" };
export const dynamic = "force-dynamic";

export default async function Halaman() {
  if (await sudahMasuk()) redirect("/admin");
  return (
    <div className="grid flex-1 place-items-center bg-biru-pucat p-5">
      <div className="w-full max-w-md rounded-[2rem] bg-putih p-7">
        <Logo />
        <h1 className="mt-6 mb-5 text-4xl!">Masuk admin</h1>
        {sandiSiap() ? <FormMasuk /> : <p className="rounded-3xl bg-pink p-5">Kata sandi admin belum diatur. Isi <code className="font-bold">ADMIN_PASSWORD</code> (paling sedikit 10 karakter) di pengaturan server, lalu jalankan ulang website.</p>}
      </div>
    </div>
  );
}
