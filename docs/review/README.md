# Review materi oleh "penutur ahli" (Fase E)

Tujuh laporan, dikerjakan paralel oleh subagent reviewer (KO/ID/EN) pada 11 Des 2026, lalu disaring oleh agen utama.
**Seluruh 3 tahap (Tahap 1, Tahap 2 + cek-kamus/cek-fakta, dan Tahap 3 dengan migrasi ID kartu) sudah diterapkan (11 Des 2026).** Status per tahap tercatat di bawah.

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

## Status penerapan tahap 2 & cek-kamus/fakta (11 Des 2026)
Diterapkan dalam 5 commit lokal (`Review A … E-G (stage 2)`). `npm run check` lolos (typecheck, 71 tes, build PWA); ID progres tetap 100% utuh.

| Laporan | Diterapkan di tahap 2 | Hasil cek-kamus/cek-fakta |
|---|---|---|
| A | #3 (`-고 싶어 하다` terpisah), #4 (`못하다` kemampuan rapat vs `못 하다` terhalang keadaan), #6, #7, #16–#19, #22, #23 (`한잔하시죠`) | 국립국어원: `싶어 하다` wajib terpisah; `수영/운전 못하다` (kemampuan) rapat; `한잔하다` satu kata. #1/#2 tetap ditolak (`enak` = e taling). |
| B | #6–#13, #23–#27, #29–#35 | 국립국어원: `매 … 마다` = 겹말 (hindari di tulisan/TOPIK); `바쁜가 보다` baku utk adj.; `안 먹을 걸 그랬다` sah secara gramatikal (catatan dilunakkan). |
| C | #2 (`-는 둥 마는 둥` + varian `-(으)ㄴ 둥 만 둥`), #5–#12, #17–#31 | 표준국어대사전: `먹은 둥 만 둥` baku & gramatikal (mistake & distraktor drill diperbaiki); `에 다름 아니다` dikritik sebagai 번역투 Jepang. |
| D | #8 (`wongojiRules`), #9–#14, #15 (penyerbuk FAO), #17–#19 (`보고·연락·상담`) | TOPIK/NIIED: titik/koma tanpa kotak kosong sesudahnya, `?`/`!` +1 kotak, Latin kecil 2/kotak, kapital 1/kotak. FAO: ~1/3 pangan bergantung semua penyerbuk. RUU `연결되지 않을 권리` Korea per 2026 belum jadi UU wajib/pidana (soal #16 tetap akurat). |
| E | #15 (`졸리다` label `ks./kk.`), #16 (label kelas kata di `l1-adverb`/`l2-adverb2`) | 표준국어대사전: `졸리다` terdaftar sbg 동사 sekaligus 형용사 (aman di `l1-adj2`). |
| F | #37 (`인연`), arti `국가대표`/`국가 대표` (`atlet/pemain tim nasional`) | 표준국어대사전: **`학기말` dan `분리배출` terdaftar satu kata** (bukan kesalahan, batal ubah ID!). `조회 수` baku terpisah; peribahasa baku `말 한마디에 천 냥 빚도 갚는다`. |
| G | #38, #39 (`영 포티`), #48–#50, #53–#56 (label kelas kata di arti tanpa ubah ID) | 표준국어대사전: **`연원하다` (동사) dan `팬미팅` terdaftar sebagai lema baku** (`l6-verb-a:연원하다` & `ag-industry:팬미팅` sudah benar; batal ubah ID!). `공유드립니다` dibolehkan 온라인가나다; `수고 많으십니다` hindari ke atasan; `영포티` 2025–26 bernada mengejek. |

## Status penerapan tahap 3 — migrasi ID kartu (11 Des 2026)
Disetujui pemilik (Opsi A: `CARD_ID_MIGRATIONS` di `mergeState` pada `src/core/state.ts`). Total **40 migrasi ID kartu** diterapkan sekaligus tes migrasi + resolusi tabrakan di `tests/state.test.ts` dan penjaga integritas di `tests/ids.test.ts`:
- **Perbaikan ejaan/spasi/format (7 kartu):** `l1-greet:화이팅 → 파이팅`, `l4-media:조회수 → 조회 수`, `l4-verb:미치다 (영향을) → 영향을 미치다`, `ag-concert:사전녹화 → 사전 녹화`, `l6-startup:락인 효과 → 록인 효과`, `l5-justice:묻지마 범죄 → 묻지 마 범죄`, `l4-proverb:말 한마디로 천 냥 빚을 갚는다 → 말 한마디에 천 냥 빚도 갚는다`.
- **Konsolidasi duplikat spasi (7 kartu duplikat dihapus & dimigrasi ke kartu baku):** `l4-broadcast:조회 수 → l4-media:조회 수`, `l5-stage:사전 녹화 → ag-concert:사전 녹화`, `l5-stage:팬 미팅 → ag-industry:팬미팅`, `l4-sportbiz:국가 대표 → l3-sport:국가대표`, `l4-broadcast:기자 회견 → l3-news:기자회견`, `l4-civil:공공 기관 → l5-politics:공공기관`, `l5-foodsecurity:유통 기한 → l2-shop2:유통기한`.
- **Pemindahan dek sesuai kelas kata/topik (26 kartu):** `늙다` (`l1-adj2→l1-verb2`), `여권` (`l2-transport→l2-travel`), `컵라면` (`l2-household→l2-cooking`), `대하다`/`상대하다` (`l3-honorific→l3-verb2`), `털어내다` (`l4-comm2→l4-verb6`), `해이하다` (`l5-verb-b→l5-adj3`), `무색하다`/`분분하다`/`다감하다`/`처량하다`/`사려 깊다`/`몽롱하다` (`→l6-adj-c`), `수모`/`일파만파`/`탈맥락화`/`탈정치화`/`등용문`/`각고`/`가타부타` (`→l6-hanja-e`), `견주다`/`해체하다` (`→l6-verb-j`), `획득하다`/`신설하다`/`둔갑하다`/`활발해지다` (`l5-verb-i→l5-verb-g`).
- **Verifikasi:** `npm run check` lolos (typecheck, 75 tes termasuk tes migrasi v1 & resolusi tabrakan, build produksi PWA). Total kosakata: 10.028 entri bersih.
