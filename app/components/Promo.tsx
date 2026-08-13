export default function Promo() {
  return (
    <section className="section promo-section">
      <div className="container">
        <div className="promo-card">
          <div className="promo-content">
            <h2 className="promo-title">Book Tesla with a big discount</h2>
            <p className="promo-desc">
              Rasakan sensasi akselerasi instan dan teknologi autopilot Tesla Model X dengan paket diskon penawaran
              terbatas.
            </p>
            <button className="btn-primary promo-btn" id="promoBtn">
              Book Now
            </button>
          </div>

          <div className="promo-image-wrap">
            <img
              src="/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png"
              alt="Tesla Model X"
              className="promo-img"
            />
          </div>

          <div className="promo-badge">
            <span className="badge-percent">50%</span>
            <span className="badge-text">
              For everyone
              <br />
              Tesla cars
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}