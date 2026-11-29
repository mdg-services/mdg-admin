/**
 * The languages that label code in `@dk/shared` writes BY HAND — Hindi, English and Odia — and the
 * one-line reader language → label language rule (ADR 0062).
 *
 * WHY THIS EXISTS. A reader's language is one of thirteen (`DealerLang`). Most dealer-facing text
 * goes through `DealerWords` / `sayIn`. But a handful of shared functions and catalogs predate that
 * and hold only `hi` and `en` (`labelEn`/`labelHi` pairs, a date or a "5 days left" spelled out per
 * language), plus `or` where Odia was written. Every other language has never had its own words
 * THERE and reads the English ones — unless the words overlay (`shared/src/words/<code>.ts`) holds a
 * line for the English text: `sayIn(labelWordsOf(pair), lang)` finds it, `labelLangOf` does not.
 *
 * `baseLangOf(lang)` CANNOT BE USED FOR THESE: it only ever answers `hi` or `en`, so an Odia reader
 * would silently be handed English. Use {@link labelLangOf} for a branch on hand-written fields, and
 * {@link labelWordsOf} + `sayIn` wherever a new language should be able to supply its own line.
 *
 * Pure: no I/O, no clock.
 */
import { baseLangOf, type DealerLang, type SomeDealerWords } from '../types/dealerLanguage';

/** The languages the by-hand label code of `@dk/shared` is written in. */
export type LabelLang = 'hi' | 'en' | 'or';

/**
 * A reader's language → the hand-written label language to ask for. `or` stays `or`; Hindi stays
 * `hi`; English, Hinglish and every language with no hand-written label set read `en`.
 */
export function labelLangOf(lang: DealerLang): LabelLang {
  return lang === 'or' ? 'or' : baseLangOf(lang);
}

/**
 * A `labelEn` / `labelHi` / `labelOr` triple as words, for `sayIn(words, lang)`. A missing `labelOr`
 * leaves the Odia reader on the overlay line or the English label, which is what a product name or
 * brand that has no Odia form should do.
 */
export function labelWordsOf(p: {
  labelEn: string;
  labelHi: string;
  labelOr?: string | undefined;
}): SomeDealerWords {
  return { en: p.labelEn, hi: p.labelHi, ...(p.labelOr ? { or: p.labelOr } : {}) };
}

/** A `titleEn` / `titleHi` / `titleOr` triple as words, for `sayIn(words, lang)`. */
export function titleWordsOf(p: {
  titleEn: string;
  titleHi: string;
  titleOr?: string | undefined;
}): SomeDealerWords {
  return { en: p.titleEn, hi: p.titleHi, ...(p.titleOr ? { or: p.titleOr } : {}) };
}

/** A `hintEn` / `hintHi` / `hintOr` triple as words, for `sayIn(words, lang)`. */
export function hintWordsOf(p: {
  hintEn: string;
  hintHi: string;
  hintOr?: string | undefined;
}): SomeDealerWords {
  return { en: p.hintEn, hi: p.hintHi, ...(p.hintOr ? { or: p.hintOr } : {}) };
}

/** A `confirmEn` / `confirmHi` / `confirmOr` triple as words, for `sayIn(words, lang)`. */
export function confirmWordsOf(p: {
  confirmEn: string;
  confirmHi: string;
  confirmOr?: string | undefined;
}): SomeDealerWords {
  return { en: p.confirmEn, hi: p.confirmHi, ...(p.confirmOr ? { or: p.confirmOr } : {}) };
}
