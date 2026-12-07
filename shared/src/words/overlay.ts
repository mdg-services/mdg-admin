/**
 * The words overlay: sentences written FOR a language, keyed by the exact English text they
 * translate (ADR 0062).
 *
 * A `DealerWords` / `SomeDealerWords` literal in code holds hi, hl, en (and, where someone wrote it,
 * more). For every other language the text lives in `shared/src/words/<code>.ts` as
 * `{ '<exact English text>': '<translation>' }`, and `sayIn` looks it up here before it falls back
 * to English. One English sentence has one translation per language, wherever it is used.
 *
 * This module is tiny and has no imports so that `dealerLanguage.ts` can read it without a cycle.
 * Who registers what: the backend registers every language at boot (`all.ts`), the dealer app
 * registers only the language the person picked (lazy chunk), the admin app registers what its
 * chat thread needs. Nothing registered = nothing overlaid = English.
 */

/** A language code as a plain string (this file must not import the registry). */
type Code = string;

/** One language's table: exact English text → text in that language. */
export type WordsTable = Readonly<Record<string, string>>;

const TABLES = new Map<Code, WordsTable>();

/** Install (or replace) a language's overlay table. */
export function registerWords(lang: Code, table: WordsTable): void {
  TABLES.set(lang, table);
}

/** Drop a language's overlay table (tests). */
export function unregisterWords(lang: Code): void {
  TABLES.delete(lang);
}

/** The text written for `lang` for this exact English text, or `undefined` when there is none. */
export function overlayWord(lang: Code, english: string | undefined): string | undefined {
  if (!english) return undefined;
  const table = TABLES.get(lang);
  if (!table) return undefined;
  // `Object.hasOwn`-style check so a key like "constructor" can never read a prototype member.
  if (!Object.prototype.hasOwnProperty.call(table, english)) return undefined;
  const text = table[english];
  return text === undefined || text === '' ? undefined : text;
}

/** The languages that have an overlay table installed right now. */
export function registeredWordLangs(): Code[] {
  return [...TABLES.keys()];
}

/** How many lines a language's overlay holds (0 when none is installed). */
export function overlaySize(lang: Code): number {
  return Object.keys(TABLES.get(lang) ?? {}).length;
}

/** A template's values: by position (`{0}`) or by name (`{name}`). */
export type TemplateValues = readonly (string | number)[] | Readonly<Record<string, string | number>>;

const HOLE = /\{(\w+)\}/g;

function valueFor(values: TemplateValues, name: string): string | undefined {
  const v = Array.isArray(values)
    ? /^\d+$/.test(name)
      ? (values as readonly (string | number)[])[Number(name)]
      : undefined
    : Object.prototype.hasOwnProperty.call(values, name)
      ? (values as Readonly<Record<string, string | number>>)[name]
      : undefined;
  return v === undefined ? undefined : String(v);
}

/**
 * Put values into a template, once, literally: a value is never read again, so a value that holds
 * "{0}" or a sentence stays exactly as given. A hole with no value is left as written.
 */
export function fillTemplate(template: string, values: TemplateValues): string {
  return template.replace(HOLE, (hole, name: string) => valueFor(values, name) ?? hole);
}

/** The hole names a template uses, in order, once each. */
function holesOf(template: string): string[] {
  return [...new Set([...template.matchAll(HOLE)].map((m) => m[1]!))];
}

/**
 * A sentence with values in it, in a language, with NO guessing: the CALLER names the template (the
 * English sentence with `{holes}`, exactly as it is a key in the words table) and gives the values.
 * The language's line for that exact template is used when it has one and it uses the same holes
 * (so a translation can not drop a number); the values go in literally. Otherwise the result is the
 * English template with the same values put in: exactly what the code printed before.
 *
 * A hole is a VALUE (a name, a number, a date, a code, money). A phrase or sentence that varies is
 * its own line, translated on its own, and then given here as a value.
 */
export function tpl(lang: Code, template: string, values: TemplateValues): string {
  const own = overlayWord(lang, template);
  if (own !== undefined) {
    const need = holesOf(template);
    const has = holesOf(own);
    if (need.length === has.length && need.every((n) => has.includes(n)) && has.every((n) => valueFor(values, n) !== undefined)) {
      return fillTemplate(own, values);
    }
  }
  return fillTemplate(template, values);
}
