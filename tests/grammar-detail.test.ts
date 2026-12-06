// Structural checks for the full grammar explanations (Fase A). Language accuracy
// still needs human review; these guard keys, counts and quiz validity.
import { describe, expect, it } from "vitest";
import { allGrammar } from "../src/core/content";
import { genFormQuiz } from "../src/core/quizgen";
import { hasDetailLevel, loadGrammarDetail, type DetailMap } from "../src/data/grammar-detail";

const levels = [1, 2, 3, 4, 5, 6].filter(hasDetailLevel);
const ids = new Set(allGrammar().map(g => g.id));
const patterns = new Set(allGrammar().map(g => g.pat));

async function all(): Promise<DetailMap> {
  const maps = await Promise.all(levels.map(loadGrammarDetail));
  return Object.assign({}, ...maps);
}

describe("grammar details", () => {
  it("are keyed by existing progress IDs of their own level", async () => {
    for (const l of levels) {
      const keys = Object.keys(await loadGrammarDetail(l));
      expect(keys.filter(k => !ids.has(k))).toEqual([]);
      expect(keys.filter(k => !k.startsWith(`${l}:`))).toEqual([]);
    }
  });
  it("cover every grammar pattern in the curriculum (Fase A complete)", async () => {
    const covered = new Set(Object.keys(await all()));
    const missing = allGrammar().map(g => g.id).filter(id => !covered.has(id));
    expect(levels).toEqual([1, 2, 3, 4, 5, 6]);
    expect(missing).toEqual([]);
  });
  it("have every required part", async () => {
    for (const [id, d] of Object.entries(await all())) {
      const ctx = `${id}`;
      expect(d.form.length, ctx).toBeGreaterThanOrEqual(2);
      expect(d.examples.length, ctx).toBeGreaterThanOrEqual(4);
      expect(d.examples.length, ctx).toBeLessThanOrEqual(5);
      expect(d.examples.filter(([ko, tr]) => !/\{.+?\}/.test(ko) || !tr.trim()), ctx).toEqual([]);
      expect(d.compare.length, ctx).toBeGreaterThanOrEqual(1);
      expect(d.mistakes.length, ctx).toBeGreaterThanOrEqual(1);
      expect(d.topik.trim().length, ctx).toBeGreaterThan(0);
      expect(d.drills.length, ctx).toBeGreaterThanOrEqual(2);
    }
  });
  it("compare against patterns that exist in the curriculum", async () => {
    const unknown = Object.entries(await all()).flatMap(([id, d]) => d.compare.map(c => c[0]).filter(p => !patterns.has(p)).map(p => `${id} → ${p}`));
    expect(unknown).toEqual([]);
  });
  it("have drills with one blank, a unique correct answer and distinct wrong forms", async () => {
    for (const [id, d] of Object.entries(await all())) {
      for (const [sentence, correct, wrong] of d.drills) {
        expect(sentence.split("___").length - 1, `${id}: ${sentence}`).toBe(1);
        expect(wrong, `${id}: ${sentence}`).not.toContain(correct);
        expect(new Set([correct, ...wrong]).size, `${id}: ${sentence}`).toBe(4);
      }
    }
  });
  it("generate valid 'pilih bentuk yang benar' questions", async () => {
    const qs = genFormQuiz(await all(), 50);
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      expect(q.options.length).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.speakAfter).not.toContain("___");
    }
  });
});
