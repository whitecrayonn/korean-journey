// Persistent learner state. The shape and the localStorage key are the v1
// contract: backups exported from v1 must import unchanged.
import { signal } from "@preact/signals";

export const STORAGE_KEY = "kj_state_v1";

export interface Card { ivl: number; ease: number; reps: number; lapses: number; due: number; lo?: 1 }
export interface CustomWord { ko: string; id: string; ex?: string }
export interface Writing { no: string; text: string; chars: number; ts: number; /** Prompt id ("53-2"); absent for the original one-per-item prompts. */ pid?: string }
/** One finished TOPIK II mock exam (scores on the 100-point section scale). */
export interface SimRecord { ts: number; listen: number; read: number; level: number }
export interface DayStat {
  date: string | null; newCards: number; reviews: number; grammar: number;
  quiz: number; listen: number; task: number; questBonus: boolean;
  /** Sentences shadowed today (Fase D). */
  shadow: number;
}
export type DayField = Exclude<keyof DayStat, "date" | "questBonus">;
export interface Settings {
  name: string; mode: "kilat" | "serius"; targetLevel: number; targetDate: string;
  theme: "auto" | "light" | "dark"; rate: number; unlockAll: boolean; voice: string; onboarded?: boolean;
  /** Opt-in: show a speech-recognition transcript (audio goes to the browser vendor). */
  speechRec?: boolean;
}
export interface Stats {
  quizRight: number; quizTotal: number; listenRight: number; speedBest: number; matchBest: number; hangulBest: number;
  /** Fase D speaking practice totals. */
  shadowTotal: number; interviews: number;
}
export interface State {
  v: 1; created: number; xp: number;
  xpLog: Record<string, number>; secLog: Record<string, number>;
  streak: { count: number; best: number; last: string | null };
  settings: Settings;
  grammar: Record<string, number>;
  cards: Record<string, Card>;
  custom: CustomWord[];
  tasks: Record<string, number>;
  boss: Record<string, { best: number; passed: boolean }>;
  badges: Record<string, number>;
  stats: Stats;
  writings: Writing[];
  sims: SimRecord[];
  day: DayStat;
}

export interface StorageLike { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }

export const emptyDay = (date: string | null = null): DayStat =>
  ({ date, newCards: 0, reviews: 0, grammar: 0, quiz: 0, listen: 0, task: 0, questBonus: false, shadow: 0 });

export const defaults = (): State => ({
  v: 1, created: Date.now(), xp: 0, xpLog: {}, secLog: {},
  streak: { count: 0, best: 0, last: null },
  settings: { name: "", mode: "kilat", targetLevel: 5, targetDate: "", theme: "auto", rate: 0.9, unlockAll: false, voice: "" },
  grammar: {}, cards: {}, custom: [], tasks: {}, boss: {}, badges: {},
  stats: { quizRight: 0, quizTotal: 0, listenRight: 0, speedBest: 0, matchBest: 0, hangulBest: 0, shadowTotal: 0, interviews: 0 },
  writings: [], sims: [], day: emptyDay(),
});

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);

/**
 * Retired card IDs (`deckId:korean`) mapped to their canonical replacements
 * after Stage 3 spelling, spacing, deduplication, and deck-placement fixes.
 * Applied inside `mergeState` so existing browser storage and v1 backups keep
 * all SRS progress.
 */
export const CARD_ID_MIGRATIONS: Readonly<Record<string, string>> = {
  // Spelling / spacing / format fixes
  "l1-greet:화이팅": "l1-greet:파이팅",
  "l4-media:조회수": "l4-media:조회 수",
  "l4-verb:미치다 (영향을)": "l4-verb:영향을 미치다",
  "ag-concert:사전녹화": "ag-concert:사전 녹화",
  "l6-startup:락인 효과": "l6-startup:록인 효과",
  "l5-justice:묻지마 범죄": "l5-justice:묻지 마 범죄",
  "l4-proverb:말 한마디로 천 냥 빚을 갚는다": "l4-proverb:말 한마디에 천 냥 빚도 갚는다",
  // Space-inconsistent cross-deck duplicates consolidated to one canonical card
  "l4-broadcast:조회 수": "l4-media:조회 수",
  "l5-stage:사전 녹화": "ag-concert:사전 녹화",
  "l5-stage:팬 미팅": "ag-industry:팬미팅",
  "l4-sportbiz:국가 대표": "l3-sport:국가대표",
  "l4-broadcast:기자 회견": "l3-news:기자회견",
  "l4-civil:공공 기관": "l5-politics:공공기관",
  "l5-foodsecurity:유통 기한": "l2-shop2:유통기한",
  "l1-place2:출입국관리사무소": "l1-place2:출입국 관리 사무소",
  "l1-place2:주민센터": "l1-place2:주민 센터",
  "l4-civil:출입국 관리 사무소": "l1-place2:출입국 관리 사무소",
  "l4-civil:주민 센터": "l1-place2:주민 센터",
  // Misplaced deck moves (part of speech / topic alignment)
  "l1-adj2:늙다": "l1-verb2:늙다",
  "l2-transport:여권": "l2-travel:여권",
  "l2-household:컵라면": "l2-cooking:컵라면",
  "l3-honorific:대하다": "l3-verb2:대하다",
  "l3-honorific:상대하다": "l3-verb2:상대하다",
  "l4-comm2:털어내다": "l4-verb6:털어내다",
  "l5-verb-b:해이하다": "l5-adj3:해이하다",
  "l6-verb-d:무색하다": "l6-adj-c:무색하다",
  "l6-verb-j:분분하다": "l6-adj-c:분분하다",
  "l6-verb-e:수모": "l6-hanja-e:수모",
  "l6-news-verb:일파만파": "l6-hanja-e:일파만파",
  "l6-written-connect:견주다": "l6-verb-j:견주다",
  "l5-verb-i:획득하다": "l5-verb-g:획득하다",
  "l5-verb-i:신설하다": "l5-verb-g:신설하다",
  "l5-verb-i:둔갑하다": "l5-verb-g:둔갑하다",
  "l5-verb-i:활발해지다": "l5-verb-g:활발해지다",
  "l6-academic-verb:탈맥락화": "l6-hanja-e:탈맥락화",
  "l6-academic-verb:탈정치화": "l6-hanja-e:탈정치화",
  "l6-academic-verb:해체하다": "l6-verb-j:해체하다",
  "l6-saja5:등용문": "l6-hanja-e:등용문",
  "l6-saja5:각고": "l6-hanja-e:각고",
  "l6-saja5:가타부타": "l6-hanja-e:가타부타",
  "l6-native-adj-a:다감하다": "l6-adj-c:다감하다",
  "l6-native-adj-b:처량하다": "l6-adj-c:처량하다",
  "l6-native-adj-b:사려 깊다": "l6-adj-c:사려 깊다",
  "l6-native-adj-c:몽롱하다": "l6-adj-c:몽롱하다",
};

