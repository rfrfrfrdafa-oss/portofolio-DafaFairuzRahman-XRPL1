(() => {
    const STORAGE_KEY = 'portfolio-lang';

    const UI_STRINGS = {
        en: {
            pageTitle: 'Dafa Fairuz Rahman — Software Engineer & Developer',
            langToggleLabel: 'Switch language to Indonesian',
            langToggleTitle: 'Language: English (Switch to Indonesian)',
            langCode: 'EN',
            perfHigh: 'High',
            perfEco: 'Eco',
            perfHighTitle: 'Performance Mode: High (Click to switch to Eco / Battery Saver)',
            perfEcoTitle: 'Performance Mode: Eco (Click to switch to High Performance)',
            schemeDark: 'Dark',
            schemeLight: 'Light',
            schemeSwitchToLight: 'Switch to light appearance',
            schemeSwitchToDark: 'Switch to dark appearance',
            readMore: 'Read More',
            readLess: 'Read Less',
            copyEmail: 'Copy Email',
            copied: 'Copied!',
            copyFailed: 'Copy Failed',
            projectNoun: 'portfolio projects',
            certNoun: 'verified credentials',
            showingCount: (visible, total, noun) => `Showing ${visible} of ${total} ${noun}`,
            lightboxProjectCounter: (pos, total) => `Project ${pos} of ${total}`,
            lightboxCertCounter: (pos, total) => `Certificate ${pos} of ${total}`,
            lightboxCertSpec1: 'Topics & Competencies Covered',
            lightboxCertSpec2: 'Applied Portfolio Proof & Phase',
            lightboxProjSpec1: 'Technical Highlights',
            lightboxProjSpec2: 'Current Phase & Next Step',
            lightboxDefaultCertPhase: 'Verified Study',
            lightboxDefaultProjPhase: 'Completed Work',
            searchStatusDefault: 'Quick links — type to search 12 projects, 14 certificates & skills',
            searchStatusScope: (count) => `Showing ${count} items`,
            searchStatusQuery: (count, query) => `${count} result${count === 1 ? '' : 's'} for "${query}"`,
            searchEmpty: (query) => `No matches found for "${query}". Try keywords like ESP32, Python, Angular, Linux, or Rubik.`,
            searchPreview: 'Preview',
            searchOpen: 'Open',
            searchGo: 'Go',
            errNameRequired: 'Please enter your full name.',
            errNameShort: 'Name must be at least 2 characters long.',
            errEmailRequired: 'Please enter your email address.',
            errEmailInvalid: 'Please enter a valid email address (example: name@domain.com).',
            errPhoneInvalid: 'Please enter a valid phone number (7-18 digits) or leave it blank.',
            errSubjectShort: 'Subject must be at least 3 characters or left blank.',
            errMessageRequired: 'Please write your message before sending.',
            errMessageShort: 'Message must be at least 10 characters long.',
            errFormSummary: (count) => `Please fix ${count} highlighted field${count > 1 ? 's' : ''} before submitting.`,
            modalSuccessTitle: 'Thank you!',
            modalSuccessBody: 'Your message has been sent successfully.',
            modalSuccessHint: 'Select OK to close this message.',
            ecoAutoBgStatus: 'Eco mode enabled automatically for this device/screen.',
            ecoManualBgStatus: 'Eco mode active. Meteor and video effects are paused.',
            videoRecommendDark: 'Video backgrounds look more cinematic in dark mode and keep the foreground easy to read.',
            meteorRecommendDark: 'Meteor trails are recommended in dark mode for a clearer night-sky effect.',
            videoLoading: 'Loading cinematic video scene…',
            videoPausedEco: 'Cinematic video paused (Eco mode active).',
            videoActive: 'Cinematic video scene active.',
            videoError: 'Could not play the video background.',
            menuOpenLabel: 'Open navigation menu',
            menuCloseLabel: 'Close navigation menu',
            ecoNoticeAuto: 'Sorry, your device or screen size is too small for this effect.',
            ecoNoticeManual: 'Eco mode is active. Turn off Eco mode first to enable this effect.',
            ecoToastTitleAuto: 'Device Unsupported',
            ecoToastTitleManual: 'Eco Mode Active',
            ecoToastBadge: 'Eco Mode Notice',
            cosmicToastBadge: 'Cosmic Event Detected',
            meteorDisabledAuto: 'Disabled: Device/screen too small for this effect',
            meteorDisabledManual: 'Disabled in Eco Mode (Turn off Eco Mode to enable)',
            meteorToggleTitle: 'Toggle meteor shower trails',
            heroBadgeTitle: 'Software Engineering • SMK Krian 1',
            cosmicEvents: [
                { title: 'Perseid Meteor Storm', desc: 'Intense cosmic debris cluster entering the atmosphere' },
                { title: 'Geminids Stardust Surge', desc: 'Ionized stardust wave blazing across local space sector' },
                { title: 'Superbolide Fireball Event', desc: 'Rare giant cosmic fireball detected on collision trajectory!' }
            ],
            lightboxOpenPdf: 'Open Original PDF',
            lightboxOpenNewTab: 'Open in New Tab',
            lightboxOpenPdfTitle: 'Open original certificate PDF in new tab',
            lightboxOpenSvgTitle: 'Open animated SVG in a new tab',
            lightboxOpenImgTitle: 'Open full-resolution image in a new tab',
            lightboxVerifyTitle: (title, id, issuer) => `Verify ${title} (${id}) on ${issuer || 'Issuer'}`,
            searchSectionHomeTitle: 'Home',
            searchSectionHomeMeta: 'Hero introduction, stats, and CV download',
            searchSectionHomeKeys: 'home hero intro summary resume',
            searchSectionAboutTitle: 'About Me',
            searchSectionAboutMeta: 'SMK Krian 1 Sidoarjo — Software Engineering (X RPL)',
            searchSectionAboutKeys: 'about profile education smk krian 1 sidoarjo',
            searchSectionSkillsTitle: 'Technical Skills',
            searchSectionSkillsMeta: 'Web & Programming, Robotics & IoT, Hardware & Tools',
            searchSectionSkillsKeys: 'skills capabilities stack tools',
            searchSectionProjectsTitle: 'Latest Projects',
            searchSectionProjectsMeta: '12 portfolio works with categories and HD/SVG lightbox',
            searchSectionProjectsKeys: 'projects portfolio gallery works',
            searchSectionCertsTitle: 'Licenses & Certificates',
            searchSectionCertsMeta: '14 verified credentials from Sololearn & Dicoding',
            searchSectionCertsKeys: 'certificates credentials licenses sololearn dicoding verify',
            searchSectionContactTitle: 'Contact Me',
            searchSectionContactMeta: 'Email (dafafairuzrahman@gmail.com), LinkedIn & form',
            searchSectionContactKeys: 'contact email linkedin social message form',
            searchSectionPlaygroundTitle: "3D Rubik's Cube Playground",
            searchSectionPlaygroundMeta: 'Interactive Three.js cube sandbox with auto-scramble & timer',
            searchSectionPlaygroundKeys: 'rubik cube 3d playground game scramble threejs',
            searchSectionCvTitle: 'Curriculum Vitae (PDF)',
            searchSectionCvMeta: 'Download A4 CV PDF — Dafa Fairuz Rahman',
            searchSectionCvKeys: 'cv pdf resume download linkedin',
            searchBadgeSection: 'Section',
            searchBadgePlayground: 'Playground',
            searchBadgeDocument: 'Document',
            searchBadgeProject: 'Project',
            searchBadgeCertificate: 'Certificate',
            searchBadgeSkills: 'Skills',
            searchBadgeService: 'Service',
            searchPreviewAria: (title) => `Preview ${title}`,
            searchOpenAria: (title) => `Open ${title}`,
            typedStrings: ['Web & UI Developer', 'IoT & Prototyping Builder', 'Applied AI Explorer', 'Software Engineering Student']
        },
        id: {
            pageTitle: 'Dafa Fairuz Rahman — Portofolio Siswa RPL & Pengembang Web',
            langToggleLabel: 'Ubah bahasa ke Bahasa Inggris',
            langToggleTitle: 'Bahasa: Indonesia (Klik untuk pindah ke Bahasa Inggris)',
            langCode: 'ID',
            perfHigh: 'Tinggi',
            perfEco: 'Hemat',
            perfHighTitle: 'Mode Performa: Tinggi (Klik untuk pindah ke Mode Hemat)',
            perfEcoTitle: 'Mode Performa: Hemat (Klik untuk kembali ke Performa Tinggi)',
            schemeDark: 'Gelap',
            schemeLight: 'Terang',
            schemeSwitchToLight: 'Pindah ke mode terang',
            schemeSwitchToDark: 'Pindah ke mode gelap',
            readMore: 'Baca Selengkapnya',
            readLess: 'Sembunyikan',
            copyEmail: 'Salin Email',
            copied: 'Tersalin!',
            copyFailed: 'Gagal Salin',
            projectNoun: 'proyek',
            certNoun: 'sertifikat',
            showingCount: (visible, total, noun) => `Menampilkan ${visible} dari ${total} ${noun}`,
            lightboxProjectCounter: (pos, total) => `Proyek ${pos} dari ${total}`,
            lightboxCertCounter: (pos, total) => `Sertifikat ${pos} dari ${total}`,
            lightboxCertSpec1: 'Materi yang Dipelajari',
            lightboxCertSpec2: 'Penerapan & Posisi Belajar',
            lightboxProjSpec1: 'Detail Teknis',
            lightboxProjSpec2: 'Status & Langkah Berikutnya',
            lightboxDefaultCertPhase: 'Sudah Selesai',
            lightboxDefaultProjPhase: 'Sudah Jadi',
            searchStatusDefault: 'Menu cepat — ketik untuk mencari 12 proyek, 14 sertifikat & skill',
            searchStatusScope: (count) => `Menampilkan ${count} item`,
            searchStatusQuery: (count, query) => `${count} hasil untuk "${query}"`,
            searchEmpty: (query) => `Hasil untuk "${query}" belum ditemukan. Coba kata kunci seperti ESP32, Python, Angular, Linux, atau Rubik.`,
            searchPreview: 'Lihat',
            searchOpen: 'Buka',
            searchGo: 'Buka',
            errNameRequired: 'Nama lengkap perlu diisi.',
            errNameShort: 'Nama minimal terdiri dari 2 huruf.',
            errEmailRequired: 'Alamat email perlu diisi.',
            errEmailInvalid: 'Format email belum sesuai (contoh: nama@domain.com).',
            errPhoneInvalid: 'Nomor HP berisi 7–18 angka, atau boleh dikosongkan.',
            errSubjectShort: 'Subjek minimal 3 karakter, atau boleh dikosongkan.',
            errMessageRequired: 'Pesan perlu diisi sebelum dikirim.',
            errMessageShort: 'Pesan minimal berisi 10 karakter.',
            errFormSummary: (count) => `Ada ${count} kolom yang perlu diperbaiki dulu sebelum mengirim pesan.`,
            modalSuccessTitle: 'Terima kasih!',
            modalSuccessBody: 'Pesan sudah berhasil dikirim.',
            modalSuccessHint: 'Pilih OK untuk menutup pesan ini.',
            ecoAutoBgStatus: 'Mode Hemat aktif otomatis untuk ukuran layar atau perangkat ini.',
            ecoManualBgStatus: 'Mode Hemat aktif. Efek meteor dan video latar dijeda.',
            videoRecommendDark: 'Latar video lebih cocok dipakai di mode gelap supaya teks tetap jelas.',
            meteorRecommendDark: 'Efek hujan meteor paling jelas dilihat saat mode gelap.',
            videoLoading: 'Memuat video latar…',
            videoPausedEco: 'Video latar dijeda karena Mode Hemat aktif.',
            videoActive: 'Video latar sedang diputar.',
            videoError: 'Video latar gagal diputar.',
            menuOpenLabel: 'Buka menu navigasi',
            menuCloseLabel: 'Tutup menu navigasi',
            ecoNoticeAuto: 'Maaf, ukuran layar atau perangkat ini terlalu kecil untuk efek tersebut.',
            ecoNoticeManual: 'Mode Hemat sedang aktif. Matikan dulu jika ingin menjalankan efek ini.',
            ecoToastTitleAuto: 'Layar Terlalu Kecil',
            ecoToastTitleManual: 'Mode Hemat Aktif',
            ecoToastBadge: 'Info Mode Hemat',
            cosmicToastBadge: 'Efek Meteor',
            meteorDisabledAuto: 'Dinonaktifkan: Layar/perangkat terlalu kecil untuk efek ini',
            meteorDisabledManual: 'Dinonaktifkan saat Mode Hemat aktif (Matikan dulu untuk memakai efek ini)',
            meteorToggleTitle: 'Nyalakan/matikan efek hujan meteor',
            heroBadgeTitle: 'Rekayasa Perangkat Lunak • SMK Krian 1',
            cosmicEvents: [
                { title: 'Hujan Meteor Perseid', desc: 'Banyak meteor melintas sekaligus di latar belakang' },
                { title: 'Lintasan Meteor Geminids', desc: 'Gelombang meteor tipis lewat lebih cepat di layar' },
                { title: 'Meteor Terang Superbolide', desc: 'Satu meteor besar tampak melintas lebih terang!' }
            ],
            lightboxOpenPdf: 'Buka PDF Asli',
            lightboxOpenNewTab: 'Buka di Tab Baru',
            lightboxOpenPdfTitle: 'Buka file PDF asli sertifikat di tab baru',
            lightboxOpenSvgTitle: 'Buka gambar SVG animasi di tab baru',
            lightboxOpenImgTitle: 'Buka gambar ukuran penuh di tab baru',
            lightboxVerifyTitle: (title, id, issuer) => `Cek keaslian ${title} (${id}) di ${issuer || 'penerbit'}`,
            searchSectionHomeTitle: 'Beranda',
            searchSectionHomeMeta: 'Ringkasan profil, statistik & tombol unduh CV',
            searchSectionHomeKeys: 'beranda home hero ringkasan cv',
            searchSectionAboutTitle: 'Tentang Saya',
            searchSectionAboutMeta: 'SMK Krian 1 Sidoarjo — Rekayasa Perangkat Lunak (X RPL)',
            searchSectionAboutKeys: 'tentang profil pendidikan smk krian 1 sidoarjo',
            searchSectionSkillsTitle: 'Keahlian Teknis',
            searchSectionSkillsMeta: 'Pemrograman Web, Robotika & IoT, Hardware & Linux',
            searchSectionSkillsKeys: 'keahlian kemampuan skill tools',
            searchSectionProjectsTitle: 'Proyek Terbaru',
            searchSectionProjectsMeta: '12 proyek portofolio dengan filter kategori & pratinjau HD/SVG',
            searchSectionProjectsKeys: 'proyek portofolio galeri karya',
            searchSectionCertsTitle: 'Lisensi & Sertifikat',
            searchSectionCertsMeta: '14 sertifikat Sololearn & Dicoding yang bisa diverifikasi',
            searchSectionCertsKeys: 'sertifikat lisensi sololearn dicoding verifikasi',
            searchSectionContactTitle: 'Kontak Saya',
            searchSectionContactMeta: 'Email (dafafairuzrahman@gmail.com), LinkedIn & form pesan',
            searchSectionContactKeys: 'kontak email linkedin pesan formulir',
            searchSectionPlaygroundTitle: 'Game Kubus Rubik 3D',
            searchSectionPlaygroundMeta: 'Latihan & main kubus Rubik 3D dengan pengacak otomatis & timer',
            searchSectionPlaygroundKeys: 'rubik kubus 3d playground permainan threejs',
            searchSectionCvTitle: 'CV Portofolio (PDF)',
            searchSectionCvMeta: 'Unduh CV A4 PDF — Dafa Fairuz Rahman',
            searchSectionCvKeys: 'cv pdf resume unduh linkedin',
            searchBadgeSection: 'Bagian',
            searchBadgePlayground: 'Playground',
            searchBadgeDocument: 'Dokumen',
            searchBadgeProject: 'Proyek',
            searchBadgeCertificate: 'Sertifikat',
            searchBadgeSkills: 'Skill',
            searchBadgeService: 'Layanan',
            searchPreviewAria: (title) => `Lihat ${title}`,
            searchOpenAria: (title) => `Buka ${title}`,
            typedStrings: ['Pengembang Web & UI', 'Pembuat Prototipe IoT', 'Pelajar Python & AI', 'Siswa RPL SMK Krian 1']
        }
    };

    const FIELD_GUIDES_ID = {
        'web-ui': {
            name: 'Pengembangan Web & Tampilan UI',
            phaseBadge: 'Sedang Naik Tingkat',
            overview: 'Bidang ini berfokus pada pembuatan tampilan website yang rapi dengan HTML semantik, pengaturan tata letak responsif lewat CSS Flexbox/Grid serta variabel CSS, dan interaksi JavaScript.',
            progress: 'Posisi saat ini: Dasar HTML, CSS, dan DOM JavaScript sudah dikuasai dengan baik. Saat ini sedang lanjut mempelajari TypeScript, komponen Angular, serta persiapan menuju backend.',
            steps: [
                { label: 'Tahap 1 • Selesai', text: 'HTML Semantik, CSS Responsif (360px–1440px) & DOM JavaScript', state: 'done' },
                { label: 'Tahap 2 • Berjalan', text: 'UI Canvas Interaktif, Lightbox, Pencarian Web & Pengenalan TypeScript', state: 'active' },
                { label: 'Tahap 3 • Target', text: 'Mempelajari REST API Backend, Database & Deployment Full-Stack', state: 'pending' }
            ]
        },
        'frameworks-ts': {
            name: 'Framework Frontend & TypeScript',
            phaseBadge: 'Baru Memulai',
            overview: 'TypeScript dan framework seperti Angular membantu penulisan kode web yang lebih terstruktur melalui pengecekan tipe data dan pembagian komponen yang jelas.',
            progress: 'Posisi saat ini: Telah menyelesaikan kelas pengantar Google Angular dan TypeScript untuk memahami cara kerja komponen di atas JavaScript dasar.',
            steps: [
                { label: 'Tahap 1 • Selesai', text: 'Dasar HTML5, CSS3 & JavaScript ES6+', state: 'done' },
                { label: 'Tahap 2 • Berjalan', text: 'Tipe Data TypeScript, Komponen Angular & Dasar Template', state: 'active' },
                { label: 'Tahap 3 • Target', text: 'Membuat Aplikasi Web SPA yang Terhubung ke API Backend', state: 'pending' }
            ]
        },
        'iot-embedded': {
            name: 'Prototipe IoT & Elektronika',
            phaseBadge: 'Simulasi ke Alat Nyata',
            overview: 'Bidang ini menggabungkan pemrograman mikrokontroler (C++ pada Arduino atau ESP32) dengan komponen fisik seperti sensor, layar LCD, LED matriks, dan motor servo.',
            progress: 'Posisi saat ini: Mulai beranjak dari simulasi rangkaian di Wokwi dan proyek hidroponik manual ke perakitan sensor breadboard fisik serta persiapan alat ESP32.',
            steps: [
                { label: 'Tahap 1 • Selesai', text: 'Simulasi Wokwi, Shift Register (74HC595) & Logika Timer C++', state: 'done' },
                { label: 'Tahap 2 • Berjalan', text: 'Rangkaian Breadboard Sensor/Servo Fisik & Simulasi LED Matriks ESP32', state: 'active' },
                { label: 'Tahap 3 • Target', text: 'Memasang Sensor Otomatis ke Hidroponik & Merakit Hardware ESP32', state: 'pending' }
            ]
        },
        'ai-python': {
            name: 'Dasar Python & Eksperimen AI',
            phaseBadge: 'Masih Tahap Awal',
            overview: 'Mencakup dasar pemrograman Python, script aplikasi sederhana dengan perhitungan matematika, pemahaman mengenai bias dataset pada AI, serta demo kamera Teachable Machine.',
            progress: 'Posisi saat ini: Masih berada di tahap belajar dasar — terus melatih sintaks Python, materi Dasar AI Dicoding, dan uji coba model kamera secara bertahap.',
            steps: [
                { label: 'Tahap 1 • Berjalan', text: 'Dasar Python, Pengenalan AI, Bias Data & Demo Teachable Machine', state: 'active' },
                { label: 'Tahap 2 • Berikutnya', text: 'Membuat Script Python Sederhana & Mendalami Alur Kerja ML', state: 'pending' },
                { label: 'Tahap 3 • Target', text: 'Menambahkan Fitur AI Ringan ke Proyek Web atau Perangkat', state: 'pending' }
            ]
        },
        'security-systems': {
            name: 'Linux, Hardware PC & Lab Keamanan',
            phaseBadge: 'Latihan Lab Lokal',
            overview: 'Menggabungkan praktik perakitan dan pengecekan hardware PC dengan penggunaan terminal Linux, manajemen file, serta latihan keamanan web di lingkungan lab lokal.',
            progress: 'Posisi saat ini: Rutin berlatih di terminal WSL2 (Ubuntu & Kali Linux) untuk perintah CLI dan keamanan dasar, di samping praktik merakit serta merawat PC/laptop.',
            steps: [
                { label: 'Tahap 1 • Berjalan', text: 'Setup WSL2 Ubuntu & Kali, Perintah CLI & Praktik Rakit PC', state: 'active' },
                { label: 'Tahap 2 • Berikutnya', text: 'Mempelajari Checklist Keamanan Web Terstruktur & Catatan Lab', state: 'pending' },
                { label: 'Tahap 3 • Target', text: 'Audit Keamanan Web Dasar & Pengamanan Aplikasi', state: 'pending' }
            ]
        },
        'creative-3d': {
            name: 'Scene 3D & Editing Video',
            phaseBadge: 'Eksplorasi Selesai',
            overview: 'Latihan menata objek 3D di game engine serta memotong klip, mengatur kecepatan, dan menyelaraskan audio di timeline editing video.',
            progress: 'Posisi saat ini: Praktik penataan scene awal di Unity 6 dan penyusunan timeline video multi-track sudah selesai dikerjakan.',
            steps: [
                { label: 'Tahap 1 • Selesai', text: 'Menyusun Layer Video Multi-Track & Dasar Hierarki Objek 3D', state: 'done' },
                { label: 'Tahap 2 • Berjalan', text: 'Scene Awal Unity 6 & Praktik Editing Timeline Selesai', state: 'active' },
                { label: 'Tahap 3 • Opsional', text: 'Menambahkan Script Gameplay C# atau Grafis 3D di Browser', state: 'pending' }
            ]
        },
        'general-foundations': {
            name: 'Dasar Komputasi & Logika',
            phaseBadge: 'Sudah Rampung',
            overview: 'Pemahaman dasar cara kerja komputer dan internet, cara memecahkan masalah lewat logika algoritma, serta pengelolaan keuangan pribadi.',
            progress: 'Posisi saat ini: Kelas-kelas dasar ini sudah selesai dan langsung diterapkan saat menulis kode web, mikrokontroler C++, maupun Python.',
            steps: [
                { label: 'Tahap 1 • Selesai', text: 'Dasar Komputer, Logika Algoritma & Literasi Keuangan', state: 'done' },
                { label: 'Tahap 2 • Berjalan', text: 'Diterapkan pada Pengerjaan Proyek Portofolio SAS', state: 'active' },
                { label: 'Tahap 3 • Berikutnya', text: 'Fokus Memperdalam Web, Embedded Systems & AI', state: 'pending' }
            ]
        }
    };

    const PROJECT_DETAILS_ID = [
        {
            fieldKey: 'iot-embedded',
            phase: 'Simulasi Selesai',
            desc: 'Simulasi Arduino Uno (ATmega328P) di Wokwi yang mengendalikan shift register 74HC595 untuk menyalakan urutan banyak LED secara bersamaan hanya menggunakan tiga pin mikrokontroler.',
            highlights: 'Teknik bit-shifting LED (pin data, clock, latch) serta uji jalur kabel virtual sebelum dirakit di hardware.',
            status: 'Simulasi di Wokwi sudah selesai; konsep hemat pin ini dipakai saat lanjut ke rangkaian breadboard dan ESP32.'
        },
        {
            fieldKey: 'ai-python',
            phase: 'Demo Web Selesai',
            desc: 'Game Batu-Gunting-Kertas ("Gunting / Kertas") di browser yang membaca gerakan tangan langsung lewat webcam memakai model Teachable Machine.',
            highlights: 'Deteksi kamera real-time (akurasi terbaca ~89%+), akses webcam, dan logika game JavaScript.',
            status: 'Berjalan lancar sebagai demo ML di browser, sambil terus mempelajari Python dan teori AI secara bertahap.'
        },
        {
            fieldKey: 'iot-embedded',
            phase: 'Sudah Tanam • IoT Menyusul',
            desc: 'Instalasi tanaman hidroponik kangkung menggunakan botol plastik bekas yang disiapkan agar nantinya dapat dipasangi sensor pengukur pH air, nutrisi (EC), dan suhu.',
            highlights: 'Pemakaian botol daur ulang, ruang sirkulasi akar, serta rencana pembacaan sensor dan penyiraman otomatis.',
            status: 'Bagian wadah dan penanaman manual sudah selesai; tahap selanjutnya merakit dan menyambungkan modul sensor IoT.'
        },
        {
            fieldKey: 'security-systems',
            phase: 'Praktik Bengkel Selesai',
            desc: 'Dokumentasi praktik hardware di bengkel SMK RPL, mulai dari mengenali slot motherboard ASUS LGA, uji coba rakitan test-bench PC, prosedur keamanan elektrostatis (ESD), hingga pembongkaran laptop.',
            highlights: 'Identifikasi komponen fisik, pengujian booting test-bench, pembersihan pendingin internal, dan troubleshooting dasar.',
            status: 'Sudah selesai dipraktikkan langsung di sekolah dan menjadi dasar pengalaman layanan Keamanan & Hardware.'
        },
        {
            fieldKey: 'creative-3d',
            phase: 'Praktik Selesai',
            desc: 'Proyek editing video timeline multi-track sepanjang 02:16 menit yang menggabungkan beberapa layer klip, pemotongan rapat, efek slow-motion 0.7x, dan sinkronisasi audio.',
            highlights: 'Pengaturan track bertumpuk, penyesuaian tempo klip, kontrol kecepatan video, dan keseimbangan suara.',
            status: 'Selesai sebagai tugas praktik pengolahan video digital.'
        },
        {
            fieldKey: 'ai-python',
            phase: 'Aplikasi Desktop Selesai',
            desc: 'Aplikasi jam analog desktop yang dibuat dengan Python Tkinter untuk menggerakkan jarum jam, menit, detik, dan menampilkan tanggal berbahasa Indonesia memakai rumus sinus dan kosinus.',
            highlights: 'Penggambaran jarum jam di Canvas secara real-time tiap detik dengan trigonometri dan GUI Tkinter.',
            status: 'Aplikasi desktop ringan ini berjalan baik dan membantu melatih logika dasar pemrograman Python.'
        },
        {
            fieldKey: 'creative-3d',
            phase: 'Eksplorasi Selesai',
            desc: 'Latihan menyusun scene 3D awal ("GetStarted_Scene") di Unity 6 (6000.0.4f1 DX12) lengkap dengan susunan platform lompatan, Directional Light, langit malam SkyNight, dan objek bintang.',
            highlights: 'Pengaturan hierarki objek Unity 6, posisi platform & collider, pencahayaan, serta material skybox.',
            status: 'Selesai sebagai latihan pengenalan environment 3D di Unity 6.'
        },
        {
            fieldKey: 'security-systems',
            phase: 'Lab Rutin Dipakai',
            desc: 'Menyiapkan dua lingkungan Linux sekaligus di Windows lewat WSL2 (Ubuntu dan Kali Linux) untuk latihan perintah terminal Bash, pengecekan disk ext4, dan simulasi uji lab keamanan.',
            highlights: 'Berbagi file `/mnt/c` Windows–Linux, navigasi CLI, pengecekan kapasitas storage, dan latihan keamanan web dasar.',
            status: 'Masih aktif dipakai rutin untuk membiasakan diri dengan terminal Linux dan belajar dasar keamanan web.'
        },
        {
            fieldKey: 'iot-embedded',
            phase: 'Alat Fisik Sudah Berjalan',
            desc: 'Prototipe breadboard fisik memakai Arduino Uno, sensor jarak ultrasonik HC-SR04, layar LCD 16×2, dan motor servo mikro SG90 untuk membaca jarak serta menggerakkan tuas otomatis.',
            highlights: 'Perakitan kabel breadboard fisik, tampilan jarak sentimeter real-time di LCD 16×2, dan sudut putaran servo sesuai jarak.',
            status: 'Sudah dirakit dan diuji pada komponen fisik sebagai langkah lanjutan dari simulator.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Proyek Kreatif Selesai',
            desc: 'Pemutar musik di browser dengan efek visualizer spektrum audio melingkar 6 sumbu menggunakan JavaScript, Node.js, data lagu JSON, OpenType, serta custom shader GLSL (.frag).',
            highlights: 'Analisis frekuensi Web Audio API, shader cahaya GLSL custom, dan daftar lagu dari JSON.',
            status: 'Proyek eksperimen tampilan web kreatif & WebGL yang sudah selesai.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Tayang Online',
            desc: 'Website portofolio tugas SAS ini, dilengkapi mode Terang/Gelap, 4 pilihan warna tema, Mode Hemat (Eco), animasi Canvas meteor & konstelasi, Pencarian Cepat, filter kategori, dan game Rubik 3D.',
            highlights: 'Tampilan responsif 360px–1440px, navigasi keyboard, mode Live Swarm, Lightbox HD/SVG, serta dwibahasa ID/EN.',
            status: 'Sudah tayang di GitHub Pages, Netlify, dan Vercel serta terus dirapikan untuk penilaian SAS SMK Krian 1.'
        },
        {
            fieldKey: 'iot-embedded',
            phase: 'Simulasi Wokwi Selesai',
            desc: 'Kode C++ ESP32 (nexa_matrix_boot.ino) untuk menyalakan panel LED matriks WS2812B 16×16 memakai urutan boot non-blocking (TEST_CORNERS -> TEST_ALL_PIXELS -> STATIC_FACE) di simulator Wokwi.',
            highlights: 'Urutan BootStage berbasis `millis()` tanpa delay memblokir, pemetaan 256 LED RGB, dan tampilan ekspresi wajah.',
            status: 'Sudah diuji di simulasi Wokwi; rencana berikutnya merakit dan mencoba langsung ke papan ESP32 asli.'
        }
    ];

    const CERT_DETAILS_ID = [
        {
            fieldKey: 'web-ui',
            phase: 'Sertifikat Inti',
            desc: 'Menyelesaikan kelas JavaScript Intermediate di Sololearn yang membahas fitur ES6+, fungsi asinkron, olah array/objek, akses DOM, serta penulisan script web yang rapi.',
            highlights: 'Topik: Arrow function, destructuring, closure, dasar promise/async, event listener, dan DOM.',
            status: 'Langsung dipakai untuk membangun Lightbox, filter kategori, Quick Search, dan Playground Rubik di website ini.'
        },
        {
            fieldKey: 'frameworks-ts',
            phase: 'Materi Lanjutan',
            desc: 'Menyelesaikan kursus Angular di Sololearn (disusun bersama tim Angular Google) tentang cara kerja komponen, template, data binding, service, dan dependency injection.',
            highlights: 'Topik: Struktur komponen, template UI dinamis, dependency injection, dan konsep routing SPA.',
            status: 'Tahap perkenalan framework: memahami pola kerja framework modern di atas JavaScript dasar.'
        },
        {
            fieldKey: 'frameworks-ts',
            phase: 'Materi Lanjutan',
            desc: 'Meraih sertifikat TypeScript dari Sololearn yang membahas penulisan tipe data statis, interface, union type, serta cara mengurangi bug sebelum aplikasi dijalankan.',
            highlights: 'Topik: Type annotation, interface, pengecekan error saat compile, dan kode JS/TS yang lebih aman.',
            status: 'Memperkuat dasar JavaScript sebelum nantinya mencoba proyek dengan framework berskala lebih besar.'
        },
        {
            fieldKey: 'ai-python',
            phase: 'Belajar Dasar',
            desc: 'Menyelesaikan materi tentang bahaya bias dalam data latih AI, cara mengecek ketidakseimbangan dataset, dan prinsip menjaga model AI tetap adil.',
            highlights: 'Topik: Sampling data yang seimbang, deteksi bias, dan tanggung jawab penggunaan data di AI.',
            status: 'Melengkapi dasar teori AI agar lebih teliti saat memilih data pada eksperimen ML sederhana.'
        },
        {
            fieldKey: 'frameworks-ts',
            phase: 'Sertifikat Terverifikasi',
            desc: 'Menyelesaikan kelas Front-end for Beginners (bersama tim Google Angular) yang membahas struktur markup modern, layout responsif, dan pola pikir pemecahan UI menjadi komponen.',
            highlights: 'Topik: Susunan halaman rapi, styling tata letak, interaksi DOM, dan pengenalan arsitektur komponen.',
            status: 'Diterapkan pada layout portofolio ini supaya tetap nyaman dibuka dari HP 360px hingga layar 1440px.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Sertifikat Inti',
            desc: 'Menyelesaikan jalur Web Development di Sololearn yang menggabungkan HTML5 semantik, CSS3 responsif, dan JavaScript interaktif dalam satu alur belajar.',
            highlights: 'Topik: Struktur halaman web, selektor CSS/Flexbox, validasi form, dan JavaScript di sisi browser.',
            status: 'Ilmu intinya langsung terlihat di seluruh website portofolio ini beserta halaman Playground Rubik 3D dan 404.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan kelas Introduction to JavaScript tentang variabel, tipe data, percabangan if/else, perulangan, fungsi, objek, dan dasar penanganan klik/input di browser.',
            highlights: 'Topik: Logika dasar JS, event listener, kondisi/looping, dan cara mencari bug sederhana.',
            status: 'Kelas dasar yang menjadi fondasi sebelum lanjut ke JavaScript Intermediate.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan Introduction to CSS tentang selektor, spesifisitas, box model, penataan Flexbox/Grid, pemilihan huruf, serta efek transisi.',
            highlights: 'Topik: Box model, layout Flexbox/Grid, jarak/spacing rapi, dan media query untuk layar HP–desktop.',
            status: 'Dipakai mengatur 4 palet warna tema, mode Gelap/Terang, dan tombol header yang sejajar rapi.'
        },
        {
            fieldKey: 'web-ui',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan Introduction to HTML dengan penekanan pada tag semantik, form input yang jelas, penyematan gambar dengan atribut `alt`, serta urutan heading yang benar.',
            highlights: 'Topik: Tag semantik `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, label form, dan `alt` teks.',
            status: 'Dipakai langsung untuk menjaga struktur semantik dan aksesibilitas halaman pada proyek SAS SMK Krian 1.'
        },
        {
            fieldKey: 'general-foundations',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan kursus Tech for Everyone di Sololearn yang mengenalkan cara kerja komputer mengolah data, internet, dasar cloud, dan pola pikir digital.',
            highlights: 'Topik: Gambaran cara kerja komputer, jaringan web, representasi data, dan ekosistem teknologi.',
            status: 'Membantu memahami konteks sistem di balik latihan Linux WSL2, deployment web statis, dan perangkat IoT.'
        },
        {
            fieldKey: 'general-foundations',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan Coding Foundations untuk melatih logika pemecahan masalah langkah demi langkah, kontrol alur program, dan dasar struktur data.',
            highlights: 'Topik: Logika algoritma dasar, perulangan, percabangan kondisi, fungsi, dan pembacaan error.',
            status: 'Terpakai di semua bahasa yang dicoba sekarang: JavaScript di web, C++ di ESP32/Arduino, dan Python.'
        },
        {
            fieldKey: 'ai-python',
            phase: 'Belajar Dasar',
            desc: 'Menyelesaikan kelas Dicoding "Memulai Pemrograman dengan Python" yang membahas struktur data Python, perulangan, fungsi, dasar OOP, serta penggunaan library bawaan.',
            highlights: 'Topik: List/dictionary, fungsi, dasar class/OOP, penulisan script rapi, dan ekosistem Python.',
            status: 'Saat ini terus diasah bertahap dengan membuat script ringan seperti aplikasi jam analog Tkinter.'
        },
        {
            fieldKey: 'ai-python',
            phase: 'Belajar Dasar',
            desc: 'Menyelesaikan kelas Dicoding "Belajar Dasar AI" yang membahas konsep dasar kecerdasan buatan, beda machine learning dan deep learning, neural network, serta contoh penerapannya.',
            highlights: 'Topik: Alur kerja AI, supervised vs unsupervised learning, neural network dasar, dan etika data.',
            status: 'Masih berada di tahap pengenalan dasar sambil memperbanyak latihan praktik ringan seperti Teachable Machine.'
        },
        {
            fieldKey: 'general-foundations',
            phase: 'Dasar Selesai',
            desc: 'Menyelesaikan kelas Dicoding "Introduction to Financial Literacy" tentang cara mengatur pemasukan-pengeluaran pribadi, kebiasaan menabung, dan perencanaan keuangan dasar.',
            highlights: 'Topik: Pencatatan anggaran, skala prioritas belanja, tabungan, dan perencanaan jangka panjang.',
            status: 'Menjadi kelas tambahan untuk bekal literasi umum di luar materi coding RPL.'
        }
    ];

    const ID_PROJECT_CARDS = [
        {
            badge: 'Mikrokontroler',
            title: 'Otomasi & Simulasi Sirkuit',
            desc: 'Simulasi mikrokontroler di Wokwi untuk melatih program logika kendali dan urutan nyala LED virtual sebelum dirakit ke hardware.'
        },
        {
            badge: 'AI Sederhana',
            title: 'Game Gestur Teachable Machine',
            desc: 'Game web sederhana yang membaca gerakan tangan lewat kamera webcam menggunakan model Teachable Machine secara real-time.'
        },
        {
            badge: 'Eco-Tech & IoT',
            title: 'Tanaman Hidroponik dari Botol Bekas',
            desc: 'Proyek tanam kangkung hidroponik memakai ulang botol plastik bekas, dirancang supaya ke depannya bisa ditambah sensor pemantau otomatis.'
        },
        {
            badge: 'Hardware PC',
            title: 'Rakit PC & Cek Kerusakan Hardware',
            desc: 'Dokumentasi praktik bengkel hardware: mengenali komponen motherboard, merakit PC test-bench, serta membongkar dan merawat laptop.'
        },
        {
            badge: 'Video Editing',
            title: 'Editing Video & Susun Timeline',
            desc: 'Latihan mengedit video dengan timeline multi-track: mengatur potongan klip, kecepatan video, musik latar, dan transisi antar bagian.'
        },
        {
            badge: 'Aplikasi Desktop',
            title: 'Jam Analog Real-Time Python',
            desc: 'Aplikasi desktop ringan yang dibuat dengan Python Tkinter untuk menampilkan jam analog bergerak dan tanggal secara real-time.'
        },
        {
            badge: 'Game 3D',
            title: 'Latihan Scene 3D di Unity 6',
            desc: 'Eksplorasi membuat level 3D pertama di Unity 6 (DX12): menata objek platform, pencahayaan, skybox langit malam, dan item bintang.'
        },
        {
            badge: 'Linux & Keamanan',
            title: 'Lab Linux WSL2 & Dasar Keamanan',
            desc: 'Setup dua sistem Linux di WSL2 (Kali Linux & Ubuntu) untuk belajar perintah terminal Bash, pengecekan sistem, dan keamanan web dasar.'
        },
        {
            badge: 'Robotika & IoT',
            title: 'Sensor Jarak Ultrasonik & Servo',
            desc: 'Rangkaian breadboard fisik dengan Arduino Uno, sensor HC-SR04, layar LCD 16×2, dan servo SG90 untuk deteksi jarak dan gerak otomatis.'
        },
        {
            badge: 'Web & Audio',
            title: 'Audio Visualizer & Pemutar Musik Web',
            desc: 'Pemutar musik interaktif di browser dengan efek visualizer radial 6-sumbu memakai JavaScript, data JSON, dan shader GLSL.'
        },
        {
            badge: 'Pengembangan Web',
            title: 'Website Portofolio Kosmik Interaktif',
            desc: 'Website portofolio pribadi dengan mode Terang/Gelap, 4 palet tema, latar meteor/konstelasi Canvas, Lightbox HD/SVG, pencarian cepat, dan dwibahasa.'
        },
        {
            badge: 'Robotika & IoT',
            title: 'Kendali LED Matriks Wajah ESP32',
            desc: 'Program C++ ESP32 dengan urutan cek boot non-blocking (uji sudut, uji semua LED, dan animasi wajah 16×16) disimulasikan di Wokwi.'
        }
    ];

    const ID_CERT_BADGES = [
        'Web & JS',
        'Angular & TS',
        'Angular & TS',
        'AI & Etika',
        'Angular & TS',
        'Web & JS',
        'Web & JS',
        'Web & JS',
        'Web & JS',
        'Dasar Teknologi',
        'Dasar Teknologi',
        'Python & AI',
        'Dasar AI',
        'Umum'
    ];

    const enSnapshot = {
        captured: false,
        textMap: new Map(),
        attrMap: new Map(),
        listSnapshots: new Map(),
        heroRolePrefix: null,
        aboutIntroNodes: null
    };

    const setHeroRolePrefix = (text) => {
        const roleEl = document.querySelector('.hero-role');
        if (!roleEl || !roleEl.firstChild || roleEl.firstChild.nodeType !== 3) return;
        if (!enSnapshot.captured && enSnapshot.heroRolePrefix === null) {
            enSnapshot.heroRolePrefix = roleEl.firstChild.nodeValue;
        }
        roleEl.firstChild.nodeValue = text;
    };

    const setAboutParagraphId = () => {
        const aboutP = document.querySelector('#about .about-content p');
        if (!aboutP) return;
        const nodes = Array.from(aboutP.childNodes);
        const textNodes = nodes.filter((n) => n.nodeType === 3);
        const strongEl = aboutP.querySelector('strong');
        const moreEl = aboutP.querySelector('.more-text');
        if (!enSnapshot.captured && enSnapshot.aboutIntroNodes === null) {
            enSnapshot.aboutIntroNodes = {
                text0: textNodes[0] ? textNodes[0].nodeValue : '',
                strong: strongEl ? strongEl.textContent : '',
                text1: textNodes[1] ? textNodes[1].nodeValue : ''
            };
        }
        if (textNodes[0]) textNodes[0].nodeValue = 'Saya siswa jurusan Rekayasa Perangkat Lunak di ';
        if (strongEl) strongEl.textContent = 'SMK KRIAN 1 SIDOARJO';
        if (textNodes[1]) textNodes[1].nodeValue = ' (program PPLG) yang senang mempelajari pemrograman, elektronika dasar, sistem komputer, dan teknologi baru. ';
        if (moreEl) {
            setElText(moreEl, 'Bagi saya, pemrograman bukan sekadar menulis baris kode, melainkan membuat sesuatu yang bermanfaat dan benar-benar dapat digunakan. Cara belajar yang paling cocok bagi saya adalah langsung praktik, mencari solusi saat terjadi error (debugging), dan memahami alur kerjanya secara utuh. Saat ini saya terus memperdalam pengembangan web, mikrokontroler, Linux WSL2, serta perakitan dan pengecekan hardware PC.');
        }
    };

    const setElText = (selectorOrEl, value, useHtml = false) => {
        const el = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
        if (!el) return;
        const prop = useHtml ? 'innerHTML' : 'textContent';
        if (!enSnapshot.captured && !enSnapshot.textMap.has(el)) {
            enSnapshot.textMap.set(el, { prop, value: el[prop] });
        }
        if (value !== undefined) el[prop] = value;
    };

    const setElAttr = (selectorOrEl, attr, value) => {
        const el = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
        if (!el) return;
        let record = enSnapshot.attrMap.get(el);
        if (!record) {
            record = {};
            enSnapshot.attrMap.set(el, record);
        }
        if (!enSnapshot.captured && !(attr in record)) {
            record[attr] = el.getAttribute(attr);
        }
        if (value !== undefined && value !== null) {
            el.setAttribute(attr, value);
        }
    };

    const translateList = (selector, values, useHtml = false) => {
        const nodes = Array.from(document.querySelectorAll(selector));
        if (!enSnapshot.captured && !enSnapshot.listSnapshots.has(selector)) {
            enSnapshot.listSnapshots.set(selector, {
                useHtml,
                values: nodes.map((n) => (useHtml ? n.innerHTML : n.textContent))
            });
        }
        nodes.forEach((node, idx) => {
            if (values && idx < values.length) {
                if (useHtml) node.innerHTML = values[idx];
                else node.textContent = values[idx];
            }
        });
    };

    const applyEnglishRestore = () => {
        enSnapshot.textMap.forEach((entry, el) => {
            el[entry.prop] = entry.value;
        });
        enSnapshot.attrMap.forEach((attrs, el) => {
            Object.entries(attrs).forEach(([attr, val]) => {
                if (val === null) el.removeAttribute(attr);
                else el.setAttribute(attr, val);
            });
        });
        enSnapshot.listSnapshots.forEach((entry, selector) => {
            const nodes = Array.from(document.querySelectorAll(selector));
            nodes.forEach((node, idx) => {
                if (idx < entry.values.length) {
                    if (entry.useHtml) node.innerHTML = entry.values[idx];
                    else node.textContent = entry.values[idx];
                }
            });
        });
        if (enSnapshot.heroRolePrefix !== null) {
            const roleEl = document.querySelector('.hero-role');
            if (roleEl && roleEl.firstChild && roleEl.firstChild.nodeType === 3) {
                roleEl.firstChild.nodeValue = enSnapshot.heroRolePrefix;
            }
        }
        if (enSnapshot.aboutIntroNodes !== null) {
            const aboutP = document.querySelector('#about .about-content p');
            if (aboutP) {
                const textNodes = Array.from(aboutP.childNodes).filter((n) => n.nodeType === 3);
                const strongEl = aboutP.querySelector('strong');
                if (textNodes[0]) textNodes[0].nodeValue = enSnapshot.aboutIntroNodes.text0;
                if (strongEl) strongEl.textContent = enSnapshot.aboutIntroNodes.strong;
                if (textNodes[1]) textNodes[1].nodeValue = enSnapshot.aboutIntroNodes.text1;
            }
        }
    };

    const applyIndonesianDom = () => {
        setElText('.skip-link', 'Langsung ke isi halaman');

        translateList('#navigation-menu a', ['Beranda', 'Tentang', 'Keahlian', 'Layanan', 'Proyek', 'Sertifikat', 'Kontak']);

        setElAttr('#header-search-btn', 'aria-label', 'Cari di portofolio');
        setElAttr('#header-search-btn', 'title', 'Cari di portofolio (/ atau Ctrl+K)');
        setElAttr('.theme-picker', 'title', 'Ganti Warna Tema');
        setElAttr('#theme-select', 'aria-label', 'Pilih tema warna');
        setElAttr('#background-menu summary', 'aria-label', 'Atur latar halaman');
        setElAttr('#background-menu summary', 'title', 'Atur tampilan latar');
        setElText('#background-menu summary > span', 'Latar');
        setElText('.background-menu-title', 'Pilih tampilan latar');
        setElText('#video-background > span:nth-of-type(1)', 'Video latar malam');
        setElText('#meteor-shower-toggle > span:nth-of-type(1)', 'Hujan meteor');
        setElText('#use-dark-mode', 'Pakai mode gelap');
        setElText('.custom-background-control > span', 'Warna sendiri');
        setElText('#background-reset', 'Reset ke warna tema');

        setElAttr('#site-search-input', 'placeholder', 'Cari proyek, sertifikat, skill...');
        setElAttr('#site-search-input', 'aria-label', 'Cari portofolio');
        translateList('.site-search-scopes .search-scope-btn', ['Semua', 'Proyek', 'Sertifikat', 'Skill & Bagian']);
        setElText('.search-corner-text strong', 'Pencarian Cepat');
        setElText('.search-corner-text span', 'Proyek & Sertifikat');
        setElAttr('#search-corner-trigger', 'aria-label', 'Pencarian cepat portofolio (membuka kolom cari atas)');

        setElAttr('#hero-meteor-btn', 'title', 'Rekayasa Perangkat Lunak • SMK Krian 1');
        setElAttr('#hero-meteor-btn', 'aria-label', 'Siswa Rekayasa Perangkat Lunak di SMK Krian 1');
        setElText('#hero-meteor-btn > span:nth-child(2)', 'Rekayasa Perangkat Lunak • SMK Krian 1');
        setElText('.badge-meteor-trigger', '<i class=\'bx bx-meteor\'></i> Bintang Jatuh', true);
        setElText('.hero-greeting', 'Halo, Saya');
        setHeroRolePrefix('Saya ');
        setElText('.hero-desc', 'Siswa Rekayasa Perangkat Lunak (RPL) SMK Krian 1 Sidoarjo. Aktif membuat aplikasi web interaktif, mempelajari prototipe IoT dan robotika, dasar Python/AI, serta perakitan perangkat keras komputer.');
        setElText('.hero-btn-group .btn-primary', '<i class=\'bx bx-paper-plane\'></i> Hubungi Saya', true);
        setElText('.hero-btn-group .btn-secondary', '<i class=\'bx bx-download\'></i> Unduh CV', true);
        translateList('.hero-stats .stat-label', ['Proyek Dibuat', 'Sertifikat Lulus', 'Bidang Dipelajari', 'Status Belajar']);
        setElText('.chip-top strong', 'Web & Pemrograman');
        setElText('.chip-top span', 'Kode Rapi');
        setElText('.chip-bottom strong', 'Robotika & IoT');
        setElText('.chip-bottom span', 'Rangkaian & Logika');

        setElText('.about-card-badge span', 'Belajar Lewat Praktik');
        setElText('#about .section-tag', 'PROFIL SINGKAT');
        setElText('#about .heading', 'Tentang <span>Saya</span>', true);
        setElText('#about .about-content h3', 'Siswa Rekayasa Perangkat Lunak (RPL)', true);
        setAboutParagraphId();
        translateList('#about .highlight-item strong', ['Sekolah', 'Domisili', 'Fokus', 'Minat']);
        translateList('#about .highlight-item span', ['SMK Krian 1 (RPL)', 'Sidoarjo, Indonesia', 'Web, IoT & Sistem', 'Keamanan & Otomasi']);

        setElText('#skills .section-tag', 'SKILL & ALAT');
        setElText('#skills .heading', 'Keahlian <span>Teknis</span>', true);
        translateList('#skills .skill-category-header h3', ['Web & Pemrograman', 'Robotika & IoT', 'Hardware & Alat Kerja']);
        translateList(
            '#skills .skill-category:nth-child(1) .skill-pill',
            [
                '<i class=\'bx bxl-html5\'></i> HTML5',
                '<i class=\'bx bxl-css3\'></i> CSS3 / Layout UI',
                '<i class=\'bx bxl-javascript\'></i> JavaScript (ES6+)',
                '<i class=\'bx bxl-python\'></i> Python Dasar',
                '<i class=\'bx bx-server\'></i> Konsep REST API',
                '<i class=\'bx bx-data\'></i> Dasar Database'
            ],
            true
        );
        translateList(
            '#skills .skill-category:nth-child(2) .skill-pill',
            [
                '<i class=\'bx bx-microchip\'></i> Arduino',
                '<i class=\'bx bx-code\'></i> Dasar C / C++',
                '<i class=\'bx bx-broadcast\'></i> Simulator Wokwi',
                '<i class=\'bx bx-slider-alt\'></i> Rangkaian Sensor',
                '<i class=\'bx bx-bulb\'></i> Desain Sirkuit',
                '<i class=\'bx bx-cog\'></i> Logika Otomasi'
            ],
            true
        );
        translateList(
            '#skills .skill-category:nth-child(3) .skill-pill',
            [
                '<i class=\'bx bx-desktop\'></i> Rakit PC',
                '<i class=\'bx bx-search-alt-2\'></i> Cek Hardware',
                '<i class=\'bx bxl-git\'></i> Git & GitHub',
                '<i class=\'bx bxl-visual-studio\'></i> VS Code',
                '<i class=\'bx bxl-tux\'></i> Linux & WSL2',
                '<i class=\'bx bx-shield-quarter\'></i> Kali Linux Dasar',
                '<i class=\'bx bx-brain\'></i> Teachable Machine AI'
            ],
            true
        );

        setElText('#services .section-tag', 'YANG BISA DIKERJAKAN');
        setElText('#services .heading', '<span>Layanan</span> Saya', true);
        setElText('.services-rainbow-toggle > span:last-child', 'Ikon warna');
        translateList('#services .services-box h3', [
            'Pembuatan Web & UI',
            'Prototipe IoT & Elektronika',
            'Eksperimen AI & ML Sederhana',
            'Keamanan Dasar & Rakit PC'
        ]);
        translateList('#services .services-box p', [
            'Membuat website sederhana dan tampilan antarmuka responsif menggunakan HTML, CSS, dan JavaScript agar rapi dan nyaman digunakan.',
            'Membuat prototipe mikrokontroler sederhana melalui simulasi Wokwi (ESP32, Arduino Uno), pengkabelan sensor, dan logika program C++ dasar.',
            'Mencoba eksperimen AI praktis lewat deteksi kamera Teachable Machine, belajar Python dasar, serta memahami cara kerja model AI dan bias data.',
            'Mempraktikkan dasar keamanan web di lab Linux WSL2, sekaligus membantu perakitan PC dasar, pengenalan komponen, dan pengecekan masalah hardware.'
        ]);
        translateList('#services .services-box .service-tag', [
            'Web Development',
            'Embedded & Prototipe',
            'Python & AI Dasar',
            'Hardware & Lab Security'
        ]);

        setElText('#portfolio .section-tag', 'PORTOFOLIO');
        setElText('#portfolio .heading', 'Proyek <span>Terbaru</span>', true);
        translateList(
            '.portfolio-filter-btn[data-project-filter]',
            [
                'Semua <span>12</span>',
                'Web & Aplikasi <span>4</span>',
                'Robotika & IoT <span>4</span>',
                'Sistem & Keamanan <span>2</span>',
                '3D & Media <span>2</span>'
            ],
            true
        );
        const projectCards = Array.from(document.querySelectorAll('#portfolio .portfolio-card'));
        projectCards.forEach((card, idx) => {
            const tr = ID_PROJECT_CARDS[idx];
            if (!tr) return;
            setElText(card.querySelector('.portfolio-category-badge'), tr.badge);
            setElText(card.querySelector('.portfolio-zoom-hint span'), 'Lihat');
            setElText(card.querySelector('.portfolio-body h3'), tr.title);
            setElText(card.querySelector('.portfolio-body p'), tr.desc);
            setElText(card.querySelector('.btn-portfolio-view span'), 'Buka Detail');
        });

        setElText('#certificates .section-tag', 'SERTIFIKAT RESMI');
        setElText('#certificates .heading', 'Lisensi &amp; <span>Sertifikat</span>', true);
        translateList(
            '.cert-filter-btn[data-cert-filter]',
            [
                'Semua <span>14</span>',
                'Web &amp; JS <span>5</span>',
                'Angular &amp; TypeScript <span>3</span>',
                'AI &amp; Dasar <span>5</span>',
                'Umum <span>1</span>'
            ],
            true
        );
        const certCards = Array.from(document.querySelectorAll('#certificates .certificate-card'));
        certCards.forEach((card, idx) => {
            if (ID_CERT_BADGES[idx]) {
                setElText(card.querySelector('.certificate-category-badge'), ID_CERT_BADGES[idx]);
            }
            setElText(card.querySelector('.certificate-zoom-hint span'), 'Lihat');
            setElText(card.querySelector('.btn-certificate-view span'), 'Lihat');
            const links = card.querySelectorAll('.cert-action-link');
            if (links[0]) setElText(links[0], '<i class=\'bx bx-badge-check\'></i> Cek Asli', true);
            if (links[1]) setElText(links[1], '<i class=\'bx bxs-file-pdf\'></i> PDF', true);
        });

        setElText('#contact .section-tag', 'KONTAK');
        setElText('#contact .heading', 'Hubungi <span>Saya</span>', true);
        setElText('#contact .contact-info h3', 'Mari Berdiskusi & Berkolaborasi');
        setElText('#contact .contact-info > p', 'Jika ingin berdiskusi seputar proyek web, belajar bersama, atau memiliki peluang praktik dan magang RPL, silakan hubungi melalui email, LinkedIn, atau formulir di samping.');
        translateList('#contact .contact-detail-card strong', ['Lokasi', 'Email', 'Status']);
        setElText('#contact .contact-detail-card:nth-child(1) span', 'Sidoarjo, Jawa Timur, Indonesia');
        setElText('.contact-mailto-btn span', 'Kirim Email');
        setElText('#copy-email-btn span', 'Salin Email');
        setElText('#contact .contact-detail-card:nth-child(3) span', 'Terbuka untuk Proyek & PKL');

        setElAttr('#contact-name', 'placeholder', 'Nama Lengkap *');
        setElAttr('#contact-name', 'aria-label', 'Nama Lengkap');
        setElAttr('#contact-email', 'placeholder', 'Alamat Email *');
        setElAttr('#contact-email', 'aria-label', 'Alamat Email');
        setElAttr('#contact-phone', 'placeholder', 'Nomor HP (Opsional)');
        setElAttr('#contact-phone', 'aria-label', 'Nomor HP (Opsional)');
        setElAttr('#contact-subject', 'placeholder', 'Subjek (Opsional)');
        setElAttr('#contact-subject', 'aria-label', 'Subjek (Opsional)');
        setElAttr('#contact-message', 'placeholder', 'Tulis pesan Anda *');
        setElAttr('#contact-message', 'aria-label', 'Tulis pesan Anda');
        setElText('#contact-form .submit-btn span', 'Kirim Pesan');

        setElText('.footer-text p:first-child', '&copy; 2026 <strong>Dafa Fairuz Rahman</strong>. Portofolio Pribadi.', true);
        setElText('.footer-sub', 'Dibuat oleh Dafa Fairuz Rahman untuk portofolio RPL — SMK Krian 1 Sidoarjo.');
        setElAttr('.footer-playground-btn', 'title', 'Main sebentar: Kubus Rubik 3D');
        setElAttr('.footer-playground-btn', 'aria-label', 'Buka Playground Kubus Rubik 3D');
        setElAttr('#footer-swarm-btn', 'title', 'Buka mode kursor multipemain Live Swarm (Pintasan: Alt+S)');
        setElAttr('.footer-iconTop a', 'aria-label', 'Kembali ke atas');

        setElText('.toast-badge', 'Efek Meteor');
        setElAttr('#toast-close-btn', 'aria-label', 'Tutup notifikasi meteor');

        setElAttr('#lightbox-phase-pill', 'title', 'Lihat penjelasan bidang dan posisi belajar saat ini');
        setElText('#lightbox-tab-details span', 'Detail Proyek');
        setElText('#lightbox-tab-field span', 'Info Bidang & Tahap');
        setElText('.lightbox-field-eyebrow', 'Tentang Bidang Ini');
        setElText('#lightbox-mode-toggle-footer .mode-label', '<i class=\'bx bx-slider-alt\'></i> Tampilan:', true);
        setElText('#toolbar-mode-raster span', 'Asli (HD)');
        setElText('#toolbar-mode-svg span', 'SVG Animasi');
        setElText('#footer-mode-raster', '<i class=\'bx bx-image\'></i> Asli (HD)', true);
        setElText('#footer-mode-svg', '<i class=\'bx bx-play-circle\'></i> SVG Animasi', true);
        setElText('#lightbox-verify-link span', 'Cek Keaslian');
        setElText('#lightbox-hd-link span', 'Buka di Tab Baru');
    };

    const getLang = () => (document.documentElement.dataset.lang === 'id' ? 'id' : 'en');

    const t = (key, ...args) => {
        const lang = getLang();
        const pack = UI_STRINGS[lang] || UI_STRINGS.en;
        const val = pack[key] !== undefined ? pack[key] : UI_STRINGS.en[key];
        return typeof val === 'function' ? val(...args) : val;
    };

    const syncToggleUi = (lang) => {
        const btn = document.getElementById('lang-toggle');
        const code = document.getElementById('lang-toggle-code');
        const pack = UI_STRINGS[lang] || UI_STRINGS.en;
        if (code) code.textContent = pack.langCode;
        if (btn) {
            btn.setAttribute('aria-label', pack.langToggleLabel);
            btn.setAttribute('title', pack.langToggleTitle);
            btn.setAttribute('aria-pressed', String(lang === 'id'));
        }
        document.title = pack.pageTitle;
    };

    const restartTypedForLanguage = (lang) => {
        if (typeof Typed === 'undefined') return;
        const targetEl = document.querySelector('.multiple-text');
        if (!targetEl) return;
        try {
            if (window.typedInstance && typeof window.typedInstance.destroy === 'function') {
                window.typedInstance.destroy();
            }
            const pack = UI_STRINGS[lang] || UI_STRINGS.en;
            window.typedInstance = new Typed('.multiple-text', {
                strings: pack.typedStrings,
                typeSpeed: 65,
                backSpeed: 45,
                backDelay: 1500,
                loop: true,
                contentType: 'null'
            });
        } catch {
            window.typedInstance = null;
        }
    };

    const applyLanguage = (targetLang, persist = false) => {
        const lang = targetLang === 'id' ? 'id' : 'en';
        const root = document.documentElement;

        if (!enSnapshot.captured) {
            applyIndonesianDom();
            enSnapshot.captured = true;
            if (lang === 'en') {
                applyEnglishRestore();
            }
        } else if (lang === 'id') {
            applyIndonesianDom();
        } else {
            applyEnglishRestore();
        }

        root.dataset.lang = lang;
        root.lang = lang;

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, lang);
            } catch {}
        }

        syncToggleUi(lang);

        if (typeof window.__portfolioI18nRefresh === 'function') {
            window.__portfolioI18nRefresh(lang);
        } else {
            restartTypedForLanguage(lang);
        }
    };

    window.PORTFOLIO_I18N = {
        getLang,
        t,
        applyLanguage,
        restartTypedForLanguage,
        getFieldGuides: (lang = getLang()) => (lang === 'id' ? FIELD_GUIDES_ID : null),
        getProjectDetails: (lang = getLang()) => (lang === 'id' ? PROJECT_DETAILS_ID : null),
        getCertDetails: (lang = getLang()) => (lang === 'id' ? CERT_DETAILS_ID : null)
    };
})();
