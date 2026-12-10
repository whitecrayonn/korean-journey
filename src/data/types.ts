// Shapes of the learning content. Content files stay plain data so new
// material can be added without touching app code.

/** [char, romanization, name, sound note, example word, example meaning] */
export type JamoRow = [string, string, string, string, string, string];

export interface HangulData {
  consonants: JamoRow[];
  doubleConsonants: JamoRow[];
  vowels: JamoRow[];
  compoundVowels: JamoRow[];
  batchim: { sound: string; letters: string; ex: string }[];
  batchimNote: string;
  /** ex rows: [written, pronounced, meaning] */
  rules: { name: string; desc: string; ex: [string, string, string][] }[];
  /** [korean, meaning] */
  readingWords: [string, string][];
  structureNote: string;
}

/**
 * [pattern, meaning, example with {grammar part}, translation, note?]
 * The pattern text is part of the progress ID "level:pattern" — never edit it.
 */
export type GrammarRow = [string, string, string, string] | [string, string, string, string, string];

export interface LevelInfo { name: string; color: string; desc: string }

/** words: "korean|meaning;korean|meaning". Card ID = "deckId:korean" — never edit existing words. */
export interface VocabDeck { id: string; level: number; icon: string; title: string; words: string }

/** [level, "L" | "R", instruction, text or dialog script, options, answer index, explanation] */
export type PracticeRow = [number, "L" | "R", string, string, string[], number, string];

export interface TopikData {
  updated: string;
  structure: { name: string; levels: string; parts: string; score: string; pass: string }[];
  notes: string[];
  /** schedule rows: [exam, date, registration, result, location] */
  schedule2027: { note: string; pbt: string[][]; ibt: string[][]; speaking: string[][] };
  /** rows: [number, type, strategy] */
  questionTypes: { listening: [string, string, string][]; reading: [string, string, string][] };
  writing: { no: string; pts: number; title: string; tips: string[]; phrases?: string[] }[];
  wongojiRules: string[];
  /** id: unique prompt id ("53-2"); the original one-per-item prompts have none and use `no`. */
  writingPrompts: WritingPrompt[];
}

/** tasks: [taskId, label] — taskId is a progress ID. */
export interface Stage { level: number; title: string; emoji: string; goals: string[]; tasks: [string, string][] }
/** [minimum XP, Korean name, Indonesian description] */
export type RankRow = [number, string, string];
/** [badgeId, icon, name, description] */
export type BadgeRow = [string, string, string, string];

export interface AgencyData {
  reality: string[];
  visa: [string, string][];
  /** [name, url or note] */
  jobSites: [string, string][];
  /** [question KO, question ID, sample answer / tips] */
  interview: [string, string, string][];
  /** [section title, hint, opening sentence] */
  jasoseo: [string, string, string][];
  emailSample: string;
}

/** items: [name, url, description] */
export interface ResourceGroup { cat: string; items: [string, string, string][] }
/** [korean, indonesian] */
export type Quote = [string, string];

/**
 * Full explanation for one grammar pattern, keyed by its progress ID "level:pattern".
 * Examples mark the grammar part with {braces}, like the base grammar rows.
 */
export interface GrammarDetail {
  /** how to form / conjugate it, one rule per line */
  form: string[];
  /** 4–5 [korean with {grammar}, indonesian] from daily life, office and K-pop contexts */
  examples: [string, string][];
  /** [similar pattern, how it differs] */
  compare: [string, string][];
  /** [wrong sentence, corrected sentence, why] — typical mistakes of Indonesian learners */
  mistakes: [string, string, string][];
  /** where it shows up in TOPIK */
  topik: string;
  /**
   * "Pilih bentuk yang benar" items: [sentence with ___ (and the base word in brackets),
   * correct form, three wrong forms, explanation]. Wrong forms must be clearly ungrammatical.
   */
  drills: [string, string, [string, string, string], string][];
}

export interface WritingPrompt { id?: string; no: string; title?: string; prompt: string; model: string }
