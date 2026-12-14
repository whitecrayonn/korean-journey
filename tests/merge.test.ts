import { describe, expect, it } from "vitest";
import { mergeStates } from "../src/core/merge";
import { defaults, type State } from "../src/core/state";

const card = (reps: number, ivl = reps, due = 1_000 + reps) => ({ ivl, ease: 2.5, reps, lapses: 0, due });
const clone = (s: State): State => JSON.parse(JSON.stringify(s));

function laptop(): State {
  const s = defaults();
  s.created = 100;
  s.xp = 500; s.xpLog = { "2026-12-12": 200, "2026-12-13": 300 };
  s.streak = { count: 2, best: 5, last: "2026-12-13" };
  s.settings = { ...s.settings, name: "WP", onboarded: true, targetLevel: 6 };
  s.cards = { "l1-greet:안녕하세요": card(3), "l1-greet:감사합니다": card(1) };
  s.grammar = { "1:이에요/예요": 10 };
  s.custom = [{ ko: "설레다", id: "berdebar" }];
  s.stats.quizRight = 10; s.stats.quizTotal = 12;
  return s;
}

describe("mergeStates", () => {
  it("first sync: a fresh phone profile does not overwrite the laptop", () => {
    const phone = defaults();
    phone.settings = { ...phone.settings, name: "x", onboarded: true };
    const m = mergeStates(null, phone, laptop());
    expect(m.xp).toBe(500);
    expect(m.settings.name).toBe("WP");
    expect(m.settings.targetLevel).toBe(6);
    expect(m.cards["l1-greet:안녕하세요"].reps).toBe(3);
    expect(m.custom).toHaveLength(1);
  });

  it("first sync never counts the same progress twice", () => {
    const m = mergeStates(null, laptop(), laptop());
    expect(m.xp).toBe(500);
    expect(m.xpLog["2026-12-13"]).toBe(300);
    expect(m.stats.quizTotal).toBe(12);
  });

  it("adds XP and counters earned on both devices since the last sync", () => {
    const base = laptop();
    const a = clone(base), b = clone(base);
    a.xp += 30; a.xpLog["2026-12-14"] = 30; a.stats.quizTotal += 5;
    b.xp += 20; b.xpLog["2026-12-14"] = 20; b.stats.quizTotal += 2;
    const m = mergeStates(base, a, b);
    expect(m.xp).toBe(550);
    expect(m.xpLog["2026-12-14"]).toBe(50);
    expect(m.stats.quizTotal).toBe(19);
    expect(m.streak).toMatchObject({ count: 3, last: "2026-12-14" });
  });

  it("keeps the stronger card when both devices reviewed it, and new cards from each", () => {
    const base = laptop();
    const a = clone(base), b = clone(base);
    a.cards["l1-greet:안녕하세요"] = card(5);
    b.cards["l1-greet:안녕하세요"] = card(4);
    b.cards["l2-shop:사다"] = card(1);
    const m = mergeStates(base, a, b);
    expect(m.cards["l1-greet:안녕하세요"].reps).toBe(5);
    expect(m.cards["l2-shop:사다"].reps).toBe(1);
  });

  it("takes a lapse on one device over the untouched copy on the other", () => {
    const base = laptop();
    const a = clone(base), b = clone(base);
    a.cards["l1-greet:안녕하세요"] = { ...card(3, 1, 5_000), lapses: 1 };
    const m = mergeStates(base, a, b);
    expect(m.cards["l1-greet:안녕하세요"].lapses).toBe(1);
  });

  it("migrates retired card IDs from either side", () => {
    const old = laptop();
    old.cards = { "l1-greet:화이팅": card(4) } as State["cards"];
    const m = mergeStates(null, defaults(), old);
    expect(m.cards["l1-greet:파이팅"].reps).toBe(4);
    expect(m.cards["l1-greet:화이팅"]).toBeUndefined();
  });

  it("respects removals made on one device", () => {
    const base = laptop();
    const a = clone(base), b = clone(base);
    delete a.grammar["1:이에요/예요"];
    a.custom = []; delete a.cards["custom:설레다"];
    b.cards["custom:설레다"] = card(1);
    base.cards["custom:설레다"] = card(1);
    const m = mergeStates(base, a, b);
    expect(m.grammar["1:이에요/예요"]).toBeUndefined();
    expect(m.custom).toHaveLength(0);
    expect(m.cards["custom:설레다"]).toBeUndefined();
  });

  it("takes the setting that changed since the last sync", () => {
    const base = laptop();
    const a = clone(base), b = clone(base);
    b.settings.theme = "dark";
    a.settings.rate = 1.1;
    const m = mergeStates(base, a, b);
    expect(m.settings.theme).toBe("dark");
    expect(m.settings.rate).toBe(1.1);
  });

  it("keeps writings, sims, badges and boss results from both devices", () => {
    const a = laptop(), b = laptop();
    a.writings = [{ no: "51", text: "가", chars: 1, ts: 1 }];
    b.writings = [{ no: "52", text: "나", chars: 1, ts: 2 }];
    a.sims = [{ ts: 5, listen: 50, read: 60, level: 3 }];
    a.badges = { "first-step": 9 }; b.badges = { "first-step": 7, "words-50": 8 };
    a.boss = { 1: { best: 13, passed: true } }; b.boss = { 1: { best: 15, passed: false } };
    const m = mergeStates(laptop(), a, b);
    expect(m.writings.map(w => w.no)).toEqual(["51", "52"]);
    expect(m.sims).toHaveLength(1);
    expect(m.badges).toEqual({ "first-step": 7, "words-50": 8 });
    expect(m.boss[1]).toEqual({ best: 15, passed: true });
  });

  it("merges today's quest counters and keeps the later day", () => {
    const base = laptop(); base.day = { ...base.day, date: "2026-12-14", reviews: 5 };
    const a = clone(base), b = clone(base);
    a.day.reviews = 8; b.day.reviews = 7; b.day.questBonus = true;
    const m = mergeStates(base, a, b);
    expect(m.day.reviews).toBe(10);
    expect(m.day.questBonus).toBe(true);
    const c = clone(base); c.day = { ...c.day, date: "2026-12-15", reviews: 1 };
    expect(mergeStates(base, a, c).day.date).toBe("2026-12-15");
  });

  it("keeps unknown fields from a newer build", () => {
    const b = { ...laptop(), future: { x: 1 } };
    const m = mergeStates(null, laptop(), b) as State & { future?: unknown };
    expect(m.future).toEqual({ x: 1 });
  });
});
