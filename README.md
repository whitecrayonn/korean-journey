# 한국어 여정 — Korean Journey

Website pelacak perjalanan belajar bahasa Korea dari nol sampai TOPIK 6, dengan Agency Track untuk persiapan kerja di agensi entertainment Korea.

**Stack (v2):** Vite + TypeScript + Preact + `@preact/signals`, tes dengan Vitest. Hasil build berupa situs statis biasa, tanpa server.

## Cara menjalankan

Butuh [Node.js](https://nodejs.org) 20 atau lebih baru.

```bash
npm install        # sekali saja
npm run dev        # buka http://localhost:5173 (auto-reload saat file diubah)
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run check` | Typecheck + semua tes + build. Wajib lolos sebelum commit |
| `npm test` | Tes saja |
| `npm run build` | Build ke folder `dist/` |
| `npm run preview` | Menjalankan hasil build di http://localhost:4173 |

`index.html` **tidak bisa** lagi dibuka dengan klik dua kali, karena browser memblokir module script di `file://`. Pakai `npm run dev`, atau deploy hasil build.

## Online & install di HP

### Deploy otomatis ke GitHub Pages
Repo ini punya workflow `.github/workflows/deploy.yml`. Setiap push ke `master` atau `main`:
1. GitHub Actions menjalankan `npm ci` lalu `npm run check` (typecheck, semua tes, build). Kalau ada yang gagal, situs **tidak** diperbarui.
2. Folder `dist/` dipublikasikan ke GitHub Pages.

Pengaturan sekali saja setelah repo dibuat:
1. Push repo ke GitHub (`git remote add origin …` lalu `git push -u origin master`).
2. Di GitHub: **Settings › Pages › Build and deployment › Source: GitHub Actions**.
3. Buka tab **Actions**, tunggu workflow "Deploy to GitHub Pages" hijau. Alamat situs: `https://<username>.github.io/<nama-repo>/`.
4. Deploy ulang manual: tab **Actions › Deploy to GitHub Pages › Run workflow**.

Pages gratis butuh repo **publik**: isi repo dan riwayat commit (termasuk nama/email author) bisa dilihat siapa saja.
Path aset relatif (`base: "./"`) dan routing memakai `#/`, jadi situs jalan di sub-path tanpa konfigurasi tambahan.

### Hosting lain
`npm run build`, lalu upload isi `dist/` ke Netlify / Vercel / Cloudflare Pages (build command `npm run build`, output `dist`).

### Install sebagai aplikasi (PWA)
- **Android (Chrome):** buka situsnya › menu ⋮ › **Instal aplikasi / Tambahkan ke layar utama**.
- **iPhone (Safari):** tombol Bagikan › **Tambah ke Layar Utama**.
- **Desktop (Chrome/Edge):** ikon instal di address bar.

Setelah kunjungan pertama semua halaman dan materi tersimpan untuk offline (muncul toast "Siap dipakai offline"). Kalau ada versi baru, muncul bar **"Versi baru tersedia"**. Tekan **Muat ulang** saat sedang tidak ujian. Ikon dibuat ulang dengan `python scripts/make-icons.py public`.

## Penting
- Progres disimpan di **browser yang kamu pakai** (localStorage, key `kj_state_v1`, sama dengan v1). Progres dan backup dari versi lama langsung terbaca.
- Untuk pindah laptop ↔ PC ↔ HP: **Pengaturan › Ekspor backup**, lalu **Impor backup** di perangkat lain.
- Suara Korea memakai text-to-speech bawaan browser. Kalau tidak ada suara, ikuti panduan di **Pengaturan › Suara**.
- Font Pretendard dimuat dari CDN dan ikut di-cache setelah kunjungan pertama. Kalau belum pernah dimuat, otomatis memakai font sistem.

## Struktur
```
index.html            entry Vite
src/data/*.ts         MATERI bertipe: hangul, grammar (302), vocab (10.035 kata/392 dek, cek `npm run vocab:stats`), topik (240 soal, 16 prompt menulis), roadmap
src/data/types.ts     bentuk data materi
src/core/             logika tanpa DOM: state, srs, cards, gamify, progress, content, quizgen, tts
src/components/       mesin kuis
src/views/            satu file per halaman
src/app.tsx           router hash (#/home, #/grammar/3, ...), navigasi, onboarding
src/styles/style.css  semua tampilan (terang/gelap, responsif)
tests/                Vitest: ID progres, SRS, backup, gamifikasi, level, generator soal, bank soal & simulasi TOPIK, latihan berbicara
```

## Menambah materi sendiri
- **Kosakata:** tambah objek dek baru di `src/data/vocab.ts` (format `"korea|arti;korea|arti"`), atau langsung dari website lewat **Kosakata › Tambah kata / Impor CSV**.
- **Grammar:** tambah baris `[pola, arti, "contoh dengan {bagian grammar}", terjemahan, catatan]` di level yang sesuai di `src/data/grammar.ts`.
- **Jangan mengubah teks pola atau kata yang sudah ada.** ID progres dibentuk dari teks itu. Tes `npm test` akan gagal kalau ada ID lama yang hilang.
