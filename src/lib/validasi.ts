export const teleponSah = (v: string) => /^(08|628)\d{7,11}$/.test(v.replace(/[\s+-]/g, ""));
export const emailSah = (v: string) => /^[^\s@,;:<>()"\\]+@[^\s@,;:<>()"\\]+\.[a-z]{2,}$/i.test(v.trim());

export const pesanTelepon = "Nomor belum sesuai. Awali dengan 08 atau 62, lalu periksa jumlah angkanya.";
export const pesanEmail = "Alamat email belum lengkap. Contoh bentuknya: nama@domain.com.";
