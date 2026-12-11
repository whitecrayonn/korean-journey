// Penjelasan lengkap grammar TOPIK 2. Key = ID progres "2:pola" (sama persis dengan src/data/grammar.ts).
import type { GrammarDetail } from "../types";

export const detail: Record<string, GrammarDetail> = {
  "2:-아서/어서 (sebab)": {
    form: [
      "Kata kerja/sifat: vokal ㅏ/ㅗ → -아서 (좋다 → 좋아서), vokal lain → -어서 (먹다 → 먹어서), 하다 → 해서 (피곤하다 → 피곤해서)",
      "Kata benda: batchim → 이어서/이라서 (학생이어서, 학생이라서), tanpa batchim → 여서/라서 (휴가여서, 휴가라서)",
      "Tidak boleh ada bentuk lampau di depannya: 일어났어서 ✗ → 일어나서 ✓. Lampau cukup di akhir kalimat.",
      "Kalimat sesudahnya tidak boleh berupa perintah atau ajakan (-(으)세요, -(으)ㅂ시다, -(으)ㄹ까요).",
    ],
    examples: [
      ["배가 {아파서} 병원에 갔어요.", "Karena sakit perut, saya pergi ke rumah sakit."],
      ["길이 {막혀서} 회의에 늦었어요.", "Karena jalanan macet, saya terlambat rapat."],
      ["콘서트 티켓이 다 {팔려서} 너무 아쉬워요.", "Sayang sekali, tiket konsernya sudah habis terjual."],
      ["{만나서} 반갑습니다.", "Senang bertemu dengan Anda."],
      ["오늘은 {휴일이라서} 회사에 안 가요.", "Hari ini hari libur, jadi saya tidak ke kantor."],
    ],
    compare: [
      ["-(으)니까", "Sama-sama 'karena', tetapi -(으)니까 boleh diikuti perintah/ajakan (비가 오니까 우산을 가져가세요). Untuk salam dan minta maaf wajib -아서/어서: 늦어서 죄송합니다, bukan 늦으니까 죄송합니다."],
      ["-기 때문에 / 때문에", "Lebih tegas dan formal, sering dipakai di tulisan dan esai TOPIK. Boleh memakai lampau: 늦게 일어났기 때문에."],
    ],
    mistakes: [
      ["비가 와서 우산을 가져가세요.", "비가 오니까 우산을 가져가세요.", "Kalimat diakhiri perintah (-세요), jadi pakai -(으)니까."],
      ["어제 늦게 잤어서 피곤해요.", "어제 늦게 자서 피곤해요.", "Penanda lampau tidak boleh menempel pada -아서/어서."],
    ],
    topik: "Sangat sering di TOPIK I–II: soal memilih tata bahasa yang tepat, melengkapi kalimat di menulis 51–52, dan dialog listening yang menjelaskan alasan. Wajib bisa membedakan -아서 vs -(으)니까 vs -기 때문에.",
    drills: [
      ["___ 죄송합니다. (늦다)", "늦어서", ["늦으니까", "늦었어서", "늦아서"], "Minta maaf beserta alasannya selalu memakai -아서/어서. Vokal 늦 adalah ㅡ, jadi 늦어서."],
      ["감기에 ___ 학교에 못 갔어요. (걸리다)", "걸려서", ["걸렸어서", "걸리아서", "걸리러"], "걸리 + 어서 melebur jadi 걸려서. Lampau tidak menempel di -어서."],
      ["오늘은 ___ 사람이 많아요. (주말이다)", "주말이라서", ["주말해서", "주말아서", "주말에서"], "Kata benda berbatchim + 이라서 (atau 이어서)."],
    ],
  },

  "2:-아서/어서 (urutan)": {
    form: [
      "Batang + -아서/어서, aturan vokal sama dengan -아요/어요: 가다 → 가서, 만나다 → 만나서, 만들다 → 만들어서",
      "Tindakan kedua terjadi di tempat itu atau memakai hasil tindakan pertama: 시장에 가서 과일을 샀어요 (membeli di pasar itu)",
      "Subjek kedua bagian kalimat harus sama",
      "Lampau tidak menempel pada -아서; cukup di akhir kalimat",
    ],
    examples: [
      ["편의점에 {가서} 물을 샀어요.", "Saya pergi ke minimarket lalu membeli air."],
      ["김밥을 {만들어서} 친구한테 줬어요.", "Saya membuat kimbap lalu memberikannya ke teman."],
      ["의자에 {앉아서} 기다리세요.", "Silakan duduk lalu tunggu."],
      ["회의실에 {들어가서} 자료를 나눠 주세요.", "Silakan masuk ke ruang rapat lalu bagikan materinya."],
      ["아침에 {일어나서} 물을 한 잔 마셔요.", "Pagi hari setelah bangun saya minum segelas air."],
    ],
    compare: [
      ["-고", "-고 = urutan biasa, tindakan kedua tidak bergantung pada yang pertama (밥을 먹고 커피를 마셔요). -아서 = tindakan kedua memakai tempat atau hasil tindakan pertama."],
      ["-아서/어서 (sebab)", "Bentuknya sama; maknanya ditentukan konteks. Untuk urutan, kalimat akhir boleh berupa perintah (앉아서 기다리세요)."],
    ],
    mistakes: [
      ["학교에 가고 공부했어요. (maksud: belajar di sekolah itu)", "학교에 가서 공부했어요.", "Kalau tindakan kedua terjadi di tempat tujuan, pakai -아서/어서."],
      ["친구를 만났어서 밥을 먹었어요.", "친구를 만나서 밥을 먹었어요.", "Lampau tidak menempel pada -아서."],
    ],
    topik: "Soal tata bahasa TOPIK I–II: memilih -고 atau -아서. Juga sering di listening tentang urutan kegiatan.",
    drills: [
      ["도서관에 ___ 책을 빌렸어요. (가다)", "가서", ["가아서", "갔어서", "가어서"], "가 + 아서 melebur → 가서."],
      ["케이크를 ___ 같이 먹었어요. (만들다)", "만들어서", ["만들아서", "만드어서", "만들었어서"], "만들 bervokal ㅡ → 만들어서."],
    ],
  },

  "2:-(으)니까": {
    form: [
      "Batang tanpa batchim + -니까: 가다 → 가니까",
      "Batchim ㄹ: ㄹ hilang + -니까: 알다 → 아니까",
      "Batang berbatchim lain + -으니까: 먹다 → 먹으니까",
      "Lampau boleh: 갔으니까, 먹었으니까; kata benda: -(이)니까 (학생이니까, 휴가니까)",
      "Boleh diikuti perintah atau ajakan. Arti lain: 'begitu … ternyata' (집에 가니까 아무도 없었어요)",
    ],
    examples: [
      ["시간이 {없으니까} 빨리 갑시다.", "Waktunya tidak ada, ayo cepat berangkat."],
      ["오늘은 {휴일이니까} 늦게 일어나도 돼요.", "Hari ini libur, jadi boleh bangun siang."],
      ["제가 길을 {아니까} 따라오세요.", "Saya tahu jalannya, ikuti saya."],
      ["회의가 {끝났으니까} 점심 먹으러 갈까요?", "Rapatnya sudah selesai, mau pergi makan siang?"],
      ["공연장에 {도착하니까} 벌써 줄이 길었어요.", "Begitu sampai di venue, antreannya sudah panjang."],
    ],
    compare: [
      ["-아서/어서 (sebab)", "-아서 tidak boleh diikuti perintah/ajakan dan tidak memakai lampau; -(으)니까 boleh keduanya. Untuk salam dan minta maaf tetap -아서."],
      ["-기 때문에 / 때문에", "Lebih formal, cocok untuk menjelaskan alasan secara objektif di esai."],
    ],
    mistakes: [
      ["늦으니까 죄송합니다.", "늦어서 죄송합니다.", "Untuk minta maaf atau berterima kasih beserta alasannya, pakai -아서/어서."],
      ["길을 알으니까 따라오세요.", "길을 아니까 따라오세요.", "Batchim ㄹ hilang sebelum ㄴ dan tidak menambah 으."],
    ],
    topik: "TOPIK II: soal memilih -아서 vs -(으)니까, dan dialog listening yang berisi saran atau perintah beralasan.",
    drills: [
      ["날씨가 ___ 창문을 닫으세요. (춥다)", "추우니까", ["추워서", "춥으니까", "춥니까"], "Ada perintah → -(으)니까; 춥다 tak beraturan ㅂ → 추우니까."],
      ["내일 시험이 ___ 오늘은 일찍 잡시다. (있다)", "있으니까", ["있어서", "있니까", "있으니가"], "Ada ajakan → -(으)니까."],
    ],
  },

  "2:-(으)면": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -면: 가다 → 가면, 살다 → 살면",
      "Batang berbatchim lain + -으면: 먹다 → 먹으면, 있다 → 있으면",
      "Kata benda: -(이)면 (학생이면, 주말이면)",
      "Arti: jika/kalau (syarat) atau setiap kali",
    ],
    examples: [
      ["질문이 {있으면} 언제든지 연락 주세요.", "Kalau ada pertanyaan, hubungi saya kapan saja."],
      ["봄이 {되면} 벚꽃을 보러 가고 싶어요.", "Kalau musim semi tiba, saya ingin pergi melihat bunga sakura."],
      ["이 버튼을 {누르면} 문이 열려요.", "Kalau tombol ini ditekan, pintunya terbuka."],
      ["토픽 5급을 {받으면} 한국 회사에 지원할 거예요.", "Kalau dapat TOPIK level 5, saya akan melamar ke perusahaan Korea."],
      ["{주말이면} 사람이 많아요.", "Kalau akhir pekan, orangnya banyak."],
    ],
    compare: [
      ["-(으)려면", "-(으)려면 = 'kalau mau/ingin …': 명동에 가려면 4호선을 타세요."],
      ["-(으)ㄹ 때", "-(으)ㄹ 때 = ketika (waktu); -(으)면 = jika (syarat)."],
    ],
    mistakes: [
      ["시간이 있면 와요.", "시간이 있으면 와요.", "Batang berbatchim + -으면."],
      ["내일 비가 오면 집에 있었어요.", "내일 비가 오면 집에 있을 거예요.", "Syarat untuk masa depan diikuti kalimat masa kini atau masa depan, bukan lampau."],
    ],
    topik: "Sangat sering di semua level TOPIK. Di esai 54, -(으)면 dipakai untuk menyusun argumen (… 하면 … 할 수 있다).",
    drills: [
      ["돈을 많이 ___ 여행하고 싶어요. (벌다)", "벌면", ["벌으면", "버면", "벌어면"], "Batchim ㄹ + 면, tanpa 으."],
      ["배가 ___ 이거 드세요. (고프다)", "고프면", ["고파면", "고프으면", "고퍼면"], "Tanpa batchim + 면."],
    ],
  },

  "2:-(으)ㄴ 후에": {
    form: [
      "Batang tanpa batchim + -ㄴ 후에: 가다 → 간 후에",
      "Batchim ㄹ: ㄹ hilang + -ㄴ 후에: 만들다 → 만든 후에",
      "Batang berbatchim lain + -은 후에: 먹다 → 먹은 후에",
      "Sama dengan -(으)ㄴ 다음에; kata benda + 후에: 수업 후에",
    ],
    examples: [
      ["회의가 {끝난 후에} 연락드릴게요.", "Setelah rapat selesai, saya akan menghubungi Anda."],
      ["{졸업한 후에} 한국에서 일하고 싶어요.", "Setelah lulus saya ingin bekerja di Korea."],
      ["공연이 {끝난 다음에} 팬 사인회가 있어요.", "Setelah konser selesai ada acara tanda tangan dengan fans."],
      ["{퇴근 후에} 운동해요.", "Setelah pulang kerja saya berolahraga."],
      ["밥을 {먹은 후에} 약을 드세요.", "Setelah makan, silakan minum obatnya."],
    ],
    compare: [
      ["-고 나서", "-고 나서 menekankan tindakan pertama benar-benar selesai; maknanya mirip -(으)ㄴ 후에."],
      ["-기 전에", "Lawannya: sebelum."],
    ],
    mistakes: [
      ["먹는 후에 커피를 마셔요.", "먹은 후에 커피를 마셔요.", "Pakai bentuk -(으)ㄴ, bukan -는."],
      ["케이크를 만들은 후에 사진을 찍었어요.", "케이크를 만든 후에 사진을 찍었어요.", "Batchim ㄹ hilang sebelum ㄴ."],
    ],
    topik: "Soal TOPIK I–II tentang urutan kegiatan, dan pengumuman prosedur (… 한 후에 …하십시오).",
    drills: [
      ["샤워를 ___ 잤어요. (하다)", "한 후에", ["하는 후에", "했은 후에", "할 후에"], "Tanpa batchim + ㄴ 후에."],
      ["편지를 ___ 보냈어요. (쓰다)", "쓴 후에", ["쓰은 후에", "쓰는 후에", "썼은 후에"], "Tanpa batchim + ㄴ 후에."],
    ],
  },

  "2:-기 전에": {
    form: [
      "Batang + -기 전에, tanpa peduli batchim: 가기 전에, 먹기 전에",
      "Kata benda + 전에: 수업 전에 (sebelum pelajaran). Jangka waktu + 전에 berarti '… yang lalu': 3년 전에 (tiga tahun lalu)",
      "Tidak memakai lampau sebelum -기: 가기 전에 (bukan 갔기 전에)",
    ],
    examples: [
      ["{회의하기 전에} 자료를 확인하세요.", "Sebelum rapat, periksa dulu materinya."],
      ["한국에 {가기 전에} 한국어를 배웠어요.", "Sebelum pergi ke Korea, saya belajar bahasa Korea."],
      ["{공연 전에} 멤버들이 리허설을 해요.", "Sebelum konser, para member gladi bersih."],
      ["{3년 전에} 처음 케이팝을 들었어요.", "Tiga tahun lalu saya pertama kali mendengarkan K-pop."],
      ["{자기 전에} 휴대폰을 보지 마세요.", "Jangan melihat ponsel sebelum tidur."],
    ],
    compare: [
      ["-(으)ㄴ 후에", "Lawannya: setelah."],
    ],
    mistakes: [
      ["갔기 전에 전화했어요.", "가기 전에 전화했어요.", "Lampau cukup di akhir kalimat."],
      ["먹는 전에 손을 씻으세요.", "먹기 전에 손을 씻으세요.", "Bentuknya -기 전에."],
    ],
    topik: "Muncul di soal urutan dan instruksi (… 하기 전에 …하세요) di TOPIK I–II.",
    drills: [
      ["___ 손을 씻으세요. (먹다)", "먹기 전에", ["먹은 전에", "먹었기 전에", "먹을 전에"], "Batang + 기 전에."],
      ["___ 전화해 주세요. (출발하다)", "출발하기 전에", ["출발한 전에", "출발하기 후에", "출발했기 전에"], "Batang + 기 전에."],
    ],
  },

  "2:-고 나서": {
    form: [
      "Batang kata kerja + -고 나서: 먹고 나서, 끝내고 나서",
      "Arti: setelah benar-benar selesai …",
      "Lampau cukup di akhir: 숙제를 하고 나서 잤어요",
      "Hanya untuk kata kerja tindakan",
    ],
    examples: [
      ["보고서를 {끝내고 나서} 퇴근했어요.", "Setelah menyelesaikan laporan, saya pulang kerja."],
      ["영화를 {보고 나서} 저녁을 먹었어요.", "Setelah menonton film, kami makan malam."],
      ["이 노래를 {듣고 나서} 팬이 됐어요.", "Setelah mendengarkan lagu ini, saya jadi fans."],
      ["설명을 다 {듣고 나서} 질문하세요.", "Silakan bertanya setelah mendengar seluruh penjelasan."],
      ["운동을 {하고 나서} 샤워해요.", "Setelah olahraga saya mandi."],
    ],
    compare: [
      ["-(으)ㄴ 후에", "Maknanya mirip; -고 나서 lebih menekankan 'setelah selesai'."],
      ["-고", "-고 hanya urutan; -고 나서 menekankan tindakan pertama selesai dulu."],
    ],
    mistakes: [
      ["숙제를 했고 나서 잤어요.", "숙제를 하고 나서 잤어요.", "Lampau tidak menempel pada -고 나서."],
      ["배가 아프고 나서 병원에 갔어요.", "배가 아파서 병원에 갔어요.", "-고 나서 dipakai dengan kata kerja tindakan, bukan kata sifat."],
    ],
    topik: "Soal TOPIK tentang urutan; sering disandingkan dengan -(으)ㄴ 후에 sebagai pilihan yang maknanya sama.",
    drills: [
      ["밥을 ___ 약을 드세요. (먹다)", "먹고 나서", ["먹었고 나서", "먹은 나서", "먹어 나서"], "Batang + 고 나서."],
      ["일을 다 ___ 쉬었어요. (끝내다)", "끝내고 나서", ["끝냈고 나서", "끝내는 나서", "끝내 나서"], "Batang + 고 나서."],
    ],
  },

  "2:-(으)면서": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -면서: 보다 → 보면서, 살다 → 살면서",
      "Batang berbatchim lain + -으면서: 먹다 → 먹으면서",
      "Dua kegiatan bersamaan oleh orang yang sama: 'sambil'",
      "Juga 'sekaligus' untuk dua keadaan: 싸면서 맛있어요",
    ],
    examples: [
      ["커피를 {마시면서} 이야기했어요.", "Kami mengobrol sambil minum kopi."],
      ["{운전하면서} 전화하면 안 돼요.", "Tidak boleh menelepon sambil menyetir."],
      ["그 가수는 {춤추면서} 노래해요.", "Penyanyi itu bernyanyi sambil menari."],
      ["이 식당은 {싸면서} 맛있어요.", "Restoran ini murah sekaligus enak."],
      ["{일하면서} 한국어를 공부하고 있어요.", "Saya belajar bahasa Korea sambil bekerja."],
    ],
    compare: [
      ["-고 있다", "-고 있다 = sedang (satu kegiatan); -(으)면서 = sambil (dua kegiatan)."],
      ["동안 / -는 동안", "-는 동안 = selama; subjek kedua bagian kalimat boleh berbeda."],
    ],
    mistakes: [
      ["저는 노래하면서 동생은 춤춰요.", "저는 노래하고 동생은 춤춰요.", "-(으)면서 butuh subjek yang sama."],
      ["음악을 듣으면서 공부해요.", "음악을 들으면서 공부해요.", "듣다 tak beraturan ㄷ: 들으면서."],
    ],
    topik: "Soal tata bahasa TOPIK II dan bacaan tentang kebiasaan atau gaya hidup.",
    drills: [
      ["텔레비전을 ___ 밥을 먹어요. (보다)", "보면서", ["보으면서", "봐면서", "보면서서"], "Tanpa batchim + 면서."],
      ["음악을 ___ 걸어요. (듣다)", "들으면서", ["듣으면서", "듣면서", "들면서"], "듣다 tak beraturan ㄷ → 들으면서."],
    ],
  },

  "2:-는데/-(으)ㄴ데": {
    form: [
      "Kata kerja + -는데: 가는데, 먹는데",
      "Kata sifat tanpa batchim + -ㄴ데 (예쁜데), berbatchim + -은데 (작은데)",
      "있다/없다 + -는데; lampau -았/었는데; kata benda + 인데 (학생인데)",
      "Fungsi: memberi latar sebelum permintaan atau pertanyaan, atau kontras 'tapi'",
    ],
    examples: [
      ["이 옷은 {예쁜데} 좀 비싸요.", "Baju ini cantik, tapi agak mahal."],
      ["저는 {신입 사원인데} 잘 부탁드립니다.", "Saya karyawan baru, mohon bimbingannya."],
      ["어제 콘서트에 {갔는데} 정말 좋았어요.", "Kemarin saya ke konser, dan bagus sekali."],
      ["배가 {고픈데} 뭐 먹을까요?", "Saya lapar nih, mau makan apa?"],
      ["지금 밖에 {나가는데} 같이 갈래요?", "Saya mau keluar nih, mau ikut?"],
    ],
    compare: [
      ["-지만", "-지만 tegas menyatakan kontras; -는데 lebih lembut dan sering hanya memberi latar."],
      ["-(으)ㄴ/는데요", "Diletakkan di akhir kalimat untuk tanggapan halus: 잘 모르겠는데요."],
    ],
    mistakes: [
      ["날씨가 좋는데 산책할까요?", "날씨가 좋은데 산책할까요?", "Kata sifat memakai -(으)ㄴ데."],
      ["저는 학생는데 아르바이트를 해요.", "저는 학생인데 아르바이트를 해요.", "Kata benda + 인데."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II sebagai pembuka permintaan. Di bacaan, -는데 sering menjadi petunjuk kontras.",
    drills: [
      ["날씨가 ___ 산책할까요? (좋다)", "좋은데", ["좋는데", "좋인데", "좋아는데"], "Kata sifat berbatchim + 은데."],
      ["지금 회의 ___ 나중에 전화할게요. (중이다)", "중인데", ["중는데", "중이는데", "중은데"], "Kata benda + 인데."],
      ["어제 그 영화를 ___ 정말 재미있었어요. (보다)", "봤는데", ["본는데", "봤은데", "보았인데"], "Lampau + 는데: 봤는데."],
    ],
  },

  "2:-는/-(으)ㄴ/-(으)ㄹ (kata kerja + benda)": {
    form: [
      "Sekarang: batang + -는 (보는 영화, 먹는 음식)",
      "Lampau: tanpa batchim + -ㄴ (본 영화), berbatchim + -은 (먹은 음식)",
      "Akan: tanpa batchim + -ㄹ (볼 영화), berbatchim + -을 (먹을 음식)",
      "Batchim ㄹ: ㄹ hilang pada -는/-ㄴ (사는 곳, 만든 빵), tetap pada -ㄹ (만들 빵)",
    ],
    examples: [
      ["지금 {듣는} 노래가 뭐예요?", "Lagu yang sedang kamu dengarkan apa?"],
      ["내일 {할} 일이 많아요.", "Pekerjaan yang harus dilakukan besok banyak."],
      ["제가 {만든} 케이크예요.", "Ini kue yang saya buat."],
      ["제가 {좋아하는} 가수는 이 그룹 메인보컬이에요.", "Penyanyi yang saya sukai adalah main vocal grup ini."],
      ["어제 {본} 뮤직비디오가 정말 멋있었어요.", "Music video yang saya tonton kemarin keren sekali."],
    ],
    compare: [
      ["-(으)ㄴ (kata sifat + benda)", "Kata sifat hanya memakai -(으)ㄴ untuk sekarang: 예쁜 옷."],
    ],
    mistakes: [
      ["어제 보는 영화가 재미있었어요.", "어제 본 영화가 재미있었어요.", "Kejadian lampau memakai -(으)ㄴ."],
      ["제가 사은 집", "제가 사는 집", "살다: ㄹ hilang sebelum -는 → 사는."],
    ],
    topik: "Dasar kalimat panjang di bacaan TOPIK II. Soal tata bahasa sering menguji pilihan -는/-(으)ㄴ/-(으)ㄹ sesuai waktu.",
    drills: [
      ["어제 ___ 음식이 맛있었어요. (먹다)", "먹은", ["먹는", "먹을", "먹었은"], "Lampau → 먹은."],
      ["다음 주에 ___ 책을 샀어요. (읽다)", "읽을", ["읽은", "읽는", "읽ㄹ"], "Akan → 읽을."],
      ["제가 ___ 동네는 조용해요. (살다)", "사는", ["살는", "살을", "살은"], "Sekarang + batchim ㄹ hilang → 사는."],
    ],
  },

  "2:-아/어 보다": {
    form: [
      "Bentuk -아/어 + 보다: 먹어 보다, 가 보다, 해 보다",
      "Arti: mencoba (melakukan)",
      "-아/어 보세요 = cobalah (saran); -아/어 봤어요 = sudah pernah mencoba",
    ],
    examples: [
      ["이 옷 {입어 봐도} 돼요?", "Boleh saya coba baju ini?"],
      ["한국에서 한복을 {입어 봤어요}.", "Saya pernah mencoba memakai hanbok di Korea."],
      ["새 앨범 {들어 보세요}.", "Coba dengarkan album barunya."],
      ["제가 한번 {해 볼게요}.", "Saya coba sekali, ya."],
      ["이 떡볶이 한번 {먹어 보세요}.", "Cobalah tteokbokki ini."],
    ],
    compare: [
      ["-아/어 본 적이 있다/없다", "Menekankan pengalaman 'pernah' atau 'belum pernah'."],
    ],
    mistakes: [
      ["먹어요 보세요.", "먹어 보세요.", "Pakai bentuk -아/어, bukan -아요/어요."],
      ["이 노래를 들으 보세요.", "이 노래를 들어 보세요.", "듣다 tak beraturan ㄷ: 들어 보세요."],
    ],
    topik: "Muncul di dialog listening (saran untuk mencoba sesuatu) dan soal tata bahasa TOPIK II.",
    drills: [
      ["이 김치 한번 ___. (먹다)", "먹어 보세요", ["먹아 보세요", "먹어요 보세요", "먹으 보세요"], "먹 + 어 보세요."],
      ["이 셔츠를 ___ 돼요? (입다)", "입어 봐도", ["입아 봐도", "이워 봐도", "입어 보아요도"], "입다 beraturan → 입어 봐도."],
    ],
  },

  "2:-아/어 본 적이 있다/없다": {
    form: [
      "Bentuk -아/어 + 본 적이 있다: 가 본 적이 있어요",
      "Belum pernah: -아/어 본 적이 없어요",
      "Versi tanpa 보다: -(으)ㄴ 적이 있다 (간 적이 있어요)",
      "Arti: pengalaman pernah/belum pernah",
    ],
    examples: [
      ["김치를 직접 {만들어 본 적이 없어요}.", "Saya belum pernah membuat kimchi sendiri."],
      ["콘서트에서 그 가수를 {본 적이 있어요}.", "Saya pernah melihat penyanyi itu di konser."],
      ["외국 회사에서 {일해 본 적이 있습니까}?", "Apakah Anda pernah bekerja di perusahaan asing?"],
      ["번지점프를 {해 본 적이 없어요}.", "Saya belum pernah bungee jumping."],
      ["한국에 {가 본 적이 있어요}?", "Pernah ke Korea?"],
    ],
    compare: [
      ["-아/어 보다", "-아/어 보다 = mencoba; -아/어 본 적이 있다 = pengalaman."],
    ],
    mistakes: [
      ["한국에 가는 적이 있어요.", "한국에 가 본 적이 있어요.", "Pengalaman memakai bentuk -(으)ㄴ 적, bukan -는 적."],
      ["저는 서울에 살아 본 적이 안 있어요.", "저는 서울에 살아 본 적이 없어요.", "Negatifnya 없다."],
    ],
    topik: "Pertanyaan pengalaman sering di listening dan di wawancara kerja (… 해 본 적이 있습니까?).",
    drills: [
      ["저는 비행기를 ___. (타다, belum pernah)", "타 본 적이 없어요", ["타아 본 적이 없어요", "타 본 적이 안 있어요", "타는 적이 없어요"], "타 + 본 적이 없어요."],
      ["한국 음식을 ___? (만들다, pernah)", "만들어 본 적이 있어요", ["만들 본 적이 있어요", "만들아 본 적이 있어요", "만드는 적이 있어요"], "만들어 + 본 적이 있어요."],
    ],
  },

  "2:-아야/어야 하다": {
    form: [
      "Bentuk -아/어 + 야 하다: 가야 해요, 먹어야 해요, 해야 해요",
      "-아/어야 되다 sama artinya, lebih sering di percakapan",
      "Lampau: -아/어야 했어요",
      "Kata benda: -이어야/여야 하다",
    ],
    examples: [
      ["아침 일곱 시까지 {출근해야 돼요}.", "Saya harus masuk kerja paling lambat jam tujuh pagi."],
      ["건강을 위해 물을 많이 {마셔야 해요}.", "Demi kesehatan, kita harus banyak minum air."],
      ["어제는 늦게까지 {일해야 했어요}.", "Kemarin saya harus bekerja sampai larut."],
      ["토픽 4급 이상이 {있어야 해요}.", "Harus punya TOPIK level 4 ke atas."],
      ["내일까지 보고서를 {내야 해요}.", "Saya harus menyerahkan laporan paling lambat besok."],
    ],
    compare: [
      ["-지 않아도 되다", "Lawannya: tidak perlu."],
      ["-아도/어도 되다", "-아도 되다 = boleh (izin), bukan harus."],
    ],
    mistakes: [
      ["가야요 해요.", "가야 해요.", "Bentuknya -아/어야 + 하다."],
      ["먹아야 해요.", "먹어야 해요.", "Aturan vokalnya sama dengan -아요/어요."],
    ],
    topik: "Sangat sering di listening TOPIK (apa yang harus dilakukan pria/wanita) dan bacaan tentang aturan.",
    drills: [
      ["내일까지 이 책을 ___. (읽다)", "읽어야 해요", ["읽아야 해요", "읽야 해요", "읽어요야 해요"], "읽 + 어야 해요."],
      ["오늘은 일찍 ___. (자다)", "자야 해요", ["자아야 해요", "잘야 해요", "자어야 해요"], "자 + 아야 → 자야 해요."],
    ],
  },

  "2:-아도/어도 되다": {
    form: [
      "Bentuk -아/어 + 도 되다: 가도 돼요, 먹어도 돼요, 해도 돼요",
      "Meminta izin: -아/어도 돼요? atau lebih halus -아/어도 될까요?",
      "Kata benda: -이어도/여도 되다 (현금이어도 돼요)",
    ],
    examples: [
      ["창문을 {열어도 돼요}?", "Boleh saya buka jendelanya?"],
      ["오늘은 일찍 {퇴근해도 돼요}.", "Hari ini boleh pulang lebih awal."],
      ["이 자리에 {앉아도 될까요}?", "Bolehkah saya duduk di sini?"],
      ["질문은 영어로 {해도 됩니다}.", "Pertanyaan boleh diajukan dalam bahasa Inggris."],
      ["여기서 사진을 {찍어도 돼요}?", "Boleh foto di sini?"],
    ],
    compare: [
      ["-(으)면 안 되다", "Lawannya: tidak boleh."],
      ["-(으)ㄹ 수 있다/없다", "-(으)ㄹ 수 있다 = bisa (kemampuan); -아도 되다 = boleh (izin)."],
    ],
    mistakes: [
      ["앉어도 돼요?", "앉아도 돼요?", "앉 bervokal ㅏ → 앉아도."],
      ["여기서 사진을 찍어 돼요?", "여기서 사진을 찍어도 돼요?", "Jangan lupa 도: -아/어도 되다."],
    ],
    topik: "Dialog listening TOPIK I–II tentang izin; soal membaca tentang peraturan.",
    drills: [
      ["이 펜을 ___? (쓰다)", "써도 돼요", ["쓰어도 돼요", "써 돼요", "쓰도 돼요"], "쓰다 tak beraturan ㅡ → 써도 돼요."],
      ["여기에 ___? (앉다)", "앉아도 돼요", ["앉어도 돼요", "앉도 돼요", "앉으도 돼요"], "앉 bervokal ㅏ → 앉아도 돼요."],
    ],
  },

  "2:-(으)면 안 되다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -면 안 되다: 가면 안 돼요, 열면 안 돼요",
      "Batang berbatchim lain + -으면 안 되다: 먹으면 안 돼요",
      "Arti: tidak boleh (larangan atau aturan)",
    ],
    examples: [
      ["여기서 사진을 {찍으면 안 돼요}.", "Tidak boleh memotret di sini."],
      ["회의에 {늦으면 안 됩니다}.", "Tidak boleh terlambat rapat."],
      ["공연 중에 자리에서 {일어나면 안 돼요}.", "Selama pertunjukan tidak boleh berdiri dari kursi."],
      ["이 문은 {열면 안 돼요}.", "Pintu ini tidak boleh dibuka."],
      ["수업 시간에 {떠들면 안 돼요}.", "Tidak boleh ribut saat pelajaran."],
    ],
    compare: [
      ["-아도/어도 되다", "Lawannya: boleh."],
      ["-지 마세요", "-지 마세요 = perintah langsung 'jangan'."],
    ],
    mistakes: [
      ["먹면 안 돼요.", "먹으면 안 돼요.", "Batang berbatchim + -으면."],
      ["가면 안 해요.", "가면 안 돼요.", "Bentuknya 안 되다, bukan 안 하다."],
    ],
    topik: "Bacaan TOPIK tentang aturan fasilitas dan dialog listening tentang larangan.",
    drills: [
      ["도서관에서 음식을 ___. (먹다)", "먹으면 안 돼요", ["먹면 안 돼요", "먹으면 안 해요", "먹어면 안 돼요"], "Berbatchim + 으면 안 돼요."],
      ["운전할 때 휴대폰을 ___. (보다)", "보면 안 돼요", ["보으면 안 돼요", "봐면 안 돼요", "보면 안 대요"], "Tanpa batchim + 면 안 돼요. Ejaan 돼요, bukan 대요."],
    ],
  },

  "2:-지 않아도 되다": {
    form: [
      "Batang + -지 않아도 되다: 가지 않아도 돼요",
      "Sama artinya: 안 + -아/어도 되다 (안 가도 돼요)",
      "Arti: tidak perlu / tidak harus",
    ],
    examples: [
      ["오늘은 숙제를 {하지 않아도 돼요}.", "Hari ini tidak perlu mengerjakan PR."],
      ["걱정 {안 해도 돼요}.", "Tidak perlu khawatir."],
      ["정장을 {입지 않아도 됩니다}.", "Tidak perlu memakai jas."],
      ["예약은 {안 해도 돼요}.", "Tidak perlu reservasi."],
      ["내일은 회사에 {오지 않아도 돼요}.", "Besok tidak perlu datang ke kantor."],
    ],
    compare: [
      ["-아야/어야 하다", "Lawannya: harus."],
      ["-(으)면 안 되다", "-(으)면 안 되다 = tidak boleh; -지 않아도 되다 = tidak perlu (boleh tidak dilakukan)."],
    ],
    mistakes: [
      ["(maksud: tidak perlu datang) 내일 오면 안 돼요.", "내일 오지 않아도 돼요.", "'Tidak boleh' dan 'tidak perlu' artinya sangat berbeda."],
      ["가지 안아도 돼요.", "가지 않아도 돼요.", "Ejaan 않아도 (dari 않다)."],
    ],
    topik: "Listening TOPIK II: membedakan 'harus', 'tidak perlu', dan 'tidak boleh' sering menentukan jawaban.",
    drills: [
      ["오늘은 일찍 ___. (일어나다, tidak perlu)", "일어나지 않아도 돼요", ["일어나지 안아도 돼요", "일어나면 안 돼요", "일어나지 않어도 돼요"], "Tidak perlu → -지 않아도 돼요."],
      ["돈을 ___. 무료예요. (내다, tidak perlu)", "안 내도 돼요", ["안 내야 돼요", "내지 안아도 돼요", "내도 안 돼요"], "Tidak perlu → 안 + -아/어도 돼요."],
    ],
  },

  "2:-(으)ㄹ게요": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ게요: 가다 → 갈게요, 만들다 → 만들게요",
      "Batang berbatchim lain + -을게요: 먹다 → 먹을게요",
      "Subjek selalu 'saya'; janji atau niat yang memperhatikan lawan bicara",
      "Formal: -겠습니다",
    ],
    examples: [
      ["제가 {도와드릴게요}.", "Saya bantu, ya."],
      ["내일까지 꼭 {보낼게요}.", "Saya pasti kirim paling lambat besok."],
      ["다음에는 늦지 {않을게요}.", "Lain kali saya tidak akan terlambat."],
      ["저는 아메리카노 {마실게요}.", "Saya pesan americano saja."],
      ["도착하면 제가 {연락할게요}.", "Kalau sudah sampai, saya akan hubungi."],
    ],
    compare: [
      ["-(으)ㄹ 거예요", "-(으)ㄹ 거예요 = rencana netral; -(으)ㄹ게요 = janji atau niat yang ditujukan ke lawan bicara."],
      ["-(으)ㄹ래요", "-(으)ㄹ래요 = keinginan saya; -(으)ㄹ게요 = keputusan atau janji saya."],
    ],
    mistakes: [
      ["친구가 갈게요.", "친구가 갈 거예요.", "-(으)ㄹ게요 hanya untuk subjek 'saya'."],
      ["제가 연락할께요.", "제가 연락할게요.", "Ejaan baku -ㄹ게요, bukan -ㄹ께요 (meski diucapkan [께])."],
    ],
    topik: "Dialog listening TOPIK: tanggapan berupa janji (… 할게요). Ejaan 할게요 dinilai di menulis.",
    drills: [
      ["내일 다시 ___. (오다)", "올게요", ["올께요", "오을게요", "와게요"], "Tanpa batchim + ㄹ게요."],
      ["제가 이 책을 ___. (읽다)", "읽을게요", ["읽게요", "읽을께요", "일글게요"], "Berbatchim + 을게요."],
    ],
  },

  "2:-(으)ㄹ래요": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ래요: 가다 → 갈래요, 만들다 → 만들래요",
      "Batang berbatchim lain + -을래요: 먹다 → 먹을래요",
      "Pernyataan: keinginan saya; pertanyaan: menanyakan keinginan lawan bicara",
      "Santai tapi sopan; ke atasan lebih baik -(으)시겠어요?",
    ],
    examples: [
      ["뭐 {마실래요}?", "Mau minum apa?"],
      ["주말에 같이 영화 {볼래요}?", "Akhir pekan mau nonton film bareng?"],
      ["오늘은 집에서 {쉴래요}.", "Hari ini saya mau istirahat di rumah."],
      ["저는 안 {갈래요}.", "Saya tidak mau pergi."],
      ["저는 비빔밥을 {먹을래요}.", "Saya mau makan bibimbap."],
    ],
    compare: [
      ["-(으)ㄹ까요?", "-(으)ㄹ까요? = bagaimana kalau kita …; -(으)ㄹ래요? = kamu mau …?"],
      ["-(으)ㄹ게요", "-(으)ㄹ게요 = janji kepada lawan bicara; -(으)ㄹ래요 = keinginan saya."],
    ],
    mistakes: [
      ["(ke direktur) 사장님, 커피 마실래요?", "사장님, 커피 드시겠어요?", "Ke atasan, -(으)ㄹ래요? terdengar terlalu santai."],
      ["저는 이거 먹래요.", "저는 이거 먹을래요.", "Batang berbatchim + -을래요."],
    ],
    topik: "Dialog listening TOPIK: menawarkan dan memilih (뭐 먹을래요?).",
    drills: [
      ["저는 김밥을 ___. (먹다)", "먹을래요", ["먹래요", "먹을레요", "먹ㄹ래요"], "Berbatchim + 을래요."],
      ["같이 산책___? (하다)", "할래요", ["하을래요", "할레요", "해래요"], "Tanpa batchim + ㄹ래요."],
    ],
  },

  "2:-겠-": {
    form: [
      "Batang + -겠-: 하겠습니다, 가겠어요",
      "Niat yang kuat (subjek saya, formal): 열심히 하겠습니다",
      "Dugaan dari yang dilihat atau didengar: 맛있겠어요, 힘들겠어요",
      "Ungkapan sopan yang sudah baku: 알겠습니다, 모르겠어요, 처음 뵙겠습니다",
    ],
    examples: [
      ["열심히 {하겠습니다}.", "Saya akan berusaha sebaik mungkin."],
      ["내일 다시 {연락드리겠습니다}.", "Besok saya akan menghubungi Anda lagi."],
      ["하루 종일 연습해서 {피곤하겠어요}.", "Seharian berlatih, pasti capek ya."],
      ["잘 {모르겠어요}.", "Saya kurang tahu."],
      ["와, {맛있겠어요}!", "Wah, kelihatannya enak!"],
    ],
    compare: [
      ["-(으)ㄹ 거예요", "-(으)ㄹ 거예요 = rencana netral; -겠- = niat yang lebih tegas dan formal, atau dugaan seketika."],
      ["-(으)ㄹ 것 같다", "Dugaan yang lebih lunak dan berdasarkan pertimbangan."],
    ],
    mistakes: [
      ["(melihat makanan) 맛있을 거예요!", "맛있겠어요!", "Dugaan langsung dari yang dilihat memakai -겠-."],
      ["(saat wawancara) 열심히 할 거예요.", "열심히 하겠습니다.", "Untuk menyatakan tekad secara formal, -겠습니다 jauh lebih tepat."],
    ],
    topik: "Pengumuman (곧 출발하겠습니다), wawancara, dan tanggapan simpati di listening TOPIK II.",
    drills: [
      ["(melihat kue) 와, ___! (맛있다)", "맛있겠어요", ["맛있을게요", "맛있겠아요", "맛있겠어서요"], "Dugaan dari yang dilihat → 맛있겠어요."],
      ["(wawancara) 앞으로 최선을 ___. (다하다)", "다하겠습니다", ["다할게습니다", "다하겠어습니다", "다할겠습니다"], "Tekad formal → 다하겠습니다."],
    ],
  },

  "2:-네요": {
    form: [
      "Batang + -네요: 좋네요, 덥네요, 잘하네요",
      "Batchim ㄹ hilang: 살다 → 사네요, 멀다 → 머네요",
      "Kata benda: -(이)네요 (학생이네요, 가수네요)",
      "Arti: kagum atau baru menyadari sesuatu",
    ],
    examples: [
      ["오늘 날씨가 {좋네요}.", "Cuaca hari ini bagus, ya."],
      ["벌써 열두 시{네요}.", "Wah, sudah jam dua belas."],
      ["한국어를 정말 {잘하시네요}.", "Bahasa Korea Anda bagus sekali, ya."],
      ["회사가 집에서 {머네요}.", "Kantornya jauh juga ya dari rumah."],
      ["노래를 정말 {잘하네요}.", "Wah, nyanyinya bagus sekali ya."],
    ],
    compare: [
      ["-지요(죠)?", "-네요 = baru tahu atau kagum; -지요 = sudah sama-sama tahu, meminta persetujuan."],
    ],
    mistakes: [
      ["(memperkenalkan diri) 저는 학생이네요.", "저는 학생이에요.", "-네요 untuk hal yang baru disadari, bukan untuk memperkenalkan diri."],
      ["집이 멀네요.", "집이 머네요.", "Batchim ㄹ hilang sebelum ㄴ."],
    ],
    topik: "Dialog listening TOPIK: tanggapan perasaan pembicara; soal 'bagaimana perasaan wanita/pria'.",
    drills: [
      ["와, 이 노래 정말 ___. (좋다)", "좋네요", ["좋으네요", "좋아네요", "좋는네요"], "Batang + 네요."],
      ["여기서 회사까지 꽤 ___. (멀다)", "머네요", ["멀네요", "멀으네요", "멀어네요"], "Batchim ㄹ hilang → 머네요."],
    ],
  },

  "2:-지요(죠)?": {
    form: [
      "Batang + -지요? / disingkat -죠?: 덥죠?, 맛있죠?",
      "Kata benda: -(이)지요/죠 (학생이죠?, 가수죠?)",
      "Konfirmasi: '… kan?'; juga menyatakan hal yang wajar (그럼요, 좋죠)",
      "-(으)시죠 = ajakan atau saran sopan (커피 한잔하시죠, 이쪽으로 오시죠)",
      "Lampau: -았/었지요 (갔죠?)",
    ],
    examples: [
      ["이 노래 {좋죠}?", "Lagu ini bagus, kan?"],
      ["회의는 세 시{죠}?", "Rapatnya jam tiga, kan?"],
      ["어제 콘서트 {갔죠}?", "Kemarin kamu ke konser, kan?"],
      ["커피 {한잔하시죠}.", "Mari minum kopi dulu."],
      ["오늘 날씨가 {덥죠}?", "Hari ini panas, kan?"],
    ],
    compare: [
      ["-네요", "-네요 = baru tahu; -죠 = mengira lawan bicara sudah tahu atau setuju."],
    ],
    mistakes: [
      ["내일 회의가 있으죠?", "내일 회의가 있죠?", "Batang langsung + -죠, tanpa 으."],
      ["학생죠?", "학생이죠?", "Kata benda berbatchim + 이죠."],
    ],
    topik: "Dialog listening TOPIK: konfirmasi informasi (… 죠?).",
    drills: [
      ["이 김치 좀 ___? (맵다)", "맵죠", ["매우죠", "맵으죠", "매워죠"], "Batang + 죠."],
      ["저분이 새로 온 매니저___?", "죠", ["이에죠", "예죠", "요죠"], "Kata benda tanpa batchim + 죠."],
    ],
  },

  "2:-(으)ㄹ 때": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 때: 갈 때, 만들 때",
      "Batang berbatchim lain + -을 때: 먹을 때",
      "Lampau: -았/었을 때 (어렸을 때, 한국에 갔을 때)",
      "Kata benda + 때: 방학 때, 시험 때 (khusus 점심때 dan 저녁때 ditulis satu kata)",
    ],
    examples: [
      ["{피곤할 때} 이 노래를 들어요.", "Saat capek saya mendengarkan lagu ini."],
      ["한국에 {갔을 때} 친구를 많이 사귀었어요.", "Waktu ke Korea saya mendapat banyak teman."],
      ["{시간이 있을 때} 연락 주세요.", "Hubungi saya kalau sedang ada waktu."],
      ["{점심때} 같이 밥 먹어요.", "Ayo makan bareng waktu makan siang."],
      ["{어렸을 때} 피아노를 배웠어요.", "Waktu kecil saya belajar piano."],
    ],
    compare: [
      ["-(으)면", "-(으)면 = jika (syarat); -(으)ㄹ 때 = ketika (waktu)."],
      ["동안 / -는 동안", "-는 동안 = selama (durasi)."],
    ],
    mistakes: [
      ["어린 때 서울에 살았어요.", "어렸을 때 서울에 살았어요.", "Bentuk yang benar: 어렸을 때 atau 어릴 때. 어린 때 tidak dipakai."],
      ["밥을 먹ㄹ 때 이야기하지 마세요.", "밥을 먹을 때 이야기하지 마세요.", "Batang berbatchim + -을 때."],
    ],
    topik: "Bacaan dan listening TOPIK tentang pengalaman; menulis 52–54 (… 할 때 …).",
    drills: [
      ["___ 우산을 가져가세요. (비가 오다)", "비가 올 때", ["비가 오을 때", "비가 온 때", "비가 와 때"], "Tanpa batchim + ㄹ 때."],
      ["대학생___ 한국에 처음 갔어요. (lampau)", "이었을 때", ["였을 때", "이을 때", "일 때었어요"], "Kata benda berbatchim + 이었을 때."],
    ],
  },

  "2:동안 / -는 동안": {
    form: [
      "Kata benda waktu + 동안: 방학 동안, 3년 동안",
      "Kata kerja + -는 동안: 자는 동안, 기다리는 동안",
      "Arti: selama",
      "Subjek dua bagian kalimat boleh berbeda: 제가 요리하는 동안 동생은 청소했어요",
    ],
    examples: [
      ["{3년 동안} 한국어를 공부했어요.", "Saya belajar bahasa Korea selama tiga tahun."],
      ["{기다리는 동안} 커피 드세요.", "Silakan minum kopi selama menunggu."],
      ["제가 {운전하는 동안} 친구는 잤어요.", "Selama saya menyetir, teman saya tidur."],
      ["{휴가 동안} 부산에 다녀왔어요.", "Selama liburan saya pergi ke Busan."],
      ["{방학 동안} 아르바이트를 했어요.", "Selama liburan saya kerja paruh waktu."],
    ],
    compare: [
      ["-(으)면서", "-(으)면서 = sambil, subjek harus sama; -는 동안 = selama, subjek boleh berbeda."],
      ["-(으)ㄹ 때", "-(으)ㄹ 때 = saat; 동안 menekankan durasi."],
    ],
    mistakes: [
      ["자는 동안에서 꿈을 꿨어요.", "자는 동안 꿈을 꿨어요.", "동안 tidak memakai 에서."],
      ["기다린 동안 책을 읽었어요.", "기다리는 동안 책을 읽었어요.", "Kata kerja + -는 동안, walaupun kejadiannya lampau."],
    ],
    topik: "Bacaan dan listening TOPIK tentang durasi kegiatan; menulis 53 (… 동안 … 증가했다).",
    drills: [
      ["제가 ___ 동생이 청소했어요. (요리하다)", "요리하는 동안", ["요리한 동안", "요리하 동안", "요리하면서"], "Subjek berbeda → -는 동안."],
      ["여름 방학 ___ 한국에 있었어요.", "동안", ["동안에서", "을 동안", "는 동안"], "Kata benda waktu + 동안."],
    ],
  },

  "2:-아/어지다": {
    form: [
      "Kata sifat + -아/어지다: 따뜻하다 → 따뜻해지다, 크다 → 커지다",
      "Arti: menjadi (perubahan keadaan)",
      "Sering dalam bentuk lampau: -아/어졌어요",
      "Aturan vokal dan tak beraturan tetap berlaku: 덥다 → 더워지다, 예쁘다 → 예뻐지다",
    ],
    examples: [
      ["한국어 실력이 많이 {좋아졌어요}.", "Kemampuan bahasa Korea saya sudah jauh membaik."],
      ["요즘 일이 {많아졌어요}.", "Akhir-akhir ini pekerjaan jadi banyak."],
      ["가을이 되면 날씨가 {추워져요}.", "Kalau musim gugur tiba, cuacanya jadi dingin."],
      ["이 그룹이 해외에서 더 {유명해졌어요}.", "Grup ini jadi lebih terkenal di luar negeri."],
      ["날씨가 {따뜻해졌어요}.", "Cuacanya jadi hangat."],
    ],
    compare: [
      ["-게 되다", "-게 되다 = 'jadi/akhirnya' untuk situasi atau tindakan (kata kerja); -아/어지다 = perubahan sifat (kata sifat)."],
    ],
    mistakes: [
      ["날씨가 덥어졌어요.", "날씨가 더워졌어요.", "덥다 tak beraturan ㅂ: 더워졌어요."],
      ["방이 깨끗하졌어요.", "방이 깨끗해졌어요.", "하다 → 해 + 지다: 깨끗해졌어요."],
    ],
    topik: "Menulis 53 (deskripsi perubahan grafik: 많아졌다, 높아졌다) dan bacaan TOPIK II.",
    drills: [
      ["방이 ___. (깨끗하다, lampau)", "깨끗해졌어요", ["깨끗하졌어요", "깨끗해지었요", "깨끗하게졌어요"], "하다 → 해졌어요."],
      ["날씨가 많이 ___. (춥다, lampau)", "추워졌어요", ["춥어졌어요", "추와졌어요", "춥졌어요"], "춥다 → 추워 + 졌어요."],
    ],
  },

  "2:-게 되다": {
    form: [
      "Batang + -게 되다: 일하게 되다, 알게 되다",
      "Arti: jadi/akhirnya (karena keadaan, bukan semata-mata kehendak sendiri)",
      "Biasanya dalam bentuk lampau: -게 됐어요 / -게 되었습니다",
    ],
    examples: [
      ["이 드라마를 보고 한국어를 {좋아하게 됐어요}.", "Setelah menonton drama ini, saya jadi suka bahasa Korea."],
      ["다음 달부터 서울에서 {살게 됐어요}.", "Mulai bulan depan saya jadi tinggal di Seoul."],
      ["갑자기 출장을 {가게 됐어요}.", "Tiba-tiba saya harus pergi dinas."],
      ["친구 덕분에 그 가수를 {알게 됐어요}.", "Berkat teman, saya jadi tahu penyanyi itu."],
      ["한국 회사에서 {일하게 됐어요}.", "Saya jadi bekerja di perusahaan Korea."],
    ],
    compare: [
      ["-아/어지다", "-아/어지다 untuk perubahan sifat (kata sifat)."],
      ["-기로 하다", "-기로 하다 = memutuskan sendiri; -게 되다 = jadi karena keadaan."],
    ],
    mistakes: [
      ["(maksud: sudah jadi suka) 한국어를 좋아하게 돼요.", "한국어를 좋아하게 됐어요.", "Perubahan yang sudah terjadi memakai lampau 됐어요."],
      ["알게 됬어요.", "알게 됐어요.", "Ejaan yang benar 됐어요 (dari 되었어요), bukan 됬어요."],
    ],
    topik: "Muncul di bacaan narasi dan wawancara kerja (어떻게 이 일을 하게 되었습니까?).",
    drills: [
      ["친구 소개로 그 사람을 ___. (알다)", "알게 됐어요", ["알게 됬어요", "알아 됐어요", "알기 됐어요"], "Batang + 게 됐어요."],
      ["다음 달부터 마케팅팀에서 ___. (일하다)", "일하게 됐어요", ["일해게 됐어요", "일하게 됬어요", "일하기 됐어요"], "Batang + 게 됐어요."],
    ],
  },

  "2:-기로 하다": {
    form: [
      "Batang + -기로 하다: 공부하기로 하다, 가기로 하다",
      "Arti: memutuskan atau berjanji untuk …",
      "Biasanya dalam bentuk lampau: -기로 했어요",
      "Bisa juga keputusan bersama: 친구와 만나기로 했어요 (sudah janjian)",
    ],
    examples: [
      ["주말에 친구랑 {만나기로 했어요}.", "Akhir pekan saya janjian bertemu teman."],
      ["올해부터 운동을 {시작하기로 했어요}.", "Saya memutuskan mulai berolahraga tahun ini."],
      ["회사에서 신인 그룹을 {데뷔시키기로 했습니다}.", "Perusahaan memutuskan untuk mendebutkan grup baru."],
      ["커피를 {끊기로 했어요}.", "Saya memutuskan berhenti minum kopi."],
      ["매일 한국어를 {공부하기로 했어요}.", "Saya memutuskan belajar bahasa Korea setiap hari."],
    ],
    compare: [
      ["-(으)려고 하다", "-(으)려고 하다 = berniat (belum pasti); -기로 하다 = sudah memutuskan atau berjanji."],
      ["-게 되다", "-게 되다 = jadi karena keadaan."],
    ],
    mistakes: [
      ["(maksud: sudah memutuskan) 매일 운동하기로 해요.", "매일 운동하기로 했어요.", "Keputusan yang sudah dibuat biasanya lampau: 했어요."],
      ["친구를 만나로 했어요.", "친구를 만나기로 했어요.", "Bentuknya -기로."],
    ],
    topik: "Dialog listening TOPIK II: rencana yang sudah disepakati (… 하기로 했어요).",
    drills: [
      ["내년에 한국에서 ___. (살다)", "살기로 했어요", ["살게로 했어요", "사기로 했어요", "살로 했어요"], "Batang + 기로 했어요 (ㄹ tetap)."],
      ["오늘부터 다이어트를 ___. (하다)", "하기로 했어요", ["하게로 했어요", "할기로 했어요", "해기로 했어요"], "Batang + 기로 했어요."],
    ],
  },

  "2:-(으)려고 하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -려고 하다: 가려고 하다, 만들려고 하다",
      "Batang berbatchim lain + -으려고 하다: 먹으려고 하다",
      "Arti: berniat/bermaksud …; juga 'hampir/akan segera' (비가 오려고 해요)",
      "Lampau: -(으)려고 했어요 (tadinya mau …, tetapi)",
    ],
    examples: [
      ["주말에 대청소를 {하려고 해요}.", "Akhir pekan saya berniat bersih-bersih besar."],
      ["오늘 일찍 {자려고 했는데} 못 잤어요.", "Tadinya mau tidur cepat, tapi tidak bisa."],
      ["이번 방학에 운전을 {배우려고 해요}.", "Liburan ini saya berniat belajar menyetir."],
      ["버스가 곧 {출발하려고 해요}.", "Busnya sebentar lagi akan berangkat."],
      ["내년에 한국에 {가려고 해요}.", "Tahun depan saya berniat ke Korea."],
    ],
    compare: [
      ["-고 싶다", "-고 싶다 = ingin; -(으)려고 하다 = berniat (lebih konkret)."],
      ["-기로 하다", "-기로 하다 = sudah memutuskan."],
    ],
    mistakes: [
      ["친구를 만나으려고 해요.", "친구를 만나려고 해요.", "Tanpa batchim langsung + 려고."],
      ["다음 달에 이사를 할려고 해요.", "다음 달에 이사를 하려고 해요.", "Bentuk baku -려고, bukan -ㄹ려고 (walau sering terdengar di percakapan)."],
    ],
    topik: "Listening TOPIK II: rencana pembicara. Pilihan -려고 하다 vs -기로 하다 sering muncul.",
    drills: [
      ["다음 달에 이사를 ___. (하다)", "하려고 해요", ["할려고 해요", "하으려고 해요", "해려고 해요"], "Tanpa batchim + 려고 해요."],
      ["저녁에 김치찌개를 ___. (만들다)", "만들려고 해요", ["만들으려고 해요", "만드려고 해요", "만들러고 해요"], "Batchim ㄹ + 려고 해요."],
    ],
  },

  "2:-(으)려고": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -려고: 보려고, 만들려고",
      "Batang berbatchim lain + -으려고: 읽으려고",
      "Arti: supaya/untuk (tujuan); boleh dengan kata kerja apa pun",
      "Kalimat akhirnya tidak boleh berupa perintah atau ajakan",
    ],
    examples: [
      ["돈을 {모으려고} 아르바이트를 해요.", "Saya kerja paruh waktu untuk menabung."],
      ["콘서트 표를 {사려고} 아침부터 기다렸어요.", "Saya menunggu sejak pagi untuk membeli tiket konser."],
      ["{건강해지려고} 매일 걸어요.", "Saya berjalan kaki setiap hari supaya sehat."],
      ["선물을 {주려고} 케이크를 만들었어요.", "Saya membuat kue untuk diberikan sebagai hadiah."],
      ["한국 드라마를 {보려고} 한국어를 배워요.", "Saya belajar bahasa Korea supaya bisa menonton drama Korea."],
    ],
    compare: [
      ["-(으)러 가다/오다", "-(으)러 hanya dengan 가다/오다; -(으)려고 dengan kata kerja apa pun."],
      ["-(으)려면", "-(으)려면 = kalau mau …, diikuti syarat atau saran."],
    ],
    mistakes: [
      ["살을 빼려고 운동하세요.", "살을 빼려면 운동하세요.", "-(으)려고 tidak boleh diikuti perintah; pakai -(으)려면."],
      ["일찍 일어날려고 했어요.", "일찍 일어나려고 했어요.", "Bentuk baku -려고, bukan -ㄹ려고."],
    ],
    topik: "Soal tata bahasa TOPIK II: -(으)러 vs -(으)려고 vs -(으)려면.",
    drills: [
      ["시험에 ___ 열심히 공부해요. (합격하다)", "합격하려고", ["합격할려고", "합격하러", "합격하으려고"], "Tujuan + kata kerja bukan gerak → -려고."],
      ["책을 ___ 도서관에 갔어요. (읽다)", "읽으려고", ["읽려고", "읽을려고", "읽으러고"], "Berbatchim + 으려고."],
    ],
  },

  "2:-(으)려면": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -려면: 가려면, 만들려면",
      "Batang berbatchim lain + -으려면: 먹으려면",
      "Arti: kalau mau/ingin …; diikuti syarat, saran, atau cara",
      "Sering diakhiri -아/어야 하다, -(으)세요, -(으)면 돼요",
    ],
    examples: [
      ["토픽에서 좋은 점수를 {받으려면} 매일 공부해야 해요.", "Kalau mau dapat nilai bagus di TOPIK, harus belajar setiap hari."],
      ["이 일을 {하려면} 한국어를 잘해야 해요.", "Kalau mau mengerjakan pekerjaan ini, harus pandai bahasa Korea."],
      ["티켓을 {사려면} 앱에 가입하세요.", "Kalau mau membeli tiket, daftar dulu di aplikasinya."],
      ["회의실을 {쓰려면} 미리 예약해야 돼요.", "Kalau mau memakai ruang rapat, harus reservasi dulu."],
      ["명동에 {가려면} 몇 호선을 타야 해요?", "Kalau mau ke Myeongdong harus naik jalur berapa?"],
    ],
    compare: [
      ["-(으)면", "-(으)면 = jika (syarat umum); -(으)려면 = kalau berniat …"],
      ["-(으)려고", "-(으)려고 = supaya/untuk; tidak boleh diikuti perintah."],
    ],
    mistakes: [
      ["한국 회사에 들어가려고 토픽 4급이 필요해요.", "한국 회사에 들어가려면 토픽 4급이 필요해요.", "Untuk 'kalau mau …, perlu …' pakai -(으)려면."],
      ["먹려면 줄을 서야 해요.", "먹으려면 줄을 서야 해요.", "Batang berbatchim + -으려면."],
    ],
    topik: "Bacaan TOPIK II tentang prosedur (… 하려면 …해야 한다), dan pertanyaan arah di listening.",
    drills: [
      ["비자를 ___ 어떤 서류가 필요해요? (받다)", "받으려면", ["받려면", "받을려면", "받으려고"], "'Kalau mau' + syarat → 받으려면."],
      ["공항에 ___ 몇 번 버스를 타야 해요? (가다)", "가려면", ["갈려면", "가으려면", "가려고"], "'Kalau mau' + syarat → 가려면."],
    ],
  },

  "2:-기 때문에 / 때문에": {
    form: [
      "Batang + -기 때문에: 바쁘기 때문에, 먹기 때문에",
      "Lampau: -았/었기 때문에 (늦었기 때문에)",
      "Kata benda + 때문에: 시험 때문에, 비 때문에",
      "Kata benda sebagai keterangan sifat: -이기 때문에 (학생이기 때문에)",
      "Tidak diikuti perintah atau ajakan",
    ],
    examples: [
      ["길이 {막히기 때문에} 지하철을 타요.", "Karena jalanan macet, saya naik subway."],
      ["어제 늦게 {잤기 때문에} 피곤해요.", "Karena kemarin tidur larut, saya capek."],
      ["{비 때문에} 야외 공연이 취소됐습니다.", "Karena hujan, konser outdoor dibatalkan."],
      ["{외국인이기 때문에} 비자가 필요해요.", "Karena orang asing, saya butuh visa."],
      ["{시험 때문에} 요즘 바빠요.", "Akhir-akhir ini sibuk karena ujian."],
    ],
    compare: [
      ["-아서/어서 (sebab)", "-아서 netral dan sehari-hari, tidak memakai lampau; -기 때문에 lebih tegas dan boleh lampau."],
      ["-(으)니까", "-(으)니까 boleh diikuti perintah; -기 때문에 tidak."],
    ],
    mistakes: [
      ["비가 오기 때문에 우산을 가져가세요.", "비가 오니까 우산을 가져가세요.", "-기 때문에 tidak dipakai sebelum perintah."],
      ["시험이기 때문에 바빠요. (maksud: karena ada ujian)", "시험 때문에 바빠요.", "Untuk 'karena (benda)', cukup kata benda + 때문에."],
    ],
    topik: "Sering di esai TOPIK 53–54 untuk menyebut penyebab, dan soal tata bahasa (pilih -아서/-니까/-기 때문에).",
    drills: [
      ["감기 ___ 학교에 못 갔어요.", "때문에", ["기 때문에", "때문에서", "이라서때문에"], "Kata benda + 때문에."],
      ["어제 잠을 못 ___ 피곤해요. (자다, lampau)", "잤기 때문에", ["자기 때문에서", "잤어서 때문에", "잔기 때문에"], "Lampau + 기 때문에: 잤기 때문에."],
    ],
  },

  "2:-(으)ㄴ/는 것 같다": {
    form: [
      "Kata kerja (sekarang) + -는 것 같다: 오는 것 같다",
      "Kata kerja (lampau) + -(으)ㄴ 것 같다: 온 것 같다, 먹은 것 같다",
      "Kata sifat + -(으)ㄴ 것 같다: 바쁜 것 같다, 좋은 것 같다",
      "있다/없다 + -는 것 같다; kata benda + 인 것 같다",
      "Arti: sepertinya (dugaan), juga cara halus menyampaikan pendapat",
    ],
    examples: [
      ["민수 씨가 오늘 좀 {피곤한 것 같아요}.", "Minsu sepertinya agak capek hari ini."],
      ["팀장님은 벌써 {퇴근한 것 같아요}.", "Sepertinya manajer tim sudah pulang."],
      ["이 디자인이 더 {좋은 것 같아요}.", "Menurut saya desain ini lebih bagus."],
      ["저 사람이 새 {매니저인 것 같아요}.", "Sepertinya orang itu manajer yang baru."],
      ["밖에 비가 {오는 것 같아요}.", "Sepertinya di luar hujan."],
    ],
    compare: [
      ["-(으)ㄹ 것 같다", "-(으)ㄹ 것 같다 = sepertinya akan (masa depan) atau dugaan yang lebih tidak pasti."],
    ],
    mistakes: [
      ["밖에 비가 와는 것 같아요.", "밖에 비가 오는 것 같아요.", "Batang + -는 것 같다."],
      ["날씨가 좋는 것 같아요.", "날씨가 좋은 것 같아요.", "Kata sifat memakai -(으)ㄴ 것 같다."],
    ],
    topik: "Sangat sering di listening TOPIK II (dugaan dan pendapat), juga cara sopan menyampaikan opini saat wawancara.",
    drills: [
      ["민지 씨는 지금 ___. (바쁘다)", "바쁜 것 같아요", ["바쁘는 것 같아요", "바빤 것 같아요", "바쁘은 것 같아요"], "Kata sifat + ㄴ 것 같아요."],
      ["동생은 벌써 ___. (자다, lampau)", "잔 것 같아요", ["잤는 것 같아요", "잔는 것 같아요", "자은 것 같아요"], "Lampau → 잔 것 같아요."],
    ],
  },

  "2:-(으)ㄹ 것 같다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ 것 같다: 올 것 같다, 만들 것 같다",
      "Batang berbatchim lain + -을 것 같다: 많을 것 같다",
      "Arti: sepertinya akan … (dugaan masa depan) atau dugaan yang kurang pasti",
      "Juga cara halus menolak: 못 갈 것 같아요",
    ],
    examples: [
      ["이번 앨범은 인기가 {많을 것 같아요}.", "Album kali ini sepertinya akan populer."],
      ["죄송하지만 오늘은 {못 갈 것 같아요}.", "Maaf, sepertinya hari ini saya tidak bisa datang."],
      ["이 일은 오늘 안에 {끝날 것 같아요}.", "Pekerjaan ini sepertinya selesai hari ini."],
      ["지금 출발하면 늦지 {않을 것 같아요}.", "Kalau berangkat sekarang, sepertinya tidak akan terlambat."],
      ["내일은 비가 {올 것 같아요}.", "Sepertinya besok akan hujan."],
    ],
    compare: [
      ["-(으)ㄴ/는 것 같다", "Dugaan tentang sekarang atau lampau; -(으)ㄹ 것 같다 tentang masa depan."],
      ["-겠-", "-겠- = dugaan seketika dari yang dilihat (맛있겠어요)."],
    ],
    mistakes: [
      ["(maksud: besok akan hujan) 내일 비가 오는 것 같아요.", "내일 비가 올 것 같아요.", "Masa depan memakai -(으)ㄹ 것 같다."],
      ["사람이 많을 거 같어요.", "사람이 많을 거 같아요.", "같다 → 같아요 (bukan 같어요). 거 adalah bentuk lisan dari 것 dan boleh dipakai."],
    ],
    topik: "Listening TOPIK II: prediksi pembicara dan cara halus menolak ajakan (못 갈 것 같아요).",
    drills: [
      ["하늘을 보니까 곧 눈이 ___. (오다)", "올 것 같아요", ["오을 것 같아요", "올 것 같어요", "올 거 같애요"], "Tanpa batchim + ㄹ 것 같아요."],
      ["이 영화는 ___. (재미있다)", "재미있을 것 같아요", ["재미있ㄹ 것 같아요", "재미있을 것 같어요", "재미있을 거 같애요"], "Berbatchim + 을 것 같아요."],
    ],
  },

  "2:-기 쉽다/어렵다": {
    form: [
      "Batang + -기 쉽다/어렵다: 배우기 쉽다, 외우기 어렵다",
      "Pola serupa: -기 좋다, -기 편하다, -기 힘들다",
      "Arti: mudah/sulit untuk …",
    ],
    examples: [
      ["한글은 {배우기 쉬워요}.", "Hangul mudah dipelajari."],
      ["이 신발은 {걷기 편해요}.", "Sepatu ini nyaman untuk berjalan."],
      ["이 앱은 {사용하기 쉬워요}.", "Aplikasi ini mudah digunakan."],
      ["이 노래는 너무 높아서 {부르기 힘들어요}.", "Lagu ini terlalu tinggi, jadi sulit dinyanyikan."],
      ["이 단어는 {외우기 어려워요}.", "Kata ini sulit dihafal."],
    ],
    compare: [
      ["-는 것", "-는 것 lebih umum: 외우는 것이 어려워요. -기 + kata sifat lebih ringkas."],
    ],
    mistakes: [
      ["이 단어는 외우는 어려워요.", "이 단어는 외우기 어려워요.", "Pakai -기 langsung sebelum 어렵다."],
      ["배우기 쉽어요.", "배우기 쉬워요.", "쉽다 tak beraturan ㅂ."],
    ],
    topik: "Bacaan TOPIK (ulasan produk atau tempat) dan menulis 51–52.",
    drills: [
      ["이 책은 글씨가 커서 ___. (읽다, mudah)", "읽기 쉬워요", ["읽기 쉽어요", "읽는 쉬워요", "읽어기 쉬워요"], "Batang + 기 쉬워요."],
      ["이 단어는 ___. (발음하다, sulit)", "발음하기 어려워요", ["발음하기 어렵어요", "발음해기 어려워요", "발음하는 어려워요"], "Batang + 기 어려워요."],
    ],
  },

  "2:-는 게 어때요?": {
    form: [
      "Batang kata kerja + -는 게 어때요?: 쉬는 게 어때요?",
      "게 = 것이; formal: -는 것이 어떻습니까?",
      "Arti: bagaimana kalau … (saran halus)",
      "Negatif: -지 않는 게 어때요?",
    ],
    examples: [
      ["택시를 {타는 게 어때요}?", "Bagaimana kalau naik taksi?"],
      ["선배한테 {물어보는 게 어때요}?", "Bagaimana kalau tanya senior?"],
      ["이 부분은 다시 {확인하는 게 어떻습니까}?", "Bagaimana kalau bagian ini diperiksa lagi?"],
      ["너무 늦었으니까 내일 {하는 게 어때요}?", "Sudah terlalu malam, bagaimana kalau besok saja?"],
      ["오늘은 좀 {쉬는 게 어때요}?", "Bagaimana kalau hari ini istirahat dulu?"],
    ],
    compare: [
      ["-(으)ㄹ까요?", "-(으)ㄹ까요? = ajakan 'kita'; -는 게 어때요? = saran untuk lawan bicara."],
    ],
    mistakes: [
      ["쉬어요 게 어때요?", "쉬는 게 어때요?", "Batang + -는 게."],
      ["병원에 간 게 어때요?", "병원에 가는 게 어때요?", "Saran untuk sekarang atau nanti memakai -는."],
    ],
    topik: "Dialog listening TOPIK II: saran pembicara (soal 'apa yang disarankan pria?').",
    drills: [
      ["피곤하면 일찍 ___? (자다)", "자는 게 어때요", ["잔 게 어때요", "자게 어때요", "자은 게 어때요"], "Batang + 는 게 어때요."],
      ["지하철을 ___? (타다)", "타는 게 어때요", ["타게 어때요", "탄 게 어때요", "타어 게 어때요"], "Batang + 는 게 어때요."],
    ],
  },

  "2:-(으)ㄴ 지 ~ 되다": {
    form: [
      "Batang tanpa batchim + -ㄴ 지: 오다 → 온 지; batchim ㄹ hilang: 살다 → 산 지",
      "Batang berbatchim lain + -은 지: 먹다 → 먹은 지",
      "Pola: -(으)ㄴ 지 + jangka waktu + 되다/넘다/지나다",
      "Arti: sudah … (lamanya) sejak …",
      "지 di sini ditulis terpisah (온 지, bukan 온지)",
    ],
    examples: [
      ["서울에 {온 지} 6개월이 됐어요.", "Sudah enam bulan sejak saya datang ke Seoul."],
      ["이 회사에서 {일한 지} 3년이 넘었어요.", "Sudah lebih dari tiga tahun saya bekerja di perusahaan ini."],
      ["{데뷔한 지} 벌써 10년이 됐어요.", "Sudah sepuluh tahun sejak debut."],
      ["밥을 {먹은 지} 한 시간밖에 안 됐어요.", "Baru satu jam sejak makan."],
      ["한국어를 {배운 지} 1년이 됐어요.", "Sudah setahun saya belajar bahasa Korea."],
    ],
    compare: [
      ["동안 / -는 동안", "동안 = selama (durasi kegiatan); -(으)ㄴ 지 = sejak (waktu yang berlalu setelah kejadian)."],
    ],
    mistakes: [
      ["한국어를 배우는 지 1년이 됐어요.", "한국어를 배운 지 1년이 됐어요.", "Pakai bentuk -(으)ㄴ 지."],
      ["한국에 온지 1년 됐어요.", "한국에 온 지 1년 됐어요.", "지 di sini kata benda terpisah, jadi ditulis dengan spasi (띄어쓰기)."],
    ],
    topik: "Pertanyaan umum di wawancara (한국어를 공부한 지 얼마나 됐어요?) dan listening TOPIK. Spasi 온 지 sering salah di menulis.",
    drills: [
      ["한국에 ___ 2년이 됐어요. (살다)", "산 지", ["살은 지", "사는 지", "산지"], "ㄹ hilang → 산 지, dengan spasi."],
      ["이 노래가 ___ 일주일이 됐어요. (나오다)", "나온 지", ["나오는 지", "나왔은 지", "나온지"], "Tanpa batchim + ㄴ 지, dengan spasi."],
    ],
  },

  "2:-거나": {
    form: [
      "Batang + -거나: 보거나, 먹거나",
      "Arti: atau (memilih satu kegiatan atau keadaan)",
      "Untuk kata benda pakai (이)나",
    ],
    examples: [
      ["모르는 게 있으면 {전화하거나} 메일을 보내세요.", "Kalau ada yang belum dimengerti, telepon atau kirim email."],
      ["스트레스를 받으면 노래를 {부르거나} 춤을 춰요.", "Kalau stres, saya bernyanyi atau menari."],
      ["점심에는 김밥을 {먹거나} 라면을 먹어요.", "Makan siang saya makan kimbap atau ramyeon."],
      ["주말에 {쉬거나} 친구를 만나요.", "Akhir pekan saya istirahat atau bertemu teman."],
      ["주말에는 영화를 {보거나} 쉬어요.", "Akhir pekan saya nonton film atau istirahat."],
    ],
    compare: [
      ["(이)나", "(이)나 untuk kata benda: 커피나 차."],
    ],
    mistakes: [
      ["영화나 봐요 쉬어요.", "영화를 보거나 쉬어요.", "Untuk kegiatan (kata kerja), pakai -거나."],
      ["책을 읽나 음악을 들어요.", "책을 읽거나 음악을 들어요.", "Kata kerja memakai -거나, bukan -나."],
    ],
    topik: "Soal tata bahasa TOPIK II dan bacaan tentang kebiasaan.",
    drills: [
      ["시간이 있으면 책을 ___ 운동해요. (읽다)", "읽거나", ["읽나", "읽거니", "읽으거나"], "Batang + 거나."],
      ["궁금한 점은 ___ 이메일로 문의하세요. (전화하다)", "전화하거나", ["전화하나", "전화해거나", "전화하거니"], "Batang + 거나."],
    ],
  },

  "2:(이)나": {
    form: [
      "Kata benda tanpa batchim + 나: 커피나, 차나",
      "Kata benda berbatchim + 이나: 빵이나, 책이나",
      "Arti: atau (memilih benda)",
      "Arti lain: sebanyak (kagum akan jumlah yang besar): 세 시간이나 기다렸어요",
    ],
    examples: [
      ["주말에 {영화나} 공연을 보고 싶어요.", "Akhir pekan saya ingin menonton film atau pertunjukan."],
      ["{빵이나} 과자를 사 올게요.", "Saya akan beli roti atau camilan."],
      ["{카톡이나} 이메일로 연락 주세요.", "Hubungi saya lewat KakaoTalk atau email."],
      ["티켓을 사려고 다섯 {시간이나} 기다렸어요.", "Saya menunggu sampai lima jam untuk membeli tiket."],
      ["커피{나} 차 드릴까요?", "Mau kopi atau teh?"],
    ],
    compare: [
      ["-거나", "-거나 untuk kegiatan: 보거나 쉬어요."],
      ["하고/와/과/(이)랑", "하고 = 'dan' (keduanya); (이)나 = 'atau' (salah satu)."],
    ],
    mistakes: [
      ["빵나 우유를 주세요.", "빵이나 우유를 주세요.", "빵 berbatchim → 이나."],
      ["주말에 쉬나 놀아요.", "주말에 쉬거나 놀아요.", "Kata kerja memakai -거나."],
    ],
    topik: "Soal partikel TOPIK II; arti 'sebanyak' (… 이나) sering muncul di bacaan.",
    drills: [
      ["점심에 라면___ 김밥을 먹을까요?", "이나", ["나", "이거나", "하고나"], "라면 berbatchim → 이나."],
      ["사과___ 바나나를 사 오세요.", "나", ["이나", "거나", "이나나"], "사과 tanpa batchim → 나."],
    ],
  },

  "2:밖에 + negatif": {
    form: [
      "Kata benda + 밖에 + kalimat negatif (없다, 안, 못, 모르다)",
      "Arti: cuma/hanya, dengan nuansa 'kurang dari harapan'",
      "Tidak dipakai dengan kalimat positif",
    ],
    examples: [
      ["시험까지 일주일{밖에} 안 남았어요.", "Ujiannya tinggal seminggu lagi."],
      ["저는 한국어를 조금{밖에} 못해요.", "Saya cuma bisa sedikit bahasa Korea."],
      ["회의에 세 명{밖에} 안 왔어요.", "Yang datang rapat cuma tiga orang."],
      ["이 가수의 노래는 한 곡{밖에} 몰라요.", "Lagu penyanyi ini yang saya tahu cuma satu."],
      ["지갑에 천 원{밖에} 없어요.", "Di dompet cuma ada seribu won."],
    ],
    compare: [
      ["만", "만 bisa dengan kalimat positif; 밖에 wajib dengan kalimat negatif."],
    ],
    mistakes: [
      ["천 원밖에 있어요.", "천 원밖에 없어요. / 천 원만 있어요.", "밖에 harus diikuti kalimat negatif."],
      ["저는 한국어를 조금밖에 해요.", "저는 한국어를 조금밖에 못해요.", "Butuh kata negatif: 못, 안, atau 없다 (못해요 ditulis rapat untuk kemampuan)."],
    ],
    topik: "Soal tata bahasa TOPIK II (만 vs 밖에) dan bacaan.",
    drills: [
      ["냉장고에 우유가 한 병___ 없어요. (cuma ada satu botol)", "밖에", ["만", "을", "까지"], "'Cuma' + 없어요 → 밖에."],
      ["시간이 10분밖에 ___.", "안 남았어요", ["남았어요", "남아요", "많이 남았어요"], "밖에 harus diikuti kalimat negatif."],
    ],
  },

  "2:께서 / -(으)시-": {
    form: [
      "Subjek yang dihormati + 께서 (menggantikan 이/가), 께서는 (menggantikan 은/는)",
      "Kata kerja: batang + -(으)시-: 가시다, 읽으시다 → -(으)세요, -(으)셨어요",
      "Dipakai untuk orang tua, guru, atasan, dan pelanggan",
      "Tidak dipakai untuk diri sendiri",
    ],
    examples: [
      ["선생님{께서} 내일 {오세요}.", "Bapak/Ibu guru datang besok."],
      ["사장님{께서는} 지금 회의 {중이세요}.", "Direktur sedang rapat sekarang."],
      ["어머니{께서} 저에게 선물을 {주셨어요}.", "Ibu memberi saya hadiah."],
      ["손님, 어떤 걸로 {하시겠어요}?", "Mau pilih yang mana, Kak?"],
      ["할아버지{께서} 신문을 {읽으세요}.", "Kakek sedang membaca koran."],
    ],
    compare: [
      ["Kata hormat khusus (드시다/주무시다/계시다)", "Beberapa kata kerja punya bentuk hormat sendiri: 먹다 → 드시다."],
      ["에게/한테", "께 = 'kepada' (hormat); 께서 = subjek (hormat)."],
    ],
    mistakes: [
      ["저는 학생이세요.", "저는 학생이에요.", "Bentuk hormat tidak dipakai untuk diri sendiri."],
      ["할머니께서 집에 있으세요.", "할머니께서 집에 계세요.", "Untuk 'berada', bentuk hormatnya 계시다."],
    ],
    topik: "Bacaan dan listening TOPIK II; sangat penting untuk email bisnis dan berbicara dengan atasan di kantor.",
    drills: [
      ["아버지___ 회사에 가셨어요.", "께서", ["께", "한테서", "께서를"], "Subjek yang dihormati → 께서."],
      ["선생님께서 책을 ___. (읽다, hormat)", "읽으세요", ["읽세요", "읽어세요", "읽으시세요요"], "Berbatchim + 으세요."],
    ],
  },

  "2:Kata hormat khusus (드시다/주무시다/계시다)": {
    form: [
      "먹다/마시다 → 드시다 (잡수시다 lebih hormat)",
      "자다 → 주무시다",
      "있다 (berada) → 계시다; 있다 (punya) → 있으시다",
      "말하다 → 말씀하시다; 주다 → 드리다 (memberi kepada orang yang dihormati)",
      "Kata benda hormat: 이름 → 성함, 나이 → 연세, 집 → 댁, 밥 → 진지",
    ],
    examples: [
      ["할머니, 진지 {드세요}.", "Nenek, silakan makan."],
      ["아버지는 벌써 {주무세요}.", "Ayah sudah tidur."],
      ["선생님, 시간 {있으세요}?", "Bu guru, apakah ada waktu?"],
      ["팀장님께 서류를 {드렸어요}.", "Saya menyerahkan dokumen kepada manajer tim."],
      ["사장님은 지금 사무실에 {계세요}.", "Direktur sekarang ada di kantor."],
    ],
    compare: [
      ["께서 / -(으)시-", "Kata kerja biasa cukup ditambah -(으)시-; kata-kata ini punya bentuk khusus."],
    ],
    mistakes: [
      ["할아버지가 자세요.", "할아버지께서 주무세요.", "자다 → 주무시다 untuk orang yang dihormati."],
      ["사장님, 시간이 계세요?", "사장님, 시간이 있으세요?", "계시다 hanya untuk 'berada'; 'punya' memakai 있으시다."],
    ],
    topik: "Soal TOPIK II tentang bahasa hormat dan dialog listening dengan atasan atau pelanggan.",
    drills: [
      ["할머니는 지금 방에서 ___. (자다, hormat)", "주무세요", ["자세요", "주무셔세요", "자시세요"], "자다 → 주무시다."],
      ["사장님은 지금 회의실에 ___. (있다, hormat)", "계세요", ["있으세요", "있세요", "계셔세요"], "'Berada' untuk orang yang dihormati → 계세요."],
    ],
  },

  "2:-아/어 있다": {
    form: [
      "Kata kerja (biasanya intransitif atau pasif) + -아/어 있다: 열리다 → 열려 있다, 앉다 → 앉아 있다",
      "Arti: dalam keadaan … (hasil tindakan yang masih berlangsung)",
      "Hormat: -아/어 계시다 (앉아 계세요)",
    ],
    examples: [
      ["책상 위에 서류가 {놓여 있어요}.", "Di atas meja ada dokumen (tergeletak)."],
      ["벽에 포스터가 {붙어 있어요}.", "Poster tertempel di dinding."],
      ["팬들이 공연장 앞에 {서 있어요}.", "Para fans berdiri di depan venue."],
      ["할아버지께서 의자에 {앉아 계세요}.", "Kakek sedang duduk di kursi."],
      ["문이 {열려 있어요}.", "Pintunya terbuka."],
    ],
    compare: [
      ["-고 있다", "-고 있다 = sedang melakukan; -아/어 있다 = keadaan hasil. 문을 열고 있어요 (sedang membuka pintu) vs 문이 열려 있어요 (pintunya terbuka)."],
    ],
    mistakes: [
      ["(maksud: pintunya terbuka) 문이 열고 있어요.", "문이 열려 있어요.", "Keadaan hasil memakai bentuk pasif + -아/어 있다."],
      ["(maksud: sedang dalam posisi duduk) 의자에 앉고 있어요.", "의자에 앉아 있어요.", "Posisi duduk (keadaan) memakai -아/어 있다."],
    ],
    topik: "Soal TOPIK I–II dengan gambar tentang keadaan ruangan atau benda.",
    drills: [
      ["창문이 ___. (열리다)", "열려 있어요", ["열리 있어요", "열고 있어요", "열려 있아요"], "열리 + 어 → 열려 있어요."],
      ["사람들이 줄을 ___. (서다)", "서 있어요", ["서어 있어요", "선 있어요", "서 있아요"], "서 + 어 melebur → 서 있어요."],
    ],
  },

  "2:-아/어 주다": {
    form: [
      "Bentuk -아/어 + 주다: 도와주다, 가르쳐 주다, 사 주다",
      "Arti: melakukan sesuatu untuk orang lain",
      "Untuk orang yang dihormati: -아/어 드리다 (도와드리다)",
      "Permintaan: -아/어 주세요, -아/어 주시겠어요?",
    ],
    examples: [
      ["친구가 생일 선물을 {사 줬어요}.", "Teman membelikan saya hadiah ulang tahun."],
      ["제가 짐을 {들어 드릴게요}.", "Saya bawakan barangnya, ya."],
      ["엄마가 김밥을 {만들어 주셨어요}.", "Ibu membuatkan kimbap."],
      ["매니저님이 일정을 {알려 주셨어요}.", "Manajer memberi tahu jadwalnya."],
      ["선배가 길을 {가르쳐 줬어요}.", "Senior memberi tahu saya jalannya."],
    ],
    compare: [
      ["-아/어 주세요", "Bentuk permintaannya."],
    ],
    mistakes: [
      ["제가 할머니를 도와줬어요.", "제가 할머니를 도와드렸어요.", "Kepada orang yang dihormati, pakai -아/어 드리다."],
      ["친구가 저한테 가르쳐요 줬어요.", "친구가 저한테 가르쳐 줬어요.", "Pakai bentuk -아/어 sebelum 주다."],
    ],
    topik: "Bacaan dan listening TOPIK II tentang bantuan; -아/어 드리다 penting dalam bahasa kerja.",
    drills: [
      ["친구가 저에게 사진을 ___. (찍다)", "찍어 줬어요", ["찍아 줬어요", "찍어요 줬어요", "찍어 드렸어요"], "Teman untuk saya → -아/어 주다 (bukan 드리다)."],
      ["제가 선생님께 길을 ___. (안내하다)", "안내해 드렸어요", ["안내해 줬어요", "안내하 드렸어요", "안내해요 드렸어요"], "Saya untuk guru → -아/어 드리다."],
    ],
  },

  "2:-(으)ㄹ까 하다": {
    form: [
      "Batang tanpa batchim atau berbatchim ㄹ + -ㄹ까 하다: 볼까 하다, 만들까 하다",
      "Batang berbatchim lain + -을까 하다: 먹을까 하다",
      "Arti: kepikiran mau … (rencana yang belum pasti)",
      "Sering: -(으)ㄹ까 해요, -(으)ㄹ까 생각 중이에요",
    ],
    examples: [
      ["이번 휴가에 부산에 {갈까 해요}.", "Liburan ini kepikiran mau ke Busan."],
      ["저녁에 떡볶이를 {먹을까 해요}.", "Malam ini kepikiran mau makan tteokbokki."],
      ["머리를 짧게 {자를까 해요}.", "Kepikiran mau potong rambut pendek."],
      ["내년에 대학원에 {진학할까 해요}.", "Tahun depan kepikiran mau lanjut S2."],
      ["주말에 영화를 {볼까 해요}.", "Akhir pekan kepikiran mau nonton film."],
    ],
    compare: [
      ["-(으)려고 하다", "-(으)려고 하다 = niat yang lebih jelas; -(으)ㄹ까 하다 = masih kepikiran, belum pasti."],
      ["-기로 하다", "-기로 하다 = sudah diputuskan."],
    ],
    mistakes: [
      ["친구가 영화를 볼까 해요.", "친구가 영화를 보려고 해요.", "-(으)ㄹ까 하다 biasanya untuk rencana pembicara sendiri."],
      ["주말에 쉬을까 해요.", "주말에 쉴까 해요.", "Tanpa batchim langsung + ㄹ까."],
    ],
    topik: "Dialog listening TOPIK II: rencana pembicara yang belum pasti.",
    drills: [
      ["오늘은 집에서 ___. (쉬다)", "쉴까 해요", ["쉬을까 해요", "쉴카 해요", "쉬까 해요"], "Tanpa batchim + ㄹ까 해요."],
      ["점심에 비빔밥을 ___. (먹다)", "먹을까 해요", ["먹까 해요", "먹을카 해요", "먹어까 해요"], "Berbatchim + 을까 해요."],
    ],
  },

  "2:-(으)ㄴ/는데요": {
    form: [
      "Kata kerja + -는데요; kata sifat + -(으)ㄴ데요; kata benda + 인데요",
      "Lampau: -았/었는데요",
      "Fungsi: tanggapan halus, memberi latar sambil menunggu reaksi, atau menolak secara halus",
      "Di telepon: 여보세요, 리나인데요.",
    ],
    examples: [
      ["여보세요? 마케팅팀 {김지수인데요}.", "Halo? Saya Kim Jisu dari tim marketing."],
      ["그 일은 벌써 {끝났는데요}.", "Pekerjaan itu sudah selesai, lho."],
      ["이 옷은 저한테 좀 {작은데요}.", "Baju ini agak kecil untuk saya."],
      ["죄송하지만 그날은 약속이 {있는데요}.", "Maaf, hari itu saya ada janji."],
      ["저는 잘 {모르겠는데요}.", "Saya kurang tahu ya…"],
    ],
    compare: [
      ["-는데/-(으)ㄴ데", "Bentuk di tengah kalimat; -는데요 di akhir kalimat."],
      ["-네요", "-네요 = kagum/baru sadar; -는데요 = tanggapan dengan nuansa 'lho…' atau menunggu reaksi."],
    ],
    mistakes: [
      ["이 옷은 작는데요.", "이 옷은 작은데요.", "Kata sifat memakai -(으)ㄴ데요."],
      ["저는 학생는데요.", "저는 학생인데요.", "Kata benda + 인데요."],
    ],
    topik: "Sangat sering di dialog listening TOPIK II, terutama pembuka telepon dan penolakan halus.",
    drills: [
      ["이 가방은 좀 ___. (무겁다)", "무거운데요", ["무겁는데요", "무겁은데요", "무거워는데요"], "Kata sifat ㅂ → 무거운데요."],
      ["여보세요, 리나___.", "인데요", ["는데요", "은데요", "이는데요"], "Kata benda + 인데요."],
    ],
  },

  "2:처럼/같이": {
    form: [
      "Kata benda + 처럼/같이: 가수처럼, 꽃같이",
      "Arti: seperti",
      "같이 sebagai partikel ditulis menempel (꽃같이); 같이 sebagai kata keterangan berarti 'bersama' (같이 가요)",
      "Bentuk sebelum kata benda: … 같은 (가수 같은 사람)",
    ],
    examples: [
      ["아이{처럼} 웃어요.", "Dia tertawa seperti anak kecil."],
      ["오늘은 여름{같이} 더워요.", "Hari ini panas seperti musim panas."],
      ["저도 선배{처럼} 일을 잘하고 싶어요.", "Saya juga ingin bekerja dengan baik seperti senior."],
      ["얼음{처럼} 차가워요.", "Dingin seperti es."],
      ["가수{처럼} 노래를 잘해요.", "Dia pandai bernyanyi seperti penyanyi."],
    ],
    compare: [
      ["보다", "보다 = lebih daripada; 처럼 = sama seperti."],
    ],
    mistakes: [
      ["가수 같이 노래해요.", "가수같이 노래해요.", "같이 sebagai partikel 'seperti' ditulis menempel."],
      ["처럼 가수 노래해요.", "가수처럼 노래해요.", "처럼 menempel setelah kata benda."],
    ],
    topik: "Bacaan TOPIK II (perumpamaan) dan soal partikel.",
    drills: [
      ["그 사람은 모델___ 키가 커요.", "처럼", ["보다처럼", "처럼을", "에처럼"], "'Seperti' → 처럼."],
      ["눈___ 하얀 옷을 입었어요.", "처럼", ["처럼이", "을처럼", "에처럼"], "'Seperti salju' → 눈처럼."],
    ],
  },

  "2:Tak beraturan ㄷ": {
    form: [
      "Batang berakhiran ㄷ + akhiran berawal vokal: ㄷ → ㄹ",
      "듣다 → 들어요, 들으면, 들은",
      "걷다 → 걸어요, 묻다 (bertanya) → 물어요, 깨닫다 → 깨달아요",
      "Kata beraturan: 받다 → 받아요, 닫다 → 닫아요, 믿다 → 믿어요",
    ],
    examples: [
      ["매일 30분씩 {걸어요}.", "Saya berjalan kaki 30 menit setiap hari."],
      ["모르면 선생님께 {물어보세요}.", "Kalau tidak tahu, tanyakan ke guru."],
      ["어제 콘서트에서 신곡을 처음 {들었어요}.", "Kemarin saya pertama kali mendengar lagu barunya di konser."],
      ["선물을 {받아서} 기뻤어요.", "Saya senang karena menerima hadiah."],
      ["요즘 이 노래를 자주 {들어요}.", "Akhir-akhir ini saya sering mendengarkan lagu ini."],
    ],
    compare: [
      ["Tak beraturan ㅂ", "Pola tak beraturan level 1: ㅂ → 우 (덥다 → 더워요)."],
      ["Tak beraturan 르", "Pola lain di level 2: 르 → ㄹㄹ."],
    ],
    mistakes: [
      ["음악을 듣어요.", "음악을 들어요.", "듣다 tak beraturan: ㄷ → ㄹ sebelum vokal."],
      ["선물을 발아요.", "선물을 받아요.", "받다 adalah kata beraturan; ㄷ tidak berubah."],
    ],
    topik: "듣다, 걷다, 묻다 sangat sering di TOPIK. Ejaan 들어요/걸어요 dinilai di menulis.",
    drills: [
      ["어제 공원에서 한 시간 ___. (걷다, lampau)", "걸었어요", ["걷었어요", "걸었었요", "걸엇어요"], "ㄷ → ㄹ: 걸었어요."],
      ["모르는 단어를 친구에게 ___. (묻다)", "물어요", ["묻어요", "무러요", "물러요"], "ㄷ → ㄹ: 물어요."],
      ["선물을 많이 ___. (받다, lampau)", "받았어요", ["발았어요", "받었어요", "발었어요"], "받다 beraturan: 받았어요."],
    ],
  },

  "2:Tak beraturan 르": {
    form: [
      "Batang berakhiran 르 + -아/어: 르 → ㄹㄹ",
      "Vokal sebelum 르 adalah ㅏ/ㅗ → ㄹ라: 모르다 → 몰라요, 고르다 → 골라요",
      "Selain itu → ㄹ러: 부르다 → 불러요, 기르다 → 길러요",
      "Dengan akhiran berawal konsonan tetap utuh: 모르고, 부르면",
    ],
    examples: [
      ["저는 그 사람을 잘 {몰라요}.", "Saya tidak begitu kenal orang itu."],
      ["지하철이 버스보다 {빨라요}.", "Subway lebih cepat daripada bus."],
      ["이 중에서 하나 {고르세요}.", "Silakan pilih satu dari ini."],
      ["한국 문화가 인도네시아와 많이 {달라요}.", "Budaya Korea sangat berbeda dengan Indonesia."],
      ["노래방에서 노래를 {불렀어요}.", "Saya bernyanyi di karaoke."],
    ],
    compare: [
      ["Tak beraturan ㅡ", "Bedakan dengan ㅡ biasa: 크다 → 커요, 따르다 → 따라요 (hanya ㅡ hilang, tanpa tambahan ㄹ)."],
    ],
    mistakes: [
      ["모르아요.", "몰라요.", "르 → ㄹㄹ: 몰라요."],
      ["노래를 부러요.", "노래를 불러요.", "부르다 → 불러요 (ada tambahan ㄹ)."],
    ],
    topik: "모르다, 다르다, 빠르다, 부르다, 고르다 sangat sering di TOPIK I–II.",
    drills: [
      ["저는 그 노래를 ___. (모르다)", "몰라요", ["모라요", "모르어요", "몰러요"], "모 bervokal ㅗ → 몰라요."],
      ["KTX가 버스보다 훨씬 ___. (빠르다)", "빨라요", ["빠라요", "빠르어요", "빨러요"], "빠 bervokal ㅏ → 빨라요."],
    ],
  },

  "2:Tak beraturan ㅅ": {
    form: [
      "Batang berakhiran ㅅ + akhiran berawal vokal: ㅅ hilang",
      "낫다 → 나아요, 나으면; 짓다 → 지어요; 붓다 → 부어요",
      "Setelah ㅅ hilang, vokal tidak melebur: 나아요 (bukan 나요)",
      "Kata beraturan: 웃다 → 웃어요, 씻다 → 씻어요, 벗다 → 벗어요",
    ],
    examples: [
      ["아버지가 시골에 집을 {지었어요}.", "Ayah membangun rumah di desa."],
      ["손을 깨끗이 {씻으세요}.", "Cucilah tangan sampai bersih."],
      ["약을 먹으면 금방 {나을} 거예요.", "Kalau minum obat, pasti cepat sembuh."],
      ["라면에 물을 {부으세요}.", "Tuangkan air ke ramyeon."],
      ["감기가 다 {나았어요}.", "Flunya sudah sembuh."],
    ],
    compare: [
      ["Tak beraturan ㄷ", "Pola tak beraturan lain di level 2: ㄷ → ㄹ."],
    ],
    mistakes: [
      ["감기가 낫았어요.", "감기가 나았어요.", "낫다 tak beraturan: ㅅ hilang."],
      ["손을 씨어요.", "손을 씻어요.", "씻다 adalah kata beraturan."],
    ],
    topik: "낫다 (sembuh) dan 짓다 (membangun, memberi nama) muncul di bacaan TOPIK II.",
    drills: [
      ["약을 먹고 다 ___. (낫다, lampau)", "나았어요", ["낫았어요", "났어요", "나앗어요"], "ㅅ hilang, tidak melebur: 나았어요."],
      ["아기 이름을 ___. (짓다, lampau)", "지었어요", ["짓었어요", "졌어요", "지엇어요"], "ㅅ hilang: 지었어요."],
    ],
  },

  "2:Tak beraturan ㅎ": {
    form: [
      "Kata sifat berakhiran ㅎ (빨갛다, 파랗다, 그렇다, 어떻다) + -아/어: ㅎ hilang dan vokal menjadi ㅐ",
      "파랗다 → 파래요, 빨갛다 → 빨개요, 그렇다 → 그래요, 어떻다 → 어때요",
      "하얗다 → 하얘요",
      "+ -(으)ㄴ: ㅎ hilang: 파란, 빨간, 그런, 어떤",
      "Kata beraturan: 좋다 → 좋아요, 놓다 → 놓아요",
    ],
    examples: [
      ["얼굴이 {빨개요}.", "Wajahnya merah."],
      ["이 디자인 {어때요}?", "Bagaimana desain ini?"],
      ["{그래요}? 몰랐어요.", "Oh ya? Saya tidak tahu."],
      ["{하얀} 운동화를 샀어요.", "Saya membeli sepatu kets putih."],
      ["하늘이 정말 {파래요}.", "Langitnya biru sekali."],
    ],
    compare: [
      ["Tak beraturan ㅅ", "Pola tak beraturan lain di level 2."],
    ],
    mistakes: [
      ["하늘이 파랗아요.", "하늘이 파래요.", "ㅎ hilang dan vokal berubah: 파래요."],
      ["날씨가 좋애요.", "날씨가 좋아요.", "좋다 adalah kata beraturan."],
    ],
    topik: "어때요 dan 그래요 sangat sering di dialog TOPIK; warna (빨간, 파란, 노란) muncul di soal bergambar.",
    drills: [
      ["사과가 아주 ___. (빨갛다)", "빨개요", ["빨갛아요", "빨가요", "빨게요"], "ㅎ hilang, vokal → ㅐ: 빨개요."],
      ["새 회사는 ___? (어떻다)", "어때요", ["어떻어요", "어떼요", "어떠요"], "ㅎ hilang, vokal → ㅐ: 어때요."],
    ],
  },
};
