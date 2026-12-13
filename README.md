# Personal Digital CV — Toyyibatul

Website **Personal Digital CV** satu halaman yang modern, interaktif, responsif, dan ramah aksesibilitas. Dirancang dengan tema **dark navy** yang dipadukan dengan aksen gradient **ungu, tosca, dan coral**, serta sentuhan visual **jaringan telekomunikasi** (motif node dan sinyal di bagian hero).

> Proyek ini dibuat dengan **Vibe Coding** memakai **Google Antigravity**.

---

## Fitur Utama

- **Hero & Network Signal Canvas**: Efek animasi node/jaringan telekomunikasi interaktif pada latar belakang hero, efek mengetik (*typing effect*) pada tagline, dan bingkai foto profil (`assets/foto.jpg`).
- **Navigasi Sticky & Responsif**: Smooth scroll, indikator menu aktif otomatis saat menggulir, serta menu *hamburger* khusus tampilan mobile.
- **Dark / Light Mode Toggle**: Beralih antara mode gelap (*dark navy*) dan mode terang secara instan dengan penyimpanan preferensi di `localStorage`.
- **About Me**: Kartu ringkasan minat, karakter, dan tujuan karier.
- **Interactive Timeline (Education & Experience)**: Node dan kartu linimasa yang dapat diklik untuk membuka/menutup detail riwayat akademik, pengalaman, beserta **galeri multi-foto dokumentasi kegiatan** lengkap dengan pratinjau *lightbox*.
- **Download CV (PDF)**: Tombol unduh CV (`assets/CV-Toyyibatul.pdf`) langsung dari Hero dan Footer.
- **Skills Filter & Animated Progress Bars**: Filter kategori **Semua**, **Teknis**, dan **Nonteknis** disertai animasi progress bar serta daftar chip keahlian.
- **Projects dengan Detail Modal**: Kartu proyek dengan efek hover dan modal detail interaktif (peran, poin implementasi, teknologi, serta tautan demo/repositori).
- **Certificates (6 Kartu)**: Grid berisi 6 kartu sertifikasi beserta tautan verifikasi kredensial.
- **Contact & Privasi Terjaga**: Hanya menampilkan kontak profesional (**Email** dengan tombol salin cepat, **LinkedIn**, dan **GitHub**) tanpa alamat rumah maupun nomor identitas.
- **Back-to-Top & Animasi Reveal**: Tombol kembali ke atas serta animasi kemunculan elemen saat scroll.

---

## Teknologi yang Digunakan

- **HTML5**: Struktur semantik, meta SEO dasar, dan Open Graph tags.
- **CSS3**: CSS Variables untuk tema gelap/terang, Flexbox & CSS Grid, glassmorphism, serta media queries responsif.
- **JavaScript (Vanilla ES6+)**: Manipulasi DOM, `IntersectionObserver`, Canvas 2D API, dan manajemen modal aksesibel.
- **Google Fonts**: `Playfair Display`, `Plus Jakarta Sans`, dan `JetBrains Mono`.
- **Lucide Icons (CDN)**: Ikon vektor konsisten di seluruh halaman.

---

## Struktur Proyek

```text
personal-digital-cv/
├── index.html          # Kerangka HTML utama (tanpa teks konten hardcoded)
├── data.js             # File khusus untuk mengedit seluruh teks, foto, & data CV
├── style.css           # Styling, animasi, dark/light theme, dan responsivitas
├── script.js           # Logika render konten dari data.js & interaktivitas
├── README.md           # Dokumentasi proyek
└── assets/
    ├── foto.jpg          # Foto profil
    ├── exp-1.svg.jpeg    # Dokumentasi pengalaman 1
    ├── exp-2.svg         # Placeholder foto kegiatan pengalaman 2
    ├── exp-3.svg         # Placeholder foto kegiatan pengalaman 3
    ├── CV-Toyyibatul.pdf # Placeholder dokumen CV PDF untuk tombol Download CV
    └── favicon.svg       # Ikon tab browser
```

---

## Cara Menjalankan di Lokal

Karena proyek ini murni front-end (*static site*), Anda dapat menjalankannya dengan cara berikut:

1. **Menggunakan Live Server (VS Code / Editor lainnya)**
   - Buka folder proyek, klik kanan `index.html`, lalu pilih **Open with Live Server**.

2. **Menggunakan Python HTTP Server**
   ```bash
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.

3. **Mengubah Konten & Menambah Banyak Foto Pengalaman**
   - Buka `data.js` untuk mengubah seluruh tulisan (profil, deskripsi, pendidikan, keahlian, pengalaman, proyek, sertifikat, kontak, dan footer) tanpa perlu menyentuh `index.html`.
   - Untuk menambah lebih dari satu foto pada sebuah pengalaman, tambahkan objek `{ src: "...", alt: "...", caption: "..." }` di dalam array `photos` pada item pengalaman terkait di `data.js`.

---

## Deploy ke GitHub & Vercel

1. **Unggah ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/username-anda/personal-digital-cv.git
   git push -u origin main
   ```

2. **Deploy ke Vercel**:
   - Masuk ke [Vercel](https://vercel.com/), pilih **Add New Project**, lalu impor repositori GitHub Anda.
   - Biarkan **Framework Preset** pada `Other` (static site) dan **Output Directory** kosong/default, lalu klik **Deploy**.
