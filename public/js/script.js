/* ==========================================================================
   Garazi - Jual Beli Mobil Bekas & Baru Multi-Dealer
   Interactive Logic, Model-First Catalog, Multi-Tab Detail & Dealer Comparison
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // Navbar Login / Profile Button
  // Arahkan tombol profil ke halaman login, atau ke dashboard bila sudah login.
  // ==========================================================================
  const profileBtn = document.getElementById('profileBtn');
  if (profileBtn) {
    const sessionRaw = localStorage.getItem('garazi_seller_session');
    const isLoggedIn = !!sessionRaw;
    let dashboardHref = 'seller-dashboard.html';
    let label = 'Dashboard Penjual';
    if (isLoggedIn) {
      try {
        const s = JSON.parse(sessionRaw);
        if (s.role === 'owner') {
          dashboardHref = 'dashboard.html';
          label = 'Dashboard Pemilik';
        }
      } catch (err) { /* session korup, pakai default penjual */ }
    }
    profileBtn.setAttribute('href', isLoggedIn ? dashboardHref : 'login.html');
    profileBtn.setAttribute('aria-label', isLoggedIn ? label : 'Login Penjual');
    if (isLoggedIn) {
      profileBtn.classList.add('logged-in');
      profileBtn.innerHTML = '<i class="bi bi-person-check-fill"></i>';
    }
  }

  // ==========================================================================
  // Logout (Dashboard Sidebar)
  // Bersihkan session lalu kembali ke situs / halaman login.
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
  // Master Dealers Dataset & Metadata
  // ==========================================================================
  const dealersMaster = [
    {
      id: 'kcunk-motor',
      name: 'Kcunk Motor',
      location: 'Kediri, Jawa Timur',
      rating: 4.9,
      reviewsCount: 142,
      isVerified: true,
      phone: '0812-3456-7890',
      whatsappNumber: '6281234567890',
      address: 'Jl. Raya Kediri - Blitar No. 88, Gurah, Kediri, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-shop',
      description: 'Kcunk Motor Kediri merupakan dealer jual beli mobil bekas terkemuka di Jawa Timur dengan jaminan inspeksi 175 titik, garansi bebas tabrak & bebas banjir, serta pilihan skema kredit DP rendah.',
      badges: ['Terverifikasi Garazi', 'Lulus Inspeksi 175 Titik', 'Bisa Kredit DP Low', 'Tuker Tambah']
    },
    {
      id: 'mobil88-surabaya',
      name: 'Mobil88 Surabaya',
      location: 'Surabaya, Jawa Timur',
      rating: 4.8,
      reviewsCount: 98,
      isVerified: true,
      phone: '0819-8765-4321',
      whatsappNumber: '6281987654321',
      address: 'Jl. Raya Jemursari No. 120, Wonocolo, Surabaya, Jawa Timur',
      operatingHours: 'Senin - Minggu: 08:30 - 18:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-patch-check-fill',
      description: 'Mobil88 Surabaya (Grup Astra) menyajikan mobil bekas pilihan bergaransi resmi. Dilengkapi sertifikasi inspeksi komprehensif, buyback guarantee 100%, dan kelengkapan dokumen sah.',
      badges: ['Grup Astra Verified', 'Buyback Guarantee 100%', 'Inspeksi 175 Titik', 'Plat L Surabaya']
    },
    {
      id: 'auto2000-official',
      name: 'Auto2000 Official',
      location: 'Jakarta Pusat',
      rating: 5.0,
      reviewsCount: 215,
      isVerified: true,
      phone: '0812-1111-2222',
      whatsappNumber: '6281211112222',
      address: 'Jl. Jend. Sudirman No. 45, Jakarta Pusat',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-building-check',
      description: 'Auto2000 Official adalah jaringan dealer resmi Toyota terbesar di Indonesia. Menyediakan unit All New Toyota 100% Baru, promo bunga 0%, garansi resmi pabrikan, dan gratis jasa servis berkala.',
      badges: ['Official Toyota Dealer', 'Garansi Resmi 3 Thn', 'Free Service 50rb KM', 'Unit Ready Stock']
    },
    {
      id: 'garis-depan-mobil',
      name: 'Garis Depan Mobil',
      location: 'Malang, Jawa Timur',
      rating: 4.8,
      reviewsCount: 76,
      isVerified: false,
      phone: '0813-3344-4555',
      whatsappNumber: '6281333444555',
      address: 'Jl. Soekarno Hatta No. 66, Lowokwaru, Malang, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:30 - 17:30 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-car-front-fill',
      description: 'Garis Depan Mobil Malang menghadirkan koleksi mobil bekas istimewa dengan cat original, kilometer asli service record, serta garansi mesin & transmisi 1 tahun.',
      badges: ['Mitra Dealer', 'Garansi Mesin 1 Thn', 'Cat Original', 'KM Asli Record']
    },
    {
      id: 'bintang-auto-surabaya',
      name: 'Bintang Auto Surabaya',
      location: 'Surabaya, Jawa Timur',
      rating: 5.0,
      reviewsCount: 64,
      isVerified: true,
      phone: '0817-7766-6555',
      whatsappNumber: '6281777666555',
      address: 'Jl. Mayjen Yono Soewoyo No. 10, HR Muhammad, Surabaya',
      operatingHours: 'Senin - Sabtu: 09:00 - 18:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-award-fill',
      description: 'Showroom spesialis luxury performance car dan kendaraan listrik (EV) premium di Surabaya. Menyediakan koleksi Porsche, BMW M Series, Mercedes-AMG, dan Hyundai Ioniq dengan kondisi mint.',
      badges: ['Luxury & EV Specialist', 'Mint Condition 99%', 'Garansi Baterai Active', 'Bebas Laka/Banjir']
    },
    {
      id: 'garasi-bekas-tulungagung',
      name: 'Garasi Bekas Tulungagung',
      location: 'Tulungagung, Jawa Timur',
      rating: 4.7,
      reviewsCount: 53,
      isVerified: false,
      phone: '0857-7788-8999',
      whatsappNumber: '6285777888999',
      address: 'Jl. Raya Ngantru No. 15, Tulungagung, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-house-check',
      description: 'Pusat mobil bekas tangan pertama terpercaya di wilayah Tulungagung dan sekitarnya. Pajak panjang, interior bersih terawat, dan harga bersahabat.',
      badges: ['Tangan Pertama', 'Pajak Panjang', 'Ban Tebal 90%', 'Nego Sampai Jadi']
    },
    {
      id: 'official-honda-dealer',
      name: 'Official Honda Dealer',
      location: 'Jakarta Selatan',
      rating: 5.0,
      reviewsCount: 180,
      isVerified: true,
      phone: '0811-1222-3334',
      whatsappNumber: '6281112223334',
      address: 'Jl. TB Simatupang No. 88, Cilandak, Jakarta Selatan',
      operatingHours: 'Senin - Minggu: 08:00 - 19:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-check-circle-fill',
      description: 'Official Honda Authorized Dealer Jakarta Selatan. Melayani penjualan mobil baru Honda HR-V, CR-V, Civic RS, BR-V dengan paket diskon menarik & paket Honda SENSING.',
      badges: ['Official Honda Dealer', 'Garansi Pabrik 3 Thn', 'Bonus Kaca Film V-Kool', 'Fast Unit Delivery']
    },
    {
      id: 'official-hyundai-motors',
      name: 'Official Hyundai Motors',
      location: 'Jakarta Barat',
      rating: 5.0,
      reviewsCount: 110,
      isVerified: true,
      phone: '0812-9999-0000',
      whatsappNumber: '6281299990000',
      address: 'Jl. Panjang No. 28, Kebon Jeruk, Jakarta Barat',
      operatingHours: 'Senin - Sabtu: 08:30 - 17:30 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-lightning-charge-fill',
      description: 'Authorized Hyundai Main Dealer Jakarta Barat. Pelopor penjualan mobil listrik Hyundai Ioniq 5 & 6, Santa Fe, dan Creta dengan garansi baterai 8 tahun.',
      badges: ['Authorized Hyundai Dealer', 'Garansi Baterai 8 Thn', 'Free Wallbox Charger', 'Free Home Install']
    },
    {
      id: 'pratama-auto',
      name: 'Pratama Auto',
      location: 'Sidoarjo, Jawa Timur',
      rating: 4.8,
      reviewsCount: 45,
      isVerified: false,
      phone: '0812-4455-6677',
      whatsappNumber: '6281244556677',
      address: 'Jl. Raya Jenggolo No. 34, Sidoarjo, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-shield-fill-check',
      description: 'Showroom jual beli mobil bekas keluarga di Sidoarjo dengan harga jujur, pilihan unit variatif, dan syarat pengajuan kredit yang cepat & mudah.',
      badges: ['Mitra Dealer', 'Proses Kredit Cepat', 'BPKB On Hand', 'Inspeksi Bergaransi']
    },
    {
      id: 'maju-jaya-mobil',
      name: 'Maju Jaya Mobil',
      location: 'Blitar, Jawa Timur',
      rating: 4.7,
      reviewsCount: 38,
      isVerified: false,
      phone: '0813-8899-0011',
      whatsappNumber: '6281388990011',
      address: 'Jl. Merdeka No. 99, Blitar, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-shop-window',
      description: 'Dealer terpercaya wilayah Blitar menyajikan mobil MPV & SUV siap pakai. Layanan antar unit tes drive ke rumah konsumen secara gratis.',
      badges: ['Mitra Dealer', 'Test Drive Di Rumah', 'Surat Lengkap Hidup']
    },
    {
      id: 'kurnia-motor',
      name: 'Kurnia Motor',
      location: 'Jember, Jawa Timur',
      rating: 4.8,
      reviewsCount: 49,
      isVerified: false,
      phone: '0812-7788-9900',
      whatsappNumber: '6281277889900',
      address: 'Jl. Gajah Mada No. 150, Kaliwates, Jember, Jawa Timur',
      operatingHours: 'Senin - Sabtu: 08:00 - 17:00 WIB',
      bannerImage: 'assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-trophy-fill',
      description: 'Dealer utama kendaraan pribadi dan operasional usaha di Jember. Garansi unit bukan bekas banjir, lulus cek fisik polda, dan siap pakai.',
      badges: ['Mitra Dealer', 'Cek Fisik Polda Clear', 'DP Ringan Angsuran Murah']
    }
  ];

  // Navigation Helpers
  function navigateToCarDetail(modelId) {
    window.location.href = `detail.html?id=${modelId}`;
  }

  function navigateToDealerDetail(dealerId) {
    window.location.href = `dealer-detail.html?id=${dealerId}`;
  }

  // ==========================================================================
  // Car Models & Multi-Dealer Dataset
  // ==========================================================================
  // eslint-disable-next-line no-unused-vars
  window.garaziData = {
    carModels: [],
    dealers: dealersMaster
  };
  const carModels = [
    {
      id: 'honda-hrv',
      name: 'Honda HR-V 1.5 SE',
      brand: 'Honda',
      bodyType: 'SUV',
      startingPrice: 285000000,
      priceRangeDisplay: 'Rp 285 JT - Rp 375 JT',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
      description: `Honda HR-V 1.5 SE hadir sebagai pelopor Crossover SUV modern yang memadukan desain bodi futuristik, performa mesin efisien, serta fleksibilitas kabin kelas atas. Mengusung bahasa desain bodi coupesque dengan gril depan sewarna bodi dan lampu LED sequential, mobil ini memberikan tampilan dinamis dan berkelas di setiap perjalanan.

Dilengkapi mesin 1.5L DOHC i-VTEC yang dipadukan dengan transmisi CVT halus, kendaraan ini menawarkan efisiensi bahan bakar yang luar biasa tanpa mengorbankan kepraktisan berkendara harian maupun perjalanan jauh. Di dalam kabin, kepraktisan diwujudkan melalui fitur ikonik Honda Magic Seats serta paket keselamatan aktif canggih Honda SENSING untuk perlindungan maksimal seluruh penumpang.`,
      featured: true,
      specs: {
        engine: '1.5L DOHC i-VTEC',
        power: '121 PS / 145 Nm',
        transmission: 'CVT Otomatis',
        fuel: 'Bensin (RON 92+)',
        seats: '5 Seats',
        consumption: '15.8 km/liter',
        safety: 'Honda SENSING, 6 Airbags, VSA, Hill Start Assist'
      },
      features: [
        { name: 'Honda SENSING', icon: 'bi-shield-check', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'Magic Seats', icon: 'bi-layout-three-columns', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'LED Sequential', icon: 'bi-lightning-charge', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Full Digital Cluster', icon: 'bi-speedometer2', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' }
      ],
      dealers: [
        {
          dealerId: 'kcunk-hrv-2022',
          dealerName: 'Kcunk Motor',
          location: 'Kediri, Jawa Timur',
          isVerified: true,
          rating: 4.9,
          unitYear: 2022,
          mileageKM: '22.000 KM',
          condition: 'Bekas - Mulus Like New',
          price: 295000000,
          priceDisplay: 'Rp 295.000.000',
          warrantyNotes: 'Bebas Banjir & Tabrakan, Pajak Hidup, Garansi Mesin 1 Thn',
          whatsappNumber: '6281234567890'
        },
        {
          dealerId: 'mobil88-hrv-2021',
          dealerName: 'Mobil88 Surabaya',
          location: 'Surabaya, Jawa Timur',
          isVerified: true,
          rating: 4.8,
          unitYear: 2021,
          mileageKM: '31.000 KM',
          condition: 'Bekas - Service Record Resmi',
          price: 285000000,
          priceDisplay: 'Rp 285.000.000',
          warrantyNotes: 'Buyback Guarantee 100%, Sertifikasi 175 Titik',
          whatsappNumber: '6281987654321'
        },
        {
          dealerId: 'honda-official-hrv-2024',
          dealerName: 'Official Honda Dealer',
          location: 'Jakarta Selatan',
          isVerified: true,
          rating: 5.0,
          unitYear: 2024,
          mileageKM: '0 KM ',
          condition: 'Baru 100%',
          price: 375000000,
          priceDisplay: 'Rp 375.000.000',
          warrantyNotes: 'Garansi Pabrikan 3 Thn / 100.000 KM & Gratis Oli 4 Thn',
          whatsappNumber: '6281112223334'
        }
      ]
    },
    {
      id: 'toyota-avanza-veloz',
      name: 'Toyota All New Veloz 1.5 Q CVT',
      brand: 'Toyota',
      bodyType: 'MPV',
      startingPrice: 225000000,
      priceRangeDisplay: 'Rp 225 JT - Rp 305 JT',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
      description: `Toyota All New Veloz 1.5 Q CVT meredefinisi kenyamanan MPV 7-seater keluarga Indonesia dengan platform penggerak roda depan (FWD) serta desain bodi berkarakter tangguh dan mewah. Tampilan gril trapezoidal yang berwibawa dipadu lampu LED utuh mempertegas kelasnya sebagai MPV flagship di segmennya.

Kabin diolah secara eksklusif menggunakan material berkualitas tinggi, fitur pengisian daya nirkabel Wireless Charger, Rear Seat Entertainment 9-inci, serta fleksibilitas pelipatan kursi Long Sofa Mode. Sektor keselamatan diperkuat oleh sistem asisten pengemudi pintar Toyota Safety Sense (TSS) dan 6 SRS Airbags.`,
      featured: true,
      specs: {
        engine: '1.5L Dual VVT-i',
        power: '106 PS / 137 Nm',
        transmission: 'CVT Otomatis FWD',
        fuel: 'Bensin (RON 90+)',
        seats: '7 Seats',
        consumption: '16.5 km/liter',
        safety: 'Toyota Safety Sense (TSS), 6 Airbags, All Round Monitor'
      },
      features: [
        { name: 'Toyota Safety Sense', icon: 'bi-shield-check', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Wireless Charger', icon: 'bi-battery-charging', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Rear Seat Entertainment', icon: 'bi-tv', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'Fleksibel 7 Seater', icon: 'bi-person-check', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
      ],
      dealers: [
        {
          dealerId: 'kcunk-veloz-2022',
          dealerName: 'Kcunk Motor',
          location: 'Kediri, Jawa Timur',
          isVerified: true,
          rating: 4.9,
          unitYear: 2022,
          mileageKM: '18.000 KM',
          condition: 'Bekas - Istimewa',
          price: 245000000,
          priceDisplay: 'Rp 245.000.000',
          warrantyNotes: 'STNK Panjang, Bebas Laka/Banjir, Plat W',
          whatsappNumber: '6281234567890'
        },
        {
          dealerId: 'garasi-tlg-veloz',
          dealerName: 'Garasi Bekas Tulungagung',
          location: 'Tulungagung, Jatim',
          isVerified: false,
          rating: 4.7,
          unitYear: 2021,
          mileageKM: '35.000 KM',
          condition: 'Bekas - Tangan Pertama',
          price: 225000000,
          priceDisplay: 'Rp 225.000.000',
          warrantyNotes: 'Pajak Baru, Ban Masih Tebal 90%',
          whatsappNumber: '6285777888999'
        },
        {
          dealerId: 'auto2000-veloz-2024',
          dealerName: 'Auto2000 Official',
          location: 'Jakarta Pusat',
          isVerified: true,
          rating: 5.0,
          unitYear: 2024,
          mileageKM: '0 KM (Baru 100%)',
          condition: 'Baru 100%',
          price: 305000000,
          priceDisplay: 'Rp 305.000.000',
          warrantyNotes: 'Free Service 50.000 KM / 3 Tahun & Kaca Film 3M',
          whatsappNumber: '6281211112222'
        }
      ]
    },
    {
      id: 'mitsubishi-xpander-ultimate',
      name: 'Mitsubishi Xpander Ultimate CVT',
      brand: 'Mitsubishi',
      bodyType: 'MPV',
      startingPrice: 235000000,
      priceRangeDisplay: 'Rp 235 JT - Rp 315 JT',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
      description: `Mitsubishi Xpander Ultimate CVT menghadirkan standar baru kenyamanan MPV dengan rasa berkendara khas SUV yang mantap dan kokoh. Ground clearance 220 mm yang tertinggi di kelasnya memberikan rasa percaya diri ekstra saat menerjang genangan air maupun permukaan jalan berlubang.

Kabin dirancang dengan isolasi peredam suara tingkat lanjut untuk menciptakan suasana berkendara yang tenang dan kedap. Fitur kenyamanan unggulan seperti Rem Parkir Elektrik (EPB) dengan Brake Auto Hold, dashboard soft-touch bertema Horizontal Axis, serta ruang baris ketiga yang sangat lapang menjadikannya pilihan ideal untuk mobilitas keluarga.`,
      featured: true,
      specs: {
        engine: '1.5L MIVEC DOHC',
        power: '105 PS / 141 Nm',
        transmission: 'New CVT Automatic',
        fuel: 'Bensin (RON 90+)',
        seats: '7 Seats',
        consumption: '15.2 km/liter',
        safety: 'Electric Parking Brake (EPB) + Auto Hold, ASC, HAS'
      },
      features: [
        { name: 'Electric Parking Brake', icon: 'bi-stop-circle', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'EPB Brake Auto Hold', icon: 'bi-record-circle', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Ground Clearance 220mm', icon: 'bi-arrow-up', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Kabin Peredam Tingkat Lanjut', icon: 'bi-volume-mute', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
      ],
      dealers: [
        {
          dealerId: 'garis-depan-mlg-xpander',
          dealerName: 'Garis Depan Mobil',
          location: 'Malang, Jawa Timur',
          isVerified: false,
          rating: 4.8,
          unitYear: 2022,
          mileageKM: '20.000 KM',
          condition: 'Bekas - Cat Ori',
          price: 255000000,
          priceDisplay: 'Rp 255.000.000',
          warrantyNotes: 'Cat Original, Garansi Transmisi CVT 1 Thn',
          whatsappNumber: '6281333444555'
        },
        {
          dealerId: 'kcunk-xpander-2021',
          dealerName: 'Kcunk Motor',
          location: 'Kediri, Jawa Timur',
          isVerified: true,
          rating: 4.9,
          unitYear: 2021,
          mileageKM: '28.000 KM',
          condition: 'Bekas - Pemakaian Pribadi',
          price: 235000000,
          priceDisplay: 'Rp 235.000.000',
          warrantyNotes: 'Plat AG Kediri Kota, BPKB Ready On Hand',
          whatsappNumber: '6281234567890'
        }
      ]
    },
    {
      id: 'hyundai-ioniq-5',
      name: 'Hyundai Ioniq 5 Signature Long Range',
      brand: 'Hyundai',
      bodyType: 'EV',
      startingPrice: 650000000,
      priceRangeDisplay: 'Rp 650 JT - Rp 850 JT',
      image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
      description: `Hyundai Ioniq 5 Signature Long Range merupakan mobil listrik EV pemenang penghargaan World Car of the Year yang merevolusi dunia otomotif dengan arsitektur Electric-Global Modular Platform (E-GMP). Desain eksterior Parametric Pixel menghadirkan estetika retro-futuristik yang spektakuler dan memikat dari sudut mana pun.

Ditenagai oleh baterai berkapasitas 72.6 kWh dengan jarak tempuh mencapai 481 KM dalam sekali pengisian daya. Kendaraan ini mendukung pengisian daya ultra-fast 800V dari 10% hingga 80% hanya dalam 18 menit, serta dilengkapi fitur Vehicle-to-Load (V2L) yang mampu memberikan daya listrik AC 3.6 kW untuk memasok energi pada peralatan elektronik di luar ruangan.`,
      featured: true,
      specs: {
        engine: 'Electric Motor (72.6 kWh)',
        power: '217 PS / 350 Nm Torque',
        transmission: 'Single Speed EV',
        fuel: 'Listrik (EV 481 KM)',
        seats: '5 Seats',
        consumption: 'Fast Charge 10-80% (18 Menit)',
        safety: 'Hyundai SmartSense, V2L 3.6kW Power Supply'
      },
      features: [
        { name: 'Ultra-Fast 800V Charging', icon: 'bi-lightning-charge', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Vehicle-to-Load (V2L)', icon: 'bi-plug', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Parametric Pixel Design', icon: 'bi-grid-3x3', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'E-GMP Platform', icon: 'bi-cpu', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' }
      ],
      dealers: [
        {
          dealerId: 'bintang-auto-ioniq',
          dealerName: 'Bintang Auto Surabaya',
          location: 'Surabaya, Jawa Timur',
          isVerified: true,
          rating: 4.9,
          unitYear: 2023,
          mileageKM: '8.500 KM',
          condition: 'Bekas - Like New 99%',
          price: 680000000,
          priceDisplay: 'Rp 680.000.000',
          warrantyNotes: 'Garansi Baterai Resmi 8 Tahun / 160.000 KM Aktif',
          whatsappNumber: '6281777666555'
        },
        {
          dealerId: 'hyundai-official-ioniq-2024',
          dealerName: 'Official Hyundai Motors',
          location: 'Jakarta Barat',
          isVerified: true,
          rating: 5.0,
          unitYear: 2024,
          mileageKM: '0 KM (Baru 100%)',
          condition: 'Baru 100%',
          price: 850000000,
          priceDisplay: 'Rp 850.000.000',
          warrantyNotes: 'Free Wallbox Charger + Instalasi Rumah Gratis',
          whatsappNumber: '6281299990000'
        }
      ]
    },
    {
      id: 'mercedes-amg-e63',
      name: 'Mercedes-Benz AMG E63 S V8 Turbo',
      brand: 'Mercedes-Benz',
      bodyType: 'Sedan',
      startingPrice: 1250000000,
      priceRangeDisplay: 'Rp 1,25 M - Rp 1,85 M',
      image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg',
      description: `Mercedes-Benz AMG E63 S V8 Biturbo mengombinasikan kemewahan sedan bisnis tingkat tinggi dengan performa dahsyat khas Affalterbach. Mesin 4.0L V8 Biturbo hasil rakitan tangan master teknisi mampu menghempaskan tenaga sebesar 612 HP dan torsi raksasa 850 Nm untuk melesatkan bodi dari 0-100 km/h hanya dalam 3.4 detik.

Dilengkapi dengan sistem penggerak cerdas AMG Performance 4MATIC+ dengan Drift Mode yang dapat mengalihkan seluruh tenaga ke roda belakang. Interior dibalut Nappa Leather premium, layar ganda Widescreen Cockpit, serta suspensi udara AIR BODY CONTROL yang menyajikan kenyamanan banting maksimal.`,
      featured: true,
      specs: {
        engine: '4.0L V8 Biturbo AMG',
        power: '612 HP / 850 Nm',
        transmission: 'AMG SPEEDSHIFT MCT 9G',
        fuel: 'Bensin (RON 98)',
        seats: '5 Seats',
        consumption: '0-100 km/h dalam 3.4s',
        safety: 'AMG Performance 4MATIC+, Pre-Safe Impulse Side'
      },
      features: [
        { name: 'AMG Performance 4MATIC+', icon: 'bi-gear-wide-connected', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'Nappa Leather Interior', icon: 'bi-vector-pen', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'AIR BODY CONTROL', icon: 'bi-cloud', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Widescreen Cockpit', icon: 'bi-display', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
      ],
      dealers: [
        {
          dealerId: 'kcunk-mercedes-2022',
          dealerName: 'Kcunk Motor',
          location: 'Kediri, Jawa Timur',
          isVerified: true,
          rating: 4.9,
          unitYear: 2022,
          mileageKM: '12.000 KM',
          condition: 'Bekas - Record Mercedes',
          price: 1350000000,
          priceDisplay: 'Rp 1.350.000.000',
          warrantyNotes: 'Full Original Paint, Bebas Laka/Banjir, Garansi Servis',
          whatsappNumber: '6281234567890'
        }
      ]
    },
    {
      id: 'toyota-fortuner-vrz',
      name: 'Toyota Fortuner 2.8 VRZ 4x2 AT',
      brand: 'Toyota',
      bodyType: 'SUV',
      startingPrice: 465000000,
      priceRangeDisplay: 'Rp 465 JT - Rp 630 JT',
      image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
      description: `Toyota Fortuner 2.8 VRZ 4x2 AT hadir sebagai SUV High Ladder Frame paling populer yang memancarkan ketangguhan dan status prestisius. Dibekali mesin diesel turbo 1GD-FTV kapasitas 2.800cc yang perkasa, mobil ini menghasilkan respons torsi melimpah hingga 500 Nm sejak putaran mesin rendah.

Sasis tangga yang kokoh memberikan ketahanan luar biasa untuk melibas berbagai kondisi medan jalan di Indonesia. Di bagian interior, penumpang dimanjakan dengan jok berbahan kulit hitam berkualitas, sistem AC dual zone otomatis, Power Backdoor dengan Kick Sensor, serta fitur keselamatan canggih Downhill Assist Control.`,
      featured: false,
      specs: {
        engine: '2.8L 1GD-FTV Diesel Turbo',
        power: '203.9 PS / 500 Nm',
        transmission: '6-Speed Automatic',
        fuel: 'Diesel (Pertamina Dex)',
        seats: '7 Seats',
        consumption: '12.8 km/liter',
        safety: '7 Airbags, Downhill Assist, Blind Spot Monitor'
      },
      features: [
        { name: 'Jok Kulit Premium', icon: 'bi-person-check', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'AC Dual Zone Otomatis', icon: 'bi-thermometer-half', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Power Backdoor Kick Sensor', icon: 'bi-bootstrap', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Downhill Assist Control', icon: 'bi-arrow-down-square', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
      ],
      dealers: [
        {
          dealerId: 'mobil88-fortuner-2022',
          dealerName: 'Mobil88 Surabaya',
          location: 'Surabaya, Jawa Timur',
          isVerified: true,
          rating: 4.8,
          unitYear: 2022,
          mileageKM: '25.000 KM',
          condition: 'Bekas - Inspeksi 175 Titik',
          price: 520000000,
          priceDisplay: 'Rp 520.000.000',
          warrantyNotes: 'Garansi Bebas Tabrak & Bebas Banjir, Plat L Surabaya',
          whatsappNumber: '6281987654321'
        }
      ]
    },
    {
      id: 'porsche-911-gt3',
      name: 'Porsche 911 GT3 Touring Package',
      brand: 'Porsche',
      bodyType: 'Sedan',
      startingPrice: 2850000000,
      priceRangeDisplay: 'Rp 2,85 M - Rp 3,9 M',
      image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg',
      description: `Porsche 911 GT3 Touring Package adalah mahakarya sports car berkategori motorsport murni yang dirancang untuk memberikan sensasi berkendara paling presisi baik di lintasan sirkuit maupun jalan raya. Mengusung mesin 4.0L Naturally Aspirated Boxer 6 silinder yang mampu meraung hingga 9.000 RPM dengan tenaga puncak 510 PS.

Varian Touring Package menghadirkan estetika yang lebih understated tanpa sayap belakang besar, menggantinya dengan spoiler belakang otomatis yang elegan. Dipadukan dengan sistem pengereman Porsche Ceramic Composite Brake (PCCB) dan suspensi PASM yang disetel presisi, kendaraan ini menjadi simbol kolektibilitas dan keunggulan rekayasa Jerman.`,
      featured: true,
      specs: {
        engine: '4.0L Naturally Aspirated Boxer 6',
        power: '510 PS / 470 Nm',
        transmission: '7-Speed PDK / Manual',
        fuel: 'Bensin (RON 98+)',
        seats: '2 Seats',
        consumption: '0-100 km/h dalam 3.4s',
        safety: 'Porsche Ceramic Composite Brake (PCCB), PASM'
      },
      features: [
        { name: 'Mesin Boxer 9.000 RPM', icon: 'bi-speedometer2', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'PCCB Ceramic Brake', icon: 'bi-record-circle', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'PASM Suspension', icon: 'bi-sliders', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'Touring Package', icon: 'bi-gem', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' }
      ],
      dealers: [
        {
          dealerId: 'bintang-auto-porsche',
          dealerName: 'Bintang Auto Surabaya',
          location: 'Surabaya, Jawa Timur',
          isVerified: true,
          rating: 5.0,
          unitYear: 2023,
          mileageKM: '3.200 KM',
          condition: 'Bekas - Mint Condition',
          price: 3100000000,
          priceDisplay: 'Rp 3.100.000.000',
          warrantyNotes: 'Porsche Approved Warranty Active, PTS Blue Colour',
          whatsappNumber: '6281777666555'
        }
      ]
    },
    {
      id: 'bmw-i4-edrive40',
      name: 'BMW M5 Competition 4.4 V8',
      brand: 'BMW',
      bodyType: 'Sedan',
      startingPrice: 1450000000,
      priceRangeDisplay: 'Rp 1,45 M - Rp 2,1 M',
      image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
      description: `BMW M5 Competition 4.4 V8 menghadirkan performa super sedan terkuat dari keluarga BMW M Division. Ditenagai oleh mesin 4.4L V8 M TwinPower Turbo yang menghasilkan tenaga fantastis 625 HP dan torsi 750 Nm, kendaraan ini dapat melesat dari posisi diam hingga 100 km/h dalam waktu 3.3 detik.

Sistem penggerak cerdas M xDrive memberikan fleksibilitas penuh antara cengkeraman 4WD dan karakter manuver M RWD murni. Kabin dirancang sporty dengan M Carbon Bucket Seats, M Adaptive Suspension, serta sistem audio Harman Kardon untuk kenyamanan optimal.`,
      featured: true,
      specs: {
        engine: '4.4L BMW M TwinPower Turbo V8',
        power: '625 HP / 750 Nm',
        transmission: '8-Speed M Steptronic',
        fuel: 'Bensin (RON 98)',
        seats: '5 Seats',
        consumption: '0-100 km/h dalam 3.3s',
        safety: 'Driving Assistant Professional, M xDrive'
      },
      features: [
        { name: 'M xDrive Cerdas', icon: 'bi-gear-wide-connected', image: 'assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'M Carbon Bucket Seats', icon: 'bi-person-check', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'M Adaptive Suspension', icon: 'bi-sliders', image: 'assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Harman Kardon Audio', icon: 'bi-music-note-beamed', image: 'assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' }
      ],
      dealers: [
        {
          dealerId: 'bintang-auto-bmw',
          dealerName: 'Bintang Auto Surabaya',
          location: 'Surabaya, Jawa Timur',
          isVerified: true,
          rating: 5.0,
          unitYear: 2023,
          mileageKM: '5.000 KM',
          condition: 'Bekas - Mulus 100%',
          price: 1650000000,
          priceDisplay: 'Rp 1.650.000.000',
          warrantyNotes: 'BMW Service Inclusive 5 Thn Active',
          whatsappNumber: '6281777666555'
        }
      ]
    }
  ];

  window.garaziData.carModels = carModels;

  // State Management
  let cart = [];
  let wishlist = new Set(JSON.parse(localStorage.getItem('rrw_wishlist') || '[]'));
  let currentFilter = 'all';

  // DOM Elements
  const trendGrid = document.getElementById('trendGrid');
  const categoryFilter = document.getElementById('categoryFilter');
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');
  const cartBtn = document.getElementById('cartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
  const cartDrawerClose = document.getElementById('cartDrawerClose');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const vehicleModal = document.getElementById('vehicleModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalContent');
  const dropdownFilterForm = document.getElementById('dropdownFilterForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const toastContainer = document.getElementById('toastContainer');

  // ==========================================================================
  // Render Car Model Catalogue (Clean Luxury Layout)
  // ==========================================================================
  function renderCarModels(filter = 'all') {
    if (!trendGrid) return;
    trendGrid.innerHTML = '';

    const filterClean = filter.toLowerCase().trim();

    const filtered = carModels.filter(model => {
      if (filterClean === 'all') return true;
      if (filterClean === 'bekas') return model.dealers.some(d => d.condition.toLowerCase().includes('bekas'));
      if (filterClean === 'baru') return model.dealers.some(d => d.condition.toLowerCase().includes('baru'));

      return model.bodyType.toLowerCase() === filterClean ||
        model.brand.toLowerCase() === filterClean ||
        model.name.toLowerCase().includes(filterClean);
    });

    if (filtered.length === 0) {
      trendGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: #64748b;">
        <i class="bi bi-car-front" style="font-size: 2.5rem; display:block; margin-bottom: 10px;"></i>
        Kendaraan tidak ditemukan untuk kategori ini.
      </div>`;
      return;
    }

    filtered.forEach((model, idx) => {
      const isFeatured = idx === 0 && filterClean === 'all';
      const isFav = wishlist.has(model.id);
      const totalDealers = model.dealers.length;

      const card = document.createElement('div');
      card.className = `vehicle-card ${isFeatured ? 'featured-card' : ''}`;
      card.innerHTML = `
        <div class="vehicle-img-wrap" data-id="${model.id}">
          <img src="${model.image}" alt="${model.name}" class="vehicle-img">
          <button class="wishlist-btn ${isFav ? 'active' : ''}" data-id="${model.id}" aria-label="Simpan ke Favorit">
            <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        </div>

        <div class="vehicle-head">
          <div class="vehicle-title-wrap">
            <h3 class="vehicle-title">${model.name}</h3>
          </div>
        </div>

        <div class="vehicle-specs-tags">
          <span class="spec-tag"><i class="bi bi-shop"></i> ${totalDealers} Dealer</span>
          <span class="spec-tag"><i class="bi bi-gear-wide-connected"></i> ${model.specs.transmission}</span>
          <span class="spec-tag"><i class="bi bi-people"></i> ${model.specs.seats}</span>
        </div>

        <div class="vehicle-bottom">
          <div class="vehicle-price">
            <span class="price-label">Mulai dari</span>
            <span class="price-amount">${model.priceRangeDisplay.split(' - ')[0]}</span>
          </div>
          <button class="book-btn" data-id="${model.id}">Detail</button>
        </div>
      `;

      // Wishlist toggle
      const wishlistBtn = card.querySelector('.wishlist-btn');
      wishlistBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(model.id, wishlistBtn);
      });

      // View details & book listeners
      card.querySelector('.vehicle-img-wrap').addEventListener('click', () => navigateToCarDetail(model.id));
      card.querySelector('.book-btn').addEventListener('click', () => navigateToCarDetail(model.id));

      trendGrid.appendChild(card);
    });
  }

  // Wishlist Logic
  function toggleWishlist(id, btnElement) {
    if (wishlist.has(id)) {
      wishlist.delete(id);
      btnElement.classList.remove('active');
      btnElement.querySelector('i').className = 'bi bi-heart';
      showToast('Model mobil dihapus dari favorit');
    } else {
      wishlist.add(id);
      btnElement.classList.add('active');
      btnElement.querySelector('i').className = 'bi bi-heart-fill';
      showToast('Model mobil ditambahkan ke favorit!');
    }
    localStorage.setItem('rrw_wishlist', JSON.stringify([...wishlist]));
  }

  // ==========================================================================
  // Render Verified Dealers Showcase Section (Directory Cards)
  // ==========================================================================
  const verifiedDealersDirectoryGrid = document.getElementById('verifiedDealersDirectoryGrid');
  const vDirPrevBtn = document.getElementById('vDirPrevBtn');
  const vDirNextBtn = document.getElementById('vDirNextBtn');

  function renderVerifiedDealersDirectory() {
    if (!verifiedDealersDirectoryGrid) return;
    verifiedDealersDirectoryGrid.innerHTML = '';

    // Filter verified dealers only from master dataset
    const verifiedDealersList = dealersMaster.filter(d => d.isVerified);

    if (verifiedDealersList.length === 0) {
      verifiedDealersDirectoryGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 30px; color: #64748b;">
          Belum ada dealer terverifikasi saat ini.
        </div>
      `;
      return;
    }

    verifiedDealersList.forEach((dealer) => {
      // Calculate how many unit offers exist for this dealer in carModels
      let totalUnits = 0;
      carModels.forEach(m => {
        if (m.dealers && Array.isArray(m.dealers)) {
          m.dealers.forEach(o => {
            const matches = o.dealerName.toLowerCase().includes(dealer.name.toLowerCase()) ||
              dealer.name.toLowerCase().includes(o.dealerName.toLowerCase()) ||
              (dealer.id === 'kcunk-motor' && o.dealerName.includes('Kcunk')) ||
              (dealer.id === 'mobil88-surabaya' && o.dealerName.includes('Mobil88')) ||
              (dealer.id === 'auto2000-official' && o.dealerName.includes('Auto2000')) ||
              (dealer.id === 'bintang-auto-surabaya' && o.dealerName.includes('Bintang')) ||
              (dealer.id === 'official-honda-dealer' && o.dealerName.includes('Honda')) ||
              (dealer.id === 'official-hyundai-motors' && o.dealerName.includes('Hyundai'));
            if (matches) totalUnits++;
          });
        }
      });

      const card = document.createElement('div');
      card.className = 'v-directory-card';
      card.innerHTML = `
        <div class="v-dir-banner">
          <img src="${dealer.bannerImage || 'assets/hero/Zooming_out_view_202608121356.jpeg'}" alt="${dealer.name}" class="v-dir-banner-img">
          <div class="v-dir-banner-overlay"></div>
        </div>

        <div class="v-dir-avatar-wrap">
          <i class="bi ${dealer.avatarIcon || 'bi-patch-check-fill'}"></i>
        </div>

        <div class="v-dir-card-body">
          <div class="v-dir-dealer-name">
            ${dealer.name} <i class="bi bi-patch-check-fill check-icon" title="Dealer Terverifikasi"></i>
          </div>

          <div class="v-dir-meta-row">
            <span class="v-dir-location"><i class="bi bi-geo-alt-fill"></i> ${dealer.location}</span>
          </div>

          <p class="v-dir-desc">${dealer.description}</p>

          <div class="v-dir-card-footer">
            <div class="v-dir-footer-left">
              <span class="v-dir-rating-pill">
                <i class="bi bi-star-fill"></i> ${dealer.rating.toFixed(1)} <span class="reviews">(${dealer.reviewsCount})</span>
              </span>
              <div class="v-dir-units">
                <i class="bi bi-car-front-fill"></i>
                <span><strong>${totalUnits > 0 ? totalUnits : '3+'} Unit</strong> Stok</span>
              </div>
            </div>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        navigateToDealerDetail(dealer.id);
      });

      verifiedDealersDirectoryGrid.appendChild(card);
    });

    if (typeof updateDirSliderState === 'function') {
      setTimeout(updateDirSliderState, 100);
    }
  }

  // Directory Slider Controls (Auto-Play & One-by-One Shifting)
  let dirAutoPlayTimer = null;
  const DIR_AUTO_INTERVAL = 3200; // Auto scroll every 3.2s

  function getOneDirCardScrollDistance() {
    if (!verifiedDealersDirectoryGrid) return 300;
    const firstCard = verifiedDealersDirectoryGrid.querySelector('.v-directory-card');
    if (firstCard) {
      const computedStyle = window.getComputedStyle(verifiedDealersDirectoryGrid);
      const gap = parseFloat(computedStyle.gap || computedStyle.gridGap) || 20;
      return firstCard.offsetWidth + gap;
    }
    return 300;
  }

  function updateDirSliderState() {
    if (!verifiedDealersDirectoryGrid || !vDirPrevBtn || !vDirNextBtn) return;
    const maxScrollLeft = verifiedDealersDirectoryGrid.scrollWidth - verifiedDealersDirectoryGrid.clientWidth;
    vDirPrevBtn.disabled = verifiedDealersDirectoryGrid.scrollLeft <= 5;
    vDirNextBtn.disabled = verifiedDealersDirectoryGrid.scrollLeft >= maxScrollLeft - 5;
  }

  function triggerDirCardShiftAnimation() {
    if (!verifiedDealersDirectoryGrid) return;
    const cards = verifiedDealersDirectoryGrid.querySelectorAll('.v-directory-card');
    cards.forEach(card => card.classList.add('card-shifting-effect'));
    setTimeout(() => {
      cards.forEach(card => card.classList.remove('card-shifting-effect'));
    }, 320);
  }

  function scrollDirNextOneCard() {
    if (!verifiedDealersDirectoryGrid) return;
    const cardStep = getOneDirCardScrollDistance();
    const maxScrollLeft = verifiedDealersDirectoryGrid.scrollWidth - verifiedDealersDirectoryGrid.clientWidth;

    // Loop back to start if reached end
    if (verifiedDealersDirectoryGrid.scrollLeft >= maxScrollLeft - 8) {
      verifiedDealersDirectoryGrid.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      verifiedDealersDirectoryGrid.scrollBy({ left: cardStep, behavior: 'smooth' });
    }
    triggerDirCardShiftAnimation();
    setTimeout(updateDirSliderState, 350);
  }

  function scrollDirPrevOneCard() {
    if (!verifiedDealersDirectoryGrid) return;
    const cardStep = getOneDirCardScrollDistance();
    const maxScrollLeft = verifiedDealersDirectoryGrid.scrollWidth - verifiedDealersDirectoryGrid.clientWidth;

    if (verifiedDealersDirectoryGrid.scrollLeft <= 8) {
      verifiedDealersDirectoryGrid.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
    } else {
      verifiedDealersDirectoryGrid.scrollBy({ left: -cardStep, behavior: 'smooth' });
    }
    triggerDirCardShiftAnimation();
    setTimeout(updateDirSliderState, 350);
  }

  function startDirAutoPlay() {
    stopDirAutoPlay();
    dirAutoPlayTimer = setInterval(scrollDirNextOneCard, DIR_AUTO_INTERVAL);
  }

  function stopDirAutoPlay() {
    if (dirAutoPlayTimer) {
      clearInterval(dirAutoPlayTimer);
      dirAutoPlayTimer = null;
    }
  }

  function resetDirAutoPlayTimer() {
    stopDirAutoPlay();
    startDirAutoPlay();
  }

  if (vDirNextBtn && verifiedDealersDirectoryGrid) {
    vDirNextBtn.addEventListener('click', () => {
      scrollDirNextOneCard();
      resetDirAutoPlayTimer();
    });
  }

  if (vDirPrevBtn && verifiedDealersDirectoryGrid) {
    vDirPrevBtn.addEventListener('click', () => {
      scrollDirPrevOneCard();
      resetDirAutoPlayTimer();
    });
  }

  if (verifiedDealersDirectoryGrid) {
    verifiedDealersDirectoryGrid.addEventListener('scroll', updateDirSliderState, { passive: true });

    // Pause auto-scroll on hover/touch so reading/clicking cards is easy
    const sliderWrap = verifiedDealersDirectoryGrid.closest('.verified-directory-card-wrapper') || verifiedDealersDirectoryGrid;
    sliderWrap.addEventListener('mouseenter', stopDirAutoPlay);
    sliderWrap.addEventListener('mouseleave', startDirAutoPlay);
    sliderWrap.addEventListener('touchstart', stopDirAutoPlay, { passive: true });
    sliderWrap.addEventListener('touchend', startDirAutoPlay, { passive: true });

    updateDirSliderState();
    startDirAutoPlay();
  }

  // ==========================================================================
  // Render Verified Dealer Cars Section
  // ==========================================================================
  const verifiedDealerCarsGrid = document.getElementById('verifiedDealerCarsGrid');
  const verifiedDealerTabs = document.getElementById('verifiedDealerTabs');

  function renderVerifiedDealerCars(dealerFilterId = 'all') {
    if (!verifiedDealerCarsGrid) return;
    verifiedDealerCarsGrid.innerHTML = '';

    // Collect all dealer offers across all models
    const allDealerOffers = [];

    carModels.forEach(model => {
      if (!model.dealers || !Array.isArray(model.dealers)) return;

      model.dealers.forEach(offer => {
        // Match offer to master dealer
        const masterDealer = dealersMaster.find(d =>
          d.name.toLowerCase() === offer.dealerName.toLowerCase() ||
          d.id.includes(offer.dealerName.toLowerCase().replace(/\s+/g, '-')) ||
          (d.id === 'kcunk-motor' && offer.dealerName.includes('Kcunk')) ||
          (d.id === 'mobil88-surabaya' && offer.dealerName.includes('Mobil88')) ||
          (d.id === 'auto2000-official' && offer.dealerName.includes('Auto2000')) ||
          (d.id === 'garis-depan-mobil' && offer.dealerName.includes('Garis Depan')) ||
          (d.id === 'bintang-auto-surabaya' && offer.dealerName.includes('Bintang')) ||
          (d.id === 'garasi-bekas-tulungagung' && offer.dealerName.includes('Tulungagung')) ||
          (d.id === 'official-honda-dealer' && offer.dealerName.includes('Honda')) ||
          (d.id === 'official-hyundai-motors' && offer.dealerName.includes('Hyundai'))
        );

        allDealerOffers.push({
          modelId: model.id,
          modelName: model.name,
          brand: model.brand,
          bodyType: model.bodyType,
          image: model.image,
          specs: model.specs,
          offer: offer,
          masterDealer: masterDealer || {
            id: offer.dealerName.toLowerCase().replace(/\s+/g, '-'),
            name: offer.dealerName,
            location: offer.location,
            rating: offer.rating || 4.8,
            isVerified: true,
            avatarIcon: 'bi-shop',
            whatsappNumber: offer.whatsappNumber
          }
        });
      });
    });

    // Filter offers to only verified dealers
    const verifiedOffersOnly = allDealerOffers.filter(item => item.masterDealer.isVerified || item.offer.isVerified);

    // Pick 1 featured car per verified dealer
    const uniqueDealerFeaturedOffers = [];
    const seenDealers = new Set();

    verifiedOffersOnly.forEach(item => {
      const dealerId = item.masterDealer.id;
      if (!seenDealers.has(dealerId)) {
        seenDealers.add(dealerId);
        uniqueDealerFeaturedOffers.push(item);
      }
    });

    // Filter by dealerFilterId if specified
    const filteredOffers = uniqueDealerFeaturedOffers.filter(item => {
      if (dealerFilterId === 'all') return true;
      const targetId = item.masterDealer.id.toLowerCase();
      const filterClean = dealerFilterId.toLowerCase();
      return targetId === filterClean || targetId.includes(filterClean) || filterClean.includes(targetId);
    });

    if (filteredOffers.length === 0) {
      verifiedDealerCarsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 40px; color: #64748b;">
          <i class="bi bi-patch-check" style="font-size: 2.5rem; display:block; margin-bottom: 10px; color: #94a3b8;"></i>
          Belum ada unit mobil pilihan untuk dealer ini saat ini.
        </div>
      `;
      return;
    }

    const verifiedCarAssets = [
      'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_55 PM.png',
      'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_59 PM.png',
      'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_02 PM.png',
      'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_03 PM.png',
      'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_05 PM.png'
    ];

    filteredOffers.forEach((item, index) => {
      const isNew = item.offer.condition.toLowerCase().includes('baru');
      const isFav = wishlist.has(item.modelId);
      const cardImgSrc = verifiedCarAssets[index % verifiedCarAssets.length];

      const card = document.createElement('div');
      card.className = 'verified-car-card';
      card.innerHTML = `
        <!-- Full-bleed car image -->
        <div class="v-card-media">
          <img src="${cardImgSrc}" alt="${item.modelName}" class="v-card-img">
        </div>

        <!-- Top bar: dealer info (visible by default, hides on hover) -->
        <div class="v-card-dealer-bar">
          <div class="v-dealer-meta" data-dealer-id="${item.masterDealer.id}">
            <div class="v-dealer-avatar">
              <i class="bi ${item.masterDealer.avatarIcon || 'bi-patch-check-fill'}"></i>
            </div>
            <div class="v-dealer-name-wrap">
              <span class="v-dealer-name">
                ${item.masterDealer.name} <i class="bi bi-patch-check-fill check-icon" title="Dealer Terverifikasi"></i>
              </span>
              <span class="v-dealer-loc"><i class="bi bi-geo-alt"></i> ${item.masterDealer.location || item.offer.location}</span>
            </div>
          </div>
        </div>

        <!-- Wishlist button (always visible) -->
        <button class="v-wishlist-btn ${isFav ? 'active' : ''}" data-id="${item.modelId}" aria-label="Simpan Favorit">
          <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>

        <!-- Detail overlay: slides up on hover / .active -->
        <div class="v-card-overlay">
          <div>
            <h3 class="v-car-title">${item.modelName}</h3>
            <div class="v-overlay-dealer">
              <i class="bi bi-patch-check-fill"></i>
              ${item.masterDealer.name} &bull; ${item.masterDealer.location || item.offer.location}
            </div>
          </div>
          <div class="v-specs-list">
            <span class="v-spec-pill"><i class="bi bi-speedometer2"></i> ${item.offer.mileageKM}</span>
            <span class="v-spec-pill"><i class="bi bi-gear-wide-connected"></i> ${item.specs.transmission.split(' ')[0]}</span>
            <span class="v-spec-pill"><i class="bi bi-fuel-pump"></i> ${item.specs.fuel.split(' ')[0]}</span>
          </div>
          <div class="v-card-footer">
            <div class="v-price-wrap">
              <span class="v-price-label">Harga Dealer</span>
              <span class="v-price-val">${item.offer.priceDisplay}</span>
            </div>
            <div class="v-card-actions">
              <button class="v-btn-detail" data-model-id="${item.modelId}">Detail</button>
            </div>
          </div>
        </div>
      `;

      // Wishlist toggle
      const wishlistBtn = card.querySelector('.v-wishlist-btn');
      if (wishlistBtn) {
        wishlistBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleWishlist(item.modelId, wishlistBtn);
        });
      }

      // Dealer meta click
      const dealerMeta = card.querySelector('.v-dealer-meta');
      if (dealerMeta) {
        dealerMeta.addEventListener('click', (e) => {
          e.stopPropagation();
          navigateToDealerDetail(item.masterDealer.id);
        });
      }

      // Click on card body â†’ navigate to car detail (or toggle active on touch)
      card.addEventListener('click', (e) => {
        // Don't handle if clicking buttons/links inside overlay
        if (e.target.closest('.v-btn-detail') || e.target.closest('.v-wishlist-btn') || e.target.closest('.v-dealer-meta')) return;

        // On touch devices: first tap shows overlay, second tap navigates
        if (card.classList.contains('active')) {
          navigateToCarDetail(item.modelId);
        } else {
          // Remove active from all other cards
          document.querySelectorAll('.verified-car-card.active').forEach(c => c.classList.remove('active'));
          card.classList.add('active');
        }
      });

      card.querySelector('.v-btn-detail').addEventListener('click', (e) => {
        e.stopPropagation();
        navigateToCarDetail(item.modelId);
      });

      verifiedDealerCarsGrid.appendChild(card);
    });

    // Close active card when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.verified-car-card')) {
        document.querySelectorAll('.verified-car-card.active').forEach(c => c.classList.remove('active'));
      }
    }, { once: false });

    if (typeof updateSliderButtonsState === 'function') {
      setTimeout(updateSliderButtonsState, 100);
    }
  }

  // Dealer Tabs Event Handler
  if (verifiedDealerTabs) {
    verifiedDealerTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.v-dealer-tab');
      if (tab) {
        verifiedDealerTabs.querySelectorAll('.v-dealer-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const dealerId = tab.getAttribute('data-dealer-id');
        renderVerifiedDealerCars(dealerId);
      }
    });
  }

  // Verified Dealer Cars Slider Navigation (One-by-One Shifting)
  const vDealerPrevBtn = document.getElementById('vDealerPrevBtn');
  const vDealerNextBtn = document.getElementById('vDealerNextBtn');

  function updateSliderButtonsState() {
    if (!verifiedDealerCarsGrid || !vDealerPrevBtn || !vDealerNextBtn) return;
    const maxScrollLeft = verifiedDealerCarsGrid.scrollWidth - verifiedDealerCarsGrid.clientWidth;
    vDealerPrevBtn.disabled = verifiedDealerCarsGrid.scrollLeft <= 5;
    vDealerNextBtn.disabled = verifiedDealerCarsGrid.scrollLeft >= maxScrollLeft - 5;
  }

  function getOneCarCardScrollDistance() {
    if (!verifiedDealerCarsGrid) return 320;
    const firstCard = verifiedDealerCarsGrid.querySelector('.verified-car-card');
    if (firstCard) {
      const computedStyle = window.getComputedStyle(verifiedDealerCarsGrid);
      const gap = parseFloat(computedStyle.gap || computedStyle.gridGap) || 20;
      return firstCard.offsetWidth + gap;
    }
    return 320;
  }

  if (vDealerNextBtn && verifiedDealerCarsGrid) {
    vDealerNextBtn.addEventListener('click', () => {
      const scrollDistance = getOneCarCardScrollDistance();
      verifiedDealerCarsGrid.scrollBy({ left: scrollDistance, behavior: 'smooth' });
      setTimeout(updateSliderButtonsState, 350);
    });
  }

  if (vDealerPrevBtn && verifiedDealerCarsGrid) {
    vDealerPrevBtn.addEventListener('click', () => {
      const scrollDistance = getOneCarCardScrollDistance();
      verifiedDealerCarsGrid.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
      setTimeout(updateSliderButtonsState, 350);
    });
  }

  if (verifiedDealerCarsGrid) {
    verifiedDealerCarsGrid.addEventListener('scroll', updateSliderButtonsState, { passive: true });
    // Initialize button states on render
    updateSliderButtonsState();
  }


  // Filter Pills Event Handler
  if (categoryFilter) {
    categoryFilter.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-pill')) {
        document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.getAttribute('data-filter');
        renderCarModels(currentFilter);
      }
    });
  }

  // Category & Brand Clicks
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const brand = card.getAttribute('data-brand');
      renderCarModels(brand);
      const catalogSection = document.getElementById('katalog-model');
      if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
      showToast(`Menampilkan unit ${brand}`);
    });
  });

  document.querySelectorAll('.brand-item').forEach(item => {
    item.addEventListener('click', () => {
      const dealerAttr = item.getAttribute('data-dealer');
      const brandAttr = item.getAttribute('data-brand');

      if (dealerAttr) {
        const targetDealer = dealersMaster.find(d =>
          d.name.toLowerCase() === dealerAttr.toLowerCase() ||
          d.id.includes(dealerAttr.toLowerCase())
        );
        if (targetDealer) {
          navigateToDealerDetail(targetDealer.id);
          return;
        }
      }

      if (brandAttr) {
        renderCarModels(brandAttr);
        const catalogSection = document.getElementById('katalog-model');
        if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
        showToast(`Menampilkan unit ${brandAttr}`);
      }
    });
  });

  document.querySelectorAll('.brand-marquee-item').forEach(item => {
    item.addEventListener('click', () => {
      const brand = item.getAttribute('data-brand');
      renderCarModels(brand);
      const catalogSection = document.getElementById('katalog-model');
      if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
      showToast(`Menampilkan unit ${brand}`);
    });
  });

  // ==========================================================================
  // Live Search Input with Categorized Dropdown & Dedicated Search Navigation
  // ==========================================================================
  if (searchInput && searchDropdown) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = searchInput.value.trim();
        searchDropdown.classList.remove('show');
        if (query) {
          window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        } else {
          window.location.href = `search.html`;
        }
      }
    });

    searchInput.addEventListener('input', (e) => {
      const rawQuery = e.target.value.trim();
      const query = rawQuery.toLowerCase();

      if (query.length === 0) {
        searchDropdown.classList.remove('show');
        return;
      }

      const matchModels = carModels.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.brand.toLowerCase().includes(query) ||
        m.bodyType.toLowerCase().includes(query)
      );

      const matchDealers = dealersMaster.filter(d =>
        d.name.toLowerCase().includes(query) ||
        d.location.toLowerCase().includes(query) ||
        d.id.toLowerCase().includes(query)
      );

      let html = '';

      if (matchModels.length > 0) {
        html += `
          <div class="search-category-group">
            <div class="search-category-header"><i class="bi bi-car-front-fill me-1"></i> Model Mobil</div>
            ${matchModels.slice(0, 3).map(m => `
              <div class="search-item" data-type="model" data-id="${m.id}">
                <img src="${m.image}" alt="${m.name}">
                <div class="search-item-info">
                  <h5>${m.name}</h5>
                  <span>${m.brand} â€¢ ${m.bodyType} â€¢ Mulai ${m.priceRangeDisplay.split(' - ')[0]}</span>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }

      if (matchDealers.length > 0) {
        html += `
          <div class="search-category-group">
            <div class="search-category-header"><i class="bi bi-shop me-1"></i> Dealer Penjual</div>
            ${matchDealers.slice(0, 3).map(d => {
              const totalUnits = carModels.reduce((acc, m) => {
                return acc + m.dealers.filter(u => (u.dealerName.toLowerCase() === d.name.toLowerCase() || (u.dealerId && u.dealerId.includes(d.id)))).length;
              }, 0);
              return `
                <div class="search-item search-item-dealer" data-type="dealer" data-id="${d.id}">
                  <div class="search-dealer-icon"><i class="bi ${d.avatarIcon}"></i></div>
                  <div class="search-item-info">
                    <h5>${d.name} <i class="bi bi-patch-check-fill text-success ms-1"></i></h5>
                    <span><i class="bi bi-geo-alt-fill text-accent me-1"></i>${d.location} â€¢ <i class="bi bi-star-fill text-warning me-1"></i>${d.rating} â€¢ ${totalUnits} Unit Stok</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      // See all results banner in dropdown
      html += `
        <div class="search-category-group" style="border-top: 1px solid #e2e8f0; margin-top: 6px; padding-top: 6px;">
          <div class="search-item search-see-all-item" data-type="search-page" style="color: #1B2E3C; font-weight: 600;">
            <i class="bi bi-arrow-right-circle-fill text-accent me-2"></i>
            <span>Lihat semua hasil untuk "<strong>${rawQuery.replace(/</g, '&lt;')}</strong>"</span>
          </div>
        </div>
      `;

      searchDropdown.innerHTML = html;
      searchDropdown.classList.add('show');

      searchDropdown.querySelectorAll('.search-item').forEach(item => {
        item.addEventListener('click', () => {
          const type = item.getAttribute('data-type');
          const itemId = item.getAttribute('data-id');
          searchDropdown.classList.remove('show');

          if (type === 'model') {
            navigateToCarDetail(itemId);
          } else if (type === 'dealer') {
            navigateToDealerDetail(itemId);
          } else if (type === 'search-page') {
            window.location.href = `search.html?q=${encodeURIComponent(rawQuery)}`;
          }
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.classList.remove('show');
      }
    });
  }

  // ==========================================================================
  // Car Model Detail View (Dedicated Full Page: detail.html)
  // ==========================================================================
  const detailPageContainer = document.getElementById('detailPageContainer');
  const crumbModelName = document.getElementById('crumbModelName');
  const recommendedGrid = document.getElementById('recommendedGrid');

  if (detailPageContainer) {
    initDetailPage();
  }

  function initDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const modelId = urlParams.get('id') || 'honda-hrv';
    const model = carModels.find(m => m.id === modelId) || carModels[0];

    if (crumbModelName) crumbModelName.textContent = `${model.brand} ${model.name}`;
    document.title = `${model.name} - Detail & Perbandingan Dealer | Garazi`;

    const isFav = wishlist.has(model.id);
    const primaryDealer = model.dealers[0] || {
      dealerName: 'Dealer Terverifikasi',
      location: 'Indonesia',
      rating: 4.9,
      unitYear: 2022,
      mileageKM: '20.000 KM',
      whatsappNumber: '6281234567890'
    };

    // Helper function to get dealer photo array
    function getDealerPhotoArray(m, d, idx) {
      if (d && d.photos && d.photos.length >= 5) return d.photos;
      const studioPhotos = [
        "assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg",
        "assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg",
        "assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png",
        "assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg",
        "assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg"
      ];
      const photoVariations = [
        [
          m.image,
          studioPhotos[0],
          studioPhotos[1],
          studioPhotos[2],
          studioPhotos[3]
        ],
        [
          studioPhotos[3],
          studioPhotos[4],
          studioPhotos[0],
          studioPhotos[1],
          m.image
        ],
        [
          studioPhotos[4],
          studioPhotos[1],
          m.image,
          studioPhotos[2],
          studioPhotos[3]
        ]
      ];
      return photoVariations[idx % photoVariations.length];
    }

    const initialGalleryPhotos = getDealerPhotoArray(model, primaryDealer, 0);

    detailPageContainer.innerHTML = `
      <!-- 1. Bento Mosaic Gallery Grid (5 Photos) -->
      <div class="detail-bento-gallery" id="detailBentoGallery">
        <div class="gallery-main-item">
          <img src="${initialGalleryPhotos[0]}" alt="${model.name}" class="gallery-main-img">
          <div class="gallery-overlay-actions">
            <button class="gallery-pill-btn ${isFav ? 'active' : ''}" id="gallerySaveBtn">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i> Simpan
            </button>
            <button class="gallery-pill-btn" id="galleryShareBtn">
              <i class="bi bi-share"></i> Bagikan
            </button>
          </div>
        </div>

        <div class="gallery-sub-grid">
          <div class="gallery-sub-item">
            <img src="${initialGalleryPhotos[1]}" alt="${model.name} Aspect 2" class="gallery-sub-img">
          </div>
          <div class="gallery-sub-item">
            <img src="${initialGalleryPhotos[2]}" alt="${model.name} Aspect 3" class="gallery-sub-img">
          </div>
          <div class="gallery-sub-item">
            <img src="${initialGalleryPhotos[3]}" alt="${model.name} Aspect 4" class="gallery-sub-img">
          </div>
          <div class="gallery-sub-item">
            <img src="${initialGalleryPhotos[4]}" alt="${model.name} Aspect 5" class="gallery-sub-img">
            <span class="gallery-photos-badge"><i class="bi bi-camera"></i> 5 Foto</span>
          </div>
        </div>
      </div>

      <!-- 2. Dealer Selector Pills & Perbandingan Detail Bar with Expandable Drawer -->
      <div class="dealer-selector-above-title-wrap">
        <div class="dealer-selector-above-title" id="dealerSelectorBar">
          <div class="dealer-selector-left-group">
            <span class="dealer-selector-label"><i class="bi bi-shop text-accent"></i> Pilih Dealer:</span>
            <div class="dealer-pills-list">
              ${model.dealers.map((dealer, idx) => `
                <button type="button" class="dealer-select-pill ${idx === 0 ? 'active' : ''}" data-dealer-idx="${idx}">
                  <i class="bi bi-patch-check-fill text-success"></i> ${dealer.dealerName}
                </button>
              `).join('')}
            </div>
          </div>

          <button type="button" class="btn-compare-dealers" id="btnToggleDealerComparison">
            <i class="bi bi-bar-chart-line-fill me-1"></i> Perbandingan Detail <i class="bi bi-chevron-down ms-1 drawer-chevron"></i>
          </button>
        </div>

        <!-- Downward Expandable Drawer Panel (Directly Below Bar) -->
        <div class="dealer-comparison-drawer" id="comparisonDrawerPanel">
          <div class="drawer-inner-content">
            <div class="drawer-header-title">
              <h4 class="drawer-heading-text"><i class="bi bi-arrow-left-right text-accent me-2"></i> Perbandingan Lengkap Dealer Penjual (${model.name})</h4>
              <button type="button" class="btn-close-drawer" id="btnCloseComparisonDrawer">
                Tutup <i class="bi bi-x-lg ms-1"></i>
              </button>
            </div>

            <div class="comparison-table-scroll-wrapper">
              <table class="dealer-comparison-table-custom">
                <thead>
                  <tr>
                    <th>Dealer & Lokasi</th>
                    <th>Tahun</th>
                    <th>Jarak Tempuh</th>
                    <th>Kondisi & Catatan</th>
                    <th>Harga Unit</th>
                  </tr>
                </thead>
                <tbody>
                  ${model.dealers.map(dealer => `
                    <tr>
                      <td>
                        <div class="td-dealer-info">
                          <strong>${dealer.dealerName}</strong>
                          <small><i class="bi bi-geo-alt-fill text-accent me-1"></i>${dealer.location}</small>
                        </div>
                      </td>
                      <td><span class="badge-year-tag">${dealer.unitYear}</span></td>
                      <td><strong>${dealer.mileageKM}</strong></td>
                      <td>
                        <div class="td-condition-info">
                          <span class="badge-cond">${dealer.condition}</span>
                          <small class="warranty-sub"><i class="bi bi-shield-check text-success me-1"></i>${dealer.warrantyNotes}</small>
                        </div>
                      </td>
                      <td>
                        <div class="td-price-cell">
                          <span class="dealer-row-price">${dealer.priceDisplay}</span>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Header Info Bar (Title + Location + Price) -->
      <div class="detail-title-price-bar">
        <div class="detail-header-left">
          <h1 class="detail-model-heading">${model.name}</h1>
          <div class="detail-model-sub">
            <span id="detailLocationSpan"><i class="bi bi-geo-alt-fill text-accent"></i> ${primaryDealer.location}</span>
            <span>â€¢</span>
            <span><i class="bi bi-shop"></i> ${model.dealers.length} Dealer Menjual Unit Ini</span>
            <span>â€¢</span>
            <span class="badge-verified-gold"><i class="bi bi-shield-check"></i> Dealer Terverifikasi</span>
          </div>
        </div>

        <div class="detail-price-box-right">
          <span class="price-title" id="priceTitleLabel">Harga Dealer ${primaryDealer.dealerName}</span>
          <div class="price-val" id="detailPriceVal">${primaryDealer.priceDisplay}</div>
        </div>
      </div>

      <!-- 4. Two-Column Layout (Ikhtisar Singkat Left 70% + Daftar Dealer Penjual Right 30%) -->
      <div class="detail-two-col-layout">

        <!-- Left Column: Ikhtisar Singkat & Detail Spesifikasi -->
        <div class="detail-left-col detail-overview-panel" id="leftOverviewContainer">
          
          <!-- Clean Quick Overview Strip -->
          <div class="quick-overview-strip">
            <div class="quick-overview-item">
              <span class="val" id="quickSpecYear">${primaryDealer.unitYear}</span>
              <span class="lbl">Tahun Unit</span>
            </div>
            <div class="quick-overview-item">
              <span class="val" id="quickSpecMileage">${primaryDealer.mileageKM}</span>
              <span class="lbl">Jarak Tempuh</span>
            </div>
            <div class="quick-overview-item">
              <span class="val">${model.specs.engine.split(' ')[0]} ${model.specs.engine.split(' ')[1] || ''}</span>
              <span class="lbl">Tipe Mesin</span>
            </div>
            <div class="quick-overview-item">
              <span class="val">${model.specs.transmission.split(' ')[0]}</span>
              <span class="lbl">Transmisi</span>
            </div>
            <div class="quick-overview-item">
              <span class="val">${model.specs.fuel.split(' ')[0]}</span>
              <span class="lbl">Bahan Bakar</span>
            </div>
          </div>

          <!-- Standard Specs Pane -->
          <div id="specsStandardPane">
            
            <!-- About This Car Description Section -->
            <div class="car-about-section">
              <h3 class="section-subheading">Tentang Mobil Ini</h3>
              <div class="car-about-text-wrap">
                ${(model.description || 'Unit kendaraan ini dalam kondisi prima dan siap pakai dengan riwayat perawatan berkala.').split('\n\n').map(p => `<p class="car-about-text">${p}</p>`).join('')}
              </div>
            </div>

            <!-- Condition & Notes Section (Formatted as Table Directly Above Spesifikasi Detail Mobil) -->
            <div class="car-condition-section">
              <h3 class="section-subheading">Kondisi & Catatan Kendaraan</h3>
              
              <div class="car-details-table">
                <div class="detail-row">
                  <span class="detail-label">Kondisi Unit</span>
                  <span class="detail-value" id="detailConditionVal">${primaryDealer.condition}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Catatan & Garansi Dealer</span>
                  <span class="detail-value" id="detailWarrantyVal">${primaryDealer.warrantyNotes}</span>
                </div>
              </div>
            </div>

            <!-- Car Details Table Section -->
            <div class="car-details-section">
              <h3 class="section-subheading">Spesifikasi Detail Mobil</h3>
              
              <div class="car-details-table">
                <div class="detail-row">
                  <span class="detail-label">Merek & Model</span>
                  <span class="detail-value">${model.brand} ${model.name}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Tahun Kendaraan</span>
                  <span class="detail-value" id="detailSpecYearVal">${primaryDealer.unitYear}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Jarak Tempuh (KM)</span>
                  <span class="detail-value" id="detailSpecMileageVal">${primaryDealer.mileageKM}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Mesin & Performa</span>
                  <span class="detail-value">${model.specs.engine} (${model.specs.power})</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Transmisi</span>
                  <span class="detail-value">${model.specs.transmission}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Bahan Bakar & Efisiensi</span>
                  <span class="detail-value">${model.specs.fuel} â€¢ ${model.specs.consumption}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Kapasitas Tempat Duduk</span>
                  <span class="detail-value">${model.specs.seats}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Sistem Keselamatan</span>
                  <span class="detail-value">${model.specs.safety}</span>
                </div>
              </div>
            </div>

            <!-- Fitur Mobil Section (Horizontal Scroll 9:16 Image Cards Below Spesifikasi Detail Mobil) -->
            <div class="car-features-section">
              <div class="features-section-header">
                <h3 class="section-subheading">Fitur Mobil</h3>
                <span class="features-hint"><i class="bi bi-arrow-right-circle"></i> Geser untuk lihat lebih banyak</span>
              </div>
              <div class="features-scroll-row">
                ${(model.features || []).map(feature => `
                  <article class="feature-card-vertical">
                    <div class="feature-card-media">
                      <img src="${feature.image || model.image}" alt="${feature.name}" loading="lazy" onerror="this.onerror=null;this.src='${model.image}'">
                      <span class="feature-card-badge"><i class="bi ${feature.icon || 'bi-stars'}"></i></span>
                    </div>
                    <div class="feature-card-overlay">
                      <h4 class="feature-card-title">${feature.name}</h4>
                    </div>
                  </article>
                `).join('')}
              </div>
            </div>

            <!-- For Sale By Dealer Section (Below Spesifikasi Detail Mobil) -->
            <div class="for-sale-by-section">
              <div class="for-sale-card">
                <div class="for-sale-item">
                  <div class="for-sale-dealer-head">
                    <strong class="for-sale-dealer-title" id="forSaleDealerName">${primaryDealer.dealerName}</strong>
                    <a href="dealer-detail.html?id=${primaryDealer.masterId || 'kcunk-motor'}" class="for-sale-listings-link" id="forSaleDealerLink">
                      <i class="bi bi-box-arrow-up-right me-1"></i> <span id="forSaleListingsCount">4 Unit Dijual</span>
                    </a>
                  </div>
                </div>

                <div class="for-sale-item">
                  <span class="for-sale-label">Terdaftar di Garazi Sejak</span>
                  <strong class="for-sale-value" id="forSaleRegistered">2022</strong>
                </div>

                <div class="for-sale-item">
                  <span class="for-sale-label">Alamat / Lokasi Showroom</span>
                  <strong class="for-sale-value" id="forSaleAddress">${primaryDealer.location}</strong>
                </div>

                <div class="for-sale-item">
                  <span class="for-sale-label">Nomor Telepon Dealer</span>
                  <a href="https://wa.me/${primaryDealer.whatsappNumber}" target="_blank" class="for-sale-phone-link" id="forSalePhoneLink">
                    <i class="bi bi-whatsapp me-1 text-success"></i> Tampilkan Nomor Telepon (+62 ${primaryDealer.whatsappNumber ? primaryDealer.whatsappNumber.slice(2) : '812-3456-7890'})
                  </a>
                </div>

                <div class="for-sale-item">
                  <span class="for-sale-label">Referensi Listing Unit</span>
                  <strong class="for-sale-value" id="forSaleRefCode">GRZ-${model.id.toUpperCase().slice(0, 8)}-01</strong>
                </div>

                <div class="for-sale-item for-sale-footer-row">
                  <div>
                    <span class="for-sale-label">Tanggal Didaftarkan</span>
                    <strong class="for-sale-value" id="forSaleListedDate">10 Agustus 2026</strong>
                  </div>

                  <button type="button" class="btn-report-listing" id="btnReportListing">
                    <i class="bi bi-exclamation-circle me-1"></i> Laporkan Listing
                  </button>
                </div>
              </div>
            </div>

            <!-- Dealer Overall Reviews Section (Below Spesifikasi Detail Mobil) -->
            <div class="car-reviews-section">
              <h3 class="section-subheading">Ulasan & Rating Dealer Penjual</h3>
              
              <!-- Review Summary Box -->
              <div class="reviews-summary-card">
                <div class="review-score-box">
                  <div class="big-score">4.9</div>
                  <div class="score-stars">
                    <i class="bi bi-star-fill text-warning"></i>
                    <i class="bi bi-star-fill text-warning"></i>
                    <i class="bi bi-star-fill text-warning"></i>
                    <i class="bi bi-star-fill text-warning"></i>
                    <i class="bi bi-star-fill text-warning"></i>
                  </div>
                  <span class="score-count">Berdasarkan 48 ulasan pembeli terverifikasi</span>
                </div>

                <div class="review-bars-breakdown">
                  <div class="bar-row">
                    <span class="bar-lbl">5 Bintang</span>
                    <div class="bar-track"><div class="bar-fill" style="width: 92%;"></div></div>
                    <span class="bar-percent">92%</span>
                  </div>
                  <div class="bar-row">
                    <span class="bar-lbl">4 Bintang</span>
                    <div class="bar-track"><div class="bar-fill" style="width: 6%;"></div></div>
                    <span class="bar-percent">6%</span>
                  </div>
                  <div class="bar-row">
                    <span class="bar-lbl">3 Bintang</span>
                    <div class="bar-track"><div class="bar-fill" style="width: 2%;"></div></div>
                    <span class="bar-percent">2%</span>
                  </div>
                </div>
              </div>

              <!-- List Ulasan Pelanggan Dealer -->
              <div class="reviews-list-container">
                <div class="review-user-card">
                  <div class="review-card-header">
                    <div class="user-avatar-initials">BS</div>
                    <div class="user-meta-info">
                      <h4 class="user-name">Bambang S.</h4>
                      <span class="review-dealer-ref">Transaksi via <strong>${primaryDealer.dealerName}</strong> â€¢ Unit ${model.name}</span>
                    </div>
                    <div class="review-date-badge">10 Agt 2026</div>
                  </div>
                  <div class="review-rating-stars">
                    <div class="stars-gold-list">
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                    </div>
                    <span class="review-headline-title">Sangat Memuaskan & Transparan!</span>
                  </div>
                  <p class="review-body-text">
                    Proses pembelian unit di dealer ini sangat cepat dan tanpa kendala. Kondisi mobil 100% presisi sesuai foto katalog, dokumen BPKB & STNK lengkap dan bisa langsung balik nama. Sales dealer sangat membantu hingga pengiriman unit sampai ke rumah.
                  </p>
                  <div class="review-footer-action">
                    <span class="helpful-btn"><i class="bi bi-hand-thumbs-up me-1"></i> Membantu (18)</span>
                    <span class="review-tag-pill">Pelayanan Cepat</span>
                    <span class="review-tag-pill">Kondisi Istimewa</span>
                  </div>
                </div>

                <div class="review-user-card">
                  <div class="review-card-header">
                    <div class="user-avatar-initials bg-purple">HK</div>
                    <div class="user-meta-info">
                      <h4 class="user-name">Hendra K.</h4>
                      <span class="review-dealer-ref">Transaksi via <strong>${model.dealers[1] ? model.dealers[1].dealerName : primaryDealer.dealerName}</strong> â€¢ Unit ${model.name}</span>
                    </div>
                    <div class="review-date-badge">4 Agt 2026</div>
                  </div>
                  <div class="review-rating-stars">
                    <div class="stars-gold-list">
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                    </div>
                    <span class="review-headline-title">Rekomendasi Dealer Resmi Terbaik</span>
                  </div>
                  <p class="review-body-text">
                    Respon dealer cepat melalui WhatsApp Garazi. Bebas banjir & tabrakan sudah dicek independen, garansi mesin berjalan sesuai janji. Nego harga juga sangat ramah. Garazi sangat memudahkan cari mobil berkualitas!
                  </p>
                  <div class="review-footer-action">
                    <span class="helpful-btn"><i class="bi bi-hand-thumbs-up me-1"></i> Membantu (12)</span>
                    <span class="review-tag-pill">Recomended Dealer</span>
                    <span class="review-tag-pill">Transparan</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        <!-- Right Column: Panel Kontak Dealer (30%) -->
        <div class="detail-right-col detail-dealers-panel">
          <!-- Contact Inquiry Agent Panel -->
          <div class="dealer-inquiry-panel">
            <div class="inquiry-agent-header">
              <div class="agent-avatar-circle">
                <i class="bi bi-person-fill"></i>
              </div>
              <div class="agent-profile-meta">
                <h4 class="agent-name" id="inquiryAgentName">${primaryDealer.dealerName}</h4>
                <span class="agent-subtitle">Dealer Terverifikasi Garazi</span>
                <a href="https://wa.me/${primaryDealer.whatsappNumber}" target="_blank" class="agent-call-link" id="inquiryAgentCallLink">
                  <i class="bi bi-telephone-fill me-1"></i> Hubungi Dealer
                </a>
              </div>
            </div>

            <form class="inquiry-form-body" id="dealerInquiryForm">
              <div class="form-group-sm">
                <input type="text" class="inquiry-input-field" id="inquiryNameInput" placeholder="Nama Anda" required>
              </div>
              
              <div class="form-group-sm">
                <input type="email" class="inquiry-input-field" id="inquiryEmailInput" placeholder="Alamat email Anda" required>
              </div>

              <div class="form-group-sm phone-input-group">
                <div class="country-code-pill">
                  <span>ðŸ‡®ðŸ‡© +62</span>
                </div>
                <input type="tel" class="inquiry-input-field phone-field" id="inquiryPhoneInput" placeholder="Nomor WhatsApp" required>
              </div>

              <div class="form-group-sm">
                <textarea class="inquiry-textarea-field" id="inquiryMessageInput" rows="3" required>Saya tertarik dengan unit ${model.name} (${primaryDealer.unitYear}) seharga ${primaryDealer.priceDisplay}. Mohon informasi selengkapnya.</textarea>
              </div>

              <button type="submit" class="btn-send-inquiry">
                <i class="bi bi-send-fill me-1"></i> Kirim Pesan
              </button>

              <div class="inquiry-checkboxes">
                <label class="inquiry-checkbox-item">
                  <input type="checkbox" checked>
                  <span>Beritahu saya via email jika ada penawaran serupa</span>
                </label>
                <label class="inquiry-checkbox-item">
                  <input type="checkbox" checked required>
                  <span>Saya menyetujui <a href="#">Syarat & Ketentuan</a> serta <a href="#">Kebijakan Privasi Garazi</a></span>
                </label>
              </div>
            </form>
          </div>

        </div>

      </div>
    `;

    // Dealer selection & sync handler
    const updateSelectedDealerView = (idx) => {
      const selectedDealer = model.dealers[idx];
      if (!selectedDealer) return;

      const compactDealerItems = detailPageContainer.querySelectorAll('.compact-dealer-item');
      compactDealerItems.forEach((item, iIdx) => {
        item.classList.toggle('active', iIdx === idx);
      });

      const dealerPills = detailPageContainer.querySelectorAll('.dealer-select-pill');
      dealerPills.forEach((pill, pIdx) => {
        pill.classList.toggle('active', pIdx === idx);
      });

      const newPhotos = getDealerPhotoArray(model, selectedDealer, idx);

      const galleryMain = detailPageContainer.querySelector('.gallery-main-img');
      const gallerySubs = detailPageContainer.querySelectorAll('.gallery-sub-img');

      if (galleryMain && newPhotos[0]) {
        galleryMain.src = newPhotos[0];
      }

      gallerySubs.forEach((subImg, sIdx) => {
        if (newPhotos[sIdx + 1]) {
          subImg.src = newPhotos[sIdx + 1];
        }
      });

      const locSpan = detailPageContainer.querySelector('#detailLocationSpan');
      if (locSpan) locSpan.innerHTML = `<i class="bi bi-geo-alt-fill text-accent"></i> ${selectedDealer.location}`;

      const priceLabel = detailPageContainer.querySelector('#priceTitleLabel');
      if (priceLabel) priceLabel.textContent = `Harga Dealer ${selectedDealer.dealerName}`;

      const priceVal = detailPageContainer.querySelector('#detailPriceVal');
      if (priceVal) priceVal.textContent = selectedDealer.priceDisplay;

      const specYear = detailPageContainer.querySelector('#quickSpecYear');
      if (specYear) specYear.textContent = selectedDealer.unitYear;

      const detailSpecYearVal = detailPageContainer.querySelector('#detailSpecYearVal');
      if (detailSpecYearVal) detailSpecYearVal.textContent = selectedDealer.unitYear;

      const specMileage = detailPageContainer.querySelector('#quickSpecMileage');
      if (specMileage) specMileage.textContent = selectedDealer.mileageKM;

      const detailSpecMileageVal = detailPageContainer.querySelector('#detailSpecMileageVal');
      if (detailSpecMileageVal) detailSpecMileageVal.textContent = selectedDealer.mileageKM;

      const detailConditionVal = detailPageContainer.querySelector('#detailConditionVal');
      if (detailConditionVal) detailConditionVal.textContent = selectedDealer.condition;

      const detailWarrantyVal = detailPageContainer.querySelector('#detailWarrantyVal');
      if (detailWarrantyVal) detailWarrantyVal.textContent = selectedDealer.warrantyNotes;

      const inquiryAgentName = detailPageContainer.querySelector('#inquiryAgentName');
      if (inquiryAgentName) inquiryAgentName.textContent = selectedDealer.dealerName;

      const inquiryAgentCallLink = detailPageContainer.querySelector('#inquiryAgentCallLink');
      if (inquiryAgentCallLink) inquiryAgentCallLink.href = `https://wa.me/${selectedDealer.whatsappNumber}`;

      const inquiryMessageInput = detailPageContainer.querySelector('#inquiryMessageInput');
      if (inquiryMessageInput) {
        inquiryMessageInput.value = `Saya tertarik dengan unit ${model.name} (${selectedDealer.unitYear}) seharga ${selectedDealer.priceDisplay}. Mohon informasi selengkapnya.`;
      }

      // Update For Sale By Dealer section
      const masterDealer = dealersMaster.find(d =>
        d.name.toLowerCase() === selectedDealer.dealerName.toLowerCase() ||
        (selectedDealer.masterId && d.id === selectedDealer.masterId)
      ) || dealersMaster[0];

      const forSaleDealerName = detailPageContainer.querySelector('#forSaleDealerName');
      if (forSaleDealerName) forSaleDealerName.textContent = selectedDealer.dealerName;

      const forSaleDealerLink = detailPageContainer.querySelector('#forSaleDealerLink');
      if (forSaleDealerLink) {
        forSaleDealerLink.href = `dealer-detail.html?id=${masterDealer ? masterDealer.id : 'kcunk-motor'}`;
      }

      const forSaleListingsCount = detailPageContainer.querySelector('#forSaleListingsCount');
      if (forSaleListingsCount) {
        const dealerUnitsCount = carModels.reduce((acc, m) => {
          return acc + m.dealers.filter(u => u.dealerName.toLowerCase() === selectedDealer.dealerName.toLowerCase()).length;
        }, 0);
        forSaleListingsCount.textContent = `${dealerUnitsCount} Unit Dijual`;
      }

      const forSaleAddress = detailPageContainer.querySelector('#forSaleAddress');
      if (forSaleAddress) forSaleAddress.textContent = masterDealer ? masterDealer.address : selectedDealer.location;

      const forSalePhoneLink = detailPageContainer.querySelector('#forSalePhoneLink');
      if (forSalePhoneLink) {
        forSalePhoneLink.href = `https://wa.me/${selectedDealer.whatsappNumber}`;
        const phoneFormatted = selectedDealer.whatsappNumber ? `+62 ${selectedDealer.whatsappNumber.slice(2)}` : '0812-3456-7890';
        forSalePhoneLink.innerHTML = `<i class="bi bi-whatsapp me-1 text-success"></i> Tampilkan Nomor Telepon (${phoneFormatted})`;
      }

      const forSaleRefCode = detailPageContainer.querySelector('#forSaleRefCode');
      if (forSaleRefCode) forSaleRefCode.textContent = `GRZ-${model.id.toUpperCase().slice(0, 8)}-0${idx + 1}`;
    };

    // Dealer Pills click listener & selection update
    const dealerPills = detailPageContainer.querySelectorAll('.dealer-select-pill');
    dealerPills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(pill.getAttribute('data-dealer-idx'), 10);
        updateSelectedDealerView(idx);
        const selectedDealer = model.dealers[idx];
        if (selectedDealer) showToast(`Menampilkan penawaran dari ${selectedDealer.dealerName}`);
      });
    });

    const btnReportListing = detailPageContainer.querySelector('#btnReportListing');
    if (btnReportListing) {
      btnReportListing.addEventListener('click', () => {
        showToast('Laporan listing berhasil dikirimkan ke tim moderasi Garazi.');
      });
    }

    // Toggle Downward Expandable Dealer Comparison Drawer logic
    const btnToggleDealerComparison = detailPageContainer.querySelector('#btnToggleDealerComparison');
    const comparisonDrawerPanel = detailPageContainer.querySelector('#comparisonDrawerPanel');
    const btnCloseComparisonDrawer = detailPageContainer.querySelector('#btnCloseComparisonDrawer');

    const toggleComparisonDrawer = (forceClose = false) => {
      if (!comparisonDrawerPanel || !btnToggleDealerComparison) return;

      const isCurrentlyExpanded = forceClose ? true : comparisonDrawerPanel.classList.contains('expanded');

      if (!isCurrentlyExpanded) {
        comparisonDrawerPanel.style.display = 'block';
        comparisonDrawerPanel.classList.add('expanded');
        btnToggleDealerComparison.classList.add('active');
        btnToggleDealerComparison.innerHTML = '<i class="bi bi-chevron-up me-1"></i> Tutup Tabel <i class="bi bi-chevron-up ms-1 drawer-chevron"></i>';
        showToast('Menampilkan tabel perbandingan dealer di bawah bar.');
      } else {
        comparisonDrawerPanel.classList.remove('expanded');
        comparisonDrawerPanel.style.display = 'none';
        btnToggleDealerComparison.classList.remove('active');
        btnToggleDealerComparison.innerHTML = '<i class="bi bi-bar-chart-line-fill me-1"></i> Perbandingan Detail <i class="bi bi-chevron-down ms-1 drawer-chevron"></i>';
      }
    };

    if (btnToggleDealerComparison) {
      btnToggleDealerComparison.addEventListener('click', (e) => {
        e.preventDefault();
        toggleComparisonDrawer();
      });
    }

    if (btnCloseComparisonDrawer) {
      btnCloseComparisonDrawer.addEventListener('click', (e) => {
        e.preventDefault();
        toggleComparisonDrawer(true);
      });
    }

    // Dealer Inquiry Form submission
    const dealerInquiryForm = detailPageContainer.querySelector('#dealerInquiryForm');
    if (dealerInquiryForm) {
      dealerInquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const activePill = detailPageContainer.querySelector('.dealer-select-pill.active');
        const activeIdx = activePill ? parseInt(activePill.getAttribute('data-dealer-idx'), 10) : 0;
        const currentDealer = model.dealers[activeIdx] || primaryDealer;

        const name = detailPageContainer.querySelector('#inquiryNameInput').value;
        const phone = detailPageContainer.querySelector('#inquiryPhoneInput').value;
        const msg = detailPageContainer.querySelector('#inquiryMessageInput').value;

        const waText = encodeURIComponent(`Halo ${currentDealer.dealerName}, nama saya ${name} (${phone}). ${msg}`);
        window.open(`https://wa.me/${currentDealer.whatsappNumber}?text=${waText}`, '_blank');
        showToast('Pesan berhasil dikirim! Mengalihkan ke WhatsApp Dealer...');
      });
    }

    // Save button event listener
    const gallerySaveBtn = document.getElementById('gallerySaveBtn');
    if (gallerySaveBtn) {
      gallerySaveBtn.addEventListener('click', () => {
        toggleWishlist(model.id, gallerySaveBtn);
      });
    }

    // Share button event listener
    const galleryShareBtn = document.getElementById('galleryShareBtn');
    if (galleryShareBtn) {
      galleryShareBtn.addEventListener('click', () => {
        if (navigator.share) {
          navigator.share({
            title: model.name,
            text: `Lihat detail ${model.name} di Garazi!`,
            url: window.location.href
          }).catch(() => { });
        } else {
          navigator.clipboard.writeText(window.location.href);
          showToast('Link halaman berhasil disalin!');
        }
      });
    }

    // Sidebar Inquiry Form submission to WhatsApp
    const sidebarInquiryForm = document.getElementById('sidebarInquiryForm');
    if (sidebarInquiryForm) {
      sidebarInquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inquiryName').value;
        const phone = document.getElementById('inquiryPhone').value;
        const msg = document.getElementById('inquiryMsg').value;

        const text = encodeURIComponent(`Halo ${primaryDealer.dealerName}, nama saya ${name} (${phone}). Pesan: ${msg} (Mengenai unit: ${model.name})`);
        window.open(`https://wa.me/${primaryDealer.whatsappNumber}?text=${text}`, '_blank');
        showToast('Mengalihkan ke WhatsApp Dealer...');
      });
    }

    // State for Tab 2 Comparison Table
    let currentComparisonViewMode = 'row'; // 'row' or 'matrix'
    let currentSortMode = 'price-asc';
    let isBestHighlightedMode = false;

    function renderComparisonTablePane() {
      const container = detailPageContainer.querySelector('#comparisonTableContentContainer');
      if (!container) return;

      // Copy & sort dealers list
      let dealersList = [...model.dealers];
      if (currentSortMode === 'price-asc') {
        dealersList.sort((a, b) => a.price - b.price);
      } else if (currentSortMode === 'year-desc') {
        dealersList.sort((a, b) => b.unitYear - a.unitYear);
      } else if (currentSortMode === 'km-asc') {
        dealersList.sort((a, b) => parseInt(a.mileageKM.replace(/\D/g, '')) - parseInt(b.mileageKM.replace(/\D/g, '')));
      } else if (currentSortMode === 'rating-desc') {
        dealersList.sort((a, b) => b.rating - a.rating);
      }

      const lowestPrice = Math.min(...dealersList.map(d => d.price));

      if (currentComparisonViewMode === 'row') {
        // Mode 1: Tabel Baris Ringkas (5 Columns)
        container.innerHTML = `
          <div class="comparison-table-wrapper">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Dealer & Lokasi</th>
                  <th>Tahun & KM</th>
                  <th>Kondisi & Garansi</th>
                  <th>Harga Dealer</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${dealersList.map(dealer => {
          const isLowest = dealer.price === lowestPrice;
          const showBest = isBestHighlightedMode && isLowest;
          return `
                    <tr style="${showBest ? 'background: rgba(16, 185, 129, 0.08);' : ''}">
                      <td>
                        <div class="dealer-cell-name">
                          <strong>${dealer.dealerName}</strong>
                          <span class="dealer-location-sub"><i class="bi bi-geo-alt-fill text-accent"></i> ${dealer.location}</span>
                        </div>
                      </td>
                      <td>
                        <div class="unit-spec-cell">
                          <span class="badge-year">${dealer.unitYear}</span>
                          <span class="unit-km">${dealer.mileageKM}</span>
                        </div>
                      </td>
                      <td>
                        <div class="condition-garansi-cell">
                          <span class="condition-pill">${dealer.condition}</span>
                          <small class="warranty-text"><i class="bi bi-shield-check text-success"></i> ${dealer.warrantyNotes}</small>
                        </div>
                      </td>
                      <td>
                        <strong class="price-cell">${dealer.priceDisplay}</strong>
                        ${showBest ? `<span class="badge-best-offer"><i class="bi bi-tag-fill"></i> Termurah</span>` : ''}
                      </td>
                      <td>
                        <a href="https://wa.me/${dealer.whatsappNumber}?text=${encodeURIComponent(`Halo ${dealer.dealerName}, saya berminat dengan unit ${model.name} (${dealer.unitYear}) seharga ${dealer.priceDisplay} di Garazi.`)}" 
                           target="_blank" class="btn-wa-table">
                          <i class="bi bi-whatsapp"></i> Chat WA
                        </a>
                      </td>
                    </tr>
                  `;
        }).join('')}
              </tbody>
            </table>
          </div>
        `;
      } else {
        // Mode 2: Matriks Side-by-Side View
        container.innerHTML = `
          <div class="matrix-comparison-wrapper">
            <table class="matrix-comparison-table">
              <thead>
                <tr>
                  <th class="matrix-param-head">Spesifikasi / Dealer</th>
                  ${dealersList.map(d => {
          const isLowest = d.price === lowestPrice;
          const showBest = isBestHighlightedMode && isLowest;
          return `
                      <th class="${showBest ? 'matrix-best-col' : ''}">
                        <div class="matrix-dealer-header">
                          <strong>${d.dealerName} ${showBest ? `<span class="badge-best-offer"><i class="bi bi-stars"></i> Terbaik</span>` : ''}</strong>
                          <span><i class="bi bi-geo-alt"></i> ${d.location}</span>
                        </div>
                      </th>
                    `;
        }).join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="param-label-cell">Harga Unit</td>
                  ${dealersList.map(d => `<td style="font-weight: 800; color: var(--accent-blue);">${d.priceDisplay}</td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Tahun Kendaraan</td>
                  ${dealersList.map(d => `<td><span class="badge-year">${d.unitYear}</span></td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Jarak Tempuh</td>
                  ${dealersList.map(d => `<td><strong>${d.mileageKM}</strong></td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Kondisi Unit</td>
                  ${dealersList.map(d => `<td><span class="condition-pill">${d.condition}</span></td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Rating Showroom</td>
                  ${dealersList.map(d => `<td><i class="bi bi-star-fill text-warning"></i> <strong>${d.rating}</strong> / 5.0</td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Garansi & Benefit</td>
                  ${dealersList.map(d => `<td><small style="color: var(--text-secondary);"><i class="bi bi-shield-check text-success"></i> ${d.warrantyNotes}</small></td>`).join('')}
                </tr>
                <tr>
                  <td class="param-label-cell">Hubungi Sales</td>
                  ${dealersList.map(d => `
                    <td>
                      <a href="https://wa.me/${d.whatsappNumber}?text=${encodeURIComponent(`Halo ${d.dealerName}, saya berminat dengan unit ${model.name} (${d.unitYear}) seharga ${d.priceDisplay} di Garazi.`)}" 
                         target="_blank" class="btn-wa-table">
                        <i class="bi bi-whatsapp"></i> Chat WA
                      </a>
                    </td>
                  `).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        `;
      }
    }

    // Comparison Toolbar Event Listeners
    const btnViewRowTable = detailPageContainer.querySelector('#btnViewRowTable');
    const btnViewMatrixTable = detailPageContainer.querySelector('#btnViewMatrixTable');
    const sortComparisonSelect = detailPageContainer.querySelector('#sortComparisonSelect');
    const btnToggleBestOffer = detailPageContainer.querySelector('#btnToggleBestOffer');

    if (btnViewRowTable && btnViewMatrixTable) {
      btnViewRowTable.addEventListener('click', (e) => {
        e.preventDefault();
        btnViewRowTable.classList.add('active');
        btnViewMatrixTable.classList.remove('active');
        currentComparisonViewMode = 'row';
        renderComparisonTablePane();
      });

      btnViewMatrixTable.addEventListener('click', (e) => {
        e.preventDefault();
        btnViewMatrixTable.classList.add('active');
        btnViewRowTable.classList.remove('active');
        currentComparisonViewMode = 'matrix';
        renderComparisonTablePane();
      });
    }

    if (sortComparisonSelect) {
      sortComparisonSelect.addEventListener('change', (e) => {
        currentSortMode = e.target.value;
        renderComparisonTablePane();
      });
    }

    if (btnToggleBestOffer) {
      btnToggleBestOffer.addEventListener('click', (e) => {
        e.preventDefault();
        isBestHighlightedMode = !isBestHighlightedMode;
        btnToggleBestOffer.classList.toggle('active', isBestHighlightedMode);
        renderComparisonTablePane();
        showToast(isBestHighlightedMode ? 'Penawaran harga terbaik disorot!' : 'Sorot penawaran dinonaktifkan.');
      });
    }

    // Render initial comparison table pane
    renderComparisonTablePane();

    // Tab switching event listener for detail page
    const tabBtns = detailPageContainer.querySelectorAll('.detail-tab-btn');
    const tabPanes = detailPageContainer.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        const activePane = detailPageContainer.querySelector(`#${targetTab}`);
        if (activePane) activePane.classList.add('active');
      });
    });

    // Render Recommended Models
    renderRecommendedModels(model.id);
  }

  // ==========================================================================
  // Dealer Detail View (Dedicated Full Page: dealer-detail.html)
  // ==========================================================================
  const dealerPageContainer = document.getElementById('dealerPageContainer');
  const crumbDealerName = document.getElementById('crumbDealerName');

  if (dealerPageContainer) {
    initDealerDetailPage();
  }

  function initDealerDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const dealerIdParam = urlParams.get('id') || urlParams.get('dealer') || 'kcunk-motor';

    // Find dealer by id or name
    const dealer = dealersMaster.find(d =>
      d.id === dealerIdParam ||
      d.name.toLowerCase() === dealerIdParam.toLowerCase() ||
      d.id.includes(dealerIdParam.toLowerCase())
    ) || dealersMaster[0];

    if (crumbDealerName) crumbDealerName.textContent = dealer.name;
    document.title = `${dealer.name} - Profil & Stok Unit Dijual | Garazi`;

    // Gather all car models sold by this dealer
    const dealerUnits = [];
    carModels.forEach(model => {
      model.dealers.forEach(d => {
        if (
          d.dealerName.toLowerCase() === dealer.name.toLowerCase() ||
          (d.dealerId && d.dealerId.includes(dealer.id))
        ) {
          dealerUnits.push({
            model: model,
            dealerUnit: d
          });
        }
      });
    });

    dealerPageContainer.innerHTML = `
      <!-- Standalone Top Cover Banner Image -->
      <div class="dealer-cover-banner">
        <img src="${dealer.bannerImage}" alt="${dealer.name} Cover" class="dealer-cover-img">
        <div class="dealer-cover-overlay"></div>
      </div>

      <!-- Dealer Profile Info Section Outside Banner -->
      <div class="dealer-profile-outside">
        <div class="dealer-profile-top-row">
          <div class="dealer-avatar-wrap">
            <div class="dealer-avatar-icon">
              <i class="bi ${dealer.avatarIcon}"></i>
            </div>
            ${dealer.isVerified ? '<span class="dealer-badge-verified"><i class="bi bi-patch-check-fill"></i></span>' : ''}
          </div>

          <div class="dealer-profile-details">
            <div class="dealer-title-row">
              <h1 class="dealer-name">${dealer.name}</h1>
              ${dealer.isVerified ? '<span class="verified-text-yellow"><i class="bi bi-shield-check"></i> Verified</span>' : ''}
            </div>
            <!-- Simple Inline Stats Below Store Name -->
            <div class="dealer-inline-stats">
              <span class="dealer-inline-stat">
                <i class="bi bi-car-front-fill"></i> ${dealerUnits.length} Unit Aktif
              </span>
              <span class="dealer-stat-sep">Â·</span>
              <span class="dealer-inline-stat">
                <i class="bi bi-star-fill text-gold"></i> ${dealer.rating} / 5.0
              </span>
              <span class="dealer-stat-sep">Â·</span>
              <span class="dealer-inline-stat">
                <i class="bi bi-geo-alt-fill"></i> ${dealer.location.split(',')[0]}
              </span>
              <span class="dealer-stat-sep">Â·</span>
              <span class="dealer-inline-stat">
                <i class="bi bi-shield-check text-success"></i> 175 Titik Inspeksi
              </span>
            </div>
          </div>

          <!-- Action Buttons Bar (Share only in Header) -->
          <div class="dealer-hero-actions-bar">
            <button type="button" class="btn-dealer-cta btn-share-circle btn-share-dark" id="btnShareDealer" title="Bagikan Profil Dealer">
              <i class="bi bi-share-fill"></i>
            </button>
          </div>
        </div>

        <!-- Navigation Tabs Bar Under Store Title -->
        <div class="dealer-navigation-tabs-bar">
          <button type="button" class="dealer-tab-btn active" data-tab="units">
            <i class="bi bi-car-front-fill"></i> Stok Unit (Ringkas)
          </button>
          <button type="button" class="dealer-tab-btn" data-tab="overview">
            <i class="bi bi-grid-1x2-fill"></i> Overview Lengkap
          </button>
          <button type="button" class="dealer-tab-btn" data-tab="info">
            <i class="bi bi-building-fill-gear"></i> Informasi Toko
          </button>
          <button type="button" class="dealer-tab-btn" data-tab="reviews">
            <i class="bi bi-star-fill"></i> Ulasan (${dealer.reviewsCount || 98})
          </button>
        </div>
      </div>

      <!-- Top Dealer Information Panel (Moved Above Stat Cards) -->
      <div class="dealer-info-panel-top">
        <div class="info-panel-header">
          <h3 class="info-panel-heading"><i class="bi bi-building-gear text-accent me-2"></i> Informasi Showroom & Layanan ${dealer.name}</h3>
        </div>
        
        <p class="dealer-bio-text">${dealer.description}</p>

        <div class="dealer-info-grid">
          <div class="dealer-info-item">
            <i class="bi bi-geo-alt-fill text-accent"></i>
            <div>
              <strong>Alamat Showroom:</strong>
              <p>${dealer.address}</p>
            </div>
          </div>

          <div class="dealer-info-item">
            <i class="bi bi-clock-fill text-accent"></i>
            <div>
              <strong>Jam Operasional:</strong>
              <p>${dealer.operatingHours}</p>
            </div>
          </div>

          <div class="dealer-info-item">
            <i class="bi bi-telephone-fill text-accent"></i>
            <div>
              <strong>Kontak Telepon:</strong>
              <p>${dealer.phone}</p>
            </div>
          </div>

          <div class="dealer-info-item">
            <i class="bi bi-shield-lock-fill text-success"></i>
            <div>
              <strong>Jaminan Garansi Dealer:</strong>
              <p>Garansi Bebas Tabrakan & Bebas Banjir. Dokumen BPKB & STNK dijamin keabsahannya.</p>
            </div>
          </div>
        </div>
      </div>



      <!-- Horizontal Running Loop Customer Reviews Section -->
      <div class="dealer-reviews-marquee-section">
        <div class="reviews-marquee-header">
          <h3 class="reviews-marquee-heading">Ulasan Pembeli di ${dealer.name}</h3>
        </div>

        <div class="dealer-reviews-marquee-wrapper">
          <div class="dealer-reviews-marquee-track">
            <!-- Review Card 1 -->
            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Pelayanan sales sangat ramah dan kooperatif. Unit Fortuner bekas kondisi mulus seperti baru, BPKB & STNK lengkap tanpa kendala!"</p>
              <div class="review-card-user">
                <div class="user-avatar-initial">BS</div>
                <div class="user-details-info">
                  <span class="user-name-text">Budi Santoso <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Toyota Fortuner 2.8 VRZ</span>
                </div>
              </div>
            </div>

            <!-- Review Card 2 -->
            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Proses transaksi cepat via WA, unit HR-V langsung diantar ke rumah dengan dokumen sertifikat bebas banjir & tabrakan."</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%);">DW</div>
                <div class="user-details-info">
                  <span class="user-name-text">Dian Wijaya <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Honda HR-V 1.5 SE</span>
                </div>
              </div>
            </div>

            <!-- Review Card 3 -->
            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Harga sangat transparan, bisa nego halus langsung dengan pemilik showroom. Sangat merekomendasikan dealer ini!"</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #10b981 0%, #047857 100%);">AH</div>
                <div class="user-details-info">
                  <span class="user-name-text">Agus Hermawan <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Mitsubishi Pajero Sport</span>
                </div>
              </div>
            </div>

            <!-- Review Card 4 -->
            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Pilihan unit mobil di dealer ini sangat terawat. Garansi mesin 1 tahun beneran valid dan siap dibantu keluhan apa aja."</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);">RP</div>
                <div class="user-details-info">
                  <span class="user-name-text">Rizky Pratama <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Innova Zenix Hybrid</span>
                </div>
              </div>
            </div>

            <!-- Duplicate Set for Seamless Continuous Running Loop -->
            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Pelayanan sales sangat ramah dan kooperatif. Unit Fortuner bekas kondisi mulus seperti baru, BPKB & STNK lengkap tanpa kendala!"</p>
              <div class="review-card-user">
                <div class="user-avatar-initial">BS</div>
                <div class="user-details-info">
                  <span class="user-name-text">Budi Santoso <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Toyota Fortuner 2.8 VRZ</span>
                </div>
              </div>
            </div>

            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Proses transaksi cepat via WA, unit HR-V langsung diantar ke rumah dengan dokumen sertifikat bebas banjir & tabrakan."</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%);">DW</div>
                <div class="user-details-info">
                  <span class="user-name-text">Dian Wijaya <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Honda HR-V 1.5 SE</span>
                </div>
              </div>
            </div>

            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Harga sangat transparan, bisa nego halus langsung dengan pemilik showroom. Sangat merekomendasikan dealer ini!"</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #10b981 0%, #047857 100%);">AH</div>
                <div class="user-details-info">
                  <span class="user-name-text">Agus Hermawan <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Mitsubishi Pajero Sport</span>
                </div>
              </div>
            </div>

            <div class="review-card-item">
              <div class="review-card-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <span>5.0</span>
              </div>
              <p class="review-card-text">"Pilihan unit mobil di dealer ini sangat terawat. Garansi mesin 1 tahun beneran valid dan siap dibantu keluhan apa aja."</p>
              <div class="review-card-user">
                <div class="user-avatar-initial" style="background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);">RP</div>
                <div class="user-details-info">
                  <span class="user-name-text">Rizky Pratama <i class="bi bi-patch-check-fill verified-buyer-tag" title="Pembeli Terverifikasi"></i></span>
                  <span class="user-unit-bought">Membeli Innova Zenix Hybrid</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dealer Bento Cards Grid (3 Cards) -->
      <div class="dealer-bento-grid">
        <div class="dealer-bento-card bento-img-card" style="background-image: url('assets/ads/ChatGPT Image Aug 13, 2026, 07_13_28 AM.png');"></div>
        <div class="dealer-bento-card bento-img-card" style="background-image: url('assets/ads/ChatGPT Image Aug 13, 2026, 07_13_57 AM.png');"></div>
        <div class="dealer-bento-card bento-img-card" style="background-image: url('assets/ads/ChatGPT Image Aug 13, 2026, 07_20_10 AM.png');"></div>
      </div>

      <!-- Recommended Cars For You Section -->
      <div class="dealer-recommended-section">
        <h3 class="dealer-rec-title">Direkomendasikan untukmu</h3>
        <div class="dealer-rec-scroll" id="dealerRecTrack">
          ${(() => {
            const recImgs = [
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_55 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_59 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_02 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_03 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_05 PM.png'
            ];
            const dealerModelIds = new Set(dealerUnits.map(u => u.model.id));
            const recModels = carModels.filter(m => !dealerModelIds.has(m.id)).slice(0, 6);
            return recModels.map((m, i) => {
              const minPrice = m.dealers && m.dealers.length > 0
                ? Math.min(...m.dealers.map(d => d.price || 0))
                : (m.startingPrice || 0);
              const priceDisplay = minPrice > 0
                ? 'Rp ' + (minPrice / 1000000).toFixed(0) + ' JT'
                : 'Hubungi Dealer';
              return `
              <div class="dealer-rec-card" data-model-id="${m.id}">
                <div class="dealer-rec-img-box">
                  <img src="${recImgs[i % recImgs.length]}" alt="${m.name}" loading="lazy">
                </div>
                <div class="dealer-rec-info">
                  <h4 class="dealer-rec-name">${m.name}</h4>
                  <span class="dealer-rec-price">${priceDisplay}</span>
                </div>
              </div>`;
            }).join('');
          })()}
        </div>
      </div>

      <!-- Sponsored Ads Section (Mobil yang Sedang Iklan) -->
      <div class="dealer-sponsored-ads-section">
        <div class="sponsored-header">
          <div class="sponsored-header-left">
            <h3 class="sponsored-title"><i class="bi bi-megaphone-fill text-warning me-2"></i> Mobil yang Sedang Iklan</h3>
          </div>
          <div class="sponsored-nav-btns">
            <button type="button" class="btn-slide-nav" id="dealerAdPrevBtn" aria-label="Geser Kiri">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button type="button" class="btn-slide-nav" id="dealerAdNextBtn" aria-label="Geser Kanan">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        <div class="sponsored-scroll-wrap" id="dealerSponsoredAdsTrack">
          ${(() => {
            const verifiedImgs = [
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_55 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_59 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_02 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_03 PM.png',
              'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_05 PM.png'
            ];
            return dealerUnits.map((u, idx) => {
              const m = u.model;
              const d = u.dealerUnit;
              const img = verifiedImgs[idx % verifiedImgs.length];
              return `
              <div class="sponsored-card">
                <div class="sponsored-img-box">
                  <img src="${img}" alt="${m.name}" loading="lazy">
                  <span class="sponsored-badge">IKLAN</span>
                </div>
                <div class="sponsored-info-body">
                  <h4 class="sponsored-car-name">${m.name}</h4>
                  <div class="sponsored-dealer-line">
                    <i class="bi bi-patch-check-fill text-accent"></i> ${d.dealerName} &bull; ${d.unitYear}
                  </div>
                </div>
                <div class="sponsored-footer">
                  <div class="sponsored-price">${d.priceDisplay}</div>
                  <button type="button" class="btn-sponsored-cta" data-model-id="${m.id}">
                    Lihat Unit <i class="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            `;
            }).join('');
          })()}
        </div>
      </div>

      <!-- Dealer Promotional Image Banner -->
      <div class="dealer-promo-banner-img-wrap">
        <img src="assets/banners/banner panjang.png" alt="Promo Banner ${dealer.name}" class="dealer-promo-banner-img">
      </div>

      <!-- Main Full-Width Dealer Inventory Section -->
      <div class="dealer-inventory-full-section">
        <!-- Dealer Inventory Header & Filter Bar -->
        <div class="dealer-inventory-header">
          <div class="inventory-title-group">
            <h2 class="inventory-heading"><i class="bi bi-grid-fill text-accent me-2"></i> Stok Unit Dijual oleh ${dealer.name}</h2>
            <span class="inventory-count-badge">${dealerUnits.length} Unit Ditemukan</span>
          </div>

          <div class="dealer-filter-bar">
            <div class="dealer-filter-pills" id="dealerStockFilterPills">
              <button class="dealer-stock-pill active" data-filter="all">Semua Unit</button>
              <button class="dealer-stock-pill" data-filter="bekas">Mobil Bekas</button>
              <button class="dealer-stock-pill" data-filter="baru">Mobil Baru</button>
            </div>

            <div class="dealer-search-box">
              <i class="bi bi-search"></i>
              <input type="text" id="dealerStockSearchInput" placeholder="Cari tipe/spesifikasi di dealer ini...">
            </div>
          </div>
        </div>

        <!-- Unit Cards Grid (3 Columns) -->
        <div class="dealer-units-grid" id="dealerUnitsGrid">
          <!-- Rendered dynamically -->
        </div>
      </div>

      <!-- Single Floating WhatsApp CTA Button (Bottom Right Corner) -->
      <a href="https://wa.me/${dealer.whatsappNumber}?text=Halo%20${encodeURIComponent(dealer.name)},%20saya%20tertarik%20dengan%20stok%20mobil%20Anda%20di%20Garazi." target="_blank" class="floating-wa-dealer-btn" title="Hubungi ${dealer.name} via WhatsApp">
        <i class="bi bi-whatsapp"></i>
        <span>Hubungi Dealer</span>
      </a>
    `;

    // Function to render inventory units inside dealer page
    const renderDealerUnits = (filterCond = 'all', searchQuery = '') => {
      const unitsGrid = document.getElementById('dealerUnitsGrid');
      if (!unitsGrid) return;
      unitsGrid.innerHTML = '';

      const searchClean = searchQuery.toLowerCase().trim();
      const filterClean = filterCond.toLowerCase().trim();

      const filteredUnits = dealerUnits.filter(u => {
        const condLower = u.dealerUnit.condition.toLowerCase();
        if (filterClean === 'bekas' && !condLower.includes('bekas')) return false;
        if (filterClean === 'baru' && !condLower.includes('baru')) return false;

        if (searchClean.length > 0) {
          const matchName = u.model.name.toLowerCase().includes(searchClean);
          const matchBrand = u.model.brand.toLowerCase().includes(searchClean);
          const matchBody = u.model.bodyType.toLowerCase().includes(searchClean);
          const matchSpecs = u.model.specs.engine.toLowerCase().includes(searchClean);
          return matchName || matchBrand || matchBody || matchSpecs;
        }

        return true;
      });

      if (filteredUnits.length === 0) {
        unitsGrid.innerHTML = `
          <div class="dealer-empty-units">
            <i class="bi bi-car-front"></i>
            <h4>Unit tidak ditemukan</h4>
            <p>Tidak ada stok unit yang cocok dengan filter atau kata kunci pencarian Anda.</p>
          </div>
        `;
        return;
      }

      filteredUnits.forEach(u => {
        const m = u.model;
        const d = u.dealerUnit;
        const isFav = wishlist.has(m.id);

        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.innerHTML = `
          <div class="vehicle-img-wrap" data-id="${m.id}">
            <img src="${m.image}" alt="${m.name}" class="vehicle-img">
            <button class="wishlist-btn ${isFav ? 'active' : ''}" data-id="${m.id}" aria-label="Simpan ke Favorit">
              <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
          </div>

          <div class="vehicle-head">
            <div class="vehicle-title-wrap">
              <h3 class="vehicle-title">${m.name}</h3>
            </div>
          </div>

          <div class="vehicle-specs-tags">
            <span class="spec-tag"><i class="bi bi-shop"></i> ${m.dealers ? m.dealers.length : 1} Dealer</span>
            <span class="spec-tag"><i class="bi bi-gear-wide-connected"></i> ${m.specs.transmission}</span>
            <span class="spec-tag"><i class="bi bi-people"></i> ${m.specs.seats || '5 Seats'}</span>
          </div>

          <div class="vehicle-bottom">
            <div class="vehicle-price">
              <span class="price-label">Mulai dari</span>
              <span class="price-amount">${d.priceDisplay || 'Rp ' + (m.startingPrice / 1000000) + ' JT'}</span>
            </div>
            <button class="book-btn" data-id="${m.id}">Detail</button>
          </div>
        `;

        // Wishlist listener
        const wishlistBtn = card.querySelector('.wishlist-btn');
        if (wishlistBtn) {
          wishlistBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleWishlist(m.id, wishlistBtn);
          });
        }

        // Detail listener
        card.querySelector('.vehicle-img-wrap').addEventListener('click', () => navigateToCarDetail(m.id));
        card.querySelector('.book-btn').addEventListener('click', () => navigateToCarDetail(m.id));

        unitsGrid.appendChild(card);
      });
    };

    renderDealerUnits();

    // Stock Filter pills listeners
    const stockPills = document.querySelectorAll('.dealer-stock-pill');
    let activeStockFilter = 'all';
    stockPills.forEach(pill => {
      pill.addEventListener('click', () => {
        stockPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeStockFilter = pill.getAttribute('data-filter');
        const searchVal = document.getElementById('dealerStockSearchInput')?.value || '';
        renderDealerUnits(activeStockFilter, searchVal);
      });
    });

    // Dealer Main Section Navigation Tabs (Overview, Info Toko, Ulasan)
    const dealerTabBtns = document.querySelectorAll('.dealer-tab-btn');
    const infoPanelSection = document.querySelector('.dealer-info-panel-top');
    const reviewsMarqueeSection = document.querySelector('.dealer-reviews-marquee-section');
    const sponsoredAdsSection = document.querySelector('.dealer-sponsored-ads-section');
    const promoBannerWrapSection = document.querySelector('.dealer-promo-banner-img-wrap');
    const inventoryFullSection = document.querySelector('.dealer-inventory-full-section');

    // Initial state for default 'units' tab (Tanpa informasi toko dan ulasan)
    if (infoPanelSection) infoPanelSection.style.display = 'none';
    if (reviewsMarqueeSection) reviewsMarqueeSection.style.display = 'none';
    if (sponsoredAdsSection) sponsoredAdsSection.style.display = 'block';
    if (promoBannerWrapSection) promoBannerWrapSection.style.display = 'block';
    if (inventoryFullSection) inventoryFullSection.style.display = 'block';

    dealerTabBtns.forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        dealerTabBtns.forEach(b => b.classList.remove('active'));
        tabBtn.classList.add('active');

        const tab = tabBtn.getAttribute('data-tab');
        if (tab === 'units') {
          if (infoPanelSection) infoPanelSection.style.display = 'none';
          if (reviewsMarqueeSection) reviewsMarqueeSection.style.display = 'none';
          if (sponsoredAdsSection) sponsoredAdsSection.style.display = 'block';
          if (promoBannerWrapSection) promoBannerWrapSection.style.display = 'block';
          if (inventoryFullSection) inventoryFullSection.style.display = 'block';
        } else if (tab === 'overview') {
          if (infoPanelSection) infoPanelSection.style.display = 'block';
          if (reviewsMarqueeSection) reviewsMarqueeSection.style.display = 'block';
          if (sponsoredAdsSection) sponsoredAdsSection.style.display = 'block';
          if (promoBannerWrapSection) promoBannerWrapSection.style.display = 'block';
          if (inventoryFullSection) inventoryFullSection.style.display = 'block';
        } else if (tab === 'info') {
          if (infoPanelSection) infoPanelSection.style.display = 'block';
          if (reviewsMarqueeSection) reviewsMarqueeSection.style.display = 'none';
          if (sponsoredAdsSection) sponsoredAdsSection.style.display = 'none';
          if (promoBannerWrapSection) promoBannerWrapSection.style.display = 'none';
          if (inventoryFullSection) inventoryFullSection.style.display = 'none';
        } else if (tab === 'reviews') {
          if (infoPanelSection) infoPanelSection.style.display = 'none';
          if (reviewsMarqueeSection) reviewsMarqueeSection.style.display = 'block';
          if (sponsoredAdsSection) sponsoredAdsSection.style.display = 'none';
          if (promoBannerWrapSection) promoBannerWrapSection.style.display = 'none';
          if (inventoryFullSection) inventoryFullSection.style.display = 'none';
        }
      });
    });

    // Recommended Cars click listeners
    document.querySelectorAll('.dealer-rec-card').forEach(card => {
      card.addEventListener('click', () => {
        const modelId = card.getAttribute('data-model-id');
        if (modelId) navigateToCarDetail(modelId);
      });
    });

    // Dealer Sponsored Ads Scroll Listeners
    const dealerAdPrevBtn = document.getElementById('dealerAdPrevBtn');
    const dealerAdNextBtn = document.getElementById('dealerAdNextBtn');
    const dealerSponsoredAdsTrack = document.getElementById('dealerSponsoredAdsTrack');

    if (dealerAdPrevBtn && dealerSponsoredAdsTrack) {
      dealerAdPrevBtn.addEventListener('click', () => {
        dealerSponsoredAdsTrack.scrollBy({ left: -290, behavior: 'smooth' });
      });
    }
    if (dealerAdNextBtn && dealerSponsoredAdsTrack) {
      dealerAdNextBtn.addEventListener('click', () => {
        dealerSponsoredAdsTrack.scrollBy({ left: 290, behavior: 'smooth' });
      });
    }

    // Stock local search listener
    const dealerStockSearchInput = document.getElementById('dealerStockSearchInput');
    if (dealerStockSearchInput) {
      dealerStockSearchInput.addEventListener('input', (e) => {
        renderDealerUnits(activeStockFilter, e.target.value);
      });
    }

    // Share Dealer button listener
    const btnShareDealer = document.getElementById('btnShareDealer');
    if (btnShareDealer) {
      btnShareDealer.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
          showToast('Link profil dealer berhasil disalin!');
        } else {
          showToast('Profil Dealer: ' + dealer.name);
        }
      });
    }
  }

  function renderRecommendedModels(currentModelId) {
    if (!recommendedGrid) return;
    recommendedGrid.innerHTML = '';

    const others = carModels.filter(m => m.id !== currentModelId).slice(0, 3);
    others.forEach(model => {
      const isFav = wishlist.has(model.id);
      const card = document.createElement('div');
      card.className = 'vehicle-card';
      card.innerHTML = `
        <div class="vehicle-img-wrap" data-id="${model.id}">
          <img src="${model.image}" alt="${model.name}" class="vehicle-img">
          <button class="wishlist-btn ${isFav ? 'active' : ''}" data-id="${model.id}" aria-label="Simpan ke Favorit">
            <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        </div>

        <div class="vehicle-head">
          <div class="vehicle-title-wrap">
            <h3 class="vehicle-title">${model.name}</h3>
          </div>
        </div>

        <div class="vehicle-specs-tags">
          <span class="spec-tag"><i class="bi bi-shop"></i> ${model.dealers.length} Dealer</span>
          <span class="spec-tag"><i class="bi bi-gear-wide-connected"></i> ${model.specs.transmission}</span>
        </div>

        <div class="vehicle-bottom">
          <div class="vehicle-price">
            <span class="price-label">Mulai dari</span>
            <span class="price-amount">${model.priceRangeDisplay.split(' - ')[0]}</span>
          </div>
          <button class="book-btn" data-id="${model.id}">Detail</button>
        </div>
      `;

      card.querySelector('.wishlist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(model.id, card.querySelector('.wishlist-btn'));
      });
      card.querySelector('.vehicle-img-wrap').addEventListener('click', () => navigateToCarDetail(model.id));
      card.querySelector('.book-btn').addEventListener('click', () => navigateToCarDetail(model.id));

      recommendedGrid.appendChild(card);
    });
  }

  function renderDealerTableHTML(dealers, model) {
    const lowestPrice = Math.min(...dealers.map(d => d.price));

    return `
      <div class="dealer-table-container">
        <table class="dealer-comparison-table">
          <thead>
            <tr>
              <th>Dealer Penjual</th>
              <th>Tahun & Jarak Tempuh</th>
              <th>Kondisi & Catatan</th>
              <th>Harga Unit</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${dealers.map(dealer => {
      const isLowest = dealer.price === lowestPrice;
      const waText = encodeURIComponent(`Halo ${dealer.dealerName}, saya tertarik dengan unit ${model.name} (${dealer.unitYear}) seharga ${dealer.priceDisplay} di Garazi. Apakah unit ini ready?`);
      const waUrl = `https://wa.me/${dealer.whatsappNumber}?text=${waText}`;

      return `
                <tr class="${isLowest ? 'highlight-row' : ''}">
                  <td>
                    <div class="dealer-info-cell">
                      <strong class="dealer-cell-title">${dealer.dealerName}</strong>
                      <div class="dealer-cell-sub">
                        <span><i class="bi bi-geo-alt-fill text-accent"></i> ${dealer.location}</span>
                        <span class="dealer-rating-pill"><i class="bi bi-star-fill text-warning"></i> ${dealer.rating}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="unit-spec-cell">
                      <span class="badge-year">${dealer.unitYear}</span>
                      <span class="unit-km"><i class="bi bi-speedometer2"></i> ${dealer.mileageKM}</span>
                    </div>
                  </td>
                  <td>
                    <div class="condition-warranty-cell">
                      <span class="condition-pill"><i class="bi bi-shield-check"></i> ${dealer.condition}</span>
                      <small class="warranty-note-text"><i class="bi bi-info-circle"></i> ${dealer.warrantyNotes}</small>
                    </div>
                  </td>
                  <td>
                    <div class="price-cell-wrap">
                      <strong class="dealer-price-val">${dealer.priceDisplay}</strong>
                      ${isLowest ? `<span class="badge-best-price"><i class="bi bi-tag-fill"></i> Termurah</span>` : ''}
                    </div>
                  </td>
                  <td>
                    <a href="${waUrl}" target="_blank" class="btn-wa-table">
                      <i class="bi bi-whatsapp"></i> Hubungi Dealer (WA)
                    </a>
                  </td>
                </tr>
              `;
    }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderDealerCardHTML(dealer, model) {
    const waText = encodeURIComponent(`Halo ${dealer.dealerName}, saya tertarik dengan unit ${model.name} (${dealer.unitYear}) seharga ${dealer.priceDisplay} di Garazi. Apakah unit ini ready?`);
    const waUrl = `https://wa.me/${dealer.whatsappNumber}?text=${waText}`;
    const cardId = `dealer-detail-${dealer.dealerId}`;

    return `
      <div class="dealer-listing-card">
        <div class="dealer-card-header">
          <div class="dealer-profile-info">
            <h4 class="dealer-name-label">${dealer.dealerName}</h4>
            <div class="dealer-price-display">${dealer.priceDisplay}</div>
          </div>
          <div class="dealer-card-header-right">
            <div class="dealer-rating-badge">
              <i class="bi bi-star-fill text-warning"></i>
              <strong>${dealer.rating}</strong>
            </div>
            <button class="dealer-toggle-btn" onclick="toggleDealerDetail('${cardId}')" aria-expanded="false" aria-controls="${cardId}">
              <span class="dealer-toggle-label">Detail</span>
              <i class="bi bi-chevron-down dealer-toggle-icon"></i>
            </button>
          </div>
        </div>

        <div class="dealer-unit-specs">
          <span class="spec-plain"><i class="bi bi-geo-alt-fill text-accent me-1"></i>${dealer.location}</span>
          <span class="spec-divider">â€¢</span>
          <span class="spec-plain">${dealer.unitYear}</span>
          <span class="spec-divider">â€¢</span>
          <span class="spec-plain">${dealer.mileageKM}</span>
          <span class="spec-divider">â€¢</span>
          <span class="spec-plain condition-plain">${dealer.condition}</span>
        </div>

        <div class="dealer-detail-collapse" id="${cardId}">
          <div class="dealer-warranty-box">
            <i class="bi bi-shield-check text-success me-1"></i> ${dealer.warrantyNotes}
          </div>

          <div class="dealer-card-footer">
            <a href="${waUrl}" target="_blank" class="btn-whatsapp-dealer">
              <i class="bi bi-whatsapp me-1"></i> Hubungi WhatsApp Dealer
            </a>
          </div>
        </div>
      </div>
    `;
  }


  // ==========================================================================
  // Shopping Cart & Drawer State
  // ==========================================================================
  function updateCartUI() {
    if (cartBadge) cartBadge.innerText = cart.length;
    if (!cartItemsList) return;

    if (cart.length === 0) {
      cartItemsList.innerHTML = `<div style="text-align:center; padding: 40px 0; color: #64748b;">
        <i class="bi bi-cart-x" style="font-size: 2.5rem; display:block; margin-bottom: 10px;"></i>
        Keranjang Anda masih kosong.
      </div>`;
      cartSubtotal.innerText = 'Rp 0';
      cartTotal.innerText = 'Rp 0';
      return;
    }
  }

  if (cartBtn && cartDrawerOverlay && cartDrawerClose) {
    cartBtn.addEventListener('click', () => cartDrawerOverlay.classList.add('show'));
    cartDrawerClose.addEventListener('click', () => cartDrawerOverlay.classList.remove('show'));
    cartDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === cartDrawerOverlay) cartDrawerOverlay.classList.remove('show');
    });
  }

  // ==========================================================================
  // Discovery Search Panel
  // ==========================================================================
  if (dropdownFilterForm) {
    dropdownFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const brand = document.getElementById('dropdownBrand').value;
      const bodyType = document.getElementById('dropdownBodyType').value;
      const condition = document.getElementById('dropdownCondition').value;

      let filterTarget = 'all';
      if (brand !== 'all') filterTarget = brand;
      else if (bodyType !== 'all') filterTarget = bodyType;
      else if (condition !== 'all') filterTarget = condition;

      showToast(`Mencari unit...`);
      renderCarModels(filterTarget);

      const catalogSection = document.getElementById('katalog-model');
      if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Custom Dropdown Controls
  const customDropdownCols = document.querySelectorAll('.custom-dropdown-col');
  customDropdownCols.forEach(col => {
    const trigger = col.querySelector('.custom-dropdown-trigger');
    const options = col.querySelectorAll('.custom-dropdown-option');
    const hiddenInput = col.querySelector('input[type="hidden"]');
    const selectedText = col.querySelector('.dropdown-selected-text');

    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = col.classList.contains('open');
      customDropdownCols.forEach(c => c.classList.remove('open'));
      if (!isOpen) col.classList.add('open');
    });

    options.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = opt.getAttribute('data-value');
        const text = opt.innerText.trim();

        if (hiddenInput) hiddenInput.value = value;
        if (selectedText) selectedText.textContent = text;

        options.forEach(o => o.classList.remove('active-opt'));
        opt.classList.add('active-opt');
        col.classList.remove('open');
      });
    });
  });

  document.addEventListener('click', () => {
    customDropdownCols.forEach(c => c.classList.remove('open'));
  });

  // Newsletter Form
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value) {
        showToast('Terima kasih telah berlangganan newsletter!');
        input.value = '';
      }
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // Toast Notification System
  function showToast(message) {
    if (!toastContainer) return;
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

  // Scroll Listener for Navbar Transparency
  const navbarHeader = document.getElementById('navbar');
  if (navbarHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbarHeader.classList.add('scrolled');
      } else {
        navbarHeader.classList.remove('scrolled');
      }
    });
  }

  // Hero Dropdown Filter Form Submission (Index Page)
  if (dropdownFilterForm) {
    dropdownFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const condition = document.getElementById('dropdownCondition')?.value || 'all';
      const brand = document.getElementById('dropdownBrand')?.value || 'all';
      const bodyType = document.getElementById('dropdownBodyType')?.value || 'all';
      const price = document.getElementById('dropdownPrice')?.value || 'all';

      const params = new URLSearchParams();
      if (condition !== 'all') params.set('condition', condition);
      if (brand !== 'all') params.set('brand', brand);
      if (bodyType !== 'all') params.set('bodyType', bodyType);

      if (price === 'under200') {
        params.set('maxPrice', '200');
      } else if (price === '200-400') {
        params.set('minPrice', '200');
        params.set('maxPrice', '400');
      } else if (price === '400-800') {
        params.set('minPrice', '400');
        params.set('maxPrice', '800');
      } else if (price === 'above800') {
        params.set('minPrice', '800');
      }

      window.location.href = `search.html?${params.toString()}`;
    });
  }

  // ==========================================================================
  // Dedicated Search Page Logic (search.html)
  // ==========================================================================
  const searchPageMarker = document.getElementById('carsResultsGrid');
  const heroSearchInput = document.getElementById('heroSearchInput');

  if (searchPageMarker || heroSearchInput) {
    initSearchPage();
  }

  function initSearchPage() {
    const urlParams = new URLSearchParams(window.location.search);
    let currentQuery = (urlParams.get('q') || '').trim();
    let currentMode = urlParams.get('mode') || 'all'; // 'all', 'cars', 'dealers'
    let currentCondition = urlParams.get('condition') || 'all'; // 'all', 'bekas', 'baru'
    let currentSort = urlParams.get('sort') || 'relevance';
    let currentViewMode = 'grid'; // 'grid' or 'list'

    let selectedBrands = urlParams.get('brand') ? urlParams.get('brand').split(',').map(s => s.trim()) : [];
    let selectedBodyTypes = urlParams.get('bodyType') ? urlParams.get('bodyType').split(',').map(s => s.trim()) : [];
    let selectedLocations = urlParams.get('location') ? urlParams.get('location').split(',').map(s => s.trim()) : [];
    let minPriceVal = urlParams.get('minPrice') ? parseFloat(urlParams.get('minPrice')) : null;
    let maxPriceVal = urlParams.get('maxPrice') ? parseFloat(urlParams.get('maxPrice')) : null;

    // DOM Elements
    const heroInput = document.getElementById('heroSearchInput');
    const heroClearBtn = document.getElementById('heroSearchClear');
    const heroSearchBtn = document.getElementById('heroSearchBtn');
    const navInput = document.getElementById('searchInput');
    const minPriceInput = document.getElementById('minPriceInput');
    const maxPriceInput = document.getElementById('maxPriceInput');
    const sortSelect = document.getElementById('sortSelect');
    const carsCountBadge = document.getElementById('carsCountBadge');
    const dealersCountBadge = document.getElementById('dealersCountBadge');
    const searchStatsText = document.getElementById('searchStatsText');
    const activeFiltersWrap = document.getElementById('activeFiltersWrap');

    const carsSection = document.getElementById('carsResultsSection');
    const dealersSection = document.getElementById('dealersResultsSection');
    const carsGrid = document.getElementById('carsResultsGrid');
    const dealersGrid = document.getElementById('dealersResultsGrid');
    const emptyState = document.getElementById('searchEmptyState');

    // Populate Initial Inputs
    if (heroInput) heroInput.value = currentQuery;
    if (navInput && currentQuery) navInput.value = currentQuery;
    if (minPriceInput && minPriceVal) minPriceInput.value = minPriceVal;
    if (maxPriceInput && maxPriceVal) maxPriceInput.value = maxPriceVal;
    if (sortSelect) sortSelect.value = currentSort;

    // Set Checkboxes State
    document.querySelectorAll('.filter-brand-cb').forEach(cb => {
      if (selectedBrands.some(b => b.toLowerCase() === cb.value.toLowerCase())) {
        cb.checked = true;
      }
    });

    document.querySelectorAll('.filter-body-cb').forEach(cb => {
      if (selectedBodyTypes.some(b => b.toLowerCase() === cb.value.toLowerCase())) {
        cb.checked = true;
      }
    });

    document.querySelectorAll('.filter-location-cb').forEach(cb => {
      if (selectedLocations.some(l => l.toLowerCase() === cb.value.toLowerCase())) {
        cb.checked = true;
      }
    });

    // Set Condition Chips
    document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(btn => {
      const cond = btn.getAttribute('data-condition');
      btn.classList.toggle('active', cond === currentCondition);
    });

    // Set Mode Tab Buttons
    document.querySelectorAll('.search-mode-tabs .tab-mode-btn').forEach(btn => {
      const mode = btn.getAttribute('data-mode');
      btn.classList.toggle('active', mode === currentMode);
    });

    // Hero Input Events
    if (heroInput) {
      heroInput.addEventListener('input', (e) => {
        currentQuery = e.target.value.trim();
        if (heroClearBtn) heroClearBtn.style.display = currentQuery.length > 0 ? 'inline-block' : 'none';
        performSearch();
      });

      heroInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          currentQuery = heroInput.value.trim();
          performSearch();
        }
      });
    }

    if (heroClearBtn) {
      heroClearBtn.style.display = currentQuery.length > 0 ? 'inline-block' : 'none';
      heroClearBtn.addEventListener('click', () => {
        currentQuery = '';
        if (heroInput) heroInput.value = '';
        if (navInput) navInput.value = '';
        heroClearBtn.style.display = 'none';
        performSearch();
      });
    }

    if (heroSearchBtn) {
      heroSearchBtn.addEventListener('click', () => {
        if (heroInput) currentQuery = heroInput.value.trim();
        performSearch();
      });
    }

    // Quick Tag Pills
    document.querySelectorAll('.tag-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const keyword = pill.getAttribute('data-keyword');
        if (keyword) {
          currentQuery = keyword;
          if (heroInput) heroInput.value = keyword;
          if (navInput) navInput.value = keyword;
          if (heroClearBtn) heroClearBtn.style.display = 'inline-block';
          performSearch();
        }
      });
    });

    // Condition Chips
    document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCondition = btn.getAttribute('data-condition') || 'all';
        performSearch();
      });
    });

    // Checkbox Listeners
    document.querySelectorAll('.filter-brand-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        selectedBrands = Array.from(document.querySelectorAll('.filter-brand-cb:checked')).map(c => c.value);
        performSearch();
      });
    });

    document.querySelectorAll('.filter-body-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        selectedBodyTypes = Array.from(document.querySelectorAll('.filter-body-cb:checked')).map(c => c.value);
        performSearch();
      });
    });

    document.querySelectorAll('.filter-location-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        selectedLocations = Array.from(document.querySelectorAll('.filter-location-cb:checked')).map(c => c.value);
        performSearch();
      });
    });

    // Price Inputs
    if (minPriceInput) {
      minPriceInput.addEventListener('input', () => {
        minPriceVal = minPriceInput.value ? parseFloat(minPriceInput.value) : null;
        performSearch();
      });
    }

    if (maxPriceInput) {
      maxPriceInput.addEventListener('input', () => {
        maxPriceVal = maxPriceInput.value ? parseFloat(maxPriceInput.value) : null;
        performSearch();
      });
    }

    // Mode Tabs
    document.querySelectorAll('.search-mode-tabs .tab-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.search-mode-tabs .tab-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.getAttribute('data-mode') || 'all';
        performSearch();
      });
    });

    // Sort Dropdown
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        performSearch();
      });
    }

    // View Mode Toggle (Grid vs List)
    const btnGridMode = document.getElementById('btnGridMode');
    const btnListMode = document.getElementById('btnListMode');

    if (btnGridMode && btnListMode) {
      btnGridMode.addEventListener('click', () => {
        btnGridMode.classList.add('active');
        btnListMode.classList.remove('active');
        currentViewMode = 'grid';
        if (carsGrid) carsGrid.classList.remove('list-view');
      });

      btnListMode.addEventListener('click', () => {
        btnListMode.classList.add('active');
        btnGridMode.classList.remove('active');
        currentViewMode = 'list';
        if (carsGrid) carsGrid.classList.add('list-view');
      });
    }

    // Reset Buttons
    const btnResetFilter = document.getElementById('btnResetFilter');
    const btnResetEmptyState = document.getElementById('btnResetEmptyState');

    function resetAllFilters() {
      currentQuery = '';
      currentCondition = 'all';
      selectedBrands = [];
      selectedBodyTypes = [];
      selectedLocations = [];
      minPriceVal = null;
      maxPriceVal = null;
      currentSort = 'relevance';

      if (heroInput) heroInput.value = '';
      if (navInput) navInput.value = '';
      if (minPriceInput) minPriceInput.value = '';
      if (maxPriceInput) maxPriceInput.value = '';
      if (sortSelect) sortSelect.value = 'relevance';
      if (heroClearBtn) heroClearBtn.style.display = 'none';

      document.querySelectorAll('.filter-brand-cb, .filter-body-cb, .filter-location-cb').forEach(cb => cb.checked = false);
      document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-condition') === 'all');
      });

      performSearch();
    }

    if (btnResetFilter) btnResetFilter.addEventListener('click', resetAllFilters);
    if (btnResetEmptyState) btnResetEmptyState.addEventListener('click', resetAllFilters);

    const btnPopularSUV = document.getElementById('btnPopularSUV');
    const btnPopularBekas = document.getElementById('btnPopularBekas');

    if (btnPopularSUV) {
      btnPopularSUV.addEventListener('click', () => {
        resetAllFilters();
        selectedBodyTypes = ['SUV'];
        document.querySelectorAll('.filter-body-cb').forEach(cb => {
          if (cb.value === 'SUV') cb.checked = true;
        });
        performSearch();
      });
    }

    if (btnPopularBekas) {
      btnPopularBekas.addEventListener('click', () => {
        resetAllFilters();
        currentCondition = 'bekas';
        document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-condition') === 'bekas');
        });
        performSearch();
      });
    }

    // Perform Search Logic
    function performSearch() {
      const queryClean = currentQuery.toLowerCase().trim();

      // 1. Filter Cars
      let matchingCars = carModels.filter(model => {
        if (queryClean.length > 0) {
          const matchName = model.name.toLowerCase().includes(queryClean);
          const matchBrand = model.brand.toLowerCase().includes(queryClean);
          const matchBody = model.bodyType.toLowerCase().includes(queryClean);
          const matchDesc = model.description ? model.description.toLowerCase().includes(queryClean) : false;
          const matchDealer = model.dealers.some(d => d.dealerName.toLowerCase().includes(queryClean) || d.location.toLowerCase().includes(queryClean));

          if (!matchName && !matchBrand && !matchBody && !matchDesc && !matchDealer) {
            return false;
          }
        }

        if (currentCondition === 'bekas') {
          if (!model.dealers.some(d => d.condition.toLowerCase().includes('bekas'))) return false;
        } else if (currentCondition === 'baru') {
          if (!model.dealers.some(d => d.condition.toLowerCase().includes('baru'))) return false;
        }

        if (selectedBrands.length > 0) {
          if (!selectedBrands.some(b => model.brand.toLowerCase().includes(b.toLowerCase()))) return false;
        }

        if (selectedBodyTypes.length > 0) {
          if (!selectedBodyTypes.some(bt => model.bodyType.toLowerCase().includes(bt.toLowerCase()))) return false;
        }

        const startingPriceJuta = model.startingPrice / 1000000;
        if (minPriceVal !== null && !isNaN(minPriceVal)) {
          if (startingPriceJuta < minPriceVal) return false;
        }
        if (maxPriceVal !== null && !isNaN(maxPriceVal)) {
          if (startingPriceJuta > maxPriceVal) return false;
        }

        if (selectedLocations.length > 0) {
          if (!model.dealers.some(d => selectedLocations.some(loc => d.location.toLowerCase().includes(loc.toLowerCase())))) return false;
        }

        return true;
      });

      // 2. Filter Dealers
      let matchingDealers = dealersMaster.filter(dealer => {
        if (queryClean.length > 0) {
          const matchName = dealer.name.toLowerCase().includes(queryClean);
          const matchLoc = dealer.location.toLowerCase().includes(queryClean);
          const matchDesc = dealer.description.toLowerCase().includes(queryClean);
          const matchBadge = dealer.badges ? dealer.badges.some(b => b.toLowerCase().includes(queryClean)) : false;

          if (!matchName && !matchLoc && !matchDesc && !matchBadge) return false;
        }

        if (selectedLocations.length > 0) {
          if (!selectedLocations.some(loc => dealer.location.toLowerCase().includes(loc.toLowerCase()))) return false;
        }

        return true;
      });

      // 3. Sorting
      if (currentSort === 'price-asc') {
        matchingCars.sort((a, b) => a.startingPrice - b.startingPrice);
      } else if (currentSort === 'price-desc') {
        matchingCars.sort((a, b) => b.startingPrice - a.startingPrice);
      } else if (currentSort === 'name-asc') {
        matchingCars.sort((a, b) => a.name.localeCompare(b.name));
      } else if (currentSort === 'name-desc') {
        matchingCars.sort((a, b) => b.name.localeCompare(a.name));
      } else if (currentSort === 'dealers-desc') {
        matchingCars.sort((a, b) => b.dealers.length - a.dealers.length);
      }

      // 4. Update Badges & Counts
      if (carsCountBadge) carsCountBadge.textContent = matchingCars.length;
      if (dealersCountBadge) dealersCountBadge.textContent = matchingDealers.length;

      if (searchStatsText) {
        let textParts = [];
        if (matchingCars.length > 0) textParts.push(`<strong>${matchingCars.length}</strong> mobil`);
        if (matchingDealers.length > 0) textParts.push(`<strong>${matchingDealers.length}</strong> dealer`);

        if (textParts.length > 0) {
          let summaryStr = `Menampilkan ${textParts.join(' dan ')}`;
          if (queryClean.length > 0) {
            summaryStr += ` untuk "<strong>${escapeHTML(currentQuery)}</strong>"`;
          }
          searchStatsText.innerHTML = summaryStr;
        } else {
          searchStatsText.innerHTML = `Tidak ada hasil pencarian untuk "<strong>${escapeHTML(currentQuery)}</strong>"`;
        }
      }

      // 5. Render Cars
      if (carsGrid) {
        if (matchingCars.length > 0) {
          carsGrid.innerHTML = matchingCars.map(model => {
            const isFav = wishlist.has(model.id);
            const totalDealers = model.dealers.length;
            const minPrice = model.priceRangeDisplay ? model.priceRangeDisplay.split('-')[0].trim() : `Rp ${Math.round(model.startingPrice / 1000000)} JT`;

            return `
              <div class="car-card">
                <div class="car-card-img">
                  <img src="${model.image}" alt="${model.name}" loading="lazy">
                  <button class="wishlist-btn ${isFav ? 'active' : ''}" data-id="${model.id}" aria-label="Favorit">
                    <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
                  </button>
                </div>
                <div class="car-card-body">
                  <h3 class="car-card-title">${model.name}</h3>
                  <div class="card-specs-list">
                    <div class="card-spec-item"><i class="bi bi-shop"></i> <span>${totalDealers} Dealer</span></div>
                    <div class="card-spec-item"><i class="bi bi-gear"></i> <span>${model.specs.transmission}</span></div>
                    <div class="card-spec-item"><i class="bi bi-people"></i> <span>${model.specs.seats}</span></div>
                  </div>
                </div>
                <div class="car-card-footer">
                  <div class="card-price-block">
                    <span class="card-price-label">MULAI DARI</span>
                    <strong class="card-price-val">${minPrice}</strong>
                  </div>
                  <a href="detail.html?id=${model.id}" class="btn-card-detail">Detail</a>
                </div>
              </div>
            `;
          }).join('');

          carsGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              const id = btn.getAttribute('data-id');
              if (wishlist.has(id)) {
                wishlist.delete(id);
                btn.classList.remove('active');
                btn.querySelector('i').className = 'bi bi-heart';
                showToast('Dihapus dari wishlist');
              } else {
                wishlist.add(id);
                btn.classList.add('active');
                btn.querySelector('i').className = 'bi bi-heart-fill';
                showToast('Ditambahkan ke wishlist');
              }
              localStorage.setItem('rrw_wishlist', JSON.stringify([...wishlist]));
            });
          });
        } else {
          carsGrid.innerHTML = '';
        }
      }

      // 6. Render Dealers
      if (dealersGrid) {
        if (matchingDealers.length > 0) {
          dealersGrid.innerHTML = matchingDealers.map(d => {
            const totalUnits = carModels.reduce((acc, m) => {
              return acc + m.dealers.filter(u => (u.dealerName.toLowerCase() === d.name.toLowerCase() || (u.dealerId && u.dealerId.includes(d.id)))).length;
            }, 0);

            return `
              <div class="search-dealer-card">
                <div>
                  <div class="search-dealer-top">
                    <div class="search-dealer-icon-lg">
                      <i class="bi ${d.avatarIcon}"></i>
                    </div>
                    <div class="search-dealer-info">
                      <h4>${d.name} ${d.isVerified ? '<i class="bi bi-patch-check-fill text-success" title="Terverifikasi"></i>' : ''}</h4>
                      <div class="search-dealer-location">
                        <i class="bi bi-geo-alt-fill text-accent"></i> ${d.location}
                      </div>
                    </div>
                  </div>

                  <div class="search-dealer-stats-row">
                    <span><i class="bi bi-star-fill text-warning me-1"></i><strong>${d.rating}</strong> (${d.reviewsCount} Ulasan)</span>
                    <span>â€¢</span>
                    <span><i class="bi bi-car-front-fill text-accent me-1"></i><strong>${totalUnits}</strong> Unit Stok</span>
                  </div>

                  <div class="search-dealer-badge-tags">
                    ${d.badges ? d.badges.slice(0, 3).map(b => `<span class="dealer-tag">${b}</span>`).join('') : ''}
                  </div>
                </div>

                <div class="search-dealer-actions">
                  <a href="dealer-detail.html?id=${d.id}" class="btn-dealer-visit">
                    Kunjungi Dealer <i class="bi bi-arrow-right ms-1"></i>
                  </a>
                  <a href="https://wa.me/${d.whatsappNumber}?text=Halo%20${encodeURIComponent(d.name)},%20saya%20tertarik%20melihat%20stok%20mobil%20di%20Garazi." target="_blank" class="btn-dealer-wa" title="Hubungi via WhatsApp">
                    <i class="bi bi-whatsapp"></i>
                  </a>
                </div>
              </div>
            `;
          }).join('');
        } else {
          dealersGrid.innerHTML = '';
        }
      }

      // 7. Section Visibility
      const hasCars = matchingCars.length > 0;
      const hasDealers = matchingDealers.length > 0;

      if (carsSection) {
        if (currentMode === 'all' || currentMode === 'cars') {
          carsSection.style.display = hasCars ? 'block' : 'none';
        } else {
          carsSection.style.display = 'none';
        }
      }

      if (dealersSection) {
        if (currentMode === 'all' || currentMode === 'dealers') {
          dealersSection.style.display = hasDealers ? 'block' : 'none';
        } else {
          dealersSection.style.display = 'none';
        }
      }

      // 8. Empty State Visibility
      const showEmpty = (!hasCars && !hasDealers) ||
        (currentMode === 'cars' && !hasCars) ||
        (currentMode === 'dealers' && !hasDealers);

      if (emptyState) {
        emptyState.classList.toggle('d-none', !showEmpty);
      }

      // 9. Active Filter Badges
      renderActiveFilterBadges();

      // 10. Sync URL Params
      updateURLParams();
    }

    function renderActiveFilterBadges() {
      if (!activeFiltersWrap) return;
      let badgesHTML = '';

      if (currentQuery) {
        badgesHTML += `<span class="active-filter-badge">Kata Kunci: "${escapeHTML(currentQuery)}" <i class="bi bi-x-circle-fill" data-remove="query"></i></span>`;
      }
      if (currentCondition !== 'all') {
        badgesHTML += `<span class="active-filter-badge">Kondisi: ${currentCondition === 'bekas' ? 'Mobil Bekas' : 'Mobil Baru'} <i class="bi bi-x-circle-fill" data-remove="condition"></i></span>`;
      }
      selectedBrands.forEach(b => {
        badgesHTML += `<span class="active-filter-badge">Merek: ${b} <i class="bi bi-x-circle-fill" data-remove="brand" data-val="${b}"></i></span>`;
      });
      selectedBodyTypes.forEach(bt => {
        badgesHTML += `<span class="active-filter-badge">Bodi: ${bt} <i class="bi bi-x-circle-fill" data-remove="bodyType" data-val="${bt}"></i></span>`;
      });
      selectedLocations.forEach(loc => {
        badgesHTML += `<span class="active-filter-badge">Lokasi: ${loc} <i class="bi bi-x-circle-fill" data-remove="location" data-val="${loc}"></i></span>`;
      });
      if (minPriceVal || maxPriceVal) {
        badgesHTML += `<span class="active-filter-badge">Harga: ${minPriceVal ? 'Min ' + minPriceVal + 'JT' : ''} ${maxPriceVal ? 'Max ' + maxPriceVal + 'JT' : ''} <i class="bi bi-x-circle-fill" data-remove="price"></i></span>`;
      }

      activeFiltersWrap.innerHTML = badgesHTML;

      activeFiltersWrap.querySelectorAll('.active-filter-badge i').forEach(icon => {
        icon.addEventListener('click', () => {
          const type = icon.getAttribute('data-remove');
          const val = icon.getAttribute('data-val');

          if (type === 'query') {
            currentQuery = '';
            if (heroInput) heroInput.value = '';
            if (navInput) navInput.value = '';
            if (heroClearBtn) heroClearBtn.style.display = 'none';
          } else if (type === 'condition') {
            currentCondition = 'all';
            document.querySelectorAll('.chip-toggle-group .btn-chip').forEach(b => b.classList.toggle('active', b.getAttribute('data-condition') === 'all'));
          } else if (type === 'brand') {
            selectedBrands = selectedBrands.filter(b => b !== val);
            document.querySelectorAll('.filter-brand-cb').forEach(cb => { if (cb.value === val) cb.checked = false; });
          } else if (type === 'bodyType') {
            selectedBodyTypes = selectedBodyTypes.filter(b => b !== val);
            document.querySelectorAll('.filter-body-cb').forEach(cb => { if (cb.value === val) cb.checked = false; });
          } else if (type === 'location') {
            selectedLocations = selectedLocations.filter(l => l !== val);
            document.querySelectorAll('.filter-location-cb').forEach(cb => { if (cb.value === val) cb.checked = false; });
          } else if (type === 'price') {
            minPriceVal = null;
            maxPriceVal = null;
            if (minPriceInput) minPriceInput.value = '';
            if (maxPriceInput) maxPriceInput.value = '';
          }

          performSearch();
        });
      });
    }

    function updateURLParams() {
      const params = new URLSearchParams();
      if (currentQuery) params.set('q', currentQuery);
      if (currentMode !== 'all') params.set('mode', currentMode);
      if (currentCondition !== 'all') params.set('condition', currentCondition);
      if (selectedBrands.length > 0) params.set('brand', selectedBrands.join(','));
      if (selectedBodyTypes.length > 0) params.set('bodyType', selectedBodyTypes.join(','));
      if (selectedLocations.length > 0) params.set('location', selectedLocations.join(','));
      if (minPriceVal) params.set('minPrice', minPriceVal);
      if (maxPriceVal) params.set('maxPrice', maxPriceVal);
      if (currentSort !== 'relevance') params.set('sort', currentSort);

      const newRelativePathQuery = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
      history.replaceState(null, '', newRelativePathQuery);
    }

    function escapeHTML(str) {
      return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
      );
    }

    function renderSponsoredCars(filterTag = 'all') {
      const sponsoredTrack = document.getElementById('sponsoredCarsTrack');
      if (!sponsoredTrack) return;

      const sponsoredImages = [
        'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_55 PM.png',
        'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_26_59 PM.png',
        'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_02 PM.png',
        'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_03 PM.png',
        'assets/Mobil terverifikasi/ChatGPT Image Aug 12, 2026, 09_27_05 PM.png'
      ];

      let filteredList = carModels;
      if (filterTag !== 'all') {
        const tagLower = filterTag.toLowerCase();
        filteredList = carModels.filter(m => {
          if (m.bodyType.toLowerCase() === tagLower) return true;
          if (tagLower === 'bekas' && m.conditionTag && m.conditionTag.toLowerCase().includes('bekas')) return true;
          if (tagLower === 'baru' && m.conditionTag && m.conditionTag.toLowerCase().includes('baru')) return true;
          return false;
        });

        if (filteredList.length === 0) filteredList = carModels;
      }

      const sponsoredCars = filteredList.slice(0, 6);
      sponsoredTrack.innerHTML = sponsoredCars.map((model, idx) => {
        const minPrice = model.priceRangeDisplay ? model.priceRangeDisplay.split('-')[0].trim() : `Rp ${Math.round(model.startingPrice / 1000000)} JT`;
        const firstDealer = model.dealers && model.dealers.length > 0 ? model.dealers[0].dealerName : 'Official Dealer';
        const imgPath = sponsoredImages[idx % sponsoredImages.length];

        return `
          <div class="sponsored-card">
            <div class="sponsored-img-box">
              <img src="${imgPath}" alt="${model.name}" loading="lazy">
            </div>
            <div class="sponsored-info-body">
              <h4 class="sponsored-car-name">${model.name}</h4>
              <div class="sponsored-dealer-line">
                <i class="bi bi-shop"></i> ${firstDealer}
              </div>
            </div>
            <div class="sponsored-footer">
              <div class="sponsored-price">${minPrice}</div>
              <a href="detail.html?id=${model.id}" class="btn-sponsored-cta">Lihat Unit <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        `;
      }).join('');

      const btnSlidePrev = document.getElementById('btnSlidePrev');
      const btnSlideNext = document.getElementById('btnSlideNext');

      if (btnSlidePrev) {
        btnSlidePrev.onclick = () => {
          sponsoredTrack.scrollBy({ left: -290, behavior: 'smooth' });
        };
      }
      if (btnSlideNext) {
        btnSlideNext.onclick = () => {
          sponsoredTrack.scrollBy({ left: 290, behavior: 'smooth' });
        };
      }
    }

    document.querySelectorAll('#sponsoredFilterChips .sponsored-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sponsoredFilterChips .sponsored-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter') || 'all';
        renderSponsoredCars(filterVal);
      });
    });

    renderSponsoredCars();
    performSearch();
  }

  // Initial Load
  renderCarModels('all');
  renderVerifiedDealersDirectory();
  renderVerifiedDealerCars('all');
});

// ==========================================================================
// Global: Dealer Detail Toggle (used by dynamic onclick in dealer cards)
// ==========================================================================
function toggleDealerDetail(cardId) {
  const panel = document.getElementById(cardId);
  const btn = panel ? panel.closest('.dealer-listing-card').querySelector('.dealer-toggle-btn') : null;
  if (!panel) return;

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.style.maxHeight = panel.scrollHeight + 'px';
    requestAnimationFrame(() => {
      panel.style.maxHeight = '0';
    });
    panel.classList.remove('open');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.querySelector('.dealer-toggle-label').textContent = 'Detail';
    }
  } else {
    panel.style.maxHeight = '0';
    panel.classList.add('open');
    panel.style.maxHeight = panel.scrollHeight + 'px';
    if (btn) {
      btn.setAttribute('aria-expanded', 'true');
      btn.querySelector('.dealer-toggle-label').textContent = 'Tutup';
    }
  }
}

