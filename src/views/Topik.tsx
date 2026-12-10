// TOPIK Center (PRD F7): info, schedule, strategy, writing practice, question bank.
import { useEffect, useState } from "preact/hooks";
import { practice, topik as T } from "../data/topik";
import { addXP, checkBadges } from "../core/gamify";
import { practiceToQ } from "../core/quizgen";
import { S, getStorage, save, useRev } from "../core/state";
import { toast } from "../core/events";
import { sample, shuffle } from "../core/util";
import { Quiz } from "../components/Quiz";
import { SimExam } from "../components/SimExam";
import { Tabs, TopBar, go } from "../ui/bits";
import type { ViewProps } from "../app";
import type { PracticeRow, WritingPrompt } from "../data/types";

const TABS: [string, string][] = [["info", "Info & skor"], ["jadwal", "Jadwal 2027"], ["strategi", "Strategi soal"], ["menulis", "Latihan menulis"], ["latihan", "Bank soal"], ["simulasi", "Simulasi TOPIK II"]];
/** Character targets per writing item (spaces count, as on 원고지). */
export const LIMITS: Record<string, [number, number]> = { "51": [0, 0], "52": [0, 0], "53": [200, 300], "54": [600, 700] };
export const countChars = (text: string) => text.replace(/\n/g, "").length;
/** Route/draft id of a writing prompt: its own id, or the item number for the original prompts. */
export const promptId = (p: WritingPrompt) => p.id ?? p.no;

export function Topik({ params }: ViewProps) {
  const tab = TABS.some(t => t[0] === params[0]) ? params[0] : "info";
  return (
    <>
      <TopBar title="📝 TOPIK Center" sub={`${T.updated} · selalu cek ulang di topik.go.kr`} />
      <Tabs items={TABS} active={tab} base="#/topik" />
      {tab === "info" && <Info />}
      {tab === "jadwal" && <Jadwal />}
      {tab === "strategi" && <Strategi />}
      {tab === "menulis" && (params[1] ? <WritingEditor id={params[1]} /> : <WritingHome />)}
      {tab === "latihan" && <Latihan />}
      {tab === "simulasi" && <SimExam backHash="#/topik/latihan" />}
    </>
  );
}

function Info() {
  return (
    <>
      <div class="card tbl-wrap"><table class="tbl">
        <thead><tr><th>Ujian</th><th>Level</th><th>Bagian</th><th>Skor</th><th>Batas lulus</th></tr></thead>
        <tbody>{T.structure.map(s => <tr key={s.name}><td><b>{s.name}</b></td><td>{s.levels}</td><td>{s.parts}</td><td>{s.score}</td><td>{s.pass}</td></tr>)}</tbody>
      </table></div>
      <div class="card stack" style="margin-top:14px"><h2>Catatan penting</h2>{T.notes.map(n => <p key={n} style="margin:0">• {n}</p>)}</div>
      <div class="card" style="margin-top:14px"><h2>Bobot soal menulis TOPIK II</h2>
        <div class="grid g4">{T.writing.map(w => <div key={w.no} class="stat"><b>{w.pts}</b><span>Soal {w.no}</span></div>)}</div>
        <p class="small muted">Soal 51–52 untuk mengamankan level 3, soal 53 penting untuk level 4, soal 54 menentukan level 5–6.</p></div>
    </>
  );
}

function Table({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <div class="card tbl-wrap" style="margin-top:14px"><h2>{title}</h2><table class="tbl">
      <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 && head[0] === "No." ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
    </table></div>
  );
}

function Jadwal() {
  const S27 = T.schedule2027, head = ["Ujian", "Tanggal", "Daftar (Korea)", "Hasil", "Lokasi"];
  return <><div class="banner">{S27.note}</div><Table title="TOPIK PBT (kertas)" head={head} rows={S27.pbt} /><Table title="TOPIK IBT (komputer)" head={head} rows={S27.ibt} /><Table title="TOPIK Speaking" head={head} rows={S27.speaking} /></>;
}

function Strategi() {
  const head = ["No.", "Tipe soal", "Strategi"];
  return (
    <>
      <div class="banner info">Peta ini untuk TOPIK II versi kertas (50 soal listening, 50 soal reading). Versi IBT memakai tipe soal serupa dengan jumlah lebih sedikit.</div>
      <Table title="🎧 Listening (듣기)" head={head} rows={T.questionTypes.listening} />
      <Table title="📖 Reading (읽기)" head={head} rows={T.questionTypes.reading} />
    </>
  );
}

function WritingHome() {
  useRev();
  const writings = S().writings;
  return (
    <>
      <div class="grid g2">
        {T.writing.map(w => (
          <div key={w.no} class="card"><div class="row between"><h2>Soal {w.no}</h2><span class="chip">{w.pts} poin</span></div><h3>{w.title}</h3>
            <ul class="small" style="padding-left:18px">{w.tips.map(t => <li key={t}>{t}</li>)}</ul>
            {w.phrases && <details class="acc"><summary>Frasa template</summary>{w.phrases.map(p => <div key={p} class="ko small" style="margin-top:6px">• {p}</div>)}</details>}
            <div class="row" style="margin-top:12px">{T.writingPrompts.filter(p => p.no === w.no).map((p, k) => (
              <a key={promptId(p)} class={`btn ${k === 0 ? "grad" : "soft"} sm`} href={`#/topik/menulis/${promptId(p)}`}>✍️ {p.title ?? `Latihan soal ${w.no}`}</a>
            ))}</div></div>
        ))}
      </div>
      <div class="card" style="margin-top:14px"><h2>Aturan 원고지 (kertas kotak)</h2>{T.wongojiRules.map(r => <p key={r} class="small" style="margin:4px 0">• {r}</p>)}</div>
      {writings.length > 0 && <>
        <h3 class="section-title">📂 Tulisan tersimpan ({writings.length})</h3>
        {writings.slice().reverse().map(w => (
          <details key={w.ts} class="acc"><summary>Soal {w.no}{w.pid ? ` · ${T.writingPrompts.find(p => p.id === w.pid)?.title ?? w.pid}` : ""} · {w.chars} huruf · {new Date(w.ts).toLocaleDateString("id-ID")}</summary><div class="model ko" style="margin-top:8px">{w.text}</div></details>
        ))}
      </>}
    </>
  );
}

