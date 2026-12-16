/**
 * What each service is CALLED, in the languages the platform speaks (Hindi, English, Odia).
 *
 * A plugin id (`tt-density`, `iras-shift-data`) is the name of a folder under
 * `mdg-backend/src/services/`. It is an internal identifier and it reads like
 * one. The admin already knew that and kept an English map; the dealer app had
 * none at all, so its Services page printed `credit-dod-monitoring` at a
 * Hindi-first pump owner and expected them to work out what it was.
 *
 * WHY THE HINDI IS NOT A TRANSLATION
 * ----------------------------------
 * The English column is the product name MDG staff use with each other, and it
 * carries our vocabulary — "TT", "DOD", "IRAS", "ingress". Translating those
 * words would produce Hindi nobody at a pump has ever said. So the Hindi column
 * is written from the other end: the dealer's own word for the thing they hold
 * or the thing they owe. `docs/specs/tt-density-ux.md` §2 settled that rule for
 * TT Density — the dealer's word is "डेंसिटी रजिस्टर", the book on their desk,
 * and "TT", "acknowledgement" and "invoice" never reach their screen — and every
 * other row here follows it. The two columns are therefore deliberately NOT
 * parallel, and a future edit that "fixes" the Hindi to match the English word
 * for word would be undoing the point.
 *
 * Both columns are data, not UI copy, which is why they live here rather than in
 * `mdg-client/src/lib/i18n.ts`: the same seven names are needed by the dealer
 * app, by the admin, and by anything that later has to name a service in a
 * message or a report, and three copies of a name is how a service ends up
 * called two different things in one conversation.
 */

/** A service's name in Hindi, English and Odia. Mirrors the `{ en, hi }` shape the dealer app's catalog uses, plus `or`. */
export interface ServiceLabel {
  en: string;
  hi: string;
  /**
   * Odia (ଓଡ଼ିଆ). Optional: a service without an Odia name reads the English one,
   * by the language's fallback. This table is code, so a missing `or` is allowed
   * only until an overlay supplies it. Read a reader's language with
   * `sayIn(serviceLabel(id), lang)`: Odia falls back to the English, Hinglish
   * reads the English.
   */
  or?: string;
}

/**
 * Every registered plugin id, keyed exactly as the folder is named.
 *
 * The English side is verbatim what `mdg-admin/src/lib/serviceLabel.ts` showed
 * before this map existed, including its lower-case "request" in "Custom
 * request" — the admin's words are what operators read in run histories every
 * day and this file is not the place to restyle them.
 *
 * `water-ingress-testing` had no entry in the admin's map and fell through to its
 * humanising fallback, which produced "Water ingress testing". That exact string
 * is what appears below, so adding the row here leaves the admin's screens
 * looking precisely as they did.
 */
