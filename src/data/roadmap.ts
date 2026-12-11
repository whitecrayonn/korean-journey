import type { AgencyData, BadgeRow, Quote, RankRow, ResourceGroup, Stage } from "./types";
// =============================================================
// ROADMAP — tahapan perjalanan, misi skill, rank, badge, panduan agensi
// & sumber belajar. Semua bisa kamu edit sesuai kebutuhan.
// =============================================================

// Patokan umum: lembaga bahasa kampus di Korea memakai ±200 jam per level
// (10 minggu × 20 jam). Belajar mandiri biasanya butuh lebih lama.
export const hoursPerLevel: Record<number, number> = { 0: 15, 1: 200, 2: 200, 3: 200, 4: 200, 5: 200, 6: 200, 7: 80 };

export const stages: Stage[] = [
  { level: 0, title: "Hangul & Bunyi", emoji: "🔤",
    goals: ["Membaca semua huruf & suku kata", "Memahami 7 bunyi batchim", "Mengenali aturan perubahan bunyi", "Mengetik dengan keyboard Korea"],
    tasks: [
      ["h-keyboard", "Pasang keyboard Korea (2-beolsik) di HP & laptop"],
      ["h-write", "Tulis tangan semua 40 huruf dengan urutan goresan yang benar (3×)"],
      ["h-read20", "Baca 20 kata latihan tanpa melihat romanisasi"],
      ["h-name", "Tulis namamu dan 5 nama idol favorit dalam Hangul"],
      ["h-song", "Ikuti lirik 1 lagu K-pop (versi Hangul) sambil mendengarkan"]
    ] },
  { level: 1, title: "TOPIK 1 · Bertahan Hidup", emoji: "🌱",
    goals: ["Memperkenalkan diri", "Angka, waktu, harga", "Memesan makanan & belanja", "Bercerita kegiatan sehari-hari (sekarang, lampau, akan datang)"],
    tasks: [
      ["s1-intro", "Rekam video 1 menit perkenalan diri (이름, 나라, 직업, 취미)"],
      ["s1-diary", "Tulis 7 buku harian pendek (3–5 kalimat) dalam seminggu"],
      ["s1-shadow", "Shadowing 10 menit dialog sederhana selama 5 hari"],
      ["s1-order", "Simulasikan memesan di kafe/restoran Korea (role-play dengan TTS)"],
      ["s1-mock", "Kerjakan 1 paket soal TOPIK I resmi (yang dipublikasikan) & catat skor"]
    ] },
  { level: 2, title: "TOPIK 2 · Kehidupan Sehari-hari", emoji: "🏙️",
    goals: ["Bicara tentang pengalaman & rencana", "Memberi alasan, syarat, izin", "Memakai bentuk hormat dasar", "Memahami pengumuman sederhana"],
    tasks: [
      ["s2-blog", "Tulis 4 postingan blog/SNS 150 huruf (pengalaman akhir pekan)"],
      ["s2-variety", "Tonton 1 episode variety show dengan subtitle Korea, catat 20 kata baru"],
      ["s2-call", "Latihan percakapan 15 menit dengan tutor/teman bahasa (HelloTalk/iTalki)"],
      ["s2-honor", "Ubah 10 kalimat ke bentuk hormat (-(으)시-, 드시다, 계시다)"],
      ["s2-topik1", "Target: ikut TOPIK I & raih Level 2 (140+) sebagai uji coba"]
    ] },
  { level: 3, title: "TOPIK 3 · Masuk Dunia Sosial", emoji: "🗣️",
    goals: ["Kutipan tidak langsung (-다고 하다)", "Mengungkapkan sebab-akibat dengan variasi", "Menulis paragraf -다", "Memahami berita ringan"],
    tasks: [
      ["s3-news", "Baca 1 artikel berita mudah/minggu selama 4 minggu (mis. berita hiburan)"],
      ["s3-w51", "Kerjakan 5 latihan menulis 51–52 (gaya formal & -다)"],
      ["s3-podcast", "Dengarkan podcast Korea untuk pembelajar 3×/minggu"],
      ["s3-summary", "Ringkas 1 episode drama dalam 300 huruf"],
      ["s3-quote", "Ceritakan ulang percakapan teman dengan -대요/-래요 (10 kalimat)"]
    ] },
  { level: 4, title: "TOPIK 4 · Siap Kerja", emoji: "💼",
    goals: ["Berdiskusi isu sosial & ekonomi", "Menulis deskripsi grafik (53)", "Email & bahasa kantor dasar", "Mendengar wawancara & ceramah"],
    tasks: [
      ["s4-w53", "Tulis 6 jawaban soal 53 (grafik) dan bandingkan dengan pola contoh"],
      ["s4-email", "Tulis 3 email bisnis (permintaan, konfirmasi jadwal, permintaan maaf)"],
      ["s4-debate", "Rekam pendapatmu 2 menit tentang 3 isu (SNS, AI, kerja remote)"],
      ["s4-hanja", "Pelajari 50 akar Hanja yang sering muncul"],
      ["s4-topik", "Target: ikut TOPIK II & raih Level 4 (150+)"]
    ] },
  { level: 5, title: "TOPIK 5 · Profesional", emoji: "🎯",
    goals: ["Esai pendapat terstruktur (54)", "Membaca teks akademik & editorial", "Idiom & ungkapan formal", "Presentasi kerja dalam bahasa Korea"],
    tasks: [
      ["s5-w54", "Tulis 8 esai 54 (600–700 huruf), minta koreksi dari penutur asli/AI"],
      ["s5-editorial", "Baca 1 editorial/kolom per minggu (8 minggu), catat ungkapan formal"],
      ["s5-present", "Buat presentasi 5 menit 'Strategi pasar global K-pop' dalam bahasa Korea"],
      ["s5-idiom", "Gunakan 20 idiom dalam kalimatmu sendiri"],
      ["s5-mock", "Kerjakan 3 paket TOPIK II penuh dengan timer"]
    ] },
  { level: 6, title: "TOPIK 6 · Fasih", emoji: "👑",
    goals: ["Memahami ceramah & debat cepat", "Menulis esai tingkat tinggi dengan kosakata formal", "Peribahasa & 사자성어", "Nuansa budaya & humor"],
    tasks: [
      ["s6-lecture", "Tonton 5 kuliah/TED berbahasa Korea tanpa subtitle, buat ringkasan"],
      ["s6-proverb", "Kuasai 15 peribahasa + 20 사자성어"],
      ["s6-essay", "Tulis 10 esai 54 dengan grammar level 5–6, skor mandiri ≥ 40/50"],
      ["s6-novel", "Baca 1 novel/webtoon panjang berbahasa Korea"],
      ["s6-topik", "Target: TOPIK II Level 5–6 (190+/230+)"]
    ] },
  { level: 7, title: "Agency Track", emoji: "🎤",
    goals: ["Kosakata industri hiburan", "Email & laporan bisnis", "CV & 자기소개서 dalam bahasa Korea", "Siap wawancara (default wawancara HYBE: bahasa Korea)"],
    tasks: [
      ["ag-cv", "Tulis 이력서 (CV) versi Korea"],
      ["ag-jasoseo", "Tulis 자기소개서 4 bagian (motivasi, kompetensi, pengalaman, rencana)"],
      ["ag-mockint", "Latihan wawancara mock 8 pertanyaan (rekam & evaluasi)"],
      ["ag-portfolio", "Siapkan portofolio relevan (proyek digital, analisis tren, konten)"],
      ["ag-jobs", "Pantau lowongan mingguan (HYBE, JYP, SM, YG, CJ ENM, Kakao Ent.)"],
      ["ag-visa", "Pahami jalur visa: E-7 (sponsor perusahaan) / D-10 (pencari kerja)"]
    ] }
];

