/**
 * Words overlay for 'gu': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'સુધી માન્ય',
  "We've told the owners; the order is placed only after an owner says yes.":
    'અમે માલિકોને જણાવી દીધું છે; કોઈ માલિક હા કહે પછી જ ઓર્ડર આપવામાં આવે છે.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'માલિકોને પહેલેથી જણાવી દેવામાં આવ્યું છે; કોઈ માલિક હા કહે પછી જ ઓર્ડર આપવામાં આવે છે.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'તમારો એક ઓર્ડર હમણાં તમારી "હા" ની રાહ જુએ છે — આ તેમાં ઉમેરાયો નથી. પહેલા તે પૂરો કરો; જો તમારે મેનેજરનો ઓર્ડર પણ જોઈતો હોય, તો તેના પછી ફ્યુઅલ, KL અને દિવસ લખો.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'તમારો એક ઓર્ડર પહેલેથી તૈયાર થઈ રહ્યો છે — આ તેમાં ઉમેરાયો નથી. તેને એ ઓર્ડરમાં ઉમેરવા માટે ફ્યુઅલ અને KL લખો; અલગ ઓર્ડર માટે એમ જણાવો.',
  'To order it, write the fuel, the KL and the day.': 'ઓર્ડર આપવા માટે ફ્યુઅલ, KL અને દિવસ લખો.',
  "We'll check this and reply right here.": 'અમે આ તપાસીશું અને અહીં જ જવાબ આપીશું.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'અમે હમણાં થોડા વ્યસ્ત છીએ. તમે જે પૂછ્યું છે તે બધું અમને મળી ગયું છે — અમે અહીં જ જવાબ આપીશું.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'નમસ્તે! તમને શું જોઈએ છે — રિપોર્ટ, ઘનતા, સ્ટાફ પોઇન્ટ કે દસ્તાવેજ?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'અમે {date} નો Daily Sales Report મોકલ્યો છે. અમારા મેસેજ પરનું બટન તેને ખોલે છે.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} નો રિપોર્ટ તૈયાર છે અને અમે તેની તપાસ કરી રહ્યા છીએ. તપાસ પૂરી થાય એટલે અમે તે અહીં મોકલીશું.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} નો રિપોર્ટ હજી તૈયાર નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} નો રિપોર્ટ સુધારવામાં આવી રહ્યો છે. સુધારેલો રિપોર્ટ તૈયાર થતાં જ અમે અહીં મોકલીશું.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} નો રિપોર્ટ હજી તૈયાર નથી. અમારી પાસે સૌથી નવો રિપોર્ટ {have} નો છે, અને તે અમે પહેલેથી મોકલી દીધો છે — અમારા મેસેજ પરનું બટન તેને ખોલે છે.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} નો રિપોર્ટ હજી તૈયાર નથી. અમારી પાસે સૌથી તાજેતરનો રિપોર્ટ {have} નો છે, અને અમે તેની તપાસ કરી રહ્યા છીએ.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} નો રિપોર્ટ હજી તૈયાર નથી. અમારી પાસે સૌથી તાજેતરનો રિપોર્ટ {have} નો છે, અને તે સુધારવામાં આવી રહ્યો છે.',
  'Sending the report for {date} again.': '{date} નો રિપોર્ટ ફરીથી મોકલી રહ્યા છીએ.',
  'The density register page for {date} has reached us.':
    '{date} નું ઘનતા રજીસ્ટર પાનું અમને મળી ગયું છે.',
  "The density register page for {date} hasn't reached us.":
    '{date} નું ઘનતા રજીસ્ટર પાનું અમને મળ્યું નથી.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} નું ઘનતા રજીસ્ટર પાનું અમને મળ્યું નથી. તે દિવસના પાનાનો ફોટો અહીં જ મોકલો.',
  'The most recent density register page we have is for {date}.':
    'અમારી પાસે સૌથી તાજેતરનું ઘનતા રજીસ્ટર પાનું {date} નું છે.',
  'No density register page has reached us yet.': 'ઘનતા રજીસ્ટરનું કોઈ પાનું હજી અમને મળ્યું નથી.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} માટે અમારી પાસે હજી કંઈ નોંધાયેલું નથી. અમે તપાસ કરી રહ્યા છીએ.',
  'Your outlet’s {field}: {value}': 'તમારા પેટ્રોલ પંપનું {field}: {value}',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'તમારા પેટ્રોલ પંપનું {field}: {value} — તેની મુદત {expiry} ના રોજ પૂરી થઈ.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'તમારું {field} હજી અમારી ફાઇલમાં નથી. અમને જણાવો, અમે ઉમેરી દઈશું.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'પેટ્રોલ પંપની આ વિગતો અમારી ફાઇલમાં છે: {items}. તમને કઈ જોઈએ છે તે જણાવો.',
  'No outlet details are recorded with us yet.':
    'પેટ્રોલ પંપની કોઈ વિગતો હજી અમારી પાસે નોંધાયેલી નથી.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'આ હજી બાકી છે: {items}. આખી યાદી અને ફોટા ક્યાં મોકલવા તે નીચે Kavach બટન હેઠળ છે.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'હમણાં તમારી બાજુએ કંઈ બાકી નથી. MDG હજી શું તપાસી રહ્યું છે તે નીચે Kavach બટન હેઠળ દેખાય છે.',
  '{name} is marked on leave for {date}.': '{name} {date} માટે રજા પર નોંધાયેલ છે.',
  '{name} is not marked on leave for {date}.': '{name} {date} માટે રજા પર નોંધાયેલ નથી.',
  'Points were last submitted for {date} — {points} points.':
    'છેલ્લે {date} માટે પોઇન્ટ સબમિટ થયા હતા — {points} પોઇન્ટ.',
  'No points have been submitted yet.': 'હજી સુધી કોઈ પોઇન્ટ સબમિટ થયા નથી.',
  'These services are running for your outlet: {services}':
    'તમારા પેટ્રોલ પંપ માટે આ સેવાઓ ચાલી રહી છે: {services}',
  'No services are running for your outlet at the moment.':
    'હમણાં તમારા પેટ્રોલ પંપ માટે કોઈ સેવા ચાલી રહી નથી.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    'તમારા પેટ્રોલ પંપ માટે {service} ચાલી રહી નથી. જે ચાલી રહી છે તે આ છે: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    'તમારા પેટ્રોલ પંપ માટે {service} ચાલી રહી નથી, અને બીજી કોઈ સેવા પણ ચાલી રહી નથી.',
  'The last work logged was on {date} — {service}.':
    'છેલ્લું કામ {date} ના રોજ નોંધાયું હતું — {service}.',
  'No work has been logged yet.': 'હજી સુધી કોઈ કામ નોંધાયું નથી.',
  'We need these papers from you: {items}': 'અમને તમારી પાસેથી આ દસ્તાવેજો જોઈએ છે: {items}',
  'No papers are outstanding right now.': 'હમણાં કોઈ દસ્તાવેજ બાકી નથી.',
  'These papers of yours are on our file: {items}': 'તમારા આ દસ્તાવેજો અમારી ફાઇલમાં છે: {items}',
  'None of your papers are on our file yet.': 'તમારો એક પણ દસ્તાવેજ હજી અમારી ફાઇલમાં નથી.',
  'These papers are running out: {items}': 'આ દસ્તાવેજોની મુદત પૂરી થવા આવી છે: {items}',
  'Your {paper} — it expired on {expiry}.': 'તમારા {paper} ની મુદત {expiry} ના રોજ પૂરી થઈ.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'તમારો {paper} અમારી ફાઇલમાં છે. તેની સામે માન્યતાની કોઈ તારીખ નોંધાયેલી નથી.',
  'Sending your {paper}.': 'તમારો {paper} મોકલી રહ્યા છીએ.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'તમારો {paper} મોકલી રહ્યા છીએ. તેની મુદત પૂરી થઈ ગઈ છે — {validity}.',
  "We'll check the rest and reply right here.": 'અમે બાકીનું તપાસીશું અને અહીં જ જવાબ આપીશું.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'હમણાં તમારી બાજુએ કંઈ બાકી નથી — જે બાકી છે તે અમારી બાજુએ છે.',
  'We need these from you: {items}': 'અમને તમારી પાસેથી આ જોઈએ છે: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'તમારી બાજુએ કંઈ બાકી નથી. આ અમારી પાસે છે અને અમે તેને જોઈ રહ્યા છીએ: {items}',
  "You're welcome. Anything else, just say so here.":
    'આપનું સ્વાગત છે. બીજું કંઈ જોઈએ તો અહીં જ કહો.',
  'All good here, thank you! What would you like to check about your outlet?':
    'અહીં બધું બરાબર છે, આભાર! તમે તમારા પેટ્રોલ પંપ વિશે શું તપાસવા માંગો છો?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'આ આંકડો અમે ચેટ પર આપી શકતા નથી. અમે તેની તપાસ કરીશું અને અહીં જ જવાબ આપીશું.',
  "Right — we'll take this up and reply right here.":
    'બરાબર — અમે આ હાથમાં લઈશું અને અહીં જ જવાબ આપીશું.',
  "Got what you sent. We'll take a look and reply right here.":
    'તમે જે મોકલ્યું તે મળી ગયું. અમે જોઈશું અને અહીં જ જવાબ આપીશું.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'અમે આ વૉઇસ નોટ સમજી શક્યા નથી. મહેરબાની કરીને ફરીથી રેકોર્ડ કરો, અથવા તમારો પ્રશ્ન અહીં લખો.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'આ વૉઇસ નોટ અમારા માટે બહુ લાંબી છે. મહેરબાની કરીને ટૂંકી મોકલો, અથવા તમારો પ્રશ્ન અહીં લખો.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'અમે આ વૉઇસ નોટ સમજી શક્યા નથી. અમે તેની તપાસ કરીશું — અથવા તમે તે અહીં લખી શકો છો.',
  "This one needs a proper look from us — we'll reply right here.":
    'આને અમારે બરાબર જોવું પડશે — અમે અહીં જ જવાબ આપીશું.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'જવાબ આપતા પહેલા અમે ખાતરી કરવા માંગીએ છીએ — અમે તપાસીને અહીં જ જવાબ આપીશું.',
  'We will see this in the morning and reply right here.':
    'અમે આ સવારે જોઈશું અને અહીં જ જવાબ આપીશું.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'અમે આ સમજી શક્યા નથી, તેથી તમારા મેસેજ જોઈ રહ્યા છીએ. અમે અહીં જવાબ આપીશું.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'અમે ફક્ત તમારા પોતાના પેટ્રોલ પંપના રેકોર્ડ જોઈ શકીએ છીએ. જો આ બીજા પેટ્રોલ પંપ વિશે હોય, તો અમને અહીં જ જણાવો.',
  "Tell us the name and we'll check it for you.": 'અમને નામ જણાવો, અમે તમારા માટે તપાસી લઈશું.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} નું ઘનતા રજીસ્ટર પાનું મળી ગયું છે અને તે રેકોર્ડમાં છે. અમે જોઈશું.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ફોટો મળી ગયો. ઘણી વસ્તુઓ બાકી છે — {items} — તેથી તે કઈ માટે છે તેની અમને ખાતરી નથી. જેના માટે છે તેના માટે અમારા મેસેજ પર “Send photo” દબાવો. અમે તે પણ જોઈશું.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ફોટો મળી ગયો, અમારી પાસે છે. હમણાં તમારી બાજુએ કંઈ બાકી નથી, પણ અમે તે છતાં તેને જોઈશું.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ફોટો મળી ગયો, અમે જોઈશું. પણ તમારો ઓર્ડર હજી પૂરો થયો નથી — મહેરબાની કરીને ઉપર અમારા પ્રશ્નનો જવાબ અહીં આપો.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ફોટો મળી ગયો, અમે જોઈશું. પણ તમારો ઓર્ડર હજી પૂરો થયો નથી — નીચે અમારા પ્રશ્નનો તમારો જવાબ પસંદ કરો, અથવા અહીં લખો.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ફોટો મળી ગયો, અમારી પાસે છે, પણ અમે તેને તે દિવસના રજીસ્ટરમાં ઉમેરી શક્યા નથી. અમે તે ઠીક કરી લઈશું.',
  Autopay: 'ઑટોપે',
  'Autopay is on': 'ઑટોપે ચાલુ છે',
  'Autopay stopped': 'ઑટોપે બંધ થયું',
  'Autopay did not go through': 'ઑટોપે પાર પડ્યું નથી',
  'Autopay has ended': 'ઑટોપે બંધ થઈ ગયું છે',
  'We will refund your first month. Our team will call you about it.':
    'અમે તમારો પહેલો મહિનો પાછો આપીશું. અમારી ટીમ તેના વિશે તમને ફોન કરશે.',
  'Refund done': 'રિફંડ થઈ ગયું',
  'Payment date moved': 'પેમેન્ટની તારીખ ખસેડવામાં આવી',
  'Payment received': 'પેમેન્ટ મળી ગયું',
  'Got it, thank you. Anything else you wanted to ask?': 'સમજાઈ ગયું, આભાર. બીજું કંઈ પૂછવું હતું?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'થઈ ગયું — MDG ટીમમાંથી કોઈ તમને ફોન કરશે. અમે રોજ સવારે 9 થી રાત્રે 9 સુધી કામ કરીએ છીએ.',
  'We have finished this.': 'અમે આ પૂરું કરી દીધું છે.',
  'New message': 'નવો મેસેજ',
  'You have a new message': 'તમારા માટે નવો મેસેજ આવ્યો છે',
  '🎤 Voice message': '🎤 વૉઇસ મેસેજ',
  '📷 Photo': '📷 ફોટો',
  '🎬 Video': '🎬 વિડિયો',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'માફ કરશો, આમાં થોડો વધુ સમય લાગી રહ્યો છે. અમે તેના પર કામ કરી રહ્યા છીએ અને થોડી વારમાં અહીં જણાવીશું.',
  'Tap “Send photo” below.': 'નીચે “ફોટો મોકલો” દબાવો.',
  'Tap “Send photo” below, or choose a file.': 'નીચે “ફોટો મોકલો” દબાવો, અથવા ફાઇલ પસંદ કરો.',
  'We could not open that file. Please send a photo or PDF.':
    'અમે એ ફાઇલ ખોલી શક્યા નથી. મહેરબાની કરીને ફોટો અથવા PDF મોકલો.',
  'We could not open that file. Please send a photo.':
    'અમે એ ફાઇલ ખોલી શક્યા નથી. મહેરબાની કરીને ફોટો મોકલો.',
  'We already have one for this and are checking it.':
    'આના માટે અમારી પાસે પહેલેથી એક છે અને અમે તેની તપાસ કરી રહ્યા છીએ.',
  'We could not record this photo. We will look at it.':
    'અમે આ ફોટો નોંધી શક્યા નથી. અમે તેને જોઈશું.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'તમારો ક્રેડિટ અને DOD રિપોર્ટ તૈયાર છે. અમે તેને એક વાર તપાસી રહ્યા છીએ અને થોડી વારમાં અહીં મોકલીશું.',
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'અમે હમણાં તમારો ક્રેડિટ અને DOD રિપોર્ટ બનાવી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ. મહેરબાની કરીને 10-15 મિનિટ પછી ફરી પૂછો.',
  'The IndianOil portal shows no dues for you.': 'IndianOil પોર્ટલ પર તમારું કોઈ બાકી દેખાતું નથી.',
  "This month's earlier sales": 'આ મહિનાનું અગાઉનું વેચાણ',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'મહિનો બદલાઈ ગયો છે — હવે કુલ આંકડો આખા મહિનાનો છે, એટલે અહીં કંઈ ભરવાનું નથી.',
  'Yes, this is right': 'હા, આ સાચું છે',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'આ મહિનાના કુલ આંકડામાં અમારા પહેલા રિપોર્ટ પહેલાંના દિવસો આવતા નથી. મહેરબાની કરીને નીચે તમારા રજીસ્ટરમાંથી એ આંકડો ભરો.',
  "Fill in this month's earlier sales": 'આ મહિનાનું અગાઉનું વેચાણ ભરો',
  'The report you asked for.': 'તમે માંગેલો રિપોર્ટ.',
  'Fuel purchase invoice': 'ફ્યુઅલ ખરીદીનું ઇનવોઇસ',
  'Deposit from the dealer': 'ડીલર તરફથી જમા',
  'Fleet card sales settled': 'ફ્લીટ કાર્ડ વેચાણનું સમાધાન થયું',
  'Commission paid to the dealer': 'ડીલરને ચૂકવેલું કમિશન',
  'Interest charged on the outstanding': 'બાકી રકમ પર લગાવેલું વ્યાજ',
  'Charge on the account': 'ખાતા પર ચાર્જ',
  'Loan / EMI recovery': 'લોન / EMI વસૂલાત',
  'Entry posted on the wrong side': 'એન્ટ્રી ખોટી બાજુએ નોંધાઈ',
  'Unrecognised ledger entry': 'ઓળખાયેલ ન હોય એવી લેજર એન્ટ્રી',
  'Outstanding does not match the portal': 'બાકી પોર્ટલ સાથે મેળ ખાતું નથી',
  Diesel: 'ડીઝલ',
  Petrol: 'પેટ્રોલ',
  'Pump details': 'પંપની વિગતો',
  'A few things about your pump. Fill them once; you can change them later.':
    'તમારા પંપ વિશે થોડી વિગતો. એક વાર ભરો; પછી બદલી શકો છો.',
  "Please fill in your pump's details — it takes a minute.":
    'મહેરબાની કરીને તમારા પંપની વિગતો ભરો — એક મિનિટ લાગશે.',
  'Fill in your pump details': 'તમારા પંપની વિગતો ભરો',
  'Which state is your petrol pump in?': 'તમારો પેટ્રોલ પંપ કયા રાજ્યમાં છે?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'બેંકની રજાઓ દરેક રાજ્યમાં જુદી જુદી હોય છે. આનાથી તમારી ક્રેડિટની બાકી તારીખો સાચી રહે છે.',
  email: 'ઇમેઇલ',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'અમે હમણાં તમારું બિલ ફરીથી મોકલી શક્યા નથી. થોડી વાર પછી ફરી કહો, અથવા ઉપર બિલની પટ્ટીમાં "ફરી મોકલો" દબાવો.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' બિલ ફરીથી મેળવવા માટે ઉપર બિલની પટ્ટીમાં "ફરી મોકલો" દબાવો.',
  'Complete payment': 'પેમેન્ટ પૂરું કરો',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach માં આપનું સ્વાગત છે! આ MDG ની ટીમ સાથે તમારી સીધી ચેટ છે — અહીં કંઈ પણ પૂછો. નીચે એપ કેવી રીતે કામ કરે છે તેનો એક નાનો વિડિયો છે. તેમાં તમારા ભાગીદારને બીજા માલિક તરીકે કેવી રીતે ઉમેરવા તે પણ બતાવ્યું છે, જેથી અમે જે પૂછીએ તે તમારામાંથી કોઈ પણ ભરી શકે. શરૂ કરવા માટે, તમારો પેટ્રોલ પંપ કઈ કંપની સાથે છે તે જણાવો.',
  'First step: pick your company below.': 'પહેલું પગલું: નીચે તમારી કંપની પસંદ કરો.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'બિલ કયા નામ અને સરનામા પર બનાવવું? તમે ઇચ્છો તો GST નંબર ઉમેરો, અથવા છોડી દો.',
  'Your bill has been sent.': 'તમારું બિલ મોકલી દીધું છે.',
  'We have received your payment, thank you!': 'અમને તમારું પેમેન્ટ મળી ગયું છે, આભાર!',
  'Thank you! We are now getting your services ready to start.':
    'આભાર! અમે હવે તમારી સેવાઓ શરૂ કરવા માટે તૈયાર કરી રહ્યા છીએ.',
  'We helped you get started in the app.': 'અમે તમને એપમાં શરૂઆત કરવામાં મદદ કરી.',
  "We chose your pump's company for you.": 'અમે તમારા પેટ્રોલ પંપની કંપની તમારા માટે પસંદ કરી.',
  'We filled in your bill details for you.': 'અમે તમારા બિલની વિગતો તમારા માટે ભરી દીધી છે.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'તમારી સેવાઓ શરૂ થઈ ગઈ છે. પહેલા દિવસોમાં અમારી ટીમ બધા પર ધ્યાનથી નજર રાખશે.',
  "Your pump's company": 'તમારા પેટ્રોલ પંપની કંપની',
  'Bill name and address': 'બિલનું નામ અને સરનામું',
  'Your bill': 'તમારું બિલ',
  'Getting your services ready': 'તમારી સેવાઓ તૈયાર થઈ રહી છે',
  'We helped you get started': 'અમે તમને શરૂઆત કરવામાં મદદ કરી',
  'We chose your company': 'અમે તમારી કંપની પસંદ કરી',
  'We filled in your bill details': 'અમે તમારા બિલની વિગતો ભરી દીધી છે',
  'Your services have started': 'તમારી સેવાઓ શરૂ થઈ ગઈ છે',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'મહેરબાની કરીને જણાવો કે તમારો પેટ્રોલ પંપ કઈ કંપની સાથે છે. આ ચેટમાં કંપનીનું કાર્ડ ખોલો અને તેને પસંદ કરો. કોઈ પણ પ્રશ્ન હોય તો અહીં પૂછો.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'તમારા બિલનું નામ અને સરનામું હજી બાકી છે. આ ચેટમાં બિલ કાર્ડ ખોલીને તે ભરો. કોઈ સવાલ હોય તો અહીં પૂછો.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'તમારા પોર્ટલના લૉગિન હજી બાકી છે. આ ચેટમાં લૉગિન બૉક્સ ખોલીને તે ઉમેરો. કોઈ સવાલ હોય તો અહીં પૂછો.',
  'Add your portal logins': 'તમારા પોર્ટલના લૉગિન ઉમેરો',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'તમે કયો પાસવર્ડ બદલવા માંગો છો? નીચે તે પસંદ કરો — પછી ત્યાં નવો પાસવર્ડ લખો, અથવા "પાસવર્ડ ભૂલી ગયા?" દબાવો.',
  'Which password to change': 'કયો પાસવર્ડ બદલવો',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'શું તમારી પાસે ટેન્કર પણ છે? જો હા, તો અમને તમારું IndianOil Partners લૉગિન પણ જોઈએ. નીચે હા અથવા ના દબાવો.',
  'Do you also own a tanker?': 'શું તમારી પાસે ટેન્કર પણ છે?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'રીસેટ અધવચ્ચે અટકી ગયું. ફરી શરૂ કરવા માટે "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil એ તમારો SDMS પાસવર્ડ એક્સપાયર કરી દીધો છે (તે દર થોડા મહિને નવો પાસવર્ડ માંગે છે). જો તમે નવો પાસવર્ડ પહેલેથી બનાવી લીધો હોય, તો તે નીચે નાખો. જો ના, તો "પાસવર્ડ ભૂલી ગયા?" દબાવો — SDMS માં નોંધાયેલા મોબાઇલ પર OTP આવશે; OTP અને તમારો નવો પાસવર્ડ અહીં લખો, બાકીનું અમે કરી લઈશું.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'તમારો SDMS પાસવર્ડ હવે ચાલતો નથી — કદાચ તે બદલાઈ ગયો હોય. નવો પાસવર્ડ નીચે નાખો, અથવા OTP થી નવો બનાવવા માટે "પાસવર્ડ ભૂલી ગયા?" દબાવો.',
  'Your SDMS password has expired': 'તમારો SDMS પાસવર્ડ એક્સપાયર થઈ ગયો છે',
  'Your SDMS password is not working': 'તમારો SDMS પાસવર્ડ ચાલતો નથી',
  'Your SDMS password has expired, we need a new one':
    'તમારો SDMS પાસવર્ડ એક્સપાયર થઈ ગયો છે, અમને નવો પાસવર્ડ જોઈએ',
  'Your SDMS password is not working, we need a new one':
    'તમારો SDMS પાસવર્ડ ચાલતો નથી, અમને નવો પાસવર્ડ જોઈએ',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'તમારો નવો IRAS પાસવર્ડ IndianOil ની વેબસાઇટ પર સેટ થઈ ગયો છે અને અમે તેને સાચવી લીધો છે. તમારા રિપોર્ટ થોડી વારમાં ફરી આવવા લાગશે.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'અમે તમારો નવો IRAS પાસવર્ડ સાચવી લીધો છે. IndianOil ની વેબસાઇટે ફેરફારની સ્પષ્ટ પુષ્ટિ કરી નથી — તમારા રિપોર્ટ આગલી વખતે ચાલશે ત્યારે તે તપાસાશે, અને જો નવો પાસવર્ડ કામ ન કરે, તો પાસવર્ડ ભૂલી ગયા ફરી દબાવો.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'તમારો નવો Old SDMS પાસવર્ડ IndianOil ની વેબસાઇટ પર સેટ થઈ ગયો છે અને અમે તેને સાચવી લીધો છે.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'અમે તમારો નવો Old SDMS પાસવર્ડ સાચવી લીધો છે. IndianOil ની વેબસાઇટે ફેરફારની સ્પષ્ટ પુષ્ટિ કરી નથી — જો તે ન ચાલે, તો "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'તમારો નવો SDMS પાસવર્ડ IndianOil ની વેબસાઇટ પર સેટ થઈ ગયો છે અને અમે તેને સાચવી લીધો છે. તમારી સેવાઓ થોડી વારમાં ફરી ચાલશે.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'અમે તમારો નવો SDMS પાસવર્ડ સાચવી લીધો છે. IndianOil ની વેબસાઇટે ફેરફારની પુષ્ટિ કરી નથી, તેથી તમારી સેવાઓ આગલી વખતે ચાલશે ત્યારે તે તપાસાશે.',
  'We saved your new IRAS password': 'અમે તમારો નવો IRAS પાસવર્ડ સાચવી લીધો',
  'We saved your new Old SDMS password': 'અમે તમારો નવો Old SDMS પાસવર્ડ સાચવી લીધો',
  'We saved your new SDMS password': 'અમે તમારો નવો SDMS પાસવર્ડ સાચવી લીધો',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil ની વેબસાઇટે રીસેટ માટે તે યુઝર ID સ્વીકાર્યો નથી. બૉક્સમાં તમારો IRAS યુઝર ID લખો, પછી "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil પાસે આ IRAS લૉગિન માટે કોઈ મોબાઇલ નંબર નોંધાયેલો નથી, એટલે OTP મોકલી શકાયો નહીં. તમારા IndianOil સેલ્સ ઑફિસરને તે ઉમેરવા કહો, પછી ફરી પ્રયત્ન કરો. અમને પણ જણાવી દેવામાં આવ્યું છે.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil ની વેબસાઇટે રીસેટ માટે તે યુઝર ID સ્વીકાર્યો નથી. બૉક્સમાં તમારો Old SDMS યુઝર ID લખો, પછી "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil પાસે આ લૉગિન માટે કોઈ મોબાઇલ નંબર નોંધાયેલો નથી, એટલે OTP મોકલી શકાયો નહીં. તમારા IndianOil સેલ્સ ઑફિસરને તે ઉમેરવા કહો, પછી ફરી પ્રયત્ન કરો. અમને પણ જણાવી દેવામાં આવ્યું છે.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'આ OTP નો સમય પૂરો થઈ ગયો. નવો OTP મેળવવા માટે "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil ની વેબસાઇટે OTP ફૉર્મ બંધ કરી દીધું. નવો OTP મેળવવા માટે "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  'Stopped: the new password was saved in the box instead.':
    'અટકાવ્યું: નવો પાસવર્ડ તેના બદલે બૉક્સમાં સાચવી લેવાયો.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil પાસે આ પેટ્રોલ પંપના SDMS લૉગિન માટે કોઈ મોબાઇલ નંબર નોંધાયેલો નથી, એટલે OTP મોકલી શકાયો નહીં. તમારા IndianOil સેલ્સ ઑફિસરને તે ઉમેરવા કહો, પછી ફરી પ્રયત્ન કરો. અમને પણ જણાવી દેવામાં આવ્યું છે.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil ની વેબસાઇટે રીસેટ માટે આ પેટ્રોલ પંપનો SAP કોડ સ્વીકાર્યો નથી. અમને જાણ કરવામાં આવી છે અને અમે તેનો ઉકેલ લાવીશું.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil ની વેબસાઇટે હમણાં યોગ્ય રીતે જવાબ આપ્યો નથી. મહેરબાની કરીને થોડી મિનિટ પછી "પાસવર્ડ ભૂલી ગયા" ફરી દબાવો.',
  'The reset could not start just now. Please try again in a minute.':
    'રીસેટ હમણાં શરૂ થઈ શક્યું નથી. મહેરબાની કરીને એક મિનિટ પછી ફરી પ્રયત્ન કરો.',
  'Last inspection report (HPCL)': 'છેલ્લો નિરીક્ષણ રિપોર્ટ (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'રિપોર્ટના જે પાના પર નિરીક્ષણની તારીખ, સમય, અને મીટર તથા ટાંકીના રીડિંગ છે તેનો સ્પષ્ટ ફોટો મોકલો. જો ઘણાં પાનાં હોય, તો દરેકનો ફોટો મોકલો.',
  'A reminder: please send a photo of your last inspection report.':
    'યાદ અપાવીએ છીએ: મહેરબાની કરીને તમારા છેલ્લા નિરીક્ષણ રિપોર્ટનો ફોટો મોકલો.',
  'Please send a photo of your last inspection report.':
    'મહેરબાની કરીને તમારા છેલ્લા નિરીક્ષણ રિપોર્ટનો ફોટો મોકલો.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS હમણાં બરાબર ખુલી રહ્યું નથી, એટલે અમે તમારો સ્ટોક જોઈ શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ. મહેરબાની કરીને 10-15 મિનિટ પછી ફરી પૂછો.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS એ તમારું લૉગિન સ્વીકાર્યું નથી, એટલે અમે તમારો સ્ટોક જોઈ શક્યા નથી. અમે તપાસ કરીશું અને તમને અહીં જણાવીશું.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'IRAS પાસે છેલ્લા 24 કલાકમાં તમારી ટાંકીઓનું કોઈ રીડિંગ નથી. એવું લાગે છે કે પંપનું ઓટોમેશન (FCC) IRAS ને ડેટા મોકલી રહ્યું નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'અમે આજે પોર્ટલ પર તમારો સ્ટોક ઘણી વાર તપાસી લીધો છે, એટલે આજે ફરી તપાસ કરી શકતા નથી. મહેરબાની કરીને આવતીકાલે ફરી પૂછો.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'તમારી ટાંકીઓમાં સ્ટોક આ રહ્યો, જેમ IRAS એ {t} ના સમયે બતાવ્યો હતો:',
  Tank: 'ટાંકી',
  water: 'પાણી',
  'no reading': 'રીડિંગ નથી',
  total: 'કુલ',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'મહેરબાની કરીને ધ્યાન રાખો, આ IRAS પાસે રહેલું છેલ્લું રીડિંગ છે. ત્યારથી કોઈ નવું રીડિંગ આવ્યું નથી.',
  'A DU OTP acknowledgement is waiting': 'DU OTP સ્વીકૃતિ રાહ જોઈ રહી છે',
  'Send the mock drill report': 'મોક ડ્રિલ રિપોર્ટ મોકલો',
  'Send 2 washroom photos': 'વૉશરૂમના 2 ફોટો મોકલો',
  'Confirm your fuel order': 'તમારા ફ્યુઅલ ઓર્ડરની પુષ્ટિ કરો',
  'Reply “yes” in the chat': 'ચેટમાં “હા” લખીને જવાબ આપો',
  'MDG needs a photo from you': 'MDG ને તમારી પાસેથી એક ફોટો જોઈએ છે',
  'Sign the letter and send it back': 'પત્ર પર સહી કરો અને પાછો મોકલો',
  'Choose your oil company': 'તમારી ઓઇલ કંપની પસંદ કરો',
  'Fill in your billing details': 'તમારા બિલિંગની વિગતો ભરો',
  'See your bill': 'તમારું બિલ જુઓ',
  'Give your portal logins': 'તમારા પોર્ટલના લૉગિન આપો',
  'One step of your setup is waiting for you': 'તમારા સેટઅપનું એક પગલું તમારી રાહ જોઈ રહ્યું છે',
  Invoice: 'ઇનવોઇસ',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'અમે હમણાં IndianOil પોર્ટલ પર ચલણ (TT Acknowledgement) ભરી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — અમે ચલણ (TT Acknowledgement) ભરી દીધું છે, વાહનની સ્થિતિ ઉત્તમ તરીકે ભરી છે. દરેક ટેન્કરની રસીદ અહીં ચેટમાં આવી રહી છે.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — અમે આ ચલણ હજી ભરી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'અમે બાકીના ચલણ હજી ભરી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  "Invoice {n} was not in the portal's list.": 'ઇનવોઇસ {n} પોર્ટલની યાદીમાં ન હતું.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'તમે કહ્યા હતા તે ચલણ પહેલેથી ભરાઈ ગયા હતા. ભરવા માટે કંઈ બાકી નથી.',
  'No unfilled challan was found on the portal.': 'પોર્ટલ પર ભર્યા વગરનું કોઈ ચલણ મળ્યું નથી.',
  'STOCK VARIATION': 'સ્ટોક વેરિએશન',
  'Stock check — what to do': 'સ્ટોક તપાસ — શું કરવું',
  'DAILY SALES REPORT': 'રોજનો વેચાણ રિપોર્ટ',
  'Yesterday and today': 'ગઈકાલ અને આજનો હિસાબ',
  'CURRENT DATE AND TIME': 'તારીખ અને સમય',
  'BUSINESS DATE': 'રિપોર્ટની તારીખ',
  'The evaporation allowance applies to a shortage only':
    'બાષ્પીભવન માટે માન્ય મર્યાદા ફક્ત ઘટ પર જ લાગુ પડે છે',
  'Stock is fine': 'સ્ટોક બરાબર છે',
  'WITHIN PERMISSIBLE LIMIT': 'માન્ય મર્યાદાની અંદર',
  'Stock is short beyond the limit': 'સ્ટોક મર્યાદાથી વધુ ઓછો છે',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'મર્યાદાથી વધુ ઘટ',
  'Stock is over beyond the limit': 'સ્ટોક મર્યાદાથી વધુ છે',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'મર્યાદાથી વધુ વધારો',
  'EXPLANATION WILL BE CALLED FOR': 'ખુલાસો માંગવામાં આવશે',
  'SALES CAN BE STOPPED IMMEDIATELY': 'વેચાણ તરત બંધ થઈ શકે છે',
  'WHAT TO DO': 'શું કરવું',
  VARIATION: 'વેરિએશન',
  'Difference between stock and sales': 'સ્ટોક અને વેચાણ વચ્ચેનો તફાવત',
  'PERMISSIBLE VARIATION': 'માન્ય વેરિએશન',
  'The allowed band': 'માન્ય મર્યાદા',
  'VARIATION NOT WITHIN LIMIT': 'વેરિએશન મર્યાદામાં નથી',
  'How far outside the band': 'મર્યાદાથી કેટલું બહાર',
  TODAY: 'આજે',
  '— today’s sales close on tomorrow’s reading': '— આજનું વેચાણ આવતીકાલના રીડિંગથી નક્કી થશે',
  'receipt entered by hand': 'રસીદ હાથથી ભરેલી છે',
  'no receipt on the portal; read from the rise in the tank dip':
    'પોર્ટલ પર રસીદ નથી, ટાંકીની ડિપ વધવા પરથી ગણેલી',
  'a row with one dip predates per-tank readings':
    'એક જ ડિપ વાળી હરોળ ટાંકી મુજબના રીડિંગ પહેલાંની છે',
  DATE: 'તારીખ',
  DIP: 'ડિપ',
  'WATER<br/>DIP': 'પાણી<br/>ડિપ',
  STOCK: 'સ્ટોક',
  'OPENING<br/>STOCK': 'શરૂઆતનો<br/>સ્ટોક',
  RECEIPT: 'આવક',
  'TOTAL<br/>STOCK': 'કુલ<br/>સ્ટોક',
  'OPENING METRE READING': 'શરૂઆતનું મીટર રીડિંગ',
  TESTING: 'ટેસ્ટિંગ',
  SALES: 'વેચાણ',
  'CUMULATIVE<br/>SALES': 'કુલ<br/>વેચાણ',
  'this month': 'આ મહિને',
  REMARKS: 'ટિપ્પણી',
  'PRODUCT : {1}': 'પ્રોડક્ટ : {1}',
  '{0} of tank stock ({1} L)': 'ટાંકીના સ્ટોકના {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'વેચાણ પર {0} બાષ્પીભવન અને હેન્ડલિંગ ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'ગાઇડલાઇન {0} — ટાંકીના સ્ટોકના {1} વત્તા વેચાણ પર બાષ્પીભવન/હેન્ડલિંગ માટે માન્ય મર્યાદા',
  'MDG GUIDELINE {0}': 'MDG ગાઇડલાઇન {0}',
  'No action needed — stock is within the allowed limit':
    'કંઈ કરવાની જરૂર નથી — સ્ટોક માન્ય મર્યાદામાં છે',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU માંથી ≈ {1} L અંડરગ્રાઉન્ડ ટાંકીમાં ઉમેરો',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'આગલા ડિકેન્ટ પહેલાં ≈ {1} L નો હિસાબ આપો (ટેસ્ટિંગ / ડ્રૉ ઑફ બતાવો)',
  'Total receipt from {0}': '{0} થી કુલ આવક',
  'Total test from {0}': '{0} થી કુલ ટેસ્ટ',
  'SOLD {0}': 'વેચાયું {0}',
  SOLD: 'વેચાયું',
  'STOCK IN TANKS NOW': 'અત્યારે ટાંકીઓમાં સ્ટોક',
  'STOCK IN TANK NOW': 'અત્યારે ટાંકીમાં સ્ટોક',
  'RECEIVED {0}': 'મળ્યું {0}',
  RECEIVED: 'મળ્યું',
  '+ sales before {0}': '+ {0} પહેલાંનું વેચાણ',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'આ મહિનાનો કુલ આંકડો {0} થી ગણાય છે; તેના પહેલાનું વેચાણ તેમાં નથી. ચેટમાં તમારો પોતાનો આંકડો મોકલો, પછી પૂરો કુલ દેખાશે.',
  'CREDIT & DOD MONITORING': 'ક્રેડિટ અને DOD દેખરેખ',
  'Your daily credit statement': 'તમારું રોજનું ક્રેડિટ સ્ટેટમેન્ટ',
  'ADVANCE WITH INDIAN OIL': 'ઇન્ડિયન ઓઇલ પાસે એડવાન્સ',
  'Your money held in your Indian Oil account': 'તમારા Indian Oil ખાતામાં રાખેલા તમારા પૈસા',
  'NOTHING DUE': 'કંઈ ચૂકવવાનું નથી',
  'Your account is settled — nothing to deposit': 'તમારો હિસાબ ચૂકતે છે — કંઈ જમા કરવાનું નથી',
  'PAST DEADLINE': 'તારીખ વીતી ગઈ',
  'The amount whose deposit date has passed': 'જેની જમા કરવાની તારીખ નીકળી ગઈ છે તે રકમ',
  'OVERDUE AMOUNT': 'મુદત વીતી ગયેલી રકમ',
  'DUE AMOUNT': 'ચૂકવવાની રકમ',
  'To deposit in your Indian Oil account': 'તમારા Indian Oil ખાતામાં જમા કરવાની છે',
  'DUE AMOUNT below is only part of this': 'નીચેની ચૂકવવાની રકમ આનો માત્ર એક ભાગ છે',
  'DUE DATE': 'ચૂકવવાની તારીખ',
  'DEADLINE WAS': 'છેલ્લી તારીખ હતી',
  None: 'કંઈ નહીં',
  'Nothing to pay': 'કંઈ બાકી નથી',
  'Last date to deposit': 'જમા કરવાની છેલ્લી તારીખ',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ક્રેડિટ લૉક — રિવ્યૂની તારીખ વીતી ગઈ',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ક્રેડિટ બંધ છે — દરેક ખરીદીનું પેમેન્ટ પહેલાં કરવું પડશે (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'લિમિટનો રિવ્યૂ કરાવવા અને ખાતું ફરી ચાલુ કરાવવા તમારા સેલ્સ ઑફિસરનો સંપર્ક કરો.',
  'YOUR LIMIT': 'તમારી લિમિટ',
  'CURRENT LIMIT': 'હાલની લિમિટ',
  'The limit set for you': 'તમારા માટે નક્કી કરેલી લિમિટ',
  'AVAILED LIMIT': 'વપરાયેલી લિમિટ',
  'Used so far': 'અત્યાર સુધી વપરાયેલી રકમ',
  'AVAILABLE LIMIT': 'બચેલી લિમિટ',
  'Still free to use': 'વાપરવા માટે બાકી રકમ',
  'This remaining amount cannot be used while the review is lapsed':
    'રિવ્યૂની તારીખ નીકળી ગઈ હોવાથી આ બચેલી રકમ અત્યારે વાપરી શકાતી નથી',
  'FORM OF LIMIT': 'લિમિટનો પ્રકાર',
  'One of these three — yours is highlighted': 'આ ત્રણમાંથી એક — તમારું હાઇલાઇટ કરેલું છે',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'રિવ્યૂ રિન્યૂ ન થાય ત્યાં સુધી આ લિમિટ સ્થગિત છે — હાલ દરેક ખરીદી cash & carry છે',
  'DATA PREPARED AT': 'હિસાબનો સમય',
  'Figures up to this time · later purchases and payments are not in it':
    'આ સમય સુધીના આંકડા · પછીની ખરીદી અને પેમેન્ટ તેમાં નથી',
  '{0} day ago': '{0} દિવસ પહેલાં',
  '{0} days ago': '{0} દિવસ પહેલાં',
  '{0}% used': '{0}% વપરાયું',
  '{0}% left': '{0}% બાકી છે',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'સમયમર્યાદા {0} દિવસ પહેલાં પૂરી થઈ — પેમેન્ટ હજી પોસ્ટ થયું ન હોય',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'સમયમર્યાદા {0} દિવસ પહેલાં પૂરી થઈ — પેમેન્ટ હજી પોસ્ટ થયું ન હોય',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'સમયમર્યાદા ઓછામાં ઓછા {0} દિવસ પહેલાં પૂરી થઈ — પેમેન્ટ હજી પોસ્ટ થયું ન હોય',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'સમયમર્યાદા ઓછામાં ઓછા {0} દિવસ પહેલાં પૂરી થઈ — પેમેન્ટ હજી પોસ્ટ થયું ન હોય',
  'Overdue by {0} day — deposit now': '{0} દિવસ મોડું — હવે જમા કરો',
  'Overdue by {0} days — deposit now': '{0} દિવસ મોડું — હવે જમા કરો',
  'Overdue by at least {0} day — deposit now': 'ઓછામાં ઓછા {0} દિવસ મોડું — હવે જમા કરો',
  'Overdue by at least {0} days — deposit now': 'ઓછામાં ઓછા {0} દિવસ મોડું — હવે જમા કરો',
  'Overdue by {0} day': '{0} દિવસ મોડું',
  'Overdue by {0} days': '{0} દિવસ મોડું',
  'Due today': 'આજે છેલ્લી તારીખ',
  'Due tomorrow': 'આવતીકાલે છેલ્લી તારીખ',
  '{0} days left': '{0} દિવસ બાકી',
};
