import { useEffect, useState } from "preact/hooks";
import { levelInfo } from "../data/grammar";
import { dueCards, isDue, isLearned, isMastered, ivlLabel, newCards, rateCard } from "../core/cards";
import { allWords, customDeck, deckById, decksOfLevel, type Deck, type Word } from "../core/content";
import { addXP, dayStat } from "../core/gamify";
import { isUnlocked, recommendDeck } from "../core/progress";
import { genVocabQuiz, type VocabMode } from "../core/quizgen";
import { S, commit, useRev } from "../core/state";
import { speak } from "../core/tts";
import { shuffle } from "../core/util";
import { toast, confetti } from "../core/events";
import type { Rating } from "../core/srs";
import { Quiz } from "../components/Quiz";
import { Bar, SpeakBtn, TopBar, go } from "../ui/bits";
import { closeModal, openModal } from "../ui/overlay";
import type { ViewProps } from "../app";

export function Vocab({ params }: ViewProps) {
  if (params[0] === "deck") return <DeckView key={params.join("/")} id={params[1] ?? ""} start={params[2]} />;
  if (params[0] === "study") return <Study deckId={params[1] ?? "all"} />;
  return <VocabHome />;
}

function DeckCard({ d }: { d: Deck }) {
  const learned = d.words.filter(w => isLearned(w.cid)).length, due = d.words.filter(w => isDue(w.cid)).length;
  const pct = d.words.length ? Math.round((learned / d.words.length) * 100) : 0;
  return (
    <button type="button" class="card deck" onClick={() => go(`#/vocab/deck/${d.id}`)}>
      <div class="row between"><span class="d-ico" aria-hidden="true">{d.icon}</span>
        {due ? <span class="chip" style="background:var(--primary);color:#fff">{due} review</span> : pct === 100 ? <span class="chip ok">✓</span> : null}</div>
      <h3 style="margin-top:8px">{d.title}</h3><div class="small muted">{learned}/{d.words.length} kata</div>
      <Bar pct={pct} style="margin-top:8px" />
    </button>
  );
}

/** "korea,arti" or "korea<TAB>arti" or "korea|arti", one per line. Returns number added. */
export function importWords(text: string): number {
  const s = S();
  let n = 0;
  for (const line of text.split("\n")) {
    const parts = line.split(/\t|,|\|/);
    if (parts.length < 2) continue;
    const ko = parts[0].trim(), id = parts.slice(1).join(", ").trim();
    if (ko && id && !s.custom.some(w => w.ko === ko)) { s.custom.push({ ko, id, ex: "" }); n++; }
  }
  commit();
  return n;
}

function ImportDialog() {
  const [text, setText] = useState("");
  return (
    <>
      <h2>Impor kosakata</h2>
      <p class="muted small">Satu kata per baris: <code>korea,arti</code> atau <code>korea[TAB]arti</code> (bisa copy dari Google Sheets/Excel).</p>
      <textarea class="ko" aria-label="Daftar kata" placeholder={"설레다,berdebar\n무대,panggung"} style="min-height:180px" value={text} onInput={e => setText(e.currentTarget.value)} />
      <div class="row" style="margin-top:10px">
        <button class="btn grad" onClick={() => { const n = importWords(text); closeModal(); toast(`${n} kata diimpor`); }}>Impor</button>
        <button class="btn ghost" onClick={closeModal}>Batal</button>
      </div>
    </>
  );
}

