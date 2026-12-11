// Progress IDs are built from content text. Any edit to an existing grammar
// pattern, word, task or badge id silently wipes learner progress — these
// tests freeze every v1 ID.
import { describe, expect, it } from "vitest";
import fixture from "./fixtures/ids-v1.json";
import { allGrammar, allWords } from "../src/core/content";
import { CARD_ID_MIGRATIONS, resolveCardId } from "../src/core/state";
import { badges, stages } from "../src/data/roadmap";
import { practice } from "../src/data/topik";
import { vocabDecks } from "../src/data/vocab";

describe("v1 progress IDs are preserved", () => {
  it("keeps all 302 grammar IDs (level:pattern)", () => {
    const ids = new Set(allGrammar().map(g => g.id));
    const missing = fixture.grammar.filter(id => !ids.has(id));
    expect(missing).toEqual([]);
    expect(fixture.grammar.length).toBe(302);
  });
  it("keeps all 1,225 card IDs (directly or via CARD_ID_MIGRATIONS)", () => {
    const ids = new Set(allWords().map(w => w.cid));
    expect(fixture.cards.filter(id => !ids.has(resolveCardId(id)))).toEqual([]);
    expect(fixture.cards.length).toBe(1225);
  });
  it("keeps CARD_ID_MIGRATIONS valid, flat, and retired from live decks", () => {
    const ids = new Set(allWords().map(w => w.cid));
    for (const [oldId, newId] of Object.entries(CARD_ID_MIGRATIONS)) {
      expect(oldId, "no self-migration").not.toBe(newId);
      expect(ids.has(newId), `target must exist: ${oldId} -> ${newId}`).toBe(true);
      expect(ids.has(oldId), `retired source must not remain in vocab: ${oldId}`).toBe(false);
      expect(Object.prototype.hasOwnProperty.call(CARD_ID_MIGRATIONS, newId), `no multi-hop chain: ${newId}`).toBe(false);
    }
  });
  it("keeps skill task and badge IDs", () => {
    const tasks = new Set(stages.flatMap(s => s.tasks.map(t => t[0])));
    expect(fixture.tasks.filter(id => !tasks.has(id))).toEqual([]);
    const b = new Set(badges.map(x => x[0]));
    expect(fixture.badges.filter(id => !b.has(id))).toEqual([]);
  });
  it("never shrinks the practice bank", () => {
    expect(practice.length).toBeGreaterThanOrEqual(fixture.practice);
  });
});

describe("content integrity", () => {
  it("has unique deck ids and no duplicate card IDs", () => {
    const deckIds = vocabDecks.map(d => d.id);
    expect(new Set(deckIds).size).toBe(deckIds.length);
    const cids = allWords().map(w => w.cid);
    expect(cids.length - new Set(cids).size).toBe(0);
  });
  it("has no duplicate grammar IDs and every example marks its grammar with {}", () => {
    const g = allGrammar();
    expect(new Set(g.map(x => x.id)).size).toBe(g.length);
    expect(g.filter(x => !/\{.+?\}/.test(x.ex)).map(x => x.id)).toEqual([]);
  });
  it("has every word with a meaning", () => {
    expect(allWords().filter(w => !w.id || !w.ko).map(w => w.cid)).toEqual([]);
  });
  it("has practice answers inside their option lists", () => {
    const bad = practice.filter(p => p[5] < 0 || p[5] >= p[4].length || p[4].length !== 4);
    expect(bad).toEqual([]);
  });
});
