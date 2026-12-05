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
[4, "L", "남자의 태도로 가장 알맞은 것을 고르십시오.", "여자: 회사에서 직원들의 재택근무를 완전히 없앤다고 하던데요.\n남자: 갑자기 모두 출근하라고 하면 직원들의 불만이 클 거예요. 업무 특성에 따라 선택할 수 있게 하는 방안을 먼저 검토해야 한다고 봐요.", ["회사의 결정을 무조건 지지하고 있다.", "결정에 우려를 나타내며 대안을 제시하고 있다.", "재택근무의 문제점을 강조하고 있다.", "직원들의 불만을 비판하고 있다."], 1, "Khawatir (불만이 클 거예요) + usulan alternatif (방안을 검토해야)."]
];
