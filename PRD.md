# PRD — 한국어 여정 (Korean Journey)
**Website pelacak perjalanan belajar bahasa Korea dari nol sampai TOPIK II (level 5–6), untuk target kerja di agensi entertainment Korea**

| | |
|---|---|
| Versi | 2.0 — 5 Desember 2026 (migrasi stack ke Vite + TypeScript + Preact) |
| Pemilik | (kamu) |
| Status | v2 berjalan di Vite + TypeScript + Preact (`npm run dev`). Fitur & data sama dengan v1, progres v1 tetap terbaca. Pendalaman materi = fase berikutnya (lihat §16 & PROMPT.md) |
| Platform | Web statis hasil build (`dist/`, bisa di-host di GitHub Pages / Vercel / Netlify), mobile-first |

---

## 1. Latar belakang & masalah
- Belajar bahasa Korea mandiri sering berhenti di tengah jalan: materi tersebar, tidak jelas "sudah sampai mana", dan membosankan.
- Target pengguna bukan sekadar "bisa ngobrol", tapi **lulus TOPIK II level tinggi dan bisa bekerja di agensi entertainment** (staf kantor, bukan pekerja pabrik/idol). Itu butuh bahasa formal, menulis esai, dan bahasa kerja industri.
- Aplikasi yang ada (Duolingo, dsb.) tidak memetakan langsung ke kurikulum TOPIK dan tidak punya jalur karier agensi.

## 2. Tujuan produk
1. Satu tempat berisi **seluruh jalur belajar dari Hangul sampai TOPIK 6**, disusun mengikuti kurikulum standar internasional NIKL (국제 통용 한국어 표준 교육과정).
2. **Progres terlihat jelas**: level sekarang, persentase per level, estimasi kapan siap ujian.
3. **Seru & tidak bosan**: gamifikasi bertema K-pop (rank 연습생 → 레전드), boss battle, game, streak.
4. **Fleksibel waktu**: mode 15 menit ("Kilat") atau 1–2 jam ("Serius").
5. **Jalur Agency Track**: kosakata industri, email bisnis, CV/자기소개서, latihan wawancara, info visa.

### Metrik keberhasilan
- Streak rata-rata ≥ 5 hari/minggu.
- Setiap level: boss battle lulus (≥ 12/15) sebelum lanjut.
- Target akhir: sertifikat TOPIK II **Level 4 (minimum melamar)** → **Level 5–6 (kompetitif)**.

## 3. Pengguna
**Persona utama:** pembelajar Indonesia, mulai dari nol, waktu belajar fleksibel (15 menit – 2 jam/hari), memakai laptop, PC, dan HP; motivasi kuat dari K-pop; target karier di agensi (HYBE, SM, JYP, YG, dsb.).

**Kebutuhan utama:**
- Tahu langkah berikutnya tanpa perlu mikir ("hari ini belajar apa?").
- Bisa belajar singkat di HP, tapi juga sesi panjang di laptop.
- Progres tidak hilang & bisa dipindah antar perangkat.

## 4. Fakta riset yang menjadi dasar desain
*(Riset per 5 Des 2026 — cek ulang di topik.go.kr sebelum mendaftar ujian.)*

**Struktur & skor TOPIK**
| Ujian | Bagian | Skor | Batas level |
|---|---|---|---|
| TOPIK I (PBT) | Mendengar 30 + Membaca 40 | 200 | L1: 80+ · L2: 140+ |
| TOPIK II (PBT) | Mendengar 50 + Menulis 4 + Membaca 50 | 300 | L3: 120+ · L4: 150+ · L5: 190+ · L6: 230+ |
| TOPIK II (IBT) | Mendengar 30 + Membaca 30 + Menulis 3 | 600 | L3: 191+ · L4: 291+ · L5: 361+ · L6: 431+ |
| TOPIK Speaking | Tes terpisah | 200 | L3: 90+ · L4: 110+ · L5: 130+ · L6: 160+ |

