// Arcade (PRD F6): Speed Quiz, Match, Susun Kalimat, Ketik Hangul, Listening Challenge.
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { isLearned } from "../core/cards";
import { allWords, deckById, grammarList, type Word } from "../core/content";
import { confetti } from "../core/events";
import { addXP, bump, checkBadges } from "../core/gamify";
import { currentLevel, studyLevel } from "../core/progress";
import { genListening } from "../core/quizgen";
import { S, save, useRev } from "../core/state";
import { speak } from "../core/tts";
import { exPlain, pick, sample, shuffle } from "../core/util";
import { Quiz } from "../components/Quiz";
import { Ex, ResultCard, SpeakBtn, TopBar } from "../ui/bits";
import type { ViewProps } from "../app";

/** Words from the current level and below, preferring learned ones. */
export function wordPool(deckId?: string): Word[] {
  if (deckId) { const d = deckById(deckId); if (d && d.words.length >= 4) return d.words; }
  const lvl = Math.max(1, Math.min(7, currentLevel()));
  let pool: Word[] = [];
  for (let l = 1; l <= lvl; l++) pool = pool.concat(allWords(l));
  const learned = pool.filter(w => isLearned(w.cid));
  return learned.length >= 12 ? learned.concat(sample(pool, 20)) : pool;
}

export function Games({ params }: ViewProps) {
  const [g, p1] = params;
  const [round, setRound] = useState(0);
  const again = () => setRound(r => r + 1);
  if (g === "speed") return <Speed key={round} deckId={p1} again={again} />;
  if (g === "match") return <Match key={round} deckId={p1} again={again} />;
  if (g === "susun") return <Susun key={round} level={Number(p1) >= 1 && Number(p1) <= 6 ? Number(p1) : studyLevel()} again={again} />;
  if (g === "ketik") return <Ketik key={round} deckId={p1} again={again} />;
  if (g === "listen") return <Quiz make={() => genListening(wordPool(), studyLevel())} title="Listening Challenge" backHash="#/games"
    onFinish={r => { addXP(r * 2, "Listening"); checkBadges(); }} />;
  return <GamesHome />;
}

function GamesHome() {
  useRev();
  const s = S(), lvl = studyLevel();
  const games: [string, string, string, string, string][] = [
    ["speed", "⚡", "Speed Quiz", "60 detik, jawab sebanyak mungkin. Salah = -3 detik!", `Rekor: ${s.stats.speedBest}`],
    ["match", "🎴", "Match Game", "Pasangkan 6 kata Korea dengan artinya secepat mungkin.", s.stats.matchBest ? `Rekor: ${s.stats.matchBest} dtk` : "Belum ada rekor"],
    [`susun/${lvl}`, "🧱", "Susun Kalimat", "Susun potongan kata jadi kalimat yang benar (melatih urutan & grammar).", `Level ${lvl}`],
    ["ketik", "⌨️", "Ketik Hangul", "Lihat arti, ketik kata Koreanya. Latih ejaan & keyboard Korea.", "Butuh keyboard Korea"],
    ["listen", "🎧", "Listening Challenge", "Dengarkan kata/kalimat lalu pilih artinya. Latih telinga untuk TOPIK.", `${s.stats.listenRight} jawaban benar`],
  ];
  return (
    <>
      <TopBar title="🎮 Arcade" sub="Belajar sambil main — semua game memakai kata yang levelnya sesuai progresmu" />
      <div class="grid g3">
        {games.map(x => (
          <a key={x[0]} class="card deck" href={`#/games/${x[0]}`} style="text-decoration:none;color:inherit">
            <div style="font-size:40px" aria-hidden="true">{x[1]}</div><h3>{x[2]}</h3><p class="muted small">{x[3]}</p><span class="chip">{x[4]}</span>
          </a>
        ))}
      </div>
    </>
  );
}

