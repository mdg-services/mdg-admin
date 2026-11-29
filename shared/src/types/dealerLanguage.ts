/**
 * The languages a dealer can choose — ONE registry, read by every place that writes
 * words for a dealer: the app's screens, chat messages, report cards, phone
 * notifications, WhatsApp, the AI's answers, the admin's language chips and the guide
 * videos (owner, 17 Nov 2026; widened to thirteen codes on 27 Nov 2026, ADR 0062).
 *
 * Each person picks one the first time they open the app (and can change it in
 * Settings → Language). Their choice is `User.lang`; `User.langChosenAt` says they
 * really chose it rather than inherited the default.
 *
 * TWO KINDS OF LANGUAGE
 * ---------------------
 * - BASE (`hi`, `hl`, `en`): every sentence written for a dealer exists in all three. The
 *   compiler enforces it: `DealerWords` needs all three, the app's screen catalog is typed
 *   `Record<MessageKey, …>` for them.
 * - MORE (`or`, `bn`, `mr`, `te`, `ta`, `gu`, `ur`, `kn`, `ml`, `pa`): written as far as they are
 *   written, never required. Whatever is missing reads English (the language's `fallback`),
 *   and the AI reader-translation (`mdg-backend/src/services/readerLanguage`) translates what
 *   it safely can. `lang:check` in each app lists what is missing; nothing breaks because of a gap.
 *
 * ADDING A LANGUAGE — the recipe is in docs/how-to-add-a-language.md. In short: add its code to
 * `MORE_DEALER_LANGS`, one row to `DEALER_LANGUAGES` below, a font (client `src/fonts.css` + `public/fonts`,
 * backend `assets/fonts` + `src/lib/cardFonts.ts`), and drop `i18n.<code>.ts` / `words/<code>.ts` files in.
 *
 * This file is mirrored byte for byte into the four `shared/` copies (root, mdg-backend, mdg-admin,
 * mdg-client): edit it at the root, then copy THIS FILE to the other three (`cp`, one md5 across all four).
 * Do not run `scripts/mirror-shared.sh` blindly: the four copies differ in other files for unrelated reasons.
 */

import { overlayWord } from '../words/overlay';

/** Languages whose every sentence is authored by hand and checked by the compiler. */
export const BASE_DEALER_LANGS = ['hi', 'hl', 'en'] as const;
export type BaseDealerLang = (typeof BASE_DEALER_LANGS)[number];

/** Languages that are written as far as they are written; the rest reads English. */
export const MORE_DEALER_LANGS = ['bn', 'mr', 'te', 'ta', 'gu', 'ur', 'kn', 'or', 'ml', 'pa'] as const;
export type MoreDealerLang = (typeof MORE_DEALER_LANGS)[number];

/** Every language a dealer can pick, in the order the picker shows them. */
export const DEALER_LANGS = [...BASE_DEALER_LANGS, ...MORE_DEALER_LANGS] as const;
export type DealerLang = BaseDealerLang | MoreDealerLang;

/** What a person reads before they have chosen (ADR 0008: Hindi first). */
export const DEFAULT_DEALER_LANG: DealerLang = 'hi';

/** The writing systems in use (ISO 15924). `latn` is Hinglish and English. */
export type DealerScript =
  | 'deva'
  | 'latn'
  | 'orya'
  | 'beng'
  | 'telu'
  | 'taml'
  | 'gujr'
  | 'arab'
  | 'knda'
  | 'mlym'
  | 'guru';

/** Month and weekday names, the part of the day and the clock word, spelled out by hand (no `Intl`). */
export interface LanguageCalendar {
  /** January → December. */
  months: readonly [string, string, string, string, string, string, string, string, string, string, string, string];
  /** Sunday → Saturday, so `Date#getUTCDay()` indexes it directly. */
  weekdays: readonly [string, string, string, string, string, string, string];
  /** Morning (04:00–11:59), afternoon (12:00–15:59), evening (16:00–19:59), night (20:00–03:59). */
  dayParts: readonly [string, string, string, string];
  /** What follows the hour number: "6ଟା" (no gap) or "6 बजे" (gap). */
  clock: { suffix: string; spaced: boolean };
}

