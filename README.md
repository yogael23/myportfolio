# Portfolio — Yoga El Saputra

Web portofolio satu halaman. Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa proses build.

| File | Isi |
|---|---|
| `index.html` | Semua teks dan konten web |
| `style.css` | Tampilan (warna di bagian `:root` paling atas) |
| `script.js` | Animasi hero, efek muncul saat scroll, menu aktif, tab, dan jendela detail |
| `assets/` | Foto, CV (`cv-yoga-el-saputra.pdf`), dan gambar sertifikat (`certs/`) |
| `tests/check.mjs` | Pemeriksa otomatis (link, gambar, dan data pribadi yang tidak boleh tampil) |
| `docs/` | Dokumen desain dan rencana kerja (tidak ikut online) |

## Melihat web di komputer sendiri

```powershell
python -m http.server 5500
```

Lalu buka http://localhost:5500 di browser.

## Menambah sertifikat

1. Simpan gambarnya di `assets/certs/`, misalnya `nama-sertifikat.jpg`, dengan ukuran maksimal 300 KB.
2. Di `index.html`, cari `id="panel-certs"`, salin satu baris `<a class="cert" ...>`, lalu ganti:
   - nama file di `href` dan `src`
   - `width` dan `height` dengan ukuran asli gambar
   - teks `alt` dan teks di dalam `<span>`
3. Perbarui angka sertifikat di dua tempat: tab `Certificates <span class="count">10</span>` dan statistik di bagian About.
4. Ubah angka `10` di `tests/check.mjs` (pemeriksaan "portfolio has 3 projects and 10 certificates").
5. Jalankan pemeriksa: `node tests/check.mjs`. Hasilnya harus `ALL CHECKS PASSED`.

## Menambah proyek

1. Di `index.html`, salin satu blok `<article class="project">` dan satu blok `<dialog>` miliknya.
2. Beri `id` baru pada dialog, misalnya `dlg-proyek-baru`, dan samakan dengan `data-open="dlg-proyek-baru"` di tombol Details.
3. Perbarui angka di tab `Projects` dan angka `3` di `tests/check.mjs`.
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

- [ ] **URL LinkedIn asli.** Saat ini tombol LinkedIn masih membuka pencarian nama. Cari komentar `shortcut: LinkedIn` di `index.html`, lalu ganti `href` di bawahnya.
- [ ] **Gambar pratinjau link (setelah online).** Supaya foto muncul saat link dibagikan di WhatsApp atau LinkedIn, ubah `content="assets/foto-yoga.webp"` pada `og:image` di `index.html` menjadi alamat lengkap, misalnya `https://<nama-proyek>.vercel.app/assets/foto-yoga.webp`.
- [ ] **Kontak.** Pastikan email `Yogaelsaputra04@gmail.com` dan WhatsApp `0857-6304-1420` masih aktif.
- [ ] **Link proyek EO Group (opsional).** Situs www.eogroup88.com sedang tidak bisa dibuka, jadi linknya tidak dipasang.
- [ ] **Screenshot proyek (opsional).** Kalau ada, screenshot bisa menggantikan sampul gradien di kartu proyek.
