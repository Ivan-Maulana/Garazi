import { dealersMaster, carModels } from "@/lib/data";

export default function VerifiedDealers() {
  const catalogCount = dealersMaster.length;

  return (
    <section className="section verified-dealers-directory-section" id="verified-dealers-directory">
      <div className="container">
        <div className="verified-directory-card-wrapper">
          <div className="verified-directory-head">
            <div className="head-title-wrap">
              <h2 className="section-title dark-card-title">Dealer Terverifikasi</h2>
              <p className="section-subtitle dark-card-subtitle">
                Mitra dealer terpercaya dengan jaminan inspeksi 175 titik, bebas laka/banjir, & kelengkapan dokumen
                terverifikasi.
              </p>
            </div>
          </div>

          <div className="verified-directory-grid">
            {dealersMaster.map((dealer) => (
              <div className="v-directory-card" key={dealer.id}>
                <div className="v-dir-banner">
                  <img src={dealer.bannerImage} alt={dealer.name} className="v-dir-banner-img" />
                  <div className="v-dir-banner-overlay"></div>
                </div>

                <div className="v-dir-avatar-wrap">
                  <i className={`bi ${dealer.avatarIcon}`}></i>
                </div>

                <div className="v-dir-card-body">
                  <div className="v-dir-dealer-name">
                    {dealer.name}
                    {dealer.isVerified && (
                      <i className="bi bi-patch-check-fill check-icon" title="Dealer Terverifikasi"></i>
                    )}
                  </div>

                  <div className="v-dir-meta-row">
                    <span className="v-dir-location">
                      <i className="bi bi-geo-alt-fill"></i> {dealer.location}
                    </span>
                    <span className="v-dir-rating-pill">
                      <i className="bi bi-star-fill"></i> {dealer.rating.toFixed(1)}{" "}
                      <span className="reviews">({dealer.reviewsCount})</span>
                    </span>
                  </div>

                  <div className="v-dir-badges">
                    {dealer.badges.slice(0, 3).map((badge) => (
                      <span className="v-dir-badge-tag" key={badge}>
                        {badge}
                      </span>
                    ))}
                  </div>

                  <p className="v-dir-desc">{dealer.description}</p>

                  <div className="v-dir-card-footer">
                    <div className="v-dir-footer-left">
                      <span className="v-dir-units">
                        <i className="bi bi-car-front-fill"></i> <strong>{catalogCount}</strong> Unit Stok
                      </span>
                    </div>
                    <span className="v-dir-arrow-btn" aria-label="Lihat Dealer">
                      <i className="bi bi-arrow-right"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}