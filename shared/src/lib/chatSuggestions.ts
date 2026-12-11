/**
 * The one-tap questions above the chat box: which ones a dealer is shown, and when.
 *
 * Until 23 Nov 2026 every dealer saw the same two ("Today's report?" and "What do I
 * need to do?"), on every day of their life with us. A dealer in the middle of setup
 * has no report yet, so they tapped the first one at random and got an answer about
 * setup instead, which only confused them (live chat, 22 Nov, 22:49 and 22:50). A dealer
 * who has been live for months never learns that the chat can place a fuel order or
 * read the tank stock, because nothing in the app ever says so.
 *
 * So the chips follow where the dealer is:
 *
 *  - SETUP. While the outlet is on its way to live service the chips are about that
 *    step, and only about it: what to do now, where the setup is, when services start.
 *  - LIVE. Once services run, the chips are the things a pump asks the chat for every
 *    day, always in the same order: a fuel order, the current balance, the current stock
 *    and "acknowledge my TT" (12 Dec 2026, owner's wording; the first three are the ones
 *    the owner named, the TT chip stays as the fourth). A chip shows only if the outlet
 *    really has that service running; any room left is filled with other things the
 *    outlet can ask for, the ones it has NOT asked for yet first.
 *
 * THE SENTENCES. A live chip is never newly written: it is one of the sentences in
 * `YOUR_VIDEOS`, the list that `yourVideos.examples.test.ts` runs through the very
 * readers that route a dealer's message. A chip that the assistant would not act on is
 * worse than no chip. The setup sentences below are the ones the first line answers
 * from the setup briefing (`assist/firstline/brief/setup.ts`): where the setup is stuck,
 * what comes next, the bill-details card and the login box.
 *
 * A person PLANNING a pump (New Pump Guide, ADR 0058 §4.3) has no setup and no
 * services: they get starter questions about opening a pump instead, three of six, a
 * different three each day so the row does not go stale.
 *
 * Pure on purpose: the server reads the three facts (setup, attached services, what was
 * already asked for) and calls this; the app only draws what comes back.
 */
import type { SomeDealerWords } from '../types/dealerLanguage';
import type { SetupStage } from '../types/outletSetup';

import { YOUR_VIDEOS } from './yourVideos';

/** What `GET /me/chat-suggestions` answers. */
export interface ChatSuggestions {
  /** Which kind of chips these are. The app draws them all the same way. */
  mode: 'setup' | 'live' | 'planner';
  /** In the order to show them. At most {@link MAX_SUGGESTIONS}. Empty = show none. */
  items: SomeDealerWords[];
}

/** Chips scroll sideways on a 360 px phone: three is what fits before it feels like a menu. */
export const MAX_SUGGESTIONS = 3;

/**
 * A live outlet sees up to four: the owner's three (order, balance, stock) and the TT chip.
 * Setup and the pump planner stay at {@link MAX_SUGGESTIONS}.
 */
export const MAX_LIVE_SUGGESTIONS = 4;

// ── Setup ──────────────────────────────────────────────────────────────────

const ASK_NEXT: SomeDealerWords = {
  hl: 'Ab kya karna hai?',
  hi: 'अब क्या करना है?',
  en: 'What do I need to do now?',
};
const ASK_WHERE: SomeDealerWords = {
  hl: 'Setup kahan tak hua?',
  hi: 'सेटअप कहाँ तक हुआ?',
  en: 'Where has my setup reached?',
};
const ASK_WHEN: SomeDealerWords = {
  hl: 'Service kab chalu hongi?',
  hi: 'सेवाएँ कब चालू होंगी?',
  en: 'When will my services start?',
};
const ASK_FIRST_REPORT: SomeDealerWords = {
  hl: 'Pehli report kab aayegi?',
  hi: 'पहली रिपोर्ट कब आएगी?',
  en: 'When will I get my first report?',
};
const ASK_LOGIN: SomeDealerWords = {
  hl: 'Login kahan dalna hai?',
  hi: 'लॉगिन कहाँ डालना है?',
  en: 'Where do I enter my login?',
};
const ASK_BILL_DETAILS: SomeDealerWords = {
  hl: 'Bill ka naam aur pata kahan bharun?',
  hi: 'बिल का नाम और पता कहाँ भरूँ?',
  en: 'Where do I fill in the bill name and address?',
};
/** Nothing about paying: the app never says where or how to pay (Google Play, ADR 0022). */
const SETUP_CHIPS: Record<Exclude<SetupStage, 'live' | 'lost'>, readonly SomeDealerWords[]> = {
  sign_in: [ASK_NEXT, ASK_WHERE],
  company: [ASK_NEXT, ASK_WHERE],
  billing: [ASK_BILL_DETAILS, ASK_WHERE],
  // The bill is out and the next move is MDG's, so "what do I do" would only get "wait".
  payment: [ASK_WHERE, ASK_WHEN],
  logins: [ASK_LOGIN, ASK_WHERE],
  setup: [ASK_WHERE, ASK_WHEN, ASK_FIRST_REPORT],
  watch: [ASK_WHERE, ASK_FIRST_REPORT],
};

