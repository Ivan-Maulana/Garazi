// ==========================================================================
// Garazi - Dataset (carModels, dealersMaster, comingSoonCars)
// Extracted from the legacy vanilla-JS implementation.
// ==========================================================================

// Auto-extracted from js/script.js & js/coming-soon.js

export const dealersMaster = [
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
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
      bannerImage: '/assets/hero/Zooming_out_view_202608121356.jpeg',
      avatarIcon: 'bi-trophy-fill',
      description: 'Dealer utama kendaraan pribadi dan operasional usaha di Jember. Garansi unit bukan bekas banjir, lulus cek fisik polda, dan siap pakai.',
      badges: ['Mitra Dealer', 'Cek Fisik Polda Clear', 'DP Ringan Angsuran Murah']
    }
  ];

export const carModels = [
    {
      id: 'honda-hrv',
      name: 'Honda HR-V 1.5 SE',
      brand: 'Honda',
      bodyType: 'SUV',
      startingPrice: 285000000,
      priceRangeDisplay: 'Rp 285 JT - Rp 375 JT',
      image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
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
        { name: 'Honda SENSING', icon: 'bi-shield-check', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'Magic Seats', icon: 'bi-layout-three-columns', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'LED Sequential', icon: 'bi-lightning-charge', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Full Digital Cluster', icon: 'bi-speedometer2', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' }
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
      image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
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
        { name: 'Toyota Safety Sense', icon: 'bi-shield-check', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Wireless Charger', icon: 'bi-battery-charging', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Rear Seat Entertainment', icon: 'bi-tv', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'Fleksibel 7 Seater', icon: 'bi-person-check', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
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
      image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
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
        { name: 'Electric Parking Brake', icon: 'bi-stop-circle', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'EPB Brake Auto Hold', icon: 'bi-record-circle', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Ground Clearance 220mm', icon: 'bi-arrow-up', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Kabin Peredam Tingkat Lanjut', icon: 'bi-volume-mute', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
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
      image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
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
        { name: 'Ultra-Fast 800V Charging', icon: 'bi-lightning-charge', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Vehicle-to-Load (V2L)', icon: 'bi-plug', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Parametric Pixel Design', icon: 'bi-grid-3x3', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'E-GMP Platform', icon: 'bi-cpu', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' }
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
      image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg',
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
        { name: 'AMG Performance 4MATIC+', icon: 'bi-gear-wide-connected', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'Nappa Leather Interior', icon: 'bi-vector-pen', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'AIR BODY CONTROL', icon: 'bi-cloud', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Widescreen Cockpit', icon: 'bi-display', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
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
      image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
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
        { name: 'Jok Kulit Premium', icon: 'bi-person-check', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'AC Dual Zone Otomatis', icon: 'bi-thermometer-half', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'Power Backdoor Kick Sensor', icon: 'bi-bootstrap', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Downhill Assist Control', icon: 'bi-arrow-down-square', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' }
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
      image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg',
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
        { name: 'Mesin Boxer 9.000 RPM', icon: 'bi-speedometer2', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'PCCB Ceramic Brake', icon: 'bi-record-circle', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg' },
        { name: 'PASM Suspension', icon: 'bi-sliders', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' },
        { name: 'Touring Package', icon: 'bi-gem', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' }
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
      image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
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
        { name: 'M xDrive Cerdas', icon: 'bi-gear-wide-connected', image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png' },
        { name: 'M Carbon Bucket Seats', icon: 'bi-person-check', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg' },
        { name: 'M Adaptive Suspension', icon: 'bi-sliders', image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg' },
        { name: 'Harman Kardon Audio', icon: 'bi-music-note-beamed', image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg' }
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

export const comingSoonCars = [
  {
    id: 'coming-toyota-inova-2027',
    brand: 'Toyota',
    name: 'All New Innova Hybrid 2027',
    image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'MPV Hybrid',
    launchDate: 'Q4 2026',
    description: 'Generasi terbaru MPV premium hybrid dengan kabin lebih luas dan fitur keselamatan ADAS terlengkap.'
  },
  {
    id: 'coming-honda-crv-rs',
    brand: 'Honda',
    name: 'Honda CR-V RS e:HEV',
    image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
    bodyType: 'SUV Hybrid',
    launchDate: 'Q4 2026',
    description: 'SUV hybrid elegan dengan desain sporty RS, konsumsi BBM super irit, dan kabin berteknologi tinggi.'
  },
  {
    id: 'coming-mitsubishi-pajero',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Pajero Sport Facelift',
    image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'SUV Tangguh',
    launchDate: 'Q3 2026',
    description: 'SUV 7-seater legendaris dengan mesin diesel bertenaga dan sistem 4WD canggih untuk segala medan.'
  },
  {
    id: 'coming-hyundai-ioniq-9',
    brand: 'Hyundai',
    name: 'Hyundai Ioniq 9',
    image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
    bodyType: 'SUV Listrik',
    launchDate: 'Q3 2026',
    description: 'SUV listrik 7-seater dengan jarak tempuh hingga 600 km, kabin ultra-modern, dan pengisian super cepat.'
  },
  {
    id: 'coming-mercedes-eqe',
    brand: 'Mercedes-Benz',
    name: 'Mercedes-Benz EQE AMG Line',
    image: '/assets/Foto produk/Changing_car_in_photoshoot_202608121621.jpeg',
    bodyType: 'Sedan Listrik',
    launchDate: 'Q4 2026',
    description: 'Sedan listrik premium dengan AMG Line styling, layar Hyperscreen futuristik, dan kenyamanan kelas atas.'
  },
  {
    id: 'coming-porsche-cayenne',
    brand: 'Porsche',
    name: 'Porsche Cayenne 2027',
    image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620 (1).jpeg',
    bodyType: 'Luxury SUV',
    launchDate: 'Q3 2026',
    description: 'Luxury SUV dengan performa khas Porsche, handling presisi, dan interior sporty mewah.'
  },
  {
    id: 'coming-bmw-x3-2027',
    brand: 'BMW',
    name: 'BMW X3 M50 2027',
    image: '/assets/Foto produk/ChatGPT Image Aug 12, 2026, 04_15_45 PM.png',
    bodyType: 'SUV Sport',
    launchDate: 'Q4 2026',
    description: 'SUV sport dengan mesin 3.0L bertenaga, teknologi iDrive terbaru, dan desain agresif modern.'
  },
  {
    id: 'coming-avanza-baru',
    brand: 'Toyota',
    name: 'Toyota Veloz Hybrid',
    image: '/assets/Foto produk/Replace_car_in_photoshoot_202608121620.jpeg',
    bodyType: 'MPV Hybrid',
    launchDate: 'Q3 2026',
    description: 'MPV keluarga dengan teknologi hybrid pertama di kelasnya, irit dan ramah lingkungan.'
  }
];
