/**
 * ============================================================================
 * DATA KONTEN & PENGATURAN TAMPILAN — PERSONAL DIGITAL CV
 * ============================================================================
 * Edit seluruh teks, deskripsi, pendidikan, keahlian, pengalaman (beserta banyak foto),
 * proyek, sertifikat, dan kontak di file ini saja tanpa perlu mengubah index.html.
 *
 * Tips:
 * - Untuk ikon, gunakan nama ikon dari Lucide Icons (https://lucide.dev/icons),
 *   contoh: "radio", "wifi", "cpu", "code-2", "briefcase", "network", "award".
 * - Pilihan warna aksen yang tersedia: "purple", "teal", "coral".
 * - Pada bagian Experience, properti `photos` berupa array [ ... ], sehingga Anda
 *   bisa mengisi 1, 2, 3, atau lebih foto untuk setiap pengalaman!
 * - Tombol "Download CV" akan otomatis membuat file PDF dari data di file ini.
 * ============================================================================
 */

window.CV_DATA = {
  /* --------------------------------------------------------------------------
     1. Pengaturan Umum & Tema
     -------------------------------------------------------------------------- */
  meta: {
    pageTitle: "Toyyibatul Udzma — Personal Digital CV",
    description:
      "Personal Digital CV Toyyibatul Udzma — Mahasiswa D4 Teknik Telekomunikasi Politeknik Negeri Semarang dengan minat pada jaringan komputer, sistem komunikasi seluler, broadcasting, dan IoT.",
    author: "Toyyibatul Udzma",
    defaultTheme: "dark", // "dark" atau "light"
  },

  /* --------------------------------------------------------------------------
     1b. Opening Splash Screen (Logo Pembuka Sebelum Masuk ke Web)
     -------------------------------------------------------------------------- */
  splash: {
    enabled: true,
    signatureName: "Toyyibatul Udzma",
    loadingText: "Memuat Portofolio",
    durationMs: 2400,
  },

  /* --------------------------------------------------------------------------
     2. Navbar (Menu Navigasi Atas)
     -------------------------------------------------------------------------- */
  navbar: {
    brandName: "Toyyibatul Udzma",
    brandDot: ".",
    brandIcon: "radio",
    links: [
      { label: "About", mobileLabel: "About Me", href: "#about" },
      { label: "Education", mobileLabel: "Education", href: "#education" },
      { label: "Skills", mobileLabel: "Skills", href: "#skills" },
      { label: "Experience", mobileLabel: "Experience", href: "#experience" },
      { label: "Projects", mobileLabel: "Projects", href: "#projects" },
      { label: "Certificates", mobileLabel: "Certificates", href: "#certificates" },
      { label: "Contact", mobileLabel: "Contact", href: "#contact" },
    ],
  },

  /* --------------------------------------------------------------------------
     3. Hero / Profil Utama
     -------------------------------------------------------------------------- */
  hero: {
    badgeText: "D4 Teknik Telekomunikasi — Politeknik Negeri Semarang",
    badgeIcon: "antenna",
    greetingPrefix: "Halo, Saya",
    fullName: "Toyyibatul Udzma",
    typingTexts: [
      "Computer Networking & Routing",
      "Cellular & Broadcasting Systems",
      "IoT & ESP32 Builder",
      "RF Engineer Certified (BNSP)",
    ],
    description:
      "Mahasiswa Jurusan Teknik Elektro Program Studi D4 Teknik Telekomunikasi dengan minat dan kompetensi di bidang jaringan komputer, sistem komunikasi seluler, dan broadcasting. Memiliki pemahaman routing dan switching serta motivasi untuk terus belajar, mengembangkan diri, dan berkontribusi secara positif.",
    ctas: {
      contactLabel: "Hubungi Saya",
      contactHref: "#contact",
      cvLabel: "Download CV",
      cvDownloadName: "CV-Toyyibatul-Udzma.pdf",
      projectsLabel: "Lihat Proyek",
      projectsHref: "#projects",
    },
    highlights: [
      { icon: "wifi", text: "Routing & Switching" },
      { icon: "radio-tower", text: "Komunikasi Seluler & Broadcasting" },
      { icon: "cpu", text: "Data Science" },
    ],
    portrait: {
      src: "assets/foto.jpeg",
      alt: "Foto profil Toyyibatul Udzma",
    },
    floatingCards: [
      {
        position: "top",
        icon: "activity",
        iconColor: "teal",
        label: "Fokus Utama",
        value: "Network, Seluler & Data Science",
      },
      {
        position: "bottom",
        icon: "map-pin",
        iconColor: "coral",
        label: "Domisili",
        value: "Rembang, Jawa Tengah",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     4. About Me
     -------------------------------------------------------------------------- */
  about: {
    eyebrow: "Tentang Saya",
    eyebrowIcon: "user-round",
    titlePrefix: "About",
    titleHighlight: "Me",
    subtitle:
      "Ringkasan latar belakang, minat teknologi telekomunikasi.",
    intro: {
      icon: "satellite-dish",
      text: "Sebagai mahasiswa D4 Teknik Telekomunikasi di Politeknik Negeri Semarang, saya aktif mendalami jaringan komputer (routing, switching, VLAN), sistem komunikasi seluler, teknologi fiber optik, Data Science, IoT berbasis mikrokontroler, hingga broadcasting. Saya juga aktif mengasah kepemimpinan dan manajemen program kerja melalui UKM KSR Unit Polines.",
    },
    cards: [
      {
        icon: "compass",
        iconColor: "purple",
        title: "Minat & Kompetensi",
        description:
          "Berfokus pada perancangan dan troubleshooting jaringan komputer (LAN/WAN, VLAN, routing & switching), sistem komunikasi seluler, frekuensi radio (RF), broadcasting, serta Data Science.",
      },
      {
        icon: "heart-handshake",
        iconColor: "teal",
        title: "Growth Mindset",
        description:
          "Saya percaya kemampuan tumbuh lewat proses belajar. Setiap proyek dan pengalaman baru adalah kesempatan untuk memahami lebih dalam dan menjadi lebih baik.",
      },
      {
        icon: "target",
        iconColor: "coral",
        title: "Tujuan Karier",
        description:
          "Berkontribusi di bidang Network Engineering, RF / Telecommunications Engineering dengan menghadirkan solusi konektivitas yang andal dan berdampak positif.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     5. Education (Riwayat Pendidikan)
     -------------------------------------------------------------------------- */
  education: {
    eyebrow: "Latar Belakang Akademik",
    eyebrowIcon: "graduation-cap",
    titlePrefix: "Edu",
    titleHighlight: "cation",
    subtitle:
      "Klik untuk detail lengkap.",
    items: [
      {
        isOpen: false,
        icon: "graduation-cap",
        nodeColor: "purple",
        period: "2023 — Sekarang",
        title: "Politeknik Negeri Semarang",
        place: "Jurusan Teknik Elektro — Program Studi D4 Teknik Telekomunikasi",
        description:
          "Mahasiswa semester 5 dengan fokus pembelajaran pada jaringan komputer, sistem komunikasi seluler, teknologi fiber optik, pemrograman telekomunikasi, Internet of Things, hingga broadcasting.",
        highlights: [
          "Mata Kuliah Relevan: Sistem Komunikasi Seluler, Internet of Things (IoT), Data Science, Pemrograman Telekomunikasi, Jaringan Komputer, Fiber Optik, Pemrograman Web dan Database, Broadcasting",
        ],
      },
      {
        isOpen: false,
        icon: "book-open",
        nodeColor: "purple",
        period: "2020 — 2023",
        title: "SMA N 1 Lasem",
        place: "Jurusan MIPA",
        description:
          "Menyelesaikan pendidikan menengah atas pada jurusan Matematika dan Ilmu Pengetahuan Alam (MIPA) sebagai landasan kuat untuk studi teknik dan telekomunikasi.",
        highlights: [
          "Jurusan: Matematika dan Ilmu Pengetahuan Alam (MIPA)",
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
     6. Skills (Semua Keahlian dalam Satu Daftar, Tanpa Pembedaan Kategori)
     -------------------------------------------------------------------------- */
  skills: {
    eyebrow: "Kompetensi Inti",
    eyebrowIcon: "sliders-horizontal",
    titlePrefix: "My",
    titleHighlight: "Skills",
    subtitle:
      "Kumpulan keahlian perangkat lunak, jaringan telekomunikasi, dan kerja tim yang saya kuasai.",
    items: [
      {
        icon: "network",
        iconColor: "purple",
        title: "Cisco Packet Tracer",
        note: "Perancangan topologi jaringan LAN/WAN, implementasi VLAN, switching, dan protokol routing.",
      },
      {
        icon: "wrench",
        iconColor: "teal",
        title: "Konfigurasi & Troubleshooting Jaringan",
        note: "Konfigurasi jaringan dasar komputer, routing dan switching, serta penanganan gangguan konektivitas.",
      },
      {
        icon: "file-spreadsheet",
        iconColor: "coral",
        title: "Microsoft Office Suite",
        note: "Microsoft Word, Microsoft Excel, dan Microsoft Project untuk pengolahan data, perencanaan, dan dokumentasi.",
      },
      {
        icon: "terminal",
        iconColor: "teal",
        title: "Visual Studio Code & Jupyter Notebook",
        note: "Pemrograman telekomunikasi, pengembangan web & database dasar, serta pengolahan data science.",
      },
      
    ],
    chipsTitle: "Tools & Kompetensi Lainnya",
    chipsIcon: "wrench",
    chips: [
      { icon: "router", label: "Cisco Packet Tracer" },
      { icon: "network", label: "Routing & Switching" },
      { icon: "file-text", label: "Microsoft Word" },
      { icon: "table", label: "Microsoft Excel" },
      { icon: "kanban", label: "Microsoft Project" },
      { icon: "code-2", label: "Visual Studio Code" },
      { icon: "book-open-check", label: "Jupyter Notebook" },
      { icon: "cpu", label: "ESP32 & IoT" },
      { icon: "radio", label: "RF & Komunikasi Seluler" },
    ],
  },

  /* --------------------------------------------------------------------------
     7. Experience (Pengalaman Magang & Organisasi + Carousel Multi-Foto)
     --------------------------------------------------------------------------
     Anda dapat menambahkan lebih dari 1 foto pada array `photos` untuk
     setiap pengalaman. Jika lebih dari 1 foto, foto dapat digeser kanan/kiri.
     -------------------------------------------------------------------------- */
  experience: {
    eyebrow: "Pengalaman",
    eyebrowIcon: "briefcase",
    titlePrefix: "Expe",
    titleHighlight: "rience",
    subtitle:
      "Pengalaman magang dan organisasi. Klik untuk detail kontribusi dan geser foto dokumentasi.",
    items: [
      {
        isOpen: false,
        icon: "network",
        nodeColor: "teal",
        period: "Februari 2026 — Juni 2026",
        title: "Magang",
        place: "PT Indonesia Media Komunikasi Masyarakat / ISP — Kota Salatiga",
        description:
          "Mendukung tim operasional jaringan dalam pemantauan performa link, pencatatan insiden, serta verifikasi kualitas sinyal pada node distribusi.",
        highlights: [
          "Membantu pemantauan traffic dan latency harian menggunakan dashboard monitoring.",
          "Menyusun laporan mingguan utilisasi bandwidth dan troubleshooting dasar.",
        ],
        photos: [
          {
            src: "assets/exp-1.svg.jpeg",
            alt: "Dokumentasi kegiatan Magang 1 di PT Indonesia Media Komunikasi Masyarakat",
            caption: "Pemantauan jaringan & trafik node",
          },
          {
            src: "assets/exp-2.jpeg",
            alt: "Dokumentasi kegiatan Magang 2 di PT Indonesia Media Komunikasi Masyarakat",
            caption: "Pengecekan kesesuain data lokasi",
          },
        ],
      },
      {
        isOpen: false,
        icon: "heart-handshake",
        nodeColor: "purple",
        period: "Mei 2025 — Juni 2026",
        title: "Kepala Bidang Pengabdian Masyarakat",
        place: "UKM KSR Unit Politeknik Negeri Semarang",
        description:
          "Memimpin dan mengelola tim dalam merencanakan serta melaksanakan program kerja yang berdampak pada masyarakat.",
        highlights: [
          "Memimpin koordinasi anggota bidang dalam menyusun rencana kerja pengabdian masyarakat.",
          "Mengelola pelaksanaan kegiatan sosial kemasyarakatan agar berjalan terstruktur dan berdampak positif.",
        ],
        photos: [
          {
            src: "assets/exp-3.jpeg",
            alt: "Dokumentasi kegiatan Kepala Bidang Pengabdian Masyarakat 1",
            caption: "Program kerja Pengabdian Masyarakat",
          },
          {
            src: "assets/exp-4.jpeg",
            alt: "Dokumentasi kegiatan Kepala Bidang Pengabdian Masyarakat 2",
            caption: "Koordinasi dan pelaksanaan kegiatan tim",
          },
        ],
      },
      {
        isOpen: false,
        icon: "clipboard-list",
        nodeColor: "coral",
        period: "2024 — 2025",
        title: "Sekretaris Program Kerja Donor Darah",
        place: "UKM KSR Unit Politeknik Negeri Semarang",
        description:
          "Bertanggung jawab atas seluruh administrasi, koordinasi, dan dokumentasi program kerja, memastikan kelancaran acara dan kesesuaian terhadap prosedur.",
        highlights: [
          "Mengelola seluruh kebutuhan administrasi, persuratan, dan dokumentasi program kerja Donor Darah.",
          "Mengoordinasikan alur pelaksanaan acara agar berjalan lancar sesuai prosedur yang berlaku.",
        ],
        photos: [
          {
            src: "assets/exp-5.jpeg",
            alt: "Dokumentasi Program Kerja Donor Darah 1",
            caption: "Administrasi & pelaksanaan Donor Darah",
          },
          {
            src: "assets/exp-6.jpeg",
            alt: "Dokumentasi Program Kerja Donor Darah 2",
            caption: "Dokumentasi kegiatan UKM KSR Polines",
          },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
     8. Projects (Tanpa Tombol Lihat Detail)
     -------------------------------------------------------------------------- */
  projects: {
    eyebrow: "Karya Pilihan",
    eyebrowIcon: "folder-git-2",
    titlePrefix: "Pro",
    titleHighlight: "jects",
    subtitle:
      "Proyek yang pernah dikerjakan.",
    items: [
      {
        bannerColor: "purple",
        icon: "network",
        year: "LAN / WAN",
        category: "Computer Networking",
        title: "Perancangan Topologi Jaringan Komputer Gedung Perpustakaan Provinsi Jawa Tengah",
        description:
          "Merancang topologi jaringan LAN/WAN yang optimal menggunakan Cisco Packet Tracer, termasuk implementasi VLAN dan protokol routing yang menjamin konektivitas dan keamanan data.",
        tags: ["Cisco Packet Tracer", "LAN/WAN", "VLAN", "Routing"],
      },
      {
        bannerColor: "teal",
        icon: "cpu",
        year: "ESP32 IoT",
        category: "Internet of Things",
        title: "Perancangan Sistem IoT Monitoring Suhu Kelembapan Tanah & Irigasi Otomatis",
        description:
          "Melakukan desain, implementasi, dan pengujian sistem IoT berbasis mikrokontroler ESP32 untuk pemantauan suhu kelembapan tanah serta penyiraman otomatis pada lahan sayuran guna meningkatkan efisiensi.",
        tags: ["ESP32", "IoT", "Monitoring Tanah", "Otomasi"],
      },
    ],
  },

  /* --------------------------------------------------------------------------
     9. Certificates (5 Sertifikat dari PDF + Pratinjau Ringkas & Detail Full)
     -------------------------------------------------------------------------- */
  certificates: {
    eyebrow: "Sertifikasi Kompetensi",
    eyebrowIcon: "award",
    titlePrefix: "Certifi",
    titleHighlight: "cates",
    subtitle:
      "Sertifikasi kompetensi dan pelatihan. Klik Lihat Detail untuk melihat sertifikat secara penuh.",
    items: [
      {
        image: "assets/cert-1.png",
        pdf: "assets/cert-1.pdf",
        alt: "Sertifikat CCNA: Introduction to Networks — 20 Desember 2024",
        title: "CCNA: Introduction to Networks",
        issuer: "Cisco Networking Academy",
        issuedDate: "20 Desember 2024",
        category: "Networking",
        description:
          "Sertifikasi dasar arsitektur jaringan komputer, pengalamatan IPv4/IPv6, protokol jaringan, serta konfigurasi awal switch dan router.",
      },
      {
        image: "assets/cert-2.png",
        pdf: "assets/cert-2.pdf",
        alt: "Sertifikat CCNA: Switching, Routing, and Wireless Essentials — 17 Juni 2025",
        title: "CCNA: Switching, Routing, and Wireless Essentials",
        issuer: "Cisco Networking Academy",
        issuedDate: "17 Juni 2025",
        category: "Routing & Switching",
        description:
          "Sertifikasi lanjutan meliputi konfigurasi VLAN, STP, EtherChannel, routing statis/dinamis, keamanan Layer 2, dan jaringan nirkabel.",
      },
      {
        image: "assets/cert-3.png",
        pdf: "assets/cert-3.pdf",
        alt: "Sertifikat Kompetensi BNSP Skema RF Engineer — 10 September 2025",
        title: "Sertifikat Kompetensi: RF Engineer",
        issuer: "Badan Nasional Sertifikasi Profesi (BNSP) — LSP Telekomunikasi",
        issuedDate: "10 September 2025",
        category: "RF & Telekomunikasi",
        description:
          "Sertifikasi kompetensi nasional kualifikasi RF Engineer bidang Telekomunikasi).",
      },
      {
        image: "assets/cert-4.png",
        pdf: "assets/cert-4.pdf",
        alt: "Sertifikat CCNA: Enterprise Networking, Security, and Automation — 24 Februari 2026",
        title: "CCNA: Enterprise Networking, Security, and Automation",
        issuer: "Cisco Networking Academy",
        issuedDate: "24 Februari 2026",
        category: "Enterprise Network",
        description:
          "Sertifikasi jaringan enterprise mencakup OSPF, keamanan jaringan, ACL, NAT, WAN, virtualisasi, dan otomasi jaringan.",
      },
      {
        image: "assets/cert-5.png",
        pdf: "assets/cert-5.pdf",
        alt: "Sertifikat MTCNA MikroTik Certified Network Associate — 5 Juni 2026",
        title: "MTCNA (MikroTik Certified Network Associate)",
        issuer: "MikroTik (Mikrotikls SIA)",
        issuedDate: "5 Juni 2026",
        category: "MikroTik",
        description:
          "Sertifikasi resmi MikroTik Certified Network Associate untuk manajemen router dan jaringan RouterOS.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     10. Contact (Kontak Profesional)
     -------------------------------------------------------------------------- */
  contact: {
    eyebrow: "Mari Terhubung",
    eyebrowIcon: "mail",
    titlePrefix: "Let's",
    titleHighlight: "Connect!",
    subtitle:
      "Terbuka untuk diskusi proyek, peluang magang, kolaborasi riset, maupun pertukaran ide di bidang telekomunikasi.",
    email: {
      title: "Email",
      icon: "mail",
      iconColor: "purple",
      address: "toyyibatuludzma31@gmail.com",
      subject: "Terhubung dari Personal Digital CV — Toyyibatul Udzma",
      sendLabel: "Kirim Email",
      copyLabel: "Salin",
    },
    socials: [
      {
        title: "LinkedIn",
        icon: "linkedin",
        iconColor: "teal",
        displayText: "linkedin.com/in/toyyibatul",
        buttonLabel: "Buka Profil",
        url: "https://www.linkedin.com/in/toyyibatul-udzma/",
      },
      {
        title: "GitHub",
        icon: "github",
        iconColor: "coral",
        displayText: "github.com/toyyibatul",
        buttonLabel: "Lihat Repositori",
        url: "/https://github.com/toyyibatuludzma31",
      },
    ],
  },

  /* --------------------------------------------------------------------------
     11. Footer
     -------------------------------------------------------------------------- */
  footer: {
    ownerName: "Toyyibatul Udzma",
    tagline: "Rembang, Jawa Tengah.",
    links: [
      { label: "Beranda", href: "#hero" },
      { label: "Proyek", href: "#projects" },
      { label: "Download CV", action: "download-cv" },
      { label: "Kontak", href: "#contact" },
    ],
  },
};
