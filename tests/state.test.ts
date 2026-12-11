import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemStore } from "./memstore";
import { CARD_ID_MIGRATIONS, STORAGE_KEY, S, defaults, exportState, importState, loadFrom, mergeState, parseBackup, resolveCardId } from "../src/core/state";
import { addXP, checkQuests, dayStat, questList, rank, streakAlive } from "../src/core/gamify";
import { rateCard } from "../src/core/cards";
import { DAY } from "../src/core/date";

/** A backup exactly as v1 (vanilla JS) wrote it, minus fields added later. */
const V1_BACKUP = {
  v: 1, created: 1764900000000, xp: 1520,
  xpLog: { "2026-12-01": 120 }, secLog: { "2026-12-01": 3600 },
  streak: { count: 4, best: 9, last: "2026-12-01" },
  settings: { name: "Rina", mode: "serius", targetLevel: 5, targetDate: "2027-10-17", theme: "dark", rate: 0.85, unlockAll: false, voice: "", onboarded: true },
  grammar: { "1:이에요/예요": 1764900000000 },
  cards: { "l1-greet:안녕하세요": { ivl: 4, ease: 2.5, reps: 2, lapses: 0, due: 1765300000000, lo: 1 } },
  custom: [{ ko: "설레다", id: "berdebar", ex: "" }],
  tasks: { "h-keyboard": 1764900000000 }, boss: { 1: { best: 13, passed: true } }, badges: { "first-step": 1764900000000 },
  stats: { quizRight: 40, quizTotal: 50, listenRight: 12, speedBest: 18, matchBest: 0 },
  writings: [], day: { date: "2026-12-01", newCards: 3, reviews: 10, grammar: 1, quiz: 5, listen: 2, task: 0, questBonus: false },
};

let store: MemStore;
beforeEach(() => { store = new MemStore(); loadFrom(store); });

