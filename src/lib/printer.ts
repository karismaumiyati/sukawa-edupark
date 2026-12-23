"use client";
import { susunStruk, type Lebar, type Struk } from "./struk";

// Tipe seperlunya; Web Bluetooth dan Web Serial belum ada di tipe bawaan TypeScript.
type Karakter = { uuid: string; properties: { write: boolean; writeWithoutResponse: boolean }; writeValueWithResponse(d: BufferSource): Promise<void>; writeValueWithoutResponse(d: BufferSource): Promise<void> };
type Gatt = { connected: boolean; connect(): Promise<Gatt>; disconnect(): void; getPrimaryServices(): Promise<{ uuid: string; getCharacteristics(): Promise<Karakter[]> }[]> };
type AlatBle = EventTarget & { id: string; name?: string; gatt: Gatt };
type Ble = { requestDevice(o: object): Promise<AlatBle>; getDevices?(): Promise<AlatBle[]> };
type Port = EventTarget & { open(o: { baudRate: number }): Promise<void>; close(): Promise<void>; writable: WritableStream<Uint8Array> | null };
type Serial = { requestPort(): Promise<Port>; getPorts(): Promise<Port[]> };
const nav = () => navigator as unknown as { bluetooth?: Ble; serial?: Serial };

export type Cara = "ble" | "serial";
export type KeadaanPrinter = { siap: boolean; ble: boolean; serial: boolean; status: "putus" | "menyambung" | "tersambung"; nama: string; pesan: string; lebar: Lebar; otomatis: boolean };
export const awal: KeadaanPrinter = { siap: false, ble: false, serial: false, status: "putus", nama: "", pesan: "", lebar: 58, otomatis: true };

let keadaan = awal;
const pendengar = new Set<() => void>();
const ubah = (b: Partial<KeadaanPrinter>) => { keadaan = { ...keadaan, ...b }; pendengar.forEach((f) => f()); };
export const berlangganan = (f: () => void) => { pendengar.add(f); return () => { pendengar.delete(f); }; };
export const bacaPrinter = () => keadaan;

const panjang = (n: number) => `${n.toString(16).padStart(8, "0")}-0000-1000-8000-00805f9b34fb`;
/** Layanan BLE yang umum dipakai printer thermal kecil. Browser hanya membuka layanan yang disebut di sini. */
const layanan = [panjang(0x18f0), panjang(0xff00), panjang(0xffe0), panjang(0xfff0), panjang(0xfee7), panjang(0xae30), "49535343-fe7d-4ae5-8fa9-9fafd205e455", "e7810a71-73ae-499d-8c15-faa9aef0c3f2", "6e400001-b5a3-f393-e0a9-e50e24dcca9e"];
const kunciTulis = [panjang(0x2af1), panjang(0xff02), panjang(0xffe1), panjang(0xfff2), panjang(0xae01), "49535343-8841-43f4-a8d4-ecbe34729bb3", "bef8d6c9-9c21-4c9e-b632-bd58c1009f9f", "6e400002-b5a3-f393-e0a9-e50e24dcca9e"];

const simpanan = "printer-sukawa";
type Simpanan = { cara?: Cara; id?: string; nama?: string; lebar?: Lebar; otomatis?: boolean };
const baca = (): Simpanan => { try { return JSON.parse(localStorage.getItem(simpanan) ?? "{}"); } catch { return {}; } };
const catat = (b: Simpanan) => { try { localStorage.setItem(simpanan, JSON.stringify({ ...baca(), ...b })); } catch { /* mode privat */ } };

let alat: { nama: string; sambung(): Promise<void>; tersambung(): boolean; tulis(d: Uint8Array): Promise<void>; lepas(): Promise<void> } | null = null;
const jeda = (ms: number) => new Promise((r) => setTimeout(r, ms));
const batas = <T,>(p: Promise<T>, ms: number) => Promise.race([p, jeda(ms).then(() => { throw new Error("waktu habis"); })]);

