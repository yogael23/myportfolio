# Desain Web Portofolio — Yoga El Saputra

Tanggal: 2 Desember 2026 · Status: **disetujui Yoga**

## 1. Tujuan

Web portofolio pribadi satu halaman untuk **melamar kerja di bidang IT (support / jaringan) dan web developer**.
Gayanya terinspirasi dari ekawahyu-portofolio.vercel.app (tema gelap, animasi saat scroll, navbar pil melayang),
tapi **bukan salinan**: teks, gambar, dan visual semuanya milik Yoga sendiri.

> Catatan: tujuan "melamar kerja IT + web developer" adalah asumsi saya. Yoga belum mengonfirmasinya.

## 2. Sasaran, bukan sasaran, anti-sasaran

**Sasaran**
- Dalam ±30 detik, recruiter paham siapa Yoga, apa keahliannya, apa pengalamannya, dan cara menghubunginya.
- Cepat dan mulus di HP, termasuk iPhone.
- Yoga bisa merawatnya sendiri: menambah sertifikat atau proyek cukup dengan menyalin satu blok HTML.

**Bukan sasaran**
- Kolom komentar, database, login, atau panel admin.
- Dua bahasa (cukup satu).
- Halaman terpisah untuk tiap proyek.

**Anti-sasaran (dianggap gagal walaupun webnya jalan)**
- Data sensitif ikut tampil: NIK, alamat rumah, tanggal lahir, ijazah, transkrip, SKCK.
- Web ngelag atau scroll macet di HP.
- Terlihat menjiplak desain atau gambar milik Eka.

## 3. Batasan

- Hanya HTML + CSS + JavaScript biasa, tanpa framework dan tanpa proses build.
- Hosting statis gratis di Vercel, memakai akun GitHub dan Vercel milik Yoga. Akun dibuat sendiri oleh Yoga, lalu saya pandu langkahnya.
- Foto About memakai `foto-ai-1.webp` (1086×1448, latar navy gelap), dikompres untuk web. Pas foto tidak dipakai di web.

## 4. Pendekatan

| | Pendekatan | Untung | Rugi |
|---|---|---|---|
| **A ✅ dipilih** | HTML/CSS/JS biasa | Ringan, sesuai skill di CV, bisa dirawat sendiri | Animasi tidak semewah framework |
| B | React + Vite + Tailwind + Framer Motion | Animasi lebih kaya, nilai plus untuk web developer | Perlu build, lebih berat di HP, React belum dikuasai |

Pendekatan yang dibuang:
- **Next.js:** terlalu besar untuk satu halaman.
- **Laravel:** butuh server PHP, padahal tidak ada bagian yang perlu server.

## 5. Yang sudah diputuskan Yoga

- Kontak hanya lewat tombol (Email, LinkedIn, WhatsApp), tanpa kolom komentar.
- Foto setengah badan dibuat dengan AI dari pas foto: tinggi 169 cm, berat 50 kg, jas navy, latar navy gelap.
- Memakai pendekatan A.

## 6. Susunan halaman

```
┌──────────[ Home · About · Journey · Portfolio · Contact ]──────────┐  ← navbar pil melayang,
│                                                                    │    menu aktif mengikuti scroll
│  HERO   latar animasi jaringan (titik & garis bergerak pelan)      │
│         Hi, I'm  YOGA EL SAPUTRA                                   │
│         IT Support & Web Developer · Batam                         │
│         [ View CV ]  [ Contact Me ]                                │
├────────────────────────────────────────────────────────────────────┤
│  ABOUT  [ foto ]   ringkasan diri (dari CV)                        │
│                    GPA 3.52 · 3 pengalaman kerja · 10 sertifikat   │
├────────────────────────────────────────────────────────────────────┤
│  JOURNEY  timeline bernomor                                        │
│     Education      UIN Suska Riau 2020–2024                        │
│     Work           Thornova · EO Group · Orbit Future Academy      │
│     Organization   3 jabatan organisasi                            │
├────────────────────────────────────────────────────────────────────┤
│  SKILLS   chip: HTML CSS JS PHP Laravel Python SQL Cisco ERP/Mess  │
│           MS Office  +  soft skills                                │
├────────────────────────────────────────────────────────────────────┤
│  PORTFOLIO   tab [ Projects 3 ]  [ Certificates 10 ]               │
│     kartu proyek  → klik "Details" → jendela detail                │
│     kartu sertifikat → klik → gambar diperbesar                    │
├────────────────────────────────────────────────────────────────────┤
│  CONTACT   [ Email ]  [ LinkedIn ]  [ WhatsApp ]                   │
│  footer    © 2026 Yoga El Saputra                                  │
└────────────────────────────────────────────────────────────────────┘
```