export interface DealerLanguageInfo {
  /** Its name in its OWN script, never translated: a lost reader must find the way back. */
  name: string;
  /** Its name in English, for the team's screens ("Bengali"). */
  english: string;
  /** One short line under the name, in the language itself: what it looks like. */
  hint: string;
  /**
   * The sample shown when it is picked: what changes, then one message as it will
   * really read. Written in the language itself.
   */
  sample: { explain: string; example: string };
  /** The button that confirms the choice, in the language itself. */
  confirm: string;
  /** The letters it is written in. */
  script: DealerScript;
  /** `rtl` for Urdu: the whole page mirrors (`dir="rtl"` on the app root). */
  dir: 'ltr' | 'rtl';
  /** Where a missing word is looked for next. `null` = a base language with every word. */
  fallback: DealerLang | null;
  /** Dates and numbers (`Intl`; digits are always Latin 0-9). */
  locale: string;
  /** What the phone listens for when the person speaks a message. */
  speech: string;
  /** What `<html lang>` and a `lang=""` attribute say for text in this language. */
  htmlLang: string;
  /**
   * The Meta template language this reader is sent TODAY (Meta's `hi` templates are written in
   * Hinglish; there is no template in any other language yet, so everyone else gets English).
   */
  whatsapp: 'hi' | 'en';
  /**
   * Meta's code for an approved template written IN this language, or `null` while there is none.
   * Set it (and nothing else) when Meta approves the language's templates; `whatsapp` follows.
   */
  whatsappOwn: string | null;
  /** `complete` = the client screen catalog holds every key; `partial` = gaps read English. */
  catalog: 'complete' | 'partial';
  calendar: LanguageCalendar;
}

