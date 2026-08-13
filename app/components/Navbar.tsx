"use client";

import { useEffect, useState } from "react";

const brandLinks = [
  { href: "#", label: "Kredit" },
  { href: "#", label: "Asuransi" },
  { href: "#", label: "Jual Mobil" },
  { href: "#", label: "Komparasi" },
  { href: "#", label: "Coming Soon", launch: true },
];

export default function Navbar({ scrolled: forceScrolled = false }: { scrolled?: boolean }) {
  const [scrolled, setScrolled] = useState(forceScrolled);

  useEffect(() => {
    if (forceScrolled) return;
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [forceScrolled]);

  return (
    <header className={`navbar-header${scrolled ? " scrolled" : ""}`} id="navbar">
      <div className="container navbar-container">
        <a href="/" className="logo">
          <img src="/assets/Logo/Text hitam.png" alt="Garazi Logo" className="logo-img" />
        </a>

        <div className="search-pill nav-search-center">
          <i className="bi bi-search search-icon"></i>
          <input type="text" id="searchInput" placeholder="Cari tipe mobil atau nama dealer..." autoComplete="off" />
        </div>

        <div className="nav-actions">
          <button className="icon-btn cart-btn" aria-label="Keranjang Belanja">
            <i className="bi bi-bag"></i>
            <span className="badge">0</span>
          </button>

          <a href="/login" className="icon-btn profile-btn" aria-label="Login Penjual">
            <i className="bi bi-person-fill"></i>
          </a>

          <button className="mobile-toggle" aria-label="Toggle Menu">
            <i className="bi bi-list"></i>
          </button>
        </div>
      </div>

      <div className="nav-brand-bar">
        <div className="container">
          <div className="brand-bar-track">
            {brandLinks.map((item) => (
              <a key={item.label} href={item.href} className={`brand-item${item.launch ? " brand-item-launch" : ""}`}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}