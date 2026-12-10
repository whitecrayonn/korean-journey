// Fase C: practice bank coverage, TOPIK II mock-exam assembly and scoring.
import { describe, expect, it } from "vitest";
import { practice, topik } from "../src/data/topik";
import { LEVEL_CUTS, SIM, buildPaper, countRight, estimateLevel, formatClock, pickSection, sectionScore } from "../src/core/topikSim";

/** Small deterministic PRNG so paper assembly is reproducible in tests. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("practice bank", () => {
  it("has at least 40 items per level 1–6", () => {
    for (let l = 1; l <= 6; l++) expect(practice.filter(p => p[0] === l).length, `TOPIK ${l}`).toBeGreaterThanOrEqual(40);
  });

  it("has no duplicate passages or scripts", () => {
    const seen = new Map<string, number>();
    for (const p of practice) seen.set(p[3], (seen.get(p[3]) ?? 0) + 1);
    expect([...seen].filter(([, n]) => n > 1).map(([t]) => t.slice(0, 40))).toEqual([]);
  });

  it("labels every listening line with 여자: or 남자:", () => {
    const bad = practice.filter(p => p[1] === "L")
      .flatMap(p => p[3].split("\n").filter(line => !/^(여자|남자): \S/.test(line)));
    expect(bad).toEqual([]);
  });

  it("gives every item an instruction, 4 distinct options and an Indonesian explanation", () => {
    const bad = practice.filter(p => !p[2].trim() || new Set(p[4]).size !== 4 || p[6].trim().length < 10);
    expect(bad.map(p => p[3].slice(0, 30))).toEqual([]);
  });

  it("does not always put the key in the same slot", () => {
    for (let l = 1; l <= 6; l++) {
      const slots = new Set(practice.filter(p => p[0] === l).map(p => p[5]));
      expect(slots.size, `TOPIK ${l}`).toBe(4);
    }
  });
});

describe("TOPIK II mock exam", () => {
  it("assembles 25 listening + 25 reading items from levels 3–6, easy to hard", () => {
    const paper = buildPaper(practice, mulberry32(7));
    for (const [rows, type, n] of [[paper.listening, "L", SIM.listenCount], [paper.reading, "R", SIM.readCount]] as const) {
      expect(rows).toHaveLength(n);
      expect(rows.every(r => r[1] === type && r[0] >= 3 && r[0] <= 6)).toBe(true);
      expect(new Set(rows).size).toBe(n);
      const lv = rows.map(r => r[0]);
      expect(lv).toEqual([...lv].sort((a, b) => a - b));
      for (const l of SIM.levels) expect(lv.filter(x => x === l).length, `level ${l}`).toBeGreaterThanOrEqual(6);
    }
  });

  it("draws a different paper with a different seed", () => {
    const a = buildPaper(practice, mulberry32(1)).reading.map(r => r[3]).join();
    const b = buildPaper(practice, mulberry32(2)).reading.map(r => r[3]).join();
    expect(a).not.toBe(b);
  });

  it("refuses to build a section from a bank that is too small", () => {
    expect(() => pickSection(practice.slice(0, 3), "L", 25)).toThrow(/butuh 25/);
  });

  it("borrows from other levels when one level runs dry", () => {
    const onlyL3 = practice.filter(p => p[1] === "R" && p[0] === 3).slice(0, 4);
    const rest = practice.filter(p => p[1] === "R" && p[0] > 3);
    const rows = pickSection([...onlyL3, ...rest], "R", 25, mulberry32(3));
    expect(rows).toHaveLength(25);
    expect(rows.filter(r => r[0] === 3)).toHaveLength(4);
  });

  it("counts unanswered items as wrong", () => {
    const rows = buildPaper(practice, mulberry32(9)).listening.slice(0, 3);
    expect(countRight(rows, [rows[0][5], null, (rows[2][5] + 1) % 4])).toBe(1);
  });

  it("scales section scores to 100", () => {
    expect(sectionScore(25, 25)).toBe(100);
    expect(sectionScore(0, 25)).toBe(0);
    expect(sectionScore(13, 25)).toBe(52);
    expect(sectionScore(30, 25)).toBe(100);
    expect(sectionScore(1, 0)).toBe(0);
  });

  it("estimates the level at the scaled cut-offs (80/100/127/153 of 200)", () => {
    expect(LEVEL_CUTS.map(([, m]) => m)).toEqual([153, 127, 100, 80]);
    expect(estimateLevel(40, 39)).toBe(0);
    expect(estimateLevel(40, 40)).toBe(3);
    expect(estimateLevel(50, 49)).toBe(3);
    expect(estimateLevel(50, 50)).toBe(4);
    expect(estimateLevel(63, 63)).toBe(4);
    expect(estimateLevel(64, 63)).toBe(5);
    expect(estimateLevel(76, 76)).toBe(5);
    expect(estimateLevel(77, 76)).toBe(6);
    expect(estimateLevel(100, 100)).toBe(6);
  });

  it("formats the countdown clock", () => {
    expect(formatClock(SIM.listenSec)).toBe("30:00");
    expect(formatClock(61)).toBe("01:01");
    expect(formatClock(-5)).toBe("00:00");
  });
});

describe("writing prompts", () => {
  const P = topik.writingPrompts;
  const pid = (p: (typeof P)[number]) => p.id ?? p.no;

  it("has unique prompt ids that never collide with an item number", () => {
    const ids = P.map(pid);
    expect(new Set(ids).size).toBe(ids.length);
    expect(P.filter(p => p.id && ["51", "52", "53", "54"].includes(p.id))).toEqual([]);
  });

  it("offers at least 7 prompts each for items 53 and 54", () => {
    expect(P.filter(p => p.no === "53").length).toBeGreaterThanOrEqual(7);
    expect(P.filter(p => p.no === "54").length).toBeGreaterThanOrEqual(7);
  });

  it("keeps every 53 model answer inside the 200–300 character target", () => {
    const bad = P.filter(p => p.no === "53").map(p => [pid(p), p.model.replace(/\n/g, "").length] as const)
      .filter(([, n]) => n < 200 || n > 300);
    expect(bad).toEqual([]);
  });

  it("gives every prompt a title and a model or outline", () => {
    expect(P.filter(p => !p.title || p.model.trim().length < 30).map(pid)).toEqual([]);
  });
});
