// Public surface of @dk/shared.
// Re-export types and Zod schemas. Consumers can import everything from
// the package root, or from the sub-paths "@dk/shared/types" and
// "@dk/shared/schemas" when they want to be explicit.

export * from './types';
export * from './onboarding';
export * from './data/kavachTasks';
export * from './data/staffWorkCatalog';
export * from './data/festivals';
export * from './data/documentKinds';
export * from './data/roSupplyConditions';
export * from './points/staffPoints';
export * from './dsr/cumulative';
export * from './dsr/guideline';
export * from './dsr/inspectionWindow';
export * from './dsr/products';
export * from './dsr/tanks';
export * from './dsr/receipts';
export * from './iras/fields';
export * from './iras/corrections';
export * from './iras/dayPlan';
export * from './iras/slip';
export * from './iras/decant';
export * from './iras/dayState';
export * from './iras/tankCalibration';
export * from './dealer/code';
// What an audit row points at and which screen opens it. Shared because the
// server has to know which entities are dealer-keyed before it can batch a
// lookup, and the admin has to build the same links from the same table — two
// copies of that is how the two ends stop agreeing.
export * from './audit/entityRef';
// The outlet's own paperwork: the twenty-five-row catalog, its resolver and its
// expiry arithmetic. Shared because the admin Info tab renders from it, the
// dealer PATCH schema is built from it, and the AI first line decides what a
// dealer may be told from it — three surfaces, one definition of a field.
export * from './dealer/profile';
export * from './tt/materials';
export * from './lib/serviceLabel';
// Day arithmetic on `YYYY-MM-DD` strings, and the single verdict on whether a
// dated paper is still good. Shared because the outlet Info tab, the documents
// filing cabinet and the reminder sweep all answer that question about the same
// certificates — and a second copy of the subtraction is how one screen calls a
// licence valid on the morning another calls it lapsed.
export * from './lib/isoDays';
export * from './lib/expiry';
export * from './lib/money';
export * from './lib/gst';
export * from './lib/dealerReceives';
// The admin's view of the AI first line: the inbox chip, the turn log's
// vocabulary, and the rule for whether a composed answer is still usable. Here
// rather than in `mdg-admin` because that app has no test runner at all — see
// the module header.
export * from './lib/aiFirstLineView';
// Words and colours for tickets — the questions the AI hands to a person. Shared
// for the same reason: the admin has no test runner, and the dealer bubble and
// the Tickets page must agree on what a state is called.
export * from './lib/ticketView';
// The kind of device a request came from (Android, iPhone, a computer; inside the
// app or not), read from its browser signature: the Onboarding page's "App ·
// Android". Shared so the backend and the admin name devices the same way.
export * from './lib/device';
// Can a dealer member be reached on their phone (ADR 0040 §4)
export * from './lib/reach';
// Which messages are reports, and of what kind (ADR 0055): the server's Today feed
// and the dealer app's chat both read one function, so a report the chat shows as
// words with a "See it on Today" button is always one the page lists.
export * from './lib/reportKind';
export * from './lib/roSupplyWords';
// Search over the video library (the admin's Videos page and "Send a video"):
// both languages, romanised Hindi, chapters. Shared so the backend tests it.
export * from './lib/videoSearch';
// The words a guide video goes out with on WhatsApp: the server sends them, the
// admin's "Send a video" shows them before the send.
export * from './lib/videoCaption';
export * from './lib/yourVideos';
export * from './lib/chatSuggestions';
// The mobile number a person signs in with: the app's sign-in, the admin's Add member,
// the member routes and an approved registration all hold a number to this one rule.
export * from './lib/mobile';
// Odia (ଓଡ଼ିଆ): the calendar and clock words spelled out in code (no `Intl` data needed on
// the phone), and the rule that turns a reader's language into the hi/en/or the by-hand
// label code is written in. Shared because the server's cards and the app's screens read
// the same words.
export * from './lib/odiaCalendar';
export * from './lib/calendarWords';
export * from './lib/videoCut';
export * from './lib/labelLang';
// The one rule that decides whether a dealer may be shown their Kavach figure.
// Shared because the page, the API serializer and the AI first line's Kavach
// lookup all have to answer it the same way.
// The one "what is new" video the app plays once per person on the next phone open (ADR 0056).
export * from './lib/whatsNewVideo';
export * as schemas from './schemas';
