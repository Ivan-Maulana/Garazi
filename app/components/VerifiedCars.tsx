import { carModels, dealersMaster } from "@/lib/data";

export default function VerifiedCars() {
  const dealerLookup = new Map(dealersMaster.map((d) => [d.id, d]));
  const listing = carModels.flatMap((model) =>
    model.dealers.map((offer) => ({
      model,
      offer,
      masterDealer: dealerLookup.get(offer.dealerId) || {
        name: offer.dealerName,
        location: offer.location,
        avatarIcon: "bi-patch-check-fill",
      },
    })),
  );

  return (
    <section className="section verified-dealers-section" id="verified-dealers">
      <div className="container">
        <div className="verified-section-head">
          <div className="head-title-wrap">
            <h2 className="section-title">Mobil Pilihan Dealer Terverifikasi</h2>
          </div>
        </div>

        <div className="verified-cars-slider-wrapper">
          <div className="verified-cars-grid">
            {listing.map(({ model, offer, masterDealer }) => (
              <div className="verified-car-card" key={`${model.id}-${offer.dealerId}`}>
                <div className="v-card-media">
                  <img src={model.image} alt={model.name} className="v-card-img" />
                </div>

                <div className="v-card-dealer-bar">
                  <div className="v-dealer-meta">
                    <div className="v-dealer-avatar">
                      <i className={`bi ${masterDealer.avatarIcon}`}></i>
                    </div>
                    <div className="v-dealer-name-wrap">
                      <span className="v-dealer-name">
                        {masterDealer.name} <i className="bi bi-patch-check-fill check-icon"></i>
                      </span>
                      <span className="v-dealer-loc">
                        <i className="bi bi-geo-alt"></i> {masterDealer.location}
                      </span>
                    </div>
                  </div>
                  <span className="v-dealer-rating">
                    <i className="bi bi-star-fill"></i> {offer.rating.toFixed(1)}
                  </span>
                </div>

                <button className="v-wishlist-btn" aria-label="Simpan Favorit">
                  <i className="bi bi-heart"></i>
                </button>

                <div className="v-card-overlay">
                  <div>
                    <h3 className="v-car-title">{model.name}</h3>
                    <div className="v-overlay-dealer">
                      <i className="bi bi-patch-check-fill"></i> {offer.dealerName}
                    </div>
                  </div>

                  <div className="v-specs-list">
                    <span className="v-spec-pill">
                      <i className="bi bi-calendar3"></i> {offer.unitYear}
                    </span>
                    <span className="v-spec-pill">
                      <i className="bi bi-speedometer2"></i> {offer.mileageKM}
                    </span>
                    <span className="v-spec-pill">
                      <i className="bi bi-gear-wide-connected"></i> {model.specs.transmission.split(" ")[0]}
                    </span>
                  </div>

                  <div className="v-card-footer">
                    <div className="v-price-wrap">
                      <span className="v-price-label">Harga Dealer</span>
                      <span className="v-price-val">{offer.priceDisplay}</span>
                    </div>
                    <div className="v-card-actions">
                      <a href={`/detail/${model.id}`} className="v-btn-detail">
                        Detail
                      </a>
                    </div>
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