// Rank bertema K-pop (berdasarkan total XP)
export const ranks: RankRow[] = [
  [0, "연습생", "Trainee"],
  [400, "데뷔", "Debut"],
  [1500, "신인", "Rookie"],
  [4000, "음방 1위", "Music Show Win"],
  [9000, "본상", "Bonsang"],
  [18000, "대상", "Daesang"],
  [32000, "레전드", "Legend"]
];

export const badges: BadgeRow[] = [
  ["first-step", "🐣", "Langkah Pertama", "Dapatkan XP pertamamu"],
  ["hangul-master", "🔤", "Hangul Master", "Skor 90%+ di kuis Hangul"],
  ["streak-3", "🔥", "Panas!", "Streak 3 hari"],
  ["streak-7", "🔥", "Seminggu Penuh", "Streak 7 hari"],
  ["streak-30", "🌋", "Tak Terbendung", "Streak 30 hari"],
  ["words-50", "📗", "50 Kata", "Pelajari 50 kata"],
  ["words-300", "📘", "300 Kata", "Pelajari 300 kata"],
  ["words-1000", "📚", "1000 Kata", "Pelajari 1000 kata"],
  ["grammar-25", "🧩", "Penjelajah Grammar", "Tandai 25 grammar dikuasai"],
  ["grammar-100", "🧠", "Otak Grammar", "Tandai 100 grammar dikuasai"],
  ["boss-1", "⚔️", "Boss TOPIK 1", "Kalahkan Boss Level 1"],
  ["boss-2", "⚔️", "Boss TOPIK 2", "Kalahkan Boss Level 2"],
  ["boss-3", "🛡️", "Boss TOPIK 3", "Kalahkan Boss Level 3"],
  ["boss-4", "🛡️", "Boss TOPIK 4", "Kalahkan Boss Level 4"],
  ["boss-5", "👑", "Boss TOPIK 5", "Kalahkan Boss Level 5"],
  ["boss-6", "👑", "Boss TOPIK 6", "Kalahkan Boss Level 6"],
  ["writer", "✍️", "Penulis", "Simpan 5 tulisan latihan"],
  ["speed-20", "⚡", "Kilat", "Skor 20+ di Speed Quiz"],
  ["matcher", "🎴", "Match Maker", "Selesaikan Match Game di bawah 30 detik"],
  ["listener", "🎧", "Telinga Emas", "Jawab benar 50 soal listening"],
  ["agency", "🎤", "Calon Staf Agensi", "Selesaikan semua misi Agency Track"],
  ["shadow-50", "🎙️", "Bayangan Penutur", "Shadowing 50 kalimat"],
  ["interviewer", "💼", "Siap Wawancara", "Jawab 8 pertanyaan latihan wawancara"]
];

