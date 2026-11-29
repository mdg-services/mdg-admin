/**
 * What the team needs to know about the languages a dealer can read the app in
 * (`@dk/shared` → `DEALER_LANGUAGES`): Hindi, Hinglish and English in full, and Odia
 * (ଓଡ଼ିଆ) with nine more (Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada,
 * Malayalam, Punjabi) written as far as they are written.
 *
 * The admin screens themselves stay in English. What changes is every place where
 * somebody at MDG WRITES words that a dealer reads: a label, a hint, a note. Those
 * come as an English and a Hindi box, and an Odia box beside them that is OPTIONAL.
 * Without it an Odia reader sees the English, which is the language's own fallback
 * (`sayIn`). Nobody on the team has to read or write Odia (or any other optional
 * language) for the app to work: a word that has no form in the reader's language (a
 * product name, a code) is simply left in English.
 *
 * Every table here is built from the registry (`DEALER_LANGUAGES`, in `DEALER_LANGS`
 * order), so a language added there shows up in all of them with no line to add here.
 *
 * Pure: no I/O, no clock. Only `@dk/shared`'s registry and types.
 */
import {
  DEALER_LANGS,
  DEALER_LANGUAGES,
  type DealerLang,
  type DealerScript,
  type Message,
} from '@dk/shared';

/** One value per dealer language, in registry order. */
function perLang<T>(of: (lang: DealerLang) => T): Readonly<Record<DealerLang, T>> {
  return Object.fromEntries(DEALER_LANGS.map((lang) => [lang, of(lang)])) as Record<DealerLang, T>;
}

/** How the team names each dealer language: its English name ("Hindi", "Odia", "Bengali"). */
export const DEALER_LANG_NAMES: Readonly<Record<DealerLang, string>> = perLang(
  (lang) => DEALER_LANGUAGES[lang].english,
);

/** Every dealer language, in the order the registry lists them. */
const LANG_ORDER: readonly DealerLang[] = DEALER_LANGS;

/** Choice labels that are not "English name (own name)": Hinglish has no script of its own, English is its own name. */
const CHOICE_LABEL_OVERRIDES: Readonly<Partial<Record<DealerLang, string>>> = {
  hl: 'Hinglish (Hindi in English letters)',
  en: 'English',
};

/**
 * The longer names the user form's language box lists: each language with what it
 * looks like, in its own script where it has one ("Hindi (हिंदी)", "Bengali (বাংলা)").
 */
export const DEALER_LANG_CHOICES: Readonly<Record<DealerLang, string>> = perLang(
  (lang) =>
    CHOICE_LABEL_OVERRIDES[lang] ?? `${DEALER_LANGUAGES[lang].english} (${DEALER_LANGUAGES[lang].name})`,
);

/**
 * One line for "Message info": which languages a message exists in. A notice MDG
 * writes once per language says so; words a person at MDG typed carry the language
 * they were written in and the machine translations the readers get. `null` when
 * the message was never stored per language (every reader reads it as typed).
 */
export function languagesNote(
  m: Pick<Message, 'bodyByLang' | 'bodyLang'>,
): string | null {
  const by = m.bodyByLang;
  if (!by) return null;
  const have = LANG_ORDER.filter((l) => (by[l] ?? '').trim() !== '');
  if (have.length === 0) return null;
  const names = (list: DealerLang[]) => list.map((l) => DEALER_LANG_NAMES[l]).join(', ');
  if (!m.bodyLang) return `Written for every reader's language: ${names(have)}.`;
  const translated = have.filter((l) => l !== m.bodyLang);
  const missing = LANG_ORDER.filter((l) => l !== m.bodyLang && !have.includes(l));
  return (
    `Typed in ${DEALER_LANG_NAMES[m.bodyLang]}. ` +
    (translated.length > 0 ? `Machine-translated for ${names(translated)} readers.` : 'No translation was made.') +
    (translated.length > 0 && missing.length > 0
      ? ` ${names(missing)} readers see it as typed.`
      : '')
  );
}

/** The short line under an optional Odia box. */
export const ODIA_FALLBACK_NOTE = 'Optional. Left empty, an Odia reader sees the English.';

/** The same, for a box that has a Hindi twin the reader would otherwise fall back on. */
export const ODIA_LABEL_NOTE =
  'Optional. Left empty, an Odia reader sees the English label, not the Hindi one.';