- Menulis TOPIK II: soal 51 (10 poin), 52 (10), 53 grafik 200–300 huruf (30), 54 esai 600–700 huruf (50).
- PBT dan IBT punya validitas yang sama. Boleh langsung ikut TOPIK II tanpa TOPIK I.
- **2027:** 15 kali ujian (6 PBT, 6 IBT, 3 Speaking). Jadwal lengkap ada di `data/topik.js`. Tanggal 2027 masih sementara.
- **Reformasi:** pemerintah Korea merencanakan TOPIK berbasis AI + home test mulai 2029 (pilot 2028). Materi bahasa tetap sama; formatnya yang berubah.
- Sejak 2026 soal ujian berbeda per wilayah, dan soal lama yang dipublikasikan resmi terbatas. Karena itu aplikasi memakai **soal latihan original**, bukan salinan soal resmi.

**Ukuran kurikulum standar NIKL (jumlah item per level)**
| Level | Kosakata | Grammar |
|---|---|---|
| 1 | 735 | 45 |
| 2 | 1.100 | 45 |
| 3 | 1.655 | 67 |
| 4 | 2.200 | 67 |
| 5 | 2.365 | 56 |
| 6 | 2.580 | 56 |
| **Total** | **10.635** | **336** |

Patokan umum lembaga bahasa di kampus Korea: ±200 jam per level.

**Kerja di agensi**
- HYBE menerima pelamar asing untuk posisi staf jika memenuhi syarat dan punya izin tinggal untuk bekerja. **Wawancara HYBE default dalam bahasa Korea.**
- Contoh lowongan JYP: "TOPIK 4급 이상 우대" (TOPIK 4+ diutamakan) + bahasa Inggris bisnis.
- Peran yang paling sering terbuka untuk orang asing: lokalisasi, bisnis/marketing global, A&R dengan bahasa asing, kantor cabang luar negeri.
- Visa: E-7 (disponsori perusahaan; gaji minimum E-7-1 tahun 2026 adalah ₩31,12 juta/tahun), D-10 (pencari kerja, poin TOPIK menambah skor). E-6 hanya untuk artis, bukan staf.
- **Rekomendasi target:** TOPIK 4 = batas minimum melamar, TOPIK 5–6 = kompetitif.

## 5. Ruang lingkup
**Termasuk (v1):** Hangul, grammar L1–6, kosakata dengan flashcard SRS, kuis, boss battle, arcade game, pusat TOPIK (info, jadwal, strategi, latihan menulis, soal latihan), Agency Track, sumber belajar, dashboard progres, backup/restore.

**Tidak termasuk (v1):** akun/login & sinkron cloud, koreksi tulisan otomatis dengan AI, rekaman & penilaian suara, konten video, penyalinan soal resmi TOPIK / lirik lagu.

## 6. Arsitektur informasi (menu)
1. **Dashboard** — rank & XP, streak, misi harian, "langkah berikutnya", heatmap aktivitas 12 minggu, estimasi tanggal siap ujian, kutipan motivasi.
2. **Peta Perjalanan** — 8 tahap: Hangul → TOPIK 1–6 → Agency Track.
3. **Hangul** — tabel huruf, perakit suku kata, batchim, aturan bunyi, kuis.
4. **Grammar** — per level, pencarian, tandai dikuasai, kuis, susun kalimat.
5. **Kosakata** — dek tematik, flashcard SRS, kuis, listening, "Kosakata Saya" + impor CSV.
6. **Arcade** — Speed Quiz, Match, Susun Kalimat, Ketik Hangul, Listening Challenge.
7. **TOPIK Center** — struktur & skor, jadwal 2027, strategi per nomor soal, latihan menulis (51–54) dengan penghitung huruf 원고지, bank soal latihan, simulasi TOPIK II dengan timer.
8. **Agency Track** — realita kerja, visa, situs lowongan, 8 pertanyaan wawancara + contoh jawaban, template 자기소개서, contoh email bisnis.
9. **Sumber Belajar** — situs resmi gratis (TOPIK, KRDict yang punya terjemahan Indonesia, Nuri-Sejong Hakdang), grammar, latihan bicara, imersi.
10. **Pengaturan** — nama, mode Kilat/Serius, target level & tanggal, tema terang/gelap, suara TTS & kecepatan, buka semua level, ekspor/impor/reset.

