import { describe, expect, it } from 'vitest';

import { DEALER_LANGS, DEALER_LANGUAGES, type DealerLang } from '@dk/shared';

import {
  ANNOUNCEMENT_ODIA_NOTE,
  DEALER_LANG_CHOICES,
  DEALER_LANG_NAMES,
  languagesNote,
  odiaPatch,
  odiaText,
  scriptLangOf,
} from './dealerLangs';

describe('the languages an admin can pick for a person', () => {
  it('lists all thirteen, in the shared order, each with a label', () => {
    expect(DEALER_LANGS).toEqual(['hi', 'hl', 'en', 'bn', 'mr', 'te', 'ta', 'gu', 'ur', 'kn', 'or', 'ml', 'pa']);
    expect(Object.keys(DEALER_LANG_CHOICES)).toEqual([...DEALER_LANGS]);
    for (const code of DEALER_LANGS) expect(DEALER_LANG_CHOICES[code].length).toBeGreaterThan(2);
  });

  it('shows Odia with its own name, exactly as the app spells it', () => {
    expect(DEALER_LANG_CHOICES.or).toBe(`Odia (${DEALER_LANGUAGES.or.name})`);
    expect(DEALER_LANG_NAMES.or).toBe('Odia');
  });
});

describe('optional Odia boxes', () => {
  it('leaves an empty box out and trims a filled one', () => {
    expect(odiaText(undefined)).toBeUndefined();
    expect(odiaText('   ')).toBeUndefined();
    expect(odiaText('  ଫଟୋ ପଠାନ୍ତୁ ')).toBe('ଫଟୋ ପଠାନ୍ତୁ');
  });

  it('sends nothing when an update did not touch the box, the words when it did, "" to clear', () => {
    expect(odiaPatch('', undefined)).toBeUndefined();
    expect(odiaPatch(' ଫଟୋ ', 'ଫଟୋ')).toBeUndefined();
    expect(odiaPatch('ନୂଆ ଲେବଲ୍', 'ଫଟୋ')).toBe('ନୂଆ ଲେବଲ୍');
    expect(odiaPatch('', 'ଫଟୋ')).toBe('');
    expect(odiaPatch('ଫଟୋ', undefined)).toBe('ଫଟୋ');
  });
});

describe('scriptLangOf', () => {
  it('marks Devanagari as Hindi and Odia letters as Odia, and nothing else', () => {
    expect(scriptLangOf('आज की रिपोर्ट')).toBe('hi');
    expect(scriptLangOf('ଆଜିର ରିପୋର୍ଟ')).toBe('or');
    // Odia ends its sentences with the same danda as Hindi: that alone must not make it Hindi.
    expect(scriptLangOf('ଆଜିର ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ।')).toBe('or');
    expect(scriptLangOf("Today's report")).toBeUndefined();
    expect(scriptLangOf('')).toBeUndefined();
    expect(scriptLangOf(null)).toBeUndefined();
  });
});

describe('languagesNote', () => {
  const all = { hi: 'a', hl: 'b', en: 'c', or: 'd' } as const;

  it('says nothing for a message that was never stored per language', () => {
    expect(languagesNote({})).toBeNull();
    expect(languagesNote({ bodyByLang: {} })).toBeNull();
  });

  it('says a notice was written in every language, Odia included', () => {
    expect(languagesNote({ bodyByLang: all })).toBe(
      "Written for every reader's language: Hindi, Hinglish, English, Odia.",
    );
  });

  it('says what was typed and who got a machine translation', () => {
    expect(languagesNote({ bodyByLang: all, bodyLang: 'en' as DealerLang })).toBe(
      'Typed in English. Machine-translated for Hindi, Hinglish, Odia readers. Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Malayalam, Punjabi readers see it as typed.',
    );
    expect(languagesNote({ bodyByLang: { en: 'c', hi: 'a' }, bodyLang: 'en' })).toBe(
      'Typed in English. Machine-translated for Hindi readers. Hinglish, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi readers see it as typed.',
    );
  });
});

describe('what the announcement page tells the admin', () => {
  it('says Odia readers get the words as written', () => {
    expect(ANNOUNCEMENT_ODIA_NOTE).toMatch(/Odia/);
    expect(ANNOUNCEMENT_ODIA_NOTE).toMatch(/exactly as you write/);
  });
});