const CHECKLIST = ["Semua bagian/pertanyaan dalam soal sudah dijawab", "Gaya -다 konsisten (untuk 52–54)", "Tidak ada bahasa lisan (진짜, 너무, 그래서 di awal kalimat)", "Jumlah huruf sesuai target", "Ada penghubung antarparagraf (먼저, 또한, 따라서, 결론적으로)"];

function WritingEditor({ id }: { id: string }) {
  const p = T.writingPrompts.find(x => promptId(x) === id);
  const no = p?.no ?? id;
  const draftKey = `kj_draft_${id}`;
  const [text, setText] = useState(() => { try { return getStorage()?.getItem(draftKey) ?? ""; } catch { return ""; } });
  const [model, setModel] = useState(false);
  useEffect(() => { try { getStorage()?.setItem(draftKey, text); } catch { /* storage full or blocked */ } }, [text]);
  if (!p || !LIMITS[no]) return <div class="card"><p>Soal tidak ditemukan.</p><a class="btn" href="#/topik/menulis">Semua soal menulis</a></div>;
  const [min, max] = LIMITS[no], n = countChars(text);
  const state = !max ? "" : n < min ? "low" : n > max ? "over" : "ok";
  const saveWriting = () => {
    const t = text.trim();
    if (t.length < 10) return toast("Tulisanmu masih terlalu pendek");
    S().writings.push({ no, text: t, chars: countChars(t), ts: Date.now(), ...(id !== no ? { pid: id } : {}) });
    try { getStorage()?.removeItem(draftKey); } catch { /* ignore */ }
    save(); addXP(40, "Tulisan disimpan"); checkBadges(); go("#/topik/menulis");
  };
  return (
    <>
      <a href="#/topik/menulis" class="small">← Semua soal menulis</a>
      <div class="card" style="margin-top:8px"><h2>Soal {no}{p.title ? ` · ${p.title}` : ""}</h2><div class="passage ko" style="white-space:pre-line">{p.prompt}</div></div>
      <div class="card" style="margin-top:14px">
        <div class="row between"><label for="wt"><b>Jawabanmu</b></label><span class={`counter ${state}`} aria-live="polite">{n} huruf</span></div>
        <textarea id="wt" class="ko" placeholder={no === "51" || no === "52" ? "ㄱ: …\nㄴ: …" : "Tulis dengan gaya -다 …"} style="margin-top:8px" value={text} onInput={e => setText(e.currentTarget.value)} />
        <p class="small muted">{max ? `Target ${min}–${max} huruf (spasi ikut dihitung, seperti di 원고지).` : "Jawab singkat 1 kalimat per kurung."} Draf tersimpan otomatis.</p>
        <div class="row"><button class="btn grad" onClick={saveWriting}>💾 Simpan tulisan (+40 XP)</button><button class="btn ghost" onClick={() => setModel(true)}>👀 Lihat contoh/kerangka</button></div>
        {model && <><div class="model ko" style="margin-top:12px">{p.model}</div><p class="small muted">Contoh ini buatan sendiri, bukan kunci resmi. Untuk koreksi detail, minta bantuan tutor atau penutur asli.</p></>}
      </div>
      <div class="card" style="margin-top:14px"><h3>Checklist sebelum submit</h3>
        {CHECKLIST.map(c => <label key={c} class="task"><input type="checkbox" /><span>{c}</span></label>)}</div>
    </>
  );
}

function Latihan() {
  const [run, setRun] = useState<{ rows: () => PracticeRow[]; title: string } | null>(null);
  const counts = (l: number) => practice.filter(p => p[0] === l).length;
  if (run) return <Quiz make={() => shuffle(run.rows()).map(practiceToQ)} title={run.title} backHash="#/topik/latihan" onFinish={r => { addXP(r * 2, run.title); }} />;
  return (
    <>
      <div class="banner info">Mau latihan dengan timer? Coba <a href="#/topik/simulasi">Simulasi TOPIK II</a> (25 mendengar + 25 membaca). Soal latihan ini buatan sendiri dengan gaya TOPIK. Soal listening dibacakan suara browser (pria/wanita dibedakan nadanya). Untuk simulasi asli, kerjakan juga paket soal resmi yang dipublikasikan di topik.go.kr.</div>
      <div class="grid g3">
        <div class="card"><h2>🎲 Mock mini</h2><p class="muted small">10 soal acak dari semua level</p><button class="btn grad" onClick={() => setRun({ rows: () => sample(practice, 10), title: "Mock mini" })}>Mulai</button></div>
        {[1, 2, 3, 4, 5, 6].filter(counts).map(l => (
          <div key={l} class="card"><h2>TOPIK {l}</h2><p class="muted small">{counts(l)} soal</p>
            <button class="btn soft" onClick={() => setRun({ rows: () => practice.filter(p => p[0] === l), title: `Latihan TOPIK ${l}` })}>Kerjakan</button></div>
        ))}
      </div>
    </>
  );
}
