export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-card">
        <div className="hero-backdrop">
          <img
            src="/assets/hero/Zooming_out_view_202608121356.jpeg"
            alt="Multi Dealer Cars Showcase"
            className="hero-img"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content container">
          <div className="hero-title-wrap">
            <h1 className="hero-title">Temukan Mobil Impianmu</h1>
          </div>
        </div>
      </div>
    </section>
  );
}