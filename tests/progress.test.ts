import { beforeEach, describe, expect, it } from "vitest";
import { MemStore } from "./memstore";
import { S, loadFrom } from "../src/core/state";
import { currentLevel, isUnlocked, nextSteps, stageDone } from "../src/core/progress";
import { genBoss, genGrammarQuiz, genHangulQuiz, genVocabQuiz } from "../src/core/quizgen";
import { allWords } from "../src/core/content";
import { exParts } from "../src/core/util";

beforeEach(() => { loadFrom(new MemStore()); });

describe("level unlocking (PRD F1, §13)", () => {
  it("new learner starts at Hangul with level 1 locked", () => {
    expect(currentLevel()).toBe(0);
    expect(isUnlocked(1)).toBe(false);
    expect(nextSteps()[0].title).toBe("Mulai dari Hangul");
  });
  it("Hangul quiz ≥ 80% unlocks level 1", () => {
    S().stats.hangulBest = 79;
    expect(isUnlocked(1)).toBe(false);
    S().stats.hangulBest = 80;
    expect(stageDone(0)).toBe(true);
    expect(isUnlocked(1)).toBe(true);
    expect(currentLevel()).toBe(1);
  });
  it("beating boss 2 unlocks level 3; Agency opens after TOPIK 3", () => {
    S().stats.hangulBest = 90;
    S().boss[1] = { best: 13, passed: true };
    S().boss[2] = { best: 12, passed: true };
    expect(isUnlocked(3)).toBe(true);
    expect(isUnlocked(4)).toBe(false);
    expect(isUnlocked(7)).toBe(false);
    S().boss[3] = { best: 14, passed: true };
    expect(isUnlocked(7)).toBe(true);
  });
  it("unlockAll opens every level", () => {
    S().settings.unlockAll = true;
    expect([1, 2, 3, 4, 5, 6, 7].every(isUnlocked)).toBe(true);
  });
});

describe("question generators", () => {
  const valid = (qs: { options: string[]; answer: number }[]) =>
    qs.every(q => q.answer >= 0 && q.answer < q.options.length && new Set(q.options).size === q.options.length);
  it("builds valid grammar quizzes with unique options for every level", () => {
    for (let l = 1; l <= 6; l++) {
      const qs = genGrammarQuiz(l, 12);
      expect(qs.length).toBe(12);
      expect(valid(qs)).toBe(true);
    }
  });
  it("builds valid vocab and hangul quizzes", () => {
    for (let k = 0; k < 20; k++) {
      expect(valid(genVocabQuiz(allWords(1), 12, "mix"))).toBe(true);
      expect(valid(genHangulQuiz(20))).toBe(true);
    }
  });
  it("boss battle always has 15 questions", () => {
    for (let l = 1; l <= 6; l++) expect(genBoss(l).length).toBe(15);
  });
  it("splits highlighted grammar examples", () => {
    expect(exParts("저는 {학생이에요}.")).toEqual([{ t: "저는 ", hl: false }, { t: "학생이에요", hl: true }, { t: ".", hl: false }]);
  });
});
