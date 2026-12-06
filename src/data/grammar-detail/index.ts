// Loads full grammar explanations per level on demand (separate chunks, so the
// first page load stays small as the explanations grow toward all 302 patterns).
import type { GrammarDetail } from "../types";

export type DetailMap = Record<string, GrammarDetail>;

const loaders: Record<number, () => Promise<{ detail: DetailMap }>> = {
  1: () => import("./l1"),
  2: () => import("./l2"),
  3: () => import("./l3"),
  4: () => import("./l4"),
  5: () => import("./l5"),
  6: () => import("./l6"),
};

const cache = new Map<number, DetailMap>();

export const hasDetailLevel = (level: number) => level in loaders;

export async function loadGrammarDetail(level: number): Promise<DetailMap> {
  const hit = cache.get(level);
  if (hit) return hit;
  const load = loaders[level];
  const map = load ? (await load()).detail : {};
  cache.set(level, map);
  return map;
}
