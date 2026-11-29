/**
 * Words and colours for tickets, on both sides.
 *
 * In shared rather than in `mdg-admin` because that app has no test runner;
 * the dealer app's vitest tests this module (see `aiFirstLineView.ts` for the
 * same arrangement). Every map is a `Record` over the closed list, so a new
 * trigger or topic cannot ship without a label.
 */
import type { AiHandoffReason } from '../types/aiFirstLine';
import { sayIn, type DealerLang, type DealerWords } from '../types/dealerLanguage';
import { orClock, orDate, orDayPart } from './odiaCalendar';
import type {
  TicketDealerView,
  TicketState,
  TicketTopic,
  TicketTrigger,
  TicketView,
} from '../types/ticket';

export type TicketTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export const TICKET_TRIGGER_LABEL: Record<TicketTrigger, string> = {
  needs_person: 'Needs a person',
  asked_for_person: 'Asked for a person',
  dissatisfied: 'Unhappy with an answer',
  not_in_records: 'Not in our records',
  could_not_verify: 'AI could not check its answer',
  attachment: 'Voice note or file',
  blocked: 'Blocked message',
  machine_fault: 'AI fault',
  limit: 'Question limit reached',
  dealer_wrote: 'Dealer wrote again',
  opened_by_person: 'Opened by a person',
  ai_off: 'AI is switched off',
  not_understood: 'AI could not understand',
};

/**
 * Whose work the ticket is. `person` is the real escalation — the machine did
 * its job. `gap` is something we could answer and never built. `fault` is a bug.
 * The Tickets page uses this to colour the trigger, so a morning of faults does
 * not hide inside a morning of honest escalations.
 */
export const TICKET_TRIGGER_KIND: Record<TicketTrigger, 'person' | 'gap' | 'fault'> = {
  needs_person: 'person',
  asked_for_person: 'person',
  dissatisfied: 'person',
  not_in_records: 'gap',
  could_not_verify: 'fault',
  attachment: 'person',
  blocked: 'person',
  machine_fault: 'fault',
  limit: 'person',
  dealer_wrote: 'person',
  opened_by_person: 'person',
  ai_off: 'person',
  not_understood: 'person',
};

export function ticketTriggerTone(trigger: TicketTrigger): TicketTone {
  const kind = TICKET_TRIGGER_KIND[trigger];
  if (kind === 'fault') return 'danger';
  if (kind === 'gap') return 'warning';
  return trigger === 'dissatisfied' ? 'danger' : 'neutral';
}

export const TICKET_TOPIC_LABEL: Record<TicketTopic, string> = {
  money: 'Money',
  report: 'Reports',
  density: 'Density',
  documents: 'Papers',
  kavach: 'Kavach',
  staff: 'Staff',
  service: 'Services',
  app: 'The app',
  complaint: 'Complaint',
  other: 'Other',
  fuel_order: 'Fuel order',
};

export const TICKET_STATE_LABEL: Record<TicketState, string> = {
  OPEN: 'Open',
  RESOLVED: 'Resolved',
};

/**
 * Which ticket trigger a first-line handoff reason opens.
 *
 * `null` means NO TICKET: the reason posts nothing to the dealer (a manager's
 * group chatter) or is retired. Every other handoff is a question somebody at
 * MDG now has to answer, and the ticket is what makes sure they do.
 */
export const TICKET_TRIGGER_FOR_REASON: Record<AiHandoffReason, TicketTrigger | null> = {
  attachment: 'attachment',
  group_thread: null,
  asked_for_human: 'asked_for_person',
  guard_in: 'blocked',
  quota: 'limit',
  budget: 'machine_fault',
  repeat: 'needs_person',
  follow_up: null,
  dissatisfied: 'dissatisfied',
  repeat_miss: 'not_in_records',
  same_answer: 'dissatisfied',
  no_intent: 'not_in_records',
  tool_refused: 'not_in_records',
  tool_error: 'machine_fault',
  guard_out: 'could_not_verify',
  bad_router_output: 'machine_fault',
  model_error: 'machine_fault',
  vendor_busy: 'machine_fault',
  escalated: 'needs_person',
  could_not_verify: 'could_not_verify',
  // The three quiet reasons open nothing. `ack` needs nobody; the other two are
  // a person already on the thread, and the message joins THEIR open ticket as a
  // `dealer_wrote` follow-up when there is one — never a new ticket.
  ack: null,
  quiet_reply: null,
  on_it: null,
  // A typed answer to a complaint question: applied there, nothing for a person to answer.
  complaint_answer: null,
  // A typed answer to a work-permit question: applied there, nothing for a person to answer.
  work_permit_answer: null,
};

