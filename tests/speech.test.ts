// Fase D: speaking-practice scoring, sentence picking, quest and badges.
import { beforeEach, describe, expect, it } from "vitest";
import { MemStore } from "./memstore";
import { S, loadFrom, mergeState } from "../src/core/state";
import { questList, recordInterview, recordShadow } from "../src/core/gamify";
import { badges } from "../src/data/roadmap";
import { editDistance, normalizeKo, pickShadow, similarity, similarityLabel } from "../src/core/speech";

beforeEach(() => { loadFrom(new MemStore()); });

describe("similarity", () => {
  it("ignores grammar braces, punctuation and spaces", () => {
    expect(normalizeKo("저는 {학생이에요}.")).toBe("저는학생이에요");
    expect(similarity("저는 {학생이에요}.", "저는 학생이에요")).toBe(100);
  });

  it("counts edits per Hangul syllable", () => {
    expect(editDistance("학생", "학생")).toBe(0);
    expect(editDistance("학생", "학교")).toBe(1);
    expect(editDistance("", "학생")).toBe(2);
    expect(similarity("학생이에요", "학교이에요")).toBe(80);
  });

  it("returns 0 when either side is empty", () => {
    expect(similarity("", "안녕")).toBe(0);
    expect(similarity("안녕하세요", "   ")).toBe(0);
  });

  it("labels scores in bands", () => {
    expect(similarityLabel(95)).toBe("Sangat mirip");
    expect(similarityLabel(70)).toBe("Cukup mirip");
    expect(similarityLabel(40)).toBe("Sebagian tertangkap");
    expect(similarityLabel(10)).toBe("Belum tertangkap");
  });
});

describe("pickShadow", () => {
  const pool = ["가", "나", "다", "라", "마", "바", "가"].map((ko, i) => ({ ko, tr: `t${i}`, src: "x" }));

  it("returns n distinct sentences", () => {
    const got = pickShadow(pool, 5, () => 0.3);
    expect(got).toHaveLength(5);
    expect(new Set(got.map(g => g.ko)).size).toBe(5);
  });

  it("returns fewer when the pool is small", () => {
    expect(pickShadow(pool, 20)).toHaveLength(6);
  });
});

describe("speaking quest and badges", () => {
  it("adds 'Shadowing 5 kalimat' only in Serius mode", () => {
    expect(questList().some(q => q.label.includes("Shadowing"))).toBe(false);
    S().settings.mode = "serius";
    const q = () => questList().find(x => x.label.includes("Shadowing"))!;
    expect(q().need).toBe(5);
    for (let i = 0; i < 5; i++) recordShadow();
    expect(q().done).toBe(true);
  });

  it("awards shadow-50 and interviewer badges", () => {
    for (let i = 0; i < 49; i++) recordShadow();
    expect(S().badges["shadow-50"]).toBeUndefined();
    recordShadow();
    expect(S().badges["shadow-50"]).toBeTruthy();
    for (let i = 0; i < 8; i++) recordInterview();
    expect(S().stats.interviews).toBe(8);
    expect(S().badges["interviewer"]).toBeTruthy();
  });

  it("registers both new badges", () => {
    const ids = badges.map(b => b[0]);
    expect(ids).toContain("shadow-50");
    expect(ids).toContain("interviewer");
  });

  it("loads an older backup without the new fields", () => {
    const s = mergeState({ v: 1, stats: { quizRight: 3 }, day: { date: "2026-12-01", quiz: 2 } });
    expect(s.stats.shadowTotal).toBe(0);
    expect(s.stats.interviews).toBe(0);
    expect(s.stats.quizRight).toBe(3);
    expect(s.day.shadow).toBe(0);
  });
});
