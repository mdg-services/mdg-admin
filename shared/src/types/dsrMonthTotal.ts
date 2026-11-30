/**
 * The month total box — the dealer's own "sold so far this month" for the days
 * before MDG's DSR began (DSR ki kul bikri).
 *
 * WHY IT EXISTS. The DSR's CUMULATIVE SALES column is the calendar month's total
 * and starts again on the 1st. An outlet that joins on the 20th has no ledger for
 * the 1st to the 19th — IndianOil's IRAS keeps only about nine days — so that
 * month's total counts from the 20th alone. Until the dealer says what they sold
 * before, the report prints our figure with a visible "+ before 20 Nov" next to
 * it. Once they give it here, it becomes the DSR's month opening for that fuel
 * (`DsrMonthOpening`) and every report of the month is made again with it. From
 * the next 1st the ledger holds the whole month and the box has nothing to ask.
 *
 * WHERE IT IS ASKED. An MDG message carrying `dsrMonthTotal` (see
 * `conversation.ts`) is posted into the owners' chat right after the outlet's
 * first DSR of a part-covered month reaches them. The message is only a frame;
 * the app draws the box from `GET /me/dsr-month-total` — the figures NOW.
 *
 * WHO ANSWERS. An owner or the manager, in the app (`PUT /me/dsr-month-total`);
 * or an admin for the dealer (`/dealers/:id/dsr-month-total`).
 *
 * The server owns every word in the box, so the wording can change without an app
 * release.
 */

import type { SomeDealerWords } from './dealerLanguage';

/** One fuel's line in the box. */
export interface DsrMonthTotalFuel {
  /** The DSR product key (`MS`, `HSD`, …). */
  key: string;
  label: SomeDealerWords;
  /** The last day the dealer's figure covers, `YYYY-MM-DD` — the day before our first report day. */
  through: string;
  /** That day in words ("19 नवंबर"). */
  throughLabel: SomeDealerWords;
  /** Litres sold from the 1st up to `through`, as saved. Null while nobody has given it. */
  value: number | null;
}

/** `GET /me/dsr-month-total`, `GET /dealers/:id/dsr-month-total`, and every save's reply. */
export interface DsrMonthTotalView {
  /** `YYYY-MM` the box is about, or null when there is nothing to ask. */
  month: string | null;
  title: SomeDealerWords;
  intro: SomeDealerWords;
  /** The fuels whose month began before our first report day. Empty when there is nothing to ask. */
  fuels: DsrMonthTotalFuel[];
  /** Every fuel has a figure. */
  complete: boolean;
  /**
   * The month is still running and has a fuel to ask about. False once the month
   * is over (the total starts again on the 1st), and the box then only says so.
   */
  open: boolean;
  /** Shown instead of the box when `open` is false. */
  closedNote: SomeDealerWords;
  /** This reader may save. */
  canEdit: boolean;
}

/** `PUT` body: litres per fuel key. `confirm` repeats a save the server doubted. */
export interface SaveDsrMonthTotalInput {
  values: Record<string, number>;
  confirm?: boolean;
}

/** A figure far from what the outlet's own days suggest, put back to the dealer once. */
export interface DsrMonthTotalDoubt {
  key: string;
  words: SomeDealerWords;
}

/** `PUT` reply. `saved: false` with `doubts` asks the dealer to look again, then send `confirm`. */
export interface DsrMonthTotalSaveResult {
  saved: boolean;
  view: DsrMonthTotalView;
  doubts?: DsrMonthTotalDoubt[];
  /** Words for the "yes, this is right" button when there are doubts. */
  confirmLabel?: SomeDealerWords;
}

/**
 * The marker on an MDG message that carries the box. Empty on purpose: the app
 * draws the box from `GET /me/dsr-month-total`.
 */
export type MessageDsrMonthTotal = Record<string, never>;