export const SERVICE_LABELS: Record<string, ServiceLabel> = {
  /**
   * What the dealer actually wants from this one is two facts: how much has to
   * reach IndianOil's account, and by when. Those are the words the shared card
   * already speaks to them in ("जमा करने की आख़िरी तारीख़", "कोई बकाया नहीं"), so
   * the service takes its name from them rather than from "Credit & DOD".
   */
  'credit-dod-monitoring': { en: 'Credit & DOD Monitoring', hi: 'बकाया और जमा की तारीख़', or: 'ବାକି ଏବଂ ଜମା ତାରିଖ' },
  /** A one-off job the dealer asked MDG for. "Custom" has no everyday Hindi; "what you asked for" does. */
  'custom-request': { en: 'Custom request', hi: 'आपका मांगा हुआ काम', or: 'ଆପଣ ମାଗିଥିବା କାମ' },
  /** The dealer app already names this document in the Reports list; the same words, so it is recognisably the same thing. */
  'dsr-report': { en: 'Daily Sales Report', hi: 'रोज़ की बिक्री रिपोर्ट', or: 'ପ୍ରତିଦିନର ବିକ୍ରି ରିପୋର୍ଟ' },
  /** The officer's visit to the pump. Dealers say "इंस्पेक्शन", not "निरीक्षण". */
  'inspection-reports': { en: 'Inspection Reports', hi: 'इंस्पेक्शन रिपोर्ट', or: 'ପରିଦର୍ଶନ ରିପୋର୍ଟ' },
  /** IRAS is the portal WE log into. What the dealer recognises is the shift's readings coming off their own pumps. */
  'iras-shift-data': { en: 'IRAS shift data', hi: 'शिफ्ट की रीडिंग', or: 'ଶିଫ୍ଟର ରିଡିଂ' },
  /** BPCL's IoT portal is the portal WE read; the dealer recognises the day's readings off their own pumps, as for IRAS. */
  'bpcl-iot-data': { en: 'BPCL day readings', hi: 'दिन की रीडिंग', or: 'ଦିନର ରିଡିଂ' },
  /** HPCL's twin of the BPCL one: the day's readings off the dealer's own pumps, whoever reads them. */
  'hpcl-portal-data': { en: 'HPCL day readings', hi: 'HPCL पंप की दिन की रीडिंग', or: 'HPCL ପମ୍ପର ଦିନର ରିଡିଂ' },
  /** What the dealer wants from it: what is owed to HPCL, and where the load orders stand. */
  'hpcl-account': { en: 'HPCL account and orders', hi: 'HPCL का बकाया और लोड ऑर्डर', or: 'HPCL ର ବାକି ଏବଂ ଲୋଡ୍ ଅର୍ଡର' },
  /** The QA cell's visit to an HPCL pump; dealers say "इंस्पेक्शन", as for Indian Oil. */
  'hpcl-inspection-reports': { en: 'HPCL inspection reports', hi: 'HPCL इंस्पेक्शन रिपोर्ट', or: 'HPCL ପରିଦର୍ଶନ ରିପୋର୍ଟ' },
  /** The book on the desk, per docs/specs/tt-density-ux.md §2. */
  'tt-density': { en: 'TT Density', hi: 'डेंसिटी रजिस्टर', or: 'ଘନତା ରେଜିଷ୍ଟର' },
  /** Documents owned by the transporter's tanker, rather than the dealership. */
  'tanker-documents': { en: 'Tanker documents', hi: 'टैंकर के काग़ज़' },
  /** "Ingress" is an inspection form's word. The dealer's word is water in the tank. */
  'water-ingress-testing': { en: 'Water ingress testing', hi: 'टैंक में पानी की जाँच', or: 'ଟାଙ୍କରେ ପାଣି ଯାଞ୍ଚ' },
  /**
   * Missing until now, so the dealer's Services page printed `load-planner`.
   * What the dealer gets from it is when to order which tanker. The English is
   * what the admin's humanising fallback already printed, as for water ingress,
   * so no admin screen or alert title changes.
   */
  'load-planner': { en: 'Load planner', hi: 'टैंकर मंगाने की योजना', or: 'ଟ୍ୟାଙ୍କର ମଗାଇବାର ଯୋଜନା' },
  'darpan': { en: 'Darpan feedback', hi: 'दर्पण फीडबैक', or: 'ଦର୍ପଣ ଫିଡ୍‌ବ୍ୟାକ୍' },
  /** Missing until now too. The dealer's question is simply whether supply is open. */
  'ro-supply-status': { en: 'RO supply status', hi: 'सप्लाई की स्थिति', or: 'ସପ୍ଲାଇର ସ୍ଥିତି' },
  /**
   * Dealers already call both halves of this by their English names — the
   * officer comes for "कैलिब्रेशन", IndianOil pays a "सब्सिडी" — so those are the
   * words, and "क्लेम" is what MDG does with them.
   */
  'calibration-claim': { en: 'Calibration subsidy claim', hi: 'कैलिब्रेशन सब्सिडी क्लेम', or: 'କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି କ୍ଲେମ୍' },
  /**
   * The portal's own words, which is what the dealer sees on the portal and hears
   * from the sales officer; "पावती" says what MDG does with it.
   */
  'du-otp-acknowledgement': { en: 'DU OTP acknowledgement', hi: 'DU OTP की पावती', or: 'DU OTP ସ୍ୱୀକୃତି' },
  /** The portal's own name for it, and the one the sales officer uses. */
  'mock-drill': { en: 'Mock drill report', hi: 'मॉक ड्रिल रिपोर्ट', or: 'ମକ୍ ଡ୍ରିଲ୍ ରିପୋର୍ଟ' },
  /** The portal's own group name: "Dealer Declarations". */
  'dealer-declarations': { en: 'IndianOil declarations', hi: 'इंडियन ऑयल डिक्लेरेशन', or: 'Indian Oil ଘୋଷଣା' },
  /**
   * The portal's own name for it ("TT" is the sales officer's word for the tanker);
   * "पावती" says what MDG does with it, as for the DU OTP.
   */
  'tt-acknowledgement': { en: 'TT acknowledgement', hi: 'टैंकर की पावती', or: 'ଟ୍ୟାଙ୍କର ସ୍ୱୀକୃତି' },
  /** ADR 0041. "लोड" is the dealer's own word for a tanker order ("load lagana"). */
  'fuel-indent': { en: 'Fuel orders', hi: 'लोड ऑर्डर', or: 'ଲୋଡ୍ ଅର୍ଡର' },
  /** ADR 0048. "स्टॉक" is the pump's own word for what is in the tanks. */
  'stock-check': { en: 'Stock check', hi: 'टैंक का स्टॉक', or: 'ଟାଙ୍କରେ ଥିବା ଷ୍ଟକ୍' },
  /** ADR 0063. "हिसाब" is what a dealer calls matching what came in with what went out. */
  'tank-hisaab': { en: 'Tank Hisaab', hi: 'टैंक का हिसाब', or: 'ଟାଙ୍କର ହିସାବ' },
  /** ADR 0049. The portal's own name for the page ("Electrical Audit Compliance"). */
  'electrical-audit': { en: 'Electrical audit compliance', hi: 'इलेक्ट्रिकल ऑडिट कंप्लायंस', or: 'ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ କମ୍ପ୍ଲାଏନ୍ସ' },
  /** ADR 0052. "शिकायत" is what a dealer calls it: the card machine, the automation or a nozzle is broken. */
  'maintenance-complaints': { en: 'Complaints', hi: 'शिकायतें (मशीन ख़राब)' },
  /** ADR 0053. "वर्क परमिट" is the word on the pump: the engineer cannot start without it. */
  'work-permits': { en: 'Work permits', hi: 'वर्क परमिट' },
  /**
   * Not a service the owner takes: the run MDG makes when the owner taps "Forgot
   * password?" in the SDMS login box. Named for what it is so the admin's run
   * history reads plainly.
   */
  'sdms-password-reset': { en: 'Forgot SDMS password', hi: 'SDMS पासवर्ड भूल गए', or: 'SDMS ପାସୱାର୍ଡ ଭୁଲିଯାଇଛି' },
  /** The same for the old SDMS login (IndianOil's "Business Login"), asked only on demand. */
  'sdms-old-password-reset': {
    en: 'Forgot old SDMS password',
    hi: 'पुराने SDMS का पासवर्ड भूल गए',
    or: 'ପୁରୁଣା SDMS ର ପାସୱାର୍ଡ ଭୁଲିଯାଇଛି',
  },
  /** The same for the IRAS login (the portal's "Dealer Forgot Password" box). */
  'iras-password-reset': { en: 'Forgot IRAS password', hi: 'IRAS पासवर्ड भूल गए' },
};

