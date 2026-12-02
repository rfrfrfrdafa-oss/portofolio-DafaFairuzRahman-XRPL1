# Website Portofolio — Dafa Fairuz Rahman

Repositori website portofolio pribadi untuk proyek **Sumatif Akhir Semester (PPLG — X RPL)** di **SMK Krian 1 Sidoarjo**. Situs ini dibangun menggunakan HTML semantik, CSS modern (Variabel CSS, Flexbox, Grid, *responsive media queries*), dan JavaScript vanilla tanpa backend atau database.

## Tautan

- **Website (GitHub Pages):** https://rfrfrfrdafa-oss.github.io/portofolio-DafaFairuzRahman-XRPL1/
- **Website (Vercel):** https://real-cv-d-zwe7.vercel.app/
- **Website (Netlify):** https://dafafairuz.netlify.app/
- **Repositori GitHub:** https://github.com/rfrfrfrdafa-oss/portofolio-DafaFairuzRahman-XRPL1
- **Profil LinkedIn:** https://www.linkedin.com/in/dafa-fairuz-rahman-072b2744a/
- **Dokumen Perancangan (PDF A4):** [Dokumen_Portofolio_DafaFairuzRahman.pdf](docs/Dokumen_Portofolio_DafaFairuzRahman.pdf)
- **Email:** dafafairuzrahman@gmail.com

## Bagian Website & Halaman

1. **Beranda (`#home`)** — Perkenalan profil, badge status interaktif, tombol unduh CV (`cv.pdf`), tautan sosial media (termasuk LinkedIn), serta ringkasan statistik.
2. **Tentang Saya (`#about`)** — Profil singkat siswa X RPL SMK Krian 1 Sidoarjo, latar belakang belajar, ringkasan fokus bidang, dan tombol *Read More*.
3. **Keahlian (`#skills`)** — Kelompok kemampuan teknis pada bidang pemrograman web, robotika & IoT, serta perangkat keras & Linux/WSL2.
4. **Layanan (`#services`)** — 4 layanan berbasis proyek nyata: *Web Development & UI*, *IoT & Electronics Prototyping*, *Applied AI & ML Prototyping*, serta *Security & System Diagnostics*.
5. **Proyek (`#portfolio`)** — 12 proyek latihan dan eksplorasi dengan filter kategori (*Web & Apps*, *Robotics & IoT*, *Systems & Security*, *3D & Media*) serta pratinjau Lightbox HD dan diagram SVG animasi.
6. **Sertifikat & Pencapaian (`#certificates`)** — 14 sertifikat online terverifikasi (Sololearn & Dicoding) lengkap dengan filter kategori, tanggal terbit, ID kredensial, tautan verifikasi resmi, dan berkas PDF lokal.
7. **Kontak (`#contact`)** — Informasi kontak aman tanpa data sensitif, tombol `mailto:` dan salin email, serta formulir pesan dengan validasi sisi klien.
8. **Halaman `playground.html`** — Halaman terpisah Playground Kubus Rubik 3D berbasis Three.js dengan fitur *auto-scramble*, *Auto Mix*, pengatur waktu, undo, dan tutorial pemula.
9. **Halaman `404.html`** — Halaman *404 Not Found* kustom bertema telemetri luar angkasa dengan navigasi cepat kembali ke beranda.

## Fitur Utama

- **Pengalih Bahasa Dwibahasa (`EN` / `ID`):** Tombol bahasa di header (`#lang-toggle` dengan ikon `svg/language-svgrepo-com.svg`) yang ditenagai modul kamus lokal `i18n.js` untuk menerjemahkan navigasi, profil, layanan, 12 proyek, 14 sertifikat, Lightbox (*Detail Lengkap* & *Panduan Bidang & Fase*), pencarian cepat, serta validasi formulir secara instan dengan penyimpanan preferensi di `localStorage`.
- **Pencarian Cepat Portofolio:** Tombol pencarian di header (`#header-search-btn`), launcher pojok kanan bawah, dan pintasan keyboard `/` atau `Ctrl+K` untuk mencari proyek, sertifikat, keahlian, dan bagian halaman.
- **Filter Kategori Terintegrasi:** Filter terpisah pada galeri Proyek (12 item) dan Sertifikat (14 item) yang sinkron langsung dengan navigasi Lightbox.
- **Lightbox Interaktif & Panduan Bidang:** Dilengkapi kontrol *zoom*, *pan*, pengalih tampilan *Original (HD)* vs *Animated SVG*, pintasan keyboard (`Esc`, `←`, `→`, `+`, `-`, `0`), serta tab **Full Details** dan **Field Guide & Phase** (penjelasan bidang dan fase belajar terkini).
- **Multi-Tema & Aksesibilitas:** Pengalih **Dark / Light Mode**, 4 palet warna (*Ocean*, *Forest*, *Amber*, *Rose*), kontrol latar belakang & rasi bintang/meteor tersimpan di `localStorage`, penghormatan `prefers-reduced-motion`, navigasi keyboard penuh, dan kontras teks `>= 4,5:1`.
- **Eco Mode Otomatis & Manual:** Menyesuaikan ukuran aset gambar dan mematikan animasi berat secara otomatis pada perangkat berspesifikasi ringan atau layar kecil.
- **Privasi Terjaga:** Tidak mencantumkan nomor telepon pribadi, alamat rumah lengkap, NIK, maupun NISN pada website maupun CV.

## Tangkapan Layar Website

| Beranda Desktop (Dark Mode — 1440×900) | Beranda Desktop (Light Mode + Constellation) |
| :---: | :---: |
| ![Beranda Desktop Dark Mode](docs/screenshots/desktop-home.png) | ![Beranda Desktop Light Mode](docs/screenshots/desktop-light-mode.png) |

