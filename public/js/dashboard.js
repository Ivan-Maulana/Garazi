/* ==========================================================================
   Garazi - Dashboard Pemilik Platform (dashboard.html)
   Analytics, Charts & Inventory Management Logic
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
  // Dashboard Master Dataset (Mencerminkan data di script.js)
  // ==========================================================================
  const dashboardData = {
    models: [
      {
        id: 'honda-hrv',
        name: 'Honda HR-V 1.5 SE',
        brand: 'Honda',
        bodyType: 'SUV',
        startingPrice: 285000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: true,
        listings: [
          { dealerId: 'kcunk', dealerName: 'Kcunk Motor', location: 'Kediri, Jatim', isVerified: true, rating: 4.9, year: 2022, mileage: '22.000 KM', condition: 'Bekas - Mulus Like New', price: 295000000 },
          { dealerId: 'mobil88', dealerName: 'Mobil88 Surabaya', location: 'Surabaya, Jatim', isVerified: true, rating: 4.8, year: 2021, mileage: '31.000 KM', condition: 'Bekas - Service Record Resmi', price: 285000000 },
          { dealerId: 'official-honda', dealerName: 'Official Honda Dealer', location: 'Jakarta Selatan', isVerified: true, rating: 5.0, year: 2024, mileage: '0 KM', condition: 'Baru 100%', price: 375000000 }
        ]
      },
      {
        id: 'toyota-avanza-veloz',
        name: 'Toyota All New Veloz 1.5 Q CVT',
        brand: 'Toyota',
        bodyType: 'MPV',
        startingPrice: 225000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: true,
        listings: [
          { dealerId: 'kcunk', dealerName: 'Kcunk Motor', location: 'Kediri, Jatim', isVerified: true, rating: 4.9, year: 2022, mileage: '18.000 KM', condition: 'Bekas - Istimewa', price: 245000000 },
          { dealerId: 'garasi-tlg', dealerName: 'Garasi Bekas Tulungagung', location: 'Tulungagung, Jatim', isVerified: false, rating: 4.7, year: 2021, mileage: '35.000 KM', condition: 'Bekas - Tangan Pertama', price: 225000000 },
          { dealerId: 'auto2000', dealerName: 'Auto2000 Official', location: 'Jakarta Pusat', isVerified: true, rating: 5.0, year: 2024, mileage: '0 KM', condition: 'Baru 100%', price: 305000000 }
        ]
      },
      {
        id: 'mitsubishi-xpander-ultimate',
        name: 'Mitsubishi Xpander Ultimate CVT',
        brand: 'Mitsubishi',
        bodyType: 'MPV',
        startingPrice: 235000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
        featured: true,
        listings: [
          { dealerId: 'garis-depan', dealerName: 'Garis Depan Mobil', location: 'Malang, Jatim', isVerified: false, rating: 4.8, year: 2022, mileage: '20.000 KM', condition: 'Bekas - Cat Ori', price: 255000000 },
          { dealerId: 'kcunk', dealerName: 'Kcunk Motor', location: 'Kediri, Jatim', isVerified: true, rating: 4.9, year: 2021, mileage: '28.000 KM', condition: 'Bekas - Pemakaian Pribadi', price: 235000000 }
        ]
      },
      {
        id: 'hyundai-ioniq-5',
        name: 'Hyundai Ioniq 5 Signature Long Range',
        brand: 'Hyundai',
        bodyType: 'EV',
        startingPrice: 650000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: true,
        listings: [
          { dealerId: 'hyundai-official', dealerName: 'Official Hyundai Motors', location: 'Surabaya, Jatim', isVerified: true, rating: 5.0, year: 2024, mileage: '0 KM', condition: 'Baru 100%', price: 748000000 },
          { dealerId: 'pratama', dealerName: 'Pratama Auto', location: 'Surabaya, Jatim', isVerified: false, rating: 4.7, year: 2023, mileage: '6.500 KM', condition: 'Bekas - Like New', price: 650000000 }
        ]
      },
      {
        id: 'mercedes-amg-e63',
        name: 'Mercedes-Benz AMG E63 S V8 Turbo',
        brand: 'Mercedes-Benz',
        bodyType: 'Sedan',
        startingPrice: 1250000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: false,
        listings: [
          { dealerId: 'bintang-auto', dealerName: 'Bintang Auto Surabaya', location: 'Surabaya, Jatim', isVerified: true, rating: 5.0, year: 2022, mileage: '12.000 KM', condition: 'Bekas - Impor Lengkap', price: 1250000000 }
        ]
      },
      {
        id: 'toyota-fortuner-vrz',
        name: 'Toyota Fortuner 2.8 VRZ 4x2 AT',
        brand: 'Toyota',
        bodyType: 'SUV',
        startingPrice: 465000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: true,
        listings: [
          { dealerId: 'maju-jaya', dealerName: 'Maju Jaya Mobil', location: 'Surabaya, Jatim', isVerified: false, rating: 4.6, year: 2021, mileage: '42.000 KM', condition: 'Bekas - Perawatan Resmi', price: 465000000 }
        ]
      },
      {
        id: 'porsche-911-gt3',
        name: 'Porsche 911 GT3 Touring Package',
        brand: 'Porsche',
        bodyType: 'Sedan',
        startingPrice: 2850000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: false,
        listings: [
          { dealerId: 'kurnia', dealerName: 'Kurnia Motor', location: 'Jakarta Barat', isVerified: true, rating: 4.9, year: 2024, mileage: '800 KM', condition: 'Baru - Showroom', price: 2850000000 }
        ]
      },
      {
        id: 'bmw-i4-edrive40',
        name: 'BMW M5 Competition 4.4 V8',
        brand: 'BMW',
        bodyType: 'Sedan',
        startingPrice: 1450000000,
        image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
        featured: false,
        listings: [
          { dealerId: 'bintang-auto', dealerName: 'Bintang Auto Surabaya', location: 'Surabaya, Jatim', isVerified: true, rating: 5.0, year: 2023, mileage: '9.000 KM', condition: 'Bekas - Mewah', price: 1450000000 }
        ]
      }
    ]
  };

  // ==========================================================================
  // Derived Aggregations & Helpers
  // ==========================================================================
  const BODY_COLORS = {
    SUV: '#1B2E3C',
    MPV: '#4f77ff',
    Sedan: '#10b981',
    EV: '#f59e0b'
  };

  function getAllUnits() {
    return dashboardData.models.flatMap(m =>
      m.listings.map(l => ({ model: m.name, brand: m.brand, bodyType: m.bodyType, ...l }))
    );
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

  function groupBy(arr, keyFn) {
    return arr.reduce((acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  }

  // Distribusi unit per tipe bodi dihitung dinamis dari data (bukan hardcoded)
  // sehingga donut & vertical bar selalu konsisten dan menampilkan seluruh tipe.
  function getBodyTypeDistribution() {
    const units = getAllUnits();
    const grouped = groupBy(units, u => u.bodyType);
    const fallbackPalette = ['#1B2E3C', '#4f77ff', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e'];
    return Object.entries(grouped)
      .map(([type, list], i) => ({
        type,
        count: list.length,
        color: BODY_COLORS[type] || fallbackPalette[i % fallbackPalette.length]
      }))
      .sort((a, b) => b.count - a.count)
      .filter(s => s.count > 0);
  }

  // ==========================================================================
  // KPI Stat Cards
  // ==========================================================================
  const kpiGrid = document.getElementById('kpiGrid');

  function renderKPICards() {
    const units = getAllUnits();
    const totalModels = dashboardData.models.length;
    const totalDealers = new Set(units.map(u => u.dealerName)).size;
    const totalUnits = units.length;
    const totalInventory = units.reduce((sum, u) => sum + u.price, 0);
    const avgPrice = totalUnits ? Math.round(totalInventory / totalUnits) : 0;

    const cards = [
      { icon: 'bi-car-front-fill', label: 'Tipe Mobil Terdaftar', value: totalModels, note: 'Model di katalog', color: '#1B2E3C' },
      { icon: 'bi-box-seam-fill', label: 'Total Unit Listing', value: totalUnits, note: 'Penawaran dealer aktif', color: '#4f77ff' },
      { icon: 'bi-building-fill-check', label: 'Dealer Mitra', value: totalDealers, note: 'Jaringan penjual verifikasi', color: '#10b981' },
      { icon: 'bi-cash-stack', label: 'Total Nilai Inventori', value: formatShortIDR(totalInventory), note: 'Jumlah aset katalog', color: '#f59e0b' },
      { icon: 'bi-graph-up-arrow', label: 'Rata-rata Harga Unit', value: formatShortIDR(avgPrice), note: 'Nilai tengah semua listing', color: '#8b5cf6' }
    ];

    kpiGrid.innerHTML = cards.map(c => `
      <div class="kpi-card">
        <div class="kpi-icon" style="background:${c.color}14;color:${c.color}">
          <i class="bi ${c.icon}"></i>
        </div>
        <div class="kpi-info">
          <span class="kpi-label">${c.label}</span>
          <strong class="kpi-value">${c.value}</strong>
          <span class="kpi-note">${c.note}</span>
        </div>
      </div>
    `).join('');
  }

  // ==========================================================================
  // Donut Chart - Distribusi Tipe Bodi
  // ==========================================================================
  const donutSvg = document.getElementById('donutSvg');
  const legendEl = document.getElementById('bodyTypeLegend');
  const donutTotal = document.getElementById('donutTotal');
  const RADIUS = 70;
  const CIRC = 2 * Math.PI * RADIUS;

  function renderBodyTypeDonut() {
    const slices = getBodyTypeDistribution();
    const total = slices.reduce((s, x) => s + x.count, 0);
    donutTotal.textContent = total;

    let offset = 0;
    const segs = slices.map(s => {
      const fraction = total ? s.count / total : 0;
      const dash = fraction * CIRC;
      const seg = `<circle r="${RADIUS}" cx="90" cy="90"
        fill="none" stroke="${s.color}" stroke-width="26"
        stroke-dasharray="${dash} ${CIRC - dash}"
        stroke-dashoffset="${-offset}"
        stroke-linecap="butt" style="transition: stroke-dasharray .8s cubic-bezier(.16,1,.3,1)"></circle>`;
      offset += dash;
      return seg;
    }).join('');

    donutSvg.innerHTML = `
      <circle r="${RADIUS}" cx="90" cy="90" fill="none" stroke="#eef2f6" stroke-width="26"></circle>
      ${segs}`;

    legendEl.innerHTML = slices.map(s => `
      <li class="legend-item">
        <span class="legend-dot" style="background:${s.color}"></span>
        <span class="legend-label">${s.type}</span>
        <strong class="legend-count">${s.count} unit</strong>
      </li>
    `).join('');
  }

  // ==========================================================================
  // Horizontal Bars - Unit per Merek
  // ==========================================================================
  const brandBarsEl = document.getElementById('brandBars');

  function renderBrandBars() {
    const units = getAllUnits();
    const grouped = groupBy(units, u => u.brand);
    const rows = Object.entries(grouped)
      .map(([brand, list]) => ({ brand, count: list.length }))
      .sort((a, b) => b.count - a.count);

    const max = Math.max(...rows.map(r => r.count), 1);

    brandBarsEl.innerHTML = rows.map(r => {
      const pct = Math.round((r.count / max) * 100);
      return `
        <div class="hbar-row">
          <span class="hbar-label">${r.brand}</span>
          <div class="hbar-track">
            <div class="hbar-fill" style="width:${pct}%;background:#1B2E3C"></div>
          </div>
          <strong class="hbar-value">${r.count}</strong>
        </div>`;
    }).join('');
  }

  // ==========================================================================
  // Vertical Bars - Unit per Tipe Bodi
  // ==========================================================================
  const bodyTypeBarsEl = document.getElementById('bodyTypeBars');

  function renderBodyTypeBars() {
    const slices = getBodyTypeDistribution();
    const max = Math.max(...slices.map(s => s.count), 1);

    bodyTypeBarsEl.innerHTML = slices.map(s => {
      const h = Math.max((s.count / max) * 100, 4);
      return `
        <div class="vbar-col">
          <strong class="vbar-count">${s.count}</strong>
          <div class="vbar-track">
            <div class="vbar-fill" style="height:${h}%;background:${s.color}"></div>
          </div>
          <span class="vbar-label">${s.type}</span>
        </div>`;
    }).join('');
  }

  // ==========================================================================
  // Leaderboard - Top Dealer
  // ==========================================================================
  const dealerRankEl = document.getElementById('dealerRank');

  function renderDealerRank() {
    const units = getAllUnits();
    const grouped = groupBy(units, u => u.dealerName);
    const rows = Object.entries(grouped)
      .map(([name, list]) => ({
        name,
        location: list[0].location,
        isVerified: list[0].isVerified,
        rating: list[0].rating,
        count: list.length,
        value: list.reduce((s, u) => s + u.price, 0)
      }))
      .filter(r => r.count > 0)
      .sort((a, b) => b.count - a.count || b.value - a.value);

    const total = rows.reduce((s, r) => s + r.count, 0);

    dealerRankEl.innerHTML = rows.map((r, i) => `
      <li class="dealer-rank-item">
        <span class="dealer-rank-pos ${i < 3 ? 'top' : ''}">${i + 1}</span>
        <div class="dealer-rank-info">
          <strong class="dealer-rank-name">
            ${r.name}
            ${r.isVerified ? '<i class="bi bi-patch-check-fill verified-badge" title="Terverifikasi"></i>' : ''}
          </strong>
          <span class="dealer-rank-meta">${r.location} · Rating ${r.rating}</span>
        </div>
        <div class="dealer-rank-stat">
          <strong>${r.count}</strong>
          <span>unit · ${formatShortIDR(r.value)}</span>
        </div>
      </li>
    `).join('');
  }

  // ==========================================================================
  // Data Table - Manajemen Tipe Mobil
  // ==========================================================================
  const modelsTableBody = document.getElementById('modelsTableBody');

  function renderModelsTable() {
    modelsTableBody.innerHTML = dashboardData.models.map(m => `
      <tr>
        <td class="cell-model">
          <img src="${m.image}" alt="${m.name}" class="cell-thumb">
          <div>
            <strong>${m.name}</strong>
            <span class="cell-sub">${m.id}</span>
          </div>
        </td>
        <td><span class="brand-pill">${m.brand}</span></td>
        <td><span class="body-badge" style="background:${BODY_COLORS[m.bodyType]}14;color:${BODY_COLORS[m.bodyType]}">${m.bodyType}</span></td>
        <td>${m.listings.length} unit</td>
        <td>${formatIDR(m.startingPrice)}</td>
        <td>${m.featured
          ? '<span class="status-badge published"><i class="bi bi-check-circle-fill"></i> Active / Featured</span>'
          : '<span class="status-badge draft"><i class="bi bi-dash-circle"></i> Active</span>'}</td>
        <td>
          <div class="cell-actions">
            <a class="cell-action-btn" href="detail.html?id=${m.id}" title="Lihat Detail"><i class="bi bi-eye"></i></a>
            <button class="cell-action-btn" type="button" data-model-id="${m.id}" title="Hapus"><i class="bi bi-trash3"></i></button>
          </div>
        </td>
      </tr>
    `).join('');

    modelsTableBody.querySelectorAll('[data-model-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        showToast('⚠️ Demo: Fitur hapus tipe mobil belum terhubung ke backend.');
      });
    });
  }

  // ==========================================================================
  // Data Table - Daftar Unit Listing
  // ==========================================================================
  const unitsTableBody = document.getElementById('unitsTableBody');

  function renderUnitsTable() {
    const units = getAllUnits().sort((a, b) => b.price - a.price);

    unitsTableBody.innerHTML = units.map(u => `
      <tr>
        <td class="cell-model">
          <div>
            <strong>${u.model}</strong>
            <span class="cell-sub">${u.bodyType} · ${u.brand}</span>
          </div>
        </td>
        <td>
          <span class="dealer-cell">${u.dealerName}</span>
        </td>
        <td>${u.year}</td>
        <td>${u.mileage}</td>
        <td><span class="cond-badge">${u.condition}</span></td>
        <td><strong class="price-cell">${formatIDR(u.price)}</strong></td>
        <td>
          <span class="status-badge ${u.isVerified ? 'published' : 'draft'}">
            <i class="bi ${u.isVerified ? 'bi-patch-check-fill' : 'bi-clock-fill'}"></i>
            ${u.isVerified ? 'Terverifikasi' : 'Dalam Review'}
          </span>
        </td>
      </tr>
    `).join('');
  }

  // ==========================================================================
  // Toast Notification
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

  // ==========================================================================
  // Export Helper
  // ==========================================================================
  function exportCSV() {
    const units = getAllUnits();
    const rows = [
      ['Model', 'Merek', 'TipeBodi', 'Dealer', 'Lokasi', 'Tahun', 'Kilometer', 'Kondisi', 'Harga']
    ];
    units.forEach(u => {
      rows.push([u.model, u.brand, u.bodyType, u.dealerName, u.location, u.year, u.mileage, u.condition, u.price]);
    });
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'garazi-inventory-export.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  }

  // ==========================================================================
  // Performa Pengunjung (Visitor Analytics)
  // ==========================================================================
  const trafficKpiGrid = document.getElementById('trafficKpiGrid');
  const platformVisitsChart = document.getElementById('platformVisitsChart');
  const topProductsList = document.getElementById('topProductsList');
  const productTrafficBody = document.getElementById('productTrafficBody');

  // Stable pseudo-random hash untuk data demo yang deterministik
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // View & klik demo per model (produk)
  function modelTraffic(name) {
    const m = dashboardData.models.find(x => x.name === name);
    const h = hashStr(name);
    const views = Math.round((260 + (h % 1700)) * (m && m.featured ? 1.6 : 1));
    const clicks = Math.round(views * (0.08 + ((hashStr(name + ':c') % 60) / 1000)));
    return { views, clicks };
  }

  function getTrafficRows() {
    return dashboardData.models.map(m => {
      const t = modelTraffic(m.name);
      return { name: m.name, brand: m.brand, bodyType: m.bodyType, views: t.views, clicks: t.clicks };
    });
  }

  // Kunjungan platform 14 hari terakhir
  const platformVisits14 = [42, 39, 47, 55, 50, 63, 59, 68, 64, 73, 70, 82, 79, 94];

  function renderTrafficKPI() {
    const stats = getTrafficRows();
    const totalViews = stats.reduce((s, x) => s + x.views, 0);
    const totalClicks = stats.reduce((s, x) => s + x.clicks, 0);
    const visits7 = platformVisits14.slice(-7).reduce((s, x) => s + x, 0);
    const top = stats.reduce((a, b) => (b.views > a.views ? b : a));

    const cards = [
      { icon: 'bi-eye-fill', label: 'Total View Unit', value: totalViews.toLocaleString('id-ID'), note: 'Halaman unit dibuka', color: '#4f77ff' },
      { icon: 'bi-hand-index-thumb', label: 'Total Klik Unit', value: totalClicks.toLocaleString('id-ID'), note: 'Klik detail / WhatsApp', color: '#10b981' },
      { icon: 'bi-door-open-fill', label: 'Kunjungan Platform (7 Hari)', value: visits7.toLocaleString('id-ID'), note: 'Pengunjung katalog Garazi', color: '#f59e0b' },
      { icon: 'bi-trophy-fill', label: 'Unit Terpopuler', value: top.name.split(' ').slice(0, 3).join(' '), note: top.views.toLocaleString('id-ID') + ' view · ' + top.clicks.toLocaleString('id-ID') + ' klik', color: '#1B2E3C' }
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

  function renderPlatformVisits() {
    const max = Math.max(...platformVisits14, 1);
    const labels = platformVisits14.map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (platformVisits14.length - 1 - i));
      return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
    });

    platformVisitsChart.innerHTML = platformVisits14.map((v, i) => `
      <div class="traffic-bar-col" title="${labels[i]}: ${v} kunjungan">
        <span class="traffic-bar-tooltip">${v}</span>
        <div class="traffic-bar-track">
          <div class="traffic-bar-fill" style="height:${(v / max) * 100}%;background:${i % 2 ? '#4f77ff' : '#1B2E3C'}"></div>
        </div>
        <span class="traffic-bar-label">${labels[i]}</span>
      </div>`).join('');
  }

  function renderTopProducts() {
    const stats = getTrafficRows().filter(s => s.views > 0).sort((a, b) => b.views - a.views).slice(0, 5);

    topProductsList.innerHTML = stats.map((s, i) => {
      const ctr = s.views ? ((s.clicks / s.views) * 100).toFixed(1) : '0.0';
      return `
      <li class="traffic-rank-item">
        <span class="traffic-rank-pos ${i < 3 ? 'top' : ''}">${i + 1}</span>
        <div class="traffic-rank-info">
          <strong>${s.name}</strong>
          <span class="muted">${s.views.toLocaleString('id-ID')} view · ${s.clicks.toLocaleString('id-ID')} klik · CTR ${ctr}%</span>
        </div>
        <span class="traffic-rank-bar"><span style="width:${(s.views / stats[0].views) * 100}%"></span></span>
      </li>`;
    }).join('') || '<p class="empty-mini">Belum ada data kunjungan produk.</p>';
  }

  function renderProductTrafficTable() {
    const stats = getTrafficRows().sort((a, b) => b.views - a.views);
    const totalViews = stats.reduce((s, x) => s + x.views, 0);

    productTrafficBody.innerHTML = stats.map(s => {
      const share = totalViews ? ((s.views / totalViews) * 100).toFixed(1) : '0.0';
      const ctr = s.views ? ((s.clicks / s.views) * 100).toFixed(1) : '0.0';
      const hot = parseFloat(ctr) >= 12;
      return `
        <tr>
          <td>
            <strong class="traffic-prod-name">${s.name}</strong>
            <span class="cell-sub">${s.brand} · ${s.bodyType}</span>
          </td>
          <td><strong>${s.views.toLocaleString('id-ID')}</strong></td>
          <td>${s.clicks.toLocaleString('id-ID')}</td>
          <td><span class="traffic-ctr ${hot ? 'hot' : ''}">${ctr}%</span></td>
          <td>
            <div class="traffic-share-track"><span style="width:${share}%"></span></div>
            <span class="cell-sub">${share}%</span>
          </td>
        </tr>`;
    }).join('') || '<tr><td colspan="5" class="seller-empty-cell">Belum ada data.</td></tr>';
  }

  // ==========================================================================
  // Performa Iklan per Dealer (Ad Performance)
  // ==========================================================================
  const adperfKpiGrid = document.getElementById('adperfKpiGrid');
  const adperfRoi = document.getElementById('adperfRoi');
  const adperfHeroDesc = document.getElementById('adperfHeroDesc');
  const adperfHeroStats = document.getElementById('adperfHeroStats');
  const adperfTableBody = document.getElementById('adperfTableBody');
  const adperfTotalCost = document.getElementById('adperfTotalCost');

  const AD_LABELS = {
    boost: { name: 'Boost', mult: 2.4, leadRate: 0.045, rate: 50000, icon: 'bi-lightning-charge', accent: '#4f77ff' },
    featured: { name: 'Boost Unggulan', mult: 3.6, leadRate: 0.06, rate: 120000, icon: 'bi-award', accent: '#f59e0b' }
  };

  // Daftar iklan aktif (deterministik dari data listing)
  function getActiveAds() {
    return getAllUnits().map(u => {
      const key = u.model + '|' + u.dealerName;
      if (hashStr(key) % 3 !== 0) return null;
      const pkgKey = hashStr(key + '|p') % 2 ? 'featured' : 'boost';
      const pkg = AD_LABELS[pkgKey];
      const days = hashStr(key + '|d') % 2 ? 30 : 14;
      const base = modelTraffic(u.model);
      const views = Math.round(base.views * pkg.mult);
      const clicks = Math.round(base.clicks * pkg.mult);
      const leads = Math.max(1, Math.round(clicks * pkg.leadRate));
      return {
        dealer: u.dealerName,
        unitName: u.model,
        brand: u.brand,
        packageName: pkg.name,
        views,
        clicks,
        ctr: views ? (clicks / views) * 100 : 0,
        leads,
        price: pkg.rate * days,
        cpl: Math.round((pkg.rate * days) / leads)
      };
    }).filter(Boolean);
  }

  // Agregasi performa iklan per dealer
  function getDealerAdSummary() {
    const map = {};
    getActiveAds().forEach(a => {
      if (!map[a.dealer]) map[a.dealer] = { dealer: a.dealer, count: 0, views: 0, clicks: 0, leads: 0, price: 0 };
      const d = map[a.dealer];
      d.count++; d.views += a.views; d.clicks += a.clicks; d.leads += a.leads; d.price += a.price;
    });
    return Object.values(map)
      .map(d => ({ ...d, ctr: d.views ? (d.clicks / d.views) * 100 : 0, cpl: d.leads ? Math.round(d.price / d.leads) : 0 }))
      .sort((a, b) => b.views - a.views);
  }

  function renderAdPerf() {
    const ads = getActiveAds();
    const summary = getDealerAdSummary();
    const totalViews = ads.reduce((s, a) => s + a.views, 0);
    const totalClicks = ads.reduce((s, a) => s + a.clicks, 0);
    const totalLeads = ads.reduce((s, a) => s + a.leads, 0);
    const spend = ads.reduce((s, a) => s + a.price, 0);
    const ctr = totalViews ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';
    const cpl = totalLeads ? Math.round(spend / totalLeads) : 0;
    const allUnits = getAllUnits();
    const avgPrice = allUnits.length ? Math.round(allUnits.reduce((s, u) => s + u.price, 0) / allUnits.length) : 150000000;
    const closedDeals = Math.round(totalLeads * 0.3);
    const estValue = closedDeals * Math.round(avgPrice * 0.075);
    const roi = spend ? (estValue / spend).toFixed(1) : '0.0';

    // Hero ROI
    adperfRoi.textContent = spend && totalLeads ? roi + '×' : '—';
    adperfHeroDesc.textContent = spend && totalLeads
      ? `Dengan total biaya iklan ${formatShortIDR(spend)} dari ${summary.length} dealer mitra, iklan menghasilkan ±${totalLeads} lead baru (≈${closedDeals} deal potensial). Estimasi manfaat bisnis: ${formatShortIDR(estValue)}.`
      : 'Dealer yang mengaktifkan iklan akan otomatis tampil dalam analitik ini.';

    adperfHeroStats.innerHTML = [
      { label: 'Dealer Beriklan', value: summary.length },
      { label: 'Total Tayangan', value: totalViews.toLocaleString('id-ID') },
      { label: 'Total Klik', value: totalClicks.toLocaleString('id-ID') },
      { label: 'CTR Rata-rata', value: ctr + '%' },
      { label: 'Lead Baru', value: totalLeads }
    ].map(s => `
      <div class="adperf-hero-stat">
        <span>${s.label}</span>
        <strong>${s.value}</strong>
      </div>`).join('');

    // KPI Cards
    const cards = [
      { icon: 'bi-eye-fill', label: 'Tayangan Iklan', value: totalViews.toLocaleString('id-ID'), note: ads.length + ' iklan aktif', color: '#4f77ff' },
      { icon: 'bi-hand-index-thumb', label: 'Klik Iklan', value: totalClicks.toLocaleString('id-ID'), note: 'CTR ' + ctr + '%', color: '#10b981' },
      { icon: 'bi-chat-dots-fill', label: 'Leads dari Iklan', value: totalLeads, note: 'Permintaan pembeli baru', color: '#8b5cf6' },
      { icon: 'bi-wallet2', label: 'Biaya Iklan', value: formatShortIDR(spend), note: 'Seluruh dealer mitra', color: '#f59e0b' },
      { icon: 'bi-cash-coin', label: 'CPL Rata-rata', value: cpl ? 'Rp ' + cpl.toLocaleString('id-ID') : '—', note: 'Biaya per lead', color: '#1B2E3C' }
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

    // Rincian per dealer
    adperfTotalCost.textContent = 'Total biaya: ' + formatShortIDR(spend);
    adperfTableBody.innerHTML = summary.length ? summary.map(d => `
      <tr>
        <td><strong class="traffic-prod-name">${d.dealer}</strong></td>
        <td>${d.count} unit</td>
        <td><strong>${d.views.toLocaleString('id-ID')}</strong></td>
        <td>${d.clicks.toLocaleString('id-ID')}</td>
        <td><span class="traffic-ctr ${d.ctr >= 12 ? 'hot' : ''}">${d.ctr.toFixed(1)}%</span></td>
        <td><strong>${d.leads}</strong></td>
        <td><strong class="seller-price-cell">${formatShortIDR(d.price)}</strong></td>
        <td>${d.cpl ? 'Rp ' + d.cpl.toLocaleString('id-ID') : '—'}</td>
        <td><span class="seller-status-chip" style="color:#10b981;background:#10b98114"><i class="bi bi-check-circle-fill"></i> Aktif</span></td>
      </tr>`).join('')
      : '<tr><td colspan="9" class="seller-empty-cell">Belum ada iklan aktif dari dealer.</td></tr>';
  }

  // ==========================================================================
  // Artikel & Berita (Article Management)
  // ==========================================================================
  const ARTICLE_STORAGE_KEY = 'garazi_owner_articles';
  const articleListEl = document.getElementById('articleList');
  const articleCountEl = document.getElementById('articleCount');

  const defaultArticles = [
    {
      id: 'art-1', title: '5 Mobil Bekas Paling Laris di 2026', category: 'Berita Industri',
      author: 'Tim Garazi', status: 'published', date: '2026-08-05', views: 1840,
      excerpt: 'Rangkuman tipe mobil bekas dengan permintaan tertinggi tahun ini beserta estimasi harga pasarnya.',
      cover: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'art-2', title: 'Tips Membeli SUV Bekas Tanpa Rasa Khawatir', category: 'Tips & Panduan',
      author: 'Admin Garazi', status: 'published', date: '2026-07-28', views: 1322,
      excerpt: 'Panduan inspeksi 175 titik, cek dokumen, hingga negosiasi harga SUV bekas impian Anda.',
      cover: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'art-3', title: 'Review Hyundai Ioniq 5 Signature Long Range', category: 'Review Mobil',
      author: 'Redaksi Garazi', status: 'published', date: '2026-07-15', views: 2091,
      excerpt: 'Impresi jarak tempuh, pengisian daya, dan fitur canggih dari SUV listrik andalan Hyundai.',
      cover: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    },
    {
      id: 'art-4', title: 'Kumpulan Promo Dealer Mitra Bulan Ini', category: 'Promo Dealer',
      author: 'Tim Garazi', status: 'draft', date: '2026-08-01', views: 0,
      excerpt: 'Ringkasan program DP rendah, garansi bebas banjir, dan penawaran khusus dealer mitra.',
      cover: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg'
    }
  ];

  function loadArticles() {
    try {
      const raw = localStorage.getItem(ARTICLE_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return defaultArticles;
  }

  function saveArticles() {
    try {
      localStorage.setItem(ARTICLE_STORAGE_KEY, JSON.stringify(ownerArticles));
    } catch (e) { /* ignore */ }
  }

  let ownerArticles = loadArticles();

  function formatDateShort(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function renderArticleList() {
    const published = ownerArticles.filter(a => a.status === 'published');
    if (articleCountEl) articleCountEl.textContent = ownerArticles.length + ' artikel';
    const badge = document.getElementById('menuArticleBadge');
    if (badge) badge.textContent = published.length;

    articleListEl.innerHTML = ownerArticles.slice(0, 10).map(a => `
      <div class="seller-ad-item">
        ${a.cover
          ? `<img src="${a.cover}" alt="" class="seller-cell-thumb" style="width:56px;height:40px;border-radius:8px">`
          : `<div class="seller-ad-icon" style="background:var(--accent-blue-light, #ebf2f6);color:var(--accent-blue, #1b2e3c)"><i class="bi bi-newspaper"></i></div>`}
        <div class="seller-ad-info">
          <strong>${a.title}</strong>
          <span class="muted">${a.category} · ${formatDateShort(a.date)} · ${a.views.toLocaleString('id-ID')} tayangan</span>
        </div>
        <span class="seller-status-chip" style="${a.status === 'published'
          ? 'color:#10b981;background:#10b98114'
          : 'color:#b45309;background:#f59e0b14'}">
          <i class="bi ${a.status === 'published' ? 'bi-check-circle-fill' : 'bi-clock-fill'}"></i>
          ${a.status === 'published' ? 'Terbit' : 'Draf'}
        </span>
      </div>`).join('') || '<p class="empty-mini">Belum ada artikel. Buat artikel pertama Anda.</p>';
  }

  const articleForm = document.getElementById('articleForm');
  if (articleForm) {
    articleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('fArticleTitle').value.trim();
      if (!title) {
        showToast('⚠️ Judul artikel wajib diisi.');
        return;
      }
      const status = document.getElementById('fArticleStatus').value;
      const article = {
        id: 'art-' + Date.now(),
        title,
        category: document.getElementById('fArticleCategory').value,
        author: document.getElementById('fArticleAuthor').value.trim() || 'Tim Garazi',
        status,
        cover: document.getElementById('fArticleCover').value.trim(),
        excerpt: document.getElementById('fArticleExcerpt').value.trim(),
        content: document.getElementById('fArticleContent').value.trim(),
        date: new Date().toISOString(),
        views: 0
      };
      ownerArticles.unshift(article);
      saveArticles();
      renderArticleList();
      articleForm.reset();
      showToast(status === 'published'
        ? '✅ Artikel berhasil diterbitkan.'
        : '📝 Artikel disimpan sebagai draf.');
    });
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  menuItems.forEach(item => {
    item.addEventListener('click', () => goToSection(item.dataset.section));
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

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      q.closest('.faq-item').classList.toggle('active');
    });
  });

  // ==========================================================================
  // Sidebar Menu Badges
  // ==========================================================================
  function renderSidebarBadges() {
    const modelBadge = document.getElementById('menuModelBadge');
    const unitBadge = document.getElementById('menuUnitBadge');
    if (modelBadge) modelBadge.textContent = dashboardData.models.length;
    if (unitBadge) unitBadge.textContent = getAllUnits().length;
  }

  // ==========================================================================
  // Event Bindings & Initial Render
  // ==========================================================================
  function initDashboard() {
    renderKPICards();
    renderBodyTypeDonut();
    renderBrandBars();
    renderBodyTypeBars();
    renderDealerRank();
    renderModelsTable();
    renderUnitsTable();
    renderSidebarBadges();
    renderTrafficKPI();
    renderPlatformVisits();
    renderTopProducts();
    renderProductTrafficTable();
    renderAdPerf();
    renderArticleList();

    document.getElementById('refreshBtn').addEventListener('click', () => {
      initDashboard();
      showToast('✅ Data dashboard berhasil diperbarui.');
    });

    document.getElementById('addModelBtn').addEventListener('click', () => {
      showToast('🛠️ Form tambah tipe mobil akan segera hadir di versi berikutnya.');
    });

    document.getElementById('exportBtn').addEventListener('click', exportCSV);
  }

  initDashboard();
});