/** Resolve a card ID through `CARD_ID_MIGRATIONS` (guarded against cycles and prototype keys). */
export function resolveCardId(id: string): string {
  let cur = id;
  const seen = new Set<string>();
  while (Object.prototype.hasOwnProperty.call(CARD_ID_MIGRATIONS, cur) && !seen.has(cur)) {
    seen.add(cur);
    cur = CARD_ID_MIGRATIONS[cur];
  }
  return cur;
}

const isCardRecord = (x: unknown): x is Card =>
  isObj(x) && typeof x.reps === "number" && typeof x.ivl === "number" && typeof x.due === "number";

const preferCard = (a: Card, b: Card): Card => {
  if (b.reps !== a.reps) return b.reps > a.reps ? b : a;
  if (b.ivl !== a.ivl) return b.ivl > a.ivl ? b : a;
  return b.due > a.due ? b : a;
};

/** Rewrite retired card IDs into their canonical keys; keep stronger SRS progress on collision. */
export function migrateCards(raw: Record<string, unknown>): Record<string, Card> {
  const out: Record<string, Card> = {};
  for (const [id, val] of Object.entries(raw)) {
    const nextId = resolveCardId(id);
    const existing = out[nextId];
    if (existing !== undefined && isCardRecord(existing) && isCardRecord(val)) {
      out[nextId] = preferCard(existing, val);
    } else if (existing === undefined || isCardRecord(val)) {
      out[nextId] = val as Card;
    }
  }
  return out;
}

/**
 * Fill fields that a newer app version added, keeping everything the user has.
 * Unknown extra fields are preserved so a newer backup survives an older build.
 */
export function mergeState(raw: unknown): State {
  if (!isObj(raw)) throw new Error("File bukan backup Korean Journey");
  const d = defaults() as unknown as Record<string, unknown>;
  const s = { ...raw } as Record<string, unknown>;
  for (const k of Object.keys(d)) if (s[k] === undefined || s[k] === null && d[k] !== null) s[k] = d[k];
  for (const k of ["settings", "stats", "streak", "day"] as const) {
    s[k] = isObj(s[k]) ? { ...(d[k] as object), ...(s[k] as object) } : d[k];
  }
  for (const k of ["xpLog", "secLog", "grammar", "cards", "tasks", "boss", "badges"] as const) if (!isObj(s[k])) s[k] = {};
  s.cards = migrateCards(s.cards as Record<string, unknown>);
  for (const k of ["custom", "writings", "sims"] as const) if (!Array.isArray(s[k])) s[k] = [];
  if (typeof s.xp !== "number" || !Number.isFinite(s.xp)) s.xp = 0;
  return s as unknown as State;
}

export function parseBackup(text: string): State {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { throw new Error("File bukan JSON yang valid"); }
  if (!isObj(raw) || raw.v !== 1) throw new Error("File bukan backup Korean Journey");
  return mergeState(raw);
}

// ---------- live store ----------
let storage: StorageLike | null = typeof localStorage !== "undefined" ? localStorage : null;
let current: State = defaults();

/** Bumped on every commit; components read rev.value to re-render on state change. */
export const rev = signal(0);

export function loadFrom(store: StorageLike | null): State {
  storage = store;
  try {
    const raw = store?.getItem(STORAGE_KEY);
    current = raw ? mergeState(JSON.parse(raw)) : defaults();
  } catch (e) {
    console.warn("State rusak, mulai baru", e);
    current = defaults();
  }
  rev.value++;
  return current;
}

/** The current learner state (mutable; call commit() after changing it). */
export const S = (): State => current;

export function save(): void {
  try { storage?.setItem(STORAGE_KEY, JSON.stringify(current)); } catch (e) { console.warn("Gagal simpan", e); }
}
export function commit(): void { save(); rev.value++; }
export function replaceState(next: State): void { current = next; commit(); }
export const resetAll = () => replaceState(defaults());
export const exportState = () => JSON.stringify(current, null, 1);
export const importState = (text: string) => replaceState(parseBackup(text));
export const getStorage = () => storage;

/** Subscribe the calling component to state changes. */
export const useRev = (): number => rev.value;
