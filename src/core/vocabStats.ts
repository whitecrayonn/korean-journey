// Vocabulary statistics: counts per level against the NIKL curriculum targets
// and duplicate Korean words across decks (Fase B tooling).
import type { VocabDeck } from "../data/types";
import { parseDeck } from "./content";

/** NIKL standard curriculum vocabulary size per level (PRD §4). */
export const NIKL_TARGET: Record<number, number> = { 1: 735, 2: 1100, 3: 1655, 4: 2200, 5: 2365, 6: 2580 };

export interface VocabStats {
  perLevel: { level: number; decks: number; words: number; target: number | null }[];
  total: number;
  /** korean word → deck ids where it appears (only words in 2+ decks) */
  duplicates: Record<string, string[]>;
}

export function vocabStats(decks: VocabDeck[]): VocabStats {
  const levels = [...new Set(decks.map(d => d.level))].sort((a, b) => a - b);
  const perLevel = levels.map(level => {
    const ds = decks.filter(d => d.level === level);
    return { level, decks: ds.length, words: ds.reduce((n, d) => n + parseDeck(d).length, 0), target: NIKL_TARGET[level] ?? null };
  });
  const where = new Map<string, string[]>();
  for (const d of decks) for (const w of parseDeck(d)) where.set(w.ko, [...(where.get(w.ko) ?? []), d.id]);
  const duplicates = Object.fromEntries([...where].filter(([, ids]) => ids.length > 1));
  return { perLevel, total: perLevel.reduce((n, l) => n + l.words, 0), duplicates };
}

export function formatStats(s: VocabStats): string {
  const rows = s.perLevel.map(l => {
    const name = l.level === 7 ? "Agency" : `TOPIK ${l.level}`;
    const target = l.target ? `${l.words}/${l.target} (${Math.round((l.words / l.target) * 100)}%)` : `${l.words}`;
    return `${name.padEnd(9)} ${String(l.decks).padStart(3)} dek  ${target}`;
  });
  const dupes = Object.entries(s.duplicates).map(([ko, ids]) => `  ${ko}: ${ids.join(", ")}`);
  return [...rows, `Total     ${s.total} kata`, `Duplikat lintas dek: ${dupes.length}`, ...dupes].join("\n");
}
