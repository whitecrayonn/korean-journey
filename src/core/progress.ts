// Level progress, unlocking, next steps and exam ETA (PRD F1, F10).
import { hoursPerLevel, stages } from "../data/roadmap";
import { vocabDecks } from "../data/vocab";
import { DAY, dkey } from "./date";
import { allWords, grammarList, parseDeck } from "./content";
import { dueCards, isLearned } from "./cards";
import { S } from "./state";

export function levelProgress(level: number) {
  const s = S();
  const g = grammarList(level), gDone = g.filter(x => s.grammar[x.id]).length;
  const w = allWords(level), wDone = w.filter(x => isLearned(x.cid)).length;
  const st = stages.find(x => x.level === level), tDone = st ? st.tasks.filter(t => s.tasks[t[0]]).length : 0;
  const parts: number[] = [];
  if (g.length) parts.push(gDone / g.length);
  if (w.length) parts.push(wDone / w.length);
  if (st) parts.push(tDone / st.tasks.length);
  if (level === 0) parts.push(Math.min(1, (s.stats.hangulBest || 0) / 90));
  const pct = parts.length ? Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100) : 0;
  return { gDone, gTotal: g.length, wDone, wTotal: w.length, tDone, tTotal: st ? st.tasks.length : 0, pct };
}

export function stageDone(level: number): boolean {
  if (level === 0) return (S().stats.hangulBest || 0) >= 80;
  if (level === 7) return levelProgress(7).pct >= 100;
  return !!S().boss[level]?.passed;
}

/** 0 = Hangul, 1–6 = TOPIK level in progress, 7 = Agency Track. */
export function currentLevel(): number {
  for (let l = 0; l <= 6; l++) if (!stageDone(l)) return l;
  return 7;
}
export const studyLevel = () => Math.max(1, Math.min(6, currentLevel()));

export function isUnlocked(level: number): boolean {
  if (S().settings.unlockAll || level === 0) return true;
  if (level === 7) return stageDone(3) || currentLevel() >= 4;
  return stageDone(level - 1);
}

export const minutesOn = (d: string) => Math.round((S().secLog[d] ?? 0) / 60);
export function avgMinutes(days: number, now = Date.now()): number {
  let sum = 0;
  for (let i = 0; i < days; i++) sum += minutesOn(dkey(new Date(now - i * DAY)));
  return sum / days;
}
export const totalHours = () => Object.values(S().secLog).reduce((a, b) => a + b, 0) / 3600;

export function eta(now = Date.now()) {
  const s = S(), target = +s.settings.targetLevel || 5, cur = currentLevel();
  let hours = 0;
  for (let l = cur; l <= target; l++) {
    const h = hoursPerLevel[l] ?? 200;
    hours += l === cur ? h * (1 - levelProgress(l).pct / 100) : h;
  }
  const avg = Math.max(15, avgMinutes(14, now));
  const days = Math.ceil((hours * 60) / avg);
  const date = new Date(now + days * DAY);
  let need: number | null = null, left: number | null = null;
  if (s.settings.targetDate) {
    left = Math.ceil((new Date(s.settings.targetDate).getTime() - now) / DAY);
    if (left > 0) need = Math.ceil((hours * 60) / left);
  }
  return { hours: Math.round(hours), avg: Math.round(avg), days, date, need, left, target };
}

/** First deck at the current level that still has unseen cards. */
export function recommendDeck(): string {
  const lvl = Math.max(1, currentLevel());
  for (const l of [lvl, 1, 2, 3, 4, 5, 6, 7]) {
    const d = vocabDecks.find(x => x.level === l && parseDeck(x).some(w => !S().cards[w.cid]));
    if (d) return d.id;
  }
  return vocabDecks[0].id;
}

export interface Step { ico: string; title: string; sub: string; href: string }

export function nextSteps(): Step[] {
  const lvl = currentLevel(), out: Step[] = [], s = S();
  if (lvl === 0) {
    out.push({ ico: "🔤", title: "Mulai dari Hangul", sub: "Kenali 40 huruf Korea, lalu lulus kuis Hangul (80%).", href: "#/hangul" });
    out.push({ ico: "🎯", title: "Kuis Hangul", sub: `Skor terbaik: ${s.stats.hangulBest || 0}%`, href: "#/hangul/kuis" });
    return out;
  }
  const due = dueCards().length;
  if (due) out.push({ ico: "🔁", title: `Review ${due} kartu`, sub: "Kartu yang jatuh tempo hari ini — jangan sampai menumpuk.", href: "#/vocab/study/all" });
  if (lvl <= 6) {
    const g = grammarList(lvl).find(x => !s.grammar[x.id]);
    if (g) out.push({ ico: "🧩", title: `Grammar: ${g.pat}`, sub: `${g.mean} · TOPIK ${lvl}`, href: `#/grammar/${lvl}` });
    const deck = vocabDecks.find(d => d.level === lvl && parseDeck(d).some(w => !isLearned(w.cid)));
    if (deck) out.push({ ico: deck.icon, title: `Dek: ${deck.title}`, sub: `Pelajari kata baru di level ${lvl}`, href: `#/vocab/deck/${deck.id}` });
    const st = stages.find(x => x.level === lvl), t = st?.tasks.find(x => !s.tasks[x[0]]);
    if (t) out.push({ ico: "✅", title: "Misi skill", sub: t[1], href: "#/map" });
    const p = levelProgress(lvl);
    out.push({ ico: "⚔️", title: `Boss TOPIK ${lvl}`, sub: p.pct >= 60 ? "Kamu sudah siap menantang boss!" : `Disarankan setelah progres level ≥ 60% (sekarang ${p.pct}%)`, href: `#/boss/${lvl}` });
  } else {
    out.push({ ico: "🎤", title: "Agency Track", sub: "Siapkan CV, 자기소개서, dan wawancara.", href: "#/agency" });
  }
  return out.slice(0, 4);
}
