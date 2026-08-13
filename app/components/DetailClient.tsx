"use client";

import { useMemo, useState } from "react";
import { carModels, dealersMaster } from "@/lib/data";
import type { Model, Offer } from "@/lib/types";

const studioPhotos = [
  "/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg",
  "/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg",
  "/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png",
  "/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg",
  "/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg",
];

function getGallery(model: Model, dealer: Offer, idx: number): string[] {
  if (dealer && dealer.photos && dealer.photos.length >= 5) return dealer.photos;
  const variations = [
    [model.image, studioPhotos[0], studioPhotos[1], studioPhotos[2], studioPhotos[3]],
    [studioPhotos[3], studioPhotos[4], studioPhotos[0], studioPhotos[1], model.image],
    [studioPhotos[4], studioPhotos[1], model.image, studioPhotos[2], studioPhotos[3]],
  ];
  return variations[idx % variations.length];
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="stars-gold-list">
      {Array.from({ length: count }).map((_, i) => (
        <i key={i} className="bi bi-star-fill"></i>
      ))}
    </div>
  );
}

export default function DetailClient({ model }: { model: Model }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const dealer = model.dealers[activeIdx] || model.dealers[0];
  const dealerCount = model.dealers.length;
  const gallery = useMemo(() => getGallery(model, dealer, activeIdx), [model, dealer, activeIdx]);

  const masterDealer = useMemo(
    () =>
      dealersMaster.find(
        (d) => d.name.toLowerCase() === dealer.dealerName.toLowerCase(),
      ) || dealersMaster[0],
    [dealer],
  );

  const dealerUnitsCount = useMemo(
    () =>
      carModels.reduce(
        (acc, m) => acc + m.dealers.filter((d) => d.dealerName.toLowerCase() === dealer.dealerName.toLowerCase()).length,
        0,
      ),
    [dealer],
  );

  const waLink = (offer: Offer, text: string) =>
    `https://wa.me/${offer.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <>
      {/* 1. Bento Mosaic Gallery Grid */}
      <div className="detail-bento-gallery">
        <div className="gallery-main-item">
          <img src={gallery[0]} alt={model.name} className="gallery-main-img" />
          <div className="gallery-overlay-actions">
            <button className="gallery-pill-btn">
              <i className="bi bi-heart"></i> Simpan
            </button>
            <button className="gallery-pill-btn">
              <i className="bi bi-share"></i> Bagikan
            </button>
          </div>
        </div>

        <div className="gallery-sub-grid">
          {[1, 2, 3, 4].map((i) => (
            <div className="gallery-sub-item" key={i}>
              <img src={gallery[i]} alt={`${model.name} ${i + 1}`} className="gallery-sub-img" />
              {i === 4 && (
                <span className="gallery-photos-badge">
                  <i className="bi bi-camera"></i> 5 Foto
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Dealer Selector Pills & Comparison Drawer */}
      <div className="dealer-selector-above-title-wrap">
        <div className="dealer-selector-above-title">
          <div className="dealer-selector-left-group">
            <span className="dealer-selector-label">
              <i className="bi bi-shop"></i> Pilih Dealer:
            </span>
            <div className="dealer-pills-list">
              {model.dealers.map((d, idx) => (
                <button
                  key={d.dealerId || `${d.dealerName}-${idx}`}
                  type="button"
                  className={`dealer-select-pill${idx === activeIdx ? " active" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <i className="bi bi-patch-check-fill"></i> {d.dealerName}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`btn-compare-dealers${drawerOpen ? " active" : ""}`}
            onClick={() => setDrawerOpen(!drawerOpen)}
          >
            <i className="bi bi-bar-chart-line-fill"></i> Perbandingan Detail{" "}
            <i className="bi bi-chevron-down drawer-chevron"></i>
          </button>
        </div>

        {drawerOpen && (
          <div className="dealer-comparison-drawer expanded">
            <div className="drawer-inner-content">
              <div className="drawer-header-title">
                <h4 className="drawer-heading-text">
                  <i className="bi bi-arrow-left-right"></i> Perbandingan Lengkap Dealer Penjual ({model.name})
                </h4>
                <button type="button" className="btn-close-drawer" onClick={() => setDrawerOpen(false)}>
                  Tutup <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <div className="comparison-table-scroll-wrapper">
                <table className="dealer-comparison-table-custom">
                  <thead>
                    <tr>
                      <th>Dealer & Lokasi</th>
                      <th>Tahun</th>
                      <th>Jarak Tempuh</th>
                      <th>Kondisi & Catatan</th>
                      <th>Harga Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {model.dealers.map((d) => (
                      <tr key={d.dealerId || d.dealerName}>
                        <td>
                          <div className="td-dealer-info">
                            <strong>{d.dealerName}</strong>
                            <small>
                              <i className="bi bi-geo-alt-fill"></i> {d.location}
                            </small>
                          </div>
                        </td>
                        <td>
                          <span className="badge-year-tag">{d.unitYear}</span>
                        </td>
                        <td>
                          <strong>{d.mileageKM}</strong>
                        </td>
                        <td>
                          <div className="td-condition-info">
                            <span className="badge-cond">{d.condition}</span>
                            <small className="warranty-sub">
                              <i className="bi bi-shield-check"></i> {d.warrantyNotes}
                            </small>
                          </div>
                        </td>
                        <td>
                          <div className="td-price-cell">
                            <span className="dealer-row-price">{d.priceDisplay}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Header Info Bar */}
      <div className="detail-title-price-bar">
        <div className="detail-header-left">
          <h1 className="detail-model-heading">{model.name}</h1>
          <div className="detail-model-sub">
            <span>
              <i className="bi bi-geo-alt-fill"></i> {dealer.location}
            </span>
            <span>•</span>
            <span>
              <i className="bi bi-shop"></i> {dealerCount} Dealer Menjual Unit Ini
            </span>
            <span>•</span>
            <span className="badge-verified-gold">
              <i className="bi bi-shield-check"></i> Dealer Terverifikasi
            </span>
          </div>
        </div>

        <div className="detail-price-box-right">
          <span className="price-title">Harga Dealer {dealer.dealerName}</span>
          <div className="price-val">{dealer.priceDisplay}</div>
        </div>
      </div>

      {/* 4. Two-Column Layout */}
      <div className="detail-two-col-layout">
        {/* Left Column */}
        <div className="detail-left-col detail-overview-panel">
          <div className="quick-overview-strip">
            <div className="quick-overview-item">
              <span className="val">{dealer.unitYear}</span>
              <span className="lbl">Tahun Unit</span>
            </div>
            <div className="quick-overview-item">
              <span className="val">{dealer.mileageKM}</span>
              <span className="lbl">Jarak Tempuh</span>
            </div>
            <div className="quick-overview-item">
              <span className="val">
                {model.specs.engine.split(" ")[0]} {model.specs.engine.split(" ")[1] || ""}
              </span>
              <span className="lbl">Tipe Mesin</span>
            </div>
            <div className="quick-overview-item">
              <span className="val">{model.specs.transmission.split(" ")[0]}</span>
              <span className="lbl">Transmisi</span>
            </div>
            <div className="quick-overview-item">
              <span className="val">{model.specs.fuel.split(" ")[0]}</span>
              <span className="lbl">Bahan Bakar</span>
            </div>
          </div>

          {/* About */}
          <div className="car-about-section">
            <h3 className="section-subheading">Tentang Mobil Ini</h3>
            <div className="car-about-text-wrap">
              {(model.description || "Unit kendaraan ini dalam kondisi prima dan siap pakai.")
                .split("\n\n")
                .map((p, i) => (
                  <p className="car-about-text" key={i}>
                    {p}
                  </p>
                ))}
            </div>
          </div>

          {/* Condition */}
          <div className="car-condition-section">
            <h3 className="section-subheading">Kondisi & Catatan Kendaraan</h3>
            <div className="car-details-table">
              <div className="detail-row">
                <span className="detail-label">Kondisi Unit</span>
                <span className="detail-value">{dealer.condition}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Catatan & Garansi Dealer</span>
                <span className="detail-value">{dealer.warrantyNotes}</span>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="car-details-section">
            <h3 className="section-subheading">Spesifikasi Detail Mobil</h3>
            <div className="car-details-table">
              <div className="detail-row">
                <span className="detail-label">Merek & Model</span>
                <span className="detail-value">
                  {model.brand} {model.name}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Tahun Kendaraan</span>
                <span className="detail-value">{dealer.unitYear}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Jarak Tempuh (KM)</span>
                <span className="detail-value">{dealer.mileageKM}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Mesin & Performa</span>
                <span className="detail-value">
                  {model.specs.engine} ({model.specs.power})
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Transmisi</span>
                <span className="detail-value">{model.specs.transmission}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Bahan Bakar & Efisiensi</span>
                <span className="detail-value">
                  {model.specs.fuel} • {model.specs.consumption}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Kapasitas Tempat Duduk</span>
                <span className="detail-value">{model.specs.seats}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Sistem Keselamatan</span>
                <span className="detail-value">{model.specs.safety}</span>
              </div>
            </div>
          </div>

          {/* Features */}
          {model.features && model.features.length > 0 && (
            <div className="car-features-section">
              <div className="features-section-header">
                <h3 className="section-subheading">Fitur Mobil</h3>
                <span className="features-hint">
                  <i className="bi bi-arrow-right-circle"></i> Geser untuk lihat lebih banyak
                </span>
              </div>
              <div className="features-scroll-row">
                {model.features.map((f) => (
                  <article className="feature-card-vertical" key={f.name}>
                    <div className="feature-card-media">
                      <img src={f.image || model.image} alt={f.name} loading="lazy" />
                      <span className="feature-card-badge">
                        <i className={`bi ${f.icon || "bi-stars"}`}></i>
                      </span>
                    </div>
                    <div className="feature-card-overlay">
                      <h4 className="feature-card-title">{f.name}</h4>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* For Sale By Dealer */}
          <div className="for-sale-by-section">
            <div className="for-sale-card">
              <div className="for-sale-item">
                <div className="for-sale-dealer-head">
                  <strong className="for-sale-dealer-title">{dealer.dealerName}</strong>
                  <a href={`/dealer/${masterDealer.id}`} className="for-sale-listings-link">
                    <i className="bi bi-box-arrow-up-right"></i> {dealerUnitsCount} Unit Dijual
                  </a>
                </div>
              </div>

              <div className="for-sale-item">
                <span className="for-sale-label">Terdaftar di Garazi Sejak</span>
                <strong className="for-sale-value">2022</strong>
              </div>

              <div className="for-sale-item">
                <span className="for-sale-label">Alamat / Lokasi Showroom</span>
                <strong className="for-sale-value">{masterDealer.address}</strong>
              </div>

              <div className="for-sale-item">
                <span className="for-sale-label">Nomor Telepon Dealer</span>
                <a href={waLink(dealer, `Halo ${dealer.dealerName}, saya tertarik dengan unit ${model.name}.`)} target="_blank" className="for-sale-phone-link">
                  <i className="bi bi-whatsapp text-success"></i> Tampilkan Nomor Telepon (+62{" "}
                  {dealer.whatsappNumber ? dealer.whatsappNumber.slice(2) : "812-3456-7890"})
                </a>
              </div>

              <div className="for-sale-item">
                <span className="for-sale-label">Referensi Listing Unit</span>
                <strong className="for-sale-value">GRZ-{model.id.toUpperCase().slice(0, 8)}-0{activeIdx + 1}</strong>
              </div>

              <div className="for-sale-item for-sale-footer-row">
                <div>
                  <span className="for-sale-label">Tanggal Didaftarkan</span>
                  <strong className="for-sale-value">10 Agustus 2026</strong>
                </div>
                <button type="button" className="btn-report-listing">
                  <i className="bi bi-exclamation-circle"></i> Laporkan Listing
                </button>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="car-reviews-section">
            <h3 className="section-subheading">Ulasan & Rating Dealer Penjual</h3>

            <div className="reviews-summary-card">
              <div className="review-score-box">
                <div className="big-score">{dealer.rating.toFixed(1)}</div>
                <div className="score-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className="bi bi-star-fill text-warning"></i>
                  ))}
                </div>
                <span className="score-count">Berdasarkan 48 ulasan pembeli terverifikasi</span>
              </div>

              <div className="review-bars-breakdown">
                {[
                  { lbl: "5 Bintang", pct: 92 },
                  { lbl: "4 Bintang", pct: 6 },
                  { lbl: "3 Bintang", pct: 2 },
                ].map((b) => (
                  <div className="bar-row" key={b.lbl}>
                    <span className="bar-lbl">{b.lbl}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${b.pct}%` }}></div>
                    </div>
                    <span className="bar-percent">{b.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reviews-list-container">
              <div className="review-user-card">
                <div className="review-card-header">
                  <div className="user-avatar-initials">BS</div>
                  <div className="user-meta-info">
                    <h4 className="user-name">
                      Bambang S. <span className="badge-buyer-verified">Buyer Terverifikasi</span>
                    </h4>
                    <span className="review-dealer-ref">
                      Transaksi via <strong>{dealer.dealerName}</strong> • Unit {model.name}
                    </span>
                  </div>
                  <div className="review-date-badge">10 Agt 2026</div>
                </div>
                <div className="review-rating-stars">
                  <Stars />
                  <span className="review-headline-title">Sangat Memuaskan & Transparan!</span>
                </div>
                <p className="review-body-text">
                  Proses pembelian unit di dealer ini sangat cepat dan tanpa kendala. Kondisi mobil 100% presisi sesuai
                  foto katalog, dokumen BPKB & STNK lengkap dan bisa langsung balik nama. Sales dealer sangat membantu
                  hingga pengiriman unit sampai ke rumah.
                </p>
                <div className="review-footer-action">
                  <span className="helpful-btn">
                    <i className="bi bi-hand-thumbs-up"></i> Membantu (18)
                  </span>
                  <span className="review-tag-pill">Pelayanan Cepat</span>
                  <span className="review-tag-pill">Kondisi Istimewa</span>
                </div>
              </div>

              <div className="review-user-card">
                <div className="review-card-header">
                  <div className="user-avatar-initials bg-purple">HK</div>
                  <div className="user-meta-info">
                    <h4 className="user-name">
                      Hendra K. <span className="badge-buyer-verified">Buyer Terverifikasi</span>
                    </h4>
                    <span className="review-dealer-ref">
                      Transaksi via <strong>{dealer.dealerName}</strong> • Unit {model.name}
                    </span>
                  </div>
                  <div className="review-date-badge">4 Agt 2026</div>
                </div>
                <div className="review-rating-stars">
                  <Stars />
                  <span className="review-headline-title">Rekomendasi Dealer Resmi Terbaik</span>
                </div>
                <p className="review-body-text">
                  Respon dealer cepat melalui WhatsApp Garazi. Bebas banjir & tabrakan sudah dicek independen, garansi
                  mesin berjalan sesuai janji. Nego harga juga sangat ramah. Garazi sangat memudahkan cari mobil
                  berkualitas!
                </p>
                <div className="review-footer-action">
                  <span className="helpful-btn">
                    <i className="bi bi-hand-thumbs-up"></i> Membantu (12)
                  </span>
                  <span className="review-tag-pill">Recomended Dealer</span>
                  <span className="review-tag-pill">Transparan</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="detail-right-col detail-dealers-panel">
          <div className="dealer-inquiry-panel">
            <div className="inquiry-agent-header">
              <div className="agent-avatar-circle">
                <i className="bi bi-person-fill"></i>
              </div>
              <div className="agent-profile-meta">
                <h4 className="agent-name">{dealer.dealerName}</h4>
                <span className="agent-subtitle">Dealer Terverifikasi Garazi</span>
                <a href={waLink(dealer, `Halo ${dealer.dealerName}, saya tertarik dengan unit ${model.name}.`)} target="_blank" className="agent-call-link">
                  <i className="bi bi-telephone-fill"></i> Hubungi Dealer
                </a>
              </div>
            </div>

            <form
              className="inquiry-form-body"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(
                  waLink(dealer, `Halo ${dealer.dealerName}, nama saya (nama) (nomer). Saya tertarik dengan unit ${model.name}.`),
                  "_blank",
                );
              }}
            >
              <div className="form-group-sm">
                <input type="text" className="inquiry-input-field" placeholder="Nama Anda" required />
              </div>
              <div className="form-group-sm">
                <input type="email" className="inquiry-input-field" placeholder="Alamat email Anda" required />
              </div>
              <div className="form-group-sm phone-input-group">
                <div className="country-code-pill">
                  <span>🇮🇩 +62</span>
                </div>
                <input type="tel" className="inquiry-input-field phone-field" placeholder="Nomor WhatsApp" required />
              </div>
              <div className="form-group-sm">
                <textarea className="inquiry-textarea-field" rows={3} defaultValue={`Saya tertarik dengan unit ${model.name} (${dealer.unitYear}) seharga ${dealer.priceDisplay}. Mohon informasi selengkapnya.`} />
              </div>

              <button type="submit" className="btn-send-inquiry">
                <i className="bi bi-send-fill"></i> Kirim Pesan
              </button>

              <div className="inquiry-checkboxes">
                <label className="inquiry-checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <span>Beritahu saya via email jika ada penawaran serupa</span>
                </label>
                <label className="inquiry-checkbox-item">
                  <input type="checkbox" defaultChecked required />
                  <span>
                    Saya menyetujui <a href="#">Syarat & Ketentuan</a> serta <a href="#">Kebijakan Privasi Garazi</a>
                  </span>
                </label>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}