// Generic quiz runner (PRD F5): one question per screen, instant feedback,
// optional boss mode with hearts and an HP bar.
import { useEffect, useRef, useState } from "preact/hooks";
import { addXP, bump } from "../core/gamify";
import type { Question } from "../core/quizgen";
import { S, save } from "../core/state";
import { speak, speakScript, stopSpeech } from "../core/tts";
import { confetti } from "../core/events";
import { Bar, Ex, SpeakBtn } from "../ui/bits";

export interface QuizResult { passed?: boolean; msg?: string }
export interface QuizProps {
  make: () => Question[];
  title: string;
  boss?: number;
  hearts?: number;
  backHash?: string;
  onFinish?: (right: number, total: number, hearts: number) => QuizResult | void;
}

const BOSS_FACES = ["", "👾", "🐉", "🦂", "🧟", "🐲", "👹"];

export function Quiz({ make, title, boss, hearts: maxHearts = 0, backHash, onFinish }: QuizProps) {
  const [qs, setQs] = useState(make);
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [hearts, setHearts] = useState(maxHearts);
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<(QuizResult & { right: number }) | null>(null);
  const [hit, setHit] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const total = qs.length;
  const q = qs[i];

  const play = () => { if (!q) return; if (q.script) speakScript(q.script); else if (q.say) speak(q.say); };

  useEffect(() => {
    if (result || !q || !(q.script || q.say)) return;
    const t = setTimeout(play, 250);
    return () => clearTimeout(t);
  }, [i, qs, result]);

  useEffect(() => () => stopSpeech(), []);

  function choose(k: number) {
    if (picked !== null || !q) return;
    setPicked(k);
    const ok = k === q.answer, st = S().stats;
    st.quizTotal++;
    if (ok) { setRight(r => r + 1); st.quizRight++; if (q.listen) st.listenRight++; }
    else if (maxHearts) setHearts(h => h - 1);
    bump("quiz");
    if (q.listen) bump("listen");
    if (ok) addXP(3);
    if (boss && ok) { setHit(true); setTimeout(() => setHit(false), 250); }
    setTimeout(() => nextRef.current?.focus({ preventScroll: true }), 0);
  }

  function finish(finalRight: number, finalHearts: number) {
    stopSpeech();
    const res = onFinish?.(finalRight, total, finalHearts) || {};
    save();
    const pct = total ? Math.round((finalRight / total) * 100) : 0;
    if (res.passed || (!boss && pct >= 80)) confetti();
    setResult({ ...res, right: finalRight });
  }

  function next() {
    const ni = i + 1;
    setPicked(null);
    if (ni >= total || (maxHearts && hearts <= 0)) finish(right, hearts);
    else setI(ni);
  }

  function restart() {
    setQs(make()); setI(0); setRight(0); setHearts(maxHearts); setPicked(null); setResult(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (result || /INPUT|TEXTAREA|SELECT/.test((document.activeElement as HTMLElement)?.tagName ?? "")) return;
      const n = Number(e.key);
      if (picked === null && n >= 1 && n <= (q?.options.length ?? 0)) { e.preventDefault(); choose(n - 1); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  if (!total) return <div class="card"><p class="muted">Belum cukup materi untuk kuis ini.</p>{backHash && <a class="btn ghost" href={backHash}>Kembali</a>}</div>;

  if (result) {
    const pct = Math.round((result.right / total) * 100);
    const icon = boss ? (result.passed ? "🏆" : "💀") : pct >= 80 ? "🌟" : pct >= 50 ? "👍" : "💪";
    return (
      <div class="card flash-wrap" style="text-align:center">
        <div style="font-size:64px" aria-hidden="true">{icon}</div>
        <h2>{boss ? (result.passed ? "Boss dikalahkan!" : "Boss menang kali ini…") : "Selesai!"}</h2>
        <p style="font-size:34px;font-weight:900;margin:4px 0">{result.right} / {total}</p>
        <p class="muted">{result.msg ?? (pct >= 80 ? "Mantap! 잘했어요!" : "Ulangi lagi — pengulangan adalah kunci. 다시 해 봐요!")}</p>
        <div class="row" style="justify-content:center;margin-top:12px">
          <button class="btn grad" onClick={restart}>Ulangi</button>
          {backHash && <a class="btn ghost" href={backHash}>Kembali</a>}
        </div>
      </div>
    );
  }

  const answered = picked !== null;
  const ok = answered && picked === q.answer;
  return (
    <div class="card flash-wrap" style="max-width:640px">
      <div class="row between small muted"><span>{title}</span><span>{i + 1} / {total} · ✅ {right}</span></div>
      <Bar pct={(i / total) * 100} style="margin:8px 0 14px" />
      {boss ? (
        <>
          <div class="row between" style="margin-bottom:8px">
            <span class="hearts" aria-label={`${hearts} nyawa tersisa`}>{"❤️".repeat(Math.max(0, hearts))}{"🤍".repeat(Math.max(0, maxHearts - hearts))}</span>
            <b>BOSS TOPIK {boss}</b>
          </div>
          <div class={`boss-face ${hit ? "hit" : ""}`} aria-hidden="true">{BOSS_FACES[boss] ?? "👾"}</div>
          <div class="boss-hp" aria-hidden="true"><i style={{ width: `${Math.max(0, 100 - (right / Math.ceil(total * 0.8)) * 100)}%` }} /></div>
        </>
      ) : null}
      {q.passage && <div class="passage ko" style="margin-top:12px">{q.highlight ? <Ex ex={q.passage} /> : q.passage}</div>}
      {(q.script || q.say) && (
        <div style="text-align:center;margin:14px 0">
          <button class="btn grad lg" onClick={play}>{q.script ? "▶︎ Putar audio" : "🔊 Dengarkan"}</button>
          {q.script && <div class="small muted" style="margin-top:6px">Boleh diputar ulang</div>}
        </div>
      )}
      <div class="quiz-q ko">{q.q}</div>
      {q.sub && <div class="quiz-sub">{q.sub}</div>}
      <div class="options">
        {q.options.map((o, k) => {
          const cls = answered ? (k === q.answer ? "correct" : k === picked ? "wrong" : "") : "";
          return <button key={k} class={`opt ko ${cls}`} disabled={answered} onClick={() => choose(k)}><span class="kbd" aria-hidden="true">{k + 1}</span> {o}</button>;
        })}
      </div>
      {answered && (
        <div>
          {(q.explain || q.speakAfter) && (
            <div class="explain" role="status">{ok ? "✅ Benar! " : "❌ Belum tepat. "}{q.explain} {q.speakAfter && <SpeakBtn text={q.speakAfter} label="Dengar" />}</div>
          )}
          {!(q.explain || q.speakAfter) && <div class="explain" role="status">{ok ? "✅ Benar!" : "❌ Belum tepat."}</div>}
          {q.script && <details class="acc" style="margin-top:10px"><summary>Lihat transkrip</summary><div class="passage ko" style="margin-top:8px;white-space:pre-line">{q.script}</div></details>}
          <button ref={nextRef} class="btn grad block" style="margin-top:14px" onClick={next}>{i + 1 >= total || (maxHearts && hearts <= 0) ? "Lihat hasil" : "Lanjut →"}</button>
        </div>
      )}
    </div>
  );
}