| Galeri Proyek & Filter Kategori | Lightbox Full Details & Field Guide |
| :---: | :---: |
| ![Galeri Proyek](docs/screenshots/desktop-projects.png) | ![Lightbox Proyek ESP32](docs/screenshots/desktop-lightbox.png) |

| Tampilan Mobile Responsif (360×800) | Playground Kubus Rubik 3D (`playground.html`) |
| :---: | :---: |
| ![Mobile 360px](docs/screenshots/mobile-home.png) | ![Playground 3D Rubik](docs/screenshots/desktop-playground.png) |

## Catatan Keputusan Desain

### 1. Pemisahan Halaman Interaktif Berat & Alur Konten yang Jelas
Halaman utama (`index.html`) menyusun 7 bagian penting (*Beranda, Tentang Saya, Keahlian, Layanan, Proyek, Sertifikat, Kontak*) dengan navigasi *sticky* dan bilah pencarian cepat (`/` atau `Ctrl+K`) agar penguji maupun rekruter dapat menelusuri profil lengkap secara langsung dari atas ke bawah. Sementara itu, simulasi **3D Rubik's Cube Playground** (`playground.html`) yang memuat *engine* Three.js serta halaman kesalahan (`404.html`) dipisahkan menjadi file HTML tersendiri sehingga tidak memperlambat waktu muat halaman utama.

### 2. Sistem Variabel CSS Multi-Tema & Kepatuhan Kontras
Seluruh palet warna dikelola terpusat melalui CSS Custom Properties di `:root` untuk 4 tema (*Ocean*, *Forest*, *Amber*, *Rose*) dan disimpan ke `localStorage` melalui skrip ringan di `<head>` sebelum halaman digambar (*zero-flash*). Pada **Light Mode**, warna aksen digelapkan khusus (misalnya `#0369a1` untuk *Ocean*, `#047857` untuk *Forest*, `#b45309` untuk *Amber*, `#be123c` untuk *Rose*), dan tombol berlatar gradien memakai token `--btn-gradient` bernuansa lebih dalam agar teks putih `#ffffff` tetap memenuhi rasio kontras WCAG AA minimal **4,5:1** baik di mode gelap maupun terang.

### 3. Optimasi Performa Aset & Deteksi Perangkat (Eco Mode)
Untuk menjaga performa pada koneksi lambat maupun ponsel berspesifikasi rendah, setiap kartu proyek memakai foto terkompresi (`_web`) dan video latar memakai `preload="none"`, sedangkan gambar resolusi penuh (`_HD`) serta diagram SVG animasi (`svg/project*_hd.svg`) baru diambil secara malas (*lazy load*) ketika kartu dibuka di modal Lightbox. Selain itu, **Eco Mode** otomatis menonaktifkan animasi latar berat pada layar `< 768px` atau perangkat ber-RAM/CPU terbatas serta menghormati preferensi sistem `prefers-reduced-motion`.

### 4. Aksesibilitas Semantik, Privasi, & Transparansi Fase Belajar
Struktur halaman memakai landmark HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), urutan judul berjenjang (`h1` → `h2` → `h3`), atribut `alt` pada seluruh `<img>`, serta fokus tombol aksi mandiri tanpa elemen interaktif bersarang (*nested-interactive*). Di dalam Lightbox dan bagian *Services*, setiap karya dijelaskan secara realistis sesuai status nyata (misalnya tahap simulasi Wokwi pada proyek ESP32 LED Matrix, tahap belajar dasar pada Python/AI, serta instalasi fisik selesai pada hidroponik manual). Seluruh kontak menghindari penyertaan nomor ponsel pribadi, alamat rumah lengkap, NIK, atau NISN.

## Struktur Folder

```text
portofolio-DafaFairuzRahman-XRPL1/
├── index.html
├── playground.html
├── 404.html
├── style.css
├── i18n.js
├── script.js
├── swarm.js
├── cv.pdf
├── 352344_medium.mp4
├── docs/
│   ├── Dokumen_Portofolio_DafaFairuzRahman.pdf
│   └── screenshots/
│       ├── desktop-home.png
│       ├── desktop-light-mode.png
│       ├── desktop-projects.png
│       ├── desktop-lightbox.png
│       ├── desktop-playground.png
│       ├── desktop-404.png
│       └── mobile-home.png
├── images/         # Gambar & thumbnail proyek teroptimasi
├── svg/            # Favicon, ikon layanan, ikon sosial, & diagram SVG proyek
├── certificate/    # 14 berkas PDF sertifikat & gambar pratinjau
├── .gitignore
└── README.md
```

## Sumber & Lisensi Aset

| Aset / Pustaka | Sumber | Lisensi |
| :--- | :--- | :--- |
| Boxicons v2.1.4 | unpkg.com/boxicons | MIT / CC BY 4.0 |
| Google Fonts (Black Ops One, Poppins) | fonts.googleapis.com | SIL Open Font License 1.1 |
| Typed.js v2.0.12 | jsdelivr.net | MIT License |
| ScrollReveal | unpkg.com/scrollreveal | Open Source |
| Three.js v0.160.0 & Rubik's Cube 3D Engine | unpkg.com/three & Michael Kilong | MIT License |
| Ikon SVG TikTok, Kursor, Pencarian, Bahasa, & Layanan | SVG Repo & kustomisasi internal | CC0 / Open License |
| Video Latar Kosmik (`352344_medium.mp4`) | Pixabay Stock Video | Pixabay Content License (Bebas Royalti) |
| Foto Proyek, Diagram SVG, CV, & Sertifikat | Dokumentasi pribadi siswa (Sololearn, Dicoding, proyek SMK) | Milik Dafa Fairuz Rahman |