export const DEALER_LANGUAGES: Record<DealerLang, DealerLanguageInfo> = {
  hi: {
    name: 'हिंदी',
    english: 'Hindi',
    hint: 'हिंदी अक्षरों में',
    sample: {
      explain: 'हमारे सारे मैसेज, रिपोर्ट कार्ड, सूचनाएँ और जवाब अब हिंदी में आएँगे।',
      example: 'आज की DSR रिपोर्ट तैयार है। कुल बिक्री 8,450 लीटर।',
    },
    confirm: 'आगे बढ़ें',
    script: 'deva',
    dir: 'ltr',
    fallback: null,
    locale: 'hi-IN',
    speech: 'hi-IN',
    htmlLang: 'hi',
    // No Devanagari template is approved yet: Hindi readers get the Hinglish one.
    whatsapp: 'hi',
    whatsappOwn: null,
    catalog: 'complete',
    calendar: {
      months: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
      weekdays: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
      dayParts: ['सुबह', 'दोपहर', 'शाम', 'रात'],
      clock: { suffix: 'बजे', spaced: true },
    },
  },
  hl: {
    name: 'Hinglish',
    english: 'Hinglish',
    hint: 'Hindi, English letters mein',
    sample: {
      explain: 'Hamare saare message, report card, notification aur jawab ab Hinglish mein aayenge.',
      example: 'Aaj ki DSR report taiyaar hai. Kul bikri 8,450 litre.',
    },
    confirm: 'Aage badhein',
    script: 'latn',
    dir: 'ltr',
    // Same letters: a name or term that has no Hinglish form reads best in English.
    fallback: 'en',
    locale: 'en-IN',
    speech: 'hi-IN',
    htmlLang: 'hi-Latn',
    whatsapp: 'hi',
    whatsappOwn: 'hi',
    catalog: 'complete',
    calendar: {
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      dayParts: ['subah', 'dopahar', 'shaam', 'raat'],
      clock: { suffix: 'baje', spaced: true },
    },
  },
  en: {
    name: 'English',
    english: 'English',
    hint: 'In English',
    sample: {
      explain: 'All our messages, report cards, notifications and answers will now come in English.',
      example: "Today's DSR report is ready. Total sales 8,450 litres.",
    },
    confirm: 'Continue',
    script: 'latn',
    dir: 'ltr',
    fallback: null,
    locale: 'en-IN',
    speech: 'en-IN',
    htmlLang: 'en',
    whatsapp: 'en',
    whatsappOwn: 'en',
    catalog: 'complete',
    calendar: {
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      dayParts: ['morning', 'afternoon', 'evening', 'night'],
      clock: { suffix: "o'clock", spaced: true },
    },
  },
  or: {
    // ଓଡ଼ିଆ — Odia, the language of Odisha (Unicode block U+0B00–U+0B7F).
    name: 'ଓଡ଼ିଆ',
    english: 'Odia',
    hint: 'ଓଡ଼ିଆ ଅକ୍ଷରରେ',
    sample: {
      explain: 'ଆମର ସମସ୍ତ ମେସେଜ୍, ରିପୋର୍ଟ କାର୍ଡ, ସୂଚନା ଏବଂ ଉତ୍ତର ଏବେ ଓଡ଼ିଆରେ ଆସିବ।',
      example: 'ଆଜିର DSR ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ। ମୋଟ ବିକ୍ରି 8,450 ଲିଟର।',
    },
    confirm: 'ଆଗକୁ ଯାଆନ୍ତୁ',
    script: 'orya',
    dir: 'ltr',
    // A word or term that has no Odia form (a catalog label, an old message) reads best in English:
    // it is the language of the oil companies' own forms and portals.
    fallback: 'en',
    locale: 'or-IN',
    speech: 'or-IN',
    htmlLang: 'or',
    // Meta has no Odia template language: Odia readers get the English template until one is approved.
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['ଜାନୁଆରୀ', 'ଫେବୃଆରୀ', 'ମାର୍ଚ୍ଚ', 'ଏପ୍ରିଲ', 'ମଇ', 'ଜୁନ', 'ଜୁଲାଇ', 'ଅଗଷ୍ଟ', 'ସେପ୍ଟେମ୍ବର', 'ଅକ୍ଟୋବର', 'ନଭେମ୍ବର', 'ଡିସେମ୍ବର'],
      weekdays: ['ରବିବାର', 'ସୋମବାର', 'ମଙ୍ଗଳବାର', 'ବୁଧବାର', 'ଗୁରୁବାର', 'ଶୁକ୍ରବାର', 'ଶନିବାର'],
      dayParts: ['ସକାଳ', 'ଦିନ', 'ସନ୍ଧ୍ୟା', 'ରାତି'],
      clock: { suffix: 'ଟା', spaced: false },
    },
  },
  bn: {
    name: 'বাংলা',
    english: 'Bengali',
    hint: 'বাংলা অক্ষরে',
    sample: {
      explain: 'আমাদের সব মেসেজ, রিপোর্ট কার্ড, নোটিফিকেশন আর উত্তর এখন থেকে বাংলায় আসবে।',
      example: 'আজকের DSR রিপোর্ট তৈরি। মোট বিক্রি 8,450 লিটার।',
    },
    confirm: 'এগিয়ে যান',
    script: 'beng',
    dir: 'ltr',
    fallback: 'en',
    locale: 'bn-IN',
    speech: 'bn-IN',
    htmlLang: 'bn',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
      weekdays: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'],
      dayParts: ['সকাল', 'দুপুর', 'বিকেল', 'রাত'],
      clock: { suffix: 'টা', spaced: false },
    },
  },
  mr: {
    name: 'मराठी',
    english: 'Marathi',
    hint: 'मराठी अक्षरांत',
    sample: {
      explain: 'आमचे सर्व मेसेज, रिपोर्ट कार्ड, सूचना आणि उत्तरे आता मराठीत येतील.',
      example: 'आजचा DSR रिपोर्ट तयार आहे. एकूण विक्री 8,450 लिटर.',
    },
    confirm: 'पुढे जा',
    script: 'deva',
    dir: 'ltr',
    fallback: 'en',
    locale: 'mr-IN',
    speech: 'mr-IN',
    htmlLang: 'mr',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'],
      weekdays: ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
      dayParts: ['सकाळी', 'दुपारी', 'संध्याकाळी', 'रात्री'],
      clock: { suffix: 'वाजता', spaced: true },
    },
  },
  te: {
    name: 'తెలుగు',
    english: 'Telugu',
    hint: 'తెలుగు అక్షరాల్లో',
    sample: {
      explain: 'మా అన్ని మెసేజ్‌లు, రిపోర్ట్ కార్డ్‌లు, నోటిఫికేషన్‌లు మరియు సమాధానాలు ఇకపై తెలుగులో వస్తాయి.',
      example: 'ఈ రోజు DSR రిపోర్ట్ సిద్ధంగా ఉంది. మొత్తం అమ్మకాలు 8,450 లీటర్లు.',
    },
    confirm: 'ముందుకు వెళ్లండి',
    script: 'telu',
    dir: 'ltr',
    fallback: 'en',
    locale: 'te-IN',
    speech: 'te-IN',
    htmlLang: 'te',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జులై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'],
      weekdays: ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'],
      dayParts: ['ఉదయం', 'మధ్యాహ్నం', 'సాయంత్రం', 'రాత్రి'],
      clock: { suffix: 'గంటలకు', spaced: true },
    },
  },
  ta: {
    name: 'தமிழ்',
    english: 'Tamil',
    hint: 'தமிழ் எழுத்துகளில்',
    sample: {
      explain: 'எங்கள் அனைத்து செய்திகள், ரிப்போர்ட் கார்டுகள், அறிவிப்புகள் மற்றும் பதில்கள் இனி தமிழில் வரும்.',
      example: 'இன்றைய DSR ரிப்போர்ட் தயார். மொத்த விற்பனை 8,450 லிட்டர்.',
    },
    confirm: 'தொடரவும்',
    script: 'taml',
    dir: 'ltr',
    fallback: 'en',
    locale: 'ta-IN',
    speech: 'ta-IN',
    htmlLang: 'ta',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'],
      weekdays: ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'],
      dayParts: ['காலை', 'மதியம்', 'மாலை', 'இரவு'],
      clock: { suffix: 'மணி', spaced: true },
    },
  },
  gu: {
    name: 'ગુજરાતી',
    english: 'Gujarati',
    hint: 'ગુજરાતી અક્ષરોમાં',
    sample: {
      explain: 'અમારા બધા મેસેજ, રિપોર્ટ કાર્ડ, સૂચનાઓ અને જવાબ હવે ગુજરાતીમાં આવશે.',
      example: 'આજનો DSR રિપોર્ટ તૈયાર છે. કુલ વેચાણ 8,450 લિટર.',
    },
    confirm: 'આગળ વધો',
    script: 'gujr',
    dir: 'ltr',
    fallback: 'en',
    locale: 'gu-IN',
    speech: 'gu-IN',
    htmlLang: 'gu',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'],
      weekdays: ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર'],
      dayParts: ['સવારે', 'બપોરે', 'સાંજે', 'રાત્રે'],
      clock: { suffix: 'વાગ્યે', spaced: true },
    },
  },
  ur: {
    name: 'اردو',
    english: 'Urdu',
    hint: 'اردو حروف میں',
    sample: {
      explain: 'ہمارے تمام میسج، رپورٹ کارڈ، اطلاعات اور جواب اب اردو میں آئیں گے۔',
      example: 'آج کی DSR رپورٹ تیار ہے۔ کل فروخت 8,450 لیٹر۔',
    },
    confirm: 'آگے بڑھیں',
    script: 'arab',
    dir: 'rtl',
    fallback: 'en',
    locale: 'ur-IN',
    speech: 'ur-IN',
    htmlLang: 'ur',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'],
      weekdays: ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'],
      dayParts: ['صبح', 'دوپہر', 'شام', 'رات'],
      clock: { suffix: 'بجے', spaced: true },
    },
  },
  kn: {
    name: 'ಕನ್ನಡ',
    english: 'Kannada',
    hint: 'ಕನ್ನಡ ಅಕ್ಷರಗಳಲ್ಲಿ',
    sample: {
      explain: 'ನಮ್ಮ ಎಲ್ಲಾ ಸಂದೇಶಗಳು, ರಿಪೋರ್ಟ್ ಕಾರ್ಡ್‌ಗಳು, ಅಧಿಸೂಚನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು ಇನ್ನು ಮುಂದೆ ಕನ್ನಡದಲ್ಲಿ ಬರುತ್ತವೆ.',
      example: 'ಇಂದಿನ DSR ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. ಒಟ್ಟು ಮಾರಾಟ 8,450 ಲೀಟರ್.',
    },
    confirm: 'ಮುಂದುವರಿಸಿ',
    script: 'knda',
    dir: 'ltr',
    fallback: 'en',
    locale: 'kn-IN',
    speech: 'kn-IN',
    htmlLang: 'kn',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'],
      weekdays: ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'],
      dayParts: ['ಬೆಳಿಗ್ಗೆ', 'ಮಧ್ಯಾಹ್ನ', 'ಸಂಜೆ', 'ರಾತ್ರಿ'],
      clock: { suffix: 'ಗಂಟೆಗೆ', spaced: true },
    },
  },
  ml: {
    name: 'മലയാളം',
    english: 'Malayalam',
    hint: 'മലയാള അക്ഷരങ്ങളിൽ',
    sample: {
      explain: 'ഞങ്ങളുടെ എല്ലാ സന്ദേശങ്ങളും റിപ്പോർട്ട് കാർഡുകളും അറിയിപ്പുകളും മറുപടികളും ഇനി മലയാളത്തിൽ വരും.',
      example: 'ഇന്നത്തെ DSR റിപ്പോർട്ട് തയ്യാറാണ്. ആകെ വിൽപ്പന 8,450 ലിറ്റർ.',
    },
    confirm: 'തുടരുക',
    script: 'mlym',
    dir: 'ltr',
    fallback: 'en',
    locale: 'ml-IN',
    speech: 'ml-IN',
    htmlLang: 'ml',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['ജനുവരി', 'ഫെബ്രുവരി', 'മാർച്ച്', 'ഏപ്രിൽ', 'മേയ്', 'ജൂൺ', 'ജൂലൈ', 'ഓഗസ്റ്റ്', 'സെപ്റ്റംബർ', 'ഒക്ടോബർ', 'നവംബർ', 'ഡിസംബർ'],
      weekdays: ['ഞായർ', 'തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി'],
      dayParts: ['രാവിലെ', 'ഉച്ചയ്ക്ക്', 'വൈകുന്നേരം', 'രാത്രി'],
      clock: { suffix: 'മണി', spaced: true },
    },
  },
  pa: {
    name: 'ਪੰਜਾਬੀ',
    english: 'Punjabi',
    hint: 'ਪੰਜਾਬੀ ਅੱਖਰਾਂ ਵਿੱਚ',
    sample: {
      explain: 'ਸਾਡੇ ਸਾਰੇ ਮੈਸੇਜ, ਰਿਪੋਰਟ ਕਾਰਡ, ਸੂਚਨਾਵਾਂ ਅਤੇ ਜਵਾਬ ਹੁਣ ਪੰਜਾਬੀ ਵਿੱਚ ਆਉਣਗੇ।',
      example: 'ਅੱਜ ਦੀ DSR ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। ਕੁੱਲ ਵਿਕਰੀ 8,450 ਲੀਟਰ।',
    },
    confirm: 'ਅੱਗੇ ਵਧੋ',
    script: 'guru',
    dir: 'ltr',
    fallback: 'en',
    locale: 'pa-IN',
    speech: 'pa-IN',
    htmlLang: 'pa',
    whatsapp: 'en',
    whatsappOwn: null,
    catalog: 'partial',
    calendar: {
      months: ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'],
      weekdays: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨਿੱਚਰਵਾਰ'],
      dayParts: ['ਸਵੇਰੇ', 'ਦੁਪਹਿਰ', 'ਸ਼ਾਮ', 'ਰਾਤ'],
      clock: { suffix: 'ਵਜੇ', spaced: true },
    },
  },
};

