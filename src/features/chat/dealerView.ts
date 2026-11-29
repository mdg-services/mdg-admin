import {
  DEALER_LANGUAGES,
  GST_STATE_NAMES_OR,
  baseLangOf,
  isBaseLang,
  sayIn,
  spelledDate,
  weekdayName,
  type DealerLang,
  type Message,
} from '@dk/shared';

import { mostLettersLangOf } from '@/lib/dealerLangs';

/**
 * What the dealer's app shows, for the inbox thread that draws a conversation
 * the way the dealer sees it.
 *
 * The thread's words (bodies, captions) are the messages' own. The rest — the
 * buttons under a request, the login box, the setup cards, the day chips — is the
 * app's own text, and the app shows it in the dealer's language. These are the app's exact strings (`mdg-client/src/lib/i18n.ts`),
 * copied rather than shared because only the handful the thread draws are needed.
 *
 * Hindi, English and Odia are written here. Every other language (Hinglish, which
 * cannot be told from English by looking at a notice, and the nine more) reads the
 * English line through `sayIn`, as the app's own fallback does. Dates are the one
 * thing drawn in each language's own words: Hindi, Hinglish and English through
 * `Intl`, every other language spelled from the registry's calendar.
 */

export type { DealerLang };

/** One of the thread's strings: Hindi and English always, Odia where it is written. */
export interface ThreadWords {
  readonly hi: string;
  readonly en: string;
  readonly or?: string;
}

/**
 * The two-language pair a table that only has Hindi and English columns reads
 * for this language (Odia reads the English column: the company names and other
 * catalog labels have no Odia form).
 */
export function pairLang(lang: DealerLang): 'hi' | 'en' {
  return baseLangOf(lang);
}

