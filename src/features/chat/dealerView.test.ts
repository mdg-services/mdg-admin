import { describe, expect, it } from 'vitest';

import { DEALER_LANGUAGES, type Message } from '@dk/shared';

import {
  DEALER_WORD_KEYS,
  GST_STATE_OR,
  bubbleTime,
  dayChipLabel,
  dealerWord,
  guessDealerLang,
  longDay,
  pairLang,
  shortDay,
} from './dealerView';

/** A system notice as the inbox receives it. */
function notice(body: string, createdAt: string): Message {
  return { id: createdAt, system: true, body, createdAt } as unknown as Message;
}

const ODIA = /[\u0B00-\u0B7F]/;
// The danda (U+0964) ends Odia sentences too, so it is not counted as a Hindi letter.
const DEVANAGARI = /[\u0900-\u0963\u0966-\u097F]/;
const ODIA_DIGITS = /[\u0B66-\u0B6F]/;
const placeholders = (text: string) => (text.match(/\{[a-z]+\}/g) ?? []).sort();

describe('the thread, drawn for an Odia reader', () => {
  it('has an Odia line for every string the thread draws', () => {
    expect(DEALER_WORD_KEYS.length).toBeGreaterThan(40);
    for (const key of DEALER_WORD_KEYS) {
      const or = dealerWord('or', key);
      expect(or, key).not.toBe('');
      // Only a bare brand name ("MDG") is allowed to stay in Latin letters.
      if (or !== 'MDG') expect(ODIA.test(or), key).toBe(true);
      expect(DEVANAGARI.test(or), key).toBe(false);
      expect(ODIA_DIGITS.test(or), key).toBe(false);
      // Every {placeholder} of the English survives, so the value still lands.
      expect(placeholders(or), key).toEqual(placeholders(dealerWord('en', key)));
    }
  });

  it('fills the placeholders in Odia', () => {
    expect(dealerWord('or', 'portalTitle', { portal: 'SDMS' })).toBe('SDMS ଲଗଇନ୍');
    expect(dealerWord('or', 'billLine', { amount: '₹3,540', date: '2 ନଭେମ୍ବର' })).toBe(
      'ବିଲ୍: ₹3,540 · ଶେଷ ତାରିଖ 2 ନଭେମ୍ବର',
    );
  });

  it('keeps Hindi and English exactly as they were', () => {
    expect(dealerWord('hi', 'today')).toBe('आज');
    expect(dealerWord('en', 'today')).toBe('Today');
    expect(dealerWord('en', 'portalSavedOn', { date: '28 Oct' })).toBe('Saved · 28 Oct');
  });

  it('reads the English column of a Hindi/English-only table', () => {
    expect(pairLang('or')).toBe('en');
    expect(pairLang('hi')).toBe('hi');
    expect(pairLang('en')).toBe('en');
  });

  it('names Odisha in Odia', () => {
    expect(GST_STATE_OR['21']).toBe('ଓଡ଼ିଶା');
    expect(Object.keys(GST_STATE_OR).length).toBeGreaterThan(35);
  });
});

// Two notices that quote a name in the other script. Each half is its own literal, so the
// script checker (which forbids Hindi letters inside an Odia string) can tell this is on purpose.
const ODIA_SENTENCE = 'ଆପଣଙ୍କ ଖାତା ସେଭ୍ ହୋଇଛି, ଧନ୍ୟବାଦ ରାମ ';
const HINDI_NAME = 'जी';
const HINDI_SENTENCE = 'आपका रिपोर्ट तैयार है, धन्यवाद ';
const ODIA_NAME = 'ଓଡ଼ିଶା';

describe('guessDealerLang', () => {
  it('reads Odia from an Odia notice', () => {
    expect(
      guessDealerLang([notice('ଆଜିର DSR ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ। ମୋଟ ବିକ୍ରି 8,450 ଲିଟର।', '2026-11-20T10:00:00Z')]),
    ).toBe('or');
  });

  it('still reads Hindi, English and the Hindi default', () => {
    expect(guessDealerLang([notice('आज की DSR रिपोर्ट तैयार है।', '2026-11-20T10:00:00Z')])).toBe('hi');
    expect(guessDealerLang([notice("Today's DSR report is ready.", '2026-11-20T10:00:00Z')])).toBe('en');
    expect(guessDealerLang([])).toBe('hi');
  });

  it('lets the newest notice decide, and skips the English "Resolved" line', () => {
    expect(
      guessDealerLang([
        notice('आज की DSR रिपोर्ट तैयार है।', '2026-11-19T10:00:00Z'),
        notice('ଆଜିର ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ।', '2026-11-20T10:00:00Z'),
        notice('Resolved — DSR', '2026-11-21T10:00:00Z'),
      ]),
    ).toBe('or');
  });

  it('goes by the script with more letters when a notice quotes a name in the other', () => {
    expect(guessDealerLang([notice(`${ODIA_SENTENCE}${HINDI_NAME}`, '2026-11-20T10:00:00Z')])).toBe('or');
    expect(guessDealerLang([notice(`${HINDI_SENTENCE}${ODIA_NAME}`, '2026-11-20T10:00:00Z')])).toBe('hi');
  });
});

