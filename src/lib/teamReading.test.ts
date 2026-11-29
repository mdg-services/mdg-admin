import { describe, expect, it } from 'vitest';

import type { Message } from '@dk/shared';

import {
  applyTeamReading,
  NO_READING_AFTER_MS,
  readingIsMissing,
  teamPreviewOf,
  teamReadingLabels,
  voiceNotHeardIsMissing,
  voiceReadingIsMissing,
} from './teamReading';

const msg = (id: string, extra: Partial<Message> = {}): Message =>
  ({
    id,
    conversationId: 'c1',
    senderId: 'u1',
    senderRole: 'dealer-owner',
    body: 'ଟାଙ୍କ ଖାଲି',
    attachments: [],
    createdAt: '2026-11-21T10:00:00.000Z',
    ...extra,
  }) as unknown as Message;

describe('a message in any optional language that will get no reading', () => {
  const NOW = Date.parse('2026-11-28T12:00:00.000Z');
  const old = new Date(NOW - NO_READING_AFTER_MS - 1000).toISOString();
  // "The tank is empty" in each script an optional language is written in.
  const TYPED: ReadonlyArray<readonly [string, string]> = [
    ['Bengali', '\u099F\u09CD\u09AF\u09BE\u0999\u09CD\u0995 \u0996\u09BE\u09B2\u09BF'],
    ['Telugu', '\u0C1F\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C4D \u0C16\u0C3E\u0C33\u0C40'],
    ['Tamil', '\u0B9F\u0BC7\u0B99\u0BCD\u0B95\u0BCD \u0B95\u0BBE\u0BB2\u0BBF'],
    ['Gujarati', '\u0A9F\u0ABE\u0A82\u0A95\u0AC0 \u0A96\u0ABE\u0AB2\u0AC0'],
    ['Urdu', '\u0679\u06CC\u0646\u06A9 \u062E\u0627\u0644\u06CC \u06C1\u06D2'],
    ['Kannada', '\u0C9F\u0CCD\u0CAF\u0CBE\u0C82\u0C95\u0CCD \u0C96\u0CBE\u0CB2\u0CBF'],
    ['Malayalam', '\u0D1F\u0D3E\u0D19\u0D4D\u0D15\u0D4D \u0D36\u0D42\u0D28\u0D4D\u0D2F\u0D02'],
    ['Punjabi', '\u0A1F\u0A48\u0A02\u0A15 \u0A16\u0A3E\u0A32\u0A40'],
  ];

  it.each(TYPED)('is flagged for %s, as it is for Odia', (_name, body) => {
    expect(readingIsMissing(msg('m1', { createdAt: old, body }), NOW)).toBe(true);
    expect(readingIsMissing(msg('m1', { createdAt: old, body, teamReading: { en: 'x', from: 'bn' } }), NOW)).toBe(false);
  });

  it.each(TYPED)('flags a %s voice note whose words got no reading', (_name, transcript) => {
    const note = { storageKey: 'k1', filename: 'n.webm', contentType: 'audio/webm', size: 1, kind: 'audio', transcript };
    expect(voiceReadingIsMissing(msg('m1', { createdAt: old, attachments: [note] as unknown as Message['attachments'] }), NOW)).toBe(true);
  });

  it('does not flag Devanagari (Hindi as often as Marathi: only the server knows who typed it), Latin letters or digits', () => {
    expect(readingIsMissing(msg('m1', { createdAt: old, body: '\u091F\u0902\u0915\u0940 \u0916\u093E\u0932\u0940 \u0939\u0948' }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, body: 'tanki khali' }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, body: '\u09E7\u09E8,\u09E6\u09E6\u09E6' }), NOW)).toBe(false);
  });

  it('flags a voice note nobody listened to for a dealer of any optional language, and for no base language', () => {
    const bare = { storageKey: 'k1', filename: 'n.webm', contentType: 'audio/webm', size: 1, kind: 'audio' };
    const m = msg('m1', { createdAt: old, attachments: [bare] as unknown as Message['attachments'] });
    for (const lang of ['or', 'bn', 'mr', 'te', 'ta', 'gu', 'ur', 'kn', 'ml', 'pa'] as const) {
      expect([lang, voiceNotHeardIsMissing(m, lang, NOW)]).toEqual([lang, true]);
    }
    for (const lang of ['hi', 'hl', 'en'] as const) {
      expect([lang, voiceNotHeardIsMissing(m, lang, NOW)]).toEqual([lang, false]);
    }
  });

  it('names the language the reading is from, from the registry', () => {
    expect(teamReadingLabels('bn').translated).toBe('Machine translation from Bengali \u00B7 may be wrong \u00B7 See original');
    expect(teamReadingLabels('ur').original).toBe('Original (Urdu) \u00B7 See translation');
  });
});