Navigasi: sidebar di desktop, bottom nav 5 item di HP (Home, Peta, Kosakata, Arcade, TOPIK).

## 7. Kebutuhan fitur (functional requirements)

### F1. Peta perjalanan & penguncian level
- Tiap tahap menampilkan: emoji, judul, target kemampuan (can-do), progres (% grammar dikuasai, % kata dipelajari, % misi skill), daftar misi skill (checkbox), tombol ke grammar/dek/boss.
- Progres level = rata-rata dari (grammar, kosakata, misi). Untuk Hangul, ditambah skor kuis Hangul.
- **Penguncian:** Level N terbuka jika boss level N-1 sudah dikalahkan. Hangul selesai jika kuis Hangul ≥ 80%. Agency Track terbuka setelah TOPIK 3. Ada opsi "buka semua level" di Pengaturan.
- Misi skill per tahap sudah ditulis di `data/roadmap.js` (5–6 misi per tahap, misalnya "rekam perkenalan diri 1 menit", "tulis 8 esai 54").

### F2. Hangul
- Grid 40 huruf (14 konsonan, 5 konsonan ganda, 10 vokal, 11 vokal gabungan). Klik huruf → suara + modal berisi nama, catatan bunyi, dan contoh kata.
- Perakit suku kata: pilih awal + vokal + batchim, hasilnya dibentuk dengan rumus Unicode `0xAC00 + (L×21 + V)×28 + T`.
- 7 bunyi batchim dan 8 aturan perubahan bunyi (연음, 비음화, 격음화, 경음화, 유음화, 구개음화, ㅎ 탈락, ㄴ 첨가), masing-masing dengan contoh bersuara.
- Kuis 20 soal: bunyi huruf, membaca kata, dan mendengar.

### F3. Grammar
- 302 pola (L1: 48, L2: 49, L3: 64, L4: 56, L5: 45, L6: 40). Tiap pola berisi: pola, arti, contoh dengan bagian grammar di-highlight, terjemahan, catatan.
- Tombol "Tandai dikuasai" (+10 XP). Pencarian lintas pola, arti, dan contoh.
- Kuis 12 soal, dua tipe: (a) pola → arti, (b) kalimat dengan bagian ter-highlight → pilih pola.
- Game susun kalimat dari contoh grammar.

### F4. Kosakata + SRS
- v1: 1.225 kata dalam 43 dek (L1: 327, L2: 259, L3: 180, L4: 140, L5: 80, L6: 60, Agency: 179). Sejak Fase B bertambah lewat dek baru (dek lama tidak diubah); angka terkini: `npm run vocab:stats`.
- **Algoritma SRS (SM-2 ringan):** rating Lagi / Sulit / Bagus / Mudah.
  - Kartu baru: Lagi → ulang 1 menit; Sulit/Bagus → 1 hari; Mudah → 4 hari.
  - Kartu review: Sulit → interval × 1,2 (ease −0,15); Bagus → interval × ease; Mudah → interval × ease × 1,3 (ease +0,15); Lagi → reset, ease −0,2. Ease minimum 1,3; interval maksimum 365 hari.
  - "Dipelajari" = interval ≥ 1 hari. "Dikuasai" = interval ≥ 21 hari.
- Sesi harian: kartu jatuh tempo dulu, lalu kartu baru dari dek yang disarankan (Kilat: 7 baru/hari, Serius: 15). Shortcut keyboard Spasi dan 1–4.
- "Kosakata Saya": tambah kata dari drama/konten idol, impor banyak via CSV/TSV (copy dari Sheets).
- **Batasan jujur:** 1.225 kata adalah inti, belum 10.635 kata kurikulum penuh. Celahnya ditutup lewat fitur Kosakata Saya + imersi, dan dek bisa ditambah di `data/vocab.js`.

