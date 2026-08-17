import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirmala — Jernih yang Menghidupkan",
  description: "Air mineral murni dari mata air pegunungan Indonesia.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Nirmala — Jernih yang Menghidupkan",
    description: "Kebaikan alam untuk setiap hari.",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1664, height: 928, alt: "Nirmala mineral water" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
