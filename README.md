# 한국어 여정 — Korean Journey

Website pelacak perjalanan belajar bahasa Korea dari nol sampai TOPIK 6, dengan Agency Track untuk persiapan kerja di agensi entertainment Korea.

## Cara menjalankan

**Paling cepat:** extract zip, lalu klik dua kali `index.html`. Website langsung terbuka di browser, tanpa install apa pun.

**Lewat server lokal (opsional):**
```bash
cd korean-journey
python -m http.server 8000      # atau: npx serve
# buka http://localhost:8000
```

**Online (supaya bisa dibuka di HP/iPhone):**
- **GitHub Pages:** upload isi folder ke repo → Settings › Pages › Deploy from branch `main` / root.
- **Vercel / Netlify:** drag-and-drop folder ini, tanpa build command.

## Penting
- Progres disimpan di **browser yang kamu pakai** (localStorage). Untuk pindah laptop ↔ PC ↔ HP, pakai **Pengaturan › Ekspor backup**, lalu **Impor backup** di perangkat lain.
- Suara Korea memakai text-to-speech bawaan browser. Kalau tidak ada suara, ikuti panduan di **Pengaturan › Suara**. Chrome dan Edge biasanya langsung bisa.
- Font Pretendard dimuat dari CDN. Kalau offline, otomatis memakai font sistem.

## Struktur
```
index.html          shell + urutan script
css/style.css       semua tampilan (terang/gelap, responsif)
data/*.js           MATERI: hangul, grammar (302), vocab (1.225 kata/43 dek), topik, roadmap
js/core.js          state, XP/streak/badge, SRS, TTS, helper
js/quiz.js          mesin kuis + generator soal + boss
js/views-*.js       halaman-halaman
js/app.js           router (#/home, #/map, ...) & onboarding
PRD.md              dokumen produk
PROMPT.md           prompt untuk melanjutkan pengembangan dengan AI
```

## Menambah materi sendiri
- **Kosakata:** tambah objek dek baru di `data/vocab.js` (format `"korea|arti;korea|arti"`), atau langsung dari website lewat **Kosakata › Tambah kata / Impor CSV**.
- **Grammar:** tambah baris `[pola, arti, "contoh dengan {bagian grammar}", terjemahan, catatan]` di level yang sesuai di `data/grammar.js`.
- **Jangan mengubah teks pola atau kata yang sudah ada.** ID progres dibentuk dari teks tersebut, jadi kalau diubah, progresnya akan hilang.
