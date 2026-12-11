// Penjelasan lengkap grammar TOPIK 3. Key = ID progres "3:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {

  "3:-(으)ㄴ/는 데다가": {
    form: [
      "Kata kerja sekarang + -는 데다가; kata kerja lampau + -(으)ㄴ 데다가",
      "Kata sifat + -(으)ㄴ 데다가 (싼 데다가, 맛있는 데다가 untuk 있다/없다)",
      "Kata benda + 인 데다가 (주말인 데다가)",
      "Dua hal searah (sama-sama baik atau sama-sama buruk); bagian kedua sering memakai 도",
    ],
    examples: [
      ["오늘은 {주말인 데다가} 날씨도 좋아서 사람이 많아요.", "Hari ini akhir pekan, ditambah cuacanya bagus, jadi orangnya banyak."],
      ["그 선배는 {친절한 데다가} 일도 잘해요.", "Senior itu baik hati, ditambah lagi kerjanya bagus."],
      ["어제는 비가 {온 데다가} 바람도 많이 불었어요.", "Kemarin hujan, ditambah anginnya kencang."],
      ["이 노래는 멜로디가 {좋은 데다가} 가사도 의미 있어요.", "Lagu ini melodinya bagus, ditambah liriknya bermakna."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "Maknanya mirip ('tidak hanya … tetapi juga'); -(으)ㄹ 뿐만 아니라 lebih formal dan sering di tulisan."],
      ["-고", "-고 hanya menyambung; -는 데다가 menekankan 'ditambah lagi'."],
    ],
    mistakes: [
      ["이 식당은 맛있는 데다가 가격이 비싸요.", "이 식당은 맛있는 데다가 가격도 싸요.", "Dua bagian harus searah. Untuk hal yang berlawanan pakai -지만."],
      ["싸는 데다가 예뻐요.", "싼 데다가 예뻐요.", "Kata sifat memakai -(으)ㄴ 데다가."],
    ],
    topik: "Bacaan TOPIK II (ulasan, alasan bertumpuk) dan esai 54 untuk menambah argumen.",
    drills: [
      ["이 가방은 ___ 디자인도 예뻐요. (가볍다)", "가벼운 데다가", ["가볍는 데다가", "가볍은 데다가", "가볍운 데다가"], "Kata sifat ㅂ → 가벼운 + 데다가."],
      ["그날은 ___ 비까지 왔어요. (월요일이다)", "월요일인 데다가", ["월요일는 데다가", "월요일이는 데다가", "월요일인데다 가"], "Kata benda + 인 데다가."],
    ],
  },

  "3:-(으)ㄹ 뿐만 아니라": {
    form: [
      "Kata kerja/sifat tanpa batchim + -ㄹ 뿐만 아니라; berbatchim + -을 뿐만 아니라",
      "Lampau: -았/었을 뿐만 아니라",
      "Kata benda + 뿐만 아니라, ditulis menempel (한국뿐만 아니라)",
      "Bagian kedua sering memakai 도 atau 까지",
    ],
    examples: [
      ["이 앱은 {무료일 뿐만 아니라} 사용하기도 쉬워요.", "Aplikasi ini tidak hanya gratis, tetapi juga mudah dipakai."],
      ["그 그룹은 {한국뿐만 아니라} 해외에서도 인기가 많아요.", "Grup itu populer tidak hanya di Korea, tetapi juga di luar negeri."],
      ["운동은 건강에 {좋을 뿐만 아니라} 스트레스도 줄여 줘요.", "Olahraga tidak hanya baik untuk kesehatan, tetapi juga mengurangi stres."],
      ["그는 시험에 {합격했을 뿐만 아니라} 장학금까지 받았어요.", "Dia tidak hanya lulus ujian, tetapi juga mendapat beasiswa."],
    ],
    compare: [
      ["-(으)ㄴ/는 데다가", "Makna mirip, lebih sering di percakapan."],
    ],
    mistakes: [
      ["노래를 잘하는 뿐만 아니라 춤도 잘 춰요.", "노래를 잘할 뿐만 아니라 춤도 잘 춰요.", "Bentuknya selalu -(으)ㄹ 뿐만 아니라."],
      ["한국 뿐만 아니라", "한국뿐만 아니라", "Setelah kata benda, 뿐 ditulis menempel."],
    ],
    topik: "Sangat sering di esai 53–54 dan bacaan TOPIK II untuk menambah poin argumen.",
    drills: [
      ["이 식당은 음식이 ___ 서비스도 좋아요. (맛있다)", "맛있을 뿐만 아니라", ["맛있는 뿐만 아니라", "맛있을 뿐 만아니라", "맛있ㄹ 뿐만 아니라"], "Berbatchim + 을 뿐만 아니라."],
      ["그 배우는 ___ 일본에서도 유명해요. (한국)", "한국뿐만 아니라", ["한국 뿐만 아니라", "한국일 뿐만 아니라도", "한국을 뿐만 아니라"], "Kata benda + 뿐만 아니라 (menempel)."],
    ],
  },

  "3:-는 바람에": {
    form: [
      "Kata kerja + -는 바람에, selalu -는 meskipun kejadiannya lampau",
      "Hasilnya biasanya negatif atau tak terduga, dan kalimat akhir lampau",
      "Tidak boleh diikuti perintah atau ajakan",
    ],
    examples: [
      ["갑자기 비가 {오는 바람에} 옷이 다 젖었어요.", "Gara-gara tiba-tiba hujan, bajuku basah semua."],
      ["휴대폰을 {잃어버리는 바람에} 연락을 못 했어요.", "Gara-gara ponsel hilang, saya tidak bisa menghubungi."],
      ["서버가 {다운되는 바람에} 티켓팅에 실패했어요.", "Gara-gara server down, saya gagal war tiket."],
      ["길이 {막히는 바람에} 회의에 늦었어요.", "Gara-gara jalanan macet, saya terlambat rapat."],
    ],
    compare: [
      ["-(으)ㄴ/는 탓에", "-는 탓에 menyalahkan penyebabnya; -는 바람에 menekankan kejadian mendadak di luar dugaan."],
      ["-(으)ㄴ 덕분에", "Lawannya untuk hasil positif."],
    ],
    mistakes: [
      ["늦잠을 잔 바람에 지각했어요.", "늦잠을 자는 바람에 지각했어요.", "Selalu -는 바람에, walaupun lampau."],
      ["비가 오는 바람에 우산을 가져가세요.", "비가 오니까 우산을 가져가세요.", "-는 바람에 tidak dipakai sebelum perintah."],
    ],
    topik: "Listening dan bacaan TOPIK II tentang alasan kejadian buruk; sering dipasangkan dengan -느라고 dan -는 탓에.",
    drills: [
      ["알람이 안 ___ 늦게 일어났어요. (울리다)", "울리는 바람에", ["울린 바람에", "울렸는 바람에", "울리는 바람으로"], "Selalu -는 바람에."],
      ["버스를 ___ 수업에 늦었어요. (놓치다)", "놓치는 바람에", ["놓친 바람에", "놓쳤던 바람에", "놓치는 바람이"], "Selalu -는 바람에."],
    ],
  },

  "3:-느라고": {
    form: [
      "Kata kerja + -느라고 (atau -느라): 준비하느라고, 자느라",
      "Subjek kedua bagian kalimat harus sama",
      "Tidak memakai lampau di depannya; tidak diikuti perintah atau ajakan",
      "Biasanya akibatnya negatif (tidak sempat, capek, terlambat)",
    ],
    examples: [
      ["시험 {공부하느라고} 친구 생일을 잊어버렸어요.", "Karena sibuk belajar untuk ujian, saya lupa ulang tahun teman."],
      ["앨범 {작업하느라} 요즘 잠을 거의 못 자요.", "Karena sibuk menggarap album, akhir-akhir ini hampir tidak bisa tidur."],
      ["아이를 {돌보느라고} 바빴어요.", "Saya sibuk karena mengurus anak."],
      ["게임을 {하느라고} 전화를 못 받았어요.", "Karena main game, saya tidak mengangkat telepon."],
    ],
    compare: [
      ["-는 바람에", "-는 바람에 = kejadian tak terduga, subjek boleh berbeda; -느라고 = karena sibuk melakukan sesuatu, subjek sama."],
      ["-아서/어서 (sebab)", "Lebih umum dan netral; -느라고 khusus 'sibuk melakukan'."],
    ],
    mistakes: [
      ["숙제를 했느라고 못 잤어요.", "숙제를 하느라고 못 잤어요.", "Lampau tidak menempel pada -느라고."],
      ["날씨가 덥느라고 힘들어요.", "날씨가 더워서 힘들어요.", "-느라고 hanya untuk kegiatan (kata kerja), bukan kata sifat."],
    ],
    topik: "Sangat sering di listening TOPIK II (alasan tidak sempat) dan soal memilih -느라고 vs -는 바람에.",
    drills: [
      ["보고서를 ___ 점심을 못 먹었어요. (쓰다)", "쓰느라고", ["썼느라고", "쓴느라고", "쓰는느라고"], "Kata kerja + 느라고, tanpa lampau."],
      ["이사 ___ 정신이 없었어요. (준비하다)", "준비하느라", ["준비했느라", "준비한 느라", "준비하는느라"], "Kata kerja + 느라."],
    ],
  },

  "3:-(으)ㄴ 덕분에": {
    form: [
      "Kata kerja tanpa batchim + -ㄴ 덕분에; berbatchim + -은 덕분에 (bentuk lampau)",
      "Kata benda + 덕분에: 선배 덕분에, 여러분 덕분에",
      "Selalu untuk hasil yang positif",
      "Ungkapan: 덕분에 잘 지내요 (berkat Anda, saya baik-baik saja)",
    ],
    examples: [
      ["팬 {여러분 덕분에} 1위를 했습니다.", "Berkat para fans, kami meraih posisi pertama."],
      ["매일 {연습한 덕분에} 발음이 좋아졌어요.", "Berkat latihan setiap hari, pelafalan saya membaik."],
      ["친구가 {알려 준 덕분에} 길을 쉽게 찾았어요.", "Berkat teman memberi tahu, saya mudah menemukan jalannya."],
      ["날씨가 {좋은 덕분에} 공연이 잘 끝났어요.", "Berkat cuaca yang bagus, konsernya berakhir dengan baik."],
    ],
    compare: [
      ["-(으)ㄴ/는 탓에", "Lawannya: untuk hasil negatif (menyalahkan)."],
      ["-기 때문에 / 때문에", "Netral; 덕분에 berisi rasa terima kasih."],
    ],
    mistakes: [
      ["비가 온 덕분에 소풍이 취소됐어요.", "비가 온 탓에 소풍이 취소됐어요.", "덕분에 hanya untuk hasil positif."],
    ],
    topik: "Bacaan TOPIK II dan kalimat terima kasih dalam pidato atau email kerja.",
    drills: [
      ["선생님께서 ___ 합격할 수 있었어요. (가르쳐 주시다)", "가르쳐 주신 덕분에", ["가르쳐 주시는 탓에", "가르쳐 주실 덕분에", "가르쳐 주신 덕에서"], "Hasil positif, lampau → -(으)ㄴ 덕분에."],
      ["___ 프로젝트가 성공했어요. (팀원들)", "팀원들 덕분에", ["팀원들의 탓에", "팀원들 덕분으로서", "팀원들한 덕분에"], "Kata benda + 덕분에."],
    ],
  },

  "3:-(으)ㄴ/는 탓에": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 탓에; kata kerja sekarang + -는 탓에",
      "Kata sifat + -(으)ㄴ 탓에 (부족한 탓에)",
      "Kata benda + 탓에 / 탓이다 (내 탓이에요 = salah saya)",
      "Untuk hasil negatif, dengan nuansa menyalahkan penyebabnya",
    ],
    examples: [
      ["잠을 못 {잔 탓에} 하루 종일 피곤했어요.", "Gara-gara tidak tidur, seharian saya capek."],
      ["홍보가 {부족한 탓에} 관객이 적었어요.", "Gara-gara promosi kurang, penontonnya sedikit."],
      ["날씨가 {추운 탓에} 감기에 걸린 사람이 많아요.", "Gara-gara cuaca dingin, banyak orang terkena flu."],
      ["이번 실수는 모두 제 {탓이에요}.", "Kesalahan kali ini semuanya salah saya."],
    ],
    compare: [
      ["-(으)ㄴ 덕분에", "Lawannya: untuk hasil positif."],
      ["-는 바람에", "-는 바람에 menekankan kejadian mendadak; -는 탓에 menekankan siapa/apa yang salah."],
    ],
    mistakes: [
      ["열심히 공부한 탓에 합격했어요.", "열심히 공부한 덕분에 합격했어요.", "탓에 hanya untuk hasil negatif."],
      ["준비가 부족하는 탓에 실수했어요.", "준비가 부족한 탓에 실수했어요.", "Kata sifat memakai -(으)ㄴ 탓에."],
    ],
    topik: "Bacaan TOPIK II (berita, opini) tentang penyebab masalah.",
    drills: [
      ["어제 과식을 ___ 배가 아파요. (하다)", "한 탓에", ["하는 덕분에", "할 탓에", "했는 탓에"], "Lampau + hasil negatif → 한 탓에."],
      ["연습이 ___ 무대에서 실수했어요. (부족하다)", "부족한 탓에", ["부족하는 탓에", "부족한 덕분에", "부족할 탓에"], "Kata sifat → 부족한 탓에."],
    ],
  },

  "3:-(으)ㄹ 테니까": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 테니까; berbatchim lain + -을 테니까",
      "Subjek 'saya': niat pembicara → jadi (lawan bicara) silakan …",
      "Subjek orang/keadaan lain: dugaan kuat → jadi sebaiknya …",
      "Sering diikuti perintah atau ajakan",
    ],
    examples: [
      ["제가 {설명할 테니까} 잘 들어 보세요.", "Saya akan menjelaskan, jadi dengarkan baik-baik."],
      ["곧 비가 {올 테니까} 우산을 챙기세요.", "Sebentar lagi pasti hujan, jadi bawa payung."],
      ["제가 자리를 {맡아 둘 테니까} 천천히 오세요.", "Saya akan menyimpan tempat duduk, jadi datang pelan-pelan saja."],
      ["많이 {피곤할 테니까} 오늘은 푹 쉬세요.", "Kamu pasti sangat capek, jadi hari ini istirahatlah."],
    ],
    compare: [
      ["-(으)ㄹ 텐데", "-(으)ㄹ 텐데 = dugaan sebagai latar ('padahal pasti …'), tidak harus diikuti perintah."],
      ["-(으)니까", "-(으)니까 = karena (fakta); -(으)ㄹ 테니까 = karena (niat atau dugaan)."],
    ],
    mistakes: [
      ["제가 청소할 테니까 저는 쉴게요.", "제가 청소할 테니까 쉬세요.", "Kalimat kedua biasanya ditujukan ke lawan bicara (saran/perintah), bukan ke diri sendiri."],
      ["제가 커피를 사을 테니까", "제가 커피를 살 테니까", "Batchim ㄹ + 테니까, tanpa 을."],
    ],
    topik: "Dialog listening TOPIK II: tawaran dan saran (제가 … 할 테니까 …).",
    drills: [
      ["제가 표를 ___ 걱정하지 마세요. (사다)", "살 테니까", ["사을 테니까", "산 테니까", "살 테니가"], "Tanpa batchim + ㄹ 테니까."],
      ["길이 ___ 지하철을 타세요. (막히다)", "막힐 테니까", ["막힌 테니까", "막히을 테니까", "막힐 텐니까"], "Dugaan → 막힐 테니까."],
    ],
  },

  "3:-(으)ㄹ 텐데": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 텐데; berbatchim lain + -을 텐데",
      "Lampau: -았/었을 텐데",
      "Dugaan sebagai latar: 'pasti …, (jadi/padahal)'",
      "Di akhir kalimat: -(으)ㄹ 텐데요 (khawatir/menyayangkan)",
    ],
    examples: [
      ["배가 {고플 텐데} 먼저 드세요.", "Pasti kamu lapar, silakan makan duluan."],
      ["주말이라서 사람이 {많을 텐데} 괜찮아요?", "Karena akhir pekan pasti ramai, tidak apa-apa?"],
      ["미리 말했으면 {좋았을 텐데요}.", "Seandainya bilang dari awal, pasti lebih baik."],
      ["연습 때문에 {힘들 텐데} 항상 웃는 모습이 멋있어요.", "Pasti berat karena latihan, tapi selalu tersenyum, keren."],
    ],
    compare: [
      ["-(으)ㄹ 테니까", "-(으)ㄹ 테니까 biasanya diikuti perintah/ajakan; -(으)ㄹ 텐데 lebih luas (latar, kontras, penyesalan)."],
      ["-는데/-(으)ㄴ데", "-는데 untuk fakta; -(으)ㄹ 텐데 untuk dugaan."],
    ],
    mistakes: [
      ["피곤한 텐데 쉬세요.", "피곤할 텐데 쉬세요.", "Bentuknya selalu -(으)ㄹ 텐데."],
      ["시간이 있으면 좋을 텐데요. (maksud: andai dulu ada waktu)", "시간이 있었으면 좋았을 텐데요.", "Penyesalan tentang masa lalu memakai -았/었을 텐데."],
    ],
    topik: "Dialog listening TOPIK II: perhatian dan penyesalan pembicara (좋았을 텐데요).",
    drills: [
      ["밖이 ___ 따뜻하게 입으세요. (춥다)", "추울 텐데", ["추운 텐데", "춥을 텐데", "추울 테데"], "춥다 → 추울 텐데."],
      ["일찍 출발했으면 안 ___. (늦다)", "늦었을 텐데요", ["늦을 텐데요었어요", "늦었는 텐데요", "늦은 텐데요"], "Penyesalan masa lalu → -았/었을 텐데요."],
    ],
  },

  "3:-더라고요": {
    form: [
      "Batang + -더라고요: 맛있더라고요, 많더라고요",
      "Lampau: -았/었더라고요 (이미 끝났더라고요)",
      "Kata benda: -(이)더라고요 (학생이더라고요)",
      "Menceritakan hal yang dilihat/dialami langsung dan baru diketahui. Tidak untuk tindakan diri sendiri",
    ],
    examples: [
      ["그 식당 음식이 정말 {맛있더라고요}.", "Makanan di restoran itu ternyata enak sekali."],
      ["직접 보니까 무대가 {크더라고요}.", "Setelah melihat langsung, panggungnya ternyata besar."],
      ["가 보니까 벌써 {끝났더라고요}.", "Pas saya ke sana, ternyata sudah selesai."],
      ["새로 온 팀장님이 {친절하시더라고요}.", "Ketua tim yang baru ternyata baik sekali."],
    ],
    compare: [
      ["-네요", "-네요 = baru sadar saat ini juga; -더라고요 = menceritakan kembali apa yang dialami sebelumnya."],
      ["-던", "Sama-sama 'mengingat kembali', tetapi -던 menerangkan kata benda."],
    ],
    mistakes: [
      ["어제 제가 도서관에 가더라고요.", "어제 제가 도서관에 갔어요.", "-더라고요 tidak dipakai untuk tindakan sendiri yang disengaja."],
      ["그 영화 재미있었더라고요. (maksud: saat menonton, seru)", "그 영화 재미있더라고요.", "Untuk kesan saat mengalami, cukup -더라고요 tanpa lampau."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II saat pembicara menceritakan pengalaman.",
    drills: [
      ["어제 가 보니까 사람이 정말 ___. (많다)", "많더라고요", ["많던라고요", "많드라고요", "많더래고요"], "Batang + 더라고요."],
      ["그 가수를 직접 보니까 키가 ___. (크다)", "크더라고요", ["커더라고요", "큰더라고요", "크드라고요"], "Batang + 더라고요."],
    ],
  },

  "3:-던": {
    form: [
      "Batang + -던 + kata benda: 가던 카페, 먹던 빵",
      "Kejadian lampau yang berulang (dulu sering …) atau belum selesai (tadi sedang …)",
      "Kata sifat + -던: keadaan di masa lalu (어리던 동생이 = adik yang dulu kecil)",
    ],
    examples: [
      ["이건 제가 {먹던} 빵이에요.", "Ini roti yang tadi sedang saya makan (belum habis)."],
      ["어릴 때 {살던} 동네에 가 봤어요.", "Saya pergi ke lingkungan tempat dulu saya tinggal."],
      ["연습생 때 {부르던} 노래를 다시 불렀어요.", "Saya menyanyikan lagi lagu yang dulu sering saya nyanyikan saat trainee."],
      ["{어리던} 동생이 이제 대학생이 됐어요.", "Adik yang dulu kecil sekarang sudah jadi mahasiswa."],
    ],
    compare: [
      ["-았/었던", "-던 = berulang atau belum selesai; -았/었던 = sudah selesai, sekali terjadi."],
      ["-는/-(으)ㄴ/-(으)ㄹ (kata kerja + benda)", "-(으)ㄴ = lampau biasa; -던 menambahkan nuansa 'dulu sering' atau 'tadi belum selesai'."],
    ],
    mistakes: [
      ["제가 다 읽던 책을 빌려줄게요. (maksud: sudah selesai dibaca)", "제가 다 읽은 책을 빌려줄게요.", "-던 berarti belum selesai; untuk yang sudah selesai pakai -(으)ㄴ atau -았/었던."],
      ["(maksud: sekolah tempat dulu saya belajar) 제가 다니는 학교", "제가 다니던 학교", "Kebiasaan masa lalu yang sudah tidak berlaku memakai -던; -는 berarti masih berlangsung sekarang."],
    ],
    topik: "Bacaan TOPIK II (kenangan, narasi) dan soal tata bahasa -던 vs -았/었던.",
    drills: [
      ["어렸을 때 자주 ___ 공원이에요. (놀다)", "놀던", ["논던", "놀았던던", "노는던"], "Kebiasaan masa lalu → 놀던."],
      ["아까 ___ 커피 어디 갔지? (마시다)", "마시던", ["마셨는", "마시는던", "마신던"], "Tadi sedang diminum (belum habis) → 마시던."],
    ],
  },

  "3:-았/었던": {
    form: [
      "Batang + -았/었던 + kata benda: 갔던 곳, 먹었던 음식",
      "Kejadian lampau yang sudah selesai; sering berupa kejadian satu kali, atau keadaan yang sekarang sudah tidak berlaku",
      "Kata sifat: -았/었던 (keadaan dulu yang sudah berubah: 조용했던 동네)",
    ],
    examples: [
      ["작년에 {갔던} 제주도가 정말 좋았어요.", "Jeju yang saya kunjungi tahun lalu bagus sekali."],
      ["처음 {만났던} 날을 기억해요?", "Ingat hari kita pertama bertemu?"],
      ["데뷔 때 {입었던} 의상을 다시 입었어요.", "Mereka memakai lagi kostum yang dipakai saat debut."],
      ["{조용했던} 동네가 지금은 관광지가 됐어요.", "Lingkungan yang dulu sepi sekarang jadi tempat wisata."],
    ],
    compare: [
      ["-던", "-던 = berulang atau belum selesai; -았/었던 = sudah selesai."],
    ],
    mistakes: [
      ["작년에 갔는 곳", "작년에 갔던 곳", "Lampau + kata benda memakai -았/었던 atau -(으)ㄴ, bukan -았는."],
      ["어제 먹었던 빵을 지금 또 먹고 있어요. (maksud: roti yang belum habis)", "어제 먹던 빵을 지금 또 먹고 있어요.", "Yang belum selesai memakai -던."],
    ],
    topik: "Bacaan narasi dan wawancara (가장 기억에 남았던 경험은 …).",
    drills: [
      ["이 사진은 신혼여행 때 ___ 곳이에요. (가다)", "갔던", ["갔는", "가던던", "갈던"], "Sudah selesai → 갔던."],
      ["예전에 ___ 회사에 다시 지원했어요. (일하다)", "일했던", ["일했는", "일할던", "일하었던"], "Sudah tidak bekerja di sana → 일했던."],
    ],
  },

  "3:-(으)ㄴ/는 대로": {
    form: [
      "Kata kerja sekarang + -는 대로; lampau + -(으)ㄴ 대로: 들은 대로, 말한 대로",
      "Arti 1: sesuai dengan (매니저님이 말씀하신 대로 준비했어요)",
      "Arti 2: begitu … (segera): 도착하는 대로 연락할게요",
      "Kata benda + 대로, menempel: 계획대로, 약속대로",
    ],
    examples: [
      ["선생님이 {가르쳐 주신 대로} 다시 해 보세요.", "Coba lagi sesuai yang diajarkan guru."],
      ["회의가 {끝나는 대로} 전화드리겠습니다.", "Begitu rapat selesai, saya akan menelepon Anda."],
      ["모든 일이 {계획대로} 잘 진행됐어요.", "Semua berjalan lancar sesuai rencana."],
      ["{느끼는 대로} 솔직하게 말해 주세요.", "Tolong katakan dengan jujur sesuai yang kamu rasakan."],
    ],
    compare: [
      ["-자마자", "-자마자 = begitu … langsung (sudah terjadi atau kebiasaan); -는 대로 'begitu' lebih untuk janji/rencana ke depan."],
    ],
    mistakes: [
      ["계획 대로 했어요.", "계획대로 했어요.", "Setelah kata benda, 대로 ditulis menempel."],
      ["(maksud: begitu sampai) 도착한 대로 연락할게요.", "도착하는 대로 연락할게요.", "Arti 'begitu …' selalu memakai -는 대로."],
    ],
    topik: "Bacaan dan listening TOPIK II (instruksi, janji kerja: 확인하는 대로 연락드리겠습니다).",
    drills: [
      ["결과가 ___ 알려 드릴게요. (나오다)", "나오는 대로", ["나온 대로서", "나오는대 로", "나올 대로"], "'Begitu keluar' → -는 대로."],
      ["설명서에 ___ 조립했어요. (쓰여 있다)", "쓰여 있는 대로", ["쓰여 있은 대로", "쓰여 있을 대로", "쓰여 있는대로서"], "있다 → -는 대로."],
    ],
  },

  "3:-도록": {
    form: [
      "Batang + -도록, tanpa peduli batchim: 볼 수 있도록, 늦지 않도록",
      "Arti 1: agar/supaya (tujuan): 잊지 않도록 메모했어요",
      "Arti 2: sampai (batas waktu atau taraf): 밤늦도록 일했어요",
      "Perintah halus: -도록 하세요 (= silakan pastikan …)",
    ],
    examples: [
      ["감기에 {걸리지 않도록} 조심하세요.", "Hati-hati supaya tidak kena flu."],
      ["모두가 {이해할 수 있도록} 쉽게 설명했어요.", "Saya menjelaskan dengan mudah agar semua bisa mengerti."],
      ["{밤늦도록} 안무 연습을 했어요.", "Mereka berlatih koreografi sampai larut malam."],
      ["내일까지 서류를 {제출하도록 하세요}.", "Pastikan menyerahkan dokumennya paling lambat besok."],
    ],
    compare: [
      ["-게 (tujuan)", "Makna sama ('supaya'); -도록 lebih formal, -게 lebih sering di percakapan."],
      ["-기 위해서 / 을/를 위해서", "-기 위해서 = demi tujuan yang ingin dicapai subjek sendiri; -도록 sering untuk hasil yang diharapkan (orang lain bisa …)."],
    ],
    mistakes: [
      ["잊지 않기도록 적었어요.", "잊지 않도록 적었어요.", "Batang langsung + -도록."],
    ],
    topik: "Bacaan TOPIK II (pengumuman, petunjuk: … 하도록 하십시오) dan esai.",
    drills: [
      ["뒤에 있는 사람도 잘 ___ 크게 말했어요. (들리다)", "들리도록", ["들리기도록", "들렸도록", "들리는도록"], "Batang + 도록."],
      ["실수하지 ___ 다시 확인하세요. (않다)", "않도록", ["않기도록", "안도록", "않는도록"], "않다 + 도록 → 않도록."],
    ],
  },

  "3:-게 (tujuan)": {
    form: [
      "Batang kata kerja/sifat + -게: 들리게, 늦지 않게, 편하게",
      "Arti: supaya/agar (tujuan atau hasil yang diharapkan)",
      "Sering diikuti permintaan: -게 해 주세요, -게 크게 말해 주세요",
    ],
    examples: [
      ["아이가 {먹을 수 있게} 작게 잘라 주세요.", "Tolong potong kecil-kecil supaya anak bisa memakannya."],
      ["{늦지 않게} 일찍 출발하세요.", "Berangkatlah lebih awal supaya tidak terlambat."],
      ["모두 {볼 수 있게} 화면을 크게 해 주세요.", "Tolong besarkan layarnya supaya semua bisa melihat."],
      ["팬들이 {기억할 수 있게} 쉬운 응원법을 만들었어요.", "Mereka membuat fanchant yang mudah supaya fans bisa mengingatnya."],
    ],
    compare: [
      ["-도록", "Makna sama; -도록 lebih formal dan tertulis."],
      ["-게 하다", "-게 하다 = menyuruh/membuat orang melakukan (kausatif), bukan 'supaya'."],
    ],
    mistakes: [
      ["늦지 않기게 일찍 가요.", "늦지 않게 일찍 가요.", "Batang langsung + -게."],
    ],
    topik: "Dialog listening TOPIK II (permintaan agar sesuatu bisa dilakukan) dan soal tata bahasa -게 vs -도록.",
    drills: [
      ["잘 ___ 천천히 말해 주세요. (알아듣다)", "알아듣게", ["알아들게", "알아듣기게", "알아들어게"], "Batang + 게: 알아듣게 (ㄷ tidak berubah sebelum konsonan)."],
      ["감기에 걸리지 ___ 옷을 따뜻하게 입으세요. (않다)", "않게", ["않기게", "안게", "않아게"], "않다 + 게 → 않게."],
    ],
  },

  "3:-(으)ㄹ수록": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ수록; berbatchim lain + -을수록",
      "Ditulis menempel: 공부할수록, 많을수록",
      "Sering lengkap: -(으)면 -(으)ㄹ수록 (보면 볼수록)",
      "Arti: semakin … semakin …",
    ],
    examples: [
      ["이 노래는 {들으면 들을수록} 좋아요.", "Lagu ini semakin didengar semakin bagus."],
      ["연습을 {많이 할수록} 실력이 늘어요.", "Semakin banyak berlatih, kemampuan semakin meningkat."],
      ["나이가 {들수록} 시간이 빨리 가요.", "Semakin tua, waktu terasa semakin cepat."],
      ["준비 기간이 {길수록} 결과가 좋아요.", "Semakin lama masa persiapannya, hasilnya semakin bagus."],
    ],
    compare: [
      ["-(으)면", "-(으)면 = jika; -(으)ㄹ수록 = semakin."],
    ],
    mistakes: [
      ["공부할 수록 재미있어요.", "공부할수록 재미있어요.", "-(으)ㄹ수록 ditulis menempel, tanpa spasi."],
      ["보면 보을수록 좋아요.", "보면 볼수록 좋아요.", "Tanpa batchim + ㄹ수록."],
    ],
    topik: "Esai TOPIK II (… 할수록 …) dan bacaan tentang hubungan sebab-akibat bertingkat.",
    drills: [
      ["사람이 ___ 더 재미있어요. (많다)", "많을수록", ["많을 수록", "많는수록", "많수록"], "Berbatchim + 을수록, menempel."],
      ["한국어는 배우면 ___ 어려워요. (배우다)", "배울수록", ["배울 수록", "배우을수록", "배운수록"], "Tanpa batchim + ㄹ수록."],
    ],
  },

  "3:-(으)ㄴ/는 반면에": {
    form: [
      "Kata kerja sekarang + -는 반면에; lampau + -(으)ㄴ 반면에",
      "Kata sifat + -(으)ㄴ 반면에 (싼 반면에); 있다/없다 + -는 반면에",
      "Kata benda + 인 반면에",
      "에 boleh dilesapkan: -는 반면. Dua sisi yang berlawanan dari satu hal, atau dua hal yang dikontraskan",
    ],
    examples: [
      ["이 휴대폰은 {가벼운 반면에} 배터리가 빨리 닳아요.", "Ponsel ini ringan, sebaliknya baterainya cepat habis."],
      ["언니는 키가 {큰 반면에} 저는 작아요.", "Kakak tinggi, sedangkan saya pendek."],
      ["수출은 {증가한 반면} 수입은 감소했다.", "Ekspor meningkat, sebaliknya impor menurun."],
      ["이 일은 {힘든 반면에} 보람이 있어요.", "Pekerjaan ini berat, tapi sebaliknya memberi kepuasan."],
    ],
    compare: [
      ["-지만", "-지만 kontras umum; -(으)ㄴ/는 반면에 lebih formal dan menekankan dua sisi yang bertolak belakang."],
    ],
    mistakes: [
      ["싸는 반면에 품질이 나빠요.", "싼 반면에 품질이 나빠요.", "Kata sifat memakai -(으)ㄴ 반면에."],
    ],
    topik: "Sangat penting untuk menulis 53 (membandingkan data grafik: 증가한 반면 감소했다) dan esai 54.",
    drills: [
      ["남성은 ___ 여성은 감소했다. (증가하다, lampau)", "증가한 반면", ["증가하는 반면했다", "증가했는 반면", "증가할 반면"], "Lampau → -(으)ㄴ 반면."],
      ["이 동네는 교통이 ___ 집값이 비싸요. (편리하다)", "편리한 반면에", ["편리하는 반면에", "편리했는 반면에", "편리할 반면에"], "Kata sifat → -(으)ㄴ 반면에."],
    ],
  },

  "3:-는 대신에": {
    form: [
      "Kata kerja + -는 대신에 (sebagai ganti melakukan …): 사는 대신에 빌려요",
      "Kata sifat/kejadian lampau + -(으)ㄴ 대신에 (gajinya kecil, sebagai gantinya …)",
      "Kata benda + 대신에: 커피 대신에 차",
      "에 boleh dilesapkan: -는 대신",
    ],
    examples: [
      ["택시를 {타는 대신에} 걸어서 갔어요.", "Sebagai ganti naik taksi, saya jalan kaki."],
      ["오늘 야근을 {하는 대신에} 내일 쉬기로 했어요.", "Sebagai ganti lembur hari ini, saya memutuskan libur besok."],
      ["{커피 대신에} 녹차를 마셔요.", "Saya minum teh hijau sebagai ganti kopi."],
      ["이 집은 {좁은 대신에} 역에서 가까워요.", "Rumah ini sempit, tapi sebagai gantinya dekat stasiun."],
    ],
    compare: [
      ["-(으)ㄴ/는 반면에", "-반면에 hanya membandingkan dua sisi; -대신에 menyiratkan pertukaran (kehilangan satu, dapat yang lain)."],
    ],
    mistakes: [
      ["커피를 대신에 차를 마셔요.", "커피 대신에 차를 마셔요.", "Kata benda langsung + 대신에, tanpa 을/를."],
    ],
    topik: "Bacaan dan esai TOPIK II tentang pilihan dan kompromi.",
    drills: [
      ["책을 ___ 도서관에서 빌렸어요. (사다)", "사는 대신에", ["산 대신에서", "사을 대신에", "살 대신에"], "Kata kerja → -는 대신에."],
      ["점심에 ___ 샐러드를 먹었어요. (밥)", "밥 대신에", ["밥을 대신에", "밥인 대신에", "밥의 대신에서"], "Kata benda + 대신에."],
    ],
  },

  "3:-(으)ㄴ/는데도": {
    form: [
      "Kata kerja sekarang + -는데도; lampau + -았/었는데도",
      "Kata sifat + -(으)ㄴ데도 (바쁜데도); kata benda + 인데도",
      "Arti: meskipun (kenyataannya sudah …), hasilnya tidak sesuai harapan",
    ],
    examples: [
      ["열심히 {공부했는데도} 시험에 떨어졌어요.", "Meskipun sudah belajar keras, saya gagal ujian."],
      ["{바쁜데도} 와 줘서 고마워요.", "Terima kasih sudah datang meskipun sibuk."],
      ["{밤인데도} 거리에 사람이 많아요.", "Meskipun malam, jalanan masih ramai."],
      ["몇 번이나 {설명했는데도} 이해를 못 해요.", "Meskipun sudah dijelaskan berkali-kali, dia tetap tidak mengerti."],
    ],
    compare: [
      ["-아/어도", "-아/어도 bisa untuk andaian; -는데도 hanya untuk kenyataan yang sudah terjadi."],
      ["-더라도", "-더라도 = sekalipun (andaian kuat)."],
    ],
    mistakes: [
      ["바쁘는데도 왔어요.", "바쁜데도 왔어요.", "Kata sifat memakai -(으)ㄴ데도."],
    ],
    topik: "Bacaan TOPIK II (hasil yang bertentangan dengan usaha) dan soal tata bahasa.",
    drills: [
      ["여러 번 ___ 아무도 안 받았어요. (전화하다, lampau)", "전화했는데도", ["전화한데도", "전화했은데도", "전화하는데도했어요"], "Lampau → -았/었는데도."],
      ["날씨가 ___ 반팔을 입었어요. (춥다)", "추운데도", ["춥는데도", "춥은데도", "추워는데도"], "Kata sifat ㅂ → 추운데도."],
    ],
  },

  "3:-아/어도": {
    form: [
      "Bentuk -아/어 + 도: 바빠도, 먹어도, 해도",
      "Arti: walaupun / meskipun",
      "Sering dengan 아무리 (sesering/sebanyak apa pun): 아무리 바빠도",
      "Kata benda: -이어도/여도 (학생이어도, 주말이어도)",
    ],
    examples: [
      ["비가 {와도} 콘서트는 해요.", "Walaupun hujan, konsernya tetap berlangsung."],
      ["아무리 {피곤해도} 매일 단어를 외워요.", "Secapek apa pun, saya menghafal kosakata setiap hari."],
      ["{주말이어도} 회사에 가야 해요.", "Walaupun akhir pekan, saya harus ke kantor."],
      ["몇 번을 {들어도} 질리지 않는 노래예요.", "Lagu yang tidak bikin bosan walau didengar berkali-kali."],
    ],
    compare: [
      ["-더라도", "-더라도 lebih kuat sebagai andaian ('sekalipun')."],
      ["-아도/어도 되다", "Bentuknya sama, tetapi -아도 되다 berarti 'boleh'."],
    ],
    mistakes: [
      ["아무리 바쁘어도 와요.", "아무리 바빠도 와요.", "바쁘다 tak beraturan ㅡ: 바빠도."],
      ["비가 오아도 가요.", "비가 와도 가요.", "오 + 아 melebur → 와도."],
    ],
    topik: "Sangat sering di semua soal TOPIK II; 아무리 -아/어도 adalah ungkapan wajib.",
    drills: [
      ["아무리 ___ 포기하지 않을 거예요. (힘들다)", "힘들어도", ["힘들아도", "힘드어도", "힘들도"], "힘들 bervokal ㅡ → 힘들어도."],
      ["시간이 ___ 꼭 연락하세요. (없다)", "없어도", ["없아도", "없도", "없으어도"], "없 + 어도."],
    ],
  },

  "3:-더라도": {
    form: [
      "Batang + -더라도: 힘들더라도, 실패하더라도",
      "Lampau: -았/었더라도",
      "Kata benda: -(이)더라도 (학생이더라도)",
      "Arti: sekalipun / walaupun seandainya (andaian kuat, sering hal yang belum terjadi)",
    ],
    examples: [
      ["시간이 {걸리더라도} 제대로 하는 게 좋아요.", "Sekalipun makan waktu, lebih baik dikerjakan dengan benar."],
      ["{실패하더라도} 다시 도전할 거예요.", "Sekalipun gagal, saya akan mencoba lagi."],
      ["무슨 일이 {있더라도} 약속은 지켜야 해요.", "Apa pun yang terjadi, janji harus ditepati."],
      ["{바쁘더라도} 식사는 거르지 마세요.", "Sekalipun sibuk, jangan lewatkan makan."],
    ],
    compare: [
      ["-아/어도", "Lebih umum; -더라도 lebih menekankan andaian yang sulit atau ekstrem."],
      ["-(으)ㄴ/는데도", "-는데도 hanya untuk kenyataan yang sudah terjadi."],
    ],
    mistakes: [
      ["힘든더라도 참으세요.", "힘들더라도 참으세요.", "Batang langsung + -더라도."],
    ],
    topik: "Bacaan dan esai TOPIK II untuk menyatakan sikap tegas (… 하더라도 …해야 한다).",
    drills: [
      ["___ 끝까지 해 보세요. (어렵다)", "어렵더라도", ["어려운더라도", "어려워더라도", "어렵드라도"], "Batang + 더라도."],
      ["비가 ___ 행사는 예정대로 진행됩니다. (오다)", "오더라도", ["와더라도", "온더라도", "오드라도"], "Batang + 더라도."],
    ],
  },

  "3:-(으)ㄹ 만하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 만하다; berbatchim lain + -을 만하다",
      "Arti 1: layak / pantas (볼 만한 영화 = film yang layak ditonton)",
      "Arti 2: masih bisa diterima (먹을 만해요 = lumayan bisa dimakan)",
      "Sebelum kata benda: -(으)ㄹ 만한 (갈 만한 곳)",
    ],
    examples: [
      ["서울에서 {가 볼 만한} 곳을 추천해 주세요.", "Tolong rekomendasikan tempat di Seoul yang layak dikunjungi."],
      ["이번 앨범은 정말 {들을 만해요}.", "Album kali ini benar-benar layak didengar."],
      ["좀 맵지만 {먹을 만해요}.", "Agak pedas, tapi masih bisa dimakan."],
      ["그 사람은 {믿을 만한} 사람이에요.", "Orang itu bisa dipercaya."],
    ],
    compare: [
      ["-(으)ㄹ 수 있다/없다", "-(으)ㄹ 수 있다 = bisa; -(으)ㄹ 만하다 = layak/pantas."],
    ],
    mistakes: [
      ["볼 만하는 영화", "볼 만한 영화", "Sebelum kata benda: -(으)ㄹ 만한."],
      ["읽 만해요.", "읽을 만해요.", "Batang berbatchim + -을 만하다."],
    ],
    topik: "Bacaan TOPIK II (ulasan dan rekomendasi) dan listening.",
    drills: [
      ["이 책은 한번 ___. (읽다)", "읽을 만해요", ["읽 만해요", "읽는 만해요", "읽을 만하아요"], "Berbatchim + 을 만해요."],
      ["제주도에는 ___ 곳이 많아요. (가 보다)", "가 볼 만한", ["가 볼 만하는", "가 보을 만한", "가 본 만한"], "Sebelum kata benda → -(으)ㄹ 만한."],
    ],
  },

  "3:-(으)ㄴ/는 척하다": {
    form: [
      "Kata kerja sekarang + -는 척하다; lampau + -(으)ㄴ 척하다",
      "Kata sifat + -(으)ㄴ 척하다 (괜찮은 척하다)",
      "Kata benda + 인 척하다 (학생인 척하다)",
      "Arti: pura-pura; 척 bisa diganti 체 (-는 체하다)",
    ],
    examples: [
      ["피곤했지만 {괜찮은 척했어요}.", "Saya capek, tapi pura-pura baik-baik saja."],
      ["동생이 {자는 척하고} 있어요.", "Adik sedang pura-pura tidur."],
      ["그 사람을 봤는데 {못 본 척했어요}.", "Saya melihat orang itu, tapi pura-pura tidak melihat."],
      ["{전문가인 척하지} 마세요.", "Jangan sok jadi ahli."],
    ],
    compare: [
      ["-아/어 보이다", "-아/어 보이다 = terlihat (kesan nyata); -는 척하다 = sengaja berpura-pura."],
    ],
    mistakes: [
      ["아프는 척했어요.", "아픈 척했어요.", "Kata sifat memakai -(으)ㄴ 척하다."],
      ["어제 못 보는 척했어요. (maksud: pura-pura tidak melihat kejadian kemarin)", "어제 못 본 척했어요.", "Pura-pura atas kejadian yang sudah terjadi memakai -(으)ㄴ 척."],
    ],
    topik: "Bacaan narasi dan listening TOPIK II tentang sikap tokoh.",
    drills: [
      ["모르는데 ___. (알다)", "아는 척했어요", ["알는 척했어요", "안 척했어요", "알을 척했어요"], "알다 + -는 척 → 아는 척 (ㄹ hilang)."],
      ["슬펐지만 ___. (기쁘다)", "기쁜 척했어요", ["기쁘는 척했어요", "기뻐 척했어요", "기쁠 척했어요"], "Kata sifat → 기쁜 척."],
    ],
  },

  "3:-(으)ㄹ 뻔하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 뻔하다; berbatchim lain + -을 뻔하다",
      "Hampir selalu lampau: -(으)ㄹ 뻔했어요; sebelum kata benda: -(으)ㄹ 뻔한 (죽을 뻔한 경험)",
      "Arti: hampir saja … (tetapi akhirnya tidak terjadi)",
      "Sering dengan 하마터면 (hampir saja): 하마터면 늦을 뻔했어요",
    ],
    examples: [
      ["하마터면 지하철을 {놓칠 뻔했어요}.", "Hampir saja saya ketinggalan subway."],
      ["너무 맛있어서 혼자 다 {먹을 뻔했어요}.", "Saking enaknya, hampir saja saya habiskan sendirian."],
      ["발표 날짜를 {잊어버릴 뻔했어요}.", "Hampir saja saya lupa tanggal presentasi."],
      ["무대에서 {넘어질 뻔했는데} 다행히 괜찮았어요.", "Hampir jatuh di panggung, untungnya tidak apa-apa."],
    ],
    compare: [
      ["-고 말다", "-고 말다 = akhirnya benar-benar terjadi; -(으)ㄹ 뻔하다 = hampir terjadi, tetapi tidak."],
    ],
    mistakes: [
      ["늦을 뻔해요.", "늦을 뻔했어요.", "Pola ini hampir selalu dalam bentuk lampau."],
      ["(maksud: benar-benar jatuh) 넘어질 뻔했어요. 무릎을 다쳤어요.", "넘어졌어요. 무릎을 다쳤어요.", "-(으)ㄹ 뻔하다 berarti tidak jadi terjadi."],
    ],
    topik: "Bacaan narasi dan listening TOPIK II (kejadian nyaris celaka).",
    drills: [
      ["늦잠을 자서 비행기를 ___. (놓치다)", "놓칠 뻔했어요", ["놓친 뻔했어요", "놓치을 뻔했어요", "놓칠 뻔해어요"], "Tanpa batchim + ㄹ 뻔했어요."],
      ["뜨거운 커피를 ___. (쏟다)", "쏟을 뻔했어요", ["쏟ㄹ 뻔했어요", "쏟는 뻔했어요", "쏟을 번했어요"], "Berbatchim + 을 뻔했어요."],
    ],
  },

  "3:-기는 하지만": {
    form: [
      "Batang + -기는 하지만: 비싸기는 하지만, 먹기는 하지만",
      "Lampau: -기는 했지만 (가기는 했지만)",
      "Bentuk lisan: -긴 하지만 / -긴 한데",
      "Arti: memang … (mengakui), tetapi …",
    ],
    examples: [
      ["한국어가 {어렵기는 하지만} 재미있어요.", "Bahasa Korea memang sulit, tapi menyenangkan."],
      ["콘서트에 {가기는 했지만} 자리가 너무 멀었어요.", "Saya memang pergi ke konser, tapi kursinya terlalu jauh."],
      ["그 일을 {하긴 하는데} 아직 익숙하지 않아요.", "Saya memang mengerjakannya, tapi belum terbiasa."],
      ["{피곤하기는 하지만} 기분은 좋아요.", "Memang capek, tapi perasaan saya senang."],
    ],
    compare: [
      ["-지만", "-지만 kontras biasa; -기는 하지만 menambahkan nuansa 'saya akui memang …'."],
    ],
    mistakes: [
      ["비싸지는 하지만 좋아요.", "비싸기는 하지만 좋아요.", "Bentuknya -기는 하지만."],
      ["어제 갔기는 했지만 …", "어제 가기는 했지만 …", "Lampau diletakkan pada 하다: -기는 했지만."],
    ],
    topik: "Bacaan dan listening TOPIK II (pendapat seimbang), juga esai untuk mengakui sisi lawan.",
    drills: [
      ["이 옷은 ___ 디자인이 예뻐요. (비싸다)", "비싸기는 하지만", ["비싼기는 하지만", "비싸기는 한지만", "비싸지는 하지만"], "Batang + 기는 하지만."],
      ["어제 그 영화를 ___ 기억이 잘 안 나요. (보다, lampau)", "보기는 했지만", ["봤기는 했지만", "보기는 하지만했어요", "본기는 했지만"], "Lampau pada 하다: 보기는 했지만."],
    ],
  },

  "3:-다고 하다": {
    form: [
      "Kata kerja sekarang: tanpa batchim + -ㄴ다고 (간다고), berbatchim + -는다고 (먹는다고)",
      "Lampau: -았/었다고 (갔다고); akan: -(으)ㄹ 거라고 / -겠다고",
      "Kata sifat + -다고 (바쁘다고); kata benda + -(이)라고 (학생이라고)",
      "Mengutip pernyataan orang lain secara tidak langsung: 'katanya' / 'dia bilang'",
    ],
    examples: [
      ["매니저님이 회의가 3시에 {시작한다고 했어요}.", "Manajer bilang rapatnya mulai jam tiga."],
      ["친구가 요즘 많이 {바쁘다고 했어요}.", "Teman bilang akhir-akhir ini dia sangat sibuk."],
      ["뉴스에서 내일 비가 {올 거라고 했어요}.", "Di berita katanya besok akan hujan."],
      ["그 사람은 자기가 {가수라고 했어요}.", "Orang itu bilang dirinya penyanyi."],
    ],
    compare: [
      ["Kutipan singkat (-대요/-래요/-재요/-냬요)", "Bentuk ringkas di percakapan: 간다고 해요 → 간대요."],
      ["-냐고 하다", "Untuk mengutip pertanyaan."],
    ],
    mistakes: [
      ["친구가 내일 오다고 했어요.", "친구가 내일 온다고 했어요.", "Kata kerja sekarang memakai -ㄴ/는다고, bukan -다고."],
      ["민지 씨가 학생이다고 했어요.", "민지 씨가 학생이라고 했어요.", "Kata benda memakai -(이)라고."],
    ],
    topik: "Sangat sering di listening dan bacaan TOPIK II (menyampaikan perkataan orang lain). Dasar untuk semua bentuk kutipan.",
    drills: [
      ["동생이 지금 밥을 ___. (먹다)", "먹는다고 했어요", ["먹다고 했어요", "먹은다고 했어요", "먹는다고 해어요"], "Kata kerja berbatchim sekarang → 먹는다고."],
      ["선배가 오늘 ___. (피곤하다)", "피곤하다고 했어요", ["피곤한다고 했어요", "피곤하라고 했어요", "피곤하는다고 했어요"], "Kata sifat → -다고."],
      ["그분이 새로 온 ___. (팀장이다)", "팀장이라고 했어요", ["팀장이다고 했어요", "팀장한다고 했어요", "팀장라고 했어요"], "Kata benda berbatchim → 이라고."],
    ],
  },

  "3:-냐고 하다": {
    form: [
      "Kata kerja/sifat + -냐고 (gaya formal/tulisan: kata kerja + -느냐고)",
      "Lampau: -았/었냐고 (갔냐고)",
      "Kata benda + -(이)냐고 (학생이냐고)",
      "Kata kerja yang umum dipakai: 묻다, 물어보다, 하다",
    ],
    examples: [
      ["친구가 저한테 {배고프냐고 물어봤어요}.", "Teman bertanya apakah saya lapar."],
      ["면접관이 왜 우리 회사에 {지원했냐고 물었어요}.", "Pewawancara bertanya kenapa saya melamar ke perusahaan mereka."],
      ["팬들이 다음 앨범은 {언제 나오냐고 물어봐요}.", "Para fans bertanya kapan album berikutnya keluar."],
      ["선생님이 제가 {인도네시아 사람이냐고 하셨어요}.", "Guru bertanya apakah saya orang Indonesia."],
    ],
    compare: [
      ["-다고 하다", "Untuk mengutip pernyataan."],
      ["-(으)ㄴ/는지", "-(으)ㄴ/는지 = pertanyaan tersisip tanpa mengutip ucapan (언제 오는지 몰라요)."],
    ],
    mistakes: [
      ["친구가 저한테 배고파냐고 물었어요.", "친구가 저한테 배고프냐고 물었어요.", "Batang langsung + -냐고."],
      ["학생냐고 물었어요.", "학생이냐고 물었어요.", "Kata benda berbatchim + 이냐고."],
    ],
    topik: "Listening TOPIK II (menyampaikan pertanyaan orang lain) dan wawancara (… 냐고 물어보셨는데요).",
    drills: [
      ["동생이 저한테 어디에 ___. (가다)", "가냐고 물었어요", ["간냐고 물었어요", "가다냐고 물었어요", "가라고냐 물었어요"], "Kata kerja + 냐고."],
      ["엄마가 저한테 ___. (괜찮다)", "괜찮냐고 물으셨어요", ["괜찮다고냐 물으셨어요", "괜찮이냐고 물으셨어요", "괜찮아냐고 물으셨어요"], "Batang + 냐고."],
    ],
  },

  "3:-자고 하다": {
    form: [
      "Kata kerja + -자고 하다: 가자고 했어요, 먹자고 했어요",
      "Negatif: -지 말자고 하다",
      "Mengutip ajakan (-(으)ㅂ시다, -(으)ㄹ까요?, -자)",
    ],
    examples: [
      ["동료가 같이 커피를 {마시자고 했어요}.", "Rekan kerja mengajak minum kopi bersama."],
      ["친구가 주말에 콘서트에 {가자고 했어요}.", "Teman mengajak pergi ke konser akhir pekan."],
      ["팀장님이 오늘은 일찍 {퇴근하자고 하셨어요}.", "Ketua tim mengajak pulang lebih awal hari ini."],
      ["멤버들이 서로 {싸우지 말자고 약속했어요}.", "Para member berjanji untuk tidak bertengkar."],
    ],
    compare: [
      ["-(으)라고 하다", "-(으)라고 = menyuruh orang lain; -자고 = mengajak (bersama-sama)."],
    ],
    mistakes: [
      ["친구가 같이 먹자라고 했어요.", "친구가 같이 먹자고 했어요.", "Bentuknya -자고, tanpa 라."],
      ["같이 안 가자고 했어요. (maksud: mengajak jangan pergi)", "같이 가지 말자고 했어요.", "Ajakan negatif memakai -지 말자고."],
    ],
    topik: "Listening TOPIK II: menyampaikan ajakan pihak ketiga.",
    drills: [
      ["친구가 내일 같이 ___. (공부하다)", "공부하자고 했어요", ["공부하자라고 했어요", "공부한자고 했어요", "공부하재고 했어요"], "Kata kerja + 자고."],
      ["선배가 오늘은 야근을 ___. (하다, jangan)", "하지 말자고 했어요", ["하지 말자라고 했어요", "하지 말라자고 했어요", "하자지 말고 했어요"], "Ajakan negatif → -지 말자고."],
    ],
  },

  "3:-(으)라고 하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -라고: 가라고, 만들라고",
      "Batang berbatchim lain + -으라고: 읽으라고",
      "Larangan: -지 말라고",
      "Meminta untuk saya: -아/어 달라고 (도와 달라고); untuk orang lain: -아/어 주라고",
    ],
    examples: [
      ["의사 선생님이 푹 {쉬라고 하셨어요}.", "Dokter menyuruh saya istirahat yang cukup."],
      ["매니저님이 내일 일찍 {오라고 했어요}.", "Manajer menyuruh datang lebih awal besok."],
      ["엄마가 밤에 라면을 {먹지 말라고 했어요}.", "Ibu melarang makan ramyeon malam-malam."],
      ["친구가 저한테 숙제를 {도와 달라고 했어요}.", "Teman minta saya membantu PR-nya."],
    ],
    compare: [
      ["-자고 하다", "Untuk mengutip ajakan."],
      ["-다고 하다", "Untuk mengutip pernyataan."],
    ],
    mistakes: [
      ["친구가 저한테 도와주라고 했어요. (maksud: minta tolong untuk dirinya)", "친구가 저한테 도와 달라고 했어요.", "Jika yang meminta adalah penerima bantuan, pakai -아/어 달라고."],
      ["선생님이 책을 읽라고 하셨어요.", "선생님이 책을 읽으라고 하셨어요.", "Batang berbatchim + -으라고."],
    ],
    topik: "Sangat sering di listening TOPIK II (instruksi dari atasan, dokter, guru).",
    drills: [
      ["팀장님이 보고서를 다시 ___. (쓰다)", "쓰라고 하셨어요", ["쓰으라고 하셨어요", "써라고 하셨어요", "쓴다고라 하셨어요"], "Tanpa batchim + 라고."],
      ["친구가 저한테 돈을 좀 ___. (빌려주다, untuk dirinya)", "빌려 달라고 했어요", ["빌려주라고 달라 했어요", "빌려 주다고 했어요", "빌리어 달다고 했어요"], "Minta untuk diri sendiri → -아/어 달라고."],
    ],
  },

  "3:-다면서요?": {
    form: [
      "Kata kerja sekarang + -ㄴ/는다면서요? (간다면서요?, 먹는다면서요?)",
      "Lampau: -았/었다면서요?; kata sifat + -다면서요?",
      "Kata benda + -(이)라면서요?",
      "Mengonfirmasi informasi yang didengar dari orang lain: 'katanya …, benar?'. Santai: -다며?",
    ],
    examples: [
      ["다음 주에 한국에 {간다면서요}?", "Katanya minggu depan kamu ke Korea, benar?"],
      ["이번 시험에 {합격했다면서요}? 축하해요!", "Katanya kamu lulus ujian kali ini? Selamat!"],
      ["그 식당이 그렇게 {맛있다면서요}?", "Katanya restoran itu enak banget, ya?"],
      ["민수 씨 동생이 {아이돌이라면서요}?", "Katanya adik Minsu itu idol, benar?"],
    ],
    compare: [
      ["-지요(죠)?", "-죠? mengonfirmasi hal yang diduga; -다면서요? mengonfirmasi kabar dari orang lain."],
      ["-다고 하다", "Bentuk dasar kutipan pernyataan."],
    ],
    mistakes: [
      ["다음 달에 컴백하다면서요?", "다음 달에 컴백한다면서요?", "Kata kerja sekarang memakai -ㄴ/는다면서요."],
      ["그 사람이 가수다면서요?", "그 사람이 가수라면서요?", "Kata benda memakai -(이)라면서요."],
    ],
    topik: "Dialog listening TOPIK II (pembuka percakapan dengan kabar yang didengar).",
    drills: [
      ["요즘 한국어를 ___? (배우다)", "배운다면서요", ["배우다면서요", "배우는다면서요", "배웠다면서요요"], "Tanpa batchim, sekarang → 배운다면서요."],
      ["새로 온 직원이 ___? (외국인이다)", "외국인이라면서요", ["외국인이다면서요", "외국인한다면서요", "외국인라면서요"], "Kata benda berbatchim → 이라면서요."],
    ],
  },

  "3:-잖아요": {
    form: [
      "Batang + -잖아요: 했잖아요, 바쁘잖아요",
      "Kata benda: -(이)잖아요 (주말이잖아요)",
      "Mengingatkan hal yang seharusnya sudah diketahui lawan bicara: 'kan …'",
      "Hati-hati: ke atasan bisa terdengar menyalahkan",
    ],
    examples: [
      ["오늘은 {주말이잖아요}. 회사 안 가도 돼요.", "Hari ini kan akhir pekan. Tidak perlu ke kantor."],
      ["제가 어제 {말했잖아요}.", "Saya kan sudah bilang kemarin."],
      ["그 노래 {유명하잖아요}. 다들 알아요.", "Lagu itu kan terkenal. Semua orang tahu."],
      ["밖에 비가 {오잖아요}. 우산 가져가세요.", "Di luar kan hujan. Bawa payung."],
    ],
    compare: [
      ["-거든요", "-거든요 = memberi alasan yang lawan bicara belum tahu; -잖아요 = mengingatkan hal yang sudah diketahui."],
    ],
    mistakes: [
      ["(menjelaskan hal baru) 제가 내일 출장 가잖아요.", "제가 내일 출장 가거든요.", "Untuk informasi yang lawan bicara belum tahu, pakai -거든요."],
      ["주말잖아요.", "주말이잖아요.", "Kata benda berbatchim + 이잖아요."],
    ],
    topik: "Dialog listening TOPIK II: petunjuk tentang informasi bersama dan perasaan pembicara.",
    drills: [
      ["어제 제가 ___. 기억 안 나요? (말하다, lampau)", "말했잖아요", ["말하잖았어요", "말한잖아요", "말했자나요"], "Lampau + 잖아요. Ejaan 잖아요, bukan 자나요."],
      ["오늘은 ___. 은행이 문을 안 열어요. (일요일이다)", "일요일이잖아요", ["일요일잖아요", "일요일이자나요", "일요일인잖아요"], "Kata benda berbatchim + 이잖아요."],
    ],
  },

  "3:-거든요": {
    form: [
      "Batang + -거든요: 많거든요, 했거든요",
      "Kata benda: -(이)거든요 (생일이거든요)",
      "Memberi alasan atau latar yang lawan bicara belum tahu: 'soalnya …'",
      "Juga membuka cerita: 제가 어제 콘서트에 갔거든요. 그런데 …",
    ],
    examples: [
      ["오늘은 일찍 가야 해요. 동생 {생일이거든요}.", "Hari ini saya harus pulang cepat. Soalnya adik saya ulang tahun."],
      ["저 이 노래 정말 좋아해요. 제 최애 {곡이거든요}.", "Saya suka sekali lagu ini. Soalnya ini lagu favorit saya."],
      ["어제 잠을 못 잤어요. 옆집이 {시끄러웠거든요}.", "Semalam saya tidak bisa tidur. Soalnya tetangga berisik."],
      ["제가 요즘 한국어를 {배우고 있거든요}. 그래서 드라마를 자막 없이 보고 싶어요.", "Soalnya akhir-akhir ini saya sedang belajar bahasa Korea. Makanya saya ingin nonton drama tanpa subtitle."],
    ],
    compare: [
      ["-잖아요", "-잖아요 = lawan bicara sudah tahu; -거든요 = lawan bicara belum tahu."],
      ["-아서/어서 (sebab)", "-아서 di dalam satu kalimat; -거든요 alasan disampaikan setelah pernyataan."],
    ],
    mistakes: [
      ["(menjawab 왜 안 왔어요?) 아팠잖아요.", "아팠거든요.", "Lawan bicara belum tahu alasannya, jadi pakai -거든요, bukan -잖아요."],
      ["생일거든요.", "생일이거든요.", "Kata benda berbatchim + 이거든요."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II: alasan pembicara biasanya muncul dengan -거든요.",
    drills: [
      ["지금은 못 가요. 회의가 ___. (있다)", "있거든요", ["있으거든요", "있었거든요요", "있걷든요"], "Batang + 거든요."],
      ["오늘 기분이 좋아요. 월급___. (날이다)", "날이거든요", ["날거든요", "날이걸든요", "날인거든요"], "Kata benda berbatchim + 이거든요."],
    ],
  },

  "3:-(으)ㄴ/는지": {
    form: [
      "Kata kerja + -는지 (가는지); lampau + -았/었는지; akan + -(으)ㄹ지",
      "Kata sifat + -(으)ㄴ지 (큰지, 좋은지); 있다/없다 + -는지",
      "Kata benda + 인지 (학생인지)",
      "Diikuti 알다, 모르다, 궁금하다, 물어보다, 확인하다",
    ],
    examples: [
      ["공연이 몇 시에 {끝나는지} 알아요?", "Tahu pertunjukannya selesai jam berapa?"],
      ["그 사람이 누구{인지} 궁금해요.", "Saya penasaran orang itu siapa."],
      ["택배가 {도착했는지} 확인해 주세요.", "Tolong cek apakah paketnya sudah sampai."],
      ["어떤 색이 더 {예쁜지} 골라 주세요.", "Tolong pilihkan warna mana yang lebih cantik."],
    ],
    compare: [
      ["-냐고 하다", "-냐고 mengutip pertanyaan seseorang; -는지 menyisipkan pertanyaan ke dalam kalimat."],
      ["-(으)ㄹ지 모르겠다", "Bentuk -(으)ㄹ지 untuk hal yang akan datang."],
    ],
    mistakes: [
      ["어디에 가요지 몰라요.", "어디에 가는지 몰라요.", "Batang + -는지, bukan bentuk -아요."],
      ["이 옷이 크는지 모르겠어요.", "이 옷이 큰지 모르겠어요.", "Kata sifat memakai -(으)ㄴ지."],
    ],
    topik: "Sangat sering di bacaan dan listening TOPIK II; juga di email kerja (… 인지 확인 부탁드립니다).",
    drills: [
      ["회의실이 어디___ 아세요? (이다)", "인지", ["는지", "은지", "이는지"], "Kata benda (어디) + 인지."],
      ["이 음식이 얼마나 ___ 먹어 보세요. (맵다)", "매운지", ["맵는지", "맵은지", "매워는지"], "Kata sifat ㅂ → 매운지."],
    ],
  },

  "3:-(으)ㄹ지 모르겠다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ지 모르겠다; berbatchim lain + -을지 모르겠다",
      "Arti: tidak tahu apakah (akan) …; sering untuk kekhawatiran",
      "Variasi: -(으)ㄹ지 걱정이다, -(으)ㄹ지 궁금하다",
    ],
    examples: [
      ["내일 날씨가 {좋을지 모르겠어요}.", "Saya tidak tahu apakah besok cuacanya bagus."],
      ["이번 오디션에 {붙을 수 있을지 모르겠어요}.", "Saya tidak tahu apakah bisa lolos audisi kali ini."],
      ["선물을 {좋아할지 모르겠어요}.", "Saya tidak tahu apakah dia akan suka hadiahnya."],
      ["표가 아직 {남았을지 모르겠어요}.", "Saya tidak tahu apakah tiketnya masih tersisa."],
    ],
    compare: [
      ["-(으)ㄴ/는지", "-는지 untuk sekarang/lampau; -(으)ㄹ지 untuk dugaan ke depan."],
    ],
    mistakes: [
      ["제가 잘하는지 모르겠어요. (maksud: nanti)", "제가 잘할 수 있을지 모르겠어요.", "Untuk hal yang akan datang pakai -(으)ㄹ지."],
      ["받을까 모르겠어요.", "받을지 모르겠어요.", "Bentuknya -(으)ㄹ지 모르겠다."],
    ],
    topik: "Dialog listening TOPIK II (kekhawatiran pembicara) dan wawancara.",
    drills: [
      ["친구가 약속 시간에 ___. (오다)", "올지 모르겠어요", ["오을지 모르겠어요", "올까 모르겠어요", "온지 모르겠어요"], "Tanpa batchim + ㄹ지."],
      ["이 바지가 나한테 ___. (맞다)", "맞을지 모르겠어요", ["맞ㄹ지 모르겠어요", "맞을까 모르겠어요", "맞을찌 모르겠어요"], "Berbatchim + 을지."],
    ],
  },

  "3:-기 위해서 / 을/를 위해서": {
    form: [
      "Kata kerja + -기 위해서: 합격하기 위해서",
      "Kata benda + 을/를 위해서: 건강을 위해서, 팬들을 위해서",
      "서 boleh dilesapkan: -기 위해, 을/를 위해",
      "Kata sifat perlu diubah dulu: 건강하다 → 건강해지기 위해서",
    ],
    examples: [
      ["{건강을 위해서} 매일 걸어요.", "Demi kesehatan, saya berjalan kaki setiap hari."],
      ["이 앨범은 {팬들을 위해} 만든 선물이에요.", "Album ini hadiah yang dibuat untuk para fans."],
      ["좋은 점수를 {받기 위해서} 매일 모의고사를 풀어요.", "Untuk mendapat nilai bagus, saya mengerjakan try out setiap hari."],
      ["{데뷔하기 위해서} 5년 동안 연습했어요.", "Demi debut, saya berlatih selama lima tahun."],
    ],
    compare: [
      ["-(으)려고", "-(으)려고 lebih lisan; -기 위해서 lebih formal dan menekankan tujuan penting."],
      ["-도록", "-도록 sering untuk hasil yang diharapkan pada orang lain atau keadaan."],
    ],
    mistakes: [
      ["건강하기 위해서 운동해요.", "건강해지기 위해서 운동해요. / 건강을 위해서 운동해요.", "-기 위해서 dipakai dengan kata kerja; kata sifat diubah dengan -아/어지다."],
      ["가족 위해서 일해요.", "가족을 위해서 일해요.", "Kata benda + 을/를 위해서."],
    ],
    topik: "Sangat sering di esai TOPIK 54 dan wawancara kerja (… 하기 위해서 노력했습니다).",
    drills: [
      ["토픽 5급을 ___ 열심히 공부하고 있어요. (받다)", "받기 위해서", ["받는 위해서", "받기를 위해서", "받을 위해서"], "Kata kerja + 기 위해서."],
      ["우리는 ___ 최선을 다하겠습니다. (고객)", "고객을 위해서", ["고객의 위해서", "고객하기 위해서", "고객이 위해서"], "Kata benda + 을 위해서."],
    ],
  },

  "3:-아/어 버리다": {
    form: [
      "Bentuk -아/어 + 버리다: 먹어 버리다, 가 버리다, 잊어버리다",
      "Arti 1: tuntas/habis sama sekali",
      "Arti 2: perasaan lega atau menyesal karena sesuatu sudah terjadi (terlanjur)",
      "Biasanya dalam bentuk lampau: -아/어 버렸어요",
    ],
    examples: [
      ["버스가 벌써 {떠나 버렸어요}.", "Busnya sudah keburu berangkat."],
      ["비밀번호를 {잊어버렸어요}.", "Saya lupa kata sandinya."],
      ["숙제를 한 시간 만에 다 {해 버렸어요}.", "Saya menyelesaikan semua PR dalam satu jam (lega)."],
      ["티켓이 5분 만에 다 {팔려 버렸어요}.", "Tiketnya habis terjual dalam lima menit."],
    ],
    compare: [
      ["-고 말다", "Mirip ('akhirnya terjadi'); -고 말다 lebih menekankan hasil yang tidak diinginkan meski sudah berusaha."],
      ["-아/어 놓다/두다", "-아/어 놓다 = menyiapkan untuk nanti; -아/어 버리다 = tuntas (terlanjur)."],
    ],
    mistakes: [
      ["케이크를 다 먹고 버렸어요.", "케이크를 다 먹어 버렸어요.", "Bentuknya -아/어 버리다. 먹고 버리다 berarti 'makan lalu membuang'."],
    ],
    topik: "Bacaan narasi dan listening TOPIK II tentang perasaan pembicara (menyesal/lega).",
    drills: [
      ["동생이 제 과자를 다 ___. (먹다)", "먹어 버렸어요", ["먹아 버렸어요", "먹고 버렸어요", "먹어 버렀어요"], "먹 + 어 버렸어요."],
      ["친구가 화가 나서 그냥 ___. (가다)", "가 버렸어요", ["가아 버렸어요", "가고 버렸어요", "갔어 버렸어요"], "가 + 아 melebur → 가 버렸어요."],
    ],
  },

  "3:-아/어 놓다/두다": {
    form: [
      "Bentuk -아/어 + 놓다 atau 두다: 준비해 놓다, 사 두다",
      "Arti: melakukan sesuatu dan membiarkan hasilnya tetap ada (untuk nanti)",
      "두다 terasa sedikit lebih lama/disengaja; dalam banyak kalimat keduanya bisa dipakai",
      "Lampau: -아/어 놓았어요 / 놨어요, -아/어 두었어요 / 뒀어요",
    ],
    examples: [
      ["손님이 오기 전에 음식을 {만들어 놓았어요}.", "Sebelum tamu datang, saya sudah memasak makanannya."],
      ["콘서트 표를 미리 {예매해 뒀어요}.", "Saya sudah memesan tiket konser dari jauh hari."],
      ["창문을 {열어 놓고} 나왔어요.", "Saya keluar dengan jendela dibiarkan terbuka."],
      ["중요한 내용은 {메모해 두세요}.", "Catatlah hal-hal penting (untuk nanti)."],
    ],
    compare: [
      ["-아/어 있다", "-아/어 있다 = keadaan hasil tanpa menyebut pelaku (문이 열려 있어요); -아/어 놓다 = seseorang sengaja melakukannya (문을 열어 놓았어요)."],
      ["-아/어 버리다", "-아/어 버리다 = tuntas/terlanjur."],
    ],
    mistakes: [
      ["문이 열어 놓았어요.", "문을 열어 놓았어요. / 문이 열려 있어요.", "-아/어 놓다 memakai objek (을/를); untuk keadaan pakai -아/어 있다."],
    ],
    topik: "Bacaan dan listening TOPIK II tentang persiapan (미리 … 해 두다).",
    drills: [
      ["회의 자료를 미리 ___. (복사하다)", "복사해 놓았어요", ["복사하 놓았어요", "복사해 놓아어요", "복사하고 놓았어요"], "하다 → 해 놓았어요."],
      ["물을 냉장고에 ___. (넣다)", "넣어 두었어요", ["넣아 두었어요", "넣고 두었어요", "넣어 두어었요"], "넣 + 어 두었어요."],
    ],
  },

  "3:-고 말다": {
    form: [
      "Batang kata kerja + -고 말다: 울고 말았어요, 늦고 말았어요",
      "Arti 1: akhirnya terjadi juga (biasanya tidak diinginkan)",
      "Arti 2 (dengan -겠다/-ㄹ 거예요): tekad kuat: 꼭 합격하고 말겠어요",
      "Biasanya lampau: -고 말았어요",
    ],
    examples: [
      ["조심했는데 컵을 {깨뜨리고 말았어요}.", "Sudah hati-hati, tapi akhirnya saya memecahkan gelasnya juga."],
      ["너무 감동해서 무대에서 {울고 말았어요}.", "Saking terharu, akhirnya dia menangis di panggung."],
      ["다이어트를 하다가 결국 라면을 {먹고 말았어요}.", "Sedang diet, tapi akhirnya makan ramyeon juga."],
      ["이번에는 꼭 {합격하고 말겠어요}.", "Kali ini saya pasti akan lulus."],
    ],
    compare: [
      ["-아/어 버리다", "Makna mirip; -고 말다 lebih menekankan 'meski sudah berusaha, akhirnya terjadi juga'."],
    ],
    mistakes: [
      ["결국 울어 말았어요.", "결국 울고 말았어요.", "Bentuknya -고 말다, bukan -아/어 말다."],
    ],
    topik: "Bacaan narasi TOPIK II (akhir cerita yang disesali).",
    drills: [
      ["알람을 못 들어서 지각을 ___. (하다)", "하고 말았어요", ["해 말았어요", "하고 말앗어요", "하고 말었어요"], "Batang + 고 말았어요."],
      ["참으려고 했지만 결국 ___. (웃다)", "웃고 말았어요", ["웃어 말았어요", "웃고 말아요었어요", "웃는고 말았어요"], "Batang + 고 말았어요."],
    ],
  },

  "3:-(으)ㄴ/는 편이다": {
    form: [
      "Kata kerja + -는 편이다 (잘 먹는 편이에요); lampau + -(으)ㄴ 편이다",
      "Kata sifat + -(으)ㄴ 편이다 (조용한 편이에요)",
      "Arti: cenderung / termasuk (penilaian yang lunak, tidak mutlak)",
      "Kata kerja biasanya disertai keterangan: 잘, 많이, 자주, 일찍",
    ],
    examples: [
      ["저는 아침에 일찍 {일어나는 편이에요}.", "Saya termasuk orang yang bangun pagi."],
      ["이 동네는 {조용한 편이에요}.", "Lingkungan ini termasuk sepi."],
      ["시험이 생각보다 {쉬운 편이었어요}.", "Ujiannya termasuk mudah dibanding perkiraan."],
      ["저는 낯을 {가리는 편이에요}.", "Saya cenderung pemalu dengan orang baru."],
    ],
    compare: [
      ["-(으)ㄴ/는 것 같다", "-는 것 같다 = dugaan; -는 편이다 = penilaian kecenderungan."],
    ],
    mistakes: [
      ["저는 조용하는 편이에요.", "저는 조용한 편이에요.", "Kata sifat memakai -(으)ㄴ 편이다."],
      ["저는 먹는 편이에요.", "저는 많이 먹는 편이에요.", "Untuk kata kerja, tambahkan keterangan (많이, 잘, 자주) agar maknanya jelas."],
    ],
    topik: "Wawancara kerja (성격이 어떤 편이에요?) dan listening TOPIK II tentang sifat seseorang.",
    drills: [
      ["저는 매운 음식을 잘 ___. (먹다)", "먹는 편이에요", ["먹는 편이예요", "먹을 편이에요", "먹는 편예요"], "Kata kerja → -는 편이에요."],
      ["제 방은 좀 ___. (작다)", "작은 편이에요", ["작는 편이에요", "작을 편이에요", "작은 편이예요"], "Kata sifat → -(으)ㄴ 편이에요."],
    ],
  },

  "3:-(으)ㄹ 정도로": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 정도로; berbatchim lain + -을 정도로",
      "Arti: sampai-sampai / saking … sampai",
      "Sebelum kata benda: -(으)ㄹ 정도의; di akhir kalimat: -(으)ㄹ 정도이다",
    ],
    examples: [
      ["배가 {아플 정도로} 웃었어요.", "Saya tertawa sampai perut sakit."],
      ["{믿을 수 없을 정도로} 무대가 완벽했어요.", "Panggungnya sempurna sampai tak bisa dipercaya."],
      ["목이 {쉴 정도로} 응원했어요.", "Saya bersorak sampai suara serak."],
      ["앞이 안 {보일 정도로} 눈이 많이 왔어요.", "Salju turun lebat sampai depan tidak kelihatan."],
    ],
    compare: [
      ["-(으)ㄹ수록", "-(으)ㄹ수록 = semakin … semakin; -(으)ㄹ 정도로 = sampai taraf tertentu."],
    ],
    mistakes: [
      ["눈물이 나는 정도로 감동했어요.", "눈물이 날 정도로 감동했어요.", "Bentuknya selalu -(으)ㄹ 정도로."],
    ],
    topik: "Bacaan dan esai TOPIK II untuk menggambarkan tingkat (… 할 정도로 심각하다).",
    drills: [
      ["다리가 ___ 걸었어요. (아프다)", "아플 정도로", ["아픈 정도로", "아파 정도로", "아프을 정도로"], "Tanpa batchim + ㄹ 정도로."],
      ["잠을 ___ 바빴어요. (못 자다)", "못 잘 정도로", ["못 자는 정도로", "못 잔 정도로", "못 자을 정도로"], "Tanpa batchim + ㄹ 정도로."],
    ],
  },

  "3:-는 중이다": {
    form: [
      "Kata kerja + -는 중이다: 준비하는 중이에요",
      "Kata benda (kegiatan) + 중이다: 회의 중이에요, 통화 중이에요",
      "Arti: sedang dalam proses",
      "Lebih formal dan lebih menekankan 'sedang berlangsung' daripada -고 있다",
      "Untuk kata benda kegiatan, 회의 중이에요 lebih ringkas daripada 회의하는 중이에요 (keduanya benar)",
    ],
    examples: [
      ["지금 이사를 {준비하는 중이에요}.", "Sekarang saya sedang menyiapkan pindahan."],
      ["팀장님은 지금 {회의 중이세요}.", "Ketua tim sedang rapat sekarang."],
      ["새 노래를 {녹음하는 중이에요}.", "Kami sedang merekam lagu baru."],
      ["{통화 중이라서} 나중에 다시 전화할게요.", "Saya sedang menelepon, jadi nanti saya telepon balik."],
    ],
    compare: [
      ["-고 있다", "Makna mirip; -고 있다 lebih umum dan bisa untuk kebiasaan, -는 중이다 khusus proses yang sedang berlangsung."],
    ],
    mistakes: [
      ["지금 공부한 중이에요.", "지금 공부하는 중이에요.", "Bentuknya -는 중이다."],
      ["회의 중예요.", "회의 중이에요.", "Setelah batchim: 이에요."],
    ],
    topik: "Listening TOPIK II (telepon, kantor) dan pesan singkat kerja.",
    drills: [
      ["지금 보고서를 ___. (쓰다)", "쓰는 중이에요", ["쓴 중이에요", "쓰고 중이에요", "쓰는 중예요"], "Kata kerja + 는 중이에요."],
      ["죄송하지만 사장님은 지금 ___. (외출)", "외출 중이세요", ["외출하는 중예요", "외출을 중이세요", "외출인 중이세요"], "Kata benda kegiatan + 중이세요."],
    ],
  },

  "3:-자마자": {
    form: [
      "Batang kata kerja + -자마자: 도착하자마자, 듣자마자",
      "Arti: begitu … (langsung)",
      "Tidak memakai lampau di depannya; lampau cukup di akhir kalimat",
    ],
    examples: [
      ["수업이 {끝나자마자} 집에 갔어요.", "Begitu pelajaran selesai, saya langsung pulang."],
      ["신곡이 {나오자마자} 1위를 했어요.", "Begitu lagu baru dirilis, langsung meraih posisi pertama."],
      ["아침에 {일어나자마자} 휴대폰을 봐요.", "Begitu bangun pagi, saya langsung melihat ponsel."],
      ["그 소식을 {듣자마자} 친구에게 전화했어요.", "Begitu mendengar kabar itu, saya langsung menelepon teman."],
    ],
    compare: [
      ["-(으)ㄴ/는 대로", "-는 대로 'begitu' dipakai untuk janji ke depan (도착하는 대로 연락할게요); -자마자 umum untuk kejadian nyata."],
      ["-(으)ㄴ 후에", "-(으)ㄴ 후에 = setelah (tanpa nuansa 'langsung')."],
    ],
    mistakes: [
      ["집에 도착했자마자 잤어요.", "집에 도착하자마자 잤어요.", "Lampau tidak menempel pada -자마자."],
    ],
    topik: "Bacaan dan listening TOPIK II tentang urutan cepat; soal memilih -자마자 vs -는 대로.",
    drills: [
      ["회사에 ___ 커피를 마셔요. (도착하다)", "도착하자마자", ["도착했자마자", "도착한자마자", "도착하자 마자서"], "Batang + 자마자."],
      ["불을 ___ 잠이 들었어요. (끄다)", "끄자마자", ["꺼자마자", "끈자마자", "껐자마자"], "Batang + 자마자."],
    ],
  },

  "3:-다가": {
    form: [
      "Batang + -다가: 걷다가, 공부하다가",
      "Arti: sedang melakukan A, lalu (terhenti/beralih) ke B",
      "Subjek kedua bagian kalimat sama",
      "Juga: saat A sedang berlangsung, terjadi B tanpa direncanakan (길을 걷다가 친구를 만났어요)",
    ],
    examples: [
      ["{공부하다가} 잠이 들었어요.", "Sedang belajar, lalu tertidur."],
      ["영화를 {보다가} 울었어요.", "Sedang menonton film, lalu menangis."],
      ["회사에 {가다가} 지갑을 놓고 온 게 생각났어요.", "Sedang dalam perjalanan ke kantor, saya ingat dompet tertinggal."],
      ["노래를 {부르다가} 가사를 잊어버렸어요.", "Sedang bernyanyi, lalu lupa liriknya."],
    ],
    compare: [
      ["-았/었다가", "-다가 = sedang (belum selesai) lalu beralih; -았/었다가 = sudah selesai lalu dibatalkan/berubah."],
      ["-(으)면서", "-(으)면서 = dua kegiatan bersamaan; -다가 = beralih dari satu ke yang lain."],
    ],
    mistakes: [
      ["친구가 운전하다가 제가 잠들었어요.", "친구가 운전하는 동안 제가 잠들었어요.", "-다가 butuh subjek yang sama."],
    ],
    topik: "Sangat sering di listening dan bacaan TOPIK II (kejadian yang mengganggu kegiatan).",
    drills: [
      ["샤워를 ___ 전화를 받았어요. (하다)", "하다가", ["했다가서", "하다 가", "한다가"], "Batang + 다가."],
      ["책을 ___ 잠이 들었어요. (읽다)", "읽다가", ["읽는다가", "일다가", "읽어다가"], "Batang + 다가."],
    ],
  },

  "3:-았/었다가": {
    form: [
      "Bentuk lampau + -다가: 갔다가, 샀다가, 입었다가",
      "Arti: sudah melakukan A (selesai), lalu B yang berlawanan atau kembali",
      "Contoh umum: 갔다가 오다 (pergi lalu kembali), 샀다가 환불하다, 켰다가 끄다",
    ],
    examples: [
      ["옷을 {입었다가} 마음에 안 들어서 벗었어요.", "Sudah memakai baju, tapi karena tidak suka, saya lepas lagi."],
      ["편의점에 {갔다가} 올게요.", "Saya ke minimarket sebentar lalu kembali."],
      ["표를 {예매했다가} 취소했어요.", "Saya sudah memesan tiket, lalu membatalkannya."],
      ["불을 {껐다가} 다시 켰어요.", "Saya mematikan lampu lalu menyalakannya lagi."],
    ],
    compare: [
      ["-다가", "-다가 = kegiatan belum selesai lalu beralih."],
    ],
    mistakes: [
      ["가방을 사다가 환불했어요. (maksud: sudah dibeli)", "가방을 샀다가 환불했어요.", "Kalau A sudah selesai, pakai -았/었다가."],
    ],
    topik: "Bacaan dan listening TOPIK II; soal membedakan -다가 dan -았/었다가.",
    drills: [
      ["창문을 ___ 추워서 닫았어요. (열다)", "열었다가", ["열다가 했어요", "열어다가", "열였다가"], "Sudah membuka lalu menutup → 열었다가."],
      ["은행에 ___ 올게요. (가다)", "갔다가", ["가다가는요", "가았다가", "갔다 가요서"], "Pergi lalu kembali → 갔다가."],
    ],
  },

  "3:-(으)ㄹ까 봐": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ까 봐; berbatchim lain + -을까 봐",
      "Lampau: -았/었을까 봐",
      "Arti: khawatir kalau-kalau …, jadi (melakukan sesuatu)",
      "Di akhir kalimat: -(으)ㄹ까 봐 걱정이다",
    ],
    examples: [
      ["시험에 {떨어질까 봐} 걱정이에요.", "Saya khawatir kalau-kalau gagal ujian."],
      ["표가 {매진될까 봐} 아침 일찍 줄을 섰어요.", "Khawatir tiketnya habis, saya antre pagi-pagi."],
      ["길을 {잃을까 봐} 지도를 계속 봤어요.", "Khawatir tersesat, saya terus melihat peta."],
      ["비가 {올까 봐} 우산을 가져왔어요.", "Khawatir hujan, saya membawa payung."],
    ],
    compare: [
      ["-(으)ㄹ 것 같다", "-(으)ㄹ 것 같다 = dugaan; -(으)ㄹ까 봐 = kekhawatiran yang mendorong tindakan."],
    ],
    mistakes: [
      ["늦을까 봐서 택시를 타세요.", "늦을 테니까 택시를 타세요.", "-(으)ㄹ까 봐 tidak diikuti perintah atau ajakan."],
      ["잊을까 보고 적었어요.", "잊을까 봐 적었어요.", "Bentuknya -(으)ㄹ까 봐."],
    ],
    topik: "Sangat sering di listening TOPIK II (alasan pembicara melakukan sesuatu karena khawatir).",
    drills: [
      ["감기에 ___ 따뜻하게 입었어요. (걸리다)", "걸릴까 봐", ["걸릴까 보", "걸린까 봐", "걸리을까 봐"], "Tanpa batchim + ㄹ까 봐."],
      ["약속을 ___ 휴대폰에 메모했어요. (잊다)", "잊을까 봐", ["잊ㄹ까 봐", "잊을까 바", "잊는까 봐"], "Berbatchim + 을까 봐."],
    ],
  },

  "3:-나 보다 / -(으)ㄴ가 보다": {
    form: [
      "Kata kerja + -나 보다 (오나 봐요); lampau + -았/었나 보다",
      "Kata sifat + -(으)ㄴ가 보다 (바쁜가 봐요, 좋은가 봐요)",
      "Kata benda + 인가 보다 (학생인가 봐요)",
      "Dugaan berdasarkan pengamatan langsung; tidak untuk diri sendiri",
    ],
    examples: [
      ["밖이 시끄럽네요. 무슨 일이 {있나 봐요}.", "Di luar ramai. Sepertinya ada sesuatu."],
      ["민지 씨가 계속 웃네요. 기분이 {좋은가 봐요}.", "Minji terus tersenyum. Sepertinya suasana hatinya bagus."],
      ["불이 꺼져 있어요. 다들 {퇴근했나 봐요}.", "Lampunya mati. Sepertinya semua sudah pulang."],
      ["줄이 길어요. 여기가 맛집{인가 봐요}.", "Antreannya panjang. Sepertinya ini restoran terkenal."],
    ],
    compare: [
      ["-(으)ㄴ/는 모양이다", "Makna mirip, lebih formal."],
      ["-(으)ㄴ/는 것 같다", "-는 것 같다 bisa berdasarkan perasaan sendiri; -나 보다 harus dari pengamatan."],
    ],
    mistakes: [
      ["저는 배가 고픈가 봐요.", "저는 배가 고픈 것 같아요.", "-나 보다 tidak dipakai untuk keadaan diri sendiri."],
      ["바쁘나 봐요.", "바쁜가 봐요.", "Untuk tulisan/TOPIK, kata sifat memakai -(으)ㄴ가 보다 (-나 보다 kadang terdengar dalam lisan)."],
    ],
    topik: "Listening TOPIK II: dugaan pembicara dari apa yang dilihat.",
    drills: [
      ["사람이 많은 걸 보니 그 가수가 ___. (유명하다)", "유명한가 봐요", ["유명하나 봐요", "유명할가 봐요", "유명한가 바요"], "Kata sifat → -(으)ㄴ가 봐요."],
      ["우산을 든 사람이 많아요. 밖에 비가 ___. (오다)", "오나 봐요", ["온가 봐요", "올나 봐요", "오나 바요"], "Kata kerja → -나 봐요."],
    ],
  },

  "3:-(으)ㄴ/는 모양이다": {
    form: [
      "Kata kerja sekarang + -는 모양이다; lampau + -(으)ㄴ 모양이다; akan + -(으)ㄹ 모양이다",
      "Kata sifat + -(으)ㄴ 모양이다; kata benda + 인 모양이다",
      "Dugaan berdasarkan petunjuk yang dilihat atau didengar",
      "Lebih formal dari -나 보다; tidak untuk diri sendiri",
    ],
    examples: [
      ["길이 젖었네요. 밤에 비가 {온 모양이에요}.", "Jalanannya basah. Tampaknya semalam hujan."],
      ["전화를 안 받는 걸 보니 {바쁜 모양이에요}.", "Melihat dia tidak mengangkat telepon, tampaknya sedang sibuk."],
      ["짐을 싸는 걸 보니 여행을 {갈 모양이에요}.", "Melihat dia berkemas, tampaknya akan bepergian."],
      ["다들 웃고 있어요. 좋은 소식{인 모양이에요}.", "Semua tersenyum. Tampaknya kabar baik."],
    ],
    compare: [
      ["-나 보다 / -(으)ㄴ가 보다", "Makna mirip, lebih sering di percakapan."],
    ],
    mistakes: [
      ["바쁘는 모양이에요.", "바쁜 모양이에요.", "Kata sifat memakai -(으)ㄴ 모양이다."],
      ["저는 피곤한 모양이에요.", "저는 피곤한 것 같아요.", "-모양이다 tidak dipakai untuk keadaan diri sendiri."],
    ],
    topik: "Bacaan dan listening TOPIK II (dugaan dari petunjuk).",
    drills: [
      ["불이 꺼진 걸 보니 다들 ___. (퇴근하다, lampau)", "퇴근한 모양이에요", ["퇴근하는 모양이예요", "퇴근했는 모양이에요", "퇴근한 모양이예요"], "Lampau → -(으)ㄴ 모양이에요."],
      ["사람들이 우산을 쓰고 있어요. 비가 ___. (오다)", "오는 모양이에요", ["온는 모양이에요", "와는 모양이에요", "오은 모양이에요"], "Sekarang → -는 모양이에요."],
    ],
  },

  "3:-아/어 보이다": {
    form: [
      "Kata sifat + -아/어 보이다: 피곤해 보여요, 맛있어 보여요, 젊어 보여요",
      "Arti: terlihat / kelihatan (kesan dari penampilan)",
      "Kata benda memakai 처럼 보이다 atau 같아 보이다 (학생처럼 보여요)",
      "Lampau: -아/어 보였어요",
    ],
    examples: [
      ["오늘 기분이 {좋아 보여요}.", "Hari ini kamu kelihatan senang."],
      ["이 떡볶이 정말 {맛있어 보여요}.", "Tteokbokki ini kelihatan enak sekali."],
      ["무대 위에서 정말 {행복해 보였어요}.", "Di atas panggung dia terlihat sangat bahagia."],
      ["이 옷을 입으니까 더 {날씬해 보여요}.", "Pakai baju ini kamu kelihatan lebih langsing."],
    ],
    compare: [
      ["-(으)ㄴ/는 척하다", "-는 척하다 = sengaja berpura-pura; -아/어 보이다 = kesan yang terlihat."],
      ["-(으)ㄴ/는 것 같다", "-는 것 같다 = dugaan umum; -아/어 보이다 khusus dari penampilan."],
    ],
    mistakes: [
      ["피곤한 보여요.", "피곤해 보여요.", "Kata sifat + -아/어 보이다, bukan bentuk penjelas -(으)ㄴ."],
      ["학생 보여요.", "학생처럼 보여요.", "Kata benda memakai 처럼 보이다."],
    ],
    topik: "Listening TOPIK II (komentar tentang penampilan atau suasana hati).",
    drills: [
      ["얼굴이 ___. 어디 아파요? (안 좋다)", "안 좋아 보여요", ["안 좋어 보여요", "안 좋은 보여요", "안 좋아 보어요"], "좋 + 아 보여요."],
      ["이 가방은 ___. (비싸다)", "비싸 보여요", ["비싸아 보여요", "비싸게 보아요", "비싼 보여요"], "비싸 + 아 melebur → 비싸 보여요."],
    ],
  },

  "3:-게 하다": {
    form: [
      "Batang + -게 하다: 읽게 하다, 웃게 하다",
      "Arti: menyuruh atau membuat seseorang melakukan / menjadi …",
      "Orang yang disuruh memakai 에게/한테 atau 을/를",
      "Larangan: -지 못하게 하다 (tidak membolehkan)",
    ],
    examples: [
      ["엄마가 동생에게 방을 {청소하게 했어요}.", "Ibu menyuruh adik membersihkan kamar."],
      ["그 노래는 사람들을 {행복하게 해요}.", "Lagu itu membuat orang bahagia."],
      ["의사가 저에게 술을 {마시지 못하게 했어요}.", "Dokter tidak membolehkan saya minum alkohol."],
      ["팀장님이 신입 사원에게 발표를 {하게 하셨어요}.", "Ketua tim menyuruh karyawan baru presentasi."],
    ],
    compare: [
      ["Kalimat kausatif (-이/히/리/기/우/구/추-)", "Kausatif leksikal (먹이다) biasanya tindakan langsung; -게 하다 menyuruh/membiarkan orang melakukannya sendiri."],
      ["-게 (tujuan)", "-게 tanpa 하다 = supaya."],
    ],
    mistakes: [
      ["엄마가 동생에게 방을 청소해게 했어요.", "엄마가 동생에게 방을 청소하게 했어요.", "Batang langsung + -게, bukan bentuk -아/어."],
    ],
    topik: "Bacaan TOPIK II tentang aturan dan pengaruh (… 하게 하다), juga esai.",
    drills: [
      ["부모님이 제가 늦게까지 밖에 ___. (있다, larangan)", "있지 못하게 하셨어요", ["있어 못하게 하셨어요", "있기 못하게 하셨어요", "있는지 못하게 하셨어요"], "Larangan → -지 못하게 하다."],
      ["그 영화는 저를 ___. (울다)", "울게 했어요", ["울어 했어요", "울기 했어요", "운게 했어요"], "Batang + 게 했어요."],
    ],
  },

  "3:Kalimat pasif (-이/히/리/기-)": {
    form: [
      "Kata kerja + akhiran pasif -이/히/리/기-; pasangannya harus dihafal",
      "-이-: 보다 → 보이다, 놓다 → 놓이다, 쓰다 → 쓰이다",
      "-히-: 닫다 → 닫히다, 잡다 → 잡히다, 먹다 → 먹히다, 읽다 → 읽히다",
      "-리-: 열다 → 열리다, 듣다 → 들리다, 팔다 → 팔리다; -기-: 안다 → 안기다, 쫓다 → 쫓기다",
      "Pelaku memakai 에게/한테 (orang) atau 에 (benda/alam)",
    ],
    examples: [
      ["여기서 바다가 {보여요}.", "Dari sini laut terlihat."],
      ["옆방에서 음악 소리가 {들려요}.", "Dari kamar sebelah terdengar suara musik."],
      ["이 앨범은 백만 장이나 {팔렸어요}.", "Album ini terjual sampai satu juta keping."],
      ["도둑이 경찰에게 {잡혔어요}.", "Pencurinya tertangkap oleh polisi."],
    ],
    compare: [
      ["-아/어지다", "Banyak kata kerja tanpa bentuk -이/히/리/기- memakai -아/어지다 untuk pasif (만들어지다, 정해지다)."],
      ["-아/어 있다", "Keadaan hasil pasif: 문이 닫혀 있어요."],
    ],
    mistakes: [
      ["문이 바람에 닫았어요.", "문이 바람에 닫혔어요.", "Benda yang dikenai tindakan memakai bentuk pasif."],
      ["소리가 잘 듣어요.", "소리가 잘 들려요.", "Pasif dari 듣다 adalah 들리다."],
    ],
    topik: "Bacaan TOPIK II (berita, pengumuman) dan soal kosakata. Pasangan pasif paling sering: 보이다, 들리다, 열리다, 닫히다, 팔리다, 잡히다.",
    drills: [
      ["바람 때문에 문이 ___. (닫다, pasif lampau)", "닫혔어요", ["닫았어요", "닫리었어요", "닫기었어요"], "닫다 → 닫히다 → 닫혔어요."],
      ["이 책은 많은 사람들에게 ___. (읽다, pasif lampau)", "읽혔어요", ["읽었어요", "읽리었어요", "읽기었어요"], "읽다 → 읽히다 → 읽혔어요."],
    ],
  },

  "3:Kalimat kausatif (-이/히/리/기/우/구/추-)": {
    form: [
      "Kata kerja/sifat + akhiran kausatif; pasangannya harus dihafal",
      "-이-: 먹다 → 먹이다, 보다 → 보이다 (memperlihatkan), 죽다 → 죽이다",
      "-히-: 입다 → 입히다, 앉다 → 앉히다, 읽다 → 읽히다; -리-: 울다 → 울리다, 알다 → 알리다",
      "-기-: 웃다 → 웃기다, 씻다 → 씻기다; -우-: 자다 → 재우다, 깨다 → 깨우다, 타다 → 태우다",
      "-구/추-: 솟다 → 솟구다, 달다 → 달구다, 낮다 → 낮추다, 맞다 → 맞추다",
    ],
    examples: [
      ["엄마가 아기를 {재웠어요}.", "Ibu menidurkan bayinya."],
      ["그 개그맨은 사람들을 정말 잘 {웃겨요}.", "Pelawak itu pandai sekali membuat orang tertawa."],
      ["선생님이 학생들에게 사진을 {보여 줬어요}.", "Guru memperlihatkan foto kepada murid-murid."],
      ["친구를 차에 {태워서} 공항까지 데려다줬어요.", "Saya memberi tumpangan teman dan mengantarnya ke bandara."],
    ],
    compare: [
      ["-게 하다", "Kausatif leksikal biasanya tindakan langsung (먹이다 = menyuapi); -게 하다 = menyuruh orang makan sendiri (먹게 하다)."],
      ["Kalimat pasif (-이/히/리/기-)", "Beberapa bentuk sama dengan pasif (보이다, 읽히다); bedakan dari konteks: ada objek (을/를) → kausatif."],
    ],
    mistakes: [
      ["엄마가 아이를 밥을 먹었어요.", "엄마가 아이에게 밥을 먹였어요.", "Membuat orang lain makan memakai bentuk kausatif 먹이다."],
      ["아기를 자게 했어요. (maksud: menidurkan dengan menimang)", "아기를 재웠어요.", "Untuk tindakan langsung menidurkan, pakai 재우다."],
    ],
    topik: "Soal kosakata dan bacaan TOPIK II; juga sering di cerita keluarga dan pengasuhan.",
    drills: [
      ["엄마가 아이에게 옷을 ___. (입다, kausatif)", "입혔어요", ["입었어요", "입게었어요", "입이었어요"], "입다 → 입히다 → 입혔어요."],
      ["알람이 저를 아침 6시에 ___. (깨다, kausatif)", "깨웠어요", ["깼어요", "깨이었어요", "깨워었어요"], "깨다 → 깨우다 → 깨웠어요."],
    ],
  },

  "3:-(으)ㄹ 줄 알다/모르다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 줄 알다; berbatchim lain + -을 줄 알다",
      "Arti: tahu cara / bisa (keterampilan yang dipelajari)",
      "Negatif: -(으)ㄹ 줄 모르다 (tidak tahu caranya)",
    ],
    examples: [
      ["저는 한국 요리를 {할 줄 알아요}.", "Saya bisa memasak masakan Korea."],
      ["운전을 {할 줄 몰라요}.", "Saya tidak tahu cara menyetir."],
      ["한글을 {읽을 줄 알아요}?", "Bisa membaca Hangul?"],
      ["이 기계를 {쓸 줄 아는} 사람 있어요?", "Ada yang tahu cara memakai mesin ini?"],
    ],
    compare: [
      ["-(으)ㄹ 수 있다/없다", "-(으)ㄹ 수 있다 = bisa (kemampuan atau kemungkinan); -(으)ㄹ 줄 알다 khusus 'tahu caranya'."],
      ["-(으)ㄴ/는 줄 알았다", "Bentuk mirip, tetapi artinya 'saya kira …'."],
    ],
    mistakes: [
      ["수영하는 줄 알아요. (maksud: bisa berenang)", "수영할 줄 알아요.", "Kemampuan memakai -(으)ㄹ 줄 알다."],
      ["피아노를 칠 줄 안 알아요.", "피아노를 칠 줄 몰라요.", "Negatifnya 모르다."],
    ],
    topik: "Listening TOPIK II dan wawancara (외국어를 할 줄 아세요?).",
    drills: [
      ["저는 기타를 ___. (치다)", "칠 줄 알아요", ["치는 줄 알아요", "치을 줄 알아요", "칠 줄 알어요"], "Tanpa batchim + ㄹ 줄 알아요."],
      ["저는 자전거를 ___. (타다, tidak tahu caranya)", "탈 줄 몰라요", ["탈 줄 안 알아요", "타는 줄 몰라요", "탈 줄 모라요"], "Negatif → -(으)ㄹ 줄 몰라요."],
    ],
  },

  "3:-(으)ㄴ/는 줄 알았다": {
    form: [
      "Kata kerja sekarang + -는 줄 알았다; lampau + -(으)ㄴ 줄 알았다; akan + -(으)ㄹ 줄 알았다",
      "Kata sifat + -(으)ㄴ 줄 알았다; kata benda + 인 줄 알았다",
      "Arti: saya kira … (ternyata salah)",
      "-(으)ㄴ/는 줄 몰랐다 = tidak tahu bahwa … (ternyata benar)",
    ],
    examples: [
      ["{학생인 줄 알았는데} 선생님이시네요.", "Saya kira Anda pelajar, ternyata guru."],
      ["벌써 {끝난 줄 알았어요}.", "Saya kira sudah selesai."],
      ["오늘 비가 {올 줄 몰랐어요}.", "Saya tidak tahu hari ini akan hujan."],
      ["그렇게 {어려운 줄 몰랐어요}.", "Saya tidak tahu ternyata sesulit itu."],
    ],
    compare: [
      ["-(으)ㄹ 줄 알다/모르다", "-(으)ㄹ 줄 알다 = tahu cara; -는 줄 알았다 = saya kira."],
    ],
    mistakes: [
      ["오늘이 월요일 줄 알았어요.", "오늘이 월요일인 줄 알았어요.", "Kata benda + 인 줄."],
      ["쉬운 줄 알아요. (maksud: saya kira mudah)", "쉬운 줄 알았어요.", "Arti 'saya kira (ternyata salah)' memakai lampau 알았어요."],
    ],
    topik: "Dialog listening TOPIK II (salah paham dan kejutan).",
    drills: [
      ["오늘이 ___. (토요일이다)", "토요일인 줄 알았어요", ["토요일 줄 알았어요", "토요일는 줄 알았어요", "토요일일 줄 알아요었어요"], "Kata benda + 인 줄 알았어요."],
      ["민수 씨가 벌써 ___. (퇴근하다, lampau)", "퇴근한 줄 알았어요", ["퇴근하는 줄 알았었요", "퇴근했는 줄 알았어요", "퇴근한 줄 알어요"], "Lampau → -(으)ㄴ 줄 알았어요."],
    ],
  },

  "3:-는 김에": {
    form: [
      "Kata kerja + -는 김에; kejadian yang sudah terjadi + -(으)ㄴ 김에 (나온 김에)",
      "Arti: sekalian (memanfaatkan kesempatan saat melakukan sesuatu)",
    ],
    examples: [
      ["시내에 {나가는 김에} 책도 사 올게요.", "Sekalian keluar ke kota, saya beli buku juga."],
      ["{말이 나온 김에} 다음 회의 날짜도 정합시다.", "Mumpung sedang dibahas, sekalian kita tentukan tanggal rapat berikutnya."],
      ["청소{하는 김에} 옷장도 정리했어요.", "Sekalian bersih-bersih, saya merapikan lemari juga."],
      ["서울에 {간 김에} 친구도 만났어요.", "Mumpung ke Seoul, saya bertemu teman juga."],
    ],
    compare: [
      ["-(으)ㄹ 겸", "-(으)ㄹ 겸 = dua tujuan sekaligus sejak awal; -는 김에 = memanfaatkan kesempatan yang sudah ada."],
    ],
    mistakes: [
      ["편의점에 가는 김에 물 사요 주세요.", "편의점에 가는 김에 물 좀 사다 주세요.", "Bagian kedua tetap memakai bentuk permintaan biasa."],
    ],
    topik: "Dialog listening TOPIK II (permintaan titip beli, rencana sekalian).",
    drills: [
      ["우체국에 ___ 이 편지도 부쳐 주세요. (가다)", "가는 김에", ["가는 김이", "가기 김에", "간는 김에"], "Kata kerja → -는 김에."],
      ["밖에 ___ 산책도 했어요. (나오다, sudah)", "나온 김에", ["나오은 김에", "나왔는 김에", "나올 김에서"], "Sudah terjadi → -(으)ㄴ 김에."],
    ],
  },

  "3:-는 데 (쓰다/좋다/걸리다)": {
    form: [
      "Kata kerja + -는 데 + 쓰다, 좋다, 걸리다, 필요하다, 도움이 되다",
      "데 di sini kata benda terikat ('dalam hal/untuk'), jadi ditulis dengan spasi",
      "Arti: untuk … / dalam melakukan …",
    ],
    examples: [
      ["이 앱은 단어를 {외우는 데} 도움이 돼요.", "Aplikasi ini membantu dalam menghafal kosakata."],
      ["집을 {사는 데} 돈이 많이 필요해요.", "Butuh banyak uang untuk membeli rumah."],
      ["보고서를 {쓰는 데} 세 시간 걸렸어요.", "Butuh tiga jam untuk menulis laporan."],
      ["이 칼은 고기를 {자르는 데} 써요.", "Pisau ini dipakai untuk memotong daging."],
    ],
    compare: [
      ["-는데/-(으)ㄴ데", "-는데 (menempel) = latar/kontras; -는 데 (berspasi) = 'untuk/dalam hal'."],
      ["-기 위해서 / 을/를 위해서", "-기 위해서 = demi tujuan; -는 데 dipakai dengan 쓰다/걸리다/필요하다."],
    ],
    mistakes: [
      ["숙제를 하는데 두 시간 걸렸어요.", "숙제를 하는 데 두 시간 걸렸어요.", "Arti 'untuk/dalam hal' ditulis dengan spasi: -는 데."],
    ],
    topik: "Bacaan dan esai TOPIK II (… 하는 데 도움이 되다). 띄어쓰기 -는 데 sering dinilai di menulis.",
    drills: [
      ["한국에서 ___ 비자가 필요해요. (일하다)", "일하는 데", ["일하는데서", "일한 데요", "일할 데서"], "'Untuk bekerja' → 일하는 데."],
      ["이 책은 문법을 ___ 좋아요. (공부하다)", "공부하는 데", ["공부한데", "공부할 데서", "공부하는 대"], "'Untuk belajar' → 공부하는 데."],
    ],
  },

  "3:-(으)ㄹ걸요": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ걸요; berbatchim lain + -을걸요",
      "Lampau: -았/었을걸요",
      "Ditulis menempel; intonasi naik di akhir",
      "Arti: mungkin … (dugaan yang agak yakin, kadang sedikit membantah)",
    ],
    examples: [
      ["지금 가면 벌써 {끝났을걸요}.", "Kalau pergi sekarang, mungkin sudah selesai."],
      ["그 가게는 일요일에 {쉴걸요}.", "Toko itu mungkin tutup hari Minggu."],
      ["민지 씨는 아마 이 일을 {모를걸요}.", "Minji mungkin tidak tahu soal ini."],
      ["주말이라서 사람이 {많을걸요}.", "Karena akhir pekan, mungkin ramai."],
    ],
    compare: [
      ["-(으)ㄹ 걸 그랬다", "Penyesalan ('seharusnya …'), ditulis berspasi."],
      ["-(으)ㄹ 것 같다", "Dugaan yang lebih netral."],
    ],
    mistakes: [
      ["아마 늦을 걸요.", "아마 늦을걸요.", "-(으)ㄹ걸요 (dugaan) ditulis menempel."],
      ["벌써 끝날걸요. (maksud: sudah selesai sekarang)", "벌써 끝났을걸요.", "Dugaan tentang hal yang sudah terjadi memakai -았/었을걸요."],
    ],
    topik: "Dialog listening TOPIK II (dugaan dan bantahan halus).",
    drills: [
      ["그 영화는 벌써 ___. (끝나다, lampau)", "끝났을걸요", ["끝날을걸요", "끝났을걸여", "끝났을껄요"], "Sudah terjadi → -았/었을걸요."],
      ["내일은 날씨가 ___. (춥다)", "추울걸요", ["춥을걸요", "추울껄요", "춥울걸요"], "춥다 → 추울걸요."],
    ],
  },

  "3:-(으)ㄹ 걸 그랬다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 걸 그랬다; berbatchim lain + -을 걸 그랬다",
      "Negatif: -지 말 걸 그랬다 lebih dianjurkan (안 … 걸 그랬다 juga sah dan umum dalam lisan)",
      "Ditulis berspasi (걸 = 것을); versi singkat lisan: -(으)ㄹ걸 (더 일찍 올걸)",
      "Arti: seharusnya (saya) … (menyesal)",
    ],
    examples: [
      ["우산을 {가져올 걸 그랬어요}.", "Seharusnya saya bawa payung."],
      ["어제 그렇게 많이 {먹지 말 걸 그랬어요}.", "Seharusnya kemarin saya tidak makan sebanyak itu."],
      ["표를 더 일찍 {예매할 걸 그랬어요}.", "Seharusnya saya pesan tiket lebih awal."],
      ["그때 솔직하게 {말할 걸 그랬어요}.", "Seharusnya waktu itu saya bicara jujur."],
    ],
    compare: [
      ["-(으)ㄹ걸요", "-(으)ㄹ걸요 (menempel, intonasi naik) = dugaan; -(으)ㄹ 걸 그랬다 = penyesalan."],
    ],
    mistakes: [
      ["먹는 걸 그랬어요.", "먹을 걸 그랬어요.", "Penyesalan memakai bentuk -(으)ㄹ 걸 그랬다, bukan -는."],
      ["공부할걸 그랬어요.", "공부할 걸 그랬어요.", "Dalam pola lengkap, 걸 ditulis terpisah."],
    ],
    topik: "Dialog listening TOPIK II: penyesalan pembicara.",
    drills: [
      ["시험 전에 더 ___. (공부하다)", "공부할 걸 그랬어요", ["공부한 걸 그랬어요", "공부하을 걸 그랬어요", "공부할 걸 그렀어요"], "Tanpa batchim + ㄹ 걸 그랬어요."],
      ["그 옷을 ___. 너무 작아요. (사다, seharusnya tidak)", "사지 말 걸 그랬어요", ["사지 말을 걸 그랬어요", "사지 않을 걸 그렸어요", "사지 말 걸 그랬어여"], "Negatif → -지 말 걸 그랬어요."],
    ],
  },

  "3:-아/어야겠다": {
    form: [
      "Bentuk -아/어야 + 겠다: 가야겠다, 먹어야겠다, 해야겠다",
      "Arti: (saya) harus … (keputusan atau tekad pribadi saat itu)",
      "Subjek biasanya saya; formal: -아/어야겠습니다",
    ],
    examples: [
      ["많이 늦었네요. 이제 {가야겠어요}.", "Sudah larut. Sekarang saya harus pulang."],
      ["건강을 위해서 운동을 {시작해야겠어요}.", "Demi kesehatan, saya harus mulai berolahraga."],
      ["이 단어는 꼭 {외워야겠어요}.", "Kata ini harus saya hafalkan."],
      ["내일은 일찍 {일어나야겠어요}.", "Besok saya harus bangun pagi."],
    ],
    compare: [
      ["-아야/어야 하다", "-아야 하다 = keharusan umum/aturan; -아/어야겠다 = keputusan pribadi yang baru dibuat."],
    ],
    mistakes: [
      ["먹아야겠어요.", "먹어야겠어요.", "Aturan vokal sama dengan -아요/어요."],
    ],
    topik: "Dialog listening TOPIK II: keputusan pembicara (soal 'apa yang akan dilakukan wanita').",
    drills: [
      ["피곤하니까 오늘은 일찍 ___. (자다)", "자야겠어요", ["자아야겠어요", "잘야겠어요", "자어야겠어요"], "자 + 아야 → 자야겠어요."],
      ["이 책은 다시 ___. (읽다)", "읽어야겠어요", ["읽아야겠어요", "읽야겠어요", "읽어야겠아요"], "읽 + 어야겠어요."],
    ],
  },

  "3:에 비해(서)": {
    form: [
      "Kata benda + 에 비해(서): 작년에 비해, 가격에 비해",
      "Kata kerja/sifat: -(으)ㄴ/는 것에 비해, atau -(으)ㄴ/는 데 비해",
      "Arti: dibandingkan (dengan)",
    ],
    examples: [
      ["올해는 {작년에 비해} 비가 적게 왔다.", "Tahun ini hujan lebih sedikit dibanding tahun lalu."],
      ["이 식당은 {가격에 비해서} 양이 많아요.", "Restoran ini porsinya banyak dibanding harganya."],
      ["{데뷔 때에 비해} 노래 실력이 많이 늘었어요.", "Dibanding saat debut, kemampuan menyanyinya sangat meningkat."],
      ["노력한 {것에 비해} 결과가 아쉬워요.", "Hasilnya kurang memuaskan dibanding usahanya."],
    ],
    compare: [
      ["보다", "보다 lebih sederhana dan lisan; 에 비해(서) lebih formal, sering di grafik dan esai."],
    ],
    mistakes: [
      ["작년을 비해 늘었다.", "작년에 비해 늘었다.", "Partikelnya 에, bukan 을/를."],
    ],
    topik: "Wajib untuk menulis 53 (membandingkan data grafik) dan bacaan TOPIK II.",
    drills: [
      ["2026년은 2020년___ 이용자가 두 배로 늘었다.", "에 비해", ["을 비해", "이 비해서", "에서 비해"], "Kata benda + 에 비해."],
      ["이 휴대폰은 성능___ 가격이 싼 편이에요.", "에 비해서", ["을 비해서", "에게 비해서", "로 비해서"], "Kata benda + 에 비해서."],
    ],
  },

  "3:에 따라(서)": {
    form: [
      "Kata benda + 에 따라(서): 나라에 따라, 사람에 따라",
      "Arti 1: tergantung pada (나라에 따라 문화가 달라요)",
      "Arti 2: sesuai dengan (규칙에 따라)",
      "Kata kerja: -(으)ㅁ에 따라 (gaya tulisan: 기술이 발달함에 따라)",
    ],
    examples: [
      ["{사람에 따라} 생각이 달라요.", "Pemikiran berbeda tergantung orangnya."],
      ["{회사 규정에 따라} 휴가를 신청하세요.", "Ajukan cuti sesuai peraturan perusahaan."],
      ["{날씨에 따라서} 공연 장소가 바뀔 수 있습니다.", "Lokasi pertunjukan bisa berubah tergantung cuaca."],
      ["기술이 {발달함에 따라} 생활이 편리해졌다.", "Seiring perkembangan teknologi, hidup menjadi praktis."],
    ],
    compare: [
      ["에 비해(서)", "에 비해 = membandingkan; 에 따라 = tergantung/sesuai."],
    ],
    mistakes: [
      ["나라를 따라 문화가 달라요.", "나라에 따라 문화가 달라요.", "Untuk 'tergantung', pakai 에 따라 (을/를 따라 berarti 'mengikuti/menyusuri')."],
    ],
    topik: "Bacaan dan esai TOPIK II; menulis 53 (… 연령에 따라 차이가 있다).",
    drills: [
      ["가격은 크기___ 달라요.", "에 따라", ["를 따라", "에 대해", "에서 따라"], "'Tergantung ukuran' → 에 따라."],
      ["안내___ 질서를 지켜 주시기 바랍니다.", "에 따라", ["이 따라", "에게 따라", "으로 따라"], "'Sesuai arahan' → 에 따라."],
    ],
  },

  "3:에 대해(서)": {
    form: [
      "Kata benda + 에 대해(서): 한국 문화에 대해서",
      "Sebelum kata benda: 에 대한 (한국 문화에 대한 책)",
      "Arti: tentang / mengenai",
    ],
    examples: [
      ["{한국 역사에 대해} 공부하고 있어요.", "Saya sedang belajar tentang sejarah Korea."],
      ["이번 신곡{에 대해서} 어떻게 생각하세요?", "Bagaimana pendapat Anda tentang lagu baru ini?"],
      ["{환경 문제에 대한} 관심이 높아지고 있다.", "Perhatian terhadap masalah lingkungan semakin meningkat."],
      ["회사{에 대해서} 궁금한 점이 있으면 질문하세요.", "Kalau ada yang ingin ditanyakan tentang perusahaan, silakan bertanya."],
    ],
    compare: [
      ["에 따라(서)", "에 따라 = tergantung; 에 대해 = tentang."],
    ],
    mistakes: [
      ["한국 문화에 대해서 책을 읽었어요.", "한국 문화에 대한 책을 읽었어요.", "Sebelum kata benda pakai 에 대한."],
    ],
    topik: "Sangat sering di soal esai 54 (… 에 대해 쓰십시오) dan wawancara kerja.",
    drills: [
      ["저는 케이팝 산업___ 관심이 많아요.", "에 대해", ["을 대해", "에 대한서", "에 따라서"], "'Tentang' → 에 대해."],
      ["이것은 한국 음식___ 책이에요.", "에 대한", ["에 대해서", "에 대한의", "을 대한"], "Sebelum kata benda → 에 대한."],
    ],
  },

  "3:만큼": {
    form: [
      "Kata benda + 만큼, ditulis menempel: 언니만큼, 가수만큼",
      "Arti: se- / sebanyak / setara dengan",
      "Negatif: … 만큼 … 지 않다 (tidak se- …)",
      "Kata kerja/sifat + -(으)ㄴ/는 만큼 ditulis berspasi (pola level 4)",
    ],
    examples: [
      ["저도 {언니만큼} 키가 커요.", "Saya juga setinggi kakak."],
      ["한국어를 {한국 사람만큼} 잘하고 싶어요.", "Saya ingin pandai bahasa Korea seperti orang Korea."],
      ["올해는 {작년만큼} 춥지 않아요.", "Tahun ini tidak sedingin tahun lalu."],
      ["이 노래도 {데뷔곡만큼} 인기가 많아요.", "Lagu ini juga sepopuler lagu debutnya."],
    ],
    compare: [
      ["처럼/같이", "처럼 = seperti (cara/rupa); 만큼 = setara dalam jumlah/taraf."],
      ["보다", "보다 = lebih; 만큼 = sama."],
    ],
    mistakes: [
      ["언니 만큼 키가 커요.", "언니만큼 키가 커요.", "Setelah kata benda, 만큼 ditulis menempel."],
    ],
    topik: "Soal partikel TOPIK II dan bacaan perbandingan.",
    drills: [
      ["저도 형___ 노래를 잘해요.", "만큼", ["만큼을", "보다만큼", "이 만큼"], "Kata benda + 만큼 (menempel)."],
      ["이번 시험은 지난번___ 어렵지 않았어요.", "만큼", ["만큼이", "에 만큼", "을만큼"], "'Tidak sesulit' → 만큼 … 지 않다."],
    ],
  },

  "3:마다": {
    form: [
      "Kata benda + 마다: 날마다, 주말마다, 사람마다",
      "Arti: setiap / masing-masing",
      "Pengecualian: 매일 (bukan 일마다), tetapi 날마다 juga benar",
    ],
    examples: [
      ["{아침마다} 한국어 뉴스를 들어요.", "Setiap pagi saya mendengarkan berita bahasa Korea."],
      ["{사람마다} 취향이 달라요.", "Selera setiap orang berbeda."],
      ["{콘서트마다} 다른 앙코르 곡을 불러요.", "Di setiap konser mereka menyanyikan lagu encore yang berbeda."],
      ["버스가 {10분마다} 와요.", "Busnya datang setiap 10 menit."],
    ],
    compare: [
      ["만큼", "만큼 = se-; 마다 = setiap."],
    ],
    mistakes: [
      ["매 주말마다 쉬어요.", "주말마다 쉬어요. / 매주 주말에 쉬어요.", "매 dan 마다 sama-sama 'setiap'; gabungannya berlebihan (겹말), hindari di tulisan/TOPIK."],
    ],
    topik: "Bacaan TOPIK (kebiasaan, jadwal) dan listening.",
    drills: [
      ["저는 ___ 운동을 해요. (토요일)", "토요일마다", ["토요일에마다요", "토요일을마다", "토요일 마다서"], "Kata benda + 마다."],
      ["나라___ 인사하는 방법이 달라요.", "마다", ["마다에", "을 마다", "에마다요"], "'Setiap negara' → 나라마다."],
    ],
  },

  "3:(이)라도": {
    form: [
      "Kata benda tanpa batchim + 라도: 커피라도, 전화라도",
      "Kata benda berbatchim + 이라도: 물이라도, 문자라도",
      "Arti: setidaknya … (bukan pilihan terbaik, tapi lumayan)",
      "Juga: siapa pun/apa pun (누구라도, 언제라도)",
    ],
    examples: [
      ["바쁘면 {문자라도} 보내 주세요.", "Kalau sibuk, setidaknya kirim pesan."],
      ["배고프면 {빵이라도} 먹을래요?", "Kalau lapar, mau makan roti dulu (seadanya)?"],
      ["궁금한 게 있으면 {언제라도} 연락하세요.", "Kalau ada yang ingin ditanyakan, hubungi kapan pun."],
      ["콘서트에 못 가면 {온라인으로라도} 볼 거예요.", "Kalau tidak bisa ke konser, setidaknya saya akan menonton online."],
    ],
    compare: [
      ["(이)나", "(이)나 = atau (memilih); (이)라도 = setidaknya (pilihan cadangan)."],
    ],
    mistakes: [
      ["물라도 마시세요.", "물이라도 마시세요.", "Kata benda berbatchim + 이라도."],
    ],
    topik: "Dialog listening TOPIK II (saran alternatif).",
    drills: [
      ["시간이 없으면 ___ 한잔해요. (차)", "차라도", ["차이라도", "차라두", "차라도요서"], "Tanpa batchim + 라도."],
      ["밥을 못 먹었으면 ___ 드세요. (과일)", "과일이라도", ["과일라도", "과일이라두", "과일이나도"], "Berbatchim + 이라도."],
    ],
  },

  "3:-(으)ㄴ/는다고 해도": {
    form: [
      "Kata kerja: tanpa batchim + -ㄴ다고 해도, berbatchim + -는다고 해도",
      "Kata sifat + -다고 해도; kata benda + -(이)라고 해도",
      "Lampau: -았/었다고 해도",
      "Arti: sekalipun (dikatakan/diandaikan) …, tetap …",
    ],
    examples: [
      ["아무리 {바쁘다고 해도} 건강은 챙겨야 해요.", "Sesibuk apa pun, kesehatan tetap harus dijaga."],
      ["{외국인이라고 해도} 규칙은 지켜야 해요.", "Sekalipun orang asing, peraturan tetap harus ditaati."],
      ["지금 {출발한다고 해도} 늦을 거예요.", "Sekalipun berangkat sekarang, tetap akan terlambat."],
      ["모두가 {반대한다고 해도} 저는 제 꿈을 포기하지 않을 거예요.", "Sekalipun semua orang menentang, saya tidak akan menyerah pada mimpi saya."],
    ],
    compare: [
      ["-더라도", "Makna mirip; -다고 해도 lebih menekankan 'meskipun begitu keadaannya/katanya'."],
      ["-다고 하다", "Bentuk dasar kutipan pernyataan."],
    ],
    mistakes: [
      ["지금 출발하다고 해도 늦을 거예요.", "지금 출발한다고 해도 늦을 거예요.", "Kata kerja memakai -ㄴ/는다고 해도."],
      ["학생이다고 해도 …", "학생이라고 해도 …", "Kata benda memakai -(이)라고 해도."],
    ],
    topik: "Esai TOPIK II dan bacaan opini (… 다고 해도 …해야 한다).",
    drills: [
      ["아무리 일이 ___ 밥은 먹어야죠. (많다)", "많다고 해도", ["많는다고 해도", "많라고 해도", "많다구 해도"], "Kata sifat → -다고 해도."],
      ["지금 택시를 ___ 시간 안에 못 갈 거예요. (타다)", "탄다고 해도", ["타다고 해도", "타는다고 해도", "탄다구 해도"], "Kata kerja tanpa batchim → -ㄴ다고 해도."],
    ],
  },
};
