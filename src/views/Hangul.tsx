import { useState } from "preact/hooks";
import { hangul as H } from "../data/hangul";
import type { JamoRow } from "../data/types";
import { addXP, checkBadges } from "../core/gamify";
import { genHangulQuiz } from "../core/quizgen";
import { S, useRev } from "../core/state";
import { speak } from "../core/tts";
import { Quiz } from "../components/Quiz";
import { SpeakBtn, Tabs, TopBar } from "../ui/bits";
import { closeModal, openModal } from "../ui/overlay";
import type { ViewProps } from "../app";

const TABS: [string, string][] = [["huruf", "Huruf"], ["rakit", "Rakit suku kata"], ["batchim", "Batchim"], ["aturan", "Aturan bunyi"], ["kuis", "Kuis"]];

function JamoDetail({ j }: { j: JamoRow }) {
  return (
    <div style="text-align:center">
      <div class="ko" style="font-size:90px;font-weight:900;line-height:1">{j[0]}</div>
      <p><b>{j[1]}</b> · <span class="ko">{j[2]}</span> <SpeakBtn text={j[2]} /></p>
      <p class="muted">{j[3]}</p>
      <div class="card" style="margin-top:10px"><div class="ko" style="font-size:30px;font-weight:800">{j[4]} <SpeakBtn text={j[4]} /></div><div class="muted">{j[5]}</div></div>
      <button class="btn ghost" style="margin-top:14px" onClick={closeModal}>Tutup</button>
    </div>
  );
}

function JamoGrid({ rows }: { rows: JamoRow[] }) {
  return (
    <div class="jamo-grid">
      {rows.map(j => (
        <button key={j[0]} type="button" class="jamo" aria-label={`${j[0]} ${j[1]}`} onClick={() => { speak(j[2]); openModal(<JamoDetail j={j} />); }}>
          <div class="big ko">{j[0]}</div><div class="rom">{j[1]}</div><div class="nm ko">{j[2]}</div>
        </button>
      ))}
    </div>
  );
}

