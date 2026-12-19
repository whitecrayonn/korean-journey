// Guided daily path ("Panduan hari ini"): an ordered list of steps built from
// the learner's level, mode and today's counters. It keeps no state of its own,
// so every step ticks itself off from what the app already records (and sync
// needs no change).
import { stages } from "../data/roadmap";
import { vocabDecks } from "../data/vocab";
import { grammarList, parseDeck } from "./content";
import { dueCards } from "./cards";
import { today } from "./date";
import { dayStat } from "./gamify";
import { currentLevel, levelProgress } from "./progress";
import { S, type DayStat } from "./state";

export interface GuideStep {
  id: string; ico: string; title: string;
  /** Why this step matters, one sentence. */
  why: string;
  /** What to do, concretely. */
  how: string;
  href: string; have: number; need: number; done: boolean;
  /** Rough minutes for the whole step. */
  mins: number;
  /** Optional steps never block "selesai hari ini". */
  optional?: boolean;
}

export interface GuideCtx {
  level: number;
  mode: "kilat" | "serius";
  /** 0 = Minggu … 6 = Sabtu. */
  weekday: number;
  day: Pick<DayStat, "reviews" | "newCards" | "grammar" | "quiz" | "listen" | "shadow" | "task">;
  due: number;
  deck?: { id: string; title: string };
  quizDeck?: string;
  grammar?: { id: string; pat: string; mean: string };
  grammarLeft: number;
  mission?: string;
  levelPct: number;
  bossPassed: boolean;
  writingsToday: number;
  hangulBest: number;
}

export const WEEKDAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const HANGUL_PARTS: [number, string, string][] = [
  [30, "huruf", "Huruf dasar"], [55, "rakit", "Rakit suku kata"], [70, "batchim", "Batchim"], [101, "aturan", "Aturan bunyi"],
];

function step(s: Omit<GuideStep, "done" | "have"> & { have: number }): GuideStep {
  const have = Math.min(s.have, s.need);
  return { ...s, have, done: have >= s.need };
}

