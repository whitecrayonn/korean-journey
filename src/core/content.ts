// Read-only views over the content files, with the stable progress IDs.
import { grammar } from "../data/grammar";
import { vocabDecks } from "../data/vocab";
import type { VocabDeck } from "../data/types";
import { S } from "./state";

export interface Word { ko: string; id: string; ex?: string; cid: string; deck: string; level: number }
export interface Grammar { id: string; level: number; i: number; pat: string; mean: string; ex: string; tr: string; note: string }
export interface Deck { id: string; level: number; icon: string; title: string; words: Word[] }

const parsed = new Map<string, Word[]>();

/** Card ID is "deckId:korean" — the progress contract with v1. */
export function parseDeck(deck: VocabDeck): Word[] {
  const hit = parsed.get(deck.id);
  if (hit) return hit;
  const words = deck.words.split(";").map(s => s.trim()).filter(Boolean).map(pair => {
    const [ko, id = ""] = pair.split("|");
    return { ko: ko.trim(), id: id.trim(), cid: `${deck.id}:${ko.trim()}`, deck: deck.id, level: deck.level };
  });
  parsed.set(deck.id, words);
  return words;
}

const toDeck = (d: VocabDeck): Deck => ({ id: d.id, level: d.level, icon: d.icon, title: d.title, words: parseDeck(d) });

export function customDeck(): Deck {
  return {
    id: "custom", level: 99, icon: "⭐", title: "Kosakata Saya",
    words: S().custom.map(w => ({ ko: w.ko, id: w.id, ex: w.ex ?? "", cid: `custom:${w.ko}`, deck: "custom", level: 99 })),
  };
}
export const builtinDecks = (): Deck[] => vocabDecks.map(toDeck);
export const allDecks = (): Deck[] => builtinDecks().concat(S().custom.length ? [customDeck()] : []);
export function deckById(id: string): Deck | undefined {
  if (id === "custom") return customDeck();
  const d = vocabDecks.find(x => x.id === id);
  return d && toDeck(d);
}
export const decksOfLevel = (level: number) => builtinDecks().filter(d => d.level === level);

export function allWords(level?: number): Word[] {
  return vocabDecks.filter(d => level == null || d.level === level).flatMap(parseDeck);
}

/** Grammar ID is "level:pattern" — the progress contract with v1. */
export function grammarList(level: number): Grammar[] {
  return (grammar[level] ?? []).map((g, i) => ({ id: `${level}:${g[0]}`, level, i, pat: g[0], mean: g[1], ex: g[2], tr: g[3], note: g[4] ?? "" }));
}
export const allGrammar = (): Grammar[] => [1, 2, 3, 4, 5, 6].flatMap(grammarList);
