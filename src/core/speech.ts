// Speaking practice helpers (PRD §16 #4, Fase D): microphone recording,
// optional ko-KR speech recognition, and a text similarity score.
// Recordings live only as in-memory object URLs; nothing is persisted.
import { exPlain } from "./util";

// ---------- text comparison (pure, unit-tested) ----------

/** Strip grammar braces, punctuation and spaces so only Hangul/letters/digits are compared. */
export function normalizeKo(s: string): string {
  return exPlain(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/** Levenshtein distance over Unicode code points. */
export function editDistance(a: string, b: string): number {
  const x = [...a], y = [...b];
  if (!x.length) return y.length;
  if (!y.length) return x.length;
  let prev = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[y.length];
}

/**
 * Rough 0–100 match between the target sentence and what the recognizer heard.
 * Character-level, so it reflects wording, not pronunciation quality.
 */
export function similarity(target: string, said: string): number {
  const t = normalizeKo(target), s = normalizeKo(said);
  if (!t || !s) return 0;
  const longest = Math.max([...t].length, [...s].length);
  return Math.round((1 - editDistance(t, s) / longest) * 100);
}

/** Feedback label for a similarity score. */
export const similarityLabel = (score: number): string =>
  score >= 90 ? "Sangat mirip" : score >= 70 ? "Cukup mirip" : score >= 40 ? "Sebagian tertangkap" : "Belum tertangkap";

// ---------- sentence picking (pure, unit-tested) ----------

export interface ShadowItem { ko: string; tr: string; src: string }

/** Pick `n` distinct example sentences, shuffled with an injectable RNG. */
export function pickShadow(pool: readonly ShadowItem[], n: number, rng: () => number = Math.random): ShadowItem[] {
  const seen = new Set<string>(), uniq = pool.filter(p => p.ko && !seen.has(p.ko) && seen.add(p.ko));
  const out = uniq.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, n);
}

// ---------- microphone ----------

export const micSupported = (): boolean =>
  typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";

export interface Recording { stop(): Promise<string>; cancel(): void }

/**
 * Ask for the microphone and start recording. Resolves to a handle whose
 * stop() gives an object URL for playback. The caller must revoke it.
 */
export async function startRecording(): Promise<Recording> {
  if (!micSupported()) throw new Error("Browser ini tidak mendukung perekaman suara.");
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const release = () => stream.getTracks().forEach(t => t.stop());
  rec.start();
  return {
    stop: () => new Promise<string>(resolve => {
      rec.onstop = () => { release(); resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }))); };
      if (rec.state !== "inactive") rec.stop(); else rec.onstop(new Event("stop"));
    }),
    cancel: () => { rec.onstop = null; if (rec.state !== "inactive") rec.stop(); release(); },
  };
}

/** Human-readable reason for a failed getUserMedia call. */
export function micErrorText(e: unknown): string {
  const name = (e as { name?: string })?.name;
  if (name === "NotAllowedError" || name === "SecurityError") return "Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser; latihan tetap bisa dilanjutkan tanpa rekaman.";
  if (name === "NotFoundError") return "Mikrofon tidak ditemukan di perangkat ini.";
  return (e as Error)?.message || "Mikrofon tidak bisa dipakai.";
}

// ---------- speech recognition (optional, opt-in) ----------

interface RecognitionLike {
  lang: string; interimResults: boolean; maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
}
type RecognitionCtor = new () => RecognitionLike;

const recognitionCtor = (): RecognitionCtor | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

export const recognitionSupported = (): boolean => !!recognitionCtor();

/**
 * Listen once in Korean and resolve with the best transcript ("" if nothing
 * was heard). Note for users: Chrome sends this audio to Google's servers.
 */
export function listenOnce(timeoutMs = 12000): { result: Promise<string>; abort(): void } {
  const Ctor = recognitionCtor();
  if (!Ctor) return { result: Promise.reject(new Error("Pengenalan suara tidak didukung browser ini.")), abort: () => {} };
  const r = new Ctor();
  r.lang = "ko-KR"; r.interimResults = false; r.maxAlternatives = 1;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const result = new Promise<string>((resolve, reject) => {
    let text = "";
    r.onresult = e => { text = Array.from(e.results).map(x => x[0]?.transcript ?? "").join(" "); };
    r.onerror = e => { clearTimeout(timer); if (e.error === "no-speech") resolve(""); else reject(new Error(`Pengenalan suara gagal (${e.error}).`)); };
    r.onend = () => { clearTimeout(timer); resolve(text); };
    timer = setTimeout(() => r.stop(), timeoutMs);
    r.start();
  });
  return { result, abort: () => { clearTimeout(timer); r.abort(); } };
}
