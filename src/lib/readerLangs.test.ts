import { describe, expect, it } from 'vitest';

import { DEALER_LANGS, type DealerLang, type Message, type User } from '@dk/shared';

import {
  LANG_FILTER_OPTIONS,
  NOT_TRANSLATED_SHOWN_FOR_MS,
  TRANSLATION_WAIT_MS,
  applyTranslated,
  chatReaders,
  chipSpeech,
  chipText,
  chipTitle,
  composerNote,
  filterByLang,
  groupState,
  isReadingMember,
  langChosenNote,
  langFilterLabel,
  langGroups,
  msUntilNotTranslated,
  optionalLangsOf,
  parseLangFilter,
  readerOf,
  readersOfDealer,
  sentInLines,
  ticketReaders,
  unplacedNote,
  verdictOf,
  type LangReader,
  type ReadersLookup,
} from './readerLangs';

/*
 * Who reads what, as the team's screens show it. Fake people with hi, hl, en, or, bn and ur, and one
 * who never chose (no `lang`, no `langChosenAt`): the chip must say "default" for them in words.
 */

const user = (id: string, extra: Partial<User> = {}): User =>
  ({
    id,
    name: `Person ${id}`,
    role: 'dealer-owner',
    status: 'ACTIVE',
    archivedAt: null,
    ...extra,
  }) as unknown as User;

const reader = (id: string, lang: DealerLang, chosen = true): LangReader => ({
  userId: id,
  name: `Person ${id}`,
  lang,
  chosen,
});

describe('readerOf', () => {
  it('reads the language the person chose, and says it was chosen', () => {
    expect(readerOf(user('u1', { lang: 'bn', langChosenAt: '2026-11-27T10:00:00.000Z' }))).toMatchObject({
      userId: 'u1',
      lang: 'bn',
      chosen: true,
    });
  });

  it('reads Hindi, and says it was NOT chosen, for a login that never picked', () => {
    // No `lang` and no `langChosenAt`: the dealer's app opens in Hindi and asks once.
    expect(readerOf(user('u2'))).toMatchObject({ lang: 'hi', chosen: false });
    expect(readerOf(user('u3', { langChosenAt: null }))).toMatchObject({ lang: 'hi', chosen: false });
  });

  it('keeps a language that was set by the team but never picked by the person as a default one', () => {
    expect(readerOf(user('u4', { lang: 'ur' }))).toMatchObject({ lang: 'ur', chosen: false });
  });

  it('reads Hindi for a code this build does not know (a server newer than the page)', () => {
    expect(readerOf(user('u5', { lang: 'xx' as DealerLang, langChosenAt: '2026-11-27T10:00:00.000Z' })).lang).toBe(
      'hi',
    );
  });
});

describe('who reads an outlet', () => {
  it('leaves out platform admins, suspended, archived, deleted and wiped people', () => {
    const readers = readersOfDealer([
      user('owner', { lang: 'or' }),
      user('manager', { role: 'dealer-staff', lang: 'ur' }),
      user('admin', { role: 'admin' }),
      user('susp', { status: 'SUSPENDED' }),
      user('arch', { archivedAt: '2026-11-01T00:00:00.000Z' }),
      user('del', { deletionRequestedAt: '2026-11-01T00:00:00.000Z' }),
      user('wiped', { personalDataWipedAt: '2026-11-01T00:00:00.000Z' }),
    ]);
    expect(readers.map((r) => r.userId)).toEqual(['owner', 'manager']);
    expect(isReadingMember(user('x'))).toBe(true);
    expect(isReadingMember(user('x', { role: 'admin' }))).toBe(false);
  });

  it('takes a support chat from its one owner and a group from its participants', () => {
    const all = [reader('o1', 'bn'), reader('o2', 'en'), reader('m1', 'ur')];
    expect(chatReaders({ userId: 'o1' }, all).map((r) => r.userId)).toEqual(['o1']);
    expect(
      chatReaders({ userId: 'o1', participantUserIds: ['o1', 'o2', 'm1'] }, all).map((r) => r.userId),
    ).toEqual(['o1', 'o2', 'm1']);
    // A participant the member list does not hold (suspended, removed) is left out.
    expect(chatReaders({ userId: 'o1', participantUserIds: ['o1', 'gone'] }, all).map((r) => r.userId)).toEqual(['o1']);
  });

  it('puts a ticket under the person who asked, else under everybody at the outlet', () => {
    const all = [reader('o1', 'bn'), reader('m1', 'ur')];
    expect(ticketReaders({ askedBy: { userId: 'm1' } } as never, all).map((r) => r.userId)).toEqual(['m1']);
    expect(ticketReaders({ askedBy: { userId: 'left' } } as never, all).map((r) => r.userId)).toEqual(['o1', 'm1']);
  });
});

