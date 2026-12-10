// "Simulasi TOPIK II": 25 listening + 25 reading items under a timer, answers
// hidden until the end, then section scores, an estimated level and a review
// of every missed item. Scoring lives in core/topikSim (unit-tested).
import { useEffect, useRef, useState } from "preact/hooks";
import { practice } from "../data/topik";
import type { PracticeRow } from "../data/types";
import { LEVEL_CUTS, SIM, buildPaper, countRight, estimateLevel, formatClock, sectionScore, type SimPaper } from "../core/topikSim";
import { addXP, bump } from "../core/gamify";
import { S, save } from "../core/state";
import { speakScript, stopSpeech } from "../core/tts";
import { confetti } from "../core/events";

type Phase = "intro" | "L" | "break" | "R" | "result";
type Answers = (number | null)[];

const SECTION = {
  L: { name: "듣기 · Mendengar", count: SIM.listenCount, sec: SIM.listenSec },
  R: { name: "읽기 · Membaca", count: SIM.readCount, sec: SIM.readSec },
} as const;

export function SimExam({ backHash }: { backHash: string }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [paper, setPaper] = useState<SimPaper | null>(null);
  const [ansL, setAnsL] = useState<Answers>([]);
  const [ansR, setAnsR] = useState<Answers>([]);

  function start() {
    setPaper(buildPaper(practice));
    setAnsL(Array(SIM.listenCount).fill(null));
    setAnsR(Array(SIM.readCount).fill(null));
    setPhase("L");
  }

  function finishAll(finalR: Answers) {
    if (!paper) return;
    const rl = countRight(paper.listening, ansL), rr = countRight(paper.reading, finalR);
    const listen = sectionScore(rl, paper.listening.length), read = sectionScore(rr, paper.reading.length);
    const level = estimateLevel(listen, read);
    S().sims.push({ ts: Date.now(), listen, read, level });
    const answered = [...ansL, ...finalR].filter(a => a !== null).length;
    if (answered) bump("quiz", answered);
    addXP((rl + rr) * 2, "Simulasi TOPIK II");
    save();
    if (level >= 3) confetti();
    setAnsR(finalR);
    setPhase("result");
  }

  if (phase === "intro" || !paper) return <Intro onStart={start} backHash={backHash} />;
  if (phase === "L") return <Section key="L" type="L" rows={paper.listening} answers={ansL} onDone={a => { setAnsL(a); setPhase("break"); }} />;
  if (phase === "break") return (
    <div class="card" style="max-width:640px;text-align:center">
      <h2>Bagian mendengar selesai</h2>
      <p class="muted">Ambil napas sebentar. Bagian membaca: {SIM.readCount} soal, {SIM.readSec / 60} menit. Timer mulai saat kamu menekan tombol.</p>
      <button class="btn grad lg" onClick={() => setPhase("R")}>Mulai bagian membaca</button>
    </div>
  );
  if (phase === "R") return <Section key="R" type="R" rows={paper.reading} answers={ansR} onDone={finishAll} />;
  return <Result paper={paper} ansL={ansL} ansR={ansR} backHash={backHash} onRetry={() => setPhase("intro")} />;
}

