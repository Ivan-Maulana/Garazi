"use client";

import { useState } from "react";
import { carModels } from "@/lib/data";

const filters = [
  { key: "all", label: "All" },
  { key: "SUV", label: "SUV" },
  { key: "MPV", label: "MPV" },
  { key: "Sedan", label: "Sedan" },
  { key: "EV", label: "Electric" },
];

export default function TrendVehicles() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? carModels : carModels.filter((m) => m.bodyType === active);

  return (
    <section className="section trend-section" id="katalog-model">
      <div className="container">
        <div className="section-header">
          <div className="header-left">
            <h2 className="section-title">Trend vehicles</h2>
            <div className="filter-pills" id="categoryFilter">
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`filter-pill${active === f.key ? " active" : ""}`}
                  onClick={() => setActive(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <a href="#katalog-model" className="view-all-btn">
            View All <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        <div className="trend-grid" id="trendGrid">
          {filtered.map((model) => (
            <div key={model.id} className={`vehicle-card${model.featured ? " featured-card" : ""}`}>
              <div className="vehicle-img-wrap">
                <img src={model.image} alt={model.name} className="vehicle-img" />
                <button className="wishlist-btn" aria-label="Simpan ke Favorit">
                  <i className="bi bi-heart"></i>
                </button>
              </div>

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
                <a href={`/detail/${model.id}`} className="book-btn">
                  Detail
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}