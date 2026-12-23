"use client";
import { useRef, useState } from "react";
import { atributIsian, Isian } from "@/components/ui/Isian";
import { emailSah, pesanEmail, pesanTelepon, teleponSah } from "@/lib/validasi";

const kosong = { nama: "", email: "", telepon: "", kota: "", pesan: "" };
type Kunci = keyof typeof kosong;

export function FormKontak() {
  const [d, setD] = useState(kosong);
  const [g, setG] = useState<Partial<Record<Kunci, string>>>({});
  const [selesai, setSelesai] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const isi = (k: Kunci) => (e: { target: { value: string } }) => { setD({ ...d, [k]: e.target.value }); setG({ ...g, [k]: undefined }); };
  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    const n: typeof g = {};
    if (!d.nama.trim()) n.nama = "Isi nama Anda.";
    if (!d.email.trim()) n.email = "Isi alamat email."; else if (!emailSah(d.email)) n.email = pesanEmail;
    if (!d.telepon.trim()) n.telepon = "Isi nomor telepon."; else if (!teleponSah(d.telepon)) n.telepon = pesanTelepon;
    if (!d.kota.trim()) n.kota = "Isi asal kota.";
    if (!d.pesan.trim()) n.pesan = "Tulis pesan Anda.";
    setG(n);
    const pertama = Object.keys(n)[0];
    if (pertama) form.current?.querySelector<HTMLElement>(`[name="${pertama}"]`)?.focus(); else setSelesai(true);
  };
  if (selesai) return (
    <div role="status" className="flex flex-col items-start gap-3 rounded-[2rem] bg-pink p-6 md:p-8">
      <h2 className="text-3xl">Isian sudah lengkap, {d.nama}</h2>
      <p><strong>Ini masih simulasi.</strong> Pesan belum terkirim ke pengelola karena alamat email dan WhatsApp Sukawa belum dikonfirmasi.</p>
      <button type="button" className="tombol tombol-putih" onClick={() => { setD(kosong); setSelesai(false); }}>Tulis pesan lain</button>
    </div>
  );
  return (
    <form ref={form} noValidate onSubmit={kirim} className="flex flex-col gap-4">
      <h2>Tulis pesan</h2>
      <Isian id="nama" label="Nama" galat={g.nama}><input {...atributIsian("nama", g.nama)} autoComplete="name" value={d.nama} onChange={isi("nama")} /></Isian>
      <Isian id="email" label="Email" galat={g.email}><input {...atributIsian("email", g.email)} type="email" autoComplete="email" value={d.email} onChange={isi("email")} /></Isian>
      <Isian id="telepon" label="Nomor telepon" galat={g.telepon} bantu="Diawali 08 atau 62"><input {...atributIsian("telepon", g.telepon, "ada")} type="tel" autoComplete="tel" value={d.telepon} onChange={isi("telepon")} /></Isian>
      <Isian id="kota" label="Asal kota" galat={g.kota}><input {...atributIsian("kota", g.kota)} autoComplete="address-level2" value={d.kota} onChange={isi("kota")} /></Isian>
      <Isian id="pesan" label="Pesan" galat={g.pesan}><textarea {...atributIsian("pesan", g.pesan)} rows={5} value={d.pesan} onChange={isi("pesan")} /></Isian>
      <button className="tombol tombol-utama self-start">Kirim pesan</button>
    </form>
  );
}