## 7. Isi

- **Teks:** diambil dari CV, dalam bahasa Inggris seperti CV-nya.
- **Proyek (3):**
  - Sentiment Classification System (SVM TF-IDF), beserta paper di Jurnal KLIK.
  - Website stok & kasir CV EO Group (eogroup88.com).
  - Website klasifikasi sentimen kendaraan listrik (MBKM Orbit).
  - Isi detailnya memakai poin-poin dari CV. Belum ada screenshot, jadi sampul kartu dibuat sendiri (gradien + ikon + judul). Sampul diganti kalau Yoga mengirim screenshot.
- **Sertifikat (10):** Orbit AI Mastery, 3 dari CodePolitan, dan 6 dari BitDegree. Gambarnya diambil dari PDF dan dikompres (±200 KB per gambar).
- **Tombol View CV:** hanya membuka CV 3 halaman (`Yoga El Saputra _ CV.pdf`).
- **Tidak dipakai:** ijazah, transkrip, SKCK, dan lampiran capaian Orbit.

## 8. Teknis

- **File:**
  - `index.html`
  - `style.css`
  - `script.js`
  - folder `assets/` (foto, sertifikat, cv.pdf)
- **Detail proyek:** memakai elemen bawaan `<dialog>`, satu per proyek, dengan isi langsung di HTML.
- **Sertifikat:** satu `<dialog>` yang dipakai bersama. Gambarnya diganti sesuai kartu yang diklik.
- **Animasi:**
  - Bagian halaman muncul pelan (fade/slide) saat terlihat di layar, memakai IntersectionObserver.
  - Latar hero memakai canvas ringan yang berhenti saat tidak terlihat.
  - Semua animasi mati kalau perangkat meminta *reduce motion*.
- **Navbar di HP (layar di bawah ±480 px):** hanya ikon, dengan label untuk pembaca layar.
- **Gaya:**
  - Font Poppins.
  - Latar `#0B1220`, kartu `#111A2E`, aksen biru `#3B82F6`, teks `#E5E7EB`.
- **Aksesibilitas:** semua gambar punya teks alt, bisa dipakai dengan keyboard, fokus terlihat, dan kontras warna cukup.
- **Pratinjau saat link dibagikan:** judul, deskripsi, dan gambar Open Graph.

## 9. Cara memeriksa hasil

- Dibuka di browser dengan lebar 375 px (HP) dan desktop.
- Tidak ada error di console.
- Semua tombol, link, tab, dan jendela detail berfungsi.

## 10. Yang masih dibutuhkan dari Yoga (tidak menghambat mulai)

- **Konfirmasi kontak:** apakah email `Yogaelsaputra04@gmail.com` dan WhatsApp `0857-6304-1420` dari CV masih aktif. Keduanya dipakai untuk tombol kontak.
- **URL LinkedIn.** Sementara dipakai placeholder.
- **Opsional:** screenshot proyek, link GitHub/Instagram, dan link paper Jurnal KLIK (atau saya cari sendiri).

## 11. Keputusan saya (mohon dicek)

1. Bahasa web: Inggris, mengikuti CV.
2. Hero memakai animasi jaringan (cocok dengan latar IT/jaringan), bukan ilustrasi seperti milik Eka.
3. Tab *Awards* dihapus karena belum ada penghargaan.
4. Organisasi digabung ke timeline *Journey*.
5. Sampul proyek dibuat sendiri sampai ada screenshot.
6. Warna dan font mengikuti bagian 8.
7. Lokasi proyek: `D:/Project/Portfolio_Yoga` (dipilih Yoga).
