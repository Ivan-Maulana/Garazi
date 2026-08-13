/* ==========================================================================
   Garazi - Login (login.html)
   Handles login form on the standalone login page. Login as seller/dealer
   routes to seller-dashboard.html; login as platform owner routes to
   dashboard.html. Session & profile button state are handled in script.js.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const rememberInput = document.getElementById('loginRemember');
  const toggleBtn = document.getElementById('togglePassword');
  const instantLoginBtn = document.getElementById('instantLoginBtn');
  const roleBtns = document.querySelectorAll('.login-role-btn');

  // Konfigurasi tampilan & tujuan redirect per role
  const roleConfig = {
    seller: {
      redirect: 'seller-dashboard.html',
      icon: '<i class="bi bi-shop-window"></i>',
      title: 'Login Dashboard Penjual',
      sub: 'Masuk sebagai dealer mitra untuk kelola unit, permintaan pembeli, dan statistik toko Anda.',
      emailLabel: 'Email Toko',
      emailPlaceholder: 'nama@tokomobil.com',
      storeName: 'Kcunk Motor',
      email: 'kcunk@garazi.id',
      aside: {
        badge: '<i class="bi bi-shield-check"></i> Dealer Mitra Terverifikasi',
        title: 'Jual Lebih Cepat dengan Dashboard Penjual Garazi',
        text: 'Kelola seluruh aktivitas toko Anda dalam satu tempat, mulai dari penawaran unit hingga transaksi yang tercatat otomatis.',
        list: [
          ['bi-bag-check-fill', 'Pasang unit mobil & atur stok dengan mudah'],
          ['bi-chat-dots-fill', 'Terima permintaan pembeli secara langsung'],
          ['bi-graph-up-arrow', 'Pantau statistik kunjungan & penjualan toko'],
          ['bi-patch-check-fill', 'Badge terverifikasi & prioritas pencarian']
        ],
        cta: 'Belum punya akun dealer?',
        linkText: 'Daftar jadi mitra',
        linkHref: 'jual-mobil.html'
      }
    },
    owner: {
      redirect: 'dashboard.html',
      icon: '<i class="bi bi-shield-fill-check"></i>',
      title: 'Login Dashboard Pemilik',
      sub: 'Masuk sebagai pemilik platform Garazi untuk kelola tipe mobil, unit listing dealer, dan analitik marketplace.',
      emailLabel: 'Email Admin',
      emailPlaceholder: 'admin@garazi.id',
      storeName: 'Admin Garazi',
      email: 'admin@garazi.id',
      aside: {
        badge: '<i class="bi bi-shield-fill-check"></i> Pemilik Platform',
        title: 'Kendalikan Seluruh Marketplace Garazi',
        text: 'Pantau performa katalog, unit listing dealer mitra, artikel, hingga iklan dalam satu dashboard pemilik.',
        list: [
          ['bi-grid-1x2-fill', 'Kelola tipe mobil & unit listing seluruh dealer'],
          ['bi-bar-chart-steps', 'Analitik pengunjung & performa iklan dealer'],
          ['bi-newspaper', 'Kelola artikel, berita, dan konten publik'],
          ['bi-trophy-fill', 'Peringkat dealer mitra & kesehatan inventori']
        ],
        cta: 'Butuh bantuan admin?',
        linkText: 'Hubungi Tim Garazi',
        linkHref: 'index.html#contact'
      }
    }
  };

  let role = 'seller';

  const renderRole = () => {
    const cfg = roleConfig[role];
    const el = (id) => document.getElementById(id);

    if (el('loginRoleTitle')) el('loginRoleTitle').textContent = cfg.title;
    if (el('loginRoleSub')) el('loginRoleSub').textContent = cfg.sub;
    if (el('loginEmailLabel')) el('loginEmailLabel').textContent = cfg.emailLabel;
    if (emailInput) emailInput.placeholder = cfg.emailPlaceholder;

    if (el('loginAsideBadge')) el('loginAsideBadge').innerHTML = cfg.aside.badge;
    if (el('loginAsideTitle')) el('loginAsideTitle').textContent = cfg.aside.title;
    if (el('loginAsideText')) el('loginAsideText').textContent = cfg.aside.text;

    const asideList = el('loginAsideList');
    if (asideList) {
      asideList.innerHTML = cfg.aside.list
        .map(([icon, txt]) => `<li><i class="bi ${icon}"></i> ${txt}</li>`)
        .join('');
    }

    if (el('loginAsideCta')) el('loginAsideCta').textContent = cfg.aside.cta;
    const asideLink = el('loginAsideLink');
    if (asideLink) {
      asideLink.setAttribute('href', cfg.aside.linkHref);
      asideLink.innerHTML = `${cfg.aside.linkText} <i class="bi bi-arrow-right"></i>`;
    }
  };

  // Role switcher
  roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      role = btn.dataset.role;
      roleBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderRole();
    });
  });

  // Toggle password visibility
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      toggleBtn.innerHTML = show
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
    });
  }

  const saveSession = (storeName, email, instant = false) => {
    localStorage.setItem('garazi_seller_session', JSON.stringify({
      role,
      storeName,
      email,
      dealerId: 'kcunk-motor',
      instant,
      loginAt: new Date().toISOString()
    }));
    document.cookie = 'garazi_seller=active; path=/; max-age=86400';
  };

  const redirectToDashboard = () => {
    window.location.href = roleConfig[role].redirect;
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim() || roleConfig[role].email;
      const storeName = email.split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase()) || 'Dealer Garazi';

      saveSession(storeName, email, false);
      redirectToDashboard();
    });
  }

  // Instant login: langsung masuk tanpa mengisi form
  if (instantLoginBtn) {
    instantLoginBtn.addEventListener('click', () => {
      const cfg = roleConfig[role];
      saveSession(cfg.storeName, cfg.email, true);
      redirectToDashboard();
    });
  }

  // Jika sudah login, alihkan langsung ke dashboard sesuai role
  const existing = localStorage.getItem('garazi_seller_session');
  if (existing) {
    try {
      const s = JSON.parse(existing);
      window.location.href = roleConfig[s.role] ? roleConfig[s.role].redirect : 'seller-dashboard.html';
    } catch (err) {
      window.location.href = 'seller-dashboard.html';
    }
  }

  renderRole();
});