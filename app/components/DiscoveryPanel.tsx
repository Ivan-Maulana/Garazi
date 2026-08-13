const brands = ["Semua Merek", "Toyota", "Honda", "Mitsubishi", "Hyundai", "Suzuki", "BMW", "Mercedes-Benz", "Tesla"];
const bodyTypes = ["Semua Tipe Bodi", "SUV", "MPV", "Sedan", "Electric"];
const conditions = ["Semua Kondisi", "Mobil Bekas", "Mobil Baru"];
const prices = ["Semua Harga", "Di bawah Rp 200 Juta", "Rp 200 - 400 Juta", "Rp 400 - 800 Juta", "Di atas Rp 800 Juta"];

function Dropdown({ title, icon, options, id }: { title: string; icon: string; options: string[]; id: string }) {
  return (
    <div className="panel-grid-col custom-dropdown-col" data-dropdown={id}>
      <div className="custom-dropdown-trigger">
        <div className="dropdown-trigger-info">
          <span className="col-title">
            <i className={`bi ${icon} col-icon`}></i> {title}
          </span>
          <span className="dropdown-selected-text">{options[0]}</span>
        </div>
        <i className="bi bi-chevron-down dropdown-chevron"></i>
      </div>
      <div className="custom-dropdown-menu">
        {options.map((opt, i) => (
          <div key={opt} className={`custom-dropdown-option${i === 0 ? " active-opt" : ""}`}>
            <i className="bi bi-check2 check-icon"></i> {opt}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DiscoveryPanel() {
  return (
    <section className="discovery-panel-section" id="discovery-panel">
      <div className="discovery-container edge-to-edge">
        <div className="panel-card full-width-panel edge-card grid-panel-card">
          <div className="container">
            <div className="panel-dropdown-layout">
              <Dropdown title="Merek" icon="bi-grid-3x3-gap-fill" options={brands} id="brand" />
              <Dropdown title="Tipe Bodi" icon="bi-car-front-fill" options={bodyTypes} id="bodyType" />
              <Dropdown title="Kondisi" icon="bi-tags-fill" options={conditions} id="condition" />
              <Dropdown title="Rentang Harga" icon="bi-cash-stack" options={prices} id="price" />
              <div className="panel-grid-col dropdown-col action-col">
                <button type="button" className="btn-search-dropdown">
                  <i className="bi bi-search"></i> Cari Mobil
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}