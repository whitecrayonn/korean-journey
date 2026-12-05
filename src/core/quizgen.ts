// Question generators: grammar, vocabulary, Hangul, boss, practice bank.
import { hangul } from "../data/hangul";
import { practice } from "../data/topik";
import type { GrammarDetail, PracticeRow } from "../data/types";
import { allWords, grammarList, type Grammar, type Word } from "./content";
import { exPlain, pick, sample, shuffle } from "./util";

export interface Question {
  /** prompt text */
  q: string;
  sub?: string;
  /** reading passage; grammar passages keep {braces} for highlighting */
  passage?: string;
  highlight?: boolean;
  /** single word/sentence to read aloud before answering */
  say?: string;
  /** "여자:/남자:" dialog for listening items */
  script?: string;
  options: string[];
  answer: number;
  explain?: string;
  listen?: boolean;
  /** read aloud from the feedback panel */
  speakAfter?: string;
}

function opts4<T>(correct: T, pool: readonly T[], key: keyof T): { options: string[]; answer: number } {
  const seen = new Set([correct[key]]);
  const others: T[] = [];
  for (const p of shuffle(pool)) {
    if (others.length === 3) break;
    if (!seen.has(p[key])) { seen.add(p[key]); others.push(p); }
  }
  const options = shuffle([correct, ...others]);
  return { options: options.map(o => String(o[key])), answer: options.indexOf(correct) };
}

export function genGrammarQuiz(level: number, n: number): Question[] {
  const list = grammarList(level);
  if (list.length < 4) return [];
  return sample(list, Math.min(n, list.length)).map((g: Grammar, idx) => {
    if (idx % 2 === 0) {
      const o = opts4(g, list, "mean");
      return { q: g.pat, sub: "Apa arti pola grammar ini?", ...o, explain: `${exPlain(g.ex)} — ${g.tr}`, speakAfter: g.ex };
    }
    const o = opts4(g, list, "pat");
    return { q: "Grammar apa yang dipakai di bagian yang ditandai?", passage: g.ex, highlight: true, ...o, explain: `${g.tr} (${g.mean})`, speakAfter: g.ex };
  });
}

export type VocabMode = "ko" | "id" | "listen" | "mix";

export function genVocabQuiz(words: Word[], n: number, mode: VocabMode): Question[] {
  if (words.length < 4) return [];
  const pool = words.length >= 8 ? words : words.concat(allWords(1));
  return sample(words, Math.min(n, words.length)).map((w, idx) => {
    const m = mode === "mix" ? (["ko", "id", "listen"] as const)[idx % 3] : mode;
    if (m === "id") return { q: w.id, sub: "Pilih bahasa Koreanya", ...opts4(w, pool, "ko"), speakAfter: w.ko };
    if (m === "listen") return { q: "Apa arti kata yang kamu dengar?", say: w.ko, listen: true, ...opts4(w, pool, "id"), explain: `${w.ko} = ${w.id}` };
    return { q: w.ko, sub: "Apa artinya?", ...opts4(w, pool, "id"), speakAfter: w.ko };
  });
}

export function genHangulQuiz(n: number): Question[] {
  const H = hangul;
  const jamo = [...H.consonants, ...H.doubleConsonants, ...H.vowels, ...H.compoundVowels].map(j => ({ ch: j[0], rom: j[1] }));
  const words = H.readingWords.map(w => ({ ko: w[0], id: w[1] }));
  const qs: Question[] = [];
  for (let k = 0; k < n; k++) {
    const t = k % 3;
    if (t === 0) {
      const j = pick(jamo);
      qs.push({ q: j.ch, sub: "Bunyinya apa?", ...opts4(j, jamo, "rom"), speakAfter: j.ch === "ㅇ" ? "이응" : j.ch });
    } else if (t === 1) {
      const w = pick(words);
      qs.push({ q: w.ko, sub: "Baca kata ini — apa artinya?", ...opts4(w, words, "id"), speakAfter: w.ko });
    } else {
      const w = pick(words);
      qs.push({ q: "Kata mana yang kamu dengar?", say: w.ko, listen: true, ...opts4(w, words, "ko"), explain: `${w.ko} = ${w.id}` });
    }
  }
  return qs;
}

export function practiceToQ(p: PracticeRow): Question {
  const [, type, instr, text, options, answer, explain] = p;
  return type === "L"
    ? { q: instr, script: text, listen: true, options, answer, explain }
    : { q: instr, passage: text, options, answer, explain };
}

/** 15 mixed questions: up to 3 TOPIK-style items, the rest grammar + vocabulary. */
export function genBoss(level: number): Question[] {
  const g = genGrammarQuiz(level, 8);
  const w = genVocabQuiz(allWords(level), 7, "mix");
  const prac = practice.filter(p => p[0] === level).map(practiceToQ);
  const k = Math.min(3, prac.length);
  return shuffle(shuffle([...g, ...w]).slice(0, 15 - k).concat(sample(prac, k)));
}

/** Listening challenge: 6 words + 6 grammar example sentences up to the current level. */
export function genListening(words: Word[], level: number): Question[] {
  const wq = genVocabQuiz(words, 6, "listen");
  const gl: Grammar[] = [];
  for (let l = 1; l <= level; l++) gl.push(...grammarList(l));
  const sents = sample(gl, 6).map(g => {
    const o = opts4(g, gl, "tr");
    return { q: "Apa arti kalimat yang kamu dengar?", say: g.ex, listen: true, ...o, explain: exPlain(g.ex) };
  });
  return shuffle([...wq, ...sents]);
}

/**
 * "Pilih bentuk yang benar": conjugation items from grammar details.
 * details: grammar ID → its drills (only patterns that have them).
 */
export function genFormQuiz(details: Record<string, GrammarDetail>, n: number): Question[] {
  const items = Object.entries(details).flatMap(([id, d]) =>
    d.drills.map(([sentence, correct, wrong, why]) => ({ id, sentence, correct, wrong, why })));
  return sample(items, Math.min(n, items.length)).map(it => {
    const options = shuffle([it.correct, ...it.wrong]);
    const pat = it.id.slice(it.id.indexOf(":") + 1);
    return {
      q: it.sentence, sub: "Pilih bentuk yang benar", options, answer: options.indexOf(it.correct),
      explain: `${it.why} (Pola: ${pat})`, speakAfter: it.sentence.replace(/\s*\([^)]*\)\s*$/, "").replace("___", it.correct),
    };
  });
}

/** Grammar quiz mixing meaning/recognition items with conjugation drills when available. */
export function genGrammarMix(level: number, n: number, details: Record<string, GrammarDetail>): Question[] {
  const forms = genFormQuiz(details, Math.floor(n / 3));
  return shuffle([...genGrammarQuiz(level, n - forms.length), ...forms]);
}