describe('language chips', () => {
  it('groups the readers by distinct language, in the registry order', () => {
    const groups = langGroups([
      reader('a', 'ur'),
      reader('b', 'hi'),
      reader('c', 'ur'),
      reader('d', 'bn'),
      reader('e', 'en'),
    ]);
    expect(groups.map((g) => g.lang)).toEqual(['hi', 'en', 'bn', 'ur']);
    expect(groups.find((g) => g.lang === 'ur')!.readers.map((r) => r.userId)).toEqual(['a', 'c']);
    expect(langGroups([])).toEqual([]);
  });

  it('writes the chip in the language’s own name, never translated', () => {
    expect(chipText('bn')).toBe('বাংলা');
    expect(chipText('ur')).toBe('اردو');
    expect(chipText('or')).toBe('ଓଡ଼ିଆ');
    expect(chipText('hl')).toBe('Hinglish');
  });

  it('tells the English name and “chosen by the dealer” in the tooltip', () => {
    const [g] = langGroups([reader('a', 'bn', true)]);
    expect(chipTitle(g!)).toBe('Bengali · chosen by the dealer');
    expect(groupState(g!)).toBe('chosen');
  });

  it('tells “default, not chosen yet” for a login that never chose', () => {
    const [g] = langGroups([reader('a', 'hi', false)]);
    expect(chipTitle(g!)).toBe('Hindi · default, not chosen yet');
    expect(groupState(g!)).toBe('default');
  });

  it('names who is in the group when the row does not, and says person by person when they differ', () => {
    const [g] = langGroups([reader('a', 'ur', true), reader('b', 'ur', false)]);
    expect(groupState(g!)).toBe('mixed');
    expect(chipTitle(g!, { names: true })).toBe(
      'Urdu (Person a, Person b) · Person a: chosen by the dealer; Person b: default, not chosen yet',
    );
    const [one] = langGroups([reader('a', 'or', true)]);
    expect(chipTitle(one!, { names: true })).toBe('Odia (Person a) · chosen by the dealer');
  });

  it('gives a screen reader the English name, not the script it cannot pronounce', () => {
    const [g] = langGroups([reader('a', 'bn', true)]);
    expect(chipSpeech(g!)).toBe('Reads Bengali, chosen by the dealer');
    const [d] = langGroups([reader('a', 'hi', false)]);
    expect(chipSpeech(d!)).toBe('Reads Hindi, default, not chosen yet');
  });

  it('says when the person chose, or that they have not yet', () => {
    expect(langChosenNote({ langChosenAt: '2026-11-27T10:00:00.000Z' }, () => '27 Nov 2026')).toBe(
      'Chosen by the dealer on 27 Nov 2026.',
    );
    expect(langChosenNote({ langChosenAt: null })).toMatch(/^Not chosen yet/);
    expect(langChosenNote({})).toMatch(/^Not chosen yet/);
  });
});

describe('the language filter', () => {
  it('lists All, then each of the registry’s languages in its order', () => {
    expect(LANG_FILTER_OPTIONS[0]).toEqual({ value: '', label: 'All languages' });
    expect(LANG_FILTER_OPTIONS.slice(1).map((o) => o.value)).toEqual([...DEALER_LANGS]);
    expect(LANG_FILTER_OPTIONS).toHaveLength(14);
  });

  it('labels each with its English name and its own, once when they are the same', () => {
    expect(langFilterLabel('bn')).toBe('Bengali (বাংলা)');
    expect(langFilterLabel('ur')).toBe('Urdu (اردو)');
    expect(langFilterLabel('hl')).toBe('Hinglish');
    expect(langFilterLabel('en')).toBe('English');
  });

  it('accepts only the registry’s codes from the address', () => {
    expect(parseLangFilter('ur')).toBe('ur');
    expect(parseLangFilter('or')).toBe('or');
    expect(parseLangFilter('xx')).toBeUndefined();
    expect(parseLangFilter('')).toBeUndefined();
    expect(parseLangFilter(null)).toBeUndefined();
    expect(parseLangFilter(undefined)).toBeUndefined();
  });

  const lookups = new Map<string, ReadersLookup>([
    ['d-bn', { state: 'ready', readers: [reader('a', 'bn')] }],
    ['d-hi', { state: 'ready', readers: [reader('b', 'hi', false)] }],
    ['d-mix', { state: 'ready', readers: [reader('c', 'en'), reader('d', 'ur')] }],
    ['d-wait', { state: 'loading' }],
    ['d-bad', { state: 'failed' }],
  ]);
  const rows = [...lookups.keys()].map((dealerId) => ({ dealerId }));
  const verdict = (row: { dealerId: string }, lang: DealerLang) => verdictOf(lookups.get(row.dealerId), lang);

  it('keeps every row, and counts none, when no language is chosen', () => {
    expect(filterByLang(rows, undefined, verdict)).toEqual({ shown: rows, loading: 0, failed: 0 });
  });

  it('keeps the rows that have a reader of the language, and counts the ones it cannot place', () => {
    const urdu = filterByLang(rows, 'ur', verdict);
    expect(urdu.shown.map((r) => r.dealerId)).toEqual(['d-mix']);
    expect(urdu).toMatchObject({ loading: 1, failed: 1 });
    expect(filterByLang(rows, 'hi', verdict).shown.map((r) => r.dealerId)).toEqual(['d-hi']);
    expect(filterByLang(rows, 'ta', verdict).shown).toEqual([]);
  });

  it('can narrow to the readers of one chat, not the whole outlet', () => {
    const lookup: ReadersLookup = { state: 'ready', readers: [reader('a', 'bn'), reader('b', 'ur')] };
    const onlyB = (r: LangReader[]) => r.filter((x) => x.userId === 'b');
    expect(verdictOf(lookup, 'ur', onlyB)).toBe('match');
    expect(verdictOf(lookup, 'bn', onlyB)).toBe('no');
    expect(verdictOf(undefined, 'bn')).toBe('loading');
  });

  it('says plainly how many rows could not be placed', () => {
    const noun = { one: 'dealer', many: 'dealers' };
    expect(unplacedNote({ loading: 0, failed: 0 }, noun)).toBe('');
    expect(unplacedNote({ loading: 1, failed: 0 }, noun)).toBe('Still checking 1 dealer.');
    expect(unplacedNote({ loading: 3, failed: 0 }, noun)).toBe('Still checking 3 dealers.');
    expect(unplacedNote({ loading: 0, failed: 1 }, noun)).toBe('1 dealer could not be checked, so it is not listed.');
    expect(unplacedNote({ loading: 2, failed: 2 }, noun)).toBe(
      'Still checking 2 dealers. 2 dealers could not be checked, so they are not listed.',
    );
  });
});