function Intro({ onStart, backHash }: { onStart: () => void; backHash: string }) {
  const sims = S().sims.slice(-5).reverse();
  return (
    <div class="card stack" style="max-width:720px">
      <h2>🧪 Simulasi TOPIK II</h2>
      <p>Soal diambil acak dari bank soal level 3–6 dan diurutkan dari mudah ke sulit, seperti ujian asli.</p>
      <ul class="small" style="padding-left:18px;margin:0">
        <li><b>Mendengar:</b> {SIM.listenCount} soal, {SIM.listenSec / 60} menit. Audio diputar otomatis sekali, boleh diulang {SIM.maxPlays - 1}×.</li>
        <li><b>Membaca:</b> {SIM.readCount} soal, {SIM.readSec / 60} menit.</li>
        <li>Jawaban benar/salah baru terlihat di akhir. Waktu habis = bagian ditutup otomatis.</li>
        <li>Menulis tidak dinilai di sini. Perkiraan level memakai batas lulus resmi yang diskalakan ke 200 poin (mendengar + membaca).</li>
      </ul>
      <div class="row"><button class="btn grad lg" onClick={onStart}>Mulai simulasi</button><a class="btn ghost" href={backHash}>Kembali</a></div>
      {sims.length > 0 && (
        <details class="acc"><summary>Riwayat simulasi ({S().sims.length})</summary>
          {sims.map(s => <p key={s.ts} class="small" style="margin:6px 0">{new Date(s.ts).toLocaleDateString("id-ID")} · Mendengar {s.listen} · Membaca {s.read} · {s.level ? `perkiraan level ${s.level}` : "di bawah level 3"}</p>)}
        </details>
      )}
    </div>
  );
}

function Section({ type, rows, answers, onDone }: { type: "L" | "R"; rows: PracticeRow[]; answers: Answers; onDone: (a: Answers) => void }) {
  const cfg = SECTION[type];
  const [ans, setAns] = useState<Answers>(answers);
  const [i, setI] = useState(0);
  const [plays, setPlays] = useState<number[]>(() => rows.map(() => 0));
  const [confirming, setConfirming] = useState(false);
  const deadline = useRef(Date.now() + cfg.sec * 1000);
  const [left, setLeft] = useState(cfg.sec);
  const ansRef = useRef(ans);
  ansRef.current = ans;
  const row = rows[i];

  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.round((deadline.current - Date.now()) / 1000);
      setLeft(s);
      if (s <= 0) { clearInterval(t); stopSpeech(); onDone(ansRef.current); }
    }, 500);
    return () => { clearInterval(t); stopSpeech(); };
  }, []);

  const play = () => {
    if (type !== "L" || plays[i] >= SIM.maxPlays) return;
    speakScript(row[3]);
    setPlays(p => p.map((n, k) => (k === i ? n + 1 : n)));
  };

  // Listening: play automatically the first time an item is shown.
  useEffect(() => {
    if (type !== "L" || plays[i] > 0) return;
    const t = setTimeout(play, 300);
    return () => clearTimeout(t);
  }, [i]);

  const choose = (k: number) => { setAns(a => a.map((v, j) => (j === i ? k : v))); setConfirming(false); };
  const goTo = (k: number) => { stopSpeech(); setI(k); setConfirming(false); };
  const empty = ans.filter(a => a === null).length;
  const submit = () => {
    if (empty && !confirming) { setConfirming(true); return; }
    stopSpeech(); onDone(ans);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement as HTMLElement)?.tagName ?? "")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) { e.preventDefault(); choose(n - 1); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  const low = left <= 60;
  return (
    <div class="card" style="max-width:760px">
      <div class="row between">
        <b>{cfg.name}</b>
        <span class={`counter ${low ? "over" : ""}`} role="timer" aria-label={`Sisa waktu ${formatClock(left)}`}>⏱ {formatClock(left)}</span>
      </div>
      <div class="sim-sheet" role="group" aria-label="Lembar jawaban">
        {rows.map((_, k) => (
          <button key={k} type="button" class={`sim-cell ${ans[k] !== null ? "done" : ""} ${k === i ? "cur" : ""}`}
            aria-label={`Soal ${k + 1}${ans[k] !== null ? ", sudah dijawab" : ""}`} aria-current={k === i ? "true" : undefined}
            onClick={() => goTo(k)}>{k + 1}</button>
        ))}
      </div>
      <h3 class="ko" style="margin:14px 0 6px">{i + 1}. {row[2]}</h3>
      {type === "L" ? (
        <div style="text-align:center;margin:10px 0">
          <button class="btn grad" onClick={play} disabled={plays[i] >= SIM.maxPlays}>
            {plays[i] === 0 ? "▶︎ Putar audio" : plays[i] < SIM.maxPlays ? "↻ Putar ulang (sisa 1×)" : "Audio sudah diputar"}
          </button>
        </div>
      ) : <div class="passage ko" style="margin-top:8px">{row[3]}</div>}
      <div class="options" style="margin-top:12px">
        {row[4].map((o, k) => (
          <button key={k} type="button" class={`opt ko ${ans[i] === k ? "picked" : ""}`} aria-pressed={ans[i] === k} onClick={() => choose(k)}>
            <span class="kbd" aria-hidden="true">{k + 1}</span> {o}
          </button>
        ))}
      </div>
      <div class="row between" style="margin-top:14px">
        <div class="row">
          <button class="btn ghost" disabled={i === 0} onClick={() => goTo(i - 1)}>← Sebelumnya</button>
          <button class="btn soft" disabled={i === rows.length - 1} onClick={() => goTo(i + 1)}>Berikutnya →</button>
        </div>
        <button class="btn grad" onClick={submit}>{confirming ? "Ya, tutup bagian ini" : "Selesai bagian ini"}</button>
      </div>
      {confirming && <p class="small" role="alert" style="margin-top:8px">Masih ada {empty} soal kosong. Tekan sekali lagi untuk menutup bagian ini.</p>}
    </div>
  );
}

