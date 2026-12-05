// Modal body: full explanation of one grammar pattern.
import type { Grammar } from "../core/content";
import type { GrammarDetail } from "../data/types";
import { Ex, SpeakBtn } from "../ui/bits";
import { closeModal } from "../ui/overlay";

export function GrammarDetailView({ g, d }: { g: Grammar; d: GrammarDetail }) {
  return (
    <div class="gdetail">
      <div class="row between"><h2 class="ko" style="margin:0">{g.pat}</h2><span class="chip">TOPIK {g.level}</span></div>
      <p class="muted" style="margin-top:4px">{g.mean}</p>

      <h3>🔧 Cara membentuk</h3>
      <ul class="form-list">{d.form.map(f => <li key={f} class="ko">{f}</li>)}</ul>

      <h3>💬 Contoh</h3>
      <div class="stack">
        {d.examples.map(([ko, id]) => (
          <div key={ko} class="word"><div><div class="ko"><Ex ex={ko} /></div><div class="small muted">{id}</div></div><SpeakBtn text={ko} /></div>
        ))}
      </div>

      {d.compare.length > 0 && <>
        <h3>⚖️ Bandingkan</h3>
        {d.compare.map(([p, diff]) => <p key={p} class="small" style="margin:6px 0"><b class="ko">{p}</b> — {diff}</p>)}
      </>}

      {d.mistakes.length > 0 && <>
        <h3>⚠️ Kesalahan umum</h3>
        {d.mistakes.map(([wrong, right, why]) => (
          <div key={wrong} class="mistake">
            <div class="ko"><span class="bad-mark" aria-label="salah">✗</span> <s>{wrong}</s></div>
            <div class="ko"><span class="good-mark" aria-label="benar">✓</span> {right} <SpeakBtn text={right} /></div>
            <div class="small muted">{why}</div>
          </div>
        ))}
      </>}

      <h3>📝 Di TOPIK</h3>
      <p class="small" style="margin:6px 0">{d.topik}</p>

      <button class="btn ghost block" style="margin-top:14px" onClick={closeModal}>Tutup</button>
    </div>
  );
}