const ev = { conversationId: 'c1', messageId: 'm2', en: 'The tank is empty', from: 'or' as const };

describe('putting the English reading on a message in the open thread', () => {
  it('puts it on the message the event names, and only that one', () => {
    const pages = [[msg('m1'), msg('m2')], [msg('m3')]];
    const next = applyTeamReading(pages, ev);
    expect(next[0]![1]!.teamReading).toEqual({ en: 'The tank is empty', from: 'or' });
    expect(next[0]![0]!.teamReading).toBeUndefined();
    expect(next[1]![0]!.teamReading).toBeUndefined();
    // The dealer's own words are never replaced.
    expect(next[0]![1]!.body).toBe('ଟାଙ୍କ ଖାଲି');
    // Nothing changed in place.
    expect(pages[0]![1]!.teamReading).toBeUndefined();
  });

  it('is idempotent: the same reading again gives back the same array', () => {
    const once = applyTeamReading([[msg('m2')]], ev);
    expect(applyTeamReading(once, ev)).toBe(once);
  });

  it('gives back the same array for a message this thread does not hold, and for an empty reading', () => {
    const pages = [[msg('m1')]];
    expect(applyTeamReading(pages, ev)).toBe(pages);
    expect(applyTeamReading([[msg('m2')]], { ...ev, en: '   ' })).toEqual([[msg('m2')]]);
  });

  it('replaces an older reading with a newer one', () => {
    const first = applyTeamReading([[msg('m2')]], ev);
    const second = applyTeamReading(first, { ...ev, en: 'The tank is empty now' });
    expect(second[0]![0]!.teamReading?.en).toBe('The tank is empty now');
  });
});

const note = (storageKey: string, extra: Record<string, unknown> = {}) => ({
  storageKey,
  filename: `${storageKey}.webm`,
  contentType: 'audio/webm',
  size: 1000,
  kind: 'audio' as const,
  transcript: 'ଟାଙ୍କ ଖାଲି',
  ...extra,
});

describe('putting the English reading of a voice note on the note', () => {
  const voiceEv = { ...ev, storageKey: 'k2' };

  it('goes on the note the event names, not on the message, and leaves another note alone', () => {
    const m = msg('m2', { body: '', attachments: [note('k1'), note('k2')] });
    const next = applyTeamReading([[m]], voiceEv);
    expect(next[0]![0]!.attachments[1]!.transcriptTeam).toEqual({ en: 'The tank is empty', from: 'or' });
    expect(next[0]![0]!.attachments[0]!.transcriptTeam).toBeUndefined();
    expect(next[0]![0]!.teamReading).toBeUndefined();
    // What was heard is never replaced.
    expect(next[0]![0]!.attachments[1]!.transcript).toBe('ଟାଙ୍କ ଖାଲି');
  });

  it('leaves a typed caption’s own reading alone, and the two do not overwrite each other', () => {
    const m = msg('m2', { attachments: [note('k2')], teamReading: { en: 'Please have a look', from: 'or' } });
    const next = applyTeamReading([[m]], voiceEv);
    expect(next[0]![0]!.teamReading?.en).toBe('Please have a look');
    expect(next[0]![0]!.attachments[0]!.transcriptTeam?.en).toBe('The tank is empty');
  });

  it('is idempotent, and ignores a note this message does not hold or one that is not audio', () => {
    const once = applyTeamReading([[msg('m2', { attachments: [note('k2')] })]], voiceEv);
    expect(applyTeamReading(once, voiceEv)).toBe(once);
    const pages = [[msg('m2', { attachments: [note('other')] })]];
    expect(applyTeamReading(pages, voiceEv)).toBe(pages);
    const photo = [[msg('m2', { attachments: [note('k2', { kind: 'image' })] })]];
    expect(applyTeamReading(photo, voiceEv)).toBe(photo);
  });
});

describe('a voice note whose Odia words will get no reading', () => {
  const NOW = Date.parse('2026-11-21T12:00:00.000Z');
  const old = new Date(NOW - NO_READING_AFTER_MS - 1000).toISOString();

  it('is flagged once the message is old enough that none is coming', () => {
    expect(voiceReadingIsMissing(msg('m1', { createdAt: old, attachments: [note('k1')] }), NOW)).toBe(true);
  });

  it('is not flagged while it may still be on its way, with a reading, with no transcript, or when not Odia', () => {
    const fresh = new Date(NOW - 30_000).toISOString();
    expect(voiceReadingIsMissing(msg('m1', { createdAt: fresh, attachments: [note('k1')] }), NOW)).toBe(false);
    expect(
      voiceReadingIsMissing(msg('m1', { createdAt: old, attachments: [note('k1', { transcriptTeam: { en: 'x', from: 'or' } })] }), NOW),
    ).toBe(false);
    expect(voiceReadingIsMissing(msg('m1', { createdAt: old, attachments: [note('k1', { transcript: undefined })] }), NOW)).toBe(false);
    expect(voiceReadingIsMissing(msg('m1', { createdAt: old, attachments: [note('k1', { transcript: 'tank khali hai' })] }), NOW)).toBe(false);
    expect(voiceReadingIsMissing(msg('m1', { createdAt: old, senderRole: 'admin', attachments: [note('k1')] }), NOW)).toBe(false);
  });
});

