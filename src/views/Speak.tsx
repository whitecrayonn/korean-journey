// "🎙️ Bicara" (PRD §16 #4, Fase D): shadowing with grammar example sentences
// and a timed mock interview from the Agency Track. Recordings stay in memory.
import { useEffect, useRef, useState } from "preact/hooks";
import { agency } from "../data/roadmap";
import { grammarList } from "../core/content";
import { studyLevel } from "../core/progress";
import { recordInterview, recordShadow } from "../core/gamify";
import { S, commit, useRev } from "../core/state";
import { speak, stopSpeech } from "../core/tts";
import { listenOnce, micErrorText, micSupported, pickShadow, recognitionSupported, similarity, similarityLabel, startRecording, type Recording, type ShadowItem } from "../core/speech";
import { formatClock } from "../core/topikSim";
import { Ex, Tabs, TopBar } from "../ui/bits";
import type { ViewProps } from "../app";

const TABS: [string, string][] = [["shadow", "Shadowing"], ["wawancara", "Wawancara"]];
const SESSION = 5;

export function Speak({ params }: ViewProps) {
  const tab = TABS.some(t => t[0] === params[0]) ? params[0] : "shadow";
  return (
    <>
      <TopBar title="🎙️ Bicara" sub="Latihan mengucapkan: tiru, rekam, dengarkan ulang. Rekaman hanya ada di memori dan hilang saat halaman ditutup." />
      <Tabs items={TABS} active={tab} base="#/speak" />
      {!micSupported() && <div class="banner">Browser ini tidak mendukung perekaman. Kamu tetap bisa latihan dan menandai kalimat dengan "Sudah saya ucapkan".</div>}
      {tab === "shadow" ? <Shadowing /> : <Interview />}
    </>
  );
}

// ---------- recorder hook ----------

type RecState = "idle" | "recording" | "done";

function useRecorder() {
  const [state, setState] = useState<RecState>("idle");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const rec = useRef<Recording | null>(null);
  const urlRef = useRef("");
  const drop = () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); urlRef.current = ""; setUrl(""); };

  async function start() {
    setError(""); drop(); stopSpeech();
    try { rec.current = await startRecording(); setState("recording"); }
    catch (e) { setError(micErrorText(e)); setState("idle"); }
  }
  async function stop() {
    if (!rec.current) return;
    const u = await rec.current.stop();
    rec.current = null; urlRef.current = u; setUrl(u); setState("done");
  }
  function reset() { rec.current?.cancel(); rec.current = null; drop(); setState("idle"); setError(""); }

  useEffect(() => () => { rec.current?.cancel(); if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);
  return { state, url, error, start, stop, reset };
}

function RecControls({ r }: { r: ReturnType<typeof useRecorder> }) {
  if (!micSupported()) return null;
  return (
    <div class="stack" style="margin-top:10px">
      <div class="row">
        {r.state === "recording"
          ? <button class="btn rec-on" onClick={r.stop}><span class="rec-dot" aria-hidden="true" /> Berhenti merekam</button>
          : <button class="btn soft" onClick={r.start}>🎙️ {r.state === "done" ? "Rekam ulang" : "Rekam suaraku"}</button>}
      </div>
      {r.state === "recording" && <p class="small muted" role="status" style="margin:0">Sedang merekam…</p>}
      {r.url && <audio class="rec-audio" controls src={r.url} aria-label="Rekaman suaramu" />}
      {r.error && <p class="small" role="alert" style="margin:0">{r.error}</p>}
    </div>
  );
}

// ---------- shadowing ----------

function Shadowing() {
  useRev();
  const maxLevel = S().settings.unlockAll ? 6 : studyLevel();
  const [level, setLevel] = useState(maxLevel);
  const [items, setItems] = useState<ShadowItem[] | null>(null);
  const [i, setI] = useState(0);
  const [done, setDone] = useState<boolean[]>([]);

  function startSession() {
    const pool = grammarList(level).map(g => ({ ko: g.ex, tr: g.tr, src: g.pat }));
    const picked = pickShadow(pool, SESSION);
    setItems(picked); setDone(picked.map(() => false)); setI(0);
  }

  if (!items) return (
    <div class="card stack" style="max-width:680px">
      <h2>Shadowing</h2>
      <p>Dengarkan kalimat contoh, tirukan dengan ritme dan intonasi yang sama, rekam, lalu bandingkan. Satu sesi = {SESSION} kalimat dari contoh grammar.</p>
      <label class="row"><b>Level</b>
        <select value={level} onChange={e => setLevel(Number(e.currentTarget.value))}>
          {Array.from({ length: maxLevel }, (_, k) => k + 1).map(l => <option key={l} value={l}>TOPIK {l}</option>)}
        </select>
      </label>
      <TranscriptToggle />
      <div><button class="btn grad lg" onClick={startSession}>Mulai sesi</button></div>
      <p class="small muted" style="margin:0">Total kalimat yang sudah kamu shadowing: {S().stats.shadowTotal}. Mode Serius punya misi harian "Shadowing 5 kalimat".</p>
    </div>
  );

  if (i >= items.length) return (
    <div class="card" style="max-width:680px;text-align:center">
      <h2>Sesi selesai 🎉</h2>
      <p class="muted">{done.filter(Boolean).length} kalimat dilatih, +{done.filter(Boolean).length * 2} XP.</p>
      <div class="row" style="justify-content:center"><button class="btn grad" onClick={startSession}>Sesi baru</button><button class="btn ghost" onClick={() => setItems(null)}>Ganti level</button></div>
    </div>
  );

  const item = items[i];
  const markDone = () => {
    if (!done[i]) { recordShadow(); setDone(d => d.map((v, k) => (k === i ? true : v))); }
  };
  return <ShadowCard key={i} item={item} index={i} total={items.length} done={done[i]} onDone={markDone} onNext={() => setI(i + 1)} />;
}