/** Minutes since `iso`, never negative. */
export function ticketAgeMinutes(iso: string, now: Date = new Date()): number {
  const t = new Date(iso).getTime();
  if (!Number.isFinite(t)) return 0;
  return Math.max(0, Math.floor((now.getTime() - t) / 60_000));
}

/** "4 min", "3 h", "2 d". */
export function ticketAgeLabel(iso: string, now: Date = new Date()): string {
  const m = ticketAgeMinutes(iso, now);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h`;
  return `${Math.floor(h / 24)} d`;
}

/** Warn after 30 minutes open, danger after 2 hours or when urgent and unseen. */
export const TICKET_WARN_MINUTES = 30;
export const TICKET_DANGER_MINUTES = 120;

/** How loud an open ticket's age should look on the list. */
export function ticketAgeTone(
  t: Pick<TicketView, 'state' | 'raisedAt' | 'urgent' | 'seenAt'>,
  now: Date = new Date(),
): TicketTone {
  if (t.state === 'RESOLVED') return 'success';
  const m = ticketAgeMinutes(t.raisedAt, now);
  if (m >= TICKET_DANGER_MINUTES || (t.urgent && !t.seenAt)) return 'danger';
  if (m >= TICKET_WARN_MINUTES) return 'warning';
  return 'info';
}

/** The ticket's short name, the way a person says it. */
export function ticketRef(number: number): string {
  return `#${number}`;
}

/** True while a person's "on it until" time is still ahead. A past or missing time is not active. */
export function promiseActive(
  until: string | null | undefined,
  now: Date = new Date(),
): boolean {
  if (!until) return false;
  const t = new Date(until).getTime();
  return Number.isFinite(t) && t > now.getTime();
}

/**
 * The one line under the dealer's bubble that says where their question stands.
 *
 * Four states and four plain phrases. "Done" is never said: RESOLVED means a
 * person closed it, and the reply they wrote in the chat is the answer — this
 * line only says the ticket is closed. `working` is a person "on it" with a time
 * still ahead; once that time passes the line goes back to `looking` by itself.
 */
export function ticketDealerStatus(
  t: Pick<TicketDealerView, 'state' | 'seen' | 'promiseUntil'>,
  now: Date = new Date(),
): 'raised' | 'looking' | 'working' | 'resolved' {
  if (t.state === 'RESOLVED') return 'resolved';
  if (promiseActive(t.promiseUntil, now)) return 'working';
  return t.seen ? 'looking' : 'raised';
}

/**
 * What a dealer is told about where their question stands, written as the team's own
 * note ("we are looking at it"), never as a message passed between systems (ADR 0055:
 * "Sent to the MDG team" told dealers a machine had handed their question on).
 */
export const TICKET_DEALER_STATUS_TEXT: Record<
  'raised' | 'looking' | 'working' | 'resolved',
  DealerWords
> = {
  raised: { en: 'We have your message', hi: 'आपकी बात हमें मिल गई है', hl: 'Aapki baat humein mil gayi hai' },
  looking: { en: 'We are looking at it', hi: 'हम देख रहे हैं', hl: 'Hum dekh rahe hain' },
  working: {
    en: 'We are on it',
    hi: 'हम इस पर काम कर रहे हैं',
    hl: 'Hum is par kaam kar rahe hain',
  },
  resolved: { en: 'Closed', hi: 'बंद किया गया', hl: 'Band kiya gaya' },
};

/* ───────────────────────── "On it until…" times ─────────────────────────── */

const IST_OFFSET_MS = 330 * 60_000;

/** The IST wall clock of an instant, as plain numbers. */
function istParts(d: Date): { y: number; m: number; day: number; h: number; min: number; dayKey: string } {
  const s = new Date(d.getTime() + IST_OFFSET_MS);
  return {
    y: s.getUTCFullYear(),
    m: s.getUTCMonth(),
    day: s.getUTCDate(),
    h: s.getUTCHours(),
    min: s.getUTCMinutes(),
    dayKey: s.toISOString().slice(0, 10),
  };
}

/** The instant that is `hour`:00 IST on the IST day after `now`. */
function istTomorrowAt(now: Date, hour: number): Date {
  const p = istParts(now);
  // Date.UTC rolls the day over the month end by itself.
  return new Date(Date.UTC(p.y, p.m, p.day + 1, hour, 0) - IST_OFFSET_MS);
}

