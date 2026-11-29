/* ==========================================================
   data.js — Ridho Arya Farliando PORTFOLIO
   Tema: Slate & Teal (profesional)
   Bahasa: Indonesia
   Sumber isi: CV Ridho Arya Farliando
   ========================================================== */

window.SITE = {
  // ========================================================
  // IDENTITAS
  // ========================================================
  owner: {
    name: 'Ridho Arya Farliando',
    brand: 'ridhoarya.com',
    strapText: 'Ridho Arya Farliando',
  },

  // ========================================================
  // METADATA WEBSITE & TEMA
  // ========================================================
  meta: {
    title: 'Ridho Arya Farliando | Portofolio Sistem Informasi',

    description:
      'Portofolio Ridho Arya Farliando, lulusan S1 Sistem Informasi Universitas Muhammadiyah Riau dengan IPK 3,84/4,00. Memiliki kompetensi dalam analisis kebutuhan dan proses bisnis, pengembangan sistem informasi berbasis web, pengelolaan data, serta perancangan UI/UX.',

    themeColor: '#F7F9FB',

    colors: {
      bg: '#F7F9FB',
      bg2: '#EEF3F6',
      surface: '#FFFFFF',
      surface2: '#EEF3F6',
      text: '#1B2A36',
      muted: '#566574',
      accent: '#0F5C6E',
      accent2: '#3A8CA0',
      cyan: '#2F8397',
    },
  },

  // ========================================================
  // HERO SECTION
  // ========================================================
  hero: {
    welcome: 'Halo, Saya Ridho Arya Farliando.',

    headline: 'Information Systems | Web Development | UI/UX Design',

    description:
      'Fresh graduate S1 Sistem Informasi Universitas Muhammadiyah Riau dengan IPK 3,84/4,00. Memiliki pengalaman dalam analisis kebutuhan pengguna, analisis dan perancangan sistem informasi, pengembangan aplikasi web menggunakan PHP, Laravel, dan MySQL, serta perancangan UI/UX menggunakan Figma.',

    roles: ['Web Development', 'System Analysis', 'Business Process Analysis', 'UI/UX Design'],

    primaryButton: 'Jelajahi Proyek Saya',
    secondaryButton: 'Hubungi Saya',
  },

  // ========================================================
  // NAVIGASI & LABEL SECTION
  // ========================================================
  labels: {
    nav: {
      home: 'Beranda',
      about: 'Tentang Saya',
      portfolio: 'Portofolio',
      contact: 'Kontak',
    },

    aboutTitle: 'Tentang Saya',
    educationTitle: 'Pendidikan',
    organizationalTitle: 'Pengalaman Organisasi',
    experienceTitle: 'Pengalaman Kerja',
    portfolioTitle: 'Portofolio Saya',

    contactTitle: 'Mari Terhubung',
    contactPanelTitle: 'Hubungi Saya',

    contactIntro: 'Memiliki proyek, peluang profesional, atau ide untuk didiskusikan? Saya terbuka untuk berkomunikasi, berkolaborasi, dan mengembangkan solusi bersama.',

    findMe: 'Temukan Saya',

    findMeIntro: 'Terhubung dengan saya untuk membahas peluang profesional, kolaborasi, maupun diskusi seputar teknologi dan pengembangan sistem informasi.',

    findMeLabel: 'TERHUBUNG DENGAN SAYA',

    portfolioMore: 'Jelajahi GitHub Saya',
    portfolioMoreUrl: '',

    formName: 'Nama',
    formEmail: 'Email',
    formMessage: 'Pesan',
    formSubmit: 'Kirim Pesan',

    namePlaceholder: 'Masukkan nama Anda',
    emailPlaceholder: 'Masukkan email Anda',
    messagePlaceholder: 'Tuliskan pesan Anda di sini...',

    footerNav: ['Beranda', 'Tentang Saya', 'Portofolio', 'Kontak'],

    backToTop: 'Kembali ke Atas',
  },

  // Kompatibilitas dengan hero.js (dipakai jika hero.roles kosong)
  roles: ['Analisis Kebutuhan & Sistem', 'Pengembangan Sistem Informasi', 'Pengelolaan Data', 'Perancangan UI/UX'],

  // ========================================================
  // KARTU PROFIL
  // Taruh gambar kartu di assets/images/lanyard.png.
  // Jika file belum ada, kartu cadangan otomatis ditampilkan.
  // ========================================================
  card: {
    image: 'assets/images/lanyard.png',
  },

  // ========================================================
  // TENTANG SAYA
  // ========================================================
  about: {
    lead: 'Fresh graduate S1 Sistem Informasi Universitas Muhammadiyah Riau dengan IPK 3,84/4,00. Memiliki kompetensi dalam analisis dan perancangan sistem informasi, pengembangan aplikasi web, pengelolaan data, serta desain UI/UX. Berpengalaman terlibat dalam pengembangan sistem, mulai dari identifikasi permasalahan, analisis kebutuhan pengguna, pemodelan proses, perancangan solusi, implementasi, hingga pengujian. Terbiasa menggunakan PHP, Laravel, MySQL, dan Figma dalam pengerjaan proyek. Memiliki kemampuan berpikir analitis, problem solving, komunikasi, dan kolaborasi, serta karakter adaptif, teliti, dan bertanggung jawab.',

    pillars: [
      {
        title: 'Web Development & System Development',

        description:
          'Memiliki pengalaman mengembangkan aplikasi web menggunakan PHP, Laravel, dan MySQL. Memahami implementasi fitur, pengelolaan basis data, pengaturan hak akses pengguna, serta pengujian fungsional aplikasi menggunakan Black Box Testing.',
      },

      {
        title: 'System Analysis & UI/UX Design',

        description:
          'Mampu mengidentifikasi permasalahan, menganalisis kebutuhan pengguna, dan memodelkan sistem menggunakan UML. Memiliki pengalaman menyusun User Flow, Information Architecture, Wireframe, High-Fidelity UI, Design System, serta Interactive Prototype menggunakan Figma.',
      },

      {
        title: 'Data Management & Documentation',

        description: 'Memiliki pengalaman dalam administrasi, verifikasi, pengelolaan, dan pengarsipan data. Memahami penyusunan dokumentasi serta rekapitulasi informasi untuk mendukung kebutuhan operasional dan pelaporan.',
      },
    ],
  },

  // ========================================================
  // MEDIA SOSIAL
  // Tambahkan URL profil yang sebenarnya jika sudah tersedia.
  // ========================================================
  socials: [
    // {
    //   label: 'LinkedIn',
    //   icon: 'i-linkedin',
    //   url: 'https://www.linkedin.com/in/profil-anda'
    // },
    // {
    //   label: 'GitHub',
    //   icon: 'i-github',
    //   url: 'https://github.com/username-anda'
    // }
  ],

  email: 'ridhofrliando77@gmail.com',

  contact: {
    endpoint: '',
    subject: 'Pesan dari Portofolio Ridho Arya Farliando',
  },

  cv: {
    eyebrow: 'Digital Curriculum Vitae',
    title: 'Get to Know Me Better',
    description: 'Pindai QR Code atau klik tombol untuk melihat CV saya.',
    buttonText: 'View My CV',
    url: 'https://drive.google.com/file/d/1qskN1EPpIqqYciinC5EwJhhUVXrmmYEu/view?usp=sharing',
    baseUrl: '', // isi domain asli setelah deploy, mis. 'https://namadomain.com'
  },

  // ========================================================
  // PENDIDIKAN
  // Format subtitle: 'Program | Rincian 1 | Rincian 2'
  // ========================================================
  education: [
    {
      title: 'Universitas Muhammadiyah Riau',

      subtitle: 'S1 Sistem Informasi | IPK 3,84/4,00 | Skripsi: Analisis User Experience Fitur Checkout pada Aplikasi Alfagift Menggunakan Google HEART Framework dengan Pendekatan Goals-Signals-Metrics',

      period: '2022 – 2026',
      logo: 'assets/logos/umri.png',
    },

    {
      title: 'SMKN 2 Penerbangan Bukit Batu Pekanbaru',

      subtitle: 'Airframe Powerplant | Nilai: 83,64',

      period: '2019 – 2022',
      logo: 'assets/logos/LOGO SEKOLAH.png',
    },
  ],

  // ========================================================
  // ORGANISASI & KEPANITIAAN
  // ========================================================
  organizational: [
    {
      title: 'Himpunan Mahasiswa Sistem Informasi (HIMA SI)',

      subtitle:
        'Staf Departemen Komunikasi dan Informasi (KOMINFO) | Membuat dan menyebarkan lebih dari 15 konten informasi melalui Instagram dan TikTok, mendukung dokumentasi lebih dari 10 program kerja, berkoordinasi dengan 5 departemen lain, serta mendesain PDL HIMA SI Kabinet Dharma Karsa untuk lebih dari 80 anggota.',

      period: '2024 – 2025',
      logo: 'assets/logos/himasi.png',
    },

    {
      title: 'Himpunan Mahasiswa Sistem Informasi (HIMA SI)',

      subtitle: 'Staf Divisi Minat dan Bakat | Mendukung lebih dari 5 program kerja dengan jumlah peserta lebih dari 70 orang, menyalurkan aspirasi mahasiswa, serta membantu koordinasi teknis dan persiapan kegiatan divisi.',

      period: '2023 – 2024',
      logo: 'assets/logos/himasi.png',
    },

    {
      title: 'Kepanitiaan Kegiatan Kampus dan Organisasi',

      subtitle: 'Panitia dalam 7 kegiatan | KKSI VII (2025/2026), RADIUS, LDO, PO, dan PKKMB (2024/2025), serta PKKMB dan KKSI VI (2023/2024).',

      period: '2023 – 2026',
      logo: 'assets/logos/himasi.png',
    },
  ],

  // ========================================================
  // PENGALAMAN KERJA
  // ========================================================
  experience: [
    {
      title: 'PT Global Jet Express (J&T Express Indonesia) — Pekanbaru',

      subtitle:
        'Freelance Processing | Menangani penyortiran lebih dari 2.000 paket berdasarkan lebih dari 50 wilayah atau rute tujuan. Mengelompokkan paket sesuai tujuan distribusi untuk mendukung ketepatan proses penyortiran dan kelancaran operasional gudang.',

      period: 'Maret 2026',
      logo: 'assets/logos/jnt.png',
    },

    {
      title: 'Kartama Carwash — Pekanbaru',

      subtitle:
        'Magang — Pengembangan Sistem Informasi Operasional | Menganalisis kebutuhan 4 peran pengguna dan mengembangkan aplikasi berbasis web menggunakan Laravel 10, PHP, dan MySQL dengan 11 tabel. Sistem mencakup pengaturan hak akses (RBAC), pencatatan transaksi, struk digital, pemantauan status pengerjaan, dan notifikasi WhatsApp.',

      period: 'Mei 2025 – Januari 2026',
      logo: 'assets/logos/kartama.jpeg',
    },

    {
      title: 'Perum Bulog Kantor Wilayah Riau & Kepri',

      subtitle:
        'Petugas Administrasi Lapangan Bantuan Pangan | Memverifikasi, menyusun, dan mengarsipkan lebih dari 300 data penerima bantuan pangan di Kelurahan Agrowisata, Rumbai Barat. Mendukung dokumentasi dan rekapitulasi penyaluran serta berkoordinasi dengan staf kantor kecamatan.',

      period: 'November 2025 – Desember 2025',
      logo: 'assets/logos/bulog.png',
    },
  ],

  // ========================================================
  // PORTOFOLIO
  // ========================================================
  portfolio: [
    // ------------------------------------------------------
    // 1. PROYEK
    // ------------------------------------------------------
    {
      id: 'projects',
      label: 'Proyek',
      icon: 'i-code',
      items: [
        {
          title: 'Kartama Carwash - Website Operasional Pencatatan Transaksi & Tracking',

          description: 'Aplikasi manajemen operasional berbasis web untuk mendukung pencatatan transaksi, pemantauan pengerjaan kendaraan, dan pengelolaan laporan pada Kartama Carwash.',

          summary:
            'Merancang dan mengembangkan sistem informasi operasional berbasis web untuk membantu digitalisasi proses pencatatan transaksi, pemantauan status pengerjaan kendaraan, dan pengelolaan laporan. Proyek mencakup identifikasi permasalahan, analisis kebutuhan pengguna, pemodelan sistem, perancangan antarmuka, implementasi menggunakan Laravel 10 dan MySQL, hingga pengujian fungsional.',

          features: [
            'Menganalisis 3 permasalahan pada proses pencatatan transaksi manual dan mengidentifikasi kebutuhan 4 peran pengguna, yaitu Owner, Kasir, Karyawan, dan Pelanggan.',

            'Menyusun dokumentasi perancangan sistem yang mencakup User Flow, Use Case Diagram, Activity Diagram, Sequence Diagram, Class Diagram, dan Information Architecture.',

            'Merancang lebih dari 30 wireframe dan lebih dari 30 desain antarmuka High-Fidelity UI sebagai acuan pengembangan aplikasi.',

            'Mengembangkan aplikasi menggunakan Laravel 10, PHP, dan MySQL dengan struktur 11 tabel dalam satu basis data.',

            'Mengimplementasikan Role-Based Access Control (RBAC) untuk mengatur hak akses berdasarkan 4 peran pengguna.',

            'Mengembangkan fitur pengelolaan transaksi yang mencakup pencatatan transaksi, penerbitan struk digital, pemantauan status pengerjaan, laporan penjualan, dan perhitungan upah karyawan.',

            'Mengintegrasikan notifikasi WhatsApp untuk menyampaikan pembaruan status pengerjaan kendaraan kepada pelanggan.',

            'Melakukan Black Box Testing terhadap lebih dari 14 skenario pengujian. Seluruh skenario yang diuji memperoleh hasil sesuai dengan yang diharapkan.',
          ],

          image: 'assets/projects/ktm.png',

          images: ['assets/projects/ktm1.png', 'assets/projects/ktm2.png', 'assets/projects/ktm3.png'],

          imageAlt: 'Tampilan aplikasi manajemen operasional Kartama Carwash',

          tags: [
            'Laravel 10',
            'PHP',
            'MySQL',
            'Software Engineering',
            'Analisis Kebutuhan',
            'UML',
            'Information Architecture',
            'User Flow',
            'Wireframing',
            'High-Fidelity UI',
            'Role-Based Access Control',
            'Integrasi WhatsApp',
            'Black Box Testing',
          ],

          demo: '',
          repo: '',
        },

        // ------------------------------------------------------
        // SIMBEKA
        // ------------------------------------------------------
        {
          title: 'SIMBEKA - Sistem Informasi Bimbingan Konseling Berbasis Web',

          description: 'Sistem informasi berbasis web untuk mendigitalisasi pengelolaan layanan bimbingan konseling, data konseling siswa, rekam jejak, dan penjadwalan konseling di SMK Muhammadiyah 3 Pekanbaru.',

          summary:
            'Terlibat dalam keseluruhan proses pengembangan Sistem Informasi Bimbingan Konseling (SIMBEKA) untuk membantu digitalisasi administrasi dan layanan Bimbingan Konseling di SMK Muhammadiyah 3 Pekanbaru. Kontribusi mencakup identifikasi permasalahan, komunikasi dengan stakeholder, analisis kebutuhan pengguna, pemodelan sistem menggunakan UML, perancangan antarmuka, pengembangan sistem berbasis web, serta pengujian fungsional. Pengembangan menggunakan model Prototype dengan PHP, Laravel, dan MySQL.',

          features: [
            'Mengidentifikasi permasalahan administrasi dan pengarsipan data bimbingan konseling yang sebelumnya dilakukan secara konvensional.',

            'Melakukan komunikasi dan penggalian informasi bersama stakeholder untuk memahami proses bisnis, kendala administrasi, serta kebutuhan pengguna pada Unit Bimbingan Konseling.',

            'Menganalisis kebutuhan fungsional sistem dan mengidentifikasi kebutuhan berdasarkan peran serta hak akses pengguna.',

            'Menerapkan model Prototype sebagai metode pengembangan sistem melalui tahapan komunikasi, perencanaan, pemodelan, konstruksi, dan evaluasi prototype.',

            'Menyusun pemodelan sistem menggunakan Unified Modeling Language (UML), meliputi Use Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram.',

            'Merancang antarmuka UI/UX sebagai acuan visual dan interaksi pengguna dalam sistem informasi bimbingan konseling.',

            'Mengembangkan sistem informasi berbasis web menggunakan PHP, Laravel, dan MySQL berdasarkan hasil analisis kebutuhan serta rancangan sistem.',

            'Mengimplementasikan pengelolaan data konseling siswa untuk mendukung administrasi dan dokumentasi layanan Bimbingan Konseling.',

            'Mengembangkan fitur rekam jejak siswa untuk membantu Unit BK dalam melihat riwayat bimbingan dan konseling.',

            'Mengimplementasikan penjadwalan konseling secara digital agar pelaksanaan layanan Bimbingan Konseling lebih terorganisasi.',

            'Melakukan pengujian fungsional menggunakan metode Black Box Testing untuk memeriksa kesesuaian fungsi sistem dengan kebutuhan yang telah ditentukan.',
          ],

          image: 'assets/projects/bk1-front.png',

          images: ['assets/projects/bk1-front.png', 'assets/projects/bk2-front.png', 'assets/projects/bk3-front.png'],

          imageAlt: 'Sistem Informasi Bimbingan Konseling SIMBEKA',

          tags: ['PHP', 'Laravel', 'MySQL', 'Software Engineering', 'System Development', 'Model Prototype', 'Analisis Kebutuhan', 'UML', 'UI/UX Design', 'Sistem Informasi', 'Bimbingan Konseling', 'Black Box Testing'],

          demo: '',
          repo: '',

          publication: 'https://ejournal.sisfokomtek.org/index.php/jikom/article/view/2925/2092',
        },

        // ------------------------------------------------------
        // FORTY SEVEN LAUNDRY
        // ------------------------------------------------------
        {
          title: 'Forty Seven Laundry - Website Layanan Laundry',

          description: 'Website layanan laundry berbasis web untuk menyajikan informasi layanan, harga, dan promo serta memudahkan pelanggan melakukan pemesanan secara online.',

          summary:
            'Merancang dan mengembangkan website untuk Forty Seven Laundry Pekanbaru sebagai media informasi dan promosi layanan laundry secara digital. Website menyediakan informasi layanan dan harga, promo, serta pemesanan melalui integrasi WhatsApp untuk memudahkan pelanggan menghubungi pihak laundry dan memanfaatkan layanan antar-jemput.',

          features: [
            'Menganalisis kebutuhan website sebagai media informasi, promosi, dan pemesanan layanan laundry secara online.',

            'Menyusun struktur informasi dan merancang antarmuka website agar informasi perusahaan, layanan, harga, dan promo dapat disajikan secara terorganisasi.',

            'Berkontribusi dalam pengembangan website menggunakan HTML, CSS, JavaScript, Python, dan framework Flask.',

            'Menggunakan MongoDB sebagai basis data untuk mendukung penyimpanan dan pengelolaan data aplikasi.',

            'Mengembangkan penyajian informasi layanan laundry, termasuk layanan cuci komplet, setrika, dan cuci lipat.',

            'Menyajikan informasi harga dan promo agar pelanggan dapat mengetahui pilihan layanan yang tersedia.',

            'Mengintegrasikan tombol pemesanan dengan WhatsApp agar pelanggan dapat menghubungi pihak laundry secara langsung.',

            'Menyajikan informasi layanan antar-jemput untuk membantu pelanggan memahami pilihan layanan yang tersedia.',
          ],

          image: 'assets/projects/fsll-front.png',

          images: ['assets/projects/fsl2-front.png', 'assets/projects/fsl3-front.png', 'assets/projects/fsl4-front.png'],

          imageAlt: 'Website layanan dan pemesanan Forty Seven Laundry Pekanbaru',

          tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MongoDB', 'Web Development', 'Responsive Web Design', 'Database Management', 'WhatsApp Integration', 'Team Collaboration'],

          demo: '',
          repo: '',
        },

        // ------------------------------------------------------
        // RUANG ILMU
        // ------------------------------------------------------
        {
          title: 'Ruang Ilmu — Online Learning Platform UI/UX Design',

          description: 'Perancangan UI/UX aplikasi mobile kursus online untuk membantu pengguna menemukan kursus, memantau progres pembelajaran, dan melanjutkan aktivitas belajar.',

          summary:
            'Merancang aplikasi mobile kursus online dengan pendekatan user-centered design. Proses perancangan mencakup identifikasi permasalahan dan kebutuhan pengguna, penyusunan User Persona, User Flow, Information Architecture, Sitemap, Wireframe, Design System, High-Fidelity Design, hingga Interactive Prototype. Rancangan kemudian dievaluasi melalui User Acceptance Testing (UAT) untuk memeriksa kesesuaian alur dan fungsi antarmuka dengan kebutuhan pengguna.',

          features: [
            'Riset Pengguna & User Persona: Mengidentifikasi permasalahan terkait navigasi, pelacakan progres, dan kejelasan informasi kursus. Temuan dirangkum dalam persona “Ahmad”, mahasiswa Sistem Informasi berusia 22 tahun, yang membutuhkan akses cepat ke kursus dan kemudahan melanjutkan materi terakhir.',

            'User Flow & Information Architecture: Menyusun alur pengguna untuk proses Login/Registrasi, pendaftaran kursus, dan pembelajaran. Mengembangkan Sitemap untuk mengatur struktur halaman Beranda, Katalog Kursus, Detail Kursus, dan Kelas Saya.',

            'Wireframe & Design System: Membuat wireframe menggunakan Whimsical dan menyusun design system dengan gaya Clean Modern Flat Design dan Soft Card Elevation. Menggunakan font Inter, warna utama Sage/Olive Green (#606E59), aksen Light Mint Green (#E5FFD7), serta Soft Violet (#C486C1). Komponen kartu menggunakan radius 12 px dan ikon bergaya line art.',

            'High-Fidelity Design & Prototype: Mengembangkan desain high-fidelity dan prototype interaktif menggunakan Figma. Perancangan mencakup halaman Login, Beranda, Katalog Kursus, Detail Kursus, Kelas Saya, dan Profil, dengan navigasi bawah empat menu: Beranda, Kursus, Kelas Saya, dan Profil.',

            'UAT & Iterasi Desain: Melakukan User Acceptance Testing terhadap 5 skenario, yaitu Login & Registrasi, Dashboard, Halaman Kursus, Detail Kelas, dan Kelas Saya. Seluruh skenario memperoleh hasil Sukses. Melakukan iterasi desain dengan mengubah tombol “Lanjut Belajar” menjadi “Lihat Jadwal Kelas” serta menambahkan halaman Jadwal Kelas.',
          ],

          image: 'assets/projects/ruangilmu.png',

          images: [
            'assets/projects/designsystem.png',
            'assets/projects/sitemap.png',
            'assets/projects/userflow.png',
            'assets/projects/ruangilmu1.png',
            'assets/projects/ruangilmu2.png',
            'assets/projects/ruangilmu3.png',
            'assets/projects/ruangilmu4.png',
            'assets/projects/ruangilmu6.png',
          ],

          imageAlt: 'Perancangan UI/UX aplikasi kursus online Ruang Ilmu',

          tags: ['UI/UX Design', 'User Research', 'User Persona', 'User Flow', 'Information Architecture', 'Sitemap', 'Wireframing', 'Design System', 'High-Fidelity UI', 'Figma', 'Whimsical', 'Interactive Prototyping', 'UAT'],

          demo: 'https://www.figma.com/proto/sJz0UhOdz0DujzmJfG38JQ/Untitled?node-id=32-62&p=f&t=A8SNFrNO6GptmjQR-1&scaling=scale-down&content-scaling=responsive&page-id=1%3A25&starting-point-node-id=1%3A28',

          repo: '',
        },

        // ------------------------------------------------------
        // SKRIPSI
        // ------------------------------------------------------
        {
          title: 'Analisis User Experience Fitur Checkout Aplikasi Alfagift — Google HEART Framework',

          description: 'Penelitian kuantitatif deskriptif untuk mengevaluasi User Experience pada keseluruhan alur checkout aplikasi Alfagift menggunakan Google HEART Framework dan pendekatan Goals-Signals-Metrics (GSM).',

          summary:
            'Melakukan penelitian kuantitatif deskriptif untuk mengevaluasi pengalaman pengguna pada keseluruhan alur checkout aplikasi Alfagift, mulai dari keranjang belanja, penawaran promo, pengaturan pesanan, hingga pembayaran dan penyelesaian transaksi. Penelitian menggunakan lima dimensi Google HEART Framework untuk mengukur persepsi pengguna dan mengidentifikasi aspek pengalaman checkout yang perlu ditingkatkan.',

          features: [
            'Mengidentifikasi dan mengevaluasi pengalaman pengguna pada keseluruhan alur checkout Alfagift, yang mencakup keranjang belanja, penawaran promo, pengaturan pesanan, pembayaran, dan penyelesaian transaksi.',

            'Menyusun model evaluasi berdasarkan lima dimensi Google HEART Framework, yaitu Happiness, Engagement, Adoption, Retention, dan Task Success. Pendekatan Goals-Signals-Metrics (GSM) digunakan untuk merumuskan tujuan, indikator keberhasilan, dan metrik pengukuran.',

            'Menentukan kebutuhan sampel menggunakan rumus Lemeshow dengan hasil perhitungan 96,04 responden yang dibulatkan menjadi 100 responden. Pengambilan sampel menggunakan teknik Purposive Sampling dengan kriteria mahasiswa aktif Universitas Muhammadiyah Riau yang pernah melakukan transaksi melalui Alfagift.',

            'Menyusun instrumen penelitian menggunakan kuesioner skala Likert 4 poin dan melakukan Pilot Test terhadap 30 responden untuk menguji kelayakan instrumen sebelum pengumpulan data utama.',

            'Melakukan pengujian kualitas instrumen menggunakan Pearson Product Moment untuk uji validitas dan Cronbach’s Alpha untuk uji reliabilitas.',

            'Mengolah data menggunakan analisis kuantitatif deskriptif dengan menghitung persentase capaian berdasarkan perbandingan skor aktual dan skor ideal. Hasil pengukuran diinterpretasikan menggunakan garis kontinum dengan empat kategori penilaian.',

            'Menetapkan target capaian sebesar 70% pada setiap dimensi HEART melalui pendekatan Goals-Signals-Metrics. Hasil pengukuran menunjukkan Happiness 82,25%, Engagement 83,25%, Adoption 83,42%, Retention 76,17%, dan Task Success 81,25%.',

            'Memperoleh hasil evaluasi User Experience keseluruhan sebesar 81,32% dengan kategori Sangat Baik, melampaui target penelitian sebesar 70%. Adoption menjadi dimensi dengan capaian tertinggi, sedangkan Retention menjadi dimensi dengan capaian terendah.',

            'Mengidentifikasi aspek yang masih perlu ditingkatkan, terutama kecenderungan pengguna menjadikan Alfagift sebagai pilihan utama untuk berbelanja serta kendala kesalahan atau gangguan sistem selama proses checkout. Hasil evaluasi menjadi dasar penyusunan rekomendasi perbaikan pengalaman pengguna.',
          ],

          images: ['assets/projects/skripsi1.png', 'assets/projects/skripsi2.png', 'assets/projects/skripsi3.png', 'assets/projects/skripsi4.png'],

          imageAlt: 'Penelitian evaluasi User Experience fitur checkout aplikasi Alfagift menggunakan Google HEART Framework',

          tags: [
            'Quantitative Research',
            'User Experience',
            'Google HEART Framework',
            'Goals-Signals-Metrics',
            'User Research',
            'Questionnaire Design',
            'Likert Scale',
            'Purposive Sampling',
            'Lemeshow',
            'Pilot Test',
            'Pearson Product Moment',
            'Cronbach’s Alpha',
            'Descriptive Analysis',
          ],

          demo: '',
          repo: '',
        },
      ],
    },

    // ------------------------------------------------------
    // 2. SERTIFIKASI
    // ------------------------------------------------------
    {
      id: 'certificates',
      label: 'Sertifikasi',
      icon: 'i-award',

      items: [
        {
          title: 'BNSP - Pengembang Web Pratama (Junior Web Developer)',

          description: 'Mengikuti uji kompetensi BNSP skema Junior Web Developer melalui praktik pengembangan aplikasi berbasis web.',

          summary:
            'Mengembangkan aplikasi berbasis web melalui penerapan antarmuka, logika pemrograman terstruktur, serta pengorganisasian kode dan sumber daya. Proses pengembangan juga mencakup penggunaan library dan komponen yang tersedia dengan memperhatikan guidelines serta praktik pengembangan yang baik.',

          image: 'assets/certificates/sertifikatjwd.jpeg',

          imageAlt: 'Sertifikat kompetensi Junior Web Developer BNSP',

          tags: ['BNSP', 'Junior Web Developer', 'Pengembangan Web', 'Web Development', '2026'],

          demo: '',
          repo: '',
        },

        {
          title: 'BNSP - Desain Grafis dan Desain Komunikasi',

          description: 'Mengikuti uji kompetensi BNSP skema UI/UX Design melalui perancangan aplikasi mobile kursus online “Ruang Ilmu”.',

          summary:
            'Merancang UI/UX aplikasi mobile kursus online “Ruang Ilmu” sebagai proyek uji kompetensi BNSP bidang Desain Grafis dan Desain Komunikasi dengan skema UI/UX Design. Perancangan menerapkan pendekatan user-centered design untuk menghasilkan antarmuka yang mendukung kemudahan navigasi, keberlanjutan proses belajar, dan kejelasan informasi kursus, mulai dari riset pengguna hingga pengujian prototype.',

          features: [
            'Menyusun Project Brief dan Design Brief sebagai dasar penentuan tujuan, ruang lingkup, karakteristik pengguna, dan arah visual aplikasi.',

            'Melakukan User Research untuk mengidentifikasi permasalahan dan kebutuhan pengguna terkait navigasi, informasi kursus, serta pelacakan progres belajar.',

            'Menyusun User Persona berdasarkan hasil riset sebagai representasi karakteristik, tujuan, kebutuhan, dan kendala pengguna.',

            'Merancang User Flow yang mencakup alur Login/Registrasi, Pendaftaran Kursus, dan Kelas Saya hingga proses pembelajaran.',

            'Menyusun Information Architecture dan Sitemap untuk menentukan hierarki halaman serta struktur navigasi aplikasi.',

            'Membuat Wireframe menggunakan Whimsical sebagai rancangan awal struktur dan tata letak antarmuka.',

            'Mengembangkan Design System yang mencakup palet warna, tipografi Inter, ikon, komponen navigasi, dan elemen antarmuka.',

            'Merancang High-Fidelity Design menggunakan Figma pada halaman Login, Beranda, Katalog Kursus, Detail Kursus, Kelas Saya, dan Profil Pengguna.',

            'Membuat Interactive Prototype untuk menggambarkan interaksi dan perpindahan antarhalaman aplikasi.',

            'Melakukan User Acceptance Testing (UAT) terhadap 5 skenario pengujian dengan seluruh skenario memperoleh hasil sukses.',

            'Mengembangkan desain berdasarkan hasil evaluasi, termasuk mengubah fitur Lanjut Belajar menjadi Lihat Jadwal Kelas dan menambahkan halaman Jadwal Kelas.',
          ],

          image: 'assets/certificates/sertifikasibnspuiux.jpeg',

          imageAlt: 'Sertifikat kompetensi BNSP bidang Desain Grafis dan Desain Komunikasi dengan skema UI/UX Design',

          tags: [
            'BNSP',
            'Sertifikasi Kompetensi',
            'UI/UX Design',
            'Ruang Ilmu',
            'User Research',
            'User Persona',
            'User Flow',
            'Information Architecture',
            'Sitemap',
            'Wireframing',
            'Design System',
            'High-Fidelity Design',
            'Figma',
            'Interactive Prototyping',
            'User Acceptance Testing',
            '2026',
          ],

          demo: '',
          repo: '',
        },

        {
          title: 'MSIB Batch 7 - Full Stack Web Development',

          description: 'Mengikuti program Magang dan Studi Independen Bersertifikat (MSIB) Batch 7 di PT Global Investment Institusi (LearningX) dengan fokus pembelajaran Full Stack Web Development.',

          summary:
            'Mengikuti program pembelajaran intensif Full Stack Web Development yang mencakup pengembangan aplikasi web dari sisi front-end, back-end, hingga pengelolaan database. Mempelajari dan menerapkan HTML, CSS, JavaScript, Bootstrap, AJAX, Python Flask, dan MongoDB melalui latihan praktis serta proyek akhir berbasis studi kasus nyata. Program ini juga mencakup pengembangan keterampilan nonteknis, seperti critical thinking, time management, dan leadership.',

          features: [
            'Front-End Development: Mempelajari dan menerapkan HTML, CSS, JavaScript, dan Bootstrap untuk membangun struktur, tampilan, serta interaksi antarmuka aplikasi web.',

            'Back-End Development: Mengembangkan logika dan fungsionalitas aplikasi menggunakan Python Flask sebagai framework back-end.',

            'Database Management: Mempelajari dan menerapkan MongoDB untuk pengelolaan, penyimpanan, dan pengolahan data aplikasi.',

            'Asynchronous Web Interaction: Menggunakan AJAX untuk mendukung pertukaran data antara client dan server tanpa perlu memuat ulang seluruh halaman.',

            'Final Project: Menerapkan kompetensi Full Stack Web Development melalui proyek akhir berbasis studi kasus nyata dengan mempertimbangkan kebutuhan pengguna dan fungsionalitas aplikasi.',

            'Soft Skill Development: Mengembangkan kemampuan critical thinking, time management, dan leadership untuk mendukung pemecahan masalah, pengelolaan pekerjaan, serta koordinasi dalam proses pengembangan proyek.',
          ],

          image: 'assets/certificates/sertifikatmsibfullstackwebdevelopment.jpg',

          imageAlt: 'Sertifikat penyelesaian program MSIB Batch 7 Full Stack Web Development LearningX',

          tags: ['MSIB Batch 7', 'LearningX', 'Full Stack Web Development', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AJAX', 'Python Flask', 'MongoDB', 'Critical Thinking', 'Time Management', 'Leadership', '2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'TOEFL - UPT Bahasa Universitas Muhammadiyah Riau',

          description: 'Sertifikat TOEFL yang diterbitkan oleh UPT Bahasa Universitas Muhammadiyah Riau.',

          summary: 'Sertifikat hasil pengukuran kemampuan bahasa Inggris yang diterbitkan oleh UPT Bahasa Universitas Muhammadiyah Riau.',

          image: 'assets/certificates/toefl.png',

          imageAlt: 'Sertifikat TOEFL',

          tags: ['TOEFL', 'Bahasa Inggris', '2026'],

          demo: '',
          repo: '',
        },

        {
          title: 'Microsoft Excel - Master Lookup Training',

          description:
            'Mengikuti pelatihan Microsoft Excel - Master Lookup Training yang berfokus pada penggunaan fungsi Lookup untuk mencari, mencocokkan, dan mengambil data dari tabel referensi. Materi mencakup VLOOKUP, HLOOKUP, INDEX, MATCH, kombinasi INDEX + MATCH, dan XLOOKUP, disertai latihan study case sebagai praktik pengolahan data spreadsheet.',

          summary:
            'Pelatihan Microsoft Excel yang berfokus pada penguasaan fungsi Lookup untuk menelusuri dan mengambil data dari tabel referensi. Pembelajaran mencakup fungsi VLOOKUP, HLOOKUP, INDEX, MATCH, INDEX + MATCH, dan XLOOKUP, disertai praktik penyelesaian study case.',

          features: [
            'Mempelajari fungsi VLOOKUP untuk mencari data pada tabel vertikal berdasarkan nilai tertentu dan mengambil informasi dari kolom yang ditentukan, termasuk penggunaan pencocokan tepat (exact match).',

            'Mempelajari fungsi HLOOKUP untuk mencari data pada tabel horizontal dengan menentukan nilai pencarian, rentang tabel referensi, dan nomor baris hasil.',

            'Memahami fungsi INDEX untuk mengambil nilai berdasarkan posisi dalam rentang data serta MATCH untuk menemukan posisi suatu nilai. Mengombinasikan INDEX + MATCH untuk melakukan pencarian data secara lebih fleksibel, termasuk pencarian ke kiri maupun ke kanan.',

            'Mempelajari fungsi XLOOKUP sebagai metode pencarian data yang lebih fleksibel melalui pengaturan rentang pencarian, rentang hasil, nilai alternatif ketika data tidak ditemukan, jenis pencocokan, dan arah pencarian.',

            'Menyelesaikan beberapa latihan dan study case menggunakan VLOOKUP, HLOOKUP, INDEX, MATCH, INDEX + MATCH, dan XLOOKUP untuk mempraktikkan pencarian, pencocokan, serta pengambilan informasi dari data spreadsheet.',

            'Memahami sintaks, parameter, kelebihan, dan keterbatasan setiap fungsi Lookup, termasuk perbedaan pencarian vertikal dan horizontal serta fleksibilitas penggunaan INDEX + MATCH dan XLOOKUP.',
          ],

          image: 'assets/certificates/ridhoarya.jpg',

          imageAlt: 'Dokumentasi pelatihan Microsoft Excel - Master Lookup Training',

          tags: ['Microsoft Excel', 'Data Management', 'Data Processing', 'VLOOKUP', 'HLOOKUP', 'INDEX', 'MATCH', 'INDEX + MATCH', 'XLOOKUP', 'Spreadsheet', 'Lookup Functions', 'Study Case', 'Data Retrieval', '2026'],

          demo: '',
          repo: '',
        },

        {
          title: 'Teknologi Informasi dan Komunikasi - UI/UX Design and Development',

          description: 'Mengikuti pelatihan UI/UX Design and Development di LearningX (PT Global Investment Institusi) dengan fokus pada perancangan antarmuka dan pengalaman pengguna untuk produk digital.',

          summary:
            'Mengikuti program pembelajaran UI/UX Design and Development yang berfokus pada proses perancangan antarmuka dan pengalaman pengguna. Mempelajari penggunaan Figma untuk membuat desain UI/UX, menyusun wireframe sebagai kerangka awal aplikasi atau website, serta mengembangkan interactive prototype untuk menggambarkan alur navigasi dan interaksi pengguna. Pelatihan ini memperkuat pemahaman mengenai prinsip desain antarmuka, usability, dan perancangan produk digital yang intuitif serta berorientasi pada kebutuhan pengguna.',

          features: [
            'UI/UX Design Fundamentals: Mempelajari prinsip dasar User Interface (UI) dan User Experience (UX), termasuk perancangan antarmuka yang intuitif, konsisten, dan berorientasi pada kebutuhan pengguna.',

            'Wireframing: Menyusun wireframe sebagai kerangka awal tampilan aplikasi atau website untuk menentukan struktur halaman, penempatan elemen, dan hierarki informasi sebelum memasuki tahap desain visual.',

            'UI Design with Figma: Menerapkan Figma dalam proses perancangan antarmuka digital dengan memperhatikan tata letak, tipografi, warna, konsistensi komponen, dan hierarki visual.',

            'Interactive Prototyping: Membuat interactive prototype untuk merepresentasikan alur navigasi, interaksi antarelemen, dan simulasi penggunaan produk digital sebelum tahap pengembangan.',

            'User-Centered Design: Menerapkan pendekatan perancangan yang berorientasi pada kebutuhan pengguna dengan mempertimbangkan kemudahan penggunaan, kejelasan informasi, dan pengalaman interaksi.',
          ],

          image: 'assets/certificates/sertifikatuiuxlearningx.jpg',

          imageAlt: 'Sertifikat pelatihan UI/UX Design and Development LearningX',

          tags: ['LearningX', 'UI/UX Design', 'User-Centered Design', 'Wireframing', 'Figma', 'UI Design', 'Interactive Prototyping', 'Usability', '2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Teknologi Informasi dan Komunikasi - 3D Game Animation',

          description: 'Mengikuti pelatihan 3D Game Animation di LearningX (PT Global Investment Institusi) dengan fokus pada pengenalan teknik animasi tiga dimensi untuk pengembangan game.',

          summary:
            'Mengikuti program pembelajaran 3D Game Animation yang berfokus pada pengenalan teknik dasar animasi tiga dimensi untuk kebutuhan pengembangan game dan konten digital interaktif. Mempelajari proses pembuatan animasi objek 3D, pengembangan gerakan dan visual karakter maupun objek, serta memahami alur kerja animasi dalam menghasilkan elemen visual yang mendukung pengalaman interaktif.',

          features: [
            '3D Animation Fundamentals: Mempelajari konsep dasar animasi tiga dimensi, termasuk karakteristik objek 3D dan prinsip dasar pergerakan dalam lingkungan digital.',

            '3D Object Animation: Mempelajari teknik pembuatan animasi pada objek tiga dimensi untuk menghasilkan gerakan yang sesuai dengan kebutuhan konten visual.',

            'Character & Object Movement: Memahami proses pengembangan gerakan dan visual karakter maupun objek 3D untuk mendukung representasi aktivitas dalam game.',

            'Animation Workflow: Mempelajari alur kerja animasi 3D, mulai dari pengenalan objek hingga proses pengembangan gerakan sebagai bagian dari produksi konten digital interaktif.',

            'Game Animation Application: Memahami penerapan animasi 3D dalam pengembangan game untuk mendukung visualisasi, interaksi, dan pengalaman pengguna.',
          ],

          image: 'assets/certificates/sertifikat3dlearningx.jpg',

          imageAlt: 'Sertifikat pelatihan 3D Game Animation LearningX',

          tags: ['LearningX', '3D Game Animation', '3D Animation', '3D Object', 'Character Animation', 'Game Development', 'Digital Content', '2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Seminar Data Analysis - Data is The New Oil',

          description: 'Mengikuti Seminar Data Analysis sebagai peserta dengan tema “Data is The New Oil” yang membahas prospek profesi Data Analyst serta peran analisis data dalam perkembangan teknologi di era digital.',

          summary:
            'Berpartisipasi sebagai peserta dalam Seminar Data Analysis bertema “Data is The New Oil”. Kegiatan ini membahas prospek profesi Data Analyst serta pentingnya pemanfaatan data seiring perkembangan teknologi. Keikutsertaan dalam seminar menjadi bagian dari upaya memperluas wawasan mengenai bidang analisis data dan relevansinya terhadap kebutuhan di era digital.',

          features: [
            'Wawasan Profesi Data Analyst: Mengikuti pembahasan mengenai prospek profesi Data Analyst sebagai bidang yang memiliki peluang di tengah perkembangan teknologi dan meningkatnya kebutuhan pemanfaatan data.',

            'Perkembangan Teknologi dan Data: Memperluas wawasan mengenai pentingnya data dalam era digital melalui tema “Data is The New Oil” yang menyoroti nilai strategis data dalam perkembangan teknologi.',

            'Pengembangan Wawasan: Memperoleh perspektif tambahan mengenai bidang analisis data dan peluang pengembangan kompetensi yang relevan dengan disiplin ilmu Sistem Informasi.',
          ],

          image: 'assets/certificates/dataanalis.png',

          imageAlt: 'Sertifikat peserta Seminar Data Analysis',

          tags: ['Seminar', 'Data Analysis', 'Data Analyst', 'Data is The New Oil', 'Technology Trends', 'Digital Era', 'Information Systems', 'Professional Development', 'Participant'],

          demo: '',
          repo: '',
        },
      ],
    },

    // ------------------------------------------------------
    // 3. SERTIFIKASI KEGIATAN (SEMINAR, WORKSHOP, DLL.)
    // ------------------------------------------------------
    {
      id: 'activity-certificates',
      label: 'Sertifikasi Kegiatan',
      icon: 'i-award',

      items: [
        {
          title: 'Panitia RADIUS - Ramadhan Asik di UMRI Bersama Sistem Informasi 2024/2025',

          description:
            'Berpartisipasi sebagai panitia dalam kegiatan Ramadhan Asik di UMRI Bersama Sistem Informasi (RADIUS) periode 2024/2025. Keterlibatan ini menjadi bagian dari pengalaman organisasi dalam mendukung pelaksanaan kegiatan kemahasiswaan yang diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi selama bulan Ramadan.',

          summary:
            'Pengalaman kepanitiaan dalam kegiatan RADIUS menjadi bagian dari keterlibatan aktif dalam organisasi kemahasiswaan. Kegiatan ini memberikan pengalaman dalam mendukung penyelenggaraan program Himpunan Mahasiswa Sistem Informasi selama bulan Ramadan.',

          image: 'assets/certificates/radius.png',

          imageAlt: 'Sertifikat kepanitiaan kegiatan RADIUS',

          tags: ['Kepanitiaan', 'Organizational Experience', 'Kegiatan Ramadan', 'HIMA Sistem Informasi', '2024/2025'],

          demo: '',
          repo: '',
        },

        {
          title: 'Peserta Latihan Dasar Organisasi (LDO) 2024/2025',

          description:
            'Berpartisipasi sebagai peserta dalam kegiatan Latihan Dasar Organisasi (LDO) yang diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi Universitas Muhammadiyah Riau pada 27 April 2024. Kegiatan ini memberikan pembekalan mengenai dasar organisasi, kepemimpinan, dan kerja sama tim untuk mendukung pengembangan karakter serta kemampuan berorganisasi mahasiswa.',

          summary:
            'Kegiatan Latihan Dasar Organisasi memberikan pembekalan mengenai dasar-dasar organisasi, kepemimpinan, dan kerja sama tim. Pengalaman ini mendukung pengembangan karakter serta pemahaman mengenai tanggung jawab dalam lingkungan organisasi kemahasiswaan.',

          image: 'assets/certificates/panitialdo24.jpeg',

          imageAlt: 'Sertifikat peserta Latihan Dasar Organisasi',

          tags: ['Peserta', 'Organizational Development', 'Leadership', 'HIMA Sistem Informasi', 'Teamwork', '2024/2025'],

          demo: '',
          repo: '',
        },

        {
          title: 'Panitia Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) 2024/2025',

          description:
            'Berperan sebagai panitia dalam kegiatan Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) Tahun Akademik 2024/2025. Mendukung pelaksanaan program orientasi mahasiswa baru, membantu koordinasi kegiatan, serta memastikan kelancaran penyampaian informasi mengenai kehidupan akademik, lingkungan kampus, dan aktivitas kemahasiswaan.',

          summary:
            'Pengalaman sebagai panitia PKKMB berfokus pada dukungan pelaksanaan orientasi mahasiswa baru. Kegiatan ini memberikan pengalaman dalam koordinasi kegiatan serta membantu mahasiswa baru mengenal kehidupan akademik, lingkungan kampus, dan aktivitas kemahasiswaan.',

          image: 'assets/certificates/panitiapkkmb24.png',

          imageAlt: 'Sertifikat kepanitiaan Pengenalan Kehidupan Kampus Mahasiswa Baru',

          tags: ['Kepanitiaan', 'Orientasi Mahasiswa Baru', 'Student Engagement', 'PKKMB', 'HIMA Sistem Informasi', '2024/2025'],

          demo: '',
          repo: '',
        },

        {
          title: 'Panitia Kemah Kaderisasi Sistem Informasi (KKSI) VII 2024/2025',

          description:
            'Berpartisipasi sebagai panitia dalam kegiatan Kemah Kaderisasi Sistem Informasi (KKSI) VII tahun 2025. Kegiatan ini merupakan bagian dari program kaderisasi Himpunan Mahasiswa Sistem Informasi yang berorientasi pada pengenalan organisasi, pembentukan karakter, serta pengembangan kebersamaan dan solidaritas antarmahasiswa.',

          summary:
            'Keterlibatan dalam kegiatan KKSI VII menjadi pengalaman dalam mendukung program kaderisasi Himpunan Mahasiswa Sistem Informasi. Kegiatan ini berorientasi pada pengenalan organisasi, pembentukan karakter, serta penguatan kebersamaan dan solidaritas antarmahasiswa.',

          image: 'assets/certificates/panitiakksi24.jpeg',

          imageAlt: 'Sertifikat kepanitiaan Kemah Kaderisasi Sistem Informasi VII',

          tags: ['Kepanitiaan', 'Organizational Experience', 'Kaderisasi', 'HIMA Sistem Informasi', '2024/2025'],

          demo: '',
          repo: '',
        },

        {
          title: 'Peserta Latihan Dasar Organisasi (LDO) 2023/2024',

          description:
            'Berpartisipasi sebagai peserta dalam kegiatan Latihan Dasar Organisasi (LDO) periode 2023/2024. Kegiatan ini menjadi bagian dari proses pembinaan mahasiswa untuk mengenal dasar-dasar organisasi, memahami nilai kerja sama, serta mengembangkan kesiapan dalam berorganisasi dan menjalankan tanggung jawab sebagai anggota organisasi kemahasiswaan.',

          summary:
            'Keikutsertaan dalam Latihan Dasar Organisasi memberikan pengalaman pembelajaran mengenai dasar-dasar organisasi, kerja sama, dan tanggung jawab. Kegiatan ini menjadi bagian dari proses pengembangan diri dan kesiapan untuk berpartisipasi dalam organisasi kemahasiswaan.',

          image: 'assets/certificates/pesertaldo23.png',

          imageAlt: 'Sertifikat peserta Latihan Dasar Organisasi',

          tags: ['Peserta', 'Organizational Training', 'Pengembangan Organisasi', 'HIMA Sistem Informasi', '2023/2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Panitia Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) 2023/2024',

          description:
            'Berpartisipasi sebagai panitia dalam kegiatan Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) periode 2023/2024. Keterlibatan ini memberikan pengalaman dalam mendukung kegiatan kemahasiswaan dan proses pengenalan lingkungan perguruan tinggi kepada mahasiswa baru.',

          summary:
            'Pengalaman sebagai panitia PKKMB menjadi bagian dari keterlibatan dalam kegiatan kemahasiswaan. Kegiatan ini mendukung proses pengenalan lingkungan perguruan tinggi serta membantu mahasiswa baru beradaptasi dengan kehidupan kampus.',

          image: 'assets/certificates/panitiapkkmb23.png',

          imageAlt: 'Sertifikat kepanitiaan Pengenalan Kehidupan Kampus Mahasiswa Baru',

          tags: ['Kepanitiaan', 'Orientasi Mahasiswa Baru', 'Student Engagement', 'PKKMB', 'HIMA Sistem Informasi', '2023/2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Panitia Kemah Kaderisasi Sistem Informasi (KKSI) VI 2023/2024',

          description:
            'Berpartisipasi sebagai panitia dalam kegiatan Kemah Kaderisasi Sistem Informasi (KKSI) VI periode 2023/2024. Kegiatan ini merupakan bagian dari program kaderisasi Himpunan Mahasiswa Sistem Informasi yang mendukung pengenalan organisasi, pembinaan anggota, serta penguatan kebersamaan dan solidaritas mahasiswa.',

          summary:
            'Keterlibatan dalam KKSI VI memberikan pengalaman kepanitiaan dalam program kaderisasi Himpunan Mahasiswa Sistem Informasi. Kegiatan ini mendukung pengenalan organisasi, pembinaan anggota, serta penguatan kebersamaan dan solidaritas mahasiswa.',

          image: 'assets/certificates/panitiakksi23.png',

          imageAlt: 'Sertifikat kepanitiaan Kemah Kaderisasi Sistem Informasi VI',

          tags: ['Kepanitiaan', 'Organizational Experience', 'Kaderisasi', 'HIMA Sistem Informasi', '2023/2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Kuliah Kerja Nyata Muhammadiyah Aisyiyah (KKN MAs) - Selat Guntung',

          description:
            'Mengikuti kegiatan Kuliah Kerja Nyata Muhammadiyah Aisyiyah (KKN MAs) di Selat Guntung sebagai bagian dari pengalaman pengabdian kepada masyarakat. Kegiatan ini memberikan kesempatan untuk terlibat dalam program kemasyarakatan, berinteraksi dengan warga, dan menerapkan pembelajaran di luar lingkungan kampus.',

          summary:
            'Kegiatan KKN MAs di Selat Guntung menjadi pengalaman pembelajaran langsung di tengah masyarakat. Melalui kegiatan ini, diperoleh pengalaman dalam pengabdian masyarakat, interaksi sosial, serta keterlibatan dalam program Kuliah Kerja Nyata.',

          image: 'assets/certificates/KKN.png',

          imageAlt: 'Sertifikat keikutsertaan Kuliah Kerja Nyata Muhammadiyah Aisyiyah',

          tags: ['Peserta KKN', 'KKN Muhammadiyah Aisyiyah', 'Pengabdian Masyarakat', 'Community Engagement'],

          demo: '',
          repo: '',
        },
      ],
    },

    // ------------------------------------------------------
    // 4. PRESTASI & PUBLIKASI
    // ------------------------------------------------------
    {
      id: 'achievements',
      label: 'Prestasi',
      icon: 'i-trophy',

      items: [
        {
          title: 'MSIB Batch 7 - Full Stack Web Development',

          description: 'Terpilih sebagai peserta program Magang dan Studi Independen Bersertifikat (MSIB) Batch 7 di PT Global Investment Institusi (LearningX) dengan fokus pembelajaran Full Stack Web Development.',

          summary:
            'Terpilih sebagai salah satu peserta dari Universitas Muhammadiyah Riau dalam program Magang dan Studi Independen Bersertifikat (MSIB) Batch 7 yang diselenggarakan oleh Kemendikbudristek dengan mitra PT Global Investment Institusi (LearningX) pada bidang Full Stack Web Development. Program berlangsung selama satu semester dan mencakup pembelajaran intensif, praktik pengembangan aplikasi web, serta pengerjaan proyek akhir berbasis studi kasus nyata.',

          features: [
            'Front-End Development: Mempelajari dan menerapkan HTML, CSS, JavaScript, dan Bootstrap untuk membangun struktur, tampilan, serta interaksi antarmuka aplikasi web.',

            'Back-End Development: Mengembangkan logika dan fungsionalitas aplikasi menggunakan Python Flask sebagai framework back-end.',

            'Database Management: Mempelajari dan menerapkan MongoDB untuk pengelolaan, penyimpanan, dan pengolahan data aplikasi.',

            'Asynchronous Web Interaction: Menggunakan AJAX untuk mendukung pertukaran data antara client dan server tanpa perlu memuat ulang seluruh halaman.',

            'Final Project: Menerapkan kompetensi Full Stack Web Development melalui proyek akhir berbasis studi kasus nyata dengan mempertimbangkan kebutuhan pengguna dan fungsionalitas aplikasi.',

            'Soft Skill Development: Mengembangkan kemampuan critical thinking, time management, dan leadership untuk mendukung pemecahan masalah, pengelolaan pekerjaan, serta koordinasi dalam proses pengembangan proyek.',
          ],

          image: 'assets/certificates/sertifikatmsibfullstackwebdevelopment.jpg',

          imageAlt: 'Sertifikat penyelesaian program MSIB Batch 7 Full Stack Web Development LearningX',

          tags: ['MSIB Batch 7', 'LearningX', 'Full Stack Web Development', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AJAX', 'Python Flask', 'MongoDB', 'Critical Thinking', 'Time Management', 'Leadership', '2024'],

          demo: '',
          repo: '',
        },

        {
          title: 'Publikasi Ilmiah - Kontributor Pengembangan SIMBEKA',

          description:
            'Berkontribusi dalam keseluruhan proses pengembangan Sistem Informasi Bimbingan Konseling (SIMBEKA) berbasis web di SMK Muhammadiyah 3 Pekanbaru, mulai dari analisis kebutuhan, pemodelan sistem, perancangan UI/UX, hingga pengembangan dan evaluasi sistem.',

          summary:
            'Mengembangkan sistem informasi bimbingan konseling (SIMBEKA) untuk mendigitalisasi proses administrasi dan pengelolaan layanan BK. Sistem dirancang menggunakan model Prototype dengan pendekatan pemodelan UML, serta dikembangkan untuk memfasilitasi pengelolaan data konseling siswa, pemantauan rekam jejak, dan penjadwalan layanan konseling secara terintegrasi.',

          features: [
            'Communication: Berpartisipasi dalam komunikasi dan penggalian kebutuhan bersama stakeholder melalui wawancara untuk memahami proses bisnis, permasalahan, serta kebutuhan pengguna sistem bimbingan konseling.',

            'Quick Plan: Mengidentifikasi dan menganalisis permasalahan serta kebutuhan sistem SIMBEKA, termasuk mengelompokkan kebutuhan berdasarkan hak akses dan peran pengguna.',

            'Modelling Quick Design: Menyusun pemodelan sistem menggunakan Unified Modeling Language (UML), meliputi Use Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram sebagai dasar perancangan sistem.',

            'UI/UX Design: Menerjemahkan hasil analisis kebutuhan dan pemodelan sistem ke dalam rancangan antarmuka UI/UX SIMBEKA sebagai acuan visual dan interaksi pengguna.',

            'Construction of Prototype: Berkontribusi dalam proses pengembangan prototype berdasarkan hasil analisis kebutuhan dan rancangan sistem, serta berkolaborasi dalam implementasi sistem berbasis Laravel, PHP, dan MySQL.',

            'Deployment, Delivery and Feedback: Terlibat dalam proses evaluasi dan pemberian umpan balik terhadap prototype atau sistem untuk memastikan rancangan dan fungsionalitas yang dikembangkan sesuai dengan kebutuhan pengguna.',
          ],

          image: 'assets/documents/jurnal1.png',

          imageAlt: 'Publikasi ilmiah mengenai pengembangan Sistem Informasi Bimbingan Konseling SIMBEKA',

          tags: ['Publikasi Ilmiah', 'System Analysis', 'UI/UX Design', 'System Development', 'Prototyping', 'User Requirements', 'UML', 'Information System', 'SIMBEKA', '2024'],

          demo: 'https://ejournal.sisfokomtek.org/index.php/jikom/article/view/2925/2092',

          repo: '',
        },

        {
          title: 'Publikasi Ilmiah - Penulis Keempat',

          description:
            'Berpartisipasi sebagai penulis keempat dalam publikasi ilmiah yang membahas peran Pendidikan Kewarganegaraan dalam pembentukan karakter individu yang bertanggung jawab, kritis, dan peduli terhadap lingkungan sosial.',

          summary:
            'Publikasi ini mengkaji pentingnya Pendidikan Kewarganegaraan sebagai sarana pembentukan karakter generasi muda berdasarkan nilai-nilai Pancasila. Pembahasan berfokus pada penguatan pemahaman nilai kebangsaan, kesadaran sosial, kemampuan berpikir kritis, komunikasi kolaboratif, serta pengambilan keputusan yang bertanggung jawab. Pendidikan Kewarganegaraan dipandang sebagai salah satu upaya membentuk individu yang tidak hanya memiliki kecerdasan intelektual, tetapi juga karakter yang kuat dan mampu memberikan kontribusi positif bagi masyarakat dan bangsa.',

          image: 'assets/documents/jurnal2.png',

          imageAlt: 'Publikasi ilmiah mengenai Pendidikan Kewarganegaraan dan pembentukan karakter',

          tags: ['Publikasi Ilmiah', 'Penulis Keempat', 'Pendidikan Kewarganegaraan', 'Character Building', 'Pancasila', 'Social Responsibility', '2024'],

          demo: 'https://ifrelresearch.org/index.php/garuda-widyakarya/article/view/3951/4171',

          repo: '',
        },
      ],
    },

    // ------------------------------------------------------
    // 4. KEAHLIAN & PERANGKAT
    // ------------------------------------------------------
    {
      id: 'techstack',
      label: 'Keahlian',
      icon: 'i-chip',
      display: 'logos',

      items: [
        { title: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { title: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { title: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { title: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
        { title: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
        { title: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
        { title: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { title: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
        { title: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { title: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { title: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqldeveloper/sqldeveloper-original.svg' },
        { title: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { title: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { title: 'Visual Studio Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { title: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { title: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
        { title: 'Microsoft Office', icon: 'https://cdn.simpleicons.org/microsoftoffice' },
        { title: 'Google Workspace', icon: 'https://cdn.simpleicons.org/googleworkspace' },
      ],
    },
  ],

  // ========================================================
  // FOOTER
  // ========================================================
  footer: {
    description: 'Terima kasih telah mengunjungi portofolio saya. Mari terhubung, berkolaborasi, dan menciptakan solusi yang bermakna bersama.',

    copyright: 'Ridho Arya Farliando',

    year: 'auto',
  },
};
