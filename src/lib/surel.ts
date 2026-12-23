import "server-only";
import nodemailer from "nodemailer";
import type { Kunjungan } from "./db";
import { pesanTiketTeks, tautanTiket } from "./tiket";

export const surelSiap = () => !!(process.env.EMAIL_PENGIRIM && process.env.EMAIL_SANDI_APLIKASI);
const aman = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function kirimSurelTiket(k: Kunjungan) {
  const port = Number(process.env.SMTP_PORT || 465);
  const pengirim = process.env.EMAIL_PENGIRIM!;
  const teks = pesanTiketTeks(k);
  const tautan = tautanTiket(k.token);
  await nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com", port, secure: port === 465,
    auth: { user: pengirim, pass: process.env.EMAIL_SANDI_APLIKASI!.replace(/\s/g, "") },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
  }).sendMail({
    from: { name: "Sukawa Edupark", address: pengirim }, to: { name: k.nama, address: k.email },
    subject: `Tiket Sukawa Edupark ${k.kode}`, text: teks,
    html: `<div style="font-family:sans-serif;font-size:16px;line-height:1.5;color:#1e3a8a;max-width:560px">${aman(teks.split("\n\nBuka tiket")[0]).replace(/\n/g, "<br>")}<p><a href="${aman(tautan)}" style="display:inline-block;background:#2563eb;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:bold">Buka tiket</a></p><p>Tunjukkan tiket ini kepada petugas saat datang.</p></div>`,
  });
}