// ---------------- PANDUAN KARIER AGENSI ----------------
export const agency: AgencyData = {
  reality: [
    "Untuk posisi staf (bukan idol), HYBE menyatakan orang asing boleh melamar jika memenuhi syarat posisi dan punya status tinggal yang mengizinkan bekerja; wawancara HYBE secara default berbahasa Korea.",
    "Lowongan & situs karier agensi besar umumnya berbahasa Korea. Kamu bersaing dengan pelamar Korea, jadi CV & 자기소개서 ditulis dalam bahasa Korea.",
    "Contoh nyata: satu posisi bisnis di JYP mencantumkan 'TOPIK 4급 이상 우대' (TOPIK 4+ diutamakan) plus bahasa Inggris bisnis yang lancar.",
    "Rekomendasi target: TOPIK 4 sebagai batas minimum untuk melamar, TOPIK 5–6 agar kompetitif bekerja penuh dalam bahasa Korea.",
    "Peran yang paling sering terbuka untuk orang asing: lokalisasi/penerjemahan, bisnis & marketing global, komunikasi fans global, A&R dengan kemampuan bahasa asing, dan posisi di kantor cabang luar negeri.",
    "Bahasa Indonesia + Inggris + Korea adalah kombinasi bernilai: Indonesia termasuk pasar fans K-pop terbesar."
  ],
  visa: [
    ["E-7 (특정활동)", "Visa kerja profesional yang disponsori perusahaan Korea. Umumnya butuh gelar terkait + pengalaman (atau S2), dan gaji minimum yang ditetapkan tiap tahun (E-7-1 tahun 2026: ₩31,12 juta/tahun)."],
    ["D-10 (구직)", "Visa pencari kerja berbasis poin; skor TOPIK menambah poin. Bisa dipakai untuk magang/cari kerja di Korea."],
    ["D-2 / D-4", "Visa pelajar/kursus bahasa. Jalur populer: kuliah atau kursus bahasa di Korea → D-10 → E-7."],
    ["E-6", "Visa seni/pertunjukan untuk artis/penampil — BUKAN untuk staf kantor agensi."]
  ],
  jobSites: [
    ["HYBE Careers", "https://careers.hybecorp.com"],
    ["Wanted (원티드)", "https://www.wanted.co.kr"],
    ["Kowork — lowongan untuk orang asing", "https://kowork.kr"],
    ["Seoulstart Jobs — agregator lowongan agensi", "https://seoulstart.com/jobs"],
    ["JYP / SM / YG / CJ ENM / Kakao Ent.", "Cari '[nama perusahaan] 채용' — rekrutmen dilakukan sewaktu-waktu (수시채용)"]
  ],
  interview: [
    ["간단하게 자기소개 부탁드립니다.", "Tolong perkenalkan diri singkat.", "안녕하십니까. 인도네시아에서 온 ○○입니다. 저는 ○○을/를 전공했고, ○○ 경험을 통해 글로벌 팬과 소통하는 일에 큰 보람을 느꼈습니다. 이러한 경험을 바탕으로 ○○(회사명)의 글로벌 사업에 기여하고 싶습니다. (Catatan: '귀사' untuk tulisan, sebut nama perusahaan saat lisan.)"],
    ["왜 저희 회사에 지원하셨습니까?", "Kenapa melamar di perusahaan kami?", "Fokus pada strategi/nilai perusahaan & peranmu, BUKAN sekadar 'saya fans artis X'."],
    ["저희 회사 아티스트 중 좋아하는 아티스트가 있습니까?", "Ada artis kami yang kamu suka?", "Jawab profesional: sebutkan lalu analisis strategi/konten mereka. Tunjukkan kamu bisa bekerja objektif dengan semua artis."],
    ["본인의 강점과 약점은 무엇입니까?", "Apa kelebihan & kekuranganmu?", "제 강점은 꼼꼼함입니다… 약점은 ○○이지만 ○○(으)로 개선하고 있습니다."],
    ["한국 회사 문화에 적응할 수 있겠습니까?", "Bisa beradaptasi dengan budaya kantor Korea?", "Contohkan pengalaman kerja tim, pemahaman 존댓말, sikap 보고·연락·상담 (lapor, kabari, konsultasi)."],
    ["야근이나 주말 근무가 많을 수 있는데 괜찮습니까?", "Bisa lembur/kerja akhir pekan?", "Jujur & positif: pahami sifat industri (jadwal comeback/konser) sambil menunjukkan manajemen waktu."],
    ["5년 후 자신의 모습은 어떨 것 같습니까?", "Bagaimana dirimu 5 tahun lagi?", "입사 후 5년 안에 동남아 시장을 잘 아는 글로벌 마케팅 전문가로 성장하고 싶습니다."],
    ["마지막으로 하고 싶은 말이 있습니까?", "Ada yang ingin disampaikan terakhir?", "Ringkas motivasi + terima kasih: 오늘 귀한 시간 내 주셔서 감사합니다. 기회를 주신다면…"]
  ],
  jasoseo: [
    ["지원 동기", "Motivasi melamar", "저는 ○○을/를 계기로 K-pop이 단순한 문화를 넘어 하나의 산업으로 자리 잡았다는 점에 관심을 갖게 되었습니다. 특히 귀사의 ○○ 전략은…"],
    ["직무 역량", "Kompetensi untuk posisi", "○○ 경험을 통해 ○○ 능력을 길렀습니다. 예를 들어 ○○ 프로젝트에서 ○○을/를 담당하여 ○○을/를 ○○% 높이는 성과를 거두었습니다."],
    ["경험 / 성장 과정", "Pengalaman & proses tumbuh", "어려움을 극복한 구체적 사례 1개 (STAR: 상황-과제-행동-결과)."],
    ["입사 후 포부", "Rencana setelah diterima", "입사 후 인도네시아·동남아 팬덤에 대한 이해를 바탕으로 현지화 콘텐츠를 기획하여…"]
  ],
  emailSample: "제목: [협조 요청] 자카르타 팬미팅 현장 스태프 일정 확인\n\n○○○ 매니저님께,\n\n안녕하십니까, 글로벌사업팀 ○○○입니다.\n다름이 아니라 다음 달 자카르타 팬미팅과 관련하여 현지 스태프 일정을 확인하고자 연락드립니다.\n\n첨부 파일의 일정표를 검토하신 후, 변경 사항이 있으시면 이번 주 금요일까지 회신 부탁드립니다.\n\n바쁘신 중에 번거롭게 해 드려 죄송합니다. 협조해 주시면 감사하겠습니다.\n\n○○○ 드림"
};

