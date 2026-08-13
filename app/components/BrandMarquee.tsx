export const brandLogos = [
  { src: "/assets/brand/toyota-logo-png_seeklogo-258445.png", brand: "Toyota" },
  { src: "/assets/brand/Mitsubishi-logo.png", brand: "Mitsubishi" },
  { src: "/assets/brand/mercedes-benz-logo-png_seeklogo-91081.png", brand: "Mercedes-Benz" },
  { src: "/assets/brand/suzuki-logo-png_seeklogo-134277.png", brand: "Suzuki" },
  { src: "/assets/brand/BYD_Auto_2022_logo.svg", brand: "BYD" },
  { src: "/assets/brand/Daihatsu-Logo.wine.svg", brand: "Daihatsu" },
  { src: "/assets/brand/wuling.png", brand: "Wuling", jpg: true },
];

export default function BrandMarquee() {
  const items = [...brandLogos, ...brandLogos, ...brandLogos];
  return (
    <section className="brand-marquee-section">
      <div className="brand-marquee-wrapper">
        <div className="brand-marquee-track">
          {items.map((logo, i) => (
            <div className="brand-marquee-item" data-brand={logo.brand} key={`${logo.brand}-${i}`}>
              <img
                src={logo.src}
                alt={`${logo.brand} Logo`}
                className={`brand-marquee-img${logo.jpg ? " brand-jpg" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}