# Prompt lanjutan untuk Claude Code

Cara pakai:
1. Buka folder proyek di Claude Code (atau upload ke repo GitHub lalu buka di Claude Code).
2. Copy-paste **Prompt Utama** sekali di awal sesi.
3. Lanjutkan dengan prompt fase satu per satu, mulai dari **Fase A**. Kerjakan satu fase per sesi, lalu cek hasilnya di browser sebelum lanjut ke fase berikutnya.

---

## Prompt Utama (tempel pertama kali)

```
Kamu sedang melanjutkan proyek website belajar bahasa Korea bernama "한국어 여정 (Korean Journey)".
Baca PRD.md dan README.md dulu sampai selesai sebelum mengubah apa pun.

Konteks pengguna: saya orang Indonesia, mulai dari nol, waktu belajar fleksibel (15 menit – 2 jam/hari),
dan target saya lulus TOPIK II level 5–6 supaya bisa bekerja sebagai staf di agensi entertainment Korea
(HYBE, SM, JYP, YG, dll.).

Aturan wajib:
- Stack: Vite + TypeScript (strict) + Preact + @preact/signals, tes Vitest. Hasil build = situs statis.
  Jangan menambah framework/dependency baru tanpa persetujuan saya. Konten materi ada di src/data/*.ts (bertipe).
- Semua penjelasan untuk pembelajar ditulis dalam bahasa Indonesia; contoh kalimat dalam bahasa Korea standar yang natural.
- JANGAN mengubah teks pola grammar atau kata Korea yang sudah ada. ID progres pengguna dibentuk dari teks itu
  ("level:pola" dan "deckId:kata"). Kalau mau menambah info, tambahkan field atau file baru.
- Jangan menyalin soal resmi TOPIK, lirik lagu, atau isi buku berhak cipta. Buat soal dan contoh original.
- Akurasi bahasa Korea adalah prioritas: periksa ejaan, spasi (띄어쓰기), konjugasi, dan tingkat tutur di setiap contoh.
- Setelah setiap perubahan: jalankan `npm run check` (typecheck + tes + build), lalu buka aplikasi
  (`npm run dev`) dan pastikan tidak ada error di console. Tes tests/ids.test.ts tidak boleh dilonggarkan.
- Di akhir setiap fase: perbarui bagian "Status" di PRD.md dan jelaskan singkat apa yang berubah.

Jangan mulai mengerjakan apa pun dulu. Jawab "Siap" setelah selesai membaca, beserta ringkasan 5 poin tentang
struktur proyek, lalu tunggu perintah fase dari saya.
```

---

## Fase A — Pendalaman grammar (prioritas utama)

```
Fase A: buat penjelasan grammar menjadi lengkap supaya saya benar-benar paham, bukan sekadar hafal arti.

1. Buat file baru src/data/grammar-detail.ts berisi objek grammarDetail yang di-key dengan ID "level:pola"
   (sama persis dengan teks pola di src/data/grammar.ts). Setiap entri berisi:
   - form: cara membentuk/konjugasi (kata kerja/sifat/benda, dengan & tanpa batchim, bentuk lampau, bentuk tak beraturan bila relevan)
   - examples: 4–5 contoh [korea, terjemahan] dengan bagian grammar di dalam {}, dari situasi berbeda
     (sehari-hari, kantor, dunia K-pop)
   - compare: perbandingan dengan 1–2 grammar yang mirip [pola lain, perbedaannya]
   - mistakes: 1–2 kesalahan umum pembelajar Indonesia beserta koreksinya
   - topik: tipe soal TOPIK yang sering memakai grammar ini (jika ada)
2. Kerjakan level 1 dan 2 dulu (97 pola). Tunjukkan 3 contoh entri untuk saya cek, baru lanjutkan sisanya.
3. Impor src/data/grammar-detail.ts dari modul yang membutuhkannya (index.html tidak perlu diubah).
4. Di src/views/GrammarView.tsx, tambahkan tombol "📖 Penjelasan lengkap" di setiap kartu yang membuka modal
   berisi semua field di atas. Setiap contoh punya tombol 🔊.
5. Tambahkan tipe soal kuis baru di src/core/quizgen.ts: "pilih bentuk yang benar" (soal konjugasi) memakai data form/examples.
6. Setelah level 1–2 selesai dan teruji, lanjutkan level 3–4, lalu 5–6 di sesi berikutnya.
```

## Fase B — Perluas kosakata menuju kurikulum standar

