import type { PracticeRow, TopikData } from "./types";
// =============================================================
// DATA TOPIK — struktur ujian, skor, jadwal, tipe soal, panduan menulis,
// dan soal latihan ORIGINAL (bukan salinan soal resmi).
// Cek jadwal & biaya terbaru di www.topik.go.kr dan penyelenggara lokal.
// =============================================================
export const topik: TopikData = {
  updated: "Riset per 5 Desember 2026",
  structure: [
    { name: "TOPIK I (PBT)", levels: "Level 1–2", parts: "Mendengar 30 soal (40 menit) + Membaca 40 soal (60 menit)", score: "200 poin", pass: "Level 1: 80+ · Level 2: 140+" },
    { name: "TOPIK II (PBT)", levels: "Level 3–6", parts: "Mendengar 50 soal (60 mnt) + Menulis 4 soal (50 mnt) + Membaca 50 soal (70 mnt)", score: "300 poin", pass: "L3: 120+ · L4: 150+ · L5: 190+ · L6: 230+" },
    { name: "TOPIK I (IBT)", levels: "Level 1–2", parts: "Mendengar + Membaca di komputer (jumlah soal lebih sedikit, bobot 400)", score: "400 poin", pass: "Tabel skor berbeda dari PBT" },
    { name: "TOPIK II (IBT)", levels: "Level 3–6", parts: "Mendengar 30 · Membaca 30 · Menulis 3 (diketik)", score: "600 poin", pass: "L3: 191+ · L4: 291+ · L5: 361+ · L6: 431+" },
    { name: "TOPIK Speaking", levels: "Level 1–6", parts: "Tes berbicara terpisah berbasis komputer (menjawab pertanyaan, role-play dari gambar, menyampaikan pendapat)", score: "200 poin", pass: "L3: 90+ · L4: 110+ · L5: 130+ · L6: 160+" }
  ],
  notes: [
    "Hasil PBT dan IBT punya validitas yang sama. Pilih yang paling nyaman (IBT: listening via headphone, menulis diketik).",
    "Kamu boleh langsung ikut TOPIK II tanpa TOPIK I. Kalau target kerja di agensi, TOPIK II-lah yang dihitung.",
    "Sertifikat berlaku 2 tahun sejak pengumuman — jadwalkan ujian terakhir dekat waktu melamar kerja/visa.",
    "Sejak 2026 aturan anti-curang diperketat (perangkat AI/penerjemah dilarang, sanksi larangan ikut ujian hingga beberapa tahun).",
    "Kemendik Korea mengumumkan reformasi besar TOPIK (AI untuk soal & penilaian, home test bertahap) dengan target mulai 2029. Materi dasar bahasa yang kamu pelajari tetap sama — yang berubah formatnya."
  ],
  schedule2027: {
    note: "Tanggal 2027 bersifat sementara (diumumkan Kemendik Korea & NIIED 29 Sep 2026). Periode pendaftaran di bawah adalah untuk Korea; di Indonesia biasanya dibuka lebih awal melalui lembaga penyelenggara lokal — pantau pengumuman Korean Education Center in Indonesia & kampus penyelenggara.",
    pbt: [
      ["110회", "10 Jan 2027", "8–14 Des 2026", "4 Feb 2027", "Korea saja"],
      ["111회", "10/11 Apr 2027", "26 Jan–1 Feb 2027", "31 Mei 2027", "Korea & luar negeri"],
      ["112회", "15/16 Mei 2027", "9–15 Mar 2027", "24 Jun 2027", "Korea & luar negeri"],
      ["113회", "3/4 Jul 2027", "20–26 Apr 2027", "12 Agu 2027", "Korea & luar negeri"],
      ["114회", "16/17 Okt 2027", "3–9 Agu 2027", "9 Des 2027", "Korea & luar negeri"],
      ["115회", "14 Nov 2027", "31 Agu–6 Sep 2027", "23 Des 2027", "Korea & luar negeri"]
    ],
    ibt: [
      ["17회", "20 Feb 2027", "15–21 Des 2026", "12 Mar 2027", "Korea saja"],
      ["18회", "20 Mar 2027", "12–18 Jan 2027", "9 Apr 2027", "Korea & luar negeri"],
      ["19회", "12 Jun 2027", "6–12 Apr 2027", "2 Jul 2027", "Korea & luar negeri"],
      ["20회", "28 Agu 2027", "6–12 Jul 2027", "17 Sep 2027", "Korea & luar negeri"],
      ["21회", "23 Okt 2027", "17–23 Agu 2027", "12 Nov 2027", "Korea & luar negeri"],
      ["22회", "27 Nov 2027", "21–27 Sep 2027", "17 Des 2027", "Korea & luar negeri"]
    ],
    speaking: [
      ["13회", "20 Mar 2027", "12–18 Jan 2027", "12 Apr 2027", "Korea saja"],
      ["14회", "12 Jun 2027", "6–12 Apr 2027", "5 Jul 2027", "Korea saja"],
      ["15회", "23 Okt 2027", "17–23 Agu 2027", "15 Nov 2027", "Korea saja"]
    ]
  },
  // Peta tipe soal TOPIK II (PBT) — strategi per nomor
  questionTypes: {
    listening: [
      ["1–3", "Pilih gambar/grafik yang sesuai percakapan", "Lihat semua gambar SEBELUM audio diputar; tebak kata kunci (tempat, benda, tren naik/turun)."],
      ["4–8", "Pilih kalimat lanjutan yang paling cocok", "Fokus pada kalimat terakhir. Pahami fungsi: menolak, setuju, meminta, menawarkan."],
      ["9–12", "Apa yang akan dilakukan wanita/pria selanjutnya", "Perhatikan permintaan di akhir: '-아/어 줄래요?', '-(으)ㄹ게요'."],
      ["13–16", "Pilih yang sesuai isi (percakapan/pengumuman/berita)", "Catat angka, waktu, siapa melakukan apa. Jawaban sering memakai sinonim."],
      ["17–20", "Pikiran utama pria", "Cari kalimat opini: '-아/어야 한다고 생각해요', '-는 게 좋을 것 같아요'."],
      ["21–50", "Pasangan soal: topik, tujuan, sikap, isi detail (wawancara, ceramah, debat, dokumenter)", "Baca dua soal & pilihan dulu saat jeda. Soal 'sikap/태도' butuh kosakata seperti 비판하다, 우려하다, 강조하다."]
    ],
    reading: [
      ["1–2", "Isi kurung dengan grammar yang tepat", "Hafal pasangan grammar level 3–4 (-느라고, -는 바람에, -도록, -더니)."],
      ["3–4", "Pilih grammar dengan makna paling mirip", "Kelompokkan grammar bermakna sama (-(으)ㄹ 뿐만 아니라 ≈ -는 데다가)."],
      ["5–8", "Tentang apa teks/iklan ini", "Kata kunci: produk, kampanye, aturan, info. Contoh: 'Hemat listrik' → kampanye lingkungan."],
      ["9–12", "Pilih yang sesuai isi (grafik, pengumuman, artikel)", "Periksa tiap pilihan dengan teks, waspadai angka & kata 'semua/hanya'."],
      ["13–15", "Urutkan kalimat", "Kalimat pertama biasanya pernyataan umum, tanpa kata penunjuk (이/그) atau penghubung (그래서, 하지만)."],
      ["16–18", "Isi kurung (isi teks)", "Baca kalimat sebelum & sesudah kurung — sering parafrase."],
      ["19–24", "Kata sambung/ungkapan, ide utama, perasaan tokoh (cerpen)", "Untuk cerpen: soal perasaan pakai kosakata emosi tingkat lanjut (서운하다, 담담하다, 원망스럽다)."],
      ["25–27", "Judul berita (headline)", "Headline Korea memakai gaya ringkas & idiom (빨간불 = tanda bahaya, 날개를 달다 = melonjak)."],
      ["28–50", "Isi kurung, sesuai isi, ide utama, tempat kalimat sisipan, tujuan penulis, sikap", "Waktu menipis di sini. Latih membaca cepat teks akademik ±500–800 huruf."]
    ]
  },
  writing: [
    { no: "51", pts: 10, title: "Melengkapi teks praktis (pengumuman, email, pesan)", tips: [
      "Isi dua kurung (ㄱ, ㄴ) dengan satu kalimat pendek yang sesuai konteks dan tingkat tutur.",
      "Perhatikan akhiran: teks formal → -(스)ㅂ니다/-습니까; pesan teman → -아/어요.",
      "Gunakan petunjuk setelah kurung (misalnya 그래서, 하지만) untuk menebak isi."
    ]},
    { no: "52", pts: 10, title: "Melengkapi paragraf penjelasan", tips: [
      "Gaya tulisan WAJIB -다/-ㄴ다 (bukan -아/어요).",
      "Biasanya kurung berisi kesimpulan/kontras dari kalimat sebelumnya.",
      "Pakai grammar penanda: 반면에, 따라서, -기 때문이다, -(으)ㄹ 수 있다."
    ]},
    { no: "53", pts: 30, title: "Mendeskripsikan grafik/data (200–300 huruf)", tips: [
      "Struktur: (1) Pengantar survei → (2) Hasil utama/tren → (3) Perbandingan/penyebab → (4) Prospek.",
      "Jangan menambahkan opini pribadi; cukup deskripsikan data.",
      "Hitung spasi dalam 원고지 (kertas kotak). Target aman: 250–290 huruf."
    ], phrases: [
      "○○에서 ○○을/를 대상으로 '○○'에 대해 조사하였다.",
      "그 결과 ○○(이)라고 응답한 사람이 ○○%로 가장 많았으며,",
      "그 뒤를 이어 ○○이/가 ○○%로 나타났다.",
      "○○년 ○○에서 ○○년 ○○(으)로 ○배 증가하였다.",
      "이와 같이 ○○한 원인은 첫째 ○○, 둘째 ○○ 때문이다.",
      "이러한 추세가 계속된다면 ○○년에는 ○○에 이를 것으로 전망된다."
    ]},
    { no: "54", pts: 50, title: "Esai pendapat (600–700 huruf)", tips: [
      "Jawab SEMUA sub-pertanyaan dalam soal, masing-masing satu paragraf.",
      "Struktur 4 paragraf: Pendahuluan (isu) → Isi 1 → Isi 2 → Kesimpulan & usulan.",
      "Pakai gaya -다. Hindari bahasa lisan (너무, 진짜, 그래서 di awal kalimat → 따라서).",
      "Grammar level 5–6 menaikkan skor: -(으)ㅁ에도 불구하고, -는 데 기여하다, -(으)ㄹ 필요가 있다."
    ], phrases: [
      "최근 ○○에 대한 관심이 높아지고 있다.",
      "그렇다면 ○○이/가 중요한 이유는 무엇일까?",
      "첫째, ○○ 때문이다. 둘째, ○○ 수 있기 때문이다.",
      "물론 ○○(이)라는 의견도 있다. 그러나 ○○.",
      "이를 위해서는 무엇보다 ○○이/가 필요하다.",
      "결론적으로 ○○은/는 ○○(으)로 볼 수 있다.",
      "따라서 개인뿐만 아니라 사회 전체가 함께 노력해야 할 것이다."
    ]}
  ],
  wongojiRules: [
    "Satu kotak = satu huruf Hangul, satu angka dua digit, atau satu tanda baca.",
    "Awal paragraf baru: kosongkan 1 kotak.",
    "Tanda baca (. ,) ditulis di kotak sendiri; spasi setelah titik tidak perlu kotak tambahan jika di akhir baris.",
    "Angka & huruf Latin: 2 karakter per kotak (mis. '20' satu kotak, '%' satu kotak).",
    "Spasi antar kata juga dihitung satu kotak."
  ],
  writingPrompts: [
    { no: "51", prompt: "Lengkapi pengumuman berikut.\n\n[분실물을 찾습니다]\n어제 오후 3시쯤 학생회관 2층 휴게실에서 검은색 지갑을 ( ㄱ ). 지갑 안에는 학생증과 교통카드가 들어 있습니다. 혹시 지갑을 보신 분은 ( ㄴ ). 사례하겠습니다.\n연락처: 010-1234-5678", model: "ㄱ: 잃어버렸습니다 / ㄴ: 아래 번호로 연락해 주십시오" },
    { no: "52", prompt: "Lengkapi paragraf (gaya -다).\n\n사람들은 보통 스트레스를 나쁜 것이라고 생각한다. 그러나 적당한 스트레스는 ( ㄱ ). 예를 들어 시험을 앞두고 느끼는 약간의 긴장감은 집중력을 높여 준다. 따라서 스트레스를 무조건 피하기보다는 ( ㄴ ).", model: "ㄱ: 오히려 도움이 될 수 있다 / ㄴ: 잘 관리하는 것이 중요하다" },
    { no: "53", prompt: "Tulis 200–300 huruf berdasarkan data berikut (jangan tulis judul).\n\n조사 기관: 한국문화연구소 · 대상: 외국인 20대 500명\n'한국어를 배우는 이유'\n· 케이팝·드라마 등 한국 문화 47%\n· 취업 28%\n· 유학 15%\n· 기타 10%\n외국인 한국어 학습자 수: 2016년 12만 명 → 2026년 48만 명", model: "한국문화연구소에서 20대 외국인 500명을 대상으로 한국어를 배우는 이유에 대해 조사하였다. 그 결과 '케이팝이나 드라마 등 한국 문화 때문'이라고 응답한 사람이 47%로 가장 많았으며, 그 뒤를 이어 '취업'이 28%, '유학'이 15%로 나타났다. 한편 외국인 한국어 학습자 수는 2016년 12만 명에서 2026년 48만 명으로 10년 사이에 4배 증가하였다. 이러한 추세가 계속된다면 앞으로 한국어 학습자 수는 더욱 늘어날 것으로 보인다." },
    { no: "54", prompt: "Tulis esai 600–700 huruf dengan topik berikut.\n\n최근 아이돌이나 유명인이 SNS를 통해 팬들과 직접 소통하는 일이 많아졌다. 이에 대해 아래의 내용을 중심으로 자신의 생각을 쓰라.\n· 유명인과 팬이 SNS로 직접 소통하는 것의 장점은 무엇인가?\n· 이러한 소통에서 생길 수 있는 문제는 무엇인가?\n· 건강한 소통을 위해 필요한 노력은 무엇인가?", model: "Kerangka: (1) Pendahuluan — SNS menjadi saluran utama komunikasi selebriti & fans. (2) Kelebihan — kedekatan emosional, info cepat & akurat, fans global bisa ikut. (3) Masalah — pelanggaran privasi, komentar jahat (악플), salah paham karena kalimat pendek. (4) Usulan — agensi membuat pedoman & perlindungan artis, fans menjaga etika (에티켓), platform memperkuat filter komentar." }
  ]
};

