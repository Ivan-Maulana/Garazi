"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Bagaimana cara memilih dealer mobil di platform Garazi?",
    a: 'Pilih model mobil yang Anda inginkan, klik "Lihat Detail & Dealer", lalu pilih dealer yang menawarkan unit paling sesuai (seperti Kcunk Motor atau Mobil88). Anda dapat menghubungi dealer secara langsung via WhatsApp.',
  },
  {
    q: "Apakah saya dapat melihat perbandingan harga dan spesifikasi?",
    a: "Ya! Di halaman detail setiap model mobil terdapat tab khusus Perbandingan Dealer, Spesifikasi Lengkap, serta Kelebihan & Kekurangan kendaraan.",
  },
  {
    q: "Apakah ada garansi inspeksi untuk mobil bekas?",
    a: "Setiap dealer mitra terverifikasi di Garazi memberikan jaminan unit bebas banjir dan bebas tabrakan serta dokumen sertifikasi inspeksi.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="section-center-head">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Pertanyaan umum seputar layanan penjualan mobil bekas & baru multi-dealer Garazi
          </p>
        </div>

        <div className="faq-accordion">
          {faqs.map((f, i) => (
            <div key={f.q} className={`faq-item${open === i ? " active" : ""}`}>
              <div className="faq-question" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <i className="bi bi-chevron-down faq-icon"></i>
              </div>
              <div className="faq-answer">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}