/**
 * What the dealer apps do with words an admin types once (announcements, a message
 * from the inbox composer): the announcement's body and title go out exactly as
 * written to every reader; only the coloured strip's label (New / Notice /
 * Important) is in the reader's own language. So an Odia reader of an announcement
 * written in Hinglish reads Hinglish under an Odia strip.
 */
export const ANNOUNCEMENT_ODIA_NOTE =
  'Everyone gets your words exactly as you write them, Odia readers too. Only the coloured strip above the title changes language. To be read in Odia, write the message in Odia.';

/**
 * The text typed in an optional Odia box, trimmed, or `undefined` when there is none:
 * the field then stays out of what is sent.
 */
export function odiaText(typed: string | null | undefined): string | undefined {
  const t = (typed ?? '').trim();
  return t === '' ? undefined : t;
}

/**
 * What an UPDATE sends for an optional Odia box: nothing when it did not change, the
 * new words when it did, and an empty string to clear words that were stored (the
 * server's way of removing an Odia line). `undefined` is "leave it alone".
 */
export function odiaPatch(
  typed: string | null | undefined,
  stored: string | null | undefined,
): string | undefined {
  const next = (typed ?? '').trim();
  const before = (stored ?? '').trim();
  if (next === before) return undefined;
  return next;
}

/**
 * The letters of each non-Latin script the registry lists. The danda (U+0964) and double danda
 * (U+0965) end Hindi, Odia, Bengali and Punjabi sentences alike, so they are not evidence of
 * Devanagari: an Odia notice must not be read as Hindi because of its full stop. The order is
 * the order a mixed text is settled in: Devanagari first, then Odia, as it always was.
 * `Record` over every script but Latin, so a script added to the registry is a compile error here.
 */
const SCRIPT_LETTERS: Readonly<Record<Exclude<DealerScript, 'latn'>, RegExp>> = {
  deva: /[\u0900-\u0963\u0966-\u097F]/,
  orya: /[\u0B00-\u0B7F]/,
  beng: /[\u0980-\u09FF]/,
  guru: /[\u0A00-\u0A7F]/,
  gujr: /[\u0A80-\u0AFF]/,
  taml: /[\u0B80-\u0BFF]/,
  telu: /[\u0C00-\u0C7F]/,
  knda: /[\u0C80-\u0CFF]/,
  mlym: /[\u0D00-\u0D7F]/,
  // Arabic letters only (Urdu's included), not the Arabic-Indic digits: the house digits are Latin.
  arab: /[\u0621-\u064A\u066E-\u06D3\u06D5\uFB50-\uFDFF\uFE70-\uFEFF]/,
};

/** The language a script stands for: the first one the registry lists in it (Devanagari → `hi`, not `mr`). */
const LANG_OF_SCRIPT = new Map<DealerScript, DealerLang>();
for (const lang of DEALER_LANGS) {
  const script = DEALER_LANGUAGES[lang].script;
  if (!LANG_OF_SCRIPT.has(script)) LANG_OF_SCRIPT.set(script, lang);
}

const SCRIPT_RULES = (
  Object.entries(SCRIPT_LETTERS) as [Exclude<DealerScript, 'latn'>, RegExp][]
).flatMap(([script, letters]) => {
  const lang = LANG_OF_SCRIPT.get(script);
  // `all` is the same letters with the `g` flag, for counting.
  return lang ? [{ lang, letters, all: new RegExp(letters.source, 'g') }] : [];
});

/**
 * The `lang` attribute a piece of dealer text should carry: the language of the first script
 * its letters are in (`hi` for Devanagari, `or` for Odia, `bn` for Bengali, `ur` for Urdu and so
 * on), nothing for Latin text. With it the browser picks the right font, shaping and line height
 * instead of guessing from the first glyph.
 */
export function scriptLangOf(text: string | null | undefined): DealerLang | undefined {
  if (!text) return undefined;
  return SCRIPT_RULES.find((rule) => rule.letters.test(text))?.lang;
}

/**
 * The language of the script with the MOST letters in the text (a notice can quote a name in
 * another script), nothing when it holds no letters of a non-Latin script. A tie goes to the script
 * the registry settles first, so Hindi still wins over Odia on equal counts.
 */
export function mostLettersLangOf(text: string | null | undefined): DealerLang | undefined {
  if (!text) return undefined;
  let best: DealerLang | undefined;
  let bestCount = 0;
  for (const rule of SCRIPT_RULES) {
    const count = text.match(rule.all)?.length ?? 0;
    if (count > bestCount) {
      best = rule.lang;
      bestCount = count;
    }
  }
  return best;
}
