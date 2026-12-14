import { beforeEach, describe, expect, it } from "vitest";
import { MemStore } from "./memstore";
import { S, commit, getStorage, loadFrom } from "../src/core/state";
import { addXP } from "../src/core/gamify";
import { BASE_KEY, SESSION_KEY, configureSync, signOut, syncNow, syncStatus, verifyCode, requestCode, stableStringify } from "../src/core/sync";

/** A tiny stand-in for the Supabase auth + REST endpoints the app uses. */
class FakeSupabase {
  row: { state: unknown; rev: number } | null = null;
  writes = 0;
  sent: string[] = [];
  /** Run once before the next PATCH lands, to simulate another device writing first. */
  beforePatch: (() => void) | null = null;
  fetch = async (url: string, init: RequestInit): Promise<Response> => {
    const u = new URL(url), body = init.body ? JSON.parse(String(init.body)) : null;
    const json = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
    const auth = (init.headers as Record<string, string>).Authorization;
    if (u.pathname === "/auth/v1/otp") { this.sent.push(body.email); return json(200, {}); }
    if (u.pathname === "/auth/v1/verify") {
      if (body.token !== "12345678") return json(403, { msg: "Token has expired or is invalid" });
      return json(200, { access_token: "at", refresh_token: "rt", expires_in: 3600, user: { id: "u1", email: body.email } });
    }
    if (u.pathname === "/auth/v1/token") return json(200, { access_token: "at2", refresh_token: "rt2", expires_in: 3600, user: { id: "u1", email: "a@b.co" } });
    if (u.pathname === "/rest/v1/progress") {
      if (!auth) return json(401, { message: "no auth" });
      if (init.method === "POST") {
        if (this.row) return json(409, { message: "duplicate key" });
        this.row = { state: JSON.parse(JSON.stringify(body.state)), rev: body.rev }; this.writes++;
        return new Response(null, { status: 201 });
      }
      if (init.method === "PATCH") {
        this.beforePatch?.(); this.beforePatch = null;
        const want = Number(u.searchParams.get("rev")!.replace("eq.", ""));
        if (!this.row || this.row.rev !== want) return json(200, []);
        this.row = { state: JSON.parse(JSON.stringify(body.state)), rev: body.rev }; this.writes++;
        return json(200, [this.row]);
      }
      return json(200, this.row ? [this.row] : []);
    }
    return json(404, {});
  };
}

let server: FakeSupabase, laptop: MemStore, phone: MemStore;
const use = (store: MemStore) => loadFrom(store);

beforeEach(() => {
  server = new FakeSupabase();
  laptop = new MemStore(); phone = new MemStore();
  configureSync({ url: "https://x.supabase.co", key: "sb_publishable_test", fetch: server.fetch, storage: getStorage, now: () => Date.now() });
});

async function signIn(store: MemStore) {
  use(store);
  await requestCode("a@b.co");
  await verifyCode("a@b.co", "12345678");
}

describe("sync", () => {
  it("signs in with an emailed code and uploads this device's progress", async () => {
    use(laptop);
    S().settings.name = "WP"; S().settings.onboarded = true; commit();
    addXP(40);
    await signIn(laptop);
    expect(server.sent).toEqual(["a@b.co"]);
    expect(laptop.getItem(SESSION_KEY)).toContain("rt");
    expect((server.row!.state as { xp: number }).xp).toBe(40);
    expect(syncStatus.value.phase).toBe("ok");
  });

  it("rejects a wrong code without signing in", async () => {
    use(laptop);
    await expect(verifyCode("a@b.co", "000000")).rejects.toThrow("Kode salah");
    expect(laptop.getItem(SESSION_KEY)).toBeNull();
  });

  it("brings the laptop profile to a phone that already made its own", async () => {
    use(laptop);
    S().settings = { ...S().settings, name: "WP", onboarded: true, targetLevel: 6 }; commit();
    addXP(300);
    S().cards["l1-greet:안녕하세요"] = { ivl: 6, ease: 2.5, reps: 3, lapses: 0, due: 9e12 }; commit();
    await signIn(laptop);

    use(phone);
    S().settings = { ...S().settings, name: "temp", onboarded: true }; commit();
    await signIn(phone);
    expect(S().settings.name).toBe("WP");
    expect(S().settings.targetLevel).toBe(6);
    expect(S().xp).toBe(300);
    expect(S().cards["l1-greet:안녕하세요"].reps).toBe(3);
  });

  it("adds up progress made on both devices between syncs", async () => {
    use(laptop); addXP(100); await signIn(laptop);
    use(phone); await signIn(phone);
    expect(S().xp).toBe(100);

    use(laptop); addXP(30); await syncNow();
    use(phone); addXP(20); await syncNow();
    expect(S().xp).toBe(150);
    use(laptop); await syncNow();
    expect(S().xp).toBe(150);
    expect((server.row!.state as { xp: number }).xp).toBe(150);
  });

  it("re-merges when another device writes during the sync", async () => {
    use(laptop); addXP(100); await signIn(laptop);
    use(phone); await signIn(phone);
    addXP(10);
    server.beforePatch = () => {
      const st = server.row!.state as { xp: number; xpLog: Record<string, number> };
      const k = Object.keys(st.xpLog)[0];
      server.row = { state: { ...st, xp: st.xp + 5, xpLog: { ...st.xpLog, [k]: st.xpLog[k] + 5 } }, rev: server.row!.rev + 1 };
    };
    await syncNow();
    expect(S().xp).toBe(115);
    expect((server.row!.state as { xp: number }).xp).toBe(115);
  });

  it("does not write again when nothing changed", async () => {
    use(laptop); addXP(10); await signIn(laptop);
    const writes = server.writes;
    await syncNow(); await syncNow();
    expect(server.writes).toBe(writes);
  });

  it("is stable whatever key order the server returns", () => {
    expect(stableStringify({ b: 1, a: { d: 2, c: [3, { f: 1, e: 0 }] } })).toBe(stableStringify({ a: { c: [3, { e: 0, f: 1 }], d: 2 }, b: 1 }));
  });

  it("signing out keeps local progress and stops syncing", async () => {
    use(laptop); addXP(10); await signIn(laptop);
    signOut();
    expect(laptop.getItem(SESSION_KEY)).toBeNull();
    expect(laptop.getItem(BASE_KEY)).toBeNull();
    expect(S().xp).toBe(10);
    expect(await syncNow()).toBe(false);
  });

  it("reports being offline without losing anything", async () => {
    use(laptop); addXP(10); await signIn(laptop);
    configureSync({ fetch: async () => { throw new TypeError("Failed to fetch"); } });
    addXP(5);
    expect(await syncNow()).toBe(false);
    expect(syncStatus.value).toMatchObject({ phase: "error", msg: "Tidak ada koneksi internet" });
    expect(S().xp).toBe(15);
  });
});