const WORDS = {
  today: { en: 'Today', hi: 'आज', or: 'ଆଜି' },
  yesterday: { en: 'Yesterday', hi: 'कल', or: 'ଗତକାଲି' },
  senderMdg: { en: 'MDG', hi: 'MDG', or: 'MDG' },
  cancel: { en: 'Cancel', hi: 'रद्द करें', or: 'ବାତିଲ୍ କରନ୍ତୁ' },

  askSendPhoto: { en: 'Send photo', hi: 'फ़ोटो भेजें', or: 'ଫଟୋ ପଠାନ୍ତୁ' },
  askChooseFile: { en: 'Choose file', hi: 'फ़ाइल चुनें', or: 'ଫାଇଲ୍ ବାଛନ୍ତୁ' },
  askChooseGallery: { en: 'Choose from gallery', hi: 'गैलरी से चुनें', or: 'ଗ୍ୟାଲେରୀରୁ ବାଛନ୍ତୁ' },
  askSent: {
    en: 'Sent — MDG is checking',
    hi: 'भेज दिया — MDG टीम देख रही है',
    or: 'ପଠାଗଲା — MDG ଯାଞ୍ଚ କରୁଛି',
  },
  askReceived: { en: 'Received', hi: 'मिल गया', or: 'ମିଳିଗଲା' },
  askStateFailed: {
    en: "Couldn't check this just now",
    hi: 'अभी यह जाँच नहीं हो पाया',
    or: 'ଏବେ ଏହା ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ',
  },
  transcript: { en: 'Transcript', hi: 'लिखा हुआ', or: 'ଲିଖିତ ରୂପ' },

  portalTitle: { en: '{portal} login', hi: '{portal} लॉगिन', or: '{portal} ଲଗଇନ୍' },
  portalNeeded: { en: 'Needed', hi: 'बाकी', or: 'ଦରକାର' },
  portalNotNeeded: { en: 'Not needed', hi: 'ज़रूरत नहीं', or: 'ଦରକାର ନାହିଁ' },
  portalSaved: { en: 'Saved', hi: 'मिल गया', or: 'ସେଭ୍ ହୋଇଛି' },
  portalRefused: {
    en: 'Old password not working',
    hi: 'पुराना पासवर्ड नहीं चल रहा',
    or: 'ପୁରୁଣା ପାସୱାର୍ଡ କାମ କରୁ ନାହିଁ',
  },
  portalSavedOn: { en: 'Saved · {date}', hi: 'मिल गया · {date}', or: 'ସେଭ୍ ହୋଇଛି · {date}' },
  portalChange: { en: 'Change', hi: 'बदलें', or: 'ବଦଳାନ୍ତୁ' },
  portalOwnerFills: { en: 'The owner fills this', hi: 'मालिक भरेंगे', or: 'ଏହା ମାଲିକ ଭରିବେ' },
  portalUserId: { en: 'User ID', hi: 'यूज़र आईडी', or: 'ୟୁଜର୍ ID' },
  portalPassword: { en: 'Password', hi: 'पासवर्ड', or: 'ପାସୱାର୍ଡ' },
  portalSave: { en: 'Save', hi: 'सेव करें', or: 'ସେଭ୍ କରନ୍ତୁ' },
  portalKeptSafe: {
    en: 'Kept safe — never shown in the chat',
    hi: 'सुरक्षित रखा जाएगा, चैट में नहीं दिखेगा',
    or: 'ସୁରକ୍ଷିତ ରଖାଯିବ — ଚାଟ୍ ଭିତରେ କେବେ ଦେଖାଯିବ ନାହିଁ',
  },
  portalForgot: { en: 'Forgot password?', hi: 'पासवर्ड भूल गए?', or: 'ପାସୱାର୍ଡ ଭୁଲିଗଲେ?' },
  pickerWemmis: { en: 'eMaaptaul login', hi: 'eMaaptaul लॉगिन', or: 'eMaaptaul ଲଗଇନ୍' },
  pickerApp: { en: 'Dealer Kavach app', hi: 'डीलर कवच ऐप', or: 'Dealer Kavach ଆପ୍' },

  ownerFills: { en: 'The owner fills this', hi: 'मालिक भरेंगे', or: 'ମାଲିକ ଏହା ଭରିବେ' },
  change: { en: 'Change', hi: 'बदलें', or: 'ବଦଳାନ୍ତୁ' },
  filledByMdg: { en: "Filled in by MDG's team", hi: 'MDG की टीम ने भरा', or: 'MDG ଟିମ୍ ଭରିଛି' },
  companyQuestion: {
    en: 'Which company is your petrol pump with?',
    hi: 'आपका पेट्रोल पंप किस कंपनी का है?',
    or: 'ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପ କେଉଁ କମ୍ପାନୀର?',
  },
  companyFirst: {
    en: 'First tell us which company your pump is with, in the company card in this chat.',
    hi: 'पहले इस चैट के कंपनी वाले कार्ड में बताइए कि आपका पंप किस कंपनी का है।',
    or: 'ପ୍ରଥମେ ଏହି ଚାଟର କମ୍ପାନୀ କାର୍ଡରେ ଆପଣଙ୍କ ପମ୍ପ କେଉଁ କମ୍ପାନୀର ତାହା ଆମକୁ କହନ୍ତୁ।',
  },
  companyLocked: {
    en: 'Your services have started, so the company cannot be changed here any more.',
    hi: 'आपकी सेवाएँ शुरू हो चुकी हैं, इसलिए कंपनी अब यहाँ बदली नहीं जा सकती।',
    or: 'ଆପଣଙ୍କ ସେବା ଚାଲୁ ହୋଇଯାଇଛି, ତେଣୁ କମ୍ପାନୀକୁ ଏଠାରେ ଆଉ ବଦଳାଯାଇପାରିବ ନାହିଁ।',
  },
  billName: { en: 'Name on the bill', hi: 'बिल पर नाम', or: 'ବିଲ୍ ଉପରେ ନାମ' },
  billAddress: { en: 'Address (one line)', hi: 'पता (एक लाइन में)', or: 'ଠିକଣା (ଗୋଟିଏ ଧାଡ଼ିରେ)' },
  billState: { en: 'State', hi: 'राज्य', or: 'ରାଜ୍ୟ' },
  billStatePick: { en: 'Choose your state', hi: 'अपना राज्य चुनिए', or: 'ଆପଣଙ୍କ ରାଜ୍ୟ ବାଛନ୍ତୁ' },
  billGstin: {
    en: 'GST number (only if you have one)',
    hi: 'GST नंबर (हो तो)',
    or: 'GST ନମ୍ବର (ଥିଲେ ହିଁ)',
  },
  billNoGst: { en: 'No GST number', hi: 'GST नंबर नहीं देना', or: 'GST ନମ୍ବର ନାହିଁ' },
  noGstGiven: { en: 'No GST number given', hi: 'GST नंबर नहीं दिया', or: 'GST ନମ୍ବର ଦିଆଯାଇ ନାହିଁ' },
  gstinHelp: {
    en: 'Only if you want GST credit. 15 letters and digits.',
    hi: 'GST क्रेडिट चाहिए तभी भरिए। 15 अक्षर और अंक।',
    or: 'GST କ୍ରେଡିଟ୍ ଚାହିଁଲେ ହିଁ ଲେଖନ୍ତୁ। 15 ଟି ଅକ୍ଷର ଓ ଅଙ୍କ।',
  },
  billSave: { en: 'Save', hi: 'सेव करें', or: 'ସେଭ୍ କରନ୍ତୁ' },
  billSaved: {
    en: 'Bill details saved',
    hi: 'बिल की जानकारी सेव हो गई',
    or: 'ବିଲ୍ ବିବରଣୀ ସେଭ୍ ହୋଇଗଲା',
  },
  billLocked: {
    en: 'Payment has been received, so these details cannot be changed here any more.',
    hi: 'भुगतान मिल चुका है, इसलिए ये जानकारी अब यहाँ बदली नहीं जा सकती।',
    or: 'ପେମେଣ୍ଟ ମିଳିଯାଇଛି, ତେଣୁ ଏହି ବିବରଣୀ ଆଉ ଏଠାରେ ବଦଳାଇ ହେବ ନାହିଁ।',
  },
  payPreparing: {
    en: "MDG's team is getting your bill ready.",
    hi: 'MDG की टीम आपका बिल तैयार कर रही है।',
    or: 'MDG ଟିମ୍ ଆପଣଙ୍କ ବିଲ୍ ପ୍ରସ୍ତୁତ କରୁଛି।',
  },
  billLine: {
    en: 'Bill: {amount} · due {date}',
    hi: 'बिल: {amount} · आख़िरी तारीख़ {date}',
    or: 'ବିଲ୍: {amount} · ଶେଷ ତାରିଖ {date}',
  },
  billLineNoDate: { en: 'Bill: {amount}', hi: 'बिल: {amount}', or: 'ବିଲ୍: {amount}' },
  payPaid: { en: 'Payment received', hi: 'भुगतान मिल गया', or: 'ପେମେଣ୍ଟ ମିଳିଗଲା' },
  payPaidOn: { en: 'Received on {date}', hi: '{date} को मिला', or: 'ମିଳିଛି: {date}' },
  billOverdue: {
    en: 'The due date has passed',
    hi: 'आख़िरी तारीख़ निकल चुकी है',
    or: 'ଶେଷ ତାରିଖ ପାର ହୋଇଯାଇଛି',
  },
  viewReceipt: { en: 'View receipt', hi: 'रसीद देखें', or: 'ରସିଦ ଦେଖନ୍ତୁ' },
  started: {
    en: 'Your services have started',
    hi: 'आपकी सेवाएँ शुरू हो गई हैं',
    or: 'ଆପଣଙ୍କ ସେବା ଆରମ୍ଭ ହୋଇଯାଇଛି',
  },
} as const satisfies Record<string, ThreadWords>;