// ── Live ───────────────────────────────────────────────────────────────────

/**
 * The services worth a chip, most useful first: what a pump owner asks for most, and what
 * the chat does that nothing else on the screen does. Anything else in `YOUR_VIDEOS`
 * follows in that list's own order.
 */
const LIVE_PRIORITY: readonly string[] = [
  'fuel-indent',
  'stock-check',
  'credit-dod-monitoring',
  'dsr-report',
  'load-planner',
  'ro-supply-status',
  'water-ingress-testing',
];

/**
 * Which of a service's sentences leads, where the first is not the best opener. The DSR
 * list starts with "send yesterday's again", which makes no sense to a dealer who has
 * never received one; the second asks for today's sales.
 */
const OPENER_AT: Readonly<Record<string, number>> = { 'dsr-report': 1 };

/**
 * The chips every live outlet sees first, in this order, each only when the outlet has
 * the service running: a fuel order, the current balance, the current stock, then
 * "acknowledge my TT". The owner chose the words (12 Dec 2026): a Hinglish dealer reads
 * "Order laga dijiye", "Current balance kya hai?", "Current stock kya hai?". English
 * keeps "Create indent" (owner, 30 Nov 2026).
 *
 * Every chip carries its own line in ALL thirteen dealer languages, written here and not
 * looked up in the words overlay, so the server sends them and a dealer on any language
 * sees the chip in it without a new release of the app. The balance and stock sentences
 * are read by the credit and stock readers, the order one by the fuel-order reader and
 * "acknowledge my TT" by the TT acknowledgement reader (`ttAckRequest.ts`); the
 * readers are checked against these exact words in `chatSuggestions.test.ts`.
 * None of the lines in the ten non-base languages has had a native reader's review yet,
 * like the rest of those languages' words.
 */