function Result({ paper, ansL, ansR, backHash, onRetry }: { paper: SimPaper; ansL: Answers; ansR: Answers; backHash: string; onRetry: () => void }) {
  const rl = countRight(paper.listening, ansL), rr = countRight(paper.reading, ansR);
  const listen = sectionScore(rl, paper.listening.length), read = sectionScore(rr, paper.reading.length);
  const level = estimateLevel(listen, read);
  const missed = [
    ...paper.listening.map((r, k) => ({ r, a: ansL[k], n: k + 1, part: "Mendengar" })),
    ...paper.reading.map((r, k) => ({ r, a: ansR[k], n: k + 1, part: "Membaca" })),
  ].filter(x => x.a !== x.r[5]);
  return (
    <>
      <div class="card" style="max-width:760px">
        <h2>Hasil simulasi</h2>
        <div class="grid g3">
          <div class="stat"><b>{listen}</b><span>Mendengar ({rl}/{paper.listening.length} benar)</span></div>
          <div class="stat"><b>{read}</b><span>Membaca ({rr}/{paper.reading.length} benar)</span></div>
          <div class="stat"><b>{level ? `Level ${level}` : "< Level 3"}</b><span>Perkiraan ({listen + read}/200)</span></div>
        </div>
        <p class="small muted" style="margin-top:12px">
          Batas yang dipakai (mendengar + membaca, skala 200): {LEVEL_CUTS.slice().reverse().map(([l, m]) => `L${l} ${m}+`).join(" · ")}.
          Ini perkiraan kasar: soal buatan sendiri, audio dari suara browser, dan menulis belum dihitung.
        </p>
        <div class="row" style="margin-top:8px"><button class="btn grad" onClick={onRetry}>Simulasi baru</button><a class="btn ghost" href={backHash}>Kembali</a></div>
      </div>
      <h3 class="section-title">📋 Pembahasan soal yang salah atau kosong ({missed.length})</h3>
      {missed.length === 0 && <div class="card"><p>Semua benar. 완벽해요!</p></div>}
      {missed.map(({ r, a, n, part }) => (
        <details key={`${part}${n}`} class="acc">
          <summary>{part} {n} · {a === null ? "kosong" : "salah"} · TOPIK {r[0]}</summary>
          <p class="ko" style="margin:8px 0 4px"><b>{r[2]}</b></p>
          <div class="passage ko">{r[3]}</div>
          {a !== null && <p class="ko small" style="margin:8px 0 0">Jawabanmu: {r[4][a]}</p>}
          <p class="ko small" style="margin:4px 0"><b>Jawaban: {r[4][r[5]]}</b></p>
          <p class="small muted" style="margin:0">{r[6]}</p>
        </details>
      ))}
    </>
  );
}