/** Pure plan builder (tested); `todayPlan()` feeds it the live state. */
export function buildPlan(c: GuideCtx): GuideStep[] {
  const serius = c.mode === "serius", d = c.day, out: GuideStep[] = [];

  if (c.level === 0) {
    const part = HANGUL_PARTS.find(p => c.hangulBest < p[0]) ?? HANGUL_PARTS[3];
    out.push(step({
      id: "hangul-learn", ico: "🔤", title: `Pelajari Hangul: ${part[2]}`,
      why: "Kenali bentuk dan bunyi hurufnya dulu, baru kuis terasa mudah.",
      how: `Buka bagian ${part[2]}, ketuk tiap huruf untuk mendengar bunyinya, lalu ucapkan ulang. Langkah ini tercentang saat kamu mulai kuis.`,
      href: `#/hangul/${part[1]}`, have: d.quiz > 0 ? 1 : 0, need: 1, mins: 10,
    }));
    out.push(step({
      id: "hangul-quiz", ico: "🎯", title: "Kuis Hangul (20 soal)",
      why: `Skor 80% membuka TOPIK 1. Skor terbaikmu sekarang ${c.hangulBest}%.`,
      how: "Jawab 20 soal. Kalau salah, dengarkan lagi bunyinya sebelum lanjut.",
      href: "#/hangul/kuis", have: d.quiz, need: 20, mins: 6,
    }));
    if (c.mission) out.push(step({
      id: "mission", ico: "✅", title: "Misi Hangul", optional: true,
      why: "Misi kecil di luar aplikasi membuat Hangul cepat terbiasa dipakai.",
      how: `${c.mission}. Centang di Peta kalau sudah.`,
      href: "#/map", have: d.task, need: 1, mins: 10,
    }));
    return out;
  }

  const revCap = serius ? 30 : 10, revNeed = Math.min(revCap, d.reviews + c.due);
  if (revNeed > 0) out.push(step({
    id: "review", ico: "🔁", title: `Pemanasan: review ${revNeed} kartu`,
    why: "Kartu lama yang jatuh tempo diulang dulu, supaya tidak menumpuk dan tidak lupa.",
    how: "Lihat kata Korea, coba ingat artinya, ketuk kartu, lalu nilai jujur: Lagi, Sulit, Bagus, atau Mudah.",
    href: "#/vocab/study/all", have: d.reviews, need: revNeed, mins: Math.ceil(revNeed * 0.3),
  }));

  if (c.deck) {
    const need = serius ? 15 : 5;
    out.push(step({
      id: "new", ico: "✨", title: `Kata baru: ${c.deck.title}`,
      why: "Kata baru masuk ke jadwal hafalan, jadi besok dan lusa muncul lagi untuk diulang.",
      how: `Pelajari ${need} kata baru. Dengarkan audionya, ucapkan keras-keras, lalu nilai seberapa ingat kamu.`,
      href: `#/vocab/study/${c.deck.id}`, have: d.newCards, need, mins: Math.ceil(need * 0.8),
    }));
  }

  if (c.grammar) {
    const need = Math.min(serius ? 2 : 1, d.grammar + c.grammarLeft);
    out.push(step({
      id: "grammar", ico: "🧩", title: `Grammar: ${c.grammar.pat}`,
      why: `${c.grammar.mean}. Satu pola sehari sudah cukup untuk maju terus.`,
      how: "Baca arti dan contohnya, buka Penjelasan lengkap, buat 1 kalimatmu sendiri, lalu tekan Tandai dikuasai.",
      href: `#/grammar/${c.level}/${encodeURIComponent(c.grammar.id)}`, have: d.grammar, need, mins: need * 7,
    }));
  }

  const quizNeed = serius ? 20 : 10;
  out.push(step({
    id: "quiz", ico: "🎯", title: `Latihan: jawab ${quizNeed} soal kuis`,
    why: "Mengingat sendiri jawabannya membuat kata lebih nempel daripada hanya membaca.",
    how: "Kerjakan kuis dek ini. Jawaban yang salah tidak apa-apa, itu justru bagian yang paling diingat.",
    href: c.quizDeck ? `#/vocab/deck/${c.quizDeck}/kuis` : "#/games", have: d.quiz, need: quizNeed, mins: Math.ceil(quizNeed * 0.4),
  }));

  if (serius) {
    out.push(step({
      id: "listen", ico: "🎧", title: "Listening: 10 soal",
      why: "Listening adalah separuh nilai TOPIK, jadi telinga perlu dilatih tiap hari.",
      how: "Dengarkan kata atau kalimatnya dulu tanpa melihat pilihan, baru pilih artinya.",
      href: "#/games/listen", have: d.listen, need: 10, mins: 5,
    }));
    out.push(step({
      id: "shadow", ico: "🎙️", title: "Shadowing: 5 kalimat",
      why: "Menirukan penutur asli melatih pengucapan dan intonasi sekaligus.",
      how: "Putar kalimatnya, tirukan bersamaan, rekam suaramu, lalu bandingkan.",
      href: "#/speak/shadow", have: d.shadow, need: 5, mins: 8,
    }));
  }

  // Weekly rhythm: Sunday is review-and-produce day.
  if (c.weekday === 0 && c.level <= 6) {
    if (c.level >= 3) out.push(step({
      id: "weekly-write", ico: "✍️", title: "Mingguan: latihan menulis TOPIK",
      why: "Menulis adalah bagian TOPIK II yang paling sering diabaikan, jadi latih seminggu sekali.",
      how: "Pilih satu soal menulis, tulis jawabanmu, lalu tekan Simpan. Cek jumlah hurufnya sesuai target.",
      href: "#/topik/menulis", have: c.writingsToday, need: 1, mins: 20,
    }));
    else if (!serius) out.push(step({
      id: "weekly-listen", ico: "🎧", title: "Mingguan: Listening 10 soal",
      why: "Sekali seminggu, latih telinga dengan kata yang sudah kamu pelajari.",
      how: "Dengarkan dulu tanpa melihat pilihan, baru pilih artinya.",
      href: "#/games/listen", have: d.listen, need: 10, mins: 5,
    }));
  }

  if (c.mission && (c.level === 7 || c.weekday === 6 || (serius && c.weekday === 3))) out.push(step({
    id: "mission", ico: c.level === 7 ? "🎤" : "✅", title: c.level === 7 ? "Agency Track" : "Misi skill", optional: true,
    why: c.level === 7 ? "Persiapan kerja di agensi: CV, 자기소개서, dan wawancara." : "Misi skill melatih bahasa Korea di dunia nyata, di luar kartu dan kuis.",
    how: `${c.mission}. Kerjakan sebagian (±15 menit) dan centang di Peta kalau sudah selesai semuanya.`,
    href: c.level === 7 ? "#/agency" : "#/map", have: d.task, need: 1, mins: 15,
  }));

  if (c.level >= 1 && c.level <= 6 && !c.bossPassed && c.levelPct >= 60) out.push(step({
    id: "boss", ico: "⚔️", title: `Tantang Boss TOPIK ${c.level}`, optional: true,
    why: `Progres level ini sudah ${c.levelPct}%. Lulus boss membuka level berikutnya.`,
    how: "Kerjakan ujian boss dengan tenang. Kalau belum lulus, ulangi grammar dan kata yang salah, lalu coba lagi.",
    href: `#/boss/${c.level}`, have: c.bossPassed ? 1 : 0, need: 1, mins: 15,
  }));

  return out;
}

