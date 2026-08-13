import type { Metadata } from "next";
import "./styles/variables.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/pages/detail.css";

export const metadata: Metadata = {
  title: "Garazi | Jual Beli Mobil Bekas & Baru Multi-Dealer",
  description:
    "Platform e-commerce jual beli mobil bekas dan baru. Pilih model mobil, temukan spesifikasi, kelebihan & kekurangan, serta perbandingan penawaran harga dari dealer seperti Kcunk Motor, Mobil88, Auto2000, dan lainnya.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}