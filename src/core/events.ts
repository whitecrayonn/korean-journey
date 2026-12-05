// Core logic stays DOM-free: it emits events and the UI layer reacts.
import type { RankRow } from "../data/types";

type Events = { toast: string; confetti: void; rankUp: RankRow };
type Handler<K extends keyof Events> = (payload: Events[K]) => void;
const handlers: { [K in keyof Events]?: Handler<K>[] } = {};

export function on<K extends keyof Events>(name: K, fn: Handler<K>): () => void {
  const list = (handlers[name] ??= []) as Handler<K>[];
  list.push(fn);
  return () => { const i = list.indexOf(fn); if (i >= 0) list.splice(i, 1); };
}
export function emit<K extends keyof Events>(name: K, ...payload: Events[K] extends void ? [] : [Events[K]]): void {
  for (const fn of (handlers[name] ?? []) as Handler<K>[]) fn(payload[0] as Events[K]);
}
export const toast = (msg: string) => emit("toast", msg);
export const confetti = () => emit("confetti");