function ShadowCard({ item, index, total, done, onDone, onNext }: { item: ShadowItem; index: number; total: number; done: boolean; onDone: () => void; onNext: () => void }) {
  const r = useRecorder();
  useEffect(() => { const t = setTimeout(() => speak(item.ko), 300); return () => { clearTimeout(t); stopSpeech(); }; }, []);
  useEffect(() => { if (r.state === "done") onDone(); }, [r.state]);
  return (
    <div class="card" style="max-width:680px">
      <div class="small muted ko">Pola: {item.src}</div>
      <div class="shadow-line ko"><Ex ex={item.ko} /></div>
      <p class="muted" style="margin:4px 0 0">{item.tr}</p>
      <div class="row" style="margin-top:12px">
        <button class="btn grad" onClick={() => speak(item.ko)}>🔊 Dengar</button>
        <button class="btn ghost" onClick={() => speak(item.ko, 0.65)}>🐢 Pelan</button>
      </div>
      <RecControls r={r} />
      <Transcript target={item.ko} />
      <div class="row between" style="margin-top:14px">
        {done ? <span class="chip ok">✓ Sudah dilatih</span> : <button class="btn ghost sm" onClick={onDone}>Sudah saya ucapkan</button>}
        <button class="btn soft" disabled={!done} onClick={onNext}>{index + 1 === total ? "Selesai" : "Kalimat berikutnya →"}</button>
      </div>
    </div>
  );
}

// ---------- optional transcript ----------

function TranscriptToggle() {
  useRev();
  const on = !!S().settings.speechRec, ok = recognitionSupported();
  return (
    <div class="banner info" style="margin:0">
      <label class="task" style="padding:0">
        <input type="checkbox" checked={on && ok} disabled={!ok} onChange={e => { S().settings.speechRec = e.currentTarget.checked; commit(); }} />
        <span><b>Tampilkan transkrip ucapanku</b> (opsional){ok ? "" : " — tidak didukung browser ini"}</span>
      </label>
      <p class="small" style="margin:6px 0 0">Memakai pengenalan suara bawaan browser. Di Chrome, audio dikirim ke server Google untuk diproses. Skor kemiripan hanya membandingkan kata, bukan menilai pelafalan.</p>
    </div>
  );
}

function Transcript({ target }: { target: string }) {
  const [busy, setBusy] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const abort = useRef<() => void>(() => {});
  useEffect(() => () => abort.current(), []);
  if (!S().settings.speechRec || !recognitionSupported()) return null;
  async function run() {
    setBusy(true); setErr(""); setHeard(null); stopSpeech();
    const l = listenOnce(); abort.current = l.abort;
    try { setHeard(await l.result); } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  }
  const score = heard ? similarity(target, heard) : 0;
  return (
    <div class="stack" style="margin-top:10px">
      <div><button class="btn ghost sm" disabled={busy} onClick={run}>{busy ? "Mendengarkan… ucapkan sekarang" : "🗣️ Cek dengan transkrip"}</button></div>
      {heard !== null && (heard
        ? <p class="small" style="margin:0">Terdengar: <span class="ko">{heard}</span> · <b>{score}%</b> ({similarityLabel(score)})</p>
        : <p class="small" style="margin:0">Tidak ada suara yang tertangkap. Coba lagi lebih dekat ke mikrofon.</p>)}
      {err && <p class="small" role="alert" style="margin:0">{err}</p>}
    </div>
  );
}

// ---------- mock interview ----------

const CHECKLIST = [
  "Kalimat pertama langsung menjawab inti pertanyaan",
  "Bahasa hormat -(스)ㅂ니다 dipakai konsisten",
  "Ada contoh atau pengalaman konkret",
  "Jawaban dihubungkan dengan peran dan perusahaan",
  "Bicara lancar 45–90 detik tanpa jeda panjang",
];

