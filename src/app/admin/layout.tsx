import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function TataLetakAdmin({ children }: { children: React.ReactNode }) {
  return <main id="isi" tabIndex={-1} className="flex flex-1 flex-col outline-none">{children}</main>;
}
