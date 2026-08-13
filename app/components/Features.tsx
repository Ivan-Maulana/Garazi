const features = [
  {
    icon: "bi-phone-vibrate",
    title: "Seamless booking",
    desc: "Pemesanan serba online instan hanya dalam 2 menit.",
  },
  {
    icon: "bi-gem",
    title: "Pilihan Multi-Dealer Terlengkap",
    desc: "Bandingkan unit dari Kcunk Motor, Mobil88, Auto2000, & dealer terverifikasi.",
  },
  {
    icon: "bi-arrow-counterclockwise",
    title: "Spesifikasi & Kelebihan Kekurangan",
    desc: "Dapatkan gambaran komparasi transparan sebelum membeli.",
  },
  {
    icon: "bi-shield-check",
    title: "No messaging fees & transparent price",
    desc: "Tanpa biaya tersembunyi, langsung kontak WA dealer resmi.",
  },
];

export default function Features() {
  return (
    <section className="section features-section">
      <div className="container">
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-item" key={f.title}>
              <div className="feature-icon">
                <i className={`bi ${f.icon}`}></i>
              </div>
              <div className="feature-text">
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}