function pakaiBle(a: AlatBle) {
  let kanal: Karakter | null = null;
  const ini = {
    nama: a.name || "Printer Bluetooth",
    tersambung: () => a.gatt.connected && !!kanal,
    async sambung() {
      const g = await batas(a.gatt.connect(), 12000);
      const bisa: Karakter[] = [];
      for (const l of await g.getPrimaryServices()) for (const k of await l.getCharacteristics()) if (k.properties.write || k.properties.writeWithoutResponse) bisa.push(k);
      kanal = bisa.find((k) => kunciTulis.includes(k.uuid)) ?? bisa[0] ?? null;
      if (!kanal) { a.gatt.disconnect(); throw new Error("bukan-printer"); }
    },
    async tulis(d: Uint8Array) {
      const k = kanal!;
      let ukuran = 100;
      for (let i = 0; i < d.length;) {
        const potong = d.slice(i, i + ukuran);
        try {
          if (k.properties.writeWithoutResponse) { await k.writeValueWithoutResponse(potong); await jeda(ukuran === 100 ? 20 : 6); }
          else await k.writeValueWithResponse(potong);
        } catch (e) { if (ukuran === 20 || !a.gatt.connected) throw e; ukuran = 20; continue; }
        i += potong.length;
      }
    },
    async lepas() { a.gatt.disconnect(); },
  };
  a.addEventListener("gattserverdisconnected", () => { kanal = null; if (alat === ini) { ubah({ status: "putus" }); void sambungUlang(); } });
  return ini;
}
function pakaiSerial(p: Port, nama: string) {
  let buka = false;
  const ini = {
    nama, tersambung: () => buka && !!p.writable,
    async sambung() { if (!p.writable) await batas(p.open({ baudRate: 9600 }), 15000); buka = true; },
    async tulis(d: Uint8Array) {
      const w = p.writable!.getWriter();
      try { for (let i = 0; i < d.length; i += 512) await w.write(d.slice(i, i + 512)); }
      catch (e) { buka = false; throw e; }
      finally { w.releaseLock(); }
    },
    async lepas() { buka = false; await p.close(); },
  };
  p.addEventListener("disconnect", () => { buka = false; if (alat === ini) ubah({ status: "putus" }); });
  return ini;
}

async function pasang(baru: NonNullable<typeof alat>) {
  const lama = alat;
  alat = null;
  if (lama?.tersambung()) await lama.lepas().catch(() => {});
  alat = baru;
  ubah({ status: "menyambung", nama: baru.nama, pesan: "" });
  await baru.sambung();
  ubah({ status: "tersambung" });
}
let mengulang = false;
async function sambungUlang() {
  if (mengulang) return;
  mengulang = true;
  for (const ms of [1000, 4000, 10000]) {
    await jeda(ms);
    if (!alat || alat.tersambung()) break;
    try { await alat.sambung(); ubah({ status: "tersambung", pesan: "" }); break; } catch { /* dicoba lagi */ }
  }
  mengulang = false;
}

const uraikan = (e: unknown) => e instanceof Error && e.message === "bukan-printer"
  ? "Perangkat ini tidak membuka jalur cetak yang dikenali. Coba tombol sambung yang satunya, atau pilih perangkat lain."
  : "Printer tidak menjawab. Pastikan printer menyala, dekat, dan tidak sedang dipakai HP lain.";

/** Dipanggil sekali saat halaman admin dibuka: memulihkan pengaturan dan mencoba menyambung sendiri. */
export async function mulaiPrinter() {
  if (keadaan.siap) return;
  const s = baca(), n = nav();
  ubah({ siap: true, ble: !!n.bluetooth, serial: !!n.serial, lebar: s.lebar === 80 ? 80 : 58, otomatis: s.otomatis !== false, nama: s.nama ?? "" });
  try {
    if (s.cara === "serial" && n.serial) { const [p] = await n.serial.getPorts(); if (p) await pasang(pakaiSerial(p, s.nama ?? "Printer Bluetooth")); }
    else if (s.cara === "ble" && n.bluetooth?.getDevices) { const a = (await n.bluetooth.getDevices()).find((x) => x.id === s.id); if (a) await pasang(pakaiBle(a)); }
  } catch { ubah({ status: "putus" }); }
}
export async function sambungkan(cara: Cara) {
  try {
    if (cara === "ble") {
      const a = await nav().bluetooth!.requestDevice({ acceptAllDevices: true, optionalServices: layanan });
      await pasang(pakaiBle(a));
      catat({ cara, id: a.id, nama: keadaan.nama });
    } else {
      await pasang(pakaiSerial(await nav().serial!.requestPort(), "Printer Bluetooth"));
      catat({ cara, nama: keadaan.nama });
    }
  } catch (e) {
    // Pengguna menutup jendela pemilihan: bukan galat.
    if (e instanceof DOMException && e.name === "NotFoundError" && keadaan.status !== "menyambung") return;
    ubah({ status: "putus", pesan: uraikan(e) });
  }
}
export const aturPrinter = (b: { lebar?: Lebar; otomatis?: boolean }) => { catat(b); ubah(b); };

let antrean: Promise<unknown> = Promise.resolve();
/** Mencetak bergiliran. Hasil false berarti gagal; alasannya ada di `pesan`. */
export function cetak(s: Struk): Promise<boolean> {
  const kerja = antrean.then(async () => {
    if (!alat) { ubah({ pesan: "Printer belum tersambung. Pilih Sambungkan printer dulu." }); return false; }
    try {
      if (!alat.tersambung()) { ubah({ status: "menyambung" }); await alat.sambung(); }
      ubah({ status: "tersambung", pesan: "" });
      await alat.tulis(susunStruk(s, keadaan.lebar));
      return true;
    } catch (e) { ubah({ status: alat.tersambung() ? "tersambung" : "putus", pesan: `Tiket ${s.kode} gagal dicetak. ${uraikan(e)}` }); return false; }
  });
  antrean = kerja;
  return kerja;
}