function VocabHome() {
  useRev();
  const s = S();
  const [ko, setKo] = useState(""), [id, setId] = useState(""), [ex, setEx] = useState("");
  const due = dueCards().length;
  const add = () => {
    const k = ko.trim(), m = id.trim();
    if (!k || !m) return toast("Isi kata Korea & artinya dulu");
    if (s.custom.some(w => w.ko === k)) return toast("Kata itu sudah ada");
    s.custom.push({ ko: k, id: m, ex: ex.trim() });
    commit(); addXP(2, "Kata baru ditambahkan");
    setKo(""); setId(""); setEx("");
  };
  return (
    <>
      <TopBar title="📚 Kosakata" sub={`${allWords().length} kata inti + kosakata buatanmu · flashcard pintar (spaced repetition)`}>
        <a class="btn grad" href="#/vocab/study/all">🔁 Review {due ? `(${due})` : ""}</a>
      </TopBar>
      <div class="banner info">💡 <b>Cara kerja:</b> kartu yang kamu jawab "Mudah" muncul lagi beberapa hari kemudian, yang "Lagi" muncul lagi dalam 1 menit. Review sedikit tiap hari jauh lebih efektif daripada menghafal banyak sekaligus.</div>
      {[1, 2, 3, 4, 5, 6, 7].map(l => (
        <section key={l}>
          <h3 class="section-title">{l === 7 ? "🎤 Agency Track" : `TOPIK ${l}`} <span class="chip">{isUnlocked(l) ? "" : "🔒 "}{levelInfo[l].name}</span></h3>
          <div class="grid g4">{decksOfLevel(l).map(d => <DeckCard key={d.id} d={d} />)}</div>
        </section>
      ))}
      <h3 class="section-title">⭐ Kosakata Saya</h3>
      <div class="grid g2">
        {s.custom.length ? <DeckCard d={customDeck()} /> : <div class="card muted">Belum ada. Tambahkan kata dari drama, lagu, atau konten idol yang kamu tonton!</div>}
        <div class="card"><h3>➕ Tambah kata</h3>
          <div class="grid g2">
            <input type="text" class="ko" aria-label="Kata Korea" placeholder="Korea (mis. 설레다)" value={ko} onInput={e => setKo(e.currentTarget.value)} />
            <input type="text" aria-label="Arti" placeholder="Arti (mis. berdebar)" value={id} onInput={e => setId(e.currentTarget.value)} />
          </div>
          <input type="text" class="ko" aria-label="Contoh kalimat" placeholder="Contoh kalimat (opsional)" style="margin-top:8px" value={ex} onInput={e => setEx(e.currentTarget.value)} />
          <div class="row" style="margin-top:10px"><button class="btn grad" onClick={add}>Tambah</button><button class="btn ghost sm" onClick={() => openModal(<ImportDialog />)}>Impor banyak (CSV)</button></div>
        </div>
      </div>
    </>
  );
}