/** The three "on it until" choices a person taps. Times, not durations, so the dealer can be told one. */
export function onItChoices(now: Date = new Date()): Array<{ key: '1h' | '3h' | 'tomorrow'; label: string; until: Date }> {
  return [
    { key: '1h', label: '1 hour', until: new Date(now.getTime() + 60 * 60_000) },
    { key: '3h', label: '3 hours', until: new Date(now.getTime() + 3 * 60 * 60_000) },
    { key: 'tomorrow', label: 'Tomorrow 10:00', until: istTomorrowAt(now, 10) },
  ];
}

const HI_MONTHS = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** सुबह 04:00–11:59, दोपहर 12:00–15:59, शाम 16:00–19:59, रात 20:00–03:59. */
function hiDayPart(h: number, latin = false): string {
  if (h >= 4 && h < 12) return latin ? 'subah' : 'सुबह';
  if (h >= 12 && h < 16) return latin ? 'dopahar' : 'दोपहर';
  if (h >= 16 && h < 20) return latin ? 'shaam' : 'शाम';
  return latin ? 'raat' : 'रात';
}

/**
 * An "on it until" time the way a person says it, in IST: "6:00 pm",
 * "tomorrow 10:00 am", "2 Nov, 10:00 am" — or "आज शाम 6 बजे", "कल सुबह 10 बजे",
 * "2 नवंबर सुबह 10 बजे" — or, in Odia, "ଆଜି ସନ୍ଧ୍ୟା 6ଟା", "ଆସନ୍ତାକାଲି ସକାଳ 10ଟା". Relative to `now`'s IST day.
 *
 * PAST MIDNIGHT FROM AN EVENING IS "TONIGHT". "1 hour" picked at 11:30 pm lands
 * at 12:30 am on the next calendar day, and "कल रात 12:30" reads as tomorrow
 * night, a day late. Before 4 am, said from the evening before, it is "12:30 am
 * tonight" / "आज रात 12:30 बजे".
 */
export function promiseTimeText(iso: string, lang: DealerLang, now: Date = new Date()): string {
  const at = new Date(iso);
  if (!Number.isFinite(at.getTime())) return '';
  const p = istParts(at);
  const nowParts = istParts(now);
  const today = nowParts.dayKey;
  const tomorrow = istParts(new Date(now.getTime() + 86_400_000)).dayKey;
  const tonight = p.dayKey === tomorrow && p.h < 4 && nowParts.h >= 18;
  const h12 = p.h % 12 === 0 ? 12 : p.h % 12;
  const mm = String(p.min).padStart(2, '0');
  if (lang === 'hi') {
    const clock = p.min === 0 ? `${h12} बजे` : `${h12}:${mm} बजे`;
    if (tonight) return `आज रात ${clock}`;
    const day = p.dayKey === today ? 'आज' : p.dayKey === tomorrow ? 'कल' : `${p.day} ${HI_MONTHS[p.m]}`;
    return `${day} ${hiDayPart(p.h)} ${clock}`;
  }
  if (lang === 'hl') {
    const clock = p.min === 0 ? `${h12} baje` : `${h12}:${mm} baje`;
    if (tonight) return `aaj raat ${clock}`;
    const day = p.dayKey === today ? 'aaj' : p.dayKey === tomorrow ? 'kal' : `${p.day} ${EN_MONTHS[p.m]}`;
    return `${day} ${hiDayPart(p.h, true)} ${clock}`;
  }
  if (lang === 'or') {
    // "ଆଜି ସନ୍ଧ୍ୟା 6ଟା", "ଆସନ୍ତାକାଲି ସକାଳ 10ଟା", "2 ନଭେମ୍ବର ସକାଳ 10ଟା". Words, not Intl: see odiaCalendar.ts.
    const clock = orClock(h12, p.min);
    if (tonight) return `ଆଜି ରାତି ${clock}`;
    const day = p.dayKey === today ? 'ଆଜି' : p.dayKey === tomorrow ? 'ଆସନ୍ତାକାଲି' : orDate(p.day, p.m);
    return `${day} ${orDayPart(p.h)} ${clock}`;
  }
  const clock = `${h12}:${mm} ${p.h < 12 ? 'am' : 'pm'}`;
  if (p.dayKey === today) return clock;
  if (tonight) return `${clock} tonight`;
  if (p.dayKey === tomorrow) return `tomorrow ${clock}`;
  return `${p.day} ${EN_MONTHS[p.m]}, ${clock}`;
}

