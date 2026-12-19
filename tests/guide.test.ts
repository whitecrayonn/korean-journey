import { beforeEach, describe, expect, it } from "vitest";
import { MemStore } from "./memstore";
import { S, loadFrom } from "../src/core/state";
import { buildPlan, planSummary, todayPlan, type GuideCtx } from "../src/core/guide";
import { dayStat } from "../src/core/gamify";

beforeEach(() => { loadFrom(new MemStore()); });

const zero = { reviews: 0, newCards: 0, grammar: 0, quiz: 0, listen: 0, shadow: 0, task: 0 };
const ctx = (over: Partial<GuideCtx> = {}): GuideCtx => ({
  level: 1, mode: "kilat", weekday: 2, day: { ...zero }, due: 4,
  deck: { id: "l1-greet", title: "Salam" }, quizDeck: "l1-greet",
  grammar: { id: "1:-이에요/예요", pat: "-이에요/예요", mean: "adalah" }, grammarLeft: 10,
  mission: "Rekam video", levelPct: 10, bossPassed: false, writingsToday: 0, hangulBest: 90, ...over,
});

describe("guided daily path", () => {
  it("kilat weekday: review → new words → grammar → quiz, in that order", () => {
    const p = buildPlan(ctx());
    expect(p.map(x => x.id)).toEqual(["review", "new", "grammar", "quiz"]);
    expect(p[0].need).toBe(4);
    expect(planSummary(p).cur?.id).toBe("review");
  });
  it("steps tick off from today's counters and the next one becomes current", () => {
    const p = buildPlan(ctx({ day: { ...zero, reviews: 4, newCards: 5 }, due: 0 }));
    expect(p[0].done && p[1].done).toBe(true);
    const sum = planSummary(p);
    expect(sum.cur?.id).toBe("grammar");
    expect(sum.idx).toBe(3);
  });
  it("review step is left out when nothing is due and nothing was reviewed", () => {
    expect(buildPlan(ctx({ due: 0 })).some(x => x.id === "review")).toBe(false);
  });
  it("serius adds listening and shadowing with the quest targets", () => {
    const p = buildPlan(ctx({ mode: "serius", due: 50 }));
    expect(p.find(x => x.id === "review")!.need).toBe(30);
    expect(p.find(x => x.id === "new")!.need).toBe(15);
    expect(p.find(x => x.id === "grammar")!.need).toBe(2);
    expect(p.map(x => x.id)).toContain("listen");
    expect(p.map(x => x.id)).toContain("shadow");
  });
  it("Hangul stage: learn, then quiz", () => {
    const p = buildPlan(ctx({ level: 0, hangulBest: 40, due: 0 }));
    expect(p.map(x => x.id)).toEqual(["hangul-learn", "hangul-quiz", "mission"]);
    expect(p[0].href).toBe("#/hangul/rakit");
  });
  it("weekly rhythm: Saturday mission and boss are optional and never block 'selesai'", () => {
    const p = buildPlan(ctx({ weekday: 6, levelPct: 70, due: 0, day: { ...zero, newCards: 5, grammar: 1, quiz: 10 } }));
    expect(p.filter(x => x.optional).map(x => x.id)).toEqual(["mission", "boss"]);
    expect(planSummary(p).allDone).toBe(true);
  });
  it("Sunday adds TOPIK writing from level 3", () => {
    expect(buildPlan(ctx({ weekday: 0, level: 3 })).some(x => x.id === "weekly-write")).toBe(true);
    expect(buildPlan(ctx({ weekday: 0, level: 1 })).some(x => x.id === "weekly-listen")).toBe(true);
  });
  it("grammar link survives the slash in the pattern id", () => {
    const g = buildPlan(ctx()).find(x => x.id === "grammar")!;
    expect(g.href).toBe("#/grammar/1/1%3A-%EC%9D%B4%EC%97%90%EC%9A%94%2F%EC%98%88%EC%9A%94");
  });
  it("todayPlan reads the live state", () => {
    expect(todayPlan()[0].id).toBe("hangul-learn");
    S().stats.hangulBest = 85;
    const p = todayPlan();
    expect(p.find(x => x.id === "new")?.href).toMatch(/^#\/vocab\/study\/l1-/);
    expect(p.find(x => x.id === "grammar")?.href).toMatch(/^#\/grammar\/1\//);
    dayStat().quiz = 99;
    expect(todayPlan().find(x => x.id === "quiz")?.done).toBe(true);
  });
});
