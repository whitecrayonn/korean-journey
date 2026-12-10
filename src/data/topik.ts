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
// ---- Fase C · TOPIK 3 (tambahan) ----
[3, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "여자: 이 노트북 수리하는 데 얼마나 걸릴까요?", ["수리비는 5만 원이에요.", "부품이 있으면 내일까지 될 거예요.", "노트북이 고장 났어요.", "이 노트북은 새 거예요."], 1, "얼마나 걸릴까요? menanyakan lama waktu → jawab perkiraan waktu: 내일까지 될 거예요."],
[3, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "남자: 발표 자료를 메일로 보냈는데 확인하셨어요?", ["아직 못 봤는데 지금 바로 확인할게요.", "발표는 다음 주에 해요.", "메일 주소를 몰라요.", "자료를 만들어야 해요."], 0, "Ditanya sudah cek atau belum → 아직 못 봤는데 지금 확인할게요 (belum sempat, akan segera dicek)."],
[3, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "여자: 요즘 회사 일이 많아서 주말에도 출근해요.", ["주말에 회사에 안 가요.", "주말에 같이 놀러 가요.", "많이 피곤하겠네요. 건강 잘 챙기세요.", "회사가 가까워서 좋겠네요."], 2, "Mendengar orang yang lembur → tanggapi dengan empati: -겠네요 (pasti …) dan saran menjaga kesehatan."],
[3, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "남자: 지난번에 추천해 준 식당에 가 봤는데 정말 맛있더라고요.", ["그 식당은 문을 닫았어요.", "아직 못 가 봤어요.", "저는 그 식당을 몰라요.", "그래요? 마음에 들었다니 다행이에요."], 3, "-더라고요 = menceritakan pengalaman. Orang yang merekomendasikan menjawab: 마음에 들었다니 다행이에요."],
[3, "L", "여자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "남자: 회의실 예약했어요?\n여자: 아니요, 아직요. 3시에 쓸 수 있는지 볼게요.\n남자: 그럼 예약하고 참석자들에게도 알려 주세요.", ["참석자들에게 연락한다.", "회의실 예약 상황을 확인한다.", "회의를 시작한다.", "회의 자료를 복사한다."], 1, "Langkah pertama wanita: 3시에 쓸 수 있는지 볼게요 → mengecek ketersediaan ruang rapat. Memberi tahu peserta dilakukan sesudahnya."],
[3, "L", "여자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "여자: 택배 왔는데 상자가 찢어져 있어요.\n남자: 안에 있는 물건은 괜찮아요?\n여자: 잘 모르겠어요. 일단 사진부터 찍어 둘게요.", ["상자를 버린다.", "물건을 교환한다.", "상자 사진을 찍는다.", "택배 회사에 간다."], 2, "일단 사진부터 찍어 둘게요 = untuk sementara akan memotret dulu."],
[3, "L", "여자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "남자: 이번 행사 포스터 디자인은 다 됐어요?\n여자: 거의 다 했어요. 날짜만 고치면 돼요.\n남자: 그럼 고치고 나서 저한테 보내 주세요.", ["포스터를 인쇄한다.", "행사에 참가한다.", "남자에게 전화한다.", "포스터의 날짜를 고친다."], 3, "날짜만 고치면 돼요 + 고치고 나서 보내 주세요 → yang pertama: membetulkan tanggal."],
[3, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 승객 여러분께 안내 말씀 드립니다. 지금 서울역으로 가는 열차가 선로 점검으로 약 20분 늦게 출발할 예정입니다. 승객 여러분께서는 대합실에서 잠시 기다려 주시기 바랍니다.", ["열차가 20분 일찍 출발한다.", "열차 출발이 늦어진다.", "열차 운행이 취소되었다.", "승객들은 열차 안에서 기다린다."], 1, "20분 늦게 출발할 예정 = berangkat terlambat 20 menit. Penumpang menunggu di ruang tunggu (대합실)."],
[3, "L", "들은 내용과 같은 것을 고르십시오.", "남자: 요즘 회사 근처 카페에서 점심을 먹는 직장인이 늘고 있습니다. 샌드위치나 샐러드로 간단하게 먹고 남은 시간에 쉬거나 운동을 하려는 사람이 많아졌기 때문입니다.", ["카페에서 점심을 먹는 직장인이 많아졌다.", "직장인들이 점심을 먹지 않는다.", "점심시간이 길어졌다.", "카페 음식 가격이 올랐다."], 0, "-이/가 늘고 있다 = semakin bertambah. Alasannya: ingin memakai sisa waktu untuk istirahat/olahraga."],
[3, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 이번 사진 공모전에 작품을 내고 싶은데 언제까지 내야 돼요?\n남자: 이번 달 말까지 홈페이지에 올리시면 돼요. 한 사람이 세 작품까지 낼 수 있어요.\n여자: 주제는 자유예요?\n남자: 아니요, 올해 주제는 '우리 동네'예요.", ["공모전 주제는 자유롭게 정할 수 있다.", "작품은 우편으로 보내야 한다.", "한 사람이 작품을 세 개까지 낼 수 있다.", "공모전은 다음 달 말에 끝난다."], 2, "세 작품까지 낼 수 있어요 = maksimal tiga karya. Tema sudah ditentukan ('우리 동네'), diunggah lewat situs web."],
[3, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 아이한테 스마트폰을 사 주려고 하는데 어떻게 생각해요?\n남자: 아직 초등학생인데 너무 이른 것 같아요. 꼭 필요하면 사용 시간을 정해 놓고 쓰게 하는 게 좋겠어요.", ["아이에게 스마트폰을 빨리 사 줘야 한다.", "스마트폰은 공부에 도움이 된다.", "아이의 스마트폰 사용은 조절이 필요하다.", "초등학생은 스마트폰을 잘 쓴다."], 2, "사용 시간을 정해 놓고 쓰게 하는 게 좋겠어요 → penggunaan ponsel anak perlu dibatasi."],
[3, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "남자: 저는 여행 가기 전에 계획을 꼼꼼하게 세우는 편이에요.\n여자: 저는 그냥 가서 마음 가는 대로 다니는 게 더 재미있던데요.\n남자: 그래도 미리 알아보고 가야 시간도 아끼고 실수도 줄일 수 있어요.", ["여행은 마음 가는 대로 해야 한다.", "여행 전에 미리 계획을 세우는 것이 좋다.", "여행지에서 시간을 많이 써야 한다.", "여행은 혼자 가는 것이 좋다."], 1, "-아/어야 … 수 있어요: harus mencari info dulu agar hemat waktu → rencanakan sebelum berangkat."],
[3, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 회사에서 운동 동아리를 만든다고 하는데 들어갈 거예요?\n남자: 네, 들어가려고요. 같이 운동하면 혼자 할 때보다 꾸준히 할 수 있거든요. 동료들과도 더 친해질 수 있고요.", ["운동은 혼자 하는 것이 좋다.", "동아리 활동은 시간이 많이 든다.", "운동 동아리는 회사에 필요 없다.", "함께 운동하면 꾸준히 할 수 있어서 좋다."], 3, "-거든요 memberi alasan: berolahraga bersama membuat lebih konsisten (꾸준히)."],
[3, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 요즘 일회용 컵 사용을 줄이자는 캠페인이 많네요.\n남자: 네, 그런데 캠페인만으로는 부족하다고 생각해요. 컵 보증금 제도처럼 사람들이 자연스럽게 참여할 수 있는 제도가 함께 있어야 효과가 있을 거예요.", ["캠페인은 효과가 전혀 없다.", "일회용 컵을 계속 사용해야 한다.", "캠페인과 함께 제도가 필요하다.", "보증금 제도를 없애야 한다."], 2, "-만으로는 부족하다 (tidak cukup hanya dengan …) + 제도가 함께 있어야 → kampanye perlu didukung sistem."],
[3, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 이번에 신입 사원 연수 프로그램을 새로 만드셨다고요?\n남자: 네, 지금까지는 강의만 들었는데 이번에는 선배 사원과 함께 실제 업무를 해 보는 시간을 넣었습니다. 신입 사원들의 반응도 아주 좋습니다.", ["연수 프로그램은 강의로만 이루어진다.", "신입 사원들이 새 프로그램을 좋아한다.", "선배 사원들은 연수에 참여하지 않는다.", "이번에 연수 프로그램을 없앴다."], 1, "반응도 아주 좋습니다 = tanggapannya sangat baik. Kini ada praktik kerja bersama senior, bukan hanya kuliah."],
[3, "L", "남자가 전화한 이유로 알맞은 것을 고르십시오.", "남자: 김 대리님, 내일 거래처 미팅 말인데요. 거래처에서 장소를 저희 회사로 바꾸자고 연락이 왔어요. 시간은 그대로 10시입니다.\n여자: 알겠습니다. 그럼 회의실을 준비해 둘게요.", ["미팅 시간을 바꾸려고", "미팅을 취소하려고", "거래처 위치를 물어보려고", "미팅 장소가 바뀐 것을 알리려고"], 3, "장소를 저희 회사로 바꾸자고 연락이 왔어요 → memberi tahu lokasi rapat berubah. Waktu tetap (그대로)."],
[3, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "어제 밤늦게까지 드라마를 ( ) 오늘 아침에 늦게 일어났다.", ["보는 바람에", "보도록", "보려고", "보더라도"], 0, "-는 바람에 = gara-gara (sebab yang berakibat buruk)."],
[3, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "비가 올지도 ( ) 우산을 챙겨 가세요.", ["모르니까", "몰라서", "모르지만", "모르고"], 0, "Kalimat perintah (-세요) memakai -(으)니까 untuk alasan. -아/어서 tidak bisa diikuti perintah/ajakan."],
[3, "R", "밑줄 친 부분과 의미가 비슷한 것을 고르십시오.", "이번 주말에는 집에서 [쉴 생각이다].", ["쉰 적이 있다", "쉴 수밖에 없다", "쉬려고 한다", "쉬는 척했다"], 2, "-(으)ㄹ 생각이다 ≈ -(으)려고 하다 (berniat/berencana)."],
[3, "R", "밑줄 친 부분과 의미가 비슷한 것을 고르십시오.", "회의가 [끝나자마자] 연락 드리겠습니다.", ["끝나더니", "끝나는 대로", "끝나도록", "끝나느라고"], 1, "-자마자 ≈ -는 대로 (begitu … langsung). -는 대로 dipakai untuk rencana/janji ke depan."],
[3, "R", "무엇에 대한 글인지 고르십시오.", "넘어지지 않게 손잡이를 꼭 잡으세요.\n문이 닫힐 때 무리하게 타지 마세요.", ["지하철 안전", "공원 이용", "도서관 예절", "식당 안내"], 0, "손잡이 (pegangan), 문이 닫힐 때 타지 마세요 → keselamatan naik kereta bawah tanah."],
[3, "R", "무엇에 대한 글인지 고르십시오.", "하루 10분, 당신의 목소리가 아이의 꿈을 키웁니다.\n책 읽어 주기 자원봉사자를 찾습니다.", ["도서 판매", "봉사자 모집", "아이 돌봄", "어학 교육"], 1, "자원봉사자를 찾습니다 = mencari relawan → rekrutmen relawan."],
[3, "R", "무엇에 대한 글인지 고르십시오.", "작은 화면, 큰 감동!\n언제 어디서나 선명하게.\n배터리 걱정 없이 하루 종일", ["냉장고", "자동차", "운동화", "태블릿 PC"], 3, "화면 (layar), 배터리 (baterai), bisa dibawa ke mana saja → perangkat seperti tablet."],
[3, "R", "다음 내용과 같은 것을 고르십시오.", "[직장인이 이직을 원하는 이유]\n· 낮은 연봉 42%\n· 많은 업무량 27%\n· 인간관계 18%\n· 기타 13%", ["인간관계 때문에 이직하려는 사람이 가장 많다.", "업무량보다 연봉 때문에 이직하려는 사람이 더 많다.", "이직 이유 중 업무량이 가장 적다.", "연봉 때문에 이직하려는 사람은 27%이다."], 1, "Gaji rendah 42% > beban kerja 27%. Alasan terbanyak = gaji."],
[3, "R", "다음 내용과 같은 것을 고르십시오.", "[한빛시 자전거 무료 대여]\n· 대여 장소: 시청 앞 광장\n· 이용 시간: 오전 9시~오후 6시 (최대 2시간)\n· 신분증을 꼭 가져오세요.\n· 비가 오는 날에는 운영하지 않습니다.", ["자전거를 하루 종일 빌릴 수 있다.", "비가 와도 자전거를 빌릴 수 있다.", "자전거를 빌릴 때 신분증이 필요하다.", "자전거를 빌리려면 돈을 내야 한다."], 2, "신분증을 꼭 가져오세요 = wajib membawa kartu identitas. Maksimal 2 jam, gratis, tidak beroperasi saat hujan."],
[3, "R", "다음 글의 내용과 같은 것을 고르십시오.", "한국어능력시험을 보는 외국인이 해마다 늘고 있다. 특히 한국 기업에 취업하려는 사람들의 응시가 크게 증가했다. 이에 따라 시험 횟수도 점차 늘어나고 있다.", ["취업을 위해 시험을 보는 사람이 많아졌다.", "시험을 보는 사람이 줄고 있다.", "시험 횟수가 줄어들었다.", "한국 기업은 시험 점수를 보지 않는다."], 0, "취업하려는 사람들의 응시가 크게 증가했다 = peserta yang ingin bekerja di perusahaan Korea meningkat tajam."],
[3, "R", "다음 글의 내용과 같은 것을 고르십시오.", "지난 주말 한빛시에서 '세계 음식 축제'가 열렸다. 20개 나라의 음식을 맛볼 수 있었던 이번 축제에는 이틀 동안 5만 명이 찾았다. 시는 내년부터 축제 기간을 일주일로 늘릴 계획이다.", ["축제는 일주일 동안 열렸다.", "축제에 이틀 동안 5만 명이 방문했다.", "올해 처음으로 축제 기간이 늘었다.", "20명의 요리사가 참가했다."], 1, "이틀 동안 5만 명이 찾았다 = 50.000 orang datang selama dua hari. Perpanjangan jadi seminggu baru mulai tahun depan."],
[3, "R", "다음을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 하지만 막상 시작해 보니 생각보다 어렵지 않았다.\n(나) 나는 요리를 해 본 적이 없어서 걱정이 많았다.\n(다) 지금은 주말마다 가족들에게 요리를 해 준다.\n(라) 그래서 인터넷 영상을 보면서 쉬운 요리부터 따라 해 보았다.", ["나-가-라-다", "라-나-다-가", "나-라-가-다", "가-나-라-다"], 2, "Khawatir (나) → maka belajar lewat video (라, 그래서) → ternyata tidak sulit (가, 하지만 막상) → sekarang (다)."],
[3, "R", "다음을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 이 때문에 최근에는 계단 이용을 권하는 회사가 늘고 있다.\n(나) 직장인들은 하루 대부분을 앉아서 보낸다.\n(다) 오래 앉아 있으면 허리와 목에 무리가 가기 쉽다.\n(라) 엘리베이터 대신 계단을 이용하면 자연스럽게 운동이 되기 때문이다.", ["다-나-가-라", "나-다-가-라", "나-가-다-라", "가-라-나-다"], 1, "Pernyataan umum (나) → masalah (다) → akibat (가, 이 때문에) → alasan (라, -기 때문이다)."],
[3, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "많은 사람들이 아침을 거르는 것이 다이어트에 도움이 된다고 생각한다. 그러나 아침을 먹지 않으면 점심에 ( ) 오히려 살이 찌기 쉽다.", ["음식을 많이 먹게 되어", "운동을 많이 하게 되어", "잠을 많이 자게 되어", "물을 적게 마시게 되어"], 0, "오히려 살이 찌기 쉽다 (malah mudah gemuk) → karena jadi makan banyak saat makan siang."],
[3, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "여행을 갈 때 짐을 많이 가져가면 이동이 불편하다. 꼭 필요한 물건만 챙기고, 부족한 것은 ( ) 것이 좋다.", ["집에 두고 오는", "여행지에서 사는", "미리 버리는", "친구에게 맡기는"], 1, "Bawa yang perlu saja; yang kurang → beli di tempat tujuan (여행지에서 사다)."],
[3, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "우리 회사는 올해부터 금요일 오후에는 회의를 하지 않기로 했다. ( ) 직원들은 한 주의 업무를 정리할 시간을 갖게 되었다.", ["그런데", "반면에", "그렇지만", "그 덕분에"], 3, "Akibat positif dari kebijakan → 그 덕분에 (berkat itu)."],
[3, "R", "다음 글의 중심 생각을 고르십시오.", "새로운 환경에 적응하는 데는 시간이 필요하다. 처음부터 모든 것을 잘하려고 하면 쉽게 지친다. 작은 목표를 하나씩 이루어 가면서 자신감을 쌓는 것이 중요하다.", ["새로운 환경은 피하는 것이 좋다.", "처음부터 모든 것을 잘해야 한다.", "작은 목표부터 이루며 적응해 나가야 한다.", "자신감이 있으면 목표가 필요 없다."], 2, "Kalimat terakhir (-는 것이 중요하다) = ide utama: capai target kecil satu per satu."],
[3, "R", "다음을 읽고 내용과 같은 것을 고르십시오.", "[이메일]\n제목: 회의 일정 변경 안내\n팀원 여러분, 원래 목요일 오후 2시였던 주간 회의를 금요일 오전 10시로 변경합니다. 장소는 그대로 5층 회의실입니다. 참석이 어려운 분은 오늘까지 알려 주세요.", ["회의는 금요일 오전에 한다.", "회의는 목요일에 한다.", "회의 장소가 바뀌었다.", "회의에 못 오는 사람은 내일까지 알려야 한다."], 0, "금요일 오전 10시로 변경합니다 = dipindah ke Jumat pukul 10 pagi. Tempat tetap; konfirmasi paling lambat hari ini."],
// ---- Fase C · TOPIK 4 (tambahan) ----
[4, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "남자: 이번 프로젝트 마감을 일주일만 미룰 수 있을까요?", ["마감이 언제였죠?", "일정이 빠듯하긴 하지만 팀장님께 한번 말씀드려 볼게요.", "프로젝트가 벌써 끝났어요.", "일주일 동안 휴가예요."], 1, "Permintaan menunda tenggat → tanggapan realistis: -기는 하지만 (memang …, tapi) + akan dicoba dibicarakan."],
[4, "L", "다음을 듣고 이어질 수 있는 말을 고르십시오.", "여자: 신입 사원 교육 자료를 제가 만들어도 될까요?", ["그럼 부탁 좀 할게요. 필요한 자료는 공유 폴더에 있어요.", "교육은 어제 끝났어요.", "신입 사원이 아직 안 왔어요.", "자료를 만들어 주셔서 감사합니다."], 0, "Menawarkan diri (-아/어도 될까요?) → menerima dan memberi info: 부탁 좀 할게요."],
[4, "L", "남자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "여자: 팬 사인회 장소에 의자가 부족할 것 같아요.\n남자: 그래요? 몇 개나 더 필요해요?\n여자: 50개 정도요. 행사 시작 전까지 준비돼야 해요.\n남자: 알겠어요. 바로 대여 업체에 연락해 볼게요.", ["의자를 정리한다.", "사인회를 시작한다.", "대여 업체에 연락한다.", "팬들에게 안내한다."], 2, "바로 대여 업체에 연락해 볼게요 = akan segera menghubungi perusahaan penyewaan."],
[4, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 해외 팬들을 위한 온라인 콘서트를 기획하셨는데요, 반응이 어땠나요?\n남자: 120개 나라에서 동시에 접속했습니다. 실시간 자막을 10개 언어로 제공한 것이 특히 좋은 평가를 받았습니다. 다음에는 팬들이 직접 참여하는 코너도 늘릴 계획입니다.", ["콘서트는 한 나라에서만 볼 수 있었다.", "자막은 한국어로만 제공되었다.", "여러 언어의 실시간 자막이 호평을 받았다.", "팬 참여 코너는 이미 많이 있었다."], 2, "실시간 자막을 10개 언어로 제공한 것이 좋은 평가를 받았습니다 = subtitle langsung 10 bahasa dipuji (호평)."],
[4, "L", "들은 내용과 같은 것을 고르십시오.", "남자: 한빛시가 다음 달부터 밤 10시 이후 운행하는 심야 버스 노선을 3개 늘리기로 했습니다. 늦게 퇴근하는 시민들의 요청이 많았기 때문인데요. 요금은 일반 버스와 같습니다.", ["심야 버스 요금이 더 비싸다.", "심야 버스 노선이 줄어든다.", "심야 버스는 밤 10시 전에 운행한다.", "시민들의 요청으로 심야 버스가 늘어난다."], 3, "노선을 3개 늘리기로 했습니다 + 시민들의 요청이 많았기 때문 → rute bus malam ditambah karena permintaan warga. Tarif sama."],
[4, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 요즘은 회의를 다 화상으로 하니까 편하네요.\n남자: 편하긴 한데 중요한 결정을 할 때는 직접 만나서 이야기하는 게 낫다고 봐요. 화면으로는 상대방의 반응을 정확하게 파악하기 어렵거든요.", ["화상 회의가 가장 효율적이다.", "중요한 결정은 직접 만나서 하는 것이 좋다.", "회의를 자주 하면 안 된다.", "화상 회의 장비가 부족하다."], 1, "-는 게 낫다고 봐요 = menurut saya lebih baik … → keputusan penting sebaiknya tatap muka."],
[4, "L", "남자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "남자: 요즘 아이들이 너무 일찍부터 학원에 다니는 것 같아요.\n여자: 그래도 경쟁이 심하니까 어쩔 수 없잖아요.\n남자: 아이들에게는 공부만큼 마음껏 노는 시간도 필요해요. 놀면서 친구와 어울리는 법도 배우니까요.", ["아이들에게 노는 시간도 필요하다.", "학원 교육은 꼭 필요하다.", "경쟁은 아이들에게 좋다.", "아이들은 공부를 더 해야 한다."], 0, "N만큼 … 필요해요 = sama pentingnya dengan belajar, anak butuh waktu bermain."],
[4, "L", "남자의 태도로 가장 알맞은 것을 고르십시오.", "여자: 우리 팀 신입 사원이 낸 아이디어가 채택됐대요.\n남자: 잘됐네요. 경력이 짧아도 좋은 의견이라면 적극적으로 받아들이는 문화가 우리 회사에 더 자리 잡았으면 좋겠어요.", ["수평적인 문화가 확산되기를 바라고 있다.", "신입 사원의 의견을 무시하고 있다.", "아이디어 채택에 반대하고 있다.", "경력이 중요하다고 강조하고 있다."], 0, "-았/었으면 좋겠어요 = berharap. Pria berharap budaya yang menerima ide siapa pun (수평적 문화) makin mengakar."],
[4, "L", "두 사람이 무엇에 대해 이야기하고 있는지 고르십시오.", "여자: 이번에 회사에서 주 4일 근무를 시범적으로 한대요.\n남자: 저도 들었어요. 그런데 업무량은 그대로라서 하루에 일하는 시간이 길어질 수도 있다던데요.\n여자: 그래도 쉬는 날이 하루 늘어나는 건 좋잖아요.", ["회사의 휴가 규정", "업무량을 줄이는 방법", "새로운 근무 제도", "신입 사원 채용"], 2, "주 4일 근무를 시범적으로 = uji coba empat hari kerja → sistem kerja baru."],
[4, "L", "여자가 하는 일로 알맞은 것을 고르십시오.", "남자: 이번 앨범 작업에서 어떤 역할을 하셨어요?\n여자: 저는 가수가 부를 노래의 가사를 다른 나라 말로 옮기고, 발음이 자연스러운지 녹음할 때 옆에서 확인했어요.", ["작곡을 한다.", "무대를 연출한다.", "앨범 표지를 디자인한다.", "가사를 번역하고 발음을 점검한다."], 3, "가사를 다른 나라 말로 옮기다 = menerjemahkan lirik; 발음이 자연스러운지 확인 = memeriksa pelafalan."],
[4, "L", "여자의 중심 생각으로 가장 알맞은 것을 고르십시오.", "여자: 여러분, 실패를 두려워하지 마십시오. 저도 처음 창업했을 때 두 번이나 실패했습니다. 하지만 그때 무엇이 잘못됐는지 꼼꼼히 기록해 둔 덕분에 세 번째 회사는 성공할 수 있었습니다. 실패는 끝이 아니라 다음 도전을 위한 자료입니다.", ["창업은 위험하니 하지 말아야 한다.", "실패의 경험을 다음 도전에 활용해야 한다.", "기록하는 습관은 필요 없다.", "첫 창업에서 성공해야 한다."], 1, "A이/가 아니라 B: kegagalan bukan akhir, melainkan bahan untuk tantangan berikutnya."],
[4, "L", "들은 내용과 같은 것을 고르십시오.", "여자: 부장님, 다음 주 해외 출장 비행기 표를 예약했는데요, 직항이 없어서 한 번 갈아타셔야 해요.\n남자: 그래요? 갈아타는 시간이 얼마나 돼요?\n여자: 두 시간 정도요. 호텔은 회의 장소 바로 옆으로 잡았습니다.", ["부장님은 직항 비행기를 탄다.", "호텔은 회의 장소와 가깝다.", "비행기를 두 번 갈아타야 한다.", "출장은 이번 주에 간다."], 1, "회의 장소 바로 옆 = tepat di sebelah lokasi rapat. Transit hanya sekali, perjalanan minggu depan."],
[4, "L", "남자가 하는 말의 의도로 알맞은 것을 고르십시오.", "여자: 이번 행사 사회는 제가 보기로 했어요.\n남자: 그래요? 그런데 지난번 행사 때 진행 시간이 많이 늘어져서 불만이 있었잖아요. 이번에는 대본을 미리 꼼꼼하게 준비해 두는 게 좋을 것 같아요.", ["행사 준비를 미리 철저히 하라고 조언하려고", "사회자를 바꾸려고", "행사를 취소하자고 제안하려고", "여자를 칭찬하려고"], 0, "-는 게 좋을 것 같아요 = saran halus: siapkan naskah dengan teliti sebelumnya."],
[4, "L", "들은 내용과 같은 것을 고르십시오.", "남자: 커피 찌꺼기는 대부분 쓰레기로 버려집니다. 그런데 최근 이 찌꺼기를 모아 화분이나 연료로 만드는 기업이 생겨났습니다. 한 회사는 지난해에만 커피 찌꺼기 300톤을 재활용했다고 합니다.", ["커피 찌꺼기는 재활용할 수 없다.", "커피 찌꺼기로 화분을 만들기도 한다.", "한 회사가 커피 찌꺼기 3톤을 재활용했다.", "커피 찌꺼기는 모두 연료로 쓰인다."], 1, "찌꺼기를 모아 화분이나 연료로 만드는 기업 = ampas kopi diolah jadi pot atau bahan bakar. Jumlahnya 300 ton."],
[4, "L", "여자의 태도로 가장 알맞은 것을 고르십시오.", "남자: 정부가 내년부터 대학 등록금을 동결하기로 했습니다. 어떻게 보십니까?\n여자: 학생들의 부담을 줄인다는 점에서는 의미가 있습니다. 다만 대학 재정이 어려워지면 교육의 질이 떨어질 수 있으니 정부의 지원 방안도 함께 마련되어야 합니다.", ["정책에 전적으로 반대하고 있다.", "등록금 인상을 주장하고 있다.", "정책의 의미를 인정하면서 보완을 요구하고 있다.", "대학의 재정 상황을 칭찬하고 있다."], 2, "-다는 점에서는 의미가 있습니다 (mengakui) + 다만 … 마련되어야 합니다 (menuntut pelengkap)."],
[4, "L", "남자가 이어서 할 행동으로 알맞은 것을 고르십시오.", "여자: 민수 씨, 이번 달 매출 보고서 아직이에요?\n남자: 죄송합니다. 지역별 자료가 아직 다 안 들어와서요. 부산 지점 자료만 받으면 바로 정리할 수 있습니다.\n여자: 그럼 부산 지점에 한번 연락해 보세요.", ["보고서를 제출한다.", "부산 지점에 연락한다.", "지역별 매출을 발표한다.", "부산으로 출장을 간다."], 1, "Atasan menyuruh: 부산 지점에 한번 연락해 보세요 → pria akan menghubungi cabang Busan."],
[4, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "평소에 운동을 꾸준히 ( ) 계단을 오르는데도 숨이 찼다.", ["했더라면", "하지 않았더니", "하는 바람에", "하다 보니"], 1, "-았/었더니 = setelah (melakukan/tidak melakukan) …, ternyata hasilnya …: tidak rutin olahraga → naik tangga pun ngos-ngosan."],
[4, "R", "( )에 들어갈 가장 알맞은 것을 고르십시오.", "이 일은 경험이 많은 사람에게 ( ) 실수가 없을 것이다.", ["맡겨야", "맡기더니", "맡기느라고", "맡기다가"], 0, "-아/어야 = hanya jika … (syarat mutlak): harus diserahkan ke orang berpengalaman agar tidak ada kesalahan."],
[4, "R", "밑줄 친 부분과 의미가 비슷한 것을 고르십시오.", "시내에 [나간 김에] 서점에도 들렀다.", ["나가기 위해", "나가는 대신", "나가는 길에", "나가도록"], 2, "-는 김에 ≈ -는 길에 (sekalian, mumpung sedang …)."],
[4, "R", "밑줄 친 부분과 의미가 비슷한 것을 고르십시오.", "약속 시간에 늦지 않으려고 [택시를 탈 수밖에 없었다].", ["택시를 타기로 했다", "택시를 탈 뻔했다", "택시를 타야만 했다", "택시를 탈 리가 없었다"], 2, "-(으)ㄹ 수밖에 없다 ≈ -아/어야만 하다 (tidak ada pilihan lain)."],
[4, "R", "무엇에 대한 글인지 고르십시오.", "한 번의 클릭으로 전 세계 어디든!\n해외 직구, 이제 관세까지 한 번에 계산하세요.", ["해외 쇼핑 서비스", "여행 상품", "통역 서비스", "택배 포장"], 0, "해외 직구 (belanja langsung dari luar negeri), 관세 (bea masuk) → layanan belanja luar negeri."],
[4, "R", "무엇에 대한 글인지 고르십시오.", "잠깐! 당신의 개인 정보, 안전합니까?\n비밀번호는 3개월마다 바꾸세요.", ["건강 관리", "정보 보안", "은행 이용", "통신 요금"], 1, "개인 정보 (data pribadi), 비밀번호 (kata sandi) → keamanan informasi."],
[4, "R", "다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.", "주말 나들이객 '북적'… 고속도로 곳곳 거북이걸음", ["주말에 고속도로가 한산했다.", "주말에 나들이 차량이 많아 고속도로가 막혔다.", "고속도로에서 거북이가 발견되었다.", "주말 나들이가 금지되었다."], 1, "북적 = ramai sesak; 거북이걸음 = jalan pelan seperti kura-kura → jalan tol macet."],
[4, "R", "다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.", "신인 그룹 데뷔 앨범 '돌풍'… 발매 첫 주 판매 1위", ["신인 그룹의 데뷔가 연기되었다.", "태풍 때문에 앨범 발매가 늦어졌다.", "신인 그룹 앨범이 판매 순위에서 밀렸다.", "신인 그룹 앨범이 큰 인기를 얻었다."], 3, "돌풍 (angin kencang) dalam judul berita = sukses besar yang mengejutkan."],
[4, "R", "다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.", "물가 고공 행진… 서민 장바구니 '한숨'", ["물가가 내려 서민들이 기뻐한다.", "물가가 계속 올라 서민들의 부담이 크다.", "장바구니 판매가 줄었다.", "서민들이 장을 보지 않는다."], 1, "고공 행진 = terus melambung tinggi; 한숨 = keluh kesah → harga naik, beban rakyat berat."],
[4, "R", "다음 글의 내용과 같은 것을 고르십시오.", "최근 반려동물을 키우는 1인 가구가 늘면서 반려동물 돌봄 서비스 시장도 커지고 있다. 주인이 출장이나 여행을 갈 때 반려동물을 대신 돌봐 주는 서비스가 대표적이다. 업계에서는 앞으로 이 시장이 더욱 성장할 것으로 보고 있다.", ["반려동물 돌봄 서비스 시장이 줄고 있다.", "1인 가구는 반려동물을 키우지 않는다.", "업계는 시장이 더 커질 것으로 예상한다.", "돌봄 서비스는 여행할 때만 이용할 수 있다."], 2, "더욱 성장할 것으로 보고 있다 = diperkirakan tumbuh lebih besar. Perjalanan dinas/wisata hanya contoh (대표적)."],
[4, "R", "다음 글의 내용과 같은 것을 고르십시오.", "한 연구에 따르면 하루에 7시간 이상 앉아 있는 사람은 그렇지 않은 사람보다 심장병에 걸릴 위험이 높다고 한다. 연구진은 한 시간마다 5분씩 일어나 몸을 움직이는 것만으로도 위험을 줄일 수 있다고 조언했다.", ["한 시간마다 잠깐 움직이면 도움이 된다.", "오래 앉아 있어도 건강에 문제가 없다.", "하루에 5분만 운동하면 된다.", "심장병은 운동과 관계가 없다."], 0, "한 시간마다 5분씩 … 것만으로도 위험을 줄일 수 있다 = cukup bergerak 5 menit tiap jam."],
[4, "R", "다음을 순서대로 맞게 배열한 것을 고르십시오.", "(가) 그러나 기술이 발전하면서 누구나 쉽게 영상을 만들 수 있게 되었다.\n(나) 과거에는 영상을 만들려면 비싼 장비와 전문 기술이 필요했다.\n(다) 그 결과 1인 크리에이터라는 새로운 직업이 생겨났다.\n(라) 스마트폰 하나로 촬영부터 편집까지 할 수 있게 된 것이다.", ["나-가-라-다", "가-나-다-라", "나-라-가-다", "라-가-나-다"], 0, "Masa lalu (나) → perubahan (가, 그러나) → penjelasan (라, -ㄴ 것이다) → hasil (다, 그 결과)."],
[4, "R", "( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.", "칭찬은 사람을 움직이는 힘이 있다. 그러나 결과만 칭찬하면 아이들은 실패를 두려워하게 된다. 따라서 결과보다는 ( ) 칭찬하는 것이 바람직하다.", ["타고난 재능을", "노력하는 과정을", "다른 아이와 비교해서", "점수가 높을 때만"], 1, "결과보다는 … (lebih dari hasil) → yang dipuji sebaiknya proses dan usaha."],
[4, "R", "( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.", "기업들이 채용 과정에서 인공지능 면접을 도입하고 있다. 지원자는 시간과 장소에 구애받지 않고 면접을 볼 수 있다는 장점이 있다. 하지만 ( ) 우려의 목소리도 나온다.", ["면접 비용이 너무 많이 든다는", "기계가 사람의 능력을 제대로 판단할 수 있을지에 대한", "지원자가 너무 많다는", "면접 시간이 너무 길다는"], 1, "하지만 … 우려 → kekhawatiran yang wajar soal AI: apakah mesin bisa menilai kemampuan manusia dengan tepat."],
[4, "R", "( )에 들어갈 말로 가장 알맞은 것을 고르십시오.", "온라인 쇼핑은 편리하다. ( ) 직접 보고 고를 수 없어서 생각했던 것과 다른 물건이 배달되기도 한다.", ["게다가", "따라서", "하지만", "예를 들면"], 2, "Kelebihan (praktis) ↔ kekurangan (tidak bisa melihat langsung) → 하지만."],
[4, "R", "다음 글의 주제로 가장 알맞은 것을 고르십시오.", "독서는 지식을 쌓는 데만 도움이 되는 것이 아니다. 다른 사람의 삶을 간접적으로 경험하면서 공감 능력을 키울 수 있다. 바쁜 일상 속에서도 책 읽는 시간을 따로 마련해야 하는 이유가 여기에 있다.", ["독서는 지식을 쌓기 위해서만 필요하다.", "바쁠 때는 책을 읽지 않아도 된다.", "독서는 공감 능력을 키워 주므로 시간을 내서 해야 한다.", "다른 사람의 삶을 직접 경험해야 한다."], 2, "-는 데만 … 것이 아니다 (bukan hanya …) + 이유가 여기에 있다 → membaca menumbuhkan empati, jadi luangkan waktu."],
[4, "R", "필자가 이 글을 쓴 목적으로 알맞은 것을 고르십시오.", "최근 일부 관광지에서 관광객들이 주민들의 집 앞에서 사진을 찍거나 소리를 지르는 일이 늘고 있다. 관광지라도 그곳은 누군가의 생활 공간이다. 여행자 한 사람 한 사람이 주민을 배려하는 태도를 가져야 한다.", ["관광지를 홍보하려고", "사진 찍는 방법을 알려 주려고", "관광객 수를 보고하려고", "여행자에게 주민에 대한 배려를 촉구하려고"], 3, "-아/어야 한다 di akhir = desakan penulis: wisatawan harus menghormati warga (배려)."],
[4, "R", "다음 글에서 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.", "<보기> 이 때문에 겨울철에는 실내 습도에 신경을 써야 한다.\n\n겨울에는 난방 때문에 실내 공기가 건조해지기 쉽다. ( ㉠ ) 공기가 건조하면 목과 피부가 쉽게 상하고 감기에도 잘 걸린다. ( ㉡ ) 가습기를 사용하거나 젖은 수건을 널어 두면 도움이 된다. ( ㉢ ) 물을 자주 마시는 것도 좋은 방법이다. ( ㉣ )", ["㉠", "㉡", "㉢", "㉣"], 1, "'이 때문에' merujuk akibat udara kering (tenggorokan, kulit, flu) dan menjadi jembatan ke solusi (가습기) → posisi ㉡."],
[4, "R", "다음 글에 나타난 '나'의 심정으로 가장 알맞은 것을 고르십시오.", "합격자 명단을 몇 번이나 다시 확인했다. 내 이름이 분명히 있었다. 3년 동안 준비한 시험이었다. 나도 모르게 눈물이 흘렀다.", ["억울하다", "감격스럽다", "실망스럽다", "부끄럽다"], 1, "Lulus setelah 3 tahun persiapan, air mata menetes tanpa sadar → terharu bahagia (감격스럽다)."],
];
