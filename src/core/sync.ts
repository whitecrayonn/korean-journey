// Automatic cross-device sync through Supabase (sign in with an emailed code).
//
// The server keeps one row per user: the whole learner state plus a revision
// number. Each sync pulls that row, merges it with this browser's state
// (three-way, against the snapshot from the last sync), writes the result back
// only if the revision is still the one it read, and stores the merged state
// locally. Nothing is ever overwritten blindly, so studying on two devices at
// once keeps both sets of progress.
import { signal } from "@preact/signals";
import { mergeStates } from "./merge";
import { S, getStorage, mergeState, replaceState, rev, type State, type StorageLike } from "./state";
import { SUPABASE_KEY, SUPABASE_URL } from "./syncConfig";

export const SESSION_KEY = "kj_sync_session";
export const BASE_KEY = "kj_sync_base";

interface Session { access_token: string; refresh_token: string; expires_at: number; email: string; user_id: string }
export type SyncPhase = "off" | "idle" | "syncing" | "ok" | "error";
export interface SyncStatus { phase: SyncPhase; at?: number; msg?: string; email?: string }

interface Deps {
  url: string; key: string;
  fetch: (url: string, init: RequestInit) => Promise<Response>;
  storage: () => StorageLike | null;
  now: () => number;
}
let deps: Deps = {
  url: SUPABASE_URL, key: SUPABASE_KEY,
  fetch: (u, i) => fetch(u, i),
  storage: getStorage,
  now: () => Date.now(),
};
/** Swap transport/storage (tests) or point at another project. */
export function configureSync(d: Partial<Deps>): void { deps = { ...deps, ...d }; refreshStatus(); }

export const syncConfigured = (): boolean => !!(deps.url && deps.key);
export const syncStatus = signal<SyncStatus>({ phase: "off" });