describe('a voice note nobody listened to', () => {
  const NOW = Date.parse('2026-11-21T12:00:00.000Z');
  const old = new Date(NOW - NO_READING_AFTER_MS - 1000).toISOString();
  const bare = note('k1', { transcript: undefined });

  it('is flagged for an Odia dealer once the message is old: no words, so no reading, and the team cannot hear Odia', () => {
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, attachments: [bare] }), 'or', NOW)).toBe(true);
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, attachments: [note('k1', { transcript: '  ' })] }), 'or', NOW)).toBe(true);
  });

  it('is not flagged for any other language, while fresh, once it has words, or for MDG’s own and pending messages', () => {
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, attachments: [bare] }), 'hi', NOW)).toBe(false);
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: new Date(NOW - 30_000).toISOString(), attachments: [bare] }), 'or', NOW)).toBe(false);
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, attachments: [note('k1')] }), 'or', NOW)).toBe(false);
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, senderRole: 'admin', attachments: [bare] }), 'or', NOW)).toBe(false);
    expect(voiceNotHeardIsMissing(msg('tmp-1', { createdAt: old, attachments: [bare] }), 'or', NOW)).toBe(false);
    expect(voiceNotHeardIsMissing(msg('m1', { createdAt: old, attachments: [note('k1', { kind: 'image', transcript: undefined })] }), 'or', NOW)).toBe(false);
  });
});

describe('the line on the inbox list', () => {
  it('is the English reading while the message it was made from is still the last', () => {
    expect(
      teamPreviewOf({ lastMessagePreview: 'ଟାଙ୍କ ଖାଲି', lastMessagePreviewTeam: { for: 'ଟାଙ୍କ ଖାଲି', text: 'The tank is empty' } }),
    ).toEqual({ text: 'The tank is empty', translated: true });
  });

  it('is the line as stored once a newer message has replaced it', () => {
    expect(
      teamPreviewOf({ lastMessagePreview: 'Thank you', lastMessagePreviewTeam: { for: 'ଟାଙ୍କ ଖାଲି', text: 'The tank is empty' } }),
    ).toEqual({ text: 'Thank you', translated: false });
  });

  it('is the line as stored when there is no reading, and empty when there is no line', () => {
    expect(teamPreviewOf({ lastMessagePreview: 'Hello' })).toEqual({ text: 'Hello', translated: false });
    expect(teamPreviewOf({ lastMessagePreview: '' })).toEqual({ text: '', translated: false });
  });
});

describe('the words around a reading', () => {
  it('says it is a machine translation that may be wrong, names the language, and offers the original', () => {
    expect(teamReadingLabels('or')).toEqual({
      translated: 'Machine translation from Odia · may be wrong · See original',
      original: 'Original (Odia) · See translation',
    });
  });
});

describe('an Odia message that will get no reading', () => {
  const NOW = Date.parse('2026-11-21T12:00:00.000Z');
  const old = new Date(NOW - NO_READING_AFTER_MS - 1000).toISOString();
  const fresh = new Date(NOW - 30_000).toISOString();

  it('is flagged once it is older than the model could still be working on it', () => {
    expect(readingIsMissing(msg('m1', { createdAt: old }), NOW)).toBe(true);
  });

  it('is not flagged while the reading may still be on its way', () => {
    expect(readingIsMissing(msg('m1', { createdAt: fresh }), NOW)).toBe(false);
  });

  it('is not flagged when it has a reading, is MDG’s, a notice, a pending send, or is not Odia', () => {
    expect(readingIsMissing(msg('m1', { createdAt: old, teamReading: { en: 'x', from: 'or' } }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, senderRole: 'admin' }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, system: true }), NOW)).toBe(false);
    expect(readingIsMissing(msg('tmp-1', { createdAt: old }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, body: 'Send the tanker today' }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, body: '12,000 ।' }), NOW)).toBe(false);
    expect(readingIsMissing(msg('m1', { createdAt: old, body: '' }), NOW)).toBe(false);
  });

  it('is flagged for Odia mixed with Hindi, which a first-script guess would miss', () => {
    expect(readingIsMissing(msg('m1', { createdAt: old, body: `ଟାଙ୍କ ଖାଲି, ${'\u0915\u0943\u092A\u092F\u093E \u092D\u0947\u091C\u0947\u0902'}` }), NOW)).toBe(true);
  });
});