describe('the note above the reply box', () => {
  it('says nothing for readers of Hindi, Hinglish and English: those chats behave as they always did', () => {
    expect(composerNote([])).toBeNull();
    expect(composerNote([reader('a', 'hi'), reader('b', 'hl'), reader('c', 'en')])).toBeNull();
  });

  it('says the dealer reads the language, and that the words are machine-translated, for one reader', () => {
    expect(composerNote([reader('a', 'bn')])).toEqual({
      text: 'The dealer reads Bengali: your words are translated for them (machine translation, they can see the original)',
      langs: ['bn'],
    });
    expect(composerNote([reader('a', 'or')])!.text).toContain('The dealer reads Odia:');
    expect(composerNote([reader('a', 'ur')])!.langs).toEqual(['ur']);
  });

  it('does not claim the whole chat reads one language when it has readers of several', () => {
    const mixed = composerNote([reader('a', 'bn'), reader('b', 'en')])!;
    expect(mixed.text).toMatch(/^This chat has readers in Bengali:/);
    const two = composerNote([reader('a', 'bn'), reader('b', 'ur'), reader('c', 'hi')])!;
    expect(two.text).toMatch(/^This chat has readers in Bengali and Urdu:/);
    expect(two.langs).toEqual(['bn', 'ur']);
    const three = composerNote([reader('a', 'ta'), reader('b', 'bn'), reader('c', 'or')])!;
    expect(three.text).toMatch(/^This chat has readers in Bengali, Tamil and Odia:/);
  });

  it('lists the optional languages among some readers in the registry order', () => {
    expect(optionalLangsOf([reader('a', 'or'), reader('b', 'hi'), reader('c', 'bn')])).toEqual(['bn', 'or']);
    expect(optionalLangsOf([reader('a', 'hi')])).toEqual([]);
  });
});