// ---------- small helpers ----------
/** JSON with sorted keys, so states compare equal whatever order the server returns. */
export function stableStringify(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map(stableStringify).join(",")}]`;
  if (x && typeof x === "object") {
    return `{${Object.keys(x).sort().filter(k => (x as Record<string, unknown>)[k] !== undefined)
      .map(k => `${JSON.stringify(k)}:${stableStringify((x as Record<string, unknown>)[k])}`).join(",")}}`;
  }
  return JSON.stringify(x) ?? "null";
}
const read = <T>(k: string): T | null => {
  try { const r = deps.storage()?.getItem(k); return r ? JSON.parse(r) as T : null; } catch { return null; }
};
const write = (k: string, v: unknown): boolean => {
  try { deps.storage()?.setItem(k, JSON.stringify(v)); return true; } catch { deps.storage()?.removeItem(k); return false; }
};

export const getSession = (): Session | null => read<Session>(SESSION_KEY);
function refreshStatus(): void {
  const s = getSession();
  if (!syncConfigured() || !s) syncStatus.value = { phase: "off" };
  else if (syncStatus.value.phase === "off") syncStatus.value = { phase: "idle", email: s.email };
}

/** Forget the last-sync snapshot: the next sync then adds nothing twice (after an import or reset). */
export const forgetBase = (): void => { deps.storage()?.removeItem(BASE_KEY); };

export function signOut(): void {
  const st = deps.storage();
  st?.removeItem(SESSION_KEY);
  st?.removeItem(BASE_KEY);
  syncStatus.value = { phase: "off" };
}

class SyncError extends Error {}

async function call(path: string, init: RequestInit & { token?: string } = {}): Promise<Response> {
  const headers: Record<string, string> = { apikey: deps.key, "Content-Type": "application/json", ...(init.headers as Record<string, string> ?? {}) };
  if (init.token) headers.Authorization = `Bearer ${init.token}`;
  let res: Response;
  try { res = await deps.fetch(`${deps.url.replace(/\/+$/, "")}${path}`, { ...init, headers }); }
  catch { throw new SyncError("Tidak ada koneksi internet"); }
  if (res.status === 540) throw new SyncError("Server sync sedang dijeda. Buka dashboard Supabase lalu tekan Resume project.");
  return res;
}

async function errorText(res: Response): Promise<string> {
  try {
    const j = await res.json() as Record<string, unknown>;
    const m = j.msg ?? j.error_description ?? j.message ?? j.error;
    if (typeof m === "string") return m;
  } catch { /* not JSON */ }
  return `HTTP ${res.status}`;
}

function sessionFrom(j: Record<string, unknown>, email: string): Session {
  const user = (j.user ?? {}) as Record<string, unknown>;
  if (typeof j.access_token !== "string" || typeof j.refresh_token !== "string") throw new SyncError("Respons masuk tidak lengkap");
  return {
    access_token: j.access_token, refresh_token: j.refresh_token,
    expires_at: deps.now() + num(j.expires_in, 3600) * 1000,
    email: typeof user.email === "string" ? user.email : email,
    user_id: typeof user.id === "string" ? user.id : getSession()?.user_id ?? "",
  };
}
const num = (x: unknown, d: number) => (typeof x === "number" && Number.isFinite(x) ? x : d);

// ---------- sign in ----------
export async function requestCode(email: string): Promise<void> {
  const res = await call("/auth/v1/otp", { method: "POST", body: JSON.stringify({ email: email.trim(), create_user: true }) });
  if (!res.ok) throw new SyncError(await errorText(res));
}

export async function verifyCode(email: string, code: string): Promise<void> {
  const res = await call("/auth/v1/verify", { method: "POST", body: JSON.stringify({ type: "email", email: email.trim(), token: code.replace(/\s+/g, "") }) });
  if (!res.ok) throw new SyncError(res.status === 403 || res.status === 400 ? "Kode salah atau sudah kedaluwarsa" : await errorText(res));
  const s = sessionFrom(await res.json() as Record<string, unknown>, email.trim());
  if (!s.user_id) throw new SyncError("Respons masuk tidak lengkap");
  write(SESSION_KEY, s);
  forgetBase(); // first sync on this device: merge without adding anything twice
  syncStatus.value = { phase: "idle", email: s.email };
  await syncNow();
}

async function token(): Promise<Session> {
  const s = getSession();
  if (!s) throw new SyncError("Belum masuk");
  if (s.expires_at - 60_000 > deps.now()) return s;
  const res = await call("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: s.refresh_token }) });
  if (res.status === 400 || res.status === 401) { signOut(); throw new SyncError("Sesi sync habis. Masuk lagi di Pengaturan."); }
  if (!res.ok) throw new SyncError(await errorText(res));
  const next = sessionFrom(await res.json() as Record<string, unknown>, s.email);
  next.user_id ||= s.user_id;
  write(SESSION_KEY, next);
  return next;
}

// ---------- sync ----------
interface Row { state: unknown; rev: number }

async function pull(s: Session): Promise<Row | null> {
  const res = await call(`/rest/v1/progress?select=state,rev&user_id=eq.${encodeURIComponent(s.user_id)}`, { token: s.access_token });
  if (!res.ok) throw new SyncError(await errorText(res));
  const rows = await res.json() as Row[];
  return rows[0] ?? null;
}

/** Write `state` if the server still has `prevRev` (null = no row yet). False on a conflict. */
async function push(s: Session, state: State, prevRev: number | null): Promise<number | null> {
  const body = { state, rev: (prevRev ?? 0) + 1, updated_at: new Date(deps.now()).toISOString() };
  if (prevRev === null) {
    const res = await call("/rest/v1/progress", { method: "POST", token: s.access_token, headers: { Prefer: "return=minimal" }, body: JSON.stringify({ user_id: s.user_id, ...body }) });
    if (res.status === 409) return null;
    if (!res.ok) throw new SyncError(await errorText(res));
    return body.rev;
  }
  const res = await call(`/rest/v1/progress?user_id=eq.${encodeURIComponent(s.user_id)}&rev=eq.${prevRev}`,
    { method: "PATCH", token: s.access_token, headers: { Prefer: "return=representation" }, body: JSON.stringify(body) });
  if (!res.ok) throw new SyncError(await errorText(res));
  const rows = await res.json() as unknown[];
  return rows.length ? body.rev : null;
}

let applying = false;
let running: Promise<boolean> | null = null;
let again = false;

/** Pull, merge, push. Safe to call any time; concurrent calls coalesce. */
export function syncNow(): Promise<boolean> {
  if (!syncConfigured() || !getSession()) return Promise.resolve(false);
  if (running) { again = true; return running; }
  running = (async () => {
    let ok = false;
    do {
      again = false;
      ok = await syncOnce();
    } while (again && ok);
    return ok;
  })().finally(() => { running = null; });
  return running;
}

async function syncOnce(): Promise<boolean> {
  const email = getSession()?.email;
  syncStatus.value = { ...syncStatus.value, phase: "syncing", email };
  try {
    for (let attempt = 0; attempt < 4; attempt++) {
      const s = await token();
      const remote = await pull(s);
      const startJson = stableStringify(S());
      const start = JSON.parse(JSON.stringify(S())) as State;
      const base = read<State>(BASE_KEY);
      const merged = remote ? mergeStates(base, start, remote.state) : mergeState(start);
      const mergedJson = stableStringify(merged);
      const serverHasIt = remote !== null && stableStringify(mergeState(remote.state)) === mergedJson;
      if (!serverHasIt) {
        const r = await push(s, merged, remote?.rev ?? null);
        if (r === null) continue; // another device wrote first: pull again
      }
      // Fold in anything studied while the request was on the way.
      const nowJson = stableStringify(S());
      const finalState = nowJson === startJson ? merged : mergeStates(start, S(), merged);
      if (stableStringify(finalState) !== nowJson) {
        applying = true;
        try { replaceState(finalState); } finally { applying = false; }
      }
      write(BASE_KEY, merged);
      if (nowJson !== startJson) again = true;
      syncStatus.value = { phase: "ok", at: deps.now(), email: getSession()?.email };
      return true;
    }
    throw new SyncError("Server terus berubah, coba lagi sebentar");
  } catch (e) {
    const msg = e instanceof SyncError ? e.message : `Gagal sync: ${(e as Error).message}`;
    syncStatus.value = getSession() ? { phase: "error", msg, at: syncStatus.value.at, email: getSession()?.email } : { phase: "off", msg };
    return false;
  }
}

// ---------- automatic triggers ----------
let timer: ReturnType<typeof setTimeout> | null = null;
function schedule(ms: number): void {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => { timer = null; void syncNow(); }, ms);
}

/** Start automatic sync: on open, a few seconds after each change, on return to the tab, when back online, and every 2 minutes while open. */
export function startAutoSync(): void {
  refreshStatus();
  if (!syncConfigured()) return;
  void syncNow();
  rev.subscribe(() => { if (!applying && getSession()) schedule(4000); });
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (!getSession()) return;
      if (document.visibilityState === "visible") void syncNow();
      else if (timer) { clearTimeout(timer); timer = null; void syncNow(); }
    });
  }
  if (typeof addEventListener !== "undefined") addEventListener("online", () => { if (getSession()) void syncNow(); });
  setInterval(() => {
    if (getSession() && (typeof document === "undefined" || document.visibilityState === "visible")) void syncNow();
  }, 120_000);
}
