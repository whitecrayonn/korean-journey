// SM-2 lite scheduler (PRD F4). Pure functions: no state, no clock.
import { DAY } from "./date";
import type { Card } from "./state";

/** 0 = Lagi (again), 1 = Sulit (hard), 2 = Bagus (good), 3 = Mudah (easy) */
export type Rating = 0 | 1 | 2 | 3;
export const MIN_EASE = 1.3;
export const MAX_IVL = 365;

export const newCard = (now: number): Card => ({ ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: now });

/**
 * Schedule a card after a rating.
 * wasNew: the card had never been passed before this rating (drives XP: new +5, review +2).
 */
export function schedule(prev: Card | undefined, r: Rating, now: number): { card: Card; wasNew: boolean } {
  const c: Card = prev ? { ...prev } : newCard(now);
  const wasNew = !c.lo;
  if (r > 0) c.lo = 1;
  if (r === 0) {
    if (!wasNew && c.ivl >= 1) c.lapses++;
    c.ivl = 0;
    c.ease = Math.max(MIN_EASE, c.ease - 0.2);
    c.due = now + 60_000;
  } else if (c.ivl < 1) {
    c.ivl = r === 3 ? 4 : 1;
    if (r === 1) c.ease = Math.max(MIN_EASE, c.ease - 0.15);
    c.due = now + c.ivl * DAY;
  } else {
    if (r === 1) { c.ivl = Math.max(1, c.ivl * 1.2); c.ease = Math.max(MIN_EASE, c.ease - 0.15); }
    if (r === 2) c.ivl = c.ivl * c.ease;
    if (r === 3) { c.ivl = c.ivl * c.ease * 1.3; c.ease += 0.15; }
    c.ivl = Math.min(c.ivl, MAX_IVL);
    c.due = now + c.ivl * DAY;
  }
  c.reps++;
  return { card: c, wasNew };
}

/** Label shown under each rating button, e.g. "1 mnt", "4 hr", "2 bln". */
export function intervalLabel(c: Card | undefined, r: Rating): string {
  if (r === 0) return "1 mnt";
  let d: number;
  if (!c || c.ivl < 1) d = r === 3 ? 4 : 1;
  else d = r === 1 ? Math.max(1, c.ivl * 1.2) : r === 2 ? c.ivl * c.ease : c.ivl * c.ease * 1.3;
  d = Math.round(Math.min(d, MAX_IVL));
  return d >= 30 ? `${Math.round(d / 30)} bln` : `${d} hr`;
}

export const isLearnedCard = (c: Card | undefined) => !!c && c.ivl >= 1;
export const isMasteredCard = (c: Card | undefined) => !!c && c.ivl >= 21;
