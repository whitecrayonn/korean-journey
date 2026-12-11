// Penjelasan lengkap grammar TOPIK 1. Key = ID progres "1:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {
  "1:이에요/예요": {
    form: [
      "Kata benda berakhiran batchim + 이에요: 학생 → 학생이에요, 선생님 → 선생님이에요",
      "Kata benda tanpa batchim + 예요: 가수 → 가수예요, 의사 → 의사예요",
      "Kalimat tanya bentuknya sama, cukup intonasi naik: 학생이에요? / 가수예요?",
      "Lampau: batchim + 이었어요 (학생이었어요), tanpa batchim + 였어요 (가수였어요)",
      "Bentuk negatif memakai pola lain: 이/가 아니에요",
    ],
    examples: [
      ["저는 대학생{이에요}.", "Saya mahasiswa."],
      ["제 직업은 회사원{이에요}.", "Pekerjaan saya pegawai kantor."],
      ["제 최애는 이 그룹 리더{예요}.", "Bias saya adalah leader grup ini."],
      ["이게 뭐{예요}? — 한국 과자{예요}.", "Ini apa? — Ini camilan Korea."],
      ["어제는 제 생일{이었어요}.", "Kemarin ulang tahun saya."],
    ],
    compare: [
      ["입니다/입니까?", "Artinya sama, tetapi 입니다 formal (presentasi, wawancara kerja, berita). 이에요/예요 sopan untuk percakapan sehari-hari."],
      ["이/가 아니에요", "Ini bentuk negatifnya: 학생이 아니에요 (bukan pelajar), 가수가 아니에요 (bukan penyanyi)."],
    ],
    mistakes: [
      ["저는 학생.", "저는 학생이에요.", "Bahasa Indonesia sering tanpa kata 'adalah', tetapi kalimat Korea tetap butuh 이에요/예요 di akhir."],
      ["제 친구는 가수에요.", "제 친구는 가수예요.", "Setelah kata tanpa batchim tulis 예요, bukan 에요. Bentuk 에요 hanya muncul di 아니에요."],
    ],
    topik: "TOPIK I: perkenalan diri, soal membaca dasar, dan hampir semua dialog listening level 1. Di TOPIK II menulis 51, bentuk ini muncul di teks pesan atau pengumuman.",
    drills: [
      ["저는 회사원___.", "이에요", ["예요", "에요", "이예요"], "회사원 berakhiran batchim ㄴ, jadi 이에요."],
      ["이 사람은 제 언니___.", "예요", ["에요", "이예요", "이요"], "언니 tanpa batchim, jadi 예요. '이예요' dan '에요' adalah salah ejaan yang sering muncul."],
      ["어제는 제 생일___.", "이었어요", ["였어요", "이에요", "이였어요"], "Ada 어제 (lampau) dan 생일 berakhiran batchim, jadi 이었어요. '이였어요' salah ejaan."],
    ],
  },

  "1:-아요/어요": {
    form: [
      "Ambil batang kata dengan menghapus 다: 가다 → 가, 먹다 → 먹",
      "Vokal terakhir batang ㅏ atau ㅗ → + 아요: 살다 → 살아요, 좋다 → 좋아요",
      "Vokal lain → + 어요: 먹다 → 먹어요, 읽다 → 읽어요",
      "Semua kata 하다 → 해요: 공부하다 → 공부해요, 일하다 → 일해요",
      "Batang tanpa batchim, vokalnya melebur: 가다 → 가요, 오다 → 와요, 마시다 → 마셔요, 배우다 → 배워요, 보내다 → 보내요",
      "Dipakai untuk masa kini, kebiasaan, dan rencana dekat. Kalimat tanya sama, intonasi naik.",
    ],
    examples: [
      ["저는 매일 아침 커피를 {마셔요}.", "Saya minum kopi setiap pagi."],
      ["선배는 마케팅팀에서 {일해요}.", "Senior saya bekerja di tim marketing."],
      ["팬들이 공연장 앞에서 {기다려요}.", "Para fans menunggu di depan venue konser."],
      ["주말에 뭐 {해요}? — 친구를 {만나요}.", "Akhir pekan ngapain? — Ketemu teman."],
      ["내일 서울에 {와요}?", "Besok datang ke Seoul?"],
    ],
    compare: [
      ["-(스)ㅂ니다/-(스)ㅂ니까?", "Sama-sama sopan, tetapi -ㅂ니다 lebih formal dan kaku (presentasi, berita, wawancara). -아요/어요 untuk percakapan sopan sehari-hari, termasuk dengan rekan kerja."],
      ["-았/었어요", "Lampau dibangun dari aturan yang sama: 가요 → 갔어요, 먹어요 → 먹었어요, 해요 → 했어요."],
    ],
    mistakes: [
      ["저는 김치를 먹아요.", "저는 김치를 먹어요.", "Vokal 먹 adalah ㅓ (bukan ㅏ/ㅗ), jadi pakai 어요."],
      ["내일 친구를 만나아요.", "내일 친구를 만나요.", "Batang berakhiran ㅏ tanpa batchim langsung melebur: 만나 + 아요 → 만나요."],
    ],
    topik: "Dasar semua soal TOPIK I. Di TOPIK II, -아요/어요 muncul di dialog listening dan teks pesan, tetapi esai menulis 53–54 wajib memakai gaya -다, bukan -아요.",
    drills: [
      ["저는 서울에 ___. (살다)", "살아요", ["살어요", "사아요", "살요"], "Vokal 살 adalah ㅏ, jadi + 아요 → 살아요."],
      ["동생이 책을 ___. (읽다)", "읽어요", ["읽아요", "읽요", "읽해요"], "Vokal 읽 adalah ㅣ, jadi + 어요 → 읽어요."],
      ["저는 주스를 ___. (마시다)", "마셔요", ["마서요", "마시아요", "마시요"], "ㅣ + 어 melebur jadi ㅕ: 마셔요."],
      ["매일 한국어를 ___. (공부하다)", "공부해요", ["공부하아요", "공부하어요", "공부했요"], "Semua kata 하다 menjadi 해요."],
    ],
  },

  "1:입니다/입니까?": {
    form: [
      "Kata benda + 입니다, sama untuk yang berbatchim maupun tidak: 학생입니다, 가수입니다",
      "Kalimat tanya: + 입니까?: 회사원입니까?",
      "Lampau: batchim + 이었습니다 (학생이었습니다), tanpa batchim + 였습니다 (가수였습니다)",
      "Negatif formal: 이/가 아닙니다",
    ],
    examples: [
      ["저는 인도네시아에서 온 리나{입니다}.", "Saya Rina dari Indonesia."],
      ["오늘 발표를 맡은 마케팅팀 김지수{입니다}.", "Saya Kim Jisu dari tim marketing, yang bertugas presentasi hari ini."],
      ["여기가 회의실{입니까}?", "Apakah ini ruang rapat?"],
      ["다음 곡은 저희 데뷔곡{입니다}.", "Lagu berikutnya adalah lagu debut kami."],
      ["어제는 공휴일{이었습니다}.", "Kemarin hari libur nasional."],
    ],
    compare: [
      ["이에요/예요", "Artinya sama. 이에요/예요 untuk percakapan sopan sehari-hari; 입니다 untuk situasi resmi seperti wawancara kerja, presentasi, dan pengumuman."],
      ["-(스)ㅂ니다/-(스)ㅂ니까?", "Akhiran formal yang sama untuk kata kerja dan kata sifat: 갑니다, 먹습니다."],
    ],
    mistakes: [
      ["저는 학생입니다까?", "저는 학생입니까?", "Bentuk tanya mengganti 다 dengan 까: 입니다 → 입니까."],
      ["(wawancara kerja) 저는 리나예요. 잘 부탁해요.", "저는 리나입니다. 잘 부탁드립니다.", "Di wawancara kerja, pakai bentuk formal -ㅂ니다 secara konsisten dari awal sampai akhir."],
    ],
    topik: "Listening TOPIK I: pengumuman dan perkenalan resmi. Sangat penting untuk wawancara kerja di agensi, yang biasanya memakai bahasa Korea formal.",
    drills: [
      ["저는 디자이너___.", "입니다", ["입니까", "이입니다", "예입니다"], "Pernyataan formal: kata benda + 입니다."],
      ["실례지만, 여기가 3층___?", "입니까", ["입니다", "입니까요", "이에요까"], "Pertanyaan formal memakai 입니까?"],
      ["작년에는 학생___.", "이었습니다", ["였습니다", "입니다", "이였습니다"], "Lampau + kata benda berbatchim (학생) → 이었습니다. '이였습니다' salah ejaan."],
    ],
  },

  "1:은/는": {
    form: [
      "Kata benda berbatchim + 은: 선생님은, 책은",
      "Kata benda tanpa batchim + 는: 저는, 친구는",
      "Menandai topik (hal yang sedang dibicarakan): 저는 리나예요.",
      "Menandai kontras: 커피는 좋아해요. 차는 안 좋아해요.",
      "Bisa menempel setelah partikel lain: 에는, 에서는, 한테는",
    ],
    examples: [
      ["{저는} 인도네시아 사람이에요.", "Saya orang Indonesia."],
      ["{우리 회사는} 강남에 있어요.", "Kantor kami ada di Gangnam."],
      ["노래{는} 잘해요. 그런데 춤{은} 못 춰요.", "Kalau nyanyi dia jago. Tapi kalau menari dia tidak bisa."],
      ["주말{에는} 쉬어요.", "Kalau akhir pekan saya istirahat."],
      ["이 그룹 이름{은} 뭐예요?", "Nama grup ini apa?"],
    ],
    compare: [
      ["이/가", "이/가 menandai subjek atau informasi baru (누가 왔어요? — 민수가 왔어요). 은/는 menandai topik yang sudah diketahui atau kontras."],
    ],
    mistakes: [
      ["누가 리더예요? — 민호는 리더예요.", "누가 리더예요? — 민호가 리더예요.", "Jawaban untuk pertanyaan 누가 adalah informasi baru, jadi pakai 이/가."],
      ["선생님는 친절해요.", "선생님은 친절해요.", "선생님 berakhiran batchim ㅁ, jadi 은."],
    ],
    topik: "TOPIK I–II: soal memilih partikel dan bacaan yang menekankan kontras. Perbedaan 은/는 dan 이/가 sering menjadi jebakan.",
    drills: [
      ["제 동생___ 대학생이에요.", "은", ["는", "을", "이에"], "동생 berakhiran batchim ㅇ → 은."],
      ["저___ 자카르타에 살아요.", "는", ["은", "를", "이"], "저 tanpa batchim → 는. (저 + 이 tidak ada; subjeknya 제가.)"],
      ["고기는 안 먹어요. 생선___ 먹어요.", "은", ["는", "이가", "을는"], "Kontras dengan 고기는; 생선 berbatchim → 은."],
    ],
  },

  "1:이/가": {
    form: [
      "Kata benda berbatchim + 이: 동생이, 책이",
      "Kata benda tanpa batchim + 가: 친구가, 가수가",
      "Bentuk khusus: 저 + 가 → 제가, 나 + 가 → 내가, 누구 + 가 → 누가",
      "Dipakai untuk subjek yang baru disebut, bersama 있다/없다, dan sebelum kata sifat yang menggambarkan sesuatu",
    ],
    examples: [
      ["{비가} 와요.", "Hujan turun."],
      ["{누가} 이 노래를 불렀어요?", "Siapa yang menyanyikan lagu ini?"],
      ["{제가} 회의 자료를 준비했어요.", "Saya yang menyiapkan bahan rapat."],
      ["오늘은 {사람이} 많아요.", "Hari ini orangnya banyak."],
      ["{무대가} 정말 멋있어요.", "Panggungnya keren sekali."],
    ],
    compare: [
      ["은/는", "은/는 untuk topik atau kontras; 이/가 untuk subjek yang baru disebut atau yang ditekankan."],
      ["이/가 아니에요", "Dalam 'bukan', 이/가 menempel pada kata benda: 학생이 아니에요."],
    ],
    mistakes: [
      ["저가 리더예요.", "제가 리더예요.", "저 + 가 berubah menjadi 제가."],
      ["시간가 없어요.", "시간이 없어요.", "시간 berakhiran batchim ㄴ, jadi 이."],
    ],
    topik: "Muncul di soal partikel TOPIK I dan dialog listening (누가 …?). Bentuk 제가/내가/누가 wajib hafal.",
    drills: [
      ["___ 매니저예요. (저)", "제가", ["저가", "저이", "나가"], "저 + 가 → 제가."],
      ["교실에 학생___ 많아요.", "이", ["가", "을", "는이"], "학생 berbatchim → 이."],
      ["___ 왔어요? (누구)", "누가", ["누구가", "누구이", "누구를"], "누구 + 가 → 누가."],
    ],
  },

  "1:을/를": {
    form: [
      "Kata benda berbatchim + 을: 밥을, 책을",
      "Kata benda tanpa batchim + 를: 커피를, 노래를",
      "Menandai objek langsung dari kata kerja seperti 먹다, 보다, 좋아하다, 만나다, 타다",
      "Dalam percakapan sering dilesapkan: 커피 마셔요?",
    ],
    examples: [
      ["아침에 {빵을} 먹어요.", "Pagi hari saya makan roti."],
      ["어제 {친구를} 만났어요.", "Kemarin saya bertemu teman."],
      ["저는 {케이팝을} 좋아해요.", "Saya suka K-pop."],
      ["팀장님이 {이메일을} 보냈어요.", "Manajer tim mengirim email."],
      ["주말에 {뮤직비디오를} 봤어요.", "Akhir pekan saya menonton music video."],
    ],
    compare: [
      ["이/가", "이/가 menandai pelaku (subjek), 을/를 menandai yang dikenai tindakan (objek): 친구가 저를 불렀어요."],
      ["에게/한테", "Penerima berupa orang memakai 에게/한테, bukan 을/를: 친구한테 전화했어요."],
    ],
    mistakes: [
      ["친구를 전화했어요.", "친구한테 전화했어요.", "전화하다 menerima orang dengan 한테/에게 (menelepon ke teman)."],
      ["커피을 마셔요.", "커피를 마셔요.", "커피 tanpa batchim → 를."],
    ],
    topik: "Soal partikel TOPIK I. Perhatikan kata kerja yang dalam bahasa Indonesia memakai 'dengan/ke', tetapi dalam bahasa Korea memakai 을/를: 친구를 만나다, 버스를 타다.",
    drills: [
      ["저는 매일 신문___ 읽어요.", "을", ["를", "이", "에"], "신문 berbatchim → 을."],
      ["동생이 우유___ 마셔요.", "를", ["을", "가", "에서"], "우유 tanpa batchim → 를."],
      ["지하철___ 타요.", "을", ["를", "가", "이"], "Objek dari 타다; 지하철 berbatchim → 을."],
    ],
  },

  "1:이/가 아니에요": {
    form: [
      "Kata benda berbatchim + 이 아니에요: 학생이 아니에요",
      "Kata benda tanpa batchim + 가 아니에요: 가수가 아니에요",
      "Formal: 이/가 아닙니다; lampau: 이/가 아니었어요",
      "Hanya untuk kata benda. Kata kerja dan kata sifat memakai 안 atau -지 않다.",
    ],
    examples: [
      ["저는 {가수가 아니에요}. 연습생이에요.", "Saya bukan penyanyi. Saya trainee."],
      ["이건 제 {가방이 아니에요}.", "Ini bukan tas saya."],
      ["오늘은 {월요일이 아니에요}.", "Hari ini bukan hari Senin."],
      ["저는 {매니저가 아닙니다}. 스타일리스트입니다.", "Saya bukan manajer. Saya stylist."],
      ["그건 {사실이 아니었어요}.", "Itu ternyata tidak benar."],
    ],
    compare: [
      ["안 / -지 않다", "Untuk kata kerja dan kata sifat: 안 가요, 크지 않아요. 아니에요 hanya untuk kata benda."],
      ["이에요/예요", "Ini bentuk positifnya."],
    ],
    mistakes: [
      ["저는 학생 안이에요.", "저는 학생이 아니에요.", "Untuk kata benda pakai 이/가 아니에요, bukan 안."],
      ["저는 가수가 아니예요.", "저는 가수가 아니에요.", "Ejaan yang benar 아니에요, bukan 아니예요."],
    ],
    topik: "Soal membaca TOPIK I (pilih kalimat yang benar) dan listening (jawaban 'bukan'). Ejaan 아니에요 sering muncul di menulis 51.",
    drills: [
      ["저는 한국 사람___.", "이 아니에요", ["가 아니에요", "이 아니예요", "이 안이에요"], "사람 berbatchim → 이 아니에요."],
      ["이건 제 우산___.", "이 아니에요", ["가 아니에요", "이 아니예요", "을 아니에요"], "우산 berbatchim → 이 아니에요."],
      ["그 사람은 의사___.", "가 아니에요", ["이 아니에요", "가 아니예요", "가 안이에요"], "의사 tanpa batchim → 가 아니에요."],
    ],
  },

  "1:에 (tempat)": {
    form: [
      "Kata tempat + 에, sama untuk yang berbatchim maupun tidak: 학교에, 집에",
      "Dengan kata kerja gerak (가다, 오다, 다니다): menunjukkan tujuan, 'ke'",
      "Dengan 있다/없다 dan 살다: menunjukkan keberadaan, 'di'",
      "Tujuan berupa orang memakai 에게/한테, bukan 에",
    ],
    examples: [
      ["내일 {회사에} 일찍 가요.", "Besok saya berangkat ke kantor lebih pagi."],
      ["화장실은 {2층에} 있어요.", "Toiletnya ada di lantai 2."],
      ["다음 달에 {한국에} 와요?", "Bulan depan datang ke Korea?"],
      ["소속사 {사무실에} 매니저가 없어요.", "Di kantor agensi tidak ada manajer."],
      ["저는 {서울에} 살아요.", "Saya tinggal di Seoul."],
    ],
    compare: [
      ["에서", "에서 untuk tempat terjadinya aktivitas (카페에서 공부해요). 에 untuk tujuan atau keberadaan (카페에 가요, 카페에 있어요)."],
      ["에게/한테", "Penerima berupa orang memakai 에게/한테: 친구한테 선물을 줬어요, bukan 친구에."],
    ],
    mistakes: [
      ["카페에 공부해요.", "카페에서 공부해요.", "공부하다 adalah aktivitas, jadi tempatnya memakai 에서."],
      ["학교에서 가요. (maksud: pergi ke sekolah)", "학교에 가요.", "Tujuan dengan 가다 memakai 에. 학교에서 가요 berarti 'berangkat dari sekolah'."],
    ],
    topik: "Pasangan 에 vs 에서 adalah salah satu soal partikel yang paling sering keluar di TOPIK I.",
    drills: [
      ["주말에 백화점___ 가요.", "에", ["에서", "에게", "이"], "Tujuan dengan 가다 → 에."],
      ["제 방___ 컴퓨터가 있어요.", "에", ["에서", "을", "에게"], "Keberadaan dengan 있다 → 에."],
      ["언니는 지금 미국___ 있어요.", "에", ["에서", "으로서", "를"], "있다 (berada) memakai 에."],
    ],
  },

  "1:에 (waktu)": {
    form: [
      "Kata waktu + 에: 세 시에, 월요일에, 주말에, 2027년에",
      "Tidak dipakai dengan 오늘, 내일, 어제, 지금, 매일, 언제",
      "Bisa digabung dengan 는 untuk kontras: 주말에는 쉬어요",
    ],
    examples: [
      ["{아침 일곱 시에} 일어나요.", "Saya bangun jam tujuh pagi."],
      ["{금요일에} 회식이 있어요.", "Hari Jumat ada makan malam bersama kantor."],
      ["이 그룹은 {10월에} 컴백해요.", "Grup ini comeback bulan Oktober."],
      ["{점심시간에} 같이 커피 마셔요.", "Saat jam makan siang, ayo minum kopi bareng."],
      ["{2027년에} 토픽 시험을 볼 거예요.", "Tahun 2027 saya akan ikut ujian TOPIK."],
    ],
    compare: [
      ["부터 ~ 까지", "에 menunjuk satu titik waktu; 부터 ~ 까지 menunjuk rentang (아홉 시부터 여섯 시까지)."],
      ["에 (tempat)", "Partikelnya sama, tetapi dengan kata tempat artinya 'di' atau 'ke'."],
    ],
    mistakes: [
      ["내일에 만나요.", "내일 만나요.", "오늘, 내일, 어제, dan 지금 tidak memakai 에."],
      ["매일에 운동해요.", "매일 운동해요.", "매일 (setiap hari) juga tidak memakai 에."],
    ],
    topik: "Muncul di soal partikel dan soal listening tentang jadwal: janji, jam buka, tanggal acara.",
    drills: [
      ["저는 밤 열한 시___ 자요.", "에", ["에서", "을", "이"], "Jam → 에."],
      ["___ 친구를 만나요. (토요일)", "토요일에", ["토요일에서", "토요일을", "토요일이"], "Nama hari → 에."],
      ["___ 뭐 해요? (내일)", "내일", ["내일에", "내일에서", "내일을"], "내일 tidak memakai partikel 에."],
    ],
  },

  "1:에서": {
    form: [
      "Kata tempat + 에서, sama untuk yang berbatchim maupun tidak: 회사에서, 카페에서",
      "Menandai tempat terjadinya aktivitas: 공부하다, 일하다, 먹다, 만나다",
      "Juga berarti 'dari' untuk asal tempat: 인도네시아에서 왔어요",
    ],
    examples: [
      ["{도서관에서} 책을 읽어요.", "Saya membaca buku di perpustakaan."],
      ["저는 {엔터테인먼트 회사에서} 일하고 싶어요.", "Saya ingin bekerja di perusahaan entertainment."],
      ["{인도네시아에서} 왔어요.", "Saya datang dari Indonesia."],
      ["{연습실에서} 춤 연습을 해요.", "Saya berlatih menari di ruang latihan."],
      ["어제 {홍대에서} 친구를 만났어요.", "Kemarin saya bertemu teman di Hongdae."],
    ],
    compare: [
      ["에 (tempat)", "에 untuk tujuan atau keberadaan (회사에 가요, 회사에 있어요); 에서 untuk aktivitas (회사에서 일해요)."],
      ["에서 ~ 까지", "Untuk rentang tempat 'dari … sampai': 집에서 회사까지."],
    ],
    mistakes: [
      ["집에 숙제해요.", "집에서 숙제해요.", "Mengerjakan PR adalah aktivitas → 에서."],
      ["회사에서 있어요.", "회사에 있어요.", "있다 (berada) memakai 에, bukan 에서."],
    ],
    topik: "Pasangan 에 vs 에서 sangat sering di soal partikel TOPIK I. 에서 yang berarti 'dari' juga muncul saat perkenalan (어디에서 왔어요?).",
    drills: [
      ["저는 은행___ 일해요.", "에서", ["에", "을", "으로서"], "일하다 adalah aktivitas → 에서."],
      ["어느 나라___ 왔어요?", "에서", ["에", "를", "이"], "Asal tempat ('dari') → 에서."],
      ["공원___ 산책해요.", "에서", ["에", "이", "를서"], "Berjalan-jalan adalah aktivitas → 에서."],
    ],
  },

  "1:있다/없다": {
    form: [
      "Benda + 이/가 있어요/없어요: 시간이 있어요, 돈이 없어요",
      "Arti 'ada' (keberadaan): 책상 위에 책이 있어요",
      "Arti 'punya': 저는 동생이 있어요",
      "Formal: 있습니다/없습니다; lampau: 있었어요/없었어요",
      "Kata turunan: 재미있다, 맛있다, 멋있다 / 재미없다, 맛없다",
    ],
    examples: [
      ["오늘 {시간이 있어요}?", "Hari ini ada waktu?"],
      ["저는 {형이 두 명 있어요}.", "Saya punya dua kakak laki-laki."],
      ["회의실에 {아무도 없어요}.", "Di ruang rapat tidak ada siapa-siapa."],
      ["이 앨범에 {신곡이 있어요}.", "Di album ini ada lagu baru."],
      ["어제는 {약속이 없었어요}.", "Kemarin saya tidak ada janji."],
    ],
    compare: [
      ["이에요/예요", "이에요 = 'adalah' (identitas); 있어요 = 'ada/punya' (keberadaan atau kepemilikan)."],
      ["에 (tempat)", "Lokasi keberadaan memakai 에: 방에 있어요."],
    ],
    mistakes: [
      ["저는 동생을 있어요.", "저는 동생이 있어요.", "Yang dimiliki memakai 이/가, bukan 을/를."],
      ["방에서 고양이가 있어요.", "방에 고양이가 있어요.", "있다 memakai 에 untuk tempat."],
    ],
    topik: "Muncul di soal membaca TOPIK I tentang letak benda dan di listening. Kata 재미있다 dan 맛있다 sangat sering.",
    drills: [
      ["저는 오늘 약속___ 있어요.", "이", ["을", "에", "가"], "약속 berbatchim → 이 있어요."],
      ["냉장고 안에 우유가 ___.", "없어요", ["없이요", "안 있어요", "아니에요"], "Negatif dari 있다 adalah 없다, bukan 안 있다."],
      ["작년에는 차가 ___. (있다)", "있었어요", ["있았어요", "있어었어요", "있엇어요"], "있 bervokal ㅣ → 었어요: 있었어요."],
    ],
  },

  "1:-았/었어요": {
    form: [
      "Vokal terakhir batang ㅏ/ㅗ → -았어요: 가다 → 갔어요, 좋다 → 좋았어요",
      "Vokal lain → -었어요: 먹다 → 먹었어요, 읽다 → 읽었어요",
      "Semua kata 하다 → 했어요",
      "Peleburan: 오다 → 왔어요, 마시다 → 마셨어요, 배우다 → 배웠어요, 보내다 → 보냈어요",
      "Kata benda: 이었어요/였어요 (학생이었어요, 가수였어요)",
    ],
    examples: [
      ["어제 친구랑 떡볶이를 {먹었어요}.", "Kemarin saya makan tteokbokki dengan teman."],
      ["지난주에 신곡이 {나왔어요}.", "Minggu lalu lagu barunya dirilis."],
      ["보고서를 다 {끝냈어요}.", "Saya sudah menyelesaikan laporannya."],
      ["작년에 한국어를 처음 {배웠어요}.", "Tahun lalu saya pertama kali belajar bahasa Korea."],
      ["주말에 뭐 {했어요}?", "Akhir pekan ngapain?"],
    ],
    compare: [
      ["-아요/어요", "Masa kini. Lampau dibentuk dengan aturan vokal yang sama."],
      ["-(으)ㄹ 거예요", "Masa depan atau rencana."],
    ],
    mistakes: [
      ["어제 영화를 봐요.", "어제 영화를 봤어요.", "Ada keterangan lampau (어제), jadi kata kerjanya juga harus lampau. Bahasa Indonesia tidak mengubah kata kerja, jadi ini sering terlupa."],
      ["어제 친구를 만나었어요.", "어제 친구를 만났어요.", "만나 + 았어요 melebur menjadi 만났어요."],
    ],
    topik: "Hampir semua dialog dan bacaan TOPIK I bercerita tentang kejadian lampau. Ejaan ㅆ (갔어요, 했어요) juga dinilai di menulis 51.",
    drills: [
      ["어제 집에서 영화를 ___. (보다)", "봤어요", ["봐었어요", "보았요", "봣어요"], "보 + 았어요 → 봤어요."],
      ["지난주에 한국어 책을 ___. (읽다)", "읽었어요", ["읽았어요", "일었어요", "읽엇어요"], "읽 bervokal ㅣ → 었어요."],
      ["아까 점심에 김밥을 ___. (먹다)", "먹었어요", ["먹았어요", "먹어요", "먹을 거예요"], "아까 (tadi) menunjukkan lampau → 먹었어요."],
    ],
  },

  "1:-(으)ㄹ 거예요": {
    form: [
      "Batang berbatchim + -을 거예요: 먹다 → 먹을 거예요",
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 거예요: 가다 → 갈 거예요, 만들다 → 만들 거예요",
      "Menyatakan rencana (subjek saya/kamu) atau dugaan (orang ketiga, cuaca, keadaan)",
      "Formal: -(으)ㄹ 겁니다 / -(으)ㄹ 것입니다",
    ],
    examples: [
      ["내년에 한국에서 {일할 거예요}.", "Tahun depan saya akan bekerja di Korea."],
      ["저녁에 삼겹살을 {먹을 거예요}.", "Malam ini saya akan makan samgyeopsal."],
      ["내일은 비가 {올 거예요}.", "Besok sepertinya akan hujan."],
      ["새 앨범은 다음 달에 {나올 거예요}.", "Album barunya akan rilis bulan depan."],
      ["주말에 쿠키를 {만들 거예요}.", "Akhir pekan saya akan membuat kue kering."],
    ],
    compare: [
      ["-겠-", "-겠- juga 'akan', tetapi lebih formal atau lebih kuat sebagai niat (열심히 하겠습니다) dan dugaan langsung (맛있겠어요)."],
      ["-(으)ㄹ게요", "Janji atau niat yang ditujukan ke lawan bicara: 제가 연락할게요."],
    ],
    mistakes: [
      ["내일 친구를 만나을 거예요.", "내일 친구를 만날 거예요.", "Batang tanpa batchim langsung + ㄹ: 만날."],
      ["주말에 케이크를 만들을 거예요.", "주말에 케이크를 만들 거예요.", "Batang berbatchim ㄹ tidak menambah 을."],
    ],
    topik: "Listening dan membaca TOPIK I: rencana dan jadwal. Di TOPIK II, -(으)ㄹ 것이다 dipakai di esai untuk menyatakan dugaan.",
    drills: [
      ["내일 도서관에 ___. (가다)", "갈 거예요", ["가을 거예요", "가 거예요", "갈 거에요"], "Tanpa batchim + ㄹ 거예요. Ejaan yang benar 거예요, bukan 거에요."],
      ["오늘 저녁에 비빔밥을 ___. (먹다)", "먹을 거예요", ["먹ㄹ 거예요", "먹을 거에요", "먹울 거예요"], "Berbatchim + 을 거예요."],
      ["다음 주에 친구와 같이 김치를 ___. (만들다)", "만들 거예요", ["만들을 거예요", "만드을 거예요", "만들 거에요"], "Batchim ㄹ langsung + 거예요."],
    ],
  },

  "1:-(스)ㅂ니다/-(스)ㅂ니까?": {
    form: [
      "Batang berbatchim + -습니다: 먹다 → 먹습니다, 있다 → 있습니다",
      "Batang tanpa batchim + -ㅂ니다: 가다 → 갑니다, 하다 → 합니다",
      "Batchim ㄹ hilang, lalu + -ㅂ니다: 살다 → 삽니다, 만들다 → 만듭니다",
      "Tanya: -습니까? / -ㅂ니까?; lampau: -았/었습니다 (갔습니다, 먹었습니다)",
    ],
    examples: [
      ["저는 자카르타에서 {왔습니다}.", "Saya datang dari Jakarta."],
      ["회의는 세 시에 {시작합니다}.", "Rapat dimulai jam tiga."],
      ["질문이 {있습니까}?", "Ada pertanyaan?"],
      ["팬 여러분, 정말 {감사합니다}.", "Para fans sekalian, terima kasih banyak."],
      ["어디에 {삽니까}?", "Anda tinggal di mana?"],
    ],
    compare: [
      ["-아요/어요", "Bentuk sopan sehari-hari. -ㅂ니다 lebih formal: berita, presentasi, pengumuman, wawancara."],
      ["입니다/입니까?", "Bentuk formal untuk kata benda."],
    ],
    mistakes: [
      ["저는 서울에 살습니다.", "저는 서울에 삽니다.", "Batchim ㄹ hilang sebelum -ㅂ니다."],
      ["잘 먹었니다.", "잘 먹었습니다.", "Setelah -았/었- selalu -습니다, karena ada batchim ㅆ."],
    ],
    topik: "Pengumuman dan berita di listening TOPIK memakai -ㅂ니다. Wajib untuk wawancara kerja dan presentasi di kantor.",
    drills: [
      ["저는 매일 운동___. (하다)", "합니다", ["하습니다", "합습니다", "해습니다"], "Tanpa batchim + ㅂ니다: 합니다."],
      ["한국 음식을 자주 ___. (먹다)", "먹습니다", ["먹ㅂ니다", "멉니다", "먹니다"], "Berbatchim → -습니다."],
      ["어디에 ___? (살다)", "삽니까", ["살습니까", "사습니까", "살ㅂ니까"], "Batchim ㄹ hilang: 삽니까."],
    ],
  },

  "1:-고 싶다": {
    form: [
      "Batang kata kerja + -고 싶다, tanpa peduli batchim: 가고 싶어요, 먹고 싶어요",
      "Lampau: -고 싶었어요; formal: -고 싶습니다",
      "Untuk orang ketiga: -고 싶어 하다 (동생이 가고 싶어 해요)",
      "Objek boleh memakai 을/를 atau 이/가: 물을/물이 마시고 싶어요",
    ],
    examples: [
      ["떡볶이를 {먹고 싶어요}.", "Saya ingin makan tteokbokki."],
      ["언젠가 이 그룹의 콘서트에 {가고 싶어요}.", "Suatu hari saya ingin pergi ke konser grup ini."],
      ["저는 해외 마케팅 일을 {하고 싶습니다}.", "Saya ingin mengerjakan marketing global."],
      ["어렸을 때 가수가 {되고 싶었어요}.", "Waktu kecil saya ingin menjadi penyanyi."],
      ["동생은 한국에 {가고 싶어 해요}.", "Adik saya ingin pergi ke Korea."],
    ],
    compare: [
      ["-(으)려고 하다", "Niat atau rencana yang lebih konkret, bukan sekadar keinginan."],
      ["-(으)ㄹ래요", "Keinginan atau pilihan saat itu, santai tapi sopan: 저는 커피 마실래요."],
    ],
    mistakes: [
      ["제 친구는 한국에 가고 싶어요.", "제 친구는 한국에 가고 싶어 해요.", "Untuk keinginan orang ketiga pakai -고 싶어 하다 (ditulis terpisah)."],
      ["저는 한국어를 잘하고 싶다요.", "저는 한국어를 잘하고 싶어요.", "싶다 dikonjugasi seperti kata sifat biasa: 싶어요, 싶습니다."],
    ],
    topik: "Soal membaca TOPIK I tentang harapan dan rencana, juga menulis 51–52. Penting untuk menjawab pertanyaan wawancara seperti 'Kenapa ingin bekerja di perusahaan kami?'.",
    drills: [
      ["시원한 물을 ___. (마시다)", "마시고 싶어요", ["마셔고 싶어요", "마시고 싶아요", "마시고 싶다요"], "Batang + 고 싶어요."],
      ["동생은 고양이를 ___. (키우다)", "키우고 싶어 해요", ["키우고 싶어요 해요", "키워고 싶어 해요", "키우고 싶 해요"], "Orang ketiga → -고 싶어 해요 (ditulis terpisah)."],
      ["저는 나중에 한국 회사에서 ___. (일하다)", "일하고 싶어요", ["일해고 싶어요", "일하고 싶아요", "일하고 싶다요"], "Batang + 고 싶어요."],
    ],
  },

  "1:안 / -지 않다": {
    form: [
      "안 + kata kerja/sifat: 안 가요, 안 바빠요",
      "Batang + -지 않다: 가지 않아요, 바쁘지 않아요 (lebih formal, sering di tulisan)",
      "Kata benda + 하다: 공부 안 해요 (안 diletakkan sebelum 하다)",
      "Kata benda memakai 이/가 아니에요, bukan 안",
    ],
    examples: [
      ["오늘은 {안 바빠요}.", "Hari ini tidak sibuk."],
      ["주말에는 회사에 {가지 않아요}.", "Akhir pekan saya tidak ke kantor."],
      ["이 노래는 {어렵지 않아요}.", "Lagu ini tidak sulit."],
      ["요즘 운동을 {안 해요}.", "Akhir-akhir ini saya tidak berolahraga."],
      ["그 영화는 별로 {재미있지 않았어요}.", "Film itu tidak begitu seru."],
    ],
    compare: [
      ["못 / -지 못하다", "안 = tidak (pilihan atau fakta); 못 = tidak bisa (karena kemampuan atau keadaan)."],
      ["이/가 아니에요", "Negasi untuk kata benda."],
    ],
    mistakes: [
      ["저는 안 공부해요.", "저는 공부 안 해요.", "Untuk kata benda + 하다, 안 diletakkan sebelum 하다."],
      ["이 김치는 맵지 안아요.", "이 김치는 맵지 않아요.", "Ejaan yang benar 않아요 (dari 않다), bukan 안아요."],
    ],
    topik: "Listening TOPIK I sering menanyakan apakah seseorang melakukan sesuatu, jadi perhatikan 안 dan 못. Di esai TOPIK II, -지 않다 lebih disukai daripada 안.",
    drills: [
      ["저는 커피를 ___. 차를 마셔요. (마시다)", "안 마셔요", ["안 마셔지 않아요", "마시 안 해요", "안이 마셔요"], "안 + kata kerja."],
      ["요즘 운동을 ___. (운동하다, tidak)", "안 해요", ["안이에요", "아니에요", "하지 안아요"], "Benda + 하다 → (운동을) 안 해요."],
      ["이 김치는 ___. (맵다, tidak)", "맵지 않아요", ["맵지 안아요", "맵 안 해요", "맵지 않어요"], "Batang + 지 않아요."],
    ],
  },

  "1:못 / -지 못하다": {
    form: [
      "못 + kata kerja: 못 가요, 못 먹어요",
      "Batang + -지 못하다: 가지 못해요 (lebih formal)",
      "Kata benda + 하다 (terhalang keadaan): 운동을 못 해요 (못 sebelum 하다); arti 'tidak punya kemampuan' ditulis rapat: 수영을 못해요, 운전을 못해요",
      "Pengucapan: 못 해요 [모태요], 못 먹어요 [몬머거요]",
      "Pada umumnya hanya untuk kata kerja, tidak untuk kata sifat",
    ],
    examples: [
      ["저는 매운 음식을 {못 먹어요}.", "Saya tidak bisa makan makanan pedas."],
      ["어제 너무 바빠서 {못 잤어요}.", "Kemarin terlalu sibuk sampai tidak bisa tidur."],
      ["죄송하지만 그날은 회의에 {참석하지 못합니다}.", "Mohon maaf, hari itu saya tidak bisa menghadiri rapat."],
      ["표가 없어서 콘서트를 {못 봤어요}.", "Karena tidak ada tiket, saya tidak bisa menonton konsernya."],
      ["저는 운전을 {못해요}.", "Saya tidak bisa menyetir."],
    ],
    compare: [
      ["안 / -지 않다", "안 = memilih untuk tidak melakukan; 못 = ingin, tetapi tidak bisa."],
      ["-(으)ㄹ 수 있다/없다", "-(으)ㄹ 수 없다 juga 'tidak bisa', lebih menekankan kemampuan atau kemungkinan: 지금은 갈 수 없어요."],
    ],
    mistakes: [
      ["저는 못 운동해요.", "저는 운동을 못 해요.", "Untuk kata benda + 하다, 못 diletakkan sebelum 하다 (untuk ketidakmampuan seperti 수영 못해요 ditulis rapat)."],
      ["오늘은 못 바빠요.", "오늘은 안 바빠요.", "못 tidak dipakai dengan kata sifat. Untuk 'tidak sibuk' pakai 안."],
    ],
    topik: "Listening TOPIK I: alasan tidak bisa datang atau membeli sesuatu. Membedakan 안 dan 못 sering menentukan jawaban.",
    drills: [
      ["오늘은 시간이 없어서 운동을 ___. (운동하다, tidak bisa)", "못 해요", ["안 못 해요", "못 운동해요", "모 해요"], "Terhalang keadaan + benda-하다 → (운동을) 못 해요."],
      ["감기 때문에 어제 학교에 ___. (가다, tidak bisa)", "못 갔어요", ["못 갔었요", "못 가었어요", "안 못 갔어요"], "못 + lampau 갔어요."],
      ["저는 한자를 하나도 ___. (읽다, tidak bisa)", "못 읽어요", ["읽 못 해요", "못 읽아요", "못이 읽어요"], "못 + 읽어요."],
    ],
  },

  "1:-고": {
    form: [
      "Batang + -고, tanpa peduli batchim: 먹고, 가고, 크고",
      "Menyambung dua kegiatan atau keadaan yang setara: 'dan'",
      "Urutan kegiatan: 'lalu' (밥을 먹고 커피를 마셔요)",
      "Untuk urutan, lampau cukup di kata kerja terakhir: 밥을 먹고 커피를 마셨어요",
      "Kata benda: -(이)고 (학생이고, 가수고)",
    ],
    examples: [
      ["이 카페는 {싸고} 맛있어요.", "Kafe ini murah dan enak."],
      ["저는 일을 {끝내고} 운동하러 가요.", "Saya menyelesaikan pekerjaan lalu pergi olahraga."],
      ["언니는 {회사원이고} 저는 학생이에요.", "Kakak saya pegawai kantor dan saya pelajar."],
      ["그 가수는 노래도 {잘하고} 춤도 잘 춰요.", "Penyanyi itu jago nyanyi dan juga jago menari."],
      ["샤워를 {하고} 잤어요.", "Saya mandi lalu tidur."],
    ],
    compare: [
      ["-아서/어서 (urutan)", "-아서 untuk urutan yang saling terkait (친구를 만나서 영화를 봤어요 = menonton bersama teman itu). -고 hanya urutan biasa."],
      ["-지만", "-지만 menyambung dua hal yang berlawanan ('tetapi')."],
    ],
    mistakes: [
      ["어제 밥을 먹었고 잤어요. (maksud: lalu)", "어제 밥을 먹고 잤어요.", "Untuk urutan kegiatan, lampau cukup di kata kerja terakhir."],
      ["저는 학생고 동생은 회사원이에요.", "저는 학생이고 동생은 회사원이에요.", "Kata benda berbatchim memakai 이고."],
    ],
    topik: "Soal tata bahasa TOPIK I dan menulis 51. Di TOPIK II, -고 sering dipakai untuk menyusun kalimat panjang di esai.",
    drills: [
      ["이 방은 ___ 깨끗해요. (넓다)", "넓고", ["넓어고", "넓으고", "넓었고요"], "Batang + 고."],
      ["저는 대학생___ 언니는 디자이너예요.", "이고", ["고", "이하고", "이랑고"], "Kata benda berbatchim + 이고."],
      ["숙제를 ___ 게임을 했어요. (하다)", "하고", ["해고", "하으고", "하어고"], "Batang + 고, lampau cukup di akhir."],
    ],
  },

  "1:하고/와/과/(이)랑": {
    form: [
      "하고: untuk semua kata benda (친구하고, 동생하고), netral di percakapan",
      "와/과: tanpa batchim + 와 (친구와), berbatchim + 과 (동생과), untuk tulisan dan situasi formal",
      "(이)랑: tanpa batchim + 랑 (친구랑), berbatchim + 이랑 (동생이랑), percakapan santai",
      "Arti 'dan' (A와 B) atau 'bersama' (친구와 같이)",
    ],
    examples: [
      ["{빵하고} 우유를 샀어요.", "Saya membeli roti dan susu."],
      ["주말에 {친구랑} 노래방에 갔어요.", "Akhir pekan saya ke karaoke dengan teman."],
      ["{부모님과} 함께 살아요.", "Saya tinggal bersama orang tua."],
      ["{팀장님하고} 회의했어요.", "Saya rapat dengan manajer tim."],
      ["이 앨범에는 {타이틀곡과} 수록곡 다섯 곡이 있어요.", "Di album ini ada lagu utama dan lima lagu lainnya."],
    ],
    compare: [
      ["도", "도 = 'juga', bukan 'dan'."],
      ["-고", "-고 menyambung kata kerja atau kalimat; 하고/와/과 menyambung kata benda."],
    ],
    mistakes: [
      ["친구와랑 영화를 봤어요.", "친구랑 영화를 봤어요.", "Pilih salah satu partikel saja."],
      ["동생와 같이 가요.", "동생과 같이 가요.", "동생 berbatchim → 과."],
    ],
    topik: "Bacaan TOPIK memakai 와/과, sedangkan dialog listening memakai 하고/(이)랑. Soal partikel sering menguji 와 vs 과.",
    drills: [
      ["책___ 공책을 샀어요.", "과", ["와", "이랑과", "하고과"], "책 berbatchim → 과."],
      ["언니___ 쇼핑했어요. (santai)", "랑", ["이랑", "과", "와랑"], "언니 tanpa batchim → 랑."],
      ["사과___ 배를 주세요.", "와", ["과", "이랑", "하고랑"], "사과 tanpa batchim → 와."],
    ],
  },

  "1:도": {
    form: [
      "Kata benda + 도: 저도, 커피도",
      "Menggantikan 은/는, 이/가, 을/를 (저는 → 저도, 커피를 → 커피도)",
      "Menempel setelah partikel lain: 에도, 에서도, 한테도",
      "Dalam kalimat negatif: 아무도 (tidak seorang pun), 하나도 (sama sekali)",
    ],
    examples: [
      ["저{도} 그 드라마 봤어요.", "Saya juga sudah menonton drama itu."],
      ["오늘{도} 야근해요.", "Hari ini juga lembur."],
      ["주말{에도} 연습해요.", "Akhir pekan pun mereka berlatih."],
      ["이 가수는 노래{도} 잘하고 춤{도} 잘 춰요.", "Penyanyi ini jago nyanyi dan juga jago menari."],
      ["교실에 아무{도} 없어요.", "Di kelas tidak ada siapa pun."],
    ],
    compare: [
      ["만", "도 = juga/termasuk; 만 = hanya."],
      ["하고/와/과/(이)랑", "하고 = 'dan' (menghubungkan dua benda); 도 = 'juga' (menambahkan)."],
    ],
    mistakes: [
      ["저는도 좋아해요.", "저도 좋아해요.", "도 menggantikan 는, tidak ditumpuk."],
      ["커피를도 마셔요.", "커피도 마셔요.", "도 menggantikan 를."],
    ],
    topik: "Soal partikel TOPIK I. Di listening, 도 sering menjadi petunjuk bahwa kedua orang melakukan hal yang sama.",
    drills: [
      ["민지는 학생이에요. 저___ 학생이에요.", "도", ["는도", "가도", "을"], "'Saya juga' → 저도."],
      ["주말___ 회사에 가요.", "에도", ["도에", "을도", "는도"], "도 menempel setelah 에: 에도."],
      ["방에 아무___ 없어요.", "도", ["만", "가", "를"], "아무도 + kalimat negatif = tidak ada siapa pun."],
    ],
  },

  "1:만": {
    form: [
      "Kata benda + 만: 물만, 저만",
      "Menggantikan 이/가 dan 을/를; boleh setelah partikel lain: 집에서만, 친구한테만",
      "Arti 'hanya' atau 'saja'",
    ],
    examples: [
      ["아침에 커피{만} 마셨어요.", "Pagi tadi saya hanya minum kopi."],
      ["요즘 이 노래{만} 계속 들어요.", "Akhir-akhir ini saya terus mendengarkan lagu ini saja."],
      ["주말{에만} 운동해요.", "Saya olahraga hanya di akhir pekan."],
      ["회의에 저{만} 늦었어요.", "Hanya saya yang terlambat rapat."],
      ["한 번{만} 더 말해 주세요.", "Tolong katakan sekali lagi saja."],
    ],
    compare: [
      ["밖에 + negatif", "밖에 juga 'hanya', tetapi selalu dengan kalimat negatif dan bernuansa 'kurang dari harapan': 천 원밖에 없어요."],
      ["도", "도 = juga."],
    ],
    mistakes: [
      ["물을만 마셨어요.", "물만 마셨어요.", "만 menggantikan 을/를."],
      ["(maksud: cuma punya seribu won) 천 원만 없어요.", "천 원밖에 없어요.", "Untuk 'cuma … (kurang)' dengan kalimat negatif, pakai 밖에. 천 원만 없어요 berarti 'yang tidak ada hanya seribu won'."],
    ],
    topik: "Soal partikel TOPIK I, lalu perbedaan 만 vs 밖에 di TOPIK II.",
    drills: [
      ["저는 채소___ 먹어요. 고기는 안 먹어요.", "만", ["밖에", "를만", "만을이"], "Kalimat positif + 'hanya' → 만. 밖에 butuh kalimat negatif."],
      ["주말___ 시간이 있어요.", "에만", ["만에", "만이에", "을만"], "만 menempel setelah 에: 에만."],
      ["사진을 한 장___ 찍어 주세요.", "만", ["밖에", "을만", "만을요"], "'Satu lembar saja' → 한 장만."],
    ],
  },

  "1:의": {
    form: [
      "Benda + 의 + benda: 친구의 이름, 회사의 대표",
      "Disingkat dalam percakapan: 저의 → 제, 나의 → 내, 너의 → 네",
      "Dalam percakapan 의 sering dilesapkan: 친구 이름",
      "Sebagai partikel, 의 biasanya diucapkan [에]",
    ],
    examples: [
      ["{제} 이름은 리나예요.", "Nama saya Rina."],
      ["이건 {회사의} 규칙이에요.", "Ini peraturan perusahaan."],
      ["{그룹의} 리더가 인사했어요.", "Leader grup itu memberi salam."],
      ["{한국의} 수도는 서울이에요.", "Ibu kota Korea adalah Seoul."],
      ["{언니의} 꿈은 배우예요.", "Cita-cita kakak saya adalah menjadi aktris."],
    ],
    compare: [
      ["이/그/저 + 것", "Untuk 'milik saya' sebagai benda: 이건 제 거예요 (ini punya saya)."],
    ],
    mistakes: [
      ["제가 가방이에요. (maksud: tas saya)", "제 가방이에요.", "제가 = saya (subjek); 제 = milik saya."],
      ["선생님에 책이에요.", "선생님의 책이에요.", "Karena diucapkan [에], 의 sering salah ditulis 에. Dalam tulisan harus 의."],
    ],
    topik: "Muncul di bacaan TOPIK. Pengucapan 의 [에] dan perbedaan 제/제가 penting untuk listening dan menulis.",
    drills: [
      ["___ 취미는 독서예요. (milik saya)", "제", ["제가", "저가", "저을"], "저의 → 제."],
      ["이것은 선생님___ 책이에요.", "의", ["에", "이", "을"], "Kepemilikan → 의 (walau diucapkan [에])."],
    ],
  },

  "1:에게/한테": {
    form: [
      "Orang/hewan + 에게 (tulisan/formal) atau 한테 (percakapan): 친구에게, 친구한테",
      "Bentuk hormat: 께 (선생님께, 부모님께)",
      "Arti 'kepada' dengan 주다, 보내다, 전화하다, 말하다",
      "Benda mati, tempat, atau organisasi memakai 에: 회사에 전화했어요",
    ],
    examples: [
      ["{동생에게} 문자를 보냈어요.", "Saya mengirim pesan ke adik."],
      ["{팀장님께} 보고서를 드렸어요.", "Saya menyerahkan laporan kepada manajer tim."],
      ["팬들이 {가수에게} 편지를 썼어요.", "Para fans menulis surat untuk penyanyi itu."],
      ["{엄마한테} 전화할 거예요.", "Saya akan menelepon ibu."],
      ["{고양이한테} 밥을 줬어요.", "Saya memberi makan kucing."],
    ],
    compare: [
      ["에 (tempat)", "Untuk tempat atau organisasi: 회사에 연락했어요. Untuk orang: 친구한테 연락했어요."],
      ["께서 / -(으)시-", "께서 = subjek yang dihormati; 께 = 'kepada' dalam bentuk hormat."],
    ],
    mistakes: [
      ["친구에 편지를 보냈어요.", "친구에게 편지를 보냈어요.", "Penerima berupa orang memakai 에게/한테."],
      ["학교한테 전화했어요.", "학교에 전화했어요.", "Tempat atau organisasi memakai 에."],
    ],
    topik: "Soal partikel TOPIK I, lalu bentuk hormat 께 (… 께 드리다) di TOPIK II dan email bisnis.",
    drills: [
      ["어제 언니___ 전화했어요. (percakapan)", "한테", ["에", "을", "에서"], "Penerima orang, percakapan → 한테."],
      ["사장님___ 선물을 드렸어요. (hormat)", "께", ["에", "을", "한테서"], "'Kepada' dalam bentuk hormat → 께."],
      ["회사___ 이메일을 보냈어요.", "에", ["께서", "을", "가"], "Organisasi memakai 에."],
    ],
  },

  "1:부터 ~ 까지": {
    form: [
      "Waktu + 부터 (mulai) … 까지 (sampai)",
      "Boleh dipakai sendiri: 내일부터 (mulai besok), 다섯 시까지 (sampai jam lima)",
      "부터 juga berarti 'mulai dari' dalam urutan: 저부터 소개할게요",
    ],
    examples: [
      ["{월요일부터 금요일까지} 일해요.", "Saya bekerja dari Senin sampai Jumat."],
      ["시험은 {내일부터}예요.", "Ujiannya mulai besok."],
      ["{오전 열 시부터} 리허설이 있어요.", "Mulai jam sepuluh pagi ada gladi bersih."],
      ["보고서를 {금요일까지} 보내 주세요.", "Tolong kirim laporannya paling lambat hari Jumat."],
      ["{12월부터} 운동을 시작할 거예요.", "Mulai Desember saya akan mulai berolahraga."],
    ],
    compare: [
      ["에서 ~ 까지", "Untuk tempat: 집에서 회사까지. Untuk waktu: 부터 ~ 까지."],
      ["에 (waktu)", "에 = satu titik waktu; 부터/까지 = batas mulai dan akhir."],
    ],
    mistakes: [
      ["아홉 시에서 여섯 시까지 일해요.", "아홉 시부터 여섯 시까지 일해요.", "Titik mulai waktu memakai 부터."],
      ["언제부터 언제에 일해요?", "언제부터 언제까지 일해요?", "Pasangan 부터 adalah 까지."],
    ],
    topik: "Listening TOPIK I tentang jadwal dan jam buka; bacaan pengumuman (… 부터 … 까지).",
    drills: [
      ["수업은 아홉 시___ 열두 시까지예요.", "부터", ["까지", "에", "이"], "Titik mulai waktu → 부터."],
      ["이번 주 금요일___ 신청하세요.", "까지", ["부터에", "에서까지", "까지에"], "Batas akhir → 까지."],
    ],
  },

  "1:에서 ~ 까지": {
    form: [
      "Tempat + 에서 (dari) … 까지 (sampai)",
      "Sering dengan 걸리다 (memakan waktu), 가다, 오다",
      "까지 boleh dipakai sendiri: 역까지 걸어가요",
    ],
    examples: [
      ["{서울에서 부산까지} 기차로 세 시간쯤 걸려요.", "Dari Seoul ke Busan sekitar tiga jam naik kereta."],
      ["{공항에서 호텔까지} 택시를 탔어요.", "Dari bandara ke hotel saya naik taksi."],
      ["{여기에서 공연장까지} 멀어요?", "Dari sini ke venue konser jauh?"],
      ["{역까지} 같이 걸어가요.", "Ayo jalan kaki bareng sampai stasiun."],
      ["{집에서 학교까지} 버스로 20분 걸려요.", "Dari rumah ke sekolah 20 menit naik bus."],
    ],
    compare: [
      ["부터 ~ 까지", "Untuk rentang waktu."],
      ["에서", "에서 sendiri juga berarti 'dari': 인도네시아에서 왔어요."],
    ],
    mistakes: [
      ["집에서 회사에 30분 걸려요.", "집에서 회사까지 30분 걸려요.", "Pasangan 에서 untuk rentang adalah 까지 (sampai)."],
      ["여기에 공항까지 얼마나 걸려요?", "여기에서 공항까지 얼마나 걸려요?", "Titik awal memakai 에서."],
    ],
    topik: "Listening TOPIK I: perjalanan, transportasi, dan waktu tempuh.",
    drills: [
      ["학교___ 도서관까지 가까워요.", "에서", ["에", "부터에", "을"], "Titik awal tempat → 에서."],
      ["집에서 지하철역___ 5분 걸려요.", "까지", ["에서", "부터", "에게"], "Titik akhir → 까지."],
    ],
  },

  "1:(으)로": {
    form: [
      "Tanpa batchim atau berbatchim ㄹ + 로: 버스로, 연필로, 지하철로",
      "Berbatchim (selain ㄹ) + 으로: 손으로, 젓가락으로",
      "Arti: alat atau cara (버스로 가요), arah (오른쪽으로 가세요), bahasa (한국어로)",
    ],
    examples: [
      ["{젓가락으로} 라면을 먹어요.", "Saya makan ramyeon dengan sumpit."],
      ["{오른쪽으로} 가세요.", "Silakan ke arah kanan."],
      ["{이메일로} 자료를 보내 주세요.", "Tolong kirim datanya lewat email."],
      ["{한국어로} 자기소개를 했어요.", "Saya memperkenalkan diri dalam bahasa Korea."],
      ["{택시로} 공항에 갔어요.", "Saya ke bandara naik taksi."],
    ],
    compare: [
      ["에 (tempat)", "에 = tujuan (회사에 가요); (으)로 = arah atau cara (회사 쪽으로 가요, 버스로 가요)."],
      ["에서", "에서 = tempat aktivitas atau asal; (으)로 = alat atau arah."],
    ],
    mistakes: [
      ["버스으로 가요.", "버스로 가요.", "Tanpa batchim → 로."],
      ["지하철으로 가요.", "지하철로 가요.", "Batchim ㄹ juga memakai 로, bukan 으로."],
    ],
    topik: "Soal partikel TOPIK I (alat transportasi, arah). Di TOPIK II, (으)로 muncul dalam banyak ungkapan: (으)로 인해, (으)로서.",
    drills: [
      ["저는 학교에 자전거___ 가요.", "로", ["으로", "에", "을로"], "자전거 tanpa batchim → 로."],
      ["숟가락___ 밥을 먹어요.", "으로", ["로", "에서", "을"], "숟가락 berbatchim ㄱ → 으로."],
      ["이 문서를 영어___ 번역해 주세요.", "로", ["으로", "에", "를"], "영어 tanpa batchim → 로."],
    ],
  },

  "1:보다": {
    form: [
      "Benda pembanding + 보다: A이/가 B보다 + kata sifat",
      "Sering ditambah 더 (lebih): 어제보다 더 추워요",
      "Urutan bebas: 오늘이 어제보다 추워요 = 어제보다 오늘이 추워요",
    ],
    examples: [
      ["지하철이 {버스보다} 빨라요.", "Subway lebih cepat daripada bus."],
      ["저는 {커피보다} 차를 더 좋아해요.", "Saya lebih suka teh daripada kopi."],
      ["이번 앨범이 {지난 앨범보다} 더 좋아요.", "Album kali ini lebih bagus daripada album sebelumnya."],
      ["서울이 {자카르타보다} 추워요.", "Seoul lebih dingin daripada Jakarta."],
      ["시험이 {생각보다} 쉬웠어요.", "Ujiannya lebih mudah dari yang saya kira."],
    ],
    compare: [
      ["제일/가장", "보다 membandingkan dua hal; 제일/가장 = paling (di antara semua)."],
      ["처럼/같이", "처럼 = seperti (setara), bukan 'lebih'."],
    ],
    mistakes: [
      ["(maksud: hari ini lebih dingin) 오늘보다 어제가 추워요.", "오늘이 어제보다 추워요.", "보다 menempel pada benda yang dijadikan pembanding (yang 'kalah'). Jangan tertukar dengan susunan 'lebih … daripada'."],
      ["지하철은 버스가 빨라요.", "지하철이 버스보다 빨라요.", "Benda pembanding harus memakai 보다."],
    ],
    topik: "Soal membaca TOPIK I dengan grafik atau perbandingan, dan menulis 53 TOPIK II (deskripsi grafik: … 보다 높다/낮다).",
    drills: [
      ["기차가 버스___ 빨라요.", "보다", ["까지", "부터", "에"], "Pembanding → 보다."],
      ["저는 여름___ 겨울을 더 좋아해요.", "보다", ["보다를", "에보다", "보다가"], "Pembanding → 보다."],
    ],
  },

  "1:제일/가장": {
    form: [
      "제일/가장 + kata sifat atau kata kerja seperti 좋아하다: 제일 커요, 가장 좋아해요",
      "제일 lebih sering di percakapan, 가장 lebih sering di tulisan",
      "Ruang lingkup: … 중에서 제일 (di antara …)",
    ],
    examples: [
      ["우리 반에서 민수가 {제일} 키가 커요.", "Di kelas kami Minsu yang paling tinggi."],
      ["한국 음식 중에서 비빔밥을 {가장} 좋아해요.", "Di antara makanan Korea, saya paling suka bibimbap."],
      ["이번 달에 {가장} 많이 팔린 앨범이에요.", "Ini album yang paling banyak terjual bulan ini."],
      ["회사에서 {제일} 가까운 역이 어디예요?", "Stasiun yang paling dekat dari kantor di mana?"],
      ["저는 여름을 {제일} 좋아해요.", "Saya paling suka musim panas."],
    ],
    compare: [
      ["보다", "보다 = lebih (membandingkan dua hal); 제일/가장 = paling."],
    ],
    mistakes: [
      ["제일 가장 좋아해요.", "제일 좋아해요.", "Pilih salah satu: 제일 atau 가장."],
      ["이 노래가 좋아요 제일.", "이 노래가 제일 좋아요.", "제일 diletakkan langsung sebelum kata sifat, bukan di akhir kalimat."],
    ],
    topik: "Soal membaca TOPIK I (pilihan favorit, peringkat) dan menulis 53 (… 가장 높았다).",
    drills: [
      ["가족 중에서 아빠가 ___ 키가 커요.", "제일", ["보다", "제일보다", "더욱보다"], "'Paling' → 제일."],
      ["설문 조사에서 '여행'이 ___ 높게 나타났다.", "가장", ["가장의", "보다", "가장에"], "Gaya tulisan/grafik → 가장."],
    ],
  },

  "1:쯤": {
    form: [
      "Angka atau waktu + 쯤: 세 시쯤, 10분쯤, 만 원쯤",
      "Arti 'sekitar' atau 'kira-kira'",
      "Mirip: 정도 (… 정도) dan 약 (sebelum angka: 약 30분)",
    ],
    examples: [
      ["회의는 {한 시간쯤} 걸려요.", "Rapatnya makan waktu sekitar satu jam."],
      ["콘서트에 {만 명쯤} 왔어요.", "Sekitar sepuluh ribu orang datang ke konser."],
      ["{다음 주쯤} 연락드릴게요.", "Saya akan menghubungi Anda sekitar minggu depan."],
      ["이 가방은 {오만 원쯤} 해요.", "Tas ini harganya sekitar lima puluh ribu won."],
      ["{여섯 시쯤} 퇴근해요.", "Saya pulang kantor sekitar jam enam."],
    ],
    compare: [
      ["부터 ~ 까지", "쯤 = kira-kira; 부터/까지 = batas yang pasti."],
    ],
    mistakes: [
      ["쯤 세 시에 만나요.", "세 시쯤 만나요.", "쯤 diletakkan setelah angka atau waktu."],
      ["세 시에쯤 만나요.", "세 시쯤 만나요.", "쯤 menempel langsung pada waktu (boleh 세 시쯤에, tetapi bukan 세 시에쯤)."],
    ],
    topik: "Listening TOPIK I tentang waktu janji dan harga; jawabannya sering angka perkiraan.",
    drills: [
      ["집에서 학교까지 20분___ 걸려요.", "쯤", ["쯤에서", "부터", "쯤을"], "'Sekitar 20 menit' → 20분쯤."],
      ["저녁 일곱 시___ 만날까요?", "쯤", ["쯤이", "에쯤", "쯤을"], "쯤 langsung setelah waktu."],
    ],
  },

  "1:Kata satuan (개/명/잔/권/살)": {
    form: [
      "Angka asli Korea + satuan; bentuknya berubah: 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무",
      "Urutan: benda + angka + satuan: 사과 두 개, 커피 한 잔",
      "Satuan umum: 개 (benda), 명 (orang), 분 (orang, hormat), 잔 (gelas), 권 (buku), 살 (umur), 장 (lembar), 마리 (hewan), 병 (botol)",
      "Angka Sino-Korea (일, 이, 삼) dipakai untuk 원, 분 (menit), 층, 년, 월, 일",
    ],
    examples: [
      ["사과 {세 개}하고 우유 {한 병} 주세요.", "Tolong apel tiga buah dan susu satu botol."],
      ["우리 팀은 {다섯 명}이에요.", "Tim kami lima orang."],
      ["저는 {스물세 살}이에요.", "Saya berumur dua puluh tiga tahun."],
      ["콘서트 티켓 {두 장} 샀어요.", "Saya membeli dua lembar tiket konser."],
      ["아메리카노 {한 잔} 주세요.", "Tolong satu gelas americano."],
    ],
    compare: [
      ["무슨/어느/어떤/몇", "Pertanyaannya memakai 몇 + satuan: 몇 개? 몇 명? 몇 살?"],
    ],
    mistakes: [
      ["두 커피 주세요.", "커피 두 잔 주세요.", "Urutannya benda + angka + satuan, tidak seperti 'dua kopi' dalam bahasa Indonesia."],
      ["학생이 이 명 있어요.", "학생이 두 명 있어요.", "명 dihitung dengan angka asli Korea: 한, 두, 세, 네 …"],
    ],
    topik: "Soal membaca dan listening TOPIK I tentang belanja dan memesan (… 몇 개예요?). Bentuk 한/두/세/네/스무 sering diuji.",
    drills: [
      ["책 ___ 샀어요. (2)", "두 권", ["이 권", "둘 권", "두 개권"], "Buku → 권, dengan angka asli: 두 권."],
      ["저는 ___이에요. (umur 20)", "스무 살", ["스물 살", "이십 살", "스무 세"], "스물 + satuan → 스무 살."],
      ["고양이 ___ 있어요. (3)", "세 마리", ["셋 마리", "삼 마리", "세 명"], "Hewan → 마리, 셋 → 세."],
    ],
  },

  "1:이/그/저 + 것": {
    form: [
      "이 = dekat pembicara; 그 = dekat pendengar atau sudah disebut; 저 = jauh dari keduanya",
      "것 = benda: 이것, 그것, 저것",
      "Bentuk percakapan: 이것 → 이거, 이것은 → 이건, 이것이 → 이게, 이것을 → 이걸",
      "Untuk tempat: 여기, 거기, 저기",
    ],
    examples: [
      ["{이거} 얼마예요?", "Ini berapa harganya?"],
      ["{저게} 우리 회사 건물이에요.", "Itu (yang di sana) gedung kantor kami."],
      ["{그건} 제 노트북이에요.", "Itu laptop saya."],
      ["{이} 노래 알아요?", "Tahu lagu ini?"],
      ["{이걸로} 주세요.", "Saya ambil yang ini."],
    ],
    compare: [
      ["무슨/어느/어떤/몇", "Pertanyaannya: 어느 것 / 어느 거 (yang mana?)."],
    ],
    mistakes: [
      ["이건이 뭐예요?", "이게 뭐예요?", "이건 sudah berarti 이것은. Untuk subjek pakai 이게 (= 이것이)."],
      ["(menanyakan benda di tangan lawan bicara) 이게 뭐예요?", "그게 뭐예요?", "Benda yang dekat dengan pendengar memakai 그."],
    ],
    topik: "Listening TOPIK I di toko dan kantor (이거 주세요, 저게 뭐예요?). Bentuk singkat 이게/이건/이걸 wajib dikenali.",
    drills: [
      ["___ 뭐예요? (benda di dekat saya, percakapan)", "이게", ["이건이", "이것가", "이을"], "이것이 → 이게."],
      ["(menunjuk gedung jauh) ___ 뭐예요?", "저게", ["그게이", "저것가", "저건이"], "Jauh dari keduanya → 저것이 → 저게."],
    ],
  },

  "1:위/아래/앞/뒤/안/밖/옆": {
    form: [
      "Benda + posisi + 에: 책상 위에, 문 앞에, 가방 안에",
      "Dengan 있다/없다 memakai 에: 침대 옆에 있어요",
      "Dengan aktivitas memakai 에서: 회사 앞에서 만나요",
      "Kosakata: 위 atas, 아래/밑 bawah, 앞 depan, 뒤 belakang, 안/속 dalam, 밖 luar, 옆 samping, 사이 antara",
    ],
    examples: [
      ["편의점은 은행 {옆에} 있어요.", "Minimarket ada di samping bank."],
      ["고양이가 침대 {밑에} 있어요.", "Kucingnya ada di bawah tempat tidur."],
      ["회사 {앞에서} 세 시에 만나요.", "Ketemu jam tiga di depan kantor."],
      ["지갑이 가방 {안에} 없어요.", "Dompetnya tidak ada di dalam tas."],
      ["무대 {뒤에} 대기실이 있어요.", "Di belakang panggung ada ruang tunggu."],
    ],
    compare: [
      ["에 (tempat)", "Kata posisi selalu diikuti 에 (keberadaan) atau 에서 (aktivitas)."],
    ],
    mistakes: [
      ["위 책상에 있어요.", "책상 위에 있어요.", "Urutannya benda + posisi, kebalikan dari 'di atas meja'."],
      ["학교 앞에 기다려요.", "학교 앞에서 기다려요.", "기다리다 adalah aktivitas → 에서."],
    ],
    topik: "Soal membaca TOPIK I dengan gambar atau denah; listening yang menanyakan letak benda.",
    drills: [
      ["휴대폰이 소파 ___ 있어요. (bawah)", "밑에", ["밑에서", "에 밑", "밑을"], "Keberadaan → posisi + 에."],
      ["회사 ___ 친구를 기다렸어요. (depan)", "앞에서", ["앞을", "에 앞", "앞에게"], "Aktivitas (menunggu) → posisi + 에서."],
    ],
  },

  "1:무슨/어느/어떤/몇": {
    form: [
      "무슨 + benda: apa / jenis apa (무슨 요일? 무슨 음식?)",
      "어느 + benda: yang mana, dari beberapa pilihan (어느 나라? 어느 쪽?)",
      "어떤 + benda: seperti apa (어떤 사람? 어떤 음악?)",
      "몇 + satuan: berapa (몇 시? 몇 명? 몇 살?)",
    ],
    examples: [
      ["오늘이 {무슨} 요일이에요?", "Hari ini hari apa?"],
      ["{어떤} 음악을 좋아해요?", "Suka musik seperti apa?"],
      ["지금 {몇} 시예요?", "Sekarang jam berapa?"],
      ["가족이 {몇} 명이에요?", "Keluargamu berapa orang?"],
      ["{어느} 쪽으로 가야 해요?", "Harus ke arah mana?"],
    ],
    compare: [
      ["Kata satuan (개/명/잔/권/살)", "몇 selalu diikuti satuan: 몇 개, 몇 권."],
      ["이/그/저 + 것", "Jawaban untuk 어느 것? adalah 이것 atau 저것."],
    ],
    mistakes: [
      ["몇 나라 사람이에요?", "어느 나라 사람이에요?", "Untuk memilih (negara yang mana) pakai 어느."],
      ["무슨 시예요?", "몇 시예요?", "Jam memakai 몇."],
    ],
    topik: "Listening TOPIK I nomor awal: pertanyaan dengan kata tanya, lalu pilih jawaban yang sesuai.",
    drills: [
      ["___ 계절을 제일 좋아해요?", "무슨", ["몇", "어디", "언제"], "Jenis apa → 무슨 (어느/어떤 juga mungkin)."],
      ["동생이 ___ 살이에요?", "몇", ["무슨", "어느", "어떤"], "Umur → 몇 살."],
      ["이 두 개 중에서 ___ 것이 좋아요?", "어느", ["몇", "무엇", "언제"], "Memilih dari dua → 어느."],
    ],
  },

  "1:-(으)세요": {
    form: [
      "Batang tanpa batchim + -세요: 가다 → 가세요, 쓰다 → 쓰세요",
      "Batang berbatchim ㄹ: ㄹ hilang + -세요: 만들다 → 만드세요",
      "Batang berbatchim lain + -으세요: 앉다 → 앉으세요, 읽다 → 읽으세요",
      "Arti: perintah atau permintaan sopan, atau bentuk hormat untuk pernyataan dan pertanyaan (어디 가세요?)",
      "Kata khusus: 먹다/마시다 → 드세요, 자다 → 주무세요, 있다 (berada) → 계세요, 있다 (punya) → 있으세요 (시간 있으세요?)",
    ],
    examples: [
      ["이쪽으로 {오세요}.", "Silakan ke sini."],
      ["맛있게 {드세요}.", "Selamat menikmati."],
      ["이 서류를 {읽으세요}.", "Silakan baca dokumen ini."],
      ["선생님, 어디에 {가세요}?", "Bu guru, mau ke mana?"],
      ["여기에 이름을 {쓰세요}.", "Silakan tulis nama di sini."],
    ],
    compare: [
      ["-아/어 주세요", "-아/어 주세요 = minta tolong untuk kepentingan pembicara (도와주세요); -(으)세요 = menyuruh atau menganjurkan lawan bicara."],
      ["-지 마세요", "Ini bentuk larangannya."],
    ],
    mistakes: [
      ["여기 앉세요.", "여기 앉으세요.", "Batang berbatchim (앉) + -으세요."],
      ["케이크를 만들으세요.", "케이크를 만드세요.", "Batchim ㄹ hilang: 만드세요."],
    ],
    topik: "TOPIK I: pengumuman, instruksi, dan dialog di toko. Di TOPIK II, -(으)시- penting untuk bahasa hormat.",
    drills: [
      ["이 책을 ___. (읽다)", "읽으세요", ["읽세요", "일그세요", "읽어세요"], "Berbatchim + 으세요."],
      ["천천히 ___. (가다)", "가세요", ["가으세요", "갑세요", "가어세요"], "Tanpa batchim + 세요."],
      ["여기에 이름을 ___. (쓰다)", "쓰세요", ["쓰으세요", "써세요", "쓴세요"], "Tanpa batchim + 세요."],
    ],
  },

  "1:-지 마세요": {
    form: [
      "Batang + -지 마세요, tanpa peduli batchim: 가지 마세요, 먹지 마세요",
      "Formal: -지 마십시오; larangan bersama: -지 맙시다",
      "Hanya untuk kata kerja",
    ],
    examples: [
      ["늦게 {오지 마세요}.", "Jangan datang terlambat."],
      ["너무 {걱정하지 마세요}.", "Jangan terlalu khawatir."],
      ["여기에서 담배를 {피우지 마세요}.", "Jangan merokok di sini."],
      ["회의 시간에 휴대폰을 {보지 마세요}.", "Jangan melihat ponsel saat rapat."],
      ["공연장 안에서 음식을 {드시지 마십시오}.", "Mohon jangan makan di dalam venue."],
    ],
    compare: [
      ["-(으)세요", "Perintah positif (lakukan); -지 마세요 = jangan lakukan."],
      ["-(으)면 안 되다", "-(으)면 안 돼요 = tidak boleh; lebih menjelaskan aturan daripada langsung melarang."],
    ],
    mistakes: [
      ["(maksud: jangan pergi) 안 가세요.", "가지 마세요.", "'Jangan' bukan 안 + -세요. 안 가세요 berarti 'Anda tidak pergi' atau 'tidak pergi?'."],
      ["떠들지 말으세요.", "떠들지 마세요.", "Bentuk baku adalah 마세요."],
    ],
    topik: "Soal membaca TOPIK I tentang papan larangan dan pengumuman (… 하지 마세요).",
    drills: [
      ["도서관에서 음식을 ___. (먹다)", "먹지 마세요", ["먹지 말으세요", "먹 마세요", "먹지 마어요"], "Batang + 지 마세요."],
      ["너무 ___. (걱정하다)", "걱정하지 마세요", ["걱정 마지 하세요", "걱정하지 말세요", "걱정하지 않세요"], "Batang + 지 마세요."],
    ],
  },

  "1:-아/어 주세요": {
    form: [
      "Bentuk -아/어 + 주세요: 도와주다 → 도와주세요, 말하다 → 말해 주세요",
      "Lebih halus: -아/어 주시겠어요?",
      "Kata benda + 주세요: 물 주세요 (meminta barang)",
    ],
    examples: [
      ["사진 좀 {찍어 주세요}.", "Tolong fotokan."],
      ["이 서류를 내일까지 {보내 주세요}.", "Tolong kirim dokumen ini paling lambat besok."],
      ["문 좀 {열어 주세요}.", "Tolong bukakan pintunya."],
      ["다시 한번 {설명해 주시겠어요}?", "Bisakah Anda menjelaskannya sekali lagi?"],
      ["사인 {해 주세요}!", "Tolong beri tanda tangan!"],
    ],
    compare: [
      ["-(으)세요", "-(으)세요 = suruhan biasa; -아/어 주세요 = tolong lakukan untuk saya."],
      ["-아/어 주다", "Bentuk dasar 'melakukan sesuatu untuk orang lain' (level 2)."],
    ],
    mistakes: [
      ["도와요 주세요.", "도와주세요.", "Sebelum 주세요 pakai bentuk -아/어, bukan -아요/어요."],
      ["문을 열으세요 주세요.", "문을 열어 주세요.", "Batang + -아/어, lalu 주세요."],
    ],
    topik: "Listening TOPIK I: permintaan di toko, kantor, dan rumah sakit. Bentuk -아/어 주시겠어요? penting untuk percakapan kerja.",
    drills: [
      ["창문 좀 ___. (닫다)", "닫아 주세요", ["닫어 주세요", "닫으 주세요", "닫아요 주세요"], "닫 bervokal ㅏ → 닫아 주세요."],
      ["이 단어를 ___. (가르치다)", "가르쳐 주세요", ["가르치아 주세요", "가르치 주세요", "가르쳐요 주세요"], "가르치 + 어 → 가르쳐 주세요."],
    ],
  },

  "1:-(으)ㄹ까요?": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ까요?: 가다 → 갈까요?, 만들다 → 만들까요?",
      "Batang berbatchim + -을까요?: 먹다 → 먹을까요?",
      "Subjek 'kita': ajakan (같이 갈까요?)",
      "Subjek 'saya': menawarkan (제가 도와드릴까요?)",
      "Orang ketiga atau cuaca: bertanya dugaan (내일 비가 올까요?)",
    ],
    examples: [
      ["주말에 영화 {볼까요}?", "Bagaimana kalau akhir pekan kita nonton film?"],
      ["제가 창문을 {열까요}?", "Perlu saya bukakan jendelanya?"],
      ["회의를 몇 시에 {시작할까요}?", "Rapatnya kita mulai jam berapa?"],
      ["내일 날씨가 {추울까요}?", "Kira-kira besok cuacanya dingin, ya?"],
      ["같이 사진 {찍을까요}?", "Mau foto bareng?"],
    ],
    compare: [
      ["-(으)ㅂ시다", "-(으)ㅂ시다 = 'mari' (ajakan tegas), kurang sopan untuk atasan. -(으)ㄹ까요? lebih halus karena berbentuk pertanyaan."],
      ["-(으)ㄹ래요", "-(으)ㄹ래요? menanyakan keinginan lawan bicara: 뭐 먹을래요?"],
    ],
    mistakes: [
      ["우리 같이 만들을까요?", "우리 같이 만들까요?", "Batchim ㄹ tidak menambah 을."],
      ["내일 날씨가 춥을까요?", "내일 날씨가 추울까요?", "춥다 adalah tak beraturan ㅂ: 추울까요."],
    ],
    topik: "Listening TOPIK I–II: dialog ajakan dan tawaran, serta soal 'apa yang akan dilakukan selanjutnya'.",
    drills: [
      ["우리 같이 사진을 ___? (찍다)", "찍을까요", ["찍까요", "찍ㄹ까요", "찍어까요"], "Berbatchim + 을까요."],
      ["주말에 같이 케이크를 ___? (만들다)", "만들까요", ["만들을까요", "만드을까요", "만들어까요"], "Batchim ㄹ → 만들까요."],
    ],
  },

  "1:-(으)ㅂ시다": {
    form: [
      "Batang tanpa batchim + -ㅂ시다: 가다 → 갑시다, 하다 → 합시다",
      "Batang berbatchim ㄹ: ㄹ hilang + -ㅂ시다: 만들다 → 만듭시다",
      "Batang berbatchim lain + -읍시다: 먹다 → 먹읍시다",
      "Larangan bersama: -지 맙시다",
      "Dipakai ke teman, bawahan, atau kelompok; tidak sopan ke atasan atau orang yang lebih tua",
    ],
    examples: [
      ["점심 {먹읍시다}.", "Mari makan siang."],
      ["10분만 {쉽시다}.", "Mari istirahat sepuluh menit saja."],
      ["회의실에서 {만납시다}.", "Mari bertemu di ruang rapat."],
      ["쓰레기를 아무 데나 버리지 {맙시다}.", "Mari tidak membuang sampah sembarangan."],
      ["다 같이 {시작합시다}.", "Mari kita mulai bersama."],
    ],
    compare: [
      ["-(으)ㄹ까요?", "Ajakan yang lebih halus dan sopan karena berbentuk pertanyaan."],
    ],
    mistakes: [
      ["(ke direktur) 사장님, 같이 갑시다.", "사장님, 같이 가실까요?", "-(으)ㅂ시다 terdengar memerintah jika dipakai ke atasan."],
      ["빨리 먹ㅂ시다.", "빨리 먹읍시다.", "Batang berbatchim + -읍시다."],
    ],
    topik: "Muncul di pengumuman kampanye (… 합시다) pada soal membaca TOPIK I–II.",
    drills: [
      ["이제 ___. (출발하다)", "출발합시다", ["출발하읍시다", "출발합니다다", "출발하ㅂ시다"], "Tanpa batchim + ㅂ시다."],
      ["여기에서 저녁을 ___. (먹다)", "먹읍시다", ["먹ㅂ시다", "먹습시다", "먹으ㅂ시다"], "Berbatchim + 읍시다."],
    ],
  },

  "1:-(으)러 가다/오다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -러: 보다 → 보러, 놀다 → 놀러",
      "Batang berbatchim lain + -으러: 먹다 → 먹으러",
      "Selalu diikuti kata kerja gerak: 가다, 오다, 다니다",
      "Arti: pergi atau datang untuk (tujuan)",
    ],
    examples: [
      ["친구가 우리 집에 {놀러 왔어요}.", "Teman saya datang main ke rumah."],
      ["주말에 영화를 {보러 갈 거예요}.", "Akhir pekan saya akan pergi menonton film."],
      ["한국어를 {배우러} 한국에 왔어요.", "Saya datang ke Korea untuk belajar bahasa Korea."],
      ["앨범을 {사러} 음반 가게에 갔어요.", "Saya pergi ke toko musik untuk membeli album."],
      ["점심 {먹으러} 갈까요?", "Mau pergi makan siang?"],
    ],
    compare: [
      ["-(으)려고", "-(으)려고 = supaya/untuk, boleh dengan kata kerja apa pun (돈을 모으려고 일해요). -(으)러 hanya dengan 가다/오다/다니다."],
    ],
    mistakes: [
      ["돈을 모으러 일해요.", "돈을 모으려고 일해요.", "-(으)러 hanya dipakai dengan kata kerja gerak."],
      ["밥을 먹러 가요.", "밥을 먹으러 가요.", "Batang berbatchim + -으러."],
    ],
    topik: "Soal tata bahasa TOPIK I, lalu perbedaan -(으)러 vs -(으)려고 di TOPIK II.",
    drills: [
      ["책을 ___ 도서관에 가요. (빌리다)", "빌리러", ["빌리으러", "빌려러", "빌리러서"], "Tanpa batchim + 러."],
      ["친구가 저를 ___ 왔어요. (만나다)", "만나러", ["만나으러", "만나어러", "만날러"], "Tanpa batchim + 러."],
    ],
  },

  "1:-(으)ㄹ 수 있다/없다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 수 있다: 가다 → 갈 수 있다, 만들다 → 만들 수 있다",
      "Batang berbatchim lain + -을 수 있다: 읽다 → 읽을 수 있다",
      "Arti: bisa (kemampuan) atau mungkin (kemungkinan)",
      "Negatif: -(으)ㄹ 수 없다",
    ],
    examples: [
      ["저는 한국 노래를 {부를 수 있어요}.", "Saya bisa menyanyikan lagu Korea."],
      ["내일은 회의에 {갈 수 없어요}.", "Besok saya tidak bisa ikut rapat."],
      ["여기에서 사진을 {찍을 수 있어요}?", "Boleh/bisa foto di sini?"],
      ["이 앱으로 한국어를 쉽게 {배울 수 있어요}.", "Dengan aplikasi ini kamu bisa belajar bahasa Korea dengan mudah."],
      ["저는 김치찌개를 {만들 수 있어요}.", "Saya bisa membuat kimchi jjigae."],
    ],
    compare: [
      ["못 / -지 못하다", "못 lebih sering di percakapan dan untuk kejadian nyata (못 갔어요); -(으)ㄹ 수 없다 menekankan kemampuan atau kemungkinan."],
      ["-아도/어도 되다", "-아도 되다 = boleh (izin), bukan bisa (kemampuan)."],
    ],
    mistakes: [
      ["읽 수 있어요.", "읽을 수 있어요.", "Batang berbatchim + -을 수."],
      ["만들을 수 있어요.", "만들 수 있어요.", "Batchim ㄹ tidak menambah 을."],
    ],
    topik: "Soal membaca dan listening TOPIK I tentang kemampuan dan fasilitas (… 할 수 있습니다). Di esai TOPIK II sangat sering: … 할 수 있다.",
    drills: [
      ["저는 피아노를 ___. (치다)", "칠 수 있어요", ["치을 수 있어요", "칠 수 있아요", "쳐 수 있어요"], "Tanpa batchim + ㄹ 수 있어요."],
      ["오늘은 바빠서 ___. (가다, tidak bisa)", "갈 수 없어요", ["갈 수 안 있어요", "가을 수 없어요", "갈 수 없아요"], "Negatifnya -(으)ㄹ 수 없어요."],
    ],
  },

  "1:-고 있다": {
    form: [
      "Batang + -고 있다, tanpa peduli batchim: 먹고 있어요, 가고 있어요",
      "Arti: sedang (aksi yang sedang berlangsung)",
      "Hormat: -고 계시다 (아버지가 신문을 읽고 계세요)",
      "Lampau: -고 있었어요 (waktu itu sedang …)",
    ],
    examples: [
      ["팀장님은 지금 회의를 {하고 계세요}.", "Manajer tim sedang rapat sekarang."],
      ["밖에 비가 {오고 있어요}.", "Di luar sedang hujan."],
      ["요즘 한국어를 {배우고 있어요}.", "Akhir-akhir ini saya sedang belajar bahasa Korea."],
      ["전화했을 때 뭐 {하고 있었어요}?", "Waktu saya telepon, kamu sedang apa?"],
      ["멤버들이 무대에서 {리허설하고 있어요}.", "Para member sedang gladi bersih di panggung."],
    ],
    compare: [
      ["-아/어 있다", "-아/어 있다 = keadaan hasil (문이 열려 있어요); -고 있다 = aksi yang sedang berlangsung (문을 열고 있어요)."],
      ["-(으)면서", "-(으)면서 = sambil (dua aksi bersamaan)."],
    ],
    mistakes: [
      ["지금 밥을 먹어요 있어요.", "지금 밥을 먹고 있어요.", "Pakai batang + -고 있다."],
      ["할머니가 주무시고 있어요.", "할머니가 주무시고 계세요.", "Untuk orang yang dihormati, pakai -고 계시다."],
    ],
    topik: "Soal TOPIK I dengan gambar (orang ini sedang melakukan apa?).",
    drills: [
      ["동생은 지금 방에서 ___. (자다)", "자고 있어요", ["자 있어요", "자요 있어요", "자고 있아요"], "Batang + 고 있어요."],
      ["사장님은 지금 손님을 ___. (만나다, hormat)", "만나고 계세요", ["만나 계세요", "만나고 게세요", "만나요 계세요"], "Hormat → 고 계세요."],
    ],
  },

  "1:-지만": {
    form: [
      "Batang + -지만, tanpa peduli batchim: 비싸지만, 먹지만",
      "Lampau: -았/었지만 (갔지만)",
      "Kata benda: -(이)지만 (학생이지만, 가수지만)",
      "Arti: tetapi (dua hal yang berlawanan)",
    ],
    examples: [
      ["이 가방은 {비싸지만} 정말 예뻐요.", "Tas ini mahal, tapi cantik sekali."],
      ["열심히 {연습했지만} 실수했어요.", "Sudah berlatih keras, tapi tetap salah."],
      ["저는 {외국인이지만} 한국 회사에서 일해요.", "Saya orang asing, tapi bekerja di perusahaan Korea."],
      ["{죄송하지만} 다시 한번 말씀해 주시겠어요?", "Maaf, bisakah Anda mengatakannya sekali lagi?"],
      ["한국어는 {어렵지만} 재미있어요.", "Bahasa Korea sulit, tapi menyenangkan."],
    ],
    compare: [
      ["-는데/-(으)ㄴ데", "-는데 juga bisa berarti 'tapi', tetapi lebih lembut dan sering hanya memberi latar."],
      ["그리고/그래서/하지만/그런데", "하지만 adalah kata sambung di awal kalimat kedua; -지만 menempel pada kata kerja."],
    ],
    mistakes: [
      ["비싸요지만 좋아요.", "비싸지만 좋아요.", "-지만 menempel langsung pada batang, bukan pada -아요."],
      ["학생지만 일해요.", "학생이지만 일해요.", "Kata benda berbatchim + 이지만."],
    ],
    topik: "Soal tata bahasa TOPIK I dan soal membaca (mencari hubungan yang berlawanan).",
    drills: [
      ["이 식당은 ___ 맛있어요. (작다)", "작지만", ["작아지만", "작으지만", "작지만요"], "Batang + 지만."],
      ["열심히 ___ 떨어졌어요. (공부했다)", "공부했지만", ["공부하지만했어요", "공부했어지만", "공부해지만"], "Lampau + 지만: 공부했지만."],
    ],
  },

  "1:그리고/그래서/하지만/그런데": {
    form: [
      "Kata sambung di awal kalimat kedua (setelah titik)",
      "그리고 = dan, lalu",
      "그래서 = karena itu, jadi",
      "하지만 = tetapi; 그렇지만 lebih formal",
      "그런데 = tetapi, atau 'ngomong-ngomong' untuk mengganti topik",
    ],
    examples: [
      ["저는 커피를 마셨어요. {그리고} 빵을 먹었어요.", "Saya minum kopi. Lalu saya makan roti."],
      ["이 노래는 좋아요. {하지만} 가사가 어려워요.", "Lagu ini bagus. Tapi liriknya sulit."],
      ["회의 끝났어요? {그런데} 점심은 먹었어요?", "Rapatnya sudah selesai? Ngomong-ngomong, sudah makan siang?"],
      ["비가 많이 왔어요. {그래서} 콘서트가 취소됐어요.", "Hujan deras. Karena itu konsernya dibatalkan."],
      ["오늘은 피곤해요. {그래서} 일찍 잘 거예요.", "Hari ini saya capek. Jadi saya akan tidur lebih awal."],
    ],
    compare: [
      ["-고", "그리고 menyambung dua kalimat; -고 menyambung di dalam satu kalimat."],
      ["-지만", "하지만 adalah kata sambung terpisah; -지만 menempel pada kata kerja."],
      ["-아서/어서 (sebab)", "그래서 di awal kalimat akibat; -아서 di dalam satu kalimat: 늦게 자서 피곤해요."],
    ],
    mistakes: [
      ["그래서 늦게 잤어요. 피곤해요. (maksud: karena tidur larut, capek)", "늦게 잤어요. 그래서 피곤해요.", "그래서 diletakkan di awal kalimat akibat, bukan sebab."],
      ["비가 와요. 하지만 우산을 가져가세요.", "비가 와요. 그러니까 우산을 가져가세요.", "Hubungan sebab dengan perintah memakai 그러니까, bukan 하지만."],
    ],
    topik: "Soal membaca TOPIK I–II: memilih kata sambung yang cocok untuk mengisi ( ). Hampir selalu ada satu soal seperti ini.",
    drills: [
      ["배가 고팠어요. ___ 라면을 먹었어요.", "그래서", ["하지만", "그렇지만", "그러나"], "Sebab (lapar) → akibat (makan ramyeon) → 그래서."],
      ["한국어는 어려워요. ___ 재미있어요.", "하지만", ["그래서", "그러니까", "그래서요"], "Dua hal berlawanan → 하지만."],
    ],
  },

  "1:-(으)ㄴ (kata sifat + benda)": {
    form: [
      "Batang kata sifat tanpa batchim + -ㄴ: 예쁘다 → 예쁜, 크다 → 큰",
      "Batang berbatchim + -은: 작다 → 작은, 좋다 → 좋은",
      "Kata sifat dengan 있다/없다 + -는: 재미있는, 맛없는",
      "Tak beraturan: 덥다 → 더운, 길다 → 긴 (ㄹ hilang)",
    ],
    examples: [
      ["{큰} 가방이 필요해요.", "Saya butuh tas yang besar."],
      ["{조용한} 카페에서 공부해요.", "Saya belajar di kafe yang tenang."],
      ["{맛있는} 떡볶이를 먹었어요.", "Saya makan tteokbokki yang enak."],
      ["오늘은 {바쁜} 하루였어요.", "Hari ini hari yang sibuk."],
      ["{친절한} 선배가 많아요.", "Banyak senior yang baik hati."],
    ],
    compare: [
      ["-는/-(으)ㄴ/-(으)ㄹ (kata kerja + benda)", "Kata kerja memakai -는 (sekarang), -(으)ㄴ (lampau), -(으)ㄹ (akan). Kata sifat memakai -(으)ㄴ."],
    ],
    mistakes: [
      ["맛있은 음식", "맛있는 음식", "Kata sifat dengan 있다/없다 memakai -는."],
      ["덥은 날씨", "더운 날씨", "덥다 adalah tak beraturan ㅂ: 더운."],
    ],
    topik: "Soal tata bahasa TOPIK I; membentuk frasa benda yang panjang di bacaan TOPIK II.",
    drills: [
      ["___ 사람을 좋아해요. (친절하다)", "친절한", ["친절하는", "친절해은", "친절은"], "Kata sifat tanpa batchim + ㄴ."],
      ["___ 영화를 봤어요. (재미있다)", "재미있는", ["재미있은", "재미있ㄴ", "재미있어는"], "있다 → -는."],
      ["___ 방이 좋아요. (넓다)", "넓은", ["넓는", "넓ㄴ", "널븐"], "Berbatchim + 은."],
    ],
  },

  "1:-는 것": {
    form: [
      "Batang kata kerja + -는 것: 노래하다 → 노래하는 것, 먹다 → 먹는 것",
      "Menjadikan kegiatan sebagai kata benda",
      "Bentuk percakapan: -는 거 (것이 → 게, 것을 → 걸, 것은 → 건)",
      "Sering dengan 좋아하다, 싫어하다, 쉽다, 어렵다: 요리하는 것을 좋아해요",
    ],
    examples: [
      ["한국어로 {말하는 것이} 어려워요.", "Berbicara dalam bahasa Korea itu sulit."],
      ["제 취미는 {춤추는 거예요}.", "Hobi saya menari."],
      ["아침에 일찍 {일어나는 게} 힘들어요.", "Bangun pagi-pagi itu berat."],
      ["외국어를 {배우는 것은} 재미있어요.", "Belajar bahasa asing itu menyenangkan."],
      ["저는 콘서트에 {가는 걸} 좋아해요.", "Saya suka pergi ke konser."],
    ],
    compare: [
      ["-기 쉽다/어렵다", "-기 juga menjadikan kata kerja sebagai benda, tetapi hanya dengan ungkapan tertentu: 외우기 어려워요."],
    ],
    mistakes: [
      ["저는 노래해요 것을 좋아해요.", "저는 노래하는 것을 좋아해요.", "Pakai batang + -는 것, bukan bentuk -아요."],
      ["요리하는 걸이 좋아요.", "요리하는 게 좋아요.", "걸 = 것을, 게 = 것이; jangan ditumpuk dengan partikel lain."],
    ],
    topik: "Muncul di bacaan dan menulis TOPIK; dasar ungkapan seperti -는 것이 좋다 (sebaiknya) di esai.",
    drills: [
      ["제 취미는 사진을 ___ 거예요. (찍다)", "찍는", ["찍은는", "찍어는", "찍을는"], "Batang + 는 거예요."],
      ["매일 운동___ 쉽지 않아요.", "하는 것은", ["해는 것은", "한는 것은", "하는 것를"], "운동하다 → 운동하는 것은."],
    ],
  },

  "1:Tak beraturan ㅂ": {
    form: [
      "Batang berakhiran ㅂ + akhiran berawal vokal: ㅂ berubah jadi 우: 덥다 → 더워요, 춥다 → 추워요, 쉽다 → 쉬워요",
      "+ -(으)ㄴ: 더운, 추운, 쉬운",
      "Pengecualian: 돕다 dan 곱다 → 와: 도와요, 도와주세요",
      "Kata beraturan (ㅂ tidak berubah): 입다 → 입어요, 좁다 → 좁아요, 잡다 → 잡아요",
    ],
    examples: [
      ["이 문제는 {쉬워요}.", "Soal ini mudah."],
      ["김치가 좀 {매워요}.", "Kimchinya agak pedas."],
      ["친구가 이사를 {도와줬어요}.", "Teman membantu saya pindahan."],
      ["{가까운} 편의점이 어디예요?", "Minimarket terdekat di mana?"],
      ["어제는 정말 {추웠어요}.", "Kemarin dingin sekali."],
    ],
    compare: [
      ["Tak beraturan ㄷ", "Pola tak beraturan lain di level 2: ㄷ → ㄹ (듣다 → 들어요)."],
    ],
    mistakes: [
      ["날씨가 덥어요.", "날씨가 더워요.", "덥다 tak beraturan: ㅂ → 우."],
      ["옷을 이워요.", "옷을 입어요.", "입다 adalah kata beraturan; ㅂ tidak berubah."],
    ],
    topik: "Kata sifat ㅂ (덥다, 춥다, 어렵다, 쉽다, 맵다, 가깝다) sangat sering di TOPIK I. Ejaannya juga dinilai di menulis 51.",
    drills: [
      ["이 떡볶이는 너무 ___. (맵다)", "매워요", ["맵어요", "매와요", "맵아요"], "ㅂ → 우 + 어요 → 매워요."],
      ["시험이 ___. (어렵다)", "어려워요", ["어렵어요", "어려와요", "어렵워요"], "ㅂ → 우 + 어요 → 어려워요."],
      ["숙제 좀 ___. (돕다, minta tolong)", "도와주세요", ["도워주세요", "돕아주세요", "돕어주세요"], "Pengecualian: 돕다 → 도와 (도와주세요 ditulis satu kata)."],
    ],
  },

  "1:Tak beraturan ㅡ": {
    form: [
      "Batang berakhiran ㅡ + -아/어: ㅡ hilang",
      "Suku kata sebelum ㅡ bervokal ㅏ/ㅗ → 아: 바쁘다 → 바빠요, 아프다 → 아파요",
      "Selain itu → 어: 예쁘다 → 예뻐요, 슬프다 → 슬퍼요",
      "Batang satu suku kata → 어: 크다 → 커요, 쓰다 → 써요, 끄다 → 꺼요",
    ],
    examples: [
      ["요즘 일이 많아서 너무 {바빠요}.", "Akhir-akhir ini banyak kerjaan, jadi sibuk sekali."],
      ["이 옷 정말 {예뻐요}.", "Baju ini cantik sekali."],
      ["팬들에게 편지를 {썼어요}.", "Saya menulis surat untuk para fans."],
      ["머리가 {아파서} 약을 먹었어요.", "Karena sakit kepala, saya minum obat."],
      ["드디어 합격해서 너무 {기뻐요}.", "Akhirnya lulus, saya senang sekali."],
    ],
    compare: [
      ["Tak beraturan 르", "Hati-hati: 르 berbeda (모르다 → 몰라요), bukan sekadar ㅡ hilang."],
    ],
    mistakes: [
      ["바쁘어요.", "바빠요.", "ㅡ hilang, dan 바 bervokal ㅏ → 바빠요."],
      ["예쁘아요.", "예뻐요.", "예 bukan ㅏ/ㅗ → 어: 예뻐요."],
    ],
    topik: "Kata seperti 바쁘다, 아프다, 예쁘다, 기쁘다, 슬프다 sangat sering di listening TOPIK I (alasan dan perasaan).",
    drills: [
      ["어제 너무 ___. (바쁘다, lampau)", "바빴어요", ["바쁘었어요", "바뻤어요", "바쁬어요"], "바 bervokal ㅏ → 바빴어요."],
      ["불 좀 ___ 주세요. (끄다)", "꺼", ["끄어", "까", "끄아"], "Satu suku kata → 어: 꺼."],
      ["시험에 붙어서 정말 ___. (기쁘다)", "기뻐요", ["기빠요", "기쁘어요", "기뻐어요"], "기 bukan ㅏ/ㅗ → 기뻐요."],
    ],
  },

  "1:Tak beraturan ㄹ": {
    form: [
      "Batang berakhiran ㄹ: ㄹ hilang sebelum ㄴ, ㅂ, ㅅ",
      "살다 → 사세요, 삽니다, 사는",
      "만들다 → 만드세요, 만듭니다, 만드는",
      "Dengan akhiran -(으)…, tidak menambah 으: 만들면, 만들러, 만들 거예요",
      "Dengan -아/어 tetap utuh: 살아요, 만들어요",
    ],
    examples: [
      ["어디에 {사세요}?", "Anda tinggal di mana?"],
      ["이 빵은 제가 {만든} 거예요.", "Roti ini saya yang membuat."],
      ["한국어를 {아는} 사람이 있어요?", "Ada orang yang bisa bahasa Korea?"],
      ["창문 좀 {여세요}.", "Silakan buka jendelanya."],
      ["이 가게에서는 앨범을 {팝니다}.", "Toko ini menjual album."],
    ],
    compare: [
      ["-(스)ㅂ니다/-(스)ㅂ니까?", "Dengan ㄹ: 살다 → 삽니다, bukan 살습니다."],
      ["-(으)세요", "Dengan ㄹ: 만들다 → 만드세요, bukan 만들으세요."],
    ],
    mistakes: [
      ["어디에 살으세요?", "어디에 사세요?", "ㄹ hilang sebelum ㅅ, dan tidak menambah 으."],
      ["그 사람을 알는 친구", "그 사람을 아는 친구", "ㄹ hilang sebelum ㄴ: 아는."],
    ],
    topik: "Kata ㄹ (살다, 알다, 만들다, 놀다, 열다, 팔다) muncul di semua level TOPIK; kesalahan ejaannya sering terjadi di menulis.",
    drills: [
      ["어디에서 ___? (살다, hormat)", "사세요", ["살으세요", "살세요", "사으세요"], "ㄹ hilang sebelum ㅅ: 사세요."],
      ["이 가게에서는 옷을 ___. (팔다, formal)", "팝니다", ["팔습니다", "팔ㅂ니다", "파습니다"], "ㄹ hilang sebelum ㅂ: 팝니다."],
      ["주말에 친구하고 ___ 사람이 많아요. (놀다)", "노는", ["놀는", "놀은", "노은"], "ㄹ hilang sebelum ㄴ: 노는."],
    ],
  },
};