export function isDealerLang(raw: unknown): raw is DealerLang {
  return typeof raw === 'string' && (DEALER_LANGS as readonly string[]).includes(raw);
}

/** A stored or sent value → a language to write in. Anything unknown reads the default. */
export function dealerLangOf(raw: unknown): DealerLang {
  return isDealerLang(raw) ? raw : DEFAULT_DEALER_LANG;
}

/** True for `hi`, `hl`, `en`: the languages whose every sentence is written and compiler-checked. */
export function isBaseLang(lang: DealerLang): lang is BaseDealerLang {
  return (BASE_DEALER_LANGS as readonly string[]).includes(lang);
}

/** `rtl` for Urdu, `ltr` for the rest (the value for `dir="…"` on the app root). */
export function dirOf(lang: DealerLang): 'ltr' | 'rtl' {
  return DEALER_LANGUAGES[lang].dir;
}

/** True where the page must mirror (Urdu). */
export function isRtl(lang: DealerLang): boolean {
  return DEALER_LANGUAGES[lang].dir === 'rtl';
}

/**
 * One sentence in every BASE language, and in as many of the others as are written. A sentence
 * with no Bengali is a sentence with no Bengali: it reads English (or its overlay, or the AI
 * translation), it is never a compile error.
 */
export type DealerWords = Readonly<Record<BaseDealerLang, string> & Partial<Record<MoreDealerLang, string>>>;

