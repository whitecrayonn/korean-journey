import { useState } from "preact/hooks";
import { today } from "../core/date";
import { toast } from "../core/events";
import { S, commit, exportState, importState, resetAll, useRev, type Settings } from "../core/state";
import { forgetBase, signOut, syncNow } from "../core/sync";
import { SyncCard } from "../components/SyncCard";
import { koVoices, setVoice, speak } from "../core/tts";
import { TopBar, go } from "../ui/bits";
import { closeModal, openModal } from "../ui/overlay";

function ResetConfirm() {
  return (
    <>
      <h2>Reset semua progres?</h2>
      <p class="muted">XP, kartu, grammar, badge, dan tulisan akan dihapus permanen dari browser ini. Ekspor backup dulu kalau ragu. Kalau sync aktif, perangkat ini juga keluar dari sync, jadi progres di perangkat lain tidak ikut terhapus.</p>
      <div class="row">
        <button class="btn bad" onClick={() => { signOut(); resetAll(); closeModal(); go("#/home"); }}>Ya, hapus semua</button>
        <button class="btn ghost" onClick={closeModal}>Batal</button>
      </div>
    </>
  );
}

export function SettingsView() {
  useRev();
  const s = S().settings, voices = koVoices();
  const [form, setForm] = useState<Pick<Settings, "name" | "mode" | "targetLevel" | "targetDate" | "theme" | "unlockAll">>(
    { name: s.name, mode: s.mode, targetLevel: +s.targetLevel, targetDate: s.targetDate, theme: s.theme, unlockAll: s.unlockAll });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm(f => ({ ...f, [k]: v }));

  const saveForm = () => { Object.assign(S().settings, { ...form, name: form.name.trim() }); commit(); toast("Tersimpan ✓"); };
  const exportBackup = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([exportState()], { type: "application/json" }));
    a.download = `korean-journey-backup-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const importBackup = (file: File | undefined) => {
    if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      try { importState(String(rd.result)); forgetBase(); void syncNow(); toast("Backup dipulihkan ✓"); go("#/settings"); }
      catch (err) { toast(`Gagal: ${(err as Error).message}`); }
    };
    rd.readAsText(file);
  };

  return (
    <>
      <TopBar title="⚙️ Pengaturan" />
      <div class="grid g2">
        <div class="card"><h2>Profil & target</h2>
          <label class="lbl" for="sName">Nama panggilan</label>
          <input type="text" id="sName" value={form.name} onInput={e => set("name", e.currentTarget.value)} />
          <label class="lbl" for="sMode">Mode belajar</label>
          <select id="sMode" value={form.mode} onChange={e => set("mode", e.currentTarget.value as Settings["mode"])}>
            <option value="kilat">⚡ Kilat — ±15–20 menit/hari</option><option value="serius">🔥 Serius — 1–2 jam/hari</option>
          </select>
          <label class="lbl" for="sLvl">Target level TOPIK</label>
          <select id="sLvl" value={String(form.targetLevel)} onChange={e => set("targetLevel", +e.currentTarget.value)}>
            {[2, 3, 4, 5, 6].map(l => <option key={l} value={String(l)}>TOPIK {l}{l === 4 ? " (minimum melamar)" : l >= 5 ? " (kompetitif di agensi)" : ""}</option>)}
          </select>
          <label class="lbl" for="sDate">Tanggal target ujian</label>
          <input type="date" id="sDate" value={form.targetDate} onInput={e => set("targetDate", e.currentTarget.value)} />
          <label class="lbl" for="sTheme">Tema</label>
          <select id="sTheme" value={form.theme} onChange={e => set("theme", e.currentTarget.value as Settings["theme"])}>
            <option value="auto">Ikuti sistem</option><option value="light">Terang</option><option value="dark">Gelap</option>
          </select>
          <label class="task" style="margin-top:12px"><input type="checkbox" checked={form.unlockAll} onChange={e => set("unlockAll", e.currentTarget.checked)} /><span>Buka semua level (kalau kamu sudah pernah belajar sebelumnya)</span></label>
          <button class="btn grad" style="margin-top:12px" onClick={saveForm}>Simpan</button>
        </div>
        <div class="card"><h2>🔊 Suara</h2>
          {voices.length
            ? <><label class="lbl" for="sVoice">Suara Korea</label>
                <select id="sVoice" value={s.voice || voices[0].name} onChange={e => setVoice(e.currentTarget.value)}>{voices.map(v => <option key={v.name}>{v.name}</option>)}</select></>
            : <div class="banner">Suara Korea belum terdeteksi di perangkat ini.<br />• <b>Windows:</b> Settings › Time & Language › Language › Add Korean (centang Speech).<br />• <b>Android:</b> Settings › Text-to-speech › Google › install Korean.<br />• <b>iPhone:</b> Settings › Accessibility › Spoken Content › Voices › Korean.<br />Lalu muat ulang halaman. Chrome & Edge biasanya sudah punya suara Korea online.</div>}
          <label class="lbl" for="sRate">Kecepatan: {s.rate}×</label>
          <input type="range" id="sRate" min="0.5" max="1.3" step="0.05" value={s.rate} style="width:100%" onInput={e => { S().settings.rate = +e.currentTarget.value; commit(); }} />
          <button class="btn soft" style="margin-top:10px" onClick={() => speak("안녕하세요! 한국어 공부, 오늘도 파이팅!")}>▶︎ Tes suara</button>
          <h2 style="margin-top:22px">💾 Data & backup</h2>
          <p class="small muted">Progres disimpan di browser ini. Nyalakan sync di bawah supaya otomatis sama di laptop dan HP, atau pindahkan manual: ekspor di perangkat lama, impor di perangkat baru.</p>
          <div class="row">
            <button class="btn grad sm" onClick={exportBackup}>⬇️ Ekspor backup</button>
            <label class="btn soft sm" style="cursor:pointer">⬆️ Impor backup<input type="file" accept=".json,application/json" hidden onChange={e => importBackup(e.currentTarget.files?.[0])} /></label>
            <button class="btn bad sm" onClick={() => openModal(<ResetConfirm />)}>Reset semua</button>
          </div>
        </div>
        <SyncCard />
      </div>
    </>
  );
}
