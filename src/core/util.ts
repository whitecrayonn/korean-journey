export function shuffle<T>(a: readonly T[]): T[] {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const sample = <T>(a: readonly T[], n: number): T[] => shuffle(a).slice(0, n);
export const pick = <T>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];

/** Grammar examples mark the grammar part with {braces}. */
export const exPlain = (ex: string) => ex.replace(/[{}]/g, "");

/** Split "저는 {학생이에요}." into [{t:"저는 ", hl:false}, {t:"학생이에요", hl:true}, {t:".", hl:false}]. */
export function exParts(ex: string): { t: string; hl: boolean }[] {
  const out: { t: string; hl: boolean }[] = [];
  const re = /\{(.+?)\}/g;
  let last = 0;
  for (let m = re.exec(ex); m; m = re.exec(ex)) {
    if (m.index > last) out.push({ t: ex.slice(last, m.index), hl: false });
    out.push({ t: m[1], hl: true });
    last = m.index + m[0].length;
  }
  if (last < ex.length) out.push({ t: ex.slice(last), hl: false });
  return out;
}