describe('days and clocks in Odia', () => {
  // Built from local parts, so the check does not depend on the computer's time zone.
  const now = new Date(2026, 10, 21, 12, 0);
  const at = (y: number, m: number, d: number) => new Date(y, m, d, 9, 30).toISOString();

  it('says today and yesterday in Odia', () => {
    expect(dayChipLabel(at(2026, 10, 21), 'or', now)).toBe('ଆଜି');
    expect(dayChipLabel(at(2026, 10, 20), 'or', now)).toBe('ଗତକାଲି');
  });

  it('spells a weekday inside the week, and the full date after it, from the shared names', () => {
    // 18 Nov 2026 is a Wednesday.
    expect(dayChipLabel(at(2026, 10, 18), 'or', now)).toBe('ବୁଧବାର');
    expect(dayChipLabel(at(2026, 9, 14), 'or', now)).toBe('14 ଅକ୍ଟୋବର 2026');
  });

  it('writes a short and a long day with the day first, Latin digits', () => {
    expect(shortDay(at(2026, 9, 28), 'or', now)).toBe('28 ଅକ୍ଟୋବର');
    expect(shortDay(at(2025, 11, 5), 'or', now)).toBe('5 ଡିସେମ୍ବର 2025');
    expect(longDay('2026-11-02', 'or')).toBe('2 ନଭେମ୍ବର');
    expect(longDay('nonsense', 'or')).toBe('');
  });

  it('leaves the Hindi and English days alone', () => {
    expect(dayChipLabel(at(2026, 10, 21), 'hi', now)).toBe('आज');
    expect(longDay('2026-11-02', 'en')).toBe('2 November');
  });

  it('prints a bubble clock with digits', () => {
    // The same Latin clock the dealer app prints for an Odia reader: "12:35 pm", never "PM" or Odia day-part words.
    expect(bubbleTime(new Date(2026, 10, 21, 12, 35).toISOString(), 'or')).toBe(
      bubbleTime(new Date(2026, 10, 21, 12, 35).toISOString(), 'en'),
    );
    expect(bubbleTime(new Date(2026, 10, 21, 12, 35).toISOString(), 'or')).toMatch(/^12:35\s?pm$/);
    expect(bubbleTime('not a date', 'or')).toBe('');
  });
});

describe('the language list', () => {
  it('still names Odia in its own script', () => {
    expect(DEALER_LANGUAGES.or.script).toBe('orya');
    expect(DEALER_LANGUAGES.or.fallback).toBe('en');
  });
});

/* ── main: the Resolve notice never decides the app language ── */
const note = (body: string, createdAt: string): Message =>
  ({ id: createdAt, system: true, body, createdAt }) as unknown as Message;

describe('guessDealerLang — the resolve notice never decides the app language', () => {
  const hindi = note('आज की DSR तैयार है।', '2026-11-20T05:00:00.000Z');

  it('skips the notice an admin\'s Resolve posts now ("This is done: …", "We have finished this.")', () => {
    expect(guessDealerLang([hindi, note('This is done: DSR.', '2026-11-21T05:00:00.000Z')])).toBe('hi');
    expect(guessDealerLang([hindi, note('We have finished this.', '2026-11-21T05:00:00.000Z')])).toBe('hi');
  });

  it('still skips the older "Resolved — …" line on threads resolved before the wording changed', () => {
    expect(guessDealerLang([hindi, note('Resolved — DSR', '2026-11-21T05:00:00.000Z')])).toBe('hi');
  });

  it('lets an ordinary English notice decide', () => {
    expect(guessDealerLang([hindi, note('The DSR for 22 Nov is ready.', '2026-11-21T05:00:00.000Z')])).toBe('en');
  });

  it('defaults to Hindi with nothing to go by', () => {
    expect(guessDealerLang([note('This is done: DSR.', '2026-11-21T05:00:00.000Z')])).toBe('hi');
    expect(guessDealerLang([])).toBe('hi');
  });
});
