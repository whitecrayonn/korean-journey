import { useState } from "preact/hooks";
import { addXP, checkBadges } from "../core/gamify";
import { genBoss } from "../core/quizgen";
import { S, save, useRev } from "../core/state";
import { Quiz } from "../components/Quiz";
import type { ViewProps } from "../app";

const FACES = ["", "👾", "🐉", "🦂", "🧟", "🐲", "👹"];
export const BOSS_PASS = 12;

export function Boss({ params }: ViewProps) {
  useRev();
  const level = Number(params[0]);
  const [fight, setFight] = useState(false);
  if (!(level >= 1 && level <= 6)) return <div class="card"><p>Boss tidak ditemukan.</p><a class="btn" href="#/map">Ke Peta</a></div>;
  if (fight) {
    return <Quiz make={() => genBoss(level)} title={`Boss TOPIK ${level}`} boss={level} hearts={3} backHash="#/map" onFinish={(r, _t, hearts) => {
      const passed = r >= BOSS_PASS && hearts > 0, s = S();
      const prev = s.boss[level] ?? { best: 0, passed: false };
      s.boss[level] = { best: Math.max(prev.best, r), passed: prev.passed || passed };
      save();
      if (passed && !prev.passed) addXP(200, `Boss TOPIK ${level} dikalahkan!`); else addXP(20);
      checkBadges();
      return { passed, msg: passed ? (level < 6 ? `Level TOPIK ${level + 1} terbuka! 🎉` : "Kamu menaklukkan semua boss! 👑") : "Pelajari lagi grammar & kosakata level ini, lalu tantang ulang." };
    }} />;
  }
  const best = S().boss[level];
  return (
    <div class="card flash-wrap" style="text-align:center;max-width:620px">
      <div style="font-size:80px" aria-hidden="true">{FACES[level]}</div>
      <h1 style="margin:0">Boss Battle · TOPIK {level}</h1>
      <p class="muted">15 soal campuran (grammar, kosakata, listening, soal gaya TOPIK). Kamu punya <b>3 nyawa</b> ❤️❤️❤️. Jawab benar minimal <b>{BOSS_PASS}</b> untuk mengalahkan boss dan membuka level berikutnya.</p>
      {best && <p>Skor terbaik: <b>{best.best}/15</b> {best.passed ? "· ✅ Sudah dikalahkan" : ""}</p>}
      <p class="small muted">Tips: kuasai grammar & dek kosakata level ini dulu (lihat Peta).</p>
      <button class="btn grad lg" onClick={() => setFight(true)}>⚔️ Mulai pertarungan</button>
    </div>
  );
}