function DeckView({ id, start }: { id: string; start?: string }) {
  useRev();
  const [quiz, setQuiz] = useState<VocabMode | null>(start === "kuis" ? "mix" : null);
  const d = deckById(id);
  if (!d) return <div class="card"><p>Dek tidak ditemukan.</p><a class="btn" href="#/vocab">Semua dek</a></div>;
  if (quiz) return <Quiz key={quiz} make={() => genVocabQuiz(d.words, 12, quiz)} title={d.title} backHash={`#/vocab/deck/${d.id}`} />;
  const remove = (ko: string) => { const s = S(); s.custom = s.custom.filter(w => w.ko !== ko); delete s.cards[`custom:${ko}`]; commit(); };
  return (
    <>
      <div class="topbar"><div><a href="#/vocab" class="small">← Semua dek</a><h1>{d.icon} {d.title}</h1>
        <div class="sub">{d.words.length} kata · {d.words.filter(w => isLearned(w.cid)).length} sudah dipelajari</div></div></div>
      <div class="grid g4" style="margin-bottom:16px">
        <a class="btn grad lg" href={`#/vocab/study/${d.id}`}>🃏 Flashcard</a>
        <button class="btn soft lg" onClick={() => setQuiz("mix")}>🎯 Kuis</button>
        <button class="btn soft lg" onClick={() => setQuiz("listen")}>🎧 Listening</button>
        <a class="btn soft lg" href={`#/games/match/${d.id}`}>🎴 Match</a>
      </div>
      <div class="word-list">
        {d.words.map(w => (
          <div key={w.cid} class="word">
            <div><b class="ko">{w.ko}</b><div class="small muted">{w.id}</div>{w.ex && <div class="small ko">{w.ex}</div>}</div>
            <div class="row" style="gap:4px;flex-wrap:nowrap">
              {isMastered(w.cid) ? <span title="Dikuasai">🌟</span> : isLearned(w.cid) ? <span title="Dipelajari">✅</span> : null}
              <SpeakBtn text={w.ko} />
              {d.id === "custom" && <button class="icon-btn" title="Hapus" aria-label={`Hapus ${w.ko}`} onClick={() => remove(w.ko)}>🗑️</button>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Flashcard session: due cards first, then new cards (Kilat 7/day, Serius 15/day). */
function buildQueue(deckId: string): Word[] {
  const did = deckId === "all" ? null : deckId;
  const serius = S().settings.mode === "serius";
  const due = shuffle(dueCards(did)).slice(0, serius ? 80 : 30);
  const newN = Math.max(0, (serius ? 15 : 7) - (did ? 0 : dayStat().newCards));
  const fresh = did ? newCards(did, serius ? 15 : 8) : newCards(recommendDeck(), newN);
  return due.concat(fresh);
}

function Study({ deckId }: { deckId: string }) {
  const did = deckId === "all" ? null : deckId;
  const [queue, setQueue] = useState(() => buildQueue(deckId));
  const [done, setDone] = useState(0);
  const [shown, setShown] = useState(false);
  const title = did ? deckById(did)?.title ?? "" : "Review harian";
  const w = queue[0];

  useEffect(() => { if (w) speak(w.ko); }, [w?.cid, done]);
  useEffect(() => { if (!w && done) confetti(); }, [!w]);

  const rate = (r: Rating) => {
    if (!w) return;
    const again = rateCard(w.cid, r);
    const rest = queue.slice(1);
    if (again) rest.splice(Math.min(rest.length, 3), 0, w);
    setQueue(rest); setDone(n => n + 1); setShown(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement as HTMLElement)?.tagName ?? "")) return;
      if (e.code === "Space") { e.preventDefault(); setShown(true); }
      if (shown && ["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code)) rate((+e.code.slice(-1) - 1) as Rating);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  if (!w) {
    return (
      <div class="card flash-wrap" style="text-align:center"><div style="font-size:60px" aria-hidden="true">🎉</div><h2>Sesi selesai!</h2>
        <p class="muted">{done ? `${done} kartu dilatih.` : "Tidak ada kartu yang jatuh tempo sekarang."} Kartu berikutnya akan muncul sesuai jadwal.</p>
        <div class="row" style="justify-content:center"><a class="btn grad" href="#/vocab">Pilih dek lain</a><a class="btn ghost" href="#/home">Dashboard</a></div></div>
    );
  }
  const isNew = !S().cards[w.cid];
  const hidden = shown ? undefined : "visibility:hidden";
  return (
    <div class="flash-wrap">
      <div class="row between small muted" style="margin-bottom:8px"><a href={did ? `#/vocab/deck/${did}` : "#/vocab"}>← {title}</a><span>Sisa {queue.length} · selesai {done}</span></div>
      <button type="button" class="card flash" style="width:100%;font:inherit;color:inherit" aria-label="Tampilkan arti" onClick={() => setShown(true)}>
        {isNew && <span class="chip" style="position:absolute;top:12px;left:12px;background:var(--primary-2);color:#fff">BARU</span>}
        <div class="front ko">{w.ko}</div>
        <div class="back" style={hidden} aria-hidden={!shown}>{w.id}</div>
        {w.ex && <div class="small ko" style={`margin-top:6px;${hidden ?? ""}`}>{w.ex}</div>}
        <div class="hint">Ketuk kartu / tekan <span class="kbd">Spasi</span> untuk lihat arti</div>
      </button>
      <div class="row" style="justify-content:center;margin-top:10px"><SpeakBtn text={w.ko} /></div>
      <div class="rate" style={hidden}>
        {([[0, "bad", "Lagi"], [1, "warn", "Sulit"], [2, "good", "Bagus"], [3, "", "Mudah"]] as [Rating, string, string][]).map(([r, cls, label]) => (
          <button key={r} class={`btn ${cls}`} disabled={!shown} onClick={() => rate(r)}>{label}<small>{ivlLabel(w.cid, r)}</small></button>
        ))}
      </div>
      <p class="small muted" style="text-align:center">Shortcut: <span class="kbd">1</span> <span class="kbd">2</span> <span class="kbd">3</span> <span class="kbd">4</span></p>
    </div>
  );
}
