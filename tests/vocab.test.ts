// Fase B guard rails. Run `npm run vocab:stats` to print the report.
import { describe, expect, it } from "vitest";
import { vocabDecks } from "../src/data/vocab";
import { formatStats, vocabStats } from "../src/core/vocabStats";

/** Cross-deck duplicates that existed in v1 (mostly homonyms). New decks must not add more. */
const KNOWN_DUPLICATES = ["감사합니다", "일", "이", "열", "병", "회사", "시장", "아침", "좋다", "아프다",
  // Fase B: intentional homonyms (different meaning, same spelling)
  "팔", // 8 (l1-num-sino) vs lengan (l1-body2)
  "고소하다", // gurih (l3-cuisine) vs menuntut secara pidana (l4-law)
];

describe("vocabulary", () => {
  const stats = vocabStats(vocabDecks);

  it("prints the per-level report", () => {
    console.log("\n" + formatStats(stats));
    expect(stats.total).toBeGreaterThanOrEqual(1225);
  });

  it("adds no new cross-deck duplicates", () => {
    const extra = Object.keys(stats.duplicates).filter(ko => !KNOWN_DUPLICATES.includes(ko));
    expect(extra.map(ko => `${ko} (${stats.duplicates[ko].join(", ")})`)).toEqual([]);
  });

  it("uses only safe characters in words and meanings", () => {
    for (const d of vocabDecks) {
      for (const pair of d.words.split(";").map(s => s.trim()).filter(Boolean)) {
        const parts = pair.split("|");
        expect(parts.length, `${d.id}: ${pair}`).toBe(2);
        expect(parts[0].trim().length, `${d.id}: ${pair}`).toBeGreaterThan(0);
        expect(parts[1].trim().length, `${d.id}: ${pair}`).toBeGreaterThan(0);
      }
    }
  });

  it("keeps new decks at a sane size", () => {
    const sizes = vocabDecks.map(d => d.words.split(";").filter(s => s.trim()).length);
    expect(Math.max(...sizes)).toBeLessThanOrEqual(45);
  });
});