function Interview() {
  const qs = agency.interview;
  const [qi, setQi] = useState(0);
  const [limit, setLimit] = useState(60);
  const [phase, setPhase] = useState<"ready" | "answer" | "review">("ready");
  const [left, setLeft] = useState(limit);
  const [checks, setChecks] = useState<boolean[]>(CHECKLIST.map(() => false));
  const r = useRecorder();
  const deadline = useRef(0);
  const [ko, idText, tip] = qs[qi];

  useEffect(() => {
    if (phase !== "ready") return;
    const t = setTimeout(() => speak(ko), 300);
    return () => { clearTimeout(t); stopSpeech(); };
  }, [qi, phase]);

  useEffect(() => {
    if (phase !== "answer") return;
    const t = setInterval(() => {
      const s = Math.round((deadline.current - Date.now()) / 1000);
      setLeft(s);
      if (s <= 0) { clearInterval(t); finishAnswer(); }
    }, 250);
    return () => clearInterval(t);
  }, [phase]);

  async function startAnswer() {
    stopSpeech(); r.reset();
    deadline.current = Date.now() + limit * 1000; setLeft(limit); setPhase("answer");
    if (micSupported()) await r.start();
  }
  async function finishAnswer() {
    await r.stop();
    setPhase("review");
  }
  function next(save: boolean) {
    if (save) recordInterview();
    r.reset(); setChecks(CHECKLIST.map(() => false)); setPhase("ready");
    setQi((qi + 1) % qs.length);
  }

  return (
    <div class="card" style="max-width:720px">
      <div class="row between">
        <label class="row small"><b>Pertanyaan</b>
          <select value={qi} disabled={phase === "answer"} onChange={e => { r.reset(); setQi(Number(e.currentTarget.value)); setPhase("ready"); }}>
            {qs.map((q, k) => <option key={k} value={k}>{k + 1}. {q[1]}</option>)}
          </select>
        </label>
        <label class="row small"><b>Waktu jawab</b>
          <select value={limit} disabled={phase === "answer"} onChange={e => setLimit(Number(e.currentTarget.value))}>
            <option value={60}>60 detik</option><option value={90}>90 detik</option>
          </select>
        </label>
      </div>
      <div class="shadow-line ko" style="margin-top:14px">{ko}</div>
      <p class="muted" style="margin:4px 0 0">{idText}</p>
      <div class="row" style="margin-top:10px"><button class="btn ghost sm" onClick={() => speak(ko)}>🔊 Dengar pertanyaan</button></div>

      {phase === "ready" && (
        <div class="stack" style="margin-top:14px">
          <p class="small muted" style="margin:0">Siapkan jawaban dalam kepala 10–20 detik, lalu mulai. {micSupported() ? "Rekaman berjalan selama timer." : "Timer tetap berjalan walau tanpa rekaman."}</p>
          <div><button class="btn grad lg" onClick={startAnswer}>▶︎ Mulai menjawab ({limit} detik)</button></div>
          {r.error && <p class="small" role="alert">{r.error}</p>}
        </div>
      )}

      {phase === "answer" && (
        <div class="stack" style="margin-top:14px;text-align:center">
          <div class={`interview-clock ${left <= 10 ? "low" : ""}`} role="timer" aria-label={`Sisa waktu ${formatClock(left)}`}>{formatClock(left)}</div>
          {r.state === "recording" && <p class="small muted" role="status" style="margin:0"><span class="rec-dot" aria-hidden="true" /> Merekam jawabanmu…</p>}
          <div><button class="btn soft" onClick={finishAnswer}>Selesai menjawab</button></div>
        </div>
      )}

      {phase === "review" && (
        <div class="stack" style="margin-top:14px">
          {r.url && <audio class="rec-audio" controls src={r.url} aria-label="Rekaman jawabanmu" />}
          {r.error && <p class="small" role="alert" style="margin:0">{r.error}</p>}
          <details class="acc" open><summary>Contoh atau tips jawaban</summary><div class="model ko" style="margin-top:8px">{tip}</div></details>
          <div><h3 style="margin:6px 0">Nilai dirimu</h3>
            {CHECKLIST.map((c, k) => (
              <label key={c} class={`task ${checks[k] ? "done" : ""}`}>
                <input type="checkbox" checked={checks[k]} onChange={() => setChecks(cs => cs.map((v, j) => (j === k ? !v : v)))} /><span>{c}</span>
              </label>
            ))}
            <p class="small muted" style="margin:4px 0 0">{checks.filter(Boolean).length >= 4 ? "Jawabanmu sudah kuat. Lanjut ke pertanyaan berikutnya." : "Masih ada poin penting yang belum terpenuhi. Coba ulangi jawaban ini."}</p>
          </div>
          <div class="row"><button class="btn grad" onClick={() => next(true)}>Simpan & pertanyaan berikutnya (+10 XP)</button><button class="btn ghost" onClick={startAnswer}>Ulangi jawaban</button></div>
          <p class="small muted" style="margin:0">Jawaban wawancara terlatih: {S().stats.interviews}. Badge "Siap Wawancara" terbuka di 8 jawaban.</p>
        </div>
      )}
    </div>
  );
}