export type DealerWord = keyof typeof WORDS;

/** Every string the thread draws, for a check that each one has its Odia. */
export const DEALER_WORD_KEYS = Object.keys(WORDS) as DealerWord[];

/**
 * One of the app's strings, in the dealer's language, with `{name}` filled in. Hindi, English
 * and Odia read their own line; any other language reads the English one (`sayIn`).
 */
export function dealerWord(
  lang: DealerLang,
  key: DealerWord,
  vars?: Record<string, string>,
): string {
  let out: string = sayIn(WORDS[key], lang);
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.replace(`{${k}}`, v);
  return out;
}

const LATIN = /[A-Za-z]/;
/**
 * The one notice written in English whatever the reader's language: the line an
 * admin's "Resolve" posts (`This is done: <service>.` or `We have finished this.`,
 * routes/v1/conversations.ts; `Resolved — <service>` on threads resolved before that
 * wording changed). It says nothing about the app's language, so it never decides it.
 */
const RESOLVED_NOTICE = /^(?:This is done: |We have finished this\.|Resolved — )/;

/**
 * Which language the dealer's app is in, as far as the thread shows it.
 *
 * The inbox is not told the app's language. MDG's automatic notices are written
 * in it, though (the server picks the reader's language), so the newest notice
 * with words in it decides: the script with the most letters names the language
 * (Devanagari letters mean Hindi, Odia letters Odia, Bengali letters Bengali and so on,
 * whichever script has more, since a notice can quote a name in another), Latin letters
 * only mean English. The English-only resolve notice ("This is done: …") is skipped.
 * With no notice to go by, Hindi — the app's own default (ADR 0008), and what most
 * dealers use.
 */
