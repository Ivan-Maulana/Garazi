export default function Footer() {
  return (
    <footer className="footer-section" id="contact">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <a href="/" className="logo footer-logo">
              <img src="/assets/Logo/Text hitam.png" alt="Garazi Logo" className="logo-img" />
            </a>
            <p className="newsletter-label">Subscribe to the newsletter</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Email..." required />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>
          </div>

          <div className="footer-col">
            <h4>Dealer Mitra</h4>
            <ul>
              {["Kcunk Motor", "Mobil88", "Auto2000", "Garasi Bekas Tulungagung", "Garis Depan Mobil"].map((d) => (
                <li key={d}>
                  <a href="#">{d}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {["Mobil Bekas", "Mobil Baru", "Mobil Keluarga MPV", "SUV Tangguh", "Mobil Listrik EV"].map((e) => (
                <li key={e}>
                  <a href="#">{e}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Lokasi Dealer</h4>
            <ul>
              {["Kediri", "Surabaya", "Jakarta", "Bandung", "Malang"].map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© 2026 Garazi Inc. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Terms</a>
            <a href="#">Privacy policy</a>
            <a href="#">Legal notice</a>
          </div>
          <div className="social-links">
            <a href="#" aria-label="YouTube"><i className="bi bi-youtube"></i></a>
            <a href="#" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
            <a href="#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
            <a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}