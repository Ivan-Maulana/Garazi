/* ==========================================================================
   Garazi - Dashboard Penjual (seller-dashboard.html)
   Sidebar Navigation, Dealer Inventory, Leads, Stats & Settings
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // Logout - Bersihkan session lalu kembali ke situs
  // ==========================================================================
  const logoutBtn = document.querySelector('.seller-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('garazi_seller_session');
      document.cookie = 'garazi_seller=; path=/; max-age=0';
      window.location.href = logoutBtn.getAttribute('href') || 'index.html';
    });
  }

  // ==========================================================================
  // Seller (Dealer) Profile - Kcunk Motor
  // ==========================================================================
  const dealerProfile = {
    name: 'Kcunk Motor',
    tagline: 'Dealer Mobil Bekas Terpercaya Kediri',
    location: 'Kediri, Jawa Timur',
    address: 'Jl. Raya Kediri - Blitar No. 88, Gurah, Kediri',
    rating: 4.9,
    reviewsCount: 142,
    isVerified: true,
    phone: '0812-3456-7890',
    telp: '0354-123456',
    email: 'admin@kcunkmotor.id',
    whatsappNumber: '6281234567890',
    operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
    logo: '',
    instagram: '@kcunkmotor',
    facebook: 'Kcunk Motor Official',
    description: 'Kcunk Motor Kediri merupakan dealer jual beli mobil bekas terkemuka di Jawa Timur dengan jaminan inspeksi 175 titik, garansi bebas tabrak & bebas banjir, serta pilihan skema kredit DP rendah.'
  };

  // Muat profil tersimpan dari localStorage (jika ada)
  try {
    const saved = JSON.parse(localStorage.getItem('garazi_store_profile') || 'null');
    if (saved && saved.name) Object.assign(dealerProfile, saved);
  } catch (err) { /* abaikan */ }

  // ==========================================================================
  // Seller Units Dataset (Unit yang di-listing Kcunk Motor)
  // status: 'active' | 'pending' | 'sold'
  // ==========================================================================
  const STATUS_CONFIG = {
    active: { label: 'Aktif', color: '#10b981', icon: 'bi-check-circle-fill' },
    pending: { label: 'Menunggu Verifikasi', color: '#f59e0b', icon: 'bi-clock-fill' },
    sold: { label: 'Terjual', color: '#94a3b8', icon: 'bi-check2-circle' }
  };

  const LEAD_STATUS = {
    baru: { label: 'Baru', color: '#4f77ff', icon: 'bi-envelope-fill' },
    dihubungi: { label: 'Dihubungi', color: '#f59e0b', icon: 'bi-telephone-inbound-fill' },
    deal: { label: 'Deal', color: '#10b981', icon: 'bi-trophy-fill' }
  };

  // ==========================================================================
  // Promotion / Ad Packages (Iklankan Mobil & Toko)
  // ==========================================================================
  const CAR_ADS_PACKAGES = [
    { id: 'free', name: 'Iklan Standar', desc: 'Tampil pada listing biasa tanpa biaya tambahan', pricePerDay: 0, icon: 'bi-bag-check', accent: '#94a3b8' },
    { id: 'boost', name: 'Boost', desc: 'Badge "Iklan" + naik 3 posisi di hasil pencarian', pricePerDay: 50000, icon: 'bi-lightning-charge', accent: '#4f77ff' },
    { id: 'featured', name: 'Boost Unggulan', desc: 'Posisi teratas pencarian + badge emas & highlight kartu', pricePerDay: 150000, icon: 'bi-award', accent: '#f59e0b' }
  ];

  const STORE_ADS_PACKAGES = [
    { id: 'home', name: 'Tampil di Beranda', desc: 'Muncul pada section Dealer Terverifikasi di homepage', pricePerMonth: 300000, icon: 'bi-house-heart', accent: '#4f77ff' },
    { id: 'sponsored', name: 'Sponsor Dealer Khusus', desc: 'Banner sponsor di pencarian + profil toko eksklusif', pricePerMonth: 1200000, icon: 'bi-star-fill', accent: '#1B2E3C' }
  ];

  // State penyimpanan iklan (in-memory)
  let carAds = [];
  let storeAd = null;

  let units = [
    {
      id: 'kcunk-hrv-2022',
      name: 'Honda HR-V 1.5 SE',
      brand: 'Honda',
      bodyType: 'SUV',
      year: 2022,
      mileage: '22.000 KM',
      condition: 'Bekas - Mulus Like New',
      price: 295000000,
      warranty: 'Bebas Banjir & Tabrakan, Pajak Hidup, Garansi Mesin 1 Thn',
      status: 'active',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'kcunk-veloz-2022',
      name: 'Toyota All New Veloz 1.5 Q CVT',
      brand: 'Toyota',
      bodyType: 'MPV',
      year: 2022,
      mileage: '18.000 KM',
      condition: 'Bekas - Istimewa',
      price: 245000000,
      warranty: 'STNK Panjang, Bebas Laka/Banjir, Plat W',
      status: 'active',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'kcunk-xpander-2021',
      name: 'Mitsubishi Xpander Ultimate CVT',
      brand: 'Mitsubishi',
      bodyType: 'MPV',
      year: 2021,
      mileage: '28.000 KM',
      condition: 'Bekas - Pemakaian Pribadi',
      price: 235000000,
      warranty: 'Plat AG Kediri Kota, BPKB Ready On Hand',
      status: 'active',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg'
    },
    {
      id: 'kcunk-crv-2023',
      name: 'Honda CR-V 1.5 Turbo Prestige',
      brand: 'Honda',
      bodyType: 'SUV',
      year: 2023,
      mileage: '12.000 KM',
      condition: 'Bekas - Mulus Like New',
      price: 425000000,
      warranty: 'Garansi Mesin 1 Thn, Cat Original',
      status: 'pending',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'kcunk-civic-2021',
      name: 'Honda Civic RS 1.5 Turbo',
      brand: 'Honda',
      bodyType: 'Sedan',
      year: 2021,
      mileage: '34.000 KM',
      condition: 'Bekas - Tangan Pertama',
      price: 480000000,
      warranty: 'Sudah Lulus Inspeksi 175 Titik',
      status: 'sold',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'kcunk-brio-2020',
      name: 'Honda Brio Satya E CVT',
      brand: 'Honda',
      bodyType: 'Hatchback',
      year: 2020,
      mileage: '41.000 KM',
      condition: 'Bekas - Istimewa',
      price: 165000000,
      warranty: 'Pajak Panjang, Plat AG',
      status: 'sold',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    }
  ];

  // ==========================================================================
  // Leads Dataset (Permintaan dari Calon Pembeli)
  // status: 'baru' | 'dihubungi' | 'deal'
  // ==========================================================================
  let leads = [
    {
      id: 'lead-1',
      buyer: 'Andi Saputra',
      city: 'Kediri',
      unitInterest: 'Honda HR-V 1.5 SE',
      budget: 'Rp 280 - 320 Juta',
      message: 'Halo, apakah unit HR-V 2022 masih tersedia? Saya tertarik dan ingin survei minggu ini.',
      date: '12 Agt 2026',
      status: 'baru'
    },
    {
      id: 'lead-2',
      buyer: 'Rina Kartika',
      city: 'Tulungagung',
      unitInterest: 'Toyota All New Veloz 1.5 Q CVT',
      budget: 'Rp 240 - 260 Juta',
      message: 'Bisa info skema kredit DP rendah untuk Veloz 2022? Apakah bisa tuker tambah?',
      date: '11 Agt 2026',
      status: 'baru'
    },
    {
      id: 'lead-3',
      buyer: 'Budi Hartono',
      city: 'Blitar',
      unitInterest: 'Mitsubishi Xpander Ultimate CVT',
      budget: 'Rp 230 - 250 Juta',
      message: 'Apakah ada garansi mesin & transmisi? Saya sedang survei beberapa dealer.',
      date: '09 Agt 2026',
      status: 'dihubungi'
    },
    {
      id: 'lead-4',
      buyer: 'Sari Wijaya',
      city: 'Kediri',
      unitInterest: 'Honda Civic RS 1.5 Turbo',
      budget: 'Rp 470 - 500 Juta',
      message: 'Apakah Civic RS masih ready? Bisa test drive weekend?',
      date: '06 Agt 2026',
      status: 'deal'
    }
  ];

  // Sales data 6 bulan terakhir (dalam juta rupiah)
  const salesData = [
    { month: 'Mar', units: 1, revenue: 390 },
    { month: 'Apr', units: 1, revenue: 420 },
    { month: 'Mei', units: 2, revenue: 790 },
    { month: 'Jun', units: 1, revenue: 235 },
    { month: 'Jul', units: 2, revenue: 860 },
    { month: 'Agu', units: 1, revenue: 480 }
  ];

  // ==========================================================================
  // Helpers
  // ==========================================================================
  const toastContainer = document.getElementById('toastContainer');

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-item dash-toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 30);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 350);
    }, 2800);
  }

  function formatIDR(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }

  function formatShortIDR(value) {
    if (value >= 1000000000) return 'Rp ' + (value / 1000000000).toFixed(2).replace(/\.?0+$/, '') + ' M';
    if (value >= 1000000) return 'Rp ' + Math.round(value / 1000000) + ' JT';
    return formatIDR(value);
  }

  function countByStatus(list, status) {
    return list.filter(u => u.status === status).length;
  }

  function formatDateID(date) {
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function addDays(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }

  // ==========================================================================
  // Section Navigation (Sidebar Menu)
  // ==========================================================================
  const menuItems = Array.from(document.querySelectorAll('.seller-menu-item[data-section]'));
  const sections = Array.from(document.querySelectorAll('.seller-section'));

  function goToSection(name) {
    sections.forEach(s => s.classList.toggle('active', s.id === 'section-' + name));
    menuItems.forEach(m => {
      m.classList.toggle('active', m.dataset.section === name);
    });
    document.body.classList.remove('sidebar-open');
    if (name === 'ads') renderAdPerf();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  menuItems.forEach(item => {
    item.addEventListener('click', () => goToSection(item.dataset.section));
  });

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => goToSection(btn.dataset.goto));
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      q.closest('.faq-item').classList.toggle('active');
    });
  });

  // ==========================================================================
  // Sidebar Toggle (Mobile)
  // ==========================================================================
  const sidebarToggle = document.getElementById('sidebarToggle');

  sidebarToggle.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('.seller-sidebar-overlay')) {
      document.body.classList.remove('sidebar-open');
    }
  });

  // ==========================================================================
  // Reusable Donut Chart (SVG)
  // ==========================================================================
  function renderDonut(container, slices, centerLabel) {
    const radius = 60;
    const circ = 2 * Math.PI * radius;
    const total = slices.reduce((s, x) => s + x.count, 0) || 1;

    let offset = 0;
    const segs = slices.map(s => {
      const fraction = s.count / total;
      const dash = fraction * circ;
      const seg = `<circle r="${radius}" cx="80" cy="80"
        fill="none" stroke="${s.color}" stroke-width="20"
        stroke-dasharray="${dash} ${circ - dash}"
        stroke-dashoffset="${-offset}"></circle>`;
      offset += dash;
      return seg;
    }).join('');

    container.innerHTML = `
      <div class="mini-donut">
        <svg viewBox="0 0 160 160" class="mini-donut-ring">
          <circle r="${radius}" cx="80" cy="80" fill="none" stroke="#eef2f6" stroke-width="20"></circle>
          ${segs}
        </svg>
        <div class="mini-donut-center">
          <strong>${centerLabel}</strong>
        </div>
      </div>
      <ul class="mini-donut-legend">
        ${slices.map(s => `
          <li>
            <span class="legend-dot" style="background:${s.color}"></span>
            <span class="legend-label">${s.label}</span>
            <strong>${s.count}</strong>
          </li>`).join('')}
      </ul>`;
  }

  // ==========================================================================
  // Section: Ringkasan (Dashboard Overview)
  // ==========================================================================
  const sellerKpiGrid = document.getElementById('sellerKpiGrid');
  const recentLeadsList = document.getElementById('recentLeadsList');
  const sellerStatusDonut = document.getElementById('sellerStatusDonut');

  function renderOverview() {
    const activeCount = countByStatus(units, 'active');
    const soldCount = countByStatus(units, 'sold');
    const newLeads = leads.filter(l => l.status === 'baru').length;
    const activeValue = units.filter(u => u.status !== 'sold').reduce((s, u) => s + u.price, 0);

    const cards = [
      { icon: 'bi-car-front-fill', label: 'Unit Aktif', value: activeCount, note: 'Sedang tayang di katalog', color: '#10b981' },
      { icon: 'bi-check2-circle', label: 'Unit Terjual', value: soldCount, note: 'Riwayat penjualan', color: '#1B2E3C' },
      { icon: 'bi-chat-dots', label: 'Permintaan Baru', value: newLeads, note: 'Belum dihubungi', color: '#4f77ff' },
      { icon: 'bi-cash-stack', label: 'Nilai Unit Aktif', value: formatShortIDR(activeValue), note: 'Total harga listing aktif', color: '#f59e0b' },
      { icon: 'bi-star-fill', label: 'Rating Toko', value: dealerProfile.rating, note: dealerProfile.reviewsCount + ' ulasan', color: '#8b5cf6' }
    ];

    sellerKpiGrid.innerHTML = cards.map(c => `
      <div class="seller-kpi-card">
        <div class="seller-kpi-icon" style="color:${c.color}">
          <i class="bi ${c.icon}"></i>
        </div>
        <div class="seller-kpi-info">
          <span class="seller-kpi-label">${c.label}</span>
          <strong class="seller-kpi-value">${typeof c.value === 'number' ? c.value : c.value}</strong>
          <span class="seller-kpi-note">${c.note}</span>
        </div>
      </div>
    `).join('');

    // Recent leads
    recentLeadsList.innerHTML = leads.slice(0, 3).map(l => {
      const st = LEAD_STATUS[l.status] || { label: l.status, color: '#64748b', icon: 'bi-circle' };
      return `
        <div class="seller-lead-row">
          <div class="seller-lead-avatar">
            <i class="bi bi-person"></i>
          </div>
          <div class="seller-lead-info">
            <strong>${l.buyer} <span class="muted">Â· ${l.city}</span></strong>
            <span class="muted">${l.unitInterest}</span>
          </div>
          <span class="seller-lead-date">${l.date}</span>
          <span class="seller-status-chip" style="color:${st.color};background:${st.color}14">
            <i class="bi ${st.icon}"></i> ${st.label}
          </span>
        </div>`;
    }).join('') || '<p class="empty-mini">Belum ada permintaan.</p>';

    // Status donut
    const statusSlices = ['active', 'pending', 'sold'].map(st => ({
      label: STATUS_CONFIG[st].label,
      count: countByStatus(units, st),
      color: STATUS_CONFIG[st].color
    })).filter(s => s.count > 0);

    renderDonut(sellerStatusDonut, statusSlices, units.length);
  }

  // ==========================================================================
  // Section: Unit Saya (Inventory)
  // ==========================================================================
  const inventoryTableBody = document.getElementById('inventoryTableBody');
  const invFilterChips = document.getElementById('invFilterChips');
  let inventoryFilter = 'all';

  function renderInventory() {
    const chipCounts = {
      all: units.length,
      active: countByStatus(units, 'active'),
      pending: countByStatus(units, 'pending'),
      sold: countByStatus(units, 'sold')
    };
    invFilterChips.querySelectorAll('[data-c-all], [data-c-active], [data-c-pending], [data-c-sold]').forEach(el => {
      el.textContent = chipCounts[el.dataset.c] || 0;
    });

    const filtered = inventoryFilter === 'all'
      ? units
      : units.filter(u => u.status === inventoryFilter);

    inventoryTableBody.innerHTML = filtered.map(u => {
      const st = STATUS_CONFIG[u.status];
      return `
        <tr>
          <td class="seller-cell-model">
            <img src="${u.image}" alt="${u.name}" class="seller-cell-thumb">
            <div>
              <strong>${u.name}</strong>
              <span class="cell-sub">${u.bodyType} Â· ${u.condition}</span>
              ${(u.features && u.features.length) ? `
                <span class="inventory-feature-tags">
                  ${u.features.slice(0, 3).map(f => `<span class="inventory-feature-tag"><i class="bi ${f.icon || 'bi-stars'}"></i> ${f.name}</span>`).join('')}
                  ${u.features.length > 3 ? `<span class="inventory-feature-tag">+${u.features.length - 3}</span>` : ''}
                </span>` : ''}
            </div>
          </td>
          <td><span class="seller-brand-pill">${u.brand}</span></td>
          <td>${u.year}</td>
          <td>${u.mileage}</td>
          <td><strong class="seller-price-cell">${formatIDR(u.price)}</strong></td>
          <td>
            <span class="seller-status-chip" style="color:${st.color};background:${st.color}14">
              <i class="bi ${st.icon}"></i> ${st.label}
            </span>
          </td>
          <td>
            <div class="seller-cell-actions">
              ${u.status === 'active' ? `
                <button class="seller-action-btn" data-act="sold" data-id="${u.id}" title="Tandai Terjual"><i class="bi bi-check2-circle"></i></button>` : ''}
              <button class="seller-action-btn" data-act="delete" data-id="${u.id}" title="Hapus"><i class="bi bi-trash3"></i></button>
            </div>
          </td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" class="seller-empty-cell">Tidak ada unit dengan status ini.</td></tr>';

    document.querySelectorAll('#inventoryTableBody [data-act]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.id;
        const action = btn.dataset.act;
        if (action === 'sold') {
          const unit = units.find(u => u.id === id);
          if (unit) unit.status = 'sold';
          showToast('âœ… Unit "' + units.find(u => u.id === id).name + '" ditandai terjual.');
        } else if (action === 'delete') {
          const unit = units.find(u => u.id === id);
          if (confirm('Hapus unit "' + (unit ? unit.name : '') + '"?')) {
            units = units.filter(u => u.id !== id);
            showToast('ðŸ—‘ï¸ Unit berhasil dihapus.');
          }
        }
        renderInventory();
        renderOverview();
        updateMenuBadges();
      });
    });
  }

  invFilterChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    inventoryFilter = chip.dataset.status;
    invFilterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c === chip));
    renderInventory();
  });

  // ==========================================================================
  // Section: Tambah Unit (Form)
  // ==========================================================================
  const addUnitForm = document.getElementById('addUnitForm');

  // --------------------------------------------------------------------------
  // Fitur Mobil Pickers (preset quick-select + custom add)
  // --------------------------------------------------------------------------
  const PRESET_FEATURES = [
    { name: 'Honda SENSING', icon: 'bi-shield-check' },
    { name: 'Toyota Safety Sense', icon: 'bi-shield-check' },
    { name: 'Hyundai SmartSense', icon: 'bi-shield-check' },
    { name: '6 Airbags', icon: 'bi-person-check' },
    { name: '7 Airbags', icon: 'bi-person-check' },
    { name: 'Sunroof Panoramik', icon: 'bi-brightness-high' },
    { name: 'Wireless Charger', icon: 'bi-battery-charging' },
    { name: 'Leather Seats', icon: 'bi-vector-pen' },
    { name: 'Jok Kulit', icon: 'bi-vector-pen' },
    { name: 'AC Dual Zone', icon: 'bi-thermometer-half' },
    { name: 'Electric Parking Brake', icon: 'bi-stop-circle' },
    { name: '360 Camera', icon: 'bi-camera-video' },
    { name: 'Apple CarPlay', icon: 'bi-phone' },
    { name: 'V2L Power Outlet', icon: 'bi-plug' },
    { name: 'QuickCharge 800V', icon: 'bi-lightning-charge' },
    { name: 'Cruise Control', icon: 'bi-speedometer2' },
    { name: 'Keyless Entry', icon: 'bi-key' }
  ];

  const featurePicker = document.getElementById('featurePicker');
  const featureSelected = document.getElementById('featureSelected');
  const customFeatureInput = document.getElementById('fFeatureCustom');
  const addFeatureBtn = document.getElementById('addFeatureBtn');

  // Selected features: [{ name, icon }]
  const selectedFeatures = [];

  function renderFeaturePills() {
    if (!featurePicker) return;
    // Dedupe preset list by name
    const seen = new Set();
    const uniq = PRESET_FEATURES.filter(f => {
      if (seen.has(f.name)) return false;
      seen.add(f.name);
      return true;
    });

    featurePicker.innerHTML = uniq.map(f => `
      <button type="button" class="seller-feature-pill" data-feature="${f.name}" data-icon="${f.icon}">
        <i class="bi ${f.icon}"></i> ${f.name}
      </button>`).join('');

    featurePicker.querySelectorAll('.seller-feature-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.feature;
        const icon = btn.dataset.icon;
        toggleFeature(name, icon, btn);
      });
    });
  }

  function addFeature(name, icon, originBtn) {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (selectedFeatures.some(f => f.name.toLowerCase() === trimmed.toLowerCase())) {
      showToast('âš ï¸� Fitur "' + trimmed + '" sudah dipilih.');
      if (originBtn) originBtn.classList.add('selected');
      return;
    }
    selectedFeatures.push({ name: trimmed, icon: icon || DEFAULT_FEATURE_ICON });
    renderSelectedFeatures();
    if (originBtn) originBtn.classList.add('selected');
    showToast('âœ… Fitur "' + trimmed + '" ditambahkan.');
  }

  function toggleFeature(name, icon, btn) {
    const existing = selectedFeatures.findIndex(f => f.name.toLowerCase() === name.toLowerCase());
    if (existing >= 0) {
      selectedFeatures.splice(existing, 1);
      btn.classList.remove('selected');
      renderSelectedFeatures();
      return;
    }
    addFeature(name, icon, btn);
  }

  // Peta ikon default untuk fitur kustom (diganti sesuai kata kunci bila cocok)
  const DEFAULT_FEATURE_ICON = 'bi-stars';
  const FEATURE_ICON_HINTS = [
    { key: 'sunroof', icon: 'bi-brightness-high' },
    { key: 'airbag', icon: 'bi-person-check' },
    { key: 'kamera', icon: 'bi-camera-video' },
    { key: 'sensor', icon: 'bi-radio' },
    { key: 'charg', icon: 'bi-battery-charging' },
    { key: 'v2l', icon: 'bi-plug' },
    { key: 'led', icon: 'bi-lightning-charge' },
    { key: 'carplay', icon: 'bi-phone' },
    { key: 'jok', icon: 'bi-vector-pen' },
    { key: 'kulit', icon: 'bi-vector-pen' },
    { key: 'ac', icon: 'bi-thermometer-half' },
    { key: 'cruise', icon: 'bi-speedometer2' },
    { key: 'keyless', icon: 'bi-key' },
    { key: 'rem', icon: 'bi-stop-circle' }
  ];

  function guessIcon(name) {
    const lower = name.toLowerCase();
    const hit = FEATURE_ICON_HINTS.find(h => lower.includes(h.key));
    return hit ? hit.icon : DEFAULT_FEATURE_ICON;
  }

  function renderSelectedFeatures() {
    if (!featureSelected) return;
    featureSelected.innerHTML = selectedFeatures.length ? selectedFeatures.map((f, i) => `
      <span class="seller-feature-chip">
        <i class="bi ${f.icon}"></i> ${f.name}
        <button type="button" class="seller-feature-x" data-remove-feature="${i}" aria-label="Hapus">
          <i class="bi bi-x-lg"></i>
        </button>
      </span>`).join('') : '<span class="seller-feature-selected-empty">Belum ada fitur dipilih.</span>';

    featureSelected.querySelectorAll('[data-remove-feature]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.removeFeature, 10);
        const removed = selectedFeatures.splice(idx, 1)[0];
        // Lepas highlight di pill preset bila sama
        if (featurePicker) {
          featurePicker.querySelectorAll('.seller-feature-pill').forEach(p => {
            if (p.dataset.feature.toLowerCase() === removed.name.toLowerCase()) {
              p.classList.remove('selected');
            }
          });
        }
        renderSelectedFeatures();
      });
    });
  }

  if (addFeatureBtn) {
    addFeatureBtn.addEventListener('click', () => {
      const custom = customFeatureInput.value.trim();
      if (!custom) {
        showToast('âš ï¸� Ketik nama fitur terlebih dahulu.');
        return;
      }
      addFeature(custom, guessIcon(custom), null);
      customFeatureInput.value = '';
    });
  }

  if (customFeatureInput) {
    customFeatureInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addFeatureBtn && addFeatureBtn.click();
      }
    });
  }

  // Reset picker ketika form di-reset (event reset bubbling before submit handler)
  function resetFeaturePicker() {
    selectedFeatures.length = 0;
    if (featurePicker) featurePicker.querySelectorAll('.seller-feature-pill').forEach(p => p.classList.remove('selected'));
    if (customFeatureInput) customFeatureInput.value = '';
    renderSelectedFeatures();
  }

  renderFeaturePills();

  addUnitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('fNama').value.trim();
    const merek = document.getElementById('fMerek').value;
    const tipe = document.getElementById('fTipe').value;
    const tahun = parseInt(document.getElementById('fTahun').value, 10);
    const km = document.getElementById('fKm').value.trim() || '-';
    const kondisi = document.getElementById('fKondisi').value;
    const harga = parseInt(document.getElementById('fHarga').value, 10);
    const garansi = document.getElementById('fGaransi').value.trim() || '-';

    if (!nama || !merek || !tipe || !tahun || !kondisi || !harga) {
      showToast('âš ï¸ Lengkapi field bertanda * terlebih dahulu.');
      return;
    }

    const newUnit = {
      id: 'unit-' + Date.now(),
      name: nama,
      brand: merek,
      bodyType: tipe,
      year: tahun,
      mileage: km,
      condition: kondisi,
      price: harga,
      warranty: garansi,
      status: 'pending',
      features: selectedFeatures.slice(),
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    };

    units.push(newUnit);
    addUnitForm.reset();
    showToast('ðŸ“¦ Unit "' + nama + '" berhasil disimpan. Status: Menunggu Verifikasi.');
    renderOverview();
    renderInventory();
    updateMenuBadges();
    goToSection('inventory');
  });

  document.getElementById('addUnitForm').addEventListener('reset', () => {
    resetFeaturePicker();
    showToast('Form dibatalkan.');
  });

  // ==========================================================================
  // Section: Permintaan Masuk (Leads)
  // ==========================================================================
  const leadsGrid = document.getElementById('leadsGrid');

  function renderLeads() {
    leadsGrid.innerHTML = leads.map(l => {
      const st = LEAD_STATUS[l.status] || { label: l.status, color: '#64748b', icon: 'bi-circle' };
      const waLink = 'https://wa.me/' + dealerProfile.whatsappNumber + '?text=' +
        encodeURIComponent('Halo ' + l.buyer + ', terkait permintaan unit ' + l.unitInterest + ' di Garazi.');
      return `
        <div class="seller-lead-card">
          <div class="seller-lead-head">
            <div class="seller-lead-avatar lg">
              <i class="bi bi-person"></i>
            </div>
            <div>
              <strong class="seller-lead-name">${l.buyer}</strong>
              <span class="muted">${l.city} Â· ${l.date}</span>
            </div>
            <span class="seller-status-chip" style="color:${st.color};background:${st.color}14">
              <i class="bi ${st.icon}"></i> ${st.label}
            </span>
          </div>
          <p class="seller-lead-msg">${l.message}</p>
          <div class="seller-lead-meta">
            <span><i class="bi bi-car-front-fill"></i> ${l.unitInterest}</span>
            <span><i class="bi bi-wallet2"></i> ${l.budget}</span>
          </div>
          <div class="seller-lead-actions">
            <button type="button" class="seller-btn-secondary" data-lead-status="dihubungi" data-id="${l.id}">
              <i class="bi bi-telephone-inbound"></i> Tandai Dihubungi
            </button>
            <a href="${waLink}" target="_blank" rel="noopener" class="seller-btn-wa">
              <i class="bi bi-whatsapp"></i> Balas WA
            </a>
          </div>
        </div>`;
    }).join('') || '<p class="empty-mini">Belum ada permintaan.</p>';

    leadsGrid.querySelectorAll('[data-lead-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lead = leads.find(x => x.id === btn.dataset.id);
        if (lead) {
          lead.status = btn.dataset.leadStatus;
          showToast('âœ… Status permintaan diperbarui.');
          renderLeads();
          renderOverview();
          updateMenuBadges();
        }
      });
    });
  }

  // ==========================================================================
  // Section: Statistik Penjualan
  // ==========================================================================
  const statsKpiGrid = document.getElementById('statsKpiGrid');
  const salesChart = document.getElementById('salesChart');
  const statsStatusDonut = document.getElementById('statsStatusDonut');

  function renderStats() {
    const totalUnitsSold = salesData.reduce((s, x) => s + x.units, 0);
    const totalRevenue = salesData.reduce((s, x) => s + x.revenue, 0);
    const dealLeads = leads.filter(l => l.status === 'deal').length;
    const conversion = leads.length ? Math.round((dealLeads / leads.length) * 100) : 0;

    const cards = [
      { icon: 'bi-truck', label: 'Unit Terjual (6 Bln)', value: totalUnitsSold, note: 'Total transaksi', color: '#10b981' },
      { icon: 'bi-cash-stack', label: 'Total Pendapatan', value: 'Rp ' + totalRevenue.toLocaleString('id-ID') + ' JT', note: '6 bulan terakhir', color: '#f59e0b' },
      { icon: 'bi-arrow-up-right-circle', label: 'Tingkat Konversi', value: conversion + '%', note: 'Dari permintaan masuk', color: '#1B2E3C' },
      { icon: 'bi-star-fill', label: 'Rating Respon', value: '4.8', note: 'Respon cepat pembeli', color: '#8b5cf6' }
    ];

    statsKpiGrid.innerHTML = cards.map(c => `
      <div class="seller-kpi-card">
        <div class="seller-kpi-icon" style="color:${c.color}">
          <i class="bi ${c.icon}"></i>
        </div>
        <div class="seller-kpi-info">
          <span class="seller-kpi-label">${c.label}</span>
          <strong class="seller-kpi-value">${c.value}</strong>
          <span class="seller-kpi-note">${c.note}</span>
        </div>
      </div>
    `).join('');

    // Bar chart
    const maxRev = Math.max(...salesData.map(d => d.revenue), 1);
    salesChart.innerHTML = salesData.map(d => {
      const h = Math.max((d.revenue / maxRev) * 100, 6);
      return `
        <div class="seller-bar-col">
          <span class="seller-bar-tooltip">${d.revenue}</span>
          <div class="seller-bar-track">
            <div class="seller-bar-fill" style="height:${h}%;background:#1B2E3C"></div>
          </div>
          <span class="seller-bar-label">${d.month}</span>
        </div>`;
    }).join('');

    // Status donut
    const statusSlices = ['active', 'pending', 'sold'].map(st => ({
      label: STATUS_CONFIG[st].label,
      count: countByStatus(units, st),
      color: STATUS_CONFIG[st].color
    })).filter(s => s.count > 0);
    renderDonut(statsStatusDonut, statusSlices, units.length);
  }

  // ==========================================================================
  // Section: Iklankan Mobil (Car Ads)
  // ==========================================================================
  const promoCarForm = document.getElementById('promoCarForm');
  const promoCarUnit = document.getElementById('promoCarUnit');
  const promoCarDuration = document.getElementById('promoCarDuration');
  const carPackagesEl = document.getElementById('carPackages');
  const activeAdsList = document.getElementById('activeAdsList');
  const activeAdsCount = document.getElementById('activeAdsCount');
  let selectedCarPackage = CAR_ADS_PACKAGES[1].id;

  function renderCarPackages() {
    carPackagesEl.innerHTML = CAR_ADS_PACKAGES.map(p => `
      <label class="seller-package-option" style="--pkg-accent:${p.accent}">
        <input type="radio" name="carPackage" value="${p.id}" ${p.id === selectedCarPackage ? 'checked' : ''}>
        <span class="seller-package-icon"><i class="bi ${p.icon}"></i></span>
        <span class="seller-package-body">
          <strong>${p.name}</strong>
          <span class="seller-package-desc">${p.desc}</span>
        </span>
        <span class="seller-package-price">${p.pricePerDay === 0 ? 'Gratis' : formatShortIDR(p.pricePerDay) + '/hari'}</span>
      </label>`).join('');

    carPackagesEl.querySelectorAll('input[name="carPackage"]').forEach(r => {
      r.addEventListener('change', () => {
        selectedCarPackage = r.value;
        carPackagesEl.querySelectorAll('.seller-package-option').forEach(o =>
          o.classList.toggle('selected', o.querySelector('input').checked));
      });
    });

    // Populate unit dropdown (unit aktif / menunggu verifikasi)
    const activeUnits = units.filter(u => u.status !== 'sold');
    promoCarUnit.innerHTML = activeUnits.map(u =>
      `<option value="${u.id}">${u.name} â€” ${formatShortIDR(u.price)}</option>`).join('');
  }

  function renderActiveAds() {
    activeAdsCount.textContent = carAds.length + ' iklan';
    activeAdsList.innerHTML = carAds.length ? carAds.map(a => `
      <div class="seller-ad-item">
        <span class="seller-ad-icon" style="background:${a.accent}18;color:${a.accent}">
          <i class="bi ${a.icon}"></i>
        </span>
        <div class="seller-ad-info">
          <strong>${a.unitName}</strong>
          <span class="muted">${a.packageName} Â· ${formatIDR(a.price)}</span>
          <span class="muted">${formatDateID(a.start)} â†’ ${formatDateID(a.expire)}</span>
        </div>
        <button type="button" class="seller-action-btn" data-remove-ad="${a.id}" title="Hentikan Iklan">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>`).join('') : '<p class="empty-mini">Belum ada iklan aktif. Buat iklan unit pertama Anda.</p>';

    activeAdsList.querySelectorAll('[data-remove-ad]').forEach(btn => {
      btn.addEventListener('click', () => {
        carAds = carAds.filter(a => a.id !== btn.dataset.removeAd);
        renderActiveAds();
        updateMenuBadges();
        showToast('ðŸ›‘ Iklan dihentikan.');
      });
    });
  }

  promoCarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const unitId = promoCarUnit.value;
    const unit = units.find(u => u.id === unitId);
    if (!unit) {
      showToast('âš ï¸ Pilih unit terlebih dahulu.');
      return;
    }
    const pkg = CAR_ADS_PACKAGES.find(p => p.id === selectedCarPackage);
    const days = parseInt(promoCarDuration.value, 10);
    const now = new Date();

    const ad = {
      id: 'ad-' + Date.now(),
      unitId,
      unitName: unit.name,
      packageId: pkg.id,
      packageName: pkg.name,
      icon: pkg.icon,
      accent: pkg.accent,
      price: pkg.pricePerDay * days,
      start: now,
      expire: addDays(now, days)
    };

    carAds.push(ad);
    renderActiveAds();
    updateMenuBadges();
    promoCarForm.reset();
    renderCarPackages();
    showToast(`ðŸ“¢ Iklan "${unit.name}" (${pkg.name}) aktif selama ${days} hari.`);
  });

  // ==========================================================================
  // Section: Iklankan Toko (Store Ads)
  // ==========================================================================
  const promoStoreForm = document.getElementById('promoStoreForm');
  const promoStoreDuration = document.getElementById('promoStoreDuration');
  const storePackagesEl = document.getElementById('storePackages');
  const storeAdStatus = document.getElementById('storeAdStatus');
  let selectedStorePackage = STORE_ADS_PACKAGES[0].id;

  function renderStorePackages() {
    storePackagesEl.innerHTML = STORE_ADS_PACKAGES.map(p => `
      <label class="seller-package-option" style="--pkg-accent:${p.accent}">
        <input type="radio" name="storePackage" value="${p.id}" ${p.id === selectedStorePackage ? 'checked' : ''}>
        <span class="seller-package-icon"><i class="bi ${p.icon}"></i></span>
        <span class="seller-package-body">
          <strong>${p.name}</strong>
          <span class="seller-package-desc">${p.desc}</span>
        </span>
        <span class="seller-package-price">${formatShortIDR(p.pricePerMonth)}/bln</span>
      </label>`).join('');

    storePackagesEl.querySelectorAll('input[name="storePackage"]').forEach(r => {
      r.addEventListener('change', () => {
        selectedStorePackage = r.value;
        storePackagesEl.querySelectorAll('.seller-package-option').forEach(o =>
          o.classList.toggle('selected', o.querySelector('input').checked));
      });
    });
  }

  function renderStoreAdStatus() {
    if (!storeAd) {
      storeAdStatus.innerHTML = `
        <div class="seller-store-ad-empty">
          <div class="seller-store-ad-empty-icon"><i class="bi bi-shop-window"></i></div>
          <strong>Toko Anda belum dipromosikan</strong>
          <p class="muted">Pilih paket promosi untuk tampil lebih menonjol di homepage & pencarian Garazi.</p>
        </div>`;
      return;
    }
    storeAdStatus.innerHTML = `
      <div class="seller-store-ad-active">
        <span class="seller-ad-icon" style="background:${storeAd.accent}18;color:${storeAd.accent}">
          <i class="bi ${storeAd.icon}"></i>
        </span>
        <div>
          <strong>${storeAd.packageName}</strong>
          <span class="muted">${formatIDR(storeAd.price)} Â· ${storeAd.months} bulan</span>
          <span class="muted">Aktif: ${formatDateID(storeAd.start)} â†’ ${formatDateID(storeAd.expire)}</span>
        </div>
        <span class="seller-status-chip" style="color:#10b981;background:#10b98114">
          <i class="bi bi-check-circle-fill"></i> Aktif
        </span>
      </div>`;
  }

  promoStoreForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pkg = STORE_ADS_PACKAGES.find(p => p.id === selectedStorePackage);
    const months = parseInt(promoStoreDuration.value, 10);
    const now = new Date();

    storeAd = {
      packageId: pkg.id,
      packageName: pkg.name,
      icon: pkg.icon,
      accent: pkg.accent,
      price: pkg.pricePerMonth * months,
      months,
      start: now,
      expire: new Date(now.getFullYear(), now.getMonth() + months, now.getDate())
    };

    renderStoreAdStatus();
    showToast(`ðŸš€ Promosi toko "${pkg.name}" aktif selama ${months} bulan.`);
  });

  // ==========================================================================
  // Section: Performa Iklan (Ad Performance)
  // ==========================================================================
  const adperfKpiGrid = document.getElementById('adperfKpiGrid');
  const adperfRoi = document.getElementById('adperfRoi');
  const adperfHeroDesc = document.getElementById('adperfHeroDesc');
  const adperfHeroStats = document.getElementById('adperfHeroStats');
  const adperfCompare = document.getElementById('adperfCompare');
  const adperfTableBody = document.getElementById('adperfTableBody');
  const adperfTotalCost = document.getElementById('adperfTotalCost');

  // Multiplier tayangan & rasio lead per paket iklan
  const AD_BOOST = { free: 1.15, boost: 2.4, featured: 3.6 };
  const AD_LEAD_RATE = { free: 0.02, boost: 0.045, featured: 0.06 };

  function isAdActive(ad) {
    return new Date(ad.expire) > new Date();
  }

  function getAdPerfData() {
    return carAds.filter(isAdActive).map(ad => {
      const seed = seedTraffic[ad.unitId] || { views: 0, clicks: 0 };
      const mult = AD_BOOST[ad.packageId] || 1;
      const views = Math.round(seed.views * mult);
      const clicks = Math.round(seed.clicks * mult);
      const leads = Math.round(clicks * (AD_LEAD_RATE[ad.packageId] || 0.04));
      return {
        ...ad,
        views,
        clicks,
        ctr: views ? (clicks / views) * 100 : 0,
        leads,
        cpl: leads ? Math.round(ad.price / leads) : 0
      };
    });
  }

  function getCompareData() {
    const promotedIds = new Set(carAds.filter(isAdActive).map(a => a.unitId));
    const promoted = units.filter(u => promotedIds.has(u.id) && u.status !== 'sold');
    const organic = units.filter(u => !promotedIds.has(u.id) && u.status !== 'sold');
    const agg = (list) => {
      const views = list.reduce((s, u) => s + ((seedTraffic[u.id] || {}).views || 0), 0);
      const clicks = list.reduce((s, u) => s + ((seedTraffic[u.id] || {}).clicks || 0), 0);
      return {
        count: list.length,
        views,
        clicks,
        avgViews: list.length ? Math.round(views / list.length) : 0,
        avgClicks: list.length ? Math.round(clicks / list.length) : 0
      };
    };
    return { promoted: agg(promoted), organic: agg(organic) };
  }

  function renderAdPerf() {
    const adData = getAdPerfData();
    const compare = getCompareData();
    const totalViews = adData.reduce((s, a) => s + a.views, 0);
    const totalClicks = adData.reduce((s, a) => s + a.clicks, 0);
    const totalLeads = adData.reduce((s, a) => s + a.leads, 0);
    const spend = adData.reduce((s, a) => s + a.price, 0) + (storeAd ? storeAd.price : 0);
    const ctr = totalViews ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';
    const cpl = totalLeads ? Math.round(spend / totalLeads) : 0;
    const avgPrice = units.length ? Math.round(units.reduce((s, u) => s + u.price, 0) / units.length) : 150000000;
    const closedDeals = Math.round(totalLeads * 0.3);
    const estValue = closedDeals * Math.round(avgPrice * 0.075);
    const roi = spend ? (estValue / spend).toFixed(1) : '0.0';

    // Hero ROI
    adperfRoi.textContent = spend && totalLeads ? roi + 'Ã—' : 'â€”';
    adperfHeroDesc.textContent = spend && totalLeads
      ? `Dengan biaya ${formatShortIDR(spend)}, iklan Anda menghasilkan Â±${totalLeads} lead baru (â‰ˆ${closedDeals} deal potensial). Estimasi manfaat bisnis: ${formatShortIDR(estValue)}.`
      : 'Aktifkan iklan unit atau promosi toko untuk mulai melihat dampaknya terhadap tayangan, klik, dan permintaan masuk.';

    adperfHeroStats.innerHTML = [
      { label: 'Total Tayangan', value: totalViews.toLocaleString('id-ID') },
      { label: 'Total Klik', value: totalClicks.toLocaleString('id-ID') },
      { label: 'CTR Rata-rata', value: ctr + '%' },
      { label: 'Lead Baru', value: totalLeads },
      { label: 'Total Biaya', value: formatShortIDR(spend) }
    ].map(s => `
      <div class="adperf-hero-stat">
        <span>${s.label}</span>
        <strong>${s.value}</strong>
      </div>`).join('');

    // KPI Cards
    const cards = [
      { icon: 'bi-eye-fill', label: 'Tayangan Iklan', value: totalViews.toLocaleString('id-ID'), note: adData.length + ' iklan aktif', color: '#4f77ff' },
      { icon: 'bi-hand-index-thumb', label: 'Klik Iklan', value: totalClicks.toLocaleString('id-ID'), note: 'CTR ' + ctr + '%', color: '#10b981' },
      { icon: 'bi-chat-dots-fill', label: 'Leads dari Iklan', value: totalLeads, note: 'Permintaan pembeli baru', color: '#8b5cf6' },
      { icon: 'bi-wallet2', label: 'Biaya Iklan', value: formatShortIDR(spend), note: 'Unit + promosi toko', color: '#f59e0b' },
      { icon: 'bi-cash-coin', label: 'CPL Rata-rata', value: cpl ? 'Rp ' + cpl.toLocaleString('id-ID') : 'â€”', note: 'Biaya per lead', color: '#1B2E3C' }
    ];

    adperfKpiGrid.innerHTML = cards.map(c => `
      <div class="seller-kpi-card">
        <div class="seller-kpi-icon" style="color:${c.color}">
          <i class="bi ${c.icon}"></i>
        </div>
        <div class="seller-kpi-info">
          <span class="seller-kpi-label">${c.label}</span>
          <strong class="seller-kpi-value">${c.value}</strong>
          <span class="seller-kpi-note">${c.note}</span>
        </div>
      </div>`).join('');

    // Perbandingan Beriklan vs Organik
    const promAvgViews = adData.length ? Math.round(totalViews / adData.length) : compare.promoted.avgViews;
    const orgAvgViews = compare.organic.avgViews;
    const uplift = orgAvgViews ? promAvgViews / orgAvgViews : 0;

    adperfCompare.innerHTML = adData.length ? `
      <div class="adperf-compare-col adperf-compare-promoted">
        <span class="adperf-compare-label"><i class="bi bi-lightning-charge-fill"></i> Unit Beriklan</span>
        <span class="adperf-compare-sub">${compare.promoted.count} unit beriklan</span>
        <strong class="adperf-compare-value">${promAvgViews.toLocaleString('id-ID')}</strong>
        <span class="adperf-compare-note">rata-rata tayangan per unit</span>
        <span class="adperf-compare-sub">${totalClicks.toLocaleString('id-ID')} klik Â· CTR ${ctr}%</span>
      </div>
      <div class="adperf-compare-col adperf-compare-organic">
        <span class="adperf-compare-label"><i class="bi bi-box2"></i> Unit Organik</span>
        <span class="adperf-compare-sub">${compare.organic.count} unit tanpa iklan</span>
        <strong class="adperf-compare-value">${orgAvgViews.toLocaleString('id-ID')}</strong>
        <span class="adperf-compare-note">rata-rata tayangan per unit</span>
        <span class="adperf-compare-sub">${compare.organic.avgClicks.toLocaleString('id-ID')} klik rata-rata</span>
      </div>
      <div class="adperf-uplift">
        <i class="bi bi-arrow-up-right"></i>
        Unit beriklan mendapat <strong>${uplift.toFixed(1)}Ã— lebih banyak tayangan</strong> dibanding unit organik.
      </div>` : `
      <div class="adperf-empty">
        <div class="seller-store-ad-empty-icon"><i class="bi bi-megaphone"></i></div>
        <strong>Aktifkan iklan untuk melihat dampaknya</strong>
        <p class="muted">Data perbandingan akan muncul otomatis saat Anda menyalakan iklan unit.</p>
      </div>`;

    // Rincian per iklan
    adperfTotalCost.textContent = 'Total biaya: ' + formatShortIDR(spend);
    adperfTableBody.innerHTML = adData.length ? adData.map(a => `
      <tr>
        <td>
          <strong class="traffic-prod-name">${a.unitName}</strong>
          <span class="cell-sub">${a.packageName} Â· ${formatDateID(a.start)} â†’ ${formatDateID(a.expire)}</span>
        </td>
        <td><strong>${a.views.toLocaleString('id-ID')}</strong></td>
        <td>${a.clicks.toLocaleString('id-ID')}</td>
        <td><span class="traffic-ctr ${a.ctr >= 12 ? 'hot' : ''}">${a.ctr.toFixed(1)}%</span></td>
        <td><strong>${a.leads}</strong></td>
        <td><strong class="seller-price-cell">${formatShortIDR(a.price)}</strong></td>
        <td>${a.cpl ? 'Rp ' + a.cpl.toLocaleString('id-ID') : 'â€”'}</td>
        <td><span class="seller-status-chip" style="color:#10b981;background:#10b98114"><i class="bi bi-check-circle-fill"></i> Aktif</span></td>
      </tr>`).join('')
      : '<tr><td colspan="8" class="seller-empty-cell">Belum ada iklan aktif. Buat iklan unit untuk melihat performanya.</td></tr>';
  }

  // Iklan demo agar performa & manfaat iklan langsung terlihat
  function seedDemoAds() {
    if (carAds.length) return;
    const now = new Date();
    carAds.push({
      id: 'ad-demo-1',
      unitId: 'kcunk-hrv-2022',
      unitName: 'Honda HR-V 1.5 SE',
      packageId: 'featured',
      packageName: 'Boost Unggulan',
      icon: 'bi-award',
      accent: '#f59e0b',
      price: 150000 * 30,
      start: addDays(now, -9),
      expire: addDays(now, 21)
    });
    carAds.push({
      id: 'ad-demo-2',
      unitId: 'kcunk-veloz-2022',
      unitName: 'Toyota All New Veloz 1.5 Q CVT',
      packageId: 'boost',
      packageName: 'Boost',
      icon: 'bi-lightning-charge',
      accent: '#4f77ff',
      price: 50000 * 14,
      start: addDays(now, -5),
      expire: addDays(now, 9)
    });
  }

  // ==========================================================================
  // Section: Statistik Kunjungan (Visitor Analytics)
  // ==========================================================================
  const trafficKpiGrid = document.getElementById('trafficKpiGrid');
  const storeVisitsChart = document.getElementById('storeVisitsChart');
  const topProductsList = document.getElementById('topProductsList');
  const productTrafficBody = document.getElementById('productTrafficBody');

  // Data demo: klik & view per unit (diseed per unit id)
  const seedTraffic = {
    'kcunk-hrv-2022': { views: 1248, clicks: 143 },
    'kcunk-veloz-2022': { views: 986, clicks: 121 },
    'kcunk-xpander-2021': { views: 742, clicks: 88 },
    'kcunk-crv-2023': { views: 512, clicks: 47 },
    'kcunk-civic-2021': { views: 890, clicks: 132 },
    'kcunk-brio-2020': { views: 645, clicks: 74 }
  };

  // Kunjungan toko 14 hari terakhir
  const storeVisits14 = [34, 41, 38, 52, 47, 63, 58, 49, 55, 71, 66, 84, 79, 92];

  function getProductTraffic() {
    return units.map(u => {
      const seed = seedTraffic[u.id] || { views: 0, clicks: 0 };
      return {
        id: u.id,
        name: u.name,
        brand: u.brand,
        views: seed.views,
        clicks: seed.clicks,
        ctr: seed.views ? ((seed.clicks / seed.views) * 100).toFixed(1) : '0.0'
      };
    });
  }

  function renderTrafficKPI() {
    const stats = getProductTraffic();
    const totalViews = stats.reduce((s, x) => s + x.views, 0);
    const totalClicks = stats.reduce((s, x) => s + x.clicks, 0);
    const storeVisitsTotal = storeVisits14.slice(-7).reduce((s, x) => s + x, 0);
    const topProduct = stats.reduce((a, b) => (b.views > a.views ? b : a));

    const cards = [
      { icon: 'bi-eye-fill', label: 'Total View Produk', value: totalViews.toLocaleString('id-ID'), note: 'Halaman unit dibuka', color: '#4f77ff' },
      { icon: 'bi-hand-index-thumb', label: 'Total Klik Produk', value: totalClicks.toLocaleString('id-ID'), note: 'Klik tombol detail / WA', color: '#10b981' },
      { icon: 'bi-door-open-fill', label: 'Kunjungan Toko (7 Hari)', value: storeVisitsTotal.toLocaleString('id-ID'), note: 'Profil toko dikunjungi', color: '#f59e0b' },
      { icon: 'bi-trophy-fill', label: 'Produk Terpopuler', value: topProduct.name.split(' ').slice(0, 3).join(' '), note: topProduct.views.toLocaleString('id-ID') + ' view Â· ' + topProduct.clicks.toLocaleString('id-ID') + ' klik', color: '#1B2E3C' }
    ];

    trafficKpiGrid.innerHTML = cards.map(c => `
      <div class="seller-kpi-card">
        <div class="seller-kpi-icon" style="color:${c.color}">
          <i class="bi ${c.icon}"></i>
        </div>
        <div class="seller-kpi-info">
          <span class="seller-kpi-label">${c.label}</span>
          <strong class="seller-kpi-value">${c.value}</strong>
          <span class="seller-kpi-note">${c.note}</span>
        </div>
      </div>
    `).join('');
  }

  function renderStoreVisits() {
    const max = Math.max(...storeVisits14, 1);
    const labels = storeVisits14.map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (storeVisits14.length - 1 - i));
      return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    });

    storeVisitsChart.innerHTML = storeVisits14.map((v, i) => `
      <div class="traffic-bar-col" title="${labels[i]}: ${v} kunjungan">
        <span class="traffic-bar-tooltip">${v}</span>
        <div class="traffic-bar-track">
          <div class="traffic-bar-fill" style="height:${(v / max) * 100}%;background:${i % 2 ? '#4f77ff' : '#1B2E3C'}"></div>
        </div>
        <span class="traffic-bar-label">${labels[i]}</span>
      </div>`).join('');
  }

  function renderTopProducts() {
    const stats = getProductTraffic().filter(s => s.views > 0).sort((a, b) => b.views - a.views).slice(0, 5);

    topProductsList.innerHTML = stats.map((s, i) => `
      <li class="traffic-rank-item">
        <span class="traffic-rank-pos ${i < 3 ? 'top' : ''}">${i + 1}</span>
        <div class="traffic-rank-info">
          <strong>${s.name}</strong>
          <span class="muted">${s.views.toLocaleString('id-ID')} view Â· ${s.clicks.toLocaleString('id-ID')} klik Â· CTR ${s.ctr}%</span>
        </div>
        <span class="traffic-rank-bar"><span style="width:${(s.views / stats[0].views) * 100}%"></span></span>
      </li>`).join('') || '<p class="empty-mini">Belum ada data kunjungan produk.</p>';
  }

  function renderProductTrafficTable() {
    const stats = getProductTraffic().sort((a, b) => b.views - a.views);
    const totalViews = stats.reduce((s, x) => s + x.views, 0);

    productTrafficBody.innerHTML = stats.map(s => {
      const share = totalViews ? ((s.views / totalViews) * 100).toFixed(1) : '0.0';
      const hot = s.ctr >= 12;
      return `
        <tr>
          <td>
            <strong class="traffic-prod-name">${s.name}</strong>
            <span class="cell-sub">${s.brand}</span>
          </td>
          <td><strong>${s.views.toLocaleString('id-ID')}</strong></td>
          <td>${s.clicks.toLocaleString('id-ID')}</td>
          <td>
            <span class="traffic-ctr ${hot ? 'hot' : ''}">${s.ctr}%</span>
          </td>
          <td>
            <div class="traffic-share-track"><span style="width:${share}%"></span></div>
            <span class="cell-sub">${share}%</span>
          </td>
        </tr>`;
    }).join('') || '<tr><td colspan="5" class="seller-empty-cell">Belum ada data.</td></tr>';
  }

  // ==========================================================================
  // Section: Profil Toko (Profile Settings)
  // ==========================================================================
  const profileForm = document.getElementById('profileForm');
  const profilePreview = document.getElementById('profilePreview');

  function profileField(id) {
    return document.getElementById(id);
  }

  function loadProfileToForm() {
    if (!profileForm) return;
    profileField('sfNama').value = dealerProfile.name;
    profileField('sfTagline').value = dealerProfile.tagline || '';
    profileField('sfKota').value = dealerProfile.location;
    profileField('sfAlamat').value = dealerProfile.address || '';
    profileField('sfWA').value = dealerProfile.phone;
    profileField('sfTelp').value = dealerProfile.telp || '';
    profileField('sfEmail').value = dealerProfile.email || '';
    profileField('sfJam').value = dealerProfile.operatingHours;
    profileField('sfStatus').value = dealerProfile.isVerified ? 'verified' : 'mitra';
    profileField('sfLogo').value = dealerProfile.logo || '';
    profileField('sfIg').value = dealerProfile.instagram || '';
    profileField('sfFb').value = dealerProfile.facebook || '';
    profileField('sfDeskripsi').value = dealerProfile.description;
  }

  function renderProfilePreview() {
    if (!profilePreview) return;
    const d = dealerProfile;
    profilePreview.innerHTML = `
      <div class="store-preview-card">
        <div class="store-preview-cover">
          <div class="store-preview-cover-shade"></div>
          <i class="bi bi-shop-window store-preview-cover-icon"></i>
        </div>
        <div class="store-preview-body">
          <div class="store-preview-avatar">
            ${d.logo ? `<img src="${d.logo}" alt="Logo">` : '<i class="bi bi-shop-window"></i>'}
          </div>
          <strong class="store-preview-name">${d.name}</strong>
          <span class="store-preview-tag">${d.tagline || ''}</span>
          <span class="store-preview-badge ${d.isVerified ? '' : 'mitra'}">
            <i class="bi ${d.isVerified ? 'bi-patch-check-fill' : 'bi-shop'}"></i>
            ${d.isVerified ? 'Dealer Terverifikasi' : 'Mitra Dealer'}
          </span>
          <span class="store-preview-loc"><i class="bi bi-geo-alt"></i> ${d.location}</span>
          <p class="store-preview-desc">${d.description}</p>
          <div class="store-preview-meta">
            <span><i class="bi bi-star-fill"></i> ${d.rating}</span>
            <span><i class="bi bi-whatsapp"></i> ${d.phone}</span>
            <span><i class="bi bi-clock"></i> ${d.operatingHours}</span>
          </div>
          <div class="store-preview-social">
            ${d.instagram ? `<span><i class="bi bi-instagram"></i> ${d.instagram}</span>` : ''}
            ${d.facebook ? `<span><i class="bi bi-facebook"></i> ${d.facebook}</span>` : ''}
          </div>
          <a href="https://wa.me/${dealerProfile.whatsappNumber}" target="_blank" rel="noopener" class="seller-btn-wa">
            <i class="bi bi-whatsapp"></i> Hubungi via WhatsApp
          </a>
        </div>
      </div>`;
  }

  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simpan ke dealerProfile
      dealerProfile.name = profileField('sfNama').value.trim() || dealerProfile.name;
      dealerProfile.tagline = profileField('sfTagline').value.trim();
      dealerProfile.location = profileField('sfKota').value.trim() || dealerProfile.location;
      dealerProfile.address = profileField('sfAlamat').value.trim();
      dealerProfile.phone = profileField('sfWA').value.trim() || dealerProfile.phone;
      dealerProfile.whatsappNumber = (profileField('sfWA').value.trim() || dealerProfile.phone).replace(/[^0-9]/g, '');
      dealerProfile.telp = profileField('sfTelp').value.trim();
      dealerProfile.email = profileField('sfEmail').value.trim();
      dealerProfile.operatingHours = profileField('sfJam').value.trim() || dealerProfile.operatingHours;
      dealerProfile.isVerified = profileField('sfStatus').value === 'verified';
      dealerProfile.logo = profileField('sfLogo').value.trim();
      dealerProfile.instagram = profileField('sfIg').value.trim();
      dealerProfile.facebook = profileField('sfFb').value.trim();
      dealerProfile.description = profileField('sfDeskripsi').value.trim() || dealerProfile.description;

      // Simpan ke localStorage
      localStorage.setItem('garazi_store_profile', JSON.stringify(dealerProfile));

      // Update sidebar & preview
      document.getElementById('sellerStoreName').textContent = dealerProfile.name;
      document.getElementById('sellerStoreLoc').textContent = dealerProfile.location;
      renderProfilePreview();
      showToast('âœ… Profil toko berhasil disimpan.');
    });
  }

  // ==========================================================================
  // Section: Banner Toko (Store Banner Settings)
  // ==========================================================================
  const bannerImages = [
    'assets/hero/Zooming_out_view_202608121356.jpeg',
    'assets/hero/hero_car.png',
    'assets/banners/banner panjang.png',
    'assets/banners/Promo.png',
    'assets/banners/ChatGPT Image Aug 12, 2026, 01_49_35 PM.png'
  ];

  let bannerConfig = {
    enabled: false,
    image: bannerImages[0],
    title: '',
    subtitle: '',
    ctaText: 'Lihat Unit',
    ctaLink: 'dealer-detail.html?dealer=kcunk-motor'
  };

  try {
    const saved = JSON.parse(localStorage.getItem('garazi_store_banner') || 'null');
    if (saved) Object.assign(bannerConfig, saved);
  } catch (err) { /* abaikan */ }

  const bannerForm = document.getElementById('bannerForm');
  const bannerOptions = document.getElementById('bannerOptions');
  const bannerPreview = document.getElementById('bannerPreview');
  const bannerUpload = profileField('sfBannerUpload');
  const bannerUploadArea = document.getElementById('sellerUploadArea');
  const bannerUploadName = document.getElementById('sfUploadName');

  // Data gambar hasil upload dari perangkat (data URL), kosong = memakai thumbnail preset
  let bannerUploadData = '';

  function isUploadedImage() {
    return bannerUploadData || (bannerConfig.image && !bannerImages.includes(bannerConfig.image));
  }

  function renderBannerOptions() {
    if (!bannerOptions) return;
    bannerOptions.innerHTML = bannerImages.map(img => `
      <label class="seller-banner-option ${bannerConfig.image === img && !isUploadedImage() ? 'selected' : ''}"
        data-banner-img="${img}">
        <input type="radio" name="bannerImg" class="sr-only">
        <img src="${img}" alt="Opsi Banner">
        <span class="seller-banner-option-check"><i class="bi bi-check-lg"></i></span>
      </label>`).join('');

    bannerOptions.querySelectorAll('.seller-banner-option').forEach(opt => {
      opt.addEventListener('click', () => {
        bannerOptions.querySelectorAll('.seller-banner-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        clearBannerUpload();
        renderBannerPreview();
      });
    });
  }

  function clearBannerUpload() {
    bannerUploadData = '';
    if (bannerUpload) bannerUpload.value = '';
    if (bannerUploadName) bannerUploadName.textContent = '';
  }

  // Pilih gambar langsung dari file perangkat
  if (bannerUpload) {
    bannerUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('âš ï¸ Pilih file gambar (JPG/PNG/WEBP).');
        e.target.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('âš ï¸ Ukuran gambar maksimal 5 MB.');
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        bannerUploadData = reader.result;
        updateUploadName(file.name);
        bannerOptions.querySelectorAll('.seller-banner-option').forEach(o => o.classList.remove('selected'));
        renderBannerPreview();
      };
      reader.readAsDataURL(file);
    });

    // Drag & drop
    ['dragenter', 'dragover'].forEach(evt =>
      bannerUploadArea.addEventListener(evt, (e) => { e.preventDefault(); bannerUploadArea.classList.add('dragover'); }));
    ['dragleave', 'drop'].forEach(evt =>
      bannerUploadArea.addEventListener(evt, (e) => { e.preventDefault(); bannerUploadArea.classList.remove('dragover'); }));
    bannerUploadArea.addEventListener('drop', (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) {
        bannerUpload.files = e.dataTransfer.files;
        bannerUpload.dispatchEvent(new Event('change'));
      }
    });
  }

  function updateUploadName(name) {
    if (bannerUploadName) {
      bannerUploadName.innerHTML = `<i class="bi bi-check-circle-fill" style="color:#10b981"></i> ${name} dipilih`;
    }
  }

  function getBannerImage() {
    return bannerUploadData || bannerConfig.image || bannerImages[0];
  }

  function renderBannerPreview() {
    if (!bannerPreview) return;
    const enabled = profileField('sfBannerEnabled') ? profileField('sfBannerEnabled').checked : bannerConfig.enabled;
    const title = profileField('sfBannerTitle') ? profileField('sfBannerTitle').value : bannerConfig.title;
    const sub = profileField('sfBannerSub') ? profileField('sfBannerSub').value : bannerConfig.subtitle;
    const cta = profileField('sfBannerCta') ? profileField('sfBannerCta').value : bannerConfig.ctaText;
    const img = getBannerImage();

    bannerPreview.innerHTML = `
      <div class="banner-cover-preview">
        <img src="${img}" alt="Preview Banner" class="banner-cover-img">
        <div class="banner-cover-overlay"></div>
        ${enabled && (title || sub) ? `
          <div class="banner-cover-content">
            ${title ? `<h4>${title}</h4>` : ''}
            ${sub ? `<p>${sub}</p>` : ''}
            ${cta ? `<span class="banner-cover-cta">${cta} <i class="bi bi-arrow-right"></i></span>` : ''}
          </div>` : ''}
      </div>`;
  }

  function loadBannerToForm() {
    if (!bannerForm) return;
    profileField('sfBannerEnabled').checked = bannerConfig.enabled;
    profileField('sfBannerTitle').value = bannerConfig.title;
    profileField('sfBannerSub').value = bannerConfig.subtitle;
    profileField('sfBannerCta').value = bannerConfig.ctaText;
    profileField('sfBannerLink').value = bannerConfig.ctaLink;

    // Tampilkan nama file jika banner sebelumnya berasal dari upload
    if (isUploadedImage()) {
      const fname = bannerConfig.fileName || 'Gambar diunggah';
      updateUploadName(fname);
    }

    // Listen input untuk pratinjau realtime
    ['sfBannerEnabled', 'sfBannerTitle', 'sfBannerSub', 'sfBannerCta'].forEach(id => {
      profileField(id).addEventListener('input', renderBannerPreview);
    });
  }

  if (bannerForm) {
    bannerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      bannerConfig.enabled = profileField('sfBannerEnabled').checked;
      if (bannerUploadData) {
        // Simpan data gambar upload & nama file
        const file = bannerUpload && bannerUpload.files && bannerUpload.files[0];
        bannerConfig.image = bannerUploadData;
        if (file) bannerConfig.fileName = file.name;
      } else if (!isUploadedImage()) {
        // Reset penyimpanan upload saat memakai thumbnail preset
        delete bannerConfig.fileName;
      }
      bannerConfig.title = profileField('sfBannerTitle').value.trim();
      bannerConfig.subtitle = profileField('sfBannerSub').value.trim();
      bannerConfig.ctaText = profileField('sfBannerCta').value.trim();
      bannerConfig.ctaLink = profileField('sfBannerLink').value;

      localStorage.setItem('garazi_store_banner', JSON.stringify(bannerConfig));
      renderBannerPreview();
      showToast('âœ… Banner toko berhasil disimpan.');
    });
  }

  // ==========================================================================
  // Sidebar Menu Badges
  // ==========================================================================
  function updateMenuBadges() {
    const activeUnits = countByStatus(units, 'active') + countByStatus(units, 'pending');
    const badge = document.getElementById('menuUnitBadge');
    const leadBadge = document.getElementById('menuLeadBadge');
    if (badge) {
      badge.textContent = activeUnits;
      badge.style.display = activeUnits ? 'inline-flex' : 'none';
    }
    const newLeads = leads.filter(l => l.status === 'baru').length;
    if (leadBadge) {
      leadBadge.textContent = newLeads;
      leadBadge.style.display = newLeads ? 'inline-flex' : 'none';
    }
    const adBadge = document.getElementById('menuAdBadge');
    if (adBadge) {
      adBadge.textContent = carAds.length;
      adBadge.style.display = carAds.length ? 'inline-flex' : 'none';
    }
  }

  // ==========================================================================
  // Init
  // ==========================================================================
  renderOverview();
  renderInventory();
  renderLeads();
  renderStats();
  seedDemoAds();
  renderCarPackages();
  renderActiveAds();
  renderStorePackages();
  renderStoreAdStatus();
  renderTrafficKPI();
  renderStoreVisits();
  renderTopProducts();
  renderProductTrafficTable();
  renderAdPerf();
  loadProfileToForm();
  renderProfilePreview();
  renderBannerOptions();
  loadBannerToForm();
  renderBannerPreview();
  updateMenuBadges();
});