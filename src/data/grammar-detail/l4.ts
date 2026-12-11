// Penjelasan lengkap grammar TOPIK 4. Key = ID progres "4:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {

  "4:-(으)ㄴ/는 셈이다": {
    form: [
      "Kata kerja sekarang + -는 셈이다; lampau + -(으)ㄴ 셈이다",
      "Kata sifat + -(으)ㄴ 셈이다; kata benda + 인 셈이다",
      "Arti: boleh dibilang / pada dasarnya sama dengan (kesimpulan dari perhitungan atau keadaan)",
    ],
    examples: [
      ["열 명 중에 여덟 명이 찬성했으니까 거의 다 {찬성한 셈이에요}.", "Delapan dari sepuluh setuju, jadi boleh dibilang hampir semua setuju."],
      ["한 달에 두 번만 쉬니까 매일 {일하는 셈이에요}.", "Libur cuma dua kali sebulan, jadi sama saja kerja setiap hari."],
      ["50% 할인이면 반값에 {사는 셈이네요}.", "Kalau diskon 50%, berarti beli setengah harga."],
      ["5년을 같이 살았으니까 {가족인 셈이에요}.", "Sudah lima tahun tinggal bersama, jadi boleh dibilang keluarga."],
    ],
    compare: [
      ["-(으)ㄴ/는 편이다", "-는 편이다 = cenderung; -는 셈이다 = kesimpulan 'sama saja dengan'."],
    ],
    mistakes: [
      ["거의 다 끝나는 셈이에요. (maksud: sudah hampir selesai)", "거의 다 끝난 셈이에요.", "Kesimpulan tentang hal yang sudah terjadi memakai -(으)ㄴ 셈이다."],
      ["가족 셈이에요.", "가족인 셈이에요.", "Kata benda + 인 셈이다."],
    ],
    topik: "Bacaan TOPIK II (kesimpulan dari data) dan esai.",
    drills: [
      ["숙제를 90% 했으니까 거의 다 ___. (하다, lampau)", "한 셈이에요", ["했는 셈이에요", "한 셈이예요", "한 셈예요"], "Lampau → -(으)ㄴ 셈이다."],
      ["매일 만나니까 우리는 ___. (가족이다)", "가족인 셈이에요", ["가족 셈이에요", "가족이는 셈이에요", "가족일 셈이에요"], "Kata benda → 인 셈이다."],
    ],
  },

  "4:-기 마련이다": {
    form: [
      "Batang + -기 마련이다: 실수하기 마련이다, 힘들기 마련이다",
      "Arti: sudah pasti / wajar terjadi (hukum umum, bukan kasus khusus)",
      "Variasi yang sama baku: -게 마련이다 (실수하게 마련이다)",
    ],
    examples: [
      ["처음에는 누구나 {긴장하기 마련이에요}.", "Di awal siapa pun pasti gugup."],
      ["좋은 일이 있으면 나쁜 일도 {있기 마련이다}.", "Kalau ada hal baik, pasti ada juga hal buruk."],
      ["노력하면 결과가 {나오기 마련이에요}.", "Kalau berusaha, hasil pasti akan datang."],
      ["외국어는 쓰지 않으면 {잊어버리기 마련이에요}.", "Bahasa asing pasti terlupa kalau tidak dipakai."],
    ],
    compare: [
      ["-(으)ㄹ 수밖에 없다", "-(으)ㄹ 수밖에 없다 = terpaksa/mau tak mau dalam kasus ini; -기 마련이다 = kebenaran umum."],
    ],
    mistakes: [
      ["어제 제가 실수하기 마련이었어요.", "누구나 실수하기 마련이에요.", "-기 마련이다 untuk kebenaran umum, bukan kejadian khusus kemarin."],
    ],
    topik: "Sering di esai 54 dan bacaan opini TOPIK II (… 기 마련이다).",
    drills: [
      ["사람은 누구나 ___. (실수하다)", "실수하기 마련이에요", ["실수할 마련이에요", "실수하는 마련이에요", "실수하기 마련예요"], "Batang + 기 마련이에요."],
      ["시간이 지나면 기억은 ___. (흐려지다)", "흐려지기 마련이다", ["흐려지는 마련이다", "흐려질 마련이다", "흐려지기 마련하다"], "Batang + 기 마련이다."],
    ],
  },

  "4:-(으)ㄹ 리가 없다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 리가 없다; berbatchim lain + -을 리가 없다",
      "Lampau: -았/었을 리가 없다",
      "Kata benda: -일 리가 없다",
      "Arti: tidak mungkin (pembicara sangat yakin)",
    ],
    examples: [
      ["그렇게 성실한 사람이 {늦을 리가 없어요}.", "Orang serajin itu tidak mungkin terlambat."],
      ["어제 확인했는데 {잃어버렸을 리가 없어요}.", "Kemarin sudah dicek, tidak mungkin hilang."],
      ["그 소문이 {사실일 리가 없어요}.", "Rumor itu tidak mungkin benar."],
      ["이렇게 쉬운 문제를 {틀릴 리가 있어요}?", "Mana mungkin salah di soal semudah ini?"],
    ],
    compare: [
      ["-(으)ㄹ 수밖에 없다", "Kebalikan nuansa: -(으)ㄹ 수밖에 없다 = pasti/terpaksa; -(으)ㄹ 리가 없다 = tidak mungkin."],
    ],
    mistakes: [
      ["그 사람이 거짓말하는 리가 없어요.", "그 사람이 거짓말할 리가 없어요.", "Bentuknya selalu -(으)ㄹ 리가 없다."],
    ],
    topik: "Dialog listening TOPIK II (sikap pembicara: tidak percaya).",
    drills: [
      ["민지 씨가 약속을 ___. (잊다)", "잊을 리가 없어요", ["잊는 리가 없어요", "잊ㄹ 리가 없어요", "잊을 리가 안 있어요"], "Berbatchim + 을 리가 없어요."],
      ["그 사람이 범인___. (이다)", "일 리가 없어요", ["인 리가 없어요", "이 리가 없어요", "일 리가 아니에요"], "Kata benda + 일 리가 없어요."],
    ],
  },

  "4:-(으)ㄹ 수밖에 없다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 수밖에 없다; berbatchim lain + -을 수밖에 없다",
      "Arti: terpaksa / mau tak mau / tidak ada pilihan lain selain …",
      "Juga: wajar/pasti (그렇게 연습하면 잘할 수밖에 없어요)",
    ],
    examples: [
      ["버스가 끊겨서 {걸어갈 수밖에 없었어요}.", "Busnya sudah tidak ada, jadi terpaksa jalan kaki."],
      ["그렇게 매일 연습하니까 {잘할 수밖에 없죠}.", "Latihan setiap hari begitu, ya pasti jago."],
      ["다른 방법이 없어서 {포기할 수밖에 없었어요}.", "Tidak ada cara lain, jadi terpaksa menyerah."],
      ["가격이 오르면 판매량이 {줄 수밖에 없다}.", "Kalau harga naik, penjualan pasti berkurang."],
    ],
    compare: [
      ["-기 마련이다", "-기 마련이다 = hukum umum; -(으)ㄹ 수밖에 없다 = tidak ada pilihan dalam situasi ini."],
      ["밖에 + negatif", "Bentuk ini dibangun dari 수 + 밖에 + 없다."],
    ],
    mistakes: [
      ["택시를 탈 수밖에 있었어요.", "택시를 탈 수밖에 없었어요.", "밖에 selalu diikuti negatif: 없다."],
      ["걸어갈 수 밖에 없었어요.", "걸어갈 수밖에 없었어요.", "밖에 menempel pada 수."],
    ],
    topik: "Sangat sering di esai dan bacaan TOPIK II (… 할 수밖에 없다).",
    drills: [
      ["돈이 없어서 집에 ___. (있다)", "있을 수밖에 없었어요", ["있을 수 밖에 없었어요", "있는 수밖에 없었어요", "있을 수밖에 있었어요"], "Berbatchim + 을 수밖에 없었어요 (밖에 menempel)."],
      ["그렇게 귀여우면 인기가 ___. (많다)", "많을 수밖에 없어요", ["많은 수밖에 없어요", "많을 수밖에 안 있어요", "많을 수 밖에 없어요"], "Berbatchim + 을 수밖에 없어요."],
    ],
  },

  "4:-기는커녕": {
    form: [
      "Batang + -기는커녕: 쉬기는커녕, 칭찬받기는커녕",
      "Kata benda + 은/는커녕: 밥은커녕, 돈은커녕",
      "Arti: jangankan … (yang lebih besar), (bahkan yang kecil pun tidak) / malah sebaliknya",
      "Bagian kedua sering memakai 도, 조차, atau 만",
    ],
    examples: [
      ["주말에 {쉬기는커녕} 더 바빴어요.", "Jangankan istirahat di akhir pekan, malah makin sibuk."],
      ["{밥은커녕} 물도 못 마셨어요.", "Jangankan makan, minum air pun tidak sempat."],
      ["살이 {빠지기는커녕} 오히려 쪘어요.", "Bukannya turun berat badan, malah naik."],
      ["{감사 인사는커녕} 연락도 없었어요.", "Jangankan ucapan terima kasih, kabar pun tidak ada."],
    ],
    compare: [
      ["조차", "조차 = bahkan (hal dasar pun tidak); sering dipakai di bagian kedua -기는커녕."],
    ],
    mistakes: [
      ["밥커녕 물도 못 마셨어요.", "밥은커녕 물도 못 마셨어요.", "Kata benda + 은/는커녕."],
      ["칭찬하기는커녕 혼났어요. (maksud: saya yang dipuji)", "칭찬받기는커녕 혼났어요.", "Perhatikan subjek: yang tidak dipuji adalah saya → 칭찬받다."],
    ],
    topik: "Bacaan TOPIK II dan soal tata bahasa (hasil yang berlawanan dengan harapan).",
    drills: [
      ["돈을 ___ 오히려 잃었어요. (벌다)", "벌기는커녕", ["번기는커녕", "벌기는 커녕서", "벌는커녕"], "Batang + 기는커녕."],
      ["___ 물 한 잔도 못 마셨어요. (점심)", "점심은커녕", ["점심커녕", "점심는커녕", "점심을커녕"], "Kata benda berbatchim + 은커녕."],
    ],
  },

  "4:-(으)ㄴ/는 만큼": {
    form: [
      "Kata kerja sekarang + -는 만큼; lampau + -(으)ㄴ 만큼; kata sifat + -(으)ㄴ 만큼",
      "Arti 1: sebanyak/sebanding dengan (노력한 만큼 결과가 나와요)",
      "Arti 2: karena (alasan yang kuat, gaya formal): 중요한 만큼 신중해야 한다",
      "Ditulis berspasi (berbeda dari 만큼 setelah kata benda)",
    ],
    examples: [
      ["{노력한 만큼} 실력이 늘 거예요.", "Kemampuanmu akan meningkat sebanding dengan usahamu."],
      ["{먹고 싶은 만큼} 드세요.", "Silakan makan sebanyak yang kamu mau."],
      ["이번 공연은 {중요한 만큼} 철저히 준비해야 해요.", "Karena konser kali ini penting, harus disiapkan dengan matang."],
      ["팬들이 {기다려 준 만큼} 좋은 음악으로 보답하겠습니다.", "Sebanding dengan lamanya fans menunggu, kami akan membalasnya dengan musik yang bagus."],
    ],
    compare: [
      ["만큼", "만큼 setelah kata benda (menempel) = se-; -는 만큼 setelah kata kerja/sifat (berspasi)."],
      ["-(으)ㄹ 만큼", "-(으)ㄹ 만큼 = sampai taraf (배가 터질 만큼)."],
    ],
    mistakes: [
      ["노력했는 만큼", "노력한 만큼", "Lampau memakai -(으)ㄴ 만큼."],
      ["먹고 싶은만큼 드세요.", "먹고 싶은 만큼 드세요.", "Setelah kata sifat/kerja, 만큼 ditulis berspasi."],
    ],
    topik: "Esai TOPIK 54 (… 한 만큼 …) dan bacaan opini.",
    drills: [
      ["___ 결과가 좋았어요. (준비하다, lampau)", "준비한 만큼", ["준비했는 만큼", "준비할 만큼", "준비한만큼서"], "Lampau → -(으)ㄴ 만큼."],
      ["필요한 ___ 가져가세요.", "만큼", ["만큼을요", "만큼이", "만큼에서"], "Kata sifat + -(으)ㄴ 만큼."],
    ],
  },

  "4:-는 한": {
    form: [
      "Kata kerja/있다 + -는 한: 응원해 주는 한, 살아 있는 한",
      "Negatif: -지 않는 한 (kecuali …)",
      "Arti: selama (syarat yang harus terpenuhi)",
    ],
    examples: [
      ["팬들이 {원하는 한} 계속 무대에 설 거예요.", "Selama fans menginginkan, saya akan terus tampil."],
      ["{특별한 일이 없는 한} 매일 운동해요.", "Selama tidak ada hal khusus, saya olahraga setiap hari."],
      ["노력하지 {않는 한} 성공할 수 없다.", "Kecuali berusaha, tidak bisa sukses."],
      ["제가 {할 수 있는 한} 최선을 다하겠습니다.", "Saya akan melakukan yang terbaik sejauh yang saya mampu."],
    ],
    compare: [
      ["-(으)면", "-(으)면 = jika; -는 한 = selama syarat itu tetap ada (lebih tegas, formal)."],
    ],
    mistakes: [
      ["응원해 준 한 노래할 거예요.", "응원해 주는 한 노래할 거예요.", "Bentuknya -는 한."],
    ],
    topik: "Bacaan dan esai TOPIK II (syarat tegas: … 지 않는 한).",
    drills: [
      ["비가 오지 ___ 행사는 진행됩니다. (않다)", "않는 한", ["않은 한", "않을 한", "안는 한"], "Negatif → -지 않는 한."],
      ["건강이 ___ 일을 계속하고 싶어요. (허락하다)", "허락하는 한", ["허락한 한", "허락할 한", "허락하은 한"], "Kata kerja + -는 한."],
    ],
  },

  "4:-(으)ㄹ 겸": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 겸; berbatchim lain + -을 겸",
      "Pola lengkap: A-(으)ㄹ 겸 B-(으)ㄹ 겸 (sekalian A dan B)",
      "Kata benda: 아침 겸 점심 (brunch), 거실 겸 서재",
      "Arti: dengan tujuan sekaligus …",
    ],
    examples: [
      ["운동도 {할 겸} 회사까지 걸어가요.", "Sekalian olahraga, saya jalan kaki ke kantor."],
      ["친구도 {만날 겸} 쇼핑도 {할 겸} 명동에 갔어요.", "Saya ke Myeongdong sekalian bertemu teman dan belanja."],
      ["한국어 공부도 {할 겸} 드라마를 봐요.", "Saya menonton drama sekalian belajar bahasa Korea."],
      ["{아침 겸 점심}으로 샌드위치를 먹었어요.", "Saya makan sandwich untuk sarapan sekaligus makan siang."],
    ],
    compare: [
      ["-는 김에", "-는 김에 = memanfaatkan kesempatan yang sudah ada; -(으)ㄹ 겸 = sengaja punya dua tujuan."],
    ],
    mistakes: [
      ["바람도 쐬는 겸 나왔어요.", "바람도 쐴 겸 나왔어요.", "Bentuknya -(으)ㄹ 겸."],
    ],
    topik: "Listening TOPIK II (alasan ganda pembicara).",
    drills: [
      ["기분 전환도 ___ 여행을 갔어요. (하다)", "할 겸", ["하는 겸", "한 겸", "하을 겸"], "Tanpa batchim + ㄹ 겸."],
      ["책도 ___ 서점에 들렀어요. (읽다)", "읽을 겸", ["읽는 겸", "읽ㄹ 겸", "읽은 겸"], "Berbatchim + 을 겸."],
    ],
  },

  "4:-다시피": {
    form: [
      "Kata kerja tertentu + -다시피: 알다 → 아시다시피/알다시피, 보다 → 보시다시피, 듣다 → 들으셨다시피",
      "Arti 1: seperti yang (Anda tahu/lihat/dengar)",
      "Arti 2: -다시피 하다 = hampir/praktis (매일 오다시피 해요 = hampir tiap hari datang)",
    ],
    examples: [
      ["{아시다시피} 이번 프로젝트는 매우 중요합니다.", "Seperti yang Anda ketahui, proyek ini sangat penting."],
      ["{보시다시피} 매출이 크게 늘었습니다.", "Seperti yang Anda lihat, penjualan meningkat tajam."],
      ["{말씀드렸다시피} 회의는 내일로 연기되었습니다.", "Seperti yang sudah saya sampaikan, rapat ditunda ke besok."],
      ["시험 기간에는 도서관에서 {살다시피} 했어요.", "Selama masa ujian, saya hampir tinggal di perpustakaan."],
    ],
    compare: [
      ["-(으)ㄴ/는 대로", "-는 대로 = sesuai dengan; -다시피 = seperti yang (sudah diketahui)."],
    ],
    mistakes: [
      ["알으시다시피", "아시다시피", "알다 + -(으)시- → 아시- (ㄹ hilang)."],
    ],
    topik: "Presentasi dan email kerja formal; bacaan TOPIK II.",
    drills: [
      ["___ 저희 회사는 해외 진출을 준비하고 있습니다. (알다, hormat)", "아시다시피", ["알으시다시피", "알시다시피", "아시드시피"], "알다 → 아시다시피."],
      ["___ 이용자 수가 매년 증가하고 있습니다. (보다, hormat)", "보시다시피", ["보으시다시피", "보셨다싶이", "봐시다시피"], "보다 → 보시다시피."],
    ],
  },

  "4:-(으)ㄴ 채로": {
    form: [
      "Kata kerja + -(으)ㄴ 채(로): 신은 채로, 켠 채로, 연 채로",
      "Arti: dalam keadaan masih … (keadaan itu tidak diubah)",
      "Biasanya untuk keadaan yang tidak wajar atau tidak disengaja",
    ],
    examples: [
      ["신발을 {신은 채로} 들어오면 안 돼요.", "Tidak boleh masuk dengan masih memakai sepatu."],
      ["텔레비전을 {켠 채로} 잠이 들었어요.", "Saya tertidur dengan TV masih menyala."],
      ["창문을 {연 채로} 외출했어요.", "Saya pergi dengan jendela masih terbuka."],
      ["무대 의상을 {입은 채로} 사인회를 했어요.", "Mereka mengadakan fansign masih dengan kostum panggung."],
    ],
    compare: [
      ["-아/어 놓다/두다", "-아/어 놓다 = sengaja membiarkan untuk nanti; -(으)ㄴ 채로 = masih dalam keadaan itu ketika melakukan hal lain."],
    ],
    mistakes: [
      ["신발을 신는 채로 들어왔어요.", "신발을 신은 채로 들어왔어요.", "Bentuknya -(으)ㄴ 채로."],
      ["불을 켜는 채 잤어요.", "불을 켠 채 잤어요.", "켜다 → 켠 채."],
    ],
    topik: "Bacaan TOPIK II (keadaan tokoh) dan soal tata bahasa.",
    drills: [
      ["화장을 ___ 잠이 들었어요. (하다)", "한 채로", ["하는 채로", "할 채로", "했은 채로"], "Kata kerja → -(으)ㄴ 채로."],
      ["문을 ___ 나갔어요. (열다)", "연 채로", ["열은 채로", "여는 채로", "열 채로"], "열다 (ㄹ hilang) → 연 채로."],
    ],
  },

  "4:-아/어 봤자": {
    form: [
      "Bentuk -아/어 + 봤자: 가 봤자, 말해 봤자",
      "Arti: percuma walaupun … / sekalipun …, hasilnya tidak berarti",
      "Kalimat kedua biasanya dugaan negatif: -(으)ㄹ 거예요, 소용없다, 마찬가지다",
    ],
    examples: [
      ["지금 {가 봤자} 표가 없을 거예요.", "Percuma pergi sekarang, tiketnya pasti sudah habis."],
      ["그 사람한테 {말해 봤자} 듣지 않을 거예요.", "Percuma bicara ke orang itu, dia tidak akan mendengar."],
      ["아무리 {서둘러 봤자} 시간 안에 못 끝내요.", "Seterburu-buru apa pun, tetap tidak akan selesai tepat waktu."],
      ["{후회해 봤자} 소용없어요.", "Percuma menyesal."],
    ],
    compare: [
      ["-아/어도", "-아/어도 = walaupun (netral); -아/어 봤자 menekankan 'percuma'."],
    ],
    mistakes: [
      ["지금 가 봤자 표가 있을 거예요.", "지금 가 봤자 표가 없을 거예요.", "-아/어 봤자 diikuti hasil negatif atau sia-sia."],
    ],
    topik: "Dialog listening TOPIK II (sikap pesimis pembicara).",
    drills: [
      ["지금 ___ 이미 늦었어요. (뛰다)", "뛰어 봤자", ["뛰 봤자", "뛰어 봣자", "뛴 봤자"], "뛰 + 어 봤자."],
      ["화를 ___ 해결되지 않아요. (내다)", "내 봤자", ["낸 봤자", "내 봣자", "내 보았짜"], "내 + 어 melebur → 내 봤자."],
    ],
  },

  "4:-던데": {
    form: [
      "Batang + -던데: 재미있던데, 많던데",
      "Lampau: -았/었던데",
      "Kata benda: -(이)던데",
      "Menyampaikan hal yang pernah dilihat/dialami sebagai latar atau sedikit kontras. Di akhir kalimat: -던데요",
    ],
    examples: [
      ["그 영화 {재미있던데} 한번 보세요.", "Film itu seru lho, coba tonton."],
      ["아까 보니까 민수 씨가 {바쁘던데요}.", "Tadi saya lihat Minsu sedang sibuk."],
      ["그 식당 사람이 {많던데} 다른 데 갈까요?", "Restoran itu tadi ramai, mau ke tempat lain?"],
      ["어제 무대 정말 {멋있던데요}!", "Panggung kemarin keren banget!"],
    ],
    compare: [
      ["-더라고요", "-더라고요 = menceritakan pengalaman; -던데 = pengalaman itu dipakai sebagai latar untuk saran/kontras."],
      ["-는데/-(으)ㄴ데", "-는데 untuk fakta sekarang; -던데 untuk yang pernah dilihat."],
    ],
    mistakes: [
      ["어제 제가 도서관에 가던데요.", "어제 제가 도서관에 갔는데요.", "-던데 tidak dipakai untuk tindakan sendiri yang disengaja."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II (rekomendasi berdasarkan pengalaman).",
    drills: [
      ["그 카페 커피가 정말 ___ 같이 가요. (맛있다)", "맛있던데", ["맛있는던데", "맛있는데던", "맛있든데"], "Batang + 던데. '든데' salah ejaan."],
      ["아까 보니까 밖에 비가 ___. (오다)", "오던데요", ["온던데요", "와던데요", "오든데요"], "Batang + 던데요."],
    ],
  },

  "4:-더니": {
    form: [
      "Batang + -더니: 맑더니, 열심히 하더니",
      "Menceritakan perubahan atau kelanjutan dari hal yang pernah diamati pada orang lain atau keadaan",
      "Subjek biasanya orang ketiga atau keadaan, bukan saya",
      "Untuk tindakan saya sendiri pakai -았/었더니",
    ],
    examples: [
      ["아침에는 {맑더니} 오후에 비가 오네요.", "Tadi pagi cerah, sore malah hujan."],
      ["동생이 매일 {연습하더니} 결국 대회에서 1등을 했어요.", "Adik saya berlatih setiap hari, dan akhirnya juara satu di lomba."],
      ["어제는 {춥더니} 오늘은 따뜻하네요.", "Kemarin dingin, hari ini malah hangat."],
      ["그 가수는 데뷔 때 {긴장하더니} 지금은 무대를 즐겨요.", "Penyanyi itu dulu gugup saat debut, sekarang menikmati panggung."],
    ],
    compare: [
      ["-았/었더니", "-더니 = mengamati orang lain/keadaan; -았/었더니 = tindakan saya lalu hasilnya."],
      ["-던데", "-던데 = pengalaman dijadikan latar; -더니 = perubahan atau akibat."],
    ],
    mistakes: [
      ["제가 매일 운동하더니 건강해졌어요.", "제가 매일 운동했더니 건강해졌어요.", "Untuk tindakan saya sendiri, pakai -았/었더니."],
    ],
    topik: "Bacaan dan listening TOPIK II (perubahan keadaan, cerita tentang orang lain).",
    drills: [
      ["어제는 ___ 오늘은 날씨가 좋네요. (흐리다)", "흐리더니", ["흐렸더니요", "흐린더니", "흐리드니"], "Keadaan yang diamati → 흐리더니."],
      ["친구가 열심히 ___ 결국 합격했어요. (공부하다)", "공부하더니", ["공부한더니", "공부하드니", "공부하는더니"], "Orang ketiga → 공부하더니."],
    ],
  },

  "4:-았/었더니": {
    form: [
      "Bentuk lampau + -더니: 연습했더니, 갔더니",
      "Subjek bagian pertama biasanya saya",
      "Arti 1: setelah saya … , ternyata (menemukan sesuatu): 가 봤더니 문이 닫혀 있었어요",
      "Arti 2: setelah saya … , akibatnya: 매일 걸었더니 살이 빠졌어요",
    ],
    examples: [
      ["매일 {연습했더니} 발음이 좋아졌어요.", "Setelah berlatih setiap hari, pelafalan saya membaik."],
      ["가게에 {가 봤더니} 벌써 문을 닫았더라고요.", "Pas saya ke toko, ternyata sudah tutup."],
      ["커피를 많이 {마셨더니} 잠이 안 와요.", "Karena banyak minum kopi, saya jadi tidak bisa tidur."],
      ["선배에게 {물어봤더니} 친절하게 알려 주셨어요.", "Setelah saya tanya ke senior, beliau memberi tahu dengan ramah."],
    ],
    compare: [
      ["-더니", "Untuk mengamati orang lain atau keadaan."],
      ["-(으)니까", "-(으)니까 arti 'begitu … ternyata' mirip, tetapi -았/었더니 lebih menekankan hasil dari tindakan saya."],
    ],
    mistakes: [
      ["친구가 운동했더니 건강해졌어요.", "친구가 운동하더니 건강해졌어요.", "Untuk orang ketiga, pakai -더니."],
    ],
    topik: "Bacaan dan listening TOPIK II (hasil dari usaha pembicara).",
    drills: [
      ["푹 ___ 감기가 나았어요. (쉬다)", "쉬었더니", ["쉬더니요", "쉰더니", "쉬었드니"], "Tindakan saya → 쉬었더니."],
      ["창문을 ___ 시원한 바람이 들어왔어요. (열다)", "열었더니", ["열더니요", "연더니", "열었드니"], "Tindakan saya → 열었더니."],
    ],
  },

  "4:-다 보니(까)": {
    form: [
      "Batang kata kerja + -다 보니(까): 보다 보니까, 일하다 보니",
      "Arti: karena terus-menerus melakukan …, (tanpa sadar) jadi …",
      "Kalimat kedua biasanya hasil atau penemuan yang sudah terjadi",
    ],
    examples: [
      ["한국 드라마를 계속 {보다 보니까} 듣기 실력이 늘었어요.", "Karena terus menonton drama Korea, listening saya jadi bagus."],
      ["같이 {일하다 보니} 친해졌어요.", "Karena terus bekerja bersama, kami jadi akrab."],
      ["이야기를 {하다 보니까} 시간이 이렇게 됐네요.", "Keasyikan mengobrol, tidak terasa sudah jam segini."],
      ["매일 {먹다 보니} 이 맛에 익숙해졌어요.", "Karena makan setiap hari, saya jadi terbiasa dengan rasanya."],
    ],
    compare: [
      ["-다 보면", "-다 보면 = kalau terus …, nanti (masa depan); -다 보니 = karena terus …, jadi (sudah terjadi)."],
    ],
    mistakes: [
      ["매일 연습하다 보니까 잘하게 될 거예요.", "매일 연습하다 보면 잘하게 될 거예요.", "Untuk hasil di masa depan pakai -다 보면."],
    ],
    topik: "Bacaan dan listening TOPIK II (perubahan bertahap).",
    drills: [
      ["케이팝을 계속 ___ 한국어에 관심이 생겼어요. (듣다)", "듣다 보니까", ["들다 보니까", "듣다 보면", "들어다 보니까"], "Hasil yang sudah terjadi → -다 보니까."],
      ["바쁘게 ___ 점심도 못 먹었어요. (지내다)", "지내다 보니", ["지냈다 보니요", "지내 보니다", "지내다 보면"], "Sudah terjadi → -다 보니."],
    ],
  },

  "4:-다 보면": {
    form: [
      "Batang kata kerja + -다 보면: 하다 보면, 살다 보면",
      "Arti: kalau terus-menerus melakukan …, nanti (akan) …",
      "Kalimat kedua biasanya -(으)ㄹ 거예요, -게 되다, -기도 하다",
    ],
    examples: [
      ["꾸준히 {공부하다 보면} 실력이 늘 거예요.", "Kalau terus belajar dengan konsisten, kemampuanmu akan meningkat."],
      ["{살다 보면} 힘든 일도 있기 마련이에요.", "Dalam hidup, pasti ada juga masa-masa sulit."],
      ["자주 {만나다 보면} 친해질 거예요.", "Kalau sering bertemu, nanti pasti akrab."],
      ["계속 {연습하다 보면} 언젠가 무대에 설 수 있을 거예요.", "Kalau terus berlatih, suatu hari pasti bisa tampil di panggung."],
    ],
    compare: [
      ["-다 보니(까)", "-다 보니 = sudah terjadi; -다 보면 = akan terjadi."],
      ["-(으)면", "-(으)면 = jika (sekali); -다 보면 = jika terus-menerus."],
    ],
    mistakes: [
      ["매일 걷다 보면 살이 빠졌어요.", "매일 걷다 보니까 살이 빠졌어요.", "Hasil yang sudah terjadi memakai -다 보니까."],
    ],
    topik: "Esai dan nasihat di bacaan TOPIK II (… 하다 보면 …게 된다).",
    drills: [
      ["한국어로 계속 ___ 자연스럽게 말할 수 있을 거예요. (말하다)", "말하다 보면", ["말하다 보니까", "말했다 보면", "말해다 보면"], "Hasil masa depan → -다 보면."],
      ["책을 많이 ___ 어휘가 늘게 돼요. (읽다)", "읽다 보면", ["읽다 보니", "일다 보면", "읽었다 보면"], "Hasil umum ke depan → -다 보면."],
    ],
  },

  "4:-고 보니": {
    form: [
      "Batang kata kerja + -고 보니(까): 끊고 보니, 듣고 보니",
      "Arti: setelah melakukan …, baru menyadari …",
      "Kalimat kedua: hal yang baru diketahui atau disadari",
    ],
    examples: [
      ["전화를 {끊고 보니} 중요한 걸 안 물어봤어요.", "Setelah menutup telepon, baru sadar belum menanyakan hal penting."],
      ["이야기를 {듣고 보니} 제가 잘못했네요.", "Setelah mendengar ceritanya, ternyata saya yang salah."],
      ["{알고 보니} 그 사람이 제 학교 선배였어요.", "Ternyata orang itu senior saya di sekolah."],
      ["택시에서 {내리고 보니} 휴대폰을 두고 내렸더라고요.", "Setelah turun dari taksi, baru sadar ponsel saya tertinggal."],
    ],
    compare: [
      ["-았/었더니", "-았/었더니 = hasil dari tindakan; -고 보니 = kesadaran baru setelah tindakan selesai."],
    ],
    mistakes: [
      ["알았고 보니 친구였어요.", "알고 보니 친구였어요.", "Lampau tidak menempel pada -고 보니."],
    ],
    topik: "Bacaan narasi TOPIK II; ungkapan 알고 보니 sangat sering.",
    drills: [
      ["___ 그 사람이 유명한 작곡가였어요. (알다)", "알고 보니", ["알았고 보니", "알다 보니요", "안 고 보니"], "Ungkapan baku: 알고 보니."],
      ["메일을 ___ 파일을 안 붙였어요. (보내다)", "보내고 보니", ["보냈고 보니", "보내 보고니", "보내다 보면"], "Batang + 고 보니."],
    ],
  },

  "4:-는 통에": {
    form: [
      "Kata kerja + -는 통에: 시끄럽게 하는 통에, 우는 통에",
      "Arti: gara-gara (keadaan ribut/kacau), akibatnya buruk",
      "Kalimat akhir negatif; tidak diikuti perintah atau ajakan",
    ],
    examples: [
      ["아기가 밤새 {우는 통에} 한숨도 못 잤어요.", "Gara-gara bayi menangis semalaman, saya tidak tidur sedikit pun."],
      ["사람들이 {밀어 대는 통에} 넘어질 뻔했어요.", "Gara-gara orang-orang terus mendorong, saya hampir jatuh."],
      ["옆에서 계속 {떠드는 통에} 집중을 못 했어요.", "Gara-gara di sebelah terus ribut, saya tidak bisa konsentrasi."],
      ["갑자기 손님이 {몰리는 통에} 정신이 없었어요.", "Gara-gara tamu tiba-tiba membludak, saya kewalahan."],
    ],
    compare: [
      ["-는 바람에", "Mirip; -는 통에 menekankan suasana ribut atau kacau."],
    ],
    mistakes: [
      ["친구가 도와준 통에 일찍 끝났어요.", "친구가 도와준 덕분에 일찍 끝났어요.", "-는 통에 hanya untuk akibat negatif."],
    ],
    topik: "Bacaan TOPIK II (keluhan, situasi kacau).",
    drills: [
      ["옆집에서 공사를 ___ 잠을 못 잤어요. (하다)", "하는 통에", ["한 통에서", "할 통에", "하은 통에"], "Kata kerja → -는 통에."],
      ["아이들이 ___ 책을 읽을 수 없었어요. (뛰어다니다)", "뛰어다니는 통에", ["뛰어다닌 통에서", "뛰어다닐 통에", "뛰어다니은 통에"], "Kata kerja → -는 통에."],
    ],
  },

  "4:-(으)ㄴ/는 나머지": {
    form: [
      "Kata kerja (lampau) + -(으)ㄴ 나머지: 긴장한 나머지",
      "Kata sifat + -(으)ㄴ 나머지: 기쁜 나머지",
      "Arti: saking …nya, (akibatnya berlebihan atau tidak diinginkan)",
    ],
    examples: [
      ["너무 {긴장한 나머지} 가사를 잊어버렸어요.", "Saking tegangnya, saya lupa lirik."],
      ["{기쁜 나머지} 눈물이 났어요.", "Saking senangnya, air mata saya keluar."],
      ["일에 {집중한 나머지} 점심 먹는 것도 잊었어요.", "Saking fokus bekerja, saya lupa makan siang."],
      ["너무 {서두른 나머지} 실수를 했어요.", "Saking terburu-buru, saya melakukan kesalahan."],
    ],
    compare: [
      ["-(으)ㄹ 정도로", "-(으)ㄹ 정도로 = sampai taraf; -(으)ㄴ 나머지 = karena terlalu …, akibatnya …"],
    ],
    mistakes: [
      ["긴장하는 나머지 실수했어요.", "긴장한 나머지 실수했어요.", "Bentuknya -(으)ㄴ 나머지."],
    ],
    topik: "Bacaan narasi dan soal tata bahasa TOPIK II.",
    drills: [
      ["너무 ___ 말이 안 나왔어요. (놀라다)", "놀란 나머지", ["놀라는 나머지", "놀랄 나머지", "놀랐는 나머지"], "Kata kerja → -(으)ㄴ 나머지."],
      ["너무 ___ 소리를 질렀어요. (반갑다)", "반가운 나머지", ["반갑은 나머지", "반가워 나머지", "반갑는 나머지"], "Kata sifat ㅂ → 반가운 나머지."],
    ],
  },

  "4:-(으)ㄹ 지경이다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 지경이다; berbatchim lain + -을 지경이다",
      "Arti: sampai hampir … (keadaan sudah sangat parah)",
      "Bentuk lain: -(으)ㄹ 지경으로, -(으)ㄹ 지경에 이르다",
    ],
    examples: [
      ["너무 바빠서 {쓰러질 지경이에요}.", "Saking sibuknya, rasanya mau pingsan."],
      ["배가 고파서 {죽을 지경이에요}.", "Lapar sampai rasanya mau mati."],
      ["소음 때문에 {미칠 지경이에요}.", "Gara-gara bising, rasanya mau gila."],
      ["다리가 아파서 {걸을 수 없을 지경이었어요}.", "Kaki sakit sampai hampir tidak bisa berjalan."],
    ],
    compare: [
      ["-(으)ㄹ 정도로", "Mirip; -(으)ㄹ 지경이다 menekankan keadaan yang sudah sangat parah."],
    ],
    mistakes: [
      ["쓰러지는 지경이에요.", "쓰러질 지경이에요.", "Bentuknya -(으)ㄹ 지경이다."],
    ],
    topik: "Bacaan dan listening TOPIK II (keluhan dengan ungkapan berlebihan).",
    drills: [
      ["일이 많아서 ___. (울다)", "울 지경이에요", ["울을 지경이에요", "우는 지경이에요", "운 지경이에요"], "Batchim ㄹ + 지경이에요."],
      ["더워서 ___. (숨이 막히다)", "숨이 막힐 지경이에요", ["숨이 막힌 지경이에요", "숨이 막히는 지경예요", "숨이 막히을 지경이에요"], "Tanpa batchim + ㄹ 지경이에요."],
    ],
  },

  "4:-(으)ㄹ 뿐이다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 뿐이다; berbatchim lain + -을 뿐이다",
      "Lampau: -았/었을 뿐이다",
      "Kata benda: 일 뿐이다 (소문일 뿐이에요)",
      "Arti: hanya / cuma (tidak lebih dari itu)",
    ],
    examples: [
      ["저는 제 일을 {했을 뿐이에요}.", "Saya hanya melakukan pekerjaan saya."],
      ["그냥 {궁금했을 뿐이에요}.", "Saya hanya penasaran."],
      ["그건 {소문일 뿐이에요}.", "Itu hanya rumor."],
      ["지금은 최선을 {다할 뿐입니다}.", "Sekarang saya hanya bisa melakukan yang terbaik."],
    ],
    compare: [
      ["에 불과하다", "에 불과하다 = tidak lebih dari (untuk jumlah/benda); -(으)ㄹ 뿐이다 untuk tindakan atau keadaan."],
      ["-(으)ㄹ 뿐만 아니라", "Bentuk mirip, tetapi artinya 'tidak hanya … tetapi juga'."],
    ],
    mistakes: [
      ["했는 뿐이에요.", "했을 뿐이에요.", "Lampau + -을 뿐이다."],
    ],
    topik: "Bacaan dan wawancara TOPIK II (merendah: … 했을 뿐입니다).",
    drills: [
      ["저는 사실을 ___. (말하다, lampau)", "말했을 뿐이에요", ["말한 뿐이에요", "말했는 뿐이에요", "말했을 뿐이예요"], "Lampau → 말했을 뿐이에요."],
      ["그건 제 생각___. (이다)", "일 뿐이에요", ["인 뿐이에요", "일 뿐이예요", "이 뿐이에요"], "Kata benda + 일 뿐이에요."],
    ],
  },

  "4:-길래 / -기에": {
    form: [
      "Batang + -길래 (lisan) / -기에 (tulisan): 좋길래, 싸길래",
      "Arti: karena (melihat/mendengar situasi itu), saya …",
      "Bagian pertama biasanya keadaan orang lain atau sekitar; bagian kedua tindakan pembicara",
      "Tidak diikuti perintah atau ajakan",
    ],
    examples: [
      ["날씨가 {좋길래} 산책을 했어요.", "Karena cuacanya bagus, saya jalan-jalan."],
      ["세일을 {하길래} 옷을 두 벌이나 샀어요.", "Karena ada diskon, saya sampai beli dua baju."],
      ["친구가 {아프다길래} 죽을 사 갔어요.", "Karena teman bilang sakit, saya membawakan bubur."],
      ["무슨 일이 {있었기에} 그렇게 슬퍼 보여요?", "Ada apa sampai kamu terlihat sesedih itu?"],
    ],
    compare: [
      ["-아서/어서 (sebab)", "-아서 netral; -길래 menekankan 'karena saya melihat/mendengar itu'."],
    ],
    mistakes: [
      ["날씨가 좋길래 산책합시다.", "날씨가 좋으니까 산책합시다.", "-길래 tidak diikuti ajakan atau perintah."],
      ["제가 배고프길래 밥을 먹었어요.", "배가 고파서 밥을 먹었어요.", "Bagian pertama -길래 biasanya bukan keadaan diri sendiri."],
    ],
    topik: "Dialog listening TOPIK II (alasan pembicara melakukan sesuatu).",
    drills: [
      ["가격이 ___ 하나 더 샀어요. (싸다)", "싸길래", ["싼길래", "싸기래", "싸길레"], "Batang + 길래."],
      ["동생이 울고 ___ 안아 줬어요. (있다)", "있길래", ["있는길래", "있기래", "있길레"], "Batang + 길래."],
    ],
  },

  "4:-(으)므로": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -므로; berbatchim lain + -으므로",
      "Lampau: -았/었으므로",
      "Kata benda: -(이)므로",
      "Arti: karena (formal, tulisan dan pengumuman)",
    ],
    examples: [
      ["비가 많이 {왔으므로} 경기가 취소되었다.", "Karena hujan deras, pertandingan dibatalkan."],
      ["이 제품은 {뜨거우므로} 주의하시기 바랍니다.", "Produk ini panas, jadi harap berhati-hati."],
      ["좌석이 {한정되어 있으므로} 미리 예약하십시오.", "Karena kursi terbatas, silakan pesan terlebih dahulu."],
      ["{학생이므로} 학교 규칙을 지켜야 한다.", "Karena pelajar, harus menaati peraturan sekolah."],
    ],
    compare: [
      ["-기 때문에 / 때문에", "Makna sama; -(으)므로 lebih kaku dan khusus tulisan formal."],
    ],
    mistakes: [
      ["(percakapan dengan teman) 배고프므로 밥 먹자.", "배고프니까 밥 먹자.", "-(으)므로 tidak cocok untuk percakapan santai."],
    ],
    topik: "Sangat sering di bacaan formal dan esai TOPIK II (53–54).",
    drills: [
      ["시간이 ___ 서둘러 주십시오. (부족하다)", "부족하므로", ["부족하으므로", "부족한므로", "부족했므로"], "Tanpa batchim + 므로."],
      ["회의실이 ___ 다른 곳을 이용하십시오. (좁다)", "좁으므로", ["좁므로", "좁은므로", "좁아므로"], "Berbatchim + 으므로."],
    ],
  },

  "4:(으)로 인해(서)": {
    form: [
      "Kata benda tanpa batchim atau berbatchim ㄹ + 로 인해(서); berbatchim lain + 으로 인해(서)",
      "Sebelum kata benda: (으)로 인한 (태풍으로 인한 피해)",
      "Arti: disebabkan oleh / akibat (formal, berita)",
    ],
    examples: [
      ["{태풍으로 인해} 비행기가 결항되었습니다.", "Penerbangan dibatalkan akibat topan."],
      ["{스트레스로 인해} 잠을 못 자는 사람이 늘고 있다.", "Orang yang tidak bisa tidur akibat stres semakin banyak."],
      ["{폭설로 인한} 교통 체증이 심각하다.", "Kemacetan akibat salju lebat sangat parah."],
      ["기술 {발전으로 인해서} 생활이 편리해졌다.", "Akibat perkembangan teknologi, hidup menjadi praktis."],
    ],
    compare: [
      ["-기 때문에 / 때문에", "때문에 netral; (으)로 인해 formal dan sering di berita/tulisan."],
    ],
    mistakes: [
      ["태풍로 인해", "태풍으로 인해", "Kata benda berbatchim (selain ㄹ) + 으로 인해."],
      ["폭설로 인해 피해", "폭설로 인한 피해", "Sebelum kata benda pakai (으)로 인한."],
    ],
    topik: "Wajib untuk bacaan berita dan menulis 53–54 TOPIK II.",
    drills: [
      ["___ 많은 사람들이 피해를 입었습니다. (지진)", "지진으로 인해", ["지진로 인해", "지진을 인해", "지진에 인해"], "Berbatchim → 으로 인해."],
      ["환경 오염___ 문제가 심각하다.", "으로 인한", ["으로 인해서의", "로 인한", "에 인한"], "Sebelum kata benda → (으)로 인한; 오염 berbatchim."],
    ],
  },

  "4:에 의하면 / 에 따르면": {
    form: [
      "Kata benda (sumber informasi) + 에 의하면 / 에 따르면: 조사에 따르면, 뉴스에 의하면",
      "Arti: menurut (sumber)",
      "Kalimat akhir sering memakai kutipan: -다고 한다, -(이)라고 한다",
    ],
    examples: [
      ["{일기 예보에 따르면} 내일 눈이 온다고 해요.", "Menurut prakiraan cuaca, katanya besok turun salju."],
      ["{조사에 의하면} 직장인의 60%가 운동을 하지 않는다.", "Menurut survei, 60% pekerja kantoran tidak berolahraga."],
      ["{소속사 발표에 따르면} 그룹이 다음 달에 컴백한다고 한다.", "Menurut pengumuman agensi, grupnya akan comeback bulan depan."],
      ["{전문가들에 의하면} 하루 7시간 이상 자는 것이 좋다.", "Menurut para ahli, sebaiknya tidur lebih dari tujuh jam sehari."],
    ],
    compare: [
      ["에 따라(서)", "에 따라 = tergantung/sesuai; 에 따르면 = menurut (sumber informasi)."],
      ["-다고 하다", "Sering dipasangkan di akhir kalimat untuk menunjukkan informasi kutipan."],
    ],
    mistakes: [
      ["뉴스에 따라 내일 비가 온대요.", "뉴스에 따르면 내일 비가 온대요.", "Untuk sumber informasi pakai 에 따르면."],
    ],
    topik: "Wajib di menulis 53 (… 에 따르면 …로 나타났다) dan bacaan berita TOPIK II.",
    drills: [
      ["설문 조사___ 10대의 70%가 SNS를 매일 사용한다.", "에 따르면", ["에 따라", "에 대해", "을 따르면"], "Sumber informasi → 에 따르면."],
      ["경찰___ 사고 원인은 과속이었다.", "에 의하면", ["에서 의하면", "을 의하면", "에 의한"], "Sumber informasi → 에 의하면."],
    ],
  },

  "4:에 불과하다": {
    form: [
      "Kata benda + 에 불과하다: 소문에 불과하다, 10%에 불과하다",
      "Arti: tidak lebih dari / hanya (menekankan bahwa jumlahnya kecil atau tidak penting)",
      "Formal; sering di tulisan dan berita",
    ],
    examples: [
      ["그건 {소문에 불과해요}.", "Itu hanyalah rumor."],
      ["참가자는 {열 명에 불과했다}.", "Pesertanya hanya sepuluh orang."],
      ["재활용률은 {20%에 불과하다}.", "Tingkat daur ulang hanya 20%."],
      ["이번 실패는 시작{에 불과합니다}.", "Kegagalan kali ini hanyalah permulaan."],
    ],
    compare: [
      ["-(으)ㄹ 뿐이다", "-(으)ㄹ 뿐이다 untuk tindakan/keadaan; 에 불과하다 setelah kata benda (sering angka)."],
      ["밖에 + negatif", "밖에 lebih lisan: 열 명밖에 없었어요."],
    ],
    mistakes: [
      ["소문을 불과해요.", "소문에 불과해요.", "Partikelnya 에."],
    ],
    topik: "Menulis 53 (… 에 불과했다) dan bacaan berita TOPIK II.",
    drills: [
      ["작년 매출은 100억 원___.", "에 불과했다", ["을 불과했다", "에서 불과했다", "이 불과했다"], "Kata benda + 에 불과했다."],
      ["그건 제 개인적인 의견___.", "에 불과해요", ["이 불과해요", "에게 불과해요", "로 불과해요"], "Kata benda + 에 불과해요."],
    ],
  },

  "4:을/를 비롯해(서)": {
    form: [
      "Kata benda + 을/를 비롯해(서): 서울을 비롯해서, 사장님을 비롯해",
      "Sebelum kata benda: 을/를 비롯한 (한국을 비롯한 여러 나라)",
      "Arti: termasuk / mulai dari (contoh utama dari sebuah kelompok)",
    ],
    examples: [
      ["{서울을 비롯해서} 부산, 대구에서 공연했어요.", "Mereka tampil di Seoul, Busan, dan Daegu."],
      ["{사장님을 비롯한} 모든 직원이 회의에 참석했다.", "Seluruh karyawan, termasuk direktur, menghadiri rapat."],
      ["{한국을 비롯해} 아시아 여러 나라에서 인기가 많다.", "Populer di banyak negara Asia, termasuk Korea."],
      ["{김치를 비롯한} 발효 식품은 건강에 좋다.", "Makanan fermentasi seperti kimchi baik untuk kesehatan."],
    ],
    compare: [
      ["-(으)ㄹ 뿐만 아니라", "-(으)ㄹ 뿐만 아니라 menambah poin; 을/를 비롯해 menyebut contoh utama dari kelompok."],
    ],
    mistakes: [
      ["한국에 비롯해서", "한국을 비롯해서", "Partikelnya 을/를."],
      ["서울을 비롯해서 도시들", "서울을 비롯한 도시들", "Sebelum kata benda pakai 비롯한."],
    ],
    topik: "Bacaan berita dan esai TOPIK II.",
    drills: [
      ["가족___ 많은 사람들이 응원해 줬어요.", "을 비롯해서", ["에 비롯해서", "를 비롯해서", "을 비롯한서"], "가족 berbatchim → 을 비롯해서."],
      ["미국___ 여러 나라에서 앨범이 1위를 했다.", "을 비롯한", ["을 비롯해의", "에 비롯한", "를 비롯한"], "Sebelum kata benda → 을 비롯한; 미국 berbatchim."],
    ],
  },

  "4:-(으)ㄴ/는가 하면": {
    form: [
      "Kata kerja + -는가 하면; kata sifat + -(으)ㄴ가 하면",
      "Kata benda + 인가 하면 (atau: kata benda + 이/가 있는가 하면)",
      "Arti: ada yang …, ada juga yang … (menyajikan dua sisi yang berbeda)",
      "Gaya tulisan",
    ],
    examples: [
      ["아침형 인간이 {있는가 하면} 저녁형 인간도 있다.", "Ada orang tipe pagi, ada juga tipe malam."],
      ["혼자 일하는 것을 {좋아하는 사람이 있는가 하면} 팀으로 일하는 것을 좋아하는 사람도 있다.", "Ada yang suka bekerja sendiri, ada juga yang suka bekerja dalam tim."],
      ["어떤 날은 {바쁜가 하면} 어떤 날은 너무 한가하다.", "Ada hari yang sibuk, ada juga hari yang sangat senggang."],
      ["SNS로 {홍보하는 회사가 있는가 하면} 전통적인 광고를 고집하는 회사도 있다.", "Ada perusahaan yang berpromosi lewat SNS, ada juga yang tetap memakai iklan tradisional."],
    ],
    compare: [
      ["-는 데 반해", "-는 데 반해 = sedangkan (kontras langsung); -는가 하면 = menyajikan variasi/dua tipe."],
    ],
    mistakes: [
      ["있은가 하면", "있는가 하면", "있다/없다 memakai -는가 하면."],
    ],
    topik: "Sangat berguna di esai 54 untuk menyajikan dua pandangan.",
    drills: [
      ["외식을 좋아하는 사람이 ___ 집밥을 좋아하는 사람도 있다. (있다)", "있는가 하면", ["있은가 하면", "있을가 하면", "있는 가하면"], "있다 → -는가 하면."],
      ["어떤 사람은 ___ 어떤 사람은 조용하다. (활발하다)", "활발한가 하면", ["활발하는가 하면", "활발할가 하면", "활발한 가 하면서"], "Kata sifat → -(으)ㄴ가 하면."],
    ],
  },

  "4:-는 데 반해": {
    form: [
      "Kata kerja + -는 데 반해 (lampau: -(으)ㄴ 데 반해)",
      "Kata sifat + -(으)ㄴ 데 반해; kata benda + 인 데 반해",
      "Arti: sebaliknya / sementara (kontras dua hal)",
      "Gaya tulisan; ditulis berspasi (데 반해)",
    ],
    examples: [
      ["언니는 {외향적인 데 반해} 저는 내성적이에요.", "Kakak ekstrovert, sementara saya introvert."],
      ["수입은 {증가한 데 반해} 지출은 감소했다.", "Pendapatan meningkat, sebaliknya pengeluaran menurun."],
      ["도시는 인구가 {느는 데 반해} 농촌은 줄고 있다.", "Penduduk kota bertambah, sementara desa berkurang."],
      ["이 제품은 가격이 {비싼 데 반해} 품질은 평범하다.", "Produk ini mahal, sebaliknya kualitasnya biasa saja."],
    ],
    compare: [
      ["-(으)ㄴ/는 반면에", "Makna hampir sama; keduanya cocok untuk menulis 53."],
    ],
    mistakes: [
      ["비싸는 데 반해", "비싼 데 반해", "Kata sifat memakai -(으)ㄴ 데 반해."],
    ],
    topik: "Menulis 53 (perbandingan data) dan bacaan TOPIK II.",
    drills: [
      ["남성은 ___ 여성은 감소했다. (증가하다, lampau)", "증가한 데 반해", ["증가하는 데 반했다", "증가했는 데 반해", "증가할 데 반해"], "Lampau → -(으)ㄴ 데 반해."],
      ["형은 키가 ___ 동생은 작아요. (크다)", "큰 데 반해", ["커는 데 반해", "클 데 반해", "큰데 반해서요"], "Kata sifat → 큰 데 반해."],
    ],
  },

  "4:-아/어서 그런지": {
    form: [
      "Bentuk -아/어서 + 그런지: 피곤해서 그런지, 비가 와서 그런지",
      "Kata benda: -(이)라서 그런지 (주말이라서 그런지)",
      "Arti: mungkin karena … (alasan yang tidak pasti)",
    ],
    examples: [
      ["어제 잠을 못 {자서 그런지} 머리가 아파요.", "Mungkin karena semalam tidak tidur, kepala saya pusing."],
      ["{주말이라서 그런지} 사람이 많네요.", "Mungkin karena akhir pekan, orangnya banyak."],
      ["날씨가 {추워서 그런지} 감기 걸린 사람이 많아요.", "Mungkin karena cuaca dingin, banyak yang kena flu."],
      ["신곡이 {좋아서 그런지} 반응이 뜨거워요.", "Mungkin karena lagu barunya bagus, responsnya luar biasa."],
    ],
    compare: [
      ["-아서/어서 (sebab)", "-아서 = karena (pasti); -아서 그런지 = mungkin karena."],
    ],
    mistakes: [
      ["피곤하서 그런지", "피곤해서 그런지", "하다 → 해서."],
    ],
    topik: "Dialog listening dan bacaan TOPIK II (dugaan alasan).",
    drills: [
      ["커피를 많이 ___ 잠이 안 와요. (마시다, lampau)", "마셔서 그런지", ["마셨어서 그런지", "마시서 그런지", "마셔서 그런데지"], "마시 + 어서 → 마셔서 그런지."],
      ["___ 길이 막히네요. (퇴근 시간이다)", "퇴근 시간이라서 그런지", ["퇴근 시간해서 그런지", "퇴근 시간이서 그런지", "퇴근 시간라서 그런지"], "Kata benda berbatchim → 이라서 그런지."],
    ],
  },

  "4:-(으)ㄹ 게 아니라": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 게 아니라; berbatchim lain + -을 게 아니라",
      "게 = 것이",
      "Arti: bukannya … (sebaiknya) …; diikuti saran atau ajakan",
    ],
    examples: [
      ["걱정만 {할 게 아니라} 방법을 찾아봅시다.", "Bukannya cuma khawatir, ayo cari solusinya."],
      ["여기서 {기다릴 게 아니라} 직접 가 보는 게 어때요?", "Bukannya menunggu di sini, bagaimana kalau langsung pergi ke sana?"],
      ["남 탓만 {할 게 아니라} 자신을 돌아봐야 해요.", "Bukannya cuma menyalahkan orang lain, kita harus introspeksi."],
      ["불평만 {할 게 아니라} 직접 의견을 내 보세요.", "Bukannya cuma mengeluh, cobalah sampaikan pendapat langsung."],
    ],
    compare: [
      ["-는 대신에", "-는 대신에 = sebagai ganti (fakta); -(으)ㄹ 게 아니라 = saran untuk mengganti tindakan."],
    ],
    mistakes: [
      ["걱정하는 게 아니라 방법을 찾아요. (maksud: saran)", "걱정할 게 아니라 방법을 찾아요.", "Untuk saran 'bukannya …', pakai -(으)ㄹ 게 아니라."],
    ],
    topik: "Dialog listening TOPIK II (saran pembicara) dan esai.",
    drills: [
      ["집에만 ___ 밖에 나가서 운동하세요. (있다)", "있을 게 아니라", ["있을께 아니라", "있ㄹ 게 아니라", "있을 게 아니래"], "Berbatchim + 을 게 아니라."],
      ["혼자 ___ 같이 의논해 봅시다. (고민하다)", "고민할 게 아니라", ["고민할께 아니라", "고민하을 게 아니라", "고민할 게 아니래"], "Tanpa batchim + ㄹ 게 아니라."],
    ],
  },

  "4:-곤 하다": {
    form: [
      "Batang kata kerja + -곤 하다 (= -고는 하다): 가곤 했어요",
      "Arti: sering/biasanya (kebiasaan berulang, terutama di masa lalu)",
      "Biasanya lampau: -곤 했어요",
    ],
    examples: [
      ["어렸을 때 아버지와 {낚시하곤 했어요}.", "Waktu kecil saya sering memancing dengan ayah."],
      ["힘들 때 이 노래를 {듣곤 해요}.", "Saat sedang berat, saya sering mendengarkan lagu ini."],
      ["학생 때는 친구들과 밤새 {이야기하곤 했어요}.", "Waktu sekolah saya sering mengobrol semalaman dengan teman-teman."],
      ["주말이면 한강에 {가곤 했어요}.", "Kalau akhir pekan, saya biasa pergi ke Sungai Han."],
    ],
    compare: [
      ["-던", "-던 menerangkan kata benda (자주 가던 카페); -곤 하다 di akhir kalimat."],
      ["-기 일쑤이다", "-기 일쑤이다 = sering (hal buruk); -곤 하다 netral."],
    ],
    mistakes: [
      ["어렸을 때 자주 갔곤 했어요.", "어렸을 때 자주 가곤 했어요.", "Lampau cukup di 하다: -곤 했어요."],
    ],
    topik: "Bacaan narasi TOPIK II (kenangan dan kebiasaan).",
    drills: [
      ["대학생 때는 도서관에서 ___. (공부하다)", "공부하곤 했어요", ["공부했곤 했어요", "공부한곤 했어요", "공부하곤 햇어요"], "Batang + 곤 했어요."],
      ["스트레스를 받으면 매운 음식을 ___. (먹다)", "먹곤 해요", ["먹은곤 해요", "먹곤 하아요", "먹어곤 해요"], "Batang + 곤 해요."],
    ],
  },

  "4:-기 일쑤이다": {
    form: [
      "Batang + -기 일쑤이다: 늦기 일쑤예요, 잊어버리기 일쑤예요",
      "Arti: sering (terjadi hal yang tidak diinginkan)",
      "Ejaan: 일쑤예요 (bukan 일쑤에요)",
    ],
    examples: [
      ["바쁘면 아침을 {거르기 일쑤예요}.", "Kalau sibuk, saya sering melewatkan sarapan."],
      ["그 친구는 약속에 {늦기 일쑤예요}.", "Teman itu sering terlambat datang ke janji."],
      ["처음에는 단어를 {잊어버리기 일쑤였어요}.", "Awalnya saya sering lupa kosakata."],
      ["밤새 게임을 하면 다음 날 {지각하기 일쑤다}.", "Kalau main game semalaman, besoknya sering terlambat."],
    ],
    compare: [
      ["-곤 하다", "-곤 하다 = kebiasaan netral; -기 일쑤이다 = sering, untuk hal yang buruk."],
    ],
    mistakes: [
      ["저는 운동하기 일쑤예요.", "저는 운동하곤 해요.", "-기 일쑤이다 tidak dipakai untuk kebiasaan yang baik."],
    ],
    topik: "Bacaan dan soal tata bahasa TOPIK II.",
    drills: [
      ["알람을 못 들어서 ___. (늦잠을 자다)", "늦잠을 자기 일쑤예요", ["늦잠을 자기 일쑤에요", "늦잠을 잔기 일쑤예요", "늦잠을 자는 일쑤예요"], "Batang + 기 일쑤예요."],
      ["그는 물건을 ___. (잃어버리다)", "잃어버리기 일쑤다", ["잃어버리는 일쑤다", "잃어버린 일쑤다", "잃어버리기 일쑤하다"], "Batang + 기 일쑤다."],
    ],
  },

  "4:-(으)ㄹ 법하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 법하다; berbatchim lain + -을 법하다",
      "Arti: wajar / masuk akal jika … (kemungkinan yang logis)",
      "Sering: -(으)ㄹ 법도 하다",
    ],
    examples: [
      ["그렇게 무리했으니 {아플 법도 해요}.", "Memaksakan diri begitu, wajar saja kalau sakit."],
      ["그 정도 실력이면 {합격할 법한데} 왜 떨어졌을까요?", "Dengan kemampuan sebagus itu wajarnya lulus, kenapa gagal ya?"],
      ["오래 기다렸으니 {화가 날 법하죠}.", "Sudah menunggu lama, wajar kalau marah."],
      ["어디선가 {들어 봤을 법한} 멜로디예요.", "Melodi yang sepertinya pernah didengar di suatu tempat."],
    ],
    compare: [
      ["-(으)ㄹ 만도 하다", "Makna sangat mirip ('wajar/pantas'); -(으)ㄹ 법하다 lebih formal."],
    ],
    mistakes: [
      ["아픈 법도 해요.", "아플 법도 해요.", "Bentuknya -(으)ㄹ 법하다."],
    ],
    topik: "Bacaan dan soal tata bahasa TOPIK II.",
    drills: [
      ["매일 야근하니 ___. (지치다)", "지칠 법도 해요", ["지친 법도 해요", "지치을 법도 해요", "지칠 법두 해요"], "Tanpa batchim + ㄹ 법도 해요."],
      ["그렇게 연습했으니 상을 ___. (받다)", "받을 법해요", ["받는 법해요", "받ㄹ 법해요", "받을 법하아요"], "Berbatchim + 을 법해요."],
    ],
  },

  "4:-(으)ㄴ/는 듯하다": {
    form: [
      "Kata kerja sekarang + -는 듯하다; lampau + -(으)ㄴ 듯하다; akan + -(으)ㄹ 듯하다",
      "Kata sifat + -(으)ㄴ 듯하다; kata benda + 인 듯하다",
      "Arti: sepertinya (gaya tulisan, setara -는 것 같다)",
      "Juga -(으)ㄴ/는 듯이 = seolah-olah",
    ],
    examples: [
      ["관객들이 공연에 {만족한 듯했다}.", "Penonton tampaknya puas dengan pertunjukan."],
      ["곧 비가 {올 듯하다}.", "Sepertinya sebentar lagi hujan."],
      ["그는 아무 일도 없었다는 {듯이} 웃었다.", "Dia tertawa seolah-olah tidak terjadi apa-apa."],
      ["이 방법이 가장 {효과적인 듯합니다}.", "Cara ini tampaknya paling efektif."],
    ],
    compare: [
      ["-(으)ㄴ/는 것 같다", "Makna sama; -는 듯하다 lebih formal dan tertulis."],
    ],
    mistakes: [
      ["만족하는 듯했다. (maksud: sudah puas setelah menonton)", "만족한 듯했다.", "Keadaan setelah kejadian memakai -(으)ㄴ 듯하다."],
    ],
    topik: "Bacaan sastra dan esai TOPIK II (gaya -다).",
    drills: [
      ["하늘을 보니 곧 눈이 ___. (오다)", "올 듯하다", ["오을 듯하다", "올 듯하는다", "올 드타다"], "Dugaan masa depan → 올 듯하다."],
      ["그 사람은 이미 소식을 ___. (듣다, lampau)", "들은 듯했다", ["듣은 듯했다", "들는 듯했다", "들은 듯해었다"], "듣다 (tak beraturan ㄷ) lampau → 들은 듯했다."],
    ],
  },

  "4:-아/어 대다": {
    form: [
      "Bentuk -아/어 + 대다: 울어 대다, 먹어 대다, 떠들어 대다",
      "Arti: terus-menerus melakukan (berlebihan, mengganggu)",
      "Nuansa negatif atau mengeluh",
    ],
    examples: [
      ["아이가 하루 종일 {울어 댔어요}.", "Anak itu menangis terus seharian."],
      ["스트레스 받으면 과자를 {먹어 대요}.", "Kalau stres, saya terus-terusan makan camilan."],
      ["옆 사람이 계속 {떠들어 대서} 집중을 못 했어요.", "Orang di sebelah terus mengoceh, jadi saya tidak bisa konsentrasi."],
      ["기자들이 질문을 {퍼부어 댔다}.", "Para wartawan terus menghujaninya dengan pertanyaan."],
    ],
    compare: [
      ["-곤 하다", "-곤 하다 = kebiasaan netral; -아/어 대다 = terus-menerus dan berlebihan saat itu."],
    ],
    mistakes: [
      ["아이가 울고 댔어요.", "아이가 울어 댔어요.", "Bentuknya -아/어 대다."],
    ],
    topik: "Bacaan narasi TOPIK II (keluhan).",
    drills: [
      ["개가 밤새 ___. (짖다)", "짖어 댔어요", ["짖고 댔어요", "짖아 댔어요", "짖어 데었어요"], "짖 + 어 댔어요."],
      ["동생이 계속 사 달라고 ___. (조르다)", "졸라 댔어요", ["조르어 댔어요", "졸러 댔어요", "조르고 댔어요"], "조르다 (tak beraturan 르) → 졸라 댔어요."],
    ],
  },

  "4:-아/어 내다": {
    form: [
      "Bentuk -아/어 + 내다: 버텨 내다, 이겨 내다, 찾아내다",
      "Arti: berhasil (menyelesaikan sesuatu yang sulit sampai tuntas)",
      "Beberapa sudah jadi satu kata dan ditulis rapat: 찾아내다, 알아내다, 밝혀내다, 해내다. Yang lain ditulis berspasi, mis. 만들어 내다",
    ],
    examples: [
      ["힘든 연습생 생활을 끝까지 {버텨 냈어요}.", "Saya berhasil bertahan sampai akhir dalam masa trainee yang berat."],
      ["병을 {이겨 내고} 다시 무대에 섰어요.", "Dia berhasil melawan penyakitnya dan kembali ke panggung."],
      ["드디어 문제의 원인을 {찾아냈어요}.", "Akhirnya kami berhasil menemukan penyebab masalahnya."],
      ["혼자서 그 많은 일을 다 {해냈어요}.", "Dia berhasil menyelesaikan pekerjaan sebanyak itu sendirian."],
    ],
    compare: [
      ["-아/어 버리다", "-아/어 버리다 = tuntas/terlanjur (bisa disesali); -아/어 내다 = berhasil menyelesaikan yang sulit (bangga)."],
    ],
    mistakes: [
      ["끝까지 버티고 냈어요.", "끝까지 버텨 냈어요.", "Bentuknya -아/어 내다."],
    ],
    topik: "Bacaan TOPIK II (kisah perjuangan) dan wawancara (어려움을 이겨 낸 경험).",
    drills: [
      ["어려움을 모두 ___. (이기다)", "이겨 냈어요", ["이기고 냈어요", "이기어 냈었요", "이겨 내었었요"], "이기 + 어 → 이겨 냈어요."],
      ["경찰이 범인을 ___. (찾다)", "찾아냈어요", ["찾어냈어요", "찾고 냈어요", "찾아 내었요"], "찾 + 아 내다 → 찾아냈어요."],
    ],
  },

  "4:-고자": {
    form: [
      "Batang kata kerja + -고자: 제공하고자, 알리고자",
      "Pola umum: -고자 하다 (bermaksud untuk …)",
      "Arti: dengan maksud / untuk (sangat formal: pidato, surat resmi, tulisan)",
    ],
    examples: [
      ["더 나은 서비스를 {제공하고자} 합니다.", "Kami bermaksud memberikan layanan yang lebih baik."],
      ["이번 행사의 일정을 {안내해 드리고자} 연락드렸습니다.", "Kami menghubungi Anda untuk menginformasikan jadwal acara ini."],
      ["환경을 {보호하고자} 일회용품 사용을 줄였다.", "Untuk melindungi lingkungan, penggunaan barang sekali pakai dikurangi."],
      ["저는 귀사에서 글로벌 마케팅 업무를 {담당하고자} 지원했습니다.", "Saya melamar dengan maksud menangani pemasaran global di perusahaan Anda."],
    ],
    compare: [
      ["-(으)려고", "-(으)려고 lisan; -고자 sangat formal."],
      ["-기 위해서 / 을/를 위해서", "Makna mirip; -고자 lebih resmi, cocok untuk 자기소개서."],
    ],
    mistakes: [
      ["(dengan teman) 밥 먹고자 해.", "밥 먹으려고 해.", "-고자 terlalu kaku untuk percakapan santai."],
    ],
    topik: "Esai 54, email bisnis, dan 자기소개서 (… 하고자 지원했습니다).",
    drills: [
      ["회의 결과를 ___ 메일을 드립니다. (공유하다)", "공유하고자", ["공유하려고자", "공유한고자", "공유하고져"], "Batang + 고자."],
      ["저는 이 분야의 전문가가 ___ 합니다. (되다)", "되고자", ["된다고자", "된고자", "되고져"], "Batang + 고자 하다."],
    ],
  },

  "4:-(으)려던 참이다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -려던 참이다; berbatchim lain + -으려던 참이다",
      "Arti: baru saja mau … (pas sekali dengan waktu itu)",
      "Biasanya lampau: -(으)려던 참이었어요; sering dengan 마침 (kebetulan)",
    ],
    examples: [
      ["마침 저도 {전화하려던 참이었어요}.", "Kebetulan saya juga baru mau menelepon."],
      ["지금 {나가려던 참이었는데} 잘 왔네요.", "Saya baru mau keluar, pas sekali kamu datang."],
      ["저도 {물어보려던 참이었어요}.", "Saya juga baru mau bertanya."],
      ["밥 {먹으려던 참인데} 같이 먹을래요?", "Saya baru mau makan, mau makan bareng?"],
    ],
    compare: [
      ["-(으)려고 하다", "-(으)려고 하다 = berniat; -(으)려던 참이다 = tepat di saat akan melakukannya."],
    ],
    mistakes: [
      ["전화하던 참이었어요. (maksud: baru mau menelepon)", "전화하려던 참이었어요.", "Bentuknya -(으)려던 참이다; -던 참 sendiri tidak mengandung 'mau'."],
    ],
    topik: "Dialog listening TOPIK II (tanggapan 'kebetulan').",
    drills: [
      ["마침 저도 연락___. (드리다)", "드리려던 참이었어요", ["드릴려던 참이었어요", "드리던 참이었어요요", "드리려든 참이었어요"], "Tanpa batchim + 려던 참이었어요. '-ㄹ려던' tidak baku."],
      ["점심을 ___ 친구가 왔어요. (먹다)", "먹으려던 참에", ["먹려던 참에", "먹을려던 참에", "먹으려든 참에"], "Berbatchim + 으려던 참에."],
    ],
  },

  "4:-는 길에": {
    form: [
      "Kata kerja gerak + -는 길에: 가는 길에, 오는 길에, 퇴근하는 길에",
      "Kata benda: 출근길에, 퇴근길에, 집에 가는 길에",
      "Arti: dalam perjalanan (sambil menuju suatu tempat)",
    ],
    examples: [
      ["{퇴근하는 길에} 마트에 들렀어요.", "Dalam perjalanan pulang kerja saya mampir ke supermarket."],
      ["학교에 {가는 길에} 친구를 만났어요.", "Dalam perjalanan ke sekolah saya bertemu teman."],
      ["{오는 길에} 커피 좀 사다 주세요.", "Tolong belikan kopi sekalian dalam perjalanan ke sini."],
      ["{출근길에} 지하철에서 단어를 외워요.", "Dalam perjalanan ke kantor saya menghafal kosakata di subway."],
    ],
    compare: [
      ["-는 김에", "-는 김에 = sekalian (memanfaatkan kesempatan); -는 길에 = di tengah perjalanan."],
      ["-다가", "-다가 = sedang … lalu (tanpa makna perjalanan)."],
    ],
    mistakes: [
      ["밥을 먹는 길에 전화했어요.", "밥을 먹다가 전화했어요.", "-는 길에 hanya untuk kata kerja gerak (가다, 오다, 다니다)."],
    ],
    topik: "Listening TOPIK II (permintaan titip beli, kejadian di perjalanan).",
    drills: [
      ["집에 ___ 빵을 샀어요. (오다)", "오는 길에", ["온 길에", "올 길에", "오는 길로서"], "Kata kerja gerak + 는 길에."],
      ["회사에 ___ 사고를 봤어요. (가다)", "가는 길에", ["간 길에서요", "갈 길에", "가는 김에서"], "Kata kerja gerak + 는 길에."],
    ],
  },

  "4:-았/었더라면": {
    form: [
      "Bentuk lampau + -더라면: 출발했더라면, 알았더라면",
      "Arti: seandainya dulu … (berandai tentang masa lalu yang tidak terjadi)",
      "Kalimat kedua biasanya -았/었을 거예요, -았/었을 텐데",
    ],
    examples: [
      ["조금만 일찍 {출발했더라면} 안 늦었을 거예요.", "Seandainya berangkat sedikit lebih awal, pasti tidak terlambat."],
      ["그 사실을 {알았더라면} 말했을 텐데요.", "Seandainya saya tahu itu, pasti sudah saya katakan."],
      ["더 열심히 {공부했더라면} 합격했을 거예요.", "Seandainya belajar lebih giat, pasti sudah lulus."],
      ["그때 오디션을 {봤더라면} 지금은 가수가 됐을지도 몰라요.", "Seandainya dulu ikut audisi, mungkin sekarang sudah jadi penyanyi."],
    ],
    compare: [
      ["-(으)ㄴ/는다면", "-(으)ㄴ/는다면 = seandainya (sekarang/masa depan); -았/었더라면 = seandainya dulu."],
      ["-(으)ㄹ 걸 그랬다", "Sama-sama menyesal; -(으)ㄹ 걸 그랬다 lebih singkat dan lisan."],
    ],
    mistakes: [
      ["일찍 출발하더라면 안 늦었을 거예요.", "일찍 출발했더라면 안 늦었을 거예요.", "Berandai tentang masa lalu memakai -았/었더라면."],
      ["알았더라면 말할 거예요.", "알았더라면 말했을 거예요.", "Kalimat kedua juga tentang masa lalu: -았/었을 거예요."],
    ],
    topik: "Bacaan dan listening TOPIK II (penyesalan dan pengandaian).",
    drills: [
      ["우산을 ___ 비를 안 맞았을 거예요. (가져오다)", "가져왔더라면", ["가져오더라면", "가져왔드라면", "가져올더라면"], "Lampau + 더라면."],
      ["미리 ___ 표를 살 수 있었을 텐데요. (예매하다)", "예매했더라면", ["예매하더라면", "예매했드라면", "예매한더라면"], "Lampau + 더라면."],
    ],
  },

  "4:-(으)ㄴ/는다면": {
    form: [
      "Kata kerja: tanpa batchim + -ㄴ다면 (간다면), berbatchim + -는다면 (먹는다면)",
      "Kata sifat + -다면 (좋다면); kata benda + -(이)라면 (가수라면)",
      "Lampau: -았/었다면",
      "Arti: seandainya / jika (hipotesis, lebih kuat dari -(으)면)",
    ],
    examples: [
      ["제가 {가수라면} 매일 팬들과 소통할 거예요.", "Seandainya saya penyanyi, saya akan berkomunikasi dengan fans setiap hari."],
      ["시간을 되돌릴 수 {있다면} 뭘 하고 싶어요?", "Seandainya waktu bisa diputar kembali, apa yang ingin kamu lakukan?"],
      ["한국에서 {산다면} 어느 도시에서 살고 싶어요?", "Seandainya tinggal di Korea, ingin tinggal di kota mana?"],
      ["복권에 {당첨된다면} 집부터 살 거예요.", "Seandainya menang lotre, saya akan beli rumah dulu."],
    ],
    compare: [
      ["-(으)면", "-(으)면 = jika (umum/nyata); -(으)ㄴ/는다면 = seandainya (lebih hipotetis)."],
      ["-았/었더라면", "Untuk pengandaian tentang masa lalu."],
    ],
    mistakes: [
      ["제가 가수다면", "제가 가수라면", "Kata benda memakai -(이)라면."],
      ["한국에 가다면", "한국에 간다면", "Kata kerja memakai -ㄴ/는다면."],
    ],
    topik: "Esai 54 dan soal wawancara (만약 … 다면 어떻게 하겠습니까?).",
    drills: [
      ["만약 한국 회사에 ___ 어떤 일을 하고 싶어요? (입사하다)", "입사한다면", ["입사하다면", "입사하는다면", "입사할다면"], "Kata kerja tanpa batchim → -ㄴ다면."],
      ["제가 만약 ___ 매일 연습할 거예요. (연습생이다)", "연습생이라면", ["연습생이다면", "연습생한다면", "연습생라면"], "Kata benda berbatchim → 이라면."],
    ],
  },

  "4:-았/었으면 좋겠다": {
    form: [
      "Bentuk lampau + -으면 좋겠다: 합격했으면 좋겠다, 왔으면 좋겠다",
      "Bentuk -(으)면 좋겠다 (tanpa lampau) juga dipakai dengan arti mirip",
      "Arti: semoga / saya harap",
      "Kata benda: -였으면/이었으면 좋겠다 (주말이었으면 좋겠다)",
    ],
    examples: [
      ["이번 시험에 {합격했으면 좋겠어요}.", "Semoga lulus ujian kali ini."],
      ["콘서트 날 날씨가 {좋았으면 좋겠어요}.", "Semoga cuaca di hari konser bagus."],
      ["오늘이 {금요일이었으면 좋겠어요}.", "Seandainya hari ini Jumat."],
      ["팬들이 이 노래를 많이 {사랑해 줬으면 좋겠습니다}.", "Saya harap para fans sangat menyukai lagu ini."],
    ],
    compare: [
      ["-고 싶다", "-고 싶다 = ingin (tindakan saya); -았/었으면 좋겠다 = berharap (keadaan atau tindakan orang lain juga bisa)."],
    ],
    mistakes: [
      ["친구가 빨리 낫고 싶어요.", "친구가 빨리 나았으면 좋겠어요.", "Untuk harapan tentang orang lain, pakai -았/었으면 좋겠다."],
    ],
    topik: "Listening TOPIK II (harapan pembicara) dan wawancara (앞으로 …했으면 좋겠습니다).",
    drills: [
      ["내일 비가 안 ___. (오다)", "왔으면 좋겠어요", ["오으면 좋겠어요", "왔으면 좋겠아요", "왔으면 좋겠어여"], "오 + 았 → 왔으면 좋겠어요."],
      ["이번 주말에는 좀 ___. (쉬다)", "쉬었으면 좋겠어요", ["쉬었으면 좋겠아요", "쉬으면 좋겠어여", "쉬었으면 졸겠어요"], "쉬 + 었 → 쉬었으면 좋겠어요."],
    ],
  },

  "4:조차": {
    form: [
      "Kata benda + 조차: 이름조차, 물조차",
      "Arti: bahkan (hal yang paling dasar pun) — biasanya dalam kalimat negatif",
      "Nuansa kecewa atau terkejut",
    ],
    examples: [
      ["너무 바빠서 밥 먹을 {시간조차} 없어요.", "Saking sibuknya, bahkan waktu makan pun tidak ada."],
      ["그 사람 {이름조차} 기억이 안 나요.", "Bahkan nama orang itu pun saya tidak ingat."],
      ["긴장해서 {인사조차} 제대로 못 했어요.", "Saking gugupnya, menyapa dengan benar pun saya tidak bisa."],
      ["처음에는 한글{조차} 읽을 줄 몰랐어요.", "Awalnya bahkan Hangul pun saya tidak bisa baca."],
    ],
    compare: [
      ["마저", "마저 = bahkan yang terakhir/tersisa pun; 조차 = bahkan yang paling dasar pun."],
      ["도", "도 = juga; 조차 lebih kuat."],
    ],
    mistakes: [
      ["저는 물조차 마셨어요.", "저는 물조차 못 마셨어요.", "조차 biasanya dipakai dalam kalimat negatif."],
      ["이름을조차 몰라요.", "이름조차 몰라요.", "조차 menggantikan 을/를."],
    ],
    topik: "Bacaan dan soal partikel TOPIK II (조차/마저/까지).",
    drills: [
      ["피곤해서 말할 힘___ 없어요.", "조차", ["조차를", "을조차", "만조차요"], "Kata benda + 조차."],
      ["가장 친한 친구___ 제 생일을 잊어버렸어요.", "조차", ["을조차", "조차를", "가조차"], "'Bahkan sahabat pun' → 친구조차."],
    ],
  },

  "4:마저": {
    form: [
      "Kata benda + 마저: 희망마저, 너마저",
      "Arti: bahkan … (yang terakhir/tersisa) pun",
      "Biasanya untuk kejadian negatif yang bertumpuk",
    ],
    examples: [
      ["마지막 {희망마저} 사라졌어요.", "Bahkan harapan terakhir pun hilang."],
      ["비가 오는데 {바람마저} 세게 불어요.", "Sudah hujan, bahkan angin pun bertiup kencang."],
      ["친구들이 다 떠나고 {동생마저} 이사를 갔어요.", "Teman-teman sudah pergi, bahkan adik pun pindah."],
      ["돈도 없는데 {휴대폰마저} 고장 났어요.", "Sudah tidak punya uang, bahkan ponsel pun rusak."],
    ],
    compare: [
      ["조차", "조차 = hal paling dasar pun; 마저 = yang terakhir pun (menambah kemalangan)."],
    ],
    mistakes: [
      ["희망을마저 잃었어요.", "희망마저 잃었어요.", "마저 menggantikan 을/를."],
    ],
    topik: "Bacaan narasi TOPIK II dan soal partikel.",
    drills: [
      ["지갑을 잃어버렸는데 ___ 놓쳤어요. (막차)", "막차마저", ["막차를마저", "막차마저를", "막차에마저요"], "Kata benda + 마저."],
      ["모두 반대했는데 가장 믿었던 ___ 반대했어요. (언니)", "언니마저", ["언니를마저", "언니마저가", "언니가마저"], "Kata benda + 마저."],
    ],
  },

  "4:(이)야말로": {
    form: [
      "Kata benda tanpa batchim + 야말로; berbatchim + 이야말로",
      "Arti: justru inilah / sesungguhnya (menekankan bahwa hal itu yang paling tepat)",
      "Juga dalam tanggapan: 저야말로 감사합니다 (justru saya yang berterima kasih)",
    ],
    examples: [
      ["{이 노래야말로} 그 그룹의 대표곡이에요.", "Justru lagu inilah lagu andalan grup itu."],
      ["{건강이야말로} 가장 중요한 재산이다.", "Kesehatan itulah harta yang paling berharga."],
      ["감사합니다. — {저야말로} 감사합니다.", "Terima kasih. — Justru saya yang berterima kasih."],
      ["{꾸준함이야말로} 성공의 비결이에요.", "Konsistensi itulah rahasia sukses."],
    ],
    compare: [
      ["은/는", "은/는 = topik biasa; (이)야말로 = penekanan kuat 'justru ini'."],
    ],
    mistakes: [
      ["건강야말로 중요해요.", "건강이야말로 중요해요.", "Kata benda berbatchim + 이야말로."],
    ],
    topik: "Esai 54 (menegaskan argumen utama) dan bacaan TOPIK II.",
    drills: [
      ["___ 진정한 친구예요. (너)", "너야말로", ["너이야말로", "너말로", "너야 말로서"], "Tanpa batchim + 야말로."],
      ["___ 이 일에 가장 필요한 능력이다. (소통)", "소통이야말로", ["소통야말로", "소통이야 말로요", "소통을야말로"], "Berbatchim + 이야말로."],
    ],
  },

  "4:치고": {
    form: [
      "Kata benda + 치고: 신인치고, 외국인치고",
      "Arti 1: untuk ukuran … (dibanding biasanya kelompok itu): 신인치고 무대 매너가 좋아요",
      "Arti 2: semua … tanpa kecuali, biasanya + kalimat negatif: 한국 사람치고 김치를 모르는 사람은 없다",
    ],
    examples: [
      ["{외국인치고} 한국어 발음이 정말 좋네요.", "Untuk ukuran orang asing, pelafalan bahasa Korea-nya bagus sekali."],
      ["{겨울치고} 날씨가 따뜻한 편이에요.", "Untuk ukuran musim dingin, cuacanya termasuk hangat."],
      ["{아이돌치고} 연습 안 하는 사람은 없어요.", "Tidak ada idol yang tidak berlatih."],
      ["{첫 공연치고} 실수가 거의 없었어요.", "Untuk ukuran pertunjukan pertama, hampir tidak ada kesalahan."],
    ],
    compare: [
      ["처럼/같이", "처럼 = seperti; 치고 = untuk ukuran (dibanding standar kelompok)."],
    ],
    mistakes: [
      ["신인을치고 잘해요.", "신인치고 잘해요.", "치고 langsung menempel pada kata benda."],
    ],
    topik: "Bacaan dan soal partikel TOPIK II.",
    drills: [
      ["___ 정말 노래를 잘하네요. (연습생)", "연습생치고", ["연습생을치고", "연습생에치고", "연습생 치고서요"], "Kata benda + 치고."],
      ["가격이 싼 ___ 품질이 좋아요. (것)", "것치고", ["것을치고", "것에치고", "것을 치고"], "Kata benda (것) + 치고."],
    ],
  },

  "4:에다(가)": {
    form: [
      "Kata benda + 에다(가): 커피에다가, 공책에다",
      "Arti 1: ditambahkan/diletakkan ke … (tempat atau sasaran tindakan)",
      "Arti 2: ditambah (menumpuk hal): 일에다가 공부까지",
    ],
    examples: [
      ["커피{에다가} 우유를 넣었어요.", "Saya menambahkan susu ke kopi."],
      ["이름을 여기{에다} 써 주세요.", "Tolong tulis nama di sini."],
      ["{일에다가} 공부까지 하느라 너무 바빠요.", "Sudah kerja, ditambah belajar juga, jadi sibuk sekali."],
      ["가방을 의자 {위에다} 놓았어요.", "Saya meletakkan tas di atas kursi."],
    ],
    compare: [
      ["에 (tempat)", "에 juga bisa; 에다(가) lebih menekankan tindakan menaruh/menambahkan."],
      ["-(으)ㄴ/는 데다가", "Untuk kata kerja/sifat: 'ditambah lagi'."],
    ],
    mistakes: [
      ["커피를다가 우유를 넣었어요.", "커피에다가 우유를 넣었어요.", "Bentuknya 에다(가)."],
    ],
    topik: "Bacaan dan percakapan TOPIK II (instruksi, resep).",
    drills: [
      ["라면___ 계란을 넣었어요.", "에다가", ["을다가", "에다서", "이다가"], "Kata benda + 에다가."],
      ["메모지___ 전화번호를 적어 주세요.", "에다", ["에서다", "을다", "로다"], "Kata benda + 에다."],
    ],
  },

  "4:(으)로서": {
    form: [
      "Kata benda tanpa batchim atau berbatchim ㄹ + 로서; berbatchim lain + 으로서",
      "Arti: sebagai (status, kedudukan, peran)",
      "Jangan tertukar dengan (으)로써 (dengan cara/alat)",
    ],
    examples: [
      ["{매니저로서} 아티스트의 건강을 챙겨야 해요.", "Sebagai manajer, saya harus menjaga kesehatan artis."],
      ["{부모로서} 아이에게 좋은 모범을 보여야 한다.", "Sebagai orang tua, kita harus memberi contoh yang baik kepada anak."],
      ["{팀장으로서} 책임을 지겠습니다.", "Sebagai ketua tim, saya akan bertanggung jawab."],
      ["{외국인으로서} 한국 회사에서 일하는 것은 쉽지 않아요.", "Sebagai orang asing, bekerja di perusahaan Korea tidaklah mudah."],
    ],
    compare: [
      ["(으)로써", "(으)로서 = sebagai (status); (으)로써 = dengan (alat/cara)."],
      ["(으)로", "Bentuk singkat (으)로 bisa bermakna keduanya; versi panjang memperjelas."],
    ],
    mistakes: [
      ["매니저로써 책임을 다하겠습니다.", "매니저로서 책임을 다하겠습니다.", "Status/peran memakai (으)로서."],
    ],
    topik: "Esai 54 dan 자기소개서 (… 로서의 역할). Perbedaan 로서/로써 sering diuji.",
    drills: [
      ["___ 최선을 다하겠습니다. (신입 사원)", "신입 사원으로서", ["신입 사원으로써", "신입 사원로서", "신입 사원으로서의요"], "Status → 으로서."],
      ["___ 팬들에게 감사드립니다. (가수)", "가수로서", ["가수로써", "가수으로서", "가수가로서"], "Status, tanpa batchim → 로서."],
    ],
  },

  "4:(으)로써": {
    form: [
      "Kata benda tanpa batchim atau berbatchim ㄹ + 로써; berbatchim lain + 으로써",
      "Arti 1: dengan (alat, cara, sarana)",
      "Arti 2: dengan (batas waktu): 오늘로써 = dengan berakhirnya hari ini",
      "Kata kerja: -(으)ㅁ으로써 (dengan melakukan …)",
    ],
    examples: [
      ["{대화로써} 문제를 해결했어요.", "Masalah diselesaikan dengan dialog."],
      ["꾸준히 {운동함으로써} 건강을 지킬 수 있다.", "Dengan rutin berolahraga, kita bisa menjaga kesehatan."],
      ["{오늘로써} 연습생 생활이 끝났습니다.", "Dengan berakhirnya hari ini, masa trainee saya selesai."],
      ["{음악으로써} 사람들에게 위로를 주고 싶어요.", "Saya ingin memberi penghiburan kepada orang lewat musik."],
    ],
    compare: [
      ["(으)로서", "(으)로서 = sebagai (status)."],
    ],
    mistakes: [
      ["대화로서 문제를 해결했어요.", "대화로써 문제를 해결했어요.", "Cara/alat memakai (으)로써."],
      ["운동하므로써 건강해졌어요.", "운동함으로써 건강해졌어요.", "Kata kerja: -(으)ㅁ으로써. Jangan tertukar dengan -(으)므로 (karena)."],
    ],
    topik: "Esai 54 (… 함으로써 …할 수 있다) dan soal 로서/로써.",
    drills: [
      ["외국어를 ___ 시야를 넓힐 수 있다. (배우다)", "배움으로써", ["배우므로써", "배움으로서", "배워으로써"], "Kata kerja → -(으)ㅁ으로써."],
      ["___ 서로를 이해하게 되었다. (대화)", "대화로써", ["대화로서", "대화으로써", "대화를로써"], "Cara → 로써."],
    ],
  },

  "4:-느니": {
    form: [
      "Batang kata kerja + -느니: 사느니, 기다리느니",
      "Pola umum: A-느니 (차라리) B-겠다 / B-는 게 낫다",
      "Arti: daripada A (yang tidak diinginkan), lebih baik B",
    ],
    examples: [
      ["그렇게 {사느니} 차라리 혼자 살겠어요.", "Daripada hidup begitu, lebih baik hidup sendiri."],
      ["여기서 한 시간 {기다리느니} 걸어가는 게 낫겠어요.", "Daripada menunggu satu jam di sini, lebih baik jalan kaki."],
      ["억지로 {먹느니} 차라리 굶을래요.", "Daripada makan dengan terpaksa, lebih baik tidak makan."],
      ["나중에 후회{하느니} 차라리 지금 도전하는 게 나아요.", "Daripada menyesal nanti, lebih baik mencoba sekarang."],
    ],
    compare: [
      ["-(으)ㄹ 게 아니라", "-(으)ㄹ 게 아니라 = bukannya … (saran netral); -느니 = daripada … (yang jelek), lebih baik …"],
    ],
    mistakes: [
      ["기다리니 차라리 걸어갈래요.", "기다리느니 차라리 걸어갈래요.", "Bentuknya -느니 (dengan 느)."],
    ],
    topik: "Bacaan dan dialog listening TOPIK II (pilihan pembicara).",
    drills: [
      ["비싼 돈을 ___ 직접 만들겠어요. (내다)", "내느니", ["낸느니", "내니까는", "내기느니"], "Batang + 느니."],
      ["이렇게 늦게 ___ 안 가는 게 낫겠어요. (가다)", "가느니", ["간느니", "가니요", "가는느니"], "Batang + 느니."],
    ],
  },

  "4:-(으)ㄹ 만큼": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 만큼; berbatchim lain + -을 만큼",
      "Arti: sampai (taraf) …, cukup … untuk …",
      "Ditulis berspasi",
    ],
    examples: [
      ["배가 {터질 만큼} 먹었어요.", "Saya makan sampai perut rasanya mau meledak."],
      ["누구나 {이해할 수 있을 만큼} 쉽게 설명했어요.", "Saya menjelaskan dengan cukup mudah sampai siapa pun bisa mengerti."],
      ["{눈물이 날 만큼} 감동적인 공연이었어요.", "Pertunjukan yang mengharukan sampai keluar air mata."],
      ["혼자 살 수 {있을 만큼} 돈을 모았어요.", "Saya sudah menabung cukup untuk bisa hidup sendiri."],
    ],
    compare: [
      ["-(으)ㄴ/는 만큼", "-(으)ㄴ/는 만큼 = sebanding/karena; -(으)ㄹ 만큼 = sampai taraf."],
      ["-(으)ㄹ 정도로", "Makna hampir sama."],
    ],
    mistakes: [
      ["배가 터지는 만큼 먹었어요.", "배가 터질 만큼 먹었어요.", "Untuk taraf, pakai -(으)ㄹ 만큼."],
    ],
    topik: "Bacaan dan esai TOPIK II.",
    drills: [
      ["목이 ___ 소리를 질렀어요. (쉬다)", "쉴 만큼", ["쉰 만큼", "쉬은 만큼", "쉬을 만큼"], "Tanpa batchim + ㄹ 만큼."],
      ["앞이 안 ___ 안개가 심했어요. (보이다)", "보일 만큼", ["보인 만큼", "보이는 만큼서", "보이을 만큼"], "Tanpa batchim + ㄹ 만큼."],
    ],
  },

  "4:Kutipan singkat (-대요/-래요/-재요/-냬요)": {
    form: [
      "Pernyataan: -다고 해요 → -대요 (간대요, 먹는대요, 바쁘대요)",
      "Kata benda: -(이)라고 해요 → -(이)래요 (학생이래요, 가수래요)",
      "Perintah: -(으)라고 해요 → -(으)래요 (오래요, 먹으래요); ajakan: -자고 해요 → -재요",
      "Pertanyaan: -냐고 해요 → -냬요 (가냬요, 좋냬요)",
    ],
    examples: [
      ["내일 비가 {온대요}.", "Katanya besok hujan."],
      ["민수 씨 동생이 {가수래요}.", "Katanya adik Minsu itu penyanyi."],
      ["팀장님이 내일 일찍 {오래요}.", "Ketua tim menyuruh datang lebih awal besok."],
      ["친구가 주말에 같이 {놀재요}.", "Teman mengajak main bareng akhir pekan."],
    ],
    compare: [
      ["-다고 하다", "Bentuk lengkapnya. -대요 hanya ringkasan di percakapan."],
      ["-(으)라고 하다", "-(으)래요 adalah ringkasan dari -(으)라고 해요."],
    ],
    mistakes: [
      ["내일 비가 온데요. (maksud: katanya)", "내일 비가 온대요.", "'Katanya' ditulis -대요 (dari 다고 해요). -데요 berarti 'ternyata (yang saya lihat)'."],
      ["그 사람이 가수대요.", "그 사람이 가수래요.", "Kata benda memakai -(이)래요."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II. Ejaan -대요 vs -데요 juga sering diuji.",
    drills: [
      ["뉴스에서 내일 ___. (춥다, katanya)", "춥대요", ["춥데요", "추운대요", "춥래요"], "Kata sifat + 대요 (katanya)."],
      ["선생님이 숙제를 내일까지 ___. (내다, perintah)", "내래요", ["내라대요", "내재요", "내데요"], "Perintah → -(으)래요."],
    ],
  },

  "4:-고 해서": {
    form: [
      "Batang + -고 해서: 좋고 해서, 피곤하고 해서",
      "Kata benda: -(이)고 해서",
      "Arti: (salah satunya) karena … (ada alasan lain juga, tidak disebutkan)",
      "Sering memakai 도: 날씨도 좋고 해서",
    ],
    examples: [
      ["날씨도 {좋고 해서} 공원에 갔어요.", "Cuacanya juga bagus (dan lain-lain), jadi saya ke taman."],
      ["{피곤하기도 하고 해서} 오늘은 일찍 잘게요.", "Antara lain karena capek, hari ini saya tidur cepat."],
      ["오랜만에 {시간도 있고 해서} 영화를 봤어요.", "Mumpung ada waktu (dan lainnya), saya menonton film."],
      ["{주말이고 해서} 친구들을 집에 초대했어요.", "Karena akhir pekan (dan lainnya), saya mengundang teman ke rumah."],
    ],
    compare: [
      ["-아서/어서 (sebab)", "-아서 menyebut alasan tunggal; -고 해서 menyiratkan masih ada alasan lain."],
    ],
    mistakes: [
      ["날씨도 좋아서 해서 산책했어요.", "날씨도 좋고 해서 산책했어요.", "Bentuknya -고 해서."],
    ],
    topik: "Dialog listening TOPIK II (alasan yang dilembutkan).",
    drills: [
      ["배도 ___ 라면을 끓였어요. (고프다)", "고프고 해서", ["고파고 해서", "고프서 해서", "고픈고 해서"], "Batang + 고 해서."],
      ["___ 집에서 쉬었어요. (비도 오다)", "비도 오고 해서", ["비도 와고 해서", "비도 온고 해서", "비도 오서 해서"], "Batang + 고 해서."],
    ],
  },

  "4:-는다는 것이": {
    form: [
      "Kata kerja: tanpa batchim + -ㄴ다는 것이 (보낸다는 것이), berbatchim + -는다는 것이 (먹는다는 것이)",
      "Bentuk lisan: -ㄴ/는다는 게",
      "Arti: niatnya … , tapi (tidak sengaja) malah …",
      "Kalimat kedua sering memakai 그만 dan bentuk lampau",
    ],
    examples: [
      ["친구한테 문자를 {보낸다는 것이} 다른 사람한테 보냈어요.", "Niatnya kirim pesan ke teman, malah terkirim ke orang lain."],
      ["소금을 {넣는다는 게} 설탕을 넣었어요.", "Niatnya memasukkan garam, malah memasukkan gula."],
      ["일찍 {일어난다는 것이} 그만 늦잠을 잤어요.", "Niatnya bangun pagi, malah kesiangan."],
      ["칭찬을 {한다는 게} 실수로 기분을 상하게 했어요.", "Niatnya memuji, malah tidak sengaja menyinggung perasaannya."],
    ],
    compare: [
      ["-(으)려고 하다", "-(으)려고 했는데 juga 'tadinya mau …', tetapi -는다는 것이 menekankan kesalahan tak disengaja."],
    ],
    mistakes: [
      ["보내다는 것이 잘못 보냈어요.", "보낸다는 것이 잘못 보냈어요.", "Kata kerja memakai -ㄴ/는다는 것이."],
    ],
    topik: "Bacaan narasi dan listening TOPIK II (kesalahan kecil sehari-hari).",
    drills: [
      ["오른쪽으로 ___ 왼쪽으로 갔어요. (가다)", "간다는 것이", ["가다는 것이", "가는다는 것이", "갔다는 것이요"], "Tanpa batchim → -ㄴ다는 것이."],
      ["설탕을 ___ 소금을 넣었어요. (넣다)", "넣는다는 게", ["넣다는 게", "넣은다는 게", "넣는다는게서"], "Berbatchim → -는다는 게."],
    ],
  },

  "4:-(으)ㄹ 만도 하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 만도 하다; berbatchim lain + -을 만도 하다",
      "Arti: pantas saja / wajar (memahami alasan seseorang)",
      "Sering diawali alasan: 그렇게 …(으)니까, …았/었으니",
    ],
    examples: [
      ["그렇게 연습했으니 {1위를 할 만도 해요}.", "Latihan begitu keras, pantas saja menang posisi pertama."],
      ["세 시간이나 기다렸으면 {화가 날 만도 하죠}.", "Kalau sampai menunggu tiga jam, wajar kalau marah."],
      ["매일 야근하니 {피곤할 만도 해요}.", "Lembur setiap hari, pantas saja capek."],
      ["처음 해 보는 일이니 {실수할 만도 하지요}.", "Ini pekerjaan pertama kali, wajar kalau salah."],
    ],
    compare: [
      ["-(으)ㄹ 법하다", "Makna sangat mirip; -(으)ㄹ 법하다 lebih formal."],
      ["-(으)ㄹ 만하다", "-(으)ㄹ 만하다 = layak (볼 만해요); -(으)ㄹ 만도 하다 = pantas saja/wajar."],
    ],
    mistakes: [
      ["피곤한 만도 해요.", "피곤할 만도 해요.", "Bentuknya -(으)ㄹ 만도 하다."],
    ],
    topik: "Dialog listening TOPIK II (pembicara memahami perasaan orang lain).",
    drills: [
      ["밤새 일했으니 ___. (졸리다)", "졸릴 만도 해요", ["졸린 만도 해요", "졸리을 만도 해요", "졸릴 만두 해요"], "Tanpa batchim + ㄹ 만도 해요."],
      ["그렇게 맛있으니 다 ___. (먹다)", "먹을 만도 해요", ["먹는 만도 해요", "먹ㄹ 만도 해요", "먹을 만도 하아요"], "Berbatchim + 을 만도 해요."],
    ],
  },
};