export const LIVE_CORE_CHIPS: ReadonlyArray<{ service: string; words: SomeDealerWords }> = [
  {
    service: 'fuel-indent',
    words: {
      hl: 'Order laga dijiye',
      hi: 'ऑर्डर लगा दीजिए',
      en: 'Create indent',
      bn: 'ইন্ডেন্ট তৈরি করুন',
      mr: 'इंडेंट तयार करा',
      te: 'ఇండెంట్ రూపొందించండి',
      ta: 'இன்டென்ட் உருவாக்குங்கள்',
      gu: 'ઇન્ડેન્ટ બનાવો',
      ur: 'انڈینٹ بنائیں',
      kn: 'ಇಂಡೆಂಟ್ ರಚಿಸಿ',
      or: 'ଅର୍ଡର ଲଗାନ୍ତୁ',
      ml: 'ഇൻഡെന്റ് ഉണ്ടാക്കൂ',
      pa: 'ਇੰਡੈਂਟ ਬਣਾਓ',
    },
  },
  {
    service: 'credit-dod-monitoring',
    words: {
      hl: 'Current balance kya hai?',
      hi: 'करंट बैलेंस क्या है?',
      en: 'What is the current balance?',
      bn: 'এখন ব্যালেন্স কত?',
      mr: 'सध्याचा बॅलन्स किती आहे?',
      te: 'ప్రస్తుత బ్యాలెన్స్ ఎంత ఉంది?',
      ta: 'தற்போதைய பேலன்ஸ் எவ்வளவு?',
      gu: 'અત્યારે બેલેન્સ કેટલું છે?',
      ur: 'اس وقت بیلنس کتنا ہے؟',
      kn: 'ಈಗಿನ ಬ್ಯಾಲೆನ್ಸ್ ಎಷ್ಟಿದೆ?',
      or: 'ବର୍ତ୍ତମାନ ବାଲାନ୍ସ କେତେ?',
      ml: 'ഇപ്പോഴത്തെ ബാലൻസ് എത്രയാണ്?',
      pa: 'ਮੌਜੂਦਾ ਬੈਲੇਂਸ ਕਿੰਨਾ ਹੈ?',
    },
  },
  {
    service: 'stock-check',
    words: {
      hl: 'Current stock kya hai?',
      hi: 'करंट स्टॉक क्या है?',
      en: 'What is the current stock?',
      bn: 'এখন স্টক কত?',
      mr: 'सध्याचा स्टॉक किती आहे?',
      te: 'ప్రస్తుత స్టాక్ ఎంత ఉంది?',
      ta: 'தற்போதைய ஸ்டாக் எவ்வளவு?',
      gu: 'અત્યારે સ્ટોક કેટલો છે?',
      ur: 'اسٹاک اس وقت کتنا ہے؟',
      kn: 'ಈಗಿನ ಸ್ಟಾಕ್ ಎಷ್ಟಿದೆ?',
      or: 'ବର୍ତ୍ତମାନ ଷ୍ଟକ୍ କେତେ?',
      ml: 'ഇപ്പോഴത്തെ സ്റ്റോക്ക് എത്രയാണ്?',
      pa: 'ਮੌਜੂਦਾ ਸਟਾਕ ਕਿੰਨਾ ਹੈ?',
    },
  },
  {
    service: 'tt-acknowledgement',
    words: {
      hl: 'Mera TT acknowledge kar do',
      hi: 'मेरा TT acknowledge कर दो',
      en: 'Acknowledge my TT',
      bn: 'আমার TT অ্যাকনলেজ করুন',
      mr: 'माझ्या TT ची पोचपावती द्या',
      te: 'నా TT ని అక్నాలెడ్జ్ చేయండి',
      ta: 'என் TT ஐ ஒப்புதல் செய்யுங்கள்',
      gu: 'મારી TT સ્વીકારો',
      ur: 'میرے TT کا اکنالجمنٹ کریں',
      kn: 'ನನ್ನ TT ಅನ್ನು ಅಂಗೀಕರಿಸಿ',
      or: 'ମୋ TT ର ପ୍ରାପ୍ତି ସ୍ୱୀକାର କରନ୍ତୁ',
      ml: 'എന്റെ TT അക്നോളജ് ചെയ്യൂ',
      pa: 'ਮੇਰੀ TT ਦੀ ਪ੍ਰਾਪਤੀ-ਪੁਸ਼ਟੀ ਕਰੋ',
    },
  },
];

/** Always answerable, so it fills the row for an outlet with few services running. */
const ASK_SERVICES: SomeDealerWords = {
  hl: 'Meri kaunsi services chalu hain?',
  hi: 'मेरी कौन सी सेवाएँ चालू हैं?',
  en: 'Which of my services are running?',
};

/** One sentence per service, in the order {@link LIVE_PRIORITY} then `YOUR_VIDEOS`. */
function liveCandidates(): Array<{ service: string; words: SomeDealerWords }> {
  const byService = new Map<string, SomeDealerWords[]>();
  for (const entry of YOUR_VIDEOS) {
    const list = byService.get(entry.service) ?? [];
    list.push(...entry.examples);
    byService.set(entry.service, list);
  }
  const order = [
    ...LIVE_PRIORITY,
    ...[...byService.keys()].filter((s) => !LIVE_PRIORITY.includes(s)),
  ];
  const out: Array<{ service: string; words: SomeDealerWords }> = [];
  for (const service of order) {
    const examples = byService.get(service);
    if (!examples?.length) continue;
    const words = examples[OPENER_AT[service] ?? 0] ?? examples[0];
    if (words) out.push({ service, words });
  }
  return out;
}

// ── Planning a pump (New Pump Guide) ───────────────────────────────────────

