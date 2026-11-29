/**
 * Month names, weekday names, the part of the day and the clock word, spelled out in code for
 * every dealer language (the generalised Odia calendar, ADR 0062).
 *
 * WHY NOT `Intl`. Hindi and English dates go through `Intl.DateTimeFormat`, which callers wrap
 * in try/catch because a stripped-down Android WebView can lack a locale. For an Indian language
 * that is worse than a thrown error: a phone with no data for it quietly prints the date in
 * English, and CLDR's own order for some languages is month-first ("ନଭେମ୍ବର 14") where a pump
 * owner says "14 ନଭେମ୍ବର". Spelling the names out gives one answer on every phone and on the
 * server, in the order people say it. The names live in the language registry
 * (`DEALER_LANGUAGES[lang].calendar`), the one place to correct them.
 *
 * Digits are always Latin 0-9 (the house rule). Pure: no I/O, no clock.
 */
import { DEALER_LANGUAGES, type DealerLang } from '../types/dealerLanguage';

/** The name of a month in `lang` (`monthIndex` 0 = January). */
export function monthName(lang: DealerLang, monthIndex: number): string {
  return DEALER_LANGUAGES[lang].calendar.months[monthIndex] ?? '';
}

/** The name of a weekday in `lang` (`dayIndex` 0 = Sunday, as `Date#getUTCDay()`). */
export function weekdayName(lang: DealerLang, dayIndex: number): string {
  return DEALER_LANGUAGES[lang].calendar.weekdays[dayIndex] ?? '';
}

/** "14 ନଭେମ୍ବର", or "14 ନଭେମ୍ବର 2026" when a year is given. `monthIndex` is 0 = January. */
export function spelledDate(lang: DealerLang, day: number, monthIndex: number, year?: number): string {
  const month = monthName(lang, monthIndex);
  return year === undefined ? `${day} ${month}` : `${day} ${month} ${year}`;
}

/**
 * The part of the day by the Indian clock hour (0-23): morning 04:00-11:59, afternoon 12:00-15:59,
 * evening 16:00-19:59, night 20:00-03:59 (the cut-offs the Hindi wording already uses).
 */
export function dayPartName(lang: DealerLang, hour24: number): string {
  const parts = DEALER_LANGUAGES[lang].calendar.dayParts;
  if (hour24 >= 4 && hour24 < 12) return parts[0];
  if (hour24 >= 12 && hour24 < 16) return parts[1];
  if (hour24 >= 16 && hour24 < 20) return parts[2];
  return parts[3];
}

/** "6ଟା" on the hour, "6:30ଟା" otherwise (`hour12` is 1-12); a gap before the word where the language has one. */
export function spelledClock(lang: DealerLang, hour12: number, minute: number): string {
  const { suffix, spaced } = DEALER_LANGUAGES[lang].calendar.clock;
  const time = minute === 0 ? `${hour12}` : `${hour12}:${String(minute).padStart(2, '0')}`;
  return `${time}${spaced ? ' ' : ''}${suffix}`;
}

const EN_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const EN_WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const HI_WEEKDAYS_SHORT = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'] as const;

/**
 * The twelve month names as a list a screen can index: the short English ones ("Nov") for English
 * and Hinglish, the language's own names (Hindi included) for every other language. Used wherever a
 * small table of months used to be written per language by hand.
 */
export function monthNames(lang: DealerLang): readonly string[] {
  return lang === 'en' || lang === 'hl' ? EN_MONTHS_SHORT : DEALER_LANGUAGES[lang].calendar.months;
}

/**
 * The seven weekday names, Sunday first. `short` gives "Sun" / "रवि" where the language has a short form
 * (English, Hinglish, Hindi); every other language's names are already short and are used as they are.
 */
export function weekdayNames(lang: DealerLang, style: 'short' | 'long' = 'long'): readonly string[] {
  if (style === 'short') {
    if (lang === 'en' || lang === 'hl') return EN_WEEKDAYS_SHORT;
    if (lang === 'hi') return HI_WEEKDAYS_SHORT;
  }
  return DEALER_LANGUAGES[lang].calendar.weekdays;
}
