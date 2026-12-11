# Review F — Kosakata L3–L4

Cakupan: `src/data/vocab.ts` baris 148–469 (penanda `LEVEL 3` sampai sebelum `LEVEL 5–6`). Semua 151 dek (l3-work s.d. l4-verb9), 3.569 kata, dibaca penuh satu kata per baris. Tidak ada kata Korea ganda di dalam satu dek dan tidak ada entri `korea|arti` yang rusak.

Ringkasan: 37 temuan (SALAH 0, ARTI 22, SPASI 4, SARAN 11); cek-kamus 4

Catatan:
- Tidak ada salah eja Korea yang pasti. Ejaan kata serapan sudah sesuai 외래어 표기법 (타깃, 깁스, 내비게이션, 액세서리, 렌터카, 콘텐츠). Bentuk yang sering keliru juga sudah benar (뒤처지다, 바래다, 여쭙다, 전셋값, 안절부절못하다, 시원섭섭하다).
- Akar Hanja di l4-hanja sudah dicek satu per satu (人氣, 擴大, 開發, 構成, 強化, 公演, 新人, 觀點, 豫定, 工事, dst.) dan semuanya benar.
- "Baris" = nomor baris di `vocab.ts` (satu dek = satu baris `words`).
- ID? = "ya" artinya perbaikan mengubah teks Korea, sehingga card id (`deckId:korean`) dan progres belajar ikut berubah.

