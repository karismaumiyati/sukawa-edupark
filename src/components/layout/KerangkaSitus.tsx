import { Footer } from "./Footer";
import { Header } from "./Header";
import { menu } from "./menu";
import { TiketMelayang } from "./TiketMelayang";

/** Kepala, kaki, dan tombol tiket untuk halaman pengunjung. Halaman admin tidak memakainya. */
export function KerangkaSitus({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header menu={menu} />
      <main id="isi" tabIndex={-1} className="outline-none">{children}</main>
      <Footer menu={menu} />
      <TiketMelayang />
    </>
  );
}