export function guessDealerLang(messages: readonly Message[]): DealerLang {
  let newest: Message | null = null;
  for (const m of messages) {
    if (!m.system || !m.body || RESOLVED_NOTICE.test(m.body)) continue;
    if (!(mostLettersLangOf(m.body) || LATIN.test(m.body))) continue;
    if (!newest || m.createdAt > newest.createdAt) newest = m;
  }
  if (!newest) return 'hi';
  return mostLettersLangOf(newest.body) ?? 'en';
}

/**
 * The `Intl` locale a language's dates are written in. Only Hindi, Hinglish and English go
 * through `Intl` (the registry's `locale` for them); every other language is spelled from the
 * registry's calendar, so a phone with no data for it can never print English by mistake.
 */
function intlLocaleOf(lang: DealerLang): string {
  return DEALER_LANGUAGES[lang].locale;
}

/** True for every language whose dates are spelled from the registry calendar instead of `Intl`. */
function isSpelled(lang: DealerLang): boolean {
  return !isBaseLang(lang);
}

const TIME_FORMATS = new Map<string, Intl.DateTimeFormat>();

/** "12:35 pm" — the clock inside a bubble, as the dealer's app writes it. */
export function bubbleTime(iso: string, lang: DealerLang): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  // The dealer app keeps the clock Latin ("3:40 pm") for every language but Hindi (it never asks
  // `Intl` for `or-IN`: an `or-IN` clock prints "PM" in capitals, or Odia day-part words on
  // some phones), so the team's copy of the bubble reads the same: Hindi through `hi-IN`,
  // Hinglish and English through `en-IN` as the registry says, every other language `en-IN` too.
  const locale = isSpelled(lang) ? 'en-IN' : intlLocaleOf(lang);
  let fmt = TIME_FORMATS.get(locale);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    TIME_FORMATS.set(locale, fmt);
  }
  return fmt.format(d);
}

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/**
 * The day chip, as the app writes it: "Today", "Yesterday", the weekday inside
 * the last week, else the full date. Calendar days apart, not 24-hour blocks.
 */
export function dayChipLabel(iso: string, lang: DealerLang, now: Date = new Date()): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const apart = Math.round((startOfDay(now) - startOfDay(d)) / 86_400_000);
  if (apart <= 0) return dealerWord(lang, 'today');
  if (apart === 1) return dealerWord(lang, 'yesterday');
  // Odia and the other spelled languages are written from the registry's month and weekday names,
  // not `Intl`: a phone with no `or-IN` data would print English, and CLDR puts the month first
  // where people say the day first.
  if (apart < 7) {
    return isSpelled(lang)
      ? weekdayName(lang, d.getDay())
      : d.toLocaleDateString(intlLocaleOf(lang), { weekday: 'long' });
  }
  if (isSpelled(lang)) return spelledDate(lang, d.getDate(), d.getMonth(), d.getFullYear());
  return d.toLocaleDateString(intlLocaleOf(lang), { day: 'numeric', month: 'long', year: 'numeric' });
}

