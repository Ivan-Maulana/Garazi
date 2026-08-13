import { carModels } from "@/lib/data";

export function RecommendedGrid({ currentId }: { currentId: string }) {
  const others = carModels.filter((m) => m.id !== currentId).slice(0, 4);

  return (
    <div className="trend-grid" id="recommendedGrid">
      {others.map((model) => (
        <div key={model.id} className={`vehicle-card${model.featured ? " featured-card" : ""}`}>
          <a href={`/detail/${model.id}`} className="vehicle-img-wrap" style={{ display: "block" }}>
            <img src={model.image} alt={model.name} className="vehicle-img" />
          </a>

          <div className="vehicle-head">
            <div className="vehicle-title-wrap">
              <span className="vehicle-brand">
                {model.brand} • {model.bodyType}
              </span>
              <h3 className="vehicle-title">{model.name}</h3>
            </div>
          </div>

          <div className="vehicle-specs-tags">
            <span className="spec-tag">
              <i className="bi bi-shop"></i> {model.dealers.length} Dealer
            </span>
            <span className="spec-tag">
              <i className="bi bi-gear-wide-connected"></i> {model.specs.transmission}
            </span>
            <span className="spec-tag">
              <i className="bi bi-people"></i> {model.specs.seats}
            </span>
          </div>

          <div className="vehicle-bottom">
            <div className="vehicle-price">
              <span className="price-label">Mulai dari</span>
              <span className="price-amount">{model.priceRangeDisplay.split(" - ")[0]}</span>
            </div>
            <a href={`/detail/${model.id}`} className="book-btn" style={{ display: "inline-flex", textDecoration: "none" }}>
              Detail
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}