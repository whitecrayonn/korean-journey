import { agency as A, stages } from "../data/roadmap";
import { decksOfLevel } from "../core/content";
import { isUnlocked } from "../core/progress";
import { S, useRev } from "../core/state";
import { SpeakBtn, Tabs, TopBar } from "../ui/bits";
import type { ViewProps } from "../app";

const TABS: [string, string][] = [["realita", "Realita"], ["wawancara", "Wawancara"], ["jasoseo", "자기소개서"], ["email", "Email bisnis"], ["visa", "Visa & lowongan"], ["kosakata", "Kosakata"]];
const isUrl = (s: string) => /^https?:\/\//.test(s);

export function Agency({ params }: ViewProps) {
  useRev();
  const tab = TABS.some(t => t[0] === params[0]) ? params[0] : "realita";
  const s = S(), agencyStage = stages.find(x => x.level === 7);
  return (
    <>
      <TopBar title="🎤 Agency Track" sub="Persiapan kerja sebagai staf di agensi entertainment Korea" />
      {!isUnlocked(7) && <div class="banner">🔒 Disarankan setelah TOPIK 3. Kamu tetap boleh mengintip materinya sekarang.</div>}
      <Tabs items={TABS} active={tab} base="#/agency" />
      {tab === "realita" && <>
        <div class="card stack">{A.reality.map(x => <p key={x} style="margin:0">• {x}</p>)}</div>
        <div class="card" style="margin-top:14px"><h3>Misi Agency</h3><p class="small muted">Centang di Peta Perjalanan › Agency Track.</p>
          {agencyStage?.tasks.map(t => <div key={t[0]} class="small">{s.tasks[t[0]] ? "✅" : "⬜"} {t[1]}</div>)}</div>
      </>}
      {tab === "wawancara" && <>
        <div class="banner info">Latihan: baca pertanyaan, dengarkan, jawab keras-keras (rekam di HP), lalu bandingkan dengan contoh/tips.</div>
        {A.interview.map((q, i) => (
          <details key={q[0]} class="acc"><summary><span class="ko">{i + 1}. {q[0]}</span></summary>
            <div class="row" style="margin-top:8px"><SpeakBtn text={q[0]} /><span class="muted">{q[1]}</span></div>
            <div class="explain ko">{q[2]} {/[가-힣]{4}/.test(q[2]) && <SpeakBtn text={q[2]} />}</div></details>
        ))}
      </>}
      {tab === "jasoseo" && <>
        <div class="banner info">자기소개서 biasanya 4 bagian, masing-masing 500–1.000 huruf. Ganti ○○ dengan pengalamanmu sendiri.</div>
        <div class="grid g2">{A.jasoseo.map(j => <div key={j[0]} class="card"><h3 class="ko">{j[0]}</h3><div class="small muted">{j[1]}</div><p class="ko" style="margin-bottom:0">{j[2]}</p></div>)}</div>
      </>}
      {tab === "email" && (
        <div class="card"><h3>Contoh email bisnis</h3><div class="model ko">{A.emailSample}</div>
          <p class="small muted">Pola wajib: salam & identitas → 다름이 아니라 (maksud) → permintaan → terima kasih → 드림.</p><a class="btn soft sm" href="#/vocab/deck/ag-business">Dek bahasa bisnis</a></div>
      )}
      {tab === "visa" && (
        <div class="grid g2">
          <div class="card"><h3>Jalur visa</h3>{A.visa.map(v => <p key={v[0]}><b>{v[0]}</b><br /><span class="small">{v[1]}</span></p>)}
            <p class="small muted">Aturan visa & gaji minimum berubah tiap tahun — cek Korea Visa Portal/HiKorea sebelum melamar.</p></div>
          <div class="card"><h3>Tempat cari lowongan</h3>{A.jobSites.map(j => (
            <p key={j[0]} style="margin:6px 0">• {isUrl(j[1]) ? <a href={j[1]} target="_blank" rel="noopener noreferrer">{j[0]}</a> : <><b>{j[0]}</b> <span class="small muted">{j[1]}</span></>}</p>
          ))}</div>
        </div>
      )}
      {tab === "kosakata" && (
        <div class="grid g3">{decksOfLevel(7).map(d => (
          <a key={d.id} class="card deck" href={`#/vocab/deck/${d.id}`} style="text-decoration:none;color:inherit"><div class="d-ico" aria-hidden="true">{d.icon}</div><h3>{d.title}</h3><div class="small muted">{d.words.length} kata</div></a>
        ))}</div>
      )}
    </>
  );
}