### F5. Kuis & Boss Battle
- Mesin kuis umum: satu soal per layar, bisa berupa teks/passage/audio, umpan balik langsung, penjelasan, tombol dengar ulang, transkrip untuk soal listening.
- **Boss Battle per level:** 15 soal campuran (8 grammar, 7 kosakata, 3 soal gaya TOPIK), 3 nyawa, bar HP boss. Lulus jika ≥ 12 benar dan nyawa masih ada → +200 XP, badge, level berikutnya terbuka.

### F6. Arcade
| Game | Aturan |
|---|---|
| Speed Quiz | 60 detik; benar +1, salah −3 detik; simpan rekor |
| Match | Pasangkan 6 kata ↔ arti; waktu + 2 detik per kesalahan |
| Susun Kalimat | Susun potongan kalimat contoh grammar sesuai terjemahan |
| Ketik Hangul | Lihat arti → ketik kata Korea (butuh keyboard Korea; tangani IME `isComposing`) |
| Listening Challenge | 6 kata + 6 kalimat dibacakan TTS → pilih arti |

Kata yang dipakai menyesuaikan level pengguna saat ini, dengan prioritas kata yang sudah dipelajari.

### F7. TOPIK Center
- Tabel struktur & skor, catatan penting, jadwal 2027 (PBT, IBT, Speaking) disertai catatan bahwa pendaftaran di Indonesia lewat penyelenggara lokal.
- Strategi per nomor soal Listening & Reading TOPIK II.
- **Latihan menulis:** panduan 51–54, frasa template untuk 53 & 54, aturan 원고지, 16 soal latihan original (1 untuk 51, 1 untuk 52, 7 untuk 53, 7 untuk 54) + contoh jawaban/kerangka; tiap prompt punya ID dan draf sendiri. Editor dengan **penghitung huruf** (termasuk spasi) dan warna (kurang / pas / lebih) sesuai batas soal. Tulisan disimpan (+40 XP).
- **Bank soal latihan:** 240 soal original, 40 per level (TOPIK I: 15 listening + 25 reading; TOPIK II: 18 + 22), menyebar ke semua tipe soal; listening dibacakan TTS dengan label 여자:/남자: (pitch berbeda); tiap soal punya penjelasan bahasa Indonesia berisi kata/grammar kunci. Bisa difilter per level, plus mode "mock mini" 10 soal acak.
- **Simulasi TOPIK II:** 25 listening (30 menit) + 25 reading (35 menit) dari level 3–6, urut mudah → sulit, audio otomatis sekali + 1× ulang, lembar jawaban, tanpa umpan balik sampai selesai. Hasil: skor per bagian (skala 100), perkiraan level dari batas resmi yang diskalakan ke 200 poin (L3 80, L4 100, L5 127, L6 153 — menulis tidak dinilai), pembahasan soal salah, riwayat tersimpan (+2 XP per jawaban benar).

### F8. Agency Track
- Konten lengkap ada di `data/roadmap.js → KJ.agency`: realita rekrutmen, jalur visa, situs lowongan, 8 pertanyaan wawancara (Korea + Indonesia + contoh/tips jawaban, bisa diputar TTS), 4 bagian 자기소개서 dengan kalimat pembuka, dan contoh email bisnis Korea.
- 6 dek kosakata Agency (industri, divisi & jabatan, bahasa bisnis/email, konser & produksi, fandom & SNS, CV & wawancara).
- 6 misi Agency (CV, 자기소개서, mock interview, portofolio, pantau lowongan, pahami visa) → badge "Calon Staf Agensi".

### F9. Gamifikasi
- **XP:** kata baru +5, review +2, grammar dikuasai +10, jawaban kuis benar +3, misi skill +15, tulisan +40, boss +200, semua misi harian +40 (Kilat) / +80 (Serius).
- **Rank:** 연습생 0 → 데뷔 400 → 신인 1.500 → 음방 1위 4.000 → 본상 9.000 → 대상 18.000 → 레전드 32.000. Naik rank → modal + confetti.
- **Streak:** bertambah jika ada XP di hari itu; disimpan juga streak terbaik.
- **Misi harian** — Kilat: review 10 kartu, 5 kata baru, 10 soal kuis. Serius: review 30, 15 kata baru, 2 grammar, 20 soal kuis, 10 listening.
- **21 badge** (streak, jumlah kata, grammar, boss 1–6, penulis, speed, match, listening, hangul, agency).