// ---------------- SOAL LATIHAN ORIGINAL ----------------
// type: L = listening (dibacakan TTS), R = reading
// [level, type, instruksi, teks/script, [pilihan], indexJawaban(0-3), penjelasan]
export const practice: PracticeRow[] = [
// TOPIK I – reading
[1, "R", "무엇에 대한 이야기입니까?", "저는 매일 아침 공원에서 달리기를 합니다. 주말에는 친구와 테니스를 칩니다.", ["운동", "쇼핑", "요리", "여행"], 0, "달리기 & 테니스 = olahraga (운동)."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "배가 고픕니다. 그래서 ( )을/를 먹습니다.", ["우산", "밥", "가방", "시계"], 1, "Lapar → makan nasi (밥)."],
[1, "R", "다음을 읽고 맞는 것을 고르십시오.", "[한국어 말하기 대회]\n· 날짜: 5월 10일(토) 오후 2시\n· 장소: 한국대학교 대강당\n· 신청: 4월 30일까지 이메일로", ["대회는 일요일에 합니다.", "대회는 오전에 시작합니다.", "이메일로 신청할 수 있습니다.", "5월에 신청해야 합니다."], 2, "신청은 이메일로 (pendaftaran via email). Hari Sabtu, siang, sampai 30 April."],
[1, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "저는 커피를 안 좋아합니다. ( ) 차는 좋아합니다.", ["그래서", "그리고", "그러면", "하지만"], 3, "Kontras (tidak suka kopi ↔ suka teh) → 하지만."],
[1, "R", "다음 글의 내용과 같은 것을 고르십시오.", "저는 인도네시아에서 왔습니다. 한국에 온 지 6개월이 되었습니다. 처음에는 한국 음식이 매웠지만 지금은 떡볶이를 제일 좋아합니다.", ["저는 한국에 1년 살았습니다.", "저는 지금 매운 음식을 싫어합니다.", "저는 떡볶이를 좋아합니다.", "저는 한국 사람입니다."], 2, "떡볶이를 제일 좋아합니다 = paling suka tteokbokki."],
[2, "R", "다음 문장을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 그래서 매일 30분씩 한국어 뉴스를 듣기로 했다.\n(나) 나는 다음 달에 토픽 시험을 본다.\n(다) 그런데 듣기 점수가 항상 낮다.\n(라) 벌써 듣기 실력이 조금 좋아진 것 같다.", ["나-다-가-라", "다-나-가-라", "나-가-다-라", "가-나-다-라"], 0, "Kalimat pembuka tanpa penghubung = (나). Lalu masalah (다), solusi (가), hasil (라)."],
// TOPIK I – listening (script dibacakan)
[1, "L", "듣고 알맞은 대답을 고르십시오.", "남자: 커피 마실래요?", ["네, 좋아요.", "네, 커피예요.", "아니요, 커피가 있어요.", "아니요, 마셔요."], 0, "Ajakan (-ㄹ래요?) → jawab menerima/menolak: 네, 좋아요."],
[1, "L", "여기는 어디입니까?", "여자: 이 책 언제까지 반납해야 돼요?\n남자: 2주 후까지 반납하시면 됩니다.", ["서점", "도서관", "은행", "우체국"], 1, "반납 (mengembalikan buku) → perpustakaan (도서관)."],
[2, "L", "남자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "여자: 민수 씨, 회의 자료 복사했어요?\n남자: 아직요. 지금 바로 할게요.\n여자: 그럼 열 부만 부탁해요.", ["회의를 한다", "자료를 복사한다", "전화를 한다", "자료를 만든다"], 1, "남자: 지금 바로 할게요 → akan memfotokopi materi."],
// TOPIK II – reading
[3, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "공연 준비를 ( ) 요즘 친구들을 만날 시간이 없다.", ["하느라고", "하더니", "하려면", "하다가"], 0, "-느라고 = karena sibuk melakukan (hasil negatif: tidak sempat)."],
[3, "R", "밑줄 친 부분과 의미가 비슷한 것을 고르십시오.", "이 식당은 음식이 맛있을 뿐만 아니라 가격도 싸다.", ["맛있는 데다가", "맛있는 대신에", "맛있는 반면에", "맛있더라도"], 0, "-(으)ㄹ 뿐만 아니라 ≈ -는 데다가 (menambahkan)."],
[3, "R", "무엇에 대한 글인지 고르십시오.", "한 번 쓰고 버리는 컵 대신 텀블러를 사용해 주세요. 작은 실천이 지구를 지킵니다.", ["환경 보호", "건강 관리", "안전 교육", "제품 홍보"], 0, "Ganti gelas sekali pakai dengan tumbler → perlindungan lingkungan."],
[3, "R", "다음 글의 중심 생각을 고르십시오.", "외국어를 잘하려면 문법을 많이 아는 것도 중요하지만, 실제로 말해 보는 경험이 더 중요하다. 틀릴까 봐 걱정해서 말하지 않으면 실력은 늘지 않는다.", ["문법 공부가 가장 중요하다.", "틀리는 것을 두려워하지 말고 말해야 한다.", "외국어는 어려서 배워야 한다.", "말하기보다 듣기가 중요하다."], 1, "Ide utama: pengalaman berbicara penting, jangan takut salah."],
[4, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "처음 하는 일에서는 누구나 실수를 ( ). 중요한 것은 같은 실수를 반복하지 않는 것이다.", ["할 리가 없다", "하기 마련이다", "할 뻔했다", "할 걸 그랬다"], 1, "-기 마련이다 = pasti/wajar terjadi."],
[4, "R", "다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.", "케이팝 굿즈 해외 매출 '날개'… 1년 새 두 배", ["케이팝 굿즈의 해외 판매가 크게 늘었다.", "케이팝 굿즈 가격이 두 배로 올랐다.", "케이팝 굿즈를 비행기로만 보낸다.", "케이팝 굿즈 판매가 1년 동안 중단되었다."], 0, "날개를 달다 (diberi sayap) = melonjak. 두 배 = dua kali lipat."],
[4, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "아이돌 연습생들은 보통 몇 년 동안 노래와 춤을 배운다. 그러나 데뷔에 성공하는 사람은 극소수에 불과하다. ( ) 최근에는 연습생의 심리적 건강을 관리하는 프로그램을 도입하는 기획사가 늘고 있다.", ["게다가", "이 때문에", "반면에", "예를 들어"], 1, "Sebab-akibat: sedikit yang debut (tekanan besar) → karena itu ada program kesehatan mental: 이 때문에."],
[5, "R", "다음 글에서 필자의 태도로 가장 알맞은 것을 고르십시오.", "인공지능 번역기의 발달로 외국어 학습이 필요 없다는 주장이 있다. 그러나 번역기는 문맥과 문화적 뉘앙스까지 완벽하게 전달하지 못한다. 언어를 배운다는 것은 단순히 단어를 바꾸는 것이 아니라 그 사회를 이해하는 과정이기 때문이다.", ["번역기의 발달을 환영하고 있다.", "외국어 학습이 불필요하다는 주장을 비판하고 있다.", "번역기 사용 방법을 설명하고 있다.", "외국어 교육 제도를 소개하고 있다."], 1, "Penulis menolak klaim 'belajar bahasa asing tak perlu' → 비판하고 있다."],
[5, "R", "다음을 읽고 글의 내용과 같은 것을 고르십시오.", "최근 한 조사에 따르면 해외 팬들이 한국어를 배우는 가장 큰 이유는 '자막 없이 콘텐츠를 즐기기 위해서'였다. 특히 10대와 20대에서 이러한 응답이 두드러졌으며, 응답자의 60% 이상이 온라인 무료 자료로 공부한다고 답했다.", ["해외 팬들은 주로 학원에서 한국어를 배운다.", "자막 없이 콘텐츠를 보려는 것이 주된 학습 이유이다.", "30대의 응답이 가장 두드러졌다.", "응답자 대부분은 유료 강의를 듣는다."], 1, "Alasan terbesar: menikmati konten tanpa subtitle."],
[6, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "여러 차례의 협상이 결렬되었음에도 ( ) 양측은 대화의 끈을 놓지 않았다.", ["불구하고", "불과하고", "말미암아", "막론하고"], 0, "-(으)ㅁ에도 불구하고 = meskipun."],
// TOPIK II – listening
[3, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 요즘 한국어 공부가 너무 어려워서 그만두고 싶어요.\n남자: 처음에는 다 그래요. 그래도 매일 조금씩이라도 꾸준히 하는 게 제일 중요하다고 생각해요. 하루에 단어 열 개만 외워도 1년이면 삼천 개가 넘잖아요.", ["한국어는 너무 어렵다.", "꾸준히 공부하는 것이 중요하다.", "단어보다 문법이 중요하다.", "공부를 잠시 쉬어야 한다."], 1, "'꾸준히 하는 게 제일 중요하다고 생각해요' = pikiran utama."],
[3, "L", "들은 내용과 같은 것을 고르십시오.", "안내 말씀 드리겠습니다. 오늘 저녁 7시에 예정된 공연은 출연자 사정으로 30분 늦게 시작됩니다. 이미 입장하신 관객께서는 자리에서 잠시 기다려 주시기 바랍니다. 불편을 드려 죄송합니다.", ["공연은 7시 30분에 시작한다.", "공연이 취소되었다.", "관객은 밖으로 나가야 한다.", "공연은 30분 일찍 시작한다."], 0, "7시 + 30분 늦게 = 7시 30분."],
[4, "L", "여자가 하는 일로 알맞은 것을 고르십시오.", "남자: 이번 월드 투어에서 어떤 일을 맡으셨어요?\n여자: 저는 해외 공연장과 연락하면서 무대 장비나 일정을 조율하고, 현지 스태프들에게 한국 본사의 요청 사항을 전달하는 일을 했습니다.", ["안무를 가르친다.", "해외 공연 관련 업무를 조율한다.", "앨범을 제작한다.", "팬클럽을 관리한다."], 1, "조율하다 & 전달하다 dengan venue luar negeri → koordinasi konser luar negeri."],
[4, "L", "남자의 태도로 가장 알맞은 것을 고르십시오.", "여자: 회사에서 직원들의 재택근무를 완전히 없앤다고 하던데요.\n남자: 갑자기 모두 출근하라고 하면 직원들의 불만이 클 거예요. 업무 특성에 따라 선택할 수 있게 하는 방안을 먼저 검토해야 한다고 봐요.", ["회사의 결정을 무조건 지지하고 있다.", "결정에 우려를 나타내며 대안을 제시하고 있다.", "재택근무의 문제점을 강조하고 있다.", "직원들의 불만을 비판하고 있다."], 1, "Khawatir (불만이 클 거예요) + usulan alternatif (방안을 검토해야)."],
// ---- Fase C · TOPIK 1 (tambahan) ----
[1, "L", "듣고 알맞은 대답을 고르십시오.", "남자: 가방이 있어요?", ["네, 가방이 있어요.", "네, 가방이에요.", "아니요, 가방이 싸요.", "아니요, 가방을 사요."], 0, "Pertanyaan '있어요?' (ada?) dijawab dengan 있어요/없어요."],
[1, "L", "듣고 알맞은 대답을 고르십시오.", "여자: 학생이에요?", ["네, 학생이 없어요.", "아니요, 학생이 많아요.", "네, 학생이에요.", "아니요, 학생을 만나요."], 2, "Pertanyaan 'N이에요?' (apakah N?) dijawab 네, N이에요 / 아니요, N이 아니에요."],
[1, "L", "듣고 알맞은 대답을 고르십시오.", "남자: 누구를 만나요?", ["학교에서 만나요.", "친구를 만나요.", "내일 만나요.", "자주 만나요."], 1, "누구 = siapa → jawabannya orang: 친구를 만나요."],
[1, "L", "듣고 알맞은 대답을 고르십시오.", "여자: 주말에 뭐 했어요?", ["주말이 좋아요.", "다음 주에 할 거예요.", "주말에 바빠요?", "영화를 봤어요."], 3, "Pertanyaan bentuk lampau (했어요?) → jawab kegiatan lampau: 봤어요."],
[1, "L", "다음을 듣고 이어지는 말을 고르십시오.", "남자: 생일 축하해요.", ["고마워요.", "괜찮아요.", "죄송해요.", "여기 있어요."], 0, "Ucapan selamat (축하해요) dibalas terima kasih (고마워요)."],
[1, "L", "다음을 듣고 이어지는 말을 고르십시오.", "여자: 늦어서 미안해요.", ["축하해요.", "괜찮아요.", "반가워요.", "잘 먹겠습니다."], 1, "Permintaan maaf (미안해요) dibalas 괜찮아요 (tidak apa-apa)."],
[1, "L", "여기는 어디입니까?", "여자: 어서 오세요. 몇 분이세요?\n남자: 두 명이에요. 창가 자리 있어요?", ["병원", "식당", "학교", "공항"], 1, "몇 분이세요? (berapa orang?) dan 창가 자리 (kursi dekat jendela) → restoran (식당)."],
[1, "L", "여기는 어디입니까?", "남자: 이 바지 좀 입어 봐도 돼요?\n여자: 네, 저쪽에서 입어 보세요.", ["옷 가게", "은행", "약국", "도서관"], 0, "바지를 입어 보다 (mencoba celana) → toko pakaian (옷 가게)."],
[1, "L", "여기는 어디입니까?", "여자: 어디가 아프세요?\n남자: 어제부터 머리가 아프고 열이 나요.", ["식당", "시장", "우체국", "병원"], 3, "어디가 아프세요? (sakit di mana?), 열이 나요 (demam) → rumah sakit (병원)."],
[1, "L", "무엇에 대해 말하고 있습니까?", "남자: 저는 여름을 좋아해요. 수영을 할 수 있어서요.\n여자: 저는 겨울이 좋아요. 눈이 오면 기분이 좋아요.", ["계절", "운동", "쇼핑", "음식"], 0, "여름 (musim panas) dan 겨울 (musim dingin) → topik musim (계절)."],
[1, "L", "무엇에 대해 말하고 있습니까?", "여자: 동생이 몇 살이에요?\n남자: 열다섯 살이에요. 중학생이에요.", ["직업", "나이", "취미", "주소"], 1, "몇 살 (umur berapa) → topik umur (나이)."],
[1, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 민수 씨, 내일 같이 도서관에 갈래요?\n남자: 미안해요. 내일은 아르바이트가 있어요. 토요일은 어때요?\n여자: 좋아요. 토요일에 만나요.", ["두 사람은 내일 만납니다.", "남자는 토요일에 아르바이트를 합니다.", "두 사람은 토요일에 도서관에 갑니다.", "여자는 내일 바쁩니다."], 2, "Pria kerja paruh waktu besok, lalu mengusulkan Sabtu (토요일은 어때요?) → mereka ke perpustakaan hari Sabtu."],
[1, "L", "들은 내용과 같은 것을 고르십시오.", "남자: 이 사과 얼마예요?\n여자: 한 개에 천 원이에요. 다섯 개 사면 사천 원이에요.\n남자: 그럼 다섯 개 주세요.", ["사과는 한 개에 오천 원입니다.", "남자는 사과를 한 개 삽니다.", "여자는 사과를 삽니다.", "남자는 사과를 다섯 개 삽니다."], 3, "그럼 다섯 개 주세요 = beri saya lima buah. Harga satuan 천 원 (1.000 won)."],
[1, "R", "무엇에 대한 이야기입니까?", "제 동생은 키가 큽니다. 저는 키가 작습니다.", ["나이", "이름", "키", "고향"], 2, "키가 크다/작다 (tinggi/pendek badan) → topik tinggi badan (키)."],
[1, "R", "무엇에 대한 이야기입니까?", "어제는 비가 왔습니다. 오늘은 맑습니다.", ["시간", "날씨", "운동", "취미"], 1, "비가 오다 (hujan), 맑다 (cerah) → cuaca (날씨)."],
[1, "R", "무엇에 대한 이야기입니까?", "저는 은행원입니다. 언니는 간호사입니다.", ["나이", "취미", "장소", "직업"], 3, "은행원 (pegawai bank), 간호사 (perawat) → pekerjaan (직업)."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "( )에서 책을 빌립니다.", ["도서관", "식당", "수영장", "꽃집"], 0, "책을 빌리다 (meminjam buku) → di perpustakaan (도서관)."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "날씨가 춥습니다. ( )를 입습니다.", ["모자", "코트", "양말", "안경"], 1, "Dingin → memakai mantel. 입다 dipakai untuk baju/mantel; topi = 쓰다, kaus kaki = 신다."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "저는 매일 한국어를 공부합니다. 그래서 한국어를 ( ) 잘합니다.", ["아직", "같이", "아주", "자주"], 2, "아주 잘하다 = sangat pandai. 아직 (masih/belum) dan 자주 (sering) tidak cocok dengan 잘하다."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "백화점에 갑니다. 신발을 ( ).", ["읽습니다", "삽니다", "배웁니다", "마십니다"], 1, "Di department store → membeli sepatu (삽니다)."],
[1, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "저는 언니가 ( ). 언니는 대학생입니다.", ["없습니다", "작습니다", "있습니다", "바쁩니다"], 2, "Kalimat kedua membicarakan kakak → berarti punya kakak: 언니가 있습니다."],
[1, "R", "다음을 읽고 맞지 않는 것을 고르십시오.", "[수영장 이용 안내]\n· 이용 시간: 오전 6시~오후 10시\n· 쉬는 날: 매주 월요일\n· 수영 모자를 꼭 쓰십시오.", ["월요일에는 수영장에 갈 수 없습니다.", "밤 10시까지 이용할 수 있습니다.", "수영 모자를 써야 합니다.", "수영장은 오전 7시에 문을 엽니다."], 3, "Kolam buka pukul 6 pagi (오전 6시), bukan pukul 7."],
[1, "R", "다음을 읽고 맞지 않는 것을 고르십시오.", "[생일 파티에 초대합니다]\n· 언제: 6월 3일(금) 저녁 7시\n· 어디: 우리 집 (한국아파트 101호)\n· 선물은 필요 없어요!", ["파티는 금요일에 합니다.", "선물을 꼭 가져가야 합니다.", "파티는 저녁에 시작합니다.", "파티는 집에서 합니다."], 1, "선물은 필요 없어요 = hadiah tidak perlu, jadi pilihan 2 salah."],
[1, "R", "다음의 내용과 같은 것을 고르십시오.", "저는 오늘 친구와 같이 영화관에 갔습니다. 영화가 아주 재미있었습니다. 영화를 본 후에 같이 저녁을 먹었습니다.", ["저는 혼자 영화를 봤습니다.", "영화가 재미없었습니다.", "저는 영화를 보기 전에 저녁을 먹었습니다.", "저는 친구와 저녁을 먹었습니다."], 3, "영화를 본 후에 같이 저녁을 먹었습니다 = setelah menonton, makan malam bersama teman."],
[1, "R", "다음의 내용과 같은 것을 고르십시오.", "우리 회사는 집에서 가깝습니다. 그래서 저는 매일 걸어서 회사에 갑니다. 십 분쯤 걸립니다.", ["회사는 집에서 멉니다.", "저는 버스를 타고 회사에 갑니다.", "회사까지 걸어서 십 분쯤 걸립니다.", "저는 가끔 회사에 갑니다."], 2, "걸어서 (berjalan kaki), 십 분쯤 걸립니다 (makan waktu sekitar 10 menit)."],
[1, "R", "다음의 내용과 같은 것을 고르십시오.", "저는 주말에 보통 집에서 쉽니다. 그런데 이번 주말에는 친구 결혼식이 있어서 부산에 갑니다.", ["저는 주말마다 부산에 갑니다.", "이번 주말에 친구가 결혼합니다.", "저는 이번 주말에 집에서 쉽니다.", "친구가 저를 보러 옵니다."], 1, "친구 결혼식이 있어서 = karena ada pernikahan teman → teman menikah akhir pekan ini."],
[1, "R", "다음을 읽고 중심 생각을 고르십시오.", "저는 아침마다 운동을 합니다. 운동을 하면 하루 종일 기분이 좋고 힘이 납니다. 친구들도 아침에 운동을 하면 좋겠습니다.", ["저는 운동을 싫어합니다.", "아침 운동은 힘듭니다.", "친구들과 같이 운동하고 싶습니다.", "아침에 운동하는 것이 좋습니다."], 3, "Penulis merasa senang dan bertenaga karena olahraga pagi → olahraga pagi itu baik."],
[1, "R", "다음을 읽고 중심 생각을 고르십시오.", "한국어를 배울 때 드라마를 보면 도움이 됩니다. 자연스러운 표현을 많이 들을 수 있습니다. 저는 앞으로도 드라마를 보면서 공부할 겁니다.", ["드라마는 재미없습니다.", "드라마로 한국어를 공부하면 좋습니다.", "한국어는 어렵습니다.", "드라마를 많이 보면 안 됩니다."], 1, "도움이 됩니다 (membantu) → belajar lewat drama itu baik."],
[1, "R", "다음을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 그래서 오늘 우산을 샀습니다.\n(나) 아침에 갑자기 비가 왔습니다.\n(다) 그런데 저는 우산이 없었습니다.\n(라) 이제 비가 와도 괜찮습니다.", ["다-가-나-라", "나-다-가-라", "가-나-다-라", "나-가-라-다"], 1, "Mulai dari kejadian (나), masalah (다, 그런데), solusi (가, 그래서), hasil (라)."],
[1, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "저는 지난달에 이사를 했습니다. 새집은 회사에서 가깝고 조용합니다. 그런데 집 근처에 ( ) 없어서 장을 보러 멀리 가야 합니다.", ["시장이", "회사가", "방이", "친구가"], 0, "장을 보다 (belanja kebutuhan dapur) → tidak ada pasar (시장) di dekat rumah."],
[1, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "오늘은 어머니 생신입니다. 그래서 저는 아침 일찍 일어나서 미역국을 ( ). 어머니가 아주 좋아하셨습니다.", ["먹었습니다", "만들었습니다", "샀습니다", "팔았습니다"], 1, "Bangun pagi-pagi untuk ulang tahun ibu → membuat sup rumput laut (미역국을 만들었습니다)."],
[1, "R", "다음의 내용과 같은 것을 고르십시오.", "[도서관 안내]\n책은 한 사람이 다섯 권까지 빌릴 수 있습니다. 빌린 책은 2주 안에 돌려주십시오. 도서관 안에서는 음식을 먹으면 안 됩니다.", ["책을 열 권 빌릴 수 있습니다.", "책을 한 달 동안 빌릴 수 있습니다.", "도서관에서 음식을 먹을 수 있습니다.", "책은 2주 안에 돌려줘야 합니다."], 3, "빌린 책은 2주 안에 돌려주십시오 = kembalikan dalam 2 minggu."],
[1, "R", "왜 이 글을 썼는지 고르십시오.", "민지 씨, 오늘 수업에 못 가요. 감기에 걸려서 열이 많이 나요. 미안하지만 오늘 숙제가 뭐예요? 문자로 알려 주세요.", ["숙제를 물어보려고", "약속을 바꾸려고", "병원을 소개하려고", "수업을 같이 들으려고"], 0, "오늘 숙제가 뭐예요? 알려 주세요 → tujuan: menanyakan PR."],
// ---- Fase C · TOPIK 2 (tambahan) ----
[2, "L", "다음을 듣고 이어지는 말을 고르십시오.", "여자: 이번 주말에 같이 등산 갈래요?", ["네, 좋아요. 몇 시에 만날까요?", "아니요, 산이 높아요.", "네, 등산을 했어요.", "아니요, 주말이에요."], 0, "Ajakan (-ㄹ래요?) → menerima dan menanyakan waktu: 몇 시에 만날까요?"],
[2, "L", "다음을 듣고 이어지는 말을 고르십시오.", "남자: 실례지만, 지하철역이 어디에 있어요?", ["지하철을 타세요.", "저도 지하철역에 있어요.", "이 길로 쭉 가면 오른쪽에 있어요.", "지하철이 빨라요."], 2, "Menanyakan lokasi (어디에 있어요?) → jawab arah: 쭉 가면 오른쪽에 있어요."],
[2, "L", "다음을 듣고 이어지는 말을 고르십시오.", "여자: 내일 회의가 몇 시예요?", ["회의실에서 해요.", "오후 두 시예요.", "회의가 길어요.", "부장님이 하세요."], 1, "몇 시 (jam berapa) → jawab waktu: 오후 두 시예요."],
[2, "L", "다음을 듣고 이어지는 말을 고르십시오.", "남자: 이 서류를 오늘까지 보내 주실 수 있어요?", ["네, 서류가 많아요.", "아니요, 서류가 없어요.", "네, 퇴근 전까지 보내 드릴게요.", "서류를 받았어요."], 2, "Permintaan (-아/어 주실 수 있어요?) → menyanggupi: 보내 드릴게요."],
[2, "L", "여기는 어디입니까?", "여자: 이 소포를 인도네시아로 보내고 싶어요.\n남자: 저울 위에 올려 주세요. 비행기로 보내실 거예요?", ["우체국", "백화점", "공항", "여행사"], 0, "소포를 보내다 (mengirim paket), 저울 (timbangan) → kantor pos (우체국)."],
[2, "L", "여기는 어디입니까?", "남자: 손님, 어떻게 해 드릴까요?\n여자: 앞머리는 조금만 자르고 뒷머리는 짧게 해 주세요.", ["옷 가게", "미용실", "사진관", "세탁소"], 1, "앞머리/뒷머리를 자르다 (memotong rambut) → salon (미용실)."],
[2, "L", "여기는 어디입니까?", "여자: 이 영화 몇 시에 시작해요?\n남자: 7시 반이요. 표는 저쪽 기계에서도 살 수 있어요.", ["서점", "기차역", "박물관", "극장"], 3, "영화 (film), 표 (tiket) → bioskop (극장)."],
[2, "L", "무엇에 대해 말하고 있습니까?", "남자: 저는 쉬는 날에 사진을 찍으러 다녀요.\n여자: 그래요? 저는 그림 그리는 걸 좋아해요.", ["취미", "약속", "여행", "날짜"], 0, "Kegiatan di hari libur: memotret, menggambar → hobi (취미)."],
[2, "L", "무엇에 대해 말하고 있습니까?", "여자: 이번 방학에 뭐 할 거예요?\n남자: 제주도에 가려고 해요. 비행기 표도 벌써 샀어요.", ["비행기 시간", "제주도 날씨", "방학 계획", "표 가격"], 2, "뭐 할 거예요? / -(으)려고 해요 → rencana liburan (방학 계획)."],
[2, "L", "남자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "여자: 민수 씨, 프린터가 고장 났어요.\n남자: 그래요? 제가 서비스 센터에 전화해 볼게요.\n여자: 고마워요. 저는 회의 자료를 먼저 준비할게요.", ["회의 자료를 준비한다.", "서비스 센터에 전화한다.", "프린터를 산다.", "회의에 간다."], 1, "남자: 제가 서비스 센터에 전화해 볼게요 → pria akan menelepon pusat servis. Yang menyiapkan materi adalah wanita."],
[2, "L", "여자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "남자: 요즘 책을 사지 않고 도서관에서 빌려 읽어요.\n여자: 저는 좋은 책은 사서 읽는 게 좋다고 생각해요. 다시 읽고 싶을 때 언제든지 읽을 수 있잖아요.", ["도서관을 자주 이용해야 한다.", "책은 빌려 읽는 것이 좋다.", "책을 많이 읽어야 한다.", "좋은 책은 사서 읽는 것이 좋다."], 3, "Opini wanita ditandai '-는 게 좋다고 생각해요': buku bagus sebaiknya dibeli."],
[2, "L", "들은 내용과 같은 것을 고르십시오.", "남자: 안내 말씀 드리겠습니다. 오늘 한국백화점은 개점 10주년을 맞아 모든 옷을 30% 할인합니다. 할인 행사는 이번 주 일요일까지입니다. 많은 이용 바랍니다.", ["할인 행사는 오늘만 합니다.", "옷을 30% 싸게 살 수 있습니다.", "백화점이 오늘 처음 문을 열었습니다.", "신발만 할인합니다."], 1, "모든 옷을 30% 할인합니다 = semua pakaian diskon 30%. Diskon sampai hari Minggu."],
[2, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 저 다음 달에 회사를 그만둬요.\n남자: 정말요? 왜요?\n여자: 대학원에서 공부를 더 하고 싶어서요. 입학시험도 벌써 봤어요.", ["여자는 대학원 시험을 봤다.", "여자는 다른 회사에 간다.", "남자는 회사를 그만둔다.", "여자는 이번 달에 회사를 그만둔다."], 0, "입학시험도 벌써 봤어요 = sudah ikut ujian masuk (pascasarjana)."],
[2, "L", "여자가 전화한 이유로 맞는 것을 고르십시오.", "여자: 여보세요, 한국식당이죠? 오늘 저녁 7시에 네 명 예약했는데요, 두 명이 더 갈 수 있을까요?\n남자: 네, 가능합니다. 여섯 분으로 바꿔 드릴게요.", ["예약을 취소하려고", "예약 인원을 바꾸려고", "식당 위치를 물어보려고", "예약 시간을 바꾸려고"], 1, "4명 → 6명: mengubah jumlah orang (인원) dalam reservasi."],
[2, "R", "무엇에 대한 글인지 고르십시오.", "[신선한 우유]\n매일 아침 농장에서 바로 집 앞까지!", ["우유 배달", "농장 체험", "아침 운동", "집 청소"], 0, "Susu segar dari peternakan langsung ke depan rumah → layanan antar susu."],
[2, "R", "무엇에 대한 글인지 고르십시오.", "아프기 전에 오세요.\n6개월에 한 번, 이를 검사하세요.", ["음식 조절", "운동 방법", "치아 건강", "약 사용"], 2, "이를 검사하다 (memeriksa gigi) → kesehatan gigi (치아 건강)."],
[2, "R", "무엇에 대한 글인지 고르십시오.", "버스 안에서는 큰 소리로 전화하지 마세요.\n다른 사람을 생각해 주세요.", ["교통 안전", "공공 예절", "환경 보호", "건강 관리"], 1, "Jangan menelepon keras di bus, pikirkan orang lain → etika di tempat umum (공공 예절)."],
[2, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "비가 많이 ( ) 축구 경기가 취소되었습니다.", ["와서", "오면", "오지만", "오고"], 0, "-아/어서 menyatakan sebab: karena hujan deras, pertandingan dibatalkan."],
[2, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "한국어를 ( ) 매일 연습해야 합니다.", ["잘하려면", "잘하니까", "잘하지만", "잘해서"], 0, "-(으)려면 = kalau ingin … (syarat untuk mencapai tujuan)."],
[2, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "내일은 시험이 있어서 친구를 만날 ( ).", ["줄 알아요", "적이 있어요", "것 같아요", "수 없어요"], 3, "-(으)ㄹ 수 없다 = tidak bisa. Ada ujian → tidak bisa bertemu teman."],
[2, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "저는 한국 음식을 만들 ( ) 있습니다. 불고기와 잡채를 잘 만듭니다.", ["줄", "적", "수", "때"], 2, "-(으)ㄹ 수 있다 = bisa. (-(으)ㄹ 줄 알다 memakai 알다, bukan 있다.)"],
[2, "R", "다음 내용과 같은 것을 고르십시오.", "[대학생이 주말에 하는 일]\n1위 아르바이트 (35%)\n2위 친구 만나기 (25%)\n3위 운동 (20%)\n4위 공부 (15%)", ["공부하는 학생이 가장 많다.", "운동보다 친구를 만나는 학생이 더 많다.", "아르바이트하는 학생은 25%이다.", "운동하는 학생이 가장 적다."], 1, "Bertemu teman 25% > olahraga 20%. Yang terbanyak kerja paruh waktu (35%), yang tersedikit belajar (15%)."],
[2, "R", "다음을 읽고 맞지 않는 것을 고르십시오.", "[한국어 교실 수강생 모집]\n· 기간: 3월 4일~5월 27일 (매주 화, 목)\n· 시간: 저녁 7시~9시\n· 수강료: 무료 (교재비 1만 원)\n· 신청: 구청 홈페이지", ["일주일에 두 번 수업합니다.", "수업은 저녁에 있습니다.", "교재는 돈을 내고 사야 합니다.", "수강료가 1만 원입니다."], 3, "수강료 (biaya kursus) gratis; 1만 원 adalah biaya buku (교재비)."],
[2, "R", "다음의 내용과 같은 것을 고르십시오.", "저는 어렸을 때 그림 그리기를 좋아했습니다. 그래서 대학교에서 미술을 전공했습니다. 지금은 아이들에게 그림을 가르치고 있습니다.", ["저는 대학교에서 미술을 공부했습니다.", "저는 지금 미술을 배웁니다.", "저는 어렸을 때 그림을 싫어했습니다.", "저는 대학생입니다."], 0, "미술을 전공했습니다 = mengambil jurusan seni rupa. Sekarang dia mengajar, bukan belajar."],
[2, "R", "다음의 내용과 같은 것을 고르십시오.", "우리 동네에 작은 빵집이 새로 생겼습니다. 이 빵집은 아침 7시에 문을 엽니다. 그래서 출근하는 사람들이 많이 이용합니다. 저도 가끔 여기에서 아침을 삽니다.", ["빵집은 오래되었습니다.", "저는 매일 빵집에 갑니다.", "빵집은 아침 일찍 문을 엽니다.", "출근하는 사람들은 빵집을 이용하지 않습니다."], 2, "아침 7시에 문을 엽니다 = buka pagi-pagi. 새로 생겼다 = baru dibuka; 가끔 = kadang-kadang."],
[2, "R", "다음을 읽고 중심 생각을 고르십시오.", "물건을 살 때 꼭 필요한지 먼저 생각해 봐야 합니다. 싸다고 해서 필요 없는 물건까지 사면 돈을 낭비하게 됩니다.", ["싼 물건을 사야 합니다.", "필요한 물건만 사는 것이 좋습니다.", "물건을 많이 사면 좋습니다.", "돈을 많이 모아야 합니다."], 1, "꼭 필요한지 먼저 생각해 봐야 합니다 → belilah yang benar-benar perlu."],
[2, "R", "다음을 읽고 중심 생각을 고르십시오.", "처음 만난 사람에게 웃으면서 인사하면 좋은 인상을 줄 수 있습니다. 밝은 인사 한마디가 좋은 관계를 만드는 첫걸음입니다.", ["인사는 짧게 해야 합니다.", "처음 만난 사람과는 이야기하지 않습니다.", "밝게 인사하면 좋은 관계를 만들 수 있습니다.", "웃는 것은 어렵습니다."], 2, "좋은 관계를 만드는 첫걸음 = langkah pertama membangun hubungan baik."],
[2, "R", "다음을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 그 후에 매일 아침 30분씩 걷기 시작했다.\n(나) 작년에 건강 검진을 받았는데 결과가 좋지 않았다.\n(다) 이제는 몸이 가볍고 잠도 잘 잔다.\n(라) 의사 선생님이 운동을 하라고 하셨다.", ["나-가-라-다", "라-나-가-다", "가-나-라-다", "나-라-가-다"], 3, "Kejadian awal (나) → saran dokter (라) → mulai berjalan (가, 그 후에) → hasil (다, 이제는)."],
[2, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "저는 매일 일기를 씁니다. 일기를 쓰면 하루를 ( ) 수 있습니다. 그리고 한국어 쓰기 실력도 늘었습니다.", ["돌아볼", "잊어버릴", "시작할", "싫어할"], 0, "하루를 돌아보다 = merenungkan kembali hari yang sudah lewat."],
[2, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "요즘 혼자 사는 사람이 많아졌습니다. 그래서 편의점에서 ( ) 음식을 많이 팝니다.", ["여러 사람이 같이 먹는", "한 사람이 먹기 좋은", "만들기 어려운", "아주 비싼"], 1, "Banyak yang tinggal sendiri → minimarket menjual makanan porsi satu orang."],
[2, "R", "왜 이 글을 썼는지 고르십시오.", "김 선생님께\n안녕하세요? 저는 3급 반 학생 마리아입니다. 다음 주 월요일에 고향에서 부모님이 오셔서 공항에 가야 합니다. 그래서 수업에 못 갈 것 같습니다. 죄송합니다.", ["부모님을 소개하려고", "결석을 미리 알리려고", "공항 가는 길을 물어보려고", "숙제를 내려고"], 1, "수업에 못 갈 것 같습니다 → memberi tahu lebih dulu bahwa akan absen (결석)."],
[2, "R", "다음을 읽고 내용과 같은 것을 고르십시오.", "[문자]\n지훈 씨, 오늘 동아리 모임 장소가 바뀌었어요. 학생회관 3층이 아니라 도서관 1층 세미나실에서 해요. 시간은 그대로 6시예요.", ["모임 시간이 바뀌었습니다.", "모임은 학생회관에서 합니다.", "모임은 도서관에서 합니다.", "모임은 3층에서 합니다."], 2, "A이/가 아니라 B = bukan A melainkan B → di perpustakaan lantai 1. Waktu tetap (그대로) jam 6."],
[2, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "어제 산 운동화가 조금 작았습니다. ( ) 오늘 가게에 가서 큰 것으로 바꿨습니다.", ["그런데", "그러나", "그러면", "그래서"], 3, "Sebab (sepatu kekecilan) → akibat (ditukar): 그래서."],
[2, "R", "다음의 내용과 같은 것을 고르십시오.", "저희 아파트에서는 매주 수요일에 재활용 쓰레기를 버립니다. 종이, 플라스틱, 병을 나누어서 버려야 합니다. 다른 날에 버리면 안 됩니다.", ["재활용 쓰레기는 아무 때나 버릴 수 있습니다.", "수요일에 재활용 쓰레기를 버립니다.", "종이와 병을 같이 버립니다.", "재활용 쓰레기는 매일 버립니다."], 1, "매주 수요일 = setiap Rabu. 나누어서 버리다 = dibuang terpisah."],
[2, "R", "다음 글의 주제로 가장 알맞은 것을 고르십시오.", "한국에서는 이사를 하면 이웃에게 떡을 나누어 주는 문화가 있습니다. 새로 온 사람이 인사를 하면서 떡을 주면 이웃과 빨리 친해질 수 있습니다.", ["떡을 만드는 방법", "이사할 때의 한국 문화", "이웃과 싸우는 이유", "이사 비용"], 1, "Membagikan tteok kepada tetangga saat pindah rumah → budaya Korea saat pindahan."],
[2, "R", "다음을 읽고 맞는 것을 고르십시오.", "[한국미술관 관람 안내]\n· 화~일 오전 10시~오후 6시 (월요일 휴관)\n· 입장료: 어른 5,000원, 어린이 무료\n· 사진 촬영 가능 (플래시 금지)", ["월요일에도 관람할 수 있습니다.", "어린이는 돈을 내지 않습니다.", "사진을 찍을 수 없습니다.", "미술관은 저녁 8시에 닫습니다."], 1, "어린이 무료 = anak-anak gratis. 휴관 = tutup; foto boleh tanpa flash."],
[2, "R", "다음 글에서 '저'가 기분이 좋은 이유를 고르십시오.", "오늘 회사에서 처음으로 한국어로 발표를 했습니다. 많이 떨렸지만 실수하지 않고 끝까지 잘했습니다. 부장님도 칭찬해 주셨습니다.", ["발표를 잘해서", "회사에 처음 출근해서", "부장님이 선물을 줘서", "발표를 안 해서"], 0, "실수하지 않고 끝까지 잘했습니다 + dipuji atasan → senang karena presentasinya berhasil."],
[2, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "요즘은 휴대 전화로 많은 일을 할 수 있습니다. 은행에 가지 않아도 돈을 ( ) 수 있고, 표도 살 수 있습니다.", ["보낼", "찾을", "만들", "잃어버릴"], 0, "Tanpa ke bank bisa mengirim uang (돈을 보내다) lewat ponsel."],
];