/**
 * A table with an entry for each BASE language and, where one was written, for the others
 * (a card's word list, a month table, a template). Read it with {@link langEntry}, never
 * by indexing with a language that might not be there.
 */
export type PerLang<T> = Readonly<Record<BaseDealerLang, T> & Partial<Record<MoreDealerLang, T>>>;

/** The entry for `lang`: its own, else along the language's fallback chain, else the English one. */
export function langEntry<T>(table: PerLang<T>, lang: DealerLang): T {
  const loose = table as Readonly<Partial<Record<DealerLang, T>>>;
  let at: DealerLang | null = lang;
  const seen = new Set<DealerLang>();
  while (at && !seen.has(at)) {
    seen.add(at);
    const hit = loose[at];
    if (hit !== undefined) return hit;
    at = DEALER_LANGUAGES[at].fallback;
  }
  return table.en;
}

/**
 * Words where only some languages are written: older data, and two-language
 * labels from the catalogs (`labelEn`/`labelHi`). Read through {@link sayIn}.
 */
export type SomeDealerWords = Readonly<Partial<Record<DealerLang, string>>>;

/**
 * The text for `lang`: its own, else the overlay line written for the English text
 * (`shared/src/words/<code>.ts`), else along its fallback chain, else Hindi, else
 * English, else the first language written. A plain string is the same in every
 * language (a figure, a code, a name).
 */