/** "28 Oct" / "28 अक्टू" / "28 ଅକ୍ଟୋବର" — when a login was saved, as the login box writes it. */
export function shortDay(iso: string, lang: DealerLang, now: Date = new Date()): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  if (isSpelled(lang)) {
    const sameYear = d.getFullYear() === now.getFullYear();
    return spelledDate(lang, d.getDate(), d.getMonth(), sameYear ? undefined : d.getFullYear());
  }
  return d
    .toLocaleDateString(intlLocaleOf(lang), {
      day: 'numeric',
      month: 'short',
      ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' as const }),
    })
    .replace(/॰/g, '');
}

/** "2 November" / "2 ନଭେମ୍ବର" from a `YYYY-MM-DD` day, built from its parts so it never slips a day. */
export function longDay(ymd: string | null | undefined, lang: DealerLang): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd ?? '');
  if (!m) return '';
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (Number.isNaN(d.getTime())) return '';
  if (isSpelled(lang)) return spelledDate(lang, d.getDate(), d.getMonth());
  return d.toLocaleDateString(intlLocaleOf(lang), { day: 'numeric', month: 'long' }).replace(/॰/g, '');
}

/** "₹3,540" — whole rupees, Indian grouping, paise only when there are some. */
export function rupees(paise: number): string {
  const r = paise / 100;
  return `₹${r.toLocaleString('en-IN', {
    minimumFractionDigits: Number.isInteger(r) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Today in India as `YYYY-MM-DD`, whatever the computer's own zone is. */
export function istToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Each GST state's name in Hindi, for the saved bill details (the app's own list). */
export const GST_STATE_HI: Readonly<Record<string, string>> = {
  '01': 'जम्मू और कश्मीर',
  '02': 'हिमाचल प्रदेश',
  '03': 'पंजाब',
  '04': 'चंडीगढ़',
  '05': 'उत्तराखंड',
  '06': 'हरियाणा',
  '07': 'दिल्ली',
  '08': 'राजस्थान',
  '09': 'उत्तर प्रदेश',
  '10': 'बिहार',
  '11': 'सिक्किम',
  '12': 'अरुणाचल प्रदेश',
  '13': 'नागालैंड',
  '14': 'मणिपुर',
  '15': 'मिज़ोरम',
  '16': 'त्रिपुरा',
  '17': 'मेघालय',
  '18': 'असम',
  '19': 'पश्चिम बंगाल',
  '20': 'झारखंड',
  '21': 'ओडिशा',
  '22': 'छत्तीसगढ़',
  '23': 'मध्य प्रदेश',
  '24': 'गुजरात',
  '25': 'दमन और दीव',
  '26': 'दादरा और नगर हवेली और दमन और दीव',
  '27': 'महाराष्ट्र',
  '28': 'आंध्र प्रदेश (पुराना)',
  '29': 'कर्नाटक',
  '30': 'गोवा',
  '31': 'लक्षद्वीप',
  '32': 'केरल',
  '33': 'तमिल नाडु',
  '34': 'पुदुचेरी',
  '35': 'अंडमान और निकोबार द्वीप समूह',
  '36': 'तेलंगाना',
  '37': 'आंध्र प्रदेश',
  '38': 'लद्दाख',
  '97': 'अन्य क्षेत्र',
  '99': 'केंद्र अधिकार क्षेत्र',
};

/** The same, in Odia (the shared list the server sends the Pump details form's state picker from). */
export const GST_STATE_OR: Readonly<Record<string, string>> = GST_STATE_NAMES_OR;
