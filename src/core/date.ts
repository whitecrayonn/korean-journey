export const DAY = 86_400_000;

/** Local calendar day as "YYYY-MM-DD" (the key format used by xpLog/secLog). */
export function dkey(d: Date): string {
  const z = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export const today = (now = Date.now()) => dkey(new Date(now));
export const yesterday = (now = Date.now()) => dkey(new Date(now - DAY));
