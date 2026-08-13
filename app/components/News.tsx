const articles = [
  {
    img: "/assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_55 PM.png",
    badge: "Tips & Panduan",
    date: "12 Agt 2026",
    readTime: "3 min baca",
    title: "5 Panduan Wajib Sebelum Membeli Mobil Bekas di Dealer Terverifikasi",
    excerpt:
      "Simak hal-hal krusial yang wajib Anda periksa mulai dari kelengkapan dokumen, fisik mesin, hingga riwayat servis kendaraan.",
  },
  {
    img: "/assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_59 PM.png",
    badge: "Review Mobil",
    date: "10 Agt 2026",
    readTime: "5 min baca",
    title: "Review Honda HR-V 2026: SUV Compact Terfavorit untuk Penggunaan Harian",
    excerpt:
      "Ulasan mendalam perihal performa mesin, efisiensi konsumsi BBM, serta fitur keselamatan Honda Sensing pada HR-V terbaru.",
  },
  {
    img: "/assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_02 PM.png",
    badge: "Perawatan Mobil",
    date: "08 Agt 2026",
    readTime: "4 min baca",
    title: "Cara Mudah Merawat Mesin Turbo Charger Agar Awet & Tetap Bertenaga",
    excerpt:
      "Pelajari langkah-langkah simpel seperti pemilihan oli yang tepat dan kebiasaan mematikan mesin setelah perjalanan jauh.",
  },
];

export default function News() {
  return (
    <section className="section news-section" id="garazi-news">
      <div className="container">
        <div className="news-section-head">
          <div className="head-title-wrap">
            <h2 className="section-title">Garazi News & Artikel</h2>
            <p className="section-subtitle">
              Dapatkan wawasan otomotif terbaru, tips perawatan kendaraan, dan panduan lengkap dari para ahli.
            </p>
          </div>
        </div>

        <div className="news-grid">
          {articles.map((a) => (
            <article className="news-card" key={a.title}>
              <div className="news-img-wrap">
                <img src={a.img} alt={a.title} className="news-img" />
                <span className="news-category-badge">{a.badge}</span>
              </div>
              <div className="news-content">
                <div className="news-meta">
                  <span>
                    <i className="bi bi-calendar3"></i> {a.date}
                  </span>
                  <span>•</span>
                  <span>
                    <i className="bi bi-clock"></i> {a.readTime}
                  </span>
                </div>
                <h3 className="news-title">{a.title}</h3>
                <p className="news-excerpt">{a.excerpt}</p>
                <a href="#" className="news-link">
                  Baca Selengkapnya <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}