/**
 * The name of a service in both languages.
 *
 * An id we do not know degrades to the id itself in both columns rather than
 * throwing: a plugin can be registered on the backend and deployed before this
 * table catches up, and a dealer seeing a slug for a day is a great deal better
 * than a Services page that crashes on the one service they just bought.
 */
export function serviceLabel(serviceId: string): ServiceLabel {
  return SERVICE_LABELS[serviceId] ?? { en: serviceId, hi: serviceId, or: serviceId };
}

/**
 * What each service gives the pump, in plain words, both languages. Keyed by
 * service id. Read by the services card in the dealer app (onboarding v2) and
 * by the chat assistant's catalogue (`brief/about.ts`), so a service is
 * described one way everywhere.
 *
 * The rules these lines keep, because the assistant repeats them and its fence
 * checks every word: NO DIGITS, NO PRICES, NO TERMS, NO TIMES, and no method
 * beyond "MDG's team does it" — never software, automation or schedules.
 */
export const SERVICE_ABOUT: Readonly<Record<string, { en: string; hi: string; or?: string }>> = {
  // Not "stock variation sheet": the fence refuses the word "variation" unless the
  // turn holds that sheet's figures, and a description it cannot see past would
  // only manufacture refusals. The DSR card shows the second sheet itself.
  'dsr-report': {
    en: "the day's sales and the stock in the tanks, as two sheets every day",
    hi: 'दिन की बिक्री और टंकी का स्टॉक, रोज़ दो शीट में',
    or: 'ଦିନର ବିକ୍ରି ଏବଂ ଟାଙ୍କରେ ଥିବା ଷ୍ଟକ୍, ପ୍ରତିଦିନ ଦୁଇଟି ସିଟ୍ ଆକାରରେ',
  },
  'credit-dod-monitoring': {
    en: "how much has to reach IndianOil's account, and by when",
    hi: 'इंडियन ऑयल के खाते में कितना जमा करना है, और कब तक',
    or: 'Indian Oil ର ଖାତାରେ କେତେ ଜମା କରିବାକୁ ହେବ, ଏବଂ କେବେ ସୁଦ୍ଧା',
  },
  'water-ingress-testing': {
    en: 'the tank water checks, kept up to date on time',
    hi: 'टैंक में पानी की जाँच, समय पर अपडेट',
    or: 'ଟାଙ୍କରେ ପାଣି ଯାଞ୍ଚ, ଠିକ୍ ସମୟରେ ଅପଡେଟ୍',
  },
  'tt-density': {
    en: "the density of each new tanker, as a report that opens from the team's note in your chat",
    hi: 'हर नए टैंकर की डेंसिटी, एक रिपोर्ट में जो चैट में टीम के संदेश के बटन से खुलती है',
  },
  'tanker-documents': {
    en: "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out",
    hi: 'आपके टैंकर के काग़ज़ (रोड परमिट, बीमा, लाइसेंस वग़ैरह) एक जगह, और किसी की तारीख़ ख़त्म होने से पहले चैट में चेतावनी',
  },
  'ro-supply-status': {
    en: 'whether supply to the pump is open, and what to do if it stops',
    hi: 'पंप की सप्लाई खुली है या नहीं, और रुके तो क्या करना है',
    or: 'ପମ୍ପକୁ ସପ୍ଲାଇ ଖୋଲା ଅଛି କି ନାହିଁ, ଏବଂ ବନ୍ଦ ହେଲେ କଣ କରିବେ',
  },
  'inspection-reports': {
    en: "the pump's inspection reports, kept in one place",
    hi: 'पंप की इंस्पेक्शन रिपोर्ट, एक जगह',
    or: 'ପମ୍ପର ପରିଦର୍ଶନ ରିପୋର୍ଟ, ଗୋଟିଏ ଜାଗାରେ',
  },
  'load-planner': {
    en: 'when to order the next tanker, planned a few days ahead',
    hi: 'अगला टैंकर कब मंगाना है, कुछ दिन पहले से योजना',
    or: 'ପରବର୍ତ୍ତୀ ଟ୍ୟାଙ୍କର କେବେ ମଗାଇବେ, କେତେକ ଦିନ ଆଗରୁ ଯୋଜନା',
  },
  'darpan': {
    en: 'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page',
    hi: 'सहमति देने वाले ग्राहकों के लिए संतोषजनक दर्पण प्रतिक्रिया, मैप किए गए पंप पेज पर जमा',
    or: 'ସମ୍ମତି ଦେଇଥିବା ଗ୍ରାହକଙ୍କ ପାଇଁ ସନ୍ତୋଷଜନକ ଦର୍ପଣ ପ୍ରତିକ୍ରିୟା, ମ୍ୟାପ୍ ହୋଇଥିବା ପମ୍ପ ପେଜ୍‌ରେ ଜମା',
  },
  'iras-shift-data': {
    en: 'the readings of every shift, which the daily sales report is built from',
    hi: 'हर शिफ्ट की रीडिंग, जिससे रोज़ की बिक्री रिपोर्ट बनती है',
    or: 'ପ୍ରତ୍ୟେକ ଶିଫ୍ଟର ରିଡିଂ, ଯାହାରୁ ପ୍ରତିଦିନର ବିକ୍ରି ରିପୋର୍ଟ ତିଆରି ହୁଏ',
  },
  'bpcl-iot-data': {
    en: "the day's meter and tank readings, which the daily sales report is built from",
    hi: 'दिन की मीटर और टैंक की रीडिंग, जिससे रोज़ की बिक्री रिपोर्ट बनती है',
    or: 'ଦିନର ମିଟର ଏବଂ ଟାଙ୍କ ରିଡିଂ, ଯାହାରୁ ପ୍ରତିଦିନର ବିକ୍ରି ରିପୋର୍ଟ ତିଆରି ହୁଏ',
  },
  'hpcl-portal-data': {
    en: "an HPCL pump's day of meter and tank readings, which the daily sales report is built from",
    hi: 'HPCL पंप के दिन की मीटर और टैंक की रीडिंग, जिससे रोज़ की बिक्री रिपोर्ट बनती है',
    or: 'HPCL ପମ୍ପର ଦିନର ମିଟର ଏବଂ ଟାଙ୍କ ରିଡିଂ, ଯାହାରୁ ପ୍ରତିଦିନର ବିକ୍ରି ରିପୋର୍ଟ ତିଆରି ହୁଏ',
  },
  'hpcl-account': {
    en: 'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands',
    hi: 'पंप का HPCL को बकाया, उस पर HPCL का लगाया ब्याज, HPCL को मिले पैसे, और हर लोड ऑर्डर की स्थिति',
    or: 'ପମ୍ପ HPCL କୁ କେତେ ବାକି ଦେବ, ସେଥିରେ HPCL ଲଗାଇଥିବା ସୁଧ, HPCL ପାଇଥିବା ଟଙ୍କା, ଏବଂ ପ୍ରତ୍ୟେକ ଲୋଡ୍ ଅର୍ଡର କେଉଁ ସ୍ଥିତିରେ ଅଛି',
  },
  'hpcl-inspection-reports': {
    en: "an HPCL pump's QA inspection reports, kept in one place",
    hi: 'HPCL पंप की QA इंस्पेक्शन रिपोर्ट, एक जगह',
    or: 'HPCL ପମ୍ପର QA ପରିଦର୍ଶନ ରିପୋର୍ଟ, ଗୋଟିଏ ଜାଗାରେ',
  },
  'custom-request': {
    en: 'any other piece of work the owner asks MDG for',
    hi: 'कोई भी और काम जो मालिक MDG से करवाना चाहें',
    or: 'ମାଲିକ MDG ପାଖରୁ କରାଇବାକୁ ଚାହୁଁଥିବା ଅନ୍ୟ ଯେକୌଣସି କାମ',
  },
  'calibration-claim': {
    en: 'the yearly calibration subsidy, claimed from IndianOil for the owner',
    hi: 'सालाना कैलिब्रेशन की सब्सिडी, मालिक की ओर से इंडियन ऑयल से क्लेम',
    or: 'ବାର୍ଷିକ କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି, ମାଲିକଙ୍କ ତରଫରୁ Indian Oil ଠାରୁ କ୍ଲେମ୍',
  },
  'du-otp-acknowledgement': {
    en: "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped",
    hi: 'इंडियन ऑयल पोर्टल पर DU OTP की पावती — समय पर पकड़ना और मालिक की ओर से जमा करना, ताकि सप्लाई न रुके',
    or: 'Indian Oil ପୋର୍ଟାଲରେ DU OTP ସ୍ୱୀକୃତି — ଠିକ୍ ସମୟରେ ଧରି ମାଲିକଙ୍କ ତରଫରୁ ଦାଖଲ କରିବା, ଯେପରି ସପ୍ଲାଇ ବନ୍ଦ ନ ହୁଏ',
  },
  'mock-drill': {
    en: "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised",
    hi: 'आपातकालीन मॉक ड्रिल की रिपोर्ट, दो फ़ोटो और ड्रिल के प्रकार से इंडियन ऑयल पोर्टल पर मालिक की ओर से जमा',
    or: 'ଜରୁରୀକାଳୀନ ମକ୍ ଡ୍ରିଲ୍ ରିପୋର୍ଟ, ଦୁଇଟି ଫଟୋ ଏବଂ ଅଭ୍ୟାସ କରାଯାଇଥିବା ଜରୁରୀକାଳୀନ ପ୍ରକାର ଅନୁସାରେ, ମାଲିକଙ୍କ ତରଫରୁ Indian Oil ପୋର୍ଟାଲରେ ଦାଖଲ',
  },
  'dealer-declarations': {
    en: "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty",
    hi: 'इंडियन ऑयल पोर्टल के डीलर डिक्लेरेशन मालिक की ओर से समय पर भरना — रोज़ का सेफ्टी डिक्लेरेशन, हर हफ़्ते दो फ़ोटो से वॉशरूम की सफ़ाई का डिक्लेरेशन और एक बार का स्टैंडर्ड फ़ॉर्म; ब्रांडेड फ्यूल का फ़ॉर्म खाली हो तो MDG की टीम को बताना',
    or: 'Indian Oil ପୋର୍ଟାଲର ଡିଲର ଘୋଷଣା ମାଲିକଙ୍କ ତରଫରୁ ଠିକ୍ ସମୟରେ ଭରିବା — ପ୍ରତିଦିନର ସେଫ୍ଟି ଘୋଷଣା, ପ୍ରତି ସପ୍ତାହରେ ଦୁଇଟି ଫଟୋରୁ ୱାଶରୁମ୍ ସଫେଇ ଘୋଷଣା, ଏବଂ ଥରେ ଭରାଯାଉଥିବା ଷ୍ଟାଣ୍ଡାର୍ଡ ଫର୍ମ; ବ୍ରାଣ୍ଡେଡ୍ ଫ୍ୟୁଲ୍ ଫର୍ମ ଖାଲି ଥିଲେ MDG ଟିମ୍ ପାଖକୁ ଜଣାଇବା',
  },
  'tt-acknowledgement': {
    en: "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you",
    hi: 'दिन के टैंकरों की पावती इंडियन ऑयल पोर्टल पर मालिक की ओर से, गाड़ी की हालत Excellent भरकर (MDG गाड़ी की जाँच नहीं करता), और पोर्टल की पुष्टि चैट में बताना और आज पेज पर "आज MDG ने किया" में दिखाना',
  },
  'fuel-indent': {
    en: "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time",
    hi: 'इंडियन ऑयल पोर्टल पर लोड ऑर्डर (इंडेंट) — चैट में ऑर्डर पढ़कर सुनाने के बाद मालिक की "हाँ" पर मालिक की ओर से लगाना, हर ऑर्डर पर नज़र रखना, और टैंकर लगते ही उसका नंबर और शिपमेंट का समय मालिकों और मैनेजर को चैट में बताना',
    or: 'Indian Oil ପୋର୍ଟାଲରେ ଲୋଡ୍ ଅର୍ଡର (ଇଣ୍ଡେଣ୍ଟ) — ଚାଟରେ ଅର୍ଡର ପଢ଼ି ଶୁଣାଇବା ପରେ ମାଲିକ "ହଁ" କହିଲେ ମାଲିକଙ୍କ ତରଫରୁ ଲଗାଇବା, ପ୍ରତ୍ୟେକ ଅର୍ଡର ଉପରେ ନଜର ରଖିବା, ଏବଂ ଟ୍ୟାଙ୍କର ଲାଗିବା ମାତ୍ରେ ତାହାର ନମ୍ବର ଏବଂ ଶିପମେଣ୍ଟ ସମୟ ମାଲିକ ଏବଂ ମ୍ୟାନେଜରଙ୍କୁ ଚାଟରେ ଜଣାଇବା',
  },
  'stock-check': {
    en: "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat",
    hi: 'हर टैंक में अभी कितना तेल है — मालिक या मैनेजर के चैट में पूछते ही IRAS से निकालकर, हर टैंक, उसके लीटर और रीडिंग के समय के साथ एक रिपोर्ट में, जो चैट में टीम के संदेश के बटन से खुलती है',
  },
  'tank-hisaab': {
    en: "whether a tanker was really short and how much fuel was lost: from one low point of a tank to the next, what came in on the invoices is matched with what went out through the nozzle meters, and the owner gets the result in the chat as a report with each tanker, the litres sold and the litres missing",
    hi: 'टैंकर सच में कम आया या नहीं, और कितना तेल कम हुआ — टैंक के एक बार ख़ाली होने से अगली बार ख़ाली होने तक, इनवॉइस से आए तेल को नोज़ल के मीटर से निकले तेल से मिलाकर, मालिक को चैट में रिपोर्ट, जिसमें हर टैंकर, बिके लीटर और कम निकले लीटर होते हैं',
    or: 'ଟ୍ୟାଙ୍କର ପ୍ରକୃତରେ କମ୍ ଆସିଛି କି ନାହିଁ ଏବଂ କେତେ ତେଲ କମିଛି — ଟାଙ୍କର ଗୋଟିଏ କମ୍ ସ୍ତରରୁ ପରବର୍ତ୍ତୀ କମ୍ ସ୍ତର ପର୍ଯ୍ୟନ୍ତ, ଇନଭଏସରେ ଆସିଥିବା ତେଲକୁ ନୋଜଲ ମିଟରରୁ ବାହାରିଥିବା ତେଲ ସହ ମିଳାଇ, ମାଲିକଙ୍କୁ ଚାଟରେ ରିପୋର୍ଟ',
  },
  'electrical-audit': {
    en: "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat",
    hi: 'इंडियन ऑयल के इलेक्ट्रिकल ऑडिट के खुले पॉइंट — मालिक या मैनेजर के चैट में कहते ही पोर्टल पर हर पॉइंट "Yes" और कार्रवाई "Done" भरकर सेव और सबमिट करना, और क्या जमा हुआ वह चैट में बताना',
    or: 'Indian Oil ର ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ ଅନୁସାରେ ଖୋଲା ଥିବା ପଏଣ୍ଟ — ମାଲିକ କିମ୍ବା ମ୍ୟାନେଜର ଚାଟରେ କହିବା ମାତ୍ରେ ପୋର୍ଟାଲରେ ପ୍ରତ୍ୟେକ ପଏଣ୍ଟ "Yes" ଏବଂ ପଦକ୍ଷେପ "Done" ଭରି ସେଭ୍ କରି ଦାଖଲ କରିବା, ଏବଂ କଣ ଦାଖଲ ହେଲା ତାହା ଚାଟରେ ଜଣାଇବା',
  },
  'maintenance-complaints': {
    en: "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again",
    hi: 'पंप पर कुछ ख़राब होने पर — कार्ड मशीन, ऑटोमेशन, डिस्पेंसर या कोई और सुविधा — चैट में अपने शब्दों में बताना, आपकी "हाँ" के बाद इंडियन ऑयल के पोर्टल पर दर्ज करना, हर कदम पर नज़र रखना, और ठीक चलने की आपकी बात पर बंद करना',
  },
  'work-permits': {
    en: "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done",
    hi: 'पंप पर काम शुरू करने से पहले इंजीनियर को चाहिए वर्क परमिट — चैट में बताइए कौन आया और किस काम के लिए, MDG इंडियन ऑयल का फ़ॉर्म भरता है, आपके लेटरहेड पर अधिकार-पत्र बनाता है, परमिट की PDF भेजता है, और काम पूरा होने की आपकी बात पर परमिट बंद करता है',
  },
  'sdms-password-reset': {
    en: "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone",
    hi: 'इंडियन ऑयल पुराना SDMS पासवर्ड खत्म कर दे तो नया पासवर्ड, मालिक के फ़ोन पर आए OTP से',
    or: 'Indian Oil ପୁରୁଣା SDMS ପାସୱାର୍ଡର ମିଆଦ ସାରିଦେଲେ ନୂଆ ପାସୱାର୍ଡ, ମାଲିକଙ୍କ ଫୋନରେ ଆସିଥିବା OTP ଦ୍ୱାରା',
  },
  'sdms-old-password-reset': {
    en: "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone",
    hi: 'पुराने SDMS लॉगिन (IndianOil का Business Login) का नया पासवर्ड, मालिक के फ़ोन पर आए OTP से',
    or: 'ପୁରୁଣା SDMS ଲଗଇନ୍ (Indian Oil ର Business Login) ପାଇଁ ନୂଆ ପାସୱାର୍ଡ, ମାଲିକଙ୍କ ଫୋନରେ ଆସିଥିବା OTP ଦ୍ୱାରା',
  },
  'iras-password-reset': {
    en: "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone",
    hi: 'मालिक IRAS का पासवर्ड भूल जाए तो नया पासवर्ड, मालिक के फ़ोन पर आए OTP से',
  },
};

/**
 * Services MDG runs for the outlet behind the scenes, that are not part of what
 * the owner takes or pays for: never listed on the dealer's Services page.
 */
export const BACKGROUND_SERVICE_IDS: readonly string[] = [
  'sdms-password-reset',
  'sdms-old-password-reset',
  'iras-password-reset',
  // Kept for the team until the owner approves a dealer-facing card (hpcl-decisions D24).
  'hpcl-account',
];

/**
 * Services whose reports carry the owner's money and so are owner-only: a manager
 * never sees them on the Services page, and the server drops them from his list.
 */
export const OWNER_ONLY_SERVICE_IDS: readonly string[] = ['credit-dod-monitoring', 'calibration-claim'];