// ---------------- SUMBER BELAJAR ----------------
export const resources: ResourceGroup[] = [
  { cat: "Resmi & gratis", items: [
    ["TOPIK (situs resmi)", "https://www.topik.go.kr", "Pendaftaran, pengumuman, soal yang dipublikasikan"],
    ["한국어기초사전 (KRDict)", "https://krdict.korean.go.kr", "Kamus resmi NIKL untuk pembelajar — ada terjemahan bahasa Indonesia"],
    ["누리-세종학당", "https://nuri.iksi.or.kr", "Kursus online gratis King Sejong Institute"],
    ["표준국어대사전", "https://stdict.korean.go.kr", "Kamus baku bahasa Korea (level lanjut)"]
  ]},
  { cat: "Grammar & pelajaran", items: [
    ["Talk To Me In Korean", "https://talktomeinkorean.com", "Pelajaran bertahap + podcast"],
    ["How to Study Korean", "https://www.howtostudykorean.com", "Penjelasan grammar sangat lengkap (gratis)"],
    ["Naver Dictionary", "https://dict.naver.com", "Kamus + contoh kalimat nyata"]
  ]},
  { cat: "Latihan bicara", items: [
    ["HelloTalk / Tandem", "", "Tukar bahasa dengan penutur asli"],
    ["iTalki / Preply", "", "Tutor berbayar untuk koreksi bicara & tulisan"]
  ]},
  { cat: "Imersi (pakai konten K-pop!)", items: [
    ["Variety show dengan subtitle Korea", "", "Mulai level 2: nyalakan subtitle Korea, bukan Indonesia"],
    ["Live & konten idol (Weverse, YouTube)", "", "Catat ungkapan santai & bahasa fans; bagus untuk listening cepat"],
    ["Berita Korea (KBS, YTN, 연합뉴스)", "", "Level 4+: bahasa formal, kosakata isu sosial — sangat mirip soal TOPIK II"],
    ["Webtoon versi Korea", "", "Level 3+: bacaan santai dengan bahasa percakapan"]
  ]}
];

// Kutipan motivasi harian
export const quotes: Quote[] = [
  ["시작이 반이다.", "Memulai adalah setengah dari pekerjaan."],
  ["천 리 길도 한 걸음부터.", "Perjalanan seribu li dimulai dari satu langkah."],
  ["티끌 모아 태산.", "Sedikit demi sedikit, lama-lama jadi bukit."],
  ["고생 끝에 낙이 온다.", "Setelah bersusah payah, datanglah kebahagiaan."],
  ["포기하지 마세요!", "Jangan menyerah!"],
  ["오늘도 화이팅!", "Semangat hari ini juga!"],
  ["꿈은 이루어진다.", "Mimpi itu akan terwujud."],
  ["연습은 배신하지 않는다.", "Latihan tidak akan mengkhianati."]
];