/** "update by 6:00 pm" / "आज शाम 6 बजे तक अपडेट" — the tail of the dealer's `working` line. */
export function ticketDealerUpdateBy(iso: string, lang: DealerLang, now: Date = new Date()): string {
  const when = promiseTimeText(iso, lang, now);
  return sayIn(
    {
      hi: `${when} तक अपडेट`,
      hl: `${when} tak update`,
      en: `update by ${when}`,
      or: `${when} ପର୍ଯ୍ୟନ୍ତ ଅପଡେଟ୍`,
    },
    lang,
  );
}

/* ───────────────────────── The ticket desk (ADR 0026) ───────────────────────── */

/** MDG's team hours, IST: a ticket raised outside them is told the team will see it in the morning. */
export const TEAM_HOURS = { open: 9, close: 23 } as const;

/** A dealer waiting this long, or an "on it" time passed with no update, makes a ticket Late. */
export const TICKET_LATE_AFTER_MINUTES = 30;
/** After an "on it" time passes with no update: the owner is reminded at once, the dealer and the team this much later. */
export const PROMISE_TEAM_REMINDER_MINUTES = 10;
/** An open ticket with nothing happening for this long is raised as idle. */
export const TICKET_IDLE_DAYS = 3;
/** A closed ticket's bar stays on the dealer's chat this long. */
export const TICKET_CLOSED_BAR_HOURS = 24;

function istHour(d: Date): number {
  return new Date(d.getTime() + 330 * 60_000).getUTCHours();
}

/** Is it inside MDG's team hours (09:00–23:00 IST)? */
export function insideTeamHours(now: Date = new Date()): boolean {
  const h = istHour(now);
  return h >= TEAM_HOURS.open && h < TEAM_HOURS.close;
}

/** The next time the team starts (09:00 IST): today if it is still early morning, else tomorrow. */
export function nextTeamOpening(now: Date = new Date()): Date {
  const ist = new Date(now.getTime() + 330 * 60_000);
  const sameDay = ist.getUTCHours() < TEAM_HOURS.open;
  return new Date(
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + (sameDay ? 0 : 1), TEAM_HOURS.open, 0) -
      330 * 60_000,
  );
}

/**
 * Where an open ticket stands for MDG, in the words the inbox uses. Decided here,
 * once, for the server's counts and the admin's list alike.
 *
 * - `closed`  — resolved.
 * - `on_it`   — a person's "on it until" time is still ahead.
 * - `late`    — the dealer has waited `TICKET_LATE_AFTER_MINUTES`, or an "on it"
 *               time passed with no update since it was made.
 * - `new`     — nobody at MDG has done anything with it yet.
 * - `waiting` — the dealer wrote after MDG's last reply.
 * - `replied` — MDG spoke last; nothing is owed right now.
 */
export type TicketDeskState = 'new' | 'on_it' | 'waiting' | 'late' | 'replied' | 'closed';

export function ticketDeskState(
  t: Pick<TicketView, 'state' | 'promise' | 'lastPersonAt' | 'dealerWaitingSince' | 'ownerName'>,
  now: Date = new Date(),
): TicketDeskState {
  if (t.state === 'RESOLVED') return 'closed';
  if (promiseActive(t.promise?.until, now)) return 'on_it';
  const lastPerson = t.lastPersonAt ? new Date(t.lastPersonAt).getTime() : 0;
  if (t.promise?.until && lastPerson <= new Date(t.promise.setAt).getTime()) return 'late';
  if (t.dealerWaitingSince) {
    const waited = now.getTime() - new Date(t.dealerWaitingSince).getTime();
    if (waited >= TICKET_LATE_AFTER_MINUTES * 60_000) return 'late';
  }
  if (!t.lastPersonAt && !t.promise && !t.ownerName) return 'new';
  if (t.dealerWaitingSince) return 'waiting';
  return 'replied';
}

export const TICKET_DESK_STATE_LABEL: Record<TicketDeskState, string> = {
  new: 'New',
  on_it: 'On it',
  waiting: 'Waiting',
  late: 'Late',
  replied: 'Replied',
  closed: 'Closed',
};

export const TICKET_DESK_STATE_TONE: Record<TicketDeskState, TicketTone> = {
  new: 'warning',
  on_it: 'info',
  waiting: 'warning',
  late: 'danger',
  replied: 'neutral',
  closed: 'success',
};

