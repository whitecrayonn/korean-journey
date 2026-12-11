// XP, streak, rank, daily quests and badges (PRD F9).
import { badges, ranks, stages } from "../data/roadmap";
import { today, yesterday } from "./date";
import { confetti, emit, toast } from "./events";
import { S, commit, emptyDay, type DayField, type DayStat } from "./state";
import { isLearnedCard } from "./srs";

export function dayStat(now = Date.now()): DayStat {
  const s = S(), t = today(now);
  if (s.day.date !== t) s.day = emptyDay(t);
  return s.day;
}

export function bump(field: DayField, n = 1): void {
  dayStat()[field] += n;
  checkQuests();
  commit();
}

export function rank(xp = S().xp) {
  let idx = 0;
  ranks.forEach((r, i) => { if (xp >= r[0]) idx = i; });
  const cur = ranks[idx], next = ranks[idx + 1];
  const pct = next ? Math.round(((xp - cur[0]) / (next[0] - cur[0])) * 100) : 100;
  return { idx, cur, next, pct };
}

/** Streak counts only if the last XP day is today or yesterday. */
export function streakAlive(now = Date.now()): number {
  const st = S().streak;
  if (!st.last) return 0;
  return st.last === today(now) || st.last === yesterday(now) ? st.count : 0;
}

export function addXP(n: number, why?: string, now = Date.now()): void {
  const s = S(), t = today(now);
  const before = rank().idx;
  s.xp += n;
  s.xpLog[t] = (s.xpLog[t] ?? 0) + n;
  if (s.streak.last !== t) {
    s.streak.count = s.streak.last === yesterday(now) ? s.streak.count + 1 : 1;
    s.streak.last = t;
    s.streak.best = Math.max(s.streak.best, s.streak.count);
  }
  commit();
  if (why) toast(`+${n} XP · ${why}`);
  const after = rank().idx;
  if (after > before) { confetti(); emit("rankUp", ranks[after]); }
  checkBadges();
}

export interface Quest { ico: string; label: string; have: number; need: number; done: boolean }

export function questList(): Quest[] {
  const d = dayStat(), serius = S().settings.mode === "serius";
  const q: [string, string, number, number][] = serius
    ? [["🔁", "Review 30 kartu", d.reviews, 30], ["✨", "Pelajari 15 kata baru", d.newCards, 15],
       ["🧩", "Pelajari 2 grammar", d.grammar, 2], ["🎯", "Jawab 20 soal kuis", d.quiz, 20],
       ["🎧", "Jawab 10 soal listening", d.listen, 10], ["🎙️", "Shadowing 5 kalimat", d.shadow, 5]]
    : [["🔁", "Review 10 kartu", d.reviews, 10], ["✨", "Pelajari 5 kata baru", d.newCards, 5],
       ["🎯", "Jawab 10 soal kuis", d.quiz, 10]];
  return q.map(([ico, label, have, need]) => ({ ico, label, have: Math.min(have, need), need, done: have >= need }));
}

export const questBonusXP = () => (S().settings.mode === "serius" ? 80 : 40);

/** Awards the all-quests bonus once per day (PRD §13). */
export function checkQuests(): void {
  const d = dayStat();
  if (!d.questBonus && questList().every(q => q.done)) {
    d.questBonus = true;
    commit();
    setTimeout(() => { confetti(); addXP(questBonusXP(), "Semua misi harian selesai! 🎉"); }, 300);
  }
}

export const learnedCount = () => Object.values(S().cards).filter(isLearnedCard).length;

export function unlockBadge(id: string): void {
  const s = S();
  if (s.badges[id]) return;
  s.badges[id] = Date.now();
  commit();
  const b = badges.find(x => x[0] === id);
  if (b) { toast(`🏅 Badge baru: ${b[2]}`); confetti(); }
}

export function checkBadges(): void {
  const s = S(), words = learnedCount(), g = Object.keys(s.grammar).length, st = streakAlive();
  const rules: [string, boolean][] = [
    ["first-step", s.xp > 0], ["streak-3", st >= 3], ["streak-7", st >= 7], ["streak-30", st >= 30],
    ["words-50", words >= 50], ["words-300", words >= 300], ["words-1000", words >= 1000],
    ["grammar-25", g >= 25], ["grammar-100", g >= 100],
    ["writer", s.writings.length >= 5], ["speed-20", s.stats.speedBest >= 20],
    ["matcher", !!s.stats.matchBest && s.stats.matchBest <= 30],
    ["listener", s.stats.listenRight >= 50], ["hangul-master", s.stats.hangulBest >= 90],
    ["shadow-50", s.stats.shadowTotal >= 50], ["interviewer", s.stats.interviews >= 8],
  ];
  for (let l = 1; l <= 6; l++) rules.push([`boss-${l}`, !!s.boss[l]?.passed]);
  const ag = stages.find(x => x.level === 7);
  rules.push(["agency", !!ag && ag.tasks.every(t => s.tasks[t[0]])]);
  for (const [id, ok] of rules) if (ok) unlockBadge(id);
}

/** One shadowed sentence (Fase D): daily counter, total, +2 XP. */
export function recordShadow(): void {
  S().stats.shadowTotal++;
  addXP(2);
  bump("shadow");
  checkBadges();
}

/** One answered mock-interview question (Fase D): total, +10 XP. */
export function recordInterview(): void {
  S().stats.interviews++;
  addXP(10, "Latihan wawancara");
  checkBadges();
}