```
Fase B: perluas kosakata di src/data/vocab.ts menuju target kurikulum standar NIKL
(L1 ±735, L2 ±1.100, L3 ±1.655, L4 ±2.200, L5 ±2.365, L6 ±2.580 kata).

1. Buat skrip kecil scripts/vocab-stats.ts (dijalankan dengan `npx tsx` atau sebagai tes Vitest) yang menghitung jumlah kata per level
   dan mendeteksi kata Korea duplikat antar dek.
2. Tambahkan dek tematik BARU (jangan mengubah dek lama) mengikuti 17 kategori topik kurikulum standar
   (identitas, rumah, kehidupan sehari-hari, belanja, makanan, layanan publik, rekreasi, pekerjaan, hubungan,
   kesehatan, iklim, perjalanan, transportasi, pendidikan, masyarakat, seni, bidang khusus).
3. Target per sesi: tambah ±150 kata untuk satu level. Mulai dari level 1 sampai jumlahnya mendekati 735, lalu level 2, dst.
4. Format tetap "korea|arti". Arti dalam bahasa Indonesia, singkat dan jelas. Hindari duplikat kecuali artinya berbeda.
5. Opsional: tambahkan field contoh kalimat per kata dalam file terpisah src/data/vocab-examples.ts (key: "deckId:kata").
6. Jalankan vocab-stats.js setelah selesai dan laporkan angkanya.
```

## Fase C — Bank soal TOPIK yang lebih besar

```
Fase C: perbesar bank soal latihan di src/data/topik.ts (array practice), dengan format yang sama.

1. Target: 40 soal original per level (1–6), menyebar ke semua tipe soal di topik.questionTypes
   (listening & reading). Untuk listening, tulis script dialog dengan label "여자:" / "남자:".
2. Setiap soal punya penjelasan dalam bahasa Indonesia yang menyebutkan kata/grammar kuncinya.
3. Tambahkan mode "Simulasi TOPIK II" di src/views/Topik.tsx: listening 25 soal + reading 25 soal dengan timer
   sesuai proporsi waktu ujian asli, lalu tampilkan skor perkiraan per bagian dan perkiraan level.
4. Tambahkan 6 prompt menulis baru untuk soal 53 dan 6 untuk soal 54, beserta kerangka jawaban.
```

## Fase D — Latihan berbicara (speaking & wawancara)

```
Fase D: tambahkan fitur latihan berbicara.

1. Buat halaman baru "🎙️ Bicara" (src/views/Speak.tsx, route #/speak) dan tambahkan ke menu.
2. Mode Shadowing: putar contoh kalimat grammar/kata dengan TTS → rekam suara pengguna dengan MediaRecorder
   → putar ulang untuk dibandingkan. Simpan rekaman hanya di memori (jangan di localStorage).
3. Mode Wawancara: pakai agency.interview. Tampilkan pertanyaan + TTS, timer jawaban 60–90 detik, rekam,
   lalu tampilkan contoh/tips untuk evaluasi mandiri dengan checklist.
4. Opsional: jika browser mendukung Web Speech Recognition (ko-KR), tampilkan transkrip ucapan pengguna
   dan bandingkan dengan kalimat target. Siapkan fallback jika tidak didukung.
5. Tambahkan misi harian "Shadowing 5 kalimat" untuk mode Serius, plus badge baru.
```

## Fase E — Siap pakai di HP & rilis

```
Fase E: jadikan website ini PWA dan siap deploy.

1. Tambahkan PWA (manifest + service worker yang meng-cache semua aset build) supaya bisa di-install di HP
   dan dibuka offline. Boleh memakai vite-plugin-pwa setelah saya setujui.
2. Buat ikon (SVG → PNG 192/512) bertema huruf "한".
3. Uji tampilan di lebar 360px, 390px, 768px, dan 1366px; perbaiki yang berantakan.
4. Tulis panduan deploy ke GitHub Pages di README.md, lalu bantu saya deploy.
5. Opsional v2: sinkron progres antar perangkat (Supabase atau Firebase) dengan login. Diskusikan dulu dengan saya sebelum mengerjakan.
```

---

## Prompt cepat lain

- **Cek kualitas bahasa:**
  ```
  Periksa semua contoh kalimat di src/data/grammar.ts level [N]: ejaan, 띄어쓰기, konjugasi, kewajaran, dan apakah
  terjemahan Indonesianya tepat. Tampilkan daftar perbaikan dulu, terapkan setelah saya setujui.
  ```
- **Koreksi tulisan TOPIK:**
  ```
  Ini jawaban saya untuk soal [53/54]: [tempel]. Nilai sesuai kriteria TOPIK (isi & pelaksanaan tugas,
  struktur, penggunaan bahasa), beri perkiraan skor, tandai kesalahan, dan tulis versi yang diperbaiki.
  ```
- **Dek dari konten yang saya tonton:**
  ```
  Ini daftar kata dari variety show yang saya tonton: [tempel]. Buatkan format CSV "korea,arti" untuk diimpor
  ke Kosakata Saya, lengkapi bentuk dasar kata kerjanya.
  ```