describe("state persistence", () => {
  it("starts from defaults when storage is empty", () => {
    expect(S().xp).toBe(0);
    expect(S().v).toBe(1);
  });
  it("loads a v1 save from the same localStorage key and fills new fields", () => {
    store.setItem(STORAGE_KEY, JSON.stringify(V1_BACKUP));
    const s = loadFrom(store);
    expect(s.xp).toBe(1520);
    expect(s.cards["l1-greet:안녕하세요"].ivl).toBe(4);
    expect(s.settings.name).toBe("Rina");
    expect(s.stats.hangulBest).toBe(0); // missing in this backup → default
  });
  it("recovers from corrupt storage instead of crashing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    store.setItem(STORAGE_KEY, "{not json");
    expect(loadFrom(store).xp).toBe(0);
    warn.mockRestore();
  });
  it("round-trips export → import exactly (PRD §13 laptop → iPhone)", () => {
    store.setItem(STORAGE_KEY, JSON.stringify(V1_BACKUP));
    loadFrom(store);
    const dump = exportState();
    const other = new MemStore();
    loadFrom(other);
    importState(dump);
    expect(JSON.parse(exportState())).toEqual(JSON.parse(dump));
    expect(JSON.parse(other.getItem(STORAGE_KEY)!).xp).toBe(1520);
  });
  it("rejects files that are not Korean Journey backups", () => {
    expect(() => parseBackup("hello")).toThrow();
    expect(() => parseBackup("[]")).toThrow();
    expect(() => parseBackup(JSON.stringify({ v: 2 }))).toThrow();
    expect(() => parseBackup("null")).toThrow();
  });
  it("repairs wrong types in a hand-edited backup", () => {
    const s = mergeState({ ...defaults(), cards: null, custom: "x", settings: "x", xp: "lots" });
    expect(s.cards).toEqual({});
    expect(s.custom).toEqual([]);
    expect(s.settings.mode).toBe("kilat");
    expect(s.xp).toBe(0);
  });
  it("keeps unknown fields from a newer version", () => {
    const s = mergeState({ ...defaults(), futureField: 7 });
    expect((s as unknown as Record<string, unknown>).futureField).toBe(7);
  });
  it("migrates retired v1 and duplicate card IDs on load and backup import", () => {
    const legacy = {
      ...V1_BACKUP,
      cards: {
        ...V1_BACKUP.cards,
        "l1-greet:화이팅": { ivl: 12, ease: 2.6, reps: 4, lapses: 0, due: 1766000000000, lo: 1 as const },
        "l2-transport:여권": { ivl: 6, ease: 2.5, reps: 2, lapses: 1, due: 1765500000000 },
        "l5-stage:팬 미팅": { ivl: 3, ease: 2.4, reps: 1, lapses: 0, due: 1765400000000 },
        "future-deck:신조어": { ivl: 1, ease: 2.5, reps: 1, lapses: 0, due: 1765400000000 },
      },
    };
    const s = parseBackup(JSON.stringify(legacy));
    expect(s.cards["l1-greet:화이팅"]).toBeUndefined();
    expect(s.cards["l1-greet:파이팅"]).toEqual(legacy.cards["l1-greet:화이팅"]);
    expect(s.cards["l2-transport:여권"]).toBeUndefined();
    expect(s.cards["l2-travel:여권"]).toEqual(legacy.cards["l2-transport:여권"]);
    expect(s.cards["ag-industry:팬미팅"]).toEqual(legacy.cards["l5-stage:팬 미팅"]);
    expect(s.cards["future-deck:신조어"]).toEqual(legacy.cards["future-deck:신조어"]);
    expect(mergeState(s)).toEqual(s); // idempotent
  });
  it("resolves collisions on consolidated card IDs by keeping stronger progress regardless of key order", () => {
    const stronger = { ivl: 20, ease: 2.6, reps: 6, lapses: 0, due: 1767000000000 };
    const weaker = { ivl: 2, ease: 2.5, reps: 1, lapses: 0, due: 1765100000000 };
    const a = mergeState({ ...defaults(), cards: { "l4-media:조회수": weaker, "l4-broadcast:조회 수": stronger } });
    const b = mergeState({ ...defaults(), cards: { "l4-broadcast:조회 수": stronger, "l4-media:조회수": weaker } });
    expect(a.cards["l4-media:조회 수"]).toEqual(stronger);
    expect(b.cards["l4-media:조회 수"]).toEqual(stronger);
    expect(a.cards["l4-media:조회수"]).toBeUndefined();
    expect(a.cards["l4-broadcast:조회 수"]).toBeUndefined();
  });
  it("handles tie-breakers, malformed collision entries, and prototype-named keys safely", () => {
    const sameRepsHigherIvl = { ivl: 10, ease: 2.5, reps: 3, lapses: 0, due: 1765100000000 };
    const sameRepsLowerIvl = { ivl: 4, ease: 2.5, reps: 3, lapses: 0, due: 1769999999999 };
    const s = mergeState({
      ...defaults(),
      cards: {
        "ag-concert:사전녹화": sameRepsLowerIvl,
        "l5-stage:사전 녹화": sameRepsHigherIvl,
        "l4-civil:공공 기관": "corrupt",
        "l5-politics:공공기관": sameRepsLowerIvl,
      },
    });
    expect(s.cards["ag-concert:사전 녹화"]).toEqual(sameRepsHigherIvl);
    expect(s.cards["l5-politics:공공기관"]).toEqual(sameRepsLowerIvl);
    expect(resolveCardId("toString")).toBe("toString");
    expect(Object.keys(CARD_ID_MIGRATIONS).length).toBeGreaterThanOrEqual(35);
  });
});

describe("gamification", () => {
  it("ranks by XP thresholds", () => {
    expect(rank(0).cur[1]).toBe("연습생");
    expect(rank(399).idx).toBe(0);
    expect(rank(400).idx).toBe(1);
    expect(rank(32000).next).toBeUndefined();
  });
  it("continues a streak from yesterday and resets after a gap", () => {
    const now = Date.now();
    addXP(5, undefined, now - DAY);
    addXP(5, undefined, now);
    expect(S().streak.count).toBe(2);
    expect(streakAlive(now)).toBe(2);
    expect(streakAlive(now + 2 * DAY)).toBe(0);
    addXP(5, undefined, now + 3 * DAY);
    expect(S().streak.count).toBe(1);
    expect(S().streak.best).toBe(2);
  });
  it("awards the daily quest bonus only once per day", async () => {
    vi.useFakeTimers();
    const d = dayStat();
    Object.assign(d, { reviews: 10, newCards: 5, quiz: 10 });
    expect(questList().every(q => q.done)).toBe(true);
    checkQuests(); checkQuests();
    vi.advanceTimersByTime(400);
    expect(S().xp).toBe(40);
    checkQuests();
    vi.advanceTimersByTime(400);
    expect(S().xp).toBe(40);
    vi.useRealTimers();
  });
  it("gives +5 XP for a new card and +2 for a review", () => {
    rateCard("l1-greet:네", 2);
    expect(S().xp).toBe(5);
    rateCard("l1-greet:네", 2);
    expect(S().xp).toBe(7);
    expect(S().day.newCards).toBe(1);
    expect(S().day.reviews).toBe(1);
  });
});
