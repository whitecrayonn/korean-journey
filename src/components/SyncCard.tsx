import { useState } from "preact/hooks";
import { toast } from "../core/events";
import { requestCode, signOut, syncConfigured, syncNow, syncStatus, verifyCode } from "../core/sync";

const ago = (t?: number) => {
  if (!t) return "";
  const s = Math.round((Date.now() - t) / 1000);
  return s < 60 ? "baru saja" : s < 3600 ? `${Math.round(s / 60)} menit lalu` : new Date(t).toLocaleString("id-ID");
};

/** Sign in with an emailed code; once signed in, progress syncs by itself. */
export function SyncSignIn({ onDone }: { onDone?: () => void }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const send = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr("Isi alamat email yang benar");
    setBusy(true); setErr("");
    try { await requestCode(email); setSent(true); }
    catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };
  const verify = async () => {
    setBusy(true); setErr("");
    try { await verifyCode(email, code); toast("Sync aktif ✓"); onDone?.(); }
    catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <>
      {!sent ? (
        <>
          <label class="lbl" for="syEmail">Email</label>
          <input type="email" id="syEmail" autocomplete="email" placeholder="kamu@email.com" value={email} onInput={e => setEmail(e.currentTarget.value)} />
          <button class="btn grad sm" style="margin-top:10px" disabled={busy} onClick={send}>{busy ? "Mengirim…" : "Kirim kode masuk"}</button>
        </>
      ) : (
        <>
          <p class="small muted">Kode sudah dikirim ke <b>{email.trim()}</b>. Cek inbox (atau folder spam), lalu ketik kodenya di sini.</p>
          <label class="lbl" for="syCode">Kode dari email</label>
          <input type="text" id="syCode" inputMode="numeric" autocomplete="one-time-code" maxLength={12} value={code} onInput={e => setCode(e.currentTarget.value)} />
          <div class="row" style="margin-top:10px">
            <button class="btn grad sm" disabled={busy || code.trim().length < 6} onClick={verify}>{busy ? "Memeriksa…" : "Masuk"}</button>
            <button class="btn ghost sm" disabled={busy} onClick={() => { setSent(false); setCode(""); }}>Ganti email</button>
          </div>
        </>
      )}
      {err && <p class="small" style="color:var(--bad,#e5484d);margin-bottom:0">{err}</p>}
    </>
  );
}

export function SyncCard() {
  if (!syncConfigured()) return null;
  const st = syncStatus.value;
  return (
    <div class="card"><h2>🔄 Sinkronisasi</h2>
      {st.phase === "off" ? (
        <>
          <p class="small muted">Masuk dengan email yang sama di laptop dan HP. Setelah itu progres, profil, dan kartu ikut sama di semua perangkat secara otomatis.</p>
          {st.msg && <p class="small">{st.msg}</p>}
          <SyncSignIn />
        </>
      ) : (
        <>
          <p class="small">Masuk sebagai <b>{st.email}</b></p>
          <p class="small muted">
            {st.phase === "syncing" ? "Menyinkronkan…"
              : st.phase === "error" ? `⚠️ ${st.msg}`
              : st.at ? `Terakhir sync ${ago(st.at)}` : "Siap sync"}
          </p>
          <p class="small muted">Sync berjalan sendiri saat aplikasi dibuka, beberapa detik setelah kamu belajar, dan saat kamu kembali ke tab ini.</p>
          <div class="row">
            <button class="btn soft sm" disabled={st.phase === "syncing"} onClick={() => void syncNow()}>Sync sekarang</button>
            <button class="btn ghost sm" onClick={() => { signOut(); toast("Keluar dari sync. Progres di perangkat ini tetap ada."); }}>Keluar</button>
          </div>
        </>
      )}
    </div>
  );
}
