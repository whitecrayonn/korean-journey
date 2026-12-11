import type { HangulData } from "./types";
// =============================================================
// DATA HANGUL — huruf, batchim, dan aturan pelafalan
// Format jamo: [huruf, romanisasi, nama Korea, catatan bunyi (ID), contoh kata, arti]
// =============================================================
export const hangul: HangulData = {
  consonants: [
    ["ㄱ", "g/k", "기역", "Seperti 'g' di awal, jadi 'k' di akhir suku kata", "가방", "tas"],
    ["ㄴ", "n", "니은", "Seperti 'n'", "나무", "pohon"],
    ["ㄷ", "d/t", "디귿", "Seperti 'd' (lunak), 't' di akhir", "다리", "kaki / jembatan"],
    ["ㄹ", "r/l", "리을", "'r' di awal kata dan di antara vokal, 'l' di akhir suku kata; ㄹㄹ dibaca 'll' (빨리)", "라면", "ramyeon"],
    ["ㅁ", "m", "미음", "Seperti 'm'", "마음", "hati"],
    ["ㅂ", "b/p", "비읍", "Seperti 'b' (lunak), 'p' di akhir", "바다", "laut"],
    ["ㅅ", "s", "시옷", "Seperti 's'; sebelum ㅣ terdengar 'sy'", "사람", "orang"],
    ["ㅇ", "– / ng", "이응", "Diam di awal suku kata, 'ng' di akhir", "아이", "anak"],
    ["ㅈ", "j", "지읒", "Seperti 'j' (lunak)", "자리", "tempat duduk"],
    ["ㅊ", "ch", "치읓", "'c' dengan hembusan napas kuat", "차", "mobil / teh"],
    ["ㅋ", "k", "키읔", "'k' dengan hembusan napas", "커피", "kopi"],
    ["ㅌ", "t", "티읕", "'t' dengan hembusan napas", "토끼", "kelinci"],
    ["ㅍ", "p", "피읖", "'p' dengan hembusan napas", "포도", "anggur"],
    ["ㅎ", "h", "히읗", "Seperti 'h'", "하늘", "langit"]
  ],
  doubleConsonants: [
    ["ㄲ", "kk", "쌍기역", "'k' tegang tanpa hembusan (seperti 'k' di 'skate')", "꽃", "bunga"],
    ["ㄸ", "tt", "쌍디귿", "'t' tegang tanpa hembusan", "딸기", "stroberi"],
    ["ㅃ", "pp", "쌍비읍", "'p' tegang tanpa hembusan", "빵", "roti"],
    ["ㅆ", "ss", "쌍시옷", "'s' tegang dan tajam", "쌀", "beras"],
    ["ㅉ", "jj", "쌍지읒", "'c' tegang tanpa hembusan", "짜다", "asin"]
  ],
  vowels: [
    ["ㅏ", "a", "아", "Seperti 'a' di 'apa'", "아빠", "ayah"],
    ["ㅑ", "ya", "야", "Seperti 'ya'", "야구", "bisbol"],
    ["ㅓ", "eo", "어", "Seperti 'o' dengan mulut terbuka lebar tanpa membulatkan bibir (bukan 'o' bulat seperti ㅗ)", "어머니", "ibu"],
    ["ㅕ", "yeo", "여", "'y' + ㅓ", "여자", "perempuan"],
    ["ㅗ", "o", "오", "'o' bulat, bibir maju", "오이", "mentimun"],
    ["ㅛ", "yo", "요", "'yo'", "요리", "masakan"],
    ["ㅜ", "u", "우", "'u'", "우유", "susu"],
    ["ㅠ", "yu", "유", "'yu'", "유리", "kaca"],
    ["ㅡ", "eu", "으", "'e' pepet dengan bibir datar (senyum tipis)", "그림", "gambar"],
    ["ㅣ", "i", "이", "'i'", "이름", "nama"]
  ],
  compoundVowels: [
    ["ㅐ", "ae", "애", "Seperti 'e' di 'enak'", "개", "anjing"],
    ["ㅒ", "yae", "얘", "'ye'", "얘기", "cerita/obrolan"],
    ["ㅔ", "e", "에", "Seperti 'e' di 'enak' (sekarang hampir sama dengan ㅐ)", "게", "kepiting"],
    ["ㅖ", "ye", "예", "'ye'", "시계", "jam"],
    ["ㅘ", "wa", "와", "ㅗ+ㅏ = 'wa'", "사과", "apel / maaf"],
    ["ㅙ", "wae", "왜", "ㅗ+ㅐ = 'we'", "왜", "kenapa"],
    ["ㅚ", "oe", "외", "Dibaca 'we'", "회사", "perusahaan"],
    ["ㅝ", "wo", "워", "ㅜ+ㅓ = 'wo'", "더워요", "panas (cuaca)"],
    ["ㅞ", "we", "웨", "ㅜ+ㅔ = 'we'", "웨이터", "pelayan"],
    ["ㅟ", "wi", "위", "ㅜ+ㅣ = 'wi'", "귀", "telinga"],
    ["ㅢ", "ui", "의", "ㅡ+ㅣ; setelah konsonan selalu 'i' (희망 [히망]), di tengah kata sering 'i', partikel 의 sering 'e'", "의사", "dokter"]
  ],
  batchim: [
    { sound: "ㄱ [k]", letters: "ㄱ ㅋ ㄲ ㄳ ㄺ*", ex: "부엌 → [부억]" },
    { sound: "ㄴ [n]", letters: "ㄴ ㄵ ㄶ", ex: "앉다 → [안따]" },
    { sound: "ㄷ [t]", letters: "ㄷ ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ", ex: "옷 → [옫], 꽃 → [꼳]" },
    { sound: "ㄹ [l]", letters: "ㄹ ㄼ* ㄽ ㄾ ㅀ", ex: "여덟 → [여덜]" },
    { sound: "ㅁ [m]", letters: "ㅁ ㄻ", ex: "삶 → [삼]" },
    { sound: "ㅂ [p]", letters: "ㅂ ㅍ ㅄ ㄿ", ex: "앞 → [압], 값 → [갑]" },
    { sound: "ㅇ [ng]", letters: "ㅇ", ex: "강 → [강]" }
  ],
  batchimNote: "Batchim (받침) = konsonan di bawah/akhir suku kata. Walau hurufnya banyak, bunyinya hanya 7. *ㄺ biasanya [ㄱ] (닭 [닥]); ㄼ biasanya [ㄹ] (넓다 [널따]) kecuali 밟다 [밥따].",
  // Aturan perubahan bunyi — wajib untuk listening TOPIK
  rules: [
    { name: "Liaison (연음)", desc: "Batchim pindah ke suku kata berikutnya jika suku kata itu diawali ㅇ.", ex: [["음악", "[으막]", "musik"], ["한국어", "[한구거]", "bahasa Korea"], ["옷이", "[오시]", "baju (subjek)"]] },
    { name: "Nasalisasi (비음화)", desc: "Bunyi batchim [ㄱ]/[ㄷ]/[ㅂ] (termasuk ㅅ ㅈ ㅊ ㅌ ㅍ ㅋ ㄲ yang dibaca begitu) bertemu ㄴ atau ㅁ → berubah jadi ㅇ/ㄴ/ㅁ.", ex: [["감사합니다", "[감사함니다]", "terima kasih"], ["작년", "[장년]", "tahun lalu"], ["거짓말", "[거진말]", "bohong"]] },
    { name: "Aspirasi (격음화)", desc: "ㄱ/ㄷ/ㅂ/ㅈ bertemu ㅎ (atau sebaliknya) → ㅋ/ㅌ/ㅍ/ㅊ.", ex: [["축하", "[추카]", "selamat"], ["좋다", "[조타]", "bagus"], ["입학", "[이팍]", "masuk sekolah"]] },
    { name: "Penegangan (경음화)", desc: "Setelah batchim ㄱ/ㄷ/ㅂ, konsonan ㄱㄷㅂㅅㅈ berikutnya jadi tegang (ㄲㄸㅃㅆㅉ).", ex: [["학교", "[학꾜]", "sekolah"], ["식당", "[식땅]", "restoran"], ["잡지", "[잡찌]", "majalah"]] },
    { name: "Lateralisasi (유음화)", desc: "ㄴ bertemu ㄹ (atau ㄹ bertemu ㄴ) → keduanya jadi ㄹ.", ex: [["신라", "[실라]", "Silla"], ["연락", "[열락]", "kontak"], ["설날", "[설랄]", "Tahun Baru Imlek Korea"]] },
    { name: "Palatalisasi (구개음화)", desc: "Batchim ㄷ/ㅌ diikuti 이 → dibaca ㅈ/ㅊ.", ex: [["같이", "[가치]", "bersama"], ["굳이", "[구지]", "repot-repot"], ["해돋이", "[해도지]", "matahari terbit"]] },
    { name: "ㅎ melemah/hilang (ㅎ 탈락)", desc: "Batchim ㅎ diikuti vokal → ㅎ tidak dibaca.", ex: [["좋아요", "[조아요]", "suka/bagus"], ["놓아", "[노아]", "letakkan"], ["싫어요", "[시러요]", "tidak suka"]] },
    { name: "Tambahan ㄴ (ㄴ 첨가)", desc: "Jika unsur pertama berakhiran batchim dan unsur berikutnya diawali 이/야/여/요/유 (kata majemuk atau dua kata yang dibaca bersambung) → muncul bunyi ㄴ.", ex: [["한여름", "[한녀름]", "puncak musim panas"], ["색연필", "[생년필]", "pensil warna"], ["무슨 일", "[무슨닐]", "ada apa"]] }
  ],
  // Kata latihan membaca (diurutkan dari mudah ke sulit)
  readingWords: [
    ["아이", "anak"], ["오이", "mentimun"], ["우유", "susu"], ["여우", "rubah"], ["이유", "alasan"],
    ["나라", "negara"], ["나비", "kupu-kupu"], ["바다", "laut"], ["모자", "topi"], ["가수", "penyanyi"],
    ["두부", "tahu"], ["머리", "kepala/rambut"], ["허리", "pinggang"], ["치마", "rok"], ["기차", "kereta"],
    ["커피", "kopi"], ["피자", "pizza"], ["토마토", "tomat"], ["카드", "kartu"], ["포도", "anggur"],
    ["사과", "apel"], ["회사", "perusahaan"], ["의자", "kursi"], ["돼지", "babi"], ["뭐", "apa"],
    ["한국", "Korea"], ["사랑", "cinta"], ["친구", "teman"], ["선생님", "guru"], ["학생", "pelajar"],
    ["빵", "roti"], ["꽃", "bunga"], ["딸기", "stroberi"], ["쓰레기", "sampah"], ["짜장면", "jajangmyeon"],
    ["음악", "musik"], ["읽다", "membaca"], ["앉다", "duduk"], ["없다", "tidak ada"], ["닭", "ayam"],
    ["노래", "lagu"], ["무대", "panggung"], ["팬", "fans"], ["앨범", "album"], ["콘서트", "konser"]
  ],
  // Struktur blok suku kata
  structureNote: "Setiap suku kata Hangul = blok berisi minimal 1 konsonan + 1 vokal. Vokal tegak (ㅏㅑㅓㅕㅣ…) ditaruh di KANAN konsonan (가), vokal datar (ㅗㅛㅜㅠㅡ) di BAWAH (고). Batchim selalu di paling bawah (각, 공). Jika suku kata diawali bunyi vokal, pakai ㅇ diam sebagai 'kursi kosong' (아, 오)."
};