/** The order the Tickets list shows them in: what needs a person first. */
export const TICKET_DESK_STATE_RANK: Record<TicketDeskState, number> = {
  late: 0,
  new: 1,
  waiting: 2,
  on_it: 3,
  replied: 4,
  closed: 5,
};

/** Does this state count toward the inbox badge ("needs us")? */
export function ticketNeedsUs(state: TicketDeskState): boolean {
  return state === 'new' || state === 'waiting' || state === 'late';
}

/**
 * The pinned bar under the dealer's chat header: which ticket it shows, and how.
 * `null` is no bar. One ticket is open per chat; with none open, the most recently
 * closed one shows "Done ✓" for `TICKET_CLOSED_BAR_HOURS`.
 */
export type TicketBarPhase = 'new' | 'night' | 'looking' | 'working' | 'late' | 'closed';

export function ticketBarPhase(
  t: Pick<
    TicketDealerView,
    'state' | 'seen' | 'promiseUntil' | 'updatedAfterPromise' | 'teamReminded' | 'resolvedAt'
  >,
  now: Date = new Date(),
): TicketBarPhase | null {
  if (t.state === 'RESOLVED') {
    const at = t.resolvedAt ? new Date(t.resolvedAt).getTime() : 0;
    return now.getTime() - at <= TICKET_CLOSED_BAR_HOURS * 3_600_000 ? 'closed' : null;
  }
  if (promiseActive(t.promiseUntil, now)) return 'working';
  // "Team reminded" only once it is true: the line and the team's alert go out
  // `PROMISE_TEAM_REMINDER_MINUTES` after the time (later still at night).
  if (t.promiseUntil && !t.updatedAfterPromise && t.teamReminded) return 'late';
  if (!t.seen) return insideTeamHours(now) ? 'new' : 'night';
  return 'looking';
}

/** The ticket the bar is about: the open one, else the newest closed one still inside the bar's window. */
export function ticketForBar<T extends Pick<TicketDealerView, 'state' | 'resolvedAt' | 'raisedAt'>>(
  tickets: readonly T[] | undefined,
  now: Date = new Date(),
): T | undefined {
  const list = tickets ?? [];
  const open = list.find((t) => t.state === 'OPEN');
  if (open) return open;
  return list
    .filter(
      (t) =>
        t.state === 'RESOLVED' &&
        t.resolvedAt &&
        now.getTime() - new Date(t.resolvedAt).getTime() <= TICKET_CLOSED_BAR_HOURS * 3_600_000,
    )
    .sort((a, b) => new Date(b.resolvedAt!).getTime() - new Date(a.resolvedAt!).getTime())[0];
}

/**
 * The bar's words. `{when}` is the promised time (`promiseTimeText`).
 * Written as the team's own note: "we", not "Sent to the MDG team" or "team reminded".
 * No ticket number leads it: a helpdesk number tells the dealer a machine raised it.
 */
export const TICKET_BAR_TEXT: Record<TicketBarPhase, DealerWords> = {
  new: { en: 'We have your message', hi: 'आपकी बात हमें मिल गई है', hl: 'Aapki baat humein mil gayi hai' },
  night: {
    en: 'We will look at this from 9 am',
    hi: 'हम सुबह 9 बजे से देखेंगे',
    hl: 'Hum subah 9 baje se dekhenge',
  },
  looking: { en: 'We are looking at it', hi: 'हम देख रहे हैं', hl: 'Hum dekh rahe hain' },
  working: {
    en: 'We are on it · update by {when}',
    hi: 'हम इस पर काम कर रहे हैं · {when} तक अपडेट',
    hl: 'Hum is par kaam kar rahe hain · {when} tak update',
  },
  late: {
    en: 'Taking a little longer than we said',
    hi: 'थोड़ा और समय लग रहा है',
    hl: 'Thoda aur time lag raha hai',
  },
  closed: { en: 'Done ✓', hi: 'पूरा हुआ ✓', hl: 'Pura hua ✓', or: 'ହୋଇଗଲା ✓' },
};

/** "हम इस पर काम कर रहे हैं · आज शाम 6 बजे तक अपडेट" — the whole bar line, with no ticket number. */
export function ticketBarText(
  t: Pick<TicketDealerView, 'promiseUntil'>,
  phase: TicketBarPhase,
  lang: DealerLang,
  now: Date = new Date(),
): string {
  const words = sayIn(TICKET_BAR_TEXT[phase], lang);
  const when = t.promiseUntil ? promiseTimeText(t.promiseUntil, lang, now) : '';
  return words.replace('{when}', when);
}
