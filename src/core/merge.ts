// Merge two devices' learner states without losing progress (sync, any backend).
//
// Three-way when the last synced snapshot ("base") is known: each side's
// changes since the base are applied, so XP earned on both devices adds up and
// a word removed on one device stays removed. Without a base (first sync of a
// device), nothing is added twice: counters take the larger side.
import { emptyDay, mergeState, type Card, type DayStat, type State } from "./state";

type Rec<T> = Record<string, T>;
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);
const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) ? x : 0);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Counter: base + what each side added since base (never below either side when there is no base). */
function counter(base: number | undefined, a: number, b: number): number {
  if (base === undefined) return Math.max(a, b);
  return Math.max(0, base + (a - base) + (b - base));
}

/** Per-key counters, e.g. xpLog / secLog (day → amount). */
function counterMap(base: Rec<number> | null, a: Rec<number>, b: Rec<number>): Rec<number> {
  const out: Rec<number> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const bv = base && has(base, k) ? num(base[k]) : base ? 0 : undefined;
    out[k] = counter(bv, num(a[k]), num(b[k]));
  }
  return out;
}

/** Stronger SRS progress wins when both devices touched a card. */
export function preferCard(a: Card, b: Card): Card {
  if (b.reps !== a.reps) return b.reps > a.reps ? b : a;
  if (b.due !== a.due) return b.due > a.due ? b : a;
  return b.ivl > a.ivl ? b : a;
}

/**
 * Keyed records with deletions: a key removed on one side is removed only if
 * the other side left it as it was in the base. `pick` resolves both-present.
 */
function keyed<T>(base: Rec<T> | null, a: Rec<T>, b: Rec<T>, pick: (x: T, y: T, base?: T) => T): Rec<T> {
  const out: Rec<T> = {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b), ...(base ? Object.keys(base) : [])]);
  for (const k of keys) {
    const inA = has(a, k), inB = has(b, k), inBase = !!base && has(base, k);
    const bv = inBase ? base![k] : undefined;
    if (inA && inB) { out[k] = pick(a[k], b[k], bv); continue; }
    const only = inA ? a[k] : inB ? b[k] : undefined;
    if (only === undefined) continue; // removed on both sides
    // Present on one side only: removed on the other since base, or new.
    if (inBase && same(only, bv)) continue; // other side deleted, this side unchanged → delete
    out[k] = only;
  }
  return out;
}

/** Take whichever side changed since base; if both changed, `tie` decides. */
function threeWay<T>(base: T | undefined, a: T, b: T, tie: (a: T, b: T) => T): T {
  if (same(a, b)) return a;
  if (base !== undefined) {
    if (same(a, base)) return b;
    if (same(b, base)) return a;
  }
  return tie(a, b);
}

const unionBy = <T>(a: T[], b: T[], key: (x: T) => string): T[] => {
  const m = new Map<string, T>();
  for (const x of [...a, ...b]) if (!m.has(key(x))) m.set(key(x), x);
  return [...m.values()];
};

function mergeDay(base: DayStat | null, a: DayStat, b: DayStat): DayStat {
  if (a.date !== b.date) {
    if (!a.date) return b;
    if (!b.date) return a;
    return a.date > b.date ? a : b;
  }
  const bd = base && base.date === a.date ? base : null;
  const out = { ...emptyDay(a.date), ...b, ...a } as DayStat;
  for (const f of ["newCards", "reviews", "grammar", "quiz", "listen", "task", "shadow"] as const) {
    out[f] = counter(bd ? num(bd[f]) : undefined, num(a[f]), num(b[f]));
  }
  out.questBonus = !!(a.questBonus || b.questBonus);
  return out;
}

/** Days in a row with XP, ending at the latest XP day (the streak the xpLog shows). */
function streakFromLog(xpLog: Rec<number>): { count: number; last: string | null } {
  const days = Object.keys(xpLog).filter(d => num(xpLog[d]) > 0).sort();
  if (!days.length) return { count: 0, last: null };
  const last = days[days.length - 1];
  let count = 1;
  const d = new Date(`${last}T12:00:00`);
  for (;;) {
    d.setDate(d.getDate() - 1);
    const z = (n: number) => String(n).padStart(2, "0");
    const k = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
    if (num(xpLog[k]) > 0) count++; else break;
  }
  return { count, last };
}

/**
 * Merge `local` and `remote` learner states. `base` is the snapshot both had
 * at the last successful sync (null on a device's first sync).
 */
