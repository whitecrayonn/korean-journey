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
