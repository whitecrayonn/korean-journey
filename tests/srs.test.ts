import { describe, expect, it } from "vitest";
import { DAY } from "../src/core/date";
import { intervalLabel, schedule } from "../src/core/srs";
import type { Card } from "../src/core/state";

const NOW = 1_800_000_000_000;

describe("SM-2 lite scheduler (PRD F4)", () => {
  it("new card: Lagi → 1 minute, Sulit/Bagus → 1 day, Mudah → 4 days", () => {
    expect(schedule(undefined, 0, NOW).card.due).toBe(NOW + 60_000);
    expect(schedule(undefined, 1, NOW).card.ivl).toBe(1);
    expect(schedule(undefined, 2, NOW).card.ivl).toBe(1);
    const easy = schedule(undefined, 3, NOW).card;
    expect(easy.ivl).toBe(4);
    expect(easy.due).toBe(NOW + 4 * DAY); // PRD §13: "Mudah" on a new card hides it for 4 days
  });
  it("flags only never-passed cards as new", () => {
    const first = schedule(undefined, 2, NOW);
    expect(first.wasNew).toBe(true);
    expect(schedule(first.card, 2, NOW).wasNew).toBe(false);
    // failing a new card keeps it new until it is passed once
    const failed = schedule(undefined, 0, NOW);
    expect(schedule(failed.card, 2, NOW).wasNew).toBe(true);
  });
  it("review: Bagus multiplies by ease, Mudah by ease×1.3 and raises ease", () => {
    const c: Card = { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: NOW, lo: 1 };
    expect(schedule(c, 2, NOW).card.ivl).toBe(25);
    const e = schedule(c, 3, NOW).card;
    expect(e.ivl).toBeCloseTo(32.5);
    expect(e.ease).toBeCloseTo(2.65);
  });
  it("review: Sulit ×1.2 and ease −0.15; Lagi resets, counts a lapse, ease −0.2", () => {
    const c: Card = { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: NOW, lo: 1 };
    const h = schedule(c, 1, NOW).card;
    expect(h.ivl).toBe(12); expect(h.ease).toBeCloseTo(2.35);
    const a = schedule(c, 0, NOW).card;
    expect(a.ivl).toBe(0); expect(a.lapses).toBe(1); expect(a.ease).toBeCloseTo(2.3);
  });
  it("clamps ease at 1.3 and interval at 365 days", () => {
    const low: Card = { ivl: 5, ease: 1.35, reps: 9, lapses: 4, due: NOW, lo: 1 };
    expect(schedule(low, 0, NOW).card.ease).toBe(1.3);
    const big: Card = { ivl: 300, ease: 3, reps: 9, lapses: 0, due: NOW, lo: 1 };
    expect(schedule(big, 3, NOW).card.ivl).toBe(365);
  });
  it("does not mutate the input card", () => {
    const c: Card = { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: NOW, lo: 1 };
    const copy = { ...c };
    schedule(c, 3, NOW);
    expect(c).toEqual(copy);
  });
  it("labels intervals", () => {
    expect(intervalLabel(undefined, 0)).toBe("1 mnt");
    expect(intervalLabel(undefined, 3)).toBe("4 hr");
    expect(intervalLabel({ ivl: 30, ease: 2.5, reps: 5, lapses: 0, due: 0, lo: 1 }, 2)).toBe("3 bln");
  });
});