### F10. Dashboard & estimasi
- **Pelacak waktu belajar aktif:** setiap 15 detik, tambah 15 detik jika tab terlihat dan ada interaksi dalam 90 detik terakhir.
- **Estimasi siap ujian** = sisa jam (dari `hoursPerLevel`, 200 jam/level, dikurangi progres level sekarang) ÷ rata-rata menit/hari 14 hari terakhir (minimal 15 menit). Bandingkan dengan target tanggal di Pengaturan → tampilkan "on track / perlu tambah X menit/hari".
- "Langkah berikutnya": tahap yang sedang berjalan → item yang belum selesai (grammar berikutnya, dek berikutnya, boss).

### F11. TTS (suara)
- Web Speech API `speechSynthesis`, `lang = ko-KR`; utamakan suara Google/Yuna/Sora/Natural; kecepatan bisa diatur (default 0,9).
- Jika suara Korea tidak tersedia: tampilkan panduan memasang language pack Korea (Windows / Android / iOS).

### F12. Data & privasi
- Semua progres disimpan di `localStorage` (key `kj_state_v1`), tanpa server. Tidak ada data pribadi yang dikirim ke mana pun.
- Ekspor/impor backup JSON untuk pindah perangkat (laptop ↔ PC ↔ iPhone). Saat memuat, field baru digabung (merge) agar update website tidak merusak data lama.

## 8. Model data (state)
```js
{
  v: 1, created, xp,
  xpLog: { "YYYY-MM-DD": xp }, secLog: { "YYYY-MM-DD": detik },
  streak: { count, best, last },
  settings: { name, mode: "kilat"|"serius", targetLevel, targetDate, theme, rate, unlockAll, voice },
  grammar: { "level:pola": timestamp },
  cards:   { "deckId:kata": { ivl, ease, reps, lapses, due, lo } },
  custom:  [ { ko, id, ex } ],
  tasks:   { taskId: timestamp },
  boss:    { level: { best, passed } },
  badges:  { badgeId: timestamp },
  stats:   { quizRight, quizTotal, listenRight, speedBest, matchBest, hangulBest },
  writings:[ { no, text, chars, ts } ],
  day:     { date, newCards, reviews, grammar, quiz, listen, task, questBonus }
}
```

**Format file konten** (mudah ditambah tanpa mengubah kode):
- Grammar: `[pola, arti, "contoh dengan {bagian grammar}", terjemahan, catatan?]`. ID stabil = `level:pola`.
- Kosakata: string `"korea|arti;korea|arti"` per dek. ID kartu = `deckId:korea`.
- Soal latihan: `[level, "L"|"R", instruksi, teks/script, [4 pilihan], indexJawaban, penjelasan]`.

## 9. Kebutuhan non-fungsional
- **Stack (sejak v2):** Vite 8 + TypeScript 7 (strict) + Preact 11 + `@preact/signals`, tes dengan Vitest 5. Hasil build tetap situs statis (`dist/`) tanpa server. Router hash (`#/grammar/3`) dan format URL sama dengan v1.
- **Kontrak data v1 dipertahankan:** key `localStorage` `kj_state_v1`, bentuk state, format backup JSON, dan ID progres (`level:pola`, `deckId:kata`, ID misi & badge). Dikunci oleh tes `tests/ids.test.ts` + fixture `tests/fixtures/ids-v1.json`.
- **Gerbang kualitas:** `npm run check` = typecheck + tes + build; wajib lolos sebelum commit.
- Konsekuensi: `index.html` tidak bisa lagi dibuka dengan klik dua kali (module script diblokir di `file://`). Pakai `npm run dev`, `npm run preview`, atau versi online.
- **Mobile-first:** responsif sampai lebar 360px; target sentuh minimal 36px.
- Mendukung mode gelap (otomatis/manual) dan `prefers-reduced-motion` (confetti dimatikan).
- Font: Pretendard (CDN) dengan cadangan font sistem Korea.
- Tampilan pertama di bawah 2 detik; total ukuran data di bawah 300KB. (Status 10 Des 2026: kode utama 187KB/73KB gzip; data vocab dipisah ke chunk sendiri 302KB/138KB gzip, dimuat paralel dan di-cache terpisah. Total unduhan pertama tetap ±211KB gzip; muat-per-level baru dipertimbangkan bila waktu muat terasa lambat.)
- Aksesibilitas: kontras AA, navigasi keyboard di flashcard & kuis.

