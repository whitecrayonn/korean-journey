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
};