/** The plan for today, from the live state. */
export function todayPlan(now = Date.now()): GuideStep[] {
  const s = S(), level = currentLevel(), d = dayStat(now);
  const deckLevel = Math.min(level, 7);
  const decks = vocabDecks.filter(x => x.level === deckLevel);
  const fresh = decks.find(x => parseDeck(x).some(w => !s.cards[w.cid]));
  const g = level >= 1 && level <= 6 ? grammarList(level).filter(x => !s.grammar[x.id]) : [];
  const st = stages.find(x => x.level === Math.min(level, 7)), mission = st?.tasks.find(t => !s.tasks[t[0]]);
  const t = today(now);
  return buildPlan({
    level, mode: s.settings.mode === "serius" ? "serius" : "kilat", weekday: new Date(now).getDay(), day: d,
    // Cards in the middle of relearning (rated "Lagi", ivl 0) come back within
    // minutes; leaving them out keeps the review target steady through the day.
    due: level === 0 ? 0 : dueCards(null, now).filter(w => (s.cards[w.cid]?.ivl ?? 0) >= 1).length,
    deck: fresh ? { id: fresh.id, title: fresh.title } : undefined,
    quizDeck: (fresh ?? decks[0])?.id,
    grammar: g[0] ? { id: g[0].id, pat: g[0].pat, mean: g[0].mean } : undefined, grammarLeft: g.length,
    mission: mission?.[1],
    levelPct: level >= 1 && level <= 6 ? levelProgress(level).pct : 0,
    bossPassed: !!s.boss[level]?.passed,
    writingsToday: s.writings.filter(w => typeof w.ts === "number" && today(w.ts) === t).length,
    hangulBest: s.stats.hangulBest || 0,
  });
}

/** Summary used by the dashboard card and the guide bar. */
export function planSummary(plan: GuideStep[]) {
  const req = plan.filter(x => !x.optional), doneN = req.filter(x => x.done).length;
  const cur = req.find(x => !x.done);
  const minsLeft = req.filter(x => !x.done).reduce((a, x) => a + Math.ceil(x.mins * (1 - x.have / x.need)), 0);
  return { req, doneN, total: req.length, cur, idx: cur ? req.indexOf(cur) + 1 : req.length, allDone: !cur, minsLeft };
}

// Which step the learner opened from the guide (per tab, per day), so the
// guide bar on other pages can say "selesai, lanjut ke langkah berikutnya".
const KEY = "kj_guide_step";
const ss = () => (typeof sessionStorage !== "undefined" ? sessionStorage : null);
export function setActiveStep(id: string, now = Date.now()): void {
  try { ss()?.setItem(KEY, JSON.stringify({ id, date: today(now) })); } catch { /* private mode */ }
}
export function activeStep(now = Date.now()): string | null {
  try {
    const raw = ss()?.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { id?: string; date?: string };
    return v.date === today(now) && typeof v.id === "string" ? v.id : null;
  } catch { return null; }
}
export function clearActiveStep(): void { try { ss()?.removeItem(KEY); } catch { /* ignore */ } }
