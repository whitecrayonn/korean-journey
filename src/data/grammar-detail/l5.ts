// Penjelasan lengkap grammar TOPIK 5. Key = ID progres "5:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {

  "5:-(으)ㄹ지라도": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ지라도; berbatchim lain + -을지라도",
      "Lampau: -았/었을지라도; kata benda: -일지라도",
      "Arti: sekalipun / walaupun (andaian, gaya formal dan tulisan)",
      "Kalimat akhir sering berisi tekad atau keharusan",
    ],
    examples: [
      ["아무리 {힘들지라도} 포기하지 않겠습니다.", "Sekalipun berat, saya tidak akan menyerah."],
      ["작은 {실수일지라도} 반복되면 큰 문제가 된다.", "Sekalipun kesalahan kecil, kalau terulang akan jadi masalah besar."],
      ["모두가 {반대할지라도} 저는 제 길을 가겠어요.", "Sekalipun semua menentang, saya akan menempuh jalan saya."],
      ["이미 {늦었을지라도} 사과는 해야 한다.", "Sekalipun sudah terlambat, tetap harus meminta maaf."],
    ],
    compare: [
      ["-더라도", "Makna sama; -(으)ㄹ지라도 lebih formal dan tertulis."],
      ["-아/어도", "-아/어도 paling umum dan lisan."],
    ],
    mistakes: [
      ["힘든지라도 참겠습니다.", "힘들지라도 참겠습니다.", "Bentuknya -(으)ㄹ지라도."],
      ["학생지라도 규칙을 지켜야 한다.", "학생일지라도 규칙을 지켜야 한다.", "Kata benda + 일지라도."],
    ],
    topik: "Bacaan opini dan esai TOPIK II tingkat 5–6.",
    drills: [
      ["결과가 ___ 후회하지 않을 거예요. (나쁘다)", "나쁠지라도", ["나쁜지라도", "나쁘을지라도", "나뻐지라도"], "Tanpa batchim + ㄹ지라도."],
      ["비록 ___ 최선을 다해야 한다. (작은 일이다)", "작은 일일지라도", ["작은 일지라도", "작은 일인지라도", "작은 일이을지라도"], "Kata benda + 일지라도."],
    ],
  },

  "5:-(으)ㄴ들": {
    form: [
      "Kata kerja/sifat + -(으)ㄴ들: 후회한들, 운들, 크다 → 큰들",
      "Kata benda + 인들 (누군들, 무엇인들)",
      "Arti: sekalipun …, (apa gunanya / tidak ada bedanya)",
      "Kalimat akhir biasanya pertanyaan retoris (무슨 소용이 있겠어요?) atau negatif",
    ],
    examples: [
      ["지금 {후회한들} 무슨 소용이 있겠어요?", "Sekalipun menyesal sekarang, apa gunanya?"],
      ["아무리 {운들} 돌아오지 않아요.", "Sekeras apa pun menangis, dia tidak akan kembali."],
      ["{누군들} 그런 상황에서 화가 안 나겠어요?", "Siapa pun, mana mungkin tidak marah dalam situasi begitu?"],
      ["돈이 {많은들} 건강을 잃으면 무슨 의미가 있을까요?", "Sekalipun uangnya banyak, apa artinya kalau kehilangan kesehatan?"],
    ],
    compare: [
      ["-아/어 봤자", "Makna mirip ('percuma'); -(으)ㄴ들 lebih tertulis dan sering dalam pertanyaan retoris."],
    ],
    mistakes: [
      ["지금 후회하는들 소용없어요.", "지금 후회한들 소용없어요.", "Bentuknya -(으)ㄴ들."],
    ],
    topik: "Bacaan sastra dan opini TOPIK II tingkat tinggi.",
    drills: [
      ["지금 서둘러 ___ 기차를 탈 수 없을 거예요. (가다)", "간들", ["가는들", "갈들", "가은들"], "Kata kerja tanpa batchim → 간들."],
      ["아무리 ___ 결과는 바뀌지 않아요. (울다)", "운들", ["울은들", "우는들", "울들"], "울다 (ㄹ hilang) → 운들."],
    ],
  },

  "5:-든(지) -든(지)": {
    form: [
      "Batang + -든지 (atau -든): 가든지, 먹든",
      "Pola: A-든지 B-든지 (entah A atau B); A-든지 말든지 (mau A atau tidak)",
      "Kata benda: (이)든지 (언제든지, 누구든지, 무엇이든지)",
      "Ejaan: -든지 (pilihan), bukan -던지 (masa lalu)",
    ],
    examples: [
      ["{가든지 말든지} 마음대로 하세요.", "Mau pergi atau tidak, terserah Anda."],
      ["{비가 오든지 눈이 오든지} 공연은 진행됩니다.", "Hujan atau salju, pertunjukan tetap berlangsung."],
      ["궁금한 게 있으면 {언제든지} 물어보세요.", "Kalau ada yang ingin ditanyakan, tanyakan kapan saja."],
      ["{커피든 차든} 아무거나 괜찮아요.", "Kopi atau teh, apa saja boleh."],
    ],
    compare: [
      ["-거나", "-거나 = atau (pilih salah satu); -든지 menekankan 'yang mana pun hasilnya sama'."],
      ["-던", "-던 berhubungan dengan masa lalu; jangan tertukar ejaannya."],
    ],
    mistakes: [
      ["가던지 말던지 상관없어요.", "가든지 말든지 상관없어요.", "Untuk pilihan, tulis -든지 (bukan -던지)."],
    ],
    topik: "Bacaan dan menulis TOPIK II; ejaan -든지/-던지 sering diuji.",
    drills: [
      ["___ 말든지 알아서 하세요. (먹다)", "먹든지", ["먹던지", "먹은지", "먹든지요서"], "Pilihan → -든지."],
      ["___ 연락하세요. (언제)", "언제든지", ["언제던지", "언제덴지", "언제이든지요"], "Kata tanya + 든지."],
    ],
  },

  "5:-(으)ㄹ망정": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ망정; berbatchim lain + -을망정",
      "Arti 1: lebih baik … daripada … (굶을망정 빌리지 않는다)",
      "Arti 2: walaupun …, tetapi (가난할망정 행복하다)",
      "Gaya tulisan dan pernyataan tekad",
    ],
    examples: [
      ["{굶을망정} 남의 돈은 빌리지 않겠다.", "Lebih baik kelaparan daripada meminjam uang orang."],
      ["{실패할망정} 도전은 멈추지 않겠습니다.", "Walaupun gagal, saya tidak akan berhenti mencoba."],
      ["{가난할망정} 마음만은 부자예요.", "Walaupun miskin, hatinya kaya."],
      ["{늦을망정} 대충 하고 싶지는 않아요.", "Lebih baik terlambat daripada mengerjakan asal-asalan."],
    ],
    compare: [
      ["-(으)ㄹ 바에야", "-(으)ㄹ 바에야 = daripada A (yang tidak disukai), lebih baik B; -(으)ㄹ망정 = rela menerima A demi tidak melakukan B."],
      ["-느니", "Makna mirip, lebih lisan."],
    ],
    mistakes: [
      ["굶는망정 빌리지 않아요.", "굶을망정 빌리지 않아요.", "Bentuknya -(으)ㄹ망정."],
    ],
    topik: "Bacaan sastra dan esai TOPIK II tingkat tinggi.",
    drills: [
      ["___ 거짓말은 하지 않겠다. (손해를 보다)", "손해를 볼망정", ["손해를 보는망정", "손해를 본망정", "손해를 보을망정"], "Tanpa batchim + ㄹ망정."],
      ["___ 비겁하게 살고 싶지 않다. (지다)", "질망정", ["진망정", "지는망정", "지을망정"], "Tanpa batchim + ㄹ망정."],
    ],
  },

  "5:-기에 망정이지": {
    form: [
      "Batang (biasanya lampau) + -기에 망정이지: 나왔기에 망정이지",
      "Variasi lisan: -(으)니까 망정이지, -아서 망정이지",
      "Arti: untung saja …, (kalau tidak, pasti …)",
      "Kalimat kedua: hal buruk yang hampir terjadi (-(으)ㄹ 뻔했다, -았/었을 거예요)",
    ],
    examples: [
      ["일찍 {나왔기에 망정이지} 비행기를 놓칠 뻔했어요.", "Untung saja berangkat awal, kalau tidak hampir ketinggalan pesawat."],
      ["우산을 {가져왔기에 망정이지} 다 젖을 뻔했어요.", "Untung bawa payung, kalau tidak bisa basah semua."],
      ["파일을 {저장했기에 망정이지} 다 날아갈 뻔했어요.", "Untung filenya sudah disimpan, kalau tidak bisa hilang semua."],
      ["선배가 {도와줬기에 망정이지} 혼자서는 못 했을 거예요.", "Untung senior membantu, kalau sendirian pasti tidak bisa."],
    ],
    compare: [
      ["-(으)ㄹ 뻔하다", "Sering dipakai bersama di bagian kedua: … 뻔했어요."],
    ],
    mistakes: [
      ["일찍 나왔기 망정이지", "일찍 나왔기에 망정이지", "Jangan lupa 에: -기에 망정이지."],
    ],
    topik: "Bacaan dan listening TOPIK II tingkat 5 (kejadian nyaris celaka).",
    drills: [
      ["알람을 ___ 지각할 뻔했어요. (맞추다, lampau)", "맞췄기에 망정이지", ["맞추기에 망정이지만", "맞췄기 망정이지", "맞췄기에 망정이고"], "Lampau + 기에 망정이지."],
      ["미리 ___ 표를 못 살 뻔했어요. (예매하다, lampau)", "예매했기에 망정이지", ["예매하기에 망정이었지요", "예매했기 망정이지", "예매했기에 망정으로"], "Lampau + 기에 망정이지."],
    ],
  },

  "5:-(으)ㄴ/는 이상": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 이상; sekarang + -는 이상",
      "Kata benda + 인 이상 (학생인 이상)",
      "Arti: karena sudah … / selama … (maka harus/pasti …)",
      "Kalimat akhir: keharusan atau kepastian (-아/어야 하다, -(으)ㄹ 수밖에 없다)",
    ],
    examples: [
      ["계약을 {한 이상} 끝까지 책임져야 합니다.", "Karena sudah tanda tangan kontrak, harus bertanggung jawab sampai akhir."],
      ["{시작한 이상} 포기할 수 없어요.", "Karena sudah memulai, tidak bisa menyerah."],
      ["{학생인 이상} 공부를 열심히 해야 한다.", "Selama menjadi pelajar, harus belajar dengan giat."],
      ["증거가 {없는 이상} 그를 의심할 수는 없다.", "Selama tidak ada bukti, kita tidak bisa mencurigainya."],
    ],
    compare: [
      ["-는 한", "-는 한 = selama (syarat yang masih berlaku); -는 이상 = karena kenyataannya sudah begitu."],
      ["-(으)니까", "Lebih umum; -는 이상 lebih tegas dan formal."],
    ],
    mistakes: [
      ["약속하는 이상 지켜야 해요. (maksud: sudah berjanji)", "약속한 이상 지켜야 해요.", "Untuk hal yang sudah terjadi pakai -(으)ㄴ 이상."],
    ],
    topik: "Bacaan opini dan esai TOPIK II (… 한 이상 …해야 한다).",
    drills: [
      ["이 일을 ___ 최선을 다하겠습니다. (맡다, lampau)", "맡은 이상", ["맡는 이상이", "맡을 이상", "맡았는 이상"], "Lampau → -(으)ㄴ 이상."],
      ["___ 규칙을 따라야 합니다. (회원이다)", "회원인 이상", ["회원 이상", "회원이는 이상", "회원일 이상"], "Kata benda → 인 이상."],
    ],
  },

  "5:-는 한이 있더라도": {
    form: [
      "Kata kerja + -는 한이 있더라도: 밤을 새우는 한이 있더라도",
      "Juga: -는 한이 있어도",
      "Arti: meskipun harus (berkorban/menerima akibat buruk), tetap …",
      "Kalimat akhir: tekad kuat",
    ],
    examples: [
      ["밤을 {새우는 한이 있더라도} 오늘 끝내겠습니다.", "Meskipun harus begadang, saya akan menyelesaikannya hari ini."],
      ["{굶는 한이 있더라도} 꿈을 포기하지 않을 거예요.", "Meskipun harus kelaparan, saya tidak akan menyerah pada mimpi."],
      ["손해를 {보는 한이 있더라도} 약속은 지키겠습니다.", "Meskipun harus rugi, janji akan saya tepati."],
      ["{혼나는 한이 있어도} 사실대로 말할게요.", "Meskipun harus dimarahi, saya akan bicara apa adanya."],
    ],
    compare: [
      ["-더라도", "-더라도 = sekalipun (umum); -는 한이 있더라도 = bahkan jika harus mengorbankan sesuatu."],
    ],
    mistakes: [
      ["밤을 새운 한이 있더라도", "밤을 새우는 한이 있더라도", "Bentuknya selalu -는 한이 있더라도."],
    ],
    topik: "Bacaan dan pidato tekad di TOPIK II tingkat tinggi; juga wawancara kerja.",
    drills: [
      ["잠을 못 ___ 이 일은 끝내야 해요. (자다)", "자는 한이 있더라도", ["잔 한이 있더라도", "잘 한이 있더라도", "자는 한이 있드라도"], "Kata kerja + 는 한이 있더라도."],
      ["다시 ___ 최선을 다하겠습니다. (시작하다)", "시작하는 한이 있더라도", ["시작한 한이 있더라도", "시작할 한이 있더라도", "시작하는 한이 있더래도요"], "Kata kerja + 는 한이 있더라도."],
    ],
  },

  "5:-고말고요": {
    form: [
      "Batang + -고말고요: 좋고말고요, 가고말고요",
      "Arti: tentu saja! (menyetujui dengan antusias)",
      "Santai: -고말고; ditulis menempel",
    ],
    examples: [
      ["도와줄 수 있어요? — {도와 드리고말고요}.", "Bisa bantu? — Tentu saja saya bantu."],
      ["같이 가실래요? — {가고말고요}!", "Mau ikut? — Tentu saja!"],
      ["이 노래 좋아해요? — {좋아하고말고요}.", "Suka lagu ini? — Tentu saja suka."],
      ["그 사람을 알아요? — {알고말고요}. 제 친구예요.", "Kenal orang itu? — Tentu saja kenal. Dia teman saya."],
    ],
    compare: [
      ["-지요(죠)?", "-죠 = konfirmasi; -고말고요 = menyetujui dengan penuh keyakinan."],
    ],
    mistakes: [
      ["좋고 말고요.", "좋고말고요.", "Ditulis menempel sebagai satu akhiran."],
    ],
    topik: "Dialog listening TOPIK II (tanggapan setuju yang kuat).",
    drills: [
      ["시간 있으세요? — 네, ___. (있다)", "있고말고요", ["있고 말고요", "있고말구요", "있어말고요"], "Batang + 고말고요 (menempel)."],
      ["이 계획에 찬성하세요? — ___. (찬성하다)", "찬성하고말고요", ["찬성하고 말고요", "찬성해고말고요", "찬성하고말구요"], "Batang + 고말고요."],
    ],
  },

  "5:-(으)ㄹ 따름이다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 따름이다; berbatchim lain + -을 따름이다",
      "Lampau: -았/었을 따름이다",
      "Arti: hanya … (formal, merendah, setara -(으)ㄹ 뿐이다)",
    ],
    examples: [
      ["응원해 주셔서 {감사할 따름입니다}.", "Saya hanya bisa berterima kasih atas dukungannya."],
      ["저는 맡은 일을 {했을 따름입니다}.", "Saya hanya melakukan pekerjaan yang ditugaskan."],
      ["이렇게 큰 상을 받게 되어 {영광일 따름입니다}.", "Menerima penghargaan sebesar ini, saya hanya bisa merasa sangat terhormat."],
      ["결과를 {기다릴 따름이에요}.", "Sekarang saya hanya bisa menunggu hasilnya."],
    ],
    compare: [
      ["-(으)ㄹ 뿐이다", "Makna sama; -(으)ㄹ 따름이다 lebih formal (pidato, wawancara)."],
    ],
    mistakes: [
      ["감사하는 따름입니다.", "감사할 따름입니다.", "Bentuknya -(으)ㄹ 따름이다."],
    ],
    topik: "Pidato penerimaan penghargaan dan wawancara formal; bacaan TOPIK II.",
    drills: [
      ["그저 최선을 ___. (다하다, lampau)", "다했을 따름입니다", ["다한 따름입니다", "다했는 따름입니다", "다했을 따름이에요다"], "Lampau → -았/었을 따름입니다."],
      ["팬 여러분께 ___. (감사하다)", "감사할 따름입니다", ["감사한 따름입니다", "감사하는 따름입니다", "감사할 따름예요"], "Tanpa batchim + ㄹ 따름입니다."],
    ],
  },

  "5:-기 십상이다": {
    form: [
      "Batang + -기 십상이다: 실수하기 십상이다",
      "Arti: mudah sekali / sangat mungkin (terjadi hal yang tidak diinginkan)",
      "Kondisinya biasanya disebut di depan: -(으)면 …기 십상이다",
    ],
    examples: [
      ["그렇게 서두르면 {실수하기 십상이에요}.", "Kalau terburu-buru begitu, mudah sekali berbuat salah."],
      ["준비 없이 가면 {고생하기 십상이다}.", "Kalau pergi tanpa persiapan, sangat mungkin susah."],
      ["밤늦게 먹으면 {살찌기 십상이에요}.", "Kalau makan larut malam, gampang gemuk."],
      ["확인하지 않으면 {오해받기 십상입니다}.", "Kalau tidak memastikan, mudah sekali disalahpahami."],
    ],
    compare: [
      ["-기 일쑤이다", "-기 일쑤이다 = sering terjadi (kebiasaan buruk yang sudah terjadi); -기 십상이다 = sangat mungkin terjadi (dugaan)."],
    ],
    mistakes: [
      ["열심히 하면 성공하기 십상이에요.", "열심히 하면 성공할 거예요.", "-기 십상이다 untuk hasil yang tidak diinginkan."],
    ],
    topik: "Bacaan dan esai TOPIK II (peringatan akibat buruk).",
    drills: [
      ["무리하게 운동하면 ___. (다치다)", "다치기 십상이에요", ["다칠 십상이에요", "다치는 십상이에요", "다치기 십상예요"], "Batang + 기 십상이에요."],
      ["메모하지 않으면 ___. (잊어버리다)", "잊어버리기 십상이다", ["잊어버리는 십상이다", "잊어버릴 십상이다", "잊어버리기 십상하다"], "Batang + 기 십상이다."],
    ],
  },

  "5:-기 나름이다": {
    form: [
      "Batang + -기 나름이다: 하기 나름이다, 생각하기 나름이다",
      "Kata benda + 나름이다: 사람 나름이다 (tergantung orangnya)",
      "Arti: tergantung (cara/usaha seseorang)",
    ],
    examples: [
      ["성공은 {노력하기 나름이에요}.", "Kesuksesan tergantung usaha."],
      ["행복은 {생각하기 나름이다}.", "Kebahagiaan tergantung cara berpikir."],
      ["결과는 {준비하기 나름입니다}.", "Hasilnya tergantung cara persiapan."],
      ["그건 {사람 나름이에요}.", "Itu tergantung orangnya."],
    ],
    compare: [
      ["에 따라(서)", "에 따라 = tergantung (umum); -기 나름이다 menekankan bahwa hasil ditentukan oleh cara/usaha orang itu."],
    ],
    mistakes: [
      ["노력하는 나름이에요.", "노력하기 나름이에요.", "Bentuknya -기 나름이다."],
    ],
    topik: "Esai dan bacaan opini TOPIK II.",
    drills: [
      ["외국어 실력은 ___. (연습하다)", "연습하기 나름이에요", ["연습하는 나름이에요", "연습할 나름이에요", "연습하기 나름예요"], "Batang + 기 나름이에요."],
      ["좋은 동료가 되는 것은 ___. (하다)", "하기 나름이다", ["하는 나름이다", "할 나름이다", "하기 나름하다"], "Batang + 기 나름이다."],
    ],
  },

  "5:-(으)ㄴ/는 바": {
    form: [
      "Kata kerja lampau + -(으)ㄴ 바; sekarang + -는 바",
      "Pola umum: -(으)ㄴ/는 바와 같이 (sebagaimana), -(으)ㄴ/는 바에 따르면, -는 바이다",
      "Arti: hal yang … / sebagaimana (sangat formal)",
    ],
    examples: [
      ["이번 경험을 통해 {느낀 바가} 많습니다.", "Melalui pengalaman ini, banyak hal yang saya rasakan."],
      ["{조사한 바에 따르면} 응답자의 절반이 찬성했다.", "Menurut hasil penyelidikan, setengah responden setuju."],
      ["이는 우리가 {추구하는 바와} 일치한다.", "Ini sesuai dengan hal yang kita kejar."],
      ["여러분의 협조를 {부탁드리는 바입니다}.", "Kami memohon kerja sama Anda sekalian."],
    ],
    compare: [
      ["-(으)ㄴ/는 바와 같이", "Pola L6 yang merupakan bentuk paling umum dari -는 바."],
      ["-다시피", "Makna mirip ('seperti yang …'), lebih lisan."],
    ],
    mistakes: [
      ["말씀드리는 바와 같이 (maksud: yang sudah disampaikan)", "말씀드린 바와 같이", "Untuk hal yang sudah disampaikan, pakai -(으)ㄴ 바."],
    ],
    topik: "Esai 54, pengumuman resmi, dan bacaan TOPIK II tingkat 5–6.",
    drills: [
      ["위에서 ___와 같이 문제가 많다. (살펴보다, lampau)", "살펴본 바", ["살펴보는 바이", "살펴볼 바", "살펴봤는 바"], "Lampau → -(으)ㄴ 바."],
      ["모두의 참여를 ___. (바라다)", "바라는 바입니다", ["바란 바입니다", "바랄 바입니다", "바라는 바예요다"], "Pernyataan formal → -는 바입니다."],
    ],
  },

  "5:-(으)ㄴ/는 가운데": {
    form: [
      "Kata kerja sekarang + -는 가운데; lampau + -(으)ㄴ 가운데 (참석한 가운데); kata sifat + -(으)ㄴ 가운데 (바쁜 가운데)",
      "Kata benda + 가운데 = di antara (학생들 가운데) atau di tengah (관심 가운데)",
      "Arti: di tengah (situasi/keadaan yang sedang berlangsung)",
      "Gaya berita dan tulisan",
    ],
    examples: [
      ["많은 팬들이 {지켜보는 가운데} 시상식이 열렸다.", "Upacara penghargaan digelar di tengah banyak fans yang menyaksikan."],
      ["{바쁘신 가운데} 와 주셔서 감사합니다.", "Terima kasih sudah datang di tengah kesibukan Anda."],
      ["경기가 {어려운 가운데} 수출은 늘었다.", "Di tengah ekonomi yang sulit, ekspor meningkat."],
      ["비가 {내리는 가운데} 야외 공연이 계속되었다.", "Konser outdoor terus berlangsung di tengah hujan."],
    ],
    compare: [
      ["동안 / -는 동안", "동안 = selama (durasi); -는 가운데 lebih formal dan menekankan suasana yang sedang berlangsung."],
    ],
    mistakes: [
      ["바쁘는 가운데 와 주셔서 감사합니다.", "바쁘신 가운데 와 주셔서 감사합니다.", "Kata sifat memakai -(으)ㄴ 가운데."],
    ],
    topik: "Bacaan berita TOPIK II dan pidato formal.",
    drills: [
      ["관객들이 ___ 공연이 시작되었다. (환호하다)", "환호하는 가운데", ["환호한 가운데서요", "환호할 가운데", "환호하은 가운데"], "Kata kerja → -는 가운데."],
      ["날씨가 ___ 많은 사람이 모였다. (춥다)", "추운 가운데", ["춥는 가운데", "춥은 가운데", "추워 가운데"], "Kata sifat ㅂ → 추운 가운데."],
    ],
  },

  "5:에 즈음하여": {
    form: [
      "Kata benda (peristiwa/waktu) + 에 즈음하여: 10주년에 즈음하여",
      "Variasi: 에 즈음해서, 에 즈음한 + benda",
      "Arti: menjelang / bertepatan dengan (sangat formal: pengumuman, pidato)",
    ],
    examples: [
      ["{데뷔 10주년에 즈음하여} 팬미팅을 개최합니다.", "Menjelang 10 tahun debut, akan diadakan fan meeting."],
      ["{창립 기념일에 즈음하여} 특별 행사를 준비했습니다.", "Bertepatan dengan hari jadi perusahaan, kami menyiapkan acara khusus."],
      ["{새해에 즈음하여} 인사드립니다.", "Menjelang tahun baru, kami menyampaikan salam."],
      ["{졸업에 즈음하여} 감사의 마음을 전합니다.", "Menjelang kelulusan, saya menyampaikan rasa terima kasih."],
    ],
    compare: [
      ["을/를 계기로", "을/를 계기로 = menjadikan peristiwa sebagai titik awal; 에 즈음하여 = waktu menjelang peristiwa itu."],
    ],
    mistakes: [
      ["10주년을 즈음하여", "10주년에 즈음하여", "Partikelnya 에."],
    ],
    topik: "Bacaan pengumuman resmi TOPIK II tingkat tinggi.",
    drills: [
      ["새 앨범 발매___ 쇼케이스를 엽니다.", "에 즈음하여", ["을 즈음하여", "에 즈음하여서요", "에서 즈음하여"], "Kata benda + 에 즈음하여."],
      ["개교 50주년___ 기념식이 열렸다.", "에 즈음하여", ["으로 즈음하여", "을 즈음해", "에게 즈음하여"], "Kata benda + 에 즈음하여."],
    ],
  },

  "5:에 걸쳐": {
    form: [
      "Kata benda (rentang waktu/ruang/jumlah) + 에 걸쳐(서)",
      "Sebelum kata benda: 에 걸친 (3년에 걸친 연구)",
      "Arti: selama / meliputi / melalui (rentang yang luas)",
    ],
    examples: [
      ["{3개월에 걸쳐} 월드 투어를 진행한다.", "Tur dunia dilaksanakan selama tiga bulan."],
      ["{전국에 걸쳐} 비가 내리겠습니다.", "Hujan akan turun di seluruh negeri."],
      ["{여러 차례에 걸쳐} 회의를 했다.", "Rapat diadakan beberapa kali."],
      ["{5년에 걸친} 연구 끝에 신약이 개발되었다.", "Setelah penelitian selama lima tahun, obat baru dikembangkan."],
    ],
    compare: [
      ["동안 / -는 동안", "동안 = selama (umum); 에 걸쳐 menekankan rentang yang panjang atau luas, gaya formal."],
    ],
    mistakes: [
      ["3년 동안에 걸쳐", "3년에 걸쳐 / 3년 동안", "Pilih salah satu; jangan digabung."],
      ["5년에 걸쳐 연구", "5년에 걸친 연구", "Sebelum kata benda pakai 걸친."],
    ],
    topik: "Bacaan berita dan menulis 53 TOPIK II (… 에 걸쳐 조사했다).",
    drills: [
      ["이 건물은 ___ 지어졌다. (10년)", "10년에 걸쳐", ["10년을 걸쳐서요", "10년에서 걸쳐", "10년에게 걸쳐"], "Rentang waktu + 에 걸쳐."],
      ["이것은 ___ 조사 결과이다. (2년)", "2년에 걸친", ["2년에 걸쳐", "2년을 걸친", "2년의 걸친"], "Sebelum kata benda → 에 걸친."],
    ],
  },

  "5:에 의해(서)": {
    form: [
      "Kata benda (pelaku/sebab) + 에 의해(서)",
      "Dipakai dengan kalimat pasif: 만들어지다, 발견되다, 결정되다",
      "Sebelum kata benda: 에 의한 (사람에 의한 실수)",
      "Arti: oleh (pelaku dalam kalimat pasif), formal",
    ],
    examples: [
      ["이 곡은 유명 {프로듀서에 의해} 만들어졌다.", "Lagu ini dibuat oleh produser terkenal."],
      ["그 사실은 한 {기자에 의해} 처음 알려졌다.", "Fakta itu pertama kali diungkap oleh seorang wartawan."],
      ["회의 결과는 {투표에 의해서} 결정됩니다.", "Hasil rapat ditentukan melalui pemungutan suara."],
      ["{사람에 의한} 실수가 사고의 원인이었다.", "Kesalahan manusia adalah penyebab kecelakaan."],
    ],
    compare: [
      ["Kalimat pasif (-이/히/리/기-)", "Untuk pasif sederhana, pelaku manusia sering memakai 에게; di tulisan formal memakai 에 의해."],
      ["에 의하면 / 에 따르면", "에 의하면 = menurut (sumber informasi); 에 의해 = oleh (pelaku)."],
    ],
    mistakes: [
      ["이 노래는 그 작곡가에 의하면 만들어졌다.", "이 노래는 그 작곡가에 의해 만들어졌다.", "Pelaku dalam pasif memakai 에 의해, bukan 에 의하면."],
    ],
    topik: "Bacaan berita dan esai TOPIK II (kalimat pasif formal).",
    drills: [
      ["이 그림은 유명한 화가___ 그려졌다.", "에 의해", ["에 의하면", "을 의해", "에서 의해"], "Pelaku pasif → 에 의해."],
      ["이 법은 국회___ 통과되었다.", "에 의해서", ["에 의하면서", "를 의해서", "으로 의해서"], "Pelaku dalam kalimat pasif → 에 의해서."],
    ],
  },

  "5:을/를 막론하고": {
    form: [
      "Kata benda + 을/를 막론하고: 나이를 막론하고, 남녀노소를 막론하고",
      "Sering dengan pasangan kata yang berlawanan: 동서고금, 남녀노소",
      "Arti: tanpa memandang (semua termasuk)",
    ],
    examples: [
      ["{나이를 막론하고} 누구나 참여할 수 있다.", "Siapa pun bisa berpartisipasi tanpa memandang usia."],
      ["이 노래는 {남녀노소를 막론하고} 사랑받는다.", "Lagu ini disukai semua orang, tua-muda, pria-wanita."],
      ["{이유를 막론하고} 폭력은 용서할 수 없다.", "Apa pun alasannya, kekerasan tidak bisa dimaafkan."],
      ["{동서양을 막론하고} 가족은 소중하다.", "Di Timur maupun Barat, keluarga itu berharga."],
    ],
    compare: [
      ["을/를 불문하고", "Makna hampir sama; 막론하고 sering dengan pasangan kata, 불문하고 sering dengan kategori (국적, 경력)."],
    ],
    mistakes: [
      ["나이에 막론하고", "나이를 막론하고", "Partikelnya 을/를."],
    ],
    topik: "Bacaan opini dan esai TOPIK II.",
    drills: [
      ["___ 모두 규칙을 지켜야 한다. (지위)", "지위를 막론하고", ["지위에 막론하고", "지위가 막론하고", "지위를 막론해서요"], "Kata benda + 을/를 막론하고."],
      ["이 축제는 ___ 누구나 즐길 수 있다. (국적)", "국적을 막론하고", ["국적를 막론하고", "국적에 막론하고", "국적을 막론하여서요"], "Berbatchim + 을 막론하고."],
    ],
  },

  "5:을/를 불문하고": {
    form: [
      "Kata benda + 을/를 불문하고: 국적을 불문하고, 경력을 불문하고",
      "Arti: tanpa mempedulikan / tidak memandang",
      "Sering di pengumuman lowongan atau aturan",
    ],
    examples: [
      ["{국적을 불문하고} 지원 가능합니다.", "Bisa melamar tanpa memandang kewarganegaraan."],
      ["{경력을 불문하고} 신입 사원을 모집합니다.", "Kami merekrut karyawan baru tanpa memandang pengalaman."],
      ["{장소를 불문하고} 어디서나 음악을 들을 수 있다.", "Bisa mendengarkan musik di mana saja."],
      ["{학력을 불문하고} 실력만 보고 뽑습니다.", "Kami memilih hanya berdasarkan kemampuan, tanpa memandang pendidikan."],
    ],
    compare: [
      ["을/를 막론하고", "Makna hampir sama."],
    ],
    mistakes: [
      ["국적에 불문하고", "국적을 불문하고", "Partikelnya 을/를."],
    ],
    topik: "Pengumuman lowongan (penting untuk melamar ke agensi!) dan bacaan TOPIK II.",
    drills: [
      ["___ 누구나 오디션에 지원할 수 있습니다. (성별)", "성별을 불문하고", ["성별에 불문하고", "성별을 불문해서요", "성별이 불문하고"], "Kata benda + 을 불문하고."],
      ["___ 이 문제는 해결해야 한다. (이유)", "이유를 불문하고", ["이유을 불문하고", "이유에 불문하고", "이유가 불문하고"], "Tanpa batchim + 를 불문하고."],
    ],
  },

  "5:-(으)ㄹ세라": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ세라; berbatchim lain + -을세라",
      "Arti: takut kalau-kalau … (lalu berhati-hati)",
      "Gaya sastra dan tulisan; dalam percakapan pakai -(으)ㄹ까 봐",
    ],
    examples: [
      ["아이가 {깰세라} 조용히 문을 닫았다.", "Takut anaknya terbangun, pintunya ditutup pelan."],
      ["누가 {볼세라} 서둘러 편지를 숨겼다.", "Takut ada yang melihat, dia buru-buru menyembunyikan surat itu."],
      ["{늦을세라} 아침도 거르고 뛰어갔다.", "Takut terlambat, dia lari tanpa sarapan."],
      ["기회를 {놓칠세라} 바로 지원서를 냈다.", "Takut kehilangan kesempatan, dia langsung mengirim lamaran."],
    ],
    compare: [
      ["-(으)ㄹ까 봐", "Makna sama; -(으)ㄹ까 봐 untuk percakapan, -(으)ㄹ세라 untuk tulisan/sastra."],
    ],
    mistakes: [
      ["깨는세라", "깰세라", "Bentuknya -(으)ㄹ세라."],
    ],
    topik: "Bacaan sastra TOPIK II tingkat 6.",
    drills: [
      ["비밀이 ___ 아무에게도 말하지 않았다. (새다)", "샐세라", ["새는세라", "샌세라", "새을세라"], "Tanpa batchim + ㄹ세라."],
      ["음식이 ___ 뚜껑을 덮었다. (식다)", "식을세라", ["식는세라", "식ㄹ세라", "식은세라"], "Berbatchim + 을세라."],
    ],
  },

  "5:-다시피 하다": {
    form: [
      "Batang kata kerja + -다시피 하다: 살다시피 하다, 굶다시피 하다",
      "Arti: hampir / praktis seperti … (berlebihan, mendekati kenyataan)",
      "Biasanya lampau: -다시피 했어요",
    ],
    examples: [
      ["시험 기간에는 도서관에서 {살다시피 했어요}.", "Selama ujian saya praktis tinggal di perpustakaan."],
      ["다이어트한다고 한 달 동안 {굶다시피 했어요}.", "Karena diet, sebulan saya hampir tidak makan sama sekali."],
      ["그 카페에 매일 {출근하다시피 해요}.", "Saya hampir setiap hari 'masuk kerja' ke kafe itu."],
      ["컴백 준비 때문에 연습실에서 {먹고 자다시피 했다}.", "Karena persiapan comeback, mereka praktis makan dan tidur di ruang latihan."],
    ],
    compare: [
      ["-다시피", "-다시피 (아시다시피) = seperti yang Anda tahu; -다시피 하다 = hampir/praktis."],
    ],
    mistakes: [
      ["도서관에서 사다시피 했어요.", "도서관에서 살다시피 했어요.", "Batang langsung + -다시피 (ㄹ tetap)."],
    ],
    topik: "Bacaan narasi TOPIK II (ungkapan berlebihan).",
    drills: [
      ["바빠서 회사에서 ___. (자다)", "자다시피 했어요", ["잔다시피 했어요", "자다싶이 했어요", "자시피 했어요"], "Batang + 다시피 했어요."],
      ["그 노래를 하루 종일 ___. (듣다)", "듣다시피 했어요", ["들다시피 했어요", "드다시피 했어요", "듣다싶이 했어요"], "Batang + 다시피 (듣 tetap sebelum konsonan)."],
    ],
  },

  "5:-(으)ㄹ 나위가 없다": {
    form: [
      "Batang + -(으)ㄹ 나위가 없다/없이: 더할 나위가 없다, 말할 나위도 없다",
      "Arti: tidak perlu lagi … / sudah sempurna",
      "Ungkapan baku: 더할 나위 없이 (sempurna), 말할 나위 없이 (tak perlu dikatakan)",
    ],
    examples: [
      ["이번 무대는 {더할 나위 없이} 완벽했다.", "Panggung kali ini sempurna tanpa cela."],
      ["건강이 중요하다는 것은 {말할 나위도 없다}.", "Tidak perlu dikatakan lagi bahwa kesehatan itu penting."],
      ["이번 기회는 저에게 {더할 나위 없이} 좋은 기회예요.", "Kesempatan ini benar-benar sempurna bagi saya."],
      ["결과는 {더할 나위 없이} 좋았습니다.", "Hasilnya sangat baik, sempurna."],
    ],
    compare: [
      ["-다는 것은 말할 것도 없다", "Makna mirip dengan 말할 나위도 없다; keduanya formal."],
    ],
    mistakes: [
      ["더하는 나위 없이", "더할 나위 없이", "Bentuknya -(으)ㄹ 나위."],
    ],
    topik: "Bacaan dan esai TOPIK II tingkat tinggi (ungkapan baku).",
    drills: [
      ["오늘 날씨는 ___ 좋다. (더하다)", "더할 나위 없이", ["더하는 나위 없이", "더할 나위 없게서", "더한 나위 없이"], "Ungkapan baku: 더할 나위 없이."],
      ["그의 실력은 ___. (말하다)", "말할 나위도 없다", ["말하는 나위도 없다", "말한 나위도 없다", "말할 나위도 있다"], "Ungkapan baku: 말할 나위도 없다."],
    ],
  },

  "5:-기 그지없다": {
    form: [
      "Kata sifat + -기 그지없다: 기쁘기 그지없다, 죄송하기 그지없다",
      "Arti: sangat … sekali (tak terhingga), formal",
      "Biasanya untuk perasaan atau penilaian kuat",
    ],
    examples: [
      ["그 소식을 들으니 {기쁘기 그지없습니다}.", "Mendengar kabar itu, saya bahagia tak terhingga."],
      ["불편을 드려 {죄송하기 그지없습니다}.", "Kami sangat memohon maaf atas ketidaknyamanannya."],
      ["팬들의 사랑에 {감사하기 그지없다}.", "Saya sangat berterima kasih atas cinta para fans."],
      ["그의 행동은 {부끄럽기 그지없었다}.", "Tindakannya sangat memalukan."],
    ],
    compare: [
      ["-기 짝이 없다", "Makna sama ('luar biasa …'); 짝이 없다 sering untuk hal negatif."],
      ["-기 이를 데 없다", "Makna sama; ungkapan tulisan."],
    ],
    mistakes: [
      ["기쁜 그지없습니다.", "기쁘기 그지없습니다.", "Bentuknya -기 그지없다."],
    ],
    topik: "Surat resmi, pidato, dan bacaan TOPIK II tingkat 6.",
    drills: [
      ["이렇게 큰 상을 받아 ___. (영광스럽다)", "영광스럽기 그지없습니다", ["영광스러운 그지없습니다", "영광스럽게 그지없습니다", "영광스럽기 그지있습니다"], "Batang + 기 그지없습니다."],
      ["오랜만에 친구를 만나니 ___. (반갑다)", "반갑기 그지없다", ["반가운 그지없다", "반가워 그지없다", "반갑기 그지있다"], "Batang + 기 그지없다."],
    ],
  },

  "5:-기에 앞서": {
    form: [
      "Batang + -기에 앞서: 시작하기에 앞서",
      "Kata benda + 에 앞서: 공연에 앞서, 회의에 앞서",
      "Arti: sebelum (formal: pengumuman, pidato, tulisan)",
    ],
    examples: [
      ["{공연을 시작하기에 앞서} 주의 사항을 안내해 드리겠습니다.", "Sebelum pertunjukan dimulai, kami akan menyampaikan peraturan."],
      ["{회의에 앞서} 간단히 자기소개를 하겠습니다.", "Sebelum rapat, saya akan memperkenalkan diri secara singkat."],
      ["{계약하기에 앞서} 내용을 꼼꼼히 확인하세요.", "Sebelum menandatangani kontrak, periksa isinya dengan teliti."],
      ["{본론에 들어가기에 앞서} 배경을 설명하겠습니다.", "Sebelum masuk ke inti, saya akan menjelaskan latar belakangnya."],
    ],
    compare: [
      ["-기 전에", "Makna sama; -기에 앞서 lebih formal."],
    ],
    mistakes: [
      ["시작하기 앞서", "시작하기에 앞서", "Jangan lupa 에."],
    ],
    topik: "Pengumuman dan presentasi formal; bacaan TOPIK II.",
    drills: [
      ["발표를 ___ 감사 인사를 드립니다. (하다)", "하기에 앞서", ["하기 앞서서요", "한 앞서", "할 앞서"], "Batang + 기에 앞서."],
      ["___ 리허설이 진행되었다. (본 공연)", "본 공연에 앞서", ["본 공연을 앞서", "본 공연에게 앞서", "본 공연에서 앞서"], "Kata benda + 에 앞서."],
    ],
  },

  "5:-는 데 그치지 않고": {
    form: [
      "Kata kerja + -는 데 그치지 않고",
      "Kata benda + 에 그치지 않고 (음악에 그치지 않고)",
      "Arti: tidak berhenti/terbatas pada …, (bahkan juga …)",
      "Bagian kedua sering memakai 까지 atau 도",
    ],
    examples: [
      ["음악을 {만드는 데 그치지 않고} 패션 사업까지 시작했다.", "Tidak berhenti membuat musik, ia bahkan memulai bisnis fashion."],
      ["케이팝은 {한국에 그치지 않고} 세계로 퍼졌다.", "K-pop tidak terbatas di Korea, tetapi menyebar ke seluruh dunia."],
      ["문제를 {지적하는 데 그치지 않고} 해결책도 제시했다.", "Tidak hanya menunjukkan masalah, dia juga memberikan solusi."],
      ["기부를 {하는 데 그치지 않고} 직접 봉사 활동도 한다.", "Tidak hanya berdonasi, dia juga terjun langsung sebagai relawan."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "Makna mirip; -는 데 그치지 않고 menekankan perkembangan ke tahap berikutnya."],
      ["-(으)ㄴ/는 데 그치다", "Bentuk positif L6: 'hanya sebatas …'."],
    ],
    mistakes: [
      ["노래하는데 그치지 않고", "노래하는 데 그치지 않고", "데 di sini kata benda terikat, jadi ditulis berspasi."],
    ],
    topik: "Esai 54 dan bacaan TOPIK II tingkat 5–6.",
    drills: [
      ["그는 연기를 ___ 영화 감독까지 했다. (하다)", "하는 데 그치지 않고", ["하는데 그치지 않고", "한 데 그치지 않아서", "하는 데 그치고 않고"], "Kata kerja + 는 데 그치지 않고 (berspasi)."],
      ["이 운동은 ___ 전 세계로 확산되었다. (국내)", "국내에 그치지 않고", ["국내를 그치지 않고", "국내에서 그치지 않게", "국내에 그치지 안고"], "Kata benda + 에 그치지 않고."],
    ],
  },

  "5:-(으)ㄹ뿐더러": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ뿐더러; berbatchim lain + -을뿐더러",
      "Ditulis menempel; kata benda: -일뿐더러",
      "Arti: tidak hanya …, (tetapi) juga … (gaya tulisan)",
    ],
    examples: [
      ["그 앱은 {편리할뿐더러} 무료이다.", "Aplikasi itu tidak hanya praktis tapi juga gratis."],
      ["이 방법은 {쉬울뿐더러} 효과도 좋다.", "Cara ini tidak hanya mudah, tetapi juga efektif."],
      ["그는 {성실할뿐더러} 창의적이다.", "Dia tidak hanya rajin, tetapi juga kreatif."],
      ["운동은 {건강에 좋을뿐더러} 기분도 좋게 해 준다.", "Olahraga tidak hanya baik untuk kesehatan, tetapi juga memperbaiki suasana hati."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "Makna sama; -(으)ㄹ뿐더러 lebih ringkas dan tertulis."],
      ["-거니와", "Makna mirip, juga formal."],
    ],
    mistakes: [
      ["편리할 뿐더러", "편리할뿐더러", "-(으)ㄹ뿐더러 ditulis menempel sebagai satu akhiran."],
    ],
    topik: "Esai 53–54 dan bacaan TOPIK II tingkat 5–6.",
    drills: [
      ["이 식당은 음식이 ___ 분위기도 좋다. (맛있다)", "맛있을뿐더러", ["맛있을 뿐더러", "맛있는뿐더러", "맛있ㄹ뿐더러"], "Berbatchim + 을뿐더러 (menempel)."],
      ["이 제품은 가격이 ___ 디자인도 예쁘다. (싸다)", "쌀뿐더러", ["싼뿐더러", "쌀 뿐더러", "싸을뿐더러"], "Tanpa batchim + ㄹ뿐더러."],
    ],
  },

  "5:-거니와": {
    form: [
      "Batang + -거니와: 뛰어나거니와, 좋거니와",
      "Lampau: -았/었거니와",
      "Arti 1: selain …, (juga) … — mengakui hal pertama lalu menambahkan (formal)",
      "Arti 2: (seperti) sudah …, (maka) — 앞서 말했거니와 / 거듭 말하거니와",
      "Bagian kedua biasanya memakai 도",
    ],
    examples: [
      ["그는 실력도 {뛰어나거니와} 인성도 좋다.", "Selain kemampuannya unggul, kepribadiannya juga baik."],
      ["이 지역은 경치도 {아름답거니와} 음식도 맛있다.", "Selain pemandangannya indah, makanannya juga enak."],
      ["시간도 {없거니와} 돈도 부족하다.", "Selain tidak ada waktu, uangnya juga kurang."],
      ["이미 여러 번 {말했거니와} 안전이 가장 중요하다.", "Sudah berulang kali saya katakan, keselamatan adalah yang terpenting."],
    ],
    compare: [
      ["-(으)ㄹ뿐더러", "Makna sama; keduanya formal."],
      ["-(으)ㄴ/는 데다가", "Versi percakapannya."],
    ],
    mistakes: [
      ["뛰어난거니와", "뛰어나거니와", "Batang langsung + -거니와."],
    ],
    topik: "Bacaan dan esai TOPIK II tingkat tinggi.",
    drills: [
      ["그 배우는 연기도 ___ 노래도 잘한다. (잘하다)", "잘하거니와", ["잘한거니와", "잘하는거니와", "잘하거니요"], "Batang + 거니와."],
      ["이 길은 ___ 위험하기도 하다. (멀다)", "멀거니와", ["먼거니와", "머거니와", "멀은거니와"], "Batang + 거니와 (ㄹ tetap)."],
    ],
  },

  "5:-되": {
    form: [
      "Batang + -되: 참여하되, 먹되",
      "Lampau: -았/었되 (jarang)",
      "Arti: boleh/silakan …, namun (dengan syarat) …",
      "Gaya formal untuk aturan dan instruksi",
    ],
    examples: [
      ["자유롭게 {참여하되} 규칙은 지켜 주십시오.", "Silakan berpartisipasi bebas, namun patuhi aturan."],
      ["사진을 {찍되} 플래시는 사용하지 마세요.", "Boleh memotret, tetapi jangan pakai flash."],
      ["음식을 {드시되} 쓰레기는 꼭 가져가세요.", "Silakan makan, tetapi sampahnya harus dibawa pulang."],
      ["의견을 {말하되} 상대방을 존중해야 한다.", "Silakan berpendapat, tetapi harus menghormati lawan bicara."],
    ],
    compare: [
      ["-지만", "-지만 = kontras biasa; -되 = izin dengan syarat (formal)."],
    ],
    mistakes: [
      ["참여한되 규칙을 지키세요.", "참여하되 규칙을 지키세요.", "Batang langsung + -되."],
    ],
    topik: "Bacaan pengumuman dan aturan TOPIK II.",
    drills: [
      ["휴대폰을 ___ 소리는 꺼 주세요. (사용하다)", "사용하되", ["사용한되", "사용하돼", "사용해되"], "Batang + 되. (Jangan tertukar dengan 돼 = 되어.)"],
      ["음악을 ___ 소리는 작게 해 주세요. (듣다)", "듣되", ["들되", "들으되", "듣돼"], "Batang + 되 (듣 tetap sebelum konsonan)."],
    ],
  },

  "5:-(으)며": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -며; berbatchim lain + -으며",
      "Kata benda: -(이)며 (가수이며)",
      "Arti 1: dan (menjajarkan, gaya tulisan) = -고",
      "Arti 2: sambil (= -(으)면서): 웃으며 말했다",
    ],
    examples: [
      ["그는 {가수이며} 배우이다.", "Dia penyanyi dan juga aktor."],
      ["이 도시는 {교통이 편리하며} 물가도 싸다.", "Kota ini transportasinya praktis dan biaya hidupnya murah."],
      ["그녀는 {웃으며} 인사했다.", "Dia memberi salam sambil tersenyum."],
      ["회의는 오전 10시에 {시작하며} 두 시간 동안 진행된다.", "Rapat dimulai pukul 10 pagi dan berlangsung selama dua jam."],
    ],
    compare: [
      ["-고", "Versi lisan/umum dari arti 'dan'."],
      ["-(으)면서", "Versi lisan dari arti 'sambil'."],
    ],
    mistakes: [
      ["학생며 가수이다.", "학생이며 가수이다.", "Kata benda berbatchim + 이며; tanpa batchim boleh 며 atau 이며."],
    ],
    topik: "Sangat sering di bacaan dan esai TOPIK II (gaya -다).",
    drills: [
      ["그는 ___ 작곡가이다. (교수이다)", "교수이며", ["교수으며", "교수하며", "교수이으며"], "Kata benda + (이)며."],
      ["학생들은 노래를 ___ 춤을 췄다. (부르다)", "부르며", ["불르며", "부르으며", "불러며"], "Tanpa batchim + 며."],
    ],
  },

  "5:-아/어서야": {
    form: [
      "Bentuk -아/어서 + 야: 되어서야, 듣고 나서야",
      "Arti 1: baru (setelah) … (terlambat dari yang diharapkan)",
      "Arti 2: retoris, -아/어서야 되겠어요? (masa sih begitu? = tidak boleh begitu)",
    ],
    examples: [
      ["밤 12시가 {되어서야} 일이 끝났다.", "Pekerjaan baru selesai setelah jam 12 malam."],
      ["졸업하고 {나서야} 부모님의 마음을 알았다.", "Baru setelah lulus saya memahami perasaan orang tua."],
      ["사고가 {나서야} 안전에 관심을 갖기 시작했다.", "Baru setelah terjadi kecelakaan, orang mulai peduli keselamatan."],
      ["이렇게 늦게 {와서야} 되겠어요?", "Masa datang selarut ini? (seharusnya tidak)"],
    ],
    compare: [
      ["-고서야", "Makna mirip; -고서야 untuk urutan tindakan, -아서야 sering dengan waktu atau keadaan."],
    ],
    mistakes: [
      ["12시가 돼야서 끝났어요.", "12시가 되어서야 끝났어요. / 12시가 돼서야 끝났어요.", "Urutannya -아/어서 + 야."],
    ],
    topik: "Bacaan narasi TOPIK II (penyadaran yang terlambat).",
    drills: [
      ["새벽 3시가 ___ 잠이 들었다. (되다)", "되어서야", ["되야서", "됐어서야", "되서야"], "되 + 어서야 (bentuk baku 되어서야/돼서야)."],
      ["회의가 다 ___ 결론이 났다. (끝나다)", "끝나서야", ["끝나야서", "끝났어서야", "끝나서야서"], "끝나 + 아서야 → 끝나서야."],
    ],
  },

  "5:-고서야": {
    form: [
      "Batang kata kerja + -고서야: 겪어 보고서야, 듣고서야",
      "Arti 1: baru setelah … (sesuatu disadari/terjadi)",
      "Arti 2: retoris, -고서야 어떻게 …? (bagaimana bisa … kalau begitu?)",
    ],
    examples: [
      ["직접 {겪어 보고서야} 그 어려움을 알았다.", "Baru setelah mengalaminya sendiri saya tahu sulitnya."],
      ["설명을 다 {듣고서야} 이해가 됐어요.", "Baru setelah mendengar seluruh penjelasan saya mengerti."],
      ["이렇게 {연습하고서야} 어떻게 무대에 서겠어요?", "Berlatih seperti ini, bagaimana bisa tampil di panggung?"],
      ["{잃어버리고서야} 소중함을 깨달았다.", "Baru setelah kehilangan saya menyadari betapa berharganya."],
    ],
    compare: [
      ["-아/어서야", "Makna mirip; lihat penjelasan di pola itu."],
      ["-고 나서", "-고 나서 = setelah (netral); -고서야 = baru setelah (terlambat)."],
    ],
    mistakes: [
      ["들었고서야 알았어요.", "듣고서야 알았어요.", "Lampau tidak menempel pada -고서야."],
    ],
    topik: "Bacaan TOPIK II tingkat 5–6.",
    drills: [
      ["시험이 ___ 공부의 중요성을 깨달았다. (끝나다)", "끝나고서야", ["끝났고서야", "끝난고서야", "끝나고서여"], "Batang + 고서야."],
      ["실수를 ___ 확인의 중요성을 알았다. (하다)", "하고서야", ["했고서야", "해고서야", "한고서야"], "Batang + 고서야."],
    ],
  },

  "5:-고도": {
    form: [
      "Batang + -고도: 받고도, 알고도",
      "Arti 1: meskipun sudah … (hasilnya berlawanan)",
      "Arti 2: sekaligus (dua sifat): 슬프고도 아름다운 이야기",
    ],
    examples: [
      ["그는 상을 {받고도} 기뻐하지 않았다.", "Meskipun sudah menerima penghargaan, ia tidak senang."],
      ["{알고도} 모르는 척했어요.", "Sudah tahu, tapi pura-pura tidak tahu."],
      ["밥을 많이 {먹고도} 또 배가 고파요.", "Sudah makan banyak, tapi lapar lagi."],
      ["{슬프고도} 아름다운 노래예요.", "Lagu yang sedih sekaligus indah."],
    ],
    compare: [
      ["-(으)ㄴ/는데도", "Makna mirip ('meskipun'); -고도 lebih menekankan bahwa tindakan pertama sudah selesai."],
    ],
    mistakes: [
      ["받았고도 기뻐하지 않았다.", "받고도 기뻐하지 않았다.", "Lampau tidak menempel pada -고도."],
    ],
    topik: "Bacaan dan esai TOPIK II.",
    drills: [
      ["약을 ___ 낫지 않았어요. (먹다)", "먹고도", ["먹었고도", "먹어도고", "먹은고도"], "Batang + 고도."],
      ["그 사실을 ___ 말하지 않았다. (알다)", "알고도", ["알았고도", "안고도", "알아고도"], "Batang + 고도."],
    ],
  },

  "5:-(으)ㄴ 끝에": {
    form: [
      "Kata kerja + -(으)ㄴ 끝에: 고민한 끝에, 노력한 끝에",
      "Kata benda + 끝에: 7년의 연습생 생활 끝에",
      "Arti: setelah (proses panjang dan berat), akhirnya …",
    ],
    examples: [
      ["7년 동안 연습생 생활을 {한 끝에} 데뷔했다.", "Setelah 7 tahun masa trainee, akhirnya debut."],
      ["오랫동안 {고민한 끝에} 회사를 그만두기로 했다.", "Setelah lama berpikir, akhirnya saya memutuskan keluar dari perusahaan."],
      ["여러 번 {실패한 끝에} 드디어 성공했다.", "Setelah berkali-kali gagal, akhirnya berhasil."],
      ["긴 {회의 끝에} 결론이 났다.", "Setelah rapat panjang, kesimpulan pun didapat."],
    ],
    compare: [
      ["-(으)ㄴ 후에", "-(으)ㄴ 후에 = setelah (netral); -(으)ㄴ 끝에 = setelah proses panjang, akhirnya."],
    ],
    mistakes: [
      ["노력하는 끝에 합격했다.", "노력한 끝에 합격했다.", "Bentuknya -(으)ㄴ 끝에."],
    ],
    topik: "Bacaan narasi dan berita TOPIK II (kisah sukses).",
    drills: [
      ["오랫동안 ___ 마침내 합격했어요. (노력하다)", "노력한 끝에", ["노력하는 끝에", "노력할 끝에", "노력했는 끝에"], "Kata kerja → -(으)ㄴ 끝에."],
      ["밤새 ___ 문제를 해결했다. (고민하다)", "고민한 끝에", ["고민하은 끝에", "고민한 끝으로", "고민하던 끝이"], "Kata kerja → -(으)ㄴ 끝에."],
    ],
  },

  "5:-는 둥 마는 둥": {
    form: [
      "Kata kerja + -는 둥 마는 둥 하다: 먹는 둥 마는 둥 했다",
      "Varian -(으)ㄴ 둥 만 둥 (먹은 둥 만 둥, 본 둥 만 둥) juga baku di kamus",
      "Arti: setengah-setengah / asal-asalan (tidak sungguh-sungguh)",
      "Biasanya lampau",
    ],
    examples: [
      ["늦잠을 자서 아침을 {먹는 둥 마는 둥} 했다.", "Karena kesiangan, sarapan pun asal-asalan."],
      ["걱정이 돼서 잠을 {자는 둥 마는 둥} 했어요.", "Karena khawatir, saya tidur tidak nyenyak."],
      ["그는 내 말을 {듣는 둥 마는 둥} 했다.", "Dia mendengarkan omongan saya setengah hati."],
      ["바빠서 청소를 {하는 둥 마는 둥} 했어요.", "Karena sibuk, bersih-bersihnya asal-asalan."],
    ],
    compare: [
      ["-(으)ㄹ락 말락 하다", "-(으)ㄹ락 말락 = hampir-hampir; -는 둥 마는 둥 = setengah-setengah."],
    ],
    mistakes: [
      ["먹는 등 마는 등 했어요.", "먹는 둥 마는 둥 했어요.", "Ejaan bakunya 둥, bukan 등 (varian -(으)ㄴ 둥 만 둥 juga sah di kamus)."],
    ],
    topik: "Bacaan narasi TOPIK II (ungkapan idiomatis).",
    drills: [
      ["시험 때문에 밥을 ___ 했어요. (먹다)", "먹는 둥 마는 둥", ["먹는 둥 만는 둥", "먹는 등 마는 등", "먹은 둥 마는 등"], "Ungkapan baku: -는 둥 마는 둥 (ejaannya 둥, bukan 등)."],
      ["친구는 내 이야기를 ___ 했다. (듣다)", "듣는 둥 마는 둥", ["듣는 둥 말는 둥", "듣는 등 마는 등", "들는 둥 마는 둥"], "듣다 + -는 둥 마는 둥."],
    ],
  },

  "5:-(으)ㄹ락 말락 하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ락 말락 하다; berbatchim lain + -을락 말락 하다",
      "Arti: hampir-hampir / nyaris (antara terjadi dan tidak)",
    ],
    examples: [
      ["손이 천장에 {닿을락 말락 해요}.", "Tangan saya nyaris menyentuh langit-langit."],
      ["눈물이 {날락 말락 했어요}.", "Air mata saya hampir keluar."],
      ["버스를 {탈락 말락} 하다가 결국 놓쳤어요.", "Hampir naik bus, tapi akhirnya ketinggalan."],
      ["소리가 {들릴락 말락} 작게 말했다.", "Dia bicara pelan sampai hampir tidak terdengar."],
    ],
    compare: [
      ["-(으)ㄹ 뻔하다", "-(으)ㄹ 뻔하다 = hampir terjadi (kejadian sekali); -(으)ㄹ락 말락 = di ambang, antara iya dan tidak."],
    ],
    mistakes: [
      ["닿는락 말락 해요.", "닿을락 말락 해요.", "Bentuknya -(으)ㄹ락 말락."],
    ],
    topik: "Bacaan sastra TOPIK II (ungkapan deskriptif).",
    drills: [
      ["잠이 ___ 할 때 전화가 왔어요. (들다)", "들락 말락", ["들을락 말락", "든락 만락", "드락 말락"], "Batchim ㄹ + 락 말락."],
      ["바닥에 발이 ___ 해요. (닿다)", "닿을락 말락", ["닿락 말락", "닿는락 말락", "닿을락 말을락"], "Berbatchim + 을락 말락."],
    ],
  },

  "5:-다 못해": {
    form: [
      "Batang + -다 못해: 참다 못해, 기다리다 못해",
      "Arti 1: (kata kerja) saking tidak tahan lagi, akhirnya …",
      "Arti 2: (kata sifat) saking …-nya sampai (melebihi): 하얗다 못해 파랗다",
    ],
    examples: [
      ["{참다 못해} 결국 화를 냈다.", "Saking tidak tahan, akhirnya marah."],
      ["{기다리다 못해} 먼저 집에 갔어요.", "Tidak tahan menunggu, saya pulang duluan."],
      ["얼굴이 {하얗다 못해} 창백했다.", "Wajahnya putih sampai pucat."],
      ["{보다 못한} 선배가 도와줬어요.", "Senior yang tidak tega melihatnya membantu saya."],
    ],
    compare: [
      ["-(으)ㄹ 정도로", "-(으)ㄹ 정도로 = sampai taraf; -다 못해 = melewati batas kesabaran."],
    ],
    mistakes: [
      ["참았다 못해 화를 냈어요.", "참다 못해 화를 냈어요.", "Lampau tidak menempel pada -다 못해."],
    ],
    topik: "Bacaan narasi TOPIK II tingkat 5–6.",
    drills: [
      ["배가 ___ 아팠어요. (고프다)", "고프다 못해", ["고파다 못해", "고픈다 못해", "고프다 못하고서"], "Batang + 다 못해."],
      ["___ 직접 찾아갔어요. (기다리다)", "기다리다 못해", ["기다렸다 못해", "기다린다 못해", "기다리다 못헤"], "Batang + 다 못해."],
    ],
  },

  "5:-자니": {
    form: [
      "Batang kata kerja + -자니: 가자니, 말하자니",
      "Pola dilema: A-자니 …, 안 A-자니 … (kalau A begini, kalau tidak A begitu)",
      "Arti: kalau mau/hendak … (tapi ada masalah)",
    ],
    examples: [
      ["{가자니} 시간이 없고 안 가자니 아쉽다.", "Kalau pergi tidak ada waktu, kalau tidak pergi sayang."],
      ["{사자니} 비싸고 안 사자니 갖고 싶어요.", "Kalau beli mahal, kalau tidak beli ingin punya."],
      ["사실대로 {말하자니} 친구가 상처받을 것 같아요.", "Kalau mau bicara jujur, sepertinya teman akan terluka."],
      ["혼자 {하자니} 너무 힘들어요.", "Kalau mau mengerjakan sendiri, terlalu berat."],
    ],
    compare: [
      ["-(으)려면", "-(으)려면 = kalau mau (diikuti syarat); -자니 = kalau mau (diikuti kesulitan/dilema)."],
    ],
    mistakes: [
      ["먹으자니 배가 불러요.", "먹자니 배가 불러요.", "Batang langsung + -자니, tanpa 으."],
    ],
    topik: "Bacaan dan dialog TOPIK II tingkat 5 (dilema pembicara).",
    drills: [
      ["___ 배가 부르고 안 먹자니 아까워요. (먹다)", "먹자니", ["먹으자니", "먹는자니", "먹었자니"], "Batang + 자니."],
      ["회사를 ___ 다른 일자리가 없어요. (그만두다)", "그만두자니", ["그만둔자니", "그만두으자니", "그만두쟈니"], "Batang + 자니."],
    ],
  },

  "5:-는 셈 치다": {
    form: [
      "Kata kerja sekarang + -는 셈 치다; lampau + -(으)ㄴ 셈 치다",
      "Arti: anggap saja … (menerima dengan lapang)",
      "Bentuk umum: -는 셈 치고 (anggap saja …, lalu …)",
    ],
    examples: [
      ["{속는 셈 치고} 한번 믿어 볼게요.", "Anggap saja tertipu, saya coba percaya sekali."],
      ["잃어버린 돈은 {기부한 셈 칠게요}.", "Uang yang hilang anggap saja saya sumbangkan."],
      ["{운동하는 셈 치고} 계단으로 올라가요.", "Anggap saja olahraga, ayo naik tangga."],
      ["좋은 {경험을 한 셈 치세요}.", "Anggap saja itu pengalaman yang baik."],
    ],
    compare: [
      ["-(으)ㄴ/는 셈이다", "-는 셈이다 = sama saja dengan (kesimpulan fakta); -는 셈 치다 = anggap saja (sikap)."],
    ],
    mistakes: [
      ["속은 셈이고 믿어 볼게요.", "속는 셈 치고 믿어 볼게요.", "Bentuknya -는 셈 치고."],
    ],
    topik: "Dialog listening TOPIK II (sikap pembicara menerima keadaan).",
    drills: [
      ["___ 이번 일은 잊어버리세요. (배우다)", "배운 셈 치고", ["배운 셈이고", "배우는 셈이고", "배운 셈 치구요"], "Lampau → -(으)ㄴ 셈 치고."],
      ["___ 한 번만 더 기회를 줄게요. (속다)", "속는 셈 치고", ["속은 셈이고", "속는 셈이고", "속을 셈 치고"], "Kata kerja → -는 셈 치고."],
    ],
  },

  "5:-(으)ㄹ 바에야": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 바에야; berbatchim lain + -을 바에야",
      "Pola: A-(으)ㄹ 바에야 (차라리) B-는 게 낫다 / B-겠다",
      "Arti: daripada A (pilihan yang tidak disukai), lebih baik B",
    ],
    examples: [
      ["억지로 {할 바에야} 안 하는 게 낫다.", "Daripada terpaksa melakukannya, lebih baik tidak."],
      ["이렇게 {기다릴 바에야} 택시를 타겠어요.", "Daripada menunggu begini, lebih baik saya naik taksi."],
      ["대충 {할 바에야} 처음부터 다시 하자.", "Daripada mengerjakan asal-asalan, ayo ulang dari awal."],
      ["비싼 돈을 {낼 바에야} 직접 만들어 먹을래요.", "Daripada bayar mahal, lebih baik buat sendiri."],
    ],
    compare: [
      ["-느니", "Makna sama; -느니 lebih lisan."],
      ["-(으)ㄹ망정", "-(으)ㄹ망정 = rela menerima keadaan buruk demi prinsip."],
    ],
    mistakes: [
      ["억지로 하는 바에야 안 하겠어요.", "억지로 할 바에야 안 하겠어요.", "Bentuknya -(으)ㄹ 바에야."],
    ],
    topik: "Bacaan dan dialog TOPIK II (pilihan pembicara).",
    drills: [
      ["혼자 ___ 같이 가는 게 낫겠어요. (고생하다)", "고생할 바에야", ["고생하는 바에야", "고생한 바에야", "고생할 바에서야요"], "Tanpa batchim + ㄹ 바에야."],
      ["맛없는 걸 ___ 굶겠어요. (먹다)", "먹을 바에야", ["먹는 바에야", "먹ㄹ 바에야", "먹을 바엔야"], "Berbatchim + 을 바에야."],
    ],
  },

  "5:에 한해(서)": {
    form: [
      "Kata benda + 에 한해(서): 선착순 100명에 한해",
      "Sebelum kata benda: 에 한한 (회원에 한한 혜택)",
      "Arti: khusus untuk / terbatas pada (pengumuman, aturan)",
    ],
    examples: [
      ["{선착순 100명에 한해} 사인회에 참여할 수 있습니다.", "Hanya 100 orang pertama yang bisa ikut fansign."],
      ["{회원에 한해서} 할인 혜택을 드립니다.", "Diskon hanya untuk anggota."],
      ["{오늘에 한해} 무료로 입장할 수 있어요.", "Khusus hari ini, masuk gratis."],
      ["{학생에 한한} 이벤트입니다.", "Ini acara khusus pelajar."],
    ],
    compare: [
      ["만", "만 = hanya (umum); 에 한해 = terbatas pada (formal, aturan)."],
    ],
    mistakes: [
      ["회원을 한해서", "회원에 한해서", "Partikelnya 에."],
    ],
    topik: "Bacaan pengumuman TOPIK II (sangat sering di soal membaca).",
    drills: [
      ["___ 환불이 가능합니다. (구매 후 7일 이내)", "구매 후 7일 이내에 한해", ["구매 후 7일 이내를 한해", "구매 후 7일 이내에서 한해", "구매 후 7일 이내에 한헤"], "Kata benda + 에 한해."],
      ["이 혜택은 신규 가입자___ 제공됩니다.", "에 한해서", ["를 한해서", "에서 한해서", "로 한해서"], "Kata benda + 에 한해서."],
    ],
  },

  "5:(으)로 말미암아": {
    form: [
      "Kata benda tanpa batchim atau berbatchim ㄹ + 로 말미암아; berbatchim lain + 으로 말미암아",
      "Sebelum kata benda: (으)로 말미암은",
      "Arti: disebabkan oleh / akibat (sangat formal, tulisan)",
    ],
    examples: [
      ["{기후 변화로 말미암아} 피해가 커지고 있다.", "Akibat perubahan iklim, kerugian semakin besar."],
      ["{전쟁으로 말미암아} 많은 사람들이 고향을 떠났다.", "Akibat perang, banyak orang meninggalkan kampung halaman."],
      ["{부주의로 말미암은} 사고가 많다.", "Banyak kecelakaan akibat kelalaian."],
      ["{기술 발전으로 말미암아} 생활 방식이 바뀌었다.", "Akibat kemajuan teknologi, gaya hidup berubah."],
    ],
    compare: [
      ["(으)로 인해(서)", "Makna sama; (으)로 말미암아 lebih kaku dan tertulis."],
    ],
    mistakes: [
      ["전쟁로 말미암아", "전쟁으로 말미암아", "Kata benda berbatchim (selain ㄹ) + 으로."],
    ],
    topik: "Bacaan akademik dan esai TOPIK II tingkat 6.",
    drills: [
      ["___ 많은 사람이 일자리를 잃었다. (경제 위기)", "경제 위기로 말미암아", ["경제 위기으로 말미암아", "경제 위기를 말미암아", "경제 위기에 말미암아"], "Tanpa batchim + 로 말미암아."],
      ["환경 오염___ 질병이 늘고 있다.", "으로 말미암은", ["로 말미암은", "으로 말미암아의", "에 말미암은"], "Sebelum kata benda → (으)로 말미암은; 오염 berbatchim."],
    ],
  },

  "5:을/를 통해(서)": {
    form: [
      "Kata benda + 을/를 통해(서): SNS를 통해, 경험을 통해서",
      "Sebelum kata benda: 을/를 통한",
      "Arti: melalui / lewat (sarana, perantara, pengalaman)",
    ],
    examples: [
      ["{SNS를 통해} 팬들과 소통한다.", "Berkomunikasi dengan fans melalui media sosial."],
      ["{이번 경험을 통해서} 많은 것을 배웠어요.", "Lewat pengalaman ini saya belajar banyak."],
      ["{친구를 통해} 그 소식을 들었어요.", "Saya mendengar kabar itu lewat teman."],
      ["{대화를 통한} 문제 해결이 중요하다.", "Penyelesaian masalah melalui dialog itu penting."],
    ],
    compare: [
      ["(으)로", "(으)로 = dengan/naik (alat); 을/를 통해 = melalui (proses atau perantara)."],
      ["(으)로써", "(으)로써 = dengan (cara), sangat formal."],
    ],
    mistakes: [
      ["SNS에 통해 홍보했어요.", "SNS를 통해 홍보했어요.", "Partikelnya 을/를."],
    ],
    topik: "Sangat sering di esai 54 dan bacaan TOPIK II.",
    drills: [
      ["독서___ 생각의 폭을 넓힐 수 있다.", "를 통해", ["을 통해", "에 통해", "로 통해"], "독서 tanpa batchim → 를 통해."],
      ["이 프로그램은 ___ 신인을 발굴한다. (오디션)", "오디션을 통해", ["오디션에 통해", "오디션를 통해", "오디션으로 통해서"], "Kata benda + 을 통해."],
    ],
  },

  "5:에 있어서": {
    form: [
      "Kata benda + 에 있어서: 교육에 있어서, 성공에 있어서",
      "Kata kerja: -는 데 있어서 (외국어를 배우는 데 있어서)",
      "Arti: dalam hal / bagi (sangat formal, tulisan)",
    ],
    examples: [
      ["{아이돌 육성에 있어서} 가장 중요한 것은 인성이다.", "Dalam membina idol, hal terpenting adalah karakter."],
      ["{외국어를 배우는 데 있어서} 꾸준함이 필요하다.", "Dalam belajar bahasa asing, konsistensi itu perlu."],
      ["{저에게 있어서} 음악은 삶의 전부입니다.", "Bagi saya, musik adalah segalanya dalam hidup."],
      ["{회사 운영에 있어서} 소통은 필수적이다.", "Dalam menjalankan perusahaan, komunikasi itu wajib."],
    ],
    compare: [
      ["에 대해(서)", "에 대해 = tentang; 에 있어서 = dalam hal/bagi."],
      ["-는 데 (쓰다/좋다/걸리다)", "-는 데 있어서 adalah versi formal untuk 'dalam melakukan …'."],
    ],
    mistakes: [
      ["교육을 있어서", "교육에 있어서", "Partikelnya 에."],
    ],
    topik: "Wajib untuk esai 54 (… 에 있어서 가장 중요한 것은 …).",
    drills: [
      ["건강 관리___ 수면은 매우 중요하다.", "에 있어서", ["을 있어서", "에서 있어서", "로 있어서"], "Kata benda + 에 있어서."],
      ["팀으로 일하는 ___ 신뢰가 필요하다. (데)", "데 있어서", ["데서 있어서", "것 있어서", "데를 있어서"], "Kata kerja + -는 데 있어서."],
    ],
  },

  "5:-(으)ㄹ 뿐(만) 아니라 (tulisan)": {
    form: [
      "Batang + -(으)ㄹ 뿐(만) 아니라; kata benda + 일 뿐(만) 아니라 atau benda + 뿐(만) 아니라",
      "Lampau: -았/었을 뿐(만) 아니라",
      "Dalam esai sering: … 뿐만 아니라 … 도/까지 …",
      "Arti: tidak hanya … tetapi juga (gaya tulisan formal)",
    ],
    examples: [
      ["케이팝은 {음악일 뿐만 아니라} 하나의 문화가 되었다.", "K-pop tidak hanya musik, tetapi telah menjadi sebuah budaya."],
      ["이 정책은 {경제에 도움이 될 뿐 아니라} 환경도 보호한다.", "Kebijakan ini tidak hanya membantu ekonomi, tetapi juga melindungi lingkungan."],
      ["그는 {성공했을 뿐만 아니라} 많은 사람에게 영감을 주었다.", "Dia tidak hanya sukses, tetapi juga menginspirasi banyak orang."],
      ["{청소년뿐만 아니라} 성인들도 이 문제에 관심을 가져야 한다.", "Tidak hanya remaja, orang dewasa juga harus memperhatikan masalah ini."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "Pola level 3 yang sama; di level 5 dipakai untuk menyusun argumen esai."],
      ["-(으)ㄹ뿐더러", "Versi lebih ringkas."],
    ],
    mistakes: [
      ["음악 뿐만 아니라 문화이다.", "음악일 뿐만 아니라 문화이다.", "Untuk 'tidak hanya (adalah) musik', pakai 일 뿐만 아니라; 뿐 setelah kata benda ditulis menempel."],
    ],
    topik: "Esai 53–54: pola wajib untuk menambah argumen.",
    drills: [
      ["SNS는 소통의 ___ 정보를 얻는 수단이기도 하다. (도구이다)", "도구일 뿐만 아니라", ["도구인 뿐만 아니라", "도구 뿐만 아니라", "도구일 뿐 만아니라"], "Kata benda + 일 뿐만 아니라."],
      ["운동은 몸을 건강하게 ___ 스트레스도 줄여 준다. (하다)", "할 뿐만 아니라", ["하는 뿐만 아니라", "한 뿐만 아니라", "할 뿐만 아니고서"], "Tanpa batchim + ㄹ 뿐만 아니라."],
    ],
  },

  "5:-다는 점에서": {
    form: [
      "Kata kerja: -ㄴ/는다는 점에서; kata sifat: -다는 점에서; kata benda: -(이)라는 점에서",
      "Lampau: -았/었다는 점에서; kemungkinan: -(으)ㄹ 수 있다는 점에서",
      "Arti: dalam hal bahwa … / karena …",
      "Sering di esai: … 다는 점에서 의미가 있다 / 문제가 있다",
    ],
    examples: [
      ["다양한 문화를 {경험할 수 있다는 점에서} 의미가 있다.", "Bermakna dalam hal bisa mengalami berbagai budaya."],
      ["온라인 수업은 시간을 {절약할 수 있다는 점에서} 효율적이다.", "Kelas online efisien karena bisa menghemat waktu."],
      ["누구나 {참여할 수 있다는 점에서} 좋은 제도이다.", "Ini sistem yang baik karena siapa pun bisa berpartisipasi."],
      ["개인 정보가 {유출될 수 있다는 점에서} 우려가 크다.", "Kekhawatirannya besar karena data pribadi bisa bocor."],
    ],
    compare: [
      ["-기 때문에 / 때문에", "때문에 = karena (umum); -다는 점에서 menyebut aspek tertentu sebagai alasan penilaian."],
    ],
    mistakes: [
      ["편리하는 점에서 좋다.", "편리하다는 점에서 좋다.", "Pola esainya -다는 점에서."],
      ["학생이다는 점에서", "학생이라는 점에서", "Kata benda memakai -(이)라는 점에서."],
    ],
    topik: "Pola kunci menulis 54: menilai suatu hal dari aspek tertentu.",
    drills: [
      ["이 제도는 누구나 쉽게 ___ 장점이 있다. (이용할 수 있다)", "이용할 수 있다는 점에서", ["이용할 수 있는 점에서는다", "이용할 수 있다고 점에서", "이용할 수 있다는 점으로써"], "Kata sifat/있다 → -다는 점에서."],
      ["그는 ___ 주목을 받았다. (최연소 수상자이다)", "최연소 수상자라는 점에서", ["최연소 수상자다는 점에서", "최연소 수상자인 점에서는다", "최연소 수상자란다는 점에서"], "Kata benda → -(이)라는 점에서."],
    ],
  },

  "5:-는 것이 바람직하다": {
    form: [
      "Kata kerja + -는 것이 바람직하다: 지원하는 것이 바람직하다",
      "Negatif: -지 않는 것이 바람직하다",
      "Arti: sebaiknya / akan lebih baik jika … (gaya tulisan opini, bentuk -다)",
    ],
    examples: [
      ["정부가 적극적으로 {지원하는 것이 바람직하다}.", "Sebaiknya pemerintah mendukung secara aktif."],
      ["어린이의 스마트폰 사용 시간을 {제한하는 것이 바람직하다}.", "Sebaiknya waktu penggunaan ponsel anak dibatasi."],
      ["문제가 생기면 먼저 {대화하는 것이 바람직하다}.", "Jika ada masalah, sebaiknya berdialog terlebih dahulu."],
      ["감정적으로 {대응하지 않는 것이 바람직하다}.", "Sebaiknya tidak menanggapi secara emosional."],
    ],
    compare: [
      ["-(으)ㄹ 필요가 있다", "Pola esai L6: 'perlu …'."],
      ["-는 게 어때요?", "Versi lisan dan sopan untuk memberi saran."],
    ],
    mistakes: [
      ["지원한 것이 바람직하다.", "지원하는 것이 바람직하다.", "Untuk saran umum pakai -는 것이 바람직하다."],
      ["(esai) 정부가 지원하는 게 바람직해요.", "정부가 지원하는 것이 바람직하다.", "Esai TOPIK memakai gaya -다 dan bentuk lengkap 것이."],
    ],
    topik: "Pola kunci menulis 54 untuk menyatakan pendapat atau solusi.",
    drills: [
      ["문제를 해결하기 위해 전문가와 ___. (상의하다)", "상의하는 것이 바람직하다", ["상의한 것이 바람직하다", "상의하는 것이 바람직한다", "상의할 것이 바람직하다"], "Kata kerja + 는 것이 바람직하다."],
      ["밤늦게 음식을 ___. (먹지 않다)", "먹지 않는 것이 바람직하다", ["먹지 않은 것이 바람직하다", "안 먹은 것이 바람직하다", "먹지 않을 것이 바람직하다"], "Negatif → -지 않는 것이 바람직하다."],
    ],
  },
};