| # | Dek (id) + baris | Kata | Arti sekarang | Masalah (bahasa Indonesia) | Usulan | Jenis | Yakin | ID? |
|---|---|---|---|---|---|---|---|---|
| 1 | l4-fitness, 465 | 지구력 | daya tahan tubuh | Dalam bahasa Indonesia, "daya tahan tubuh" berarti imunitas. Arti itu sudah dipakai untuk 면역력 (l3-medical, 180), jadi kartunya bentrok. 지구력 = ketahanan fisik (endurance/stamina). | ketahanan fisik, stamina (endurance) | ARTI | tinggi | tidak |
| 2 | l3-culture, 154 | 예절 | etika | "Etika" = ethics, dan arti itu sudah dipakai untuk 윤리 (l4-values, 347). 예절 = tata krama/etiket. | tata krama, etiket | ARTI | tinggi | tidak |
| 3 | l4-mimetic, 392 | 우물쭈물 | ragu-ragu, plin-plan | "Plin-plan" = suka berubah pendirian (itu 변덕스럽다, l4-human-traits). 우물쭈물 = bimbang, tidak segera bertindak atau berbicara. | ragu-ragu, bimbang (tidak segera bertindak) | ARTI | tinggi | tidak |
| 4 | l4-adverb3, 458 | 가까스로 | nyaris tidak (dengan susah payah) | "Nyaris tidak" terbaca sebagai gagal. Padahal 가까스로 = akhirnya berhasil dengan susah payah (가까스로 합격했다 = berhasil lulus dengan susah payah). | dengan susah payah (akhirnya berhasil), nyaris saja | ARTI | tinggi | tidak |
| 5 | l4-adverb2, 343 | 차마 | sampai hati | 차마 hampir selalu dipakai dengan negasi (차마 ~지 못하다/못 ~): "tidak sampai hati". Tanpa keterangan, pelajar akan memakainya dalam kalimat positif. | (tidak) sampai hati — dipakai dengan bentuk negatif | ARTI | tinggi | tidak |
| 6 | l3-adverb, 158 | 아무리 | sekeras apa pun | Terlalu sempit. 아무리 + -아/어도 = "betapa pun / se-… apa pun" (아무리 바빠도 = sesibuk apa pun). | betapa pun, se-… apa pun (dengan -아/어도) | ARTI | tinggi | tidak |
| 7 | l4-connective, 432 | 뿐만 아니라 | tidak hanya itu | "Tidak hanya itu" adalah 그뿐만 아니라 (penghubung di awal kalimat). 뿐만 아니라 sendiri adalah pola setelah N atau -(으)ㄹ: "tidak hanya … tetapi juga". | tidak hanya …, tetapi juga (N뿐만 아니라 / -(으)ㄹ 뿐만 아니라). Atau ganti kata ke 그뿐만 아니라 (ID ya). | ARTI | sedang | tidak |
| 8 | l4-adverb, 292 | 크게 | secara besar | Bahasa Indonesia tidak alami dan tidak informatif. Di teks TOPIK, 크게 = "sangat, secara signifikan" (크게 증가하다). | sangat, secara signifikan, besar-besaran | ARTI | tinggi | tidak |
| 9 | l4-noun2, 313 | 간섭 | intervensi | Nuansanya terbalik dengan 개입 (dek yang sama, "campur tangan"). 간섭 = ikut campur yang mengganggu (negatif). 개입 = intervensi/keterlibatan. | 간섭: ikut campur (mengusik). 개입: intervensi, campur tangan | ARTI | sedang | tidak |
| 10 | l4-social, 273 | 안전 | keamanan | 안전 = keselamatan (safety). "Keamanan" lebih tepat untuk 보안/치안 (l3-device 보안 "keamanan (siber)", l4-crime 치안 "keamanan publik"). | keselamatan | ARTI | sedang | tidak |
| 11 | l4-digital, 286 | 자율 주행 | kendaraan otonom | 자율 주행 = kegiatan mengemudi otomatis, bukan kendaraannya (kendaraan = 자율 주행차). | swakemudi, mengemudi otonom (self-driving) | ARTI | sedang | tidak |
| 12 | l4-psych, 307 | 박탈감 | rasa tersisih | "Rasa tersisih" = 소외감 (l3-feeling). 박탈감 = rasa dirampas/kehilangan hak, sering dalam 상대적 박탈감. | rasa terampas (deprivasi), merasa haknya dirampas | ARTI | sedang | tidak |
| 13 | l4-verb, 277 | 대처하다 | menanggapi | 대처하다 = menangani/mengatasi situasi (cope with), bukan sekadar merespons secara verbal. | menangani, mengatasi (situasi) | ARTI | sedang | tidak |
| 14 | l3-work, 150 | 발표하다 | presentasi | Kata kerja diberi arti kata benda. Arti 'mengumumkan' juga hilang, padahal l3-society memakai 결과를 발표하다 = mengumumkan hasil. | mempresentasikan, mengumumkan | ARTI | sedang | tidak |
| 15 | l3-eco, 167 | 토양 | lapisan tanah | "Lapisan tanah" mengarah ke strata (지층). 토양 = tanah sebagai media (soil), seperti dalam 토양 오염. | tanah (soil) | ARTI | sedang | tidak |
| 16 | l4-tourism, 354 | 관광지화 | komersialisasi tempat wisata | 관광지화 = proses suatu tempat menjadi objek wisata, bukan "komersialisasi". | dijadikan/menjadi objek wisata (turistifikasi) | ARTI | sedang | tidak |
| 17 | l4-labor, 358 | 갑질 | penyalahgunaan kuasa oleh atasan | 갑질 tidak terbatas pada atasan. Pelakunya bisa pelanggan, perusahaan besar, atau pemilik gedung, yaitu pihak "갑" yang lebih kuat. | perlakuan semena-mena oleh pihak yang lebih berkuasa | ARTI | sedang | tidak |
| 18 | l4-crime, 388 | 강도 | perampokan | Menurut 표준국어대사전, 강도 terutama berarti orangnya (perampok). Perbuatannya biasanya 강도 사건/강도질. | perampok; perampokan | ARTI | sedang | tidak |
| 19 | l4-adverb3, 458 | 꽤나 | cukup banyak | 꽤나 menyatakan tingkat (꽤나 어렵다 = lumayan sulit), bukan jumlah. | cukup, lumayan (sekali) | ARTI | sedang | tidak |
| 20 | l4-literature, 448 | 수필 | esai, prosa | "Prosa" mencakup novel dan cerpen (소설). 수필 = esai/karangan bebas. | esai (karangan bebas) | ARTI | sedang | tidak |
| 21 | l3-korea, 169 | 김장 | membuat kimchi bersama (akhir tahun) | 김장 dilakukan akhir musim gugur sampai awal musim dingin (Nov–awal Des), bukan "akhir tahun" secara umum. | membuat kimchi dalam jumlah besar menjelang musim dingin | ARTI | sedang | tidak |
| 22 | l3-noun2, 194 | 문제점 | titik masalah | Ini terjemahan harfiah yang tidak lazim. 문제점 = kelemahan/bagian yang bermasalah. | kelemahan, pokok masalah | ARTI | sedang | tidak |
| 23 | l4-sportbiz 396 vs l3-sport 192 | 국가 대표 / 국가대표 | perwakilan nasional / tim nasional | Kata yang sama ditulis dengan spasi berbeda di dua dek. Arti "tim nasional" juga kurang tepat: 국가대표 = atlet/pemain timnas, sedangkan timnas = 국가대표팀. Kedua spasi dibolehkan 표준국어대사전 (국가^대표). | Satukan penulisan. Arti: atlet/pemain tim nasional | SPASI | sedang | ya |
| 24 | l3-news 171 vs l4-broadcast 467 | 기자회견 / 기자 회견 | konferensi pers | Kata dan arti sama, tetapi spasi beda antardek. Kedua bentuk dibolehkan (기자^회견), tetapi pelajar akan mengira itu dua kata berbeda. | Pilih satu bentuk (disarankan 기자회견), atau hapus salah satu dari dek kedua | SPASI | sedang | ya |
| 25 | l4-media 275 vs l4-broadcast 467 | 조회수 / 조회 수 | jumlah tayangan | Spasi tidak konsisten. 수(數) setelah kata benda biasanya ditulis terpisah, kecuali sudah jadi entri kamus (점수, 인원수). | Cek 표준국어대사전/온라인 가나다 untuk '조회수', lalu satukan penulisan | SPASI | cek-kamus | ya |
| 26 | l4-uni, 439 | 학기말 | akhir semester | 말(末) biasanya ditulis terpisah (학기 말, 이달 말), kecuali entri kamus (연말, 기말, 세기말). | Cek apakah '학기말' ada di 표준국어대사전; jika tidak, tulis 학기 말 | SPASI | cek-kamus | ya |
| 27 | l4-proverb, 375 | 말 한마디로 천 냥 빚을 갚는다 | kata yang baik bisa melunasi utang | Bentuk baku di 표준국어대사전 (속담) adalah "말 한마디에 천 냥 빚도 갚는다". Versi di app adalah variasi lisan. | 말 한마디에 천 냥 빚도 갚는다 | SARAN | cek-kamus | ya |
| 28 | l3-eco, 167 | 분리배출 | pemilahan sampah (formal) | Cek apakah '분리배출' adalah entri kamus. Yang pasti tercantum adalah 분리수거; kalau 분리배출 tidak tercantum, bentuk baku: 분리 배출. | Cek 표준국어대사전; kemungkinan 분리 배출 | SARAN | cek-kamus | ya |
| 29 | l4-verb, 277 | 미치다 (영향을) | memberi (pengaruh) | Tanda kurung masuk ke teks Korea, sehingga card id/TTS/tampilan memuat "(영향을)". Lebih bersih sebagai kolokasi utuh. | 영향을 미치다 | SARAN | sedang | ya |
| 30 | l3-honorific, 266 | 대하다; 상대하다 | memperlakukan; menghadapi (orang) | Judul dek "Kata hormat (높임말)", tetapi kedua kata ini bukan kata hormat. | Pindahkan ke dek kata kerja umum (mis. l3-verb2) | SARAN | tinggi | ya |
| 31 | l3-verb, 160 | 익숙하다 | terbiasa | Ini kata sifat (형용사) di dek "Kata kerja L3", padahal pelajar perlu tahu konjugasinya (익숙해요, bukan *익숙하는). | Pindahkan ke dek kata sifat, atau beri label arti "(kata sifat) terbiasa, akrab dengan" | SARAN | tinggi | tidak |
| 32 | l4-comm2, 421 | 털어내다 | menepis, mengibaskan | Bukan kata kerja komunikasi. Sepertinya maksudnya 털어놓다 (mencurahkan isi hati), tetapi kata itu sudah ada di l3-verb2. | Ganti dengan kata komunikasi lain, atau pindahkan dek | SARAN | sedang | ya |
| 33 | l3-work, 150 | 출장을 가다 | dinas luar | Frasa kerja diberi arti kata benda. | pergi dinas (ke luar kota) | SARAN | tinggi | tidak |
| 34 | l3-work, 150 | 문의 | pertanyaan/inquiry | Mencampur bahasa Inggris. | pertanyaan, permintaan informasi | SARAN | tinggi | tidak |
| 35 | l4-history, 377 | 신분 제도 | sistem kasta sosial | "Kasta" mengacu ke sistem India/Bali. Joseon memakai sistem status (양반, 중인, 상민, 천민). | sistem status sosial (stratifikasi) | SARAN | sedang | tidak |
| 36 | l4-social, 273 | 인권 | hak asasi | Kurang lengkap; istilah bakunya "hak asasi manusia". | hak asasi manusia (HAM) | SARAN | tinggi | tidak |
| 37 | l3-urban 262 / l3-social 165 | 과속 / 인연 | ngebut / jodoh pertemuan, ikatan | Register dan kealamian: "ngebut" adalah bahasa gaul untuk istilah lalu lintas formal; "jodoh pertemuan" janggal. | 과속: melebihi batas kecepatan. 인연: ikatan takdir, jodoh (hubungan yang ditakdirkan) | SARAN | sedang | tidak |

## Catatan tambahan (tidak dihitung sebagai temuan)

- Homonim yang sudah tepat untuk konteks deknya: 동기 (teman seangkatan), 장기 (organ), 반려 (penolakan dokumen), 경유 (transit), 노후 (masa tua), 유산 (warisan, keguguran), 대사 (dubes, dialog), 경기 (kondisi ekonomi), 의식 (kesadaran). Bila nanti ada fitur catatan, homonimnya layak disebut.
- Ada kata yang muncul di lebih dari satu dek dengan arti sama (과식/과식하다, 편식/편식하다, 수상/수상하다, 기자회견, 조회수). Ini bukan kesalahan karena card id per dek, tetapi pelajar bisa bingung saat kata yang sama muncul lagi di dek lain.
- 서당 개 삼 년이면 풍월을 읊는다: bentuk 표준 adalah "…삼 년에…", tetapi varian "이면" sangat umum, jadi tidak dilaporkan.