## 10. Rencana belajar yang dibentuk produk
| Tahap | Estimasi jam | Mode Kilat (±20 mnt/hari) | Mode Serius (±90 mnt/hari) |
|---|---|---|---|
| Hangul | 15 | ±6 minggu | ±10 hari |
| Per level TOPIK | ±200 | ±20 bulan | ±4–5 bulan |
| Hangul → TOPIK 4 | ±815 | — | ±18 bulan |
| Hangul → TOPIK 6 | ±1.215 | — | ±2,2–2,5 tahun |

Ini estimasi kasar dari patokan 200 jam/level; aplikasi menghitung ulang setiap hari dari waktu belajar sebenarnya. Untuk target kerja agensi, mode Serius + imersi (variety show bersubtitle Korea, berita, konten idol) direkomendasikan setidaknya mulai level 3.

## 11. Milestone pengembangan
| Fase | Isi | Status |
|---|---|---|
| M0 Data | Hangul, 302 grammar, 1.225 kata, 23 soal, TOPIK info/jadwal, roadmap, agency, sumber | ✅ Selesai |
| M1 Core | State, XP/streak/rank/badge, misi, SRS, TTS, helper UI, confetti, tema | ✅ Selesai |
| M2 Belajar | Mesin kuis, Hangul, Grammar, Kosakata/flashcard, Boss | ✅ Selesai |
| M3 Arcade | 5 game | ✅ Selesai |
| M4 Shell | `index.html`, router hash, sidebar/bottom nav, onboarding | ✅ Selesai |
| M5 Halaman sisa | Dashboard, Peta, TOPIK Center, Agency, Sumber, Pengaturan | ✅ Selesai |
| M6 QA | Uji headless Chrome: 33 rute × desktop & mobile, tanpa error JS; alur kuis, flashcard, boss, game, menulis diuji | ✅ Dasar selesai. Belum diuji di Safari iOS & perangkat Android asli |
| M7 Stack v2 | Migrasi ke Vite + TypeScript + Preact; data materi jadi modul TS bertipe; core (state, SRS, gamifikasi, progres, TTS, generator soal) dipisah dari UI; 34 tes Vitest; uji browser 50 rute tanpa error JS, alur flashcard/kuis/boss/menulis, muat state v1, mobile 375px | ✅ Selesai 5 Des 2026 |
| Fase A | Penjelasan grammar lengkap untuk semua 302 pola (`src/data/grammar-detail/l1–l6.ts`, dimuat per level): cara membentuk, 4–5 contoh, perbandingan, kesalahan umum, kaitan TOPIK, 2–4 drill konjugasi per pola (640 drill). Modal "📖 Penjelasan lengkap", "✍️ Kuis bentuk", drill dicampur ke kuis grammar. Tes mengunci cakupan 302/302 | ✅ Selesai 6 Des 2026. Semua pengecoh drill ditinjau manual; akurasi bahasa tetap disarankan dicek sesekali oleh penutur asli |
| Fase B | Perluasan kosakata menuju target NIKL. Alat: `npm run vocab:stats` (jumlah per level vs target + duplikat lintas dek); tes melarang duplikat baru kecuali homonim yang didaftarkan | ✅ 10 Des 2026: 392 dek, 10.035 kata. L1 780/735 (106%), L2 1.086/1.100 (99%), L3 1.535/1.655 (93%), L4 2.034/2.200 (92%), L5 2.118/2.365 (90%), L6 2.303/2.580 (89%), Agency 179. Dek lama tidak diubah; kata yang sudah ada di dek lain dibuang otomatis sebelum disisipkan. Vocab dipisah ke chunk sendiri (kode utama 187KB/73KB gzip, vocab 302KB/138KB gzip). Review isi oleh penutur asli KO/ID dijadwalkan di Fase E |
| Fase C | Bank soal 40/level, simulasi TOPIK II, prompt menulis 53/54 | ✅ 11 Des 2026: 240 soal (217 baru), simulasi 25+25 dengan timer & perkiraan level, +12 prompt menulis (6×53 dengan contoh lengkap 212–244 huruf, 6×54 dengan kerangka). Data TOPIK dipisah ke chunk sendiri; kode utama 176KB/67KB gzip. 61 tes Vitest. Diuji di browser: alur simulasi penuh, simpan tulisan per prompt, layar 375px. Review penutur asli di Fase E |
| Fase D | Latihan berbicara: shadowing, rekam suara, mock wawancara | ✅ 11 Des 2026: halaman 🎙️ Bicara (#/speak). Shadowing 5 kalimat contoh grammar per sesi (TTS normal & pelan, rekam & putar ulang, tombol cadangan tanpa mikrofon); wawancara 8 pertanyaan Agency dengan timer 60/90 detik yang ikut menghentikan rekaman, contoh/tips, checklist evaluasi diri. Transkrip pengenalan suara opsional & mati secara default (Chrome mengirim audio ke Google). Rekaman hanya di memori. Misi Serius "Shadowing 5 kalimat", badge "Bayangan Penutur" & "Siap Wawancara". 71 tes Vitest. Diuji di browser tanpa izin mikrofon; rekam dengan mikrofon asli belum diuji |
| Fase E | PWA, deploy, review penutur asli | 🔄 11 Des 2026: PWA (vite-plugin-pwa, precache semua aset, bar "Versi baru tersedia", ikon 한 geometris 192/512/maskable/apple). Responsif dicek 360/390/768/1366 px di 22 rute: tanpa luberan. Repo publik github.com/whitecrayonn/korean-journey + workflow Actions (check → Pages); live di whitecrayonn.github.io/korean-journey. Review materi: 7 laporan, 229 temuan di docs/review/. **Tahap 1 diterapkan** (47 perubahan grammar/soal + 104 arti kosakata, tanpa mengubah ID progres); tahap 2 (gaya), tahap 3 (perubahan ID) dan butir cek-kamus menunggu keputusan pemilik. Service worker di situs live belum terverifikasi di perangkat asli (browser pane menolak registrasi SW situs eksternal) |

## 12. Status file dalam paket
| File | Isi |
|---|---|
| `index.html` | Entry Vite (`<div id="root">` + `src/main.tsx`) |
| `PRD.md`, `README.md`, `PROMPT.md` | Dokumen produk, cara menjalankan, prompt lanjutan |
| `src/data/*.ts` | MATERI bertipe (`types.ts`): hangul, grammar (302), vocab (1.225 kata/43 dek), topik (23 soal), roadmap |
| `src/core/` | Logika tanpa DOM: `state` (simpan/merge/impor), `srs` (fungsi murni), `cards`, `gamify`, `progress`, `content`, `quizgen`, `tts`, `events` |
| `src/ui/`, `src/components/Quiz.tsx` | Toast/modal/confetti, komponen kecil, mesin kuis |
| `src/views/*.tsx` | Satu file per halaman |
| `src/app.tsx`, `src/main.tsx` | Router hash, navigasi, onboarding, pelacak waktu, tema |
| `src/styles/style.css` | Seluruh desain (CSS v1 + tambahan fokus/aksesibilitas) |
| `tests/` | Vitest: ID progres, integritas konten, SRS, state/backup, gamifikasi, penguncian level, generator soal, bank soal & simulasi TOPIK, skor kemiripan & misi berbicara |

**Kontrak router:** `#/nama/param…` → komponen `VIEWS[nama]` dengan prop `params`, misalnya `#/grammar/3` → `<GrammarView params={["3"]} />`. Setiap pindah rute, komponen di-mount ulang (timer game dibersihkan lewat `useEffect`), TTS dihentikan, dan modal ditutup.

## 13. Kriteria penerimaan (contoh)
- Pengguna baru membuka situs → Dashboard menyarankan "Mulai Hangul"; level 1 terkunci sampai kuis Hangul ≥ 80%.
- Menilai kartu "Mudah" pada kartu baru → kartu itu tidak muncul lagi selama 4 hari.
- Menyelesaikan semua misi harian → bonus XP diberikan **satu kali** per hari.
- Boss level 2 dengan 12 benar & nyawa tersisa → level 3 terbuka, badge "Boss TOPIK 2" muncul.
- Ekspor backup di laptop → impor di iPhone → XP, kartu, dan streak sama persis.
- Tanpa suara Korea terpasang → toast + panduan di Pengaturan, aplikasi tidak error.

## 14. Risiko & pertanyaan terbuka
- **Jumlah kosakata** jauh di bawah kurikulum penuh (1.225 dari 10.635) → perlu dek tambahan bertahap (misalnya 100 kata/level per update) atau impor dari KRDict.
- **Kualitas TTS** berbeda per perangkat; listening TOPIK asli lebih cepat & natural → tetap wajib latihan dengan audio resmi/berita.
- **Esai 53/54 tidak dinilai otomatis** di v1 → koreksi lewat tutor atau AI di luar aplikasi; v2 bisa menambah integrasi AI.
- **Format TOPIK berubah 2029** → konten strategi soal perlu ditinjau ulang setelah reformasi diumumkan rinci (rencana detail Juni 2027).
- **Sinkron antar perangkat** saat ini manual (ekspor/impor) → v2: login + database (misalnya Supabase/Firebase).
- Grammar level 5–6 dikelompokkan berbeda di tiap buku → label level adalah panduan, bukan aturan mutlak.

## 15. Referensi riset
- Jadwal TOPIK 2027 & rencana reformasi: pengumuman Kemendik Korea/NIIED 29 Sep 2026 (diberitakan Korea JoongAng Daily, Korea Times, Korea Herald, Kyunghyang), rekap jadwal di TOPIK Guide.
- Struktur & batas skor: TOPIK Guide, Seoulstart (tabel PBT/IBT/Speaking), panduan TOPIK IBT HKEAA.
- Ukuran kurikulum: 국립국어원, 「국제 통용 한국어 표준 교육과정의 구성과 내용」 (새국어생활 2018).
- Kerja di agensi & visa: Seoulstart "How to Work at a K-pop Company as a Foreigner" (Okt 2026), lowongan HYBE di Kowork, panduan E-7 HaniSeoul.

## 16. Kekurangan v1 & target v2 (urutan prioritas)
| # | Kekurangan | Target | Fase di PROMPT.md |
|---|---|---|---|
| 1 | ~~Penjelasan grammar hanya 1 baris + 1 contoh~~ ✅ Selesai (Fase A, 302/302 pola) | Tiap pola: cara konjugasi, 4–5 contoh, perbandingan grammar mirip, kesalahan umum, kaitan soal TOPIK | A |
| 2 | ~~Kosakata 1.225 dari ±10.635~~ → 10.035 kata (±94% target NIKL total) sejak Fase B | Selesai; sisa celah per level 1–11% | B ✅ |
| 3 | ~~Soal latihan hanya 23~~ ✅ 240 soal + simulasi TOPIK II (Fase C) | 40 soal original per level + mode simulasi TOPIK II dengan timer | C ✅ |
| 4 | ~~Belum ada latihan berbicara~~ ✅ halaman Bicara (Fase D) | Shadowing + rekam suara + mock wawancara | D ✅ |
| 5 | ~~Belum bisa di-install/offline di HP~~ ✅ PWA + GitHub Pages (Fase E) | PWA + panduan deploy | E ✅ |
| 6 | Sinkron antar perangkat masih manual (ekspor/impor) | Login + database (diskusikan dulu) | E (opsional) |
