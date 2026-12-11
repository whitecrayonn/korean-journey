# Review materi oleh "penutur ahli" (Fase E)

Tujuh laporan, dikerjakan paralel oleh subagent reviewer (KO/ID/EN) pada 11 Des 2026, lalu disaring oleh agen utama.
**Tahap 1 sudah diterapkan (11 Des 2026, disetujui pemilik).** Tahap 2 dan 3 belum. Status per laporan ada di bagian "Status penerapan" di bawah.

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

## Status penerapan tahap 1 (11 Des 2026)
Diterapkan: 47 perubahan teks di grammar, drill, dan soal TOPIK, serta 104 arti kosakata diperbaiki. Satu commit per laporan
(`Review A … G (stage 1)`). `npm run check` lolos (71 tes); ID progres tidak berubah (tes `ids.test.ts` + fixture v1).

| Laporan | Diterapkan | Ditahan |
|---|---|---|
| A | #5 점심때, #8–#11 terjemahan, #12 있으세요, #13 도와주세요, #14 어릴 때, #15 전에, #20 contoh ㄷ, #21 거 같아요 | #1/#2 (ditolak, lihat bawah), #3 (cek-kamus), #4 (cek-kamus), gaya & SARAN lain |
| B | #1–#5, #14–#22 (terjemahan), #28 spasi | #6–#13 (TIDAK WAJAR), #23–#27, #29–#35, #32–#34 (cek-kamus) |
| C | #1 -노라고, #3 도와줄, #4, #13–#16 terjemahan | #2 (cek-kamus), #5–#12 (TIDAK WAJAR), #17–#31 (SARAN) |
| D | #1 kunci ambigu, #2–#7 | #8 (원고지, cek), #9–#14 (TIDAK WAJAR), #15–#16 (cek-fakta), #17–#19 (SARAN) |
| E | #1, #3–#14, #17–#21 (arti); #2 hanya catatan "baku: 파이팅" di arti | #15, #16, #22 (pindah dek = ID berubah) |
| F | #1–#22 (arti), #31, #33–#36, 과속 | #23–#30, #32 (mengubah teks Korea/ID), #25–#28 (cek-kamus), 인연 |
| G | #1, #4–#32 (arti), label #36, #37, #40–#47, #51, #59–#62 | #2, #3, #33–#35, #52 (ID), #38/#39/#48–#50 (label massal), #53–#58 (pindah dek) |

## Temuan reviewer yang TIDAK diterapkan karena meragukan
- **A #1/#2 (ㅐ/ㅔ "seperti 'e' di 'enak'")**: reviewer menyebut 'enak' berbunyi e pepet. Menurut pengecekan agen utama, 'enak' diucapkan
  dengan e taling (é), jadi petunjuk yang ada sudah tepat. Perlu konfirmasi penutur Indonesia sebelum diubah.
- **A #3 (-고 싶어하다 → 싶어 하다)**: kemungkinan 표준국어대사전 mencatat 싶어하다 sebagai satu kata (보조 동사), sehingga kedua penulisan bisa diterima. Cek 온라인가나다.
- **C #2 (-는 둥 마는 둥)**: bentuk -ㄴ 둥 만 둥 memang lazim; cek 표준국어대사전 entri 둥 sebelum menyebutnya salah.
- **B #4**: daftar "ditulis berspasi" milik reviewer (이겨 내다, 버텨 내다) tidak diikuti karena 이겨내다 kemungkinan terdaftar rapat; hanya 만들어 내다 yang disebut.

## Tahap berikutnya
- **Tahap 2 (gaya):** TIDAK WAJAR dan SARAN yang disetujui: ±120 butir.
- **Tahap 3 (ID):** ±16 temuan yang mengubah teks Korea. Perlu keputusan: migrasi ID kartu (peta lama → baru di `mergeState`) atau biarkan teks dan tambahkan catatan.
- **Perlu dicek di kamus:** ±19 butir bertanda cek-kamus/cek-fakta.
