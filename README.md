# Portfolio — Yoga El Saputra

Web portofolio satu halaman. Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa proses build.

| File | Isi |
|---|---|
| `index.html` | Semua teks dan konten web |
| `style.css` | Tampilan (warna di bagian `:root` paling atas) |
| `script.js` | Efek dua slide di Home (menembus pohon dan semak, lalu tulisan Welcome muncul), zoom tulisan raksasa PORTOFOLIO sampai layar jadi terang, efek muncul saat scroll, menu aktif dan maskotnya, tab, carousel proyek, form kontak, dan jendela detail |
| `lang.js` | Terjemahan 简体中文, 日本語, العربية, 한국어 (bahasa Inggris, bahasa bawaan, ada langsung di `index.html`) |
| `assets/` | Lapisan Home di `hero/`: latar foto (`bg.webp`), badan (`person.webp`, tulisan Welcome ada di belakangnya) dan bingkai pohon (`frame.webp`, tengahnya transparan), maskot menu (`mascot.png`), foto profil, motif garis kontur (`topo.svg`), CV (`cv-yoga-el-saputra.pdf`), dan gambar sertifikat (`certs/`) |
| `tests/check.mjs` | Pemeriksa otomatis (link, gambar, dan data pribadi yang tidak boleh tampil) |
| `docs/` | Dokumen desain dan rencana kerja (tidak ikut online) |

## Melihat web di komputer sendiri

```powershell
python -m http.server 5500
```

Lalu buka http://localhost:5500 di browser.

Setelah mengubah `style.css`, `script.js`, atau `lang.js`, naikkan angka `?v=` pada file itu di bagian atas `index.html` (misalnya `?v=4` menjadi `?v=5`). Tanpa itu, browser bisa tetap memakai file lama dari cache. Kalau tampilan masih belum berubah, tekan **Ctrl+F5**.

## Mengubah atau menambah teks yang diterjemahkan

Kelima bahasa tampil sebagai deretan tombol: di pojok kanan atas pada layar lebar, dan di bawah tengah pada laptop kecil dan HP. Pilihan pengunjung disimpan di browser-nya.

- Teks bahasa Inggris (bahasa bawaan) ditulis langsung di `index.html`. Teks yang bisa diterjemahkan punya tanda `data-i18n="nama"` (atau `data-i18n-alt`, `data-i18n-placeholder`, `data-i18n-aria-label` untuk atribut).
- Terjemahan bahasa lain ada di `lang.js`, dengan nama yang sama. Kalau mengubah teks di `index.html`, ubah juga di keempat bahasa di `lang.js`.
- Teks baru: beri tanda `data-i18n="namaBaru"` di `index.html`, lalu tambahkan `namaBaru: '...'` di setiap bahasa di `lang.js`.
- Jalankan `node tests/check.mjs`. Pemeriksa akan memberi tahu kalau ada bahasa yang terjemahannya kurang.

## Menambah sertifikat

1. Simpan gambarnya di `assets/certs/`, misalnya `nama-sertifikat.jpg`, dengan ukuran maksimal 300 KB.
2. Di `index.html`, cari `id="panel-certs"`, salin satu baris `<a class="cert" ...>`, lalu ganti:
   - nama file di `href` dan `src`
   - `width` dan `height` dengan ukuran asli gambar
   - teks `alt` dan teks di dalam `<span>`
3. Perbarui angka sertifikat di kartu folder `<strong>10</strong>Certificates`.
4. Ubah angka `10` di `tests/check.mjs` (pemeriksaan "portfolio has 3 projects and 10 certificates").
5. Jalankan pemeriksa: `node tests/check.mjs`. Hasilnya harus `ALL CHECKS PASSED`.

## Menambah proyek

1. Di `index.html`, salin satu blok `<article class="project">` dan satu blok `<dialog>` miliknya.
2. Beri `id` baru pada dialog, misalnya `dlg-proyek-baru`, dan samakan dengan `data-open="dlg-proyek-baru"` di tombol Details.
3. Perbarui angka di kartu folder `<strong>4</strong>Projects` dan angka `4` di `tests/check.mjs`.
4. Jalankan `node tests/check.mjs`.

## Online di Vercel (gratis)

Langkah 1 dan 4 menyangkut akun dan login, jadi kamu yang melakukannya sendiri.

1. Buat akun di github.com, lalu buat repository baru (misalnya `portfolio`). Pilih **Private** (Vercel gratis tetap bisa memakai repo private), dan jangan centang "Add a README".
2. Sebelum push, ganti email git dengan email akun GitHub kamu, supaya commit terhubung ke akunmu:
   ```powershell
   git config user.email "email-github-kamu@contoh.com"
   ```
3. Hubungkan folder ini ke repository tadi, lalu push:
   ```powershell
   git remote add origin https://github.com/USERNAME/portfolio.git
   ```
   ```powershell
   git push -u origin main
   ```
4. Buka vercel.com dan login dengan akun GitHub. Pilih **Add New → Project**, pilih repository `portfolio`, biarkan **Framework Preset: Other**, lalu klik **Deploy**.
5. Setelah selesai, web bisa dibuka di `https://<nama-proyek>.vercel.app`. Setiap kali kamu push perubahan baru, Vercel otomatis memperbarui webnya.

File `.vercelignore` memastikan folder `docs/` dan `tests/` tidak ikut online.

## Yang masih perlu dilengkapi

- [ ] **Foto galeri (masih contoh).** Ganti `assets/gallery/foto-1.svg` s.d. `foto-7.svg` dengan foto asli (JPG/WebP, maksimal 300 KB). Di `index.html` bagian `id="gallery"`, ubah `src`, `width`, `height`, dan `alt` tiap foto.
- [ ] **Screenshot proyek (masih contoh).** Ganti `assets/projects/sentiment.svg`, `eogroup.svg`, dan `ev.svg` dengan screenshot asli (rasio 2:1, misalnya 800×400), lalu ubah `src` dan `alt` di kartu proyek dan di kartu folder "Projects".
- [ ] **Kalau gambar Home diganti.** File di `assets/hero/` berlatar transparan. Simpan gambar baru dengan nama yang sama, lalu sesuaikan `width` dan `height`-nya di `index.html`.
- [ ] **Gambar pratinjau link (setelah online).** Supaya foto muncul saat link dibagikan di WhatsApp atau LinkedIn, ubah `content="assets/foto-yoga.webp"` pada `og:image` di `index.html` menjadi alamat lengkap, misalnya `https://<nama-proyek>.vercel.app/assets/foto-yoga.webp`.
- [ ] **Link proyek EO Group (opsional).** Situs www.eogroup88.com sedang tidak bisa dibuka, jadi linknya tidak dipasang.
