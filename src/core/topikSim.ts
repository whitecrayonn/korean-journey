// TOPIK II mock exam ("Simulasi TOPIK II", PRD §16 #3). DOM-free so the
// paper assembly and the scoring can be unit-tested.
import type { PracticeRow } from "../data/types";

/** Section sizes and time limits: half of the real PBT (50 items / 60 + 70 min). */
export const SIM = {
  levels: [3, 4, 5, 6] as const,
  listenCount: 25,
  readCount: 25,
  listenSec: 30 * 60,
  readSec: 35 * 60,
  /** How often a listening script may be played (first play + one replay). */
  maxPlays: 2,
} as const;

/**
 * Official TOPIK II pass marks are out of 300 (listening + reading + writing).
 * Writing is not graded here, so the cut-offs are scaled to the 200 points of
 * listening + reading: 120/150/190/230 × 2/3, rounded.
 */
export const LEVEL_CUTS: readonly [level: number, min: number][] = [[6, 153], [5, 127], [4, 100], [3, 80]];

export type Rng = () => number;

function shuffleWith<T>(a: readonly T[], rng: Rng): T[] {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Pick `n` rows of one section, spread as evenly as the bank allows over
 * levels 3–6, ordered from easy to hard like the real paper.
 * Throws when the bank cannot fill the section, so a shrunken bank fails loudly.
 */
export function pickSection(bank: readonly PracticeRow[], type: "L" | "R", n: number, rng: Rng = Math.random): PracticeRow[] {
  const pools = SIM.levels.map(l => shuffleWith(bank.filter(p => p[0] === l && p[1] === type), rng));
  const total = pools.reduce((s, p) => s + p.length, 0);
  if (total < n) throw new Error(`Bank soal ${type} level 3–6 hanya ${total}, butuh ${n}`);
  const take = pools.map(() => 0);
  // Round-robin so each level gets n/4 (rounded), borrowing from others if one runs dry.
  for (let k = 0; k < n; ) {
    let progressed = false;
    for (let i = 0; i < pools.length && k < n; i++) {
      if (take[i] < pools[i].length) { take[i]++; k++; progressed = true; }
    }
    if (!progressed) break;
  }
  return pools.flatMap((p, i) => p.slice(0, take[i]));
}

export interface SimPaper { listening: PracticeRow[]; reading: PracticeRow[] }

export function buildPaper(bank: readonly PracticeRow[], rng: Rng = Math.random): SimPaper {
  return {
    listening: pickSection(bank, "L", SIM.listenCount, rng),
    reading: pickSection(bank, "R", SIM.readCount, rng),
  };
}

/** Number of answers that match the key; unanswered (null) counts as wrong. */
export function countRight(rows: readonly PracticeRow[], answers: readonly (number | null)[]): number {
  return rows.reduce((s, r, i) => s + (answers[i] === r[5] ? 1 : 0), 0);
}

/** Section score on the 100-point scale used by the real exam. */
export const sectionScore = (right: number, total: number): number =>
  total > 0 ? Math.round((Math.max(0, Math.min(right, total)) / total) * 100) : 0;

/** Estimated TOPIK II level (3–6) from listening + reading (0–200); 0 = below level 3. */
export function estimateLevel(listen: number, read: number): number {
  const sum = listen + read;
  for (const [level, min] of LEVEL_CUTS) if (sum >= min) return level;
  return 0;
}

export const formatClock = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
