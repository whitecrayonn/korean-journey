// Penjelasan lengkap grammar TOPIK 6. Key = ID progres "6:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {

  "6:-(으)ㄹ진대": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ진대; berbatchim lain + -을진대",
      "Arti: karena/jika (memang) demikian, (maka tentu) … — gaya kuno dan sangat formal",
      "Sering dengan kalimat retoris: 어찌 …겠는가?",
      "Ungkapan yang masih dipakai: 생각할진대, 보건대 (lihat juga -건대)",
    ],
    examples: [
      ["백성이 {원할진대} 왕이 어찌 거절하겠는가.", "Jika rakyat menginginkannya, bagaimana raja bisa menolak?"],
      ["모두가 {찬성할진대} 더 이상 망설일 이유가 없다.", "Jika semua setuju, tidak ada alasan untuk ragu lagi."],
      ["하늘이 {도우실진대} 반드시 이루어질 것이다.", "Jika langit menolong, pasti akan terwujud."],
      ["그의 노력을 {생각할진대} 이 결과는 당연하다.", "Mengingat usahanya, hasil ini sudah sewajarnya."],
    ],
    compare: [
      ["-(으)니까", "Versi modern dan umum; -(으)ㄹ진대 hanya muncul di teks sastra/kuno."],
    ],
    mistakes: [
      ["원하는진대", "원할진대", "Bentuknya -(으)ㄹ진대."],
    ],
    topik: "Hanya untuk pemahaman bacaan sastra/klasik di TOPIK II tingkat 6; tidak perlu dipakai saat menulis.",
    drills: [
      ["모두가 ___ 무엇을 두려워하겠는가. (함께하다)", "함께할진대", ["함께하는진대", "함께한진대", "함께하을진대"], "Tanpa batchim + ㄹ진대."],
      ["뜻이 ___ 무엇이 두렵겠는가. (있다)", "있을진대", ["있는진대", "있ㄹ진대", "있은진대"], "Berbatchim + 을진대."],
    ],
  },

  "6:-거늘": {
    form: [
      "Batang + -거늘: 이해하시거늘, 있거늘",
      "Lampau: -았/었거늘",
      "Arti: padahal … / (hal itu saja) sudah …, apalagi … (gaya sastra)",
      "Sering dengan 하물며 (apalagi) dan pertanyaan retoris",
    ],
    examples: [
      ["부모님도 {이해하시거늘} 하물며 친구가 이해하지 못하겠는가.", "Orang tua saja bisa memahami, apalagi teman—masa tidak bisa?"],
      ["어린아이도 {아는 일이거늘} 어른이 모르다니.", "Anak kecil saja tahu hal itu, masa orang dewasa tidak tahu."],
      ["그렇게 {말렸거늘} 결국 일을 저질렀다.", "Padahal sudah dicegah begitu, akhirnya dia berbuat juga."],
      ["동물도 은혜를 {알거늘} 사람이 은혜를 모른다면 되겠는가.", "Binatang saja tahu balas budi, masa manusia tidak?"],
    ],
    compare: [
      ["-는데/-(으)ㄴ데", "Versi modern dari 'padahal'; -거늘 khusus teks sastra."],
    ],
    mistakes: [
      ["아는거늘", "알거늘", "Batang langsung + -거늘."],
    ],
    topik: "Pemahaman bacaan sastra TOPIK II tingkat 6.",
    drills: [
      ["그토록 ___ 그는 끝내 떠났다. (붙잡다, lampau)", "붙잡았거늘", ["붙잡은거늘", "붙잡았는거늘", "붙잡거늘었다"], "Lampau + 거늘."],
      ["작은 새도 둥지를 ___ 하물며 사람이야. (그리워하다)", "그리워하거늘", ["그리워한거늘", "그리워하는거늘", "그리워해거늘"], "Batang + 거늘."],
    ],
  },

  "6:-건대": {
    form: [
      "Batang kata kerja persepsi/pikiran + -건대: 생각하건대, 보건대, 듣건대, 바라건대",
      "Arti: menurut yang saya (pikirkan/lihat/dengar/harapkan) …",
      "Diletakkan di awal kalimat sebagai pembuka formal",
    ],
    examples: [
      ["{생각하건대} 이번 결정은 옳았다.", "Menurut pemikiran saya, keputusan kali ini benar."],
      ["{바라건대} 모두 늘 건강하시기를 빕니다.", "Harapan saya, semoga semuanya senantiasa sehat."],
      ["{듣건대} 그 회사가 곧 새 그룹을 데뷔시킨다고 한다.", "Yang saya dengar, perusahaan itu akan segera mendebutkan grup baru."],
      ["{보건대} 이 계획은 성공 가능성이 높다.", "Menurut pengamatan saya, rencana ini berpeluang besar berhasil."],
    ],
    compare: [
      ["에 의하면 / 에 따르면", "에 따르면 = menurut sumber lain; -건대 = menurut pengamatan/pikiran pembicara sendiri."],
    ],
    mistakes: [
      ["생각한건대", "생각하건대", "Batang langsung + -건대."],
    ],
    topik: "Bacaan opini dan pidato formal TOPIK II tingkat 6; 바라건대 juga dipakai di surat resmi.",
    drills: [
      ["___ 이 문제는 쉽게 해결되지 않을 것이다. (보다)", "보건대", ["본건대", "보는건대", "봐건대"], "Batang + 건대."],
      ["___ 앞으로도 많은 관심 부탁드립니다. (바라다)", "바라건대", ["바란건대", "바라는건대", "바래건대"], "Batang + 건대."],
    ],
  },

  "6:-기로서니": {
    form: [
      "Batang + -기로서니: 바쁘기로서니, 잘못했기로서니",
      "Lampau: -았/었기로서니",
      "Arti: sekalipun (memang) …, masa sampai … (tidak menerima alasan itu)",
      "Kalimat akhir: pertanyaan retoris atau protes",
    ],
    examples: [
      ["아무리 {바쁘기로서니} 연락 한 번 못 하니?", "Sesibuk-sibuknya, masa sekali menghubungi pun tidak bisa?"],
      ["{실수했기로서니} 그렇게까지 화를 낼 필요는 없잖아요.", "Sekalipun dia salah, tidak perlu marah sampai segitunya."],
      ["{어리기로서니} 그런 말을 하면 안 되지.", "Sekalipun masih kecil, tidak boleh bicara begitu."],
      ["아무리 {피곤하기로서니} 약속을 잊으면 어떡해요?", "Secapek apa pun, masa sampai lupa janji?"],
    ],
    compare: [
      ["-기는커녕", "Maknanya lain; -기로서니 menolak sebuah alasan sebagai pembenaran."],
      ["-다손 치더라도", "Makna mirip ('anggaplah …, tetap'), lebih formal."],
    ],
    mistakes: [
      ["바쁜기로서니", "바쁘기로서니", "Batang langsung + -기로서니."],
    ],
    topik: "Bacaan dan dialog TOPIK II tingkat 6 (protes atau teguran).",
    drills: [
      ["아무리 ___ 인사도 안 하면 어떡해요? (급하다)", "급하기로서니", ["급한기로서니", "급하기로써니", "급했기로서는"], "Batang + 기로서니."],
      ["돈이 ___ 남의 것을 가져가면 안 된다. (없다)", "없기로서니", ["없는기로서니", "없기로써니", "없어기로서니"], "Batang + 기로서니."],
    ],
  },

  "6:-(으)ㄴ즉": {
    form: [
      "Kata kerja + -(으)ㄴ즉: 들은즉, 본즉 (setelah …, ternyata)",
      "Kata benda + 인즉: 사연인즉, 이유인즉 (kalau soal …-nya)",
      "Arti: setelah … (diketahui) / kalau soal …, (penjelasannya …) — gaya tulisan",
    ],
    examples: [
      ["그의 말을 {들은즉} 사정이 딱했다.", "Setelah mendengar ceritanya, keadaannya memprihatinkan."],
      ["{사연인즉} 이렇다.", "Kalau soal ceritanya, begini."],
      ["{이유인즉} 비행기가 지연되었다는 것이었다.", "Alasannya, ternyata pesawatnya tertunda."],
      ["가서 {본즉} 소문과는 전혀 달랐다.", "Setelah pergi dan melihat, ternyata sama sekali berbeda dengan rumor."],
    ],
    compare: [
      ["-았/었더니", "Versi umum dari 'setelah saya …, ternyata'."],
    ],
    mistakes: [
      ["이유즉", "이유인즉", "Kata benda + 인즉."],
    ],
    topik: "Bacaan narasi dan sastra TOPIK II tingkat 6.",
    drills: [
      ["___ 모두 오해였다. (알아보다)", "알아본즉", ["알아보는즉", "알아봤은즉", "알아보은즉"], "Kata kerja → -(으)ㄴ즉."],
      ["___ 그는 그날 아팠다고 한다. (이야기)", "이야기인즉", ["이야기즉", "이야기는즉", "이야기인즈"], "Kata benda + 인즉."],
    ],
  },

  "6:-노라고": {
    form: [
      "Batang kata kerja + -노라고 (biasanya: -노라고 했는데 / 하노라고 했지만)",
      "Arti: (saya) sudah berusaha …, (tetapi hasilnya kurang)",
      "Subjek biasanya saya; nuansa merendah atau menyesal",
    ],
    examples: [
      ["{하노라고} 했는데 결과가 좋지 않네요.", "Saya sudah berusaha, tapi hasilnya kurang baik."],
      ["{쓰노라고} 썼는데 글씨가 엉망이에요.", "Sudah berusaha menulis, tapi tulisannya berantakan."],
      ["{준비하노라고} 했지만 부족한 점이 많았습니다.", "Saya sudah berusaha mempersiapkan, tapi masih banyak kekurangan."],
      ["열심히 {설명하노라고} 했는데 다들 이해 못 한 것 같아요.", "Saya sudah berusaha menjelaskan, tapi sepertinya semua belum paham."],
    ],
    compare: [
      ["-(으)려고 하다", "-(으)려고 했는데 = tadinya mau; -노라고 했는데 = sudah berusaha keras."],
      ["-느라고", "-느라고 = karena sedang melakukan (sebab, umum); -노라고 (했는데) = sudah berusaha …, gaya tulisan/kuno."],
    ],
    mistakes: [
      ["한노라고 했는데", "하노라고 했는데", "Batang langsung + -노라고."],
    ],
    topik: "Bacaan dan dialog TOPIK II tingkat 6 (merendah).",
    drills: [
      ["___ 했는데 실수가 있었네요. (조심하다)", "조심하노라고", ["조심한노라고", "조심했노라고요서", "조심하는노라고"], "Batang + 노라고."],
      ["빨리 ___ 했는데 늦었어요. (오다)", "오노라고", ["온노라고", "와노라고", "오는노라고"], "Batang + 노라고."],
    ],
  },

  "6:-(으)ㄹ라치면": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ라치면; berbatchim lain + -을라치면",
      "Arti: setiap kali hendak … (selalu terjadi hal yang mengganggu)",
      "Kalimat akhir: kebiasaan yang menjengkelkan (꼭, 늘, 항상)",
    ],
    examples: [
      ["공부를 {할라치면} 꼭 전화가 온다.", "Setiap kali mau belajar, pasti ada telepon."],
      ["잠을 {잘라치면} 아이가 깬다.", "Setiap kali mau tidur, anaknya bangun."],
      ["밥을 {먹을라치면} 손님이 찾아온다.", "Setiap kali mau makan, ada tamu datang."],
      ["외출을 {할라치면} 비가 와요.", "Setiap kali mau keluar, hujan turun."],
    ],
    compare: [
      ["-(으)려고 하다", "Versi umum: 공부하려고 하면 전화가 와요 (setiap kali berniat belajar)."],
    ],
    mistakes: [
      ["하는라치면", "할라치면", "Bentuknya -(으)ㄹ라치면."],
    ],
    topik: "Bacaan narasi TOPIK II tingkat 6.",
    drills: [
      ["쉬려고 ___ 일이 생겨요. (눕다)", "누울라치면", ["눕을라치면", "누운라치면", "눕는라치면"], "눕다 (tak beraturan ㅂ) → 누울라치면."],
      ["책을 ___ 졸려요. (읽다)", "읽을라치면", ["읽라치면", "읽는라치면", "읽은라치면"], "Berbatchim + 을라치면."],
    ],
  },

  "6:-는 마당에": {
    form: [
      "Kata kerja + -는 마당에; kata sifat + -(으)ㄴ 마당에; lampau + -(으)ㄴ 마당에",
      "Arti: dalam situasi (yang sudah begini), …",
      "Biasanya situasi sulit; kalimat akhir: ketidakmungkinan atau keluhan",
    ],
    examples: [
      ["회사가 {어려운 마당에} 보너스는 기대하기 어렵다.", "Dalam situasi perusahaan sulit, bonus sulit diharapkan."],
      ["이미 일이 이렇게 {된 마당에} 후회해도 소용없다.", "Dalam situasi sudah jadi begini, menyesal pun percuma."],
      ["다들 {떠나는 마당에} 혼자 남을 수는 없었다.", "Dalam situasi semua orang pergi, saya tidak bisa tinggal sendiri."],
      ["{시험이 내일인 마당에} 놀 수는 없어요.", "Dalam situasi ujiannya besok, saya tidak bisa main."],
    ],
    compare: [
      ["-(으)ㄴ/는 터라", "-(으)ㄴ/는 터라 = karena keadaannya begitu; -는 마당에 menekankan situasi yang tidak memungkinkan."],
    ],
    mistakes: [
      ["어렵는 마당에", "어려운 마당에", "Kata sifat memakai -(으)ㄴ 마당에."],
    ],
    topik: "Bacaan dan dialog TOPIK II tingkat 6.",
    drills: [
      ["모두가 ___ 저만 쉴 수는 없어요. (일하다)", "일하는 마당에", ["일한 마당에서", "일할 마당에", "일하은 마당에"], "Kata kerja → -는 마당에."],
      ["돈이 ___ 여행은 무리예요. (없다)", "없는 마당에", ["없은 마당에", "없을 마당에", "없어 마당에"], "없다 → -는 마당에."],
    ],
  },

  "6:-는 법이다": {
    form: [
      "Kata kerja + -는 법이다; kata sifat + -(으)ㄴ 법이다",
      "Arti: memang begitulah (kebenaran umum/hukum alam)",
      "Gaya nasihat; mirip -기 마련이다",
    ],
    examples: [
      ["노력하면 결과가 {따르는 법이다}.", "Kalau berusaha, hasil memang akan mengikuti."],
      ["시작이 있으면 끝도 {있는 법이에요}.", "Kalau ada awal, memang pasti ada akhir."],
      ["처음에는 누구나 {서투른 법이다}.", "Di awal siapa pun memang canggung."],
      ["좋은 약은 입에 {쓴 법이다}.", "Obat yang baik memang pahit di mulut."],
    ],
    compare: [
      ["-기 마련이다", "Makna hampir sama; keduanya untuk kebenaran umum."],
    ],
    mistakes: [
      ["서투르는 법이다", "서투른 법이다", "Kata sifat memakai -(으)ㄴ 법이다."],
    ],
    topik: "Bacaan opini dan pepatah di TOPIK II.",
    drills: [
      ["비가 오면 땅이 ___. (굳다)", "굳는 법이다", ["굳은 법이다", "굳을 법이다", "굳는 법하다"], "Kata kerja → -는 법이다."],
      ["건강을 잃으면 다 ___. (잃다)", "잃는 법이다", ["잃은 법이다", "잃을 법이다", "잃는 법이에요다"], "Kata kerja → -는 법이다."],
    ],
  },

  "6:-기 짝이 없다": {
    form: [
      "Kata sifat + -기 짝이 없다: 무례하기 짝이 없다, 안타깝기 짝이 없다",
      "Arti: luar biasa … (tidak ada bandingannya), sering untuk hal negatif",
    ],
    examples: [
      ["그의 태도는 {무례하기 짝이 없었다}.", "Sikapnya luar biasa tidak sopan."],
      ["그 소식을 들으니 {안타깝기 짝이 없다}.", "Mendengar kabar itu, sangat disayangkan."],
      ["이런 실수를 하다니 {부끄럽기 짝이 없습니다}.", "Melakukan kesalahan seperti ini, sungguh memalukan."],
      ["밤길이 {무섭기 짝이 없었다}.", "Jalan malam itu sangat menakutkan."],
    ],
    compare: [
      ["-기 그지없다", "Makna sama; 그지없다 lebih sering untuk perasaan positif (기쁘기 그지없다)."],
      ["-기 이를 데 없다", "Makna sama, juga formal."],
    ],
    mistakes: [
      ["무례한 짝이 없다", "무례하기 짝이 없다", "Bentuknya -기 짝이 없다."],
    ],
    topik: "Bacaan dan esai TOPIK II tingkat 6 (ungkapan intensitas).",
    drills: [
      ["그런 거짓말을 하다니 ___. (한심하다)", "한심하기 짝이 없다", ["한심한 짝이 없다", "한심하게 짝이 없다", "한심하기 짝이 있다"], "Batang + 기 짝이 없다."],
      ["시험에 떨어져서 ___. (속상하다)", "속상하기 짝이 없어요", ["속상한 짝이 없어요", "속상하기 짝이 있어요", "속상해 짝이 없어요"], "Batang + 기 짝이 없어요."],
    ],
  },

  "6:-(으)ㄴ/는 터라": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 터라; sekarang + -는 터라",
      "Kata sifat + -(으)ㄴ 터라; kata benda + 인 터라",
      "Arti: karena keadaannya (memang) begitu, … (gaya tulisan)",
    ],
    examples: [
      ["밤새 {일한 터라} 몹시 피곤했다.", "Karena kerja semalaman, sangat lelah."],
      ["{처음 하는 일인 터라} 실수가 많았어요.", "Karena ini pekerjaan pertama, banyak kesalahan."],
      ["아침을 못 {먹은 터라} 배가 많이 고팠다.", "Karena tidak sempat sarapan, saya sangat lapar."],
      ["다들 {바쁜 터라} 회의 날짜를 정하기 어려웠다.", "Karena semua sibuk, sulit menentukan tanggal rapat."],
    ],
    compare: [
      ["-기 때문에 / 때문에", "Makna mirip; -(으)ㄴ 터라 lebih menekankan keadaan yang sedang dialami, gaya tulisan."],
      ["-는 마당에", "-는 마당에 = dalam situasi (yang tidak memungkinkan)."],
    ],
    mistakes: [
      ["바쁘는 터라", "바쁜 터라", "Kata sifat memakai -(으)ㄴ 터라."],
    ],
    topik: "Bacaan narasi dan opini TOPIK II tingkat 6.",
    drills: [
      ["오랜만에 ___ 할 이야기가 많았다. (만나다, lampau)", "만난 터라", ["만나는 터라고", "만날 터라", "만났는 터라"], "Lampau → -(으)ㄴ 터라."],
      ["___ 길을 잘 몰랐다. (외국인이다)", "외국인인 터라", ["외국인 터라", "외국인이는 터라", "외국인일 터라"], "Kata benda → 인 터라."],
    ],
  },

  "6:-다손 치더라도": {
    form: [
      "Kata kerja: -ㄴ/는다손 치더라도; lampau: -았/었다손 치더라도",
      "Kata sifat: -다손 치더라도; kata benda: -(이)라손 치더라도",
      "Arti: anggaplah (memang) …, tetap saja … (mengakui lalu menolak)",
    ],
    examples: [
      ["실수를 {했다손 치더라도} 그렇게 화낼 일은 아니다.", "Anggap saja dia salah, tetap tidak perlu marah begitu."],
      ["비용이 {많이 든다손 치더라도} 안전이 먼저다.", "Anggaplah biayanya besar, keselamatan tetap nomor satu."],
      ["그 말이 {사실이라손 치더라도} 증거가 필요하다.", "Anggaplah itu benar, tetap perlu bukti."],
      ["아무리 {바쁘다손 치더라도} 건강은 챙겨야 한다.", "Sesibuk apa pun, kesehatan tetap harus dijaga."],
    ],
    compare: [
      ["-(으)ㄴ/는다고 해도", "Makna mirip; -다손 치더라도 lebih kuat dan formal."],
      ["-기로서니", "-기로서니 lebih bernada protes dalam percakapan."],
    ],
    mistakes: [
      ["실수하다손 치더라도 (maksud: anggaplah dia sudah salah)", "실수했다손 치더라도", "Untuk hal yang dianggap sudah terjadi pakai -았/었다손."],
    ],
    topik: "Bacaan opini dan esai TOPIK II tingkat 6 (argumen tandingan).",
    drills: [
      ["그 계획이 ___ 지금은 실행하기 어렵다. (좋다)", "좋다손 치더라도", ["좋는다손 치더라도", "좋다손 치드라도", "좋은다손 치더라도"], "Kata sifat → -다손 치더라도."],
      ["그가 ___ 규칙은 지켜야 한다. (사장이다)", "사장이라손 치더라도", ["사장이다손 치더라도", "사장한다손 치더라도", "사장라손 치더라도"], "Kata benda berbatchim → 이라손 치더라도."],
    ],
  },

  "6:-는 데 기인하다": {
    form: [
      "Kata kerja + -는 데 기인하다; kata sifat + -(으)ㄴ 데 기인하다",
      "Kata benda + 에 기인하다 (스트레스에 기인한 질병)",
      "Arti: disebabkan oleh / berakar dari (gaya akademik)",
    ],
    examples: [
      ["이 문제는 소통이 {부족한 데 기인한다}.", "Masalah ini disebabkan oleh kurangnya komunikasi."],
      ["사고는 운전자의 {부주의에 기인한} 것으로 밝혀졌다.", "Kecelakaan itu terbukti disebabkan oleh kelalaian pengemudi."],
      ["갈등은 서로의 차이를 {인정하지 않는 데 기인한다}.", "Konflik berakar dari tidak mengakui perbedaan satu sama lain."],
      ["성공은 꾸준한 {노력에 기인한다}.", "Kesuksesan berakar dari usaha yang konsisten."],
    ],
    compare: [
      ["(으)로 인해(서)", "(으)로 인해 = disebabkan oleh (umum formal); -는 데 기인하다 lebih akademik dan menempatkan sebab di akhir kalimat."],
    ],
    mistakes: [
      ["부족하는 데 기인한다", "부족한 데 기인한다", "Kata sifat memakai -(으)ㄴ 데 기인하다."],
    ],
    topik: "Esai 54 dan bacaan akademik TOPIK II tingkat 6.",
    drills: [
      ["환경 문제는 자원을 ___. (낭비하다)", "낭비하는 데 기인한다", ["낭비한 데에서 기인하다요", "낭비하는데 기인한다", "낭비할 데 기인한다"], "Kata kerja → -는 데 기인한다 (berspasi)."],
      ["이번 실패는 준비 ___. (부족)", "부족에 기인한다", ["부족을 기인한다", "부족하는 데 기인한다", "부족에서 기인하다요"], "Kata benda + 에 기인한다."],
    ],
  },

  "6:에 다름 아니다": {
    form: [
      "Kata benda + 에 다름 아니다",
      "Arti: tidak lain adalah … (penegasan, gaya tulisan)",
      "Versi umum: 와/과 다름없다, (이)나 마찬가지이다",
      "Catatan: sering dikritik sebagai gaya terjemahan Jepang (일본어 번역투); saat menulis esai lebih aman memakai 와/과 다름없다",
    ],
    examples: [
      ["그것은 {포기에 다름 아니다}.", "Itu tidak lain adalah menyerah."],
      ["침묵은 때로 {동의에 다름 아니다}.", "Diam terkadang tidak lain adalah persetujuan."],
      ["이번 결정은 {도전에 다름 아니었다}.", "Keputusan kali ini tidak lain adalah sebuah tantangan."],
      ["그의 말은 {변명에 다름 아니다}.", "Perkataannya tidak lain hanyalah dalih."],
    ],
    compare: [
      ["에 지나지 않다", "에 지나지 않다 = tidak lebih dari (meremehkan); 에 다름 아니다 = tidak lain adalah (menegaskan)."],
    ],
    mistakes: [
      ["포기와 다름 아니다", "포기에 다름 아니다 / 포기와 다름없다", "Pola ini memakai 에 다름 아니다, atau gunakan versi umum 와 다름없다."],
    ],
    topik: "Esai dan bacaan opini TOPIK II tingkat 6.",
    drills: [
      ["노력하지 않는 것은 ___. (실패)", "실패에 다름 아니다", ["실패를 다름 아니다", "실패에 다름 없다요", "실패에서 다름 아니다"], "Kata benda + 에 다름 아니다."],
      ["그 행동은 ___. (거짓말)", "거짓말에 다름 아니다", ["거짓말을 다름 아니다", "거짓말이 다름 아니다", "거짓말로 다름 아니다"], "Kata benda + 에 다름 아니다."],
    ],
  },

  "6:을/를 금치 못하다": {
    form: [
      "Kata benda perasaan + 을/를 금치 못하다: 놀라움을, 분노를, 눈물을",
      "Arti: tidak dapat menahan (perasaan) …",
      "Gaya berita dan tulisan formal",
    ],
    examples: [
      ["그 소식에 {놀라움을 금치 못했다}.", "Tidak bisa menahan keterkejutan atas kabar itu."],
      ["팬들은 {눈물을 금치 못했다}.", "Para fans tidak bisa menahan air mata."],
      ["시민들은 {분노를 금치 못하고} 있다.", "Warga tidak bisa menahan kemarahan."],
      ["그의 갑작스러운 은퇴 소식에 {아쉬움을 금치 못했다}.", "Tidak bisa menahan rasa sayang atas kabar pensiunnya yang mendadak."],
    ],
    compare: [
      ["-기 그지없다", "-기 그지없다 menekankan besarnya perasaan; 을/를 금치 못하다 menekankan tidak mampu menahannya."],
    ],
    mistakes: [
      ["놀라움에 금치 못했다.", "놀라움을 금치 못했다.", "Partikelnya 을/를."],
    ],
    topik: "Bacaan berita TOPIK II tingkat 6.",
    drills: [
      ["관객들은 감동의 ___. (눈물)", "눈물을 금치 못했다", ["눈물에 금치 못했다", "눈물이 금치 못했다", "눈물로 금치 못했다"], "Kata benda + 을 금치 못했다."],
      ["그 결과에 모두 ___. (실망)", "실망을 금치 못했다", ["실망에 금치 못했다", "실망이 금치 못했다", "실망으로 금치 못했다"], "Kata benda + 을 금치 못했다."],
    ],
  },

  "6:-기 이를 데 없다": {
    form: [
      "Kata sifat + -기 이를 데 없다: 아름답기 이를 데 없다",
      "Arti: tak terlukiskan / sangat sekali (gaya tulisan)",
      "Juga: -기 그지없다, -기 짝이 없다 (makna serupa)",
    ],
    examples: [
      ["그 풍경은 {아름답기 이를 데 없었다}.", "Pemandangannya indah tak terlukiskan."],
      ["합격 소식을 듣고 {기쁘기 이를 데 없었다}.", "Mendengar kabar lulus, saya senang tak terkira."],
      ["그의 행동은 {무책임하기 이를 데 없다}.", "Tindakannya sungguh tidak bertanggung jawab."],
      ["오랜 이별 끝의 재회는 {감격스럽기 이를 데 없었다}.", "Pertemuan kembali setelah perpisahan panjang itu sangat mengharukan."],
    ],
    compare: [
      ["-기 그지없다", "Makna sama."],
      ["-기 짝이 없다", "Makna sama, sering untuk hal negatif."],
    ],
    mistakes: [
      ["아름다운 이를 데 없다", "아름답기 이를 데 없다", "Bentuknya -기 이를 데 없다."],
    ],
    topik: "Bacaan sastra dan esai TOPIK II tingkat 6.",
    drills: [
      ["그날의 공연은 ___. (훌륭하다)", "훌륭하기 이를 데 없었다", ["훌륭한 이를 데 없었다", "훌륭하게 이를 데 없었다", "훌륭하기 이를 데 있었다"], "Batang + 기 이를 데 없었다."],
      ["밤하늘의 별이 ___. (아름답다)", "아름답기 이를 데 없다", ["아름다운 이를 데 없다", "아름다워 이를 데 없다", "아름답기 이를 대 없다"], "Batang + 기 이를 데 없다."],
    ],
  },

  "6:-는 한편": {
    form: [
      "Kata kerja + -는 한편; kata sifat + -(으)ㄴ 한편",
      "Juga sebagai kata sambung: 한편 (sementara itu) di awal kalimat",
      "Arti: (melakukan A), sementara di sisi lain (juga B)",
    ],
    examples: [
      ["정부는 지원을 {확대하는 한편} 규제도 강화했다.", "Pemerintah memperluas dukungan, sementara itu memperketat regulasi."],
      ["그는 낮에 회사에 {다니는 한편} 밤에는 대학원에서 공부한다.", "Siang dia bekerja di kantor, sementara malamnya kuliah S2."],
      ["합격해서 {기쁜 한편} 걱정도 된다.", "Senang karena lulus, di sisi lain juga khawatir."],
      ["매출은 늘었다. {한편} 비용도 크게 증가했다.", "Penjualan meningkat. Sementara itu, biaya juga naik tajam."],
    ],
    compare: [
      ["-는 데 반해", "-는 데 반해 = kontras dua hal yang berlawanan; -는 한편 = dua tindakan/sisi yang berjalan bersamaan."],
    ],
    mistakes: [
      ["확대한 한편 강화했다. (maksud: bersamaan)", "확대하는 한편 강화했다.", "Untuk tindakan yang berjalan bersamaan, pakai -는 한편."],
    ],
    topik: "Bacaan berita dan esai TOPIK II tingkat 5–6.",
    drills: [
      ["회사는 신제품을 ___ 해외 시장도 개척했다. (개발하다)", "개발하는 한편", ["개발한 한편이", "개발할 한편", "개발하은 한편"], "Kata kerja → -는 한편."],
      ["졸업해서 ___ 아쉽기도 하다. (시원하다)", "시원한 한편", ["시원하는 한편", "시원할 한편", "시원해 한편"], "Kata sifat → -(으)ㄴ 한편."],
    ],
  },

  "6:에 힘입어": {
    form: [
      "Kata benda + 에 힘입어: 성원에 힘입어, 지원에 힘입어",
      "Arti: berkat (dukungan/dorongan dari …)",
      "Gaya berita, pidato, dan pengumuman",
    ],
    examples: [
      ["{팬들의 성원에 힘입어} 앙코르 공연이 결정되었다.", "Berkat dukungan fans, konser encore diputuskan."],
      ["{정부의 지원에 힘입어} 수출이 크게 늘었다.", "Berkat dukungan pemerintah, ekspor meningkat tajam."],
      ["{입소문에 힘입어} 영화가 흥행에 성공했다.", "Berkat promosi dari mulut ke mulut, film itu sukses di box office."],
      ["{여러분의 응원에 힘입어} 끝까지 달릴 수 있었습니다.", "Berkat dukungan Anda sekalian, saya bisa berlari sampai akhir."],
    ],
    compare: [
      ["-(으)ㄴ 덕분에", "덕분에 = berkat (umum, lisan); 에 힘입어 lebih formal dan sering di berita."],
    ],
    mistakes: [
      ["팬들의 응원을 힘입어", "팬들의 응원에 힘입어", "Partikelnya 에."],
    ],
    topik: "Bacaan berita TOPIK II dan pidato penerimaan penghargaan.",
    drills: [
      ["___ 좋은 결과를 얻었습니다. (여러분의 관심)", "여러분의 관심에 힘입어", ["여러분의 관심을 힘입어", "여러분의 관심으로 힘입어", "여러분의 관심에서 힘입어"], "Kata benda + 에 힘입어."],
      ["한류 열풍___ 한국어 학습자가 늘었다.", "에 힘입어", ["을 힘입어", "에게 힘입어", "로 힘입어서요"], "Kata benda + 에 힘입어."],
    ],
  },

  "6:을/를 계기로": {
    form: [
      "Kata benda + 을/를 계기로 (계기로 하여): 이번 수상을 계기로",
      "Arti: menjadikan … sebagai momentum / titik awal",
      "Kalimat akhir biasanya perubahan atau tekad",
    ],
    examples: [
      ["{이번 수상을 계기로} 더 성장하겠습니다.", "Dengan penghargaan ini sebagai momentum, saya akan semakin berkembang."],
      ["{한국 드라마를 계기로} 한국어 공부를 시작했어요.", "Drama Korea menjadi titik awal saya belajar bahasa Korea."],
      ["{그 사건을 계기로} 안전 규정이 강화되었다.", "Sejak peristiwa itu, peraturan keselamatan diperketat."],
      ["{여행을 계기로} 진로를 바꾸게 되었다.", "Perjalanan itu menjadi titik balik saya mengubah arah karier."],
    ],
    compare: [
      ["을/를 통해(서)", "을/를 통해 = melalui (sarana); 을/를 계기로 = sebagai titik awal perubahan."],
      ["에 즈음하여", "에 즈음하여 = menjelang peristiwa."],
    ],
    mistakes: [
      ["이번 일에 계기로", "이번 일을 계기로", "Partikelnya 을/를."],
    ],
    topik: "Wawancara kerja (한국어를 배우게 된 계기), 자기소개서, dan esai TOPIK II.",
    drills: [
      ["케이팝___ 한국 문화에 관심을 갖게 되었다.", "을 계기로", ["에 계기로", "를 계기로", "을 계기에"], "케이팝 berbatchim → 을 계기로."],
      ["___ 저는 마케팅에 관심을 갖게 됐습니다. (인턴 경험)", "인턴 경험을 계기로", ["인턴 경험에 계기로", "인턴 경험이 계기로", "인턴 경험를 계기로"], "Kata benda + 을 계기로."],
    ],
  },

  "6:에 비추어 (보다)": {
    form: [
      "Kata benda + 에 비추어 (보면/볼 때)",
      "Arti: mengingat / jika dilihat dari … (sebagai dasar penilaian)",
      "Gaya tulisan formal",
    ],
    examples: [
      ["{지난 경험에 비추어 보면} 이번에도 성공할 것이다.", "Jika dilihat dari pengalaman lalu, kali ini pun akan berhasil."],
      ["{상식에 비추어 볼 때} 그 주장은 설득력이 없다.", "Jika dilihat dari akal sehat, klaim itu tidak meyakinkan."],
      ["{현재 상황에 비추어} 계획을 수정할 필요가 있다.", "Mengingat situasi saat ini, rencana perlu direvisi."],
      ["{법에 비추어 보면} 그 행동은 문제가 된다.", "Jika dilihat dari sisi hukum, tindakan itu bermasalah."],
    ],
    compare: [
      ["에 비해(서)", "에 비해 = dibandingkan; 에 비추어 = berdasarkan/mengingat."],
    ],
    mistakes: [
      ["경험을 비추어 보면", "경험에 비추어 보면", "Partikelnya 에."],
    ],
    topik: "Esai 54 dan bacaan opini TOPIK II tingkat 6.",
    drills: [
      ["과거의 사례___ 이 정책은 효과가 클 것이다.", "에 비추어 볼 때", ["을 비추어 볼 때", "에 비해 볼 때서", "에서 비추어 볼 때"], "Kata benda + 에 비추어 볼 때."],
      ["그의 실력___ 이번 결과는 아쉽다.", "에 비추어 보면", ["을 비추어 보면", "에게 비추어 보면", "로 비추어 보면"], "Kata benda + 에 비추어 보면."],
    ],
  },

  "6:을/를 차치하고": {
    form: [
      "Kata benda + 을/를 차치하고 (atau 차치하더라도)",
      "Arti: mengesampingkan … (dulu), (masih ada masalah lain)",
      "Gaya tulisan formal",
    ],
    examples: [
      ["{비용 문제는 차치하고} 시간이 부족하다.", "Mengesampingkan masalah biaya, waktunya pun kurang."],
      ["{맛은 차치하고} 가격이 너무 비싸다.", "Rasanya dikesampingkan dulu, harganya terlalu mahal."],
      ["{결과를 차치하더라도} 과정에서 많은 것을 배웠다.", "Terlepas dari hasilnya, saya belajar banyak dari prosesnya."],
      ["{개인적인 감정은 차치하고} 객관적으로 판단해야 한다.", "Mengesampingkan perasaan pribadi, kita harus menilai secara objektif."],
    ],
    compare: [
      ["을/를 막론하고", "을/를 막론하고 = tanpa memandang (semua termasuk); 을/를 차치하고 = mengesampingkan satu hal untuk membahas hal lain."],
    ],
    mistakes: [
      ["비용에 차치하고", "비용은 차치하고 / 비용을 차치하고", "Partikelnya 을/를 (sering juga 은/는 untuk kontras)."],
    ],
    topik: "Esai dan bacaan opini TOPIK II tingkat 6.",
    drills: [
      ["___ 위치가 너무 멀다. (가격)", "가격은 차치하고", ["가격에 차치하고", "가격이 차치하고", "가격으로 차치하고"], "Kata benda + 은/을 차치하고."],
      ["___ 이 계획은 현실성이 없다. (비용 문제)", "비용 문제를 차치하더라도", ["비용 문제에 차치하더라도", "비용 문제가 차치하더라도", "비용 문제로 차치하더라도"], "Kata benda + 를 차치하더라도."],
    ],
  },

  "6:-는 것은 물론(이고)": {
    form: [
      "Kata kerja + -는 것은 물론(이고): 노래하는 것은 물론이고",
      "Kata benda + 은/는 물론(이고): 한국어는 물론이고",
      "Arti: tentu saja …, (bahkan) juga …",
      "Bagian kedua memakai 도 atau 까지",
    ],
    examples: [
      ["{한국어는 물론이고} 영어와 일본어도 잘한다.", "Bahasa Korea sudah pasti, bahkan bahasa Inggris dan Jepang pun ia kuasai."],
      ["그는 {노래하는 것은 물론} 작곡까지 한다.", "Tentu saja dia bernyanyi, bahkan dia juga menciptakan lagu."],
      ["{국내는 물론} 해외에서도 인기가 많다.", "Bukan hanya di dalam negeri, di luar negeri pun populer."],
      ["이 제품은 {디자인은 물론이고} 성능도 뛰어나다.", "Desainnya jelas bagus, performanya pun unggul."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "Makna mirip; -는 것은 물론 menekankan bahwa hal pertama sudah jelas/pasti."],
    ],
    mistakes: [
      ["한국어를 물론이고 영어도 해요.", "한국어는 물론이고 영어도 해요.", "Kata benda + 은/는 물론."],
    ],
    topik: "Esai 53–54 dan bacaan TOPIK II; juga 자기소개서 (… 은 물론 …).",
    drills: [
      ["그는 ___ 팬들도 잘 챙긴다. (동료)", "동료는 물론이고", ["동료를 물론이고", "동료가 물론이고", "동료은 물론이고"], "Kata benda + 는 물론이고."],
      ["그녀는 춤을 ___ 연기까지 잘한다. (추다)", "추는 것은 물론", ["춘 것은 물론", "추는 것을 물론", "출 것은 물론"], "Kata kerja + 는 것은 물론."],
    ],
  },

  "6:-(으)ㄴ/는 것도 무리가 아니다": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 것도 무리가 아니다; sekarang + -는 것도 무리가 아니다",
      "Kata sifat + -(으)ㄴ 것도 무리가 아니다",
      "Arti: wajar saja / tidak mengherankan (kalau …)",
    ],
    examples: [
      ["그가 {화가 난 것도 무리가 아니다}.", "Wajar saja dia marah."],
      ["밤새 일했으니 {피곤한 것도 무리가 아니다}.", "Sudah bekerja semalaman, wajar saja capek."],
      ["그렇게 연습했으니 {1위를 한 것도 무리가 아니다}.", "Berlatih begitu keras, tidak mengherankan meraih posisi pertama."],
      ["가격이 이렇게 오르니 사람들이 {불만을 갖는 것도 무리가 아니다}.", "Harga naik begini, wajar saja orang-orang tidak puas."],
    ],
    compare: [
      ["-(으)ㄹ 만도 하다", "Makna mirip, lebih lisan."],
      ["-(으)ㄹ 법하다", "Makna mirip; -는 것도 무리가 아니다 lebih formal dan tertulis."],
    ],
    mistakes: [
      ["피곤하는 것도 무리가 아니다", "피곤한 것도 무리가 아니다", "Kata sifat memakai -(으)ㄴ 것도."],
    ],
    topik: "Bacaan opini dan esai TOPIK II tingkat 6.",
    drills: [
      ["그렇게 무리했으니 ___. (아프다)", "아픈 것도 무리가 아니다", ["아프는 것도 무리가 아니다", "아파는 것도 무리가 아니다", "아픈 것도 무리가 없다요"], "Kata sifat → -(으)ㄴ 것도 무리가 아니다."],
      ["기대가 컸으니 ___. (실망하다, lampau)", "실망한 것도 무리가 아니다", ["실망하은 것도 무리가 아니다", "실망했는 것도 무리가 아니다", "실망한 것이 무리가 아니다요"], "Lampau → -(으)ㄴ 것도 무리가 아니다."],
    ],
  },

  "6:에 지나지 않다": {
    form: [
      "Kata benda + 에 지나지 않다: 의견에 지나지 않는다",
      "Arti: tidak lebih dari / hanya (meremehkan arti atau jumlahnya)",
      "Gaya tulisan; setara 에 불과하다",
    ],
    examples: [
      ["그것은 개인적인 {의견에 지나지 않는다}.", "Itu tidak lebih dari pendapat pribadi."],
      ["참석률은 {30%에 지나지 않았다}.", "Tingkat kehadiran hanya 30%."],
      ["그 이야기는 {소문에 지나지 않아요}.", "Cerita itu hanyalah rumor."],
      ["지금의 성공은 {시작에 지나지 않는다}.", "Kesuksesan sekarang hanyalah permulaan."],
    ],
    compare: [
      ["에 불과하다", "Makna sama."],
      ["에 다름 아니다", "에 다름 아니다 = tidak lain adalah (menegaskan, bukan meremehkan)."],
    ],
    mistakes: [
      ["의견을 지나지 않는다", "의견에 지나지 않는다", "Partikelnya 에."],
    ],
    topik: "Menulis 53 dan bacaan berita TOPIK II.",
    drills: [
      ["그건 단순한 ___. (실수)", "실수에 지나지 않는다", ["실수를 지나지 않는다", "실수가 지나지 않는다", "실수에 지나지 않은다"], "Kata benda + 에 지나지 않는다."],
      ["응답자는 ___. (100명)", "100명에 지나지 않았다", ["100명을 지나지 않았다", "100명이 지나지 않았다", "100명에서 지나지 않았다"], "Kata benda + 에 지나지 않았다."],
    ],
  },

  "6:-(으)ㄹ 여지가 없다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 여지가 없다; berbatchim lain + -을 여지가 없다",
      "Kata benda + 의 여지가 없다 (의심의 여지가 없다)",
      "Arti: tidak ada ruang untuk … / tidak perlu diragukan",
    ],
    examples: [
      ["그의 실력은 {의심할 여지가 없다}.", "Kemampuannya tidak perlu diragukan."],
      ["이번 결정은 {변경할 여지가 없습니다}.", "Keputusan kali ini tidak bisa diubah lagi."],
      ["{선택의 여지가 없었다}.", "Tidak ada pilihan lain."],
      ["증거가 확실해서 {변명할 여지가 없다}.", "Buktinya jelas, jadi tidak ada ruang untuk berdalih."],
    ],
    compare: [
      ["-(으)ㄹ 리가 없다", "-(으)ㄹ 리가 없다 = tidak mungkin; -(으)ㄹ 여지가 없다 = tidak ada celah/ruang untuk."],
    ],
    mistakes: [
      ["의심하는 여지가 없다", "의심할 여지가 없다", "Bentuknya -(으)ㄹ 여지가 없다."],
    ],
    topik: "Bacaan opini dan esai TOPIK II tingkat 6.",
    drills: [
      ["그 사실은 ___. (반박하다)", "반박할 여지가 없다", ["반박하는 여지가 없다", "반박한 여지가 없다", "반박할 여지가 있다요"], "Tanpa batchim + ㄹ 여지가 없다."],
      ["시간이 없어서 ___. (선택)", "선택의 여지가 없었다", ["선택을 여지가 없었다", "선택하는 여지가 없었다", "선택에 여지가 없었다"], "Kata benda + 의 여지가 없었다."],
    ],
  },

  "6:-는 데 일조하다": {
    form: [
      "Kata kerja + -는 데 일조하다: 높이는 데 일조했다",
      "Kata benda + 에 일조하다 (발전에 일조하다)",
      "Arti: turut berkontribusi / membantu dalam …",
      "Ditulis berspasi (데 일조하다)",
    ],
    examples: [
      ["케이팝은 한국의 이미지를 {높이는 데 일조했다}.", "K-pop turut berkontribusi meningkatkan citra Korea."],
      ["이 캠페인은 환경 의식을 {높이는 데 일조했다}.", "Kampanye ini turut membantu meningkatkan kesadaran lingkungan."],
      ["작은 기부도 사회 {발전에 일조할} 수 있다.", "Donasi kecil pun bisa turut berkontribusi pada kemajuan masyarakat."],
      ["저도 해외 시장을 {개척하는 데 일조하고} 싶습니다.", "Saya juga ingin turut berkontribusi merintis pasar luar negeri."],
    ],
    compare: [
      ["-는 데 (쓰다/좋다/걸리다)", "Struktur -는 데 + kata kerja yang sama (berspasi)."],
    ],
    mistakes: [
      ["높이는데 일조했다", "높이는 데 일조했다", "데 di sini kata benda terikat, jadi ditulis berspasi."],
    ],
    topik: "Esai 54 dan 자기소개서 (… 에 일조하고 싶습니다).",
    drills: [
      ["SNS는 신곡을 ___. (알리다)", "알리는 데 일조했다", ["알리는데 일조했다", "알린 데 일조했다", "알릴 데 일조했다"], "Kata kerja + 는 데 일조했다 (berspasi)."],
      ["그의 연구는 의학 ___. (발전)", "발전에 일조했다", ["발전을 일조했다", "발전하는데 일조했다", "발전이 일조했다"], "Kata benda + 에 일조했다."],
    ],
  },

  "6:-(으)ㄴ/는 데 그치다": {
    form: [
      "Kata kerja + -는 데 그치다; lampau + -(으)ㄴ 데 그치다",
      "Kata benda + 에 그치다 (대책에 그쳤다)",
      "Arti: hanya sebatas … (tidak sampai lebih jauh, biasanya mengecewakan)",
    ],
    examples: [
      ["이번 조치는 일시적인 {대책에 그쳤다}.", "Langkah kali ini hanya sebatas solusi sementara."],
      ["회의는 문제를 {확인하는 데 그쳤다}.", "Rapat itu hanya sebatas mengonfirmasi masalah."],
      ["관객 수는 {천 명에 그쳤다}.", "Jumlah penonton hanya seribu orang."],
      ["그는 계획을 {세우는 데 그치고} 실행하지 않았다.", "Dia hanya sebatas membuat rencana dan tidak melaksanakannya."],
    ],
    compare: [
      ["-는 데 그치지 않고", "Bentuk negatif L5: 'tidak berhenti pada …'."],
      ["에 지나지 않다", "Makna mirip; -데 그치다 menekankan berhenti di tahap tertentu."],
    ],
    mistakes: [
      ["확인하는데 그쳤다", "확인하는 데 그쳤다", "데 ditulis berspasi."],
    ],
    topik: "Bacaan berita dan menulis 53 TOPIK II (… 에 그쳤다).",
    drills: [
      ["정부의 발표는 문제를 ___. (지적하다)", "지적하는 데 그쳤다", ["지적하는데 그쳤다", "지적하은 데 그쳤다", "지적할 데 그쳤다"], "Kata kerja + 는 데 그쳤다."],
      ["올해 매출 증가율은 ___. (2%)", "2%에 그쳤다", ["2%을 그쳤다", "2%에서 그쳤다요", "2%가 그쳤다"], "Kata benda + 에 그쳤다."],
    ],
  },

  "6:-(으)ㅁ에도 불구하고": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㅁ에도 불구하고; berbatchim lain + -음에도 불구하고",
      "Lampau: -았/었음에도 불구하고",
      "Kata benda + 에도 불구하고 (비판에도 불구하고)",
      "Arti: meskipun (sangat formal, tulisan dan berita)",
    ],
    examples: [
      ["많은 비판이 {있었음에도 불구하고} 정책은 시행되었다.", "Meskipun banyak kritik, kebijakan tetap dijalankan."],
      ["{바쁘심에도 불구하고} 참석해 주셔서 감사합니다.", "Terima kasih telah hadir meskipun Anda sibuk."],
      ["{부상에도 불구하고} 그는 끝까지 무대를 마쳤다.", "Meskipun cedera, dia menyelesaikan panggung sampai akhir."],
      ["{노력했음에도 불구하고} 결과는 좋지 않았다.", "Meskipun sudah berusaha, hasilnya tidak bagus."],
    ],
    compare: [
      ["-(으)ㄴ/는데도", "Versi umum dan lisan."],
      ["-(으)ㅁ으로써", "Bentuk -(으)ㅁ yang lain: 'dengan (cara) …'."],
    ],
    mistakes: [
      ["노력했는데도 불구하고 (kurang padat di esai)", "노력했음에도 불구하고", "Bukan salah tata bahasa, tetapi di esai formal lebih padat memakai -(으)ㅁ에도 불구하고."],
      ["비판에 불구하고", "비판에도 불구하고", "Jangan lupa 도: 에도 불구하고."],
    ],
    topik: "Sangat sering di esai 54 dan bacaan berita TOPIK II.",
    drills: [
      ["어려운 ___ 그들은 포기하지 않았다. (상황이다)", "상황임에도 불구하고", ["상황이음에도 불구하고", "상황에 불구하고", "상황인데 불구하고"], "Kata benda + 임에도 불구하고."],
      ["열심히 ___ 시험에 떨어졌다. (공부하다, lampau)", "공부했음에도 불구하고", ["공부했음에 불구하고", "공부하음에도 불구하고", "공부했음에 불구하구"], "Lampau → -았/었음에도 불구하고."],
    ],
  },

  "6:-(으)ㅁ으로써": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㅁ으로써; berbatchim lain + -음으로써",
      "Arti: dengan (cara) melakukan …, (hasilnya …)",
      "Gaya tulisan formal; jangan tertukar dengan -(으)므로 (karena)",
    ],
    examples: [
      ["규칙을 {지킴으로써} 사고를 예방할 수 있다.", "Dengan mematuhi aturan, kecelakaan dapat dicegah."],
      ["매일 {운동함으로써} 건강을 유지한다.", "Dengan berolahraga setiap hari, kesehatan terjaga."],
      ["서로 {대화함으로써} 오해를 풀었다.", "Dengan saling berdialog, kesalahpahaman terselesaikan."],
      ["기술을 {개발함으로써} 경쟁력을 높였다.", "Dengan mengembangkan teknologi, daya saing meningkat."],
    ],
    compare: [
      ["(으)로써", "Pola L4 setelah kata benda (대화로써); -(으)ㅁ으로써 setelah kata kerja."],
      ["-(으)므로", "-(으)므로 = karena; -(으)ㅁ으로써 = dengan cara."],
    ],
    mistakes: [
      ["지키므로써 예방할 수 있다.", "지킴으로써 예방할 수 있다.", "Bentuknya -(으)ㅁ으로써 (kata benda -(으)ㅁ + 으로써)."],
    ],
    topik: "Pola kunci menulis 54 untuk menjelaskan cara/solusi.",
    drills: [
      ["책을 많이 ___ 어휘력을 키울 수 있다. (읽다)", "읽음으로써", ["읽으므로써", "읽음으로서", "읽기로써"], "Berbatchim + 음으로써."],
      ["쓰레기를 ___ 환경을 보호할 수 있다. (줄이다)", "줄임으로써", ["줄이므로써", "줄임으로서", "줄이으로써"], "Tanpa batchim + ㅁ으로써."],
    ],
  },

  "6:-(으)ㄴ/는 듯싶다": {
    form: [
      "Kata kerja sekarang + -는 듯싶다; lampau + -(으)ㄴ 듯싶다; akan + -(으)ㄹ 듯싶다",
      "Kata sifat + -(으)ㄴ 듯싶다; kata benda + 인 듯싶다",
      "Arti: tampaknya / rasanya (dugaan pembicara, sedikit lunak)",
    ],
    examples: [
      ["이번에는 꼭 {합격할 듯싶다}.", "Rasanya kali ini pasti lulus."],
      ["그 사람은 벌써 {떠난 듯싶어요}.", "Sepertinya orang itu sudah pergi."],
      ["이 방법이 더 {나은 듯싶습니다}.", "Tampaknya cara ini lebih baik."],
      ["밖에 비가 {오는 듯싶네요}.", "Sepertinya di luar hujan."],
    ],
    compare: [
      ["-(으)ㄴ/는 듯하다", "Makna sama; -듯싶다 sedikit lebih subjektif (perasaan pembicara)."],
      ["-(으)ㄴ/는 것 같다", "Versi lisan yang paling umum."],
    ],
    mistakes: [
      ["나으는 듯싶다", "나은 듯싶다", "낫다 (kata sifat, tak beraturan ㅅ) → 나은 듯싶다."],
    ],
    topik: "Bacaan dan esai TOPIK II tingkat 6.",
    drills: [
      ["내일은 날씨가 ___. (맑다)", "맑을 듯싶다", ["맑는 듯싶다", "맑을 드싶다", "말글 듯싶다"], "Dugaan masa depan → 맑을 듯싶다."],
      ["그는 이미 그 사실을 ___. (알다, lampau)", "안 듯싶다", ["알은 듯싶다", "안 듯십다", "알 듯싶었었다"], "알다 lampau → 안 듯싶다."],
    ],
  },

  "6:-아/어 마지않다": {
    form: [
      "Bentuk -아/어 + 마지않다: 기대해 마지않다, 존경해 마지않다, 감사해 마지않다",
      "Arti: sangat/sungguh-sungguh … (perasaan yang tulus, sangat formal)",
      "Dipakai terbatas pada kata kerja perasaan: 기대하다, 바라다, 존경하다, 사랑하다, 감사하다",
    ],
    examples: [
      ["앞으로의 활약을 {기대해 마지않습니다}.", "Kami sangat menantikan kiprah Anda ke depannya."],
      ["제가 {존경해 마지않는} 선배님입니다.", "Beliau adalah senior yang sangat saya hormati."],
      ["여러분의 건강과 행복을 {바라 마지않습니다}.", "Kami sungguh mengharapkan kesehatan dan kebahagiaan Anda sekalian."],
      ["그동안의 도움에 {감사해 마지않습니다}.", "Kami sangat berterima kasih atas bantuan selama ini."],
    ],
    compare: [
      ["-기 그지없다", "-기 그지없다 dipakai dengan kata sifat; -아/어 마지않다 dengan kata kerja perasaan."],
    ],
    mistakes: [
      ["기대하고 마지않습니다.", "기대해 마지않습니다.", "Bentuknya -아/어 마지않다."],
    ],
    topik: "Pidato, surat resmi, dan bacaan TOPIK II tingkat 6.",
    drills: [
      ["여러분의 성공을 ___. (기원하다)", "기원해 마지않습니다", ["기원하고 마지않습니다", "기원하 마지않습니다", "기원해 마지않읍니다"], "하다 → 해 마지않습니다."],
      ["제가 ___ 작가입니다. (존경하다)", "존경해 마지않는", ["존경하고 마지않는", "존경해 마지않은", "존경해 마지 않는요"], "Sebelum kata benda → 마지않는."],
    ],
  },

  "6:-(으)ㄴ/는 바와 같이": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 바와 같이; sekarang + -는 바와 같이",
      "Arti: sebagaimana (yang telah …)",
      "Ungkapan wajib esai: 위에서 살펴본 바와 같이, 앞서 말한 바와 같이",
    ],
    examples: [
      ["{위에서 살펴본 바와 같이} 문제는 복합적이다.", "Sebagaimana telah dibahas di atas, masalahnya kompleks."],
      ["{앞서 말한 바와 같이} 소통이 가장 중요하다.", "Sebagaimana telah disebutkan sebelumnya, komunikasi adalah yang terpenting."],
      ["{여러분도 아시는 바와 같이} 이번 프로젝트는 매우 중요합니다.", "Sebagaimana Anda ketahui, proyek ini sangat penting."],
      ["{그래프에서 보는 바와 같이} 이용자 수가 꾸준히 증가했다.", "Sebagaimana terlihat di grafik, jumlah pengguna terus meningkat."],
    ],
    compare: [
      ["-(으)ㄴ/는 바", "Bentuk dasar dari pola ini (L5)."],
      ["-다시피", "Versi lebih lisan: 아시다시피."],
    ],
    mistakes: [
      ["위에서 살펴보는 바와 같이 (di kesimpulan esai)", "위에서 살펴본 바와 같이", "Merujuk ke bagian yang sudah dibahas memakai -(으)ㄴ 바와 같이."],
    ],
    topik: "Pola wajib untuk paragraf kesimpulan menulis 54.",
    drills: [
      ["___ 이 문제는 우리 모두의 책임이다. (앞에서 말하다, lampau)", "앞에서 말한 바와 같이", ["앞에서 말하는 바와 같이서", "앞에서 말한 바 와같이", "앞에서 말할 바와 같이"], "Lampau → -(으)ㄴ 바와 같이."],
      ["___ 매출이 두 배로 늘었다. (표에서 보다)", "표에서 보는 바와 같이", ["표에서 보은 바와 같이", "표에서 볼 바와 같이", "표에서 보는 바와 같아"], "Sekarang → -는 바와 같이."],
    ],
  },

  "6:에도 아랑곳하지 않고": {
    form: [
      "Kata benda + 에도 아랑곳하지 않고: 비난에도 아랑곳하지 않고",
      "Kata kerja: -는 것에도 아랑곳하지 않고",
      "Arti: tanpa peduli / tidak menghiraukan …",
    ],
    examples: [
      ["{비난에도 아랑곳하지 않고} 자신의 길을 걸었다.", "Tanpa peduli kritik, ia menempuh jalannya sendiri."],
      ["{비가 오는 것에도 아랑곳하지 않고} 팬들은 줄을 섰다.", "Tanpa menghiraukan hujan, para fans tetap antre."],
      ["{주변의 반대에도 아랑곳하지 않고} 유학을 떠났다.", "Tanpa peduli penentangan orang sekitar, dia berangkat kuliah ke luar negeri."],
      ["{추위에도 아랑곳하지 않고} 아이들은 밖에서 놀았다.", "Tanpa menghiraukan dingin, anak-anak bermain di luar."],
    ],
    compare: [
      ["을/를 막론하고", "을/를 막론하고 = tanpa memandang (semua termasuk); 에도 아랑곳하지 않고 = tidak menghiraukan hambatan."],
    ],
    mistakes: [
      ["비난에도 아랑곳하고 않고", "비난에도 아랑곳하지 않고", "Bagian negatifnya -지 않고: 아랑곳하지 않고."],
    ],
    topik: "Bacaan narasi dan berita TOPIK II tingkat 6.",
    drills: [
      ["그는 ___ 계속 연습했다. (부상)", "부상에도 아랑곳하지 않고", ["부상에도 아랑곳하고 않고", "부상에 아랑곳하지 않아서요", "부상이 아랑곳하지 않고"], "Kata benda + 에도 아랑곳하지 않고."],
      ["___ 그들은 결혼했다. (부모님의 반대)", "부모님의 반대에도 아랑곳하지 않고", ["부모님의 반대에도 아랑곳하고", "부모님의 반대가 아랑곳하지 않고", "부모님의 반대로 아랑곳하지 않고"], "Kata benda + 에도 아랑곳하지 않고."],
    ],
  },

  "6:-(으)ㄹ 소지가 있다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 소지가 있다; berbatchim lain + -을 소지가 있다",
      "Kata benda + 의 소지가 있다 (오해의 소지가 있다)",
      "Arti: berpotensi / ada kemungkinan (menimbulkan hal yang tidak diinginkan)",
    ],
    examples: [
      ["그 표현은 {오해의 소지가 있다}.", "Ungkapan itu berpotensi menimbulkan salah paham."],
      ["이 조항은 {악용될 소지가 있습니다}.", "Pasal ini berpotensi disalahgunakan."],
      ["애매한 설명은 {논란의 소지가 있다}.", "Penjelasan yang ambigu berpotensi menimbulkan kontroversi."],
      ["안전 장치가 없으면 사고가 {발생할 소지가 크다}.", "Tanpa alat pengaman, potensi terjadinya kecelakaan besar."],
    ],
    compare: [
      ["-(으)ㄹ 여지가 없다", "Bentuk mirip ('ruang untuk'); -(으)ㄹ 소지가 있다 khusus potensi hal negatif."],
    ],
    mistakes: [
      ["오해하는 소지가 있다", "오해할 소지가 있다 / 오해의 소지가 있다", "Pakai -(으)ㄹ 소지 atau benda + 의 소지."],
    ],
    topik: "Bacaan berita, opini, dan esai TOPIK II tingkat 6.",
    drills: [
      ["그 광고는 소비자를 ___. (속이다)", "속일 소지가 있다", ["속이는 소지가 있다", "속인 소지가 있다", "속이을 소지가 있다"], "Tanpa batchim + ㄹ 소지가 있다."],
      ["이 문장은 ___. (오해)", "오해의 소지가 있다", ["오해를 소지가 있다", "오해에 소지가 있다", "오해가 소지가 있다"], "Kata benda + 의 소지가 있다."],
    ],
  },

  "6:-(으)ㄹ 수 없는 노릇이다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 수(는) 없는 노릇이다; berbatchim lain + -을 수(는) 없는 노릇이다",
      "Arti: tidak bisa begitu saja … / tidak masuk akal kalau …",
      "Nuansa: keadaan yang tidak bisa dibiarkan atau diterima",
    ],
    examples: [
      ["이대로 {포기할 수는 없는 노릇이다}.", "Tidak bisa begitu saja menyerah seperti ini."],
      ["계속 {기다릴 수만도 없는 노릇이에요}.", "Tidak bisa terus-terusan menunggu saja."],
      ["모든 책임을 한 사람에게 {돌릴 수는 없는 노릇이다}.", "Tidak masuk akal kalau semua tanggung jawab dilimpahkan ke satu orang."],
      ["문제를 {모른 척할 수는 없는 노릇이다}.", "Tidak bisa pura-pura tidak tahu masalahnya."],
    ],
    compare: [
      ["-(으)ㄹ 수밖에 없다", "-(으)ㄹ 수밖에 없다 = terpaksa; -(으)ㄹ 수 없는 노릇이다 = tidak bisa dibiarkan begitu."],
    ],
    mistakes: [
      ["포기하는 수 없는 노릇이다", "포기할 수 없는 노릇이다", "Bentuknya -(으)ㄹ 수 없는 노릇이다."],
    ],
    topik: "Bacaan opini dan esai TOPIK II tingkat 6.",
    drills: [
      ["손님을 계속 ___. (기다리게 하다)", "기다리게 할 수는 없는 노릇이다", ["기다리게 하는 수는 없는 노릇이다", "기다리게 할 수는 없는 노릇한다", "기다리게 할 수 없은 노릇이다"], "Tanpa batchim + ㄹ 수는 없는 노릇이다."],
      ["문제를 그냥 ___. (덮다)", "덮을 수는 없는 노릇이다", ["덮는 수는 없는 노릇이다", "덮ㄹ 수는 없는 노릇이다", "덮을 수는 없은 노릇이다"], "Berbatchim + 을 수는 없는 노릇이다."],
    ],
  },

  "6:-기 위함이다": {
    form: [
      "Kata kerja + -기 위함이다: 보호하기 위함이다",
      "Kata benda + 을/를 위함이다",
      "Arti: (hal itu) adalah untuk / tujuannya adalah … (formal, tulisan)",
      "Pola umum: A-(으)ㄴ 것은 B-기 위함이다",
    ],
    examples: [
      ["이 제도를 만든 것은 소비자를 {보호하기 위함이다}.", "Sistem ini dibuat untuk melindungi konsumen."],
      ["규칙을 정한 것은 모두의 안전을 {지키기 위함입니다}.", "Peraturan ditetapkan untuk menjaga keselamatan semua orang."],
      ["제가 한국어를 배우는 것은 한국 회사에서 {일하기 위함입니다}.", "Saya belajar bahasa Korea untuk bisa bekerja di perusahaan Korea."],
      ["이 모든 노력은 {팬들을 위함이다}.", "Semua usaha ini untuk para fans."],
    ],
    compare: [
      ["-기 위해서 / 을/를 위해서", "-기 위해서 di tengah kalimat; -기 위함이다 di akhir kalimat sebagai penegasan tujuan."],
    ],
    mistakes: [
      ["보호하기 위해이다.", "보호하기 위함이다.", "Bentuk akhirnya -기 위함이다."],
    ],
    topik: "Esai 54 dan 자기소개서 (… 하기 위함입니다).",
    drills: [
      ["회의를 하는 것은 의견을 ___. (모으다)", "모으기 위함이다", ["모으기 위해이다", "모으는 위함이다", "모을 위함이다"], "Kata kerja + 기 위함이다."],
      ["이 행사를 연 것은 ___. (지역 주민)", "지역 주민을 위함이다", ["지역 주민을 위해이다", "지역 주민에 위함이다", "지역 주민이 위함이다"], "Kata benda + 을 위함이다."],
    ],
  },

  "6:-다는 것은 말할 것도 없다": {
    form: [
      "Kata kerja: -ㄴ/는다는 것은; kata sifat: -다는 것은; kata benda: -(이)라는 것은 + 말할 것도 없다",
      "Bentuk singkat: … 은/는 말할 것도 없다 (setelah kata benda)",
      "Arti: tidak perlu dikatakan lagi bahwa … (penegasan di esai)",
    ],
    examples: [
      ["건강이 {중요하다는 것은 말할 것도 없다}.", "Tak perlu dikatakan lagi bahwa kesehatan itu penting."],
      ["교육이 미래를 {바꾼다는 것은 말할 것도 없다}.", "Tak perlu dikatakan lagi bahwa pendidikan mengubah masa depan."],
      ["그가 최고의 {가수라는 것은 말할 것도 없다}.", "Tak perlu dikatakan lagi bahwa dia penyanyi terbaik."],
      ["{가격은 말할 것도 없고} 품질도 뛰어나다.", "Harganya tak perlu dibahas lagi, kualitasnya juga unggul."],
    ],
    compare: [
      ["-(으)ㄹ 나위가 없다", "말할 나위도 없다 memiliki makna serupa."],
      ["-는 것은 물론(이고)", "Bentuk singkat … 은 말할 것도 없고 ≈ … 은 물론이고."],
    ],
    mistakes: [
      ["중요한다는 것은 말할 것도 없다", "중요하다는 것은 말할 것도 없다", "Kata sifat memakai -다는 것은."],
    ],
    topik: "Pola pembuka/penegas yang sangat berguna di menulis 54.",
    drills: [
      ["환경 보호가 ___. (필요하다)", "필요하다는 것은 말할 것도 없다", ["필요한다는 것은 말할 것도 없다", "필요하다는 것이 말할 것도 있다", "필요하는 것은 말할 것도 없다"], "Kata sifat → -다는 것은 말할 것도 없다."],
      ["독서가 사고력을 ___. (키우다)", "키운다는 것은 말할 것도 없다", ["키우다는 것은 말할 것도 없다", "키우는다는 것은 말할 것도 없다", "키운다는 것은 말할 것이 없다요"], "Kata kerja tanpa batchim → -ㄴ다는 것은."],
    ],
  },

  "6:-는 반면(에) (tulisan)": {
    form: [
      "Kata kerja + -는 반면(에); lampau + -(으)ㄴ 반면(에); kata sifat + -(으)ㄴ 반면(에)",
      "Dalam esai: menyajikan kelebihan dan kekurangan (장점이 있는 반면 단점도 있다)",
      "Arti: sebaliknya / di sisi lain (gaya esai)",
    ],
    examples: [
      ["온라인 교육은 {편리한 반면} 집중하기 어렵다는 단점이 있다.", "Pendidikan online memang praktis, namun di sisi lain punya kelemahan: sulit fokus."],
      ["SNS는 정보를 빠르게 {전달하는 반면에} 가짜 뉴스도 쉽게 퍼진다.", "SNS menyampaikan informasi dengan cepat, sebaliknya berita palsu juga mudah menyebar."],
      ["도시 생활은 {편리한 반면} 스트레스가 많다.", "Hidup di kota praktis, tetapi stresnya banyak."],
      ["재택근무는 시간을 {절약할 수 있는 반면에} 소통이 어려울 수 있다.", "Kerja dari rumah bisa menghemat waktu, sebaliknya komunikasi bisa sulit."],
    ],
    compare: [
      ["-(으)ㄴ/는 반면에", "Pola L3 yang sama; di level 6 dipakai untuk paragraf pro-kontra esai."],
      ["-는 데 반해", "Makna sama, juga gaya tulisan."],
    ],
    mistakes: [
      ["편리하는 반면", "편리한 반면", "Kata sifat memakai -(으)ㄴ 반면."],
    ],
    topik: "Pola kunci menulis 54 (pro-kontra) dan menulis 53.",
    drills: [
      ["인공지능은 업무 효율을 ___ 일자리를 줄일 수 있다. (높이다)", "높이는 반면", ["높인 반면이", "높일 반면", "높이은 반면"], "Kata kerja → -는 반면."],
      ["이 방법은 비용이 ___ 시간이 오래 걸린다. (적게 들다)", "적게 드는 반면에", ["적게 들은 반면에", "적게 들 반면에", "적게 든는 반면에"], "들다 (ㄹ hilang) → 드는 반면에."],
    ],
  },

  "6:-(으)ㄹ 필요가 있다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 필요가 있다; berbatchim lain + -을 필요가 있다",
      "Negatif: -(으)ㄹ 필요가 없다",
      "Arti: perlu … (gaya esai untuk menyampaikan solusi)",
    ],
    examples: [
      ["이 문제에 대해 사회 전체가 {고민할 필요가 있다}.", "Seluruh masyarakat perlu memikirkan masalah ini."],
      ["청소년의 스마트폰 사용 시간을 {줄일 필요가 있다}.", "Waktu penggunaan ponsel remaja perlu dikurangi."],
      ["처음부터 완벽할 {필요는 없다}.", "Tidak perlu sempurna dari awal."],
      ["다양한 의견을 {들을 필요가 있습니다}.", "Kita perlu mendengarkan berbagai pendapat."],
    ],
    compare: [
      ["-는 것이 바람직하다", "Pola esai L5: 'sebaiknya …'."],
      ["-아야/어야 하다", "-아야 하다 = harus (lebih kuat); -(으)ㄹ 필요가 있다 = perlu (lebih lunak, cocok untuk esai)."],
    ],
    mistakes: [
      ["고민하는 필요가 있다", "고민할 필요가 있다", "Bentuknya -(으)ㄹ 필요가 있다."],
    ],
    topik: "Pola kunci menulis 54 untuk paragraf solusi.",
    drills: [
      ["정부는 대책을 ___. (마련하다)", "마련할 필요가 있다", ["마련하는 필요가 있다", "마련한 필요가 있다", "마련할 필요가 있는다"], "Tanpa batchim + ㄹ 필요가 있다."],
      ["외국어를 배울 때 실수를 ___. (두려워하다, tidak perlu)", "두려워할 필요가 없다", ["두려워할 필요가 안 있다", "두려워하는 필요가 없다", "두려워할 필요를 없다"], "Negatif → -(으)ㄹ 필요가 없다."],
    ],
  },

  "6:-다고 볼 수 있다": {
    form: [
      "Kata kerja: -ㄴ/는다고 볼 수 있다; kata sifat: -다고 볼 수 있다",
      "Kata benda: -(이)라고 볼 수 있다; lampau: -았/었다고 볼 수 있다",
      "Arti: dapat dikatakan bahwa … (kesimpulan yang hati-hati di esai)",
    ],
    examples: [
      ["이는 긍정적인 {변화라고 볼 수 있다}.", "Ini dapat dikatakan sebagai perubahan positif."],
      ["케이팝의 성공은 SNS 덕분이{라고 볼 수 있다}.", "Kesuksesan K-pop dapat dikatakan berkat SNS."],
      ["이 결과를 보면 노력이 {중요하다고 볼 수 있다}.", "Melihat hasil ini, dapat dikatakan bahwa usaha itu penting."],
      ["두 나라의 관계가 {개선되었다고 볼 수 있다}.", "Dapat dikatakan bahwa hubungan kedua negara membaik."],
    ],
    compare: [
      ["-다고 하다", "-다고 하다 = mengutip orang lain; -다고 볼 수 있다 = penilaian penulis sendiri."],
    ],
    mistakes: [
      ["긍정적인 변화다고 볼 수 있다", "긍정적인 변화라고 볼 수 있다", "Kata benda memakai -(이)라고."],
      ["증가한다고 볼 수 있다 (maksud: sudah meningkat)", "증가했다고 볼 수 있다", "Untuk hasil yang sudah terjadi pakai -았/었다고."],
    ],
    topik: "Pola kunci menulis 53–54 untuk menyimpulkan.",
    drills: [
      ["이것은 새로운 ___. (문화이다)", "문화라고 볼 수 있다", ["문화다고 볼 수 있다", "문화이라고 볼 수 있다요", "문화한다고 볼 수 있다"], "Kata benda tanpa batchim → 라고 볼 수 있다."],
      ["결과적으로 이 정책은 ___. (성공하다, lampau)", "성공했다고 볼 수 있다", ["성공한다고 볼 수 있었다요", "성공했다라고 볼 수 있다", "성공하다고 볼 수 있다"], "Lampau → -았/었다고 볼 수 있다."],
    ],
  },
};
