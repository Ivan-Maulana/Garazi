/* ==========================================================================
   Garazi - Coming Soon Page (coming-soon.html)
   Renders cars launching soon (no price shown yet)
   ========================================================================== */

const comingSoonCars = [
  {
    id: 'coming-toyota-inova-2027',
    brand: 'Toyota',
    name: 'All New Innova Hybrid 2027',
    image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'MPV Hybrid',
    launchDate: 'Q4 2026',
    description: 'Generasi terbaru MPV premium hybrid dengan kabin lebih luas dan fitur keselamatan ADAS terlengkap.'
  },
  {
    id: 'coming-honda-crv-rs',
    brand: 'Honda',
    name: 'Honda CR-V RS e:HEV',
    image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
    bodyType: 'SUV Hybrid',
    launchDate: 'Q4 2026',
    description: 'SUV hybrid elegan dengan desain sporty RS, konsumsi BBM super irit, dan kabin berteknologi tinggi.'
  },
  {
    id: 'coming-mitsubishi-pajero',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Pajero Sport Facelift',
    image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'SUV Tangguh',
    launchDate: 'Q3 2026',
    description: 'SUV 7-seater legendaris dengan mesin diesel bertenaga dan sistem 4WD canggih untuk segala medan.'
  },
  {
    id: 'coming-hyundai-ioniq-9',
    brand: 'Hyundai',
    name: 'Hyundai Ioniq 9',
    image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
    bodyType: 'SUV Listrik',
    launchDate: 'Q3 2026',
    description: 'SUV listrik 7-seater dengan jarak tempuh hingga 600 km, kabin ultra-modern, dan pengisian super cepat.'
  },
  {
    id: 'coming-mercedes-eqe',
    brand: 'Mercedes-Benz',
    name: 'Mercedes-Benz EQE AMG Line',
    image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg',
    bodyType: 'Sedan Listrik',
    launchDate: 'Q4 2026',
    description: 'Sedan listrik premium dengan AMG Line styling, layar Hyperscreen futuristik, dan kenyamanan kelas atas.'
  },
  {
    id: 'coming-porsche-cayenne',
    brand: 'Porsche',
    name: 'Porsche Cayenne 2027',
    image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
    bodyType: 'Luxury SUV',
    launchDate: 'Q3 2026',
    description: 'Luxury SUV dengan performa khas Porsche, handling presisi, dan interior sporty mewah.'
  },
  {
    id: 'coming-bmw-x3-2027',
    brand: 'BMW',
    name: 'BMW X3 M50 2027',
    image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
    bodyType: 'SUV Sport',
    launchDate: 'Q4 2026',
    description: 'SUV sport dengan mesin 3.0L bertenaga, teknologi iDrive terbaru, dan desain agresif modern.'
  },
  {
    id: 'coming-avanza-baru',
    brand: 'Toyota',
    name: 'Toyota Veloz Hybrid',
    image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'MPV Hybrid',
    launchDate: 'Q3 2026',
    description: 'MPV keluarga dengan teknologi hybrid pertama di kelasnya, irit dan ramah lingkungan.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('comingSoonGrid');
  const heroUnitCount = document.getElementById('csUnitCount');
  const toastContainer = document.getElementById('toastContainer');

  if (!grid) return;

  if (heroUnitCount) {
    heroUnitCount.textContent = comingSoonCars.length + ' Mobil';
  }

  comingSoonCars.forEach(car => {
    const card = document.createElement('div');
    card.className = 'comingsoon-card';
    card.innerHTML = `
      <div class="comingsoon-img-box">
        <img src="${car.image}" alt="${car.name}" loading="lazy">
      </div>
      <div class="comingsoon-body">
        <div class="comingsoon-brand">${car.brand}</div>
        <h3 class="comingsoon-name">${car.name}</h3>
        <div class="comingsoon-meta">
          <span><i class="bi bi-car-front"></i> ${car.bodyType}</span>
          <span><i class="bi bi-calendar-event"></i> Launching ${car.launchDate}</span>
        </div>
        <p class="comingsoon-desc">${car.description}</p>
        <div class="comingsoon-footer">
          <span class="comingsoon-launch-info"><i class="bi bi-clock-history"></i> Harga Segera</span>
          <button type="button" class="btn-notify" data-car="${car.id}" aria-label="Beri tahu saat harga tersedia">
            <i class="bi bi-bell"></i> <span>Beri Tahu Saya</span>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-notify');
    if (!btn) return;

    if (btn.classList.contains('notified')) {
      btn.innerHTML = '<i class="bi bi-bell"></i> <span>Beri Tahu Saya</span>';
      btn.classList.remove('notified');
      if (toastContainer) showComingToast('Notifikasi dihapus.');
      return;
    }

    btn.classList.add('notified');
    btn.innerHTML = '<i class="bi bi-check-lg"></i> <span>Notifikasi Aktif</span>';
    if (toastContainer) showComingToast('Anda akan diberi tahu saat harga tersedia.');
  });

  function showComingToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="bi bi-info-circle-fill"></i> ${message}`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
});