/**
 * The questions someone planning a pump asks first (ADR 0058 §4.3). Each is one the
 * rule books answer, so a tap gets a real answer rather than "not in the books". No
 * figures in them: the answer gives the figures, from the books.
 */
export const PLANNER_CHIPS: readonly SomeDealerWords[] = [
  {
    hl: 'Highway par chauraahe se pump kitni doori par ho?',
    hi: 'हाईवे पर चौराहे से पंप कितनी दूरी पर हो?',
    en: 'How far from a highway junction must a pump be?',
  },
  {
    hl: 'Pump ke liye kitni zameen chahiye?',
    hi: 'पंप के लिए कितनी ज़मीन चाहिए?',
    en: 'How much land does a pump need?',
  },
  {
    hl: 'Kaun kaun se license chahiye?',
    hi: 'कौन-कौन से लाइसेंस चाहिए?',
    en: 'Which licences are needed?',
  },
  {
    hl: 'Dealer ka chunav kaise hota hai?',
    hi: 'डीलर का चुनाव कैसे होता है?',
    en: 'How does dealer selection work?',
  },
  {
    hl: 'Pump banane mein kitna kharcha aata hai?',
    hi: 'पंप बनाने में कितना खर्च आता है?',
    en: 'What does it cost to build a pump?',
  },
  {
    hl: 'PESO kya approve karta hai?',
    hi: 'PESO क्या मंज़ूरी देता है?',
    en: 'What does PESO approve?',
  },
];

/** Three of the planner questions, starting at `day`'s place in the list and wrapping round. */
function plannerChips(day: number): SomeDealerWords[] {
  const n = PLANNER_CHIPS.length;
  const start = ((Math.trunc(day) % n) + n) % n;
  const out: SomeDealerWords[] = [];
  for (let i = 0; i < Math.min(MAX_SUGGESTIONS, n); i += 1) {
    const words = PLANNER_CHIPS[(start + i) % n];
    if (words) out.push(words);
  }
  return out;
}

// ── The choice ─────────────────────────────────────────────────────────────

export interface ChatSuggestionsInput {
  /** The outlet's setup now (`GET /me/setup`'s `active` and `stage`); null when unknown. */
  setup: { active: boolean; stage: SetupStage } | null;
  /** Ids of the services running for this outlet (status ACTIVE). */
  attached: readonly string[];
  /** Ids of the services someone at this outlet has already asked for in the chat. */
  used: readonly string[];
  /**
   * Set for a person planning a pump (a `PLANNING` dealer): the planner's starter
   * questions, and nothing about setup or services. `day` picks which three: any
   * whole number that moves once a day (the server passes days since 1970, India time).
   */
  planner?: { day: number };
}

export function chatSuggestions(input: ChatSuggestionsInput): ChatSuggestions {
  if (input.planner) return { mode: 'planner', items: plannerChips(input.planner.day) };
  const { setup } = input;
  if (setup?.active && setup.stage !== 'live' && setup.stage !== 'lost') {
    return { mode: 'setup', items: [...SETUP_CHIPS[setup.stage]].slice(0, MAX_SUGGESTIONS) };
  }

  const attached = new Set(input.attached);
  const used = new Set(input.used);
  const core = LIVE_CORE_CHIPS.filter((c) => attached.has(c.service));
  const coreServices = new Set(LIVE_CORE_CHIPS.map((c) => c.service));
  const mine = liveCandidates().filter(
    (c) => attached.has(c.service) && !coreServices.has(c.service),
  );
  // The ones never asked for lead; the rest follow, so the row is never empty for a
  // dealer who has tried everything.
  const ranked = [
    ...mine.filter((c) => !used.has(c.service)),
    ...mine.filter((c) => used.has(c.service)),
  ];
  // The core chips all stay (up to four); other questions only fill the row up to three.
  const room = Math.min(MAX_LIVE_SUGGESTIONS, Math.max(core.length, MAX_SUGGESTIONS));
  const items = [...core, ...ranked].slice(0, room).map((c) => c.words);
  if (items.length < MAX_SUGGESTIONS) items.push(ASK_SERVICES);
  if (items.length < MAX_SUGGESTIONS) items.unshift(ASK_NEXT);
  return { mode: 'live', items };
}