const L = ["ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
const VW = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ", "ㅡ", "ㅢ", "ㅣ"];
const T = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
/** Unicode Hangul syllable: 0xAC00 + (L×21 + V)×28 + T */
export const compose = (l: number, v: number, t: number) => String.fromCharCode(0xac00 + (l * 21 + v) * 28 + t);

function Builder() {
  const [l, setL] = useState(18), [v, setV] = useState(0), [t, setT] = useState(4);
  const ch = compose(l, v, t);
  const random = () => {
    const nl = Math.floor(Math.random() * 19), nv = Math.floor(Math.random() * 21), nt = Math.random() < 0.5 ? 0 : Math.floor(Math.random() * 28);
    setL(nl); setV(nv); setT(nt); speak(compose(nl, nv, nt));
  };
  return (
    <div class="card flash-wrap">
      <p class="muted small">Rumus Unicode: setiap blok = konsonan awal + vokal + (batchim). Coba gabungkan!</p>
      <div class="builder">
        <div><label class="lbl" for="bi">Konsonan awal</label><select id="bi" value={String(l)} onChange={e => setL(+e.currentTarget.value)}>{L.map((c, i) => <option key={c} value={String(i)}>{c}</option>)}</select></div>
        <div><label class="lbl" for="bv">Vokal</label><select id="bv" value={String(v)} onChange={e => setV(+e.currentTarget.value)}>{VW.map((c, i) => <option key={c} value={String(i)}>{c}</option>)}</select></div>
        <div><label class="lbl" for="bt">Batchim</label><select id="bt" value={String(t)} onChange={e => setT(+e.currentTarget.value)}>{T.map((c, i) => <option key={i} value={String(i)}>{c || "(tanpa)"}</option>)}</select></div>
      </div>
      <div class="syllable-out ko" aria-live="polite">{ch}</div>
      <div class="row" style="justify-content:center"><button class="btn grad" onClick={() => speak(ch)}>🔊 Dengarkan</button><button class="btn ghost" onClick={random}>🎲 Acak</button></div>
      <p class="small muted" style="text-align:center;margin-top:12px">Coba buat: 한 (h+a+n), 국 (g+u+k), 사랑 = 사 + 랑</p>
    </div>
  );
}

function HangulQuiz() {
  useRev();
  const [started, setStarted] = useState(false);
  if (started) {
    return <Quiz make={() => genHangulQuiz(20)} title="Kuis Hangul" backHash="#/hangul" onFinish={(r, t) => {
      const pct = Math.round((r / t) * 100), st = S().stats;
      if (pct > (st.hangulBest || 0)) st.hangulBest = pct;
      addXP(pct >= 80 ? 60 : 20, "Kuis Hangul"); checkBadges();
      return { msg: pct >= 80 ? "Tahap Hangul selesai! Level 1 terbuka 🎉" : "Butuh 80% untuk lulus tahap Hangul." };
    }} />;
  }
  return (
    <div class="card flash-wrap" style="text-align:center"><div style="font-size:50px" aria-hidden="true">🎯</div><h2>Kuis Hangul</h2>
      <p class="muted">20 soal campuran: bunyi huruf, membaca kata, dan mendengar. Skor 80%+ menyelesaikan tahap Hangul; 90%+ membuka badge Hangul Master.</p>
      <p>Skor terbaikmu: <b>{S().stats.hangulBest || 0}%</b></p><button class="btn grad lg" onClick={() => setStarted(true)}>Mulai kuis</button></div>
  );
}

export function Hangul({ params }: ViewProps) {
  const tab = TABS.some(t => t[0] === params[0]) ? params[0] : "huruf";
  return (
    <>
      <TopBar title="🔤 Hangul" sub="Langkah pertama: membaca aksara Korea (±1–2 minggu)" />
      <Tabs items={TABS} active={tab} base="#/hangul" />
      {tab === "huruf" && <>
        <div class="banner info">{H.structureNote} <b>Klik huruf</b> untuk mendengar & melihat contoh.</div>
        <h3 class="section-title">Konsonan dasar (14)</h3><JamoGrid rows={H.consonants} />
        <h3 class="section-title">Konsonan ganda (5)</h3><JamoGrid rows={H.doubleConsonants} />
        <h3 class="section-title">Vokal dasar (10)</h3><JamoGrid rows={H.vowels} />
        <h3 class="section-title">Vokal gabungan (11)</h3><JamoGrid rows={H.compoundVowels} />
      </>}
      {tab === "rakit" && <Builder />}
      {tab === "batchim" && <>
        <div class="banner info">{H.batchimNote}</div>
        <div class="grid g2">{H.batchim.map(b => (
          <div key={b.sound} class="card"><h3 class="ko">{b.sound}</h3><div class="muted small">Huruf: <span class="ko">{b.letters}</span></div>
            <div class="ko" style="margin-top:6px;font-size:17px">{b.ex} <SpeakBtn text={b.ex.split("→")[0]} /></div></div>
        ))}</div>
      </>}
      {tab === "aturan" && <>
        <div class="banner info">Aturan ini membuat bahasa Korea terdengar berbeda dari tulisannya — wajib untuk listening TOPIK. Klik 🔊 dan perhatikan bunyinya.</div>
        <div class="grid g2">{H.rules.map(r => (
          <div key={r.name} class="card"><h3>{r.name}</h3><p class="muted small">{r.desc}</p>
            {r.ex.map(x => <div key={x[0]} class="word" style="margin-top:6px"><span class="ko"><b>{x[0]}</b> → {x[1]}</span><span class="small muted">{x[2]}</span><SpeakBtn text={x[0]} /></div>)}
          </div>
        ))}</div>
      </>}
      {tab === "kuis" && <HangulQuiz />}
    </>
  );
}