export function sayIn(words: SomeDealerWords | string, lang: DealerLang): string {
  if (typeof words === 'string') return words;
  let at: DealerLang | null = lang;
  const seen = new Set<DealerLang>();
  while (at && !seen.has(at)) {
    seen.add(at);
    const text = words[at];
    if (text !== undefined && text !== '') return text;
    const overlaid = overlayWord(at, words.en);
    if (overlaid !== undefined) return overlaid;
    at = DEALER_LANGUAGES[at].fallback;
  }
  // Last resort. A reader of an optional language is never handed Hindi when a Hinglish or English line exists
  // (a message whose English copy was dropped by a check still has its Hinglish one): English, then Hinglish, then Hindi.
  if (!isBaseLang(lang)) return words.en ?? words.hl ?? words.hi ?? Object.values(words).find((v) => v) ?? '';
  return words.hi ?? words.en ?? Object.values(words).find((v) => v) ?? '';
}

/**
 * True when `sayIn(words, lang)` would read a text written FOR that language (its own
 * line or an overlay line) rather than a fallback. For tests and `lang:check`.
 */
export function hasOwnWords(words: SomeDealerWords, lang: DealerLang): boolean {
  const own = words[lang];
  if (own !== undefined && own !== '') return true;
  return overlayWord(lang, words.en) !== undefined;
}

/** The base two-language pair a language reads when only Hindi and English exist. */
export function baseLangOf(lang: DealerLang): 'hi' | 'en' {
  let at: DealerLang = lang;
  for (let i = 0; i < DEALER_LANGS.length; i++) {
    if (at === 'hi' || at === 'en') return at;
    const next = DEALER_LANGUAGES[at].fallback;
    if (!next) break;
    at = next;
  }
  return DEALER_LANGUAGES[lang].script === 'deva' ? 'hi' : 'en';
}

/**
 * The languages a dealer may pick right now, given a kill-switch list (the backend's
 * `DEALER_LANGS_ENABLED`, a list separated by commas, semicolons, bars or spaces). The base languages are
 * always on. Nothing set (unset, empty or blank) means every language is on. A list that is set but names no
 * language we know (a typo, 'off', 'none') FAILS CLOSED: only the base three stay on, because a kill switch that
 * turns everything back on when it is misspelled is worse than none. Order follows the registry.
 */
export function enabledDealerLangs(list: string | readonly string[] | undefined | null): DealerLang[] {
  const raw = typeof list === 'string' ? list.split(/[\s,;|]+/) : list ? [...list] : [];
  const wanted = new Set(raw.map((s) => s.trim().toLowerCase()).filter(Boolean));
  if (wanted.size === 0) return [...DEALER_LANGS];
  const known = [...wanted].filter(isDealerLang);
  return DEALER_LANGS.filter((l) => isBaseLang(l) || known.includes(l));
}

/**
 * The language to write in for a reader whose chosen language may be switched off: the language
 * itself while it is on, else down its fallback chain to the first one that is.
 */
export function effectiveDealerLang(lang: DealerLang, enabled: readonly DealerLang[]): DealerLang {
  let at: DealerLang | null = lang;
  const seen = new Set<DealerLang>();
  while (at && !seen.has(at)) {
    if (enabled.includes(at)) return at;
    seen.add(at);
    at = DEALER_LANGUAGES[at].fallback;
  }
  return 'en';
}
