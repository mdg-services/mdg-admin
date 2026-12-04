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
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'നിങ്ങളുടെ ക്രെഡിറ്റ്, DOD റിപ്പോർട്ട് ഇപ്പോൾ തയ്യാറാക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ഞങ്ങൾ ഇത് അന്വേഷിക്കുകയാണ്. ദയവായി 10-15 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.',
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
};