const EndButtons = ({ again, back = "#/games", backLabel = "Arcade" }: { again: () => void; back?: string; backLabel?: string }) => (
  <div class="row" style="justify-content:center"><button class="btn grad" onClick={again}>Main lagi</button><a class="btn ghost" href={back}>{backLabel}</a></div>
);

// ---------- Speed quiz ----------
function Speed({ deckId, again }: { deckId?: string; again: () => void }) {
  const pool = useMemo(() => wordPool(deckId), [deckId]);
  const [phase, setPhase] = useState<"intro" | "play" | "end">("intro");
  const [time, setTime] = useState(60);
  const [score, setScore] = useState(0);
  const [record, setRecord] = useState(false);
  const [wrong, setWrong] = useState<number[]>([]);
  const makeQ = () => { const cur = pick(pool); return { cur, opts: shuffle([cur, ...sample(pool.filter(w => w.id !== cur.id), 3)]) }; };
  const [q, setQ] = useState(makeQ);

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => setTime(x => x - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "play" && time <= 0) {
      const st = S().stats, rec = score > st.speedBest;
      if (rec) st.speedBest = score;
      save(); addXP(score * 2, "Speed Quiz"); checkBadges(); if (rec) confetti();
      setRecord(rec); setPhase("end");
    }
  }, [time, phase]);

  if (phase === "intro") return (
    <ResultCard icon="⚡" title="Speed Quiz">
      <p class="muted">60 detik. Benar +1 poin, salah −3 detik.</p><p>Rekor: <b>{S().stats.speedBest}</b></p>
      <button class="btn grad lg" onClick={() => setPhase("play")}>Mulai!</button> <a class="btn ghost lg" href="#/games">Kembali</a>
    </ResultCard>
  );
  if (phase === "end") return <ResultCard icon={record ? "🏆" : "⏱️"} title={record ? "Rekor baru!" : "Waktu habis!"}><p style="font-size:40px;font-weight:900">{score}</p><EndButtons again={again} /></ResultCard>;
  return (
    <div class="card flash-wrap">
      <div class="row between"><span class="timer" aria-label={`${time} detik tersisa`}>{Math.max(0, time)}</span><b style="font-size:22px">⭐ {score}</b></div>
      <div class="quiz-q ko" style="font-size:44px;margin:24px 0">{q.cur.ko}</div>
      <div class="options">
        {q.opts.map((o, k) => (
          <button key={q.cur.cid + k} class={`opt ${wrong.includes(k) ? "wrong" : ""}`} onClick={() => {
            if (o === q.cur) { setScore(x => x + 1); bump("quiz"); setWrong([]); setQ(makeQ()); }
            else { setTime(x => Math.max(0, x - 3)); setWrong(w => [...w, k]); }
          }}>{o.id}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- Match ----------
interface Tile { t: string; k: number; ko: boolean }
function Match({ deckId, again }: { deckId?: string; again: () => void }) {
  const tiles = useMemo<Tile[]>(() => {
    const pool = wordPool(deckId);
    const uniq = pool.filter((w, i, a) => a.findIndex(x => x.id === w.id) === i && a.findIndex(x => x.ko === w.ko) === i);
    const set = sample(uniq, 6);
    return shuffle([...set.map((w, i) => ({ t: w.ko, k: i, ko: true })), ...set.map((w, i) => ({ t: w.id, k: i, ko: false }))]);
  }, [deckId]);
  const pairs = tiles.length / 2;
  const start = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  const [sel, setSel] = useState<number | null>(null);
  const [gone, setGone] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [end, setEnd] = useState<{ sec: number; rec: boolean } | null>(null);

  useEffect(() => { if (end) return; const t = setInterval(() => setNow(Date.now()), 100); return () => clearInterval(t); }, [end]);

  const click = (i: number) => {
    if (gone.has(i) || end) return;
    const x = tiles[i];
    if (x.ko) speak(x.t);
    if (sel === null) { setSel(i); return; }
    if (sel === i) { setSel(null); return; }
    const y = tiles[sel];
    if (y.k === x.k && y.ko !== x.ko) {
      const g = new Set(gone); g.add(i); g.add(sel); setGone(g); setSel(null);
      if (g.size === tiles.length) {
        const sec = Math.round((Date.now() - start.current) / 100) / 10 + mistakes * 2;
        const st = S().stats, rec = !st.matchBest || sec < st.matchBest;
        if (rec) st.matchBest = Math.round(sec);
        save(); bump("quiz", pairs); addXP(15, "Match selesai"); checkBadges(); confetti();
        setEnd({ sec, rec });
      }
    } else {
      setMistakes(m => m + 1); const pair = [i, sel]; setBad(pair); setSel(null);
      setTimeout(() => setBad([]), 350);
    }
  };

  if (pairs < 2) return <div class="card"><p class="muted">Kata di dek ini belum cukup untuk Match.</p><a class="btn" href="#/games">Arcade</a></div>;
  if (end) return <ResultCard icon="🎴" title={end.rec ? "Rekor baru!" : "Selesai!"}><p style="font-size:34px;font-weight:900">{end.sec.toFixed(1)} dtk</p><p class="muted">{mistakes} salah (+2 dtk/salah)</p><EndButtons again={again} /></ResultCard>;
  return (
    <div class="flash-wrap">
      <div class="row between" style="margin-bottom:10px"><a href="#/games">← Arcade</a><span class="timer">{((now - start.current) / 1000).toFixed(1)}</span></div>
      <div class="match-grid">
        {tiles.map((x, i) => (
          <button key={i} class={`mtile ${x.ko ? "ko" : ""} ${gone.has(i) ? "gone" : ""} ${sel === i ? "sel" : ""} ${bad.includes(i) ? "wrong" : ""}`}
            disabled={gone.has(i)} aria-pressed={sel === i} onClick={() => click(i)}>{x.t}</button>
        ))}
      </div>
    </div>
  );
}

// ---------- Susun kalimat (word order from grammar examples) ----------
function Susun({ level, again }: { level: number; again: () => void }) {
  const qs = useMemo(() => sample(grammarList(level).filter(g => exPlain(g.ex).split(" ").length >= 3), 8), [level]);
  const [n, setN] = useState(0);
  const [right, setRight] = useState(0);
  const g = qs[n];
  const target = g ? exPlain(g.ex).split(" ") : [];
  const fresh = () => {
    let pool = shuffle(target.map((w, i) => ({ w, i })));
    if (pool.length > 1 && pool.every((p, i) => p.i === i)) pool = pool.reverse();
    return pool;
  };
  const [pool, setPool] = useState(fresh);
  const [picked, setPicked] = useState<{ w: string; i: number }[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [awarded, setAwarded] = useState(false);

  useEffect(() => { setPool(fresh()); setPicked([]); setChecked(null); }, [n]);
  useEffect(() => { if (!g && !awarded && qs.length) { addXP(right * 4, "Susun kalimat"); setAwarded(true); } }, [g]);

  if (!qs.length) return <div class="card"><p class="muted">Belum ada contoh kalimat untuk level ini.</p></div>;
  if (!g) return <ResultCard icon="🧱" title={`${right}/${qs.length} benar`}><EndButtons again={again} back={`#/grammar/${level}`} backLabel="Grammar" /></ResultCard>;

  const check = () => {
    const ok = picked.map(p => p.w).join(" ") === target.join(" ");
    if (ok) setRight(r => r + 1);
    bump("quiz"); speak(g.ex); setChecked(ok);
  };
  return (
    <div class="card flash-wrap" style="max-width:640px">
      <div class="row between small muted"><a href="#/games">← Arcade</a><span>TOPIK {level} · {n + 1}/{qs.length}</span></div>
      <p class="quiz-sub" style="margin-top:12px">Susun kalimat yang artinya:</p><div class="quiz-q" style="font-size:19px">"{g.tr}"</div>
      <p class="small muted" style="text-align:center">Petunjuk grammar: <b class="ko">{g.pat}</b></p>
      <div class="scramble-out ko" aria-label="Kalimat yang kamu susun">
        {picked.map((p, k) => <button key={`o${p.i}`} class="wtile" disabled={checked !== null} onClick={() => { setPool([...pool, p]); setPicked(picked.filter((_, j) => j !== k)); }}>{p.w}</button>)}
      </div>
      <div class="scramble-pool ko">
        {pool.map((p, k) => <button key={`p${p.i}`} class="wtile" onClick={() => { setPicked([...picked, p]); setPool(pool.filter((_, j) => j !== k)); }}>{p.w}</button>)}
      </div>
      <div class="row" style="margin-top:16px">
        <button class="btn grad" disabled={pool.length > 0 || checked !== null} onClick={check}>Periksa</button>
        <button class="btn ghost" disabled={checked !== null} onClick={() => { setPool([...pool, ...picked]); setPicked([]); }}>Ulang</button>
      </div>
      {checked !== null && <div>
        <div class="explain" role="status">{checked ? "✅ Benar!" : "❌ Jawaban:"} <span class="ko"><Ex ex={g.ex} /></span> <SpeakBtn text={g.ex} /></div>
        <button class="btn grad block" style="margin-top:10px" onClick={() => setN(x => x + 1)}>Lanjut →</button>
      </div>}
    </div>
  );
}

// ---------- Ketik Hangul ----------
function Ketik({ deckId, again }: { deckId?: string; again: () => void }) {
  const qs = useMemo(() => sample(wordPool(deckId).filter(w => !/[()/]/.test(w.ko)), 10), [deckId]);
  const [n, setN] = useState(0);
  const [right, setRight] = useState(0);
  const [val, setVal] = useState("");
  const [res, setRes] = useState<boolean | null>(null);
  const [awarded, setAwarded] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  const w = qs[n];
  useEffect(() => { inp.current?.focus(); }, [n]);
  useEffect(() => { if (!w && !awarded) { addXP(right * 3, "Ketik Hangul"); setAwarded(true); } }, [w]);

  if (!w) return <ResultCard icon="⌨️" title={`${right}/${qs.length} benar`}><EndButtons again={again} /></ResultCard>;
  const check = () => {
    if (res !== null) { setN(x => x + 1); setVal(""); setRes(null); return; }
    const ok = val.trim().replace(/\s+/g, " ") === w.ko;
    if (ok) setRight(r => r + 1);
    bump("quiz"); speak(w.ko); setRes(ok);
  };
  return (
    <div class="card flash-wrap">
      <div class="row between small muted"><a href="#/games">← Arcade</a><span>{n + 1}/{qs.length}</span></div>
      <p class="quiz-sub" style="margin-top:14px">Ketik dalam Hangul:</p><div class="quiz-q">{w.id}</div>
      <div class="row" style="justify-content:center;margin-bottom:10px"><SpeakBtn text={w.ko} label="Petunjuk suara" /></div>
      <input ref={inp} type="text" class="ko" aria-label="Jawaban dalam Hangul" autocomplete="off" autocapitalize="off" spellcheck={false} lang="ko"
        placeholder="여기에 입력하세요" style="font-size:24px;text-align:center" value={val} readOnly={res !== null}
        onInput={e => setVal(e.currentTarget.value)} onKeyDown={e => { if (e.key === "Enter" && !e.isComposing) check(); }} />
      <button class="btn grad block" style="margin-top:10px" onClick={check}>{res === null ? "Periksa (Enter)" : "Lanjut → (Enter)"}</button>
      {res !== null && <div class="explain" role="status">{res ? "✅ Tepat!" : "❌ Seharusnya:"} <b class="ko">{w.ko}</b></div>}
      <p class="small muted" style="margin-top:10px">Belum punya keyboard Korea? Windows: Settings › Language › Add Korean. HP: tambahkan "Korean (2-beolsik)" di keyboard.</p>
    </div>
  );
}
