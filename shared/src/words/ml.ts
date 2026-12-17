/**
 * Words overlay for 'ml': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'വരെ സാധുതയുണ്ട്',
  "We've told the owners; the order is placed only after an owner says yes.":
    'ഞങ്ങൾ ഉടമകളെ അറിയിച്ചിട്ടുണ്ട്; ഒരു ഉടമ അതെ എന്ന് പറഞ്ഞതിന് ശേഷം മാത്രമേ ഓർഡർ നൽകൂ.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'ഉടമകളെ ഇതിനകം അറിയിച്ചിട്ടുണ്ട്; ഒരു ഉടമ അതെ എന്ന് പറഞ്ഞതിന് ശേഷം മാത്രമേ ഓർഡർ നൽകൂ.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'നിങ്ങളുടെ ഒരു ഓർഡർ ഇപ്പോൾ നിങ്ങളുടെ "അതെ" കാത്തിരിക്കുകയാണ് — ഇത് അതിൽ ചേർത്തിട്ടില്ല. ആദ്യം അത് പൂർത്തിയാക്കൂ; മാനേജരുടെ ഓർഡറും വേണമെങ്കിൽ, അതിന് ശേഷം ഇന്ധനം, KL, ദിവസം എന്നിവ എഴുതൂ.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'നിങ്ങളുടെ ഒരു ഓർഡർ ഇപ്പോൾ തയ്യാറാക്കിക്കൊണ്ടിരിക്കുകയാണ് — ഇത് അതിൽ ചേർത്തിട്ടില്ല. ആ ഓർഡറിൽ ചേർക്കാൻ ഇന്ധനവും KL ഉം എഴുതൂ; വേറെ ഓർഡർ ആണെങ്കിൽ അങ്ങനെ പറയൂ.',
  'To order it, write the fuel, the KL and the day.':
    'ഓർഡർ ചെയ്യാൻ ഇന്ധനം, KL, ദിവസം എന്നിവ എഴുതൂ.',
  "We'll check this and reply right here.": 'ഞങ്ങൾ ഇത് പരിശോധിച്ച് ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'ഞങ്ങൾ ഇപ്പോൾ അൽപ്പം തിരക്കിലാണ്. നിങ്ങൾ ചോദിച്ചതെല്ലാം ഞങ്ങൾക്ക് കിട്ടിയിട്ടുണ്ട് — ഇവിടെത്തന്നെ മറുപടി തരാം.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'ഹലോ! നിങ്ങൾക്ക് എന്താണ് വേണ്ടത് — റിപ്പോർട്ട്, സാന്ദ്രത, ജീവനക്കാരുടെ പോയിന്റ്, അതോ രേഖ?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    '{date}-ലെ ഡെയ്‌ലി സെയിൽസ് റിപ്പോർട്ട് ഞങ്ങൾ അയച്ചിട്ടുണ്ട്. ഞങ്ങളുടെ സന്ദേശത്തിലെ ബട്ടൺ അത് തുറക്കും.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date}-ലെ റിപ്പോർട്ട് തയ്യാറായി, ഞങ്ങൾ അത് പരിശോധിക്കുകയാണ്. അത് കഴിഞ്ഞാൽ ഇവിടെ അയയ്ക്കാം.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date}-ലെ റിപ്പോർട്ട് ഇതുവരെ തയ്യാറായിട്ടില്ല. ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date}-ലെ റിപ്പോർട്ട് തിരുത്തിക്കൊണ്ടിരിക്കുകയാണ്. തിരുത്തിയത് തയ്യാറായാൽ ഉടൻ ഇവിടെ അയയ്ക്കാം.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date}-ലെ റിപ്പോർട്ട് ഇതുവരെ തയ്യാറായിട്ടില്ല. ഞങ്ങളുടെ കയ്യിലുള്ള ഏറ്റവും പുതിയത് {have}-ലേതാണ്, അത് ഞങ്ങൾ ഇതിനകം അയച്ചിട്ടുണ്ട് — ഞങ്ങളുടെ സന്ദേശത്തിലെ ബട്ടൺ അത് തുറക്കും.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date}-ലെ റിപ്പോർട്ട് ഇതുവരെ തയ്യാറായിട്ടില്ല. ഞങ്ങളുടെ കയ്യിലുള്ള ഏറ്റവും പുതിയത് {have}-ലേതാണ്, അത് ഞങ്ങൾ പരിശോധിക്കുകയാണ്.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date}-ലെ റിപ്പോർട്ട് ഇതുവരെ തയ്യാറായിട്ടില്ല. ഞങ്ങളുടെ കയ്യിലുള്ള ഏറ്റവും പുതിയത് {have}-ലേതാണ്, അത് തിരുത്തിക്കൊണ്ടിരിക്കുകയാണ്.',
  'Sending the report for {date} again.': '{date}-ലെ റിപ്പോർട്ട് വീണ്ടും അയയ്ക്കുന്നു.',
  'The density register page for {date} has reached us.':
    '{date}-ലെ സാന്ദ്രത രജിസ്റ്റർ പേജ് ഞങ്ങൾക്ക് കിട്ടി.',
  "The density register page for {date} hasn't reached us.":
    '{date}-ലെ സാന്ദ്രത രജിസ്റ്റർ പേജ് ഞങ്ങൾക്ക് കിട്ടിയിട്ടില്ല.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date}-ലെ സാന്ദ്രത രജിസ്റ്റർ പേജ് ഞങ്ങൾക്ക് കിട്ടിയിട്ടില്ല. ആ ദിവസത്തെ പേജിന്റെ ഫോട്ടോ ഇവിടെത്തന്നെ അയയ്ക്കൂ.',
  'The most recent density register page we have is for {date}.':
    'ഞങ്ങളുടെ കയ്യിലുള്ള ഏറ്റവും പുതിയ സാന്ദ്രത രജിസ്റ്റർ പേജ് {date}-ലേതാണ്.',
  'No density register page has reached us yet.':
    'ഒരു സാന്ദ്രത രജിസ്റ്റർ പേജും ഞങ്ങൾക്ക് ഇതുവരെ കിട്ടിയിട്ടില്ല.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date}-ന് {expected} പരിശോധനകളിൽ {recorded} രേഖപ്പെടുത്തി. {window} പരിശോധന ഇപ്പോൾ തുറന്നിരിക്കുന്നു.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} ന് ഞങ്ങളുടെ പക്കൽ ഇതുവരെ ഒന്നും രേഖപ്പെടുത്തിയിട്ടില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്.',
  'Your outlet’s {field}: {value}': 'നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ {field}: {value} — {expiry} വരെ സാധുതയുണ്ട്.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ {field}: {value} — {expiry}-ന് കാലാവധി കഴിഞ്ഞു.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'നിങ്ങളുടെ {field} ഞങ്ങളുടെ ഫയലിൽ ഇതുവരെ ഇല്ല. ഞങ്ങളോട് പറയൂ, ഞങ്ങൾ ചേർക്കാം.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'ഈ പെട്രോൾ പമ്പ് വിവരങ്ങൾ ഞങ്ങളുടെ ഫയലിലുണ്ട്: {items}. ഏതാണ് വേണ്ടതെന്ന് ഞങ്ങളോട് പറയൂ.',
  'No outlet details are recorded with us yet.':
    'പെട്രോൾ പമ്പ് വിവരങ്ങളൊന്നും ഞങ്ങളുടെ പക്കൽ ഇതുവരെ രേഖപ്പെടുത്തിയിട്ടില്ല.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'ഇവ ഇനിയും ബാക്കിയുണ്ട്: {items}. പൂർണ്ണ ലിസ്റ്റും ഫോട്ടോകൾ എവിടെ അയയ്ക്കണമെന്നും താഴെയുള്ള Kavach ബട്ടണിന് കീഴിലുണ്ട്.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ഇപ്പോൾ നിങ്ങളുടെ ഭാഗത്ത് ഒന്നും ബാക്കിയില്ല. MDG ഇപ്പോഴും പരിശോധിക്കുന്നവ താഴെയുള്ള Kavach ബട്ടണിന് കീഴിൽ കാണാം.',
  'The team has {points} points for {month}.': '{month}-ൽ ടീമിന് {points} പോയിന്റ് ഉണ്ട്.',
  '{name} is marked on leave for {date}.': '{date}-ന് {name} അവധിയായി രേഖപ്പെടുത്തിയിട്ടുണ്ട്.',
  '{name} is not marked on leave for {date}.': '{date}-ന് {name} അവധിയായി രേഖപ്പെടുത്തിയിട്ടില്ല.',
  'Points were last submitted for {date} — {points} points.':
    'പോയിന്റുകൾ അവസാനമായി സമർപ്പിച്ചത് {date}-ലേക്കാണ് — {points} പോയിന്റ്.',
  'No points have been submitted yet.': 'പോയിന്റുകൾ ഇതുവരെ സമർപ്പിച്ചിട്ടില്ല.',
  'These services are running for your outlet: {services}':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഈ സേവനങ്ങൾ നടക്കുന്നുണ്ട്: {services}',
  'No services are running for your outlet at the moment.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഇപ്പോൾ ഒരു സേവനവും നടക്കുന്നില്ല.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} നിങ്ങളുടെ പെട്രോൾ പമ്പിന് നടക്കുന്നില്ല. നടക്കുന്നവ ഇവയാണ്: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} നിങ്ങളുടെ പെട്രോൾ പമ്പിന് നടക്കുന്നില്ല, മറ്റൊരു സേവനവും നടക്കുന്നില്ല.',
  'The last work logged was on {date} — {service}.':
    'അവസാനമായി രേഖപ്പെടുത്തിയ ജോലി {date}-ന് ആയിരുന്നു — {service}.',
  'No work has been logged yet.': 'ജോലിയൊന്നും ഇതുവരെ രേഖപ്പെടുത്തിയിട്ടില്ല.',
  'We need these papers from you: {items}': 'നിങ്ങളിൽ നിന്ന് ഞങ്ങൾക്ക് ഈ രേഖകൾ വേണം: {items}',
  'No papers are outstanding right now.': 'ഇപ്പോൾ ഒരു രേഖയും ബാക്കിയില്ല.',
  'These papers of yours are on our file: {items}':
    'നിങ്ങളുടെ ഈ രേഖകൾ ഞങ്ങളുടെ ഫയലിലുണ്ട്: {items}',
  'None of your papers are on our file yet.': 'നിങ്ങളുടെ രേഖകളൊന്നും ഞങ്ങളുടെ ഫയലിൽ ഇതുവരെ ഇല്ല.',
  'These papers are running out: {items}': 'ഈ രേഖകളുടെ കാലാവധി തീരാറായി: {items}',
  'Your {paper} — valid till {expiry}.': 'നിങ്ങളുടെ {paper} — {expiry} വരെ സാധുതയുണ്ട്.',
  'Your {paper} — it expired on {expiry}.': 'നിങ്ങളുടെ {paper} — {expiry}-ന് കാലാവധി കഴിഞ്ഞു.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'നിങ്ങളുടെ {paper} ഞങ്ങളുടെ ഫയലിലുണ്ട്. അതിന് സാധുതാ തീയതി രേഖപ്പെടുത്തിയിട്ടില്ല.',
  'Sending your {paper}.': 'നിങ്ങളുടെ {paper} അയയ്ക്കുന്നു.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'നിങ്ങളുടെ {paper} അയയ്ക്കുന്നു. ഇതിന്റെ കാലാവധി കഴിഞ്ഞു — {validity}.',
  "We'll check the rest and reply right here.":
    'ബാക്കിയുള്ളത് ഞങ്ങൾ പരിശോധിച്ച് ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ഇപ്പോൾ നിങ്ങളുടെ ഭാഗത്ത് ഒന്നും കാത്തിരിക്കുന്നില്ല — ബാക്കിയുള്ളത് ഞങ്ങളുടെ ഭാഗത്താണ്.',
  'We need these from you: {items}': 'നിങ്ങളിൽ നിന്ന് ഞങ്ങൾക്ക് ഇവ വേണം: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'നിങ്ങളുടെ ഭാഗത്ത് ഒന്നും ബാക്കിയില്ല. ഇവ ഞങ്ങളുടെ പക്കലുണ്ട്, ഞങ്ങൾ നോക്കിക്കൊണ്ടിരിക്കുകയാണ്: {items}',
  "You're welcome. Anything else, just say so here.":
    'സ്വാഗതം. വേറെ എന്തെങ്കിലും വേണമെങ്കിൽ ഇവിടെത്തന്നെ പറയൂ.',
  'All good here, thank you! What would you like to check about your outlet?':
    'ഇവിടെ എല്ലാം നല്ലത്, നന്ദി! നിങ്ങളുടെ പെട്രോൾ പമ്പിനെക്കുറിച്ച് എന്താണ് പരിശോധിക്കേണ്ടത്?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ആ കണക്ക് ചാറ്റിലൂടെ നൽകാൻ ഞങ്ങൾക്ക് കഴിയില്ല. ഞങ്ങൾ ഇത് അന്വേഷിച്ച് ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "Right — we'll take this up and reply right here.":
    'ശരി — ഞങ്ങൾ ഇത് ഏറ്റെടുത്ത് ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "Got what you sent. We'll take a look and reply right here.":
    'നിങ്ങൾ അയച്ചത് കിട്ടി. ഞങ്ങൾ നോക്കി ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ഈ വോയ്സ് നോട്ട് ഞങ്ങൾക്ക് മനസ്സിലായില്ല. ദയവായി വീണ്ടും റെക്കോർഡ് ചെയ്യൂ, അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യൂ.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'ഈ വോയ്സ് നോട്ട് ഞങ്ങൾക്ക് കൈകാര്യം ചെയ്യാൻ കഴിയാത്തത്ര നീളമുള്ളതാണ്. ദയവായി ചെറുതൊന്ന് അയയ്ക്കൂ, അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യൂ.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ഈ വോയ്സ് നോട്ട് ഞങ്ങൾക്ക് മനസ്സിലായില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കാം — അല്ലെങ്കിൽ നിങ്ങൾക്ക് ഇവിടെ ടൈപ്പ് ചെയ്യാം.',
  "This one needs a proper look from us — we'll reply right here.":
    'ഇത് ഞങ്ങൾ ശരിക്കും ശ്രദ്ധിച്ച് നോക്കേണ്ടതാണ് — ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'ഇതിന് ഉത്തരം പറയുന്നതിന് മുമ്പ് ഞങ്ങൾക്ക് ഉറപ്പാക്കണം — ഞങ്ങൾ പരിശോധിച്ച് ഇവിടെത്തന്നെ മറുപടി തരാം.',
  'We will see this in the morning and reply right here.':
    'ഇത് ഞങ്ങൾ രാവിലെ നോക്കി ഇവിടെത്തന്നെ മറുപടി തരാം.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ഇത് ഞങ്ങൾക്ക് മനസ്സിലായില്ല, അതുകൊണ്ട് നിങ്ങളുടെ സന്ദേശങ്ങൾ ഞങ്ങൾ നോക്കുകയാണ്. ഇവിടെ മറുപടി തരാം.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'നിങ്ങളുടെ സ്വന്തം പെട്രോൾ പമ്പിന്റെ രേഖകൾ മാത്രമേ ഞങ്ങൾക്ക് നോക്കാൻ കഴിയൂ. ഇത് മറ്റൊരു പെട്രോൾ പമ്പിനെക്കുറിച്ചാണെങ്കിൽ ഇവിടെത്തന്നെ ഞങ്ങളോട് പറയൂ.',
  "Tell us the name and we'll check it for you.":
    'പേര് ഞങ്ങളോട് പറയൂ, ഞങ്ങൾ നിങ്ങൾക്കായി പരിശോധിക്കാം.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date}-ലെ സാന്ദ്രത രജിസ്റ്റർ പേജ് കിട്ടി, അത് രേഖയിൽ ചേർത്തിട്ടുണ്ട്. ഞങ്ങൾ നോക്കാം.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ഫോട്ടോ കിട്ടി. പലതും കാത്തിരിക്കുന്നുണ്ട് — {items} — അതുകൊണ്ട് ഇത് ഏതിനുള്ളതാണെന്ന് ഞങ്ങൾക്ക് ഉറപ്പില്ല. ഏതിനാണോ അതിന്, ഞങ്ങളുടെ സന്ദേശത്തിലെ “Send photo” അമർത്തൂ. ഞങ്ങളും ഇത് നോക്കാം.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ഫോട്ടോ കിട്ടി, ഞങ്ങളുടെ പക്കലുണ്ട്. ഇപ്പോൾ നിങ്ങളുടെ ഭാഗത്ത് ഒന്നും ബാക്കിയില്ല, എങ്കിലും ഞങ്ങൾ ഇത് നോക്കാം.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ഫോട്ടോ കിട്ടി, ഞങ്ങൾ നോക്കാം. പക്ഷേ നിങ്ങളുടെ ഓർഡർ ഇതുവരെ പൂർത്തിയായിട്ടില്ല — മുകളിലുള്ള ഞങ്ങളുടെ ചോദ്യത്തിന് ഇവിടെ ഉത്തരം തരൂ.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ഫോട്ടോ കിട്ടി, ഞങ്ങൾ നോക്കാം. പക്ഷേ നിങ്ങളുടെ ഓർഡർ ഇതുവരെ പൂർത്തിയായിട്ടില്ല — താഴെയുള്ള ഞങ്ങളുടെ ചോദ്യത്തിന് ഉത്തരം തിരഞ്ഞെടുക്കൂ, അല്ലെങ്കിൽ ഇവിടെ ടൈപ്പ് ചെയ്യൂ.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ഫോട്ടോ കിട്ടി, ഞങ്ങളുടെ പക്കലുണ്ട്, പക്ഷേ ആ ദിവസത്തെ രജിസ്റ്ററിൽ ഇത് ചേർക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് ശരിയാക്കാം.',
  'Autopay is on': 'Autopay ഓൺ ചെയ്ത നിലയിലാണ്',
  'Autopay stopped': 'Autopay നിർത്തിയിരിക്കുന്നു',
  'Autopay did not go through': 'Autopay പൂർത്തിയായില്ല',
  'We will refund your first month. Our team will call you about it.':
    'നിങ്ങളുടെ ആദ്യ മാസത്തെ തുക ഞങ്ങൾ റീഫണ്ട് ചെയ്യും. ഞങ്ങളുടെ ടീം ഇതിനെക്കുറിച്ച് നിങ്ങളെ വിളിക്കും.',
  'Refund done': 'റീഫണ്ട് ചെയ്തു',
  'Payment date moved': 'പേയ്മെന്റ് തീയതി മാറ്റി',
  'Payment received': 'പേയ്മെന്റ് ലഭിച്ചു',
  'Got it, thank you. Anything else you wanted to ask?':
    'മനസ്സിലായി, നന്ദി. വേറെ എന്തെങ്കിലും ചോദിക്കാനുണ്ടോ?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'ശരി — MDG ടീമിലെ ഒരാൾ നിങ്ങളെ വിളിക്കും. ഞങ്ങൾ എല്ലാ ദിവസവും രാവിലെ 9 മുതൽ രാത്രി 9 വരെ പ്രവർത്തിക്കുന്നു.',
  'We have finished this.': 'ഞങ്ങൾ ഇത് പൂർത്തിയാക്കി.',
  'New message': 'പുതിയ സന്ദേശം',
  'You have a new message': 'നിങ്ങൾക്ക് ഒരു പുതിയ സന്ദേശം ഉണ്ട്',
  '🎤 Voice message': '🎤 വോയ്സ് സന്ദേശം',
  '📷 Photo': '📷 ഫോട്ടോ',
  '🎬 Video': '🎬 വീഡിയോ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'ക്ഷമിക്കണം, ഇതിന് കുറച്ച് സമയം കൂടി എടുക്കുന്നു. ഞങ്ങൾ ഇത് നോക്കുന്നുണ്ട്, ഉടൻ തന്നെ ഇവിടെ അറിയിക്കാം.',
  'Tap “Send photo” below.': 'താഴെയുള്ള “Send photo” അമർത്തൂ.',
  'Tap “Send photo” below, or choose a file.':
    'താഴെയുള്ള “Send photo” അമർത്തൂ, അല്ലെങ്കിൽ ഒരു ഫയൽ തിരഞ്ഞെടുക്കൂ.',
  'We could not open that file. Please send a photo or PDF.':
    'ആ ഫയൽ തുറക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ദയവായി ഒരു ഫോട്ടോ അല്ലെങ്കിൽ PDF അയയ്ക്കൂ.',
  'We could not open that file. Please send a photo.':
    'ആ ഫയൽ തുറക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ദയവായി ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'We already have one for this and are checking it.':
    'ഇതിനുള്ള ഒന്ന് ഞങ്ങളുടെ കയ്യിൽ ഇപ്പോഴേ ഉണ്ട്, അത് പരിശോധിച്ചു കൊണ്ടിരിക്കുകയാണ്.',
  'We could not record this photo. We will look at it.':
    'ഈ ഫോട്ടോ രേഖപ്പെടുത്താൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് നോക്കാം.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'നിങ്ങളുടെ ക്രെഡിറ്റ്, DOD റിപ്പോർട്ട് തയ്യാറായി. ഞങ്ങൾ ഒരിക്കൽ പരിശോധിക്കുകയാണ്, ഉടൻ തന്നെ ഇവിടെ അയയ്ക്കാം.',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'നിങ്ങളുടെ ക്രെഡിറ്റ്, DOD റിപ്പോർട്ട് ഇപ്പോൾ തയ്യാറാക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil പോർട്ടലിൽ നിങ്ങൾക്ക് ബാക്കി തുക ഒന്നും കാണിക്കുന്നില്ല.',
  "This month's earlier sales": 'ഈ മാസത്തെ മുൻപത്തെ വിൽപ്പന',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'മാസം മാറി — ഇപ്പോൾ ആകെ തുക മുഴുവൻ മാസത്തെയും ഉൾപ്പെടുത്തുന്നു, അതുകൊണ്ട് ഇവിടെ ഒന്നും പൂരിപ്പിക്കാനില്ല.',
  'Yes, this is right': 'അതെ, ഇത് ശരിയാണ്',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'ഈ മാസത്തെ ആകെ തുകയിൽ ഞങ്ങളുടെ ആദ്യ റിപ്പോർട്ടിന് മുൻപുള്ള ദിവസങ്ങൾ ഉൾപ്പെടുന്നില്ല. ദയവായി ആ കണക്ക് താഴെ നിങ്ങളുടെ രജിസ്റ്ററിൽ നിന്ന് പൂരിപ്പിക്കൂ.',
  "Fill in this month's earlier sales": 'ഈ മാസത്തെ മുൻപത്തെ വിൽപ്പന പൂരിപ്പിക്കൂ',
  'The report you asked for.': 'നിങ്ങൾ ചോദിച്ച റിപ്പോർട്ട്.',
  'Fuel purchase invoice': 'ഇന്ധനം വാങ്ങിയ ഇൻവോയ്സ്',
  'Deposit from the dealer': 'ഡീലറിൽ നിന്നുള്ള നിക്ഷേപം',
  'Fleet card sales settled': 'ഫ്ലീറ്റ് കാർഡ് വിൽപ്പന തീർപ്പാക്കി',
  'Commission paid to the dealer': 'ഡീലർക്ക് നൽകിയ കമ്മീഷൻ',
  'Interest charged on the outstanding': 'ബാക്കി തുകയ്ക്ക് ഈടാക്കിയ പലിശ',
  'Charge on the account': 'അക്കൗണ്ടിലെ ചാർജ്',
  'Loan / EMI recovery': 'വായ്പ / EMI തിരിച്ചുപിടിക്കൽ',
  'Entry posted on the wrong side': 'എൻട്രി തെറ്റായ വശത്ത് ചേർത്തു',
  'Unrecognised ledger entry': 'തിരിച്ചറിയാത്ത ലെഡ്ജർ എൻട്രി',
  'Outstanding does not match the portal': 'ബാക്കി തുക പോർട്ടലിലേതുമായി ചേരുന്നില്ല',
  Diesel: 'ഡീസൽ',
  Petrol: 'പെട്രോൾ',
  'Pump details': 'പമ്പിന്റെ വിവരങ്ങൾ',
  'A few things about your pump. Fill them once; you can change them later.':
    'നിങ്ങളുടെ പമ്പിനെക്കുറിച്ച് ചില കാര്യങ്ങൾ. ഒരിക്കൽ പൂരിപ്പിക്കൂ; പിന്നീട് മാറ്റാം.',
  "Please fill in your pump's details — it takes a minute.":
    'ദയവായി നിങ്ങളുടെ പമ്പിന്റെ വിവരങ്ങൾ പൂരിപ്പിക്കൂ — ഒരു മിനിറ്റ് മതി.',
  'Fill in your pump details': 'നിങ്ങളുടെ പമ്പിന്റെ വിവരങ്ങൾ പൂരിപ്പിക്കൂ',
  'Which state is your petrol pump in?': 'നിങ്ങളുടെ പെട്രോൾ പമ്പ് ഏത് സംസ്ഥാനത്താണ്?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'ബാങ്ക് അവധികൾ ഓരോ സംസ്ഥാനത്തും വ്യത്യസ്തമാണ്. ഇത് നിങ്ങളുടെ ക്രെഡിറ്റ് അടയ്ക്കേണ്ട അവസാന തീയതികൾ ശരിയായി നിലനിർത്തുന്നു.',
  email: 'ഇ-മെയിൽ',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'നിങ്ങളുടെ ബിൽ ഇപ്പോൾ വീണ്ടും അയയ്ക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. കുറച്ചു കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ, അല്ലെങ്കിൽ മുകളിലെ ബിൽ സ്ട്രിപ്പിലെ "വീണ്ടും അയയ്ക്കുക" അമർത്തൂ.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ബിൽ വീണ്ടും കിട്ടാൻ മുകളിലെ ബിൽ സ്ട്രിപ്പിലെ "വീണ്ടും അയയ്ക്കുക" അമർത്തൂ.',
  'Complete payment': 'പേയ്മെന്റ് പൂർത്തിയാക്കൂ',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach-ലേക്ക് സ്വാഗതം! ഇത് MDG ടീമുമായുള്ള നിങ്ങളുടെ നേരിട്ടുള്ള ചാറ്റ് ആണ് — എന്തും ഇവിടെ ചോദിക്കാം. ആപ്പ് എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്നതിന്റെ ഒരു ചെറിയ വീഡിയോ താഴെയുണ്ട്. നിങ്ങളുടെ പങ്കാളിയെ മറ്റൊരു ഉടമയായി എങ്ങനെ ചേർക്കാം എന്നും ഇതിൽ കാണിക്കുന്നു, അങ്ങനെ ഞങ്ങൾ ചോദിക്കുന്നത് നിങ്ങൾ രണ്ടുപേർക്കും പൂരിപ്പിക്കാം. തുടങ്ങാൻ, നിങ്ങളുടെ പെട്രോൾ പമ്പ് ഏത് കമ്പനിയുടേതാണെന്ന് ഞങ്ങളോട് പറയൂ.',
  'First step: pick your company below.': 'ആദ്യ ഘട്ടം: താഴെ നിങ്ങളുടെ കമ്പനി തിരഞ്ഞെടുക്കൂ.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'ബിൽ ഏത് പേരിലും വിലാസത്തിലും തയ്യാറാക്കണം? വേണമെങ്കിൽ GST നമ്പർ ചേർക്കൂ, വേണ്ടെങ്കിൽ വിട്ടേക്കൂ.',
  'Your bill has been sent.': 'നിങ്ങളുടെ ബിൽ അയച്ചിട്ടുണ്ട്.',
  'We have received your payment, thank you!': 'നിങ്ങളുടെ പേയ്മെന്റ് ഞങ്ങൾക്ക് ലഭിച്ചു, നന്ദി!',
  'Thank you! We are now getting your services ready to start.':
    'നന്ദി! നിങ്ങളുടെ സേവനങ്ങൾ തുടങ്ങാൻ ഞങ്ങൾ ഇപ്പോൾ തയ്യാറാക്കുകയാണ്.',
  'We helped you get started in the app.': 'ആപ്പിൽ തുടങ്ങാൻ ഞങ്ങൾ നിങ്ങളെ സഹായിച്ചു.',
  "We chose your pump's company for you.":
    'നിങ്ങളുടെ പമ്പിന്റെ കമ്പനി ഞങ്ങൾ നിങ്ങൾക്കായി തിരഞ്ഞെടുത്തു.',
  'We filled in your bill details for you.':
    'നിങ്ങളുടെ ബിൽ വിവരങ്ങൾ ഞങ്ങൾ നിങ്ങൾക്കായി പൂരിപ്പിച്ചിട്ടുണ്ട്.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'നിങ്ങളുടെ സേവനങ്ങൾ തുടങ്ങി. ആദ്യ ദിവസങ്ങളിൽ ഞങ്ങളുടെ ടീം എല്ലാം സൂക്ഷ്മമായി ശ്രദ്ധിക്കും.',
  "Your pump's company": 'നിങ്ങളുടെ പമ്പിന്റെ കമ്പനി',
  'Bill name and address': 'ബില്ലിലെ പേരും വിലാസവും',
  'Your bill': 'നിങ്ങളുടെ ബിൽ',
  'Getting your services ready': 'നിങ്ങളുടെ സേവനങ്ങൾ തയ്യാറാക്കുന്നു',
  'We helped you get started': 'ഞങ്ങൾ നിങ്ങളെ തുടങ്ങാൻ സഹായിച്ചു',
  'We chose your company': 'ഞങ്ങൾ നിങ്ങളുടെ കമ്പനി തിരഞ്ഞെടുത്തു',
  'We filled in your bill details': 'നിങ്ങളുടെ ബിൽ വിവരങ്ങൾ ഞങ്ങൾ പൂരിപ്പിച്ചു',
  'Your services have started': 'നിങ്ങളുടെ സേവനങ്ങൾ തുടങ്ങി',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പ് ഏത് കമ്പനിയുടേതാണെന്ന് ഞങ്ങളോട് പറയൂ. ഈ ചാറ്റിലെ കമ്പനി കാർഡ് തുറന്ന് അത് തിരഞ്ഞെടുക്കൂ. എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ ഇവിടെ ചോദിക്കൂ.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'നിങ്ങളുടെ ബില്ലിനുള്ള പേരും വിലാസവും ഇപ്പോഴും ബാക്കിയാണ്. ഈ ചാറ്റിലെ ബിൽ കാർഡ് തുറന്ന് അവ പൂരിപ്പിക്കൂ. എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ ഇവിടെ ചോദിക്കൂ.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'നിങ്ങളുടെ പോർട്ടൽ ലോഗിനുകൾ ഇപ്പോഴും ബാക്കിയാണ്. ഈ ചാറ്റിലെ ലോഗിൻ ബോക്സ് തുറന്ന് അവ ചേർക്കൂ. എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ ഇവിടെ ചോദിക്കൂ.',
  'Add your portal logins': 'നിങ്ങളുടെ പോർട്ടൽ ലോഗിനുകൾ ചേർക്കൂ',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'ഏത് പാസ്വേഡ് മാറ്റണം? താഴെ തിരഞ്ഞെടുക്കൂ — എന്നിട്ട് പുതിയത് അവിടെ ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  'Which password to change': 'മാറ്റേണ്ട പാസ്വേഡ് ഏത്',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'നിങ്ങൾക്ക് ഒരു ടാങ്കറും ഉണ്ടോ? ഉണ്ടെങ്കിൽ നിങ്ങളുടെ IndianOil Partners ലോഗിനും ഞങ്ങൾക്ക് വേണം. താഴെ അതെ അല്ലെങ്കിൽ അല്ല അമർത്തൂ.',
  'Do you also own a tanker?': 'നിങ്ങൾക്ക് സ്വന്തമായി ഒരു ടാങ്കറും ഉണ്ടോ?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'റീസെറ്റ് പാതിവഴിയിൽ നിലച്ചു. വീണ്ടും തുടങ്ങാൻ "പാസ്വേഡ് മറന്നോ?" വീണ്ടും അമർത്തൂ.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'നിങ്ങളുടെ SDMS പാസ്വേഡ് ഇനി പ്രവർത്തിക്കുന്നില്ല — അത് മാറ്റിയിട്ടുണ്ടാകാം. പുതിയത് താഴെ നൽകൂ, അല്ലെങ്കിൽ OTP ഉപയോഗിച്ച് പുതിയത് സെറ്റ് ചെയ്യാൻ "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  'Your SDMS password has expired': 'നിങ്ങളുടെ SDMS പാസ്വേഡ് കാലഹരണപ്പെട്ടു',
  'Your SDMS password is not working': 'നിങ്ങളുടെ SDMS പാസ്വേഡ് പ്രവർത്തിക്കുന്നില്ല',
  'Your SDMS password has expired, we need a new one':
    'നിങ്ങളുടെ SDMS പാസ്വേഡ് കാലഹരണപ്പെട്ടു, ഞങ്ങൾക്ക് പുതിയത് വേണം',
  'Your SDMS password is not working, we need a new one':
    'നിങ്ങളുടെ SDMS പാസ്വേഡ് പ്രവർത്തിക്കുന്നില്ല, ഞങ്ങൾക്ക് പുതിയത് വേണം',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'നിങ്ങളുടെ പുതിയ IRAS പാസ്വേഡ് IndianOil ന്റെ വെബ്സൈറ്റിൽ സെറ്റ് ആയി, ഞങ്ങൾ അത് സേവ് ചെയ്തിട്ടുണ്ട്. നിങ്ങളുടെ റിപ്പോർട്ടുകൾ ഉടൻ വീണ്ടും വന്നുതുടങ്ങും.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'നിങ്ങളുടെ പുതിയ Old SDMS പാസ്വേഡ് IndianOil ന്റെ വെബ്സൈറ്റിൽ സെറ്റ് ആയി, ഞങ്ങൾ അത് സേവ് ചെയ്തിട്ടുണ്ട്.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'നിങ്ങളുടെ പുതിയ SDMS പാസ്വേഡ് IndianOil ന്റെ വെബ്സൈറ്റിൽ സെറ്റ് ആയി, ഞങ്ങൾ അത് സേവ് ചെയ്തിട്ടുണ്ട്. നിങ്ങളുടെ സേവനങ്ങൾ ഉടൻ വീണ്ടും പ്രവർത്തിക്കും.',
  'We saved your new IRAS password': 'നിങ്ങളുടെ പുതിയ IRAS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു',
  'We saved your new Old SDMS password': 'നിങ്ങളുടെ പുതിയ Old SDMS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു',
  'We saved your new SDMS password': 'നിങ്ങളുടെ പുതിയ SDMS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ഈ IRAS ലോഗിനിന് IndianOil ന്റെ രേഖയിൽ മൊബൈൽ നമ്പർ ഇല്ല, അതിനാൽ OTP അയയ്ക്കാൻ കഴിഞ്ഞില്ല. നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് അത് ചേർക്കാൻ പറയൂ, എന്നിട്ട് വീണ്ടും ശ്രമിക്കൂ. ഞങ്ങളെയും അറിയിച്ചിട്ടുണ്ട്.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ഈ ലോഗിനിന് IndianOil ന്റെ രേഖയിൽ മൊബൈൽ നമ്പർ ഇല്ല, അതിനാൽ OTP അയയ്ക്കാൻ കഴിഞ്ഞില്ല. നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് അത് ചേർക്കാൻ പറയൂ, എന്നിട്ട് വീണ്ടും ശ്രമിക്കൂ. ഞങ്ങളെയും അറിയിച്ചിട്ടുണ്ട്.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'ഈ OTP യുടെ സമയപരിധി കഴിഞ്ഞു. പുതിയത് കിട്ടാൻ വീണ്ടും "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil ന്റെ വെബ്സൈറ്റ് OTP ഫോം അടച്ചു. പുതിയ OTP കിട്ടാൻ വീണ്ടും "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  'Stopped: the new password was saved in the box instead.':
    'നിർത്തി: പകരം പുതിയ പാസ്വേഡ് ബോക്സിൽ സേവ് ചെയ്തു.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'ഈ പെട്രോൾ പമ്പിന്റെ SDMS ലോഗിനിന് IndianOil ന്റെ രേഖയിൽ മൊബൈൽ നമ്പർ ഇല്ല, അതിനാൽ OTP അയയ്ക്കാൻ കഴിഞ്ഞില്ല. നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് അത് ചേർക്കാൻ പറയൂ, എന്നിട്ട് വീണ്ടും ശ്രമിക്കൂ. ഞങ്ങളെയും അറിയിച്ചിട്ടുണ്ട്.',
  'The reset could not start just now. Please try again in a minute.':
    'റീസെറ്റ് ഇപ്പോൾ തുടങ്ങാൻ കഴിഞ്ഞില്ല. ദയവായി ഒരു മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.',
  'Last inspection report (HPCL)': 'അവസാനത്തെ ഇൻസ്പെക്ഷൻ റിപ്പോർട്ട് (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ഇൻസ്പെക്ഷൻ തീയതി, സമയം, മീറ്റർ, ടാങ്ക് റീഡിംഗുകൾ എന്നിവയുള്ള റിപ്പോർട്ട് പേജിന്റെ വ്യക്തമായ ഒരു ഫോട്ടോ അയയ്ക്കൂ. പല പേജുകൾ ഉണ്ടെങ്കിൽ ഓരോന്നിന്റെയും ഫോട്ടോ അയയ്ക്കൂ.',
  'A reminder: please send a photo of your last inspection report.':
    'ഒരു ഓർമ്മപ്പെടുത്തൽ: ദയവായി നിങ്ങളുടെ അവസാനത്തെ ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടിന്റെ ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'Please send a photo of your last inspection report.':
    'ദയവായി നിങ്ങളുടെ അവസാനത്തെ ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടിന്റെ ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ഇപ്പോൾ ശരിയായി തുറക്കുന്നില്ല, അതുകൊണ്ട് നിങ്ങളുടെ സ്റ്റോക്ക് കാണാൻ കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്. ദയവായി 10-15 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS നിങ്ങളുടെ ലോഗിൻ സ്വീകരിച്ചില്ല, അതിനാൽ നിങ്ങളുടെ സ്റ്റോക്ക് കാണാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിച്ച് ഇവിടെ അറിയിക്കാം.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'കഴിഞ്ഞ 24 മണിക്കൂറിൽ നിങ്ങളുടെ ടാങ്കുകളുടെ ഒരു റീഡിംഗും IRAS-ൽ ഇല്ല. പമ്പിന്റെ ഓട്ടോമേഷൻ (FCC) IRAS-ലേക്ക് ഡാറ്റ അയയ്ക്കുന്നില്ലെന്ന് തോന്നുന്നു. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ഇന്ന് ഞങ്ങൾ പോർട്ടലിൽ നിങ്ങളുടെ സ്റ്റോക്ക് പലതവണ പരിശോധിച്ചു കഴിഞ്ഞു, അതുകൊണ്ട് ഇന്ന് വീണ്ടും പരിശോധിക്കാൻ കഴിയില്ല. ദയവായി നാളെ വീണ്ടും ചോദിക്കൂ.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    '{t} ന് IRAS കാണിച്ചതുപോലെ, നിങ്ങളുടെ ടാങ്കുകളിലെ സ്റ്റോക്ക് ഇതാ:',
  Tank: 'ടാങ്ക്',
  water: 'വെള്ളം',
  'no reading': 'റീഡിംഗ് ഇല്ല',
  total: 'ആകെ',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'ദയവായി ശ്രദ്ധിക്കൂ, ഇത് IRAS-ന്റെ കയ്യിലുള്ള അവസാന റീഡിംഗ് ആണ്. അതിനു ശേഷം പുതിയത് ഒന്നും വന്നിട്ടില്ല.',
  'A DU OTP acknowledgement is waiting': 'ഒരു DU OTP അക്നോളജ്മെന്റ് കാത്തിരിക്കുന്നു',
  'Send the mock drill report': 'മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് അയയ്ക്കുക',
  'Send 2 washroom photos': '2 വാഷ്റൂം ഫോട്ടോകൾ അയയ്ക്കുക',
  'Enter your eMaaptaul login': 'നിങ്ങളുടെ eMaaptaul ലോഗിൻ നൽകൂ',
  'Confirm your fuel order': 'നിങ്ങളുടെ ഫ്യൂവൽ ഓർഡർ സ്ഥിരീകരിക്കൂ',
  'Reply “yes” in the chat': 'ചാറ്റിൽ “yes” എന്ന് മറുപടി നൽകൂ',
  'MDG needs a photo from you': 'MDG-ക്ക് നിങ്ങളുടെ ഒരു ഫോട്ടോ വേണം',
  'Sign the letter and send it back': 'കത്തിൽ ഒപ്പിട്ട് തിരികെ അയയ്ക്കൂ',
  'Choose your oil company': 'നിങ്ങളുടെ ഓയിൽ കമ്പനി തിരഞ്ഞെടുക്കൂ',
  'Fill in your billing details': 'നിങ്ങളുടെ ബില്ലിംഗ് വിവരങ്ങൾ പൂരിപ്പിക്കൂ',
  'See your bill': 'നിങ്ങളുടെ ബിൽ കാണൂ',
  'Give your portal logins': 'നിങ്ങളുടെ പോർട്ടൽ ലോഗിനുകൾ തരൂ',
  'One step of your setup is waiting for you':
    'നിങ്ങളുടെ സെറ്റപ്പിലെ ഒരു ഘട്ടം നിങ്ങളെ കാത്തിരിക്കുന്നു',
  Invoice: 'ഇൻവോയ്സ്',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'IndianOil പോർട്ടലിൽ ചലാൻ (TT Acknowledgement) ഇപ്പോൾ പൂരിപ്പിക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ അറിയിക്കാം.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — ഞങ്ങൾ ചലാൻ (TT Acknowledgement) പൂരിപ്പിച്ചു, വാഹനത്തിന്റെ അവസ്ഥ Excellent എന്ന് നൽകി. ഓരോ ടാങ്കറിന്റെയും രസീത് ചാറ്റിൽ ഇവിടെ വരുന്നു.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ഈ ചലാൻ ഇതുവരെ പൂരിപ്പിക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ അറിയിക്കാം.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'മറ്റ് ചലാനുകൾ ഇതുവരെ പൂരിപ്പിക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ അറിയിക്കാം.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'നിങ്ങൾ ആവശ്യപ്പെട്ട ചലാനുകൾ നേരത്തെ തന്നെ പൂരിപ്പിച്ചിരുന്നു. പൂരിപ്പിക്കാൻ ഒന്നും ബാക്കിയില്ല.',
  'No unfilled challan was found on the portal.': 'പോർട്ടലിൽ പൂരിപ്പിക്കാത്ത ചലാൻ ഒന്നും കണ്ടില്ല.',
  'STOCK VARIATION': 'സ്റ്റോക്ക് വേരിയേഷൻ',
  'Stock check — what to do': 'സ്റ്റോക്ക് പരിശോധന — എന്ത് ചെയ്യണം',
  'DAILY SALES REPORT': 'ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ട്',
  'Yesterday and today': 'ഇന്നലെയും ഇന്നും',
  'CURRENT DATE AND TIME': 'ഇപ്പോഴത്തെ തീയതിയും സമയവും',
  'BUSINESS DATE': 'റിപ്പോർട്ട് തീയതി',
  'The evaporation allowance applies to a shortage only': 'ബാഷ്പീകരണ അലവൻസ് കുറവിന് മാത്രം ബാധകം',
  'Stock is fine': 'സ്റ്റോക്ക് ശരിയാണ്',
  'WITHIN PERMISSIBLE LIMIT': 'അനുവദനീയമായ പരിധിക്കുള്ളിൽ',
  'Stock is short beyond the limit': 'സ്റ്റോക്ക് പരിധിക്കപ്പുറം കുറവാണ്',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'അനുവദനീയ പരിധിക്കപ്പുറം കുറവ്',
  'Stock is over beyond the limit': 'സ്റ്റോക്ക് പരിധിക്കപ്പുറം കൂടുതലാണ്',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'അനുവദനീയ പരിധിക്കപ്പുറം കൂടുതൽ',
  'EXPLANATION WILL BE CALLED FOR': 'വിശദീകരണം ആവശ്യപ്പെടും',
  'SALES CAN BE STOPPED IMMEDIATELY': 'വിൽപ്പന ഉടൻ നിർത്തിവയ്ക്കാം',
  'WHAT TO DO': 'എന്ത് ചെയ്യണം',
  VARIATION: 'വേരിയേഷൻ',
  'Difference between stock and sales': 'സ്റ്റോക്കും വിൽപ്പനയും തമ്മിലുള്ള വ്യത്യാസം',
  'PERMISSIBLE VARIATION': 'അനുവദനീയ വേരിയേഷൻ',
  'The allowed band': 'അനുവദിച്ച പരിധി',
  'VARIATION NOT WITHIN LIMIT': 'വേരിയേഷൻ പരിധിക്കുള്ളിൽ അല്ല',
  'How far outside the band': 'പരിധിക്ക് പുറത്തുള്ള അളവ്',
  TODAY: 'ഇന്ന്',
  '— today’s sales close on tomorrow’s reading': '— ഇന്നത്തെ വിൽപ്പന നാളത്തെ റീഡിംഗിൽ കണക്കാക്കും',
  'receipt entered by hand': 'രസീത് കൈകൊണ്ട് ചേർത്തത്',
  'no receipt on the portal; read from the rise in the tank dip':
    'പോർട്ടലിൽ രസീത് ഇല്ല; ടാങ്ക് ഡിപ്പ് കൂടിയതിൽ നിന്ന് കണക്കാക്കി',
  'a row with one dip predates per-tank readings':
    'ഒരു ഡിപ് മാത്രമുള്ള വരി ടാങ്ക് തിരിച്ചുള്ള റീഡിങ്ങിന് മുൻപുള്ളതാണ്',
  DATE: 'തീയതി',
  DIP: 'ഡിപ്',
  'WATER<br/>DIP': 'വെള്ളം<br/>ഡിപ്',
  STOCK: 'സ്റ്റോക്ക്',
  'OPENING<br/>STOCK': 'തുടക്ക<br/>സ്റ്റോക്ക്',
  RECEIPT: 'വരവ്',
  'TOTAL<br/>STOCK': 'ആകെ<br/>സ്റ്റോക്ക്',
  'OPENING METRE READING': 'തുടക്ക മീറ്റർ റീഡിങ്',
  TESTING: 'ടെസ്റ്റിങ്',
  SALES: 'വിൽപ്പന',
  'CUMULATIVE<br/>SALES': 'ആകെ<br/>വിൽപ്പന',
  'this month': 'ഈ മാസം',
  REMARKS: 'കുറിപ്പ്',
  'PRODUCT : {1}': 'ഉൽപ്പന്നം : {1}',
  '{0} of tank stock ({1} L)': 'ടാങ്ക് സ്റ്റോക്കിന്റെ {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'വിൽപ്പനയുടെ {0} ബാഷ്പീകരണം & കൈകാര്യം ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'ഗൈഡ്ലൈൻ {0} — ടാങ്ക് സ്റ്റോക്കിന്റെ {1} കൂടെ വിൽപ്പനയിലെ ബാഷ്പീകരണ/കൈകാര്യ അലവൻസും',
  'MDG GUIDELINE {0}': 'MDG ഗൈഡ്ലൈൻ {0}',
  'No action needed — stock is within the allowed limit':
    'ഒന്നും ചെയ്യേണ്ടതില്ല — സ്റ്റോക്ക് അനുവദിച്ച പരിധിക്കുള്ളിലാണ്',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU ൽ നിന്ന് അണ്ടർഗ്രൗണ്ട് ടാങ്കിലേക്ക് ≈ {1} L നിറയ്ക്കൂ',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'അടുത്ത ഡീകാന്റിന് മുൻപ് ≈ {1} L ന്റെ കണക്ക് കാണിക്കൂ (ടെസ്റ്റിംഗ് / ഡ്രോ ഓഫ് ആയി)',
  'Total receipt from {0}': '{0} ൽ നിന്നുള്ള ആകെ വരവ്',
  'Total test from {0}': '{0} മുതലുള്ള ആകെ ടെസ്റ്റ്',
  'SOLD {0}': 'വിറ്റത് {0}',
  SOLD: 'വിറ്റത്',
  'STOCK IN TANKS NOW': 'ഇപ്പോൾ ടാങ്കുകളിലെ സ്റ്റോക്ക്',
  'STOCK IN TANK NOW': 'ഇപ്പോൾ ടാങ്കിലെ സ്റ്റോക്ക്',
  'RECEIVED {0}': 'ലഭിച്ചത് {0}',
  RECEIVED: 'ലഭിച്ചത്',
  '+ sales before {0}': '+ {0} ന് മുൻപുള്ള വിൽപ്പന',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ഈ മാസത്തെ ആകെ {0} മുതലാണ് കണക്കാക്കുന്നത്; അതിനു മുൻപുള്ള വിൽപ്പന ഇതിലില്ല. നിങ്ങളുടെ സ്വന്തം കണക്ക് ചാറ്റിൽ അയയ്ക്കൂ, മുഴുവൻ ആകെ കണക്ക് കാണാം.',
  'CREDIT & DOD MONITORING': 'ക്രെഡിറ്റ് & DOD നിരീക്ഷണം',
  'Your daily credit statement': 'നിങ്ങളുടെ ദിവസേനയുള്ള ക്രെഡിറ്റ് കണക്ക്',
  'ADVANCE WITH INDIAN OIL': 'Indian Oil ൽ ഉള്ള അഡ്വാൻസ് തുക',
  'Your money held in your Indian Oil account': 'Indian Oil അക്കൗണ്ടിലുള്ള നിങ്ങളുടെ പണം',
  'NOTHING DUE': 'ബാക്കി തുക ഒന്നുമില്ല',
  'Your account is settled — nothing to deposit':
    'നിങ്ങളുടെ അക്കൗണ്ട് തീർപ്പാക്കി — നിക്ഷേപിക്കാൻ ഒന്നുമില്ല',
  'PAST DEADLINE': 'അവസാന തീയതി കഴിഞ്ഞു',
  'The amount whose deposit date has passed': 'നിക്ഷേപിക്കേണ്ട തീയതി കഴിഞ്ഞ തുക',
  'OVERDUE AMOUNT': 'തീയതി കഴിഞ്ഞ ബാക്കി തുക',
  'DUE AMOUNT': 'ബാക്കി തുക',
  'To deposit in your Indian Oil account': 'നിങ്ങളുടെ Indian Oil അക്കൗണ്ടിൽ നിക്ഷേപിക്കേണ്ടത്',
  'DUE AMOUNT below is only part of this': 'താഴെയുള്ള ബാക്കി തുക ഇതിന്റെ ഒരു ഭാഗം മാത്രമാണ്',
  'DUE DATE': 'അടയ്ക്കേണ്ട തീയതി',
  'DEADLINE WAS': 'അവസാന തീയതി ആയിരുന്നു',
  None: 'ഒന്നുമില്ല',
  'Nothing to pay': 'അടയ്ക്കാൻ ബാക്കിയില്ല',
  'Last date to deposit': 'നിക്ഷേപിക്കാനുള്ള അവസാന തീയതി',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ക്രെഡിറ്റ് ലോക്ക് ചെയ്തു — റിവ്യൂ തീയതി കഴിഞ്ഞു',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ക്രെഡിറ്റ് നിർത്തി — ഓരോ വാങ്ങലിനും മുൻകൂട്ടി പണം അടയ്ക്കണം (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'ലിമിറ്റ് റിവ്യൂ ചെയ്യാനും അക്കൗണ്ട് വീണ്ടും തുറക്കാനും നിങ്ങളുടെ സെയിൽസ് ഓഫീസറെ ബന്ധപ്പെടൂ.',
  'YOUR LIMIT': 'നിങ്ങളുടെ ലിമിറ്റ്',
  'CURRENT LIMIT': 'ഇപ്പോഴത്തെ ലിമിറ്റ്',
  'The limit set for you': 'നിങ്ങൾക്കായി നിശ്ചയിച്ച ലിമിറ്റ്',
  'AVAILED LIMIT': 'ഉപയോഗിച്ച ലിമിറ്റ്',
  'Used so far': 'ഇതുവരെ ഉപയോഗിച്ചത്',
  'AVAILABLE LIMIT': 'ലഭ്യമായ ലിമിറ്റ്',
  'Still free to use': 'ഉപയോഗിക്കാൻ ബാക്കിയുള്ളത്',
  'This remaining amount cannot be used while the review is lapsed':
    'റിവ്യൂ തീയതി കഴിഞ്ഞിരിക്കുമ്പോൾ ബാക്കിയുള്ള ഈ തുക ഉപയോഗിക്കാൻ കഴിയില്ല',
  'FORM OF LIMIT': 'ലിമിറ്റിന്റെ തരം',
  'One of these three — yours is highlighted':
    'ഈ മൂന്നിൽ ഒന്ന് — നിങ്ങളുടേത് തെളിച്ചു കാണിച്ചിരിക്കുന്നു',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'റിവ്യൂ പുതുക്കുന്നതുവരെ ഈ ലിമിറ്റ് നിർത്തിവച്ചിരിക്കുന്നു — ഇപ്പോൾ എല്ലാ വാങ്ങലും cash & carry ആണ്',
  'DATA PREPARED AT': 'കണക്ക് തയ്യാറാക്കിയ സമയം',
  'Figures up to this time · later purchases and payments are not in it':
    'ഈ സമയം വരെയുള്ള കണക്ക് · ഇതിനു ശേഷമുള്ള വാങ്ങലുകളും പേയ്മെന്റുകളും ഇതിലില്ല',
  '{0} day ago': '{0} ദിവസം മുൻപ്',
  '{0} days ago': '{0} ദിവസം മുൻപ്',
  '{0}% used': '{0}% ഉപയോഗിച്ചു',
  '{0}% left': '{0}% ബാക്കി',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'സമയപരിധി കഴിഞ്ഞിട്ട് {0} ദിവസമായി — പേയ്മെന്റ് ഇതുവരെ കാണിക്കുന്നത് ഇല്ല എന്ന് വരാം',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'സമയപരിധി കഴിഞ്ഞിട്ട് {0} ദിവസമായി — പേയ്മെന്റ് ഇതുവരെ കാണിക്കുന്നത് ഇല്ല എന്ന് വരാം',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'സമയപരിധി കഴിഞ്ഞിട്ട് കുറഞ്ഞത് {0} ദിവസമായി — പേയ്മെന്റ് ഇതുവരെ കാണിക്കുന്നത് ഇല്ല എന്ന് വരാം',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'സമയപരിധി കഴിഞ്ഞിട്ട് കുറഞ്ഞത് {0} ദിവസമായി — പേയ്മെന്റ് ഇതുവരെ കാണിക്കുന്നത് ഇല്ല എന്ന് വരാം',
  'Overdue by {0} day — deposit now': '{0} ദിവസം വൈകി — ഇപ്പോൾ നിക്ഷേപിക്കൂ',
  'Overdue by {0} days — deposit now': '{0} ദിവസം വൈകി — ഇപ്പോൾ നിക്ഷേപിക്കൂ',
  'Overdue by at least {0} day — deposit now': 'കുറഞ്ഞത് {0} ദിവസം വൈകി — ഇപ്പോൾ നിക്ഷേപിക്കൂ',
  'Overdue by at least {0} days — deposit now': 'കുറഞ്ഞത് {0} ദിവസം വൈകി — ഇപ്പോൾ നിക്ഷേപിക്കൂ',
  'Overdue by {0} day': '{0} ദിവസം വൈകി',
  'Overdue by {0} days': '{0} ദിവസം വൈകി',
  'Due today': 'അവസാന തീയതി ഇന്ന്',
  'Due tomorrow': 'അവസാന തീയതി നാളെ',
  '{0} days left': '{0} ദിവസം ബാക്കി',
  'simple English': 'ലളിതമായ ഇംഗ്ലീഷ്',
  'We have our own tanker': 'ഞങ്ങൾക്ക് സ്വന്തം ടാങ്കർ ഉണ്ട്',
  'Hired tanker': 'വാടക ടാങ്കർ',
  'Our own tanker': 'സ്വന്തം ടാങ്കർ',
  Yes: 'അതെ',
  No: 'അല്ല',
  'Yes, one more': 'അതെ, ഒന്നു കൂടി',
  'No, that is enough': 'വേണ്ട, ഇത്രയും മതി',
  'One more': 'ഒന്നു കൂടി',
  'Cancel one, place new': 'ഒന്ന് റദ്ദാക്കി പുതിയത് ചെയ്യൂ',
  'That is enough': 'ഇത്രയും മതി',
  'Sorry, I did not quite get that. Please pick one below:':
    'ക്ഷമിക്കൂ, എനിക്ക് കൃത്യമായി മനസ്സിലായി ഇല്ല. ദയവായി താഴെ നിന്ന് ഒന്ന് തിരഞ്ഞെടുക്കൂ:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'ഇത് ഓർഡർ ചെയ്യാൻ "അതെ" എന്ന് മറുപടി എഴുതൂ. അതിന് ശേഷം മുഴുവൻ ഓർഡറും ഒരിക്കൽ കൂടി കാണിക്കും.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'ഇത് ഓർഡർ ചെയ്യാൻ "അതെ" എന്ന് മറുപടി എഴുതൂ — ദിവസവും പറയൂ. അതിന് ശേഷം മുഴുവൻ ഓർഡറും ഒരിക്കൽ കൂടി കാണിക്കും.',
  'Order no.': 'ഓർഡർ നം.',
  'Delivery date': 'ഡെലിവറി തീയതി',
  'Cancel this order — please check:': 'ഈ ഓർഡർ റദ്ദാക്കാൻ പോകുന്നു — ദയവായി പരിശോധിക്കൂ:',
  'Last time the portal did not cancel it: "{earlier}"':
    'കഴിഞ്ഞ തവണ പോർട്ടൽ ഇത് റദ്ദാക്കിയില്ല: "{earlier}"',
  'Once cancelled it cannot be undone.': 'റദ്ദാക്കിയാൽ ഇത് തിരിച്ചെടുക്കാൻ കഴിയില്ല.',
  'Reply "yes" to cancel it': 'റദ്ദാക്കാൻ "അതെ" എന്ന് മറുപടി എഴുതൂ',
  '{length} orders went on the portal{n2}': '{length} ഓർഡറുകൾ പോർട്ടലിൽ പോയി{n2}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'ലോഡ് പ്ലാനിൽ നിന്നുള്ള നിർദ്ദേശം ({planDay}){n2}: {linesText}',
  'Orders already there are subtracted from this: {n1}':
    'ഇതിനകം നൽകിയ ഓർഡറുകളുടെ അളവ് ഇതിൽ നിന്ന് കുറച്ചിരിക്കുന്നു: {n1}',
  'The earlier order{n1}{n2}: {linesText}': 'മുൻപത്തെ ഓർഡർ{n1}{n2}: {linesText}',
  'The portal said: "{how}"': 'പോർട്ടൽ പറഞ്ഞത്: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ കഴിഞ്ഞ തവണ ഫണ്ട് കുറവായിരുന്നു — പണം ഉണ്ടെങ്കിൽ മാത്രമേ ഇത് പോകൂ',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (നിങ്ങളുടെ സാധാരണ {klText} KL ടാങ്കറിൽ നിന്ന്)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'കുറച്ച് മുൻപ് നിങ്ങൾ {was} ചോദിച്ചിരുന്നു. അത് ഈ ഓർഡറിലും തുടരണോ? "അതെ" എന്ന് മറുപടി എഴുതൂ, അല്ലെങ്കിൽ എന്ത് ഒഴിവാക്കണമെന്ന് പറയൂ.',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ശരി — ഞങ്ങൾ ഇപ്പോൾ നിങ്ങളുടെ ഓർഡർ IndianOil-ന്റെ പോർട്ടലിൽ ചെയ്യുകയാണ്. പോർട്ടൽ എന്ത് പറയുന്നു എന്ന് ഞങ്ങൾ ഇവിടെ അറിയിക്കും. ഇത് നിർത്താൻ ഇപ്പോൾ "നിർത്തൂ" എന്ന് എഴുതൂ.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'ചെയ്തു — ഓർഡർ നിർത്തി. ഇത് പോർട്ടലിൽ ചെയ്യുക ഇല്ല. മാറിയ ഓർഡർ ദയവായി ഒരിക്കൽ കൂടി മുഴുവനായി പറയൂ.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'ചെയ്തു — ഓർഡർ നിർത്തി. ഇത് പോർട്ടലിൽ ചെയ്യുക ഇല്ല.',
  'Done — the cancel is stopped. The order stays as it was.':
    'ചെയ്തു — റദ്ദാക്കൽ നിർത്തി. ഓർഡർ നേരത്തേതുപോലെ തന്നെ തുടരും.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'റദ്ദാക്കൽ ഇതിനകം പോർട്ടലിലേക്ക് പോയി, ഇപ്പോൾ നിർത്താൻ കഴിയുക ഇല്ല. പോർട്ടലിന്റെ മറുപടി ഇവിടെ വരും.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ഓർഡർ {sapOrderNo} ഇതിനകം പോർട്ടലിലേക്ക് പോയി, നിർത്താൻ കഴിയുക ഇല്ല. ഇത് റദ്ദാക്കാൻ "റദ്ദാക്കൂ" എന്ന് എഴുതൂ.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ഓർഡർ ഇപ്പോൾ പോർട്ടലിൽ ചെയ്തുകൊണ്ടിരിക്കുകയാണ്, നിർത്താൻ കഴിയുക ഇല്ല. അതിന്റെ മറുപടി വരുമ്പോൾ റദ്ദാക്കാനുള്ള ഓപ്ഷൻ ഇവിടെ വരും.',
  'Fine — the order was not placed.': 'ശരി — ഓർഡർ ചെയ്തു ഇല്ല.',
  'No order is being placed right now, so there is nothing to stop.':
    'ഇപ്പോൾ ഒരു ഓർഡറും ചെയ്യുന്നു ഇല്ല, അതിനാൽ നിർത്താൻ ഒന്നും ഇല്ല.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ശരി — ഞങ്ങൾ ഇപ്പോൾ IndianOil-ന്റെ പോർട്ടലിൽ ഓർഡർ റദ്ദാക്കുകയാണ്. പോർട്ടൽ എന്ത് പറയുന്നു എന്ന് ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'അതിന് പകരമുള്ള പുതിയ ഓർഡറിന് ഇന്ധനം, KL, ദിവസം എഴുതൂ — ഓർഡർ {sapOrderNo} റദ്ദാക്കിയ ശേഷം മാത്രമേ പുതിയ ഓർഡർ നൽകുകയുള്ളൂ.',
  '{klText} KL for which fuel — {n2}?': 'ഏത് ഇന്ധനത്തിന് {klText} KL — {n2}?',
  'Which fuel and how many KL — {n1}?': 'ഏത് ഇന്ധനം, എത്ര KL — {n1}?',
  'Which fuel — {n1}?': 'ഏത് ഇന്ധനം — {n1}?',
  'How many KL of {en}?': '{en}-ന്റെ എത്ര KL?',
  'How many KL?': 'എത്ര KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'ഏത് ദിവസം ഡെലിവറി വേണം? ദയവായി ഇവയിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords}-ന് ഇപ്പോൾ പോർട്ടലിൽ ഓർഡർ ചെയ്യാൻ സാധ്യം അല്ല.',
  'Do you have your own tanker, or does the load come on a hired one?':
    'നിങ്ങൾക്ക് സ്വന്തം ടാങ്കർ ഉണ്ടോ, അതോ ലോഡ് വാടക ടാങ്കറിലാണോ വരുന്നത്?',
  'Should this load come on your own tanker or a hired one?':
    'ഈ ലോഡ് നിങ്ങളുടെ സ്വന്തം ടാങ്കറിലാണോ വാടക ടാങ്കറിലാണോ വരേണ്ടത്?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'നിങ്ങളുടെ മുൻ ഓർഡർ പോർട്ടലിലേക്ക് അയച്ചിട്ടുണ്ട്, അതിന്റെ മറുപടി ഇപ്പോഴും പരിശോധിച്ചുകൊണ്ടിരിക്കുകയാണ്. അത് വ്യക്തമാകുന്നതുവരെ പുതിയ ഓർഡർ എടുക്കാൻ സാധ്യം അല്ല — ഒരേ ലോഡ് രണ്ടുതവണ പോയേക്കാം. തീരുമാനമായാൽ ഉടൻ ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ഓർഡർ റദ്ദാക്കാൻ "അതെ" എന്ന് മറുപടി നൽകൂ. വേണ്ടെങ്കിൽ "ഇല്ല" എന്ന് മറുപടി നൽകൂ.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ഓർഡർ ചെയ്യാൻ "അതെ" എന്ന് മറുപടി നൽകൂ. എന്തെങ്കിലും മാറ്റണമെങ്കിൽ എന്താണെന്ന് എഴുതൂ.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'ഇത് ഒരു ലോഡ് കൂടി ആയി ഓർഡർ ചെയ്യാൻ "അതെ, ഒന്നുകൂടി" എന്ന് മറുപടി നൽകൂ. വേണ്ടെങ്കിൽ "അല്ല" എന്ന് മറുപടി നൽകൂ.',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}ഇത് അതിനു പുറമെ ഒരു ലോഡ് കൂടി ആയിരിക്കും — ഓർഡർ ചെയ്യാൻ "അതെ, ഒന്നുകൂടി" എന്ന് മറുപടി നൽകൂ.',
  Order: 'ഓർഡർ',
  '{desc} is still open.': '{desc} ഇപ്പോഴും തുറന്നിരിക്കുന്നു.',
  'Order {no} is already there.': 'ഓർഡർ {no} ഇതിനകം ഉണ്ട്.',
  'An order for this fuel is already there.': 'ഈ ഇന്ധനത്തിന്റെ ഒരു ഓർഡർ ഇതിനകം ഉണ്ട്.',
  'These orders are still open:': 'ഈ ഓർഡറുകൾ ഇപ്പോഴും തുറന്നിരിക്കുന്നു:',
  'Do you still want one more load?': 'നിങ്ങൾക്ക് ഇപ്പോഴും ഒരു ലോഡ് കൂടി വേണോ?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'പുതിയ ഒരു ലോഡ് കൂടി (ഒന്നുകൂടി) വേണോ, ഒന്നിന് പകരം (പഴയത് റദ്ദാക്കി പുതിയത് ഓർഡർ ചെയ്യുക) വേണോ, അതോ ഇത്രയും മതിയോ?',
  'Which order should be cancelled? Reply with its number:':
    'ഏത് ഓർഡർ റദ്ദാക്കണം? അതിന്റെ നമ്പർ എഴുതി മറുപടി നൽകൂ:',
  'Number {n1}': 'നമ്പർ {n1}',
  'to do': 'ചെയ്യാനുള്ളത്',
  'outstanding and late': 'ബാക്കി തുകയും വൈകിയതും',
  'MDG asked for it again': 'MDG ഇത് വീണ്ടും ചോദിച്ചു',
  'MDG is checking it': 'MDG ഇത് പരിശോധിക്കുന്നു',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ഓർഡർ ഉടമകളുടെ ചാറ്റിൽ നിന്ന് മാത്രം നൽകാം. ദയവായി ഒരു ഉടമയോട് അവിടെ എഴുതാൻ പറയൂ.',
  'The manager asked for an order: "{quote}"': 'മാനേജർ ഓർഡർ ആവശ്യപ്പെട്ടു: "{quote}"',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date}-ലെ {expected} പരിശോധനകളിൽ {recorded} എണ്ണം രേഖപ്പെടുത്തിയിട്ടുണ്ട്.',
  '{name} has {points} points for {month}.':
    '{month} മാസത്തെ കണക്കിൽ {name} ന് ആകെ {points} പോയിന്റ് ഉണ്ട്.',
  and: 'കൂടാതെ',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ ഇതുവരെ സജീവം അല്ല. പേയ്മെന്റ് ചെയ്താൽ ഉടൻ ഇത് തുടങ്ങും, അതുവരെ ഇവിടെ മറുപടികൾ ഒന്നും ഇല്ല. പേയ്മെന്റ് വിവരങ്ങൾ നിങ്ങളുടെ WhatsApp-ലേക്കും SMS-ലേക്കും അയച്ചിട്ടുണ്ട്.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ഇവ കിട്ടുക ഇല്ല എങ്കിൽ, ആപ്പിൽ "പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും അയയ്ക്കുക" അമർത്തൂ.',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ ഇപ്പോൾ സജീവം അല്ല. പേയ്മെന്റ് വിവരങ്ങൾ ഞങ്ങൾ നിങ്ങളുടെ {where}-ലേക്ക് അയച്ചിട്ടുണ്ട്. ദയവായി പേയ്മെന്റ് പൂർത്തിയാക്കൂ: അത് ചെയ്താൽ ഉടൻ നിങ്ങളുടെ ചോദ്യങ്ങൾക്കുള്ള മറുപടികൾ ഇവിടെ തുടങ്ങും.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ ഇപ്പോൾ സജീവം അല്ല. ക്ഷമിക്കൂ, പേയ്മെന്റ് വിവരങ്ങൾ ഇപ്പോൾ അയയ്ക്കാൻ കഴിഞ്ഞു ഇല്ല.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' അൽപ്പ സമയം കഴിഞ്ഞ് പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും അയയ്ക്കുന്ന ബട്ടൺ ആപ്പിൽ അമർത്തൂ.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ താൽക്കാലികമായി നിർത്തിയിരിക്കുന്നു, കാരണം പേയ്മെന്റ് വന്നു ഇല്ല.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' വീണ്ടും തുടങ്ങാൻ തോന്നുമ്പോൾ ഇവിടെ എന്തെങ്കിലും എഴുതൂ, അല്ലെങ്കിൽ ആപ്പിൽ "പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും കിട്ടുക" അമർത്തൂ, പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും നിങ്ങളുടെ WhatsApp-ലേക്കും SMS-ലേക്കും വരും.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' വീണ്ടും തുടങ്ങാൻ ആപ്പിൽ "പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും കിട്ടുക" അമർത്തൂ, പേയ്മെന്റ് വിവരങ്ങൾ നിങ്ങളുടെ WhatsApp-ലേക്കും SMS-ലേക്കും വരും.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ അവസാനിച്ചു, അതിനാൽ ഇപ്പോൾ ഇവിടെ മറുപടികൾ ഒന്നും ഇല്ല.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' വീണ്ടും തുടങ്ങാൻ ആപ്പിൽ "വീണ്ടും തുടങ്ങുക" അമർത്തൂ, പേയ്മെന്റ് വിവരങ്ങൾ നിങ്ങളുടെ WhatsApp-ലേക്കും SMS-ലേക്കും വരും.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ പ്രവർത്തിക്കുന്നത് ഇല്ല, അതിനാൽ ഇപ്പോൾ ഇവിടെ മറുപടികൾ ഒന്നും ഇല്ല.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' തുടങ്ങാൻ ആപ്പിൽ "വീണ്ടും തുടങ്ങുക" അമർത്തൂ, പേയ്മെന്റ് വിവരങ്ങൾ നിങ്ങളുടെ WhatsApp-ലേക്കും SMS-ലേക്കും വരും.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'ഇന്നത്തെ {limit} ചോദ്യങ്ങളും നിങ്ങൾ ചോദിച്ചു കഴിഞ്ഞു. നാളെ മുതൽ വീണ്ടും ചോദിക്കാം.',
  "I can't read photos or files. Please type your question.":
    'എനിക്ക് ഫോട്ടോകളും ഫയലുകളും വായിക്കാൻ കഴിയുക ഇല്ല. ദയവായി നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യൂ.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'വോയ്സ് നോട്ട് എനിക്ക് മനസ്സിലായി ഇല്ല. ദയവായി ചോദ്യം ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ വീണ്ടും റെക്കോർഡ് ചെയ്യൂ.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'ഒരു പെട്രോൾ പമ്പ് തുടങ്ങുന്നതിനെയും നടത്തുന്നതിനെയും കുറിച്ചുള്ള ചോദ്യങ്ങൾക്ക് ഞാൻ ഉത്തരം നൽകും. ദയവായി നിങ്ങളുടെ ചോദ്യം ചോദിക്കൂ.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'ക്ഷമിക്കൂ, ഇപ്പോൾ ഉത്തരം തയ്യാറാക്കാൻ എനിക്ക് കഴിഞ്ഞു ഇല്ല. ദയവായി കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
  '1 day ago': '1 ദിവസം മുൻപ്',
  '{d} days ago': '{d} ദിവസം മുൻപ്',
  '{p}% used': '{p}% ഉപയോഗിച്ചു',
  '{p}% left': '{p}% ബാക്കി',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{when} ന് Autopay വഴി {amount} എടുക്കുന്നതാണ്. നിങ്ങൾക്ക് ഒന്നും ചെയ്യാൻ ഇല്ല.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'ആദ്യ മാസത്തേക്ക് {now} എടുത്തു. {from} മുതൽ എല്ലാ മാസവും {amount}. നിങ്ങൾക്ക് ഒന്നും ചെയ്യാൻ ഇല്ല.',
  '{amount} will be taken each month by itself. Nothing to do.':
    'ഓരോ മാസവും {amount} തനിയെ എടുക്കും. നിങ്ങൾക്ക് ഒന്നും ചെയ്യാൻ ഇല്ല.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'ഇനി തനിയെ ഒന്നും എടുക്കുക ഇല്ല. Dealer Kavach {till} വരെ പ്രവർത്തിക്കും.',
  'Nothing more will be taken automatically.': 'ഇനി തനിയെ ഒന്നും എടുക്കുക ഇല്ല.',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} ന്റെ Autopay പൂർത്തിയായി ഇല്ല. ദയവായി നിങ്ങളുടെ ബാങ്ക് ബാലൻസ് പരിശോധിക്കൂ. വരുന്ന ഏതാനും ദിവസങ്ങളിൽ വീണ്ടും ശ്രമിക്കും.',
  'Autopay has ended': 'Autopay ഇപ്പോൾ അവസാനിച്ചിരിക്കുന്നു',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'Autopay ഇപ്പോൾ അവസാനിച്ചിരിക്കുന്നു. ഈ മാസത്തെ പേയ്മെന്റിനെക്കുറിച്ച് ഞങ്ങൾ നിങ്ങൾക്ക് ഒരു സന്ദേശം അയച്ചിട്ടുണ്ട്.',
  'Autopay has ended.': 'Autopay ഇപ്പോൾ അവസാനിച്ചിരിക്കുന്നു.',
  'Your first month of {amount} has been refunded.':
    'നിങ്ങളുടെ ആദ്യ മാസത്തെ {amount} റീഫണ്ട് ചെയ്തിട്ടുണ്ട്.',
  'Your payment date for {title} is now {shortDay}.':
    '{title}-നുള്ള നിങ്ങളുടെ പേയ്മെന്റ് തീയതി ഇപ്പോൾ {shortDay} ആണ്.',
  'We received {amount} for {title}. Thank you.': '{title}-നായി ഞങ്ങൾക്ക് {amount} ലഭിച്ചു. നന്ദി.',
  'This is done: {named}.': 'ഇത് ചെയ്തു: {named}.',
  '📷 {n} photos': '📷 {n} ഫോട്ടോകൾ',
  '🎤 {n} voice messages': '🎤 {n} വോയ്സ് സന്ദേശങ്ങൾ',
  '📎 {n} attachments': '📎 {n} അറ്റാച്ച്മെന്റുകൾ',
  'The reset could not start: {reason}': 'റീസെറ്റ് തുടങ്ങാൻ കഴിഞ്ഞു ഇല്ല: {reason}',
  "MDG read today's register page.": 'MDG ഇന്നത്തെ രജിസ്റ്റർ പേജ് വായിച്ചു.',
  "Not done yet: today's DSR has not come in.": 'ഇതുവരെ ആയിട്ട് ഇല്ല: ഇന്നത്തെ DSR വന്നിട്ട് ഇല്ല.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'ഇപ്പോൾ ഇത് തുടങ്ങാൻ കഴിഞ്ഞു ഇല്ല, ഞങ്ങൾ ഇത് അന്വേഷിക്കും. ദയവായി പിന്നീട് വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ഇവിടെ ഞങ്ങളോട് പറയൂ.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'കോഡിന്റെ സമയം കഴിഞ്ഞു. പുതിയത് കിട്ടാൻ "OTP അയയ്ക്കുക" അമർത്തൂ.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'ഈ മൊബൈൽ നമ്പർ തൂക്കവും അളവും വെബ്സൈറ്റിൽ രജിസ്റ്റർ ചെയ്തത് ഇല്ല. നമ്പർ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.',
  'The website did not accept that code. Please try again.':
    'വെബ്സൈറ്റ് ആ കോഡ് സ്വീകരിച്ചു ഇല്ല. ദയവായി വീണ്ടും ശ്രമിക്കൂ.',
  'The website did not send a code. Please try again in a few minutes.':
    'വെബ്സൈറ്റ് കോഡ് അയച്ചു ഇല്ല. ദയവായി കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.',
  'The website has locked this login. We will help you open it.':
    'വെബ്സൈറ്റ് ഈ ലോഗിൻ ലോക്ക് ചെയ്തിരിക്കുന്നു. ഇത് തുറക്കാൻ ഞങ്ങൾ സഹായിക്കും.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'ഇത്തവണ പാസ്വേഡ് റീസെറ്റ് ചെയ്യാൻ കഴിഞ്ഞു ഇല്ല. ദയവായി വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ഇവിടെ ഞങ്ങളോട് പറയൂ.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. കത്ത് ഡൗൺലോഡ് ചെയ്ത് പ്രിന്റ് എടുക്കൂ.\n2. അതിൽ ഒപ്പിട്ട് നിങ്ങളുടെ സീൽ പതിക്കൂ.\n3. ഒപ്പിട്ട കത്തിന്റെ ഫോട്ടോയോ സ്കാനോ താഴെയുള്ള ബട്ടൺ ഉപയോഗിച്ച് ഇവിടെ അയയ്ക്കൂ.\nപ്രിന്റർ ഇല്ലേ? ഇവിടെ മറുപടി തരൂ, ഞങ്ങളുടെ ടീം സഹായിക്കും.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en}-ലെ നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിമിന് നിങ്ങൾ ഒപ്പിട്ട ഒരു കത്ത് വേണം. കത്ത് ഞങ്ങൾ തയ്യാറാക്കി തന്നിട്ടുണ്ട് — അത് ഈ സന്ദേശത്തിൽ ചേർത്തിട്ടുണ്ട്.\n{en2}',
  'Please sign the calibration claim letter ({en}) and send it back':
    'കാലിബ്രേഷൻ ക്ലെയിം കത്തിൽ ({en}) ദയവായി ഒപ്പിട്ട് തിരിച്ച് അയയ്ക്കൂ',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'കാലിബ്രേഷൻ ക്ലെയിം കത്ത് ({en}) പ്രിന്റ് എടുത്ത് ഒപ്പിട്ട് തിരിച്ച് അയയ്ക്കൂ.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'ഓർമ്മപ്പെടുത്തൽ — കാലിബ്രേഷൻ ക്ലെയിമിനുള്ള ({en}) നിങ്ങളുടെ ഒപ്പിട്ട കത്തിനായി ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുകയാണ്.\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'ഒപ്പിട്ട കാലിബ്രേഷൻ ക്ലെയിം കത്ത് ({en}) ദയവായി വീണ്ടും അയയ്ക്കൂ. {reason}\n{en2}',
  'Still waiting for the signed calibration claim letter ({en}).':
    'ഒപ്പിട്ട കാലിബ്രേഷൻ ക്ലെയിം കത്തിനായി ({en}) ഇപ്പോഴും കാത്തിരിക്കുന്നു.',
  'Signed letter: {reason}': 'ഒപ്പിട്ട കത്ത്: {reason}',
  'Calibration certificate ({en})': 'കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റ് ({en})',
  'Calibration fee receipt ({en})': 'കാലിബ്രേഷൻ ഫീസ് രസീത് ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'തൂക്കവും അളവും ഓഫീസിൽ നിന്നുള്ള കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റ് (സർട്ടിഫിക്കറ്റ് ഓഫ് വെരിഫിക്കേഷൻ)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'നിങ്ങൾ അടച്ച കാലിബ്രേഷൻ ഫീസിന്റെ രസീത് (ട്രഷറി രസീത്)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'ഓർമ്മപ്പെടുത്തൽ — നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിമിനായി ({en}) {en2} ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുകയാണ്.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിമിന് ({en}) ഞങ്ങൾക്ക് {en2} വേണം.',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul ൽ നിന്ന് PDF ഡൗൺലോഡ് ചെയ്യൂ, എന്നിട്ട് താഴെയുള്ള “ഫയൽ തിരഞ്ഞെടുക്കൂ” അമർത്തി ആ PDF തിരഞ്ഞെടുക്കൂ. കടലാസിന്റെ ഫോട്ടോ ഉപയോഗിക്കാൻ കഴിയുന്നത് ഇല്ല.',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'നിങ്ങളുടെ വാർഷിക കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിമിന്, നിങ്ങളുടെ കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റും ഫീസ് രസീതും ഡൗൺലോഡ് ചെയ്യാൻ ഞങ്ങൾക്ക് നിങ്ങളുടെ eMaaptaul (ബിഹാർ തൂക്കവും അളവും) ലോഗിൻ വേണം. താഴെ പൂരിപ്പിക്കൂ.\nപാസ്വേഡ് മറന്നോ? “പാസ്വേഡ് മറന്നോ?” അമർത്തൂ, നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്ക് വരുന്ന OTP ഉപയോഗിച്ച് ഞങ്ങൾ അത് റീസെറ്റ് ചെയ്യാം.',
  'We need your eMaaptaul login': 'ഞങ്ങൾക്ക് നിങ്ങളുടെ eMaaptaul ലോഗിൻ വേണം',
  'We need your eMaaptaul login for the calibration claim':
    'കാലിബ്രേഷൻ ക്ലെയിമിന് ഞങ്ങൾക്ക് നിങ്ങളുടെ eMaaptaul ലോഗിൻ വേണം',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    '{en}-ലെ നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിം ഞങ്ങൾ IndianOil പോർട്ടലിൽ സബ്മിറ്റ് ചെയ്തിട്ടുണ്ട്: {nozzleCount} നോസിൽ, {total}.{n4}',
  'We submitted your calibration claim, {total}':
    'നിങ്ങളുടെ കാലിബ്രേഷൻ ക്ലെയിം ഞങ്ങൾ സബ്മിറ്റ് ചെയ്തു, {total}',
  'Opening the weights and measures site…': 'തൂക്കവും അളവും സൈറ്റ് തുറക്കുന്നു…',
  'Checking the OTP…': 'OTP പരിശോധിക്കുന്നു…',
  'That OTP did not match. Type the latest OTP again.':
    'ആ OTP ശരി അല്ല. ഏറ്റവും പുതിയ OTP വീണ്ടും ടൈപ്പ് ചെയ്യൂ.',
  'Type the OTP and the letters you see in the picture.':
    'OTP യും ചിത്രത്തിൽ കാണുന്ന അക്ഷരങ്ങളും ടൈപ്പ് ചെയ്യൂ.',
  'Several logins use this mobile. Pick the one for your pump.':
    'ഈ മൊബൈൽ നമ്പർ പല ലോഗിനുകളിൽ ഉപയോഗിക്കുന്നു. നിങ്ങളുടെ പെട്രോൾ പമ്പിനുള്ളത് തിരഞ്ഞെടുക്കൂ.',
  'Setting the new password…': 'പുതിയ പാസ്വേഡ് സെറ്റ് ചെയ്യുന്നു…',
  'Done. Your login is saved and we will take it from here.':
    'ചെയ്തു. നിങ്ങളുടെ ലോഗിൻ സേവ് ചെയ്തു, ഇനി ബാക്കി ഞങ്ങൾ നോക്കിക്കൊള്ളാം.',
  'The reset did not work. Please try again in a few minutes.':
    'റീസെറ്റ് നടന്നത് ഇല്ല. കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് ദയവായി വീണ്ടും ശ്രമിക്കൂ.',
  'The OTP timed out. Send a new one.': 'OTP കാലഹരണപ്പെട്ടു. പുതിയത് അയയ്ക്കൂ.',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} എന്ന നമ്പറിലേക്ക് OTP അയച്ചിട്ടുണ്ട്. 2 മിനിറ്റിനുള്ളിൽ ഇവിടെ ടൈപ്പ് ചെയ്യൂ.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്ക് OTP അയച്ചിട്ടുണ്ട്. 2 മിനിറ്റിനുള്ളിൽ ഇവിടെ ടൈപ്പ് ചെയ്യൂ.',
  'We need this from you: {w}.': 'ഇത് നിങ്ങളിൽ നിന്ന് ഞങ്ങൾക്ക് വേണം: {w}.',
  'Reminder — we are still waiting for: {w}.':
    'ഓർമ്മപ്പെടുത്തൽ — ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുന്നത്: {w}.',
  'Please send this again: {w}.': 'ദയവായി ഇത് വീണ്ടും അയയ്ക്കൂ: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. പുതിയത് ദയവായി അയയ്ക്കൂ.',
  'We have received {what}, thank you.': '{what} ഞങ്ങൾക്ക് ലഭിച്ചു, നന്ദി.',
  'Please send {what} again. {reason}': 'ദയവായി {what} വീണ്ടും അയയ്ക്കൂ. {reason}',
  'We already have {en}’s page.': '{en}-ന്റെ പേജ് ഞങ്ങളുടെ കയ്യിൽ ഇതിനകം ഉണ്ട്.',
  'Credit and DOD{n1}, position as of {asOfDate}.': 'ക്രെഡിറ്റും DOD യും{n1}, {asOfDate}-ലെ നില.',
  'Credit and DOD update{n1}.': 'ക്രെഡിറ്റും DOD യും അപ്ഡേറ്റ്{n1}.',
  ', locked': ', ലോക്ക് ചെയ്തു',
  locked: 'ലോക്ക് ചെയ്തു',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'നിങ്ങളുടെ {cur} പരിധിയിൽ {av} ഉപയോഗിച്ചു, {free} ലഭ്യമാണ്{form}.',
  'This is the position on that past date, not today.':
    'ഇത് ആ കഴിഞ്ഞ തീയതിയിലെ നിലയാണ്, ഇന്നത്തേത് അല്ല.',
  'A payment made in the last day or two may not appear here yet.':
    'കഴിഞ്ഞ ഒന്നോ രണ്ടോ ദിവസത്തിനുള്ളിൽ ചെയ്ത പേയ്മെന്റ് ഇവിടെ ഇതുവരെ കാണണം എന്ന് ഇല്ല.',
  'The deposit date has passed: {amt} was due on {since}.':
    'നിക്ഷേപിക്കേണ്ട തീയതി കഴിഞ്ഞു: {amt} {since}-ന് നിക്ഷേപിക്കേണ്ടതായിരുന്നു.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'നിങ്ങൾ ഇതിനകം നിക്ഷേപിച്ചെങ്കിൽ, അത് പോർട്ടലിൽ കാണിക്കാൻ ഒന്നോ രണ്ടോ ദിവസം എടുക്കാം.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} അടയ്ക്കാൻ വൈകിയിരിക്കുന്നു. അവസാന തീയതി {since} ആയിരുന്നു ({days} മുൻപ്).',
  'Please deposit immediately.': 'ദയവായി ഉടൻ നിക്ഷേപിക്കൂ.',
  'This covers {n} missed deadlines.': 'ഇതിൽ കഴിഞ്ഞുപോയ {n} അവസാന തീയതികൾ ഉൾപ്പെടുന്നു.',
  'by approx. {d}': 'ഏകദേശം {d}-നകം',
  'by {d}': '{d}-നകം',
  '{amt} is due, {by}.': '{amt} അടയ്ക്കണം, {by}.',
  'No dues.': 'ബാക്കി തുക ഇല്ല.',
  'Your credit is locked, the review date {on} has passed.':
    'നിങ്ങളുടെ ക്രെഡിറ്റ് ലോക്ക് ചെയ്തു, റിവ്യൂ തീയതി {on} കഴിഞ്ഞു.',
  'Purchases must now be paid for upfront (cash & carry).':
    'ഇനി വാങ്ങലുകൾക്ക് മുൻകൂട്ടി പണം നൽകണം (ക്യാഷ് & ക്യാരി).',
  'Contact your sales officer to get the account reopened.':
    'അക്കൗണ്ട് വീണ്ടും തുറക്കാൻ നിങ്ങളുടെ സെയിൽസ് ഓഫീസറെ ബന്ധപ്പെടൂ.',
  ' (position on {en})': ' ({en}-ലെ നില)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} {en}-നകം അടയ്ക്കേണ്ടതായിരുന്നു. ഇതിനകം അടച്ചോ? പോർട്ടലിൽ കാണിക്കാൻ 1–2 ദിവസം എടുക്കാം.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil പോർട്ടൽ {amt} അടയ്ക്കാൻ വൈകിയതായി കാണിക്കുന്നു, അവസാന തീയതി {en} ആയിരുന്നു. ദയവായി ഇപ്പോൾ നിക്ഷേപിക്കൂ.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'നിങ്ങളുടെ ക്രെഡിറ്റ് ലോക്ക് ചെയ്തു, റിവ്യൂ തീയതി {en} കഴിഞ്ഞു. ദയവായി നിങ്ങളുടെ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil പോർട്ടൽ {amt} ഏകദേശം {en}-നകം അടയ്ക്കേണ്ടതായി കാണിക്കുന്നു. അതിനകം ദയവായി നിക്ഷേപിക്കൂ.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil പോർട്ടൽ {amt} {en}-നകം അടയ്ക്കേണ്ടതായി കാണിക്കുന്നു. അതിനകം ദയവായി നിക്ഷേപിക്കൂ.',
  'SAFETY DECLARATION': 'സുരക്ഷാ ഡിക്ലറേഷൻ',
  'WASHROOM CLEANLINESS': 'വാഷ്റൂം ശുചിത്വം',
  'The safety declaration is filed': 'സുരക്ഷാ ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു',
  "Today's safety declaration is filed": 'ഇന്നത്തെ സുരക്ഷാ ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു',
  "This week's washroom declaration is filed": 'ഈ ആഴ്ചത്തെ വാഷ്റൂം ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു',
  'The washroom declaration is filed': 'വാഷ്റൂം ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു',
  'Filed every day': 'എല്ലാ ദിവസവും ഫയൽ ചെയ്യുന്നു',
  'Filed every {everyDays} days': '{everyDays} ദിവസം കൂടുമ്പോൾ ഫയൽ ചെയ്യുന്നു',
  'Next: tomorrow': 'അടുത്തത്: നാളെ',
  Outside: 'പുറത്ത്',
  Inside: 'അകത്ത്',
  "Filed by MDG's team on IndianOil's portal for you":
    'നിങ്ങൾക്കായി MDG ടീം IndianOil ന്റെ പോർട്ടലിൽ ഫയൽ ചെയ്തത്',
  'Photo not available': 'ഫോട്ടോ ലഭ്യം അല്ല',
  'We filed the safety declaration.': 'ഞങ്ങൾ സുരക്ഷാ ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു.',
  "We filed today's safety declaration.": 'ഞങ്ങൾ ഇന്നത്തെ സുരക്ഷാ ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു.',
  "We filed this week's washroom declaration.": 'ഞങ്ങൾ ഈ ആഴ്ചത്തെ വാഷ്റൂം ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു.',
  'We filed the washroom declaration.': 'ഞങ്ങൾ വാഷ്റൂം ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു.',
  "The washroom declaration is already on IndianOil's portal.":
    'വാഷ്റൂം ഡിക്ലറേഷൻ ഇതിനകം IndianOil ന്റെ പോർട്ടലിൽ ഉണ്ട്.',
  'We filed your washroom declaration': 'നിങ്ങളുടെ വാഷ്റൂം ഡിക്ലറേഷൻ ഞങ്ങൾ ഫയൽ ചെയ്തു',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'പുറത്തുനിന്ന് ഒന്ന്, അകത്തുനിന്ന് ഒന്ന്, ഇങ്ങനെ 2 വാഷ്റൂം ഫോട്ടോകൾക്കായി ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുകയാണ്. അവ താഴെ അയയ്ക്കൂ, ബാക്കി ഞങ്ങൾ ഫയൽ ചെയ്യാം.',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'ശുചിത്വ ഡിക്ലറേഷനായി ഈ ആഴ്ച നിങ്ങളുടെ വാഷ്റൂമിന്റെ 2 ഫോട്ടോകൾ IndianOil ന് വേണം, ഒന്ന് പുറത്തുനിന്ന്, ഒന്ന് അകത്തുനിന്ന്. അവ താഴെ അയയ്ക്കൂ, ബാക്കി ഞങ്ങൾ ഫയൽ ചെയ്യാം.',
  'Please send the 2 washroom photos': 'ദയവായി 2 വാഷ്റൂം ഫോട്ടോകൾ അയയ്ക്കൂ',
  'We need 2 washroom photos': 'ഞങ്ങൾക്ക് 2 വാഷ്റൂം ഫോട്ടോകൾ വേണം',
  'We are still waiting for the 2 washroom photos':
    '2 വാഷ്റൂം ഫോട്ടോകൾക്കായി ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുകയാണ്',
  'Send 2 washroom photos and we will file the rest':
    '2 വാഷ്റൂം ഫോട്ടോകൾ അയയ്ക്കൂ, ബാക്കി ഞങ്ങൾ ഫയൽ ചെയ്യാം',
  'That photo was not uploaded for this outlet. Send it again.':
    'ആ ഫോട്ടോ ഈ പെട്രോൾ പമ്പിനായി അപ്ലോഡ് ചെയ്തു ഇല്ല. വീണ്ടും അയയ്ക്കൂ.',
  'The photo did not arrive. Send it again.': 'ഫോട്ടോ എത്തി ഇല്ല. വീണ്ടും അയയ്ക്കൂ.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'ആ ഫോട്ടോ 500 KB ൽ വലുതാണ്, IndianOil ന്റെ പേജ് അത് എടുക്കുക ഇല്ല. ചെറിയ ഒന്ന് അയയ്ക്കൂ, അല്ലെങ്കിൽ ക്യാമറയിൽ വീണ്ടും എടുക്കൂ.',
  'That file is not a picture. Send a photo of the washroom.':
    'ആ ഫയൽ ഒരു ചിത്രം അല്ല. വാഷ്റൂമിന്റെ ഫോട്ടോ അയയ്ക്കൂ.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ആ ഫയൽ JPEG ചിത്രം അല്ല, IndianOil ന്റെ പേജ് JPEG മാത്രമേ എടുക്കൂ. ക്യാമറ ഉപയോഗിച്ച് വാഷ്റൂമിന്റെ ഫോട്ടോ എടുത്ത് അയയ്ക്കൂ.',
  'We are not waiting for washroom photos from this outlet right now.':
    'ഈ പെട്രോൾ പമ്പിൽ നിന്ന് വാഷ്റൂം ഫോട്ടോകൾക്കായി ഞങ്ങൾ ഇപ്പോൾ കാത്തിരിക്കുന്നു ഇല്ല.',
  'The photos have already been sent. We are filing the declaration.':
    'ഫോട്ടോകൾ ഇതിനകം അയച്ചിട്ടുണ്ട്. ഞങ്ങൾ ഡിക്ലറേഷൻ ഫയൽ ചെയ്യുകയാണ്.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'കഴിഞ്ഞ ഡിക്ലറേഷൻ ഫയൽ ചെയ്യാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞു ഇല്ല, ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്. ഇപ്പോൾ നിങ്ങളിൽ നിന്ന് ഒന്നും വേണ്ട.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'ആദ്യം രണ്ട് ഫോട്ടോയും അയയ്ക്കൂ, ഒന്ന് വാഷ്റൂമിന്റെ പുറത്തുനിന്ന്, ഒന്ന് അകത്തുനിന്ന്.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'ഫോട്ടോകൾ ഇന്ന് നിങ്ങളുടെ സ്വന്തം വാഷ്റൂമിന്റേതാണ് എടുത്തത് എന്ന് ദയവായി സ്ഥിരീകരിക്കൂ, എന്നിട്ട് അയയ്ക്കൂ.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'ഒരു ഫോട്ടോ മുൻപത്തെ ദിവസത്തേതാണ്. ദയവായി ഇന്ന് രണ്ട് ഫോട്ടോയും വീണ്ടും എടുക്കൂ, അല്ലെങ്കിൽ “അതേ ഫോട്ടോകൾ ഉപയോഗിക്കൂ” അമർത്തൂ.',
  'There are no photos from last time to use. Please send new photos.':
    'കഴിഞ്ഞ തവണത്തെ ഫോട്ടോകൾ ഉപയോഗിക്കാൻ ഇല്ല. ദയവായി പുതിയ ഫോട്ടോകൾ അയയ്ക്കൂ.',
  'The photos from last time are gone. Please send new photos.':
    'കഴിഞ്ഞ തവണത്തെ ഫോട്ടോകൾ ഇപ്പോൾ ഇല്ല. ദയവായി പുതിയ ഫോട്ടോകൾ അയയ്ക്കൂ.',
  'The declarations service is not switched on for this outlet.':
    'ഈ പെട്രോൾ പമ്പിൽ ഡിക്ലറേഷൻ സർവീസ് ഓൺ ചെയ്തു ഇല്ല.',
  'That just changed. Try again.': 'അത് ഇപ്പോൾ മാറി. വീണ്ടും ശ്രമിക്കൂ.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'IndianOil ന്റെ പോർട്ടലിൽ ഫയൽ ചെയ്യാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞു ഇല്ല. ഞങ്ങൾ അന്വേഷിക്കുകയാണ്.',
  'We need a document. Please send: {en}.': 'ഞങ്ങൾക്ക് ഒരു രേഖ വേണം. ദയവായി അയയ്ക്കൂ: {en}.',
  'Still waiting for: {en}.': 'ഇനിയും കാത്തിരിക്കുന്നത്: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} ഞങ്ങളുടെ ടീം പരിശോധിച്ചു. നന്ദി.',
  'We have received: {en}.': 'ഞങ്ങൾക്ക് ലഭിച്ചത്: {en}.',
  'Please send {en} again.': 'ദയവായി {en} വീണ്ടും അയയ്ക്കൂ.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. ദയവായി പുതിയത് അയയ്ക്കൂ.',
  'We have sent the document you asked for in your chat.':
    'നിങ്ങൾ ചോദിച്ച രേഖ നിങ്ങളുടെ ചാറ്റിൽ ഞങ്ങൾ അയച്ചിട്ടുണ്ട്.',
  'PRODUCT : {en}': 'ഉൽപ്പന്നം : {en}',
  '{rate} of tank stock ({l} L)': 'ടാങ്ക് സ്റ്റോക്കിന്റെ {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)':
    '{rate}വിൽപ്പനയിലെ ബാഷ്പീകരണവും ഹാൻഡ്ലിംഗും ({l} L)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'നിർദേശം {ref} — ടാങ്ക് സ്റ്റോക്കിന്റെ {rate} കൂടാതെ വിൽപ്പനയിലെ ബാഷ്പീകരണ/ഹാൻഡ്ലിംഗ് അനുവദനീയ അളവും',
  'MDG GUIDELINE {ref}': 'MDG നിർദേശം {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'ഏകദേശം {off} L ഡിസ്പെൻസറിൽ (DU) നിന്ന് ഭൂമിക്കടിയിലെ ടാങ്കിലേക്ക് ചേർക്കൂ',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'അടുത്ത ഡീകാന്റിന് മുൻപ് ഏകദേശം {off} L ന്റെ കണക്ക് കാണിക്കൂ (ടെസ്റ്റിംഗ് കാണിക്കുക / ഊറ്റിയെടുക്കുക)',
  'Total receipt from {d}': '{d} മുതലുള്ള ആകെ ലഭിച്ചത്',
  'Total test from {d}': '{d} മുതലുള്ള ആകെ ടെസ്റ്റ്',
  '+ sales before {d}': '+ {d}-ന് മുൻപുള്ള വിൽപ്പന',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ഈ മാസത്തെ ആകെ {d} മുതൽ കണക്കാക്കുന്നു; അതിന് മുൻപുള്ള വിൽപ്പന ഇതിൽ ഇല്ല. നിങ്ങളുടെ സ്വന്തം കണക്ക് ചാറ്റിൽ അയയ്ക്കൂ, എങ്കിൽ മുഴുവൻ ആകെ തുക കാണിക്കും.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'സ്റ്റോക്ക്, വിൽപ്പന വേരിയേഷൻ അനുവദനീയമായ പരിധിക്കുള്ളിലാണ്. ഇതിലും നല്ല ഫലത്തിന്, വേരിയേഷൻ നെഗറ്റീവ് വശത്ത് നിർത്താൻ ശ്രമിക്കൂ.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'സ്റ്റോക്ക്-വിൽപ്പന വേരിയേഷൻ അനുവദനീയമായ പരിധിക്ക് താഴെയാണ്. സ്റ്റോക്ക് ശരിയാക്കാൻ ഡിസ്പെൻസിങ് യൂണിറ്റിൽ നിന്ന് ഇന്ധനം വലിച്ചെടുത്ത് ഭൂഗർഭ ടാങ്കിലേക്ക് തിരികെ ഒഴിക്കൂ.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'സ്റ്റോക്ക്-വിൽപ്പന വേരിയേഷൻ അനുവദനീയമായ പരിധിക്ക് മുകളിലാണ്. സ്റ്റോക്ക് ശരിയാക്കാൻ D.S.R. രജിസ്റ്ററിൽ ടെസ്റ്റിങ് രേഖപ്പെടുത്തൂ, അല്ലെങ്കിൽ അടുത്ത ടാങ്കർ ഇന്ധനം ഇറക്കുന്നതിന് മുൻപ് അധികമുള്ളത് ഒരു പ്രത്യേക ഡ്രമ്മിലേക്ക് വലിച്ചെടുക്കൂ.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'ഞങ്ങളുടെ DSR {en}-ന് തുടങ്ങുന്നു, അതിനാൽ 1-ാം തീയതി മുതൽ {en2} വരെയുള്ള വിൽപ്പന മാസത്തെ ആകെയിൽ ഉൾപ്പെട്ടിട്ട് ഇല്ല. നിങ്ങളുടെ രജിസ്റ്ററിൽ നിന്ന് {en3} വരെയുള്ള ഈ മാസത്തെ ആകെ വിൽപ്പന (ലിറ്ററിൽ) പൂരിപ്പിക്കൂ, റിപ്പോർട്ട് മുഴുവൻ മാസവും കാണിക്കും.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L ഇത് {en} വരെയുള്ള നിങ്ങളുടെ ദിവസ വിൽപ്പനയ്ക്ക് വളരെ കൂടുതലായി തോന്നുന്നു. ദയവായി നിങ്ങളുടെ രജിസ്റ്റർ ഒന്ന് പരിശോധിക്കൂ.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L ഇത് {en} വരെയുള്ള നിങ്ങളുടെ ദിവസ വിൽപ്പനയ്ക്ക് വളരെ കുറവായി തോന്നുന്നു. ദയവായി നിങ്ങളുടെ രജിസ്റ്റർ ഒന്ന് പരിശോധിക്കൂ.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    '{en}-ലെ DSR ഞങ്ങൾ തിരുത്തി. മുൻപത്തെ കോപ്പി അല്ല, ഇത് ഉപയോഗിക്കൂ.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en}-ലെ DSR തയ്യാറാണ്. സ്റ്റോക്ക് വേരിയേഷൻ പരിധിക്കുള്ളിലാണ്.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en}-ലെ DSR തയ്യാറാണ്. സ്റ്റോക്ക് വേരിയേഷൻ പരിധിക്ക് മുകളിലാണ്, ദയവായി ഒന്ന് നോക്കൂ.',
  'Here are the daily sales for {en}.': '{en}-ലെ ദിവസത്തെ വിൽപ്പന ഇതാ.',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP അക്നോളജ്മെന്റ്',
  'SUPPLY IS STOPPED': 'സപ്ലൈ നിർത്തി',
  'ACKNOWLEDGEMENT PENDING': 'അക്നോളജ്മെന്റ് പെൻഡിങ്',
  'DU OTP acknowledgement pending': 'DU OTP അക്നോളജ്മെന്റ് പെൻഡിങ്',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP അക്നോളജ്മെന്റ് പെൻഡിങ് ആയതിനാൽ IndianOil നിങ്ങളുടെ സപ്ലൈ നിർത്തിയിരിക്കുന്നു. സമർപ്പിക്കുന്നതുവരെ ഈ തടസ്സം തുടരും.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil പോർട്ടലിൽ ഒരു DU OTP അക്നോളജ്മെന്റ് പെൻഡിങ് ആണ്. ഏറെ നാൾ ഇങ്ങനെ വിട്ടാൽ IndianOil നിങ്ങളുടെ സപ്ലൈ നിർത്തിയേക്കാം.',
  PENDING: 'പെൻഡിങ്',
  '1 acknowledgement': '1 അക്നോളജ്മെന്റ്',
  '{n} acknowledgements': '{n} അക്നോളജ്മെന്റുകൾ',
  Nozzle: 'നോസിൽ',
  'OTP date': 'OTP തീയതി',
  'and {n} more — see the app': '{n} എണ്ണം കൂടി — ആപ്പിൽ നോക്കൂ',
  'What is pending': 'എന്താണ് പെൻഡിങ്',
  'What MDG needs from you': 'MDG-ക്ക് നിങ്ങളിൽ നിന്ന് വേണ്ടത്',
  'Why the DU was opened': 'DU തുറന്നത് എന്തിന്',
  'DU service report': 'DU സർവീസ് റിപ്പോർട്ട്',
  'Any other paper (if any)': 'മറ്റ് ഏതെങ്കിലും രേഖ (ഉണ്ടെങ്കിൽ)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF അല്ലെങ്കിൽ ഫോട്ടോ മതി. കാലിബ്രേഷൻ തീയതി MDG പൂരിപ്പിക്കും.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'താഴെയുള്ള “എനിക്കായി ചെയ്യൂ” അമർത്തൂ — MDG ടീം അത് നിങ്ങൾക്കായി IndianOil പോർട്ടലിൽ സമർപ്പിക്കും.',
  'Read from the IndianOil portal': 'IndianOil പോർട്ടലിൽ നിന്ന് എടുത്തത്',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP അക്നോളജ്മെന്റ് ചെയ്യാൻ ബാക്കിയുണ്ട്, IndianOil നിങ്ങളുടെ സപ്ലൈ നിർത്തിയിരിക്കുന്നു. താഴെയുള്ള “എനിക്ക് വേണ്ടി ചെയ്യൂ” അമർത്തൂ, ബാക്കി ഞങ്ങൾ ചെയ്യാം.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP അക്നോളജ്മെന്റ് ചെയ്യാൻ ബാക്കിയുണ്ട്. താഴെയുള്ള “എനിക്ക് വേണ്ടി ചെയ്യൂ” അമർത്തൂ, ബാക്കി ഞങ്ങൾ ചെയ്യാം.',
  'A DU OTP acknowledgement is pending': 'DU OTP അക്നോളജ്മെന്റ് ചെയ്യാൻ ബാക്കിയുണ്ട്',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP അക്നോളജ്മെന്റ് ചെയ്യാൻ ബാക്കിയുണ്ട്, സപ്ലൈ നിർത്തിയിരിക്കുന്നു. ഞങ്ങൾക്ക് അത് നിങ്ങൾക്കായി സബ്മിറ്റ് ചെയ്യാൻ കഴിയും.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil പോർട്ടലിൽ DU OTP അക്നോളജ്മെന്റ് ചെയ്യാൻ ബാക്കിയുണ്ട്. ഞങ്ങൾക്ക് അത് നിങ്ങൾക്കായി സബ്മിറ്റ് ചെയ്യാൻ കഴിയും.',
  'We submitted the DU OTP acknowledgement': 'DU OTP അക്നോളജ്മെന്റ് ഞങ്ങൾ സബ്മിറ്റ് ചെയ്തു',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'നിങ്ങളുടെ DU OTP അക്നോളജ്മെന്റ് ഞങ്ങൾ IndianOil ന് സബ്മിറ്റ് ചെയ്തു',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil പോർട്ടലിൽ ഇപ്പോൾ തുറന്ന ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പോയിന്റ് ഒന്നും ഇല്ല, അതിനാൽ സബ്മിറ്റ് ചെയ്യാൻ ഒന്നും ഇല്ലായിരുന്നു.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS പോർട്ടൽ നിങ്ങളുടെ ലോഗിൻ സ്വീകരിച്ചത് ഇല്ല, അതിനാൽ ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസ് ചെയ്യാൻ കഴിഞ്ഞത് ഇല്ല. പോർട്ടലിൽ സബ്മിറ്റ് ചെയ്തത് ഒന്നും ഇല്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ അറിയിക്കാം.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസ് ഇപ്പോൾ ചെയ്യാൻ കഴിഞ്ഞത് ഇല്ല. പോർട്ടലിൽ സബ്മിറ്റ് ചെയ്തത് ഒന്നും ഇല്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ അറിയിക്കാം.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസ് പാതിവഴിയിൽ നിലച്ചു: ചില പോയിന്റുകൾ സേവ് ചെയ്തു, പക്ഷേ സബ്മിറ്റ് ചെയ്തത് സ്ഥിരീകരിച്ചത് ഇല്ല. ഞങ്ങൾ പോർട്ടൽ പരിശോധിച്ച് ഇവിടെ അറിയിക്കും.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസിന്റെ ജോലി ഇപ്പോൾ നടക്കുകയാണ്. കുറച്ച് കഴിഞ്ഞ് ദയവായി വീണ്ടും ചോദിക്കൂ.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസ് ഇന്ന് ഇതിനകം പലതവണ ചെയ്തു. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്, ഇവിടെ മറുപടി തരാം.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കംപ്ലയൻസ് സബ്മിറ്റ് ചെയ്തു. IndianOil പോർട്ടലിൽ {what} സംബന്ധിച്ച {n} പോയിന്റ് "അതെ" (പാലിച്ചു) എന്നും നടപടി "Done" എന്നും രേഖപ്പെടുത്തി, സേവ് ചെയ്ത് സബ്മിറ്റ് ചെയ്തു.',
  'audit no.': 'ഓഡിറ്റ് നമ്പർ',
  'The portal still shows some points as open. We will check and tell you here.':
    'ചില പോയിന്റുകൾ ഇപ്പോഴും തുറന്നതായി പോർട്ടൽ കാണിക്കുന്നു. ഞങ്ങൾ പരിശോധിച്ച് ഇവിടെ അറിയിക്കും.',
  'Page from {portal}': '{portal}-ൽ നിന്നുള്ള പേജ്',
  Page: 'പേജ്',
  'New fuel order': 'പുതിയ ഇന്ധന ഓർഡർ',
  'How much?': 'എത്ര?',
  'For which day?': 'ഏത് ദിവസത്തേക്ക്?',
  'Does the pump own a tanker?': 'പെട്രോൾ പമ്പിന് സ്വന്തമായി ടാങ്കർ ഉണ്ടോ?',
  'Which tanker?': 'ഏത് ടാങ്കർ?',
  'An order for this day is already there': 'ഈ ദിവസത്തെ ഒരു ഓർഡർ ഇതിനകം ഉണ്ട്',
  'Place order': 'ഓർഡർ ചെയ്യൂ',
  'Not now': 'ഇപ്പോൾ വേണ്ട',
  'Start a new order': 'പുതിയ ഓർഡർ തുടങ്ങൂ',
  'Talk to MDG': 'MDG-യോട് സംസാരിക്കൂ',
  'I want to talk to the MDG team about the fuel order.':
    'ഇന്ധന ഓർഡറിനെക്കുറിച്ച് എനിക്ക് MDG ടീമിനോട് സംസാരിക്കണം.',
  'Stop it': 'നിർത്തൂ',
  'Placing the order on the portal…': 'പോർട്ടലിൽ ഓർഡർ ചെയ്യുന്നു…',
  'It takes two or three minutes. The answer comes in this card.':
    'രണ്ടോ മൂന്നോ മിനിറ്റ് എടുക്കും. മറുപടി ഈ കാർഡിൽ വരും.',
  'We will tell you here as soon as a tanker is assigned.':
    'ടാങ്കർ നിശ്ചയിച്ചാൽ ഉടൻ ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'This order was not placed.': 'ഈ ഓർഡർ ചെയ്തിട്ടില്ല.',
  'This order did not go through. The new one is below.': 'ഈ ഓർഡർ നടന്നില്ല. പുതിയത് താഴെയുണ്ട്.',
  'This order was left unfinished.': 'ഈ ഓർഡർ പാതിയിൽ നിർത്തിയിരിക്കുന്നു.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'ഈ ഇന്ധനത്തിന്റെ ഒരു ഓർഡർ ഇപ്പോൾ ചെയ്തുകൊണ്ടിരിക്കുന്നു. അതിന്റെ മറുപടി വന്ന ശേഷം പുതിയത് ഓർഡർ ചെയ്യൂ.',
  'Order number {no}': 'ഓർഡർ നമ്പർ {no}',
  'Your tanker: {ch} KL': 'നിങ്ങളുടെ ടാങ്കർ: {ch} KL',
  '₹{v} lakh': '₹{v} ലക്ഷം',
  'This order was not found.': 'ഈ ഓർഡർ കണ്ടെത്തി ഇല്ല.',
  'The portal did not take the order — the account is {en} short.':
    'പോർട്ടൽ ഓർഡർ സ്വീകരിച്ചിട്ടില്ല — അക്കൗണ്ടിൽ {en} കുറവുണ്ട്.',
  'Deposit the money, then try again.': 'പണം നിക്ഷേപിച്ച ശേഷം വീണ്ടും ശ്രമിക്കൂ.',
  'The portal did not take the order — the account is short of money.':
    'പോർട്ടൽ ഓർഡർ സ്വീകരിച്ചിട്ടില്ല — അക്കൗണ്ടിൽ പണം കുറവാണ്.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'പോർട്ടൽ ഓർഡർ സ്വീകരിച്ചിട്ടില്ല — ഡിപ്പോയുടെ ടാങ്കർ {kl} KL-നെക്കാൾ വലുതാണ്.',
  'Increase the total and try again.': 'ആകെ അളവ് കൂട്ടി വീണ്ടും ശ്രമിക്കൂ.',
  'The portal did not take the order. Nothing was ordered.':
    'പോർട്ടൽ ഓർഡർ സ്വീകരിച്ചിട്ടില്ല. ഒന്നും ഓർഡർ ചെയ്തിട്ടില്ല.',
  'Our team is looking into it.': 'ഞങ്ങളുടെ ടീം ഇത് അന്വേഷിക്കുന്നു.',
  'The portal said: "{said}"': 'പോർട്ടൽ പറഞ്ഞത്: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ഓർഡർ പോയോ എന്ന് ഞങ്ങൾക്ക് അറിയാൻ കഴിഞ്ഞില്ല — ഞങ്ങളുടെ ടീം പോർട്ടൽ പരിശോധിക്കുന്നു.',
  'The portal did not open in time, so the order was not placed.':
    'പോർട്ടൽ സമയത്തിന് തുറന്നില്ല, അതിനാൽ ഓർഡർ ചെയ്തിട്ടില്ല.',
  'Only an owner can place an order.': 'ഉടമയ്ക്ക് മാത്രമേ ഓർഡർ ചെയ്യാൻ കഴിയൂ.',
  'This order can no longer be changed.': 'ഈ ഓർഡർ ഇനി മാറ്റാൻ കഴിയുക ഇല്ല.',
  'That day can no longer be ordered. Pick another day.':
    'ആ ദിവസത്തേക്ക് ഇനി ഓർഡർ ചെയ്യാൻ കഴിയുക ഇല്ല. മറ്റൊരു ദിവസം തിരഞ്ഞെടുക്കൂ.',
  'The portal does not offer this fuel for this pump.':
    'ഈ പെട്രോൾ പമ്പിന് ഈ ഇന്ധനം പോർട്ടൽ നൽകുക ഇല്ല.',
  'One order cannot carry more than 100 KL.': 'ഒരു ഓർഡറിൽ 100 KL-ൽ കൂടുതൽ കൊണ്ടുപോകാൻ കഴിയുക ഇല്ല.',
  'The depot does not take a load this small. Increase it.':
    'ഇത്ര ചെറിയ ലോഡ് ഡിപ്പോ എടുക്കുക ഇല്ല. കൂട്ടൂ.',
  'That amount cannot be ordered: 1 to 100 KL.':
    'ആ അളവ് ഓർഡർ ചെയ്യാൻ കഴിയുക ഇല്ല: 1 മുതൽ 100 KL വരെ.',
  'That answer was not understood.': 'ആ മറുപടി മനസ്സിലായി ഇല്ല.',
  'It can no longer be stopped.': 'ഇത് ഇനി നിർത്താൻ കഴിയുക ഇല്ല.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ഓർഡർ പോർട്ടലിലേക്ക് പോയി; ഇനി നിർത്താൻ കഴിയുക ഇല്ല.',
  'That button was not understood.': 'ആ ബട്ടൺ മനസ്സിലായി ഇല്ല.',
  'This order has already moved on.': 'ഈ ഓർഡർ ഇതിനകം മുന്നോട്ട് പോയി.',
  'The order has changed. Please check the card again.':
    'ഓർഡർ മാറിയിരിക്കുന്നു. ദയവായി കാർഡ് വീണ്ടും പരിശോധിക്കൂ.',
  'First tell us: is this one more load?': 'ആദ്യം ഞങ്ങളോട് പറയൂ: ഇത് ഒരു ലോഡ് കൂടിയാണോ?',
  'The order is not complete or has changed. Please check the card.':
    'ഓർഡർ പൂർണ്ണം അല്ല, അല്ലെങ്കിൽ മാറിയിരിക്കുന്നു. ദയവായി കാർഡ് പരിശോധിക്കൂ.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'ഈ ഇന്ധനത്തിന്റെ ഒരു ഓർഡർ ഇപ്പോൾ ചെയ്തുകൊണ്ടിരിക്കുന്നു. ഇത് അതിന്റെ മറുപടിക്ക് ശേഷം ചെയ്യൂ.',
  'The last order’s answer is still coming. We will tell you here.':
    'അവസാന ഓർഡറിന്റെ മറുപടി ഇപ്പോഴും വരാനുണ്ട്. ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS ലോഗിൻ പ്രവർത്തിക്കുന്നില്ല, അതിനാൽ ഓർഡർ ചെയ്യാൻ കഴിയില്ല. "SDMS login" എന്ന് എഴുതൂ.',
  'A new order for this day has appeared. Please check the card again.':
    'ഈ ദിവസത്തേക്ക് ഒരു പുതിയ ഓർഡർ വന്നിട്ടുണ്ട്. ദയവായി കാർഡ് വീണ്ടും പരിശോധിക്കൂ.',
  'Placing orders through us is off right now. Please talk to our team.':
    'ഞങ്ങൾ വഴിയുള്ള ഓർഡർ ഇപ്പോൾ ഓഫ് ആണ്. ദയവായി ഞങ്ങളുടെ ടീമിനോട് സംസാരിക്കൂ.',
  'This order is too old. Start a new one.': 'ഈ ഓർഡർ വളരെ പഴയതാണ്. പുതിയത് തുടങ്ങൂ.',
  'The order could not be placed just now. Please talk to our team.':
    'ഇപ്പോൾ ഓർഡർ ചെയ്യാൻ കഴിഞ്ഞു ഇല്ല. ദയവായി ഞങ്ങളുടെ ടീമിനോട് സംസാരിക്കൂ.',
  'This order is still open.': 'ഈ ഓർഡർ ഇപ്പോഴും തുറന്നിരിക്കുന്നു.',
  'This order’s chat was not found.': 'ഈ ഓർഡറിന്റെ ചാറ്റ് കണ്ടെത്തി ഇല്ല.',
  'New fuel order — choose in the card below and tap "Place order".':
    'പുതിയ ഇന്ധന ഓർഡർ — താഴെയുള്ള കാർഡിൽ തിരഞ്ഞെടുത്ത് "ഓർഡർ ചെയ്യൂ" അമർത്തൂ.',
  'The same order is ready again — check it once and tap "Place order".':
    'അതേ ഓർഡർ വീണ്ടും തയ്യാറാണ് — ഒരിക്കൽ പരിശോധിച്ച് "ഓർഡർ ചെയ്യൂ" അമർത്തൂ.',
  'The card could not be made just now. Please try again shortly.':
    'ഇപ്പോൾ കാർഡ് ഉണ്ടാക്കാൻ കഴിഞ്ഞു ഇല്ല. ദയവായി അൽപ്പം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.',
  'Fuel order — please check:': 'ഇന്ധന ഓർഡർ — ദയവായി പരിശോധിക്കൂ:',
  'Fuel order — pump {code} — please check:':
    'ഇന്ധന ഓർഡർ — പെട്രോൾ പമ്പ് {code} — ദയവായി പരിശോധിക്കൂ:',
  'your own tanker': 'നിങ്ങളുടെ സ്വന്തം ടാങ്കർ',
  'a hired tanker (IndianOil assigns one)': 'വാടക ടാങ്കർ (IndianOil ഒരെണ്ണം ഏർപ്പാടാക്കും)',
  'Split load: yes': 'ലോഡ് വിഭജനം: അതെ',
  Total: 'ആകെ',
  'Reply "yes" to place it': 'ഓർഡർ ചെയ്യാൻ "അതെ" എന്ന് മറുപടി എഴുതൂ',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ഈ ഓർഡർ മുകളിലുള്ളതിന് പുറമെ ഒരു ലോഡ് കൂടിയാണ്. ഇത് ഓർഡർ ചെയ്യാൻ "അതെ, ഒന്നു കൂടി" എന്ന് മറുപടി എഴുതൂ',
  today: 'ഇന്ന്',
  tomorrow: 'നാളെ',
  'day after tomorrow': 'മറ്റന്നാൾ',
  'It is placed only after the old order {no} is cancelled':
    'പഴയ ഓർഡർ {no} റദ്ദാക്കിയ ശേഷം മാത്രമേ ഇത് ഓർഡർ ചെയ്യൂ',
  'Another order for that day': 'ആ ദിവസത്തെ മറ്റൊരു ഓർഡർ',
  'An order for a day nearby': 'അടുത്തുള്ള ഒരു ദിവസത്തെ ഓർഡർ',
  'Being cancelled': 'റദ്ദാക്കിക്കൊണ്ടിരിക്കുന്നു',
  'being placed now': 'ഇപ്പോൾ ഓർഡർ ചെയ്തുകൊണ്ടിരിക്കുന്നു',
  'order {no}': 'ഓർഡർ {no}',
  'your order': 'നിങ്ങളുടെ ഓർഡർ',
  "The portal's order list was last read at {at}; it is read again before placing":
    'പോർട്ടലിലെ ഓർഡർ ലിസ്റ്റ് {at}-ന് ആണ് അവസാനം വായിച്ചത്; ഓർഡർ ചെയ്യുന്നതിന് മുൻപ് വീണ്ടും വായിക്കും',
  "The portal's order list has not been read yet; it is read before placing":
    'പോർട്ടലിലെ ഓർഡർ ലിസ്റ്റ് ഇതുവരെ വായിച്ചിട്ടില്ല; ഓർഡർ ചെയ്യുന്നതിന് മുൻപ് വായിക്കും',
  'Understood from a voice note — please check the figures':
    'വോയ്സ് നോട്ടിൽ നിന്ന് മനസ്സിലാക്കിയത് — ദയവായി കണക്കുകൾ പരിശോധിക്കൂ',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil ഫണ്ട് പരിശോധിക്കും; കുറവാണെങ്കിൽ ഓർഡർ സ്വീകരിക്കില്ല',
  'Please check the {en} once more': 'ദയവായി {en} ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  date: 'തീയതി',
  fuel: 'ഇന്ധനം',
  quantity: 'അളവ്',
  tanker: 'ടാങ്കർ',
  'split load': 'ലോഡ് വിഭജനം',
  pump: 'പെട്രോൾ പമ്പ്',
  order: 'ഓർഡർ',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ടാങ്കുകൾക്ക് ആകെ കൊള്ളാവുന്നതിലും ({k2} KL) കൂടുതലാണ്',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: ആ ദിവസം ഏകദേശം {k} KL സ്ഥലം ഉണ്ടാകും ({asOf} ലോഡ് പ്ലാൻ പ്രകാരം); ഓർഡർ {k2} KL ആണ്',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL കഴിഞ്ഞ 2 മാസത്തെ ഏറ്റവും വലിയ ഓർഡറിനെക്കാൾ ({k2} KL) വളരെ കൂടുതലാണ്',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'ആകെ {k} KL നിങ്ങളുടെ സാധാരണ ടാങ്കറിനെക്കാൾ ({k2} KL) കുറവാണ് — പ്ലാന്റ് ഇത് നിരസിച്ചേക്കാം',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'നിങ്ങളുടെ ടാങ്കറിന്റെ അറകൾ ({ch} KL) മുഴുവനായി നിറയില്ല — ദയവായി അളവുകൾ പരിശോധിക്കൂ',
  'The depot is closed on {day} — the load may leave on the next open day':
    'ഡിപ്പോ {day} അടച്ചിരിക്കും — ലോഡ് അടുത്ത തുറക്കുന്ന ദിവസം പുറപ്പെട്ടേക്കാം',
  'The portal has been failing since {at} — placing it may take longer':
    '{at} മുതൽ പോർട്ടൽ പരാജയപ്പെട്ടുകൊണ്ടിരിക്കുന്നു — ഓർഡർ ചെയ്യാൻ കൂടുതൽ സമയം എടുത്തേക്കാം',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at}-ന് IndianOil വിതരണം തടഞ്ഞിരിക്കുന്നതായി കാണിച്ചു{said} — ഇപ്പോഴും അങ്ങനെയാണെങ്കിൽ ഓർഡർ നിരസിക്കും',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'അവസാന ഓർഡർ പണം കുറവായതിനാൽ നിരസിച്ചു, അതിന് ശേഷം ക്രെഡിറ്റ് റിപ്പോർട്ട് വന്നിട്ടില്ല — പണം ഉണ്ടെങ്കിൽ മാത്രമേ ഇത് പോകൂ',
  'The portal said: "{text}"': 'പോർട്ടൽ പറഞ്ഞത്: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ഒരു ടാങ്കർ നൽകിയിരുന്നു — {no} (ഇപ്പോൾ പോർട്ടലിൽ കണ്ടത്).',
  'Tanker assigned — {no}.': 'ടാങ്കർ നൽകി — {no}.',
  'Tanker number: *{tt}*': 'ടാങ്കർ നമ്പർ: *{tt}*',
  'Delivery asked for: {dateWords}': 'ആവശ്യപ്പെട്ട ഡെലിവറി: {dateWords}',
  'Tanker assigned: {tt}': 'ടാങ്കർ നൽകി: {tt}',
  'Tanker was assigned': 'ടാങ്കർ നൽകിയിരുന്നു',
  Delivery: 'ഡെലിവറി',
  'It was tanker {oldTt} before.': 'മുമ്പ് ഇത് ടാങ്കർ {oldTt} ആയിരുന്നു.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'ഈ ഓർഡർ ഇതിനകം IndianOil ന്റെ പോർട്ടലിൽ ഉണ്ട് ({no}), അതിനാൽ വീണ്ടും ഓർഡർ ചെയ്തിട്ട് ഇല്ല.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'നിങ്ങളുടെ ഇന്ധന ഓർഡർ IndianOil ന്റെ പോർട്ടലിൽ എത്തി — അത് ഓർഡർ ലിസ്റ്റിൽ ഉണ്ട് ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'നിങ്ങളുടെ ഇന്ധന ഓർഡർ IndianOil ന്റെ പോർട്ടലിൽ ഇട്ടു{n1}.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'ഇത് നിർത്താൻ നിങ്ങൾ പറഞ്ഞു, പക്ഷേ അത് നേരത്തെ തന്നെ ഓർഡർ ചെയ്തിരുന്നു. റദ്ദാക്കാൻ "റദ്ദാക്കുക" എന്ന് എഴുതൂ — നിങ്ങളുടെ "അതെ" കിട്ടിയതിന് ശേഷം മാത്രമേ അത് റദ്ദാക്കൂ.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil ന്റെ പോർട്ടൽ നിങ്ങളുടെ ഇന്ധന ഓർഡർ സ്വീകരിച്ചത് ഇല്ല. ഒന്നും ഓർഡർ ചെയ്തിട്ട് ഇല്ല.',
  'Short by: {rupees}': 'കുറവുള്ള തുക: {rupees}',
  'available limit {v}': 'ലഭ്യമായ പരിധി {v}',
  'due {v}{n2}': 'ബാക്കി തുക {v}{n2}',
  'overdue {v}': 'അവധി കഴിഞ്ഞ ബാക്കി തുക {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'നിങ്ങളുടെ അക്കൗണ്ട് Cash & Carry ആണ് — ക്രെഡിറ്റ് ഇല്ല; ഓർഡറിന് മുമ്പ് പണം അടച്ചിരിക്കണം.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'നിങ്ങളുടെ ക്രെഡിറ്റ് പരിധിയുടെ റിവ്യൂ തീയതി കഴിഞ്ഞു — IndianOil പരിധി പിടിച്ചുവെച്ചേക്കാം; ദയവായി സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'ആ തുക നിക്ഷേപിക്കൂ, എന്നിട്ട് വീണ്ടും ഓർഡർ ചോദിക്കൂ — അത് നിങ്ങൾക്ക് വായിച്ചു കേൾപ്പിക്കും, നിങ്ങളുടെ "അതെ" കിട്ടിയ ശേഷം ഓർഡർ ചെയ്യും.',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'പ്ലാന്റിലെ ഏറ്റവും ചെറിയ ടാങ്കർ ഈ ഓർഡറിനേക്കാൾ വലുതാണ് — ആകെ {total} KL വളരെ കുറവാണ്.{n2} എന്നിട്ട് വീണ്ടും ഓർഡർ ചെയ്യൂ.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'ഞങ്ങളുടെ ടീം ഇത് അന്വേഷിക്കുകയാണ്; ആവശ്യമെങ്കിൽ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'നിങ്ങളുടെ ഇന്ധന ഓർഡർ പോർട്ടലിലേക്ക് അയച്ചു, പക്ഷേ പോർട്ടലിന്റെ മറുപടി വായിക്കാൻ സാധിച്ചത് ഇല്ല. ഞങ്ങൾ പോർട്ടലിലെ ഓർഡർ ലിസ്റ്റ് പരിശോധിക്കുകയാണ്, ഇവിടെ അറിയിക്കും.',
  'Until then, please do not place the same order on the portal yourself.':
    'അതുവരെ, ദയവായി അതേ ഓർഡർ പോർട്ടലിൽ സ്വയം ഇടുക അരുത്.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'നിങ്ങളുടെ "അതെ" കഴിഞ്ഞ് 30 മിനിറ്റിനുള്ളിൽ അത് പോർട്ടലിൽ ഇടാൻ സാധിച്ചത് ഇല്ല',
  'placing orders is switched off just now': 'ഓർഡർ ഇടുന്നത് ഇപ്പോൾ ഓഫ് ചെയ്തിരിക്കുന്നു',
  "the portal's form did not match your order, so Submit was not pressed":
    'പോർട്ടലിലെ ഫോം നിങ്ങളുടെ ഓർഡറുമായി ചേർന്നത് ഇല്ല, അതിനാൽ സബ്മിറ്റ് അമർത്തിയത് ഇല്ല',
  'the portal does not offer that fuel for your outlet':
    'നിങ്ങളുടെ പമ്പിന് ആ ഇന്ധനം പോർട്ടൽ നൽകുന്നത് ഇല്ല',
  'the portal did not accept the delivery date': 'ഡെലിവറി തീയതി പോർട്ടൽ സ്വീകരിച്ചത് ഇല്ല',
  'the portal did not accept the quantity': 'അളവ് പോർട്ടൽ സ്വീകരിച്ചത് ഇല്ല',
  "the portal's order screen did not look the way it should":
    'പോർട്ടലിന്റെ ഓർഡർ സ്ക്രീൻ ഉണ്ടായിരിക്കേണ്ട രീതിയിൽ കണ്ടത് ഇല്ല',
  'the portal was too slow': 'പോർട്ടൽ വളരെ പതുക്കെ ആയിരുന്നു',
  'the last check before pressing Submit did not allow it':
    'സബ്മിറ്റ് അമർത്തുന്നതിന് മുമ്പുള്ള അവസാന പരിശോധന അത് അനുവദിച്ചത് ഇല്ല',
  "IndianOil refused the pump's SDMS password": 'പമ്പിന്റെ SDMS പാസ്വേഡ് IndianOil നിരസിച്ചു',
  "we do not have the pump's SDMS login": 'പമ്പിന്റെ SDMS ലോഗിൻ ഞങ്ങളുടെ കയ്യിൽ ഉള്ളത് ഇല്ല',
  'fuel ordering is paused for this pump on our side':
    'ഈ പമ്പിനുള്ള ഇന്ധന ഓർഡർ ഞങ്ങളുടെ ഭാഗത്ത് താൽക്കാലികമായി നിർത്തിയിരിക്കുന്നു',
  'placing orders through us is not switched on for this pump yet':
    'ഞങ്ങൾ വഴി ഓർഡർ ഇടുന്നത് ഈ പമ്പിന് ഇതുവരെ ഓൺ ചെയ്തിട്ട് ഇല്ല',
  'ordering through us is not set up for this pump':
    'ഞങ്ങൾ വഴി ഓർഡർ ചെയ്യുന്നത് ഈ പമ്പിന് സെറ്റ് ചെയ്തിട്ട് ഇല്ല',
  'we have paused placing orders for now':
    'ഓർഡർ ഇടുന്നത് ഞങ്ങൾ ഇപ്പോൾ താൽക്കാലികമായി നിർത്തിയിരിക്കുന്നു',
  'the portal did not open in the 30 minutes after your "yes"':
    'നിങ്ങളുടെ "അതെ" കഴിഞ്ഞുള്ള 30 മിനിറ്റിൽ പോർട്ടൽ തുറന്നത് ഇല്ല',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'നിങ്ങളുടെ "അതെ" കഴിഞ്ഞുള്ള 30 മിനിറ്റിൽ പോർട്ടലിന്റെ ക്യാപ്ച കടക്കാൻ സാധിച്ചത് ഇല്ല',
  'the portal had this login on hold for a while': 'പോർട്ടൽ ഈ ലോഗിൻ കുറച്ചുനേരം തടഞ്ഞുവെച്ചു',
  'someone was working on the portal with the same login':
    'ആരോ അതേ ലോഗിനിൽ പോർട്ടലിൽ പ്രവർത്തിക്കുകയായിരുന്നു',
  'the delivery date passed before it could be placed':
    'ഓർഡർ ഇടാൻ കഴിയുന്നതിന് മുമ്പ് ഡെലിവറി തീയതി കഴിഞ്ഞുപോയി',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'പോർട്ടലിന്റെ ഓർഡർ ലിസ്റ്റ് ആ തീയതി വരെ എത്തിയത് ഇല്ല, അതിനാൽ ഇരട്ട ഓർഡർ ഉണ്ടോ എന്ന് തള്ളിക്കളയാൻ സാധിച്ചത് ഇല്ല',
  'after your "yes", another order of the same kind appeared on the portal':
    'നിങ്ങളുടെ "അതെ" കഴിഞ്ഞ്, അതേ തരത്തിലുള്ള മറ്റൊരു ഓർഡർ പോർട്ടലിൽ കണ്ടു',
  'the old order was not cancelled, so the new one was not placed':
    'പഴയ ഓർഡർ റദ്ദാക്കിയത് ഇല്ല, അതിനാൽ പുതിയത് ഇട്ടത് ഇല്ല',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'പഴയ ഓർഡർ റദ്ദായി എന്ന് സ്ഥിരീകരിക്കാൻ ഞങ്ങൾക്ക് സാധിച്ചത് ഇല്ല, അതിനാൽ പുതിയത് ഇട്ടത് ഇല്ല',
  'you asked to stop it': 'ഇത് നിർത്താൻ നിങ്ങൾ പറഞ്ഞു',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'ഈ ഇന്ധനം നിങ്ങളുടെ പമ്പിൽ കരാറിലാണ്; കരാർ ഇന്ധനങ്ങൾ ഞങ്ങൾ ഓർഡർ ചെയ്യുന്നത് ഇല്ല',
  'our team checked the portal: this order was not placed':
    'ഞങ്ങളുടെ ടീം പോർട്ടൽ പരിശോധിച്ചു: ഈ ഓർഡർ ഇട്ടത് ഇല്ല',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'നിങ്ങളുടെ മുൻ ഓർഡർ പോർട്ടലിലേക്ക് അയച്ചിട്ടുണ്ട്, അതിന്റെ മറുപടി ഇപ്പോഴും പരിശോധിച്ചുകൊണ്ടിരിക്കുന്നു; ഒരേ ഓർഡർ രണ്ടുതവണ ഇടാതിരിക്കാൻ ഇത് അയച്ചത് ഇല്ല. ഞങ്ങളുടെ ടീം പരിശോധിച്ച് ഇവിടെ അറിയിക്കും',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'പുതിയ പാസ്വേഡ് ചാറ്റിലെ SDMS പാസ്വേഡ് ബോക്സിൽ ഇടൂ ("SDMS പാസ്വേഡ്" എന്ന് എഴുതൂ), എന്നിട്ട് വീണ്ടും ഓർഡർ ചോദിക്കൂ. അതിനിടയിൽ നിങ്ങൾക്ക് പോർട്ടലിൽ സ്വയം ഓർഡർ ഇടാം.',
  'You can place it on the portal yourself, or tell us here.':
    'നിങ്ങൾക്ക് പോർട്ടലിൽ സ്വയം ഇടാം, അല്ലെങ്കിൽ ഇവിടെ ഞങ്ങളോട് പറയൂ.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'അടിയന്തരമാണെങ്കിൽ പോർട്ടലിൽ സ്വയം ഇടൂ; അല്ലെങ്കിൽ കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'ഒരു ലോഡ് കൂടി വേണമെങ്കിൽ വീണ്ടും ചോദിക്കൂ — ഇപ്പോൾ ഉള്ള ഓർഡർ ആദ്യം കാണിക്കും.',
  'Ask again if you still need it.': 'ഇനിയും വേണമെങ്കിൽ വീണ്ടും ചോദിക്കൂ.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'നിങ്ങളുടെ ഇന്ധന ഓർഡർ ഇട്ടത് ഇല്ല{n1}. ഒന്നും ഓർഡർ ചെയ്തിട്ട് ഇല്ല.',
  'Already on the portal: {n1}': 'പോർട്ടലിൽ ഇതിനകം ഉള്ളത്: {n1}',
  '{No} is cancelled on the portal.': '{No} പോർട്ടലിൽ റദ്ദാക്കി.',
  'The portal did not cancel {no}.': '{no} പോർട്ടൽ റദ്ദാക്കിയത് ഇല്ല.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no}-ന് റദ്ദാക്കൽ അമർത്തി, പക്ഷേ പോർട്ടലിന്റെ മറുപടി വായിക്കാൻ സാധിച്ചത് ഇല്ല. ഞങ്ങൾ ഓർഡർ ലിസ്റ്റ് പരിശോധിച്ച് അറിയിക്കും.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} റദ്ദാക്കിയത് ഇല്ല — 30 മിനിറ്റിനുള്ളിൽ പോർട്ടലുമായി ബന്ധപ്പെടാൻ സാധിച്ചത് ഇല്ല.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} ഇപ്പോൾ IndianOil ന്റെ ഓർഡർ ലിസ്റ്റിൽ ഇല്ല, അതിനാൽ റദ്ദാക്കാൻ ഒന്നും ബാക്കി ഇല്ല. ഞങ്ങൾ ഒന്നും മാറ്റിയത് ഇല്ല.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'റദ്ദാക്കുകയോ പിൻവലിക്കുകയോ ചെയ്താൽ പോർട്ടൽ നടപ്പാക്കിയിട്ട് ഇല്ലാത്ത ഓർഡർ ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്യും — "റദ്ദാക്കി" എന്ന് കാണിക്കുന്നത് ഇല്ല. ആ ദിവസത്തേക്ക് ഇനിയും ഇന്ധനം വേണമെങ്കിൽ പുതിയ ഓർഡർ ചോദിക്കൂ.',
  '{No} was not cancelled — {en}. Nothing changed.':
    '{No} റദ്ദാക്കിയത് ഇല്ല — {en}. ഒന്നും മാറിയത് ഇല്ല.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} റദ്ദാക്കിയത് ഇല്ല — അത് റദ്ദാക്കാൻ പോർട്ടൽ അവസരം തന്നത് ഇല്ല, അല്ലെങ്കിൽ ഞങ്ങൾക്ക് തിരഞ്ഞെടുക്കാവുന്ന കാരണം തന്നത് ഇല്ല. ഒന്നും മാറിയത് ഇല്ല.',
  'If needed, you can cancel it on the portal yourself.':
    'ആവശ്യമെങ്കിൽ നിങ്ങൾക്ക് അത് പോർട്ടലിൽ സ്വയം റദ്ദാക്കാം.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'ഒരു ടാങ്കർ ഇതിനകം ഇതിലുണ്ട്, റദ്ദാക്കിയാൽ ടാങ്കർ നിൽക്കും എന്ന് നിശ്ചയം ഇല്ല',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'ദയവായി ഉടൻ ഡിപ്പോയോടോ സെയിൽസ് ഓഫീസറോടോ സംസാരിക്കൂ; ഞങ്ങളുടെ ടീമും നോക്കുന്നുണ്ട്.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'പോർട്ടലിലെ റദ്ദാക്കൽ കാരണങ്ങളുടെ ലിസ്റ്റിൽ നിങ്ങൾക്കായി ഞങ്ങൾക്ക് തിരഞ്ഞെടുക്കാവുന്ന ഒന്നും ഉണ്ടായിരുന്നത് ഇല്ല',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'ഞങ്ങൾ ഇത് അന്വേഷിച്ച് ഇവിടെ അറിയിക്കും. ആവശ്യമെങ്കിൽ നിങ്ങൾക്ക് അത് പോർട്ടലിൽ സ്വയം റദ്ദാക്കാനും കഴിയും.',
  "this order is no longer on the portal's list — it may already be gone":
    'ഈ ഓർഡർ ഇപ്പോൾ പോർട്ടലിന്റെ ലിസ്റ്റിൽ ഇല്ല — അത് ഇതിനകം പോയിട്ടുണ്ടാകാം',
  "We'll check the portal and tell you here.": 'ഞങ്ങൾ പോർട്ടൽ പരിശോധിച്ച് ഇവിടെ അറിയിക്കും.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'ചാറ്റിൽ "SDMS പാസ്വേഡ്" എന്ന് എഴുതി പുതിയത് ഇടൂ. അതിനിടയിൽ നിങ്ങൾക്ക് പോർട്ടലിൽ സ്വയം റദ്ദാക്കാം.',
  'This order': 'ഈ ഓർഡർ',
  ' — as checked at {seen}': ' — {seen}-ന് പരിശോധിച്ചപ്പോൾ',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} പോർട്ടലിൽ ഇട്ടത് ഇല്ല{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} പോർട്ടലിലേക്ക് അയച്ചു, പക്ഷേ മറുപടി വായിക്കാൻ സാധിച്ചത് ഇല്ല ({what}) — ഓർഡർ ലിസ്റ്റ് പരിശോധിക്കുന്നു; അതിനിടയിൽ ദയവായി വീണ്ടും ഇടുക അരുത്',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} ഇപ്പോൾ പോർട്ടലിൽ ഇടുകയാണ് ({what}) — മറുപടി കുറച്ച് മിനിറ്റിനുള്ളിൽ ഇവിടെ വരും',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} പോർട്ടലിൽ ഉണ്ട് ({what}){status}; ടാങ്കർ ഇതുവരെ വന്നത് ഇല്ല{checked}',
  'shipment {ship}': 'ഷിപ്പ്മെന്റ് {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} ഇൻവോയ്സ് ചെയ്തു (ഇൻവോയ്സ് {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} പോർട്ടലിൽ അടച്ചു{status} — ഞങ്ങൾ റദ്ദാക്കിയത് ഇല്ല ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'ഈ ഓർഡർ പോർട്ടൽ സ്വീകരിച്ചത് ഇല്ല ({what}){n2}',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ഇന്ത്യൻ ഓയിൽ ഇതുവരെ നടപ്പാക്കിയത് ഇല്ല.',
  'IndianOil\'s reason: "{reason}"': 'ഇന്ത്യൻ ഓയിലിന്റെ കാരണം: "{reason}"',
  'If needed, speak to the sales officer.': 'ആവശ്യമെങ്കിൽ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ഡെലിവറി ഇന്നാണ്, പക്ഷേ ഉച്ചയ്ക്ക് 3 മണിയുടെ പരിശോധനയിൽ ടാങ്കർ നൽകിയത് ഇല്ല.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'ആവശ്യമെങ്കിൽ ഡിപ്പോയോടോ സെയിൽസ് ഓഫീസറോടോ സംസാരിക്കൂ. ടാങ്കർ നൽകിയാലുടൻ ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'Status on the portal: "{status}"': 'പോർട്ടലിലെ സ്റ്റാറ്റസ്: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'ഇനി ആവശ്യം ഇല്ലെങ്കിൽ "റദ്ദാക്കുക" എന്ന് എഴുതൂ — നിങ്ങളുടെ "അതെ" കിട്ടിയതിന് ശേഷം മാത്രമേ അത് റദ്ദാക്കൂ. ആവശ്യമുണ്ടെങ്കിൽ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} പോർട്ടലിൽ അടച്ചു — ഞങ്ങൾ റദ്ദാക്കിയത് ഇല്ല.',
  'The tanker told earlier will not come on this order.':
    'നേരത്തെ അറിയിച്ച ടാങ്കർ ഈ ഓർഡറിൽ വരുന്നത് ഇല്ല.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'ഇന്ധനം ഇനിയും വേണമെങ്കിൽ പുതിയ ഓർഡർ ചോദിക്കൂ, അല്ലെങ്കിൽ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'Tanker number now: {tt}{n2}': 'ഇപ്പോഴത്തെ ടാങ്കർ നമ്പർ: {tt}{n2}',
  'Shipment: {ship}': 'ഷിപ്പ്മെന്റ്: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel}-ലെ ടാങ്കറിനെക്കുറിച്ച് കൂടുതൽ വിവരങ്ങൾ വന്നിട്ടുണ്ട്.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'ശ്രദ്ധിക്കൂ: അതേ ദിവസത്തിനും ഇന്ധനത്തിനും പോർട്ടലിൽ രണ്ട് തുറന്ന ഓർഡറുകൾ ഉണ്ട് — {orderLabel}, ഓർഡർ {other}.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'രണ്ടും വേണമെങ്കിൽ ഒന്നും ചെയ്യേണ്ടത് ഇല്ല. ഒന്ന് തെറ്റാണെങ്കിൽ ഞങ്ങളോട് പറയൂ — ഞങ്ങൾ സ്വയം ഒന്നും ഒരിക്കലും റദ്ദാക്കുന്നത് ഇല്ല.',
  "the portal's captcha is not getting through": 'പോർട്ടലിന്റെ ക്യാപ്ച കടക്കുന്നത് ഇല്ല',
  'the portal has put the login on hold for a while':
    'പോർട്ടൽ ലോഗിൻ കുറച്ചുനേരത്തേക്ക് തടഞ്ഞുവെച്ചിരിക്കുന്നു',
  'someone is working on the portal with the same login':
    'ആരോ അതേ ലോഗിനിൽ പോർട്ടലിൽ പ്രവർത്തിക്കുകയാണ്',
  'the portal is not opening just now': 'പോർട്ടൽ ഇപ്പോൾ തുറക്കുന്നത് ഇല്ല',
  'Your fuel order is not placed yet — {en}.': 'നിങ്ങളുടെ ഇന്ധന ഓർഡർ ഇതുവരെ ഇട്ടിട്ട് ഇല്ല — {en}.',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'പമ്പിന്റെ SDMS പാസ്വേഡ് പ്രവർത്തിക്കുന്നത് ഇല്ല, അതിനാൽ പോർട്ടലിലെ നിങ്ങളുടെ തുറന്ന ഓർഡറുകൾ ഞങ്ങൾക്ക് നോക്കാൻ സാധിക്കുന്നത് ഇല്ല — ഇപ്പോൾ ടാങ്കറുകളെക്കുറിച്ച് നിങ്ങൾക്ക് അറിയിപ്പ് കിട്ടുന്നത് ഇല്ല.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'ഈ പമ്പിന് ഇന്ധന ഓർഡറുകളുടെ പരിശോധന ഞങ്ങളുടെ ഭാഗത്ത് താൽക്കാലികമായി നിർത്തിയിരിക്കുന്നു, അതിനാൽ ഇപ്പോൾ ടാങ്കറുകളെക്കുറിച്ച് നിങ്ങൾക്ക് അറിയിപ്പ് കിട്ടുന്നത് ഇല്ല.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'ചാറ്റിൽ "SDMS പാസ്വേഡ്" എന്ന് എഴുതി പുതിയത് ഇടൂ; പരിശോധനകൾ തനിയെ വീണ്ടും തുടങ്ങും.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'അതിനിടയിൽ നിങ്ങൾക്ക് പോർട്ടൽ സ്വയം നോക്കാം, അല്ലെങ്കിൽ ഇവിടെ ഞങ്ങളോട് പറയൂ.',
  'The portal did not open just now{n1}.': 'പോർട്ടൽ ഇപ്പോൾ തുറന്നത് ഇല്ല{n1}.',
  'Checked the portal just now ({istClock}):': 'പോർട്ടൽ ഇപ്പോൾ പരിശോധിച്ചു ({istClock}):',
  'There is no open order.': 'തുറന്ന ഓർഡർ ഒന്നും ഇല്ല.',
  ' — IndianOil: "{reason}"': ' — ഇന്ത്യൻ ഓയിൽ: "{reason}"',
  'Next check: {nextWords}': 'അടുത്ത പരിശോധന: {nextWords}',
  'Diesel (HSD)': 'ഡീസൽ (HSD)',
  'Petrol (MS)': 'പെട്രോൾ (MS)',
  'The photo is not clear': 'ഫോട്ടോ വ്യക്തം അല്ല',
  'It is the wrong page': 'ഇത് തെറ്റായ പേജ് ആണ്',
  "The numbers don't match": 'കണക്കുകൾ ചേരുന്നത് ഇല്ല',
  'It is not updated for today': 'ഇത് ഇന്നത്തേക്ക് പുതുക്കിയത് ഇല്ല',
  'Kavach: please send again': 'Kavach: ദയവായി വീണ്ടും അയയ്ക്കൂ',
  '{n} {n2} left today{lateEn}': 'ഇന്ന് ബാക്കിയുള്ളത്: {n} {n2}{lateEn}',
  'Kavach: a note from MDG': 'Kavach: MDG ടീമിന്റെ ഒരു കുറിപ്പ്',
  Opening: 'ഓപ്പണിംഗ്',
  'DSR book — figures of {label}': 'DSR ബുക്ക് — {label}-ലെ കണക്കുകൾ',
  Time: 'സമയം',
  'Floor clean': 'തറ വൃത്തി',
  'Soap / tissue': 'സോപ്പ് / ടിഷ്യു',
  'Cleaned by': 'വൃത്തിയാക്കിയത്',
  Signature: 'ഒപ്പ്',
  'Toilet inspection sheet — {shortDate}': 'ടോയ്ലറ്റ് ഇൻസ്പെക്ഷൻ ഷീറ്റ് — {shortDate}',
  Cleaned: 'വൃത്തിയാക്കി',
  Sign: 'ഒപ്പ്',
  'Bathroom cleaning sheet — display on the door':
    'ബാത്ത്റൂം ക്ലീനിംഗ് ഷീറ്റ് — വാതിലിൽ പ്രദർശിപ്പിക്കുക',
  'EMERGENCY NUMBERS': 'അടിയന്തര നമ്പറുകൾ',
  'Outlet phone': 'പെട്രോൾ പമ്പ് ഫോൺ',
  'Waiting for the DSR of {label}.': '{label}-ലെ DSR നായി കാത്തിരിക്കുന്നു.',
  'The DSR of {label} is being made again.': '{label}-ലെ DSR വീണ്ടും തയ്യാറാക്കുന്നു.',
  'The DSR of {label} is being checked.': '{label}-ലെ DSR പരിശോധിക്കുന്നു.',
  'The DSR of {label} has no figures yet.': '{label}-ലെ DSR ൽ ഇതുവരെ കണക്കുകൾ ഇല്ല.',
  'Variation is outside the limit for {names} on {label}.':
    '{label}-ൽ {names} ന്റെ വേരിയേഷൻ പരിധിക്ക് പുറത്താണ്.',
  'All products within the limit on {label}.': '{label}-ൽ എല്ലാ ഉൽപ്പന്നങ്ങളും പരിധിക്കുള്ളിൽ ആണ്.',
  'Register page of {label} received.': '{label}-ലെ രജിസ്റ്റർ പേജ് ലഭിച്ചു.',
  'Waiting for the register page photo of {label}.':
    '{label}-ലെ രജിസ്റ്റർ പേജിന്റെ ഫോട്ടോയ്ക്കായി കാത്തിരിക്കുന്നു.',
  'Weights & measures certificate': 'തൂക്കവും അളവും സർട്ടിഫിക്കറ്റ്',
  'PESO licence': 'PESO ലൈസൻസ്',
  'Your {en} expiry date is not filled in yet.':
    'നിങ്ങളുടെ {en} കാലാവധി തീയതി ഇതുവരെ പൂരിപ്പിച്ചത് ഇല്ല.',
  'Your {en} expiry date could not be read.':
    'നിങ്ങളുടെ {en} കാലാവധി തീയതി വായിക്കാൻ കഴിഞ്ഞത് ഇല്ല.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'നിങ്ങളുടെ {en} {expiresOn}-ന് കാലാവധി കഴിഞ്ഞു. പുതുക്കൂ.',
  'No mock drill has been filed yet.': 'ഇതുവരെ ഫയൽ ചെയ്ത മോക്ക് ഡ്രിൽ ഒന്നും ഇല്ല.',
  'The last mock drill is too old. A new one is due.':
    'അവസാനത്തെ മോക്ക് ഡ്രിൽ വളരെ പഴയതാണ്. പുതിയത് ചെയ്യേണ്ട സമയമായി.',
  'Mock drill filed on {istDateKey}.': 'മോക്ക് ഡ്രിൽ {istDateKey}-ന് ഫയൽ ചെയ്തു.',
  'The safety declaration of {label} is not filed yet.':
    '{label}-ലെ സേഫ്റ്റി ഡിക്ലറേഷൻ ഇതുവരെ ഫയൽ ചെയ്തത് ഇല്ല.',
  'Safety declaration of {label} filed.': '{label}-ലെ സേഫ്റ്റി ഡിക്ലറേഷൻ ഫയൽ ചെയ്തു.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label}-ലെ സേഫ്റ്റി ഡിക്ലറേഷൻ ഫയൽ ചെയ്യാൻ കഴിഞ്ഞത് ഇല്ല. MDG ഇത് നോക്കുന്നു.',
  'MDG is checking this.': 'MDG ഇത് പരിശോധിക്കുന്നു.',
  'OTHER MOVEMENTS': 'മറ്റ് ഇടപാടുകൾ',
  'Entries other than fuel and payments': 'ഇന്ധനവും പേയ്മെന്റും ഒഴികെയുള്ള എൻട്രികൾ',
  'Nothing unusual': 'അസാധാരണമായി ഒന്നും ഇല്ല',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ഇന്ധനം, നിങ്ങളുടെ നിക്ഷേപങ്ങൾ, നിങ്ങളുടെ കാർഡ് വിൽപ്പന എന്നിവയ്ക്ക് പുറത്ത് {p} ഒന്നും ഇല്ല.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'പതിവിന് പുറത്ത് ഒന്നും ഇല്ല — ഇന്ധനം, നിങ്ങളുടെ നിക്ഷേപങ്ങൾ, നിങ്ങളുടെ കാർഡ് വിൽപ്പന എന്നിവ മാത്രം.',
  'Entries other than fuel and your deposits':
    'ഇന്ധനവും നിങ്ങളുടെ നിക്ഷേപങ്ങളും ഒഴികെയുള്ള എൻട്രികൾ',
  '{n} of {m} · full list in the app': '{m}-ൽ {n} · മുഴുവൻ പട്ടിക ആപ്പിൽ',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    '{all}-ൽ ഏറ്റവും പുതിയ {shown} കാണിക്കുന്നു — താഴെയുള്ള ആകെ തുകകളിൽ മുഴുവൻ {all2}-ഉം ഉൾപ്പെടുന്നു',
  charged: 'ഈടാക്കിയത്',
  'paid to you': 'നിങ്ങൾക്ക് നൽകിയത്',
  'Charged, of these {n}': 'ഈടാക്കിയത്, ഇവയിൽ {n}',
  'Paid to you, of these {n}': 'നിങ്ങൾക്ക് നൽകിയത്, ഇവയിൽ {n}',
  'This is not your DOD deposit amount': 'ഇത് നിങ്ങളുടെ DOD നിക്ഷേപ തുക അല്ല',
  'between {from} and {to}': '{from}-നും {to}-നും ഇടയിൽ',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'നിങ്ങളുടെ അക്കൗണ്ടിൽ {n2}ഇന്ധനം, നിക്ഷേപങ്ങൾ, കാർഡ് വിൽപ്പന എന്നിവയ്ക്ക് പുറമെ {n1}. ദയവായി റിപ്പോർട്ട് നോക്കൂ.',
  'Next tanker': 'അടുത്ത ടാങ്കർ',
  'Stock at 6 AM, {d}': '{d}, രാവിലെ 6-ന് സ്റ്റോക്ക്',
  'Tanker {n}': 'ടാങ്കർ {n}',
  'At the low-stock line': 'കുറഞ്ഞ സ്റ്റോക്ക് നിലയിൽ',
  'Runs out': 'തീരും',
  days: 'ദിവസം',
  'Loads at depot': 'ഡിപ്പോയിൽ ലോഡ് ചെയ്യും',
  Unloads: 'അൺലോഡ് ചെയ്യും',
  about: 'ഏകദേശം',
  'Order on {d}': '{d}-ന് ഓർഡർ',
  'Unload on {d}': '{d}-ന് അൺലോഡ്',
  'Orders for the next {n} days': 'അടുത്ത {n} ദിവസത്തെ ഓർഡറുകൾ',
  '{n} tanker{n2}': '{n} ടാങ്കർ{n2}',
  'On the way: about {l} {n2}, billed {d}': 'വഴിയിലാണ്: ഏകദേശം {l} {n2}, {d}-ന് ബിൽ ചെയ്തത്',
  'On the way: {l} {n2}, invoiced {d}': 'വഴിയിലാണ്: {l} {n2}, {d}-ന് ഇൻവോയ്സ് ചെയ്തത്',
  'Deposit {r} before ordering': 'ഓർഡർ ചെയ്യുന്നതിന് മുൻപ് {r} നിക്ഷേപിക്കൂ',
  'Credit covers this tanker ({r} available)': 'ക്രെഡിറ്റ് ഈ ടാങ്കറിന് മതിയാകും ({r} ലഭ്യമാണ്)',
  'Daily sale = average of recent normal days.':
    'ദിവസത്തെ വിൽപ്പന = സമീപകാലത്തെ സാധാരണ ദിവസങ്ങളുടെ ശരാശരി.',
  '{orderEn} — {en} {n3} running out': '{orderEn} — {en} {n3} തീർന്നുകൊണ്ടിരിക്കുന്നു',
  'No order needed today — next order on {shortDate}':
    'ഇന്ന് ഓർഡർ വേണ്ട — അടുത്ത ഓർഡർ {shortDate}-ന്',
  'No order needed in the next {horizonDays} days': 'അടുത്ത {horizonDays} ദിവസത്തേക്ക് ഓർഡർ വേണ്ട',
  'Your tanker plan is ready. {headlineSentences}':
    'നിങ്ങളുടെ ടാങ്കർ പ്ലാൻ തയ്യാറാണ്. {headlineSentences}',
  'This code works for {MINUTES} minutes.': 'ഈ കോഡ് {MINUTES} മിനിറ്റ് പ്രവർത്തിക്കും.',
  'Do not share this code with anyone.': 'ഈ കോഡ് ആരുമായും പങ്കിടാൻ അരുത്.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'നിങ്ങൾ കോഡ് ചോദിച്ചത് ഇല്ല എങ്കിൽ, ഈ ഇ-മെയിൽ അവഗണിക്കൂ. നിങ്ങളുടെ പാസ്വേഡ് ഇപ്പോഴുള്ളതുപോലെ തന്നെ ഇരിക്കും.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ശരി, ഞാൻ പുതിയത് ഫയൽ ചെയ്തു ഇല്ല. {n1} ഇപ്പോൾ: {en}.',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ആ പരാതി ഇപ്പോൾ വീണ്ടും ഫയൽ ചെയ്യുകയാണ്. മുകളിലെ സംഗ്രഹം നോക്കൂ, അവിടെ "അതെ" എന്ന് പറയൂ.',
  'That question is closed now. Please look at the box above.':
    'ആ ചോദ്യം ഇപ്പോൾ അടച്ചു. ദയവായി മുകളിലെ ബോക്സ് നോക്കൂ.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'നിങ്ങളുടെ "അതെ" വൈകിപ്പോയി, അതിനാൽ ഒന്നും ഫയൽ ചെയ്തു ഇല്ല. ഇനിയും വേണമെങ്കിൽ വീണ്ടും പറയൂ.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 മിനിറ്റിനുള്ളിൽ മറുപടി വന്നു ഇല്ല, അതിനാൽ ഒന്നും ഫയൽ ചെയ്തു ഇല്ല. ഇനിയും വേണമെങ്കിൽ വീണ്ടും പറയൂ.',
  'XP petrol': 'XP പെട്രോൾ',
  'Dispenser {label}': 'ഡിസ്പെൻസർ {label}',
  'Tank {no}': 'ടാങ്ക് {no}',
  'Card machine {s}': 'കാർഡ് മെഷീൻ {s}',
  'Dispenser {en}': 'ഡിസ്പെൻസർ {en}',
  Dispenser: 'ഡിസ്പെൻസർ',
  Complaint: 'പരാതി',
  'Goes to': 'അയയ്ക്കുന്നത്',
  'Which machine': 'ഏത് മെഷീൻ',
  'E-mail to the card machine company': 'കാർഡ് മെഷീൻ കമ്പനിക്കുള്ള ഇ-മെയിൽ',
  'We sent it on {en}': 'ഞങ്ങൾ ഇത് {en} ദിവസം അയച്ചു',
  'Sent by you on {en}': 'നിങ്ങൾ {en} ദിവസം അയച്ചത്',
  'Nozzles not working': 'നോസിലുകൾ പ്രവർത്തിക്കുന്നത് ഇല്ല',
  'Product dip': 'ഇന്ധന ഡിപ്പ്',
  'Sales stopped': 'വിൽപ്പന നിർത്തി',
  Fuels: 'ഇന്ധനങ്ങൾ',
  'Dispensers closed': 'അടച്ച ഡിസ്പെൻസറുകൾ',
  'Nozzles closed': 'അടച്ച നോസിലുകൾ',
  'You said': 'നിങ്ങൾ പറഞ്ഞത്',
  'If there is a leak or fire risk right now, stop sales first.':
    'ഇപ്പോൾ ചോർച്ചയോ തീപിടിത്ത സാധ്യതയോ ഉണ്ടെങ്കിൽ ആദ്യം വിൽപ്പന നിർത്തൂ.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'ഇത് ശരിയാണോ? ഞാൻ ഇത് ഫയൽ ചെയ്യട്ടെ? "അതെ" എന്ന് എഴുതൂ അല്ലെങ്കിൽ ബട്ടൺ അമർത്തൂ.',
  'Complaint ready: {en}': 'പരാതി തയ്യാറാണ്: {en}',
  'Complaint filed again{n1}.': 'പരാതി വീണ്ടും ഫയൽ ചെയ്തു{n1}.',
  'Complaint filed{n1}.': 'പരാതി ഫയൽ ചെയ്തു{n1}.',
  'I will tell you as soon as an engineer is on it.':
    'ഒരു എൻജിനീയർ ഇതിൽ എത്തിയാലുടൻ ഞാൻ അറിയിക്കും.',
  'Complaint filed{n1}': 'പരാതി ഫയൽ ചെയ്തു{n1}',
  'This complaint is already filed{n1}{n2}.': 'ഈ പരാതി ഇതിനകം ഫയൽ ചെയ്തിട്ടുണ്ട്{n1}{n2}.',
  'Now: {en}. I am following that one.': 'ഇപ്പോൾ: {en}. ആ പരാതി ഞാൻ പിന്തുടരുന്നു.',
  'This complaint is already filed': 'ഈ പരാതി ഇതിനകം ഫയൽ ചെയ്തിട്ടുണ്ട്',
  'The complaint could not be filed{n1}': 'പരാതി ഫയൽ ചെയ്യാൻ സാധിച്ചത് ഇല്ല{n1}',
  'The complaint could not be filed': 'പരാതി ഫയൽ ചെയ്യാൻ സാധിച്ചത് ഇല്ല',
  'Engineer {name}{n2} is on it.': 'എൻജിനീയർ {name}{n2} ഇതിൽ ഉണ്ട്.',
  'An engineer is on it.': 'ഒരു എൻജിനീയർ ഇതിൽ ഉണ്ട്.',
  'He is expected within {etaHours} hours.': 'ഏകദേശം {etaHours} മണിക്കൂറിനുള്ളിൽ എത്തും.',
  'An engineer is on it': 'ഒരു എൻജിനീയർ ഇതിൽ ഉണ്ട്',
  'The engineer says "{en}" is fixed.': '"{en}" ശരിയാക്കി എന്ന് എൻജിനീയർ പറയുന്നു.',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'ഇപ്പോൾ ശരിയായി പ്രവർത്തിക്കുന്നുണ്ടോ? ഇപ്പോഴും പ്രവർത്തിക്കുന്നത് ഇല്ല എങ്കിൽ "അല്ല, ഇപ്പോഴും പ്രവർത്തിക്കുന്നത് ഇല്ല" അമർത്തൂ, ഞാൻ വീണ്ടും തുറക്കും.',
  'Is it working now?': 'ഇപ്പോൾ ശരിയായി പ്രവർത്തിക്കുന്നുണ്ടോ?',
  'A reminder: is "{en}" working now?': 'ഓർമ്മപ്പെടുത്തൽ: "{en}" ഇപ്പോൾ പ്രവർത്തിക്കുന്നുണ്ടോ?',
  'If there is no answer IndianOil may close it by itself.':
    'ഉത്തരം ഇല്ല എങ്കിൽ IndianOil അത് സ്വയം അടച്ചേക്കാം.',
  'Complaint{n1} has not moved': 'പരാതി{n1} മുന്നോട്ട് നീങ്ങിയത് ഇല്ല',
  'Complaint closed ({en})': 'പരാതി അടച്ചു ({en})',
  'Complaint closed': 'പരാതി അടച്ചു',
  'The complaint has been re-opened.': 'പരാതി വീണ്ടും തുറന്നു.',
  'The engineer will come again.': 'എൻജിനീയർ വീണ്ടും വരും.',
  'Complaint re-opened': 'പരാതി വീണ്ടും തുറന്നു',
  'The vendor sent the complaint back{n1}': 'വെണ്ടർ പരാതി തിരിച്ചയച്ചു{n1}',
  'Complaint sent back': 'പരാതി തിരിച്ചയച്ചു',
  'IndianOil will do this work itself.': 'ഈ ജോലി IndianOil തന്നെ ചെയ്യും.',
  'I will keep you posted.': 'ഞാൻ നിങ്ങളെ അറിയിച്ചുകൊണ്ടിരിക്കും.',
  'IndianOil will do it itself': 'ഇത് ഇന്ത്യൻ ഓയിൽ തന്നെ ചെയ്യും',
  "IndianOil's system closed this complaint.": 'IndianOil ന്റെ സിസ്റ്റം ഈ പരാതി അടച്ചു.',
  'Tell me if the problem is still there.': 'പ്രശ്നം ഇപ്പോഴും ഉണ്ടെങ്കിൽ എന്നോട് പറയൂ.',
  'Complaint closed by the system': 'സിസ്റ്റം പരാതി അടച്ചു',
  'Done, we are taking it up now.': 'ശരി, ഞങ്ങൾ ഇപ്പോൾ ഇത് ഏറ്റെടുക്കുകയാണ്.',
  'We already know about this one.': 'ഇത് ഞങ്ങൾക്ക് ഇതിനകം അറിയാം.',
  'That did not go through just now. Please try again in a little while.':
    'അത് ഇപ്പോൾ നടന്നത് ഇല്ല. ദയവായി കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'ഞാൻ കാർഡ് മെഷീൻ കമ്പനിക്ക് ഓർമ്മപ്പെടുത്തൽ ഇമെയിൽ അയച്ചിട്ടുണ്ട്. നിങ്ങൾ കോപ്പിയിലുണ്ട്.',
  "I do not have the card machine company's address right now.":
    'കാർഡ് മെഷീൻ കമ്പനിയുടെ വിലാസം ഇപ്പോൾ എന്റെ കൈവശം ഇല്ല.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'ഇപ്പോൾ എനിക്ക് ഈ ഇമെയിൽ അയയ്ക്കാൻ പറ്റുന്നു ഇല്ല. നിങ്ങൾക്ക് തന്നെ അയയ്ക്കാം.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'നിങ്ങൾ കാർഡ് മെഷീൻ കമ്പനിയെ ഓർമ്മിപ്പിച്ചത് ഞാൻ കുറിച്ചിട്ടുണ്ട്. ഞാൻ ഇത് പിന്തുടരും.',
  'Card machine': 'കാർഡ് മെഷീൻ',
  Automation: 'ഓട്ടോമേഷൻ',
  'Other facility': 'മറ്റ് സൗകര്യം',
  'Card (swipe) machine, paper roll, card money': 'കാർഡ് (സ്വൈപ്പ്) മെഷീൻ, പേപ്പർ റോൾ, കാർഡ് പണം',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ഓട്ടോമേഷൻ, BOS കമ്പ്യൂട്ടർ, ടാങ്ക് പ്രോബ് (ATG), UPS, റൂട്ടർ',
  'Dispenser meter, nozzle, motor, display, hose':
    'ഡിസ്പെൻസർ മീറ്റർ, നോസിൽ, മോട്ടോർ, ഡിസ്പ്ലേ, ഹോസ്',
  'Tank, pipeline, high mast, hoarding, lights':
    'ടാങ്ക്, പൈപ്പ്‌ലൈൻ, ഹൈ മാസ്റ്റ്, ഹോർഡിംഗ്, ലൈറ്റുകൾ',
  'Card machine vendor': 'കാർഡ് മെഷീൻ വെണ്ടർ',
  'Automation vendor': 'ഓട്ടോമേഷൻ വെണ്ടർ',
  'Dispenser company engineer': 'ഡിസ്പെൻസർ കമ്പനി എൻജിനീയർ',
  'Card machine fault': 'കാർഡ് മെഷീൻ തകരാർ',
  'Paper roll': 'പേപ്പർ റോൾ',
  'Money, changes or help': 'പണം, മാറ്റങ്ങൾ അല്ലെങ്കിൽ സഹായം',
  'Fleet card (XTRAPOWER)': 'ഫ്ലീറ്റ് കാർഡ് (XTRAPOWER)',
  'Card machine not working': 'കാർഡ് മെഷീൻ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Card machine charger problem': 'കാർഡ് മെഷീൻ ചാർജർ പ്രശ്നം',
  'Card machine screen problem': 'കാർഡ് മെഷീൻ സ്ക്രീൻ പ്രശ്നം',
  'Card machine buttons not working': 'കാർഡ് മെഷീൻ ബട്ടണുകൾ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Card machine broken': 'കാർഡ് മെഷീൻ പൊട്ടിപ്പോയി',
  'Card machine not getting network': 'കാർഡ് മെഷീന് നെറ്റ്‌വർക്ക് കിട്ടുന്നു ഇല്ല',
  'Cards not being accepted': 'കാർഡുകൾ സ്വീകരിക്കുന്നു ഇല്ല',
  'Card machine slip not printing': 'കാർഡ് മെഷീൻ സ്ലിപ്പ് പ്രിന്റ് ആകുന്നു ഇല്ല',
  'Card machine software problem': 'കാർഡ് മെഷീൻ സോഫ്റ്റ്‌വെയർ പ്രശ്നം',
  'Card machine locked': 'കാർഡ് മെഷീൻ ലോക്ക് ആയി',
  'Paper roll stuck or print faint': 'പേപ്പർ റോൾ കുടുങ്ങി അല്ലെങ്കിൽ പ്രിന്റ് മങ്ങി',
  'Card machine charger or accessories lost': 'കാർഡ് മെഷീൻ ചാർജറോ ആക്സസറികളോ നഷ്ടപ്പെട്ടു',
  'Card machine broken or stolen': 'കാർഡ് മെഷീൻ പൊട്ടി അല്ലെങ്കിൽ മോഷണം പോയി',
  'Paper rolls needed': 'പേപ്പർ റോളുകൾ വേണം',
  'Card settlement problem': 'കാർഡ് സെറ്റിൽമെന്റ് പ്രശ്നം',
  'Card money received does not match': 'കിട്ടിയ കാർഡ് പണം കണക്കുമായി ഒത്തുവരുന്നു ഇല്ല',
  'A card sale is missing from the settlement': 'സെറ്റിൽമെന്റിൽ ഒരു കാർഡ് വിൽപ്പന വിട്ടുപോയി',
  'Card money not received by the next day': 'അടുത്ത ദിവസത്തിനകം കാർഡ് പണം ലഭിച്ചത് ഇല്ല',
  'Change the bank account for card settlement':
    'കാർഡ് സെറ്റിൽമെന്റിനുള്ള ബാങ്ക് അക്കൗണ്ട് മാറ്റണം',
  'Change the registered mobile number': 'രജിസ്റ്റർ ചെയ്ത മൊബൈൽ നമ്പർ മാറ്റണം',
  'Change the registered email': 'രജിസ്റ്റർ ചെയ്ത ഇമെയിൽ മാറ്റണം',
  'Change of ownership': 'ഉടമസ്ഥാവകാശ മാറ്റം',
  'Training on the card machine': 'കാർഡ് മെഷീൻ പരിശീലനം',
  'Help with the card machine': 'കാർഡ് മെഷീൻ സഹായം',
  'XTRAPOWER card activation problem': 'XTRAPOWER കാർഡ് ആക്ടിവേഷൻ പ്രശ്നം',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER ബാച്ച് സെറ്റിൽമെന്റ് പ്രശ്നം',
  'XTRAPOWER transaction problem': 'XTRAPOWER ഇടപാട് പ്രശ്നം',
  'Other XTRAPOWER problem': 'മറ്റ് XTRAPOWER പ്രശ്നം',
  'Dispenser stuck in auto mode': 'ഡിസ്പെൻസർ ഓട്ടോ മോഡിൽ കുടുങ്ങി',
  'FCC (automation main unit) not working': 'FCC (ഓട്ടോമേഷൻ മെയിൻ യൂണിറ്റ്) പ്രവർത്തിക്കുന്നു ഇല്ല',
  'UPS battery backup problem': 'UPS ബാറ്ററി ബാക്കപ്പ് പ്രശ്നം',
  'Both UPS down': 'രണ്ട് UPS-ഉം നിലച്ചു',
  'UPS keeps restarting': 'UPS വീണ്ടും വീണ്ടും റീസ്റ്റാർട്ട് ആകുന്നു',
  'Price not updating on any dispenser': 'ഒരു ഡിസ്പെൻസറിലും വില അപ്ഡേറ്റ് ആകുന്നു ഇല്ല',
  'Price on all dispensers differs from automation':
    'എല്ലാ ഡിസ്പെൻസറിലെയും വില ഓട്ടോമേഷനിലേതിൽ നിന്ന് വ്യത്യസ്തം',
  'Dispenser not giving fuel in auto mode': 'ഓട്ടോ മോഡിൽ ഡിസ്പെൻസർ ഇന്ധനം തരുന്നു ഇല്ല',
  'Totaliser reading differs from automation':
    'ടോട്ടലൈസർ റീഡിംഗ് ഓട്ടോമേഷനിലേതിൽ നിന്ന് വ്യത്യസ്തം',
  'Price not updating on a dispenser': 'ഒരു ഡിസ്പെൻസറിൽ വില അപ്ഡേറ്റ് ആകുന്നു ഇല്ല',
  'Dispenser price differs from automation': 'ഡിസ്പെൻസർ വില ഓട്ടോമേഷനിൽ നിന്ന് വ്യത്യസ്തം',
  'Probe not working on any tank': 'ഒരു ടാങ്കിലും പ്രോബ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Wrong readings on all tanks': 'എല്ലാ ടാങ്കുകളിലും തെറ്റായ റീഡിംഗ്',
  'Wrong tank reading': 'തെറ്റായ ടാങ്ക് റീഡിംഗ്',
  'Tank probe not working': 'ടാങ്ക് പ്രോബ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  'ATG works but readings do not reach the BOS computer':
    'ATG പ്രവർത്തിക്കുന്നുണ്ട്, പക്ഷേ റീഡിംഗുകൾ BOS കമ്പ്യൂട്ടറിൽ എത്തുന്നു ഇല്ല',
  'ATG console screen is blank': 'ATG കൺസോൾ സ്ക്രീൻ ശൂന്യമാണ്',
  'ATG console not working': 'ATG കൺസോൾ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Automation software not opening': 'ഓട്ടോമേഷൻ സോഫ്റ്റ്‌വെയർ തുറക്കുന്നു ഇല്ല',
  'BOS computer not working': 'BOS കമ്പ്യൂട്ടർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'FCC communication failure alarm in BOS': 'BOS-ൽ FCC കമ്മ്യൂണിക്കേഷൻ പരാജയ അലാറം',
  'FCC keeps rebooting': 'FCC വീണ്ടും വീണ്ടും റീബൂട്ട് ആകുന്നു',
  'Monitor not working': 'മോണിറ്റർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Cannot mark testing in automation': 'ഓട്ടോമേഷനിൽ ടെസ്റ്റിംഗ് മാർക്ക് ചെയ്യാൻ കഴിയുന്നു ഇല്ല',
  'Internet dongle not working': 'ഇന്റർനെറ്റ് ഡോംഗിൾ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Router not working': 'റൂട്ടർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Totaliser readings on all dispensers differ from automation':
    'എല്ലാ ഡിസ്പെൻസറുകളിലെയും ടോട്ടലൈസർ റീഡിംഗുകൾ ഓട്ടോമേഷനിൽ നിന്ന് വ്യത്യസ്തം',
  'Dispenser RFID tag reader with display not connecting':
    'ഡിസ്പ്ലേയുള്ള ഡിസ്പെൻസർ RFID ടാഗ് റീഡർ കണക്ട് ആകുന്നു ഇല്ല',
  'Tanker delivery recorded wrongly': 'ടാങ്കർ ഡെലിവറി തെറ്റായി രേഖപ്പെടുത്തി',
  'Invoice not available for the TT receipt entry':
    'TT രസീത് എൻട്രിക്ക് ഇൻവോയ്സ് ലഭ്യമാകുന്നു ഇല്ല',
  'Hand-held tag reader not working': 'ഹാൻഡ്-ഹെൽഡ് ടാഗ് റീഡർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Nozzle tag reader not working': 'നോസിൽ ടാഗ് റീഡർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Wrong date or time in BOS/FCC': 'BOS/FCC-യിൽ തെറ്റായ തീയതി അല്ലെങ്കിൽ സമയം',
  'Wrong master data in automation': 'ഓട്ടോമേഷനിൽ തെറ്റായ മാസ്റ്റർ ഡാറ്റ',
  'Dispenser totaliser mismatch': 'ഡിസ്പെൻസർ ടോട്ടലൈസർ പൊരുത്തക്കേട്',
  'New tank not connected to automation':
    'പുതിയ ടാങ്ക് ഓട്ടോമേഷനുമായി ബന്ധിപ്പിച്ചിരിക്കുന്നു ഇല്ല',
  'Payment or loyalty not working from automation data':
    'ഓട്ടോമേഷൻ ഡാറ്റ വച്ചുള്ള പേയ്മെന്റ് അല്ലെങ്കിൽ ലോയൽറ്റി പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Keyboard not working': 'കീബോർഡ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Mouse not working': 'മൗസ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  "Data not reaching IndianOil's server": 'ഡാറ്റ IndianOil-ന്റെ സെർവറിൽ എത്തുന്നു ഇല്ല',
  'Thermal printer print not visible': 'തെർമൽ പ്രിന്ററിന്റെ പ്രിന്റ് കാണുന്നു ഇല്ല',
  'Printer display not working': 'പ്രിന്റർ ഡിസ്പ്ലേ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Printer keypad not working': 'പ്രിന്റർ കീപാഡ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Printer paper jammed': 'പ്രിന്റർ പേപ്പർ കുടുങ്ങി',
  'Printer keeps restarting': 'പ്രിന്റർ വീണ്ടും വീണ്ടും റീസ്റ്റാർട്ട് ആകുന്നു',
  'Thermal printer not working': 'തെർമൽ പ്രിന്റർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'One UPS down': 'ഒരു UPS നിലച്ചു',
  'All dispensers stuck in auto mode': 'എല്ലാ ഡിസ്പെൻസറുകളും ഓട്ടോ മോഡിൽ കുടുങ്ങി',
  Meter: 'മീറ്റർ',
  'Pump and motor': 'പമ്പും മോട്ടോറും',
  'Reading and display': 'റീഡിംഗും ഡിസ്പ്ലേയും',
  'Nozzle, hose, printer': 'നോസിൽ, ഹോസ്, പ്രിന്റർ',
  Vigilance: 'വിജിലൻസ്',
  'Excess delivery': 'കൂടുതൽ ഡെലിവറി',
  'Short delivery': 'കുറവ് ഡെലിവറി',
  'Slow delivery': 'പതുക്കെയുള്ള ഡെലിവറി',
  'Meter variation': 'മീറ്റർ വ്യത്യാസം',
  'Leak from the meter dome seal': 'മീറ്റർ ഡോം സീലിൽ നിന്ന് ചോർച്ച',
  'Leak at the meter inlet': 'മീറ്റർ ഇൻലെറ്റിൽ ചോർച്ച',
  'Re-calibration needed': 'റീ-കാലിബ്രേഷൻ വേണം',
  'Meter O-ring swollen': 'മീറ്റർ ഒ-റിംഗ് വീർത്തു',
  'Other meter problem': 'മറ്റ് മീറ്റർ പ്രശ്നം',
  'Pump not drawing fuel': 'പമ്പ് ഇന്ധനം വലിക്കുന്നു ഇല്ല',
  'Inlet filter clogged': 'ഇൻലെറ്റ് ഫിൽട്ടർ അടഞ്ഞു',
  'Pump rotor jammed': 'പമ്പ് റോട്ടർ ജാം ആയി',
  'Pump bush worn out': 'പമ്പ് ബുഷ് തേഞ്ഞു',
  'Carbon blades worn out': 'കാർബൺ ബ്ലേഡുകൾ തേഞ്ഞു',
  'Strange noise from the pump': 'പമ്പിൽ നിന്ന് വിചിത്രമായ ശബ്ദം',
  'Leak from the filter cover': 'ഫിൽട്ടർ കവറിൽ നിന്ന് ചോർച്ച',
  'Micro switch problem': 'മൈക്രോ സ്വിച്ച് പ്രശ്നം',
  'Toggle switch problem': 'ടോഗിൾ സ്വിച്ച് പ്രശ്നം',
  '2T dosing pump problem': '2T ഡോസിംഗ് പമ്പ് പ്രശ്നം',
  'Fuel overflowing through the vent': 'വെന്റ് വഴി ഇന്ധനം കവിഞ്ഞൊഴുകുന്നു',
  'Water entered the motor': 'മോട്ടോറിൽ വെള്ളം കയറി',
  'Motor burnt': 'മോട്ടോർ കത്തിപ്പോയി',
  'Motor overheating': 'മോട്ടോർ അമിതമായി ചൂടാകുന്നു',
  'Relay failure': 'റിലേ തകരാർ',
  'MCB problem or tripping': 'MCB പ്രശ്നം അല്ലെങ്കിൽ ട്രിപ്പ് ആകുന്നു',
  'Other pump unit problem': 'മറ്റ് പമ്പ് യൂണിറ്റ് പ്രശ്നം',
  'Decimal point jumping on the display': 'ഡിസ്പ്ലേയിൽ ദശാംശ ബിന്ദു ചാടുന്നു',
  'Register display not working': 'രജിസ്റ്റർ ഡിസ്പ്ലേ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Register card failure': 'രജിസ്റ്റർ കാർഡ് തകരാർ',
  'Totaliser not working': 'ടോട്ടലൈസർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Short circuit': 'ഷോർട്ട് സർക്യൂട്ട്',
  'Motherboard failure': 'മദർബോർഡ് തകരാർ',
  'Other register problem': 'മറ്റ് രജിസ്റ്റർ പ്രശ്നം',
  'Nozzle trigger hard to press': 'നോസിൽ ട്രിഗർ അമർത്താൻ ബുദ്ധിമുട്ട്',
  'Auto nozzle problem': 'ഓട്ടോ നോസിൽ പ്രശ്നം',
  'Nozzle or spout leaking': 'നോസിൽ അല്ലെങ്കിൽ സ്പൗട്ടിൽ ചോർച്ച',
  'Spout damaged': 'സ്പൗട്ട് കേടായി',
  'Auto cut-off not working': 'ഓട്ടോ കട്ട്-ഓഫ് പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Breakaway coupling problem': 'ബ്രേക്ക്എവേ കപ്ലിംഗ് പ്രശ്നം',
  'Hose pipe damaged': 'ഹോസ് പൈപ്പ് കേടായി',
  'Other nozzle or hose problem': 'മറ്റ് നോസിൽ അല്ലെങ്കിൽ ഹോസ് പ്രശ്നം',
  'Dispenser printer not working': 'ഡിസ്പെൻസർ പ്രിന്റർ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Print button not working': 'പ്രിന്റ് ബട്ടൺ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Dispenser printer paper jammed': 'ഡിസ്പെൻസർ പ്രിന്റർ പേപ്പർ കുടുങ്ങി',
  'Print not visible on paper': 'പേപ്പറിൽ പ്രിന്റ് കാണുന്നു ഇല്ല',
  'Printout incomplete or wrong': 'അപൂർണമോ തെറ്റോ ആയ പ്രിന്റൗട്ട്',
  'Pump inspection by vigilance or QRC': 'വിജിലൻസോ QRC-യോ നടത്തുന്ന പെട്രോൾ പമ്പ് ഇൻസ്പെക്ഷൻ',
  'Civil or electrical work for automation': 'ഓട്ടോമേഷനുള്ള സിവിൽ അല്ലെങ്കിൽ ഇലക്ട്രിക്കൽ പണി',
  'Dispenser electrical or pipeline': 'ഡിസ്പെൻസർ ഇലക്ട്രിക്കൽ അല്ലെങ്കിൽ പൈപ്പ്‌ലൈൻ',
  'High mast': 'ഹൈ മാസ്റ്റ്',
  Hoarding: 'ഹോർഡിംഗ്',
  'Monolith or unipole': 'മോണോലിത്ത് അല്ലെങ്കിൽ യൂണിപോൾ',
  Pipeline: 'പൈപ്പ്‌ലൈൻ',
  'Storage tank': 'സ്റ്റോറേജ് ടാങ്ക്',
  'CNG maintenance work': 'CNG മെയിന്റനൻസ് പണി',
  'Dispenser electrical fault': 'ഡിസ്പെൻസർ ഇലക്ട്രിക്കൽ തകരാർ',
  'Dispenser pipeline fault': 'ഡിസ്പെൻസർ പൈപ്പ്‌ലൈൻ തകരാർ',
  'Other dispenser problem': 'മറ്റ് ഡിസ്പെൻസർ പ്രശ്നം',
  'High mast panel damaged': 'ഹൈ മാസ്റ്റ് പാനൽ കേടായി',
  'Other high mast problem': 'മറ്റ് ഹൈ മാസ്റ്റ് പ്രശ്നം',
  'Hoarding structure damaged': 'ഹോർഡിംഗ് ഘടന കേടായി',
  'Hoarding lights faulty': 'ഹോർഡിംഗ് ലൈറ്റുകൾ തകരാർ',
  'Other hoarding problem': 'മറ്റ് ഹോർഡിംഗ് പ്രശ്നം',
  'Monolith lights not working': 'മോണോലിത്ത് ലൈറ്റുകൾ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Monolith vinyl faded': 'മോണോലിത്ത് വിനൈൽ മങ്ങി',
  'Monolith panels damaged': 'മോണോലിത്ത് പാനലുകൾ കേടായി',
  'Monolith granite pedestal damaged': 'മോണോലിത്ത് ഗ്രാനൈറ്റ് പീഠം കേടായി',
  'Other monolith problem': 'മറ്റ് മോണോലിത്ത് പ്രശ്നം',
  'Product pipeline leaking': 'പ്രോഡക്ട് പൈപ്പ്‌ലൈനിൽ ചോർച്ച',
  'Pipeline not drawing fuel': 'പൈപ്പ്‌ലൈൻ ഇന്ധനം വലിക്കുന്നു ഇല്ല',
  'Check valve faulty': 'ചെക്ക് വാൽവ് തകരാർ',
  'Other pipeline problem': 'മറ്റ് പൈപ്പ്‌ലൈൻ പ്രശ്നം',
  'Water entering the tank': 'ടാങ്കിൽ വെള്ളം കയറുന്നു',
  'Camlock coupling missing': 'കാംലോക്ക് കപ്ലിംഗ് നഷ്ടപ്പെട്ടു',
  'Camlock coupling leaking': 'കാംലോക്ക് കപ്ലിംഗിൽ ചോർച്ച',
  'Earthing or bonding faulty': 'എർത്തിംഗ് അല്ലെങ്കിൽ ബോണ്ടിംഗ് തകരാർ',
  'Vent pipe choked': 'വെന്റ് പൈപ്പ് അടഞ്ഞു',
  'Manhole chambers damaged': 'മാൻഹോൾ ചേംബറുകൾ കേടായി',
  'Other tank problem': 'മറ്റ് ടാങ്ക് പ്രശ്നം',
  'Another fuel': 'മറ്റൊരു ഇന്ധനം',
  'Complaint filed': 'പരാതി ഫയൽ ചെയ്തു',
  'Engineer assigned': 'എൻജിനീയറെ നിയോഗിച്ചു',
  'Engineer says fixed': 'ശരിയാക്കി എന്ന് എൻജിനീയർ പറയുന്നു',
  'I am asking a few things': 'ഞാൻ ചില കാര്യങ്ങൾ ചോദിക്കുന്നു',
  'Waiting for your yes': 'നിങ്ങളുടെ "അതെ" കാത്തിരിക്കുന്നു',
  'Filing the complaint': 'പരാതി ഫയൽ ചെയ്യുന്നു',
  'Filed, waiting for an engineer': 'ഫയൽ ചെയ്തു, എൻജിനീയറെ കാത്തിരിക്കുന്നു',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil അംഗീകരിച്ചു, എൻജിനീയറെ കാത്തിരിക്കുന്നു',
  'Engineer says it is fixed': 'ശരിയാക്കി എന്ന് എൻജിനീയർ പറയുന്നു',
  'Sending your answer': 'നിങ്ങളുടെ മറുപടി അയയ്ക്കുന്നു',
  'Re-opened, the engineer will come again': 'വീണ്ടും തുറന്നു, എൻജിനീയർ വീണ്ടും വരും',
  'Sent back by the vendor, our team is looking': 'വെണ്ടർ തിരിച്ചയച്ചു, ഞങ്ങളുടെ ടീം നോക്കുന്നു',
  'Closed by the system': 'സിസ്റ്റം അടച്ചു',
  'You left it': 'നിങ്ങൾ ഇത് ഉപേക്ഷിച്ചു',
  'Your yes ran out, not filed': 'നിങ്ങളുടെ "അതെ" കാലഹരണപ്പെട്ടു, ഫയൽ ചെയ്തത് ഇല്ല',
  'Could not be filed, our team is looking': 'ഫയൽ ചെയ്യാൻ കഴിഞ്ഞത് ഇല്ല, ഞങ്ങളുടെ ടീം നോക്കുന്നു',
  'Checking whether it was filed': 'ഫയൽ ചെയ്തോ എന്ന് പരിശോധിക്കുന്നു',
  'Already filed': 'നേരത്തേ ഫയൽ ചെയ്തു',
  'Checking where it stands': 'നിലവിലെ അവസ്ഥ പരിശോധിക്കുന്നു',
  'Dispensers and automation': 'ഡിസ്പെൻസറുകളും ഓട്ടോമേഷനും',
  'Tanks, probes and ATG': 'ടാങ്കുകൾ, പ്രോബുകൾ, ATG',
  'Computer, UPS, internet, printer': 'കമ്പ്യൂട്ടർ, UPS, ഇന്റർനെറ്റ്, പ്രിന്റർ',
  'Wrong data or readings': 'തെറ്റായ ഡാറ്റ അല്ലെങ്കിൽ റീഡിംഗുകൾ',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ടെസ്റ്റ് റൺ: ഫോം പൂരിപ്പിച്ച് പരിശോധിച്ചു, എല്ലാം ശരിയാണ്, പക്ഷേ IndianOil-ലേക്ക് ഇതുവരെ അയച്ചത് ഇല്ല',
  'What is the problem with?': 'എന്തിലാണ് പ്രശ്നം?',
  'Which card machine?': 'ഏത് കാർഡ് മെഷീൻ?',
  'Which dispenser?': 'ഏത് ഡിസ്പെൻസർ?',
  'Which tank?': 'ഏത് ടാങ്ക്?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ടാങ്കിലെ ഉൽപ്പന്നത്തിന്റെ ഡിപ് എത്രയാണ്? ഡിപ് റോഡ് കൊണ്ട് അളന്ന് എന്നോട് പറയൂ (mm-ൽ).',
  'And the water dip? (in mm, 0 if there is no water)':
    'വെള്ളത്തിന്റെ ഡിപ് എത്രയാണ്? (mm-ൽ, വെള്ളം ഇല്ല എങ്കിൽ 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ആ ഡിസ്പെൻസറിന് ആകെ എത്ര നോസിൽ ഉണ്ട്? (നമ്പർ എഴുതൂ)',
  'How many nozzles are not working?': 'എത്ര നോസിൽ പ്രവർത്തിക്കുന്നത് ഇല്ല?',
  'Has this stopped sales?': 'ഇതുകൊണ്ട് വിൽപ്പന നിന്നുപോയോ?',
  'Which fuel is not being sold? (pick one or more)':
    'ഏത് ഇന്ധനം വിൽക്കുന്നത് ഇല്ല? (ഒന്നോ അതിലധികമോ തിരഞ്ഞെടുക്കൂ)',
  'How many dispensers are closed?': 'എത്ര ഡിസ്പെൻസർ അടച്ചിരിക്കുന്നു?',
  'Send it for me': 'ഇത് എനിക്കുവേണ്ടി അയയ്ക്കൂ',
  'Your e-mail is copied in': 'നിങ്ങളുടെ ഇ-മെയിൽ കോപ്പിയിൽ ചേർത്തിട്ടുണ്ട്',
  "I'll send it myself": 'ഞാൻ തന്നെ അയയ്ക്കാം',
  'I write the mail, you just send it': 'മെയിൽ ഞാൻ എഴുതാം, നിങ്ങൾ അയച്ചാൽ മതി',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ഞങ്ങളുടെ ഇ-മെയിൽ ഇതിനകം പോയിട്ടുണ്ടാകാം: മെയിൽ സെർവർ മറുപടി തന്നത് ഇല്ല. നിങ്ങൾ കോപ്പിയിൽ ഉണ്ട്, അതിനാൽ ആദ്യം ഇൻബോക്സ് നോക്കൂ. അവിടെ ഇല്ല എങ്കിൽ നിങ്ങൾ തന്നെ അയയ്ക്കൂ; അത് ഞാൻ എഴുതിത്തരാം.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ഇപ്പോൾ ഇ-മെയിൽ അയയ്ക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞത് ഇല്ല. നിങ്ങൾക്ക് തന്നെ അയയ്ക്കാം; അത് ഞാൻ എഴുതിത്തരാം.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'ഇതിനെക്കുറിച്ച് ആദ്യം കാർഡ് മെഷീൻ കമ്പനിക്ക് ഇ-മെയിൽ പോകണം എന്ന് IndianOil ആവശ്യപ്പെടുന്നു. ഇത് എങ്ങനെ അയയ്ക്കണം?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'പൂർണ്ണമായ ഇ-മെയിൽ താഴെ ഉണ്ട്. അയച്ചു കഴിഞ്ഞാൽ എന്നോട് പറയൂ: നിങ്ങൾ അയച്ചോ?',
  'Yes, sent today': 'അതെ, ഇന്ന് അയച്ചു',
  'Yes, on another day': 'അതെ, മറ്റൊരു ദിവസം',
  'Which day did you send it?': 'ഏത് ദിവസമാണ് അയച്ചത്?',
  Yesterday: 'ഇന്നലെ',
  'How many nozzles are closed in all?': 'ആകെ എത്ര നോസിൽ അടച്ചിരിക്കുന്നു?',
  'What should change?': 'എന്താണ് മാറേണ്ടത്?',
  'Add something': 'എന്തെങ്കിലും ചേർക്കൂ',
  'What should I add? Write it here.': 'ഞാൻ എന്താണ് ചേർക്കേണ്ടത്? ഇവിടെ എഴുതൂ.',
  'What is still wrong?': 'ഇപ്പോഴും എന്താണ് തകരാർ?',
  'Same problem again': 'അതേ പ്രശ്നം വീണ്ടും',
  'Better, but not fully fixed': 'മെച്ചപ്പെട്ടു, പക്ഷേ പൂർണ്ണമായും ശരിയായി ഇല്ല',
  'No engineer came': 'എൻജിനീയർ വന്നത് ഇല്ല',
  'File a new one anyway': 'എങ്കിലും പുതിയത് ഫയൽ ചെയ്യൂ',
  'Leave it': 'വിട്ടേക്കൂ',
  'Yes, reopen it': 'അതെ, വീണ്ടും തുറക്കൂ',
  'I will file the same complaint again, with the same details':
    'അതേ വിവരങ്ങളോടെ അതേ പരാതി ഞാൻ വീണ്ടും ഫയൽ ചെയ്യാം',
  'IndianOil will be told it is not fixed': 'ഇത് ശരിയായി ഇല്ല എന്ന് IndianOil നെ അറിയിക്കും',
  'No, leave it': 'അല്ല, വിട്ടേക്കൂ',
  'Remind the card-machine company': 'കാർഡ് മെഷീൻ കമ്പനിയെ ഓർമ്മിപ്പിക്കൂ',
  'Tell us': 'ഞങ്ങളോട് പറയൂ',
  "I'll wait": 'ഞാൻ കാത്തിരിക്കാം',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ഞങ്ങളുടെ ഓർമ്മപ്പെടുത്തൽ ഇ-മെയിൽ ഇതിനകം പോയിട്ടുണ്ടാകാം: മെയിൽ സെർവർ മറുപടി തന്നത് ഇല്ല. നിങ്ങൾ കോപ്പിയിൽ ഉണ്ട്, അതിനാൽ ആദ്യം ഇൻബോക്സ് നോക്കൂ. അവിടെ ഇല്ല എങ്കിൽ നിങ്ങൾ തന്നെ അയയ്ക്കൂ; അത് ഞാൻ എഴുതിത്തരാം.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ഇപ്പോൾ ഓർമ്മപ്പെടുത്തൽ ഇ-മെയിൽ അയയ്ക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞത് ഇല്ല. നിങ്ങൾക്ക് തന്നെ അയയ്ക്കാം; അത് ഞാൻ എഴുതിത്തരാം.',
  'How should the reminder e-mail to the card machine company be sent?':
    'കാർഡ് മെഷീൻ കമ്പനിക്കുള്ള ഓർമ്മപ്പെടുത്തൽ ഇ-മെയിൽ എങ്ങനെ അയയ്ക്കണം?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ഓർമ്മപ്പെടുത്തൽ ഇ-മെയിൽ താഴെ ഉണ്ട്. അയച്ചു കഴിഞ്ഞാൽ എന്നോട് പറയൂ: നിങ്ങൾ അയച്ചോ?',
  'Yes, I sent it': 'അതെ, ഞാൻ അയച്ചു',
  'Checking your machines…': 'നിങ്ങളുടെ മെഷീനുകൾ പരിശോധിക്കുന്നു…',
  'What is wrong?': 'എന്താണ് പ്രശ്നം?',
  'Something else': 'മറ്റെന്തെങ്കിലും',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    '{n1} ({en}){n3} ശരിയാക്കി എന്ന് എൻജിനീയർ പറയുന്നു, നിങ്ങൾ ഇതുവരെ സ്ഥിരീകരിച്ചത് ഇല്ല. ഇപ്പോഴും പ്രവർത്തിക്കുന്നത് ഇല്ലേ?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'പരാതി{num} ({en}) {days} ദിവസമായി മുന്നോട്ട് നീങ്ങിയത് ഇല്ല. IndianOil ഇപ്പോഴും ഇത് കാണിക്കുന്നത്: {en2}.',
  'Attach a photo of a cancelled cheque': 'ക്യാൻസൽ ചെയ്ത ചെക്കിന്റെ ഫോട്ടോ അറ്റാച്ച് ചെയ്യൂ',
  'Attach a screenshot or photo of the missing transaction':
    'വിട്ടുപോയ ഇടപാടിന്റെ സ്ക്രീൻഷോട്ടോ ഫോട്ടോയോ അറ്റാച്ച് ചെയ്യൂ',
  ' {eta} hours promised.': ' {eta} മണിക്കൂർ എന്ന് വാക്ക് നൽകിയിട്ടുണ്ട്.',
  'Engineer {name} is on it.{en}': ' എൻജിനീയർ {name} ഇത് നോക്കുന്നുണ്ട്.{en}',
  'Already filed, number {number}': 'ഇതിനകം ഫയൽ ചെയ്തു, നമ്പർ {number}',
  'Not fixed, so it was filed again': 'ശരിയാക്കി ഇല്ല, അതിനാൽ വീണ്ടും ഫയൽ ചെയ്തു',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'മോക്ക് ഡ്രിൽ റിപ്പോർട്ടിനായി, നിങ്ങൾ ഏത് അടിയന്തര സാഹചര്യമാണ് പരിശീലിച്ചതെന്ന് താഴെ തിരഞ്ഞെടുത്ത് 2 ഫോട്ടോ അയയ്ക്കൂ. ബാക്കി ഞങ്ങൾ പൂരിപ്പിക്കും.',
  'Please send the mock drill report': 'ദയവായി മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് അയയ്ക്കൂ',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'മോക്ക് ഡ്രിൽ റിപ്പോർട്ടിനായി 2 ഫോട്ടോ അയയ്ക്കൂ, ബാക്കി ഞങ്ങൾ പൂരിപ്പിക്കും',
  'Please send the mock drill photos again. {reason}':
    'ദയവായി മോക്ക് ഡ്രിൽ ഫോട്ടോകൾ വീണ്ടും അയയ്ക്കൂ. {reason}',
  'Please send the mock drill photos again': 'ദയവായി മോക്ക് ഡ്രിൽ ഫോട്ടോകൾ വീണ്ടും അയയ്ക്കൂ',
  'The mock drill photos need to be sent again, please open the chat':
    'മോക്ക് ഡ്രിൽ ഫോട്ടോകൾ വീണ്ടും അയയ്ക്കണം, ദയവായി ചാറ്റ് തുറക്കൂ',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'നിങ്ങളുടെ മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾക്ക് കിട്ടി. ഞങ്ങൾ ഫോട്ടോകൾ പരിശോധിക്കുകയാണ്, അതിനുശേഷം IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്യും.',
  'We have your mock drill report': 'നിങ്ങളുടെ മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾക്ക് കിട്ടി',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾ IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തിട്ടുണ്ട്. ഇപ്പോൾ ഫീൽഡ് ഓഫീസറുടെ അംഗീകാരത്തിനായി കാത്തിരിക്കുകയാണ്.',
  'We filed the mock drill report': 'മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾ ഫയൽ ചെയ്തു',
  'We filed your mock drill report on the IndianOil portal':
    'നിങ്ങളുടെ മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾ IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തു',
  'We have sent your bill again. Please check {places}.':
    'ഞങ്ങൾ നിങ്ങളുടെ ബിൽ വീണ്ടും അയച്ചിട്ടുണ്ട്. ദയവായി {places} പരിശോധിക്കൂ.',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'നിങ്ങളുടെ Dealer Kavach ബില്ലിന്റെ അവസാന തീയതി {en} ആയിരുന്നു.{en2}',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'പേയ്മെന്റ് ലഭിച്ചു, നന്ദി. നിങ്ങളുടെ Kavach Shuruaat പ്ലാൻ {day} വരെ സജീവമാണ്. ഇനി നിങ്ങളുടെ ആദ്യത്തെ ചോദ്യം ചോദിക്കൂ.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat ലേക്ക് സ്വാഗതം.\n\nപെട്രോൾ പമ്പ് തുടങ്ങുന്നതിനെക്കുറിച്ച് ഏത് ചോദ്യവും ഇവിടെ ചോദിക്കൂ: ഭൂമി, ദൂര നിയമങ്ങൾ, ലൈസൻസുകൾ, ഡീലർ തിരഞ്ഞെടുപ്പ്, നിർമ്മാണം, കമ്മീഷനിംഗ്. ഓയിൽ കമ്പനികളുടെയും സർക്കാരിന്റെയും ഔദ്യോഗിക റൂൾ ബുക്കുകളിൽ നിന്നാണ് ഉത്തരങ്ങൾ വരുന്നത്. ഇവ പൊതുവായ മാർഗനിർദേശം മാത്രമാണ്, അംഗീകാരം അല്ല: ഓയിൽ കമ്പനി, PESO, ഹൈവേ അതോറിറ്റി എന്നിവരാണ് തീരുമാനിക്കുന്നത്.\n\nഒരു പ്രത്യേക സെയിൽ നടക്കുന്നു: കുറച്ച് കാലത്തേക്ക് Kavach Shuruaat സൗജന്യമാണ്. നിങ്ങൾക്ക് അടയ്ക്കാൻ ഒന്നും ഇല്ല, ഇപ്പോൾ തന്നെ ചോദിച്ചു തുടങ്ങാം.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ഇത് നിങ്ങൾക്ക് എത്തി ഇല്ല എങ്കിൽ ആപ്പിൽ നിന്ന് വീണ്ടും ചോദിക്കാം.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat ലേക്ക് സ്വാഗതം.\n\nപെട്രോൾ പമ്പ് തുടങ്ങുന്നതിനെക്കുറിച്ച് ഏത് ചോദ്യവും ഇവിടെ ചോദിക്കൂ: ഭൂമി, ദൂര നിയമങ്ങൾ, ലൈസൻസുകൾ, ഡീലർ തിരഞ്ഞെടുപ്പ്, നിർമ്മാണം, കമ്മീഷനിംഗ്. ഓയിൽ കമ്പനികളുടെയും സർക്കാരിന്റെയും ഔദ്യോഗിക റൂൾ ബുക്കുകളിൽ നിന്നാണ് ഉത്തരങ്ങൾ വരുന്നത്. ഇവ പൊതുവായ മാർഗനിർദേശം മാത്രമാണ്, അംഗീകാരം അല്ല: ഓയിൽ കമ്പനി, PESO, ഹൈവേ അതോറിറ്റി എന്നിവരാണ് തീരുമാനിക്കുന്നത്.\n\nപ്ലാൻ മാസംതോറും ആണ്, ആദ്യ പേയ്മെന്റ് ചെയ്താൽ ഉടൻ അത് തുടങ്ങും. പേയ്മെന്റ് വിവരങ്ങൾ നിങ്ങളുടെ WhatsApp ലും SMS ലും അയച്ചിട്ടുണ്ട്.{en}',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'താഴെയുള്ള ബോക്സിൽ പുതിയ {en} പാസ്വേഡ് നൽകൂ — അത് ചാറ്റിൽ ഒരിക്കലും കാണിക്കുന്നത് ഇല്ല.',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} നിങ്ങളുടെ {en2} ലോഗിനും (IndianOil ന്റെ ബിസിനസ് ലോഗിൻ) പൂരിപ്പിക്കൂ — ഒരു ജോലിക്ക് ഞങ്ങൾക്ക് അത് വേണം.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിലെ ഒരു ജോലിക്ക് ഞങ്ങൾക്ക് നിങ്ങളുടെ {en} ലോഗിൻ (IndianOil ന്റെ ബിസിനസ് ലോഗിൻ) വേണം. താഴെയുള്ള ബോക്സിൽ പൂരിപ്പിക്കൂ — അത് ചാറ്റിൽ ഒരിക്കലും കാണിക്കുന്നത് ഇല്ല. പാസ്വേഡ് ഓർമ്മ ഇല്ലേ? "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ — രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്ക് ഒരു OTP വരും.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'നിങ്ങളുടെ പഴയ {en} പാസ്വേഡ് ഇനി പ്രവർത്തിക്കുന്നത് ഇല്ല — അത് മാറ്റിയിരിക്കാം. പുതിയത് താഴെയുള്ള ബോക്സിൽ നൽകൂ.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'നിങ്ങളുടെ സേവനങ്ങൾ നടത്താൻ ഞങ്ങൾക്ക് നിങ്ങളുടെ {en} ലോഗിൻ വേണം. താഴെയുള്ള ബോക്സിൽ പൂരിപ്പിക്കൂ — അത് ചാറ്റിൽ ഒരിക്കലും കാണിക്കുന്നത് ഇല്ല.',
  'Please add your {slash} login': 'ദയവായി നിങ്ങളുടെ {slash} ലോഗിൻ ചേർക്കൂ',
  'We need your {slash} login': 'ഞങ്ങൾക്ക് നിങ്ങളുടെ {slash} ലോഗിൻ വേണം',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'നിങ്ങളുടെ {name} ലോഗിൻ കിട്ടി, നന്ദി. ഞങ്ങൾ ചോദിച്ച ജോലിക്ക് ഞങ്ങൾ അത് ഉപയോഗിക്കും.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'നിങ്ങളുടെ {name} ലോഗിൻ കിട്ടി, നന്ദി. നിങ്ങളുടെ സേവനങ്ങളുടെ ജോലി ചെയ്യാൻ ഞങ്ങൾ അത് ഉപയോഗിക്കും.',
  'We got your {name} login': 'നിങ്ങളുടെ {name} ലോഗിൻ ഞങ്ങൾക്ക് കിട്ടി',
  'We entered your {name} login for you.': 'നിങ്ങളുടെ {name} ലോഗിൻ ഞങ്ങൾ നിങ്ങൾക്കായി നൽകി.',
  'We entered your {name} login': 'നിങ്ങളുടെ {name} ലോഗിൻ ഞങ്ങൾ നൽകി',
  'We tried your {name} login and it works.':
    'നിങ്ങളുടെ {name} ലോഗിൻ ഞങ്ങൾ പരീക്ഷിച്ചു, അത് പ്രവർത്തിക്കുന്നു.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'നിങ്ങളുടെ {name} ലോഗിൻ പ്രവർത്തിച്ചു ഇല്ല. ദയവായി ഐഡിയും പാസ്വേഡും പരിശോധിച്ച് വീണ്ടും നൽകൂ.',
  'Your {name} login works': 'നിങ്ങളുടെ {name} ലോഗിൻ പ്രവർത്തിക്കുന്നു',
  'Your {name} login did not work': 'നിങ്ങളുടെ {name} ലോഗിൻ പ്രവർത്തിച്ചു ഇല്ല',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്കോ ഇമെയിലിലേക്കോ പുതിയ {name} പാസ്വേഡ് അയച്ചിട്ടുണ്ട്. അത് എത്തുമ്പോൾ ലോഗിൻ ബോക്സിൽ നൽകൂ.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'ഞങ്ങൾ IndianOil നോട് പുതിയ {name} പാസ്വേഡ് ചോദിച്ചിട്ടുണ്ട്. അത് നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത മൊബൈലിലോ ഇമെയിലിലോ എത്തിയാൽ ലോഗിൻ ബോക്സിൽ നൽകൂ.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ആ {name} യൂസർ ഐഡി തിരിച്ചറിഞ്ഞു ഇല്ല. ലോഗിൻ ബോക്സിൽ ഐഡി (നിങ്ങളുടെ വെണ്ടർ SAP കോഡ്) പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'ഇപ്പോൾ നിങ്ങളുടെ {name} പാസ്വേഡ് റീസെറ്റ് ചെയ്യാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞു ഇല്ല. ദയവായി കുറച്ച് കഴിഞ്ഞ് ലോഗിൻ ബോക്സിൽ നിന്ന് വീണ്ടും ശ്രമിക്കൂ.',
  'A new {name} password was sent': 'പുതിയ {name} പാസ്വേഡ് അയച്ചു',
  'We asked IndianOil for a new {name} password':
    'ഞങ്ങൾ IndianOil നോട് പുതിയ {name} പാസ്വേഡ് ചോദിച്ചു',
  '{name} password was not reset': '{name} പാസ്വേഡ് റീസെറ്റ് ചെയ്തു ഇല്ല',
  'RO SUPPLY STATUS': 'RO സപ്ലൈ നില',
  'Can your outlet lift fuel': 'നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഇന്ധനം എടുക്കാൻ കഴിയുമോ',
  'PENDING WORK': 'പെൻഡിങ് ജോലികൾ',
  '1 item': '1 എണ്ണം',
  '{n} items': '{n} എണ്ണം',
  'Fuel lifting is stopped': 'ഇന്ധനം എടുക്കുന്നത് നിർത്തി',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'ഇപ്പോൾ നിങ്ങളുടെ പെട്രോൾ പമ്പിന് Indian Oil-ൽ നിന്ന് ഇന്ധനം എടുക്കാൻ കഴിയുന്നത് ഇല്ല. താഴെയുള്ള ജോലി തീരുന്നതുവരെ ഈ തടസ്സം തുടരും.',
  '{n1} pending': '{n1} പെൻഡിങ്',
  '{n1} NOT CLEAR': '{n1} ക്ലിയർ അല്ല',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'ഇവയിൽ ഏതെങ്കിലും ഒന്ന് നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ ഇന്ധനം വാങ്ങൽ നിർത്തിയേക്കാം. ഇന്ന് സപ്ലൈ നടക്കുന്നുണ്ട് — നടക്കുമ്പോൾ തന്നെ ഇവ തീർക്കൂ.',
  'ALL CLEAR': 'എല്ലാം ക്ലിയർ',
  'Nothing pending': 'പെൻഡിങ് ഒന്നും ഇല്ല',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'ഇപ്പോൾ നിങ്ങളുടെ സപ്ലൈ തടസ്സപ്പെടുത്തുന്ന ഒന്നും ഇല്ല, നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഇന്ധനം എടുക്കാം.',
  'STATUS UNCLEAR': 'നില വ്യക്തം അല്ല',
  'Status unclear': 'നില വ്യക്തം അല്ല',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'പോർട്ടലിന്റെ മറുപടി ഞങ്ങൾക്ക് വായിച്ചെടുക്കാൻ കഴിഞ്ഞത് ഇല്ല. ദയവായി പോർട്ടൽ നിങ്ങൾ തന്നെ പരിശോധിക്കൂ.',
  Unknown: 'അജ്ഞാതം',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'ഈ നിബന്ധനകളിൽ ഏതെങ്കിലും ഒന്ന് പാലിച്ചത് ഇല്ല എങ്കിൽ പോലും Indian Oil നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ ഇന്ധനം വാങ്ങൽ നിർത്താം.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    'പോർട്ടലിൽ നിന്ന് {n} നിബന്ധന(കൾ) വായിക്കാൻ കഴിഞ്ഞത് ഇല്ല — ദയവായി അവ നേരിട്ട് പരിശോധിക്കൂ.',
  'Already clear': 'നേരത്തേ തന്നെ ക്ലിയർ',
  'Read from the Indian Oil portal': 'Indian Oil പോർട്ടലിൽ നിന്ന് എടുത്തത്',
  'Supply status not stated on the portal': 'സപ്ലൈ നില പോർട്ടലിൽ പറഞ്ഞത് ഇല്ല',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഇപ്പോൾ ഇന്ധനം എടുക്കാൻ കഴിയുന്നത് ഇല്ല. സപ്ലൈ റിപ്പോർട്ടിൽ ജോലി ഇപ്പോഴും ബാക്കിയാണെന്ന് കാണിക്കുന്നു. ഇന്ധനം വീണ്ടും എടുക്കാൻ കഴിയാൻ ദയവായി അത് ചെയ്തു തീർക്കൂ.',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'നിങ്ങളുടെ സപ്ലൈയിൽ {n1} {n2} ഇപ്പോഴും ക്ലിയർ ആയത് ഇല്ല, അവയിൽ ഏതെങ്കിലും ഒന്ന് നിങ്ങളുടെ ഇന്ധനം നിർത്തിയേക്കാം. ദയവായി സപ്ലൈ റിപ്പോർട്ട് നോക്കൂ.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'നിങ്ങളുടെ സപ്ലൈ റിപ്പോർട്ട് തയ്യാറാണ്. ഇപ്പോൾ നിങ്ങളുടെ സപ്ലൈ തടഞ്ഞു വയ്ക്കുന്ന ഒന്നും ഇല്ല.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'പോർട്ടലിൽ നിന്ന് വ്യക്തമായ മറുപടി ഞങ്ങൾക്ക് കിട്ടിയത് ഇല്ല. ദയവായി സപ്ലൈ റിപ്പോർട്ട് നോക്കൂ, പോർട്ടലും നിങ്ങൾ തന്നെ പരിശോധിക്കൂ.',
  'Stopped: {byName} saved the new password in the box instead.':
    'നിർത്തി: പകരം {byName} പുതിയ പാസ്വേഡ് ബോക്സിൽ സേവ് ചെയ്തു.',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil നിങ്ങളുടെ SDMS പാസ്വേഡ് കാലഹരണപ്പെടുത്തി (ഏതാനും മാസം കൂടുമ്പോൾ അവർ പുതിയത് ചോദിക്കും). നിങ്ങൾ ഇതിനകം പുതിയത് സെറ്റ് ചെയ്തെങ്കിൽ താഴെ നൽകൂ. അങ്ങനെ ഇല്ല എങ്കിൽ "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ — SDMS ൽ രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്ക് ഒരു OTP വരും; OTP യും നിങ്ങളുടെ പുതിയ പാസ്വേഡും ഇവിടെ ടൈപ്പ് ചെയ്യൂ, ബാക്കി ഞങ്ങൾ ചെയ്യാം.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'നിങ്ങളുടെ പുതിയ IRAS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു. IndianOil ന്റെ വെബ്സൈറ്റ് മാറ്റം വ്യക്തമായി സ്ഥിരീകരിച്ചു ഇല്ല — അടുത്ത തവണ നിങ്ങളുടെ റിപ്പോർട്ടുകൾ ഓടുമ്പോൾ അത് പരിശോധിക്കും, അത് പ്രവർത്തിക്കുന്നു ഇല്ല എങ്കിൽ "പാസ്വേഡ് മറന്നോ?" വീണ്ടും അമർത്തൂ.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'നിങ്ങളുടെ പുതിയ Old SDMS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു. IndianOil ന്റെ വെബ്സൈറ്റ് മാറ്റം വ്യക്തമായി സ്ഥിരീകരിച്ചു ഇല്ല — അത് പ്രവർത്തിക്കുന്നു ഇല്ല എങ്കിൽ "പാസ്വേഡ് മറന്നോ?" വീണ്ടും അമർത്തൂ.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'നിങ്ങളുടെ പുതിയ SDMS പാസ്വേഡ് ഞങ്ങൾ സേവ് ചെയ്തു. IndianOil ന്റെ വെബ്സൈറ്റ് മാറ്റം സ്ഥിരീകരിച്ചു ഇല്ല, അതിനാൽ അടുത്ത തവണ നിങ്ങളുടെ സർവീസുകൾ ഓടുമ്പോൾ അത് പരിശോധിക്കും.',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil ന്റെ വെബ്സൈറ്റ് റീസെറ്റിനായി ആ യൂസർ ഐഡി സ്വീകരിച്ചു ഇല്ല. ബോക്സിൽ നിങ്ങളുടെ IRAS യൂസർ ഐഡി ടൈപ്പ് ചെയ്ത് വീണ്ടും "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil ന്റെ വെബ്സൈറ്റ് റീസെറ്റിനായി ആ യൂസർ ഐഡി സ്വീകരിച്ചു ഇല്ല. ബോക്സിൽ നിങ്ങളുടെ Old SDMS യൂസർ ഐഡി ടൈപ്പ് ചെയ്ത് വീണ്ടും "പാസ്വേഡ് മറന്നോ?" അമർത്തൂ.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil ന്റെ വെബ്സൈറ്റ് റീസെറ്റിനായി ഈ പെട്രോൾ പമ്പിന്റെ SAP കോഡ് സ്വീകരിച്ചു ഇല്ല. ഞങ്ങളെ അറിയിച്ചിട്ടുണ്ട്, ഞങ്ങൾ അത് ശരിയാക്കും.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil ന്റെ വെബ്സൈറ്റ് ഇപ്പോൾ ശരിയായി പ്രതികരിച്ചു ഇല്ല. ദയവായി കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് "പാസ്വേഡ് മറന്നോ?" വീണ്ടും അമർത്തൂ.',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'ഓർമ്മപ്പെടുത്തൽ — നിങ്ങളുടെ അവസാന ഇൻസ്പെക്ഷൻ റിപ്പോർട്ട് ഞങ്ങൾക്ക് ഇതുവരെ ലഭിച്ചിട്ട് ഇല്ല. അത് ഇല്ലാതെ നിങ്ങളുടെ സ്റ്റോക്ക് വ്യത്യാസ ഷീറ്റ് ഉണ്ടാക്കാൻ സാധ്യം അല്ല, നിങ്ങളുടെ സേവനങ്ങൾ തുടങ്ങുന്നത് അതിന് ശേഷം മാത്രമാണ്.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'നിങ്ങളുടെ സ്റ്റോക്ക് വ്യത്യാസ ഷീറ്റ് ഉണ്ടാക്കാൻ ഞങ്ങൾക്ക് നിങ്ങളുടെ അവസാന ഇൻസ്പെക്ഷൻ റിപ്പോർട്ട് വേണം — പമ്പിന്റെ അവസാന ഇൻസ്പെക്ഷന് ശേഷം HPCL ഉദ്യോഗസ്ഥൻ നിങ്ങൾക്ക് തന്ന പേപ്പർ.\n{en}\n{en2}\nറിപ്പോർട്ട് വന്നതിന് ശേഷം മാത്രമേ നിങ്ങളുടെ സേവനങ്ങൾ തുടങ്ങൂ.',
  'IRAS reading': 'IRAS റീഡിങ്',
  Outlet: 'പെട്രോൾ പമ്പ്',
  'Tank {n}': 'ടാങ്ക് {n}',
  "This tank's gauge is not sending readings to IRAS":
    'ഈ ടാങ്കിന്റെ ഗേജ് IRAS-ലേക്ക് റീഡിങ് അയയ്ക്കുന്നത് ഇല്ല',
  '{f} total ({n} tanks)': 'ആകെ {f} ({n} ടാങ്കുകൾ)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ടാങ്ക്{n2} റീഡിങ് തന്നത് ഇല്ല, കണക്കിൽ {n3} എടുത്തത് ഇല്ല',
  'Read at {t}': '{t}-ന് എടുത്തത്',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'ശ്രദ്ധിക്കൂ: IRAS-ന്റെ അവസാന റീഡിങ് {w}-ലേതാണ്. അതിനുശേഷം പമ്പിന്റെ ഓട്ടോമേഷനിൽ നിന്ന് ഇതിലും പുതിയ റീഡിങ് ഒന്നും വന്നത് ഇല്ല, അതിനാൽ ഇപ്പോഴത്തെ സ്റ്റോക്ക് വ്യത്യാസപ്പെട്ടേക്കാം.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'സ്റ്റോക്ക് = ടാങ്കിലെ ഇന്ധനം, അടിയിലെ വെള്ളം ഒഴികെ. IRAS ഓരോ 30 മിനിറ്റിലും ടാങ്കുകൾ റീഡ് ചെയ്യുന്നു.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS പോർട്ടലിൽ നിന്ന് · നിങ്ങൾ ചോദിച്ചതനുസരിച്ച് MDG എടുത്തത്',
  'Tanker paper expired': 'ടാങ്കർ രേഖ കാലഹരണപ്പെട്ടു',
  'Tanker papers running out': 'ടാങ്കർ രേഖകൾ തീരാറായി',
  '…and {hidden} more.': '…ഇനിയും {hidden} എണ്ണം കൂടി.',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'ദയവായി ഇത് ഉടൻ പുതുക്കൂ. പുതിയ തീയതി IndianOil Partners ൽ വന്നാൽ അടുത്ത ദിവസം ഞങ്ങൾ അത് കാണും.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'ദയവായി സമയത്ത് പുതുക്കൂ. പുതിയ തീയതി IndianOil Partners ൽ വന്നാൽ അടുത്ത ദിവസം ഞങ്ങൾ അത് കാണും.',
  'Your {names} login is not working': 'നിങ്ങളുടെ {names} ലോഗിൻ പ്രവർത്തിക്കുന്നു ഇല്ല',
  'Enter your {names} login': 'നിങ്ങളുടെ {names} ലോഗിൻ നൽകൂ',
  'Tanker receipt acknowledged': 'ടാങ്കർ ലഭിച്ചതിന്റെ അക്നോളജ്മെന്റ് ചെയ്തു',
  'On the IndianOil portal, on your behalf': 'IndianOil പോർട്ടലിൽ, നിങ്ങൾക്ക് വേണ്ടി',
  'Vehicle condition entered': 'വാഹനത്തിന്റെ അവസ്ഥ ചേർത്തു',
  Acknowledged: 'അക്നോളജ്മെന്റ് ചെയ്തു',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'ശ്രദ്ധിക്കൂ: പോർട്ടലിൽ കുറവ് കാണിക്കുന്നു. ഇതിനെക്കുറിച്ച് നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG ടീം ഈ അക്നോളജ്മെന്റ് നിങ്ങൾക്ക് വേണ്ടി ചേർത്തു.',
  'As confirmed by the IndianOil portal': 'IndianOil പോർട്ടൽ സ്ഥിരീകരിച്ചതനുസരിച്ച്',
  'See the shortage details on the portal': 'കുറവിന്റെ വിവരങ്ങൾ പോർട്ടലിൽ കാണൂ',
  'Short: {l} L': 'കുറവ്: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: ആകെ കുറവ് {t} L · ക്ലെയിം കുറവ് {c} L',
  '• Invoice {named}: acknowledged': '• ഇൻവോയ്സ് {named}: അക്നോളജ് ചെയ്തു',
  'TANKER DENSITY': 'ടാങ്കർ സാന്ദ്രത',
  'TANKER NUMBER': 'ടാങ്കർ നമ്പർ',
  INVOICE: 'ഇൻവോയ്സ്',
  DENSITY: 'സാന്ദ്രത',
  'Write this density in your register.': 'ഈ സാന്ദ്രത നിങ്ങളുടെ രജിസ്റ്ററിൽ എഴുതൂ.',
  'From the IndianOil invoice': 'IndianOil ഇൻവോയ്സിൽ നിന്ന്',
  'We have the density for tanker {truck}.': 'ടാങ്കർ {truck}-ന്റെ സാന്ദ്രത ഞങ്ങളുടെ കയ്യിൽ ഉണ്ട്.',
  'We have the density for the new tanker.': 'പുതിയ ടാങ്കറിന്റെ സാന്ദ്രത ഞങ്ങളുടെ കയ്യിൽ ഉണ്ട്.',
  'WATER INGRESS TESTING': 'വാട്ടർ ഇൻഗ്രസ് ടെസ്റ്റിങ്',
  'Daily check for water in the tanks': 'ടാങ്കുകളിൽ വെള്ളം ഉണ്ടോ എന്ന് ദിവസേനയുള്ള പരിശോധന',
  COMPLIANCE: 'കംപ്ലയൻസ്',
  '{r} of {t} windows recorded': '{t} സ്ലോട്ടിൽ {r} രേഖപ്പെടുത്തി',
  'FOR THE DAY': 'ഇന്നത്തേക്ക്',
  'Nothing missed so far': 'ഇതുവരെ ഒന്നും വിട്ടുപോയത് ഇല്ല',
  'Nothing missed': 'ഒന്നും വിട്ടുപോയത് ഇല്ല',
  'WINDOWS RECORDED': 'രേഖപ്പെടുത്തിയ സ്ലോട്ടുകൾ',
  MISSED: 'വിട്ടുപോയത്',
  'OPERATING HOURS': 'പ്രവർത്തന സമയം',
  'LAST CHECKED': 'അവസാനം പരിശോധിച്ചത്',
  'Not stated': 'പറഞ്ഞത് ഇല്ല',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} അടഞ്ഞു, രേഖപ്പെടുത്തിയത് ഇല്ല: {labels}. ഒരു സ്ലോട്ട് അതിന്റെ സമയത്തിനുള്ളിൽ മാത്രമേ പൂരിപ്പിക്കാൻ കഴിയൂ, അതിനാൽ ഇവ ഇനി തിരിച്ചെടുക്കാൻ കഴിയുന്നത് ഇല്ല.',
  'Every window that has closed was recorded.': 'അടഞ്ഞ എല്ലാ സ്ലോട്ടുകളും രേഖപ്പെടുത്തിയിട്ടുണ്ട്.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'ഈ ദിവസം ഇപ്പോഴും തുടരുകയാണ് — {enWindows} ഇനിയും അടയാനുണ്ട്, അതിനാൽ മുകളിലെ കണക്ക് അന്തിമം അല്ല.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'അവസാന ശ്രമം പൂർത്തിയായത് ഇല്ല ({reason}), അതിനാൽ താഴെയുള്ള പട്ടിക അവസാനം വിജയിച്ച റീഡിങ്ങിന്റെ സമയത്തേതാണ്.',
  'TIME SLOT': 'സമയ സ്ലോട്ട്',
  STATUS: 'നില',
  'WATER INGRESS': 'വാട്ടർ ഇൻഗ്രസ്',
  'UPDATED ON': 'പുതുക്കിയത്',
  Recorded: 'രേഖപ്പെടുത്തി',
  'Still open': 'ഇപ്പോഴും തുറന്നിരിക്കുന്നു',
  'None found': 'ഒന്നും കണ്ടെത്തിയത് ഇല്ല',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en}-ലെ വാട്ടർ ചെക്ക് റിപ്പോർട്ട് തയ്യാറാണ്. {totalSlots} വിൻഡോയിൽ {recordedSlots} എണ്ണം രേഖപ്പെടുത്തി, ബാക്കി വിട്ടുപോയി. ഏതൊക്കെയെന്ന് കാണാൻ റിപ്പോർട്ട് തുറക്കൂ.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en}-ലെ വാട്ടർ ചെക്ക് റിപ്പോർട്ട് തയ്യാറാണ്. ഇതുവരെ {totalSlots} വിൻഡോയിൽ {recordedSlots} എണ്ണം രേഖപ്പെടുത്തി.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en}-ലെ വാട്ടർ ചെക്ക് റിപ്പോർട്ട് തയ്യാറാണ്. {totalSlots} വിൻഡോയിൽ {recordedSlots} എണ്ണം രേഖപ്പെടുത്തി.',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    '{n1} മണിക്കൂർ കഴിഞ്ഞ് ({START_IN_MINUTES} മിനിറ്റിൽ തുടങ്ങും)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'ആധാർ നമ്പറിൽ 12 അക്കങ്ങൾ ഉണ്ട്. ദയവായി മുഴുവൻ നമ്പറും വീണ്ടും ടൈപ്പ് ചെയ്യൂ.',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 അക്ക മൊബൈൽ നമ്പർ ടൈപ്പ് ചെയ്യൂ, ഉദാ. 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'ജനനത്തീയതി 15/08/1990 പോലെ ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ മുകളിൽ നിന്ന് തിരഞ്ഞെടുക്കൂ.',
  'Type the full e-mail, e.g. name@gmail.com.':
    'പൂർണ്ണമായ ഇ-മെയിൽ ടൈപ്പ് ചെയ്യൂ, ഉദാ. name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'ജോലി നടക്കുമ്പോൾ ഹാജരുള്ള ആൾക്ക് 18 വയസ്സോ അതിൽ കൂടുതലോ ആകണം. ദയവായി ശരിയായ ജനനത്തീയതി ടൈപ്പ് ചെയ്യൂ.',
  'That photo did not work ({n1}). Please send it again.':
    'ആ ഫോട്ടോ ശരിയായി വന്നു ഇല്ല ({n1}). ദയവായി വീണ്ടും അയയ്ക്കൂ.',
  'Work permit': 'വർക്ക് പെർമിറ്റ്',
  'Check the permit details': 'പെർമിറ്റ് വിവരങ്ങൾ പരിശോധിക്കൂ',
  'Permit {number} issued': 'പെർമിറ്റ് {number} നൽകി',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'എൻജിനീയറുടെ കമ്പനിയുടെ വെണ്ടർ കോഡ് അയയ്ക്കൂ (10 അക്ക നമ്പർ — അത് എൻജിനീയറുടെ കയ്യിൽ ഉണ്ട്).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'ആ കോഡുള്ള ഒരു കമ്പനിയും SDMS ൽ ഇല്ല. എൻജിനീയറോട് വീണ്ടും ചോദിച്ച് അത് അയയ്ക്കൂ.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'എൻജിനീയർ എന്ത് ജോലി ചെയ്യും? നിങ്ങളുടെ സ്വന്തം വാക്കുകളിൽ — ഉദാ. "ഡിസ്പെൻസർ 2 നന്നാക്കുക".',
  'Which of these is the work?': 'ഇവയിൽ ഏതാണ് ജോലി?',
  'Which complaint is this work for?': 'ഈ ജോലി ഏത് പരാതിക്ക് വേണ്ടിയാണ്?',
  'Which engineer has come?': 'ഏത് എൻജിനീയറാണ് വന്നത്?',
  'Who from the pump will be present during the work?':
    'ജോലി സമയത്ത് പെട്രോൾ പമ്പിൽ നിന്ന് ആരാണ് ഉണ്ടാവുക?',
  'Is there a work order number? Type it, or tap "None".':
    'വർക്ക് ഓർഡർ നമ്പർ ഉണ്ടോ? അത് ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ "ഒന്നും ഇല്ല" അമർത്തൂ.',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'എൻജിനീയറുടെ ഓതറൈസേഷൻ ലെറ്റർ ഞങ്ങൾ ഉണ്ടാക്കി സമർപ്പിക്കാം — നിങ്ങൾക്ക് ഒന്നും ഒപ്പിടേണ്ട ആവശ്യം ഇല്ല. ഏത് ലെറ്റർഹെഡിൽ ആയിരിക്കണം? (ഒരു തവണ മാത്രം തിരഞ്ഞെടുത്താൽ മതി)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'നിങ്ങളുടെ ലെറ്റർഹെഡിന്റെ ഒരു ഒഴിഞ്ഞ ഷീറ്റിന്റെ (പേജ് മുഴുവൻ) നേരെയുള്ള, വ്യക്തമായ ഫോട്ടോ അയയ്ക്കൂ.',
  'Type the full name of the person who will be present.':
    'പങ്കെടുക്കുന്ന ആളുടെ മുഴുവൻ പേര് ടൈപ്പ് ചെയ്യൂ.',
  'Their mobile number?': 'അവരുടെ മൊബൈൽ നമ്പർ?',
  'Their date of birth?': 'അവരുടെ ജനനത്തീയതി?',
  'Male or female?': 'പുരുഷനോ സ്ത്രീയോ?',
  'Their e-mail?': 'അവരുടെ ഇമെയിൽ?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'അവരുടെ ആധാർ നമ്പർ (12 അക്കം). SDMS ൽ അവരെ ചേർക്കാൻ മാത്രമേ ഇത് ഉപയോഗിക്കൂ.',
  "Is the engineer's work finished?": 'എൻജിനീയറുടെ ജോലി കഴിഞ്ഞോ?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'ലെറ്റർഹെഡിന്റെ ഒരു ഫോട്ടോ ഒരിക്കൽ അയയ്ക്കൂ, എല്ലാ കത്തുകളും അതിൽ ഉണ്ടാക്കും.',
  "{name}'s SDMS validity ended on {till}.": '{name} ന്റെ SDMS കാലാവധി {till} ന് അവസാനിച്ചു.',
  'Show more names': 'കൂടുതൽ പേരുകൾ കാണിക്കൂ',
  "Something else — I'll type it": 'മറ്റെന്തോ — ഞാൻ ടൈപ്പ് ചെയ്യാം',
  'Not for a complaint': 'ഒരു പരാതിക്ക് വേണ്ടി അല്ല',
  '{name} — extend by 1 year': '{name} — 1 വർഷം നീട്ടുക',
  'Someone else will be there': 'മറ്റൊരാൾ ഉണ്ടാകും',
  Male: 'പുരുഷൻ',
  Female: 'സ്ത്രീ',
  "MDG's letterhead (with the pump's name and code)":
    'MDG യുടെ ലെറ്റർഹെഡ് (പെട്രോൾ പമ്പിന്റെ പേരും കോഡും ഉള്ളത്)',
  "I'll send a photo of a blank letterhead sheet":
    'ഒഴിഞ്ഞ ലെറ്റർഹെഡ് ഷീറ്റിന്റെ ഫോട്ടോ ഞാൻ അയയ്ക്കാം',
  'Yes, work is done': 'അതെ, ജോലി കഴിഞ്ഞു',
  'Needs more time': 'കൂടുതൽ സമയം വേണം',
  Company: 'കമ്പനി',
  Engineer: 'എൻജിനീയർ',
  Work: 'ജോലി',
  'From the pump': 'പെട്രോൾ പമ്പിൽ നിന്ന്',
  'Work order': 'വർക്ക് ഓർഡർ',
  'A few things are needed for the permit.': 'പെർമിറ്റിന് ചില കാര്യങ്ങൾ വേണം.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS ൽ കമ്പനിയെയും അതിന്റെ എൻജിനീയർമാരെയും നോക്കുകയാണ് — ഒന്നോ രണ്ടോ മിനിറ്റ്.',
  'If all is right, tap "Issue permit".': 'എല്ലാം ശരിയാണെങ്കിൽ "പെർമിറ്റ് നൽകൂ" അമർത്തൂ.',
  'Issuing the permit on SDMS…': 'SDMS ൽ പെർമിറ്റ് നൽകുകയാണ്…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'പെർമിറ്റ് {n} നൽകി — {till} വരെ സാധുവാണ്. PDF താഴെ ഉണ്ട്, അത് എൻജിനീയറെ കാണിക്കൂ.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'ഇത് ഒരു ടെസ്റ്റ് ആയിരുന്നു: ഫോം പൂരിപ്പിച്ച് പരിശോധിച്ചു, പക്ഷേ SDMS ൽ സമർപ്പിച്ചു ഇല്ല.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'പെർമിറ്റ് നൽകാൻ കഴിഞ്ഞു ഇല്ല. ഞങ്ങൾ അന്വേഷിക്കുകയാണ്, നിങ്ങളെ അറിയിക്കും.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'പെർമിറ്റ് അയച്ചു, പക്ഷേ SDMS ന്റെ മറുപടി നഷ്ടപ്പെട്ടു. ടീം പരിശോധിക്കും — അത് രണ്ടു തവണ അയയ്ക്കുക ഇല്ല.',
  'Closing the permit on SDMS…': 'SDMS ൽ പെർമിറ്റ് ക്ലോസ് ചെയ്യുകയാണ്…',
  'Permit {n} is closed.': 'പെർമിറ്റ് {n} ക്ലോസ് ചെയ്തു.',
  'Okay, no permit was issued.': 'ശരി, പെർമിറ്റ് ഒന്നും നൽകി ഇല്ല.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'നിങ്ങളുടെ അതെ എന്ന മറുപടിക്ക് ശേഷം 30 മിനിറ്റിനുള്ളിൽ പെർമിറ്റ് നൽകാൻ കഴിഞ്ഞു ഇല്ല. ഇനിയും വേണമെങ്കിൽ വീണ്ടും ചോദിക്കൂ.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'പെർമിറ്റ് {n} ന്റെ സമയം കഴിഞ്ഞു. ജോലി കഴിഞ്ഞാൽ ഞങ്ങളോട് പറയൂ, ഞങ്ങൾ അത് ക്ലോസ് ചെയ്യാം.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS ൽ പെർമിറ്റ് ക്ലോസ് ചെയ്യാൻ കഴിഞ്ഞു ഇല്ല. ഞങ്ങൾ അന്വേഷിക്കുകയാണ് — നിങ്ങൾക്ക് "അതെ, ജോലി കഴിഞ്ഞു" വീണ്ടും അമർത്താം.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS കമ്പനിയുടെ വിവരങ്ങൾ തന്നു ഇല്ല. ഞങ്ങൾ അന്വേഷിക്കുകയാണ് — അത്യാവശ്യമാണെങ്കിൽ SDMS ൽ നിങ്ങൾ തന്നെ പെർമിറ്റ് നൽകൂ.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'ഈ കമ്പനിയുടെ ഒരു എൻജിനീയറും ഇപ്പോൾ SDMS ൽ സാധുവായി ഇല്ല. കമ്പനി അവരുടെ എൻജിനീയറെ SDMS ൽ ചേർക്കണം — ഞങ്ങളെയും അറിയിച്ചിട്ടുണ്ട്.',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'നിങ്ങളുടെ ഓരോ സേവനത്തിനും ഒരു ചെറിയ വീഡിയോയും, ഈ ചാറ്റിൽ ചോദിക്കാൻ ഉപയോഗിക്കാവുന്ന വാചകങ്ങളും ഇതാ. ഒന്ന് കണ്ടാൽ ✓ കിട്ടും.',
  'Your videos': 'നിങ്ങളുടെ വീഡിയോകൾ',
  point: 'പോയിന്റ്',
  diesel: 'ഡീസൽ',
  petrol: 'പെട്രോൾ',
  "Filed by MDG's team on IndianOil's portal for you.":
    'MDG ടീം നിങ്ങൾക്കായി IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തു.',
  'Photo is not shown here': 'ഫോട്ടോ ഇവിടെ കാണിക്കുന്നത് ഇല്ല',
  'Photo did not open': 'ഫോട്ടോ തുറന്നത് ഇല്ല',
  'Open full screen': 'ഫുൾ സ്ക്രീനിൽ തുറക്കൂ',
  Copy: 'പകർത്തുക',
  Copied: 'പകർത്തി',
  'Press and hold to copy': 'പകർത്താൻ അമർത്തിപ്പിടിക്കൂ',
  New: 'പുതിയത്',
  Notice: 'അറിയിപ്പ്',
  Important: 'പ്രധാനം',
  'From MDG': 'MDG-യിൽ നിന്ന്',
  'This one is important. Please read it all.': 'ഇത് പ്രധാനമാണ്. ദയവായി മുഴുവൻ വായിക്കൂ.',
  'opens in the browser': 'ബ്രൗസറിൽ തുറക്കും',
  'Watch the video': 'വീഡിയോ കാണൂ',
  'Play the video: {title}': 'വീഡിയോ പ്ലേ ചെയ്യൂ: {title}',
  'For outlets with {name}': '{name} ഉള്ള പെട്രോൾ പമ്പുകൾക്ക്',
  'Sent {when}': '{when} അയച്ചു',
  'MDG has something important. Please read it.':
    'MDG-ക്ക് ഒരു പ്രധാന കാര്യം പറയാനുണ്ട്. ദയവായി വായിക്കൂ.',
  'A letter from MDG': 'MDG-യിൽ നിന്നുള്ള ഒരു കത്ത്',
  'Not in this claim': 'ഈ ക്ലെയിമിൽ ഇല്ല',
  Dispensers: 'ഡിസ്പെൻസറുകൾ',
  'No reference shown by the portal.': 'പോർട്ടലിൽ റഫറൻസ് ഒന്നും കാണിക്കുന്നത് ഇല്ല.',
  Year: 'വർഷം',
  'We filed your calibration subsidy claim for {fy}.':
    '{fy}-ലെ നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിം ഞങ്ങൾ ഫയൽ ചെയ്തു.',
  'In this claim': 'ഈ ക്ലെയിമിൽ',
  'IndianOil reference ': 'IndianOil റഫറൻസ് നമ്പർ',
  'Filed {fmtDay}': 'ഫയൽ ചെയ്തത് {fmtDay}',
  'Deposit by {day}': '{day}-നകം നിക്ഷേപിക്കൂ',
  'Amount to deposit': 'നിക്ഷേപിക്കേണ്ട തുക',
  'Deposit today': 'ഇന്ന് നിക്ഷേപിക്കൂ',
  Overdue: 'കാലാവധി കഴിഞ്ഞു',
  'Deadline passed': 'അവസാന തീയതി കഴിഞ്ഞു',
  'IndianOil holds your advance': 'IndianOil നിങ്ങളുടെ അഡ്വാൻസ് കൈവശം വച്ചിരിക്കുന്നു',
  'Nothing due': 'ബാക്കി തുക ഒന്നും ഇല്ല',
  'No dues': 'ബാക്കി തുക ഇല്ല',
  'Nothing is due on your IndianOil account.':
    'നിങ്ങളുടെ IndianOil അക്കൗണ്ടിൽ ബാക്കി തുക ഒന്നും ഇല്ല.',
  'Due soon': 'അവസാന തീയതി അടുത്തിരിക്കുന്നു',
  'To deposit': 'നിക്ഷേപിക്കാൻ',
  Advance: 'അഡ്വാൻസ്',
  Settled: 'തീർപ്പാക്കി',
  'Deadline was {day}': 'അവസാന തീയതി {day} ആയിരുന്നു',
  'Deadline was about {day}': 'അവസാന തീയതി ഏകദേശം {day} ആയിരുന്നു',
  '{d} overdue': '{d} കാലാവധി കഴിഞ്ഞു',
  'At least {d} overdue': 'കുറഞ്ഞത് {d} കാലാവധി കഴിഞ്ഞു',
  'Covers {n} missed deadlines': 'വിട്ടുപോയ {n} അവസാന തീയതികൾ ഉൾപ്പെടുന്നു',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'ഇതിൽ {n} ഏറ്റവും പഴയ ബാക്കി തുകയാണ്, ബാക്കിയും കാലാവധി കഴിഞ്ഞതാണ്.',
  'by about {day}': 'ഏകദേശം {day}-നകം',
  'last day today': 'ഇന്ന് അവസാന ദിവസം',
  'last day tomorrow': 'നാളെ അവസാന ദിവസം',
  '{d} left': '{d} ബാക്കി',
  'Position as of {day}, not today.': '{day}-ലെ നില, ഇന്നത്തേത് അല്ല.',
  'Credit is locked': 'ക്രെഡിറ്റ് ലോക്ക് ചെയ്തിരിക്കുന്നു',
  'Pay for each purchase before loading. Call your sales officer.':
    'ലോഡ് ചെയ്യുന്നതിന് മുൻപ് ഓരോ വാങ്ങലിനും പണം അടയ്ക്കൂ. നിങ്ങളുടെ സെയിൽസ് ഓഫീസറെ വിളിക്കൂ.',
  'The review date, {day}, passed {d} ago.': 'റിവ്യൂ തീയതി {day} കഴിഞ്ഞിട്ട് {d} ആയി.',
  Locked: 'ലോക്ക് ചെയ്തു',
  'This remaining amount cannot be used': 'ബാക്കിയുള്ള ഈ തുക ഉപയോഗിക്കാൻ കഴിയുക ഇല്ല',
  used: 'ഉപയോഗിച്ചത്',
  'Used {p} percent of the limit': 'പരിധിയുടെ {p} ശതമാനം ഉപയോഗിച്ചു',
  'Credit is locked, the limit cannot be used':
    'ക്രെഡിറ്റ് ലോക്ക് ചെയ്തിരിക്കുന്നു, പരിധി ഉപയോഗിക്കാൻ കഴിയുക ഇല്ല',
  'Used {n}': 'ഉപയോഗിച്ചത് {n}',
  'Left {n}': 'ബാക്കി {n}',
  'The limit is nearly full': 'പരിധി ഏകദേശം നിറഞ്ഞു',
  Limit: 'പരിധി',
  Used: 'ഉപയോഗിച്ചത്',
  Left: 'ബാക്കി',
  'Form of limit': 'പരിധിയുടെ രൂപം',
  'Open purchases': 'തുറന്നിരിക്കുന്ന വാങ്ങലുകൾ',
  'Bought {day}': '{day}-ന് വാങ്ങി',
  'deposit by {day}': '{day}-നകം നിക്ഷേപിക്കൂ',
  'Credit review on {day} ({d})': '{day}-ന് ക്രെഡിറ്റ് റിവ്യൂ ({d})',
  'Credit review is today': 'ക്രെഡിറ്റ് റിവ്യൂ ഇന്നാണ്',
  'More details: exact amounts': 'കൂടുതൽ വിവരങ്ങൾ: കൃത്യമായ തുകകൾ',
  'Figures are up to {when}.': 'കണക്കുകൾ {when} വരെയുള്ളതാണ്.',
  'Later purchases and payments are not in it.':
    'പിന്നീടുള്ള വാങ്ങലുകളും പേയ്മെന്റുകളും ഇതിൽ ഇല്ല.',
  'Deposit it with IndianOil now.': 'ഇത് ഇപ്പോൾ IndianOil ൽ നിക്ഷേപിക്കൂ.',
  ' Credit is also locked.': ' ക്രെഡിറ്റും ലോക്ക് ചെയ്തിരിക്കുന്നു.',
  'The deposit deadline passed': 'നിക്ഷേപിക്കേണ്ട അവസാന തീയതി കഴിഞ്ഞു',
  '{n} to deposit by {day}': '{day}-നകം നിക്ഷേപിക്കേണ്ടത് {n}',
  '{n} to deposit': 'നിക്ഷേപിക്കേണ്ടത് {n}',
  '{n} to deposit today': 'ഇന്ന് നിക്ഷേപിക്കേണ്ടത് {n}',
  '{n} overdue': '{n} കാലാവധി കഴിഞ്ഞു',
  '{n}: deadline passed': '{n}: അവസാന തീയതി കഴിഞ്ഞു',
  'IndianOil holds {n} for you': 'നിങ്ങൾക്കായി IndianOil {n} കൈവശം വച്ചിരിക്കുന്നു',
  'IndianOil holds it for you': 'നിങ്ങൾക്കായി IndianOil ഇത് കൈവശം വച്ചിരിക്കുന്നു',
  'Limit left {n}': 'പരിധി ബാക്കി {n}',
  'Credit locked': 'ക്രെഡിറ്റ് ലോക്ക് ചെയ്തു',
  'As of {day}': '{day} പ്രകാരം',
  'Position as of {when}': '{when} പ്രകാരമുള്ള നില',
  'From the IndianOil portal, via MDG.': 'IndianOil പോർട്ടലിൽ നിന്ന്, MDG വഴി.',
  FILED: 'ഫയൽ ചെയ്തു',
  'ON PORTAL': 'പോർട്ടലിൽ',
  'Already there': 'നേരത്തേ തന്നെ ഉണ്ട്',
  'Safety declaration': 'സുരക്ഷാ ഡിക്ലറേഷൻ',
  'Washroom declaration': 'വാഷ്റൂം ഡിക്ലറേഷൻ',
  'Last 14 days': 'കഴിഞ്ഞ 14 ദിവസം',
  Filed: 'ഫയൽ ചെയ്തു',
  'No filing': 'ഫയൽ ചെയ്തത് ഇല്ല',
  'This report': 'ഈ റിപ്പോർട്ട്',
  'Outside photo': 'പുറത്തെ ഫോട്ടോ',
  'Inside photo': 'അകത്തെ ഫോട്ടോ',
  'Same photos as last time': 'കഴിഞ്ഞ തവണത്തെ അതേ ഫോട്ടോകൾ',
  'The photos for this one are not kept here.': 'ഇതിന്റെ ഫോട്ടോകൾ ഇവിടെ സൂക്ഷിച്ചത് ഇല്ല.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'ഇത് നേരത്തേ തന്നെ IndianOil പോർട്ടലിൽ ഉണ്ടായിരുന്നു. MDG ഇത് ഫയൽ ചെയ്തത് ഇല്ല.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d}-ലെ സുരക്ഷാ ഡിക്ലറേഷൻ IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തിട്ടുണ്ട്.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d}-ലെ വാഷ്റൂം ഡിക്ലറേഷൻ IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തിട്ടുണ്ട്.',
  'It was for {forDay}. It went in on {filed}.':
    'ഇത് {forDay}-ലേതായിരുന്നു. ഇത് {filed}-ന് സമർപ്പിച്ചു.',
  'Filed every day.': 'എല്ലാ ദിവസവും ഫയൽ ചെയ്തു.',
  'Filed every {days} days.': 'ഓരോ {days} ദിവസം കൂടുമ്പോഴും ഫയൽ ചെയ്തു.',
  'Filed {filed}. Next {next}.': 'ഫയൽ ചെയ്തത് {filed}. അടുത്തത് {next}.',
  'Filed {filed}.': 'ഫയൽ ചെയ്തത് {filed}.',
  'Already on the portal, {fmtDay}': 'പോർട്ടലിൽ നേരത്തേ തന്നെ ഉണ്ട്, {fmtDay}',
  'Filed, {fmtDay}': 'ഫയൽ ചെയ്തു, {fmtDay}',
  '{streak} days in a row': 'തുടർച്ചയായി {streak} ദിവസം',
  'Before this: {fmtDay}': 'ഇതിനു മുൻപ്: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} പോർട്ടലിൽ നേരത്തേ തന്നെ ഉണ്ടായിരുന്നു, {d}',
  '{n} filed, {d}': '{n} ഫയൽ ചെയ്തു, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'MDG ടീം IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്തു.',
  Sold: 'വിറ്റത്',
  'Stock this morning': 'ഇന്ന് രാവിലത്തെ സ്റ്റോക്ക്',
  Received: 'ലഭിച്ചത്',
  'Not worked out yet': 'ഇതുവരെ കണക്കാക്കിയത് ഇല്ല',
  'Not enough weeks to compare yet': 'ഇതുവരെ താരതമ്യം ചെയ്യാൻ വേണ്ടത്ര ആഴ്ചകൾ ഇല്ല',
  'from the portal record': 'പോർട്ടൽ രേഖയിൽ നിന്ന്',
  'entered by hand': 'കൈകൊണ്ട് നൽകിയത്',
  'worked out from the tank dip': 'ടാങ്ക് ഡിപ്പിൽ നിന്ന് കണക്കാക്കിയത്',
  'by hand': 'കൈകൊണ്ട്',
  'from dip': 'ഡിപ്പിൽ നിന്ന്',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ഇത് തിരുത്തിയ പകർപ്പാണ്. മുൻപത്തെ പകർപ്പിന് പകരം ഇത് ഉപയോഗിക്കൂ.',
  'Jump to a fuel': 'ഒരു ഇന്ധനത്തിലേക്ക് പോകൂ',
  'Scroll sideways to see all columns': 'എല്ലാ കോളങ്ങളും കാണാൻ വശത്തേക്ക് സ്ക്രോൾ ചെയ്യൂ',
  Date: 'തീയതി',
  Dip: 'ഡിപ്പ്',
  Water: 'വെള്ളം',
  'Opening stock': 'ഓപ്പണിങ് സ്റ്റോക്ക്',
  'Total stock': 'ആകെ സ്റ്റോക്ക്',
  Testing: 'ടെസ്റ്റിങ്',
  Sales: 'വിൽപ്പന',
  'This month': 'ഈ മാസം',
  Remarks: 'കുറിപ്പുകൾ',
  'Report day': 'റിപ്പോർട്ട് ദിവസം',
  'Open day': 'തുറന്നിരിക്കുന്ന ദിവസം',
  'New month': 'പുതിയ മാസം',
  'Sales for the open day are worked out on the next reading.':
    'തുറന്നിരിക്കുന്ന ദിവസത്തെ വിൽപ്പന അടുത്ത റീഡിങ്ങിൽ കണക്കാക്കും.',
  'More details': 'കൂടുതൽ വിവരങ്ങൾ',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'ലഭിച്ചത്: "കൈകൊണ്ട്" എന്നാൽ ആരോ ടൈപ്പ് ചെയ്തു എന്നാണ്. "ഡിപ്പിൽ നിന്ന്" എന്നാൽ ടാങ്ക് ഡിപ്പിൽ നിന്ന് ഞങ്ങൾ കണക്കാക്കി എന്നാണ്. മറ്റെല്ലാം പോർട്ടൽ രേഖയിൽ നിന്നുള്ളതാണ്.',
  'T4 means tank 4.': 'T4 എന്നാൽ ടാങ്ക് 4 എന്നാണ്.',
  'Remarks are shown as they were typed.': 'കുറിപ്പുകൾ ടൈപ്പ് ചെയ്തത് പോലെ തന്നെ കാണിക്കുന്നു.',
  'Retired nozzles (meter stopped)': 'ഉപയോഗം നിർത്തിയ നോസിലുകൾ (മീറ്റർ നിലച്ചു)',
  'as of': 'പ്രകാരം',
  'Water dip': 'വാട്ടർ ഡിപ്പ്',
  Stock: 'സ്റ്റോക്ക്',
  Receipt: 'രസീത്',
  'Opening meter reading': 'ഓപ്പണിങ് മീറ്റർ റീഡിങ്',
  'Cumulative sales': 'ഇതുവരെയുള്ള ആകെ വിൽപ്പന',
  Today: 'ഇന്ന്',
  'XP95 petrol': 'XP95 പെട്രോൾ',
  'XG diesel': 'XG ഡീസൽ',
  Short: 'കുറവ്',
  Over: 'കൂടുതൽ',
  'Within limit': 'പരിധിക്കുള്ളിൽ',
  'Not counted yet': 'ഇതുവരെ എണ്ണിയത് ഇല്ല',
  'Counting starts after the inspection': 'ഇൻസ്പെക്ഷന് ശേഷം എണ്ണിത്തുടങ്ങും',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'ഈ ദിവസം ആദ്യ ഇൻസ്പെക്ഷന് മുൻപാണ്, അതിനാൽ വിലയിരുത്താൻ സ്റ്റോക്ക് വേരിയേഷൻ ഇല്ല. കണക്കുകൾ അറിയാനായി മാത്രമാണ്.',
  'You may be asked to explain': 'നിങ്ങളോട് വിശദീകരണം ചോദിച്ചേക്കാം',
  'Sales can be stopped': 'വിൽപ്പന നിർത്തിവയ്ക്കേണ്ടി വന്നേക്കാം',
  Variation: 'വേരിയേഷൻ',
  'Permissible variation': 'അനുവദനീയമായ വേരിയേഷൻ',
  'Beyond the limit': 'പരിധിക്ക് മുകളിൽ',
  'The evaporation allowance counts only when stock is short.':
    'സ്റ്റോക്ക് കുറവായിരിക്കുമ്പോൾ മാത്രമേ ബാഷ്പീകരണ അലവൻസ് കണക്കാക്കൂ.',
  'What to do': 'എന്ത് ചെയ്യണം',
  'How we worked this out': 'ഞങ്ങൾ ഇത് എങ്ങനെ കണക്കാക്കി',
  'Meter sales': 'മീറ്റർ വിൽപ്പന',
  'Sales after testing': 'ടെസ്റ്റിങ്ങിന് ശേഷമുള്ള വിൽപ്പന',
  'Total stock (book)': 'ആകെ സ്റ്റോക്ക് (ബുക്ക്)',
  'Stock by dip': 'ഡിപ്പ് പ്രകാരമുള്ള സ്റ്റോക്ക്',
  'Sales by dip': 'ഡിപ്പ് പ്രകാരമുള്ള വിൽപ്പന',
  'This is a corrected copy.': 'ഇത് തിരുത്തിയ പകർപ്പാണ്.',
  'Daily sales sheet': 'ദിവസത്തെ വിൽപ്പന ഷീറ്റ്',
  'MDG guideline {GUIDELINE_REF}': 'MDG യുടെ മാർഗനിർദേശം {GUIDELINE_REF}',
  'E-calibration': 'ഇ-കാലിബ്രേഷൻ',
  'Pulsar repair': 'പൾസർ റിപ്പയർ',
  'Part replaced': 'പാർട്ട് മാറ്റി',
  'Other reason': 'മറ്റ് കാരണം',
  'Supply is stopped': 'സപ്ലൈ നിർത്തി',
  'Supply may stop if this waits': 'ഇത് വൈകിയാൽ സപ്ലൈ നിലച്ചേക്കാം',
  'We are checking the supply': 'ഞങ്ങൾ സപ്ലൈ പരിശോധിക്കുകയാണ്',
  Submitted: 'സമർപ്പിച്ചു',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ഒരു ഡിസ്പെൻസർ തുറക്കുകയോ വീണ്ടും പരിശോധിക്കുകയോ ചെയ്തു. IndianOil നിങ്ങളിൽ നിന്ന് ഒരു രേഖ ആവശ്യപ്പെടുന്നു.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'ഇത് ഞങ്ങൾ IndianOil{n1} ന് സമർപ്പിച്ചു. ചെയ്യാൻ ഒന്നും ഇല്ല.',
  '1 dispenser': '1 ഡിസ്പെൻസർ',
  '{n} dispensers': '{n} ഡിസ്പെൻസറുകൾ',
  'Serial {s}': 'സീരിയൽ {s}',
  Nozzles: 'നോസിലുകൾ',
  'Nozzle {n}': 'നോസിൽ {n}',
  'Date: {d}': 'തീയതി: {d}',
  'On the portal': 'പോർട്ടലിൽ',
  'and {n} more dispensers': 'കൂടാതെ {n} ഡിസ്പെൻസറുകൾ കൂടി',
  '1 more entry is in the chat': '1 എൻട്രി കൂടി ചാറ്റിൽ ഉണ്ട്',
  '{n} more entries are in the chat': '{n} എൻട്രികൾ കൂടി ചാറ്റിൽ ഉണ്ട്',
  'What we need from you': 'ഞങ്ങൾക്ക് നിങ്ങളിൽ നിന്ന് വേണ്ടത്',
  'Why it was opened': 'ഇത് എന്തിന് തുറന്നു',
  'Calibration certificate': 'കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റ്',
  'Service report': 'സർവീസ് റിപ്പോർട്ട്',
  'A short remark': 'ഒരു ചെറിയ കുറിപ്പ്',
  'A PDF or a photo is fine.': 'PDF അല്ലെങ്കിൽ ഫോട്ടോ മതി.',
  'Papers sent': 'അയച്ച രേഖകൾ',
  Sent: 'അയച്ചു',
  'Not sent': 'അയച്ചത് ഇല്ല',
  'Another paper': 'മറ്റൊരു രേഖ',
  Reason: 'കാരണം',
  'VC number: {n}': 'VC നമ്പർ: {n}',
  'Calibration date: {d}': 'കാലിബ്രേഷൻ തീയതി: {d}',
  "IndianOil's own words": 'IndianOil ന്റെ സ്വന്തം വാക്കുകൾ',
  'Read from the portal {when}': 'പോർട്ടലിൽ നിന്ന് {when} വായിച്ചു',
  'Submitted {when}': '{when} സമർപ്പിച്ചു',
  'This message has no list of dispensers.': 'ഈ സന്ദേശത്തിൽ ഡിസ്പെൻസറുകളുടെ പട്ടിക ഇല്ല.',
  'Supply is stopped: {n} {n2} a paper': 'വിതരണം നിർത്തി: {n} {n2} ഒരു രേഖ',
  '{n} {n2} a paper from you': '{n} {n2} നിങ്ങളിൽ നിന്നുള്ള ഒരു രേഖ',
  'DU OTP filed: {n} {n2}': 'DU OTP സമർപ്പിച്ചു: {n} {n2}',
  'A dispenser paper is needed': 'ഡിസ്പെൻസർ രേഖ വേണം',
  'DU OTP filed': 'DU OTP സമർപ്പിച്ചു',
  'Open the DU OTP work': 'DU OTP ജോലി തുറക്കൂ',
  'Saved, not confirmed': 'സേവ് ചെയ്തു, സ്ഥിരീകരിച്ചു ഇല്ല',
  'Not done': 'ചെയ്തു ഇല്ല',
  'Audit {no}': 'ഓഡിറ്റ് {no}',
  'No audit is open right now.': 'ഇപ്പോൾ തുറന്ന ഓഡിറ്റ് ഒന്നും ഇല്ല.',
  'Audit checklist': 'ഓഡിറ്റ് ചെക്ക്ലിസ്റ്റ്',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'IndianOil പോർട്ടലിൽ {fmtPoints} പൂർത്തിയായതായി ഞങ്ങൾ അടയാളപ്പെടുത്തി സമർപ്പിച്ചു.',
  'Nothing was open to do.': 'ചെയ്യാൻ തുറന്ന ഒന്നും ഇല്ലായിരുന്നു.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'ഞങ്ങൾ പാതിവഴിയിൽ നിർത്തി. പോയിന്റുകൾ സേവ് ചെയ്തു, പക്ഷേ സമർപ്പിച്ചത് സ്ഥിരീകരിച്ചു ഇല്ല. ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil പോർട്ടൽ ലോഗിൻ സ്വീകരിച്ചു ഇല്ല, അതിനാൽ ഒന്നും സമർപ്പിച്ചു ഇല്ല. ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്.',
  'The audit did not go through. We are looking into it.':
    'ഓഡിറ്റ് നടന്നു ഇല്ല. ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്.',
  'Still open on the portal: {fmtPoints}': 'പോർട്ടലിൽ ഇപ്പോഴും തുറന്നിരിക്കുന്നത്: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് സമർപ്പിച്ചു: {fmtPoints}',
  'Electrical audit: nothing was open': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ്: തുറന്ന ഒന്നും ഇല്ലായിരുന്നു',
  'Electrical audit stopped part-way{n1}': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പാതിവഴിയിൽ നിലച്ചു{n1}',
  'Electrical audit did not go through': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് നടന്നു ഇല്ല',
  'The audit stopped part-way': 'ഓഡിറ്റ് പാതിവഴിയിൽ നിലച്ചു',
  'The audit did not go through': 'ഓഡിറ്റ് നടന്നു ഇല്ല',
  'We are looking into it. You do not need to do anything yet.':
    'ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്. നിങ്ങൾ ഇപ്പോൾ ഒന്നും ചെയ്യേണ്ട ആവശ്യം ഇല്ല.',
  'Order placed': 'ഓർഡർ ചെയ്തു',
  'Tanker assigned': 'ടാങ്കർ നിശ്ചയിച്ചു',
  Loaded: 'ലോഡ് ചെയ്തു',
  Delivered: 'ഡെലിവർ ചെയ്തു',
  Closed: 'അടച്ചു',
  'Order journey': 'ഓർഡറിന്റെ യാത്ര',
  'Step {i} of 4': 'ഘട്ടം {i}/4',
  current: 'ഇപ്പോഴത്തേത്',
  done: 'കഴിഞ്ഞു',
  'not yet': 'ഇതുവരെ ഇല്ല',
  'This order did not go further': 'ഈ ഓർഡർ മുന്നോട്ട് പോയി ഇല്ല',
  'Placing the order': 'ഓർഡർ ചെയ്യുന്നു',
  'Tanker on the way': 'ടാങ്കർ വഴിയിലാണ്',
  'Order closed': 'ഓർഡർ അടച്ചു',
  'Order not taken': 'ഓർഡർ എടുത്തു ഇല്ല',
  'Order cancelled': 'ഓർഡർ റദ്ദാക്കി',
  'Order not placed': 'ഓർഡർ ചെയ്തു ഇല്ല',
  '{n} orders': '{n} ഓർഡറുകൾ',
  '1 order': '1 ഓർഡർ',
  'Tanker number': 'ടാങ്കർ നമ്പർ',
  'Tanker not assigned yet': 'ടാങ്കർ ഇതുവരെ നിശ്ചയിച്ചു ഇല്ല',
  'Earlier tanker': 'മുൻപത്തെ ടാങ്കർ',
  'Delivery day': 'ഡെലിവറി ദിവസം',
  Shipment: 'ഷിപ്പ്മെന്റ്',
  'Order number': 'ഓർഡർ നമ്പർ',
  'MDG placed this for you': 'ഇത് MDG നിങ്ങൾക്കായി ഓർഡർ ചെയ്തു',
  'Placed by you': 'നിങ്ങൾ ഓർഡർ ചെയ്തത്',
  'Order source': 'ഓർഡറിന്റെ ഉറവിടം',
  'Seen on the portal just now.': 'ഇപ്പോൾ പോർട്ടലിൽ കണ്ടു.',
  'Total {kl}': 'ആകെ {kl}',
  'KL not shown': 'KL കാണിച്ചു ഇല്ല',
  'As of {when}': '{when} സമയത്തെ നില',
  Status: 'നില',
  'Not taken': 'എടുത്തു ഇല്ല',
  'Not sure': 'ഉറപ്പ് ഇല്ല',
  'Not placed': 'ചെയ്തു ഇല്ല',
  Cancelled: 'റദ്ദാക്കി',
  Cancelling: 'റദ്ദാക്കുന്നു',
  'Not run': 'നടത്തി ഇല്ല',
  'No tanker yet': 'ടാങ്കർ ഇതുവരെ ഇല്ല',
  Lapsed: 'കാലാവധി കഴിഞ്ഞു',
  'Tanker changed': 'ടാങ്കർ മാറി',
  'Tanker details': 'ടാങ്കർ വിവരങ്ങൾ',
  'Maybe a repeat': 'ഒരുപക്ഷേ ആവർത്തനം',
  'Taking longer': 'കൂടുതൽ സമയം എടുക്കുന്നു',
  'Open orders': 'തുറന്ന ഓർഡറുകൾ',
  'Not following': 'പിന്തുടരുന്നു ഇല്ല',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'നിങ്ങളുടെ ഇന്ധന ഓർഡർ IndianOil പോർട്ടലിൽ ചെയ്തിട്ടുണ്ട്. ടാങ്കർ നിശ്ചയിച്ചാലുടൻ ഞങ്ങൾ ഇവിടെ അറിയിക്കും.',
  'IndianOil did not take your fuel order.': 'IndianOil നിങ്ങളുടെ ഇന്ധന ഓർഡർ എടുത്തു ഇല്ല.',
  'We could not confirm that the order went through. Please check the portal.':
    'ഓർഡർ നടന്നു എന്ന് ഞങ്ങൾക്ക് സ്ഥിരീകരിക്കാൻ കഴിഞ്ഞു ഇല്ല. ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  'Your fuel order was not placed.': 'നിങ്ങളുടെ ഇന്ധന ഓർഡർ ചെയ്തു ഇല്ല.',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'നിങ്ങളുടെ ടാങ്കർ നിശ്ചയിച്ചു: {tt}. ഡെലിവറി {day}.',
  'Your tanker is assigned: {tt}.': 'നിങ്ങളുടെ ടാങ്കർ നിശ്ചയിച്ചു: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'നിങ്ങളുടെ ടാങ്കർ {tt} നേരത്തെ നിശ്ചയിച്ചിരുന്നു.',
  'Your tanker is assigned.': 'നിങ്ങളുടെ ടാങ്കർ നിശ്ചയിച്ചു.',
  'Your fuel order is cancelled.': 'നിങ്ങളുടെ ഇന്ധന ഓർഡർ റദ്ദാക്കി.',
  'Your fuel order is being cancelled.': 'നിങ്ങളുടെ ഇന്ധന ഓർഡർ റദ്ദാക്കുകയാണ്.',
  'The portal did not let us cancel. The order is still on.':
    'പോർട്ടൽ ഞങ്ങളെ റദ്ദാക്കാൻ അനുവദിച്ചു ഇല്ല. ഓർഡർ ഇപ്പോഴും നിലവിലുണ്ട്.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ഓർഡർ റദ്ദാക്കി എന്ന് ഞങ്ങൾക്ക് സ്ഥിരീകരിക്കാൻ കഴിഞ്ഞു ഇല്ല. ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  'The order was not cancelled.': 'ഓർഡർ റദ്ദാക്കി ഇല്ല.',
  'The order had already run out of time.': 'ഓർഡറിന്റെ സമയം നേരത്തെ തന്നെ കഴിഞ്ഞിരുന്നു.',
  'IndianOil has not run this order.': 'IndianOil ഈ ഓർഡർ നടത്തി ഇല്ല.',
  'No tanker has been assigned to this order by the afternoon.':
    'ഉച്ച ആയിട്ടും ഈ ഓർഡറിന് ടാങ്കർ നിശ്ചയിച്ചു ഇല്ല.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil ഈ ഓർഡർ നടത്തി ഇല്ല, അതിനിടെ ഓർഡറിന്റെ സമയം കഴിഞ്ഞു.',
  'This order is closed on the portal.': 'ഈ ഓർഡർ പോർട്ടലിൽ അടച്ചിരിക്കുന്നു.',
  'Your tanker has changed. The new tanker is {tt}.':
    'നിങ്ങളുടെ ടാങ്കർ മാറി. പുതിയ ടാങ്കർ {tt} ആണ്.',
  'Your tanker has changed.': 'നിങ്ങളുടെ ടാങ്കർ മാറി.',
  'Tanker details added: {tt}.': 'ടാങ്കർ വിവരങ്ങൾ ചേർത്തു: {tt}.',
  'Tanker details added.': 'ടാങ്കർ വിവരങ്ങൾ ചേർത്തു.',
  'This looks like the same order as {other}.': 'ഇത് {other} എന്ന അതേ ഓർഡർ പോലെ തോന്നുന്നു.',
  'This looks like the same order as another one.':
    'ഇത് മറ്റൊരു ഓർഡറിന്റെ അതേ ഓർഡർ പോലെ തോന്നുന്നു.',
  'Placing your order is taking longer than usual.':
    'നിങ്ങളുടെ ഓർഡർ ചെയ്യാൻ പതിവിലും കൂടുതൽ സമയം എടുക്കുന്നു.',
  'We are not able to follow this order.': 'ഈ ഓർഡർ പിന്തുടരാൻ ഞങ്ങൾക്ക് കഴിയുന്നു ഇല്ല.',
  'Your open fuel orders as of {when}.': '{when} സമയത്തെ നിങ്ങളുടെ തുറന്ന ഇന്ധന ഓർഡറുകൾ.',
  'You have no open fuel orders right now.': 'നിങ്ങൾക്ക് ഇപ്പോൾ തുറന്ന ഇന്ധന ഓർഡറുകൾ ഒന്നും ഇല്ല.',
  'Next check {when}': 'അടുത്ത പരിശോധന {when}',
  'Short by {n}': '{n} കുറവ്',
  'Your credit limit was not enough for this order.':
    'ഈ ഓർഡറിന് നിങ്ങളുടെ ക്രെഡിറ്റ് പരിധി മതിയായി ഇല്ല.',
  'Your credit position ({when})': 'നിങ്ങളുടെ ക്രെഡിറ്റ് നില ({when})',
  'To deposit {n}': 'നിക്ഷേപിക്കേണ്ടത് {n}',
  'To deposit {n} by {day}': '{day} നകം നിക്ഷേപിക്കേണ്ടത് {n}',
  'Overdue {n}': 'കാലാവധി കഴിഞ്ഞ ബാക്കി {n}',
  'IndianOil holds your advance {n}': 'IndianOil കൈവശം നിങ്ങളുടെ അഡ്വാൻസ് {n} ഉണ്ട്',
  'Your usual tanker size is {kl}.': 'നിങ്ങളുടെ പതിവ് ടാങ്കർ വലുപ്പം {kl} ആണ്.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'ഞങ്ങൾക്ക് IndianOil ൽ ലോഗിൻ ചെയ്യാൻ കഴിഞ്ഞു ഇല്ല, അതിനാൽ ഓർഡർ ചെയ്തു ഇല്ല.',
  'The order ran out of time.': 'ഓർഡറിന്റെ സമയം കഴിഞ്ഞു.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil സൈറ്റ് ഒരു പരിശോധന ചോദിച്ചു. ഞങ്ങൾ വീണ്ടും ശ്രമിക്കും.',
  'We are waiting a little before trying again.':
    'വീണ്ടും ശ്രമിക്കുന്നതിന് മുൻപ് ഞങ്ങൾ അൽപ്പം കാത്തിരിക്കുകയാണ്.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil സൈറ്റ് തിരക്കിലാണ്. ഞങ്ങൾ വീണ്ടും ശ്രമിക്കും.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'ഇപ്പോൾ IndianOil സൈറ്റിൽ എത്താൻ ഞങ്ങൾക്ക് കഴിയുന്നു ഇല്ല. ഞങ്ങൾ വീണ്ടും ശ്രമിക്കും.',
  'We will keep trying until {when}.': '{when} വരെ ഞങ്ങൾ ശ്രമിച്ചുകൊണ്ടിരിക്കും.',
  'The fuel order service is paused, so we are not following this order.':
    'ഇന്ധന ഓർഡർ സേവനം താൽക്കാലികമായി നിർത്തിവെച്ചിരിക്കുന്നു, അതിനാൽ ഞങ്ങൾ ഈ ഓർഡർ പിന്തുടരുന്നു ഇല്ല.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil ലോഗിൻ പ്രവർത്തിക്കുന്നു ഇല്ല, അതിനാൽ ഈ ഓർഡർ പിന്തുടരാൻ ഞങ്ങൾക്ക് കഴിയുന്നു ഇല്ല.',
  'Fuel order not placed: short of funds': 'ഇന്ധന ഓർഡർ ചെയ്തു ഇല്ല: പണം കുറവ്',
  'IndianOil did not take your fuel order': 'IndianOil നിങ്ങളുടെ ഇന്ധന ഓർഡർ എടുത്തു ഇല്ല',
  'See the reason in the report.': 'കാരണം റിപ്പോർട്ടിൽ കാണൂ.',
  'Fuel order was not placed': 'ഇന്ധന ഓർഡർ ചെയ്തു ഇല്ല',
  'Not sure the order went through': 'ഓർഡർ നടന്നോ എന്ന് ഉറപ്പ് ഇല്ല',
  'Please check the portal.': 'ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  'New tanker {tt}.': 'പുതിയ ടാങ്കർ {tt}.',
  'We are watching the portal.': 'ഞങ്ങൾ പോർട്ടൽ നിരീക്ഷിക്കുകയാണ്.',
  'IndianOil has not run the order': 'IndianOil ഓർഡർ നടത്തി ഇല്ല',
  'The order ran out of time': 'ഓർഡറിന്റെ സമയം കഴിഞ്ഞു',
  'This order may be a repeat': 'ഈ ഓർഡർ ആവർത്തനം ആകാം',
  'We cannot follow this order': 'ഈ ഓർഡർ പിന്തുടരാൻ ഞങ്ങൾക്ക് കഴിയുന്നു ഇല്ല',
  'Order {no}': 'ഓർഡർ {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'നിങ്ങളുടെ അക്കൗണ്ടിലെ {n} എൻട്രികൾ ഇന്ധനം അല്ല, നിങ്ങളുടെ നിക്ഷേപങ്ങളും അല്ല.',
  '1 entry on your account that is not fuel and not your deposit.':
    'നിങ്ങളുടെ അക്കൗണ്ടിലെ 1 എൻട്രി ഇന്ധനം അല്ല, നിങ്ങളുടെ നിക്ഷേപവും അല്ല.',
  Period: 'കാലയളവ്',
  '{a} to {b}': '{a} മുതൽ {b} വരെ',
  'on {a}': '{a} ന്',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} എണ്ണത്തിൽ ഏറ്റവും പുതിയ {shown} കാണിക്കുന്നു. ആകെത്തുകകൾ മുഴുവൻ {total} എണ്ണത്തിന്റേതാണ്.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} എണ്ണത്തിൽ ഏറ്റവും പുതിയ {shown} കാണിക്കുന്നു. താഴെയുള്ള ആകെത്തുകകൾ ഈ {shown} എണ്ണത്തിന്റേതാണ്.',
  'What it was': 'ഇത് എന്തായിരുന്നു',
  Amount: 'തുക',
  Charged: 'ഈടാക്കി',
  'Paid to you': 'നിങ്ങൾക്ക് നൽകി',
  'Entry we do not know yet': 'എൻട്രി: ഞങ്ങൾക്ക് ഇതുവരെ അറിയുന്നു ഇല്ല',
  'We are looking into it': 'ഞങ്ങൾ അത് അന്വേഷിക്കുകയാണ്',
  'Charged (of these {n})': 'ഈടാക്കിയത് (ഈ {n} എണ്ണത്തിൽ)',
  'Paid to you (of these {n})': 'നിങ്ങൾക്ക് നൽകിയത് (ഈ {n} എണ്ണത്തിൽ)',
  'Charged (all {n})': 'ഈടാക്കിയത് (മൊത്തം {n} എണ്ണം)',
  'Paid to you (all {n})': 'നിങ്ങൾക്ക് നൽകിയത് (മൊത്തം {n} എണ്ണം)',
  'This is not your DOD deposit amount.': 'ഇത് നിങ്ങളുടെ DOD നിക്ഷേപ തുക അല്ല.',
  'Read from the IndianOil portal: {when}': 'IndianOil പോർട്ടലിൽ നിന്ന് വായിച്ചത്: {when}',
  '{n} other entries on your account': 'നിങ്ങളുടെ അക്കൗണ്ടിൽ {n} മറ്റ് എൻട്രികൾ',
  '1 other entry on your account': 'നിങ്ങളുടെ അക്കൗണ്ടിൽ 1 മറ്റ് എൻട്രി',
  '{c} charged, {r} paid to you': '{c} ഈടാക്കി, {r} നിങ്ങൾക്ക് നൽകി',
  '{n} other entries: {money}': '{n} മറ്റ് എൻട്രികൾ: {money}',
  '1 other entry: {money}': '1 മറ്റ് എൻട്രി: {money}',
  'Outlet {code}': 'പെട്രോൾ പമ്പ് {code}',
  'Order now': 'ഇപ്പോൾ ഓർഡർ ചെയ്യൂ',
  'Order today': 'ഇന്ന് ഓർഡർ ചെയ്യൂ',
  'No order today': 'ഇന്ന് ഓർഡർ ഇല്ല',
  'Order a tanker now.': 'ഇപ്പോൾ ഒരു ടാങ്കർ ഓർഡർ ചെയ്യൂ.',
  'Order a tanker today.': 'ഇന്ന് ഒരു ടാങ്കർ ഓർഡർ ചെയ്യൂ.',
  'No order needed today.': 'ഇന്ന് ഓർഡർ വേണ്ട.',
  'What to order': 'എന്ത് ഓർഡർ ചെയ്യണം',
  'Stock and days left': 'സ്റ്റോക്കും ബാക്കി ദിവസങ്ങളും',
  Fuel: 'ഇന്ധനം',
  'Days left': 'ബാക്കി ദിവസം',
  'not enough days of sales yet': 'വിൽപ്പനയുടെ ദിവസങ്ങൾ ഇതുവരെ മതിയായി ഇല്ല',
  'At the minimum': 'കുറഞ്ഞ നിലയിൽ',
  'Next 4 days': 'അടുത്ത 4 ദിവസം',
  'No order': 'ഓർഡർ ഇല്ല',
  'Depot closed': 'ഡിപ്പോ അടച്ചു',
  'Copy all order lines': 'എല്ലാ ഓർഡർ വരികളും കോപ്പി ചെയ്യൂ',
  'On the way': 'വഴിയിൽ',
  Empty: 'ശൂന്യം',
  'Not a full tanker': 'മുഴുവൻ ടാങ്കർ അല്ല',
  'No tanker is planned yet.': 'ഇതുവരെ ടാങ്കർ ഒന്നും പ്ലാൻ ചെയ്തു ഇല്ല.',
  'Credit is enough': 'ക്രെഡിറ്റ് മതി',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"ഏകദേശം" എന്നാൽ ടാങ്ക് വലുപ്പമോ ഇൻവോയ്സ് ലിറ്ററോ ഏകദേശ കണക്കാണ്. രാവിലത്തെ റീഡിങ്ങിൽ നിന്നാണ് പ്ലാൻ ഉണ്ടാക്കുന്നത്.',
  Chamber: 'ചേമ്പർ',
  Litres: 'ലിറ്റർ',
  Fire: 'തീപിടിത്തം',
  'Fuel spill': 'ഇന്ധനം തൂവിപ്പോയത്',
  Leak: 'ചോർച്ച',
  Electrical: 'ഇലക്ട്രിക്കൽ',
  Vehicle: 'വാഹനം',
  Injury: 'പരിക്ക്',
  'Security threat': 'സുരക്ഷാ ഭീഷണി',
  'Natural disaster': 'പ്രകൃതി ദുരന്തം',
  Explosion: 'സ്ഫോടനം',
  Siren: 'സൈറൻ',
  'Chief controller': 'ചീഫ് കൺട്രോളർ',
  'Site controller': 'സൈറ്റ് കൺട്രോളർ',
  'Fire team': 'ഫയർ ടീം',
  'Medical team': 'മെഡിക്കൽ ടീം',
  Security: 'സെക്യൂരിറ്റി',
  'Mutual aid': 'പരസ്പര സഹായം',
  'Emergency team': 'എമർജൻസി ടീം',
  Others: 'മറ്റുള്ളവ',
  'How fast each step started': 'ഓരോ ഘട്ടവും എത്ര വേഗം തുടങ്ങി',
  Expected: 'പ്രതീക്ഷിച്ചത്',
  Actual: 'യഥാർഥം',
  'Photo 1': 'ഫോട്ടോ 1',
  'Photo 2': 'ഫോട്ടോ 2',
  'Where it stands': 'ഇപ്പോഴത്തെ സ്ഥിതി',
  Now: 'ഇപ്പോൾ',
  Next: 'അടുത്തത്',
  'Step {n1}': 'ഘട്ടം {n1}',
  'We are checking your photos. Then we file it.':
    'ഞങ്ങൾ നിങ്ങളുടെ ഫോട്ടോകൾ പരിശോധിക്കുകയാണ്. അതിനുശേഷം ഞങ്ങൾ അത് ഫയൽ ചെയ്യും.',
  "We filed your mock drill report on IndianOil's portal.":
    'നിങ്ങളുടെ മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഞങ്ങൾ IndianOil ന്റെ പോർട്ടലിൽ ഫയൽ ചെയ്തു.',
  'In {fmtSeconds} (expected {fmtSeconds2})':
    '{fmtSeconds} കൊണ്ട് (പ്രതീക്ഷിച്ച സമയം {fmtSeconds2})',
  "IndianOil's officer approves": 'IndianOil ന്റെ ഓഫീസർ അംഗീകരിക്കും',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil ന്റെ ഓഫീസറെ കാത്തിരിക്കുന്നു ({day}-ലെ നില പ്രകാരം)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil ഇത് തിരിച്ചയച്ചു. ദയവായി ഫോട്ടോകൾ ചാറ്റിൽ വീണ്ടും അയയ്ക്കൂ.',
  "Filed {day}. The approval is IndianOil's.": '{day} ന് ഫയൽ ചെയ്തു. അംഗീകാരം IndianOil ന്റേതാണ്.',
  'Your report arrived': 'നിങ്ങളുടെ റിപ്പോർട്ട് എത്തി',
  'We checked the photos': 'ഞങ്ങൾ ഫോട്ടോകൾ പരിശോധിച്ചു',
  'Filed on the portal': 'പോർട്ടലിൽ ഫയൽ ചെയ്തു',
  'Started {start}': 'തുടങ്ങിയത് {start}',
  'All clear {fmtClock}': 'ഓൾ ക്ലിയർ ആയത് {fmtClock}',
  'People present {present}.{n2}': 'ഹാജരായ ആളുകൾ {present}.{n2}',
  'Level {level} drill': 'ലെവൽ {level} ഡ്രിൽ',
  'Mock drill received, checking the photos': 'മോക്ക് ഡ്രിൽ ലഭിച്ചു, ഫോട്ടോകൾ പരിശോധിക്കുന്നു',
  'Mock drill filed, {d}{len}': 'മോക്ക് ഡ്രിൽ ഫയൽ ചെയ്തു, {d}{len}',
  'Send photos again': 'ഫോട്ടോകൾ വീണ്ടും അയയ്ക്കൂ',
  'Road permit': 'റോഡ് പെർമിറ്റ്',
  'Explosive licence': 'സ്ഫോടകവസ്തു ലൈസൻസ്',
  Insurance: 'ഇൻഷുറൻസ്',
  'Fitness certificate': 'ഫിറ്റ്നസ് സർട്ടിഫിക്കറ്റ്',
  'Pollution (PUC)': 'പൊല്യൂഷൻ (PUC)',
  'Date of manufacture': 'നിർമ്മാണ തീയതി',
  'days left': 'ദിവസം ബാക്കി',
  'day left': 'ദിവസം ബാക്കി',
  'days ago': 'ദിവസം മുൻപ്',
  'day ago': 'ദിവസം മുൻപ്',
  'Ran out': 'തീർന്നു',
  'Last day': 'അവസാന ദിവസം',
  Papers: 'രേഖകൾ',
  'ran out {fmtDays} ago': '{fmtDays} മുൻപ് തീർന്നു',
  'ends today': 'ഇന്ന് തീരും',
  'No paper is running out.': 'തീരാറായ ഒരു രേഖയും ഇല്ല.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'ബന്ധപ്പെട്ട ഓഫീസിൽ പുതുക്കൂ. പുതിയ തീയതി ഞങ്ങളുടെ ദിവസേനയുള്ള വായനയിൽ ഞങ്ങൾ കാണും. അപ്ലോഡ് ചെയ്യാൻ ഒന്നും ഇല്ല.',
  'Please send us the new paper. We will file it.':
    'ദയവായി പുതിയ രേഖ ഞങ്ങൾക്ക് അയയ്ക്കൂ. ഞങ്ങൾ അത് ഫയൽ ചെയ്യും.',
  'Renew it with the authority, then send us the new paper.':
    'ബന്ധപ്പെട്ട ഓഫീസിൽ പുതുക്കൂ, എന്നിട്ട് പുതിയ രേഖ ഞങ്ങൾക്ക് അയയ്ക്കൂ.',
  'Every paper on this list has run out.': 'ഈ പട്ടികയിലെ എല്ലാ രേഖകളും തീർന്നു.',
  'and {more} more {n2}': 'കൂടാതെ {more} {n2} കൂടി',
  'Days counted from {fmtDay}': 'ദിവസങ്ങൾ എണ്ണിയത് {fmtDay} മുതൽ',
  'Renew it with the authority. Nothing to upload.':
    'ബന്ധപ്പെട്ട ഓഫീസിൽ പുതുക്കൂ. അപ്ലോഡ് ചെയ്യാൻ ഒന്നും ഇല്ല.',
  'Papers running out (as of {fmtDay})': 'തീരാറായ രേഖകൾ ({fmtDay}-ലെ സ്ഥിതി പ്രകാരം)',
  You: 'നിങ്ങൾ',
  'Your vendor': 'നിങ്ങളുടെ വെൻഡർ',
  'Your sales officer': 'നിങ്ങളുടെ സെയിൽസ് ഓഫീസർ',
  'Automation data has not reached the portal': 'ഓട്ടോമേഷൻ ഡാറ്റ പോർട്ടലിൽ എത്തിയിട്ട് ഇല്ല',
  'Automation data is reaching the portal': 'ഓട്ടോമേഷൻ ഡാറ്റ പോർട്ടലിൽ എത്തുന്നുണ്ട്',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'പെട്രോൾ പമ്പിലെ ഓട്ടോമേഷൻ ലിങ്ക് വീണ്ടും പ്രവർത്തിപ്പിക്കൂ. ഇത് നിങ്ങളുടെ വെൻഡർ ശരിയാക്കും.',
  'An OTP approval is waiting': 'ഒരു OTP അംഗീകാരം കാത്തിരിക്കുന്നു',
  'No OTP pending': 'ബാക്കിയുള്ള OTP ഇല്ല',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ഡിസ്പെൻസറിന്റെ DU OTP ചെയ്യൂ. ഞങ്ങൾക്ക് അത് നിങ്ങൾക്കായി ചെയ്യാം.',
  'A block is set in SDMS-DAR': 'SDMS-DAR ൽ ഒരു ബ്ലോക്ക് ഉണ്ട്',
  'No block in SDMS-DAR': 'SDMS-DAR ൽ ബ്ലോക്ക് ഇല്ല',
  'Talk to your sales officer. The block is set on their side.':
    'നിങ്ങളുടെ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ. ബ്ലോക്ക് ഇട്ടത് അവരുടെ ഭാഗത്താണ്.',
  'No machine or tank data for 24 hours': '24 മണിക്കൂറായി മെഷീൻ, ടാങ്ക് ഡാറ്റ ഒന്നും ഇല്ല',
  'Machine and tank data is reaching the portal': 'മെഷീൻ, ടാങ്ക് ഡാറ്റ പോർട്ടലിൽ എത്തുന്നുണ്ട്',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'എല്ലാ ഡിസ്പെൻസറും ടാങ്കും വീണ്ടും ഡാറ്റ അയയ്ക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കൂ. നിങ്ങളുടെ വെൻഡറോട് ചോദിക്കൂ.',
  'The quarterly mock drill has not been done':
    'മൂന്ന് മാസത്തിലൊരിക്കലുള്ള മോക്ക് ഡ്രിൽ ചെയ്തിട്ട് ഇല്ല',
  'The quarterly mock drill is done': 'മൂന്ന് മാസത്തിലൊരിക്കലുള്ള മോക്ക് ഡ്രിൽ ചെയ്തു',
  'Do the mock drill and file the declaration on the portal.':
    'മോക്ക് ഡ്രിൽ ചെയ്ത് പോർട്ടലിൽ ഡിക്ലറേഷൻ ഫയൽ ചെയ്യൂ.',
  'Open the mock drill work': 'മോക്ക് ഡ്രിൽ ജോലി തുറക്കൂ',
  'Electrical audit points are still open': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പോയിന്റുകൾ ഇപ്പോഴും ബാക്കിയുണ്ട്',
  'Electrical audit points are closed': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പോയിന്റുകൾ അടച്ചു',
  'Close the audit points and send the proof. We will file it.':
    'ഓഡിറ്റ് പോയിന്റുകൾ അടച്ച് തെളിവ് അയയ്ക്കൂ. ഞങ്ങൾ അത് ഫയൽ ചെയ്യും.',
  'Ask MDG to file it': 'ഫയൽ ചെയ്യാൻ MDG യോട് ആവശ്യപ്പെടൂ',
  'The pump is not on automation': 'പെട്രോൾ പമ്പ് ഓട്ടോമേഷനിൽ ഇല്ല',
  'The pump is on automation': 'പെട്രോൾ പമ്പ് ഓട്ടോമേഷനിൽ ആണ്',
  'Put the pump back on automation. Ask your vendor.':
    'പെട്രോൾ പമ്പിനെ വീണ്ടും ഓട്ടോമേഷനിൽ ആക്കൂ. നിങ്ങളുടെ വെൻഡറോട് ചോദിക്കൂ.',
  'Your fuel lifting is stopped.': 'നിങ്ങളുടെ ഇന്ധനം എടുക്കുന്നത് നിർത്തിയിരിക്കുന്നു.',
  'The stop stays until the work below is done.': 'താഴെയുള്ള ജോലി തീരുന്നത് വരെ ഈ നിർത്തൽ തുടരും.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'താഴെ ഒന്നും പട്ടികയിൽ ഇല്ല, പക്ഷേ IndianOil ഇപ്പോഴും നിർത്തൽ കാണിക്കുന്നു. നിങ്ങളുടെ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} ബാക്കിയുണ്ട്. ഇവയിൽ ഏതെങ്കിലും ഒന്ന് നിങ്ങളുടെ ഇന്ധനം നിർത്താം.',
  'All clear. Your pump can lift fuel.':
    'എല്ലാം ശരിയാണ്. നിങ്ങളുടെ പെട്രോൾ പമ്പിന് ഇന്ധനം എടുക്കാം.',
  'We could not read the supply status. Please check the portal.':
    'സപ്ലൈ സ്ഥിതി ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  'Work pending': 'ബാക്കിയുള്ള ജോലി',
  'All clear': 'എല്ലാം ക്ലിയർ',
  'Could not read': 'വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'ഇവയിൽ ഏതെങ്കിലും ഒന്ന് ബാക്കിയായാൽ മതി, IndianOil നിങ്ങളുടെ ഇന്ധനം നിർത്താൻ.',
  'Every condition': 'എല്ലാ വ്യവസ്ഥകളും',
  'Who fixes it: {who}': 'ആര് ശരിയാക്കും: {who}',
  'On the portal: {term}': 'പോർട്ടലിൽ: {term}',
  "The portal's own words": 'പോർട്ടലിലെ സ്വന്തം വാക്കുകൾ',
  'We could not read this one. Please check the portal.':
    'ഇത് ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  Fine: 'ശരി',
  'Part of the list could not be read.': 'പട്ടികയുടെ ഒരു ഭാഗം വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല.',
  'We could not read {n} {n2}. Please check the portal.':
    '{n} {n2} ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'അവസാന പരിശോധന പൂർത്തിയാക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ഈ പട്ടിക അവസാനത്തെ നല്ല പരിശോധനയിൽ നിന്നുള്ളതാണ്{n1}.',
  'Checked {when}': 'പരിശോധിച്ചത് {when}',
  'Fuel lifting stopped': 'ഇന്ധനം എടുക്കുന്നത് നിർത്തി',
  '1 item pending': '1 ഇനം ബാക്കി',
  '{n} items pending': '{n} ഇനങ്ങൾ ബാക്കി',
  Unclear: 'വ്യക്തം അല്ല',
  'Supply has stopped': 'സപ്ലൈ നിർത്തി',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ഇന്ധനം എടുക്കുന്നത് നിർത്തി. ഇനി ചെയ്യേണ്ടത് ഇതാണ്.',
  '1 supply item is pending': '1 സപ്ലൈ ഇനം ബാക്കിയുണ്ട്',
  '{n} supply items are pending': '{n} സപ്ലൈ ഇനങ്ങൾ ബാക്കിയുണ്ട്',
  'Any one can stop your fuel. Take a look.':
    'ഇവയിൽ ഏതെങ്കിലും ഒന്ന് നിങ്ങളുടെ ഇന്ധനം നിർത്താം. ഒന്ന് നോക്കൂ.',
  'Supply status is unclear': 'സപ്ലൈ സ്ഥിതി വ്യക്തം അല്ല',
  'Please check the IndianOil portal yourself.':
    'ദയവായി IndianOil പോർട്ടൽ നിങ്ങൾ തന്നെ പരിശോധിക്കൂ.',
  Reading: 'റീഡിങ്',
  'Reading time not known': 'റീഡിങ് സമയം അറിവ് ഇല്ല',
  'This reading is old. Stock now may be different.':
    'ഈ റീഡിങ് പഴയതാണ്. ഇപ്പോഴത്തെ സ്റ്റോക്ക് വ്യത്യസ്തമായിരിക്കാം.',
  'Stock reading is old': 'സ്റ്റോക്ക് റീഡിങ് പഴയതാണ്',
  'No reading': 'റീഡിങ് ഇല്ല',
  "This tank's gauge is not sending a reading": 'ഈ ടാങ്കിന്റെ ഗേജ് റീഡിങ് അയയ്ക്കുന്നത് ഇല്ല',
  'Size not known': 'വലുപ്പം അറിവ് ഇല്ല',
  'Size is an estimate': 'വലുപ്പം ഏകദേശ കണക്കാണ്',
  Low: 'കുറവ്',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'സ്റ്റോക്ക് എന്നാൽ വെള്ളം ഒഴികെയുള്ള ഇന്ധനം. IndianOil ന്റെ ടാങ്ക് ഗേജ് ഓരോ 30 മിനിറ്റിലും റീഡ് ചെയ്യുന്നു. നിങ്ങൾ ചോദിച്ചപ്പോൾ ഞങ്ങൾ ഈ റീഡിങ് എടുത്തു.',
  'Ask again': 'വീണ്ടും ചോദിക്കൂ',
  'How much stock is there now?': 'ഇപ്പോൾ എത്ര സ്റ്റോക്ക് ഉണ്ട്?',
  'Asked. The new reading will come in your chat.':
    'ചോദിച്ചു. പുതിയ റീഡിങ് നിങ്ങളുടെ ചാറ്റിൽ വരും.',
  'Newest reading possible at {clock}': 'ഏറ്റവും പുതിയ റീഡിങ് {clock}-ന് കിട്ടാം',
  'Tanker {v} has come. Write the density below in your register.':
    'ടാങ്കർ {v} വന്നു. താഴെയുള്ള സാന്ദ്രത നിങ്ങളുടെ രജിസ്റ്ററിൽ എഴുതൂ.',
  'A tanker has come. Write the density below in your register.':
    'ഒരു ടാങ്കർ വന്നു. താഴെയുള്ള സാന്ദ്രത നിങ്ങളുടെ രജിസ്റ്ററിൽ എഴുതൂ.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ഈ ഇൻവോയ്സിൽ സാന്ദ്രത ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ദയവായി IndianOil ഇൻവോയ്സ് നോക്കൂ.',
  'Tanker number is not on the invoice': 'ഇൻവോയ്സിൽ ടാങ്കർ നമ്പർ ഇല്ല',
  'Write this in your register': 'ഇത് നിങ്ങളുടെ രജിസ്റ്ററിൽ എഴുതൂ',
  Density: 'സാന്ദ്രത',
  Quantity: 'അളവ്',
  'Copy all': 'എല്ലാം കോപ്പി ചെയ്യൂ',
  'Copy density': 'സാന്ദ്രത കോപ്പി ചെയ്യൂ',
  'Could not copy. Press and hold the number to copy it.':
    'കോപ്പി ചെയ്യാൻ കഴിഞ്ഞിട്ട് ഇല്ല. കോപ്പി ചെയ്യാൻ നമ്പറിൽ അമർത്തിപ്പിടിക്കൂ.',
  'Invoice number': 'ഇൻവോയ്സ് നമ്പർ',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ഇൻവോയ്സിൽ നിന്ന്. ഇവിടെ ഞങ്ങൾ ഒന്നും പരിശോധിക്കുന്നത് ഇല്ല.',
  '{n} more lines on the invoice': 'ഇൻവോയ്സിൽ {n} വരികൾ കൂടിയുണ്ട്',
  '1 more line on the invoice': 'ഇൻവോയ്സിൽ 1 വരി കൂടിയുണ്ട്',
  'From the IndianOil invoice.': 'IndianOil ഇൻവോയ്സിൽ നിന്ന്.',
  'Tanker number not recorded': 'ടാങ്കർ നമ്പർ രേഖപ്പെടുത്തിയിട്ട് ഇല്ല',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ഈ ടാങ്കർ ലഭിച്ചതായി ഞങ്ങൾ നിങ്ങൾക്കായി IndianOil ന്റെ പോർട്ടലിൽ രേഖപ്പെടുത്തി.',
  'The portal shows {n} short.': 'പോർട്ടൽ {n} കുറവ് കാണിക്കുന്നു.',
  'The portal shows this tanker came short.': 'ഈ ടാങ്കർ കുറവായി വന്നതായി പോർട്ടൽ കാണിക്കുന്നു.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ഈ ടാങ്കർ ലഭിച്ചതായി ഞങ്ങൾ രേഖപ്പെടുത്തി. പോർട്ടലിലെ കുറവിന്റെ കണക്ക് ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല, അതിനാൽ ദയവായി പോർട്ടൽ പരിശോധിക്കൂ.',
  Entered: 'രേഖപ്പെടുത്തി',
  'Condition entered': 'അവസ്ഥ രേഖപ്പെടുത്തി',
  'No shortage': 'കുറവ് ഇല്ല',
  'Short {n}': 'കുറവ് {n}',
  'See the portal': 'പോർട്ടൽ നോക്കൂ',
  "We could not read the portal's shortage figure. Check the portal.":
    'പോർട്ടലിലെ കുറവിന്റെ കണക്ക് ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. പോർട്ടൽ പരിശോധിക്കൂ.',
  'total short {total}, claim short {claim}': 'ആകെ കുറവ് {total}, ക്ലെയിം കുറവ് {claim}',
  'Speak to your IndianOil sales officer': 'നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ',
  'SHORT {n}': 'കുറവ് {n}',
  SHORT: 'കുറവ്',
  "Received: the tanker is marked as received on IndianOil's portal":
    'ലഭിച്ചു: ടാങ്കർ IndianOil ന്റെ പോർട്ടലിൽ ലഭിച്ചതായി രേഖപ്പെടുത്തിയിരിക്കുന്നു',
  'Short: the portal shows litres short': 'കുറവ്: പോർട്ടൽ ലിറ്റർ കുറവ് കാണിക്കുന്നു',
  "MDG's team entered this for you.": 'MDG ടീം ഇത് നിങ്ങൾക്കായി രേഖപ്പെടുത്തി.',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG വാഹനം പരിശോധിച്ചത് ഇല്ല, ക്ലെയിം ഫയൽ ചെയ്തത് ഇല്ല.',
  'For any change, speak to your IndianOil sales officer.':
    'എന്ത് മാറ്റത്തിനും നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'Tanker came short by {n}': 'ടാങ്കർ {n} കുറവായി വന്നു',
  'Tanker came short': 'ടാങ്കർ കുറവായി വന്നു',
  'Speak to your IndianOil sales officer.': 'നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  'Tanker receipt: check the shortage on the portal':
    'ടാങ്കർ ലഭിച്ചത്: കുറവ് പോർട്ടലിൽ പരിശോധിക്കൂ',
  'We could not read the shortage figure. We are looking too.':
    'കുറവിന്റെ കണക്ക് ഞങ്ങൾക്ക് വായിക്കാൻ കഴിഞ്ഞിട്ട് ഇല്ല. ഞങ്ങളും നോക്കുന്നുണ്ട്.',
  'Tanker {v}: received, no shortage': 'ടാങ്കർ {v}: ലഭിച്ചു, കുറവ് ഇല്ല',
  'Tanker {v}: {n} short': 'ടാങ്കർ {v}: {n} കുറവ്',
  'Tanker {v}: check the portal for shortage': 'ടാങ്കർ {v}: കുറവിനായി പോർട്ടൽ പരിശോധിക്കൂ',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ടാങ്കർ ലഭിച്ചത് (IndianOil പോർട്ടലിൽ അക്നോളജ്മെന്റ് നൽകിയത്)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'ഡീലറുടെ പറച്ചിൽ പ്രകാരമാണ് MDG ടീം ഇത് രേഖപ്പെടുത്തിയത്. MDG വാഹനം പരിശോധിച്ചത് ഇല്ല, ക്ലെയിം ഫയൽ ചെയ്തത് ഇല്ല.',
  Missed: 'വിട്ടുപോയി',
  Open: 'തുറന്നത്',
  'All {n} water checks are done.': 'വെള്ളത്തിന്റെ എല്ലാ {n} പരിശോധനകളും പൂർത്തിയായി.',
  'Water was checked in {done} of {total} windows.':
    '{total} വിൻഡോകളിൽ {done} എണ്ണത്തിൽ വെള്ളം പരിശോധിച്ചു.',
  'So far {done} of {total}. The day is not over.':
    'ഇതുവരെ {total}-ൽ {done}. ദിവസം തീർന്നിട്ട് ഇല്ല.',
  'The list of checks for this day is empty.': 'ഈ ദിവസത്തെ പരിശോധനകളുടെ പട്ടിക ശൂന്യമാണ്.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    'രേഖപ്പെടുത്തുന്നതിന് മുൻപ് 1 വിൻഡോ അടഞ്ഞു. ഒരു വിൻഡോ അതിന്റെ സ്വന്തം സമയത്ത് മാത്രം രേഖപ്പെടുത്താം, അതിനാൽ ഇപ്പോൾ ചെയ്യാൻ സാധ്യം അല്ല. നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട ആവശ്യം ഇല്ല. എന്തുകൊണ്ടാണെന്ന് ഞങ്ങൾ നോക്കുന്നു.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    'രേഖപ്പെടുത്തുന്നതിന് മുൻപ് {n} വിൻഡോകൾ അടഞ്ഞു. ഒരു വിൻഡോ അതിന്റെ സ്വന്തം സമയത്ത് മാത്രം രേഖപ്പെടുത്താം, അതിനാൽ ഇപ്പോൾ ചെയ്യാൻ സാധ്യം അല്ല. നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട ആവശ്യം ഇല്ല. എന്തുകൊണ്ടാണെന്ന് ഞങ്ങൾ നോക്കുന്നു.',
  'This is not final. It can change until the day ends.':
    'ഇത് അന്തിമം അല്ല. ദിവസം തീരുന്നത് വരെ ഇത് മാറാം.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} നിങ്ങളുടെ സ്വന്തം ജീവനക്കാർ രേഖപ്പെടുത്തി, ബാക്കി ഞങ്ങളുടെ സർവീസ് രേഖപ്പെടുത്തി.',
  'Last checked {when}': 'അവസാനം പരിശോധിച്ചത് {when}',
  'Pump hours {from} to {to}': 'പെട്രോൾ പമ്പ് സമയം {from} മുതൽ {to} വരെ',
  'Pump open round the clock': 'പെട്രോൾ പമ്പ് രാവും പകലും തുറന്നിരിക്കുന്നു',
  'Pump hours are not on the portal': 'പെട്രോൾ പമ്പ് സമയം പോർട്ടലിൽ ഇല്ല',
  'Time windows of the day': 'ദിവസത്തിലെ സമയ വിൻഡോകൾ',
  'so far': 'ഇതുവരെ',
  'done, {n} missed': 'പൂർത്തിയായി, {n} വിട്ടുപോയി',
  '1 water check was missed': 'വെള്ളത്തിന്റെ 1 പരിശോധന വിട്ടുപോയി',
  '{n} water checks were missed': 'വെള്ളത്തിന്റെ {n} പരിശോധനകൾ വിട്ടുപോയി',
  'It cannot be recorded now. You do not need to do anything.':
    'ഇപ്പോൾ രേഖപ്പെടുത്താൻ സാധ്യം അല്ല. നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട ആവശ്യം ഇല്ല.',
  'Check windows': 'പരിശോധനാ വിൻഡോകൾ',
  '1 missed': '1 വിട്ടുപോയി',
  '{n} missed': '{n} വിട്ടുപോയി',
  'Daily sales (DSR)': 'ദിവസേനയുള്ള വിൽപ്പന (DSR)',
  'See sales report': 'വിൽപ്പന റിപ്പോർട്ട് കാണൂ',
  'Stock variation': 'സ്റ്റോക്ക് വേരിയേഷൻ',
  'See stock variation': 'സ്റ്റോക്ക് വേരിയേഷൻ കാണൂ',
  'Tank stock': 'ടാങ്ക് സ്റ്റോക്ക്',
  'See tank stock': 'ടാങ്ക് സ്റ്റോക്ക് കാണൂ',
  'Next tanker plan': 'അടുത്ത ടാങ്കർ പ്ലാൻ',
  'See next tanker plan': 'അടുത്ത ടാങ്കർ പ്ലാൻ കാണൂ',
  'Tanker density': 'ടാങ്കർ സാന്ദ്രത',
  'See tanker density': 'ടാങ്കർ സാന്ദ്രത കാണൂ',
  'Tanker receipt': 'ടാങ്കർ രസീത്',
  'See tanker receipt': 'ടാങ്കർ രസീത് കാണൂ',
  'Fuel order': 'ഇന്ധന ഓർഡർ',
  'See fuel order': 'ഇന്ധന ഓർഡർ കാണൂ',
  'Credit & DOD': 'ക്രെഡിറ്റ് & DOD',
  'See Credit & DOD': 'ക്രെഡിറ്റ് & DOD കാണൂ',
  'Other ledger entries': 'മറ്റ് ലെഡ്ജർ എൻട്രികൾ',
  'See other ledger entries': 'മറ്റ് ലെഡ്ജർ എൻട്രികൾ കാണൂ',
  'Calibration subsidy': 'കാലിബ്രേഷൻ സബ്സിഡി',
  'See calibration subsidy': 'കാലിബ്രേഷൻ സബ്സിഡി കാണൂ',
  'Water checks': 'വെള്ളം പരിശോധനകൾ',
  'See water checks': 'വെള്ളം പരിശോധനകൾ കാണൂ',
  'Supply status': 'വിതരണ നില',
  'See supply status': 'വിതരണ നില കാണൂ',
  'See DU OTP': 'DU OTP വിവരം കാണൂ',
  'Declaration filed': 'ഡിക്ലറേഷൻ സമർപ്പിച്ചു',
  'See declaration filed': 'ഡിക്ലറേഷൻ സമർപ്പിച്ചത് കാണൂ',
  'Mock drill': 'മോക്ക് ഡ്രിൽ',
  'See mock drill': 'മോക്ക് ഡ്രിൽ കാണൂ',
  'Electrical audit': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ്',
  'See electrical audit': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് കാണൂ',
  'Papers running out': 'രേഖകൾ തീരാറായി',
  'See papers running out': 'രേഖകൾ തീരാറായത് കാണൂ',
  'News from MDG': 'MDG ൽ നിന്നുള്ള വാർത്തകൾ',
  'Open news from MDG': 'MDG ൽ നിന്നുള്ള വാർത്തകൾ തുറക്കൂ',
  'Sales & stock': 'വിൽപ്പനയും സ്റ്റോക്കും',
  Tanker: 'ടാങ്കർ',
  Money: 'പണം',
  'Water & supply': 'വെള്ളവും വിതരണവും',
  'Papers & filings': 'രേഖകളും സമർപ്പണങ്ങളും',
  All: 'എല്ലാം',
  Problem: 'പ്രശ്നം',
  'We are on it': 'ഞങ്ങൾ അത് നോക്കുന്നു',
  'All fine': 'എല്ലാം ശരി',
  Info: 'വിവരം',
  Pending: 'കാത്തിരിക്കുന്നു',
  'Carried forward': 'അടുത്തതിലേക്ക് കൊണ്ടുപോയി',
  confirmed: 'സ്ഥിരീകരിച്ചു',
  'Daily target': 'ദിവസത്തെ ലക്ഷ്യം',
  'Confirmation screenshots': 'സ്ഥിരീകരണ സ്ക്രീൻഷോട്ടുകൾ',
  Confirmation: 'സ്ഥിരീകരണം',
  'Darpan reports': 'Darpan റിപ്പോർട്ടുകൾ',
  Day: 'ദിവസം',
  'Round the clock': 'രാവും പകലും',
  'and 1 more dispenser': 'കൂടാതെ 1 ഡിസ്പെൻസർ കൂടി',
  'Add your manager': 'നിങ്ങളുടെ മാനേജരെ ചേർക്കൂ',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    '"നിങ്ങളുടെ ടീം" എന്നതിൽ പേര്, മൊബൈൽ നമ്പർ, താൽക്കാലിക പാസ്വേഡ് എന്നിവ നൽകി നിങ്ങളുടെ മാനേജറെ ചേർക്കൂ; ആദ്യമായി സൈൻ ഇൻ ചെയ്യുമ്പോൾ അവർ സ്വന്തം പാസ്വേഡ് തിരഞ്ഞെടുക്കും. ഒരു പെട്രോൾ പമ്പിന് ഒന്നിൽ കൂടുതൽ മാനേജർമാർ ഉണ്ടാകാം.',
  'Adding your manager': 'മാനേജരെ ചേർക്കുന്നു',
  'Settings, then Your team': 'സെറ്റിംഗ്സ്, പിന്നെ നിങ്ങളുടെ ടീം',
  'Name, mobile, temporary password': 'പേര്, മൊബൈൽ, താൽക്കാലിക പാസ്വേഡ്',
  'The manager signs in': 'മാനേജർ ലോഗിൻ ചെയ്യുന്നു',
  'Choosing a new password': 'പുതിയ പാസ്വേഡ് തിരഞ്ഞെടുക്കുന്നത്',
  'The manager chat': 'മാനേജർ ചാറ്റ്',
  'More than one manager': 'ഒന്നിലധികം മാനേജർമാർ',
  'Any question': 'ഏത് ചോദ്യവും',
  'How Dealer Kavach works': 'Dealer Kavach എങ്ങനെ പ്രവർത്തിക്കുന്നു',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'ദൈനംദിന ആപ്പിന്റെ ഒരു പരിചയം: ഇന്നത്തെ പേജ്, മൂന്ന് ബട്ടണുകൾ, ഞങ്ങളുടെ ടീമുമായുള്ള ചാറ്റ്, സെറ്റപ്പ് സ്ട്രിപ്പ്, ചോദ്യങ്ങൾ ചോദിക്കൽ, ഫോട്ടോ അയയ്ക്കൂ ബട്ടൺ, റിപ്പോർട്ട് ബട്ടൺ, റിപ്പോർട്ടുകൾ ബട്ടൺ, സെറ്റിംഗ്സ്, പങ്കാളിയെ ചേർക്കൽ.',
  Welcome: 'സ്വാഗതം',
  'The app opens on Today': 'ആപ്പ് ഇന്ന് പേജിലാണ് തുറക്കുന്നത്',
  'The three buttons at the bottom': 'താഴെയുള്ള മൂന്ന് ബട്ടണുകൾ',
  'Chat: straight to our team': 'ചാറ്റ്: നേരെ ഞങ്ങളുടെ ടീമിലേക്ക്',
  'The strip at the top and the setup video': 'മുകളിലെ സ്ട്രിപ്പും സെറ്റപ്പ് വീഡിയോയും',
  'Type or speak': 'എഴുതൂ അല്ലെങ്കിൽ പറയൂ',
  'When you need a person, and where your question stands':
    'ഒരാളെ വേണ്ടപ്പോൾ, നിങ്ങളുടെ ചോദ്യം എവിടെ എത്തി',
  'When MDG asks you for something': 'MDG നിങ്ങളോട് എന്തെങ്കിലും ചോദിക്കുമ്പോൾ',
  'The report button': 'റിപ്പോർട്ട് ബട്ടൺ',
  'The Reports button and your pump today':
    'റിപ്പോർട്ടുകൾ ബട്ടണും ഇന്നത്തെ നിങ്ങളുടെ പെട്രോൾ പമ്പും',
  Settings: 'സെറ്റിംഗ്സ്',
  'Add your partner as another owner': 'നിങ്ങളുടെ പങ്കാളിയെ മറ്റൊരു ഉടമയായി ചേർക്കൂ',
  'Name, mobile and password, then send the invite':
    'പേര്, മൊബൈൽ, പാസ്വേഡ് എന്നിവ നൽകി ക്ഷണം അയയ്ക്കൂ',
  'In short': 'ചുരുക്കത്തിൽ',
  'Reports and chat basics': 'റിപ്പോർട്ടും ചാറ്റും: അടിസ്ഥാനങ്ങൾ',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'ദൈനംദിന ചാറ്റിന്റെ അടിസ്ഥാനങ്ങൾ: റിപ്പോർട്ട് ബട്ടൺ, ഷെയർ, പഴയ റിപ്പോർട്ടുകൾ, നിങ്ങൾ അയച്ച ഫോട്ടോകൾ, തിരയൽ, വോയ്സ് നോട്ടുകൾ, അടിക്കുറിപ്പോടെ ഫോട്ടോയോ രേഖയോ, ചാറ്റ് പേരിന് താഴെയുള്ള വരി.',
  'The report button: opens in the app': 'റിപ്പോർട്ട് ബട്ടൺ: ആപ്പിൽ തുറക്കുന്നു',
  'Share and Close': 'ഷെയറും ക്ലോസും',
  'Older reports: the Reports button': 'പഴയ റിപ്പോർട്ടുകൾ: റിപ്പോർട്ടുകൾ ബട്ടൺ',
  'Photos you sent: media, links and docs': 'നിങ്ങൾ അയച്ച ഫോട്ടോകൾ: മീഡിയ, ലിങ്കുകൾ, ഡോക്സ്',
  'Find by a word: Search': 'ഒരു വാക്ക് കൊണ്ട് കണ്ടെത്തൂ: തിരയൽ',
  'A voice note: hold the mic': 'വോയ്സ് നോട്ട്: മൈക്ക് അമർത്തിപ്പിടിക്കൂ',
  'A voice note, hands-free: tap the mic once':
    'വോയ്സ് നോട്ട്, കൈ ഒഴിച്ച്: മൈക്കിൽ ഒരു തവണ അമർത്തൂ',
  'A photo or a paper, with a caption': 'ഫോട്ടോയോ രേഖയോ, അടിക്കുറിപ്പോടെ',
  'Where your question stands: the line under the name':
    'നിങ്ങളുടെ ചോദ്യം എവിടെ എത്തി: പേരിന് താഴെയുള്ള വരി',
  'If you get stuck, write in the chat': 'കുടുങ്ങിയാൽ ചാറ്റിൽ എഴുതൂ',
  'Just three steps': 'വെറും മൂന്ന് ഘട്ടങ്ങൾ',
  'Install the app': 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യൂ',
  'First time: register': 'ആദ്യമായി: രജിസ്റ്റർ ചെയ്യൂ',
  'Already registered: sign in': 'ഇതിനകം രജിസ്റ്റർ ചെയ്തു: സൈൻ ഇൻ ചെയ്യൂ',
  'Forgot your password?': '"പാസ്വേഡ് മറന്നോ?"',
  'Press Sign in': 'സൈൻ ഇൻ അമർത്തൂ',
  'Allow notifications': 'അറിയിപ്പുകൾ അനുവദിക്കൂ',
  'The app is running': 'ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ട്',
  'If you need help': 'സഹായം വേണമെങ്കിൽ',
  'Send your last inspection report': 'നിങ്ങളുടെ അവസാന ഇൻസ്പെക്ഷൻ റിപ്പോർട്ട് അയയ്ക്കൂ',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL പെട്രോൾ പമ്പുകൾ: ലോഗിൻ കഴിഞ്ഞാൽ, അവസാനത്തെ ഇൻസ്പെക്ഷൻ റിപ്പോർട്ട് ചാറ്റിൽ MDG ചോദിക്കും. ഏത് പേജ്, ഫോട്ടോകളായോ PDF ആയോ എങ്ങനെ അയയ്ക്കാം, റിപ്പോർട്ട് തിരിച്ചയച്ചാൽ എന്തു ചെയ്യണം, അതിന് ശേഷം മാത്രം സേവനങ്ങൾ തുടങ്ങുന്നത് എന്തുകൊണ്ട്',
  'After the HPCL login, MDG asks for the report': 'HPCL ലോഗിൻ കഴിഞ്ഞാൽ MDG റിപ്പോർട്ട് ചോദിക്കും',
  'The paper HPCL’s officer gave you': 'HPCL ഉദ്യോഗസ്ഥൻ നിങ്ങൾക്ക് തന്ന പേപ്പർ',
  'The page with the date, time, meters and tanks':
    'തീയതി, സമയം, മീറ്ററുകൾ, ടാങ്കുകൾ എന്നിവയുള്ള പേജ്',
  'Send photo, or Choose file for a PDF': 'ഫോട്ടോ അയയ്ക്കൂ, അല്ലെങ്കിൽ PDF-ന് ഫയൽ തിരഞ്ഞെടുക്കൂ',
  'The whole page, a clear photo; + for more pages':
    'പേജ് മുഴുവൻ, വ്യക്തമായ ഫോട്ടോ; കൂടുതൽ പേജുകൾക്ക് +',
  'Sent, MDG is checking': 'അയച്ചു, MDG പരിശോധിക്കുന്നു',
  'The services start only after the report': 'റിപ്പോർട്ടിന് ശേഷം മാത്രമേ സേവനങ്ങൾ തുടങ്ങൂ',
  'We remind you; ask anything in the chat': 'ഞങ്ങൾ ഓർമ്മിപ്പിക്കും; എന്തും ചാറ്റിൽ ചോദിക്കൂ',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'ചാറ്റിൽ MDG ഒരു Kavach ജോലിയുടെ ഫോട്ടോ ചോദിക്കും: ഫോട്ടോ അയയ്ക്കൂ അമർത്തി വ്യക്തമായ ചിത്രം എടുക്കൂ, MDG ടീം അത് പരിശോധിക്കും, എന്തെങ്കിലും കുറവുണ്ടെങ്കിൽ കാരണത്തോടെ തിരിച്ചയയ്ക്കും.',
  'MDG asks for the photo here': 'ഫോട്ടോ MDG ഇവിടെ ചോദിക്കും',
  'How to take a clear photo': 'വ്യക്തമായ ഫോട്ടോ എങ്ങനെ എടുക്കാം',
  "MDG's team checks it": 'MDG ടീം പരിശോധിക്കും',
  'If something is missing': 'എന്തെങ്കിലും കുറവുണ്ടെങ്കിൽ',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: പെട്രോൾ പമ്പ് തുടങ്ങാൻ സഹായം',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ഒരു പെട്രോൾ പമ്പ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുകയാണോ? ആപ്പ് എടുക്കുന്നത്, 'I want to open a petrol pump' തിരഞ്ഞെടുക്കുന്നത്, ചെറിയ ഫോം, മാസം ₹199 + GST പ്ലാൻ (പേയ്മെന്റ് വിവരങ്ങൾ WhatsApp-ലും SMS-ലും), ചാറ്റിൽ എന്തും ചോദിക്കുന്നത്, പ്ലാൻ പേജ്, Dealer Kavach-ലേക്ക് മാറുന്നത്.",
  'Planning a petrol pump?': 'പെട്രോൾ പമ്പ് തുടങ്ങാൻ ആലോചിക്കുന്നുണ്ടോ?',
  'Get the app': 'ആപ്പ് നേടൂ',
  'Choose on the first screen': 'ആദ്യ സ്ക്രീനിൽ തിരഞ്ഞെടുക്കൂ',
  'The short form': 'ചെറിയ ഫോം',
  'State, district and a few easy questions': 'സംസ്ഥാനം, ജില്ല, കുറച്ച് എളുപ്പമുള്ള ചോദ്യങ്ങൾ',
  '₹199 + GST a month, details on WhatsApp and SMS':
    'മാസം ₹199 + GST, വിവരങ്ങൾ WhatsApp-ലും SMS-ലും',
  'Get the payment details again': 'പേയ്മെന്റ് വിവരങ്ങൾ വീണ്ടും വാങ്ങൂ',
  'Ask anything in the chat': 'ചാറ്റിൽ എന്തും ചോദിക്കൂ',
  'Answers based on the rule books': 'നിയമപുസ്തകങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ള ഉത്തരങ്ങൾ',
  'Hindi or English, any time': 'ഹിന്ദിയോ ഇംഗ്ലീഷോ, എപ്പോൾ വേണമെങ്കിലും',
  'Your plan page': 'നിങ്ങളുടെ പ്ലാൻ പേജ്',
  'When the pump opens: Dealer Kavach': 'പെട്രോൾ പമ്പ് തുറക്കുമ്പോൾ: Dealer Kavach',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ഒരു പെട്രോൾ പമ്പ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുകയാണോ? 'I want to open a petrol pump' തിരഞ്ഞെടുക്കുന്നത്, ചെറിയ ഫോം, മാസം ₹199 + GST പ്ലാൻ (പേയ്മെന്റ് വിവരങ്ങൾ WhatsApp-ലും SMS-ലും), ചാറ്റിൽ എന്തും ചോദിക്കുന്നത്, പ്ലാൻ പേജ്, Dealer Kavach-ലേക്ക് മാറുന്നത്.",
  "The manager's first day": 'മാനേജരുടെ ആദ്യ ദിവസം',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'പുതിയ മാനേജർക്ക്: സൈൻ ഇൻ ചെയ്യൂ (രജിസ്റ്റർ ചെയ്യരുത്), നിങ്ങളുടെ സ്വന്തം പാസ്വേഡ്, Today പേജ്, മാനേജർ ചാറ്റ്, റിപ്പോർട്ട് ബട്ടൺ, ഫോട്ടോയോ രേഖയോ അയയ്ക്കുന്നത്, സെറ്റിങ്സ്.',
  'Sign in (do not register)': 'സൈൻ ഇൻ ചെയ്യൂ (രജിസ്റ്റർ ചെയ്യരുത്)',
  'Choose your own password': 'നിങ്ങളുടെ സ്വന്തം പാസ്വേഡ് തിരഞ്ഞെടുക്കൂ',
  'The Today page and the three buttons': 'ഇന്ന് പേജും മൂന്ന് ബട്ടണുകളും',
  'Your one chat: the Manager chat': 'നിങ്ങളുടെ ഒരു ചാറ്റ്: മാനേജർ ചാറ്റ്',
  'When MDG asks for a photo or a paper': 'MDG ഫോട്ടോയോ രേഖയോ ചോദിക്കുമ്പോൾ',
  'Settings: account, language, help videos': 'സെറ്റിങ്സ്: അക്കൗണ്ട്, ഭാഷ, സഹായ വീഡിയോകൾ',
  'How to send MDG your papers and licences':
    'MDG-ക്ക് നിങ്ങളുടെ രേഖകളും ലൈസൻസുകളും എങ്ങനെ അയയ്ക്കാം',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG ചാറ്റിൽ ഒരു രേഖ ചോദിക്കും: ഫോട്ടോയോ PDF-ഓ അയയ്ക്കൂ, ഒന്ന് തീരുന്നതിനു മുൻപ് MDG ഓർമ്മിപ്പിക്കും',
  'MDG keeps your papers and licences': 'MDG നിങ്ങളുടെ രേഖകളും ലൈസൻസുകളും സൂക്ഷിക്കുന്നു',
  'We ask for a paper in the chat': 'ഞങ്ങൾ ചാറ്റിൽ ഒരു രേഖ ചോദിക്കുന്നു',
  'Tap Send photo, take a clear photo': 'ഫോട്ടോ അയയ്ക്കുക അമർത്തൂ, വ്യക്തമായ ഫോട്ടോ എടുക്കൂ',
  'Sent, then received': 'അയച്ചു, പിന്നെ ലഭിച്ചു',
  'We remind you before the date runs out': 'തീയതി തീരുന്നതിനു മുൻപ് ഞങ്ങൾ ഓർമ്മിപ്പിക്കും',
  'Any question, ask in chat': 'ഏത് ചോദ്യവും ചാറ്റിൽ ചോദിക്കൂ',
  'Payments & receipts: your bills, receipts and GST invoices':
    'പേയ്മെന്റുകളും രസീതുകളും: നിങ്ങളുടെ ബില്ലുകൾ, രസീതുകൾ, GST ഇൻവോയ്സുകൾ',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'നിങ്ങളുടെ ബില്ലുകൾ ആപ്പിൽ എവിടെയാണ്: സെറ്റിങ്സിലെ പേയ്മെന്റുകളും രസീതുകളും (ഉടമയ്ക്ക് മാത്രം), ഓരോ ബില്ലും ഏത് നിലയിലാണ്, പൂർത്തിയായ ബില്ലിന്റെ രസീത്, അതിന്റെ GST ഇൻവോയ്സ് തുറക്കുന്നതും ഡൗൺലോഡ് ചെയ്യുന്നതും.',
  'Settings → Payments & receipts (owner only)':
    'സെറ്റിങ്സ് → പേയ്മെന്റുകളും രസീതുകളും (ഉടമ മാത്രം)',
  'Your bills and where each one stands': 'നിങ്ങളുടെ ബില്ലുകളും ഓരോന്നിന്റെ നിലയും',
  'Open a bill that is done: the receipt': 'പൂർത്തിയായ ബിൽ തുറക്കൂ: രസീത്',
  'The GST invoice and Download': 'GST ഇൻവോയ്സും ഡൗൺലോഡും',
  'If the invoice says it is being prepared': 'ഇൻവോയ്സ് തയ്യാറാകുന്നു എന്ന് കണ്ടാൽ',
  'Adding a warrior': 'ഒരു വാരിയറെ ചേർക്കുന്നു',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിൽ ജോലി ചെയ്യുന്നവരെ (വാരിയർമാർ) ആപ്പിൽ ചേർക്കൂ: പേര് എഴുതൂ, വേണമെങ്കിൽ ഫോണും റോളും, എന്നിട്ട് സേവ് ചെയ്യൂ',
  'Who the warriors are': 'ആരാണ് വാരിയർമാർ',
  'Open Warriors & points': 'വാരിയർമാരും പോയിന്റുകളും തുറക്കൂ',
  'Tap Add warrior': 'വാരിയറെ ചേർക്കുക അമർത്തൂ',
  "Type the warrior's name": 'വാരിയറുടെ പേര് എഴുതൂ',
  'Phone and role (optional)': 'ഫോണും റോളും (നിർബന്ധമില്ല)',
  'Save the warrior': 'വാരിയറെ സേവ് ചെയ്യൂ',
  'The warrior is added': 'വാരിയറെ ചേർത്തു',
  'Adding more warriors': 'കൂടുതൽ വാരിയർമാരെ ചേർക്കുന്നു',
  'Giving staff points and submitting them': 'ജീവനക്കാർക്ക് പോയിന്റ് നൽകി സമർപ്പിക്കുന്നു',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'Warriors & points-ൽ: ആരാണ് ജോലി ചെയ്തതെന്നും എന്താണ് ചെയ്തതെന്നും തിരഞ്ഞെടുക്കൂ (ഓരോ വരിയിലും പോയിന്റ് കാണാം), ലിസ്റ്റിൽ ചേർക്കൂ, എന്നിട്ട് പേപ്പർ രേഖയുടെ ഫോട്ടോയോടൊപ്പം സമർപ്പിക്കൂ. സമർപ്പിച്ചാൽ മാത്രമേ പോയിന്റുകൾ ബോർഡിൽ ചേരൂ; സമർപ്പിച്ച ലിസ്റ്റ് ആപ്പിൽ മാറ്റാൻ കഴിയില്ല.',
  'Open Warriors & points in Settings': 'സെറ്റിങ്സിൽ വാരിയർമാരും പോയിന്റുകളും തുറക്കൂ',
  'Give points: who did the work': 'പോയിന്റ് നൽകൂ: ജോലി ചെയ്തത് ആര്',
  'Pick what they did, the points beside each':
    'അവർ ചെയ്തത് തിരഞ്ഞെടുക്കൂ, ഓരോന്നിനും അരികിൽ പോയിന്റുകൾ',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "അത് ചെയ്ത എല്ലാവരും, 'മറ്റുള്ളവ' ജോലിക്ക് ഒരു വിവരണം, ലിസ്റ്റിലേക്ക് ചേർക്കൂ",
  'Pending submission: the list waits': 'സമർപ്പണം ബാക്കി: ലിസ്റ്റ് കാത്തിരിക്കുന്നു',
  'Final submit, with a photo of the paper record': 'അവസാന സമർപ്പണം, കടലാസ് രേഖയുടെ ഫോട്ടോയോടൊപ്പം',
  'Points join the board once submitted': 'സമർപ്പിച്ചാൽ പോയിന്റുകൾ ബോർഡിൽ ചേരും',
  'Why we need your login': 'ഞങ്ങൾക്ക് നിങ്ങളുടെ ലോഗിൻ എന്തിന് വേണം',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'ബിൽ വിലാസം സേവ് ചെയ്താൽ ഉടനെ ചാറ്റിൽ വരുന്ന ലോഗിൻ ബോക്സ്: രണ്ട് പോർട്ടലുകളുടെയും, SDMS-ന്റെയും IRAS-ന്റെയും, യൂസർ ഐഡിയും പാസ്വേഡും, അത് എങ്ങനെ സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു.',
  'Both portal logins': 'രണ്ട് പോർട്ടൽ ലോഗിനുകളും',
  'What each portal holds': 'ഓരോ പോർട്ടലിലും എന്തൊക്കെയുണ്ട്',
  "MDG's team works for you": 'MDG ടീം നിങ്ങൾക്കായി പ്രവർത്തിക്കുന്നു',
  'Everything arrives in this chat': 'എല്ലാം ഈ ചാറ്റിൽ എത്തും',
  'Your password is kept safe': 'നിങ്ങളുടെ പാസ്വേഡ് സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു',
  'The login box': 'ലോഗിൻ ബോക്സ്',
  'If you change the password': 'പാസ്വേഡ് മാറ്റിയാൽ',
  'The portal login box for BPCL and HPCL pumps':
    'BPCL, HPCL പെട്രോൾ പമ്പുകൾക്കുള്ള പോർട്ടൽ ലോഗിൻ ബോക്സ്',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'ബില്ലിന് തൊട്ടുപിന്നാലെ ചാറ്റിൽ വരുന്ന ബോക്സ്: BPCL പെട്രോൾ പമ്പിന് BPCL പോർട്ടലും BROMA/eConnect-ഉം, HPCL പെട്രോൾ പമ്പിന് HPCL പോർട്ടലും; അത് പൂരിപ്പിക്കുന്നത്, സേവ് ചെയ്യുന്നത്, പാസ്വേഡ് മാറിയാൽ എന്തു ചെയ്യണം.',
  'Right after the bill, the box arrives in the chat':
    'ബില്ലിന് തൊട്ടുപിന്നാലെ ചാറ്റിൽ ബോക്സ് വരും',
  'Which portals: BPCL two, HPCL one': 'ഏതൊക്കെ പോർട്ടലുകൾ: BPCL രണ്ട്, HPCL ഒന്ന്',
  'Fill in the user ID and password, then Save': 'യൂസർ ഐഡിയും പാസ്വേഡും നൽകി സേവ് ചെയ്യൂ',
  'Kept safe, never shown in the chat': 'സുരക്ഷിതമായി സൂക്ഷിക്കും, ചാറ്റിൽ ഒരിക്കലും കാണിക്കില്ല',
  'All logins in: the strip moves on': 'എല്ലാ ലോഗിനുകളും ആയി: സ്ട്രിപ്പ് അടുത്തതിലേക്ക് നീങ്ങും',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL പെട്രോൾ പമ്പ്: പിന്നെ അവസാന ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടിന്റെ ഫോട്ടോ',
  'Password changed? Press Change': 'പാസ്വേഡ് മാറ്റിയോ? മാറ്റുക അമർത്തൂ',
  'Settings: profile, password, language and log out':
    'സെറ്റിങ്സ്: പ്രൊഫൈൽ, പാസ്വേഡ്, ഭാഷ, ലോഗ് ഔട്ട്',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'സെറ്റിങ്സിൽ എന്തൊക്കെയുണ്ട്, എങ്ങനെ ഉപയോഗിക്കാം: നിങ്ങളുടെ പ്രൊഫൈൽ, പാസ്വേഡ് മാറ്റുന്നത്, ഭാഷ മാറ്റുന്നത്, അറിയിപ്പുകളുടെ വരി (ഓൺ, ഓഫ്, ഇതുവരെ ഓണാക്കിയിട്ടില്ല), ഒന്നിൽ കൂടുതൽ ഉണ്ടെങ്കിൽ പെട്രോൾ പമ്പ് മാറുന്നത്, ലോഗ് ഔട്ട് ചെയ്യുന്നത്.',
  'Open Settings and see your profile': 'സെറ്റിങ്സ് തുറന്ന് നിങ്ങളുടെ പ്രൊഫൈൽ കാണൂ',
  'Change your password: Account': 'പാസ്വേഡ് മാറ്റൂ: അക്കൗണ്ട്',
  'Change the language': 'ഭാഷ മാറ്റൂ',
  'The notifications row': 'അറിയിപ്പുകളുടെ വരി',
  'More than one pump: Switch pump': 'ഒന്നിലധികം പെട്രോൾ പമ്പ്: പമ്പ് മാറ്റൂ',
  'Log out': 'ലോഗ് ഔട്ട്',
  'Your setup, step by step': 'നിങ്ങളുടെ സെറ്റപ്പ്, ഘട്ടം ഘട്ടമായി',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'ഈ ചാറ്റിലെ അഞ്ച് സെറ്റപ്പ് ഘട്ടങ്ങൾ: കമ്പനി, ബിൽ വിലാസം, പേയ്മെന്റ്, ലോഗിനുകൾ, തുടക്കം. ബിൽ വിലാസം സേവ് ചെയ്താൽ ബിൽ വരും, പേയ്മെന്റിനായി ഒന്നും കാത്തിരിക്കില്ല: ലോഗിൻ ഘട്ടം ഉടനെ തുറക്കും. കുടുങ്ങിയോ? ഒരു ഘട്ടം ഫോണിൽ നിങ്ങളോടൊപ്പം ടീം പൂരിപ്പിച്ചു തരും.',
  'You are registered': 'നിങ്ങൾ രജിസ്റ്റർ ചെയ്തു',
  'The strip at the top': 'മുകളിലെ സ്ട്രിപ്പ്',
  'Step 1: Company': 'ഘട്ടം 1: കമ്പനി',
  'Step 2: Bill address': 'ഘട്ടം 2: ബിൽ വിലാസം',
  'Step 3: Payment': 'ഘട്ടം 3: പേയ്മെന്റ്',
  'Step 4: Logins': 'ഘട്ടം 4: ലോഗിനുകൾ',
  'Last step: Start': 'അവസാന ഘട്ടം: തുടങ്ങൂ',
  'If a step waits or you get stuck': 'ഒരു ഘട്ടം കാത്തിരിക്കുകയോ നിങ്ങൾ കുടുങ്ങുകയോ ചെയ്താൽ',
  'Credit & DOD: how much to deposit, and by when':
    'Credit & DOD: എത്ര തുക നിക്ഷേപിക്കണം, എപ്പോഴേക്ക്',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'നിക്ഷേപിക്കേണ്ട തുകയും അവസാന തീയതിയും: Today-ലെ ബാക്കി തുക ടൈൽ, പിന്നെ തുകയും തീയതിയും ബാക്കിയുള്ള ദിവസങ്ങളും ക്രെഡിറ്റ് പരിധി റിങ്ങും ഉള്ള റിപ്പോർട്ട്.',
  'How much to deposit, and by when': 'എത്ര തുക നിക്ഷേപിക്കണം, എപ്പോഴേക്ക്',
  'The amount, the date, the days left': 'തുക, തീയതി, ബാക്കിയുള്ള ദിവസങ്ങൾ',
  'Your credit limit: used and left': 'നിങ്ങളുടെ ക്രെഡിറ്റ് പരിധി: ഉപയോഗിച്ചത്, ബാക്കിയുള്ളത്',
  'Nothing to work out': 'കണക്കുകൂട്ടേണ്ട',
  'To start: your SDMS login': 'തുടങ്ങാൻ: നിങ്ങളുടെ SDMS ലോഗിൻ',
  'Ask it like this': 'ഇങ്ങനെ ചോദിക്കൂ',
  'Daily Sales Report (DSR)': 'ഡെയ്ലി സെയിൽസ് റിപ്പോർട്ട് (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'ഡെയ്ലി സെയിൽസ് റിപ്പോർട്ട് (DSR): ഇന്ന് പേജിലെ വിൽപ്പന ടൈൽ, ആപ്പിൽ തുറക്കുന്ന റിപ്പോർട്ട് (വിൽപ്പന, സ്റ്റോക്ക്, ലഭിച്ചത്, രജിസ്റ്ററിന്റെ സ്വന്തം പട്ടിക), ചാറ്റിലെ റിപ്പോർട്ട് ബട്ടൺ, ചാറ്റിൽ നിങ്ങൾക്ക് എന്തൊക്കെ ചോദിക്കാം എന്നിവ.',
  'The sales tile on Today': 'ഇന്ന് പേജിലെ വിൽപ്പന ടൈൽ',
  'The report: sales, stock, received': 'റിപ്പോർട്ട്: വിൽപ്പന, സ്റ്റോക്ക്, ലഭിച്ചത്',
  "The register's own table": 'രജിസ്റ്ററിന്റെ സ്വന്തം പട്ടിക',
  'The report button in the chat': 'ചാറ്റിലെ റിപ്പോർട്ട് ബട്ടൺ',
  'The team does the rest': 'ബാക്കി ടീം ചെയ്യും',
  'Fuel orders from the chat': 'ചാറ്റിൽ നിന്ന് ഫ്യൂവൽ ഓർഡറുകൾ',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'ചാറ്റിൽ ടാങ്കർ ലോഡ് ഓർഡർ ചെയ്യുക, റദ്ദാക്കുക: ഇല്ലാത്തത് മാത്രം ഞങ്ങൾ ചോദിക്കും, മുഴുവൻ ഓർഡറും നിങ്ങൾക്ക് തിരിച്ച് എഴുതി കാണിക്കും, നിങ്ങളുടെ അതെ ലഭിക്കുന്നതിനു മുൻപ് ഒന്നും ഓർഡർ ചെയ്യില്ല.',
  'Order in the chat': 'ചാറ്റിൽ ഓർഡർ ചെയ്യൂ',
  'We ask only what is missing': 'കുറവുള്ളത് മാത്രം ഞങ്ങൾ ചോദിക്കും',
  'Your own tanker or a hired one': 'സ്വന്തം ടാങ്കർ അല്ലെങ്കിൽ വാടകയ്ക്കെടുത്തത്',
  'The whole order is written back to you': 'ഓർഡർ മുഴുവനായി നിങ്ങൾക്ക് തിരിച്ചെഴുതി അയയ്ക്കും',
  'Nothing is placed without your yes': 'നിങ്ങളുടെ അതെ ഇല്ലാതെ ഒന്നും ഓർഡർ ചെയ്യില്ല',
  'After the yes': 'അതെ എന്ന് പറഞ്ഞ ശേഷം',
  'When a load is already in': 'ലോഡ് ഇതിനകം എത്തിയിട്ടുണ്ടെങ്കിൽ',
  'The tanker number comes to the chat': 'ടാങ്കർ നമ്പർ ചാറ്റിൽ വരും',
  'Cancelling, the same way': 'റദ്ദാക്കലും ഇതേ രീതിയിൽ',
  'If the order is refused': 'ഓർഡർ നിരസിച്ചാൽ',
  'Say it like this': 'ഇങ്ങനെ പറയൂ',
  'Load planner': 'ലോഡ് പ്ലാനർ',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'അടുത്ത ടാങ്കർ എപ്പോൾ ഓർഡർ ചെയ്യണം: Today-ൽ നിന്നും ചാറ്റ് ബട്ടണിൽ നിന്നുമുള്ള അടുത്ത ടാങ്കർ റിപ്പോർട്ട്, ഇന്ന് ഓർഡർ ചെയ്യണോ, ഏത് ഇന്ധനം, ഓരോ കമ്പാർട്ട്മെന്റിലും എത്ര ലിറ്റർ വരും, വരും ദിവസങ്ങളിലെ പ്ലാൻ, ചാറ്റിൽ ചോദിക്കുന്നത്.',
  'When to order the next tanker': 'അടുത്ത ടാങ്കർ എപ്പോൾ ഓർഡർ ചെയ്യണം',
  'It goes with the daily sales report': 'ഇത് ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ടിനൊപ്പം വരും',
  'The Next tanker button in the chat': 'ചാറ്റിലെ അടുത്ത ടാങ്കർ ബട്ടൺ',
  'Which fuel in each compartment': 'ഓരോ അറയിലും ഏത് ഇന്ധനം',
  'The plan for the coming days': 'വരും ദിവസങ്ങളിലെ പ്ലാൻ',
  'Order by it': 'ഇത് നോക്കി ഓർഡർ ചെയ്യൂ',
  'Stock in your tanks': 'നിങ്ങളുടെ ടാങ്കുകളിലെ സ്റ്റോക്ക്',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'പുതിയ സേവനം: നിങ്ങളുടെ ടാങ്കുകളിൽ എത്ര ഇന്ധനമുണ്ടെന്ന് ചോദിക്കാം. ചാറ്റിലെ ടാങ്ക് സ്റ്റോക്ക് ബട്ടൺ, ഓരോ ടാങ്കിലെയും ഇന്ധനവും വെള്ളവും കാണിക്കുന്ന റിപ്പോർട്ട്, റീഡിങ് എടുത്ത സമയം, ഉടമയ്ക്കും മാനേജർക്കും ചോദിക്കാം.',
  'New: stock in your tanks': 'പുതിയത്: നിങ്ങളുടെ ടാങ്കുകളിലെ സ്റ്റോക്ക്',
  'Ask in your own words': 'നിങ്ങളുടെ സ്വന്തം വാക്കുകളിൽ ചോദിക്കൂ',
  'Each tank, the water and the total': 'ഓരോ ടാങ്കും, വെള്ളവും, ആകെയും',
  'The time of the reading': 'റീഡിങ് എടുത്ത സമയം',
  'Owners and the manager': 'ഉടമകളും മാനേജറും',
  'RO supply status': 'RO സപ്ലൈ നില',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിലേക്കുള്ള സപ്ലൈ തുറന്നിട്ടുണ്ടോ: ഇന്നിലെ ശ്രദ്ധിക്കേണ്ടത് കാർഡ്, നിലയും ഗേറ്റും കാണിക്കുന്ന റിപ്പോർട്ട്, ബാക്കിയുള്ളതും ചെയ്യേണ്ടതും, കുഴപ്പമില്ലാത്തതിന് ടിക്ക്, ചാറ്റിൽ ചോദിക്കാനുള്ള സൗകര്യം.',
  'It goes with the tank water checks': 'ഇത് ടാങ്ക് വെള്ള പരിശോധനകൾക്കൊപ്പം വരും',
  'The report: the state at the top': 'റിപ്പോർട്ട്: മുകളിൽ നില',
  'What is pending and what to do': 'ബാക്കിയുള്ളതും ചെയ്യേണ്ടതും',
  'What is fine has a tick': 'കുഴപ്പമില്ലാത്തതിന് ടിക്ക് ഉണ്ട്',
  'Tank water checks': 'ടാങ്ക് വെള്ള പരിശോധനകൾ',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ടാങ്ക് വെള്ളം പരിശോധന: ഓരോ പരിശോധനയ്ക്കും അതിന്റേതായ സമയമുണ്ട്, ഞങ്ങളുടെ ടീം അത് കൃത്യസമയത്ത് സമർപ്പിക്കും; Today-ലെ വെള്ളം ടൈൽ, ദിവസം മുഴുവനുമുള്ള റിപ്പോർട്ട് (രേഖപ്പെടുത്തിയതോ വിട്ടുപോയതോ), പോർട്ടൽ ലോഗിൻ, ചാറ്റിൽ ചോദിക്കുന്നത്.',
  'Every check has its own time': 'ഓരോ പരിശോധനയ്ക്കും അതിന്റേതായ സമയം',
  'Our team files it on time': 'ഞങ്ങളുടെ ടീം കൃത്യസമയത്ത് ഫയൽ ചെയ്യും',
  'The water tile on Today': 'ഇന്നിലെ വെള്ളത്തിന്റെ ടൈൽ',
  "The report: the day's record": 'റിപ്പോർട്ട്: ദിവസത്തെ രേഖ',
  'What it needs: the SDMS login': 'ഇതിന് വേണ്ടത്: SDMS ലോഗിൻ',
  'Reading your stock variation sheet': 'നിങ്ങളുടെ സ്റ്റോക്ക് വ്യതിയാന ഷീറ്റ് വായിക്കുന്നത്',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'ദിവസേനയുള്ള റിപ്പോർട്ടിനൊപ്പം വരുന്ന സ്റ്റോക്ക് വ്യത്യാസ റിപ്പോർട്ട് വായിക്കുന്നത്: ഏത് ഇന്ധനത്തിൽ കുറവുണ്ട്, ഏത് ശരിയാണ്, അനുവദിച്ച പരിധി ബാറും നിങ്ങൾ എവിടെയാണെന്നും, മൈനസും പ്ലസും, പരിധിക്ക് പുറത്താണെങ്കിൽ എന്തു ചെയ്യണം.',
  'The stock difference report': 'സ്റ്റോക്ക് വ്യത്യാസ റിപ്പോർട്ട്',
  'On top: which fuel, and the mark': 'മുകളിൽ: ഏത് ഇന്ധനം, പിന്നെ അടയാളം',
  'The bar: the permitted band and where you are': 'ബാർ: അനുവദിച്ച പരിധിയും നിങ്ങൾ എവിടെയാണെന്നും',
  'Minus is short, plus is over': 'മൈനസ് കുറവ്, പ്ലസ് കൂടുതൽ',
  'What to do when it is outside the limit': 'പരിധിക്ക് പുറത്താണെങ്കിൽ എന്തു ചെയ്യണം',
  'Tell the team in the chat': 'ചാറ്റിൽ ടീമിനോട് പറയൂ',
  'Do not stay quiet': 'മിണ്ടാതിരിക്കരുത്',
  'What MDG does for your pump': 'നിങ്ങളുടെ പെട്രോൾ പമ്പിനായി MDG ചെയ്യുന്നത്',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG-യുടെ ടീം ഓരോ ദിവസവും പെട്രോൾ പമ്പിനായി ചെയ്യുന്നത് ഒറ്റനോട്ടത്തിൽ: വിൽപ്പന റിപ്പോർട്ടും സ്റ്റോക്ക് വ്യത്യാസവും, Credit, DOD, വെള്ളം പരിശോധന, ടാങ്കറുകൾ, സപ്ലൈ, രേഖകളുടെയും ലൈസൻസിന്റെയും ഓർമ്മപ്പെടുത്തലുകൾ, Kavach പരിശോധനകൾ. എല്ലാം Today-ലും റിപ്പോർട്ട് ബട്ടണിലും ചാറ്റിലും.',
  "MDG's team does the daily work": 'ദിവസേനയുള്ള ജോലി MDG-യുടെ ടീം ചെയ്യും',
  'Everything comes to you': 'എല്ലാം നിങ്ങളുടെ അടുത്ത് എത്തും',
  'The sales report and the stock difference': 'വിൽപ്പന റിപ്പോർട്ടും സ്റ്റോക്ക് വ്യത്യാസവും',
  'Water checks, on time': 'വെള്ള പരിശോധനകൾ, കൃത്യസമയത്ത്',
  'Tankers: the plan and the density': 'ടാങ്കറുകൾ: പ്ലാനും സാന്ദ്രതയും',
  'Whether supply is open': 'സപ്ലൈ തുറന്നിട്ടുണ്ടോ എന്ന്',
  'Papers, licences and Kavach': 'രേഖകൾ, ലൈസൻസുകൾ, Kavach',
  'Ask anything': 'എന്തും ചോദിക്കൂ',
  "What's new in the app": 'ആപ്പിൽ പുതിയതെന്താണ്',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ആപ്പ് ഇപ്പോൾ ഇന്ന് പേജിലാണ് തുറക്കുന്നത്: നിങ്ങളുടെ ജോലി, ശ്രദ്ധിക്കേണ്ടത്, ഇന്ന് നിങ്ങളുടെ പമ്പ്. ചാറ്റിൽ റിപ്പോർട്ട് ആപ്പിനുള്ളിൽ തുറക്കുന്ന ഒരു റിപ്പോർട്ട് ബട്ടൺ, ഷെയർ, ക്ലോസ്, താഴെ മൂന്ന് ടാബുകൾ: ഇന്ന്, ചാറ്റുകൾ, റിപ്പോർട്ടുകൾ.',
  'Your work, one at a time': 'നിങ്ങളുടെ ജോലി, ഓരോന്നായി',
  'Needs a look': 'ശ്രദ്ധിക്കേണ്ടത്',
  'Your pump today': 'ഇന്ന് നിങ്ങളുടെ പമ്പ്',
  'The sales report table': 'വിൽപ്പന റിപ്പോർട്ട് പട്ടിക',
  'The three tabs': 'മൂന്ന് ടാബുകൾ',
  'The letterhead for the letter of authorization': 'അധികാരപത്രത്തിനുള്ള ലെറ്റർഹെഡ്',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'ഓരോ വർക്ക് പെർമിറ്റിനും ഒപ്പം വരുന്ന അനുമതി കത്ത് MDG എഴുതി സമർപ്പിക്കും; നിങ്ങൾ ഒന്നും ഒപ്പിടേണ്ടതില്ല. ആദ്യമായി ലെറ്റർഹെഡ് തിരഞ്ഞെടുക്കൂ: നിങ്ങളുടെ സ്വന്തം ഒഴിഞ്ഞ ഷീറ്റിന്റെ ഫോട്ടോ, അല്ലെങ്കിൽ MDG-യുടെ സ്വന്തം. ഒരിക്കൽ മാത്രം തിരഞ്ഞെടുത്താൽ മതി.',
  'MDG writes the letter, you sign nothing': 'MDG കത്ത് എഴുതും, നിങ്ങൾ ഒന്നും ഒപ്പിടേണ്ട',
  'Choose the letterhead, once': 'ലെറ്റർഹെഡ് തിരഞ്ഞെടുക്കൂ, ഒരു തവണ മാത്രം',
  'A photo of your own letterhead': 'നിങ്ങളുടെ സ്വന്തം ലെറ്റർഹെഡിന്റെ ഫോട്ടോ',
  "MDG's letterhead": 'MDG-യുടെ ലെറ്റർഹെഡ്',
  'You choose only once': 'നിങ്ങൾ ഒരു തവണ മാത്രമേ തിരഞ്ഞെടുക്കേണ്ടതുള്ളൂ',
  'This outlet is not active any more.': 'ഈ പെട്രോൾ പമ്പ് ഇനി സജീവമല്ല.',
  'This account is no longer active.': 'ഈ അക്കൗണ്ട് ഇനി സജീവമല്ല.',
  'That report just changed. Try again.': 'ആ റിപ്പോർട്ട് ഇപ്പോൾ മാറി. വീണ്ടും ശ്രമിക്കൂ.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'ഇപ്പോൾ പൂരിപ്പിക്കാൻ ഒന്നുമില്ല: മാസം മാറി, ആകെ തുക മാസം മുഴുവനും ഉൾപ്പെടുന്നു.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1-ാം തീയതി മുതൽ {days}-ാം തീയതി വരെ വിറ്റ ലിറ്റർ 0 മുതൽ {max} വരെയുള്ള ഒരു സംഖ്യയായി നൽകൂ.',
  'The figure could not be saved to the DSR settings.':
    'ഈ കണക്ക് DSR ക്രമീകരണങ്ങളിൽ സേവ് ചെയ്യാനായില്ല.',
  'That DU has nothing pending any more.': 'ആ DU-വിന് ഇനി ഒന്നും ബാക്കിയില്ല.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'ഇത് ഇപ്പോൾ IndianOil-ലേക്ക് സമർപ്പിക്കുകയാണ്. ഒരു മിനിറ്റ് കാത്തിരിക്കൂ.',
  'Press “Do it for me” first.': 'ആദ്യം “എനിക്കായി ചെയ്യൂ” അമർത്തൂ.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'ഈ പെട്രോൾ പമ്പിന് ഞങ്ങളുടെ പക്കൽ ഇതുവരെ കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റ് ഇല്ല. അത് അപ്ലോഡ് ചെയ്യൂ, അല്ലെങ്കിൽ eMaaptaul-ൽ നിന്ന് എടുക്കൂ.',
  'Something is still missing. Fill every step first.':
    'ഇനിയും എന്തോ ബാക്കിയുണ്ട്. ആദ്യം എല്ലാ ഘട്ടങ്ങളും പൂരിപ്പിക്കൂ.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ഇവന്റ് {id}-ന്റെ OTP തീയതി പോർട്ടലിൽ നിന്ന് വായിക്കാൻ കഴിഞ്ഞില്ല, അതിനാൽ കാലിബ്രേഷൻ തീയതി അറിയില്ല. MDG ടീം ഇത് പരിശോധിക്കും.',
  'That file was not uploaded for this outlet. Upload it again.':
    'ആ ഫയൽ ഈ പെട്രോൾ പമ്പിനായി അപ്ലോഡ് ചെയ്തതല്ല. വീണ്ടും അപ്ലോഡ് ചെയ്യൂ.',
  'The upload did not arrive. Upload the file again.':
    'അപ്ലോഡ് എത്തിയില്ല. ഫയൽ വീണ്ടും അപ്ലോഡ് ചെയ്യൂ.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP acknowledgement സേവനം ഈ പെട്രോൾ പമ്പിൽ ചേർത്തിട്ടില്ല.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'ഈ പെട്രോൾ പമ്പിൽ DU OTP acknowledgement സേവനം തൽക്കാലം നിർത്തിവച്ചിരിക്കുന്നു.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ഇന്നോ ഇന്നലെയോ ഉള്ള ഡ്രിൽ മാത്രമേ രേഖപ്പെടുത്താനാകൂ. ദിവസം വീണ്ടും തിരഞ്ഞെടുക്കൂ.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'ഇന്നത്തെ ഡ്രിൽ രേഖപ്പെടുത്താൻ ഇപ്പോൾ നേരത്തെയാണ്. ഇന്നലെ തിരഞ്ഞെടുക്കൂ, അല്ലെങ്കിൽ രാവിലെ 10 മണിക്ക് ശേഷം വീണ്ടും ശ്രമിക്കൂ.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'ആ ഫോട്ടോ 5 MB-യിൽ കൂടുതലാണ്, IndianOil-ന്റെ പേജ് അത് സ്വീകരിക്കില്ല. ചെറിയതൊന്ന് അയയ്ക്കൂ.',
  'That file is not a picture. Send a photo of the drill.':
    'ആ ഫയൽ ചിത്രമല്ല. ഡ്രില്ലിന്റെ ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ആ ഫയൽ JPEG, PNG അല്ലെങ്കിൽ WebP ചിത്രമല്ല. ഡ്രില്ലിന്റെ ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'A mock drill report is already open for this outlet.':
    'ഈ പെട്രോൾ പമ്പിന് ഒരു മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഇതിനകം തുറന്നിട്ടുണ്ട്.',
  'There is no mock drill report open. Start one first.':
    'തുറന്ന മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഒന്നുമില്ല. ആദ്യം ഒന്ന് തുടങ്ങൂ.',
  'There is no mock drill report open.': 'തുറന്ന മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഒന്നുമില്ല.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'ഇത് ഇപ്പോൾ IndianOil-ന്റെ പോർട്ടലിൽ ഫയൽ ചെയ്യുകയാണ്. ഒരു മിനിറ്റ് കാത്തിരിക്കൂ.',
  'That report has already been sent. It cannot be changed now.':
    'ആ റിപ്പോർട്ട് ഇതിനകം അയച്ചു. ഇനി മാറ്റാൻ കഴിയില്ല.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil-ൽ ഒരു മോക്ക് ഡ്രിൽ റിപ്പോർട്ട് ഫീൽഡ് ഓഫീസറുടെ അംഗീകാരത്തിനായി ഇപ്പോൾത്തന്നെ കാത്തിരിക്കുന്നു, അതിനാൽ മറ്റൊന്ന് ഇപ്പോൾ ഫയൽ ചെയ്യാൻ കഴിയില്ല. ഞങ്ങൾ വീണ്ടും പരിശോധിക്കുകയാണ്; കുറച്ച് മിനിറ്റ് കഴിഞ്ഞ് ശ്രമിക്കൂ.',
  'The mock drill service is not switched on for this outlet.':
    'ഈ പെട്രോൾ പമ്പിന് മോക്ക് ഡ്രിൽ സേവനം ഓണാക്കിയിട്ടില്ല.',
  'The mock drill service is not attached to this outlet.':
    'ഈ പെട്രോൾ പമ്പിൽ മോക്ക് ഡ്രിൽ സേവനം ചേർത്തിട്ടില്ല.',
  'The mock drill service is paused for this outlet.':
    'ഈ പെട്രോൾ പമ്പിന് മോക്ക് ഡ്രിൽ സേവനം തൽക്കാലം നിർത്തിവച്ചിരിക്കുന്നു.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'ഈ പെട്രോൾ പമ്പിന് ഇതുവരെ ഒരു മോക്ക് ഡ്രില്ലും അംഗീകരിച്ചിട്ടില്ല. പുതിയത് തുടങ്ങൂ.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'ഈ റിപ്പോർട്ട് അവസാനത്തെ ഡ്രിൽ വീണ്ടും ഉപയോഗിക്കുന്നു. മറ്റൊരു അടിയന്തര സാഹചര്യം തിരഞ്ഞെടുക്കാൻ “പുതിയ തരം ഡ്രിൽ” തിരഞ്ഞെടുക്കൂ.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'ഈ റിപ്പോർട്ട് അവസാനത്തെ ഡ്രില്ലിന്റെ ഫോട്ടോകൾ വീണ്ടും ഉപയോഗിക്കുന്നു. പുതിയവ അയയ്ക്കാൻ “പുതിയ തരം ഡ്രിൽ” തിരഞ്ഞെടുക്കൂ.',
  'Pick which emergency you practised first.':
    'നിങ്ങൾ പരിശീലിച്ച അടിയന്തര സാഹചര്യം ആദ്യം തിരഞ്ഞെടുക്കൂ.',
  'Send both photos of the drill first ({n} are needed).':
    'ആദ്യം ഡ്രില്ലിന്റെ രണ്ട് ഫോട്ടോകളും അയയ്ക്കൂ ({n} വേണം).',
  'Say which day you did the drill first (today or yesterday).':
    'ഡ്രിൽ ചെയ്തത് ഏത് ദിവസമാണെന്ന് ആദ്യം പറയൂ (ഇന്ന് അല്ലെങ്കിൽ ഇന്നലെ).',
  'The scenario and both photos are needed first.': 'ആദ്യം സാഹചര്യവും രണ്ട് ഫോട്ടോകളും വേണം.',
  'The approved drill is gone. Start a new one.': 'അംഗീകരിച്ച ഡ്രിൽ ഇപ്പോഴില്ല. പുതിയത് തുടങ്ങൂ.',
  'There is no step before this one.': 'ഇതിന് മുമ്പുള്ള ഘട്ടമില്ല.',
  'That work permit is not here': 'ആ വർക്ക് പെർമിറ്റ് ഇവിടെ ഇല്ല',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'ഈ പെട്രോൾ പമ്പിന് വേണ്ടി വർക്ക് പെർമിറ്റുകൾ ഇഷ്യൂ ചെയ്യാൻ MDG ക്ക് ഇപ്പോൾ കഴിയില്ല (സേവനം തൽക്കാലം നിർത്തിവച്ചിരിക്കുന്നു, അല്ലെങ്കിൽ SDMS ലോഗിൻ പ്രവർത്തിക്കുന്നില്ല). ദയവായി SDMS ൽ നിങ്ങൾ തന്നെ ഇഷ്യൂ ചെയ്യൂ, അല്ലെങ്കിൽ ഈ ചാറ്റിൽ MDG ടീമിനോട് ചോദിക്കൂ.',
  'Finish the permit you are already filling in first.':
    'നിങ്ങൾ ഇപ്പോൾ പൂരിപ്പിച്ചുകൊണ്ടിരിക്കുന്ന പെർമിറ്റ് ആദ്യം പൂർത്തിയാക്കൂ.',
  'No such file': 'അങ്ങനെയൊരു ഫയൽ ഇല്ല',
  'No such complaint': 'അങ്ങനെയൊരു പരാതി ഇല്ല',
  'This one is not yours to answer': 'ഇതിന് ഉത്തരം നൽകേണ്ടത് നിങ്ങളല്ല',
  'That is not one of the choices': 'അത് തിരഞ്ഞെടുപ്പുകളിൽ ഒന്നല്ല',
  'Tell me what is still wrong': 'ഇനിയും എന്താണ് ശരിയാകാത്തതെന്ന് പറയൂ',
  'Pick one': 'ഒന്ന് തിരഞ്ഞെടുക്കൂ',
  'That does not fit the question': 'അത് ചോദ്യത്തിന് യോജിക്കുന്നില്ല',
  'Pick one of the buttons': 'ബട്ടണുകളിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ',
  'That is not in the summary': 'അത് സംഗ്രഹത്തിൽ ഇല്ല',
  'It is not on the portal yet': 'അത് ഇതുവരെ പോർട്ടലിൽ ഇല്ല',
  'I could not read that day': 'ആ ദിവസം എനിക്ക് വായിക്കാൻ കഴിഞ്ഞില്ല',
  'That day has not come yet': 'ആ ദിവസം ഇതുവരെ വന്നിട്ടില്ല',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ഒഴിച്ചിടാൻ കഴിയില്ല. ഒരു ഉത്തരം തിരഞ്ഞെടുക്കൂ.',
  '"{name}" — pick a state from the list.':
    '"{name}" — പട്ടികയിൽ നിന്ന് ഒരു സംസ്ഥാനം തിരഞ്ഞെടുക്കൂ.',
  '"{name}" — pick one of the choices.': '"{name}" — തിരഞ്ഞെടുപ്പുകളിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ.',
  '"{name}" — write an answer.': '"{name}" — ഒരു ഉത്തരം എഴുതൂ.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — ദയവായി {max} അക്ഷരങ്ങളിലോ അതിൽ കുറവോ ആക്കൂ.',
  '"{name}" — write a number.': '"{name}" — ഒരു സംഖ്യ എഴുതൂ.',
  '"{name}" — the number cannot be less than {min}.': '"{name}" — സംഖ്യ {min}-ൽ കുറയാൻ പാടില്ല.',
  '"{name}" — the number cannot be more than {max}.': '"{name}" — സംഖ്യ {max}-ൽ കൂടാൻ പാടില്ല.',
  '"{name}" — answer yes or no.': '"{name}" — അതെ അല്ലെങ്കിൽ അല്ല എന്ന് ഉത്തരം നൽകൂ.',
  '"{name}" — pick a real date.': '"{name}" — ശരിയായ ഒരു തീയതി തിരഞ്ഞെടുക്കൂ.',
  '"{name}" cannot be answered here.': '"{name}" ഇവിടെ ഉത്തരം നൽകാൻ കഴിയില്ല.',
  'One of these questions is not on the form any more. Please open the form again.':
    'ഈ ചോദ്യങ്ങളിൽ ഒന്ന് ഇനി ഫോമിൽ ഇല്ല. ദയവായി ഫോം വീണ്ടും തുറക്കൂ.',
  'DTO trade licence': 'DTO ട്രേഡ് ലൈസൻസ്',
  'Electrical audit compliance': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പാലനം',
  'Density register page': 'സാന്ദ്രത രജിസ്റ്റർ പേജ്',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'ആ ദിവസത്തെ സാന്ദ്രത രജിസ്റ്റർ പേജിന്റെ നിരപ്പായ ഒരു ഫോട്ടോ, തീയതിയും എല്ലാ വരികളും വായിക്കാവുന്ന രീതിയിൽ.',
  'Send this register page?': 'ഈ രജിസ്റ്റർ പേജ് അയയ്ക്കണോ?',
  'Fire NOC': 'ഫയർ NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ഫയർ NOC-യുടെ എല്ലാ പേജും, കാലാവധി തീരുന്ന തീയതി വ്യക്തമായി വായിക്കാവുന്ന രീതിയിൽ.',
  'Send your fire NOC?': 'നിങ്ങളുടെ ഫയർ NOC അയയ്ക്കണോ?',
  'A document MDG asked for': 'MDG ആവശ്യപ്പെട്ട ഒരു രേഖ',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG പറഞ്ഞ മുഴുവൻ പേപ്പറും നിരപ്പായി, നല്ല വെളിച്ചത്തിൽ ഫോട്ടോ എടുക്കൂ.',
  'Send this document?': 'ഈ രേഖ അയയ്ക്കണോ?',
  'Explosive (PESO) licence': 'എക്സ്പ്ലോസീവ് (PESO) ലൈസൻസ്',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO ലൈസൻസിന്റെ എല്ലാ പേജും, കാലാവധി തീരുന്ന തീയതി വ്യക്തമായി വായിക്കാവുന്ന രീതിയിൽ.',
  'Send your explosive licence?': 'നിങ്ങളുടെ എക്സ്പ്ലോസീവ് ലൈസൻസ് അയയ്ക്കണോ?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'ട്രേഡ് ലൈസൻസ് മുഴുവനായും, കാലാവധി തീരുന്ന തീയതി വ്യക്തമായി വായിക്കാവുന്ന രീതിയിൽ.',
  'Send your trade licence?': 'നിങ്ങളുടെ ട്രേഡ് ലൈസൻസ് അയയ്ക്കണോ?',
  'Weights & Measures licence': 'വെയ്റ്റ്സ് & മെഷേഴ്സ് ലൈസൻസ്',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'W&M ലൈസൻസ് മുഴുവനായും, കാലാവധി തീരുന്ന തീയതി വ്യക്തമായി വായിക്കാവുന്ന രീതിയിൽ.',
  'Send your Weights & Measures licence?': 'നിങ്ങളുടെ വെയ്റ്റ്സ് & മെഷേഴ്സ് ലൈസൻസ് അയയ്ക്കണോ?',
  'Signed calibration claim letter': 'ഒപ്പിട്ട കാലിബ്രേഷൻ ക്ലെയിം കത്ത്',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG അയച്ച കത്ത്, പ്രിന്റ് ചെയ്ത് ഉടമ ഒപ്പിട്ട് സീൽ വച്ചത് — മുഴുവൻ പേജും വ്യക്തമായി വായിക്കാവുന്ന രീതിയിൽ.',
  'Send the signed letter?': 'ഒപ്പിട്ട കത്ത് അയയ്ക്കണോ?',
  'Happy Independence Day': 'സ്വാതന്ത്ര്യദിനാശംസകൾ',
  'Happy Republic Day': 'റിപ്പബ്ലിക് ദിനാശംസകൾ',
  'Happy Diwali': 'ദീപാവലി ആശംസകൾ',
  'Happy Holi': 'ഹോളി ആശംസകൾ',
  'Happy New Year': 'പുതുവത്സരാശംസകൾ',
  "Update today's DSR (before 10 am)": 'ഇന്നത്തെ DSR പുതുക്കൂ (രാവിലെ 10-ന് മുൻപ്)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'ഇന്നലത്തെ കണക്കുകൾ രാവിലെ 10-ന് മുൻപ് DSR ബുക്കിലേക്ക് പകർത്തൂ. മുഴുവൻ പേജിന്റെയും ഫോട്ടോ അയയ്ക്കൂ.',
  'Update density book (before 10 am)': 'സാന്ദ്രത ബുക്ക് പുതുക്കൂ (രാവിലെ 10-ന് മുൻപ്)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'നിങ്ങൾ എല്ലാ രാവിലെയും അയയ്ക്കുന്ന സാന്ദ്രത രജിസ്റ്റർ പേജിൽ നിന്ന് ഞങ്ങൾ ഇത് വായിക്കുന്നു. കൂടുതലായി ഒന്നും അയയ്ക്കേണ്ടതില്ല.',
  'Update stock board (by 10 am)': 'സ്റ്റോക്ക് ബോർഡ് പുതുക്കൂ (രാവിലെ 10-നകം)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'രാവിലത്തെ സ്റ്റോക്ക് ബോർഡിൽ എഴുതൂ. ഫോട്ടോയിൽ ബോർഡ് മുഴുവനായും ഇന്നത്തെ തീയതിയും കാണണം.',
  'Fill toilet inspection sheet': 'ടോയ്ലറ്റ് ഇൻസ്പെക്ഷൻ ഷീറ്റ് പൂരിപ്പിക്കൂ',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'ഷീറ്റ് പ്രിന്റ് ചെയ്യൂ, എല്ലാ സമയ കോളവും പൂരിപ്പിച്ച് ഒപ്പിടൂ. എല്ലാ വരികളും ഒപ്പും കാണുന്ന ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'Fill bathroom display sheet outside': 'പുറത്ത് ബാത്ത്റൂം ഡിസ്പ്ലേ ഷീറ്റ് പൂരിപ്പിക്കൂ',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'ഷീറ്റ് പ്രിന്റ് ചെയ്ത് ബാത്ത്റൂം വാതിലിൽ ഒട്ടിച്ച് പൂരിപ്പിക്കൂ. വാതിൽ കാണുന്ന ഒരു ഫോട്ടോ അയയ്ക്കൂ.',
  'Display PESO licence number': 'PESO ലൈസൻസ് നമ്പർ പ്രദർശിപ്പിക്കൂ',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO ലൈസൻസ് നമ്പർ ഉപഭോക്താക്കൾക്ക് കാണാവുന്ന സ്ഥലത്ത് പ്രദർശിപ്പിക്കണം. ഫോട്ടോയിൽ നമ്പർ വ്യക്തമായി കാണണം.',
  'Display emergency number outside': 'പുറത്ത് എമർജൻസി നമ്പർ പ്രദർശിപ്പിക്കൂ',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'എമർജൻസി നമ്പറുകളുടെ പോസ്റ്റർ പ്രിന്റ് ചെയ്ത് പുറത്ത് ഒട്ടിക്കൂ. ചുവരിൽ ഒട്ടിച്ചതിന്റെ ഫോട്ടോ അയയ്ക്കൂ.',
  'Keep first-aid box stocked': 'ഫസ്റ്റ്-എയ്ഡ് ബോക്സ് നിറച്ചു വയ്ക്കൂ',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'ബോക്സ് തുറന്ന് അകത്തുള്ളതെല്ലാം ഫോട്ടോ എടുക്കൂ. മരുന്നുകൾ കാലാവധിക്കുള്ളിൽ ആയിരിക്കണം.',
  'Keep complaint book ready': 'പരാതി പുസ്തകം തയ്യാറായി വയ്ക്കൂ',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'പരാതി പുസ്തകം കൗണ്ടറിൽ ഉണ്ടായിരിക്കണം. ഫോട്ടോയിൽ പുസ്തകം ആദ്യ പേജിൽ തുറന്നതും പെട്രോൾ പമ്പിന്റെ പേരും കാണണം.',
  'Keep stock variation within limit': 'സ്റ്റോക്ക് വ്യത്യാസം പരിധിക്കുള്ളിൽ നിലനിർത്തൂ',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'ഞങ്ങൾ ഇത് അന്നത്തെ DSR-ൽ നിന്ന് വായിക്കുന്നു. ഓരോ ഉൽപ്പന്നവും അനുവദനീയമായ വ്യത്യാസത്തിനുള്ളിൽ ആയിരിക്കണം.',
  'Keep DTO trade licence valid': 'DTO ട്രേഡ് ലൈസൻസ് കാലാവധിക്കുള്ളിൽ നിലനിർത്തൂ',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'നിങ്ങളുടെ പമ്പ് രേഖകളിൽ നിന്ന് ഞങ്ങൾ കാലാവധി തീരുന്ന തീയതി വായിക്കുന്നു. പുതുക്കി വയ്ക്കൂ, തീയതി പൂരിപ്പിക്കൂ.',
  'Keep weights & measures certificate valid':
    'വെയ്റ്റ്സ് & മെഷേഴ്സ് സർട്ടിഫിക്കറ്റ് കാലാവധിക്കുള്ളിൽ നിലനിർത്തൂ',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'നിങ്ങളുടെ പമ്പ് രേഖകളിൽ നിന്ന് ഞങ്ങൾ കാലാവധി തീരുന്ന തീയതി വായിക്കുന്നു. പുതുക്കി വയ്ക്കൂ, തീയതി പൂരിപ്പിക്കൂ.',
  'Upload TDS certificate to IOCL portal': 'TDS സർട്ടിഫിക്കറ്റ് IOCL പോർട്ടലിൽ അപ്ലോഡ് ചെയ്യൂ',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS സർട്ടിഫിക്കറ്റ് IOCL പോർട്ടലിൽ അപ്ലോഡ് ചെയ്യൂ. അപ്ലോഡ് ചെയ്തെന്ന് കാണിക്കുന്ന പോർട്ടൽ പേജ് അയയ്ക്കൂ.',
  'File subsidy & claim in SDMS': 'SDMS ൽ സബ്സിഡിയും ക്ലെയിമും ഫയൽ ചെയ്യൂ',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'SDMS ൽ സബ്സിഡിയോ ക്ലെയിമോ ഫയൽ ചെയ്യുമ്പോൾ, ഫയൽ ചെയ്തെന്ന് കാണിക്കുന്ന പേജ് അയയ്ക്കൂ.',
  'Service the air compressor': 'എയർ കംപ്രസ്സർ സർവീസ് ചെയ്യൂ',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'സർവീസ് സ്ലിപ്പിന്റെയോ സർവീസ് സ്റ്റിക്കർ ഉള്ള കംപ്രസ്സറിന്റെയോ ഫോട്ടോ അയയ്ക്കൂ. തീയതി വായിക്കാവുന്നതായിരിക്കണം.',
  'Clean the underground tank chamber': 'ഭൂഗർഭ ടാങ്ക് ചേമ്പർ വൃത്തിയാക്കൂ',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ടാങ്ക് ചേമ്പറിന്റെ അടപ്പ് തുറന്ന് അകത്തിന്റെ ഫോട്ടോ എടുക്കൂ. അത് വൃത്തിയുള്ളതും ഉണങ്ങിയതുമായിരിക്കണം.',
  'Clean the water cooler area': 'വാട്ടർ കൂളർ ഭാഗം വൃത്തിയാക്കൂ',
  'Photograph the water cooler and the floor around it after cleaning.':
    'വൃത്തിയാക്കിയ ശേഷം വാട്ടർ കൂളറിന്റെയും ചുറ്റുമുള്ള തറയുടെയും ഫോട്ടോ എടുക്കൂ.',
  'Clean the solar panels': 'സോളാർ പാനലുകൾ വൃത്തിയാക്കൂ',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'വൃത്തിയാക്കിയ ശേഷം സോളാർ പാനലുകളുടെ ഫോട്ടോ എടുക്കൂ. അവയിൽ പൊടിയോ പക്ഷിക്കാഷ്ഠമോ ഉണ്ടാകരുത്.',
  'Display Servo neatly on island': 'ഐലൻഡിൽ Servo വൃത്തിയായി ഡിസ്പ്ലേ ചെയ്യൂ',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'Servo ഓയിലുകൾ ഐലൻഡിൽ വൃത്തിയായി അടുക്കി വയ്ക്കൂ. ഫോട്ടോയിൽ ഡിസ്പ്ലേ മുഴുവൻ കാണണം.',
  'Register equipment complaint': 'ഉപകരണ പരാതി രജിസ്റ്റർ ചെയ്യൂ',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'മെഷീൻ, ഡിസ്പെൻസർ, പൈപ്പ്ലൈൻ എന്നിവയ്ക്ക് പ്രശ്നം ഉണ്ടാകുമ്പോൾ, നിങ്ങൾ രജിസ്റ്റർ ചെയ്ത പരാതിയുടെ ഫോട്ടോ അയയ്ക്കൂ.',
  'Store product samples correctly': 'ഉൽപ്പന്ന സാമ്പിളുകൾ ശരിയായി സൂക്ഷിക്കൂ',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'ഉൽപ്പന്ന സാമ്പിൾ എടുത്ത ശേഷം, സാമ്പിൾ ബോക്സ് അതിന്റെ സ്ഥാനത്ത് സൂക്ഷിച്ചതിന്റെ ഫോട്ടോ അയയ്ക്കൂ.',
  'Do tanker decantation & paperwork': 'ടാങ്കർ ഡീകാന്റേഷനും പേപ്പർ ജോലികളും ചെയ്യൂ',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ഓരോ ടാങ്കറും ഒഴിച്ചു കഴിഞ്ഞ ശേഷം, ഒപ്പിട്ട ഡീകാന്റേഷൻ രേഖകളുടെ ഫോട്ടോ അയയ്ക്കൂ.',
  'Fill mock drill on web portal': 'വെബ് പോർട്ടലിൽ മോക്ക് ഡ്രിൽ പൂരിപ്പിക്കൂ',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'നിങ്ങൾക്കായി MDG ഫയൽ ചെയ്ത മോക്ക് ഡ്രില്ലിൽ നിന്ന് ഞങ്ങൾ ഇത് വായിക്കുന്നു. അയയ്ക്കാൻ ഒന്നുമില്ല.',
  'Complete safety declaration in SDMS': 'SDMS-ൽ സുരക്ഷാ ഡിക്ലറേഷൻ പൂർത്തിയാക്കൂ',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'MDG ഓരോ ദിവസവും ഫയൽ ചെയ്യുന്ന സുരക്ഷാ ഡിക്ലറേഷനിൽ നിന്ന് ഞങ്ങൾ ഇത് വായിക്കുന്നു. അയയ്ക്കാൻ ഒന്നുമില്ല.',
  'Declare minimum wages in SDMS': 'SDMS ൽ മിനിമം വേതനം പ്രഖ്യാപിക്കൂ',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS-ൽ മിനിമം വേതന ഡിക്ലറേഷൻ പൂരിപ്പിക്കൂ. സമർപ്പിച്ചു എന്ന് കാണിക്കുന്ന പേജ് അയയ്ക്കൂ.',
  'Declare cleanliness in SDMS': 'SDMS ൽ ശുചിത്വം പ്രഖ്യാപിക്കൂ',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS-ൽ ശുചിത്വ ഡിക്ലറേഷൻ പൂരിപ്പിക്കൂ. സമർപ്പിച്ചു എന്ന് കാണിക്കുന്ന പേജ് അയയ്ക്കൂ.',
  'Fill staff evaluation in SDMS': 'SDMS ൽ ജീവനക്കാരുടെ വിലയിരുത്തൽ പൂരിപ്പിക്കൂ',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS-ൽ ജീവനക്കാരുടെ വിലയിരുത്തൽ പൂരിപ്പിക്കൂ. സമർപ്പിച്ചതായി കാണിക്കുന്ന പേജ് അയയ്ക്കൂ.',
  'Keep RO matching PESO map': 'RO PESO മാപ്പുമായി ഒത്തുപോകണം',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO അംഗീകരിച്ച മാപ്പ് പെട്രോൾ പമ്പിൽ സൂക്ഷിക്കൂ. മാപ്പിന്റെ ഫോട്ടോ അയയ്ക്കൂ; അത് ലേഔട്ടുമായി ഒത്തുപോകണം.',
  'Renew NH/SH road NOC': 'NH/SH റോഡ് NOC പുതുക്കൂ',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'ഇപ്പോഴത്തെ റോഡ് NOC-യുടെ ഫോട്ടോയോ PDF-ഓ അയയ്ക്കൂ. കാലാവധി തീയതി വായിക്കാൻ പറ്റണം.',
  'Keep hydrometer/thermometer calibrated':
    'ഹൈഡ്രോമീറ്ററും തെർമോമീറ്ററും കാലിബ്രേറ്റ് ചെയ്തു സൂക്ഷിക്കൂ',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'ഹൈഡ്രോമീറ്ററിന്റെയും തെർമോമീറ്ററിന്റെയും കാലിബ്രേഷൻ സർട്ടിഫിക്കറ്റിന്റെ ഫോട്ടോയോ PDF-ഓ അയയ്ക്കൂ.',
  'Keep insurance renewed': 'ഇൻഷുറൻസ് പുതുക്കി സൂക്ഷിക്കൂ',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'ഇപ്പോഴത്തെ ഇൻഷുറൻസ് രേഖയുടെ ഫോട്ടോയോ PDF-ഓ അയയ്ക്കൂ. അവസാന തീയതി വായിക്കാൻ പറ്റണം.',
  'Keep MDG copy at the RO': 'MDG കോപ്പി RO-യിൽ സൂക്ഷിക്കൂ',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG കോപ്പി പെട്രോൾ പമ്പിൽ സൂക്ഷിക്കൂ. കൗണ്ടറിലോ ഫയലിലോ ഉള്ള കോപ്പി ഫോട്ടോയിൽ കാണണം.',
  'Number the earthing pits': 'എർത്തിങ് പിറ്റുകൾക്ക് നമ്പർ ഇടൂ',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ഓരോ എർത്തിങ് പിറ്റിനും പെയിന്റ് ചെയ്ത നമ്പർ വേണം. ഓരോ പിറ്റിന്റെയും ഫോട്ടോ അതിന്റെ നമ്പർ സഹിതം അയയ്ക്കൂ.',
  'Give all staff ID cards': 'എല്ലാ ജീവനക്കാർക്കും ID കാർഡ് നൽകൂ',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'എല്ലാ ജീവനക്കാരും ID കാർഡ് ധരിക്കണം. കാർഡുകൾ കാണുന്ന ഗ്രൂപ്പ് ഫോട്ടോ അയയ്ക്കൂ.',
  'Keep staff photos on file': 'ജീവനക്കാരുടെ ഫോട്ടോകൾ ഫയലിൽ സൂക്ഷിക്കൂ',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'ഓരോ ജീവനക്കാരന്റെയും പുതിയ ഫോട്ടോ ഫയലിൽ സൂക്ഷിക്കൂ. ഫയൽ പേജിന്റെ ഫോട്ടോ അയയ്ക്കൂ.',
  'File DAR in SDMS': 'SDMS-ൽ DAR ഫയൽ ചെയ്യൂ',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS-ൽ വാർഷിക DAR ഫയൽ ചെയ്യൂ. സമർപ്പിച്ചതായി കാണിക്കുന്ന പേജ് അയയ്ക്കൂ.',
  'Display trade licence copy': 'ട്രേഡ് ലൈസൻസിന്റെ കോപ്പി പ്രദർശിപ്പിക്കൂ',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ട്രേഡ് ലൈസൻസിന്റെ കോപ്പി പ്രദർശിപ്പിക്കൂ. ഫോട്ടോയിൽ ചുമരിലെ കോപ്പി വായിക്കാൻ പറ്റണം.',
  'Display GST certificate copy': 'GST സർട്ടിഫിക്കറ്റിന്റെ പകർപ്പ് പ്രദർശിപ്പിക്കൂ',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST സർട്ടിഫിക്കറ്റിന്റെ ഒരു പകർപ്പ് പ്രദർശിപ്പിക്കൂ. ചുമരിലെ പകർപ്പ് വായിക്കാൻ പറ്റുന്ന വിധത്തിൽ ഫോട്ടോയിൽ കാണണം.',
  'Display weights & measures copy': 'അളവുതൂക്ക വകുപ്പിന്റെ കോപ്പി പ്രദർശിപ്പിക്കൂ',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'അളവുതൂക്ക സർട്ടിഫിക്കറ്റിന്റെ കോപ്പി പ്രദർശിപ്പിക്കൂ. ഫോട്ടോയിൽ ചുമരിലെ കോപ്പി വായിക്കാൻ പറ്റണം.',
  'Make work permit in SDMS': 'SDMS-ൽ വർക്ക് പെർമിറ്റ് എടുക്കൂ',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'ഏതെങ്കിലും അറ്റകുറ്റപ്പണിയോ കുഴിക്കൽ പണിയോ തുടങ്ങുന്നതിന് മുൻപ് SDMS-ൽ വർക്ക് പെർമിറ്റ് എടുത്ത് പെർമിറ്റ് പേജ് അയയ്ക്കൂ.',
  'Keep quality & quantity kit ready': 'ഗുണനിലവാര, അളവ് പരിശോധന കിറ്റ് തയ്യാറാക്കി വയ്ക്കൂ',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 ലിറ്റർ അളവുപാത്രം, ഫിൽട്ടർ പേപ്പർ, സാന്ദ്രത കിറ്റ് എന്നിവ നിരത്തി വയ്ക്കൂ. എല്ലാം ഒരൊറ്റ ഫോട്ടോയിൽ വേണം.',
  'Display safety signage': 'സുരക്ഷാ അടയാളങ്ങൾ പ്രദർശിപ്പിക്കൂ',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'സുരക്ഷാ പോസ്റ്ററുകൾ (പുകവലി പാടില്ല, എൻജിൻ ഓഫ് ചെയ്യൂ, മൊബൈൽ പാടില്ല) വച്ചിട്ടുണ്ട്. ഫോട്ടോയിൽ ഫോർകോർട്ടിലെ പോസ്റ്ററുകൾ കാണണം.',
  'Keep crocodile clips & bucket ready': 'ക്രോക്കഡൈൽ ക്ലിപ്പും ബക്കറ്റും തയ്യാറാക്കി വയ്ക്കൂ',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'ക്രോക്കഡൈൽ ക്ലിപ്പ് വയറുകളും അലുമിനിയം ബക്കറ്റും തയ്യാറാക്കി വയ്ക്കൂ. രണ്ടും ഒരൊറ്റ ഫോട്ടോയിൽ വേണം.',
  'Keep tanker crocodile clips ready': 'ടാങ്കർ ക്രോക്കഡൈൽ ക്ലിപ്പുകൾ തയ്യാറാക്കി വയ്ക്കൂ',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ടാങ്കർ എർത്തിങ് ക്ലിപ്പ് വയറുകൾ അൺലോഡിങ് സ്ഥലത്ത് വച്ചിട്ടുണ്ട്. ഫോട്ടോയിൽ അവ കാണണം.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'പെട്രോൾ പമ്പിലെ ഓട്ടോമേഷൻ ലിങ്ക് വീണ്ടും പ്രവർത്തിപ്പിക്കൂ — ഇത് നിങ്ങളുടെ വെണ്ടർ ശരിയാക്കും.',
  'Approve the pending OTP on the portal.': 'പോർട്ടലിൽ തീർപ്പാകാത്ത OTP അംഗീകരിക്കൂ.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'ഇക്കാര്യം നിങ്ങളുടെ സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ — ബ്ലോക്ക് അവരുടെ ഭാഗത്താണ് ഇട്ടിരിക്കുന്നത്.',
  'Check that every dispensing unit and tank is reporting again.':
    'എല്ലാ ഡിസ്പെൻസിങ് യൂണിറ്റും ടാങ്കും വീണ്ടും റിപ്പോർട്ട് ചെയ്യുന്നുണ്ടെന്ന് പരിശോധിക്കൂ.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'ത്രൈമാസ മോക്ക് ഡ്രിൽ നടത്തി പോർട്ടലിൽ ഡിക്ലറേഷൻ സമർപ്പിക്കൂ.',
  'Close the electrical audit points and upload the proof.':
    'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പോയിന്റുകൾ പരിഹരിച്ച് തെളിവ് അപ്‌ലോഡ് ചെയ്യൂ.',
  'Put the outlet back on automation.': 'പെട്രോൾ പമ്പ് വീണ്ടും ഓട്ടോമേഷനിൽ ആക്കൂ.',
  'Counts only if completed before 10 AM.':
    'രാവിലെ 10 മണിക്ക് മുൻപ് പൂർത്തിയാക്കിയാൽ മാത്രമേ കണക്കാക്കൂ.',
  'per vehicle': 'ഓരോ വാഹനത്തിനും',
  'per ₹1000': 'ഓരോ ₹1000-നും',
  'per guest': 'ഓരോ അതിഥിക്കും',
  'per customer': 'ഓരോ ഉപഭോക്താവിനും',
  'per transaction': 'ഓരോ ഇടപാടിനും',
  'per item': 'ഓരോ ഇനത്തിനും',
  'per tank': 'ഓരോ ടാങ്കിനും',
  'per photo': 'ഓരോ ഫോട്ടോയ്ക്കും',
  'Clean the sales building and driveway': 'സെയിൽസ് ബിൽഡിങ്ങും ഡ്രൈവ്‌വേയും വൃത്തിയാക്കൂ',
  'Clean sales building & driveway': 'സെയിൽസ് ബിൽഡിങ്ങും ഡ്രൈവ്‌വേയും വൃത്തിയാക്കൂ',
  'Clean the DU island': 'DU ഐലൻഡ് വൃത്തിയാക്കൂ',
  'Clean DU island': 'DU ഐലൻഡ് വൃത്തിയാക്കൂ',
  'Maintain the air machine': 'എയർ മെഷീൻ പരിപാലിക്കൂ',
  'Maintain air machine': 'എയർ മെഷീൻ പരിപാലിക്കൂ',
  'Give air service to a customer': 'ഉപഭോക്താവിന് എയർ സർവീസ് നൽകൂ',
  'Give air to a vehicle': 'വാഹനത്തിന് എയർ നൽകൂ',
  'Clean the men’s and women’s toilets':
    'പുരുഷന്മാരുടെയും സ്ത്രീകളുടെയും ടോയ്‌ലറ്റുകൾ വൃത്തിയാക്കൂ',
  'Clean the toilets': 'ടോയ്‌ലറ്റുകൾ വൃത്തിയാക്കൂ',
  'Clean underground tank chamber': 'അണ്ടർഗ്രൗണ്ട് ടാങ്ക് ചേംബർ വൃത്തിയാക്കൂ',
  'Clean the water cooler outside and its surroundings':
    'പുറത്തെ വാട്ടർ കൂളറും അതിന്റെ പരിസരവും വൃത്തിയാക്കൂ',
  'Clean water cooler (outside)': 'വാട്ടർ കൂളർ (പുറം) വൃത്തിയാക്കൂ',
  'Clean the water cooler from inside': 'വാട്ടർ കൂളറിന്റെ ഉൾവശം വൃത്തിയാക്കൂ',
  'Clean water cooler (inside)': 'വാട്ടർ കൂളർ (ഉൾവശം) വൃത്തിയാക്കൂ',
  'Clean solar panels': 'സോളാർ പാനലുകൾ വൃത്തിയാക്കൂ',
  'Stay in proper uniform on the premises during duty hours':
    'ഡ്യൂട്ടി സമയത്ത് പരിസരത്ത് ശരിയായ യൂണിഫോമിൽ ഇരിക്കൂ',
  'Proper uniform on duty': 'ഡ്യൂട്ടിയിൽ ശരിയായ യൂണിഫോം',
  'Clean uniform, shoes, I-card and cap.': 'വൃത്തിയുള്ള യൂണിഫോം, ഷൂസ്, ID കാർഡ്, തൊപ്പി.',
  'Clean the CCTV cameras': 'CCTV ക്യാമറകൾ വൃത്തിയാക്കൂ',
  'Clean CCTV cameras': 'CCTV ക്യാമറകൾ വൃത്തിയാക്കൂ',
  'Clean the electric panel': 'ഇലക്ട്രിക് പാനൽ വൃത്തിയാക്കൂ',
  'Clean electric panel': 'ഇലക്ട്രിക് പാനൽ വൃത്തിയാക്കൂ',
  'Clean and maintain all automation-related equipment':
    'ഓട്ടോമേഷനുമായി ബന്ധപ്പെട്ട എല്ലാ ഉപകരണങ്ങളും വൃത്തിയാക്കി പരിപാലിക്കൂ',
  'Clean & maintain automation equipment': 'ഓട്ടോമേഷൻ ഉപകരണങ്ങൾ വൃത്തിയാക്കി പരിപാലിക്കൂ',
  'Clean the inverter': 'ഇൻവെർട്ടർ വൃത്തിയാക്കൂ',
  'Clean inverter': 'ഇൻവെർട്ടർ വൃത്തിയാക്കൂ',
  'Clean and maintain the DU': 'DU വൃത്തിയാക്കി പരിപാലിക്കൂ',
  'Clean & maintain DU': 'DU വൃത്തിയാക്കി പരിപാലിക്കൂ',
  'Maintain the green area — watering, weeding, trimming plants':
    'പച്ചപ്പുള്ള സ്ഥലം പരിപാലിക്കൂ — നനയ്ക്കൽ, കള പറിക്കൽ, ചെടികൾ വെട്ടിയൊതുക്കൽ',
  'Maintain green area': 'പച്ചപ്പുള്ള സ്ഥലം പരിപാലിക്കൂ',
  'Fix a technical problem in a tap, motor or flush':
    'ടാപ്പ്, മോട്ടോർ അല്ലെങ്കിൽ ഫ്ലഷിലെ സാങ്കേതിക പ്രശ്നം ശരിയാക്കൂ',
  'Fix tap / motor / flush issue': 'ടാപ്പ് / മോട്ടോർ / ഫ്ലഷ് പ്രശ്നം ശരിയാക്കൂ',
  'Any other cleaning-related work beyond the above':
    'മുകളിലുള്ളതിന് പുറമെ വൃത്തിയാക്കലുമായി ബന്ധപ്പെട്ട മറ്റ് ഏത് ജോലിയും',
  'Other cleaning work': 'മറ്റ് വൃത്തിയാക്കൽ ജോലികൾ',
  'Check the seals of all DUs': 'എല്ലാ DU കളുടെയും സീലുകൾ പരിശോധിക്കൂ',
  'Check all DU seals': 'എല്ലാ DU സീലുകളും പരിശോധിക്കൂ',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU പ്രശ്നങ്ങൾ/പരിപാലനം കൈകാര്യം ചെയ്യൂ — മഴയിൽ നിന്നുള്ള സംരക്ഷണം, നോസിൽ/ഹോസ് മാറ്റൽ, ഓയിൽ ചോർച്ച ശരിയാക്കൽ, ഫിൽറ്റർ വൃത്തിയാക്കൽ തുടങ്ങിയവ',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU പരിപാലനം (നോസിൽ / ഹോസ് / ചോർച്ച / ഫിൽറ്റർ)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle':
    'നോസിലിൽ നിന്ന് ₹1000-ന്റെ HSD & XTRA GREEN വിൽക്കൂ',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN വിൽക്കൂ',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'നോസിലിൽ നിന്ന് ₹1000-ന്റെ MS & XP-95 വിൽക്കൂ',
  'Sell MS / XP-95': 'MS / XP-95 വിൽക്കൂ',
  'Clean the generator inside and out and add diesel':
    'ജനറേറ്റർ അകത്തും പുറത്തും വൃത്തിയാക്കി ഡീസൽ നിറയ്ക്കൂ',
  'Clean generator & add diesel': 'ജനറേറ്റർ വൃത്തിയാക്കി ഡീസൽ നിറയ്ക്കൂ',
  'With an entry in the generator log book.': 'ജനറേറ്റർ ലോഗ് ബുക്കിൽ എൻട്രി ചേർത്ത്.',
  'Turn electric switches off and on daily':
    'ഇലക്ട്രിക് സ്വിച്ചുകൾ ദിവസവും ഓഫ് ചെയ്യുകയും ഓൺ ചെയ്യുകയും ചെയ്യൂ',
  'Daily electric switch on/off': 'ദിവസവും ഇലക്ട്രിക് സ്വിച്ച് ഓൺ/ഓഫ്',
  'Promptly, morning and evening.': 'കൃത്യസമയത്ത്, രാവിലെയും വൈകുന്നേരവും.',
  'Check and fill the battery water': 'ബാറ്ററി വെള്ളം പരിശോധിച്ച് നിറയ്ക്കൂ',
  'Check & fill battery water': 'ബാറ്ററി വെള്ളം പരിശോധിച്ച് നിറയ്ക്കൂ',
  'Do proper marshaling': 'ശരിയായ രീതിയിൽ വാഹനങ്ങൾ നിർത്താൻ നിർദേശിക്കൂ',
  'Proper marshaling': 'ശരിയായ വാഹന നിർദേശം',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'ഉപഭോക്താക്കളുടെ വാഹനങ്ങൾ ശരിയായ നോസിലിലേക്ക് അയയ്ക്കൂ, അവർക്ക് കാത്തുനിൽക്കേണ്ടി വരില്ല.',
  'Display Servo mobil on island': 'Servo mobil ഐലൻഡിൽ പ്രദർശിപ്പിക്കൂ',
  'Remove Servo mobil from the island': 'Servo mobil ഐലൻഡിൽ നിന്ന് മാറ്റൂ',
  'Store Servo mobil at night': 'രാത്രി Servo mobil സൂക്ഷിച്ചു വയ്ക്കൂ',
  'Welcome a guest properly': 'അതിഥിയെ ശരിയായി സ്വീകരിക്കൂ',
  'Welcome a guest': 'അതിഥിയെ സ്വീകരിക്കൂ',
  'Inform the dealer and MDG Services in an emergency':
    'അടിയന്തര സാഹചര്യത്തിൽ ഡീലറെയും MDG Services-നെയും അറിയിക്കൂ',
  'Report an emergency': 'അടിയന്തര സാഹചര്യം അറിയിക്കൂ',
  'Draw oil directly from the tanker lorry into the drum':
    'ടാങ്കർ ലോറിയിൽ നിന്ന് ഓയിൽ നേരിട്ട് ഡ്രമ്മിലേക്ക് എടുക്കൂ',
  'Tanker → drum oil transfer': 'ടാങ്കറിൽ നിന്ന് ഡ്രമ്മിലേക്ക് ഓയിൽ മാറ്റൽ',
  'Accompany the freight oil with the tanker': 'ഫ്രൈറ്റ് ഓയിലിനൊപ്പം ടാങ്കറിനെ അനുഗമിക്കൂ',
  'Accompany freight oil tanker': 'ഫ്രൈറ്റ് ഓയിൽ ടാങ്കറിനെ അനുഗമിക്കൂ',
  'Add a customer to Extra Rewards': 'ഒരു ഉപഭോക്താവിനെ Extra Rewards-ൽ ചേർക്കൂ',
  'Add customer to Extra Rewards': 'ഉപഭോക്താവിനെ Extra Rewards-ൽ ചേർക്കൂ',
  'Do a transaction on Extra Power': 'Extra Power-ൽ ഒരു ഇടപാട് നടത്തൂ',
  'Do a transaction on the swiping machine': 'സ്വൈപ്പിങ് മെഷീനിൽ ഒരു ഇടപാട് നടത്തൂ',
  'Swiping-machine transaction': 'സ്വൈപ്പിങ് മെഷീൻ ഇടപാട്',
  'Per item — litres do not matter.': 'ഓരോ എണ്ണത്തിനും ആണ് — ലിറ്റർ പ്രശ്നമല്ല.',
  'Any other DU-related work beyond the above':
    'മുകളിലുള്ളതിന് പുറമെ DU-വുമായി ബന്ധപ്പെട്ട മറ്റ് ഏത് ജോലിയും',
  'Other DU work': 'മറ്റ് DU ജോലികൾ',
  'Fill the DSR book': 'DSR ബുക്ക് പൂരിപ്പിക്കൂ',
  'Fill DSR book': 'DSR ബുക്ക് പൂരിപ്പിക്കൂ',
  'Fill the density book': 'സാന്ദ്രത ബുക്ക് പൂരിപ്പിക്കൂ',
  'Fill density book': 'സാന്ദ്രത ബുക്ക് പൂരിപ്പിക്കൂ',
  'Fill the toilet inspection sheet': 'ടോയ്‌ലറ്റ് ഇൻസ്പെക്ഷൻ ഷീറ്റ് പൂരിപ്പിക്കൂ',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'കണക്ക് പുസ്തകം എഴുതൂ (ക്രെഡിറ്റ് & ഡെബിറ്റ്, ലൂബ്രിക്കന്റ്, ഡിജിറ്റൽ പേയ്മെന്റ് തുടങ്ങിയവ)',
  'Write account book': 'അക്കൗണ്ട് ബുക്ക് എഴുതൂ',
  'Keep the stock board updated': 'സ്റ്റോക്ക് ബോർഡ് പുതുക്കി സൂക്ഷിക്കൂ',
  'Update stock board': 'സ്റ്റോക്ക് ബോർഡ് പുതുക്കൂ',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services ആവശ്യപ്പെടുന്ന പ്രകാരം WhatsApp ഫോട്ടോകൾ അയയ്ക്കൂ',
  'Send WhatsApp photo to MDG': 'MDG-ക്ക് WhatsApp ഫോട്ടോ അയയ്ക്കൂ',
  'Deposit cash in the bank': 'പണം ബാങ്കിൽ നിക്ഷേപിക്കൂ',
  'Deposit cash in bank': 'പണം ബാങ്കിൽ നിക്ഷേപിക്കൂ',
  'For the whole day.': 'ദിവസം മുഴുവൻ.',
  'Fill the sampling box (complete task)': 'സാമ്പിൾ ബോക്സ് നിറയ്ക്കൂ (മുഴുവൻ ജോലി)',
  'Fill sampling box': 'സാമ്പിൾ ബോക്സ് നിറയ്ക്കൂ',
  'Empty and refill the tanker lorry in Automation':
    'Automation-ൽ ടാങ്കർ ലോറി ഒഴിച്ച് വീണ്ടും നിറയ്ക്കൂ',
  'Automation: empty & refill tanker': 'Automation: ടാങ്കർ ഒഴിച്ച് വീണ്ടും നിറയ്ക്കൂ',
  'Do testing in Automation': 'Automation-ൽ ടെസ്റ്റിങ് നടത്തൂ',
  'Help with any problem in Automation (after dealer approval)':
    'Automation-ലെ ഏത് പ്രശ്നത്തിലും സഹായിക്കൂ (ഡീലറുടെ അനുമതിക്ക് ശേഷം)',
  'Help with an Automation issue': 'Automation പ്രശ്നത്തിൽ സഹായിക്കൂ',
  'Take a manual dip of the underground tank along with the water dip':
    'വെള്ളത്തിന്റെ ഡിപ്പിനൊപ്പം ഭൂഗർഭ ടാങ്കിന്റെ മാനുവൽ ഡിപ്പും എടുക്കൂ',
  'Manual dip + water dip of tank': 'ടാങ്കിന്റെ മാനുവൽ ഡിപ്പ് + വെള്ളത്തിന്റെ ഡിപ്പ്',
  '2 points for each tank.': 'ഓരോ ടാങ്കിനും 2 പോയിന്റ്.',
  'Report an emergency (major)': 'അടിയന്തര സാഹചര്യം അറിയിക്കൂ (ഗുരുതരം)',
  'Do all the paperwork for the tanker lorry': 'ടാങ്കർ ലോറിയുടെ എല്ലാ രേഖകളും ശരിയാക്കൂ',
  'Tanker paperwork': 'ടാങ്കർ രേഖകൾ',
  'Take the density of the tanker lorry': 'ടാങ്കർ ലോറിയുടെ സാന്ദ്രത എടുക്കൂ',
  'Take tanker density': 'ടാങ്കർ സാന്ദ്രത എടുക്കൂ',
  'Any other office-related work beyond the above':
    'മുകളിലുള്ളതിന് പുറമെ ഓഫീസുമായി ബന്ധപ്പെട്ട മറ്റ് ഏത് ജോലിയും',
  'Other office work': 'മറ്റ് ഓഫീസ് ജോലികൾ',
  'Do the customer-attendant accounting (24-hour point)':
    'ഉപഭോക്താവിനെ സേവിക്കുന്ന ജീവനക്കാരുടെ കണക്ക് ചെയ്യൂ (24 മണിക്കൂർ പോയിന്റ്)',
  'Customer-attendant accounting': 'ഉപഭോക്താവിനെ സേവിക്കുന്ന ജീവനക്കാരുടെ കണക്ക്',
  'Shake out the tanker lorry when empty': 'ഒഴിഞ്ഞ ടാങ്കർ ലോറി കുടഞ്ഞ് ഒഴിക്കൂ',
  'Shake out empty tanker': 'ഒഴിഞ്ഞ ടാങ്കർ കുടഞ്ഞ് ഒഴിക്കൂ',
  'Take the tanker lorry dip (checking water dip too)':
    'ടാങ്കർ ലോറിയുടെ ഡിപ് എടുക്കൂ (വെള്ളത്തിന്റെ ഡിപ്പും നോക്കണം)',
  'Take tanker dip (water + product)': 'ടാങ്കർ ഡിപ് എടുക്കൂ (വെള്ളം + ഉൽപ്പന്നം)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'വെള്ളത്തിന്റെയും ഉൽപ്പന്നത്തിന്റെയും ഡിപ് മാനേജർ രേഖപ്പെടുത്തിക്കൂ, ഓഫീസ് രേഖയും ഉറപ്പാക്കൂ.',
  'Do the safety check of the tanker lorry': 'ടാങ്കർ ലോറിയുടെ സുരക്ഷാ പരിശോധന നടത്തൂ',
  'Tanker safety check': 'ടാങ്കർ സുരക്ഷാ പരിശോധന',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ടാങ്കർ ലോറി ഒഴിക്കുമ്പോൾ ക്രോക്കഡൈൽ ക്ലിപ്പ് ഘടിപ്പിക്കൂ, പിന്നെ എടുത്തുവയ്ക്കൂ',
  'Crocodile clip on/off (tanker)': 'ക്രോക്കഡൈൽ ക്ലിപ്പ് ഇടൂ/മാറ്റൂ (ടാങ്കർ)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ടാങ്കർ ലോറി ഒഴിക്കുമ്പോൾ ഫെൻസിങ് ചെയിൻ ഘടിപ്പിക്കൂ, പിന്നെ എടുത്തുവയ്ക്കൂ',
  'Fencing chain on/off (tanker)': 'ഫെൻസിങ് ചെയിൻ ഇടൂ/മാറ്റൂ (ടാങ്കർ)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ടാങ്കർ ലോറിയുടെ ഇ-ലോക്ക് തുറക്കാൻ പ്രശ്നമുള്ളപ്പോൾ സഹായിക്കൂ',
  'Help open tanker e-lock': 'ടാങ്കർ ഇ-ലോക്ക് തുറക്കാൻ സഹായിക്കൂ',
  'Do any paint-related work inside the petrol pump': 'പെട്രോൾ പമ്പിനുള്ളിലെ പെയിന്റ് പണികൾ ചെയ്യൂ',
  'Paint work in the pump': 'പമ്പിലെ പെയിന്റ് പണി',
  'Park vehicles properly inside the petrol pump':
    'പെട്രോൾ പമ്പിനുള്ളിൽ വാഹനങ്ങൾ ശരിയായി പാർക്ക് ചെയ്യിക്കൂ',
  'Park vehicles properly': 'വാഹനങ്ങൾ ശരിയായി പാർക്ക് ചെയ്യിക്കൂ',
  'Do electric work': 'ഇലക്ട്രിക് പണി ചെയ്യൂ',
  'Electric work': 'ഇലക്ട്രിക് പണി',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'എല്ലാ ക്രെഡിറ്റ് ഉപഭോക്താക്കളെയും അവരുടെ ക്രെഡിറ്റ് നില അറിയിക്കൂ (SMS, WhatsApp അല്ലെങ്കിൽ ഫോൺ വഴി)',
  'Inform credit customer of balance': 'ക്രെഡിറ്റ് ഉപഭോക്താവിനെ ബാലൻസ് അറിയിക്കൂ',
  'Add a new customer': 'പുതിയ ഉപഭോക്താവിനെ ചേർക്കൂ',
  'Make the morning breakfast': 'രാവിലത്തെ പ്രഭാതഭക്ഷണം ഉണ്ടാക്കൂ',
  'Make morning breakfast': 'രാവിലെ പ്രഭാതഭക്ഷണം ഉണ്ടാക്കൂ',
  'Help make the roti for breakfast': 'പ്രഭാതഭക്ഷണത്തിനുള്ള റൊട്ടി ഉണ്ടാക്കാൻ സഹായിക്കൂ',
  'Help make breakfast roti': 'പ്രഭാതഭക്ഷണ റൊട്ടി ഉണ്ടാക്കാൻ സഹായിക്കൂ',
  'Make the afternoon meal (lunch)': 'ഉച്ചഭക്ഷണം (ലഞ്ച്) ഉണ്ടാക്കൂ',
  'Make lunch': 'ലഞ്ച് ഉണ്ടാക്കൂ',
  'Make the night meal (dinner)': 'രാത്രിഭക്ഷണം (ഡിന്നർ) ഉണ്ടാക്കൂ',
  'Make dinner': 'ഡിന്നർ ഉണ്ടാക്കൂ',
  'Help make the roti at night': 'രാത്രി റൊട്ടി ഉണ്ടാക്കാൻ സഹായിക്കൂ',
  'Help make dinner roti': 'ഡിന്നർ റൊട്ടി ഉണ്ടാക്കാൻ സഹായിക്കൂ',
  'Wash the kitchen utensils': 'അടുക്കളയിലെ പാത്രങ്ങൾ കഴുകൂ',
  'Wash kitchen utensils': 'അടുക്കള പാത്രങ്ങൾ കഴുകൂ',
  'Wash the guest utensils': 'അതിഥികളുടെ പാത്രങ്ങൾ കഴുകൂ',
  'Wash guest utensils': 'അതിഥി പാത്രങ്ങൾ കഴുകൂ',
  'Bring the kitchen supplies from the market':
    'അടുക്കളയ്ക്കുള്ള സാധനങ്ങൾ മാർക്കറ്റിൽ നിന്ന് കൊണ്ടുവരൂ',
  'Bring kitchen supplies': 'അടുക്കള സാധനങ്ങൾ കൊണ്ടുവരൂ',
  'Drive the vehicle to the refinery, bring the load and return':
    'വാഹനം റിഫൈനറിയിലേക്ക് ഓടിച്ച് ലോഡ് കൊണ്ടുവന്ന് തിരിച്ചെത്തൂ',
  'Drive to refinery for load': 'ലോഡിനായി റിഫൈനറിയിലേക്ക് ഓടിക്കൂ',
  'Accompany the tanker to the refinery for the load and return':
    'ലോഡിനായി ടാങ്കറിനൊപ്പം റിഫൈനറിയിൽ പോയി തിരിച്ചെത്തൂ',
  'Accompany tanker for refinery load': 'റിഫൈനറി ലോഡിന് ടാങ്കറിനൊപ്പം പോകൂ',
  'Help when the vehicle breaks down': 'വാഹനം കേടാകുമ്പോൾ സഹായിക്കൂ',
  'Help with a vehicle breakdown': 'വാഹനം കേടാകുമ്പോൾ സഹായിക്കൂ',
  'Do some work on the vehicle to keep it from breaking down':
    'വാഹനം കേടാകാതിരിക്കാൻ ചില പണികൾ ചെയ്യൂ',
  'Preventive work on the vehicle': 'വാഹനത്തിന്റെ മുൻകരുതൽ പണി',
  'Sell oil at the petrol pump from the mobile dispenser':
    'മൊബൈൽ ഡിസ്പെൻസറിൽ നിന്ന് പെട്രോൾ പമ്പിൽ എണ്ണ വിൽക്കൂ',
  'Sell oil from mobile dispenser': 'മൊബൈൽ ഡിസ്പെൻസറിൽ നിന്ന് എണ്ണ വിൽക്കൂ',
  'Help when the mobile dispenser has any kind of fault':
    'മൊബൈൽ ഡിസ്പെൻസറിന് ഏതെങ്കിലും തകരാർ വന്നാൽ സഹായിക്കൂ',
  'Help with a mobile dispenser fault': 'മൊബൈൽ ഡിസ്പെൻസർ തകരാറിൽ സഹായിക്കൂ',
  'Load oil into the mobile dispenser': 'മൊബൈൽ ഡിസ്പെൻസറിൽ എണ്ണ നിറയ്ക്കൂ',
  'Load oil into mobile dispenser': 'മൊബൈൽ ഡിസ്പെൻസറിൽ എണ്ണ നിറയ്ക്കൂ',
  'Update the mobile dispenser accounts': 'മൊബൈൽ ഡിസ്പെൻസറിന്റെ കണക്കുകൾ പുതുക്കൂ',
  'Update mobile dispenser accounts': 'മൊബൈൽ ഡിസ്പെൻസർ കണക്കുകൾ പുതുക്കൂ',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'മൊബൈൽ ഡിസ്പെൻസറിന്റെ ടോട്ടലൈസർ റീഡിങ് WhatsApp-ൽ പങ്കിടൂ',
  'Share totalizer reading on WhatsApp': 'ടോട്ടലൈസർ റീഡിങ് WhatsApp-ൽ പങ്കിടൂ',
  "Clean the mobile dispenser's filter": 'മൊബൈൽ ഡിസ്പെൻസറിന്റെ ഫിൽട്ടർ വൃത്തിയാക്കൂ',
  'Clean mobile dispenser filter': 'മൊബൈൽ ഡിസ്പെൻസർ ഫിൽട്ടർ വൃത്തിയാക്കൂ',
  'Go to another place and deliver oil from the mobile dispenser':
    'മറ്റൊരിടത്ത് പോയി മൊബൈൽ ഡിസ്പെൻസറിൽ നിന്ന് എണ്ണ എത്തിച്ചു കൊടുക്കൂ',
  'Deliver oil off-site by mobile dispenser': 'മൊബൈൽ ഡിസ്പെൻസറിൽ പുറത്ത് എണ്ണ എത്തിക്കൂ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'പരിധിക്ക് മുകളിലുള്ള പോസിറ്റീവ് വ്യത്യാസം: ലാബ് പരിശോധനയ്ക്കായി സാമ്പിളുകൾ എടുക്കും, എല്ലാ ഉൽപ്പന്നങ്ങളുടെയും വിൽപ്പനയും വിതരണവും ഉടൻ നിർത്തിവയ്ക്കും.',
  English: 'ഇംഗ്ലീഷ്',
  'What do I need to do now?': 'ഞാൻ ഇപ്പോൾ എന്താണ് ചെയ്യേണ്ടത്?',
  'Where has my setup reached?': 'എന്റെ സെറ്റപ്പ് എവിടെ എത്തി?',
  'When will my services start?': 'എന്റെ സേവനങ്ങൾ എപ്പോൾ തുടങ്ങും?',
  'When will I get my first report?': 'എനിക്ക് ആദ്യത്തെ റിപ്പോർട്ട് എപ്പോൾ കിട്ടും?',
  'Where do I enter my login?': 'എന്റെ ലോഗിൻ എവിടെയാണ് നൽകേണ്ടത്?',
  'Where do I fill in the bill name and address?':
    'ബില്ലിലെ പേരും വിലാസവും എവിടെയാണ് പൂരിപ്പിക്കേണ്ടത്?',
  'What is the current stock?': 'ഇപ്പോഴത്തെ സ്റ്റോക്ക് എത്രയാണ്?',
  'Acknowledge my TT': 'എന്റെ TT അക്നോളജ് ചെയ്യൂ',
  'Create indent': 'ഇൻഡെന്റ് ഉണ്ടാക്കൂ',
  'Which of my services are running?': 'എന്റെ ഏതൊക്കെ സേവനങ്ങൾ പ്രവർത്തിക്കുന്നുണ്ട്?',
  'How far from a highway junction must a pump be?':
    'ഒരു പെട്രോൾ പമ്പ് ഹൈവേ ജംഗ്ഷനിൽ നിന്ന് എത്ര ദൂരത്തിൽ വേണം?',
  'How much land does a pump need?': 'ഒരു പെട്രോൾ പമ്പിന് എത്ര സ്ഥലം വേണം?',
  'Which licences are needed?': 'ഏതൊക്കെ ലൈസൻസുകൾ വേണം?',
  'How does dealer selection work?': 'ഡീലറെ തിരഞ്ഞെടുക്കുന്നത് എങ്ങനെയാണ്?',
  'What does it cost to build a pump?': 'ഒരു പെട്രോൾ പമ്പ് പണിയാൻ എത്ര ചെലവ് വരും?',
  'What does PESO approve?': 'PESO എന്തിനാണ് അനുമതി നൽകുന്നത്?',
  'Credit & DOD Monitoring': 'ക്രെഡിറ്റ് & DOD നിരീക്ഷണം',
  'Custom request': 'പ്രത്യേക അഭ്യർത്ഥന',
  'Daily Sales Report': 'ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ട്',
  'Inspection Reports': 'ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടുകൾ',
  'IRAS shift data': 'IRAS ഷിഫ്റ്റ് വിവരങ്ങൾ',
  'BPCL day readings': 'BPCL ദിവസ റീഡിങ്ങുകൾ',
  'HPCL day readings': 'HPCL ദിവസ റീഡിങ്ങുകൾ',
  'HPCL account and orders': 'HPCL അക്കൗണ്ടും ഓർഡറുകളും',
  'HPCL inspection reports': 'HPCL ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടുകൾ',
  'TT Density': 'TT സാന്ദ്രത',
  'Tanker documents': 'ടാങ്കർ രേഖകൾ',
  'Water ingress testing': 'വെള്ളം കയറുന്നതിന്റെ പരിശോധന',
  'Calibration subsidy claim': 'കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിം',
  'DU OTP acknowledgement': 'DU OTP അക്നോളജ്മെന്റ്',
  'Mock drill report': 'മോക്ക് ഡ്രിൽ റിപ്പോർട്ട്',
  'TT acknowledgement': 'TT അക്നോളജ്മെന്റ്',
  'Fuel orders': 'ഇന്ധന ഓർഡറുകൾ',
  'Stock check': 'സ്റ്റോക്ക് പരിശോധന',
  Complaints: 'പരാതികൾ',
  'Work permits': 'വർക്ക് പെർമിറ്റുകൾ',
  'Forgot SDMS password': 'SDMS പാസ്വേഡ് മറന്നു',
  'Forgot old SDMS password': 'പഴയ SDMS പാസ്വേഡ് മറന്നു',
  'Forgot IRAS password': 'IRAS പാസ്വേഡ് മറന്നു',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'ദിവസത്തെ വിൽപ്പനയും ടാങ്കുകളിലെ സ്റ്റോക്കും, എല്ലാ ദിവസവും രണ്ട് ഷീറ്റുകളായി',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil അക്കൗണ്ടിൽ എത്ര തുക എത്തണം, ഏത് തീയതിക്കകം എന്നത്',
  'the tank water checks, kept up to date on time':
    'ടാങ്കിലെ വെള്ളത്തിന്റെ പരിശോധനകൾ, കൃത്യസമയത്ത് പുതുക്കി സൂക്ഷിക്കുന്നു',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ഓരോ പുതിയ ടാങ്കറിന്റെയും സാന്ദ്രത, ടീമിന്റെ കുറിപ്പിൽ നിന്ന് ചാറ്റിൽ തുറക്കുന്ന ഒരു റിപ്പോർട്ടായി',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'നിങ്ങളുടെ ടാങ്കറിന്റെ രേഖകൾ, റോഡ് പെർമിറ്റ്, ഇൻഷുറൻസ്, ലൈസൻസുകൾ എന്നിവ ഒരിടത്ത്, ഏതെങ്കിലും തീർന്നുപോകുന്നതിന് മുൻപ് നിങ്ങളുടെ ചാറ്റിൽ മുന്നറിയിപ്പോടെ',
  'whether supply to the pump is open, and what to do if it stops':
    'പെട്രോൾ പമ്പിലേക്കുള്ള സപ്ലൈ തുറന്നിട്ടുണ്ടോ എന്നതും, നിലച്ചാൽ എന്ത് ചെയ്യണം എന്നതും',
  "the pump's inspection reports, kept in one place":
    'പെട്രോൾ പമ്പിന്റെ ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടുകൾ, ഒരിടത്ത് സൂക്ഷിച്ചത്',
  'when to order the next tanker, planned a few days ahead':
    'അടുത്ത ടാങ്കർ എപ്പോൾ ഓർഡർ ചെയ്യണം എന്നത്, ഏതാനും ദിവസം മുൻപേ പ്ലാൻ ചെയ്തത്',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'സമ്മതം നൽകിയ സന്ദർശകരുടെ തൃപ്തികരമായ Darpan പ്രതികരണങ്ങൾ, ബന്ധപ്പെട്ട പെട്രോൾ പമ്പ് പേജിലേക്ക് സമർപ്പിക്കുന്നു',
  'the readings of every shift, which the daily sales report is built from':
    'ഓരോ ഷിഫ്റ്റിന്റെയും റീഡിങ്ങുകൾ, ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ട് ഉണ്ടാക്കുന്നത് ഇതിൽ നിന്നാണ്',
  "the day's meter and tank readings, which the daily sales report is built from":
    'ദിവസത്തെ മീറ്റർ, ടാങ്ക് റീഡിങ്ങുകൾ, ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ട് ഉണ്ടാക്കുന്നത് ഇതിൽ നിന്നാണ്',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'ഒരു HPCL പെട്രോൾ പമ്പിന്റെ ദിവസത്തെ മീറ്റർ, ടാങ്ക് റീഡിങ്ങുകൾ, ദിവസേനയുള്ള വിൽപ്പന റിപ്പോർട്ട് ഉണ്ടാക്കുന്നത് ഇതിൽ നിന്നാണ്',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'പമ്പ് HPCL-ന് നൽകാനുള്ളത്, അതിന് HPCL ഈടാക്കിയ പലിശ, HPCL-ന് ലഭിച്ച പേയ്മെന്റുകൾ, ഓരോ ഫ്യൂവൽ ഓർഡറും ഇപ്പോൾ എവിടെ വരെയായി എന്നിവ',
  "an HPCL pump's QA inspection reports, kept in one place":
    'ഒരു HPCL പെട്രോൾ പമ്പിന്റെ QA ഇൻസ്പെക്ഷൻ റിപ്പോർട്ടുകൾ, ഒരിടത്ത് സൂക്ഷിച്ചത്',
  'any other piece of work the owner asks MDG for':
    'ഉടമ MDG-യോട് ആവശ്യപ്പെടുന്ന മറ്റേതെങ്കിലും ജോലി',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'ഉടമയ്ക്കായി IndianOil-ൽ നിന്ന് ക്ലെയിം ചെയ്യുന്ന വാർഷിക കാലിബ്രേഷൻ സബ്സിഡി',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'ഉടമയ്ക്കായി IndianOil പോർട്ടലിൽ സമർപ്പിക്കുന്ന അടിയന്തര മോക്ക് ഡ്രിൽ റിപ്പോർട്ട്, രണ്ട് ഫോട്ടോയിൽ നിന്നും പരിശീലിച്ച അടിയന്തര സാഹചര്യത്തിന്റെ തരത്തിൽ നിന്നും',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil-ന്റെ ഡീലർ ഡിക്ലറേഷനുകൾ ഉടമയ്ക്കായി പുതുക്കി സൂക്ഷിക്കുന്നു: ദിവസേനയുള്ള സുരക്ഷാ ഡിക്ലറേഷൻ, രണ്ട് ഫോട്ടോകളിൽ നിന്നുള്ള ആഴ്ചതോറുമുള്ള വാഷ്റൂം ശുചിത്വ ഡിക്ലറേഷൻ, ഒറ്റത്തവണ സ്റ്റാൻഡേർഡ് ഫോം; ഒറ്റത്തവണ Branded Fuels ഫോം ഇപ്പോഴും ശൂന്യമാണെങ്കിൽ MDG ടീമിനെ അറിയിക്കും',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'ഉടമയ്ക്കായി IndianOil പോർട്ടലിൽ ദിവസത്തെ ടാങ്കർ രസീതുകൾക്ക് അക്നോളജ്മെന്റ് നൽകുന്നു; വാഹനത്തിന്റെ അവസ്ഥ "excellent" എന്ന് നൽകുന്നു, MDG പരിശോധിച്ചതല്ല; പോർട്ടലിന്റെ സ്ഥിരീകരണം ചാറ്റിൽ അറിയിക്കുകയും നിങ്ങളുടെ Today പേജിൽ Done for you എന്നതിന് താഴെ കാണിക്കുകയും ചെയ്യുന്നു',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'ഉടമ ചാറ്റിൽ വായിച്ചുകേൾപ്പിച്ച ഓർഡറിന് അതെ എന്ന് പറഞ്ഞശേഷം ഉടമയ്ക്കായി IndianOil പോർട്ടലിൽ ഇന്ധന ഓർഡറുകൾ (ഇൻഡന്റ്) നൽകുന്നു, ഓരോ ഓർഡറും പിന്തുടരുന്നു, ടാങ്കർ നിശ്ചയിക്കുന്ന നിമിഷം അതിന്റെ നമ്പറും അയയ്ക്കുന്ന സമയവും ചാറ്റിൽ ഉടമകളെയും മാനേജരെയും അറിയിക്കുന്നു',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'ഓരോ ടാങ്കിലും ഇപ്പോഴുള്ള ഇന്ധനം, ഉടമയോ മാനേജരോ ചാറ്റിൽ ചോദിക്കുമ്പോഴെല്ലാം IRAS-ൽ നിന്ന് വായിച്ച്, ഓരോ ടാങ്കും ലിറ്ററും റീഡിങ്ങിന്റെ സമയവും ഉള്ള റിപ്പോർട്ടായി കാണിക്കുന്നു, ടീമിന്റെ കുറിപ്പിൽ നിന്ന് ചാറ്റിൽ തുറക്കുന്നു',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'ഉടമയോ മാനേജരോ ചാറ്റിൽ ആവശ്യപ്പെടുമ്പോൾ ഉടമയ്ക്കായി പോർട്ടലിൽ IndianOil-ന്റെ ഇലക്ട്രിക്കൽ ഓഡിറ്റിലെ തുറന്ന പോയിന്റുകൾ അടയ്ക്കുന്നു: ഓരോ പോയിന്റും പാലിച്ചതായി അടയാളപ്പെടുത്തി, എടുത്ത നടപടി ചെയ്തതായി, സേവ് ചെയ്ത് സമർപ്പിക്കുന്നു, സമർപ്പിച്ചത് എന്തെന്ന് ചാറ്റിൽ അറിയിക്കുന്നു',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'പെട്രോൾ പമ്പിൽ കേടായ എന്തെങ്കിലും, കാർഡ് മെഷീൻ, ഓട്ടോമേഷൻ, ഡിസ്പെൻസർ അല്ലെങ്കിൽ മറ്റൊരു സൗകര്യം, നിങ്ങളുടെ സ്വന്തം വാക്കുകളിൽ ചാറ്റിൽ അറിയിക്കുന്നു, നിങ്ങളുടെ അതെ എന്ന് പറഞ്ഞശേഷം IndianOil പോർട്ടലിൽ ഫയൽ ചെയ്യുന്നു, ഘട്ടം ഘട്ടമായി പിന്തുടരുന്നു, വീണ്ടും പ്രവർത്തിക്കുന്നു എന്ന് നിങ്ങൾ പറയുമ്പോൾ അടയ്ക്കുന്നു',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'പമ്പിൽ പണി തുടങ്ങുന്നതിന് മുൻപ് എൻജിനീയർക്ക് വേണ്ട വർക്ക് പെർമിറ്റ്, ചാറ്റിൽ നിന്ന് SDMS-ൽ എടുക്കുന്നു: ആരാണ് വന്നതെന്നും എന്തിനാണെന്നും പറയൂ, MDG IndianOil-ന്റെ ഫോം പൂരിപ്പിക്കുന്നു, നിങ്ങളുടെ ലെറ്റർഹെഡിൽ അംഗീകാര കത്ത് എഴുതുന്നു, പെർമിറ്റ് PDF നിങ്ങൾക്ക് അയയ്ക്കുന്നു, പണി കഴിഞ്ഞു എന്ന് പറയുമ്പോൾ അത് അവസാനിപ്പിക്കുന്നു',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil പഴയ പാസ്വേഡ് കാലഹരണപ്പെടുത്തുമ്പോൾ പുതിയ SDMS പാസ്വേഡ്, ഉടമയുടെ ഫോണിലെ OTP ഉപയോഗിച്ച് സെറ്റ് ചെയ്യുന്നു',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'പഴയ SDMS ലോഗിനിനുള്ള (IndianOil-ന്റെ Business Login) പുതിയ പാസ്വേഡ്, ഉടമയുടെ ഫോണിലെ OTP ഉപയോഗിച്ച് സെറ്റ് ചെയ്യുന്നു',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'ഉടമ IRAS പാസ്വേഡ് മറന്നുപോകുമ്പോൾ പുതിയ പാസ്വേഡ്, ഉടമയുടെ ഫോണിലെ OTP ഉപയോഗിച്ച് സെറ്റ് ചെയ്യുന്നു',
  'We have your message': 'നിങ്ങളുടെ സന്ദേശം ഞങ്ങൾക്ക് കിട്ടി',
  'We are looking at it': 'ഞങ്ങൾ അത് നോക്കുകയാണ്',
  'update by {when}': '{when}-നകം അറിയിപ്പ്',
  'We will look at this from 9 am': 'രാവിലെ 9 മുതൽ ഞങ്ങൾ ഇത് നോക്കും',
  'We are on it · update by {when}': 'ഞങ്ങൾ അതിന്റെ പിന്നിലുണ്ട് · {when}-നകം അറിയിപ്പ്',
  'Taking a little longer than we said': 'ഞങ്ങൾ പറഞ്ഞതിലും കുറച്ച് കൂടുതൽ സമയം എടുക്കുന്നു',
  'Done ✓': 'ചെയ്തു ✓',
  "Send yesterday's DSR again": 'ഇന്നലത്തെ DSR വീണ്ടും അയയ്ക്കൂ',
  'How much diesel did we sell today?': 'ഇന്ന് നമ്മൾ എത്ര ഡീസൽ വിറ്റു?',
  'How much variation is there in diesel?': 'ഡീസലിൽ എത്ര വ്യത്യാസമുണ്ട്?',
  'How much due do I have to pay today?': 'ഇന്ന് എത്ര ബാക്കി തുക അടയ്ക്കണം?',
  'How much DOD is left?': 'DOD എത്ര ബാക്കിയുണ്ട്?',
  'How much of my credit limit is left?': 'എന്റെ ക്രെഡിറ്റ് പരിധിയിൽ എത്ര ബാക്കിയുണ്ട്?',
  'Place a load of 12 KL HSD': '12 KL HSD ഓർഡർ ചെയ്യൂ',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'നാളത്തേക്ക് 8 KL ഡീസലും 4 KL പെട്രോളും ഓർഡർ ചെയ്യൂ',
  'Cancel this order': 'ഈ ഓർഡർ റദ്ദാക്കൂ',
  'How much stock do I have?': 'എനിക്ക് എത്ര സ്റ്റോക്ക് ഉണ്ട്?',
  'How much diesel is left in the tank?': 'ടാങ്കിൽ എത്ര ഡീസൽ ബാക്കിയുണ്ട്?',
  'What does the load plan say?': 'ലോഡ് പ്ലാൻ എന്താണ് പറയുന്നത്?',
  'Show me the tanker plan for the next few days': 'അടുത്ത ഏതാനും ദിവസത്തെ ടാങ്കർ പ്ലാൻ കാണിക്കൂ',
  'Is my supply open or stopped?': 'എന്റെ സപ്ലൈ തുറന്നിട്ടുണ്ടോ നിലച്ചോ?',
  'How many of today’s tank water checks are recorded?':
    'ഇന്നത്തെ ടാങ്ക് വെള്ളപരിശോധനകളിൽ എത്രയെണ്ണം രേഖപ്പെടുത്തി?',
  'Washroom cleanliness': 'വാഷ്റൂമിന്റെ വൃത്തി',
  'Branded fuels': 'ബ്രാൻഡഡ് ഇന്ധനങ്ങൾ',
  'Dealer commission paid': 'ഡീലർ കമ്മീഷൻ നൽകി',
  'Licence fee (SSLF) recovered': 'ലൈസൻസ് ഫീസ് (SSLF) തിരികെ പിടിച്ചു',
  'Xtra Power machine monthly rental': 'Xtra Power മെഷീൻ പ്രതിമാസ വാടക',
  'K0 merchant consent charge': 'K0 മർച്ചന്റ് സമ്മത ചാർജ്',
  'Machinery lease / rental charge': 'മെഷിനറി പാട്ടം / വാടക ചാർജ്',
  'Site modernisation EMI recovered': 'സൈറ്റ് മോഡേണൈസേഷൻ EMI തിരിച്ചുപിടിച്ചത്',
  'Corpus fund EMI recovered': 'കോർപ്പസ് ഫണ്ട് EMI തിരിച്ചുപിടിച്ചത്',
  'Fleet card settlement reversed': 'ഫ്ലീറ്റ് കാർഡ് സെറ്റിൽമെന്റ് തിരിച്ചാക്കി',
  'Indian Oil': 'ഇന്ത്യൻ ഓയിൽ',
  'Bharat Petroleum': 'ഭാരത് പെട്രോളിയം',
  'Hindustan Petroleum': 'ഹിന്ദുസ്ഥാൻ പെട്രോളിയം',
  '{0} tank gave no reading and is not counted':
    '{0} ടാങ്ക് റീഡിങ് തന്നില്ല, അത് കണക്കിൽ എടുത്തിട്ടില്ല',
  '{0} tanks gave no reading and are not counted':
    '{0} ടാങ്കുകൾ റീഡിങ് തന്നില്ല, അവ കണക്കിൽ എടുത്തിട്ടില്ല',
  'Complaint filed, number {0}.': 'പരാതി രജിസ്റ്റർ ചെയ്തു, നമ്പർ {0}.',
  'Complaint filed.': 'പരാതി രജിസ്റ്റർ ചെയ്തു.',
  'Complaint filed again, new number {0}.': 'പരാതി വീണ്ടും രജിസ്റ്റർ ചെയ്തു, പുതിയ നമ്പർ {0}.',
  'Complaint filed again.': 'പരാതി വീണ്ടും രജിസ്റ്റർ ചെയ്തു.',
  'Complaint filed ({0})': 'പരാതി രജിസ്റ്റർ ചെയ്തു ({0})',
  'Engineer {0} ({1}) is on it.': 'എൻജിനീയർ {0} ({1}) ഇത് നോക്കുന്നുണ്ട്.',
  'Engineer {0} is on it.': 'എൻജിനീയർ {0} ഇത് നോക്കുന്നുണ്ട്.',
  'He is expected within {0} hours.': 'അദ്ദേഹം {0} മണിക്കൂറിനുള്ളിൽ എത്തുമെന്ന് പ്രതീക്ഷിക്കുന്നു.',
  "Your Dealer's Kavach bill was due on {0}.":
    'നിങ്ങളുടെ Dealer Kavach ബിൽ {0}-ന് അടയ്ക്കേണ്ടതായിരുന്നു.',
  'Tanker number now: {0} (was {1})': 'ടാങ്കർ നമ്പർ ഇപ്പോൾ: {0} (മുൻപ് {1})',
  'Tanker number now: {0}': 'ടാങ്കർ നമ്പർ ഇപ്പോൾ: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ടാങ്കർ {0}-ന്റെ acknowledgement ഞങ്ങൾ നിങ്ങൾക്കു വേണ്ടി നൽകിയിട്ടുണ്ട്. വാഹനത്തിന്റെ അവസ്ഥ {1} എന്നാണ് നൽകിയിരിക്കുന്നത്; ഞങ്ങൾ വാഹനം പരിശോധിച്ചിട്ടില്ല.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ടാങ്കർ {0}-ന്റെ ({1} ഇൻവോയ്സുകൾ) acknowledgement ഞങ്ങൾ നിങ്ങൾക്കു വേണ്ടി നൽകിയിട്ടുണ്ട്. വാഹനത്തിന്റെ അവസ്ഥ {2} എന്നാണ് നൽകിയിരിക്കുന്നത്; ഞങ്ങൾ വാഹനം പരിശോധിച്ചിട്ടില്ല.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ടാങ്കറിന്റെ acknowledgement ഞങ്ങൾ നിങ്ങൾക്കു വേണ്ടി നൽകിയിട്ടുണ്ട്. വാഹനത്തിന്റെ അവസ്ഥ {0} എന്നാണ് നൽകിയിരിക്കുന്നത്; ഞങ്ങൾ വാഹനം പരിശോധിച്ചിട്ടില്ല.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ടാങ്കറിന്റെ ({0} ഇൻവോയ്സുകൾ) acknowledgement ഞങ്ങൾ നിങ്ങൾക്കു വേണ്ടി നൽകിയിട്ടുണ്ട്. വാഹനത്തിന്റെ അവസ്ഥ {1} എന്നാണ് നൽകിയിരിക്കുന്നത്; ഞങ്ങൾ വാഹനം പരിശോധിച്ചിട്ടില്ല.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'ശ്രദ്ധിക്കൂ: പോർട്ടലിൽ കുറവ് കാണിക്കുന്നുണ്ട്. ഞങ്ങൾ ക്ലെയിം ഒന്നും നൽകിയിട്ടില്ല; മാറ്റം വേണമെങ്കിൽ നിങ്ങളുടെ IndianOil സെയിൽസ് ഓഫീസറോട് സംസാരിക്കൂ.',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, നോസിൽ {1} — {2}',
  'Tank {0}': 'ടാങ്ക് {0}',
  '{0} total ({1} tanks)': 'ആകെ {0} ({1} ടാങ്ക്)',
  'Read at {0}': '{0}-ന് എടുത്ത റീഡിങ്',
  '{0} of {1} windows recorded': '{1}-ൽ {0} എണ്ണം രേഖപ്പെടുത്തി',
  '{0} to {1}': '{0} മുതൽ {1} വരെ',
  '{0}evaporation & handling on sales ({1} L)':
    '{0}വിൽപ്പനയിലെ ബാഷ്പീകരണവും കൈകാര്യം ചെയ്യലും ({1} ലിറ്റർ)',
  'Stock at 6 AM, {0}': 'രാവിലെ 6 മണിയിലെ സ്റ്റോക്ക്, {0}',
  'Tanker {0}': 'ടാങ്കർ {0}',
  'Order on {0}': '{0}-ലെ ഓർഡർ',
  'Unload on {0}': '{0}-ലെ ഇറക്കം',
  'Orders for the next {0} days': 'അടുത്ത {0} ദിവസത്തെ ഓർഡറുകൾ',
  'Deposit {0} before ordering': 'ഓർഡർ ചെയ്യുന്നതിന് മുൻപ് {0} നിക്ഷേപിക്കൂ',
  'Credit covers this tanker ({0} available)': 'ക്രെഡിറ്റ് ഈ ടാങ്കറിന് മതിയാകും ({0} ലഭ്യമാണ്)',
  '{0} of {1} · full list in the app': '{1}-ൽ {0} · മുഴുവൻ പട്ടികയും ആപ്പിൽ',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1}-ൽ ഏറ്റവും പുതിയ {0} കാണിക്കുന്നു — താഴെയുള്ള ആകെത്തുക എല്ലാ {1}-നെയും ഉൾക്കൊള്ളുന്നു',
  'Charged, of these {0}': 'ഈടാക്കിയത്, ഇതിൽ {0}',
  'Paid to you, of these {0}': 'നിങ്ങൾക്ക് നൽകിയത്, ഇതിൽ {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} അവസ്ഥകൾ പോർട്ടലിൽ നിന്ന് വായിക്കാൻ കഴിഞ്ഞില്ല — അവ നേരിട്ട് പരിശോധിക്കൂ.',
  'Short: {0} L': 'കുറവ്: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: ആകെ കുറവ് {1} L · ക്ലെയിം കുറവ് {2} L',
  'and {0} more — see the app': 'ഇനിയും {0} എണ്ണം കൂടി ഉണ്ട് — ആപ്പ് നോക്കൂ',
  '{0} items': '{0} ഇനങ്ങൾ',
  '{0} items pending': '{0} ഇനങ്ങൾ ബാക്കി',
  'Order {0} is cancelled on the portal.': 'ഓർഡർ {0} പോർട്ടലിൽ റദ്ദാക്കിയിട്ടുണ്ട്.',
  'Your order is cancelled on the portal.': 'നിങ്ങളുടെ ഓർഡർ പോർട്ടലിൽ റദ്ദാക്കിയിട്ടുണ്ട്.',
  'The portal did not cancel order {0}.': 'പോർട്ടൽ ഓർഡർ {0} റദ്ദാക്കിയില്ല.',
  'The portal did not cancel your order.': 'പോർട്ടൽ നിങ്ങളുടെ ഓർഡർ റദ്ദാക്കിയില്ല.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ഓർഡർ {0}-ന് റദ്ദാക്കൽ അമർത്തിയിരുന്നു, പക്ഷേ പോർട്ടലിന്റെ മറുപടി വായിക്കാൻ കഴിഞ്ഞില്ല. ഞങ്ങൾ ഓർഡർ ലിസ്റ്റ് പരിശോധിച്ച് നിങ്ങളെ അറിയിക്കും.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'നിങ്ങളുടെ ഓർഡറിന് റദ്ദാക്കൽ അമർത്തിയിരുന്നു, പക്ഷേ പോർട്ടലിന്റെ മറുപടി വായിക്കാൻ കഴിഞ്ഞില്ല. ഞങ്ങൾ ഓർഡർ ലിസ്റ്റ് പരിശോധിച്ച് നിങ്ങളെ അറിയിക്കും.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ഓർഡർ {0} റദ്ദാക്കിയില്ല — 30 മിനിറ്റിനുള്ളിൽ പോർട്ടലിൽ എത്താൻ കഴിഞ്ഞില്ല.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'നിങ്ങളുടെ ഓർഡർ റദ്ദാക്കിയില്ല — 30 മിനിറ്റിനുള്ളിൽ പോർട്ടലിൽ എത്താൻ കഴിഞ്ഞില്ല.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ഓർഡർ {0} ഇപ്പോൾ IndianOil ന്റെ ഓർഡർ ലിസ്റ്റിൽ ഇല്ല, അതിനാൽ റദ്ദാക്കാൻ ഒന്നുമില്ല. ഞങ്ങൾ ഒന്നും മാറ്റിയിട്ടില്ല.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'നിങ്ങളുടെ ഓർഡർ ഇപ്പോൾ IndianOil ന്റെ ഓർഡർ ലിസ്റ്റിൽ ഇല്ല, അതിനാൽ റദ്ദാക്കാൻ ഒന്നുമില്ല. ഞങ്ങൾ ഒന്നും മാറ്റിയിട്ടില്ല.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ഓർഡർ {0} റദ്ദാക്കിയില്ല — പോർട്ടൽ റദ്ദാക്കാനുള്ള വഴി തന്നില്ല, അല്ലെങ്കിൽ ഞങ്ങൾക്ക് തിരഞ്ഞെടുക്കാവുന്ന കാരണം തന്നില്ല. ഒന്നും മാറിയിട്ടില്ല.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'നിങ്ങളുടെ ഓർഡർ റദ്ദാക്കിയില്ല — പോർട്ടൽ റദ്ദാക്കാനുള്ള വഴി തന്നില്ല, അല്ലെങ്കിൽ ഞങ്ങൾക്ക് തിരഞ്ഞെടുക്കാവുന്ന കാരണം തന്നില്ല. ഒന്നും മാറിയിട്ടില്ല.',
  'IndianOil has stopped your supply until it is submitted.':
    'ഇത് സമർപ്പിക്കുന്നതുവരെ IndianOil നിങ്ങളുടെ സപ്ലൈ നിർത്തിവച്ചിരിക്കുന്നു.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'ഇത് ഉടൻ സമർപ്പിക്കണം, ഇല്ലെങ്കിൽ IndianOil നിങ്ങളുടെ വിതരണം നിർത്തിയേക്കാം.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'ഞങ്ങൾ ഇത് നിങ്ങൾക്കായി സമർപ്പിക്കാം. താഴെയുള്ള “എനിക്ക് വേണ്ടി ചെയ്യൂ” അമർത്തി ചോദിക്കുന്നത് അയയ്ക്കൂ.',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: ഒരു നോസിൽ ജീവനക്കാരനെ ചേർക്കൂ',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ആപ്പിൽ ഉടമ ഒരു നോസിൽ ജീവനക്കാരനെ പേരും 6 അക്ക PIN-ഉം നൽകി ചേർക്കുന്നു; അയാൾ പെട്രോൾ പമ്പിലെ ഫോണിൽ ലോഗിൻ ചെയ്യുന്നു, അല്ലെങ്കിൽ ഉടമയുടെ WhatsApp-ലേക്ക് വരുന്ന കോഡ് ഉപയോഗിച്ച് അയാളുടെ സ്വന്തം ഫോൺ ചേരുന്നു; അയാൾ പോകുമ്പോൾ ഓഫ് ചെയ്യുന്നു.',
  'Add a nozzle man': 'ഒരു നോസിൽ ജീവനക്കാരനെ ചേർക്കൂ',
  'Menu, then Staff': 'മെനു, പിന്നെ Staff',
  'New person: name and role': 'പുതിയ ആൾ: പേരും റോളും',
  'A 6-digit PIN, then Save': '6 അക്ക PIN, പിന്നെ സേവ് ചെയ്യൂ',
  'Signing in on the pump phone': 'പെട്രോൾ പമ്പിലെ ഫോണിൽ ലോഗിൻ ചെയ്യൽ',
  'His own phone: send him the steps': 'അദ്ദേഹത്തിന്റെ സ്വന്തം ഫോൺ: ഘട്ടങ്ങൾ അദ്ദേഹത്തിന് അയയ്ക്കൂ',
  'On his phone: add it to the pump': 'അദ്ദേഹത്തിന്റെ ഫോണിൽ: പെട്രോൾ പമ്പിലേക്ക് ചേർക്കൂ',
  'The WhatsApp code, then his PIN': 'WhatsApp കോഡ്, പിന്നെ അയാളുടെ PIN',
  'Switch off one who leaves': 'പോകുന്ന ആളെ ഓഫ് ചെയ്യൂ',
  'After switching off': 'ഓഫ് ചെയ്ത ശേഷം',
  'His name on every fill': 'ഓരോ ഫില്ലിലും അദ്ദേഹത്തിന്റെ പേര്',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: ബില്ലിലെ ലെറ്റർഹെഡ്, ബിൽ ഏത് സമയം വരെ ഓടണം എന്നത്',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"Pump details"-ൽ രണ്ട് ലോഗോ, പേരിന് താഴെയുള്ള വരി, ബില്ലിൽ അച്ചടിക്കുന്ന നമ്പറുകൾ എന്നിവ ചേർക്കൂ, അല്ലെങ്കിൽ അച്ചടിച്ച ലെറ്റർഹെഡിന്റെ ഒരു ഫോട്ടോ; "Make a bill"-ൽ ബിൽ ഏത് സമയം വരെ ഓടണം എന്ന് തിരഞ്ഞെടുക്കൂ.',
  'the bill’s letterhead, and till what time a bill runs':
    'ബില്ലിലെ ലെറ്റർഹെഡ്, ബിൽ ഏത് സമയം വരെ ഓടണം എന്നത്',
  'The two logos': 'രണ്ട് ലോഗോകൾ',
  'Name and numbers': 'പേരും നമ്പറുകളും',
  'Or a picture of the letterhead': 'അല്ലെങ്കിൽ ലെറ്റർഹെഡിന്റെ ഒരു ചിത്രം',
  'Till what time': 'എത്ര മണി വരെ',
  'The letterhead on the bill': 'ബില്ലിലെ ലെറ്റർഹെഡ്',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: ദിവസവും ചെയ്യുന്ന ജോലി (ഫില്ലുകൾ, ലൈറ്റുകൾ, ബില്ലുകൾ, പേയ്മെന്റുകൾ)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'നോസിൽ ജീവനക്കാരന്റെ ദിവസം: പേരും PIN-ഉം, ട്രക്ക് നമ്പർ, പച്ച കാർഡ്, രൂപ ടൈപ്പ് ചെയ്യുന്നത്, ഒരു ഫോട്ടോ, പിന്നെ Done; ചുവപ്പ്, ആംബർ കാർഡുകൾ; "My fills today"; പിന്നെ ഉടമയുടെ ദിവസം: ആകെ ബാക്കി തുക, ബില്ലുകൾ, ലഭിച്ച പേയ്മെന്റുകൾ.',
  'the daily work (fills, lights, bills, payments)':
    'ദിവസവും ചെയ്യുന്ന ജോലി (ഫില്ലുകൾ, ലൈറ്റുകൾ, ബില്ലുകൾ, പേയ്മെന്റുകൾ)',
  'At the nozzle': 'നോസിലിൽ',
  'My fills today': 'ഇന്നത്തെ എന്റെ ഫില്ലുകൾ',
  'The owner’s day': 'ഉടമയുടെ ദിവസം',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: പച്ച, ചുവപ്പ്, ആമ്പർ കാർഡ്, തെറ്റായ ഫിൽ ശരിയാക്കൽ',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'നോസിലിൽ: പച്ച എന്നാൽ ഫിൽ ചെയ്യാം; ചുവപ്പ് എന്നാൽ ഇന്ന് അഭ്യർത്ഥന ഇല്ല (ക്രെഡിറ്റ് ഇല്ല, പണം മതി); രൂപ ബാക്കിയുള്ള ക്രെഡിറ്റിനെ കടന്നാൽ മാനേജരുടെ PIN വേണം. തെറ്റായ ഫിൽ രണ്ട് മിനിറ്റിനുള്ളിൽ "Fix" ഉപയോഗിച്ച് ശരിയാക്കാം.',
  'the green, red and amber card, and fixing a wrong fill':
    'പച്ച, ചുവപ്പ്, ആമ്പർ കാർഡ്, തെറ്റായ ഫിൽ ശരിയാക്കൽ',
  'The green card': 'പച്ച കാർഡ്',
  'The red card': 'ചുവപ്പ് കാർഡ്',
  'More than the credit left': 'ബാക്കിയുള്ള ക്രെഡിറ്റിൽ കൂടുതൽ',
  'A wrong fill': 'ഒരു തെറ്റായ ഫിൽ',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: തെറ്റായതോ മറന്നതോ ആയ PIN (Pump ആപ്പ്)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'തെറ്റായ PIN അടിച്ചാൽ ഇനി എത്ര ശ്രമം ബാക്കി എന്ന് കാണിക്കും; അഞ്ച് തവണ തെറ്റിയാൽ പതിനഞ്ച് മിനിറ്റ് ലോക്ക് ആകും. ഉടമ Staff-ൽ നിന്ന് PIN മാറ്റും, നിങ്ങളുടെ സ്വന്തം PIN Menu-വിൽ നിന്ന് മാറ്റാം, പ്രാഥമിക ഉടമ ലോക്ക് ആയാൽ MDG-യെ വിളിക്കൂ.',
  'a wrong or forgotten PIN (Pump app)': 'തെറ്റായതോ മറന്നതോ ആയ PIN (Pump ആപ്പ്)',
  'A wrong PIN': 'തെറ്റായ PIN',
  'The owner changes the PIN': 'ഉടമ PIN മാറ്റുന്നു',
  'Try again': 'വീണ്ടും ശ്രമിക്കൂ',
  'Changing your own PIN': 'നിങ്ങളുടെ സ്വന്തം PIN മാറ്റുന്നത്',
  'The primary owner’s PIN': 'പ്രാഥമിക ഉടമയുടെ PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: സ്വന്തം ഫോണിൽ ഒരു പെട്രോൾ പമ്പിൽ ചേരൂ (ഏത് ബട്ടൺ?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ഇതിനകം Khata Kavach-ൽ ഉള്ള ഒരു പെട്രോൾ പമ്പിൽ ചേരാൻ: "Add this phone to a pump" അമർത്തൂ, പ്രാഥമിക ഉടമയുടെ നമ്പർ ടൈപ്പ് ചെയ്യൂ, കോഡ് അദ്ദേഹത്തിന്റെ WhatsApp-ലേക്ക് പോകും, പിന്നെ നിങ്ങളുടെ പേരും PIN-ഉം. തെറ്റായ ബട്ടൺ അമർത്തിയാൽ എന്ത് ചെയ്യണം എന്നതും.',
  'join a pump with your own phone (which button?)':
    'സ്വന്തം ഫോണിൽ ഒരു പെട്രോൾ പമ്പിൽ ചേരൂ (ഏത് ബട്ടൺ?)',
  'The right button': 'ശരിയായ ബട്ടൺ',
  'The owner’s number': 'ഉടമയുടെ നമ്പർ',
  'The code': 'കോഡ്',
  'Your name, your PIN': 'നിങ്ങളുടെ പേര്, നിങ്ങളുടെ PIN',
  'Tapped the wrong button?': 'തെറ്റായ ബട്ടൺ അമർത്തിയോ?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: ഒരു ഉടമയെ ഉണ്ടാക്കൂ, അല്ലെങ്കിൽ മാനേജറായി മാറൂ',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ആപ്പിൽ ഒരു ഉടമയ്ക്ക് ആരെയും ഉടമയാക്കാം, അല്ലെങ്കിൽ ഒരു ഉടമയെ മാനേജരാക്കാം. പ്രാഥമിക ഉടമ (പെട്രോൾ പമ്പ് തുടങ്ങിയ ആൾ) ആദ്യം മറ്റേ ഉടമയുടെ WhatsApp-ലേക്ക് വരുന്ന കോഡ് വഴി ഈ റോൾ കൈമാറുന്നു, പിന്നെ ഒഴിയാം. മാനേജർമാർക്കും നോസിൽ ജീവനക്കാർക്കും ഇത് സാധിക്കില്ല.',
  'Make an owner, or step down': 'ഒരു ഉടമയെ ഉണ്ടാക്കൂ, അല്ലെങ്കിൽ മാറി നിൽക്കൂ',
  'Menu, Staff, and Owner as the role': 'മെനു, Staff, റോളായി ഉടമ',
  'The app explains first, then Yes': 'ആപ്പ് ആദ്യം വിശദീകരിക്കും, പിന്നെ അതെ',
  'Make another owner a manager': 'മറ്റൊരു ഉടമയെ മാനേജറാക്കൂ',
  'After he becomes a manager': 'അദ്ദേഹം മാനേജറായ ശേഷം',
  'The primary owner hands over first': 'പ്രൈമറി ഉടമ ആദ്യം കൈമാറണം',
  'Make another owner the primary': 'മറ്റൊരു ഉടമയെ പ്രൈമറിയാക്കൂ',
  'Your PIN, then their mobile': 'നിങ്ങളുടെ PIN, പിന്നെ അവരുടെ മൊബൈൽ',
  'Now your own name, then Manager': 'ഇനി നിങ്ങളുടെ സ്വന്തം പേര്, പിന്നെ മാനേജർ',
  'Step down to manager yourself': 'നിങ്ങൾ തന്നെ മാനേജറായി മാറൂ',
  'Only an owner decides': 'ഒരു ഉടമ മാത്രമേ തീരുമാനിക്കൂ',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: പുതിയ ഒരാൾക്ക് ഫോൺ നൽകൂ (ഉടമയ്ക്ക്)',
  'give a new person a phone (for the owner)': 'പുതിയ ഒരാൾക്ക് ഫോൺ നൽകൂ (ഉടമയ്ക്ക്)',
  'The Phones page': 'ഫോണുകളുടെ പേജ്',
  'Confirm your number first': 'ആദ്യം നിങ്ങളുടെ നമ്പർ സ്ഥിരീകരിക്കൂ',
  'Send it to the new person': 'പുതിയ ആൾക്ക് അയയ്ക്കൂ',
  'Who gets the code': 'കോഡ് ആർക്ക് കിട്ടും',
  'His first PIN': 'അദ്ദേഹത്തിന്റെ ആദ്യ PIN',
  'Switch a phone off': 'ഒരു ഫോൺ ഓഫ് ചെയ്യൂ',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: ബാക്കി തുക, അത് ചോദിക്കുന്നത്, ബിൽ ഉണ്ടാക്കുന്നത്, പേയ്മെന്റ് രേഖപ്പെടുത്തുന്നത്',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"Total owed"-ൽ നിന്ന് ഇന്നത്തെ ക്രെഡിറ്റും മാസത്തെ കണക്കും കാണൂ; ട്രാൻസ്പോർട്ടറുടെ പേജിൽ നിന്ന് WhatsApp-ൽ ചോദിക്കൂ; "Make bill" ഉപയോഗിച്ച് നമ്പറുള്ള ഒരു ബിൽ ഉണ്ടാക്കി അയയ്ക്കൂ; "Money received" ഉപയോഗിച്ച് പണം രേഖപ്പെടുത്തൂ.',
  'what is owed, asking for it, making a bill, recording a payment':
    'ബാക്കി തുക, അത് ചോദിക്കുന്നത്, ബിൽ ഉണ്ടാക്കുന്നത്, പേയ്മെന്റ് രേഖപ്പെടുത്തുന്നത്',
  'How much is owed': 'എത്ര ബാക്കി തുക ഉണ്ട്',
  'Ask for the money': 'പണം ചോദിക്കൂ',
  'Make the bill': 'ബിൽ ഉണ്ടാക്കൂ',
  'Money received': 'ലഭിച്ച പണം',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: പെട്രോൾ പമ്പിന്റെ ബാങ്ക് അക്കൗണ്ട് (ബാങ്കും അവസാന നാല് അക്കങ്ങളും)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'ഒരു പേയ്മെന്റ് നടന്നു എന്ന് ഒരു അറിയിപ്പ് പറയുന്നു; പണം അക്കൗണ്ടിൽ എത്തി എന്ന് ബാങ്ക് സ്ഥിരീകരിക്കുന്നു. പെട്രോൾ പമ്പിലെ ഓൺലൈൻ പണം പോകുന്ന അക്കൗണ്ടിന്റെ ബാങ്ക് തിരഞ്ഞെടുത്ത് അതിന്റെ അവസാന നാല് അക്കങ്ങൾ മാത്രം ടൈപ്പ് ചെയ്യൂ. മുഴുവൻ അക്കൗണ്ട് നമ്പറോ പാസ്വേഡോ PIN-ഓ OTP-യോ ഒരിക്കലും വേണ്ട.',
  'the pump’s bank account (the bank and last four digits)':
    'പെട്രോൾ പമ്പിന്റെ ബാങ്ക് അക്കൗണ്ട് (ബാങ്കും അവസാന നാല് അക്കങ്ങളും)',
  Why: 'എന്തിന്',
  'Pick the bank': 'ബാങ്ക് തിരഞ്ഞെടുക്കൂ',
  'The last four digits': 'അവസാന നാല് അക്കങ്ങൾ',
  Done: 'കഴിഞ്ഞു',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: കാർഡ് മെഷീൻ, അങ്ങനെ കാർഡ് പണം ശരിയായ ദിവസം കണക്കാക്കപ്പെടും',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'കാർഡ് പണം പിറ്റേന്ന് ഒറ്റ തുകയായി ബാങ്കിൽ എത്തുന്നു; മെഷീൻ ചേർത്താൽ അത് ശരിയായ ദിവസം കണക്കാക്കും. മെഷീന്റെ പേര്, ആരുടെ മെഷീൻ, ഏത് അക്കൗണ്ട്. കീ ചേർത്ത Paytm അല്ലെങ്കിൽ PhonePe മെഷീന് മറ്റൊന്നും വേണ്ട; മറ്റുള്ളവയ്ക്ക് രാത്രിയിലെ സ്ലിപ്പിന്റെ ഫോട്ടോ വേണം.',
  'the card machine, so card money counts on the right day':
    'കാർഡ് മെഷീൻ, അങ്ങനെ കാർഡ് പണം ശരിയായ ദിവസം കണക്കാക്കപ്പെടും',
  'Three things': 'മൂന്ന് കാര്യങ്ങൾ',
  'The night slip': 'രാത്രിയിലെ സ്ലിപ്പ്',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: രാവിലത്തെ കണക്ക് (ഓൺലൈൻ പണവും ഡ്രോയറിലെ പണവും)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'സെറ്റപ്പ് കഴിഞ്ഞാൽ, ഓരോ രാവിലെയും: ഇന്നലത്തെ ആകെ ഓൺലൈൻ പണവും ഡ്രോയറിൽ ഉണ്ടാകേണ്ട പണവും (ഇന്ധന വിൽപ്പന കുറച്ച് ക്രെഡിറ്റ്, ഫ്ലീറ്റ് കാർഡുകൾ, ഓൺലൈൻ). പണം വന്ന ഓരോ വഴിയും വേറെ വേറെ കാണിക്കും; ദിവസേനയുള്ള ലിങ്ക് ഇല്ലാത്ത ബാങ്ക് കഴിഞ്ഞ മാസത്തെ സ്റ്റേറ്റ്മെന്റ് 7-ാം തീയതിക്കകം അയയ്ക്കും.',
  'the morning account (online money and drawer cash)':
    'രാവിലത്തെ കണക്ക് (ഓൺലൈൻ പണവും ഡ്രോയറിലെ പണവും)',
  'Setup finished': 'സെറ്റപ്പ് കഴിഞ്ഞു',
  'Yesterday’s online money': 'ഇന്നലത്തെ ഓൺലൈൻ പണം',
  'Cash in the drawer': 'ഡ്രോയറിലെ പണം',
  'Where it came from': 'എവിടെ നിന്ന് വന്നു',
  'Once a month': 'മാസത്തിൽ ഒരിക്കൽ',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'Menu-വിലെ Online payments: ഓരോ രാവിലെയും ഇന്നലത്തെ ഓൺലൈൻ പണവും ഡ്രോയറിൽ ഉണ്ടാകേണ്ട പണവും. ആപ്പ് നോക്കുക മാത്രം ചെയ്യുന്നു: പണം അയയ്ക്കാൻ ബട്ടൺ ഇല്ല, ഞങ്ങൾ ഒരിക്കലും ബാങ്ക് പാസ്വേഡോ PIN-ഓ OTP-യോ ചോദിക്കില്ല. ഒരിക്കൽ മാത്രമുള്ള സെറ്റപ്പ്; ആദ്യ ഘട്ടം മാത്രം മതി.',
  'Where to find it': 'എവിടെ കിട്ടും',
  'Is it safe?': 'സുരക്ഷിതമാണോ?',
  'What there is to do': 'ചെയ്യാനുള്ളത് എന്താണ്',
  Start: 'തുടങ്ങൂ',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ബാങ്ക് സ്റ്റേറ്റ്മെന്റ് എല്ലാ രാവിലെയും തനിയെ',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'നിങ്ങളുടെ ബാങ്ക് ലിങ്ക് ചെയ്യാൻ പറ്റുമ്പോൾ കാണിക്കും: ഒരു തവണ അംഗീകരിക്കൂ, സ്റ്റേറ്റ്മെന്റ് ഓരോ രാവിലെയും തനിയെ എത്തും. "Link bank", നിങ്ങളുടെ PIN, പിന്നെ ബാങ്കിന്റെ സ്വന്തം പേജിൽ ലോഗിനും OTP-യും ടൈപ്പ് ചെയ്യൂ. ചില ബാങ്കുകൾക്ക് രണ്ടോ മൂന്നോ ദിവസം എടുക്കും; ഞങ്ങൾക്ക് വായിക്കാൻ മാത്രമേ കഴിയൂ.',
  'the bank statement every morning, by itself': 'ബാങ്ക് സ്റ്റേറ്റ്മെന്റ് എല്ലാ രാവിലെയും തനിയെ',
  'What it does': 'ഇത് എന്ത് ചെയ്യും',
  'Your bank’s way': 'നിങ്ങളുടെ ബാങ്കിന്റെ രീതി',
  'The bank’s own page': 'ബാങ്കിന്റെ സ്വന്തം പേജ്',
  Approval: 'അനുമതി',
  'Who it is for': 'ആർക്കു വേണ്ടിയാണ്',
  'Where the key is': 'കീ എവിടെയാണ്',
  'Enter it here': 'ഇവിടെ നൽകൂ',
  'The key is safe': 'കീ സുരക്ഷിതമാണ്',
  'The check': 'പരിശോധന',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: കൗണ്ടറിലെ ഫോണിൽ പേയ്മെന്റ് അറിയിപ്പുകൾ',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'PhonePe, Paytm അല്ലെങ്കിൽ ബാങ്ക് ആപ്പിന്റെ പണം ലഭിച്ച അറിയിപ്പുകൾ വരുന്ന Android ഫോണിൽ: "Switch on", നിങ്ങളുടെ PIN, ഫോണിന്റെ സെറ്റിങ്സിൽ Khata Kavach Pump ഓണാക്കുക, ബാറ്ററി നിയന്ത്രണം വേണ്ട, പിന്നെ ഒരു രൂപയുടെ പരിശോധന. പണം ലഭിച്ച അറിയിപ്പുകൾ മാത്രമേ വായിക്കൂ.',
  'payment alerts on the counter phone': 'കൗണ്ടറിലെ ഫോണിൽ പേയ്മെന്റ് അറിയിപ്പുകൾ',
  'Which phone': 'ഏത് ഫോൺ',
  'Know this first': 'ആദ്യം ഇത് അറിയൂ',
  'What we read': 'ഞങ്ങൾ വായിക്കുന്നത്',
  'Your PIN': 'നിങ്ങളുടെ PIN',
  'The phone’s settings': 'ഫോണിലെ സെറ്റിംഗ്സ്',
  Battery: 'ബാറ്ററി',
  'The one-rupee check': 'ഒരു രൂപയുടെ പരിശോധന',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: പ്രൈമറി ഉടമ ആരാണ്, അത് കൈമാറുന്നത് എങ്ങനെ',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'പെട്രോൾ പമ്പ് തുടങ്ങിയ ആളാണ് പ്രാഥമിക ഉടമ; ഓരോ പുതിയ ഫോണിന്റെയും കോഡ് അദ്ദേഹത്തിന്റെ WhatsApp-ലേക്ക് പോകും. മറ്റ് ഉടമകൾക്ക് അദ്ദേഹത്തെ മാറ്റാനോ ഓഫ് ചെയ്യാനോ കഴിയില്ല. മറ്റൊരു ഉടമയ്ക്ക് കൈമാറാൻ: നിങ്ങളുടെ PIN, അദ്ദേഹത്തിന്റെ നമ്പർ, അദ്ദേഹത്തിന്റെ WhatsApp-ലെ കോഡ്.',
  'who the primary owner is, and handing it on': 'പ്രൈമറി ഉടമ ആരാണ്, അത് കൈമാറുന്നത് എങ്ങനെ',
  'Who the primary owner is': 'പ്രൈമറി ഉടമ ആരാണ്',
  'Hand it to another owner': 'മറ്റൊരു ഉടമയ്ക്ക് കൈമാറൂ',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: രാവിലത്തെ നിരക്ക്, സിഗ്നൽ ഇല്ലാത്തപ്പോൾ',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'ഓരോ രാവിലെയും ഇന്നത്തെ നിരക്ക് നൽകൂ (അല്ലെങ്കിൽ "same as yesterday"); ഒരു ഫില്ലിൽ രൂപ ടൈപ്പ് ചെയ്യൂ, ലിറ്റർ ആപ്പ് കണക്കാക്കും. അസാധാരണമായ നിരക്ക് ആണെങ്കിൽ ചോദിക്കും. സിഗ്നൽ ഇല്ലെങ്കിൽ ഫിൽ ഫോണിൽ തന്നെ നിൽക്കും, സിഗ്നൽ തിരിച്ചു വരുമ്പോൾ പോകും.',
  'the morning rate, and when there is no signal': 'രാവിലത്തെ നിരക്ക്, സിഗ്നൽ ഇല്ലാത്തപ്പോൾ',
  'The morning rate': 'രാവിലത്തെ നിരക്ക്',
  'Why the rate': 'എന്തിനാണ് നിരക്ക്',
  'No signal': 'സിഗ്നൽ ഇല്ല',
  'Signal is back': 'സിഗ്നൽ തിരിച്ചെത്തി',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: നിങ്ങളുടെ പെട്രോൾ പമ്പ് തുടങ്ങൂ (ആദ്യ ദിവസം)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'പെട്രോൾ പമ്പ് ഉടമയുടെ ആദ്യ ദിവസം: ആപ്പിൽ നിങ്ങളുടെ പെട്രോൾ പമ്പ് തുടങ്ങൂ, WhatsApp കോഡ് ഉപയോഗിച്ച് നിങ്ങളുടെ നമ്പർ സ്ഥിരീകരിക്കൂ, ഇന്ധനങ്ങൾ, പെട്രോൾ പമ്പ് വിവരങ്ങൾ, ആദ്യത്തെ ട്രാൻസ്പോർട്ടർ, ഒരു നോസിൽ ജീവനക്കാരൻ, പമ്പിലെ ഫോൺ എന്നിവ തിരഞ്ഞെടുക്കൂ.',
  'start your pump (the first day)': 'നിങ്ങളുടെ പെട്രോൾ പമ്പ് തുടങ്ങൂ (ആദ്യ ദിവസം)',
  'The first transporter': 'ആദ്യത്തെ ട്രാൻസ്പോർട്ടർ',
  'A nozzle man and phones': 'ഒരു നോസിൽ ജീവനക്കാരനും ഫോണുകളും',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: പുതിയ ഫോൺ, മറന്ന PIN, അല്ലെങ്കിൽ രണ്ടാമത്തെ പെട്രോൾ പമ്പിന്റെ ലിങ്ക്',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'നമ്പർ ഇതിനകം Khata Kavach-ൽ ഉള്ളവർക്ക്: "Sign in to your account", നിങ്ങളുടെ നമ്പറും WhatsApp കോഡും, പിന്നെ നിങ്ങളുടെ PIN. മറന്നുപോയാൽ "Forgot your PIN?" അതേ കോഡ് ഉപയോഗിച്ച് പുതിയത് ഉണ്ടാക്കും; നിങ്ങളുടെ മറ്റ് ഫോണുകൾ സൈൻ ഔട്ട് ആകും.',
  'new phone, forgotten PIN, or a second pump’s link':
    'പുതിയ ഫോൺ, മറന്ന PIN, അല്ലെങ്കിൽ രണ്ടാമത്തെ പെട്രോൾ പമ്പിന്റെ ലിങ്ക്',
  'A second pump’s link': 'രണ്ടാമത്തെ പെട്രോൾ പമ്പിന്റെ ലിങ്ക്',
  'Mobile and code': 'മൊബൈൽ നമ്പറും കോഡും',
  'You are in': 'നിങ്ങൾ അകത്തായി',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'പെട്രോൾ പമ്പ് WhatsApp-ൽ ഒരു ലിങ്ക് അയച്ചിട്ടുണ്ട്: അത് തുറക്കൂ, നിങ്ങളുടെ പേര് നൽകൂ, നിങ്ങളുടെ സ്വന്തം WhatsApp-ലെ കോഡ് ഉപയോഗിച്ച് നിങ്ങളുടെ മൊബൈൽ സ്ഥിരീകരിക്കൂ (നമ്പർ ടൈപ്പ് ചെയ്തത് പെട്രോൾ പമ്പാണ്, നിങ്ങളല്ല), നിങ്ങളുടെ PIN ഉണ്ടാക്കൂ, പെട്രോൾ പമ്പിന്റെ നിബന്ധനകളിൽ "I agree" അമർത്തൂ.',
  'the pump’s link, the first time': 'പെട്രോൾ പമ്പിന്റെ ലിങ്ക്, ആദ്യമായി',
  'Open the link': 'ലിങ്ക് തുറക്കൂ',
  'Confirm your mobile': 'നിങ്ങളുടെ മൊബൈൽ സ്ഥിരീകരിക്കൂ',
  'The pump’s terms': 'പെട്രോൾ പമ്പിന്റെ നിബന്ധനകൾ',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: നിങ്ങളുടെ അക്കൗണ്ടും ബില്ലും ഓരോ ഫില്ലും വായിക്കൂ',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'Home-ൽ ബാക്കിയുള്ള ക്രെഡിറ്റും ബാക്കി തുകയും കാണാം; "Bills"-ൽ പെട്രോൾ പമ്പിന്റെ ബില്ലും ഒരു UPI പേ ബട്ടണും ഉണ്ട്; "See account" ഓരോ ഫില്ലും കാണിക്കും, ഒരു വരിയിൽ ഇന്ധനം, ലിറ്റർ, നിരക്ക്, എപ്പോൾ, ആര് ഫിൽ ചെയ്തു എന്നിവ ഉണ്ടാകും.',
  'read your account, the bill and every fill': 'നിങ്ങളുടെ അക്കൗണ്ടും ബില്ലും ഓരോ ഫില്ലും വായിക്കൂ',
  Home: 'ഹോം',
  'The bill': 'ബിൽ',
  'The account': 'അക്കൗണ്ട്',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ഒരു ട്രാൻസ്പോർട്ടർ മുൻപ് മുതൽ നൽകാനുള്ളത് ചേർക്കൂ',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ട്രാൻസ്പോർട്ടറെ ചേർക്കുമ്പോൾ "മുൻപത്തെ ബാക്കി ഉണ്ടോ?" എന്നതിന് അതെ എന്ന് ഉത്തരം നൽകി പേപ്പർ ബുക്കിലെ ബാക്കി തുക എഴുതൂ; നേരത്തെ ചേർത്ത ആളിന് അയാളുടെ പേജ് → കൂടുതൽ → പഴയ ബാക്കി ചേർക്കൂ; നിബന്ധനകൾ സമ്മതിക്കുന്നതിന് മുൻപ് ട്രാൻസ്പോർട്ടർ ആ തുക കാണും.',
  'enter what a transporter already owes from before':
    'ഒരു ട്രാൻസ്പോർട്ടർ മുൻപ് മുതൽ നൽകാനുള്ളത് ചേർക്കൂ',
  'A new transporter': 'പുതിയ ട്രാൻസ്പോർട്ടർ',
  'Credit from before': 'മുൻപത്തെ ക്രെഡിറ്റ്',
  Added: 'ചേർത്തു',
  'A transporter added earlier': 'നേരത്തേ ചേർത്ത ട്രാൻസ്പോർട്ടർ',
  'On the transporter’s phone': 'ട്രാൻസ്പോർട്ടറുടെ ഫോണിൽ',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ട്രാൻസ്പോർട്ടറുടെ ഉടമ ക്രമീകരണങ്ങളിൽ ആളുകൾ തുറന്ന് ഒരു മാനേജറെ ചേർക്കുന്നു, WhatsApp-ൽ ലിങ്ക് അയയ്ക്കുന്നു (അയാൾ സ്വന്തം PIN ഉണ്ടാക്കും), ആരെയെങ്കിലും ഓഫ് ചെയ്യുന്നു, ട്രക്കുകളിൽ പല ട്രക്ക് നമ്പറുകൾ ഒരുമിച്ച് പേസ്റ്റ് ചെയ്യുന്നു.',
  'add a manager and trucks': 'ഒരു മാനേജരെയും ട്രക്കുകളെയും ചേർക്കൂ',
  People: 'ആളുകൾ',
  'Name and role': 'പേരും റോളും',
  'Send the link': 'ലിങ്ക് അയയ്ക്കൂ',
  'Switching someone off': 'ഒരാളെ ഓഫ് ചെയ്യുന്നത്',
  Trucks: 'ട്രക്കുകൾ',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: സ്വയം സൈൻ അപ്പ് ചെയ്യൂ, പിന്നീട് ഒരു പെട്രോൾ പമ്പ് നിങ്ങളെ ചേർക്കും',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'നിങ്ങളുടെ സ്വന്തം മൊബൈൽ ഉപയോഗിച്ച് സൈൻ അപ്പ് ചെയ്യൂ: നിങ്ങളുടെ നമ്പർ, WhatsApp-ലെ കോഡ്, നിങ്ങളുടെ പേര്, PIN. ഒരു പെട്രോൾ പമ്പ് നിങ്ങളുടെ നമ്പർ ചേർക്കുമ്പോൾ അതിന്റെ പേര് ആപ്പിൽ കാണും: നിബന്ധനകൾ വായിച്ച് "ഞാൻ സമ്മതിക്കുന്നു" അമർത്തൂ.',
  'sign yourself up, a pump adds you later':
    'സ്വയം സൈൻ അപ്പ് ചെയ്യൂ, പിന്നീട് ഒരു പെട്രോൾ പമ്പ് നിങ്ങളെ ചേർക്കും',
  'Your mobile': 'നിങ്ങളുടെ മൊബൈൽ',
  'Name and PIN': 'പേരും PIN-ഉം',
  'Waiting for a pump': 'ഒരു പെട്രോൾ പമ്പിനായി കാത്തിരിക്കുന്നു',
  'A pump adds you': 'ഒരു പെട്രോൾ പമ്പ് നിങ്ങളെ ചേർക്കും',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ട്രാൻസ്പോർട്ടർക്ക്: പെട്രോൾ പമ്പിന്റെ ലിങ്കിൽ നിന്ന് ആദ്യമായി കയറുന്നത്, എല്ലാ രാവിലെയും അഭ്യർത്ഥനകൾ അയയ്ക്കുന്നത്, "പമ്പിൽ എത്തി", "നിറച്ചു", പെട്രോൾ പമ്പിന്റെ ബില്ലും അക്കൗണ്ടും, ട്രക്കുകൾ ചേർക്കുന്നത്.',
  'a tour of the app': 'ആപ്പിന്റെ ഒരു ചുറ്റിക്കാണൽ',
  'The first time': 'ആദ്യമായി',
  'The daily work': 'ദിവസേനയുള്ള ജോലി',
  'Bills and the account': 'ബില്ലുകളും അക്കൗണ്ടും',
  'Paying your bill: the autopay approval': 'നിങ്ങളുടെ ബിൽ അടയ്ക്കുന്നത്: Autopay അംഗീകാരം',
  'What the bill is for, and the link': 'ബിൽ എന്തിനാണ്, ലിങ്ക്',
  'Open the link, approve once': 'ലിങ്ക് തുറന്ന് ഒരു തവണ അംഗീകരിക്കൂ',
  'The first month, then every month': 'ആദ്യ മാസം, പിന്നെ ഓരോ മാസവും',
  'The receipt and GST invoice in the app': 'ആപ്പിൽ രസീതും GST ഇൻവോയ്സും',
  'Stop autopay any time': 'Autopay എപ്പോൾ വേണമെങ്കിലും നിർത്താം',
  'No autopay: a one-time link': 'Autopay ഇല്ലെങ്കിൽ: ഒറ്റത്തവണ ലിങ്ക്',
  'Any question, ask in the chat': 'എന്ത് സംശയമുണ്ടെങ്കിലും ചാറ്റിൽ ചോദിക്കൂ',
  'A zero is a reading': 'പൂജ്യവും ഒരു റീഡിംഗ് ആണ്',
  'One dead tank gauge can wreck a whole month':
    'പ്രവർത്തിക്കാത്ത ഒരു ടാങ്ക് ഗേജ് ഒരു മാസം മുഴുവൻ കുഴപ്പത്തിലാക്കും',
  'The nozzle sells': 'നോസിൽ വിൽക്കുന്നു',
  'sold from a tank that reported empty': 'കാലി എന്ന് കാണിച്ച ടാങ്കിൽ നിന്ന് വിറ്റത്',
  'False "extra stock" alerts': 'തെറ്റായ "അധിക സ്റ്റോക്ക്" അലേർട്ടുകൾ',
  'Nozzle mapped right': 'നോസിൽ ശരിയായി ചേർത്തിരിക്കുന്നു',
  'Dead meter, live nozzle': 'മീറ്റർ പ്രവർത്തിക്കുന്നില്ല, നോസിൽ പ്രവർത്തിക്കുന്നു',
  'A dead gauge shows up on day one': 'പ്രവർത്തിക്കാത്ത ഗേജ് ആദ്യ ദിവസം തന്നെ കാണാം',
  Recap: 'ചുരുക്കം',
  'What one litre costs': 'ഒരു ലിറ്ററിന് എത്ര ചെലവ്',
  'Read missing fuel in rupees, not in litres': 'കുറവുള്ള ഇന്ധനം ലിറ്ററിലല്ല, രൂപയിൽ വായിക്കൂ',
  'The invoice total': 'ഇൻവോയ്സ് ആകെ തുക',
  'the landed cost of one litre': 'ഒരു ലിറ്ററിന്റെ ലാൻഡഡ് ചെലവ്',
  'One litre, two losses': 'ഒരു ലിറ്റർ, രണ്ട് നഷ്ടങ്ങൾ',
  'just one percent, in litres': 'വെറും ഒരു ശതമാനം, ലിറ്ററിൽ',
  'One percent is not small': 'ഒരു ശതമാനം ചെറുതല്ല',
  'Sales this month': 'ഈ മാസത്തെ വിൽപ്പന',
  'The column that quietly counts the same fuel twice':
    'ഒരേ ഇന്ധനം നിശ്ശബ്ദമായി രണ്ടുതവണ എണ്ണുന്ന കോളം',
  'the day the count starts again': 'എണ്ണൽ വീണ്ടും തുടങ്ങുന്ന ദിവസം',
  'Starts at zero': 'പൂജ്യത്തിൽ തുടങ്ങുന്നു',
  'The gap: about 3,200 litres': 'വ്യത്യാസം: ഏകദേശം 3,200 ലിറ്റർ',
  'The same fuel, counted twice': 'ഒരേ ഇന്ധനം, രണ്ടുതവണ എണ്ണി',
  "Tonight's check": 'ഇന്ന് രാത്രിയിലെ പരിശോധന',
  "Every day's total, reconciled": 'ഓരോ ദിവസത്തെയും ആകെ തുക, ഒത്തുനോക്കിയത്',
  'Three books by 10 am': 'രാവിലെ 10 മണിക്കകം മൂന്ന് പുസ്തകങ്ങൾ',
  'The cheapest work on the whole board': 'ബോർഡിലെ ഏറ്റവും ചെലവു കുറഞ്ഞ ജോലി',
  'By 10 am': 'രാവിലെ 10 മണിക്കകം',
  "o'clock, and all three are ready": 'മണി, മൂന്നും തയ്യാർ',
  'Dip and density': 'ഡിപ്പും സാന്ദ്രതയും',
  'Ten minutes daily': 'ദിവസവും പത്ത് മിനിറ്റ്',
  'One pen, one sitting': 'ഒരു പേന, ഒരിരുപ്പ്',
  "The day's list, on your phone": 'ഇന്നത്തെ പട്ടിക, നിങ്ങളുടെ ഫോണിൽ',
  'Decant a tanker properly': 'ടാങ്കർ ശരിയായി ഡീകാന്റ് ചെയ്യൂ',
  'The clip, the chain, the dip, the sample, the papers': 'ക്ലിപ്പ്, ചെയിൻ, ഡിപ്പ്, സാമ്പിൾ, രേഖകൾ',
  'Decanting, done properly': 'ഡീകാന്റിംഗ്, ശരിയായ രീതിയിൽ',
  'Dip and check': 'ഡിപ്പ് എടുത്ത് പരിശോധിക്കൂ',
  'Before a single drop comes out': 'ഒരു തുള്ളി പോലും പുറത്തെടുക്കുന്നതിന് മുൻപ്',
  'The moment it is done, stow both back where they belong':
    'പണി കഴിഞ്ഞാൽ ഉടൻ രണ്ടും അതത് സ്ഥാനത്ത് തിരികെ വയ്ക്കൂ',
  'Into the sample box': 'സാമ്പിൾ ബോക്സിലേക്ക്',
  'Empty tanker, half a record': 'ഒഴിഞ്ഞ ടാങ്കർ, പാതി രേഖ',
  'Every tanker on record, without chasing anyone':
    'ആരുടെയും പിന്നാലെ നടക്കാതെ, രേഖയിലുള്ള എല്ലാ ടാങ്കറും',
  'Six declarations': 'ആറ് ഡിക്ലറേഷനുകൾ',
  'Each one on its own clock, and nobody sends a reminder':
    'ഓരോന്നിനും അതിന്റേതായ സമയപരിധി, ആരും ഓർമ്മിപ്പിക്കില്ല',
  'filings, on six separate clocks': 'ഫയലിംഗുകൾ, ആറ് വ്യത്യസ്ത സമയപരിധികളിൽ',
  'Six filings, six clocks': 'ആറ് ഫയലിംഗ്, ആറ് സമയപരിധി',
  'So watch the quarterly and yearly ones hardest':
    'അതുകൊണ്ട് മൂന്നുമാസത്തിലും വർഷത്തിലും ഉള്ളവ ഏറ്റവും ശ്രദ്ധിക്കൂ',
  'A hole in the record': 'രേഖയിൽ ഒരു വിടവ്',
  'The whole list, one sheet': 'മുഴുവൻ പട്ടികയും, ഒറ്റ ഷീറ്റിൽ',
  "Your outlet's own list, with your own dates on it":
    'നിങ്ങളുടെ പെട്രോൾ പമ്പിന്റെ സ്വന്തം പട്ടിക, നിങ്ങളുടെ സ്വന്തം തീയതികളോടെ',
  'The density on the invoice': 'ഇൻവോയ്സിലെ സാന്ദ്രത',
  'Your proof that what you ordered is what arrived':
    'നിങ്ങൾ ഓർഡർ ചെയ്തതാണ് എത്തിയത് എന്നതിനുള്ള നിങ്ങളുടെ തെളിവ്',
  'Every product its own figure, every load its own':
    'ഓരോ ഉൽപ്പന്നത്തിനും അതിന്റേതായ കണക്ക്, ഓരോ ലോഡിനും അതിന്റേതും',
  'degrees — one yardstick for all': 'ഡിഗ്രി: എല്ലാത്തിനും ഒരേ അളവുകോൽ',
  'The invoice figure': 'ഇൻവോയ്സിലെ കണക്ക്',
  'On one product line': 'ഒരു ഉൽപ്പന്ന ലൈനിൽ',
  'Calibrated instruments': 'കാലിബ്രേറ്റ് ചെയ്ത ഉപകരണങ്ങൾ',
  'Written up afterwards': 'പിന്നീട് എഴുതിച്ചേർത്തത്',
  'The invoice figure and your reading, side by side':
    'ഇൻവോയ്സിലെ കണക്കും നിങ്ങളുടെ റീഡിങ്ങും, അടുത്തടുത്തായി',
  'Let the tank settle': 'ടാങ്ക് ഒന്ന് ഉറയ്ക്കാൻ വിടൂ',
  'Why a dip taken straight after a decant lies to you':
    'ഡീകാന്റ് കഴിഞ്ഞ ഉടൻ എടുക്കുന്ന ഡിപ്പ് എന്തുകൊണ്ട് തെറ്റായ കണക്ക് തരുന്നു',
  'A settled tank': 'ഉറച്ച ടാങ്ക്',
  'over, in a single morning': 'അധികം, ഒരു പ്രഭാതത്തിൽ തന്നെ',
  '+2,500 L': '+2,500 ലിറ്റർ',
  'The arithmetic of one closed day': 'അടച്ച ഒരു ദിവസത്തിന്റെ കണക്ക്',
  'Two false lines': 'രണ്ട് തെറ്റായ വരികൾ',
  "Every day's arithmetic, on your phone": 'ഓരോ ദിവസത്തെയും കണക്ക്, നിങ്ങളുടെ ഫോണിൽ',
  'The three-day clock': 'മൂന്ന് ദിവസത്തെ സമയപരിധി',
  'Fuel taken on credit, and the day it must be paid back':
    'കടമായി എടുത്ത ഇന്ധനം, അത് തിരികെ അടയ്ക്കേണ്ട ദിവസം',
  'Money in the account': 'അക്കൗണ്ടിലെ പണം',
  'days to deposit': 'നിക്ഷേപിക്കാനുള്ള ദിവസങ്ങൾ',
  'These count as holidays': 'ഇവ അവധി ദിവസങ്ങളായി കണക്കാക്കും',
  'Credit taken': 'എടുത്ത ക്രെഡിറ്റ്',
  'Nobody reminds you': 'ആരും നിങ്ങളെ ഓർമ്മിപ്പിക്കില്ല',
  'On your phone daily: how much, and by when': 'ദിവസവും നിങ്ങളുടെ ഫോണിൽ: എത്ര, എപ്പോഴത്തേക്ക്',
  'Seals and the certificate': 'സീലുകളും സർട്ടിഫിക്കറ്റും',
  'Every quantity argument ends at these two pieces of paper':
    'അളവിനെക്കുറിച്ചുള്ള എല്ലാ തർക്കവും ഈ രണ്ട് കടലാസുകളിൽ അവസാനിക്കും',
  'Both arguments stop right here': 'രണ്ട് തർക്കവും ഇവിടെ അവസാനിക്കും',
  'points, for this one job': 'പോയിന്റുകൾ, ഈ ഒരു ജോലിക്ക്',
  'Three jobs, one piece of paper': 'മൂന്ന് ജോലികൾ, ഒരു കടലാസ്',
  'Intact on every DU': 'എല്ലാ DU-വിലും കേടുകൂടാതെ',
  'You have it, but it is not shown': 'നിങ്ങളുടെ കൈവശമുണ്ട്, പക്ഷേ അത് കാണിക്കുന്നില്ല',
  'The date, the seal check, and the proof': 'തീയതി, സീൽ പരിശോധന, തെളിവ്',
  'The electrical audit list': 'ഇലക്ട്രിക്കൽ ഓഡിറ്റ് പട്ടിക',
  'Cheap work that sits on somebody else’s list':
    'മറ്റൊരാളുടെ പട്ടികയിൽ കിടക്കുന്ന ചെലവ് കുറഞ്ഞ ജോലി',
  'From one working pump’s own sheet':
    'പ്രവർത്തിക്കുന്ന ഒരു പെട്രോൾ പമ്പിന്റെ സ്വന്തം ഷീറ്റിൽ നിന്ന്',
  'Wipe the electrical panel': 'ഇലക്ട്രിക്കൽ പാനൽ തുടയ്ക്കൂ',
  'To do it': 'ഇത് ചെയ്യാൻ',
  'condition that can stop supply': 'സപ്ലൈ നിർത്തിവയ്ക്കാൻ ഇടയാക്കുന്ന അവസ്ഥ',
  'The proof was never kept': 'തെളിവ് ഒരിക്കലും സൂക്ഷിച്ചില്ല',
  'When it was done, by whom, and where the proof is': 'എപ്പോൾ ചെയ്തു, ആര് ചെയ്തു, തെളിവ് എവിടെ',
  'The count starts again': 'കണക്കെടുപ്പ് വീണ്ടും തുടങ്ങുന്നു',
  'The day of an inspection, your old measuring period closes':
    'ഇൻസ്പെക്ഷൻ ദിവസം നിങ്ങളുടെ പഴയ അളവ് കാലയളവ് അവസാനിക്കുന്നു',
  'permissible on tank stock': 'ടാങ്ക് സ്റ്റോക്കിൽ അനുവദനീയമായത്',
  'From the old date': 'പഴയ തീയതി മുതൽ',
  'What Form SL.5(R) carries': 'Form SL.5(R)-ൽ എന്തൊക്കെ ഉണ്ട്',
  'The report’s day': 'റിപ്പോർട്ടിന്റെ ദിവസം',
  'The date was never moved': 'തീയതി ഒരിക്കലും മാറ്റിയില്ല',
  'New date, new dip, new readings — done for you':
    'പുതിയ തീയതി, പുതിയ ഡിപ്പ്, പുതിയ റീഡിംഗ് — എല്ലാം ഞങ്ങൾ ചെയ്തുതരുന്നു',
  'Invoice litres, dip litres': 'ഇൻവോയ്സ് ലിറ്റർ, ഡിപ് ലിറ്റർ',
  'Both numbers are right, and they never agree':
    'രണ്ട് കണക്കും ശരിയാണ്, പക്ഷേ ഒരിക്കലും ഒത്തുവരില്ല',
  'Invoice vs dip': 'ഇൻവോയ്സ് - ഡിപ്',
  'On the invoice': 'ഇൻവോയ്സിൽ',
  'the gap on that one load': 'ആ ഒരു ലോഡിലെ വ്യത്യാസം',
  'Pick one basis and keep it': 'ഒരു അടിസ്ഥാനം തിരഞ്ഞെടുത്ത് അതിൽ തന്നെ നിൽക്കൂ',
  'Invoice litres in the book': 'രജിസ്റ്ററിലെ ഇൻവോയ്സ് ലിറ്റർ',
  'A shortage that was never there': 'ഒരിക്കലും ഇല്ലാതിരുന്ന ഒരു കുറവ്',
  'Every load, one consistent basis': 'ഓരോ ലോഡും, ഒരേ അടിസ്ഥാനത്തിൽ',
  'What quietly moves money on your oil-company account':
    'നിങ്ങളുടെ oil company അക്കൗണ്ടിൽ പണം ആരും അറിയാതെ നീക്കുന്നത് എന്താണ്',
  'What you assume': 'നിങ്ങൾ ഊഹിക്കുന്നത്',
  'kinds of line on one account': 'ഒരു അക്കൗണ്ടിലെ പലതരം വരികൾ',
  'Not fuel, still on the account': 'ഇന്ധനമല്ല, എങ്കിലും അക്കൗണ്ടിൽ ഉണ്ട്',
  'One name, a hundred and fifty fold difference': 'ഒരേ പേര്, നൂറ്റമ്പത് ഇരട്ടി വ്യത്യാസം',
  'Mark the fuel bills': 'ഇന്ധന ബില്ലുകൾ അടയാളപ്പെടുത്തൂ',
  'You matched only two things': 'നിങ്ങൾ രണ്ടു കാര്യങ്ങൾ മാത്രമാണ് ഒത്തുനോക്കിയത്',
  'Every line named, in your own language': 'ഓരോ വരിക്കും പേര്, നിങ്ങളുടെ സ്വന്തം ഭാഷയിൽ',
  'The quarterly mock drill': 'മൂന്നുമാസത്തിലൊരിക്കലുള്ള മോക്ക് ഡ്രിൽ',
  'One drill, one declaration, and the indent opens': 'ഒരു ഡ്രിൽ, ഒരു ഡിക്ലറേഷൻ, ഇൻഡന്റ് തുറക്കും',
  'times a year': 'വർഷത്തിൽ ഇത്ര തവണ',
  'Run the drill': 'ഡ്രിൽ നടത്തൂ',
  'Drill done, not filed': 'ഡ്രിൽ കഴിഞ്ഞു, ഫയൽ ചെയ്തിട്ടില്ല',
  'A drill usually means': 'ഡ്രിൽ എന്നാൽ സാധാരണയായി',
  'The indent will not open': 'ഇൻഡന്റ് തുറക്കില്ല',
  'On your phone, before the date arrives': 'തീയതി എത്തുന്നതിന് മുൻപ്, നിങ്ങളുടെ ഫോണിൽ',
  'Over and short': 'അധികവും കുറവും',
  'Which way your stock variation runs, and why it matters':
    'നിങ്ങളുടെ സ്റ്റോക്ക് വ്യത്യാസം ഏത് വശത്തേക്കാണ്, അത് എന്തുകൊണ്ട് പ്രധാനമാണ്',
  'variation is permitted': 'അനുവദനീയമായ വ്യത്യാസം',
  'Stock over': 'സ്റ്റോക്ക് അധികം',
  'When the stock is short': 'സ്റ്റോക്ക് കുറവാകുമ്പോൾ',
  'Measure the tank': 'ടാങ്ക് അളക്കൂ',
  'Found out far too late': 'വളരെ വൈകിയാണ് അറിഞ്ഞത്',
  'Your daily variation, on your phone': 'നിങ്ങളുടെ ദിവസത്തെ വ്യത്യാസം, ഫോണിൽ',
  'Prove it with the slip': 'സ്ലിപ്പ് കൊണ്ട് തെളിയിക്കൂ',
  'The rupee counter tells you whether the litre counter was read right':
    'ലിറ്റർ കൗണ്ടർ ശരിയായി വായിച്ചോ എന്ന് രൂപ കൗണ്ടർ പറഞ്ഞുതരും',
  'Two numbers on the slip': 'സ്ലിപ്പിലെ രണ്ട് സംഖ്യകൾ',
  'Today − yesterday': 'ഇന്ന് − ഇന്നലെ',
  'Both are saying the same thing': 'രണ്ടും ഒരേ കാര്യം തന്നെ പറയുന്നു',
  'One digit, misread': 'ഒരു അക്കം, തെറ്റായി വായിച്ചത്',
  'Keep these three in mind': 'ഈ മൂന്ന് കാര്യങ്ങൾ ഓർത്തുവയ്ക്കൂ',
  'And today can never read lower than yesterday':
    'ഇന്നത്തെ റീഡിങ് ഇന്നലത്തേതിനെക്കാൾ കുറയാൻ പാടില്ല',
  'A wrong digit caught before it is written down': 'എഴുതുന്നതിന് മുൻപ് പിടിച്ച ഒരു തെറ്റായ അക്കം',
  'When your day closes': 'നിങ്ങളുടെ ദിവസം അവസാനിക്കുമ്പോൾ',
  'A decision you make, not a detail that decides itself':
    'നിങ്ങൾ എടുക്കുന്ന തീരുമാനം, തനിയെ തീരുന്ന ഒരു വിശദാംശമല്ല',
  'Shift closed first': 'ആദ്യം ഷിഫ്റ്റ് അടയ്ക്കൂ',
  'Shift closed': 'ഷിഫ്റ്റ് അടച്ചു',
  'The signs to look for': 'ശ്രദ്ധിക്കേണ്ട ലക്ഷണങ്ങൾ',
  'Correcting it day by day': 'ദിവസവും ശരിയാക്കുന്നത്',
  'Patched every day': 'എല്ലാ ദിവസവും ശരിയാക്കി',
  'The daily figures, and the reason one looks wrong':
    'ദിവസത്തെ കണക്കുകൾ, ഒന്ന് തെറ്റായി തോന്നാനുള്ള കാരണം',
  'A value for every job': 'ഓരോ ജോലിക്കും ഒരു മൂല്യം',
  'Staff rewards worked out, not guessed at': 'ജീവനക്കാർക്കുള്ള പ്രതിഫലം കണക്കാക്കിയത്, ഊഹിച്ചതല്ല',
  'jobs, each written down by name': 'ജോലികൾ, ഓരോന്നും പേരു സഹിതം എഴുതിയത്',
  'Seven groups': 'ഏഴ് വിഭാഗങ്ങൾ',
  'Job done': 'ജോലി കഴിഞ്ഞു',
  'What sets the value': 'മൂല്യം നിശ്ചയിക്കുന്നത് എന്ത്',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'മൂന്നാമത്തെ രീതി: ഓരോ വാഹനത്തിനും, ഓരോ ടാങ്കിനും, അല്ലെങ്കിൽ ഓരോ ₹1,000 വിൽപ്പനയ്ക്കും',
  '“Other work” — which work?': '“മറ്റ് ജോലി” — ഏത് ജോലി?',
  'The list, ready and yours to change': 'പട്ടിക തയ്യാർ, നിങ്ങൾക്ക് മാറ്റാം',
  'Two allowances, not one': 'രണ്ട് അലവൻസുകൾ, ഒന്നല്ല',
  'What the permissible stock variation is actually made of':
    'അനുവദനീയമായ സ്റ്റോക്ക് വ്യത്യാസം യഥാർത്ഥത്തിൽ എന്തിൽ നിന്നാണ് ഉണ്ടാകുന്നത്',
  'The gap between them is the variation': 'അവ തമ്മിലുള്ള അന്തരമാണ് വ്യത്യാസം',
  'allowed on the stock in the tank': 'ടാങ്കിലെ സ്റ്റോക്കിന് അനുവദിച്ചത്',
  'The evaporation and handling allowance': 'ബാഷ്പീകരണത്തിനും കൈകാര്യം ചെയ്യലിനുമുള്ള അലവൻസ്',
  'When the second one applies': 'രണ്ടാമത്തേത് ബാധകമാകുന്നത് എപ്പോൾ',
  '4% of stock': 'സ്റ്റോക്കിന്റെ 4%',
  'The band is not the same both ways': 'രണ്ട് വശത്തേക്കും പരിധി ഒരുപോലെയല്ല',
  'Your daily variation, with the band already worked out':
    'നിങ്ങളുടെ ദിവസത്തെ വ്യത്യാസം, പരിധി കണക്കാക്കിയ നിലയിൽ',
  'Seven conditions': 'ഏഴ് വ്യവസ്ഥകൾ',
  'The short list checked before your next load':
    'അടുത്ത ലോഡിന് മുമ്പ് പരിശോധിക്കേണ്ട ചെറിയ പട്ടിക',
  'conditions, before every load': 'വ്യവസ്ഥകൾ, ഓരോ ലോഡിനും മുമ്പ്',
  'The seven': 'ആ ഏഴ്',
  'Either way, it starts with something you can do today':
    'ഏതായാലും, ഇന്ന് തന്നെ ചെയ്യാവുന്ന ഒരു കാര്യത്തിൽ നിന്നാണ് തുടക്കം',
  'One condition open': 'ഒരു വ്യവസ്ഥ തുറന്നുകിടക്കുന്നു',
  'You find out once it is late': 'വൈകിയ ശേഷമാണ് നിങ്ങൾ അറിയുന്നത്',
  'Which condition is open, in plain words': 'ഏത് വ്യവസ്ഥയാണ് തുറന്നുകിടക്കുന്നത്, ലളിതമായി',
  'Which day does the tanker belong to?': 'ടാങ്കർ ഏത് ദിവസത്തിന്റേതാണ്?',
  'A night delivery, a morning entry, and the day it counts on':
    'രാത്രിയിലെ ഡെലിവറി, രാവിലത്തെ എൻട്രി, അത് കണക്കാക്കുന്ന ദിവസം',
  'Which day is the tanker?': 'ടാങ്കർ ഏത് ദിവസത്തേത്?',
  'One tanker, two dates': 'ഒരു ടാങ്കർ, രണ്ട് തീയതികൾ',
  'Tanker emptied': 'ടാങ്കർ ഒഴിച്ചു',
  'days, for a single tanker': 'ദിവസം, ഒരു ടാങ്കറിന്',
  'Count it on the day it was emptied': 'ഒഴിച്ച ദിവസം തന്നെ കണക്കാക്കൂ',
  'A different date each time': 'ഓരോ തവണയും വ്യത്യസ്ത തീയതി',
  'Every delivery, the same rule every time': 'എല്ലാ ഡെലിവറിക്കും, ഓരോ തവണയും ഒരേ നിയമം',
  'The testing litres': 'ടെസ്റ്റിംഗ് ലിറ്റർ',
  'Through the meter but never sold — and only if it goes back':
    'മീറ്ററിലൂടെ പോയി പക്ഷേ വിറ്റില്ല, അത് തിരികെ പോയാൽ മാത്രം',
  'Drawn into the measure': 'അളവിലേക്ക് എടുത്തത്',
  'Put back': 'തിരികെ ഒഴിച്ചത്',
  'Four columns in the register': 'രജിസ്റ്ററിൽ നാല് കോളങ്ങൾ',
  'A shortage that was only test fuel': 'ടെസ്റ്റ് ഇന്ധനം മാത്രമായിരുന്ന ഒരു കുറവ്',
  'Test fuel, kept in its own column': 'ടെസ്റ്റ് ഇന്ധനം, അതിന്റെ സ്വന്തം കോളത്തിൽ',
  'The wall before the books': 'കണക്കുപുസ്തകങ്ങൾക്ക് മുമ്പുള്ള ചുവർ',
  'The papers that must hang, and the sheets that must be filled':
    'തൂക്കിയിടേണ്ട രേഖകളും പൂരിപ്പിക്കേണ്ട ഷീറ്റുകളും',
  'What has to be on show': 'പ്രദർശിപ്പിക്കേണ്ടത് എന്തൊക്കെ',
  'papers that carry the most weight': 'ഏറ്റവും പ്രധാനപ്പെട്ട രേഖകൾ',
  'The list names both, separately': 'പട്ടിക രണ്ടിനെയും വെവ്വേറെ പറയുന്നു',
  'The sheets and the housekeeping': 'ഷീറ്റുകളും വൃത്തിയും ക്രമവും',
  'Fill the sheets': 'ഷീറ്റുകൾ പൂരിപ്പിക്കൂ',
  'Nobody rings you': 'ആരും നിങ്ങളെ വിളിക്കില്ല',
  'Every licence date, in one place': 'എല്ലാ ലൈസൻസ് തീയതികളും, ഒരിടത്ത്',
  'The water dip': 'വെള്ളത്തിന്റെ ഡിപ്പ്',
  'The reading everyone takes and nobody reads':
    'എല്ലാവരും എടുക്കുന്നതും ആരും നോക്കാത്തതുമായ റീഡിംഗ്',
  'Every tank, every day': 'എല്ലാ ടാങ്കിലും, എല്ലാ ദിവസവും',
  'Paste on the rod': 'റോഡിൽ പുരട്ടുന്ന പേസ്റ്റ്',
  'The tank dip': 'ടാങ്ക് ഡിപ്പ്',
  'You will not see it. It goes out anyway.': 'നിങ്ങൾ അത് കാണില്ല. എങ്കിലും അത് പോകും.',
  'What goes into the register': 'രജിസ്റ്ററിൽ എന്തൊക്കെ എഴുതണം',
  "Every tank's water dip, every single day":
    'ഓരോ ടാങ്കിന്റെയും വെള്ളത്തിന്റെ ഡിപ്പ്, എല്ലാ ദിവസവും',
  'The two-hour window': 'രണ്ട് മണിക്കൂർ സമയപരിധി',
  'windows of two hours each': 'രണ്ട് മണിക്കൂർ വീതമുള്ള സമയപരിധികൾ',
  'What one window records': 'ഒരു സമയപരിധിയിൽ എന്താണ് രേഖപ്പെടുത്തുന്നത്',
  'Water-finding paste': 'വെള്ളം കണ്ടെത്താനുള്ള പേസ്റ്റ്',
  'Inside the window': 'സമയപരിധിക്കുള്ളിൽ',
  'There is no undo': 'തിരികെ മാറ്റാൻ വഴിയില്ല',
  'Every window, in its own time': 'ഓരോ സമയപരിധിയും, അതിന്റെ സ്വന്തം സമയത്ത്',
  'A short video': 'ഒരു ചെറിയ വീഡിയോ',
  'Open the app': 'ആപ്പ് തുറക്കൂ',
  'a photo': 'ഒരു ഫോട്ടോ',
  'a video': 'ഒരു വീഡിയോ',
  'a voice note': 'ഒരു വോയ്സ് നോട്ട്',
  'a document': 'ഒരു രേഖ',
  'That answer did not work. Please try again.': 'ആ ഉത്തരം ശരിയായില്ല. ദയവായി വീണ്ടും ശ്രമിക്കൂ.',
  'Place Servo mobil on the island': 'Servo mobil ഐലൻഡിൽ വയ്ക്കുക',
  'Automation testing': 'ഓട്ടോമേഷൻ ടെസ്റ്റിംഗ്',
  'Help with Automation price change': 'Automation വില മാറ്റത്തിന് സഹായം',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil-ന്റെ DU OTP acknowledgement-കൾ കണ്ടെത്തി ഉടമയ്ക്കായി സമർപ്പിച്ചു, അതുകൊണ്ട് വിതരണം നിലയ്ക്കില്ല',
  'MDG & Customer Service Standard': 'MDG & കസ്റ്റമർ സർവീസ് സ്റ്റാൻഡേർഡ്',
  'Tanker assigned — order {0}.': 'ടാങ്കർ നിശ്ചയിച്ചു — ഓർഡർ {0}.',
  'Tanker assigned — your order.': 'ടാങ്കർ നിശ്ചയിച്ചു — നിങ്ങളുടെ ഓർഡർ.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ഒരു ടാങ്കർ നിശ്ചയിച്ചിരുന്നു — ഓർഡർ {0} (പോർട്ടലിൽ ഇപ്പോൾ കണ്ടത്).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ഒരു ടാങ്കർ നിശ്ചയിച്ചിരുന്നു — നിങ്ങളുടെ ഓർഡർ (പോർട്ടലിൽ ഇപ്പോൾ കണ്ടത്).',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en}-നുള്ള നിങ്ങളുടെ കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിമിന് നിങ്ങൾ ഒപ്പിട്ട ഒരു കത്ത് വേണം. കത്ത് ഞങ്ങൾ നിങ്ങൾക്കായി തയ്യാറാക്കിയിട്ടുണ്ട്, അത് ഈ സന്ദേശത്തോടൊപ്പം ചേർത്തിട്ടുണ്ട്.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'ഓർമ്മപ്പെടുത്തൽ — കാലിബ്രേഷൻ ക്ലെയിമിനായുള്ള ({en}) നിങ്ങൾ ഒപ്പിട്ട കത്തിനായി ഞങ്ങൾ ഇപ്പോഴും കാത്തിരിക്കുകയാണ്.',
  '{0} tanker': '{0} ടാങ്കർ',
  '{0} tankers': '{0} ടാങ്കറുകൾ',
  '{0} acknowledgements': '{0} അക്നോളജ്മെന്റുകൾ',
  'Your order': 'നിങ്ങളുടെ ഓർഡർ',
  '{0} thing left today': 'ഇന്ന് {0} കാര്യം ബാക്കി',
  '{0} things left today': 'ഇന്ന് {0} കാര്യങ്ങൾ ബാക്കി',
  ' — {0} late': ' — {0} വൈകി',
  'Valid till {expiresOn}.': 'ഇതിന്റെ സാധുത {expiresOn} വരെയാണ്.',
  '+{more} more': '+{more} എണ്ണം കൂടി',
  '{no} is cancelled ({what})': '{no} റദ്ദാക്കിയിരിക്കുന്നു ({what})',
  'FY {financialYear}': 'സാമ്പത്തിക വർഷം {financialYear}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'കാലിബ്രേഷൻ സബ്സിഡി ക്ലെയിം {financialYear}: {fmtRs}',
  'Next: {nextDate}': 'അടുത്തത്: {nextDate}',
  'The tanker on {orderLabel} has changed.': '{orderLabel}-ലെ ടാങ്കർ മാറി.',
  'Welcome to Dealer Kavach': 'Dealer Kavach-ലേക്ക് സ്വാഗതം',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ആപ്പിലേക്ക് സ്വാഗതം',
  'Indian Oil portal': 'Indian Oil പോർട്ടൽ',
  'IndianOil portal': 'IndianOil പോർട്ടൽ',
  'Dealer Kavach: your code': 'Dealer Kavach: നിങ്ങളുടെ കോഡ്',
  'Your Dealer Kavach code': 'നിങ്ങളുടെ Dealer Kavach കോഡ്',
  'IndianOil contractor': 'IndianOil കോൺട്രാക്ടർ',
  'XtraMile diesel': 'XtraMile ഡീസൽ',
  'IndianOil will do this itself': 'IndianOil ഇത് സ്വയം ചെയ്യും',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat-ലേക്ക് സ്വാഗതം',
  'IndianOil says': 'IndianOil പറയുന്നത്',
  'IndianOil invoice': 'IndianOil ഇൻവോയ്സ്',
  'Darpan feedback': 'Darpan ഫീഡ്ബാക്ക്',
  'IndianOil declarations': 'IndianOil ഡിക്ലറേഷനുകൾ',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil-ന്റെ പോർട്ടലിൽ {0} DU OTP acknowledgement തീർപ്പാക്കാനുണ്ട്:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil-ന്റെ പോർട്ടലിൽ ഒരു DU OTP acknowledgement തീർപ്പാക്കാനുണ്ട്:',
  'Getting started with Dealer Kavach': 'Dealer Kavach ഉപയോഗിച്ച് തുടങ്ങാം',
  'Kavach photos': 'Kavach ഫോട്ടോകൾ',
  'What Kavach is': 'Kavach എന്താണ്',
  'The code from their WhatsApp': 'അവരുടെ WhatsApp-ലെ കോഡ്',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: പെട്രോൾ പമ്പിന്റെ ലിങ്ക്, ആദ്യമായി',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: ഒരു മാനേജരെയും ട്രക്കുകളെയും ചേർക്കൂ',
  "Invoice {n} was not in the portal's list.": 'ഇൻവോയ്സ് {n} പോർട്ടലിന്റെ ലിസ്റ്റിൽ ഇല്ലായിരുന്നു.',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ഡെലിവറി തീയതി കഴിഞ്ഞു, പോർട്ടൽ ഇപ്പോഴും "ORDER NOT EXECUTED" എന്ന് പറയുന്നു.',
  'Keep insulation mat in panel room': 'ഇൻസുലേഷൻ മാറ്റ് പാനൽ റൂമിൽ സൂക്ഷിക്കുക',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation-ൽ വില മാറാത്തപ്പോഴുള്ള സഹായം (ഡീലർ അംഗീകാരത്തിന് ശേഷം)',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store-ൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്യൂ, ആപ്പിൽ നിങ്ങളുടെ പെട്രോൾ പമ്പ് രജിസ്റ്റർ ചെയ്യൂ (പേര്, മൊബൈൽ, പാസ്വേഡ്, സൈറ്റ് തരം, SAP കോഡ്, നിബന്ധനകൾ), അക്കൗണ്ട് ഉടൻ തുറന്നില്ലെങ്കിൽ എന്ത് കാണും, ലോഗിൻ ചെയ്യുന്നത്, പാസ്വേഡ് മറന്നാൽ കിട്ടുന്ന കോഡ്, അറിയിപ്പുകൾ അനുവദിക്കുന്നത്.',
  'If the account does not open at once': 'അക്കൗണ്ട് ഉടനെ തുറന്നില്ലെങ്കിൽ',
  'Not clear? Send it again, then Received':
    'വ്യക്തമല്ലേ? വീണ്ടും അയയ്ക്കൂ, എന്നിട്ട് Received അമർത്തൂ',
  'Photo not clear? Send it again': 'ഫോട്ടോ വ്യക്തമല്ലേ? വീണ്ടും അയയ്ക്കൂ',
  'Order today or not': 'ഇന്ന് ഓർഡർ ചെയ്യണോ വേണ്ടയോ',
  'Is supply open or not': 'സപ്ലൈ തുറന്നിട്ടുണ്ടോ ഇല്ലയോ',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'ഉടമയ്ക്ക്: Menu-വിൽ Phones തുറക്കൂ, ആദ്യ തവണ നിങ്ങളുടെ നമ്പർ സ്ഥിരീകരിക്കൂ, നാല് ഘട്ടങ്ങൾ പുതിയ ആൾക്ക് WhatsApp-ൽ അയയ്ക്കൂ, കോഡ് അദ്ദേഹത്തിന് മാത്രം നൽകൂ. ചേർന്ന ഫോണിൽ "PIN not entered yet" എന്ന് കാണും, നഷ്ടപ്പെട്ട ഫോൺ ഓഫ് ചെയ്യാം.',
  'What does not change': 'മാറാത്തത് എന്തൊക്കെ',
  'The lines that are not fuel': 'ഇന്ധനമല്ലാത്ത വരികൾ',
  'The water check, and why it cannot be filled in later':
    'വെള്ളത്തിന്റെ പരിശോധന, അത് പിന്നീട് പൂരിപ്പിക്കാൻ പറ്റാത്തത് എന്തുകൊണ്ട്',
  'Your payment may not be posted yet.': 'നിങ്ങളുടെ പേയ്മെന്റ് ഇതുവരെ ചേർന്നിട്ടുണ്ടാവില്ല.',
  'Payment may not be posted': 'പേയ്മെന്റ് ചേർന്നിട്ടുണ്ടാവില്ല',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ഇൻസുലേഷൻ മാറ്റ് ഇലക്ട്രിക്കൽ പാനലിന്റെ മുന്നിൽ വിരിച്ചിരിക്കുന്നു. ഫോട്ടോയിൽ മാറ്റും പാനലും കാണിക്കുന്നു.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'പരിധിക്ക് അപ്പുറമുള്ള നെഗറ്റീവ് വ്യത്യാസം: പരിശോധനയ്ക്കായി സാമ്പിളുകൾ എടുക്കും, ഡീലറുടെ വിശദീകരണം ചോദിക്കും; തൃപ്തികരമല്ലെങ്കിൽ വിതരണം താൽക്കാലികമായി നിർത്തിവയ്ക്കും.',
  'HIGH SPEED DIESEL': 'ഹൈ സ്പീഡ് ഡീസൽ',
  'MOTOR SPIRIT': 'മോട്ടോർ സ്പിരിറ്റ്',
  '1 ITEM NOT CLEAR': '1 ഇനം വ്യക്തമല്ല',
  '{0} ITEMS NOT CLEAR': '{0} ഇനങ്ങൾ വ്യക്തമല്ല',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'സന്തോഷവാർത്ത: Kavach Shuruaat-ന്റെ ഫീസ് നീക്കം ചെയ്തു, നിങ്ങൾക്ക് ഞങ്ങളുടെ സേവനങ്ങൾ ഉപയോഗിക്കാം. ഇത് കുറച്ച് കാലത്തേക്കുള്ള പ്രത്യേക സെയിൽ ആണ്, അതിനാൽ ഇവിടെ നിങ്ങളുടെ ചോദ്യങ്ങൾ ഇഷ്ടം പോലെ ചോദിക്കൂ. അടയ്ക്കാൻ ഒന്നും ഇല്ല.',
  'The fee for Kavach Shuruaat has been removed':
    'Kavach Shuruaat-ന്റെ ഫീസ് നീക്കം ചെയ്തിരിക്കുന്നു',
  '{kl} KL in all': 'ആകെ {kl} KL',
  'by {day}': '{day}-നകം',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ആപ്പിന്റെ പരിചയം',
  'With MDG Services': 'MDG Services ഉപയോഗിക്കുമ്പോൾ',
  'Five wrong PINs': 'അഞ്ച് തെറ്റായ PIN',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'ബിൽ എന്തിനാണ്, ഒരു ലിങ്ക്, ഒരു അംഗീകാരം, പിന്നെ എല്ലാ മാസവും ഒരേ തീയതിയിൽ; ആപ്പിൽ രസീതും GST ഇൻവോയ്സും; Autopay എപ്പോൾ വേണമെങ്കിലും നിർത്താം; നിങ്ങൾക്ക് തൃപ്തിയില്ലെങ്കിൽ ആദ്യ മാസത്തെ തുക പൂർണമായി തിരികെ ലഭിക്കും',
  'Not happy: the first month back in full': 'തൃപ്തിയില്ലെങ്കിൽ: ആദ്യ മാസത്തെ തുക മുഴുവനായി തിരികെ',
  '{n} day': '{n} ദിവസം',
  '{n} days': '{n} ദിവസം',
  '{n} nozzle': '{n} നോസിൽ',
  '{n} nozzles': '{n} നോസിലുകൾ',
  '{n} point': '{n} പോയിന്റ്',
  '{n} points': '{n} പോയിന്റുകൾ',
  '{n} min': '{n} മിനിറ്റ്',
  '{n} s': '{n} സെക്കൻഡ്',
  'morning {time}': 'രാവിലെ {time}',
  'afternoon {time}': 'ഉച്ചയ്ക്ക് {time}',
  'evening {time}': 'വൈകുന്നേരം {time}',
  'night {time}': 'രാത്രി {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles}-ന് ({each} വീതം)',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'സബ്സിഡി ക്ലെയിം സമർപ്പിച്ചു {fmtRs}, {fmtNozzles}',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'നിങ്ങളുടെ അക്കൗണ്ടിൽ {p} ഇന്ധനമല്ലാത്ത, നിങ്ങളുടെ നിക്ഷേപമല്ലാത്ത, കാർഡ് വിൽപ്പനയല്ലാത്ത എൻട്രികൾ — ആകെ {all}.',
  'IndianOil reference {ref}': 'IndianOil റഫറൻസ് {ref}',
  'That is: {fuels}': 'അതായത്: {fuels}',
  ', for {when}': ', {when}-ന്',
  'A full tanker': 'മുഴുവൻ ടാങ്കർ',
  'Half a tanker': 'പകുതി ടാങ്കർ',
  '{a} or {b}': '{a} അല്ലെങ്കിൽ {b}',
  '{no} has a tanker{n2} ({what}){checked}': '{no}-ന് ഒരു ടാങ്കർ ഉണ്ട്{n2} ({what}){checked}',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'ഇന്ധനമല്ലാത്ത, നിങ്ങളുടെ നിക്ഷേപമല്ലാത്ത, കാർഡ് വിൽപ്പനയല്ലാത്ത നിങ്ങളുടെ അക്കൗണ്ടിലെ അവസാന {0} എൻട്രികൾ.',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'ഇന്ധനമല്ലാത്ത, നിങ്ങളുടെ നിക്ഷേപമല്ലാത്ത, കാർഡ് വിൽപ്പനയല്ലാത്ത നിങ്ങളുടെ അക്കൗണ്ടിലെ അവസാന {0} എൻട്രി.',
  'Reference: {ref}.': 'റഫറൻസ്: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: "{titleEn}" എന്നതിൽ MDG ഇത് ശ്രദ്ധിച്ചു:\n{note}',
  'Order a tanker today': 'ഇന്ന് ഒരു ടാങ്കർ ഓർഡർ ചെയ്യൂ',
  'Order {0} tankers today': 'ഇന്ന് {0} ടാങ്കറുകൾ ഓർഡർ ചെയ്യൂ',
  '{fuels} is running out': '{fuels} തീരാറായി',
  '{fuels} are running out': '{fuels} തീരാറായി',
  'the depot is closed on {days}': '{days}-ന് ഡിപ്പോ അടച്ചിരിക്കുന്നു',
  '{0} windows missed': '{0} വിൻഡോ വിട്ടുപോയി',
  '{0} window missed': '{0} വിൻഡോ വിട്ടുപോയി',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} നോസിലുകളിൽ {nozzlesIncluded} എണ്ണത്തിന് ({each} വീതം)',
  '{fmtNum} rupees': '{fmtNum} രൂപ',
  'People present {present}.': 'ഹാജരായ ആളുകൾ {present}.',
  'Head count short {short}.': 'ആളുകളുടെ എണ്ണത്തിൽ കുറവ് {short}.',
  'ends in {fmtDays}': '{fmtDays} കഴിഞ്ഞാൽ തീരും',
  '{name} of {vehicleReg} {when}.': '{vehicleReg}-ന്റെ {name} {when}.',
  'Until {fmtDay}': '{fmtDay} വരെ',
  'and {more} more paper': 'കൂടാതെ {more} രേഖ കൂടി',
  'and {more} more papers': 'കൂടാതെ {more} രേഖകൾ കൂടി',
  'and {moreCount} more': 'കൂടാതെ {moreCount} എണ്ണം കൂടി',
  '{a} and {b}': '{a} കൂടാതെ {b}',
  '{a}, {b} and {c}': '{a}, {b} കൂടാതെ {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} കൂടാതെ {d}',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    '{n1} വരെ ഞങ്ങൾ ശ്രമിച്ചുകൊണ്ടിരിക്കും, ഇവിടെ അറിയിക്കുകയും ചെയ്യും. അത്യാവശ്യമാണെങ്കിൽ നിങ്ങൾക്ക് തന്നെ പോർട്ടലിൽ ഓർഡർ ഇടാം — എന്നിട്ട് ഇവിടെ ഞങ്ങളോട് പറയൂ; ഒരേ ഓർഡർ രണ്ടുതവണ ഇടാൻ പാടില്ല.',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'നിങ്ങൾ അതെ എന്ന് പറഞ്ഞതിന് ശേഷം അര മണിക്കൂർ വരെ ഞങ്ങൾ ശ്രമിച്ചുകൊണ്ടിരിക്കും, ഇവിടെ അറിയിക്കുകയും ചെയ്യും. അത്യാവശ്യമാണെങ്കിൽ നിങ്ങൾക്ക് തന്നെ പോർട്ടലിൽ ഓർഡർ ഇടാം — എന്നിട്ട് ഇവിടെ ഞങ്ങളോട് പറയൂ; ഒരേ ഓർഡർ രണ്ടുതവണ ഇടാൻ പാടില്ല.',
  'Tank Hisaab': 'ടാങ്കിന്റെ കണക്ക്',
  'See tank hisaab': 'ടാങ്കിന്റെ കണക്ക് കാണുക',
  'The fuel adds up': 'ഇന്ധനക്കണക്ക് ശരിയാണ്',
  '{n} more than it should be': 'കണക്കിനേക്കാൾ {n} കൂടുതൽ',
  'On this much sale, a loss of up to {n} is normal.':
    'ഇത്രയും വിൽപ്പനയിൽ {n} വരെ കുറയുന്നത് സാധാരണയാണ്.',
  'Was in the tank': 'ടാങ്കിൽ ഉണ്ടായിരുന്നത്',
  'Came by tanker': 'ടാങ്കറിൽ വന്നത്',
  'Sold from the nozzles': 'നോസിലുകളിൽ നിന്ന് വിറ്റത്',
  'Should be left': 'ബാക്കി വരേണ്ടത്',
  'Was left': 'ബാക്കി വന്നത്',
  'What is left in the tank matches the sum.': 'ടാങ്കിൽ ബാക്കിയുള്ളത് കണക്കുമായി ഒത്തുപോകുന്നു.',
  'The tank has less fuel than it should.': 'ടാങ്കിൽ കണക്കിനേക്കാൾ കുറവ് ഇന്ധനമേ ഉള്ളൂ.',
  'The tank has more fuel than it should.': 'ടാങ്കിൽ കണക്കിനേക്കാൾ കൂടുതൽ ഇന്ധനമുണ്ട്.',
  'Net difference': 'ആകെ വ്യത്യാസം',
  'Within normal loss (up to {n})': 'സാധാരണ കുറവിനുള്ളിൽ ({n} വരെ)',
  'Normal loss is up to {n}': '{n} വരെ കുറയുന്നത് സാധാരണമാണ്',
  'This much extra is normal': 'ഇത്രയും കൂടുന്നത് സാധാരണമാണ്',
  'More than is normal': 'സാധാരണയിലും കൂടുതലാണ്',
  'What was actually left?': 'ശരിക്കും എത്ര ബാക്കി വന്നു?',
  'Should be left (calculated)': 'ബാക്കി വരേണ്ടത് (കണക്കിൽ)',
  'Actually left (dip)': 'ശരിക്കും ബാക്കി വന്നത് (ഡിപ്)',
  Difference: 'വ്യത്യാസം',
  'Your tanks': 'നിങ്ങളുടെ ടാങ്കുകൾ',
  'Adds up': 'കണക്ക് ശരി',
  Extra: 'കൂടുതൽ',
  '{n} tankers': '{n} ടാങ്കറുകൾ',
  'Tankers and nozzles': 'ടാങ്കറും നോസിലും',
  'How Tank Hisaab works': 'ടാങ്കിന്റെ കണക്ക് എങ്ങനെ',
  'From one low point of the tank to the next':
    'ടാങ്കിൽ ഇന്ധനം കുറഞ്ഞതു മുതൽ അടുത്ത തവണ കുറയുന്നതുവരെ',
  'Was in the tank + tanker invoices − nozzle sales':
    'ടാങ്കിൽ ഉണ്ടായിരുന്നത് + ടാങ്കർ ഇൻവോയ്സ് − നോസിൽ വിൽപ്പന',
  'That is what should be left': 'ഇത്രയും ബാക്കി വരണം',
  'We match it with the dip and show the difference':
    'ഡിപ്പുമായി ഒത്തുനോക്കി വ്യത്യാസം കാണിക്കുന്നു',
  'Fuel used to test the nozzles is not counted as sold.':
    'നോസിൽ പരിശോധിക്കാൻ എടുത്ത ഇന്ധനം വിൽപ്പനയിൽ കൂട്ടിയിട്ടില്ല.',
  'Why it matters': 'ഇത് എന്തുകൊണ്ട് പ്രധാനം',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ടാങ്കർ 50 മുതൽ 100 ലിറ്റർ വരെ കുറഞ്ഞാൽ നിറഞ്ഞ ടാങ്കിൽ അറിയാനാവില്ല, ആ കുറവ് കൂടിക്കൂടി വരും. ഞങ്ങൾ ദിവസവും IRAS-ൽ നിന്ന് മുഴുവൻ കണക്കും ഒത്തുനോക്കുന്നു, നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട.',
  'Choose other dates': 'മറ്റൊരു തീയതി തിരഞ്ഞെടുക്കുക',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ടാങ്ക് {tank}: ഇതിന്റെ ഗേജ് IRAS-ൽ റീഡിങ് നൽകുന്നില്ല, അതിനാൽ ഇന്ധനക്കണക്ക് ഒത്തുനോക്കാനാവില്ല.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ടാങ്ക് {tank}: ഒരു ടാങ്കറിന്റെ ഇൻവോയ്സ് IRAS-ൽ ചേർത്തിട്ടില്ല. അവിടെ ചേർത്തിട്ട് വീണ്ടും ചോദിക്കൂ.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ടാങ്ക് {tank}: IRAS-ൽ ഇതിന്റെ പുതിയ കണക്കുകൾ തമ്മിൽ ഒത്തുപോകുന്നില്ല, അതിനാൽ അയച്ചിട്ടില്ല.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ടാങ്ക് {tank}: ഇതിന്റെ പുതിയ ചില വിൽപ്പനകൾ IRAS-ൽ ഇനിയും എത്തിയിട്ടുണ്ടാകില്ല. നാളെ വീണ്ടും ചോദിക്കൂ.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ടാങ്ക് {tank}: കണക്ക് ഇതുവരെ ആയിട്ടില്ല. ടാങ്ക് {litres} L-ൽ താഴെയായി, നിറച്ച്, വീണ്ടും താഴെയാകുമ്പോൾ കണക്ക് വരും.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'ഇതാണ് ഏറ്റവും പുതിയ കണക്ക്, ഇപ്പോൾ IRAS നോക്കി എടുത്തത്. ടാങ്കിൽ ഇന്ധനം വീണ്ടും കുറയുമ്പോൾ അടുത്ത കണക്ക് വരും.',
  'We checked IRAS just now. There is no result to send yet.':
    'ഞങ്ങൾ ഇപ്പോൾ IRAS നോക്കി. അയയ്ക്കാൻ കണക്കൊന്നും ഇതുവരെ ആയിട്ടില്ല.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS-ൽ നിങ്ങളുടെ പമ്പിൽ ടാങ്ക് {tank} കാണുന്നില്ല. ടാങ്ക് നമ്പർ ഒന്ന് നോക്കൂ.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ഇപ്പോൾ ശരിയായി തുറക്കുന്നില്ല, അതിനാൽ ടാങ്കിന്റെ കണക്ക് ഒത്തുനോക്കാനായില്ല. 10-15 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS നിങ്ങളുടെ ലോഗിൻ സ്വീകരിച്ചില്ല, അതിനാൽ ടാങ്കിന്റെ കണക്ക് ഒത്തുനോക്കാനായില്ല. ഞങ്ങൾ നോക്കി ഇവിടെത്തന്നെ അറിയിക്കാം.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'ഇന്ന് IRAS-ൽ നിങ്ങളുടെ ടാങ്കുകൾ പലതവണ നോക്കി. നാളെ വീണ്ടും ചോദിക്കൂ.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'IRAS-ൽ നിന്ന് നിങ്ങളുടെ പമ്പിന്റെ കഴിഞ്ഞ മാസം ഞങ്ങൾ ഇപ്പോഴും വായിക്കുകയാണ്. ഒരു മണിക്കൂർ കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
  'Tankers in between': 'ഇടയിൽ വന്ന ടാങ്കറുകൾ',
  'Sold from each nozzle': 'ഓരോ നോസിലിലെയും വിൽപ്പന',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'ഈ ഇന്ധനം ഒന്നുകിൽ ടാങ്കറിൽ കുറവായി വന്നു, അല്ലെങ്കിൽ അതിനു ശേഷം കുറഞ്ഞു. അടുത്ത ടാങ്കർ ഇറക്കുന്നതിനു മുമ്പും ശേഷവും ഡിപ്പ് എടുക്കുക.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ഏതെങ്കിലും നോസിൽ മീറ്ററിനേക്കാൾ കുറച്ച് ഇന്ധനം നൽകുമ്പോഴോ, ടാങ്കറിൽ കൂടുതൽ വന്നാലോ ഇങ്ങനെ സംഭവിക്കും. 5 ലിറ്റർ അളവുപാത്രം കൊണ്ട് നോസിലുകൾ പരിശോധിക്കുക.',
  'Tank {t}: the fuel adds up': 'ടാങ്ക് {t}: കണക്ക് ശരിയാണ്',
  'Tank {t}: {n} short': 'ടാങ്ക് {t}: {n} കുറവ്',
  'Tank {t}: {n} extra': 'ടാങ്ക് {t}: {n} കൂടുതൽ',
  'This is more than the normal loss. Please look at the report.':
    'ഇത് സാധാരണ കുറവിനേക്കാൾ കൂടുതലാണ്. റിപ്പോർട്ട് നോക്കൂ.',
  'Please get the nozzles checked. The report has the details.':
    'നോസിലുകൾ പരിശോധിപ്പിക്കൂ. വിവരങ്ങൾ റിപ്പോർട്ടിലുണ്ട്.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ടാങ്ക് {tank} ({fuel}) കണക്ക് ഒത്തുനോക്കി. {litres} ലിറ്റർ ഇന്ധനം കുറവുണ്ട്. റിപ്പോർട്ട് നോക്കൂ.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ടാങ്ക് {tank} ({fuel}) കണക്ക് ഒത്തുനോക്കി. കണക്കിനേക്കാൾ {litres} ലിറ്റർ ഇന്ധനം കൂടുതലുണ്ട്. റിപ്പോർട്ട് നോക്കൂ.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ടാങ്ക് {tank} ({fuel}) കണക്ക് ഒത്തുനോക്കി. ഇന്ധനം മുഴുവനുമുണ്ട്, ഒട്ടും കുറവില്ല.',
  'Please check the date once more': 'ദയവായി തീയതി ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the fuel once more': 'ദയവായി ഇന്ധനം ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the quantity once more': 'ദയവായി അളവ് ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the tanker once more': 'ദയവായി ടാങ്കർ ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the split load once more': 'ദയവായി ലോഡ് വിഭജനം ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the pump once more': 'ദയവായി പെട്രോൾ പമ്പ് ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'Please check the order once more': 'ദയവായി ഓർഡർ ഒരിക്കൽ കൂടി പരിശോധിക്കൂ',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'അവസാന ക്രെഡിറ്റ് റിപ്പോർട്ടിൽ ({when}) {left} ബാക്കിയുണ്ടായിരുന്നു; ഈ ഓർഡർ കുറഞ്ഞത് {cost} വരും — പണം ഉണ്ടെങ്കിൽ മാത്രമേ ഇത് പോകൂ',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'അവസാന ക്രെഡിറ്റ് റിപ്പോർട്ടിന് ({when}) ശേഷം {used} മൂല്യമുള്ള ഓർഡറുകൾ നൽകിക്കഴിഞ്ഞു — ഇപ്പോൾ ഏകദേശം {left} ബാക്കിയുണ്ട്; ഈ ഓർഡർ കുറഞ്ഞത് {cost} വരും — പണം ഉണ്ടെങ്കിൽ മാത്രമേ ഇത് പോകൂ',
  'Credit lifted — try again': 'ക്രെഡിറ്റ് തുറന്നു — വീണ്ടും ശ്രമിക്കൂ',
  'Money is in — try again': 'പണം അടച്ചു — വീണ്ടും ശ്രമിക്കൂ',
  'The portal did not take the order — IndianOil is holding your credit.':
    'പോർട്ടൽ ഓർഡർ സ്വീകരിച്ചിട്ടില്ല — IndianOil നിങ്ങളുടെ ക്രെഡിറ്റ് പിടിച്ചുവെച്ചിരിക്കുന്നു.',
  'Get the review done with your sales officer, then try again.':
    'നിങ്ങളുടെ സെയിൽസ് ഓഫീസറെക്കൊണ്ട് റിവ്യൂ ചെയ്യിച്ച ശേഷം വീണ്ടും ശ്രമിക്കൂ.',
};
