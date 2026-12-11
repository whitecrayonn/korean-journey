# Review materi oleh "penutur ahli" (Fase E)

Tujuh laporan, dikerjakan paralel oleh subagent reviewer (KO/ID/EN) pada 11 Des 2026, lalu disaring oleh agen utama.
**Belum ada perubahan yang diterapkan.** Sesuai aturan proyek: temuan dulu, terapkan setelah pemilik menyetujui.

| Laporan | Cakupan | Temuan |
|---|---|---|
| [A](A-hangul-grammar-L1-L2.md) | Hangul + grammar L1–L2 (pola, detail, drill) | 23 |
| [B](B-grammar-L3-L4.md) | Grammar L3–L4 | 35 |
| [C](C-grammar-L5-L6.md) | Grammar L5–L6 | 31 |
| [D](D-topik-agency.md) | 240 soal TOPIK, 16 prompt menulis, Agency | 19 |
| [E](E-vocab-L1-L2.md) | Kosakata L1–L2 (1.866 kata) | 22 |
| [F](F-vocab-L3-L4.md) | Kosakata L3–L4 (3.569 kata) | 37 |
| [G](G-vocab-L5-L6-agency.md) | Kosakata L5–L6 + Agency (4.600 kata) | 62 |
| **Total** | semua materi dibaca penuh | **229** |

Per jenis: SALAH 24 · KUNCI ambigu 1 · ARTI (kosakata) 63 · TERJEMAHAN 17 · TIDAK WAJAR 24 · SPASI 8 · FAKTA 2 · SARAN 90.
Sebagian kecil bertanda **cek-kamus/cek-fakta** (±19): perlu dicek di 표준국어대사전 / KRDict / sumber resmi sebelum diterapkan.

## Verifikasi agen utama
Sampel temuan berkeyakinan tinggi dicek langsung ke sumber dan **semuanya terbukti**: arti `6:-노라고` tertulis "katanya";
`돋다 → 돋구다` (seharusnya 돋우다); `계단을 오르는데도` (seharusnya `오르는 데도`); `연락을 하지 않을 권리` (terbalik, seharusnya `받지 않을`);
일체 diartikan "sama sekali" (itu 일절); 부장님 = 과장님 = "kepala bagian"; 지구력 dan 면역력 sama-sama "daya tahan tubuh";
가까스로 "nyaris tidak" (terbalik); 상기하다 "mengingatkan" (itu 상기시키다); 통역 "interpretasi"; 무대 감독 "stage director" (stage manager).

## Usulan urutan penerapan
1. **Tahap 1 — aman, tidak mengubah ID progres:** semua SALAH, KUNCI, ARTI, TERJEMAHAN, SPASI di kalimat contoh, FAKTA (bertanda tinggi/sedang).
   Mengubah arti kosakata, kalimat contoh, terjemahan, drill dan soal latihan **tidak** menghapus progres.
2. **Tahap 2 — gaya:** TIDAK WAJAR dan SARAN yang disetujui.
3. **Tahap 3 — perlu keputusan & migrasi:** ±16 temuan yang mengubah teks Korea kartu/pola (kolom `ID? = ya`, mis. 화이팅 → 파이팅,
   spasi 국가대표/국가 대표, pemindahan kata antar-dek). Mengubah teks itu = card ID baru → progres kartu lama hilang kecuali dibuat
   migrasi ID (map lama → baru di `mergeState`). Alternatif tanpa migrasi: biarkan teks Korea, tambahkan catatan di arti.
4. Item **cek-kamus** diterapkan hanya setelah dicek.

Setelah diterapkan: `npm run check`, cek acak di browser, dan tandai setiap baris laporan sebagai diterapkan/ditolak.