describe('what the team is told under a message they typed', () => {
  const T0 = Date.parse('2026-11-27T10:00:00.000Z');
  const sent = (extra: Partial<Message> = {}): Message =>
    ({
      id: 'm1',
      body: 'Please send the tanker today.',
      senderRole: 'admin',
      createdAt: new Date(T0).toISOString(),
      attachments: [],
      ...extra,
    }) as unknown as Message;

  it('shows what the server stored for the language: “Sent in Bengali as …”', () => {
    const m = sent({ bodyLang: 'en', bodyByLang: { en: 'Please send the tanker today.', bn: 'আজ ট্যাঙ্কার পাঠান।' } });
    expect(sentInLines(m, ['bn'], T0 + 5_000)).toEqual([{ kind: 'sent', lang: 'bn', text: 'আজ ট্যাঙ্কার পাঠান।' }]);
  });

  it('says “not translated” at once when the server stored a translation but none for this language', () => {
    // Hindi came through; the Bengali one failed a check and was dropped.
    const m = sent({ bodyLang: 'en', bodyByLang: { en: 'x', hi: 'आज टैंकर भेजें।' } });
    expect(sentInLines(m, ['bn'], T0 + 1_000)).toEqual([{ kind: 'none', lang: 'bn' }]);
  });

  it('says “translating” until the wait is over, then “not translated”', () => {
    const m = sent();
    expect(sentInLines(m, ['ur'], T0 + 1_000)).toEqual([{ kind: 'pending', lang: 'ur' }]);
    expect(sentInLines(m, ['ur'], T0 + TRANSLATION_WAIT_MS - 1)).toEqual([{ kind: 'pending', lang: 'ur' }]);
    expect(sentInLines(m, ['ur'], T0 + TRANSLATION_WAIT_MS)).toEqual([{ kind: 'none', lang: 'ur' }]);
  });

  it('leaves “not translated” off old messages: the thread’s history is not a list of notices', () => {
    expect(sentInLines(sent(), ['ur'], T0 + NOT_TRANSLATED_SHOWN_FOR_MS + 1)).toEqual([]);
    // A translation that did arrive is still shown, however old.
    const done = sent({ bodyLang: 'en', bodyByLang: { en: 'x', ur: 'آج ٹینکر بھیجیں۔' } });
    expect(sentInLines(done, ['ur'], T0 + 3 * NOT_TRANSLATED_SHOWN_FOR_MS)).toHaveLength(1);
  });

  it('gives one line for each optional language of the chat', () => {
    const m = sent({ bodyLang: 'en', bodyByLang: { en: 'x', bn: 'বাংলা লেখা', ur: 'اردو' } });
    expect(sentInLines(m, ['bn', 'ur', 'ta'], T0 + 1_000).map((l) => [l.lang, l.kind])).toEqual([
      ['bn', 'sent'],
      ['ur', 'sent'],
      ['ta', 'none'],
    ]);
  });

  it('says nothing for words typed in that language, the machine’s messages, notices, unsaved or empty ones', () => {
    const bn = sent({ bodyLang: 'bn', bodyByLang: { bn: 'আজ ট্যাঙ্কার পাঠান।' } });
    expect(sentInLines(bn, ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent({ ai: true } as never), ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent({ system: true }), ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent({ id: 'tmp-1' }), ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent({ body: '   ' }), ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent({ senderRole: 'dealer-owner' }), ['bn'], T0)).toEqual([]);
    expect(sentInLines(sent(), [], T0)).toEqual([]);
  });

  it('knows when a “translating” line turns into “not translated”', () => {
    const m = sent();
    const lines = sentInLines(m, ['bn'], T0 + 10_000);
    expect(msUntilNotTranslated(m, lines, T0 + 10_000)).toBe(TRANSLATION_WAIT_MS - 10_000);
    expect(msUntilNotTranslated(m, lines, T0 + TRANSLATION_WAIT_MS + 5)).toBe(0);
    expect(msUntilNotTranslated(m, [{ kind: 'none', lang: 'bn' }], T0)).toBeNull();
    expect(msUntilNotTranslated(m, [], T0)).toBeNull();
  });
});

describe('putting the server’s translation on the cached message', () => {
  const page = (): Message[][] => [
    [
      { id: 'm1', body: 'a' } as unknown as Message,
      { id: 'm2', body: 'b' } as unknown as Message,
    ],
    [{ id: 'm3', body: 'c' } as unknown as Message],
  ];
  const event = {
    conversationId: 'c1',
    messageId: 'm2',
    bodyLang: 'en' as DealerLang,
    bodyByLang: { en: 'b', bn: 'বি' },
  };

  it('sets it on the message the event names, and changes nothing in place', () => {
    const before = page();
    const after = applyTranslated(before, event);
    expect(after).not.toBe(before);
    expect(after[0]![1]).toMatchObject({ id: 'm2', bodyLang: 'en', bodyByLang: { en: 'b', bn: 'বি' } });
    expect(before[0]![1]).not.toHaveProperty('bodyByLang');
    // The messages the event does not name are the same objects, so nothing else re-renders.
    expect(after[0]![0]).toBe(before[0]![0]);
    expect(after[1]![0]).toBe(before[1]![0]);
  });

  it('returns the SAME pages for a repeat, or for a message this thread does not hold', () => {
    const once = applyTranslated(page(), event);
    expect(applyTranslated(once, event)).toBe(once);
    const before = page();
    expect(applyTranslated(before, { ...event, messageId: 'elsewhere' })).toBe(before);
  });

  it('takes a changed translation for the same message', () => {
    const once = applyTranslated(page(), event);
    const twice = applyTranslated(once, { ...event, bodyByLang: { en: 'b', bn: 'বি', ur: 'بی' } });
    expect(twice).not.toBe(once);
    expect(twice[0]![1]!.bodyByLang).toMatchObject({ ur: 'بی' });
  });
});