export function mergeStates(baseIn: unknown, localIn: unknown, remoteIn: unknown): State {
  const a = mergeState(localIn), b = mergeState(remoteIn);
  const base = baseIn ? mergeState(baseIn) : null;
  // Unknown fields from a newer build survive (local wins on conflict).
  const out = { ...b, ...a } as State;

  out.created = Math.min(a.created || Infinity, b.created || Infinity);
  if (!Number.isFinite(out.created)) out.created = Date.now();
  out.xpLog = counterMap(base?.xpLog ?? null, a.xpLog, b.xpLog);
  out.secLog = counterMap(base?.secLog ?? null, a.secLog, b.secLog);
  out.xp = counter(base?.xp, a.xp, b.xp);

  // Settings: per field, the side that changed it. With no base, the device
  // with more progress is treated as the main profile.
  const main = a.xp >= b.xp ? a : b, other = main === a ? b : a;
  const st = { ...other.settings, ...main.settings } as Rec<unknown>;
  for (const k of new Set([...Object.keys(a.settings), ...Object.keys(b.settings)])) {
    const av = (a.settings as unknown as Rec<unknown>)[k], bv = (b.settings as unknown as Rec<unknown>)[k];
    const basev = base ? (base.settings as unknown as Rec<unknown>)[k] : undefined;
    st[k] = threeWay(base ? basev : undefined, av, bv, () => (main === a ? av : bv));
  }
  if (a.settings.onboarded || b.settings.onboarded) st.onboarded = true;
  out.settings = st as unknown as State["settings"];

  out.cards = keyed<Card>(base?.cards ?? null, a.cards, b.cards, (x, y, bv) => threeWay(bv, x, y, preferCard));
  out.grammar = keyed<number>(base?.grammar ?? null, a.grammar, b.grammar, (x, y) => Math.min(x, y));
  out.tasks = keyed<number>(base?.tasks ?? null, a.tasks, b.tasks, (x, y) => Math.min(x, y));
  out.badges = keyed<number>(null, a.badges, b.badges, (x, y) => Math.min(x, y)); // badges are never lost
  out.boss = keyed(null, a.boss, b.boss, (x, y) => ({ best: Math.max(num(x.best), num(y.best)), passed: !!(x.passed || y.passed) }));

  // Custom words: by Korean text; a word deleted on one device stays deleted.
  const cw = (s: State) => Object.fromEntries(s.custom.map(w => [w.ko, w]));
  const merged = keyed(base ? cw(base) : null, cw(a), cw(b), (x, y, bv) => threeWay(bv, x, y, p => p));
  const order = unionBy([...a.custom, ...b.custom], [], w => w.ko);
  out.custom = order.filter(w => has(merged, w.ko)).map(w => merged[w.ko]);
  for (const k of Object.keys(out.cards)) {
    if (k.startsWith("custom:") && !has(merged, k.slice(7))) delete out.cards[k];
  }

  out.writings = unionBy(a.writings, b.writings, w => `${w.ts}|${w.no}`).sort((x, y) => x.ts - y.ts);
  out.sims = unionBy(a.sims, b.sims, s => String(s.ts)).sort((x, y) => x.ts - y.ts);

  const sa = a.stats, sb = b.stats, bs = base?.stats;
  out.stats = { ...sb, ...sa };
  for (const f of ["quizRight", "quizTotal", "listenRight", "shadowTotal", "interviews"] as const) {
    out.stats[f] = counter(bs ? num(bs[f]) : undefined, num(sa[f]), num(sb[f]));
  }
  out.stats.speedBest = Math.max(num(sa.speedBest), num(sb.speedBest));
  out.stats.hangulBest = Math.max(num(sa.hangulBest), num(sb.hangulBest));
  const mb = [num(sa.matchBest), num(sb.matchBest)].filter(x => x > 0); // lower is better, 0 = none
  out.stats.matchBest = mb.length ? Math.min(...mb) : 0;

  out.day = mergeDay(base?.day ?? null, a.day, b.day);

  const fromLog = streakFromLog(out.xpLog);
  const later = (a.streak.last ?? "") >= (b.streak.last ?? "") ? a.streak : b.streak;
  const count = later.last === fromLog.last ? Math.max(later.count, fromLog.count)
    : (fromLog.last ?? "") > (later.last ?? "") ? fromLog.count : later.count;
  const last = (fromLog.last ?? "") > (later.last ?? "") ? fromLog.last : later.last;
  out.streak = { count, last, best: Math.max(a.streak.best, b.streak.best, count) };
  return out;
}
