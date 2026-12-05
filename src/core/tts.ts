// Korean text-to-speech via the browser's Web Speech API (PRD F11).
import { toast } from "./events";
import { S, commit } from "./state";
import { exPlain } from "./util";

const supported = () => typeof window !== "undefined" && "speechSynthesis" in window;
let koVoice: SpeechSynthesisVoice | null = null;
let warned = false;

export const koVoices = (): SpeechSynthesisVoice[] =>
  supported() ? speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)) : [];

function pickVoice(): void {
  const vs = koVoices(), pref = S().settings.voice;
  koVoice = vs.find(v => v.name === pref) ?? vs.find(v => /google|yuna|sora|heami|natural/i.test(v.name)) ?? vs[0] ?? null;
}

export function initTTS(onVoices?: () => void): void {
  if (!supported()) return;
  pickVoice();
  speechSynthesis.onvoiceschanged = () => { pickVoice(); onVoices?.(); };
}

export function setVoice(name: string): void { S().settings.voice = name; commit(); pickVoice(); }
export function stopSpeech(): void { if (supported()) speechSynthesis.cancel(); }

function utter(text: string, rate?: number, pitch = 1): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  if (koVoice) u.voice = koVoice;
  u.rate = rate || S().settings.rate || 0.9;
  u.pitch = pitch;
  return u;
}

export function speak(text: string, rate?: number): void {
  if (!supported()) { toast("Browser ini tidak mendukung suara (TTS)"); return; }
  if (!koVoice) pickVoice();
  if (!koVoice && !warned) { warned = true; toast("Suara Korea belum terpasang — lihat Pengaturan › Suara"); }
  speechSynthesis.cancel();
  speechSynthesis.speak(utter(exPlain(String(text)).replace(/[()·]/g, " "), rate));
}

/** Reads a "여자: … / 남자: …" dialog, lowering the pitch for the male speaker. */
export function speakScript(script: string, rate?: number): void {
  if (!supported()) return;
  if (!koVoice) pickVoice();
  speechSynthesis.cancel();
  for (const line of script.split("\n")) {
    const m = line.match(/^(여자|남자)\s*:\s*(.*)$/);
    speechSynthesis.speak(utter(m ? m[2] : line, rate, m && m[1] === "남자" ? 0.75 : 1.15));
  }
}
