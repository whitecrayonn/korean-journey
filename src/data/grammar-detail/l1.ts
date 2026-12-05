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
};
