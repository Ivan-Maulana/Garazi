export default function BentoPromo() {
  return (
    <section className="section bento-promo-section" id="bento-promo">
      <div className="container">
        <div className="bento-section-head">
          <div className="head-title-wrap">
            <h2 className="section-title">Penawaran Terbaik Bulan Ini</h2>
            <p className="section-subtitle">
              Dapatkan promo spesial, garansi tambahan, dan fasilitas pembayaran menarik dari Garazi & Dealer
              Terverifikasi.
            </p>
          </div>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-hero-card">
            <div className="bento-card-bg">
              <img src="/assets/banners/Promo.png" alt="Promo Spesial Agustusan" className="bento-bg-img" />
              <div className="bento-overlay-gradient"></div>
            </div>
            <div className="bento-card-content">
              <div className="bento-hero-main-content">
                <h3 className="bento-card-title">DP Rp 0 & Bunga 0% Selama 1 Tahun</h3>
                <p className="bento-card-desc">
                  Bawa pulang SUV atau Sedan impianmu tanpa DP dengan proses persetujuan cepat & transparan.
                </p>
              </div>
              <div className="bento-card-actions">
                <a href="#verified-dealers" className="btn bento-btn-primary">
                  Klaim Promo Sekarang <i className="bi bi-arrow-right-short"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="bento-card bento-card-warranty">
            <div className="bento-card-content">
              <div>
                <h3 className="bento-card-title">Garansi Mesin & Transmisi 1 Tahun</h3>
                <p className="bento-card-desc">
                  Setiap pembelian unit terverifikasi gratis perlindungan mesin & transmisi hingga 30.000 KM.
                </p>
              </div>
              <a href="#verified-dealers" className="bento-action-link bento-link-light">
                Pelajari Selengkapnya <i className="bi bi-chevron-right"></i>
              </a>
            </div>
          </div>

          <div className="bento-card bento-card-tradein">
            <div className="bento-card-content">
              <div>
                <h3 className="bento-card-title">Tukar Tambah Lebih Untung</h3>
                <p className="bento-card-desc">
                  Tukar mobil lama merk apa saja. Inspeksi 175 titik gratis langsung di lokasi Anda.
                </p>
              </div>
              <a href="#verified-dealers" className="bento-action-link">
                Hitung Estimasi Harga <i className="bi bi-chevron-right"></i>
              </a>
            </div>
          </div>

          <div className="bento-card bento-card-finance">
            <div className="bento-card-content">
              <div>
                <h3 className="bento-card-title">Cicilan Ringan Mulai 2 Juta/Bulan</h3>
                <p className="bento-card-desc">
                  Simulasi kredit instan dengan tenor fleksibel hingga 6 tahun dari partner terpercaya.
                </p>
              </div>
              <div className="bento-finance-cta">
                <a href="#verified-dealers" className="btn bento-btn-outline">
                  Simulasi Kredit <i className="bi bi-calculator"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}