// SRS operations bound to the learner state.
import { allDecks, type Word } from "./content";
import { addXP, bump } from "./gamify";
import { S, commit } from "./state";
import { intervalLabel, isLearnedCard, isMasteredCard, schedule, type Rating } from "./srs";

export const isLearned = (cid: string) => isLearnedCard(S().cards[cid]);
export const isMastered = (cid: string) => isMasteredCard(S().cards[cid]);
export const isDue = (cid: string, now = Date.now()) => { const c = S().cards[cid]; return !!c && c.due <= now; };
export const ivlLabel = (cid: string, r: Rating) => intervalLabel(S().cards[cid], r);

const wordsOf = (deckId?: string | null): Word[] => allDecks().filter(d => !deckId || d.id === deckId).flatMap(d => d.words);

export const dueCards = (deckId?: string | null, now = Date.now()) => wordsOf(deckId).filter(w => isDue(w.cid, now));
export const newCards = (deckId: string | null | undefined, n: number) => wordsOf(deckId).filter(w => !S().cards[w.cid]).slice(0, n);

/** Returns true when the card should be shown again in this session ("Lagi"). */
export function rateCard(cid: string, r: Rating, now = Date.now()): boolean {
  const { card, wasNew } = schedule(S().cards[cid], r, now);
  S().cards[cid] = card;
  if (wasNew && r > 0) { bump("newCards"); addXP(5); }
  else if (!wasNew) { bump("reviews"); addXP(2); }
  commit();
  return r === 0;
}
