/**
 * Odia (ଓଡ଼ିଆ) calendar and clock words. Kept as a thin wrapper over the language registry so
 * every existing caller keeps working; new code calls `calendarWords.ts` with a language.
 */
import { DEALER_LANGUAGES } from '../types/dealerLanguage';
import { dayPartName, spelledClock, spelledDate } from './calendarWords';

/** January → December. */
export const OR_MONTHS = DEALER_LANGUAGES.or.calendar.months;

/** Sunday → Saturday, so `Date#getUTCDay()` indexes it directly. */
export const OR_WEEKDAYS_SUNDAY_FIRST = DEALER_LANGUAGES.or.calendar.weekdays;

/** "14 ନଭେମ୍ବର", or "14 ନଭେମ୍ବର 2026" when a year is given. `monthIndex` is 0 = January. */
export function orDate(day: number, monthIndex: number, year?: number): string {
  return spelledDate('or', day, monthIndex, year);
}

/** ସକାଳ 04:00-11:59, ଦିନ 12:00-15:59, ସନ୍ଧ୍ୟା 16:00-19:59, ରାତି 20:00-03:59. */
export function orDayPart(hour24: number): string {
  return dayPartName('or', hour24);
}

/** "6ଟା" on the hour, "6:30ଟା" otherwise (`hour12` is 1-12). */
export function orClock(hour12: number, minute: number): string {
  return spelledClock('or', hour12, minute);
}
