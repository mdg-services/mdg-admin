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
    'ફોટો મળી ગયો. ઘણી વસ્તુઓ બાકી છે — {items} — તેથી તે કઈ માટે છે તેની અમને ખાતરી નથી. જેના માટે છે તેના માટે અમારા મેસેજ પર “ફોટો મોકલો” દબાવો. અમે તે પણ જોઈશું.',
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
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'અમે હમણાં તમારો ક્રેડિટ અને DOD રિપોર્ટ બનાવી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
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
  'simple English': 'સરળ અંગ્રેજી',
  'We have our own tanker': 'અમારું પોતાનું ટેન્કર છે',
  'Hired tanker': 'ભાડાનું ટેન્કર',
  'Our own tanker': 'અમારું પોતાનું ટેન્કર',
  Yes: 'હા',
  No: 'ના',
  'Yes, one more': 'હા, એક વધુ',
  'No, that is enough': 'ના, બસ આટલું',
  'One more': 'એક વધુ',
  'Cancel one, place new': 'એક રદ કરો, નવો આપો',
  'That is enough': 'બસ આટલું',
  'Sorry, I did not quite get that. Please pick one below:':
    'માફ કરશો, મને બરાબર સમજાયું નહીં. મહેરબાની કરીને નીચેથી એક પસંદ કરો:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'આ ઓર્ડર આપવા માટે "હા" જવાબ આપો. તે પછી આખો ઓર્ડર ફરી એકવાર બતાવવામાં આવશે.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'આ ઓર્ડર આપવા માટે "હા" જવાબ આપો — અને દિવસ કહો. તે પછી આખો ઓર્ડર ફરી એકવાર બતાવવામાં આવશે.',
  'Order no.': 'ઓર્ડર નં.',
  'Delivery date': 'ડિલિવરીની તારીખ',
  'Cancel this order — please check:': 'આ ઓર્ડર રદ કરવાનો છે — મહેરબાની કરીને તપાસો:',
  'Last time the portal did not cancel it: "{earlier}"':
    'છેલ્લી વખત પોર્ટલે તેને રદ કર્યો નહોતો: "{earlier}"',
  'Once cancelled it cannot be undone.': 'એકવાર રદ થયા પછી તે પાછું લઈ શકાતું નથી.',
  'Reply "yes" to cancel it': 'રદ કરવા માટે "હા" જવાબ આપો',
  '{length} orders went on the portal{n2}': 'પોર્ટલ પર {length} ઓર્ડર ગયા{n2}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'લોડ પ્લાન પરથી આવેલો સુઝાવ આ મુજબ છે ({planDay}){n2}: {linesText}',
  'Orders already there are subtracted from this: {n1}':
    'પહેલેથી આપેલા ઓર્ડરનો જથ્થો આમાંથી ઓછો ગણ્યો છે: {n1}',
  'The earlier order{n1}{n2}: {linesText}': 'અગાઉનો ઓર્ડર{n1}{n2} આ મુજબ હતો: {linesText}',
  'The portal said: "{how}"': 'પોર્ટલે કહ્યું: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ છેલ્લી વખત ફંડ ઓછું હતું — પૈસા જમા હોય તો જ તે પાર પડશે',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} ({klText} KL ના તમારા સામાન્ય ટેન્કર પરથી કરેલી ગણતરી)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'તમે થોડી વાર પહેલાં {was} માંગ્યું હતું. શું તે આ ઓર્ડરમાં પણ રાખવું છે? "હા" જવાબ આપો, અથવા શું કાઢવું તે કહો.',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ઠીક છે — અમે હમણાં તમારો ઓર્ડર IndianOil ના પોર્ટલ પર આપી રહ્યા છીએ. પોર્ટલ શું કહે છે તે અમે તમને અહીં જણાવીશું. તેને રોકવા માટે હમણાં "રોકો" લખો.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'થઈ ગયું — ઓર્ડર રોકી દીધો છે. તે પોર્ટલ પર આપવામાં આવશે નહીં. મહેરબાની કરીને બદલાયેલો ઓર્ડર ફરી એકવાર પૂરેપૂરો કહો.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'થઈ ગયું — ઓર્ડર રોકી દીધો છે. તે પોર્ટલ પર આપવામાં આવશે નહીં.',
  'Done — the cancel is stopped. The order stays as it was.':
    'થઈ ગયું — રદ કરવાનું રોકી દીધું છે. ઓર્ડર જેમ હતો તેમ જ રહેશે.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'રદ કરવાની વિનંતી પોર્ટલ પર જતી રહી છે અને હવે રોકી શકાતી નથી. પોર્ટલનો જવાબ અહીં આવશે.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ઓર્ડર {sapOrderNo} પોર્ટલ પર જતો રહ્યો છે અને રોકી શકાતો નથી. તેને રદ કરવા માટે "રદ કરો" લખો.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ઓર્ડર હમણાં પોર્ટલ પર આપવામાં આવી રહ્યો છે અને રોકી શકાતો નથી. તેનો જવાબ આવશે ત્યારે રદ કરવાનો વિકલ્પ અહીં દેખાશે.',
  'Fine — the order was not placed.': 'ઠીક છે — ઓર્ડર આપવામાં આવ્યો નથી.',
  'No order is being placed right now, so there is nothing to stop.':
    'હમણાં કોઈ ઓર્ડર આપવામાં આવી રહ્યો નથી, એટલે રોકવા જેવું કંઈ નથી.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ઠીક છે — અમે હમણાં IndianOil ના પોર્ટલ પર ઓર્ડર રદ કરી રહ્યા છીએ. પોર્ટલ શું કહે છે તે અમે તમને અહીં જણાવીશું.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'તેની જગ્યાએ નવા ઓર્ડર માટે ફ્યુઅલ, KL અને દિવસ લખો — ઓર્ડર {sapOrderNo} રદ થયા પછી જ નવો ઓર્ડર આપવામાં આવશે.',
  '{klText} KL for which fuel — {n2}?': '{klText} KL કયા પ્રકારના ફ્યુઅલ માટે છે — {n2}?',
  'Which fuel and how many KL — {n1}?': 'કયું ફ્યુઅલ અને કેટલા KL — {n1}?',
  'Which fuel — {n1}?': 'કયું ફ્યુઅલ — {n1}?',
  'How many KL of {en}?': '{en} ના કેટલા KL જોઈએ છે?',
  'How many KL?': 'કેટલા KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'કયા દિવસે ડિલિવરી જોઈએ છે? મહેરબાની કરીને આમાંથી એક પસંદ કરો: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    'હમણાં પોર્ટલ પર {dateWords} માટે ઓર્ડર આપી શકાતો નથી.',
  'Do you have your own tanker, or does the load come on a hired one?':
    'શું તમારી પાસે પોતાનું ટેન્કર છે, કે લોડ ભાડાના ટેન્કરમાં આવે છે?',
  'Should this load come on your own tanker or a hired one?':
    'આ લોડ તમારા પોતાના ટેન્કરમાં આવે કે ભાડાના ટેન્કરમાં?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'તમારો અગાઉનો ઓર્ડર પોર્ટલ પર મોકલાયો છે અને તેનો જવાબ હજી તપાસાઈ રહ્યો છે. જ્યાં સુધી તે સ્પષ્ટ ન થાય ત્યાં સુધી નવો ઓર્ડર લઈ શકાતો નથી — એ જ લોડ બે વાર જઈ શકે છે. તે નક્કી થતાં જ અમે તમને અહીં જણાવીશું.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ઓર્ડર રદ કરવા માટે "હા" જવાબ આપો. નહીં તો "ના" જવાબ આપો.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ઓર્ડર આપવા માટે "હા" જવાબ આપો. કંઈ બદલવું હોય તો શું બદલવું તે કહો.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'આને એક વધુ લોડ તરીકે આપવા માટે "હા, એક વધુ" જવાબ આપો. નહીં તો "ના" જવાબ આપો.',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}આ તેના ઉપરાંત એક વધુ લોડ થશે — તે આપવા માટે "હા, એક વધુ" જવાબ આપો.',
  Order: 'ઓર્ડર',
  '{desc} is still open.': '{desc} હજી ખુલ્લો છે.',
  'Order {no} is already there.': 'ઓર્ડર {no} પહેલેથી છે.',
  'An order for this fuel is already there.': 'આ ફ્યુઅલનો એક ઓર્ડર પહેલેથી છે.',
  'These orders are still open:': 'આ ઓર્ડર હજી ખુલ્લા છે:',
  'Do you still want one more load?': 'શું તમારે હજી એક વધુ લોડ જોઈએ છે?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'શું તમને નવો લોડ પણ જોઈએ છે (એક વધુ), કોઈ એકની જગ્યાએ (જૂનો રદ કરીને નવો આપવો), કે બસ આટલું જ?',
  'Which order should be cancelled? Reply with its number:':
    'કયો ઓર્ડર રદ કરવો? તેના નંબર સાથે જવાબ આપો:',
  'Number {n1}': 'નંબર {n1}',
  'to do': 'કરવાનું બાકી',
  'outstanding and late': 'બાકી અને મોડું',
  'MDG asked for it again': 'MDG એ તે ફરીથી માંગ્યું',
  'MDG is checking it': 'MDG તેની તપાસ કરી રહ્યું છે',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ઓર્ડર ફક્ત માલિકોની ચેટમાંથી જ આપી શકાય છે. મહેરબાની કરીને કોઈ માલિકને ત્યાં લખવા કહો.',
  'The manager asked for an order: "{quote}"': 'મેનેજરે ઓર્ડર માંગ્યો: "{quote}"',
  'The team has {points} points for {month}.': 'ટીમ પાસે {month} માટે {points} પોઇન્ટ છે.',
  and: 'અને',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'તમારો Kavach Shuruaat પ્લાન હજી ચાલુ નથી. પેમેન્ટ થતાં જ તે શરૂ થશે, અને ત્યાં સુધી અહીં જવાબ મળશે નહીં. પેમેન્ટની વિગતો તમારા WhatsApp અને SMS પર મોકલી દીધી છે.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' જો તમને તે ન મળે, તો એપમાં "પેમેન્ટની વિગતો ફરીથી મોકલો" દબાવો.',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'તમારો Kavach Shuruaat પ્લાન હમણાં ચાલુ નથી. અમે પેમેન્ટની વિગતો તમારા {where} પર મોકલી છે. મહેરબાની કરીને પેમેન્ટ પૂરું કરો: તે થતાં જ તમારા સવાલોના જવાબ અહીં મળવા લાગશે.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'તમારો Kavach Shuruaat પ્લાન હમણાં ચાલુ નથી. માફ કરશો, અમે પેમેન્ટની વિગતો હમણાં મોકલી શક્યા નથી.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' થોડીવાર પછી, એપમાં પેમેન્ટની વિગતો ફરીથી મોકલવાનું બટન દબાવો.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'તમારો Kavach Shuruaat પ્લાન થોડા સમય માટે થોભાવવામાં આવ્યો છે કારણ કે પેમેન્ટ આવ્યું નથી.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' ફરી શરૂ કરવું હોય ત્યારે અહીં કંઈપણ લખો અથવા એપમાં "પેમેન્ટની વિગતો ફરીથી મેળવો" દબાવો, અને પેમેન્ટની વિગતો ફરીથી તમારા WhatsApp અને SMS પર આવી જશે.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ફરી શરૂ કરવા માટે એપમાં "પેમેન્ટની વિગતો ફરીથી મેળવો" દબાવો, અને પેમેન્ટની વિગતો તમારા WhatsApp અને SMS પર આવી જશે.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'તમારો Kavach Shuruaat પ્લાન પૂરો થઈ ગયો છે, એટલે હાલ અહીં જવાબ મળશે નહીં.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ફરી શરૂ કરવા માટે એપમાં "ફરી શરૂ કરો" દબાવો, અને પેમેન્ટની વિગતો તમારા WhatsApp અને SMS પર આવી જશે.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'તમારો Kavach Shuruaat પ્લાન ચાલુ નથી, એટલે હાલ અહીં જવાબ મળશે નહીં.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' શરૂ કરવા માટે એપમાં "ફરી શરૂ કરો" દબાવો, અને પેમેન્ટની વિગતો તમારા WhatsApp અને SMS પર આવી જશે.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'તમે આજના બધા {limit} સવાલ પૂછી લીધા છે. તમે આવતીકાલથી ફરી પૂછી શકો છો.',
  "I can't read photos or files. Please type your question.":
    'હું ફોટા કે ફાઇલો વાંચી શકતો નથી. મહેરબાની કરીને તમારો સવાલ લખો.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'મને વૉઇસ નોટ સમજાઈ નથી. મહેરબાની કરીને સવાલ લખો અથવા ફરીથી રેકોર્ડ કરો.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'હું પેટ્રોલ પંપ શરૂ કરવા અને ચલાવવા વિશેના સવાલોના જવાબ આપું છું. મહેરબાની કરીને તમારો સવાલ પૂછો.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'માફ કરશો, હું હમણાં જવાબ તૈયાર કરી શક્યો નથી. મહેરબાની કરીને થોડીવાર પછી ફરી પૂછો.',
  '1 day ago': '1 દિવસ પહેલાં',
  '{d} days ago': '{d} દિવસ પહેલાં',
  '{p}% used': '{p}% વપરાયું',
  '{p}% left': '{p}% બાકી',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{when} ના રોજ ઑટોપેથી {amount} લેવામાં આવશે. તમારે કંઈ કરવાનું નથી.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'પહેલા મહિના માટે {now} લીધા. {from} થી {amount}, પછી દર મહિને. તમારે કંઈ કરવાનું નથી.',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} દર મહિને આપમેળે લેવામાં આવશે. તમારે કંઈ કરવાનું નથી.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'હવે આપમેળે કંઈ વધુ લેવામાં આવશે નહીં. Dealer Kavach {till} સુધી કામ કરશે.',
  'Nothing more will be taken automatically.': 'હવે આપમેળે કંઈ વધુ લેવામાં આવશે નહીં.',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'ઑટોપે પૂરું થઈ ગયું છે. આ મહિનાના પેમેન્ટ વિશે અમે તમને મેસેજ મોકલ્યો છે.',
  'Autopay has ended.': 'ઑટોપે પૂરું થઈ ગયું છે.',
  'Your first month of {amount} has been refunded.':
    'તમારા પહેલા મહિનાના {amount} પાછા આપી દીધા છે.',
  'Your payment date for {title} is now {shortDay}.':
    '{title} માટે તમારી પેમેન્ટની તારીખ હવે {shortDay} છે.',
  'We received {amount} for {title}. Thank you.': 'અમને {title} માટે {amount} મળ્યા છે. આભાર.',
  'This is done: {named}.': 'આ થઈ ગયું છે: {named}.',
  '📷 {n} photos': '📷 {n} ફોટા',
  '🎤 {n} voice messages': '🎤 {n} વૉઇસ મેસેજ',
  '📎 {n} attachments': '📎 {n} એટેચમેન્ટ',
  'The reset could not start: {reason}': 'રીસેટ શરૂ થઈ શક્યું નથી: {reason}',
  "MDG read today's register page.": 'MDG એ આજના રજીસ્ટરનું પાનું વાંચ્યું.',
  "Not done yet: today's DSR has not come in.": 'હજી થયું નથી: આજનો DSR આવ્યો નથી.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'અમે આને હમણાં શરૂ કરી શક્યા નથી અને તેની તપાસ કરીશું. મહેરબાની કરીને થોડીવાર પછી ફરી પ્રયત્ન કરો, અથવા અમને અહીં જણાવો.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'કોડ એક્સપાયર થઈ ગયો છે. નવો કોડ મેળવવા માટે "OTP મોકલો" દબાવો.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'આ મોબાઇલ નંબર તોલમાપ વેબસાઇટ પર નોંધાયેલો નથી. નંબર તપાસો અને ફરી પ્રયત્ન કરો.',
  'The website did not accept that code. Please try again.':
    'વેબસાઇટે એ કોડ સ્વીકાર્યો નથી. મહેરબાની કરીને ફરી પ્રયત્ન કરો.',
  'The website did not send a code. Please try again in a few minutes.':
    'વેબસાઇટે કોડ મોકલ્યો નથી. મહેરબાની કરીને થોડી મિનિટ પછી ફરી પ્રયત્ન કરો.',
  'The website has locked this login. We will help you open it.':
    'વેબસાઇટે આ લૉગિન લૉક કરી દીધું છે. તેને ખોલવામાં અમે તમારી મદદ કરીશું.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'આ વખતે પાસવર્ડ રીસેટ થઈ શક્યો નથી. મહેરબાની કરીને ફરી પ્રયત્ન કરો, અથવા અમને અહીં જણાવો.',
  'Please sign the calibration claim letter ({en}) and send it back':
    'મહેરબાની કરીને કેલિબ્રેશન ક્લેમ પત્ર ({en}) પર સહી કરીને પાછો મોકલો',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'કેલિબ્રેશન ક્લેમ પત્ર ({en}) ની પ્રિન્ટ કાઢો, સહી કરો અને પાછો મોકલો.',
  'Still waiting for the signed calibration claim letter ({en}).':
    'સહી કરેલા કેલિબ્રેશન ક્લેમ પત્ર ({en}) ની હજી રાહ જોઈ રહ્યા છીએ.',
  'Signed letter: {reason}': 'સહી કરેલો પત્ર: {reason}',
  'Calibration certificate ({en})': 'કેલિબ્રેશન પ્રમાણપત્ર ({en})',
  'Calibration fee receipt ({en})': 'કેલિબ્રેશન ફીની રસીદ ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'વજન અને માપ કચેરીનું કેલિબ્રેશન પ્રમાણપત્ર (વેરિફિકેશનનું સર્ટિફિકેટ)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'તમે ભરેલી કેલિબ્રેશન ફીની રસીદ (ટ્રેઝરી રસીદ)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'યાદ અપાવીએ છીએ — તમારા કેલિબ્રેશન સબસિડી ક્લેમ ({en}) માટે અમે હજી {en2} ની રાહ જોઈ રહ્યા છીએ.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'તમારા કેલિબ્રેશન સબસિડી ક્લેમ ({en}) માટે અમને {en2} જોઈએ છે.',
  'We need your eMaaptaul login': 'અમને તમારું eMaaptaul લૉગિન જોઈએ',
  'We need your eMaaptaul login for the calibration claim':
    'કેલિબ્રેશન ક્લેમ માટે અમને તમારું eMaaptaul લૉગિન જોઈએ',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    'અમે IndianOil ના પોર્ટલ પર {en} માટે તમારો કેલિબ્રેશન સબસિડી ક્લેમ સબમિટ કર્યો છે: {nozzleCount} નોઝલ, {total}.{n4}',
  'We submitted your calibration claim, {total}': 'અમે તમારો કેલિબ્રેશન ક્લેમ સબમિટ કર્યો, {total}',
  'Opening the weights and measures site…': 'વજન અને માપની સાઇટ ખોલી રહ્યા છીએ…',
  'Checking the OTP…': 'OTP તપાસી રહ્યા છીએ…',
  'That OTP did not match. Type the latest OTP again.':
    'તે OTP મેળ ખાતો નથી. છેલ્લે આવેલો OTP ફરીથી લખો.',
  'Type the OTP and the letters you see in the picture.': 'OTP અને ચિત્રમાં દેખાતા અક્ષરો લખો.',
  'Several logins use this mobile. Pick the one for your pump.':
    'ઘણા લૉગિન આ મોબાઇલનો ઉપયોગ કરે છે. તમારા પેટ્રોલ પંપનું પસંદ કરો.',
  'Setting the new password…': 'નવો પાસવર્ડ સેટ કરી રહ્યા છીએ…',
  'Done. Your login is saved and we will take it from here.':
    'થઈ ગયું. તમારું લૉગિન સાચવી લીધું છે અને હવે અમે સંભાળી લઈશું.',
  'The reset did not work. Please try again in a few minutes.':
    'રીસેટ થઈ શક્યું નથી. મહેરબાની કરીને થોડી મિનિટ પછી ફરી પ્રયત્ન કરો.',
  'The OTP timed out. Send a new one.': 'OTP ની મુદત પૂરી થઈ ગઈ છે. નવો મોકલો.',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} પર OTP મોકલ્યો છે. તેને 2 મિનિટમાં અહીં લખો.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'તમારા રજીસ્ટર્ડ મોબાઇલ પર OTP મોકલ્યો છે. તેને 2 મિનિટમાં અહીં લખો.',
  'We need this from you: {w}.': 'અમને તમારી પાસેથી આ જોઈએ છે: {w}.',
  'Reminder — we are still waiting for: {w}.':
    'યાદ અપાવીએ છીએ — અમે હજી આની રાહ જોઈ રહ્યા છીએ: {w}.',
  'Please send this again: {w}.': 'મહેરબાની કરીને આ ફરીથી મોકલો: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. મહેરબાની કરીને નવું મોકલો.',
  'We have received {what}, thank you.': 'અમને {what} મળી ગયું છે, આભાર.',
  'Please send {what} again. {reason}': 'મહેરબાની કરીને {what} ફરીથી મોકલો. {reason}',
  'We already have {en}’s page.': 'અમારી પાસે {en} નું પેજ પહેલેથી છે.',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'ક્રેડિટ અને DOD{n1}, {asOfDate} મુજબની સ્થિતિ.',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'ક્રેડિટ અને DOD{n1}, {asOfDate} ના રોજ IndianOil પોર્ટલ પર દેખાય છે તે મુજબ.',
  'Credit and DOD update{n1}.': 'ક્રેડિટ અને DOD અપડેટ{n1}.',
  ', locked': ', લૉક છે',
  locked: 'લૉક છે',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'તમારી {cur} મર્યાદામાંથી {av} વપરાયા છે અને {free} ઉપલબ્ધ છે{form}.',
  'This is the position on that past date, not today.': 'આ તે પાછલી તારીખની સ્થિતિ છે, આજની નહીં.',
  'A payment made in the last day or two may not appear here yet.':
    'છેલ્લા એક-બે દિવસમાં કરેલું પેમેન્ટ અહીં હજી દેખાતું ન હોય એવું બની શકે.',
  'The deposit date has passed: {amt} was due on {since}.':
    'જમા કરવાની તારીખ વીતી ગઈ છે: {amt} {since} ના રોજ બાકી હતા.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'જો તમે પહેલેથી જમા કરાવી દીધું હોય, તો પોર્ટલ પર દેખાવામાં એક-બે દિવસ લાગી શકે છે.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} મુદત વીતી ગયા છે. છેલ્લી તારીખ {since} હતી ({days} પહેલાં).',
  'Please deposit immediately.': 'મહેરબાની કરીને તરત જમા કરો.',
  'This covers {n} missed deadlines.': 'આમાં {n} ચૂકી ગયેલી છેલ્લી તારીખોનો સમાવેશ થાય છે.',
  'by approx. {d}': 'લગભગ {d} સુધીમાં',
  'by {d}': '{d} સુધીમાં',
  'No dues.': 'કોઈ બાકી નથી.',
  'Your credit is locked, the review date {on} has passed.':
    'તમારી ક્રેડિટ લૉક છે, સમીક્ષાની તારીખ {on} વીતી ગઈ છે.',
  'Purchases must now be paid for upfront (cash & carry).':
    'ખરીદી હવે અગાઉથી ચૂકવીને કરવી પડશે (કેશ એન્ડ કેરી).',
  'Contact your sales officer to get the account reopened.':
    'ખાતું ફરીથી ખોલાવવા માટે તમારા સેલ્સ ઑફિસરનો સંપર્ક કરો.',
  ' (position on {en})': ' ({en} ની સ્થિતિ)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} {en} સુધીમાં બાકી હતા. પહેલેથી ચૂકવી દીધા છે? પોર્ટલ પર દેખાવામાં 1–2 દિવસ લાગી શકે છે.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil પોર્ટલ પર {amt} મુદત વીતી ગયા બતાવે છે, છેલ્લી તારીખ {en} હતી. મહેરબાની કરીને હવે તે જમા કરો.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'તમારી ક્રેડિટ લૉક છે, સમીક્ષાની તારીખ {en} વીતી ગઈ છે. મહેરબાની કરીને તમારા સેલ્સ ઑફિસર સાથે વાત કરો.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil પોર્ટલ પર {amt} લગભગ {en} સુધીમાં બાકી બતાવે છે. મહેરબાની કરીને ત્યાં સુધીમાં જમા કરો.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil પોર્ટલ પર {amt} {en} સુધીમાં બાકી બતાવે છે. મહેરબાની કરીને ત્યાં સુધીમાં જમા કરો.',
  'The safety declaration is filed': 'સેફ્ટી ડિક્લેરેશન ફાઇલ થઈ ગયું છે',
  "Today's safety declaration is filed": 'આજનું સેફ્ટી ડિક્લેરેશન ફાઇલ થઈ ગયું છે',
  "This week's washroom declaration is filed": 'આ અઠવાડિયાનું વૉશરૂમ ડિક્લેરેશન ફાઇલ થઈ ગયું છે',
  'The washroom declaration is filed': 'વૉશરૂમ ડિક્લેરેશન ફાઇલ થઈ ગયું છે',
  'Filed every day': 'દરરોજ ફાઇલ થાય છે',
  'Filed every {everyDays} days': 'દર {everyDays} દિવસે ફાઇલ થાય છે',
  'Next: tomorrow': 'હવે પછીનું: આવતીકાલે',
  Outside: 'બહાર',
  Inside: 'અંદર',
  "Filed by MDG's team on IndianOil's portal for you":
    'તમારા માટે MDG ટીમે IndianOil ના પોર્ટલ પર ફાઇલ કર્યું',
  'Photo not available': 'ફોટો ઉપલબ્ધ નથી',
  'We filed the safety declaration.': 'અમે સેફ્ટી ડિક્લેરેશન ફાઇલ કર્યું.',
  "We filed today's safety declaration.": 'અમે આજનું સેફ્ટી ડિક્લેરેશન ફાઇલ કર્યું.',
  "We filed this week's washroom declaration.": 'અમે આ અઠવાડિયાનું વૉશરૂમ ડિક્લેરેશન ફાઇલ કર્યું.',
  'We filed the washroom declaration.': 'અમે વૉશરૂમ ડિક્લેરેશન ફાઇલ કર્યું.',
  "The washroom declaration is already on IndianOil's portal.":
    'વૉશરૂમ ડિક્લેરેશન IndianOil ના પોર્ટલ પર પહેલેથી જ છે.',
  'We filed your washroom declaration': 'અમે તમારું વૉશરૂમ ડિક્લેરેશન ફાઇલ કર્યું',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'અમે હજી 2 વૉશરૂમ ફોટાની રાહ જોઈ રહ્યા છીએ, એક બહારથી અને એક અંદરથી. તે નીચે મોકલો અને બાકીનું અમે ફાઇલ કરી દઈશું.',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'IndianOil ને સ્વચ્છતા ઘોષણા માટે આ અઠવાડિયે તમારા વૉશરૂમના 2 ફોટા જોઈએ, એક બહારથી અને એક અંદરથી. તે નીચે મોકલો અને બાકીનું અમે ફાઇલ કરી દઈશું.',
  'Please send the 2 washroom photos': 'મહેરબાની કરીને 2 વૉશરૂમ ફોટા મોકલો',
  'We need 2 washroom photos': 'અમને 2 વૉશરૂમ ફોટા જોઈએ',
  'We are still waiting for the 2 washroom photos': 'અમે હજી 2 વૉશરૂમ ફોટાની રાહ જોઈ રહ્યા છીએ',
  'Send 2 washroom photos and we will file the rest':
    '2 વૉશરૂમ ફોટા મોકલો અને બાકીનું અમે ફાઇલ કરી દઈશું',
  'That photo was not uploaded for this outlet. Send it again.':
    'તે ફોટો આ પેટ્રોલ પંપ માટે અપલોડ થયો નથી. તે ફરીથી મોકલો.',
  'The photo did not arrive. Send it again.': 'ફોટો પહોંચ્યો નથી. ફરીથી મોકલો.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'તે ફોટો 500 KB થી મોટો છે, જે IndianOil નું પેજ સ્વીકારતું નથી. નાનો ફોટો મોકલો, અથવા કેમેરાથી ફરીથી લો.',
  'That file is not a picture. Send a photo of the washroom.':
    'તે ફાઇલ ચિત્ર નથી. વૉશરૂમનો ફોટો મોકલો.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'તે ફાઇલ JPEG ચિત્ર નથી, અને IndianOil નું પેજ ફક્ત JPEG સ્વીકારે છે. કેમેરાથી વૉશરૂમનો ફોટો લો અને મોકલો.',
  'We are not waiting for washroom photos from this outlet right now.':
    'હમણાં અમે આ પેટ્રોલ પંપ પાસેથી વૉશરૂમના ફોટાની રાહ જોઈ રહ્યા નથી.',
  'The photos have already been sent. We are filing the declaration.':
    'ફોટા પહેલેથી મોકલાઈ ગયા છે. અમે ઘોષણા ફાઇલ કરી રહ્યા છીએ.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'અમે છેલ્લી ઘોષણા ફાઇલ કરી શક્યા નથી અને તેની તપાસ કરી રહ્યા છીએ. હજી તમારે કંઈ કરવાનું નથી.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'પહેલા બંને ફોટા મોકલો, એક વૉશરૂમની બહારથી અને એક અંદરથી.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'મહેરબાની કરીને ખાતરી કરો કે ફોટા આજે તમારા પોતાના વૉશરૂમના લીધા છે, પછી મોકલો.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'એક ફોટો અગાઉના દિવસનો છે. મહેરબાની કરીને આજે બંને ફોટા ફરીથી લો, અથવા “એ જ ફોટા વાપરો” દબાવો.',
  'There are no photos from last time to use. Please send new photos.':
    'ઉપયોગ કરવા માટે છેલ્લી વખતના કોઈ ફોટા નથી. મહેરબાની કરીને નવા ફોટા મોકલો.',
  'The photos from last time are gone. Please send new photos.':
    'છેલ્લી વખતના ફોટા રહ્યા નથી. મહેરબાની કરીને નવા ફોટા મોકલો.',
  'The declarations service is not switched on for this outlet.':
    'આ પેટ્રોલ પંપ માટે ઘોષણા સર્વિસ ચાલુ કરેલી નથી.',
  'That just changed. Try again.': 'હમણાં જ તે બદલાયું. ફરી પ્રયત્ન કરો.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'અમે તેને IndianOil ના પોર્ટલ પર ફાઇલ કરી શક્યા નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
  'We need a document. Please send: {en}.': 'અમને એક દસ્તાવેજ જોઈએ છે. મહેરબાની કરીને મોકલો: {en}.',
  'Still waiting for: {en}.': 'હજી રાહ જોઈ રહ્યા છીએ: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} અમારી ટીમે તપાસી લીધું છે. આભાર.',
  'We have received: {en}.': 'અમને મળી ગયું છે: {en}.',
  'Please send {en} again.': 'મહેરબાની કરીને {en} ફરીથી મોકલો.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. મહેરબાની કરીને નવું મોકલો.',
  'We have sent the document you asked for in your chat.':
    'તમે માંગેલો દસ્તાવેજ અમે તમારી ચેટમાં મોકલ્યો છે.',
  'PRODUCT : {en}': 'પ્રોડક્ટ : {en}',
  '{rate} of tank stock ({l} L)': 'ટાંકીના સ્ટોકના {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)': '{rate}વેચાણ પર બાષ્પીભવન અને હેન્ડલિંગ ({l} L)',
  'MDG GUIDELINE {ref}': 'MDG માર્ગદર્શિકા {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU માંથી ભૂગર્ભ ટાંકીમાં ≈ {off} L ઉમેરો',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'આગામી ડિકેન્ટ પહેલાં ≈ {off} L નો હિસાબ આપો (ટેસ્ટિંગ બતાવો / કાઢેલું બતાવો)',
  'Total receipt from {d}': '{d} થી કુલ રિસીપ્ટ',
  'Total test from {d}': '{d} થી કુલ ટેસ્ટ',
  '+ sales before {d}': '+ {d} પહેલાનું વેચાણ',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'આ મહિનાનો કુલ {d} થી ગણાય છે; તે પહેલાંનું વેચાણ તેમાં નથી. ચેટમાં તમારો પોતાનો આંકડો મોકલો, એટલે પૂરો કુલ દેખાશે.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'સ્ટોક અને વેચાણનું વેરિએશન માન્ય મર્યાદામાં છે. વધુ સારા પરિણામ માટે, વેરિએશન નેગેટિવ બાજુએ રાખવાનો પ્રયત્ન કરો.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'સ્ટોક અને વેચાણ વચ્ચેનું વેરિએશન માન્ય મર્યાદાથી નીચે છે. સ્ટોક સુધારવા માટે ડિસ્પેન્સિંગ યુનિટમાંથી ફ્યુઅલ ભૂગર્ભ ટાંકીમાં પાછું નાખો.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'સ્ટોક અને વેચાણ વચ્ચેનું વેરિએશન માન્ય મર્યાદાથી ઉપર છે. સ્ટોક સુધારવા માટે D.S.R. બુકમાં ટેસ્ટિંગ નોંધો, અથવા આગામી ટેન્કર ડિકેન્ટેશન પહેલાં વધારાનું ફ્યુઅલ અલગ ડ્રમમાં કાઢી લો.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'અમારો DSR {en} ના રોજ શરૂ થાય છે, એટલે મહિનાની 1 તારીખથી {en2} સુધીનું વેચાણ મહિનાના કુલમાં નથી. તમારા રજીસ્ટરમાંથી {en3} સુધીનું આ મહિનાનું કુલ વેચાણ (લિટરમાં) ભરો, અને રિપોર્ટમાં આખો મહિનો દેખાશે.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} સુધીના તમારા રોજના વેચાણ માટે {litres} L ઘણું વધારે લાગે છે. મહેરબાની કરીને તમારું રજીસ્ટર એકવાર તપાસો.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} સુધીના તમારા રોજના વેચાણ માટે {litres} L ઘણું ઓછું લાગે છે. મહેરબાની કરીને તમારું રજીસ્ટર એકવાર તપાસો.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'અમે {en} નો DSR સુધાર્યો છે. મહેરબાની કરીને આનો ઉપયોગ કરો, પહેલાંની નકલનો નહીં.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} નો DSR તૈયાર છે. સ્ટોક વેરિએશન મર્યાદામાં છે.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} નો DSR તૈયાર છે. સ્ટોક વેરિએશન મર્યાદાથી વધારે છે, મહેરબાની કરીને એક નજર નાખો.',
  'Here are the daily sales for {en}.': '{en} નું રોજનું વેચાણ આ રહ્યું.',
  'DU OTP acknowledgement pending': 'DU OTP એક્નોલેજમેન્ટ બાકી',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP એક્નોલેજમેન્ટ બાકી હોવાથી IndianOil એ તમારો સપ્લાય બંધ કરી દીધો છે. તે સબમિટ ન થાય ત્યાં સુધી બંધ રહેશે.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil પોર્ટલ પર DU OTP એક્નોલેજમેન્ટ બાકી છે. બહુ સમય પડ્યું રહે તો IndianOil તમારો સપ્લાય બંધ કરી શકે છે.',
  PENDING: 'બાકી',
  '1 acknowledgement': '1 એક્નોલેજમેન્ટ',
  '{n} acknowledgements': '{n} એક્નોલેજમેન્ટ',
  Nozzle: 'નોઝલ',
  'OTP date': 'OTP તારીખ',
  'and {n} more — see the app': 'અને {n} વધુ — એપ જુઓ',
  'What is pending': 'શું બાકી છે',
  'What MDG needs from you': 'MDG ને તમારી પાસેથી શું જોઈએ',
  'Why the DU was opened': 'DU કેમ ખોલવામાં આવ્યું',
  'DU service report': 'DU સર્વિસ રિપોર્ટ',
  'Any other paper (if any)': 'બીજો કોઈ કાગળ (હોય તો)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF અથવા ફોટો ચાલશે. કેલિબ્રેશનની તારીખ MDG ભરે છે.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'નીચે “મારા માટે કરો” દબાવો — MDG ટીમ તમારા માટે તેને IndianOil ના પોર્ટલ પર સબમિટ કરશે.',
  'Read from the IndianOil portal': 'IndianOil પોર્ટલ પરથી વાંચેલું',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP એક્નોલેજમેન્ટ બાકી છે અને IndianOil એ તમારો સપ્લાય બંધ કરી દીધો છે. નીચે “મારા માટે કરી દો” દબાવો અને બાકીનું અમે કરી લઈશું.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP એક્નોલેજમેન્ટ બાકી છે. નીચે “મારા માટે કરી દો” દબાવો અને બાકીનું અમે કરી લઈશું.',
  'A DU OTP acknowledgement is pending': 'DU OTP એક્નોલેજમેન્ટ બાકી છે',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP એક્નોલેજમેન્ટ બાકી છે અને સપ્લાય બંધ છે. અમે તે તમારા માટે સબમિટ કરી શકીએ છીએ.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil ના પોર્ટલ પર DU OTP એક્નોલેજમેન્ટ બાકી છે. અમે તે તમારા માટે સબમિટ કરી શકીએ છીએ.',
  'We submitted the DU OTP acknowledgement': 'અમે DU OTP એક્નોલેજમેન્ટ સબમિટ કર્યું',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'અમે તમારું DU OTP એક્નોલેજમેન્ટ IndianOil ને સબમિટ કર્યું',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil ના પોર્ટલ પર અત્યારે ઇલેક્ટ્રિકલ ઓડિટનો કોઈ ખુલ્લો મુદ્દો નથી, એટલે સબમિટ કરવા માટે કંઈ નહોતું.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS પોર્ટલે તમારું લૉગિન સ્વીકાર્યું નહીં, એટલે ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ થઈ શક્યું નહીં. પોર્ટલ પર કંઈ સબમિટ થયું નથી. અમે તપાસ કરી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ હમણાં થઈ શક્યું નહીં. પોર્ટલ પર કંઈ સબમિટ થયું નથી. અમે તપાસ કરી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ અધવચ્ચે અટકી ગયું: કેટલાક મુદ્દા સેવ થયા, પણ સબમિટ થયું તેની પુષ્ટિ નથી. અમે પોર્ટલ તપાસીને તમને અહીં જણાવીશું.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ પર અત્યારે કામ ચાલુ છે. થોડી વાર પછી ફરી પૂછો.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'આજે ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ ઘણી વાર ચલાવી લીધું છે. અમે તપાસ કરી રહ્યા છીએ અને અહીં જવાબ આપીશું.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ઇલેક્ટ્રિકલ ઓડિટ કમ્પ્લાયન્સ સબમિટ થઈ ગયું છે. IndianOil ના પોર્ટલ પર {what} ના {n} મુદ્દા "હા" (પાલન થયું) તરીકે, લીધેલા પગલા તરીકે "થઈ ગયું" સાથે માર્ક કરીને સેવ અને સબમિટ કર્યા.',
  'audit no.': 'ઓડિટ નંબર',
  'The portal still shows some points as open. We will check and tell you here.':
    'પોર્ટલ પર હજી કેટલાક મુદ્દા ખુલ્લા દેખાય છે. અમે તપાસીને તમને અહીં જણાવીશું.',
  Page: 'પાનું',
  'New fuel order': 'નવો ફ્યુઅલ ઓર્ડર',
  'How much?': 'કેટલું?',
  'For which day?': 'કયા દિવસ માટે?',
  'Does the pump own a tanker?': 'શું પંપ પાસે પોતાનું ટેન્કર છે?',
  'Which tanker?': 'કયું ટેન્કર?',
  'An order for this day is already there': 'આ દિવસનો ઓર્ડર પહેલેથી છે',
  'Place order': 'ઓર્ડર આપો',
  'Not now': 'હમણાં નહીં',
  'Start a new order': 'નવો ઓર્ડર શરૂ કરો',
  'Talk to MDG': 'MDG સાથે વાત કરો',
  'I want to talk to the MDG team about the fuel order.':
    'મારે ફ્યુઅલ ઓર્ડર વિશે MDG ટીમ સાથે વાત કરવી છે.',
  'Stop it': 'તેને રોકો',
  'Placing the order on the portal…': 'પોર્ટલ પર ઓર્ડર આપી રહ્યા છીએ…',
  'It takes two or three minutes. The answer comes in this card.':
    'બે-ત્રણ મિનિટ લાગે છે. જવાબ આ કાર્ડમાં આવશે.',
  'We will tell you here as soon as a tanker is assigned.':
    'ટેન્કર ફાળવાતાં જ અમે તમને અહીં જણાવીશું.',
  'This order was not placed.': 'આ ઓર્ડર આપવામાં આવ્યો નથી.',
  'This order did not go through. The new one is below.': 'આ ઓર્ડર પાર પડ્યો નથી. નવો નીચે છે.',
  'This order was left unfinished.': 'આ ઓર્ડર અધૂરો રહી ગયો.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'આ ફ્યુઅલનો ઓર્ડર હમણાં આપવામાં આવી રહ્યો છે. તેનો જવાબ આવ્યા પછી નવો ઓર્ડર આપો.',
  'Order number {no}': 'ઓર્ડર નંબર {no}',
  '{kl} KL in all': 'કુલ મળીને {kl} KL',
  'Your tanker: {ch} KL': 'તમારું ટેન્કર: {ch} KL',
  '₹{v} lakh': '₹{v} લાખ',
  'This order was not found.': 'આ ઓર્ડર મળ્યો નહીં.',
  'The portal did not take the order — the account is {en} short.':
    'પોર્ટલે ઓર્ડર લીધો નથી — ખાતામાં {en} ખૂટે છે.',
  'Deposit the money, then try again.': 'પૈસા જમા કરો, પછી ફરી પ્રયત્ન કરો.',
  'The portal did not take the order — the account is short of money.':
    'પોર્ટલે ઓર્ડર લીધો નથી — ખાતામાં પૈસા ખૂટે છે.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'પોર્ટલે ઓર્ડર લીધો નથી — ડેપોનું ટેન્કર {kl} KL કરતાં મોટું છે.',
  'Increase the total and try again.': 'કુલ જથ્થો વધારો અને ફરી પ્રયત્ન કરો.',
  'The portal did not take the order. Nothing was ordered.':
    'પોર્ટલે ઓર્ડર લીધો નથી. કંઈ ઓર્ડર થયું નથી.',
  'Our team is looking into it.': 'અમારી ટીમ તેની તપાસ કરી રહી છે.',
  'The portal said: "{said}"': 'પોર્ટલે કહ્યું: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ઓર્ડર પાર પડ્યો કે નહીં તે અમે જાણી શક્યા નથી — અમારી ટીમ પોર્ટલ તપાસી રહી છે.',
  'The portal did not open in time, so the order was not placed.':
    'પોર્ટલ સમયસર ખુલ્યું નહીં, એટલે ઓર્ડર આપવામાં આવ્યો નથી.',
  'Only an owner can place an order.': 'ઓર્ડર ફક્ત માલિક જ આપી શકે છે.',
  'This order can no longer be changed.': 'આ ઓર્ડરમાં હવે ફેરફાર થઈ શકતો નથી.',
  'That day can no longer be ordered. Pick another day.':
    'તે દિવસ માટે હવે ઓર્ડર આપી શકાતો નથી. બીજો દિવસ પસંદ કરો.',
  'The portal does not offer this fuel for this pump.': 'પોર્ટલ આ પંપ માટે આ ફ્યુઅલ આપતું નથી.',
  'One order cannot carry more than 100 KL.': 'એક ઓર્ડરમાં 100 KL થી વધુ ન હોઈ શકે.',
  'The depot does not take a load this small. Increase it.':
    'ડેપો આટલો નાનો લોડ લેતું નથી. તેને વધારો.',
  'That amount cannot be ordered: 1 to 100 KL.': 'તેટલો જથ્થો ઓર્ડર થઈ શકતો નથી: 1 થી 100 KL.',
  'That answer was not understood.': 'એ જવાબ સમજાયો નથી.',
  'It can no longer be stopped.': 'તેને હવે રોકી શકાતું નથી.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ઓર્ડર પોર્ટલ પર જતો રહ્યો છે; તેને હવે રોકી શકાતો નથી.',
  'That button was not understood.': 'એ બટન સમજાયું નથી.',
  'This order has already moved on.': 'આ ઓર્ડર આગળ વધી ગયો છે.',
  'The order has changed. Please check the card again.':
    'ઓર્ડર બદલાઈ ગયો છે. મહેરબાની કરીને કાર્ડ ફરીથી તપાસો.',
  'First tell us: is this one more load?': 'પહેલા અમને જણાવો: શું આ એક વધુ લોડ છે?',
  'The order is not complete or has changed. Please check the card.':
    'ઓર્ડર પૂરો નથી અથવા બદલાઈ ગયો છે. મહેરબાની કરીને કાર્ડ તપાસો.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'આ ફ્યુઅલનો ઓર્ડર હમણાં આપવામાં આવી રહ્યો છે. તેનો જવાબ આવ્યા પછી આ ઓર્ડર આપો.',
  'The last order’s answer is still coming. We will tell you here.':
    'છેલ્લા ઓર્ડરનો જવાબ હજી આવી રહ્યો છે. અમે તમને અહીં જણાવીશું.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS લૉગિન ચાલતું નથી, એટલે ઓર્ડર આપી શકાતો નથી. "SDMS login" લખો.',
  'A new order for this day has appeared. Please check the card again.':
    'આ દિવસ માટે નવો ઓર્ડર આવ્યો છે. મહેરબાની કરીને કાર્ડ ફરીથી તપાસો.',
  'Placing orders through us is off right now. Please talk to our team.':
    'અમારા દ્વારા ઓર્ડર આપવાની સુવિધા હમણાં બંધ છે. મહેરબાની કરીને અમારી ટીમ સાથે વાત કરો.',
  'This order is too old. Start a new one.': 'આ ઓર્ડર બહુ જૂનો છે. નવો શરૂ કરો.',
  'The order could not be placed just now. Please talk to our team.':
    'ઓર્ડર હમણાં આપી શકાયો નથી. મહેરબાની કરીને અમારી ટીમ સાથે વાત કરો.',
  'This order is still open.': 'આ ઓર્ડર હજી ખુલ્લો છે.',
  'This order’s chat was not found.': 'આ ઓર્ડરની ચેટ મળી નથી.',
  'New fuel order — choose in the card below and tap "Place order".':
    'નવો ફ્યુઅલ ઓર્ડર — નીચેના કાર્ડમાં પસંદ કરો અને "ઓર્ડર આપો" દબાવો.',
  'The same order is ready again — check it once and tap "Place order".':
    'એ જ ઓર્ડર ફરીથી તૈયાર છે — એકવાર તપાસો અને "ઓર્ડર આપો" દબાવો.',
  'The card could not be made just now. Please try again shortly.':
    'કાર્ડ હમણાં બની શક્યું નથી. મહેરબાની કરીને થોડીવારમાં ફરી પ્રયત્ન કરો.',
  'Fuel order — please check:': 'ફ્યુઅલ ઓર્ડર — મહેરબાની કરીને તપાસો:',
  'Fuel order — pump {code} — please check:': 'ફ્યુઅલ ઓર્ડર — પંપ {code} — મહેરબાની કરીને તપાસો:',
  'your own tanker': 'તમારું પોતાનું ટેન્કર',
  'a hired tanker (IndianOil assigns one)': 'ભાડાનું ટેન્કર (IndianOil ગોઠવી આપે છે)',
  'Split load: yes': 'સ્પ્લિટ લોડ: હા',
  Total: 'કુલ',
  'Reply "yes" to place it': 'ઓર્ડર આપવા માટે "હા" જવાબ આપો',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'આ ઓર્ડર ઉપરના ઓર્ડર ઉપરાંત એક વધુ લોડ છે. આપવા માટે "હા, એક વધુ" જવાબ આપો',
  today: 'આજે',
  tomorrow: 'આવતીકાલે',
  'day after tomorrow': 'પરમદિવસે',
  'It is placed only after the old order {no} is cancelled':
    'જૂનો ઓર્ડર {no} રદ થયા પછી જ તે આપવામાં આવે છે',
  'Another order for that day': 'તે દિવસ માટે બીજો ઓર્ડર',
  'An order for a day nearby': 'નજીકના દિવસનો ઓર્ડર',
  'Being cancelled': 'રદ થઈ રહ્યો છે',
  'being placed now': 'હમણાં આપવામાં આવી રહ્યો છે',
  'order {no}': 'ઓર્ડર {no}',
  'your order': 'તમારો ઓર્ડર',
  "The portal's order list was last read at {at}; it is read again before placing":
    'પોર્ટલની ઓર્ડર યાદી છેલ્લે {at} ના સમયે વાંચી હતી; ઓર્ડર આપતા પહેલાં ફરીથી વાંચવામાં આવે છે',
  "The portal's order list has not been read yet; it is read before placing":
    'પોર્ટલની ઓર્ડર યાદી હજી વાંચી નથી; ઓર્ડર આપતા પહેલાં વાંચવામાં આવે છે',
  'Understood from a voice note — please check the figures':
    'વૉઇસ નોટ પરથી સમજાયું — મહેરબાની કરીને આંકડા તપાસો',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil ફંડ તપાસે છે; ઓછું હોય તો ઓર્ડર લેવામાં આવતો નથી',
  'Please check the {en} once more': 'મહેરબાની કરીને {en} ફરી એકવાર તપાસો',
  date: 'તારીખ',
  fuel: 'ફ્યુઅલ',
  quantity: 'જથ્થો',
  tanker: 'ટેન્કર',
  'split load': 'સ્પ્લિટ લોડ',
  pump: 'પંપ',
  order: 'ઓર્ડર',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL બધી ટાંકીઓની કુલ ક્ષમતા ({k2} KL) કરતાં વધારે છે',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: તે દિવસે લગભગ {k} KL માટે જગ્યા હશે ({asOf}ના લોડ પ્લાન મુજબ); ઓર્ડર {k2} KL નો છે',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL છેલ્લા 2 મહિનાના સૌથી મોટા ઓર્ડર ({k2} KL) કરતાં ઘણું વધારે છે',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'કુલ {k} KL તમારા સામાન્ય ટેન્કર ({k2} KL) કરતાં ઓછું છે — પ્લાન્ટ તેને ના પાડી શકે છે',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'તમારા ટેન્કરના ચેમ્બર ({ch} KL) પૂરા ભરાશે નહીં — મહેરબાની કરીને જથ્થો તપાસો',
  'The depot is closed on {day} — the load may leave on the next open day':
    'ડેપો {day}ના રોજ બંધ છે — લોડ આગામી ખુલ્લા દિવસે નીકળી શકે છે',
  'The portal has been failing since {at} — placing it may take longer':
    'પોર્ટલ {at} થી બરાબર ચાલતું નથી — ઓર્ડર આપવામાં વધુ સમય લાગી શકે છે',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} ના સમયે IndianOil એ સપ્લાય બ્લૉક બતાવ્યો{said} — જો હજી પણ એમ હોય તો ઓર્ડર નકારવામાં આવશે',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'છેલ્લો ઓર્ડર ફંડ ઓછું હોવાથી નકારાયો હતો, અને તે પછી કોઈ ક્રેડિટ રિપોર્ટ આવ્યો નથી — પૈસા જમા હોય તો જ તે પાર પડશે',
  'The portal said: "{text}"': 'પોર્ટલે કહ્યું: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ટેન્કર સોંપાઈ ગયું હતું — {no} (હમણાં જ પોર્ટલ પર જોયું).',
  'Tanker assigned — {no}.': 'ટેન્કર સોંપાયું — {no}.',
  'Tanker number: *{tt}*': 'ટેન્કર નંબર: *{tt}*',
  'Delivery asked for: {dateWords}': 'ડિલિવરી માટે માંગેલ: {dateWords}',
  'Tanker assigned: {tt}': 'ટેન્કર સોંપાયું: {tt}',
  'Tanker was assigned': 'ટેન્કર સોંપાયું હતું',
  Delivery: 'ડિલિવરી',
  'It was tanker {oldTt} before.': 'પહેલાં ટેન્કર {oldTt} હતું.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'આ ઓર્ડર IndianOil ના પોર્ટલ પર પહેલેથી છે ({no}), એટલે ફરીથી મૂક્યો નથી.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'તમારો ફ્યુઅલ ઓર્ડર IndianOil ના પોર્ટલ પર થઈ ગયો છે — તે ઓર્ડરની યાદીમાં છે ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'તમારો ફ્યુઅલ ઓર્ડર IndianOil ના પોર્ટલ પર મૂકી દીધો છે{n1}.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'તમે તેને રોકવાનું કહ્યું હતું, પણ તે પહેલેથી મૂકાઈ ગયો હતો. તેને રદ કરવા માટે "કેન્સલ" લખો — તમારી "હા" પછી જ તે રદ થાય છે.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil ના પોર્ટલે તમારો ફ્યુઅલ ઓર્ડર સ્વીકાર્યો નહીં. કંઈ ઓર્ડર થયું નથી.',
  'available limit {v}': 'ઉપલબ્ધ લિમિટ {v}',
  'due {v}{n2}': 'બાકી {v}{n2}',
  'overdue {v}': 'મુદત વીતી ગઈ {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'તમારું ખાતું Cash & Carry પર છે — ક્રેડિટ નથી; ઓર્ડર પહેલાં પૈસા જમા હોવા જોઈએ.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'તમારી ક્રેડિટ લિમિટની સમીક્ષાની તારીખ વીતી ગઈ છે — IndianOil લિમિટ રોકી શકે છે; મહેરબાની કરીને સેલ્સ ઓફિસર સાથે વાત કરો.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'એ રકમ જમા કરો, પછી ફરીથી ઓર્ડર માટે કહો — તે તમને વાંચી સંભળાવવામાં આવશે અને તમારી "હા" પછી મૂકવામાં આવશે.',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'પ્લાન્ટનું સૌથી નાનું ટેન્કર આ ઓર્ડર કરતાં મોટું છે — કુલ {total} KL ઘણું ઓછું છે.{n2} અને ફરીથી ઓર્ડર કરો.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'અમારી ટીમ તપાસ કરી રહી છે; જરૂર હોય તો સેલ્સ ઓફિસર સાથે વાત કરો.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'તમારો ફ્યુઅલ ઓર્ડર પોર્ટલ પર મોકલાયો હતો, પણ પોર્ટલનો જવાબ વાંચી શકાયો નહીં. અમે પોર્ટલની ઓર્ડર યાદી તપાસી રહ્યા છીએ અને તમને અહીં જણાવીશું.',
  'Until then, please do not place the same order on the portal yourself.':
    'ત્યાં સુધી, મહેરબાની કરીને એ જ ઓર્ડર તમે જાતે પોર્ટલ પર ન મૂકો.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'તમારી "હા" પછીની 30 મિનિટમાં તે પોર્ટલ પર મૂકી શકાયો નહીં',
  'placing orders is switched off just now': 'ઓર્ડર મૂકવાનું હમણાં બંધ છે',
  "the portal's form did not match your order, so Submit was not pressed":
    'પોર્ટલનું ફોર્મ તમારા ઓર્ડર સાથે મેળ ખાતું ન હતું, એટલે Submit દબાવ્યું નથી',
  'the portal does not offer that fuel for your outlet':
    'પોર્ટલ તમારા પેટ્રોલ પંપ માટે એ ફ્યુઅલ આપતું નથી',
  'the portal did not accept the delivery date': 'પોર્ટલે ડિલિવરીની તારીખ સ્વીકારી નહીં',
  'the portal did not accept the quantity': 'પોર્ટલે જથ્થો સ્વીકાર્યો નહીં',
  "the portal's order screen did not look the way it should":
    'પોર્ટલની ઓર્ડર સ્ક્રીન જેવી હોવી જોઈએ તેવી દેખાતી ન હતી',
  'the portal was too slow': 'પોર્ટલ બહુ ધીમું હતું',
  'the last check before pressing Submit did not allow it':
    'Submit દબાવતા પહેલાંની છેલ્લી તપાસે તેને મંજૂરી ન આપી',
  "IndianOil refused the pump's SDMS password": 'IndianOil એ પંપનો SDMS પાસવર્ડ નકાર્યો',
  "we do not have the pump's SDMS login": 'અમારી પાસે પંપનું SDMS લૉગિન નથી',
  'fuel ordering is paused for this pump on our side':
    'અમારી બાજુએ આ પંપ માટે ફ્યુઅલ ઓર્ડરિંગ થોભાવેલું છે',
  'placing orders through us is not switched on for this pump yet':
    'અમારા મારફતે ઓર્ડર મૂકવાનું આ પંપ માટે હજી ચાલુ કર્યું નથી',
  'ordering through us is not set up for this pump':
    'અમારા મારફતે ઓર્ડર કરવાનું આ પંપ માટે ગોઠવાયું નથી',
  'we have paused placing orders for now': 'અમે હમણાં ઓર્ડર મૂકવાનું થોભાવ્યું છે',
  'the portal did not open in the 30 minutes after your "yes"':
    'તમારી "હા" પછીની 30 મિનિટમાં પોર્ટલ ખુલ્યું નહીં',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'તમારી "હા" પછીની 30 મિનિટમાં પોર્ટલનો કેપ્ચા પાર થઈ શક્યો નહીં',
  'the portal had this login on hold for a while':
    'પોર્ટલે આ લૉગિન થોડી વાર માટે રોકી રાખ્યું હતું',
  'someone was working on the portal with the same login':
    'કોઈ બીજું એ જ લૉગિનથી પોર્ટલ પર કામ કરી રહ્યું હતું',
  'the delivery date passed before it could be placed':
    'ઓર્ડર મૂકી શકાય તે પહેલાં ડિલિવરીની તારીખ વીતી ગઈ',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'પોર્ટલની ઓર્ડર યાદી એ તારીખ સુધી પહોંચી નહીં, એટલે ડુપ્લિકેટ ઓર્ડર નથી તે નક્કી થઈ શક્યું નહીં',
  'after your "yes", another order of the same kind appeared on the portal':
    'તમારી "હા" પછી, પોર્ટલ પર એ જ પ્રકારનો બીજો ઓર્ડર દેખાયો',
  'the old order was not cancelled, so the new one was not placed':
    'જૂનો ઓર્ડર રદ થયો ન હતો, એટલે નવો મૂકાયો નહીં',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'જૂનો ઓર્ડર રદ થયો તેની ખાતરી થઈ શકી નહીં, એટલે નવો મૂકાયો નહીં',
  'you asked to stop it': 'તમે તેને રોકવાનું કહ્યું હતું',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'આ ફ્યુઅલ તમારા પંપ પર કોન્ટ્રાક્ટ પર છે; અમે કોન્ટ્રાક્ટ ફ્યુઅલના ઓર્ડર આપતા નથી',
  'our team checked the portal: this order was not placed':
    'અમારી ટીમે પોર્ટલ તપાસ્યું: આ ઓર્ડર મૂકાયો ન હતો',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'તમારો અગાઉનો ઓર્ડર પોર્ટલ પર મોકલાયો હતો અને તેનો જવાબ હજી તપાસાઈ રહ્યો છે; એટલે એ જ ઓર્ડર બે વાર ન મૂકાય તે માટે આ ઓર્ડર મોકલ્યો નથી. અમારી ટીમ તપાસીને તમને અહીં જણાવશે',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'નવો પાસવર્ડ ચેટમાં SDMS પાસવર્ડના બોક્સમાં મૂકો ("SDMS પાસવર્ડ" લખો), પછી ફરીથી ઓર્ડર માટે કહો. ત્યાં સુધી તમે જાતે પોર્ટલ પર મૂકી શકો છો.',
  'You can place it on the portal yourself, or tell us here.':
    'તમે જાતે પોર્ટલ પર મૂકી શકો છો, અથવા અહીં અમને જણાવો.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'જો તાત્કાલિક હોય, તો જાતે પોર્ટલ પર મૂકો; નહીંતર થોડી વાર પછી ફરીથી કહો.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'જો તમને એક વધુ લોડ જોઈએ, તો ફરીથી કહો — પહેલેથી છે તે ઓર્ડર પહેલા બતાવવામાં આવશે.',
  'Ask again if you still need it.': 'હજી જરૂર હોય તો ફરીથી કહો.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'તમારો ફ્યુઅલ ઓર્ડર મૂકાયો નથી{n1}. કંઈ ઓર્ડર થયું નથી.',
  'Already on the portal: {n1}': 'પોર્ટલ પર પહેલેથી: {n1}',
  '{No} is cancelled on the portal.': 'પોર્ટલ પર {No} રદ થઈ ગયો છે.',
  'The portal did not cancel {no}.': 'પોર્ટલે {no} રદ કર્યો નહીં.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} માટે રદ દબાવ્યું હતું, પણ પોર્ટલનો જવાબ વાંચી શકાયો નહીં. અમે ઓર્ડર યાદી તપાસીને તમને જણાવીશું.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} રદ થયો નથી — 30 મિનિટમાં પોર્ટલ સુધી પહોંચી શકાયું નહીં.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} હવે IndianOil ની ઓર્ડર યાદીમાં નથી, એટલે રદ કરવા જેવું કંઈ બાકી નથી. અમે કંઈ બદલ્યું નથી.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'પોર્ટલ રદ થયેલો કે પાછો ખેંચાયેલો બિનઅમલી ઓર્ડર યાદીમાંથી કાઢી નાખે છે — તેને "રદ થયું" તરીકે બતાવતું નથી. જો તમને એ દિવસ માટે હજી ફ્યુઅલ જોઈએ, તો નવો ઓર્ડર માંગો.',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} રદ થયો નથી — {en}. કંઈ બદલાયું નથી.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} રદ થયો નથી — પોર્ટલે રદ કરવાનો વિકલ્પ આપ્યો નહીં, અથવા અમે પસંદ કરી શકીએ એવું કોઈ કારણ આપ્યું નહીં. કંઈ બદલાયું નથી.',
  'If needed, you can cancel it on the portal yourself.':
    'જરૂર હોય તો તમે જાતે પોર્ટલ પર રદ કરી શકો છો.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'તેના પર ટેન્કર પહેલેથી છે, અને રદ કરવાથી ટેન્કર અટકશે તે નક્કી નથી',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'મહેરબાની કરીને તરત ડેપો અથવા સેલ્સ ઓફિસર સાથે વાત કરો; અમારી ટીમ પણ તપાસી રહી છે.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'પોર્ટલની રદ કરવાના કારણોની યાદીમાં એવું કોઈ ન હતું જે અમે તમારા વતી પસંદ કરી શકીએ',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'અમે તપાસીને તમને અહીં જણાવીશું. જરૂર હોય તો તમે જાતે પણ પોર્ટલ પર રદ કરી શકો છો.',
  "this order is no longer on the portal's list — it may already be gone":
    'આ ઓર્ડર હવે પોર્ટલની યાદીમાં નથી — તે કદાચ પહેલેથી જતો રહ્યો હોય',
  "We'll check the portal and tell you here.": 'અમે પોર્ટલ તપાસીને તમને અહીં જણાવીશું.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'ચેટમાં "SDMS પાસવર્ડ" લખો અને નવો મૂકો. ત્યાં સુધી તમે જાતે પોર્ટલ પર રદ કરી શકો છો.',
  'This order': 'આ ઓર્ડર',
  ' — as checked at {seen}': ' — {seen} ની સ્થિતિ મુજબ',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} પોર્ટલ પર મૂકાયો નથી{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} પોર્ટલ પર મોકલાયો હતો પણ તેનો જવાબ વાંચી શકાયો નહીં ({what}) — ઓર્ડર યાદી તપાસાઈ રહી છે; ત્યાં સુધી મહેરબાની કરીને તેને ફરીથી ન મૂકો',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} હમણાં પોર્ટલ પર મૂકાઈ રહ્યો છે ({what}) — જવાબ થોડી મિનિટોમાં અહીં આવશે',
  'shipment {ship}': 'શિપમેન્ટ {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} નું ઇનવોઇસ બની ગયું છે (ઇનવોઇસ {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} પોર્ટલ પર બંધ છે{status} — અમે તેને રદ કર્યો નથી ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'પોર્ટલે આ ઓર્ડર સ્વીકાર્યો નહીં ({what}){n2}',
  'If needed, speak to the sales officer.': 'જરૂર હોય તો સેલ્સ ઓફિસર સાથે વાત કરો.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ડિલિવરી આજે છે, પણ બપોરે 3 વાગ્યાની તપાસ સુધી કોઈ ટેન્કર સોંપાયું નથી.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'જરૂર હોય તો ડેપો અથવા સેલ્સ ઓફિસર સાથે વાત કરો. ટેન્કર સોંપાતાં જ અમે તમને અહીં જણાવીશું.',
  'Status on the portal: "{status}"': 'પોર્ટલ પર સ્થિતિ: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'જો તમને હવે તેની જરૂર ન હોય, તો "કેન્સલ" લખો — તમારી "હા" પછી જ તે રદ થાય છે. જો જરૂર હોય, તો સેલ્સ ઓફિસર સાથે વાત કરો.',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} પોર્ટલ પર બંધ થયો હતો — અમે તેને રદ કર્યો નથી.',
  'The tanker told earlier will not come on this order.':
    'અગાઉ જણાવેલું ટેન્કર આ ઓર્ડર પર નહીં આવે.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'જો તમને હજી ફ્યુઅલ જોઈએ, તો નવો ઓર્ડર માંગો, અથવા સેલ્સ ઓફિસર સાથે વાત કરો.',
  'The tanker on {orderLabel} has changed.': '{orderLabel} પરનું ટેન્કર બદલાયું છે.',
  'Tanker number now: {tt}{n2}': 'હવે ટેન્કર નંબર: {tt}{n2}',
  'Shipment: {ship}': 'શિપમેન્ટ: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} પરના ટેન્કરની વધુ વિગતો આવી છે.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'નોંધ: પોર્ટલ પર એ જ દિવસ અને ફ્યુઅલ માટે બે ખુલ્લા ઓર્ડર છે — {orderLabel} અને ઓર્ડર {other}.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'જો તમને બંને જોઈએ, તો કંઈ કરવાનું નથી. જો એક ભૂલથી હોય, તો અમને જણાવો — અમે જાતે ક્યારેય કંઈ રદ કરતા નથી.',
  "the portal's captcha is not getting through": 'પોર્ટલનો કેપ્ચા પાર થતો નથી',
  'the portal has put the login on hold for a while': 'પોર્ટલે લૉગિન થોડી વાર માટે રોકી દીધું છે',
  'someone is working on the portal with the same login':
    'કોઈ બીજું એ જ લૉગિનથી પોર્ટલ પર કામ કરી રહ્યું છે',
  'the portal is not opening just now': 'પોર્ટલ હમણાં ખુલતું નથી',
  'Your fuel order is not placed yet — {en}.': 'તમારો ફ્યુઅલ ઓર્ડર હજી મૂકાયો નથી — {en}.',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'અમે {n1} સુધી પ્રયત્ન કરતા રહીશું અને તમને અહીં જણાવીશું. જો તાત્કાલિક હોય, તો તમે જાતે પોર્ટલ પર મૂકી શકો છો — પછી અમને અહીં જણાવો, જેથી તે બે વાર ન મૂકાય.',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'પંપનો SDMS પાસવર્ડ ચાલતો નથી, એટલે અમે પોર્ટલ પર તમારા ખુલ્લા ઓર્ડર જોઈ શકતા નથી — હમણાં તમને ટેન્કર વિશે જાણ નહીં થાય.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'અમારી બાજુએ આ પંપ માટે ફ્યુઅલ ઓર્ડરની તપાસ થોભાવેલી છે, એટલે હમણાં તમને ટેન્કર વિશે જાણ નહીં થાય.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'ચેટમાં "SDMS પાસવર્ડ" લખો અને નવો મૂકો; તપાસ જાતે ફરી શરૂ થઈ જશે.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ત્યાં સુધી તમે જાતે પોર્ટલ તપાસી શકો છો, અથવા અહીં અમને જણાવો.',
  'The portal did not open just now{n1}.': 'પોર્ટલ હમણાં ખુલ્યું નહીં{n1}.',
  'Checked the portal just now ({istClock}):': 'હમણાં પોર્ટલ તપાસ્યું ({istClock}):',
  'There is no open order.': 'કોઈ ખુલ્લો ઓર્ડર નથી.',
  'Diesel (HSD)': 'ડીઝલ (HSD)',
  'Petrol (MS)': 'પેટ્રોલ (MS)',
  'The photo is not clear': 'ફોટો સ્પષ્ટ નથી',
  'It is the wrong page': 'આ ખોટું પાનું છે',
  "The numbers don't match": 'આંકડા મેળ ખાતા નથી',
  'It is not updated for today': 'આજ માટે અપડેટ થયું નથી',
  'Kavach: please send again': 'Kavach: મહેરબાની કરીને ફરીથી મોકલો',
  'Kavach: a note from MDG': 'Kavach: MDG તરફથી એક નોંધ',
  Opening: 'ઓપનિંગ',
  'DSR book — figures of {label}': 'DSR બુક — {label} ના આંકડા',
  Time: 'સમય',
  'Floor clean': 'ફ્લોર સાફ',
  'Soap / tissue': 'સાબુ / ટિશ્યૂ',
  'Cleaned by': 'સફાઈ કરનાર',
  Signature: 'સહી',
  'Toilet inspection sheet — {shortDate}': 'ટૉઇલેટ નિરીક્ષણ શીટ — {shortDate}',
  Cleaned: 'સાફ કર્યું',
  Sign: 'સહી',
  'Bathroom cleaning sheet — display on the door': 'બાથરૂમ સફાઈ શીટ — દરવાજા પર લગાવો',
  'Outlet phone': 'પેટ્રોલ પંપનો ફોન',
  'Waiting for the DSR of {label}.': '{label} ના DSR ની રાહ જોઈ રહ્યા છીએ.',
  'The DSR of {label} is being made again.': '{label} નો DSR ફરીથી બની રહ્યો છે.',
  'The DSR of {label} is being checked.': '{label} નો DSR તપાસાઈ રહ્યો છે.',
  'The DSR of {label} has no figures yet.': '{label} ના DSR માં હજી કોઈ આંકડા નથી.',
  'Variation is outside the limit for {names} on {label}.':
    '{label} ના રોજ {names} માટે વેરિએશન મર્યાદાની બહાર છે.',
  'All products within the limit on {label}.': '{label} ના રોજ બધા પ્રોડક્ટ મર્યાદામાં છે.',
  'Register page of {label} received.': '{label} નું રજીસ્ટર પેજ મળી ગયું છે.',
  'Waiting for the register page photo of {label}.':
    '{label} ના રજીસ્ટર પેજના ફોટાની રાહ જોઈ રહ્યા છીએ.',
  'Weights & measures certificate': 'વજન અને માપનું પ્રમાણપત્ર',
  'PESO licence': 'PESO લાઇસન્સ',
  'Your {en} expiry date is not filled in yet.': 'તમારા {en} ની એક્સપાયરી તારીખ હજી ભરેલી નથી.',
  'Your {en} expiry date could not be read.': 'તમારા {en} ની એક્સપાયરી તારીખ વાંચી શકાઈ નથી.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'તમારા {en} ની મુદત {expiresOn} ના રોજ પૂરી થઈ ગઈ. તેને રિન્યૂ કરો.',
  'No mock drill has been filed yet.': 'હજી સુધી કોઈ મૉક ડ્રિલ ફાઇલ કરી નથી.',
  'The last mock drill is too old. A new one is due.':
    'છેલ્લી મૉક ડ્રિલ ખૂબ જૂની છે. નવી કરવાની બાકી છે.',
  'Mock drill filed on {istDateKey}.': 'મૉક ડ્રિલ {istDateKey} ના રોજ ફાઇલ કરી.',
  'The safety declaration of {label} is not filed yet.':
    '{label} ની સલામતી ઘોષણા હજી ફાઇલ કરી નથી.',
  'Safety declaration of {label} filed.': '{label} ની સલામતી ઘોષણા ફાઇલ કરી.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} ની સલામતી ઘોષણા ફાઇલ થઈ શકી નથી. MDG તેની તપાસ કરી રહ્યું છે.',
  'MDG is checking this.': 'MDG આની તપાસ કરી રહ્યું છે.',
  'Entries other than fuel and payments': 'ફ્યુઅલ અને પેમેન્ટ સિવાયની એન્ટ્રીઓ',
  'Nothing unusual': 'કંઈ અસામાન્ય નથી',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ફ્યુઅલ, તમારી જમા અને તમારા કાર્ડ વેચાણ {p} સિવાય કંઈ આવ્યું નથી.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'સામાન્ય સિવાય કંઈ નથી — ફક્ત ફ્યુઅલ, તમારી જમા અને તમારા કાર્ડ વેચાણ.',
  'Entries other than fuel and your deposits': 'ફ્યુઅલ અને તમારી જમા સિવાયની એન્ટ્રીઓ',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'તમારા ખાતાની છેલ્લી {n} {n2} જે ફ્યુઅલ નહોતી, તમારી જમા નહોતી અને તમારા કાર્ડ વેચાણ પણ નહોતી.',
  '{n} of {m} · full list in the app': '{m} માંથી {n} · પૂરી યાદી એપમાં',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'તમારા ખાતાની {p} ની જે એન્ટ્રીઓ ફ્યુઅલ નહોતી, તમારી જમા નહોતી અને તમારા કાર્ડ વેચાણ પણ નહોતી — કુલ {all}.',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    'કુલ {all} માંથી સૌથી તાજેતરની {shown} બતાવી છે — નીચેના કુલ બધી {all2} ને આવરી લે છે',
  charged: 'ચાર્જ કર્યા',
  'paid to you': 'તમને ચૂકવ્યા',
  'Charged, of these {n}': 'ચાર્જ કર્યા, આ {n} માંથી',
  'Paid to you, of these {n}': 'તમને ચૂકવ્યા, આ {n} માંથી',
  'This is not your DOD deposit amount': 'આ તમારી DOD જમા રકમ નથી',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'તમારા ખાતામાં {n2}ફ્યુઅલ, જમા અને કાર્ડ વેચાણ સિવાય {n1}. મહેરબાની કરીને રિપોર્ટ પર એક નજર નાખો.',
  'Next tanker': 'આગામી ટેન્કર',
  'Stock at 6 AM, {d}': '{d}, સવારે 6 વાગ્યે સ્ટોક',
  'Tanker {n}': 'ટેન્કર {n}',
  'At the low-stock line': 'ઓછા સ્ટોકની રેખા પર',
  'Runs out': 'ખલાસ થશે',
  days: 'દિવસ',
  'Loads at depot': 'ડેપોમાં લોડ થાય છે',
  Unloads: 'અનલોડ થાય છે',
  about: 'લગભગ',
  'Order on {d}': '{d} ના રોજ ઓર્ડર આપો',
  'Unload on {d}': '{d} ના રોજ અનલોડ',
  'Orders for the next {n} days': 'આગામી {n} દિવસ માટે ઓર્ડર',
  '{n} tanker{n2}': '{n} ટેન્કર{n2}',
  'On the way: about {l} {n2}, billed {d}': 'રસ્તામાં: લગભગ {l} {n2}, {d} ના રોજ બિલ થયું',
  'On the way: {l} {n2}, invoiced {d}': 'રસ્તામાં: {l} {n2}, {d} ના રોજ ઇનવોઇસ થયું',
  'Deposit {r} before ordering': 'ઓર્ડર કરતાં પહેલાં {r} જમા કરો',
  'Credit covers this tanker ({r} available)': 'ક્રેડિટ આ ટેન્કર માટે ચાલશે ({r} ઉપલબ્ધ)',
  'Daily sale = average of recent normal days.': 'દૈનિક વેચાણ = તાજેતરના સામાન્ય દિવસોની સરેરાશ.',
  '{orderEn} — {en} {n3} running out': '{orderEn} — {en} {n3} ખલાસ થવા આવ્યું છે',
  'No order needed today — next order on {shortDate}':
    'આજે ઓર્ડરની જરૂર નથી — આગળનો ઓર્ડર {shortDate} ના રોજ',
  'No order needed in the next {horizonDays} days': 'આવતા {horizonDays} દિવસમાં ઓર્ડરની જરૂર નથી',
  'This code works for {MINUTES} minutes.': 'આ કોડ {MINUTES} મિનિટ સુધી ચાલશે.',
  'Do not share this code with anyone.': 'આ કોડ કોઈની સાથે શેર ન કરો.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'જો તમે કોડ માંગ્યો ન હોય, તો આ ઇ-મેઇલ અવગણો. તમારો પાસવર્ડ જેવો છે તેવો જ રહેશે.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ઠીક છે, મેં નવી ફાઇલ કરી નથી. હવે {n1}: {en}.',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'એ ફરિયાદ ફરીથી ફાઇલ થઈ રહી છે. ઉપરનો સારાંશ જુઓ અને ત્યાં હા કહો.',
  'That question is closed now. Please look at the box above.':
    'એ સવાલ હવે બંધ થઈ ગયો છે. મહેરબાની કરીને ઉપરનું બોક્સ જુઓ.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'તમારી હા બહુ મોડી આવી, એટલે કંઈ ફાઇલ થયું નથી. હજી પણ જોઈએ તો મને ફરીથી કહો.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 મિનિટમાં કોઈ જવાબ ન આવ્યો, એટલે કંઈ ફાઇલ થયું નથી. હજી પણ જોઈએ તો મને ફરીથી કહો.',
  'XP petrol': 'XP પેટ્રોલ',
  'Dispenser {label}': 'ડિસ્પેન્સર {label}',
  'Tank {no}': 'ટાંકી નંબર {no}',
  'Card machine {s}': 'કાર્ડ મશીન {s}',
  'Dispenser {en}': 'ડિસ્પેન્સર {en}',
  Dispenser: 'ડિસ્પેન્સર',
  'Dispenser {duLabel}': 'ડિસ્પેન્સર નંબર {duLabel}',
  Complaint: 'ફરિયાદ',
  'Goes to': 'જેને મોકલાય છે',
  'Which machine': 'કયું મશીન',
  'E-mail to the card machine company': 'કાર્ડ મશીન કંપનીને ઇ-મેઇલ',
  'We sent it on {en}': 'અમે તે {en} ના રોજ મોકલ્યું',
  'Sent by you on {en}': 'તમે {en} ના રોજ મોકલ્યું',
  'Nozzles not working': 'નોઝલ ચાલતી નથી',
  'Product dip': 'પ્રોડક્ટ ડીપ',
  'Sales stopped': 'વેચાણ બંધ થયું',
  Fuels: 'ફ્યુઅલ',
  'Dispensers closed': 'ડિસ્પેન્સર બંધ',
  'Nozzles closed': 'નોઝલ બંધ',
  'You said': 'તમે કહ્યું',
  'If there is a leak or fire risk right now, stop sales first.':
    'જો હમણાં લીકેજ અથવા આગનું જોખમ હોય, તો પહેલાં વેચાણ બંધ કરો.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'આ બરાબર છે? હું તેને દાખલ કરું? "હા" લખો અથવા બટન દબાવો.',
  'Complaint ready: {en}': 'ફરિયાદ તૈયાર છે: {en}',
  'Complaint filed again{n1}.': 'ફરિયાદ ફરીથી દાખલ કરી{n1}.',
  'Complaint filed{n1}.': 'ફરિયાદ દાખલ કરી{n1}.',
  'I will tell you as soon as an engineer is on it.':
    'એન્જિનિયર તેના પર લાગે કે તરત હું તમને જણાવીશ.',
  'Complaint filed{n1}': 'ફરિયાદ દાખલ કરી{n1}',
  'This complaint is already filed{n1}{n2}.': 'આ ફરિયાદ પહેલેથી દાખલ છે{n1}{n2}.',
  'Now: {en}. I am following that one.': 'હવે: {en}. હું તે ફરિયાદને અનુસરી રહ્યો છું.',
  'This complaint is already filed': 'આ ફરિયાદ પહેલેથી દાખલ છે',
  'The complaint could not be filed{n1}': 'ફરિયાદ દાખલ થઈ શકી નહીં{n1}',
  'The complaint could not be filed': 'ફરિયાદ દાખલ થઈ શકી નહીં',
  'Engineer {name}{n2} is on it.': 'એન્જિનિયર {name}{n2} તેના પર કામ કરી રહ્યા છે.',
  'An engineer is on it.': 'એક એન્જિનિયર તેના પર કામ કરી રહ્યા છે.',
  'He is expected within {etaHours} hours.': 'તેઓ {etaHours} કલાકની અંદર આવવાની અપેક્ષા છે.',
  'An engineer is on it': 'એક એન્જિનિયર તેના પર કામ કરી રહ્યા છે',
  'The engineer says "{en}" is fixed.': 'એન્જિનિયર કહે છે કે "{en}" ઠીક થઈ ગયું છે.',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'હવે ચાલે છે? જો હજી ચાલતું ન હોય, તો "ના, હજી ચાલતું નથી" દબાવો અને હું તેને ફરી ખોલીશ.',
  'Is it working now?': 'હવે ચાલે છે?',
  'A reminder: is "{en}" working now?': 'યાદ અપાવવા માટે: "{en}" હવે ચાલે છે?',
  'If there is no answer IndianOil may close it by itself.':
    'જો જવાબ નહીં મળે તો IndianOil તેને જાતે બંધ કરી શકે છે.',
  'Complaint{n1} has not moved': 'ફરિયાદ{n1} આગળ વધી નથી',
  'Complaint closed ({en})': 'ફરિયાદ બંધ થઈ ({en})',
  'Complaint closed': 'ફરિયાદ બંધ થઈ',
  'The complaint has been re-opened.': 'ફરિયાદ ફરીથી ખોલવામાં આવી છે.',
  'The engineer will come again.': 'એન્જિનિયર ફરીથી આવશે.',
  'Complaint re-opened': 'ફરિયાદ ફરીથી ખોલી',
  'The vendor sent the complaint back{n1}': 'વેન્ડરે ફરિયાદ પાછી મોકલી{n1}',
  'Complaint sent back': 'ફરિયાદ પાછી મોકલી',
  'I will keep you posted.': 'હું તમને જાણ કરતો રહીશ.',
  "IndianOil's system closed this complaint.": 'IndianOil ની સિસ્ટમે આ ફરિયાદ બંધ કરી.',
  'Tell me if the problem is still there.': 'સમસ્યા હજી હોય તો મને કહો.',
  'Complaint closed by the system': 'સિસ્ટમે ફરિયાદ બંધ કરી',
  'Done, we are taking it up now.': 'થઈ ગયું, અમે હમણાં તે હાથ ધરી રહ્યા છીએ.',
  'We already know about this one.': 'અમે આ વિશે પહેલેથી જાણીએ છીએ.',
  'That did not go through just now. Please try again in a little while.':
    'હમણાં તે પાર પડ્યું નહીં. મહેરબાની કરીને થોડી વાર પછી ફરી પ્રયત્ન કરો.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'મેં કાર્ડ મશીન કંપનીને રિમાઇન્ડર ઇ-મેલ કર્યો છે. તમને કૉપીમાં રાખ્યા છે.',
  "I do not have the card machine company's address right now.":
    'હમણાં મારી પાસે કાર્ડ મશીન કંપનીનું સરનામું નથી.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'હમણાં હું આ ઇ-મેલ મોકલી શકતો નથી. તમે તે જાતે મોકલી શકો છો.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'નોંધ્યું કે તમે કાર્ડ મશીન કંપનીને યાદ અપાવ્યું. હું તેને ફોલો કરતો રહીશ.',
  'Card machine': 'કાર્ડ મશીન',
  Automation: 'ઓટોમેશન',
  'Other facility': 'અન્ય સુવિધા',
  'Card (swipe) machine, paper roll, card money': 'કાર્ડ (સ્વાઇપ) મશીન, પેપર રોલ, કાર્ડના પૈસા',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ઓટોમેશન, BOS કમ્પ્યુટર, ટાંકી પ્રોબ (ATG), UPS, રાઉટર',
  'Dispenser meter, nozzle, motor, display, hose': 'ડિસ્પેન્સર મીટર, નોઝલ, મોટર, ડિસ્પ્લે, હોઝ',
  'Tank, pipeline, high mast, hoarding, lights': 'ટાંકી, પાઇપલાઇન, હાઇ માસ્ટ, હોર્ડિંગ, લાઇટ',
  'Card machine vendor': 'કાર્ડ મશીન વેન્ડર',
  'Automation vendor': 'ઓટોમેશન વેન્ડર',
  'Dispenser company engineer': 'ડિસ્પેન્સર કંપનીના એન્જિનિયર',
  'Card machine fault': 'કાર્ડ મશીનની ખામી',
  'Paper roll': 'પેપર રોલ',
  'Money, changes or help': 'પૈસા, ફેરફાર અથવા મદદ',
  'Fleet card (XTRAPOWER)': 'ફ્લીટ કાર્ડ (XTRAPOWER)',
  'Card machine not working': 'કાર્ડ મશીન ચાલતું નથી',
  'Card machine charger problem': 'કાર્ડ મશીનના ચાર્જરની સમસ્યા',
  'Card machine screen problem': 'કાર્ડ મશીનની સ્ક્રીનની સમસ્યા',
  'Card machine buttons not working': 'કાર્ડ મશીનના બટન ચાલતા નથી',
  'Card machine broken': 'કાર્ડ મશીન તૂટી ગયું',
  'Card machine not getting network': 'કાર્ડ મશીનને નેટવર્ક મળતું નથી',
  'Cards not being accepted': 'કાર્ડ સ્વીકારાતા નથી',
  'Card machine slip not printing': 'કાર્ડ મશીનની સ્લિપ છપાતી નથી',
  'Card machine software problem': 'કાર્ડ મશીનના સોફ્ટવેરની સમસ્યા',
  'Card machine locked': 'કાર્ડ મશીન લૉક થઈ ગયું',
  'Paper roll stuck or print faint': 'પેપર રોલ અટકી ગયો અથવા પ્રિન્ટ ઝાંખી છે',
  'Card machine charger or accessories lost': 'કાર્ડ મશીનનું ચાર્જર અથવા એક્સેસરીઝ ખોવાઈ ગયા',
  'Card machine broken or stolen': 'કાર્ડ મશીન તૂટી ગયું અથવા ચોરાઈ ગયું',
  'Paper rolls needed': 'પેપર રોલની જરૂર છે',
  'Card settlement problem': 'કાર્ડ સેટલમેન્ટની સમસ્યા',
  'Card money received does not match': 'મળેલા કાર્ડના પૈસા મેળ ખાતા નથી',
  'A card sale is missing from the settlement': 'સેટલમેન્ટમાં એક કાર્ડ વેચાણ ખૂટે છે',
  'Card money not received by the next day': 'કાર્ડના પૈસા બીજા દિવસ સુધી મળ્યા નથી',
  'Change the bank account for card settlement': 'કાર્ડ સેટલમેન્ટ માટે બેંક ખાતું બદલો',
  'Change the registered mobile number': 'નોંધાયેલ મોબાઇલ નંબર બદલો',
  'Change the registered email': 'નોંધાયેલ ઇ-મેલ બદલો',
  'Change of ownership': 'માલિકીમાં ફેરફાર',
  'Training on the card machine': 'કાર્ડ મશીન પર તાલીમ',
  'Help with the card machine': 'કાર્ડ મશીનમાં મદદ',
  'XTRAPOWER card activation problem': 'XTRAPOWER કાર્ડ એક્ટિવેશનની સમસ્યા',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER બેચ સેટલમેન્ટની સમસ્યા',
  'XTRAPOWER transaction problem': 'XTRAPOWER ટ્રાન્ઝેક્શનની સમસ્યા',
  'Other XTRAPOWER problem': 'XTRAPOWER ની અન્ય સમસ્યા',
  'Dispenser stuck in auto mode': 'ડિસ્પેન્સર ઓટો મોડમાં અટકી ગયું',
  'FCC (automation main unit) not working': 'FCC (ઓટોમેશન મુખ્ય યુનિટ) ચાલતું નથી',
  'UPS battery backup problem': 'UPS બેટરી બેકઅપમાં સમસ્યા',
  'Both UPS down': 'બંને UPS બંધ છે',
  'UPS keeps restarting': 'UPS વારંવાર રીસ્ટાર્ટ થાય છે',
  'Price not updating on any dispenser': 'કોઈ પણ ડિસ્પેન્સર પર ભાવ અપડેટ થતો નથી',
  'Price on all dispensers differs from automation': 'બધા ડિસ્પેન્સર પરનો ભાવ ઓટોમેશન કરતાં અલગ છે',
  'Dispenser not giving fuel in auto mode': 'ઓટો મોડમાં ડિસ્પેન્સર ફ્યુઅલ આપતું નથી',
  'Totaliser reading differs from automation': 'ટોટલાઇઝર રીડિંગ ઓટોમેશન કરતાં અલગ છે',
  'Price not updating on a dispenser': 'એક ડિસ્પેન્સર પર ભાવ અપડેટ થતો નથી',
  'Dispenser price differs from automation': 'ડિસ્પેન્સરનો ભાવ ઓટોમેશન કરતાં અલગ છે',
  'Probe not working on any tank': 'કોઈ પણ ટાંકી પર પ્રોબ ચાલતો નથી',
  'Wrong readings on all tanks': 'બધી ટાંકીના રીડિંગ ખોટા છે',
  'Wrong tank reading': 'ટાંકીનું રીડિંગ ખોટું છે',
  'Tank probe not working': 'ટાંકીનો પ્રોબ ચાલતો નથી',
  'ATG works but readings do not reach the BOS computer':
    'ATG ચાલે છે પણ રીડિંગ BOS કમ્પ્યુટર સુધી પહોંચતા નથી',
  'ATG console screen is blank': 'ATG કન્સોલની સ્ક્રીન ખાલી છે',
  'ATG console not working': 'ATG કન્સોલ ચાલતું નથી',
  'Automation software not opening': 'ઓટોમેશન સોફ્ટવેર ખુલતું નથી',
  'BOS computer not working': 'BOS કમ્પ્યુટર ચાલતું નથી',
  'FCC communication failure alarm in BOS': 'BOS માં FCC કમ્યુનિકેશન ફેઇલ્યોરનો એલાર્મ',
  'FCC keeps rebooting': 'FCC વારંવાર રીબૂટ થાય છે',
  'Monitor not working': 'મોનિટર ચાલતું નથી',
  'Cannot mark testing in automation': 'ઓટોમેશનમાં ટેસ્ટિંગ માર્ક કરી શકાતું નથી',
  'Internet dongle not working': 'ઇન્ટરનેટ ડોંગલ ચાલતું નથી',
  'Router not working': 'રાઉટર ચાલતું નથી',
  'Totaliser readings on all dispensers differ from automation':
    'બધા ડિસ્પેન્સરના ટોટલાઇઝર રીડિંગ ઓટોમેશન કરતાં અલગ છે',
  'Dispenser RFID tag reader with display not connecting':
    'ડિસ્પ્લે સાથેનું ડિસ્પેન્સર RFID ટેગ રીડર કનેક્ટ થતું નથી',
  'Tanker delivery recorded wrongly': 'ટેન્કર ડિલિવરી ખોટી નોંધાઈ છે',
  'Invoice not available for the TT receipt entry': 'TT રિસીપ્ટ એન્ટ્રી માટે ઇનવોઇસ ઉપલબ્ધ નથી',
  'Hand-held tag reader not working': 'હેન્ડ-હેલ્ડ ટેગ રીડર ચાલતું નથી',
  'Nozzle tag reader not working': 'નોઝલ ટેગ રીડર ચાલતું નથી',
  'Wrong date or time in BOS/FCC': 'BOS/FCC માં તારીખ કે સમય ખોટો છે',
  'Wrong master data in automation': 'ઓટોમેશનમાં માસ્ટર ડેટા ખોટો છે',
  'Dispenser totaliser mismatch': 'ડિસ્પેન્સર ટોટલાઇઝર મેળ ખાતું નથી',
  'New tank not connected to automation': 'નવી ટાંકી ઓટોમેશન સાથે જોડાયેલી નથી',
  'Payment or loyalty not working from automation data':
    'ઓટોમેશન ડેટા પરથી પેમેન્ટ કે લોયલ્ટી ચાલતું નથી',
  'Keyboard not working': 'કીબોર્ડ ચાલતું નથી',
  'Mouse not working': 'માઉસ ચાલતું નથી',
  "Data not reaching IndianOil's server": 'ડેટા IndianOil ના સર્વર સુધી પહોંચતો નથી',
  'Thermal printer print not visible': 'થર્મલ પ્રિન્ટરની પ્રિન્ટ દેખાતી નથી',
  'Printer display not working': 'પ્રિન્ટરનું ડિસ્પ્લે ચાલતું નથી',
  'Printer keypad not working': 'પ્રિન્ટરનું કીપેડ ચાલતું નથી',
  'Printer paper jammed': 'પ્રિન્ટરમાં કાગળ ફસાઈ ગયો છે',
  'Printer keeps restarting': 'પ્રિન્ટર વારંવાર રીસ્ટાર્ટ થાય છે',
  'Thermal printer not working': 'થર્મલ પ્રિન્ટર ચાલતું નથી',
  'One UPS down': 'એક UPS બંધ છે',
  'All dispensers stuck in auto mode': 'બધા ડિસ્પેન્સર ઓટો મોડમાં અટકી ગયા છે',
  Meter: 'મીટર',
  'Pump and motor': 'પંપ અને મોટર',
  'Reading and display': 'રીડિંગ અને ડિસ્પ્લે',
  'Nozzle, hose, printer': 'નોઝલ, હોઝ, પ્રિન્ટર',
  Vigilance: 'વિજિલન્સ',
  'Excess delivery': 'વધારે ડિલિવરી',
  'Short delivery': 'ઓછી ડિલિવરી',
  'Slow delivery': 'ધીમી ડિલિવરી',
  'Meter variation': 'મીટર વેરિએશન',
  'Leak from the meter dome seal': 'મીટર ડોમ સીલમાંથી લીકેજ',
  'Leak at the meter inlet': 'મીટરના ઇનલેટ પર લીકેજ',
  'Re-calibration needed': 'ફરી કેલિબ્રેશન જોઈએ',
  'Meter O-ring swollen': 'મીટરની O-રિંગ ફૂલી ગઈ છે',
  'Other meter problem': 'મીટરની બીજી સમસ્યા',
  'Pump not drawing fuel': 'પંપ ફ્યુઅલ ખેંચતો નથી',
  'Inlet filter clogged': 'ઇનલેટ ફિલ્ટર ભરાઈ ગયું છે',
  'Pump rotor jammed': 'પંપનું રોટર જામ થઈ ગયું છે',
  'Pump bush worn out': 'પંપની બુશ ઘસાઈ ગઈ છે',
  'Carbon blades worn out': 'કાર્બન બ્લેડ ઘસાઈ ગયા છે',
  'Strange noise from the pump': 'પંપમાંથી વિચિત્ર અવાજ આવે છે',
  'Leak from the filter cover': 'ફિલ્ટર કવરમાંથી લીકેજ',
  'Micro switch problem': 'માઇક્રો સ્વિચની સમસ્યા',
  'Toggle switch problem': 'ટૉગલ સ્વિચની સમસ્યા',
  '2T dosing pump problem': '2T ડોઝિંગ પંપની સમસ્યા',
  'Fuel overflowing through the vent': 'વેન્ટમાંથી ફ્યુઅલ ઊભરાઈ રહ્યું છે',
  'Water entered the motor': 'મોટરમાં પાણી ગયું છે',
  'Motor burnt': 'મોટર બળી ગઈ છે',
  'Motor overheating': 'મોટર વધારે ગરમ થાય છે',
  'Relay failure': 'રિલે ફેઇલ થયું છે',
  'MCB problem or tripping': 'MCB ની સમસ્યા અથવા ટ્રીપ થાય છે',
  'Other pump unit problem': 'પંપ યુનિટની બીજી સમસ્યા',
  'Decimal point jumping on the display': 'ડિસ્પ્લે પર દશાંશ ચિહ્ન કૂદે છે',
  'Register display not working': 'રજીસ્ટર ડિસ્પ્લે ચાલતું નથી',
  'Register card failure': 'રજીસ્ટર કાર્ડ ફેઇલ થયું છે',
  'Totaliser not working': 'ટોટલાઇઝર ચાલતું નથી',
  'Short circuit': 'શોર્ટ સર્કિટ',
  'Motherboard failure': 'મધરબોર્ડ ફેઇલ થયું છે',
  'Other register problem': 'રજીસ્ટરની બીજી સમસ્યા',
  'Nozzle trigger hard to press': 'નોઝલનું ટ્રિગર દબાવવામાં કઠણ છે',
  'Auto nozzle problem': 'ઓટો નોઝલની સમસ્યા',
  'Nozzle or spout leaking': 'નોઝલ કે સ્પાઉટમાંથી લીકેજ',
  'Spout damaged': 'સ્પાઉટ તૂટી ગયું છે',
  'Auto cut-off not working': 'ઓટો કટ-ઓફ ચાલતું નથી',
  'Breakaway coupling problem': 'બ્રેકઅવે કપલિંગની સમસ્યા',
  'Hose pipe damaged': 'હોઝ પાઇપ તૂટી ગઈ છે',
  'Other nozzle or hose problem': 'નોઝલ કે હોઝની બીજી સમસ્યા',
  'Dispenser printer not working': 'ડિસ્પેન્સર પ્રિન્ટર ચાલતું નથી',
  'Print button not working': 'પ્રિન્ટ બટન ચાલતું નથી',
  'Dispenser printer paper jammed': 'ડિસ્પેન્સર પ્રિન્ટરમાં કાગળ ફસાઈ ગયો છે',
  'Print not visible on paper': 'કાગળ પર પ્રિન્ટ દેખાતી નથી',
  'Printout incomplete or wrong': 'પ્રિન્ટઆઉટ અધૂરું કે ખોટું છે',
  'Pump inspection by vigilance or QRC': 'વિજિલન્સ કે QRC દ્વારા પેટ્રોલ પંપનું નિરીક્ષણ',
  'Civil or electrical work for automation': 'ઓટોમેશન માટે સિવિલ કે ઇલેક્ટ્રિકલ કામ',
  'Dispenser electrical or pipeline': 'ડિસ્પેન્સરનું ઇલેક્ટ્રિકલ કે પાઇપલાઇન',
  'High mast': 'હાઈ માસ્ટ',
  Hoarding: 'હોર્ડિંગ',
  'Monolith or unipole': 'મોનોલિથ કે યુનિપોલ',
  Pipeline: 'પાઇપલાઇન',
  'Storage tank': 'સ્ટોરેજ ટાંકી',
  'CNG maintenance work': 'CNG મેન્ટેનન્સનું કામ',
  'Dispenser electrical fault': 'ડિસ્પેન્સરમાં ઇલેક્ટ્રિકલ ખામી',
  'Dispenser pipeline fault': 'ડિસ્પેન્સરની પાઇપલાઇનમાં ખામી',
  'Other dispenser problem': 'ડિસ્પેન્સરની બીજી સમસ્યા',
  'High mast panel damaged': 'હાઈ માસ્ટ પેનલ તૂટી ગઈ છે',
  'Other high mast problem': 'હાઈ માસ્ટની બીજી સમસ્યા',
  'Hoarding structure damaged': 'હોર્ડિંગનું સ્ટ્રક્ચર તૂટી ગયું છે',
  'Hoarding lights faulty': 'હોર્ડિંગની લાઇટોમાં ખામી',
  'Other hoarding problem': 'હોર્ડિંગની બીજી સમસ્યા',
  'Monolith lights not working': 'મોનોલિથની લાઇટો ચાલતી નથી',
  'Monolith vinyl faded': 'મોનોલિથનું વિનાઇલ ઝાંખું પડી ગયું છે',
  'Monolith panels damaged': 'મોનોલિથ પેનલો તૂટી ગઈ છે',
  'Monolith granite pedestal damaged': 'મોનોલિથનો ગ્રેનાઇટ પેડેસ્ટલ તૂટી ગયો છે',
  'Other monolith problem': 'મોનોલિથની બીજી સમસ્યા',
  'Product pipeline leaking': 'પ્રોડક્ટ પાઇપલાઇનમાંથી લીકેજ',
  'Pipeline not drawing fuel': 'પાઇપલાઇન ફ્યુઅલ ખેંચતી નથી',
  'Check valve faulty': 'ચેક વાલ્વમાં ખામી',
  'Other pipeline problem': 'પાઇપલાઇનની બીજી સમસ્યા',
  'Water entering the tank': 'ટાંકીમાં પાણી આવી રહ્યું છે',
  'Camlock coupling missing': 'કેમલૉક કપલિંગ ગુમ છે',
  'Camlock coupling leaking': 'કેમલૉક કપલિંગમાંથી લીકેજ',
  'Earthing or bonding faulty': 'અર્થિંગ કે બોન્ડિંગમાં ખામી',
  'Vent pipe choked': 'વેન્ટ પાઇપ ભરાઈ ગઈ છે',
  'Manhole chambers damaged': 'મેનહોલ ચેમ્બરો તૂટી ગયા છે',
  'Other tank problem': 'ટાંકીની બીજી સમસ્યા',
  'Another fuel': 'બીજું ફ્યુઅલ',
  'Complaint filed': 'ફરિયાદ દાખલ કરી',
  'Engineer assigned': 'એન્જિનિયરને સોંપ્યું',
  'Engineer says fixed': 'એન્જિનિયર કહે છે કે સુધારી દીધું છે',
  'I am asking a few things': 'હું થોડી વાતો પૂછી રહ્યો છું',
  'Waiting for your yes': 'તમારી હા ની રાહ જોઈ રહ્યા છીએ',
  'Filing the complaint': 'ફરિયાદ દાખલ કરી રહ્યા છીએ',
  'Filed, waiting for an engineer': 'દાખલ કરી દીધી, એન્જિનિયરની રાહ છે',
  'IndianOil approved it, waiting for an engineer': 'IndianOil એ મંજૂર કરી, એન્જિનિયરની રાહ છે',
  'Engineer says it is fixed': 'એન્જિનિયર કહે છે કે સુધારી દીધું છે',
  'Sending your answer': 'તમારો જવાબ મોકલી રહ્યા છીએ',
  'Re-opened, the engineer will come again': 'ફરી ખોલી, એન્જિનિયર ફરીથી આવશે',
  'Sent back by the vendor, our team is looking': 'વેન્ડરે પાછી મોકલી, અમારી ટીમ તપાસ કરી રહી છે',
  'Closed by the system': 'સિસ્ટમે બંધ કરી',
  'You left it': 'તમે તેને છોડી દીધી',
  'Your yes ran out, not filed': 'તમારી હા ની મુદત પૂરી થઈ ગઈ, દાખલ કરી નથી',
  'Could not be filed, our team is looking': 'દાખલ કરી શકાઈ નથી, અમારી ટીમ તપાસ કરી રહી છે',
  'Checking whether it was filed': 'દાખલ થઈ કે નહીં તે તપાસી રહ્યા છીએ',
  'Already filed': 'પહેલેથી દાખલ કરેલી છે',
  'Checking where it stands': 'અત્યારે શું સ્થિતિ છે તે તપાસી રહ્યા છીએ',
  'Dispensers and automation': 'ડિસ્પેન્સર અને ઓટોમેશન',
  'Tanks, probes and ATG': 'ટાંકી, પ્રોબ અને ATG',
  'Computer, UPS, internet, printer': 'કમ્પ્યુટર, UPS, ઇન્ટરનેટ, પ્રિન્ટર',
  'Wrong data or readings': 'ખોટો ડેટા કે રીડિંગ',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ટેસ્ટ રન: ફોર્મ ભર્યું અને તપાસ્યું, બધું સાચું છે, પણ હજી IndianOil ને મોકલ્યું નથી',
  'What is the problem with?': 'સમસ્યા શેમાં છે?',
  'Which card machine?': 'કયું કાર્ડ મશીન?',
  'Which dispenser?': 'કયું ડિસ્પેન્સર?',
  'Which tank?': 'કઈ ટાંકી?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ટાંકીમાં પ્રોડક્ટ ડિપ કેટલી છે? ડિપ રોડથી માપીને મને જણાવો (mm માં).',
  'And the water dip? (in mm, 0 if there is no water)':
    'અને પાણીનું ડિપ? (mm માં, પાણી ન હોય તો 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'તે ડિસ્પેન્સરમાં કુલ કેટલી નોઝલ છે? (નંબર લખો)',
  'How many nozzles are not working?': 'કેટલી નોઝલ ચાલતી નથી?',
  'Has this stopped sales?': 'શું આનાથી વેચાણ અટકી ગયું છે?',
  'Which fuel is not being sold? (pick one or more)':
    'કયું ફ્યુઅલ વેચાતું નથી? (એક કે વધુ પસંદ કરો)',
  'How many dispensers are closed?': 'કેટલા ડિસ્પેન્સર બંધ છે?',
  'Send it for me': 'મારા માટે મોકલી દો',
  'Your e-mail is copied in': 'તમારો ઇ-મેઇલ કોપીમાં છે',
  "I'll send it myself": 'હું જાતે મોકલીશ',
  'I write the mail, you just send it': 'મેઇલ હું લખું, તમે ફક્ત મોકલો',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'અમારો ઇ-મેઇલ કદાચ ગયો હોય: મેઇલ સર્વરે જવાબ આપ્યો નહીં. તમે કોપીમાં છો, એટલે પહેલા તમારું ઇનબૉક્સ તપાસો. ત્યાં ન હોય તો જાતે મોકલો; હું તમારા માટે લખી આપીશ.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'અમે હમણાં ઇ-મેઇલ મોકલી શક્યા નહીં. તમે જાતે મોકલી શકો છો; હું તમારા માટે લખી આપીશ.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil કહે છે કે આ અંગે પહેલા કાર્ડ મશીન કંપનીને ઇ-મેઇલ જવો જોઈએ. તે કેવી રીતે મોકલવો?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'પૂરો ઇ-મેઇલ નીચે છે. તમે મોકલી દો પછી મને કહો: મોકલ્યો?',
  'Yes, sent today': 'હા, આજે મોકલ્યો',
  'Yes, on another day': 'હા, બીજા દિવસે મોકલ્યો',
  'Which day did you send it?': 'કયા દિવસે મોકલ્યો?',
  Yesterday: 'ગઈકાલે',
  'How many nozzles are closed in all?': 'કુલ કેટલી નોઝલ બંધ છે?',
  'What should change?': 'શું બદલવું જોઈએ?',
  'Add something': 'કંઈક ઉમેરો',
  'What should I add? Write it here.': 'મારે શું ઉમેરવું? અહીં લખો.',
  'What is still wrong?': 'હજી શું ખોટું છે?',
  'Same problem again': 'ફરી એ જ સમસ્યા',
  'Better, but not fully fixed': 'સારું છે, પણ પૂરેપૂરું સુધર્યું નથી',
  'No engineer came': 'કોઈ એન્જિનિયર આવ્યો નથી',
  'File a new one anyway': 'તો પણ નવી દાખલ કરો',
  'Leave it': 'રહેવા દો',
  'Yes, reopen it': 'હા, ફરી ખોલો',
  'I will file the same complaint again, with the same details':
    'હું એ જ ફરિયાદ એ જ વિગતો સાથે ફરી દાખલ કરીશ',
  'IndianOil will be told it is not fixed': 'IndianOil ને જણાવવામાં આવશે કે તે સુધારી નથી',
  'No, leave it': 'ના, રહેવા દો',
  'Remind the card-machine company': 'કાર્ડ મશીન કંપનીને યાદ અપાવો',
  'Tell us': 'અમને જણાવો',
  "I'll wait": 'હું રાહ જોઈશ',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'અમારો રિમાઇન્ડર ઇ-મેઇલ કદાચ ગયો હોય: મેઇલ સર્વરે જવાબ આપ્યો નહીં. તમે કોપીમાં છો, એટલે પહેલા તમારું ઇનબૉક્સ તપાસો. ત્યાં ન હોય તો જાતે મોકલો; હું તમારા માટે લખી આપીશ.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'અમે હમણાં રિમાઇન્ડર ઇ-મેઇલ મોકલી શક્યા નહીં. તમે જાતે મોકલી શકો છો; હું તમારા માટે લખી આપીશ.',
  'How should the reminder e-mail to the card machine company be sent?':
    'કાર્ડ મશીન કંપનીને રિમાઇન્ડર ઇ-મેઇલ કેવી રીતે મોકલવો?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'રિમાઇન્ડર ઇ-મેઇલ નીચે છે. તમે મોકલી દો પછી મને કહો: મોકલ્યો?',
  'Yes, I sent it': 'હા, મેં મોકલ્યો',
  'Checking your machines…': 'તમારા મશીનો તપાસી રહ્યા છીએ…',
  'What is wrong?': 'શું ખોટું છે?',
  'Something else': 'બીજું કંઈક',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'એન્જિનિયર કહે છે કે {n1} ({en}){n3} સુધારી દીધું છે, અને તમે હજી પુષ્ટિ કરી નથી. શું તે હજી ચાલતું નથી?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'ફરિયાદ{num} ({en}) {days} દિવસથી આગળ વધી નથી. IndianOil પર તે હજી પણ આ દેખાય છે: {en2}.',
  'Attach a photo of a cancelled cheque': 'રદ કરેલા ચેકનો ફોટો જોડો',
  'Attach a screenshot or photo of the missing transaction':
    'ગુમ થયેલા ટ્રાન્ઝેક્શનનો સ્ક્રીનશૉટ અથવા ફોટો જોડો',
  ' {eta} hours promised.': ' {eta} કલાકનું વચન આપ્યું છે.',
  'Engineer {name} is on it.{en}': 'એન્જિનિયર {name} તેના પર કામ કરી રહ્યા છે.{en}',
  'Already filed, number {number}': 'પહેલેથી ફાઇલ કર્યું છે, નંબર {number}',
  'Not fixed, so it was filed again': 'ઠીક થયું નથી, તેથી ફરીથી ફાઇલ કર્યું',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'મોક ડ્રિલ રિપોર્ટ માટે નીચે પસંદ કરો કે તમે કઈ ઇમરજન્સીની પ્રેક્ટિસ કરી અને 2 ફોટો મોકલો. બાકીનું અમે ભરી દઈશું.',
  'Please send the mock drill report': 'મહેરબાની કરીને મોક ડ્રિલ રિપોર્ટ મોકલો',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'મોક ડ્રિલ રિપોર્ટ માટે 2 ફોટો મોકલો અને બાકીનું અમે ભરી દઈશું',
  'Please send the mock drill photos again. {reason}':
    'મહેરબાની કરીને મોક ડ્રિલના ફોટો ફરીથી મોકલો. {reason}',
  'Please send the mock drill photos again': 'મહેરબાની કરીને મોક ડ્રિલના ફોટો ફરીથી મોકલો',
  'The mock drill photos need to be sent again, please open the chat':
    'મોક ડ્રિલના ફોટો ફરીથી મોકલવા પડશે, મહેરબાની કરીને ચેટ ખોલો',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'અમને તમારો મોક ડ્રિલ રિપોર્ટ મળી ગયો છે. અમે ફોટો તપાસી રહ્યા છીએ, અને પછી તેને IndianOil પોર્ટલ પર ફાઇલ કરીશું.',
  'We have your mock drill report': 'અમને તમારો મોક ડ્રિલ રિપોર્ટ મળી ગયો છે',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'અમે મોક ડ્રિલ રિપોર્ટ IndianOil પોર્ટલ પર ફાઇલ કરી દીધો છે. હવે અમે ફિલ્ડ ઑફિસરની મંજૂરીની રાહ જોઈ રહ્યા છીએ.',
  'We filed the mock drill report': 'અમે મોક ડ્રિલ રિપોર્ટ ફાઇલ કર્યો',
  'We filed your mock drill report on the IndianOil portal':
    'અમે તમારો મોક ડ્રિલ રિપોર્ટ IndianOil પોર્ટલ પર ફાઇલ કર્યો',
  'We have sent your bill again. Please check {places}.':
    'અમે તમારું બિલ ફરીથી મોકલ્યું છે. મહેરબાની કરીને {places} તપાસો.',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'તમારા Dealer Kavach ના બિલની ચુકવણીની તારીખ {en} હતી.{en2}',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'સારા સમાચાર: Kavach Shuruaat ની ફી હટાવી દેવામાં આવી છે, અને તમે અમારી સેવાઓનો ઉપયોગ કરી શકો છો. આ મર્યાદિત સમય માટેનું ખાસ સેલ છે, એટલે તમારા સવાલો અહીં મરજી મુજબ પૂછો. કંઈ ચૂકવવાનું નથી.',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'પેમેન્ટ મળી ગયું, આભાર. તમારો Kavach Shuruaat પ્લાન {day} સુધી ચાલુ છે. હવે તમારો પહેલો પ્રશ્ન પૂછો.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' જો તે તમને મળ્યું ન હોય, તો તમે એપમાંથી ફરીથી માંગી શકો છો.',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'નીચેના બૉક્સમાં નવો {en} પાસવર્ડ લખો — તે ચેટમાં ક્યારેય બતાવાતો નથી.',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} તમારું {en2} લૉગિન (IndianOil નું બિઝનેસ લૉગિન) પણ ભરો — એક કામ માટે અમને તેની જરૂર છે.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'અમને તમારા પેટ્રોલ પંપના એક કામ માટે તમારું {en} લૉગિન (IndianOil નું બિઝનેસ લૉગિન) જોઈએ. નીચેના બૉક્સમાં ભરો — તે ચેટમાં ક્યારેય બતાવાતું નથી. પાસવર્ડ યાદ નથી? "પાસવર્ડ ભૂલી ગયા?" દબાવો — રજીસ્ટર્ડ મોબાઇલ પર OTP આવશે.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'તમારો જૂનો {en} પાસવર્ડ હવે ચાલતો નથી — કદાચ બદલાઈ ગયો હશે. નવો નીચેના બૉક્સમાં લખો.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'તમારી સર્વિસ ચલાવવા માટે અમને તમારું {en} લૉગિન જોઈએ. નીચેના બૉક્સમાં ભરો — તે ચેટમાં ક્યારેય બતાવાતું નથી.',
  'Please add your {slash} login': 'મહેરબાની કરીને તમારું {slash} લૉગિન ઉમેરો',
  'We need your {slash} login': 'અમને તમારું {slash} લૉગિન જોઈએ',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'તમારું {name} લૉગિન મળી ગયું, આભાર. અમે જે કામ માટે માંગ્યું હતું તેના માટે તેનો ઉપયોગ કરીશું.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'તમારું {name} લૉગિન મળી ગયું, આભાર. અમે તમારી સર્વિસનું કામ કરવા માટે તેનો ઉપયોગ કરીશું.',
  'We got your {name} login': 'અમને તમારું {name} લૉગિન મળી ગયું',
  'We entered your {name} login for you.': 'અમે તમારા માટે તમારું {name} લૉગિન નાખ્યું.',
  'We entered your {name} login': 'અમે તમારું {name} લૉગિન નાખ્યું',
  'We tried your {name} login and it works.': 'અમે તમારું {name} લૉગિન અજમાવ્યું અને તે ચાલે છે.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'તમારું {name} લૉગિન ચાલ્યું નહીં. મહેરબાની કરીને આઈડી અને પાસવર્ડ તપાસો અને ફરીથી નાખો.',
  'Your {name} login works': 'તમારું {name} લૉગિન ચાલે છે',
  'Your {name} login did not work': 'તમારું {name} લૉગિન ચાલ્યું નહીં',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil એ તમારા રજીસ્ટર્ડ મોબાઇલ અથવા ઇમેઇલ પર નવો {name} પાસવર્ડ મોકલ્યો છે. તે આવે ત્યારે લૉગિન બૉક્સમાં નાખો.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'અમે IndianOil પાસે નવો {name} પાસવર્ડ માંગ્યો છે. જો તે તમારા રજીસ્ટર્ડ મોબાઇલ અથવા ઇમેઇલ પર આવે, તો લૉગિન બૉક્સમાં નાખો.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil એ તે {name} યુઝર આઈડી ઓળખ્યું નથી. લૉગિન બૉક્સમાં આઈડી (તમારો વેન્ડર SAP કોડ) તપાસો અને ફરી પ્રયત્ન કરો.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'અમે હમણાં તમારો {name} પાસવર્ડ રીસેટ કરી શક્યા નથી. મહેરબાની કરીને થોડી વાર પછી લૉગિન બૉક્સમાંથી ફરી પ્રયત્ન કરો.',
  'A new {name} password was sent': 'નવો {name} પાસવર્ડ મોકલ્યો',
  'We asked IndianOil for a new {name} password': 'અમે IndianOil પાસે નવો {name} પાસવર્ડ માંગ્યો',
  '{name} password was not reset': '{name} પાસવર્ડ રીસેટ થયો નથી',
  'Can your outlet lift fuel': 'તમારો પંપ ફ્યુઅલ ઉપાડી શકે છે કે કેમ',
  '1 item': '1 બાબત',
  '{n} items': '{n} બાબતો',
  'Fuel lifting is stopped': 'ફ્યુઅલ ઉપાડવાનું બંધ છે',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'તમારો પંપ હાલ IndianOil પાસેથી ફ્યુઅલ ઉપાડી શકતો નથી. નીચેનું કામ પૂરું ન થાય ત્યાં સુધી રોક રહેશે.',
  '{n1} pending': '{n1} બાકી',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'આમાંથી કોઈ પણ એક તમારા પંપને ફ્યુઅલ ખરીદતા રોકી શકે છે. સપ્લાય આજે ચાલુ છે — ચાલુ છે ત્યારે જ તેને ક્લિયર કરો.',
  'Nothing pending': 'કંઈ બાકી નથી',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'હાલ તમારા સપ્લાયને કંઈ રોકી રહ્યું નથી, અને તમારો પંપ ફ્યુઅલ ઉપાડી શકે છે.',
  'Status unclear': 'સ્થિતિ સ્પષ્ટ નથી',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'પોર્ટલે એવા શબ્દોમાં જવાબ આપ્યો જે અમે વાંચી શક્યા નહીં. મહેરબાની કરીને પોર્ટલ જાતે તપાસો.',
  Unknown: 'અજાણ્યું',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'આમાંથી કોઈ પણ એક શરત પૂરી ન થઈ હોય તો પણ IndianOil તમારા પેટ્રોલ પંપને ફ્યુઅલ ખરીદતા અટકાવી શકે છે.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} શરત(ો) પોર્ટલ પરથી વાંચી શકાઈ નથી — મહેરબાની કરીને તે સીધી તપાસો.',
  'Already clear': 'પહેલેથી ક્લિયર',
  'Read from the Indian Oil portal': 'IndianOil પોર્ટલ પરથી વાંચ્યું',
  'Supply status not stated on the portal': 'પોર્ટલ પર સપ્લાય સ્થિતિ જણાવી નથી',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'તમારો પેટ્રોલ પંપ હમણાં ફ્યુઅલ ઉપાડી શકતો નથી. સપ્લાય રિપોર્ટ બતાવે છે કે કામ હજી બાકી છે. મહેરબાની કરીને તે પૂરું કરો જેથી ફરીથી ફ્યુઅલ ઉપાડી શકાય.',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'તમારા સપ્લાયમાં {n1} {n2} હજી ક્લિયર નથી, અને તેમાંથી કોઈ પણ એક તમારું ફ્યુઅલ અટકાવી શકે છે. મહેરબાની કરીને સપ્લાય રિપોર્ટ જુઓ.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'તમારો સપ્લાય રિપોર્ટ તૈયાર છે. હમણાં તમારા સપ્લાયને કશું રોકી રહ્યું નથી.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'અમને પોર્ટલ પાસેથી સ્પષ્ટ જવાબ મળ્યો નથી. મહેરબાની કરીને સપ્લાય રિપોર્ટ જુઓ અને પોર્ટલ પર જાતે પણ તપાસો.',
  'Stopped: {byName} saved the new password in the box instead.':
    'બંધ કર્યું: {byName} એ તેના બદલે નવો પાસવર્ડ બૉક્સમાં સાચવી દીધો.',
  'IRAS reading': 'IRAS રીડિંગ',
  Outlet: 'પેટ્રોલ પંપ',
  'Tank {n}': 'ટાંકી {n}',
  "This tank's gauge is not sending readings to IRAS": 'આ ટાંકીનું ગેજ IRAS ને રીડિંગ મોકલતું નથી',
  '{f} total ({n} tanks)': 'કુલ {f} ({n} ટાંકી)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ટાંકી{n2} રીડિંગ આપ્યા વિના રહી અને {n3} ગણવામાં આવી નથી',
  'Read at {t}': '{t} એ વાંચ્યું',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'મહેરબાની કરીને નોંધ લો: IRAS નું છેલ્લું રીડિંગ {w} નું છે. ત્યારથી પંપના ઓટોમેશનમાંથી નવું રીડિંગ આવ્યું નથી, તેથી હાલનો સ્ટોક કદાચ અલગ હોઈ શકે છે.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'સ્ટોક = ટાંકીમાંનું ફ્યુઅલ, તેની નીચેના પાણી વગર. IRAS દર 30 મિનિટે ટાંકીઓ વાંચે છે.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS પોર્ટલ પરથી · તમારી વિનંતી પર MDG એ મેળવ્યું',
  'Tanker paper expired': 'ટેન્કરનો કાગળ એક્સપાયર થઈ ગયો',
  'Tanker papers running out': 'ટેન્કરના કાગળો પૂરા થવા આવ્યા છે',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'મહેરબાની કરીને જલ્દી રિન્યૂ કરાવો. નવી તારીખ IndianOil Partners પર આવી જાય પછી અમને તે બીજા દિવસે દેખાય છે.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'સમયસર રિન્યૂ કરાવો. નવી તારીખ IndianOil Partners પર આવી જાય પછી અમને તે બીજા દિવસે દેખાય છે.',
  'Your {names} login is not working': 'તમારું {names} લૉગિન ચાલતું નથી',
  'Enter your {names} login': 'તમારું {names} લૉગિન નાખો',
  'Tanker receipt acknowledged': 'ટેન્કરની રસીદ સ્વીકારી',
  'On the IndianOil portal, on your behalf': 'IndianOil પોર્ટલ પર, તમારા વતી',
  'Vehicle condition entered': 'વાહનની સ્થિતિ નોંધી',
  Acknowledged: 'સ્વીકાર્યું',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'મહેરબાની કરીને ધ્યાન આપો: પોર્ટલ પર ઘટ દેખાય છે. તેના વિશે તમારા IndianOil સેલ્સ ઓફિસર સાથે વાત કરો.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG ટીમે આ સ્વીકૃતિ તમારા વતી નોંધી છે.',
  'As confirmed by the IndianOil portal': 'IndianOil પોર્ટલ દ્વારા પુષ્ટિ થયા મુજબ',
  'See the shortage details on the portal': 'પોર્ટલ પર ઘટની વિગતો જુઓ',
  'Short: {l} L': 'ઘટ: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: કુલ ઘટ {t} L · ક્લેમ ઘટ {c} L',
  '• Invoice {named}: acknowledged': '• ઇનવોઇસ {named}: સ્વીકૃત',
  'Write this density in your register.': 'આ ઘનતા તમારા રજીસ્ટરમાં લખો.',
  'We have the density for tanker {truck}.': 'અમારી પાસે ટેન્કર {truck} માટે ઘનતા છે.',
  'We have the density for the new tanker.': 'અમારી પાસે નવા ટેન્કર માટે ઘનતા છે.',
  'Daily check for water in the tanks': 'ટાંકીઓમાં પાણી માટે રોજની તપાસ',
  '{r} of {t} windows recorded': '{t} માંથી {r} સમય-ગાળા નોંધાયા',
  'FOR THE DAY': 'દિવસ માટે',
  'Nothing missed so far': 'અત્યાર સુધી કંઈ ચૂક્યું નથી',
  'Nothing missed': 'કંઈ ચૂક્યું નથી',
  'Not stated': 'જણાવ્યું નથી',
  'Round the clock': 'આખા દિવસ-રાત',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} નોંધાયા વગર બંધ થઈ ગયા: {labels}. સમય-ગાળો ચાલુ હોય ત્યારે જ ભરી શકાય છે, તેથી આ પાછા મેળવી શકાતા નથી.',
  'Every window that has closed was recorded.': 'બંધ થયેલા દરેક સમય-ગાળાની નોંધ થઈ છે.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'આ દિવસ હજી ચાલુ છે — {enWindows} હજી બંધ થવાના બાકી છે, તેથી ઉપરનો આંકડો અંતિમ નથી.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'છેલ્લો પ્રયાસ પૂરો થયો નહીં ({reason}), તેથી નીચેનું કોષ્ટક છેલ્લી સફળ વાંચણીના સમયનું છે.',
  STATUS: 'સ્થિતિ',
  Recorded: 'નોંધાયું',
  'Still open': 'હજી ખુલ્લું',
  'None found': 'કંઈ મળ્યું નથી',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} નો વોટર ચેક રિપોર્ટ તૈયાર છે. {totalSlots} માંથી {recordedSlots} વિન્ડો નોંધાઈ અને બાકીની ચૂકી ગયા. કઈ તે જોવા માટે મહેરબાની કરીને રિપોર્ટ ખોલો.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} નો વોટર ચેક રિપોર્ટ તૈયાર છે. {totalSlots} માંથી {recordedSlots} વિન્ડો અત્યાર સુધી નોંધાઈ છે.',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'હવેથી {n1} કલાક પછી ({START_IN_MINUTES} મિનિટમાં શરૂ થાય છે)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'આધાર નંબરમાં 12 આંકડા હોય છે. મહેરબાની કરીને આખો નંબર ફરીથી લખો.',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 આંકડાનો મોબાઇલ નંબર લખો, જેમ કે 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'જન્મ તારીખ 15/08/1990 જેવી લખો, અથવા ઉપરથી પસંદ કરો.',
  'Type the full e-mail, e.g. name@gmail.com.': 'પૂરું ઇ-મેઇલ સરનામું લખો, જેમ કે name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'કામ દરમિયાન હાજર વ્યક્તિની ઉંમર 18 કે તેથી વધુ હોવી જોઈએ. મહેરબાની કરીને સાચી જન્મ તારીખ લખો.',
  'That photo did not work ({n1}). Please send it again.':
    'એ ફોટો ચાલ્યો નહીં ({n1}). મહેરબાની કરીને તેને ફરીથી મોકલો.',
  'Work permit': 'વર્ક પરમિટ',
  'Check the permit details': 'પરમિટની વિગતો તપાસો',
  'Permit {number} issued': 'પરમિટ {number} જારી થઈ',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'એન્જિનિયરની કંપનીનો વેન્ડર કોડ મોકલો (10 અંકનો નંબર — તે એન્જિનિયર પાસે હોય છે).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS પર તે કોડવાળી કોઈ કંપની નથી. એન્જિનિયરને ફરીથી પૂછો અને મોકલો.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'એન્જિનિયર શું કામ કરશે? તમારા પોતાના શબ્દોમાં — જેમ કે "ડિસ્પેન્સર 2 રિપેર કરવું".',
  'Which of these is the work?': 'આમાંથી કયું કામ છે?',
  'Which complaint is this work for?': 'આ કામ કઈ ફરિયાદ માટે છે?',
  'Which engineer has come?': 'કયા એન્જિનિયર આવ્યા છે?',
  'Who from the pump will be present during the work?':
    'કામ દરમિયાન પેટ્રોલ પંપ તરફથી કોણ હાજર રહેશે?',
  'Is there a work order number? Type it, or tap "None".':
    'વર્ક ઓર્ડર નંબર છે? તે લખો, અથવા "કોઈ નહીં" દબાવો.',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'અમે એન્જિનિયરનો ઓથોરાઇઝેશન પત્ર બનાવીને સબમિટ કરીએ છીએ — તમારે કંઈ સહી કરવાની નથી. તે કયા લેટરહેડ પર હોવો જોઈએ? (તમે એક જ વાર પસંદ કરો છો)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'તમારા લેટરહેડની એક કોરી શીટનો સીધો, સ્પષ્ટ ફોટો મોકલો (આખું પાનું).',
  'Type the full name of the person who will be present.': 'હાજર રહેનાર વ્યક્તિનું પૂરું નામ લખો.',
  'Their mobile number?': 'તેમનો મોબાઇલ નંબર?',
  'Their date of birth?': 'તેમની જન્મતારીખ?',
  'Male or female?': 'પુરુષ કે સ્ત્રી?',
  'Their e-mail?': 'તેમનો ઇમેઇલ?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'તેમનો આધાર નંબર (12 અંક). તે ફક્ત SDMS પર તેમને ઉમેરવા માટે વપરાય છે.',
  "Is the engineer's work finished?": 'એન્જિનિયરનું કામ પૂરું થઈ ગયું છે?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'તમારા લેટરહેડનો ફોટો એક વાર મોકલો અને દરેક પત્ર તેના પર બનશે.',
  "{name}'s SDMS validity ended on {till}.": '{name} ની SDMS માન્યતા {till} ના રોજ પૂરી થઈ.',
  'Show more names': 'વધુ નામ બતાવો',
  "Something else — I'll type it": 'બીજું કંઈક — હું લખીશ',
  'Not for a complaint': 'ફરિયાદ માટે નથી',
  '{name} — extend by 1 year': '{name} — 1 વર્ષ વધારો',
  'Someone else will be there': 'બીજું કોઈ હાજર રહેશે',
  Male: 'પુરુષ',
  Female: 'સ્ત્રી',
  "MDG's letterhead (with the pump's name and code)": 'MDG નું લેટરહેડ (પંપના નામ અને કોડ સાથે)',
  "I'll send a photo of a blank letterhead sheet": 'હું કોરા લેટરહેડ શીટનો ફોટો મોકલીશ',
  'Yes, work is done': 'હા, કામ પૂરું થયું',
  'Needs more time': 'વધુ સમય જોઈએ',
  Company: 'કંપની',
  Engineer: 'એન્જિનિયર',
  Work: 'કામ',
  'From the pump': 'પંપ તરફથી',
  'Work order': 'વર્ક ઓર્ડર',
  'A few things are needed for the permit.': 'પરમિટ માટે થોડી વિગતો જોઈએ છે.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS પર કંપની અને તેના એન્જિનિયરો શોધી રહ્યા છીએ — એક-બે મિનિટ.',
  'If all is right, tap "Issue permit".': 'જો બધું બરાબર હોય, તો "પરમિટ આપો" દબાવો.',
  'Issuing the permit on SDMS…': 'SDMS પર પરમિટ આપી રહ્યા છીએ…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'પરમિટ {n} આપી દીધી છે — {till} સુધી માન્ય. PDF નીચે છે; તે એન્જિનિયરને બતાવો.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'આ એક ટેસ્ટ હતો: ફોર્મ ભરાયું અને તપાસાયું, પણ SDMS પર સબમિટ થયું નથી.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'પરમિટ આપી શકાઈ નથી. અમે તેની તપાસ કરી રહ્યા છીએ અને તમને જણાવીશું.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'પરમિટ મોકલાઈ હતી પણ SDMS નો જવાબ ખોવાઈ ગયો. ટીમ તપાસ કરશે — તે બે વાર મોકલાશે નહીં.',
  'Closing the permit on SDMS…': 'SDMS પર પરમિટ બંધ કરી રહ્યા છીએ…',
  'Permit {n} is closed.': 'પરમિટ {n} બંધ થઈ ગઈ છે.',
  'Okay, no permit was issued.': 'ઠીક છે, કોઈ પરમિટ આપવામાં આવી નથી.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'તમારી હા પછી 30 મિનિટમાં પરમિટ આપી શકાઈ નહીં. જો તમને હજી જોઈએ તો ફરી માંગો.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'પરમિટ {n} નો સમય પૂરો થઈ ગયો છે. કામ પૂરું થાય ત્યારે અમને કહો, અમે તેને બંધ કરી દઈશું.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'પરમિટ SDMS પર બંધ થઈ શકી નહીં. અમે તેની તપાસ કરી રહ્યા છીએ — તમે "હા, કામ પૂરું થયું" ફરી દબાવી શકો છો.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS એ કંપનીની વિગતો આપી નહીં. અમે તેની તપાસ કરી રહ્યા છીએ — જો તાત્કાલિક હોય તો પરમિટ તમે જાતે SDMS પર આપો.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'આ કંપનીનો કોઈ એન્જિનિયર હાલ SDMS પર માન્ય નથી. કંપનીએ SDMS પર પોતાનો એન્જિનિયર ઉમેરવો પડશે — અમને પણ જણાવવામાં આવ્યું છે.',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'અહીં તમારી દરેક સર્વિસ માટે એક ટૂંકો વીડિયો છે, અને આ ચેટમાં પૂછવા માટે વાપરી શકાય તેવાં વાક્યો. એક જુઓ અને ✓ મેળવો.',
  'Your videos': 'તમારા વીડિયો',
  point: 'પોઇન્ટ',
  diesel: 'ડીઝલ',
  petrol: 'પેટ્રોલ',
  "Filed by MDG's team on IndianOil's portal for you.":
    'IndianOil ના પોર્ટલ પર MDG ટીમે તમારા માટે ફાઇલ કર્યું.',
  'Photo is not shown here': 'ફોટો અહીં બતાવ્યો નથી',
  'Photo did not open': 'ફોટો ખુલ્યો નહીં',
  'Open full screen': 'પૂરી સ્ક્રીન પર ખોલો',
  Copy: 'કૉપી',
  Copied: 'કૉપી થયું',
  'Press and hold to copy': 'કૉપી કરવા દબાવી રાખો',
  New: 'નવું',
  Notice: 'સૂચના',
  Important: 'મહત્વનું',
  'From MDG': 'MDG તરફથી',
  'This one is important. Please read it all.': 'આ મહત્વનું છે. મહેરબાની કરીને આખું વાંચો.',
  'opens in the browser': 'બ્રાઉઝરમાં ખુલે છે',
  'Watch the video': 'વિડિયો જુઓ',
  'Play the video: {title}': 'વિડિયો ચલાવો: {title}',
  'For outlets with {name}': '{name} નામના પેટ્રોલ પંપ માટે',
  'Sent {when}': 'મોકલ્યું {when}',
  'MDG has something important. Please read it.':
    'MDG પાસે કંઈક મહત્વનું છે. મહેરબાની કરીને વાંચો.',
  'A letter from MDG': 'MDG તરફથી પત્ર',
  'Not in this claim': 'આ ક્લેમમાં નથી',
  Dispensers: 'ડિસ્પેન્સર',
  'No reference shown by the portal.': 'પોર્ટલે કોઈ સંદર્ભ નંબર બતાવ્યો નથી.',
  Year: 'વર્ષ',
  'We filed your calibration subsidy claim for {fy}.':
    'અમે {fy} માટે તમારો કેલિબ્રેશન સબસિડી ક્લેમ ફાઇલ કર્યો.',
  'In this claim': 'આ ક્લેમમાં',
  'Filed {fmtDay}': '{fmtDay} ના રોજ ફાઇલ કર્યો',
  'Deposit by {day}': '{day} સુધીમાં જમા કરો',
  'Amount to deposit': 'જમા કરવાની રકમ',
  'Deposit today': 'આજે જમા કરો',
  Overdue: 'મુદત વીતી ગઈ',
  'Deadline passed': 'છેલ્લી તારીખ વીતી ગઈ',
  'IndianOil holds your advance': 'IndianOil પાસે તમારી એડવાન્સ રકમ છે',
  'Nothing due': 'કંઈ બાકી નથી',
  'No dues': 'કોઈ બાકી નથી',
  'Nothing is due on your IndianOil account.': 'તમારા IndianOil ખાતામાં કંઈ બાકી નથી.',
  'Due soon': 'ટૂંક સમયમાં બાકી',
  'To deposit': 'જમા કરવાના',
  Advance: 'એડવાન્સ',
  Settled: 'પતાવટ થઈ',
  'Deadline was {day}': 'છેલ્લી તારીખ {day} હતી',
  'Deadline was about {day}': 'છેલ્લી તારીખ લગભગ {day} હતી',
  '{d} overdue': '{d} મોડું',
  'At least {d} overdue': 'ઓછામાં ઓછું {d} મોડું',
  'Covers {n} missed deadlines': '{n} ચૂકી ગયેલી છેલ્લી તારીખોને આવરે છે',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'આમાંથી: {n} સૌથી જૂનું બાકી છે, બાકીનું પણ મુદત વીતી ગયેલું છે.',
  'Your payment may not be posted yet.': 'તમારું પેમેન્ટ હજી પોસ્ટ થયું ન હોય એવું બની શકે.',
  'by {day}': '{day} સુધીમાં',
  'by about {day}': 'લગભગ {day} સુધીમાં',
  'last day today': 'આજે છેલ્લો દિવસ',
  'last day tomorrow': 'આવતીકાલે છેલ્લો દિવસ',
  '{d} left': '{d} બાકી',
  'Position as of {day}, not today.': '{day} ની સ્થિતિ, આજની નથી.',
  'Credit is locked': 'ક્રેડિટ લૉક છે',
  'Pay for each purchase before loading. Call your sales officer.':
    'લોડ કરતા પહેલાં દરેક ખરીદીનું પેમેન્ટ કરો. તમારા સેલ્સ ઓફિસરને ફોન કરો.',
  'The review date, {day}, passed {d} ago.': 'રિવ્યૂની તારીખ {day} {d} પહેલાં વીતી ગઈ.',
  Locked: 'લૉક',
  'This remaining amount cannot be used': 'આ બાકી રકમ વાપરી શકાતી નથી',
  used: 'વપરાયું',
  'Used {p} percent of the limit': 'લિમિટના {p} ટકા વપરાયા',
  'Credit is locked, the limit cannot be used': 'ક્રેડિટ લૉક છે, લિમિટ વાપરી શકાતી નથી',
  'Used {n}': 'વપરાયું {n}',
  'Left {n}': 'બાકી {n}',
  'The limit is nearly full': 'લિમિટ લગભગ ભરાઈ ગઈ છે',
  Limit: 'લિમિટ',
  Used: 'વપરાયું',
  Left: 'બાકી',
  'Form of limit': 'લિમિટનું સ્વરૂપ',
  'Open purchases': 'ખુલ્લી ખરીદીઓ',
  'Bought {day}': '{day} ના રોજ ખરીદ્યું',
  'deposit by {day}': '{day} સુધીમાં જમા કરો',
  'Credit review on {day} ({d})': '{day} ના રોજ ક્રેડિટ રિવ્યૂ ({d})',
  'Credit review is today': 'આજે ક્રેડિટ રિવ્યૂ છે',
  'More details: exact amounts': 'વધુ વિગતો: ચોક્કસ રકમો',
  'Figures are up to {when}.': 'આંકડા {when} સુધીના છે.',
  'Later purchases and payments are not in it.': 'પછીની ખરીદીઓ અને પેમેન્ટ તેમાં નથી.',
  'Deposit it with IndianOil now.': 'તે હમણાં IndianOil પાસે જમા કરો.',
  ' Credit is also locked.': ' ક્રેડિટ પણ લૉક છે.',
  'The deposit deadline passed': 'જમા કરવાની છેલ્લી તારીખ વીતી ગઈ',
  '{n} to deposit by {day}': '{day} સુધીમાં {n} જમા કરવાના',
  '{n} to deposit': '{n} જમા કરવાના',
  '{n} to deposit today': 'આજે {n} જમા કરવાના',
  '{n} overdue': '{n} મોડું',
  '{n}: deadline passed': '{n}: છેલ્લી તારીખ વીતી ગઈ',
  'IndianOil holds {n} for you': 'IndianOil પાસે તમારા માટે {n} જમા છે',
  'Payment may not be posted': 'પેમેન્ટ પોસ્ટ થયું ન હોય એવું બની શકે',
  'IndianOil holds it for you': 'IndianOil પાસે તે તમારા માટે જમા છે',
  'Limit left {n}': 'બાકી લિમિટ {n}',
  'Credit locked': 'ક્રેડિટ લૉક',
  'As of {day}': '{day} મુજબ',
  'Position as of {when}': '{when} મુજબની સ્થિતિ',
  'From the IndianOil portal, via MDG.': 'IndianOil ના પોર્ટલ પરથી, MDG દ્વારા.',
  'Already there': 'પહેલેથી આપેલો',
  'Safety declaration': 'સલામતી ઘોષણા',
  'Washroom declaration': 'વૉશરૂમ ઘોષણા',
  'Last 14 days': 'છેલ્લા 14 દિવસ',
  Filed: 'ફાઇલ કર્યું',
  'No filing': 'ફાઇલ નથી',
  'This report': 'આ રિપોર્ટ',
  'Outside photo': 'બહારનો ફોટો',
  'Inside photo': 'અંદરનો ફોટો',
  'Same photos as last time': 'અગાઉ જેવા જ ફોટા',
  'The photos for this one are not kept here.': 'આના ફોટા અહીં સાચવ્યા નથી.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'આ પહેલેથી IndianOil ના પોર્ટલ પર હતું. MDG એ તે ફાઇલ કર્યું નથી.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} ની સલામતી ઘોષણા IndianOil ના પોર્ટલ પર ફાઇલ થયેલી છે.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} ની વૉશરૂમ ઘોષણા IndianOil ના પોર્ટલ પર ફાઇલ થયેલી છે.',
  'It was for {forDay}. It went in on {filed}.':
    'તે {forDay} માટે હતું. તે {filed} ના રોજ દાખલ થયું.',
  'Filed every day.': 'દરરોજ ફાઇલ કર્યું.',
  'Filed every {days} days.': 'દર {days} દિવસે ફાઇલ કર્યું.',
  'Filed {filed}. Next {next}.': '{filed} ના રોજ ફાઇલ કર્યું. હવે પછી {next}.',
  'Filed {filed}.': '{filed} ના રોજ ફાઇલ કર્યું.',
  'Already on the portal, {fmtDay}': 'પહેલેથી પોર્ટલ પર, {fmtDay}',
  'Filed, {fmtDay}': 'ફાઇલ કર્યું, {fmtDay}',
  '{streak} days in a row': 'સતત {streak} દિવસ',
  '{n} was already on the portal, {d}': '{n} પહેલેથી પોર્ટલ પર હતું, {d}',
  '{n} filed, {d}': '{n} ફાઇલ કર્યું, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'IndianOil ના પોર્ટલ પર MDG ટીમે ફાઇલ કર્યું.',
  Sold: 'વેચાયું',
  'Stock this morning': 'આજ સવારનો સ્ટોક',
  Received: 'મળ્યું',
  'Not worked out yet': 'હજી ગણતરી થઈ નથી',
  'Not enough weeks to compare yet': 'સરખામણી માટે હજી પૂરતા અઠવાડિયા નથી',
  'from the portal record': 'પોર્ટલના રેકોર્ડ પરથી',
  'entered by hand': 'હાથથી દાખલ કર્યું',
  'worked out from the tank dip': 'ટાંકીના ડિપ પરથી ગણેલું',
  'by hand': 'હાથથી',
  'from dip': 'ડિપ પરથી',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'આ સુધારેલી કૉપી છે. અગાઉની કૉપીની જગ્યાએ આનો ઉપયોગ કરો.',
  'Jump to a fuel': 'એક ફ્યુઅલ પર જાઓ',
  'Scroll sideways to see all columns': 'બધા કૉલમ જોવા બાજુમાં સ્ક્રોલ કરો',
  Date: 'તારીખ',
  Dip: 'ડિપ',
  Water: 'પાણી',
  'Opening stock': 'શરૂઆતનો સ્ટોક',
  'Total stock': 'કુલ સ્ટોક',
  Testing: 'ટેસ્ટિંગ',
  Sales: 'વેચાણ',
  'This month': 'આ મહિનો',
  Remarks: 'નોંધ',
  'Report day': 'રિપોર્ટનો દિવસ',
  'Open day': 'ખુલ્લો દિવસ',
  'New month': 'નવો મહિનો',
  'Sales for the open day are worked out on the next reading.':
    'ખુલ્લા દિવસનું વેચાણ આગળના રીડિંગ પર ગણાય છે.',
  'More details': 'વધુ વિગતો',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'મળ્યું: "હાથથી" એટલે કોઈએ ટાઇપ કરીને નાખ્યું. "ડિપ પરથી" એટલે અમે ટાંકીના ડિપ પરથી ગણ્યું. બાકી બધું પોર્ટલના રેકોર્ડ પરથી છે.',
  'T4 means tank 4.': 'T4 એટલે ટાંકી 4.',
  'Remarks are shown as they were typed.': 'નોંધ જેવી ટાઇપ કરી હતી તેવી જ બતાવી છે.',
  'Retired nozzles (meter stopped)': 'બંધ કરેલી નોઝલ (મીટર બંધ)',
  'as of': 'મુજબ',
  'Water dip': 'પાણીનું ડિપ',
  Stock: 'સ્ટોક',
  Receipt: 'રસીદ',
  'Opening meter reading': 'શરૂઆતનું મીટર રીડિંગ',
  'Cumulative sales': 'સંચિત વેચાણ',
  Today: 'આજે',
  'XP95 petrol': 'XP95 પેટ્રોલ',
  'XG diesel': 'XG ડીઝલ',
  Short: 'ઓછું',
  Over: 'વધારે',
  'Within limit': 'મર્યાદામાં',
  'Not counted yet': 'હજી ગણ્યું નથી',
  'Counting starts after the inspection': 'નિરીક્ષણ પછી ગણતરી શરૂ થાય છે',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'આ દિવસ પહેલા નિરીક્ષણ પહેલાંનો છે, તેથી સ્ટોક વેરિએશન નક્કી કરવાનું નથી. આંકડા ફક્ત માહિતી માટે છે.',
  'You may be asked to explain': 'તમને ખુલાસો આપવા કહેવામાં આવી શકે છે',
  'Sales can be stopped': 'વેચાણ બંધ કરી શકાય છે',
  Variation: 'વેરિએશન',
  'Permissible variation': 'માન્ય વેરિએશન',
  'Beyond the limit': 'મર્યાદાની બહાર',
  'The evaporation allowance counts only when stock is short.':
    'બાષ્પીભવન ભથ્થું ફક્ત ત્યારે ગણાય છે જ્યારે સ્ટોક ઓછો હોય.',
  'What to do': 'શું કરવું',
  'How we worked this out': 'અમે આ કેવી રીતે ગણ્યું',
  'Meter sales': 'મીટર વેચાણ',
  'Sales after testing': 'ટેસ્ટિંગ પછીનું વેચાણ',
  'Total stock (book)': 'કુલ સ્ટોક (રજીસ્ટર)',
  'Stock by dip': 'ડિપ મુજબ સ્ટોક',
  'Sales by dip': 'ડિપ મુજબ વેચાણ',
  'This is a corrected copy.': 'આ સુધારેલી નકલ છે.',
  'Daily sales sheet': 'દૈનિક વેચાણ શીટ',
  'E-calibration': 'ઇ-કેલિબ્રેશન',
  'Pulsar repair': 'પલ્સર રિપેર',
  'Part replaced': 'પાર્ટ બદલ્યો',
  'Other reason': 'બીજું કારણ',
  'Supply is stopped': 'સપ્લાય બંધ છે',
  'Supply may stop if this waits': 'આમાં રાહ જોવાય તો સપ્લાય બંધ થઈ શકે છે',
  'We are checking the supply': 'અમે સપ્લાય તપાસી રહ્યા છીએ',
  Submitted: 'સબમિટ કર્યું',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ડિસ્પેન્સર ખોલવામાં આવ્યું અથવા ફરી તપાસવામાં આવ્યું. IndianOil ને તમારી પાસેથી એક દસ્તાવેજ જોઈએ છે.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'અમે આ IndianOil{n1} ને સબમિટ કર્યું છે. કંઈ કરવાનું નથી.',
  '1 dispenser': '1 ડિસ્પેન્સર',
  '{n} dispensers': '{n} ડિસ્પેન્સર',
  'Serial {s}': 'સીરિયલ {s}',
  Nozzles: 'નોઝલ',
  'Nozzle {n}': 'નોઝલ {n}',
  'Date: {d}': 'તારીખ: {d}',
  'On the portal': 'પોર્ટલ પર',
  'and 1 more dispenser': 'અને 1 વધુ ડિસ્પેન્સર',
  'and {n} more dispensers': 'અને {n} વધુ ડિસ્પેન્સર',
  '1 more entry is in the chat': 'ચેટમાં 1 વધુ એન્ટ્રી છે',
  '{n} more entries are in the chat': 'ચેટમાં {n} વધુ એન્ટ્રી છે',
  'What we need from you': 'અમને તમારી પાસેથી શું જોઈએ છે',
  'Why it was opened': 'તે કેમ ખોલવામાં આવ્યું',
  'Calibration certificate': 'કેલિબ્રેશન સર્ટિફિકેટ',
  'Service report': 'સર્વિસ રિપોર્ટ',
  'A short remark': 'ટૂંકી નોંધ',
  'A PDF or a photo is fine.': 'PDF અથવા ફોટો ચાલશે.',
  'Papers sent': 'દસ્તાવેજો મોકલ્યા',
  Sent: 'મોકલ્યું',
  'Not sent': 'મોકલ્યું નથી',
  'Another paper': 'બીજો દસ્તાવેજ',
  Reason: 'કારણ',
  'VC number: {n}': 'VC નંબર: {n}',
  'Calibration date: {d}': 'કેલિબ્રેશન તારીખ: {d}',
  'Read from the portal {when}': 'પોર્ટલ પરથી વાંચ્યું {when}',
  'Submitted {when}': 'સબમિટ કર્યું {when}',
  'This message has no list of dispensers.': 'આ મેસેજમાં ડિસ્પેન્સરોની યાદી નથી.',
  'Supply is stopped: {n} {n2} a paper': 'સપ્લાય બંધ છે: {n} {n2} દસ્તાવેજ',
  '{n} {n2} a paper from you': '{n} {n2} તમારી પાસેથી દસ્તાવેજ',
  'DU OTP filed: {n} {n2}': 'DU OTP ફાઇલ કર્યો: {n} {n2}',
  'A dispenser paper is needed': 'ડિસ્પેન્સરનો દસ્તાવેજ જોઈએ છે',
  'DU OTP filed': 'DU OTP ફાઇલ કર્યો',
  'Open the DU OTP work': 'DU OTP નું કામ ખોલો',
  'Saved, not confirmed': 'સેવ થયું, કન્ફર્મ થયું નથી',
  'Not done': 'થયું નથી',
  'Audit {no}': 'ઓડિટ {no}',
  'No audit is open right now.': 'હાલમાં કોઈ ઓડિટ ખુલ્લું નથી.',
  'Audit checklist': 'ઓડિટ ચેકલિસ્ટ',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'અમે IndianOil ના પોર્ટલ પર {fmtPoints} પૂરા થયેલા તરીકે ચિહ્નિત કર્યા અને સબમિટ કર્યા.',
  'Nothing was open to do.': 'કરવા માટે કંઈ ખુલ્લું નહોતું.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'અમે અધવચ્ચે અટકી ગયા. પોઇન્ટ સેવ થયા છે પણ સબમિટ કન્ફર્મ થયું નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil ના પોર્ટલે લૉગિન સ્વીકાર્યું નહીં, તેથી કંઈ ફાઇલ થયું નથી. અમે તેની તપાસ કરી રહ્યા છીએ.',
  'The audit did not go through. We are looking into it.':
    'ઓડિટ પૂરું થઈ શક્યું નહીં. અમે તેની તપાસ કરી રહ્યા છીએ.',
  'Still open on the portal: {fmtPoints}': 'પોર્ટલ પર હજી ખુલ્લું: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ઇલેક્ટ્રિકલ ઓડિટ ફાઇલ થયું: {fmtPoints}',
  'Electrical audit: nothing was open': 'ઇલેક્ટ્રિકલ ઓડિટ: કંઈ ખુલ્લું નહોતું',
  'Electrical audit stopped part-way{n1}': 'ઇલેક્ટ્રિકલ ઓડિટ અધવચ્ચે અટકી ગયું{n1}',
  'Electrical audit did not go through': 'ઇલેક્ટ્રિકલ ઓડિટ પૂરું થઈ શક્યું નહીં',
  'The audit stopped part-way': 'ઓડિટ અધવચ્ચે અટકી ગયું',
  'The audit did not go through': 'ઓડિટ પૂરું થઈ શક્યું નહીં',
  'We are looking into it. You do not need to do anything yet.':
    'અમે તેની તપાસ કરી રહ્યા છીએ. તમારે હજી કંઈ કરવાની જરૂર નથી.',
  'Order placed': 'ઓર્ડર અપાયો',
  'Tanker assigned': 'ટેન્કર નક્કી થયું',
  Loaded: 'લોડ થયું',
  Delivered: 'ડિલિવર થયું',
  Closed: 'બંધ',
  'Order journey': 'ઓર્ડરની સફર',
  'Step {i} of 4': '4 માંથી સ્ટેપ {i}',
  current: 'હાલનું',
  done: 'થઈ ગયું',
  'not yet': 'હજી નહીં',
  'This order did not go further': 'આ ઓર્ડર આગળ વધ્યો નથી',
  'Placing the order': 'ઓર્ડર આપી રહ્યા છીએ',
  'Tanker on the way': 'ટેન્કર રસ્તામાં છે',
  'Order closed': 'ઓર્ડર બંધ',
  'Order not taken': 'ઓર્ડર લેવાયો નથી',
  'Order cancelled': 'ઓર્ડર રદ થયો',
  'Order not placed': 'ઓર્ડર અપાયો નથી',
  '{n} orders': '{n} ઓર્ડર',
  '1 order': '1 ઓર્ડર',
  'Tanker number': 'ટેન્કર નંબર',
  'Tanker not assigned yet': 'ટેન્કર હજી નક્કી થયું નથી',
  'Earlier tanker': 'અગાઉનું ટેન્કર',
  'Delivery day': 'ડિલિવરીનો દિવસ',
  Shipment: 'શિપમેન્ટ',
  'Order number': 'ઓર્ડર નંબર',
  'MDG placed this for you': 'MDG એ તમારા માટે આ ઓર્ડર આપ્યો',
  'Placed by you': 'તમે આપ્યો',
  'Order source': 'ઓર્ડરનો સ્રોત',
  'Seen on the portal just now.': 'હમણાં જ પોર્ટલ પર જોયું.',
  'Total {kl}': 'કુલ {kl}',
  'KL not shown': 'KL દેખાતું નથી',
  Status: 'સ્થિતિ',
  'Not taken': 'લેવાયો નથી',
  'Not sure': 'ખાતરી નથી',
  'Not placed': 'અપાયો નથી',
  Cancelled: 'રદ થયો',
  Cancelling: 'રદ કરી રહ્યા છીએ',
  'Not run': 'ચલાવાયો નથી',
  'No tanker yet': 'હજી ટેન્કર નથી',
  Lapsed: 'સમય પૂરો થઈ ગયો',
  'Tanker changed': 'ટેન્કર બદલાયું',
  'Tanker details': 'ટેન્કરની વિગતો',
  'Maybe a repeat': 'કદાચ ફરીથી આવેલો',
  'Taking longer': 'વધુ સમય લાગે છે',
  'Open orders': 'ખુલ્લા ઓર્ડર',
  'Not following': 'ફોલો કરતા નથી',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'તમારો ફ્યુઅલ ઓર્ડર IndianOil ના પોર્ટલ પર આપી દેવાયો છે. ટેન્કર નક્કી થતાં જ અમે તમને અહીં જણાવીશું.',
  'IndianOil did not take your fuel order.': 'IndianOil એ તમારો ફ્યુઅલ ઓર્ડર લીધો નથી.',
  'We could not confirm that the order went through. Please check the portal.':
    'ઓર્ડર પૂરો થયો કે નહીં તેની અમે ખાતરી કરી શક્યા નથી. મહેરબાની કરીને પોર્ટલ તપાસો.',
  'Your fuel order was not placed.': 'તમારો ફ્યુઅલ ઓર્ડર આપવામાં આવ્યો નથી.',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'તમારું ટેન્કર નક્કી થયું છે: {tt}. ડિલિવરી {day}.',
  'Your tanker is assigned: {tt}.': 'તમારું ટેન્કર નક્કી થયું છે: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'તમારું ટેન્કર {tt} અગાઉ નક્કી થયું હતું.',
  'Your tanker is assigned.': 'તમારું ટેન્કર નક્કી થયું છે.',
  'Your fuel order is cancelled.': 'તમારો ફ્યુઅલ ઓર્ડર રદ થયો છે.',
  'Your fuel order is being cancelled.': 'તમારો ફ્યુઅલ ઓર્ડર રદ કરવામાં આવી રહ્યો છે.',
  'The portal did not let us cancel. The order is still on.':
    'પોર્ટલે અમને રદ કરવા દીધો નહીં. ઓર્ડર હજી ચાલુ છે.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ઓર્ડર રદ થયો કે નહીં તેની અમે ખાતરી કરી શક્યા નથી. મહેરબાની કરીને પોર્ટલ તપાસો.',
  'The order was not cancelled.': 'ઓર્ડર રદ થયો નથી.',
  'The order had already run out of time.': 'ઓર્ડરનો સમય પહેલેથી જ પૂરો થઈ ગયો હતો.',
  'IndianOil has not run this order.': 'IndianOil એ આ ઓર્ડર ચલાવ્યો નથી.',
  'No tanker has been assigned to this order by the afternoon.':
    'બપોર સુધીમાં આ ઓર્ડર માટે કોઈ ટેન્કર નક્કી થયું નથી.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil એ ઓર્ડર ચલાવ્યો નહીં અને તેનો સમય પૂરો થઈ ગયો.',
  'This order is closed on the portal.': 'આ ઓર્ડર પોર્ટલ પર બંધ છે.',
  'Your tanker has changed. The new tanker is {tt}.':
    'તમારું ટેન્કર બદલાયું છે. નવું ટેન્કર {tt} છે.',
  'Your tanker has changed.': 'તમારું ટેન્કર બદલાયું છે.',
  'Tanker details added: {tt}.': 'ટેન્કરની વિગતો ઉમેરાઈ: {tt}.',
  'Tanker details added.': 'ટેન્કરની વિગતો ઉમેરાઈ.',
  'This looks like the same order as {other}.': 'આ {other} જેવો જ ઓર્ડર લાગે છે.',
  'This looks like the same order as another one.': 'આ બીજા એક ઓર્ડર જેવો જ ઓર્ડર લાગે છે.',
  'Placing your order is taking longer than usual.':
    'તમારો ઓર્ડર આપવામાં સામાન્ય કરતાં વધુ સમય લાગી રહ્યો છે.',
  'We are not able to follow this order.': 'અમે આ ઓર્ડરને ફોલો કરી શકતા નથી.',
  'Your open fuel orders as of {when}.': '{when} મુજબ તમારા ખુલ્લા ફ્યુઅલ ઓર્ડર.',
  'You have no open fuel orders right now.': 'હાલમાં તમારો કોઈ ફ્યુઅલ ઓર્ડર ખુલ્લો નથી.',
  'Next check {when}': 'આગામી તપાસ {when}',
  'Short by {n}': '{n} ઓછા',
  'Your credit limit was not enough for this order.':
    'આ ઓર્ડર માટે તમારી ક્રેડિટ લિમિટ પૂરતી નહોતી.',
  'Your credit position ({when})': 'તમારી ક્રેડિટની સ્થિતિ ({when})',
  'To deposit {n}': 'જમા કરવાના {n}',
  'To deposit {n} by {day}': '{day} સુધીમાં જમા કરવાના {n}',
  'Overdue {n}': 'મુદત વીતેલા {n}',
  'IndianOil holds your advance {n}': 'IndianOil પાસે તમારી એડવાન્સ {n} છે',
  'Your usual tanker size is {kl}.': 'તમારા ટેન્કરની સામાન્ય સાઇઝ {kl} છે.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'અમે IndianOil માં લૉગિન કરી શક્યા નહીં, તેથી ઓર્ડર આપવામાં આવ્યો નથી.',
  'The order ran out of time.': 'ઓર્ડરનો સમય પૂરો થઈ ગયો.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil ની સાઇટે ચકાસણી માંગી. અમે ફરી પ્રયત્ન કરીશું.',
  'We are waiting a little before trying again.':
    'ફરી પ્રયત્ન કરતાં પહેલાં અમે થોડી રાહ જોઈ રહ્યા છીએ.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil ની સાઇટ વ્યસ્ત છે. અમે ફરી પ્રયત્ન કરીશું.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'અમે હાલમાં IndianOil ની સાઇટ સુધી પહોંચી શકતા નથી. અમે ફરી પ્રયત્ન કરીશું.',
  'We will keep trying until {when}.': 'અમે {when} સુધી પ્રયત્ન કરતા રહીશું.',
  'The fuel order service is paused, so we are not following this order.':
    'ફ્યુઅલ ઓર્ડર સેવા હાલ રોકી રાખેલી છે, તેથી અમે આ ઓર્ડરને ફોલો કરતા નથી.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil લૉગિન ચાલતું નથી, તેથી અમે આ ઓર્ડરને ફોલો કરી શકતા નથી.',
  'Fuel order not placed: short of funds': 'ફ્યુઅલ ઓર્ડર અપાયો નથી: પૈસા ઓછા પડ્યા',
  'IndianOil did not take your fuel order': 'IndianOil એ તમારો ફ્યુઅલ ઓર્ડર લીધો નથી',
  'See the reason in the report.': 'કારણ રિપોર્ટમાં જુઓ.',
  'Fuel order was not placed': 'ફ્યુઅલ ઓર્ડર આપવામાં આવ્યો નથી',
  'Not sure the order went through': 'ઓર્ડર પૂરો થયો કે નહીં તેની ખાતરી નથી',
  'Please check the portal.': 'મહેરબાની કરીને પોર્ટલ તપાસો.',
  'New tanker {tt}.': 'નવું ટેન્કર {tt}.',
  'We are watching the portal.': 'અમે પોર્ટલ પર નજર રાખી રહ્યા છીએ.',
  'IndianOil has not run the order': 'IndianOil એ ઓર્ડર ચલાવ્યો નથી',
  'The order ran out of time': 'ઓર્ડરનો સમય પૂરો થઈ ગયો',
  'This order may be a repeat': 'આ ઓર્ડર ફરીથી આવેલો હોઈ શકે છે',
  'We cannot follow this order': 'અમે આ ઓર્ડરને ફોલો કરી શકતા નથી',
  'Order {no}': 'ઓર્ડર {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'તમારા ખાતામાં {n} એન્ટ્રી છે જે ફ્યુઅલ નથી અને તમારી જમા રકમ પણ નથી.',
  '1 entry on your account that is not fuel and not your deposit.':
    'તમારા ખાતામાં 1 એન્ટ્રી છે જે ફ્યુઅલ નથી અને તમારી જમા રકમ પણ નથી.',
  Period: 'સમયગાળો',
  'on {a}': '{a} ના રોજ',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} માંથી સૌથી નવા {shown} બતાવ્યા છે. કુલ રકમ બધા {total} ની છે.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} માંથી સૌથી નવા {shown} બતાવ્યા છે. નીચેની કુલ રકમ આ {shown} ની છે.',
  'What it was': 'તે શું હતું',
  Amount: 'રકમ',
  Charged: 'ચાર્જ કર્યું',
  'Paid to you': 'તમને ચૂકવ્યું',
  'Entry we do not know yet': 'એન્ટ્રી જે અમે હજી ઓળખતા નથી',
  'We are looking into it': 'અમે તેની તપાસ કરી રહ્યા છીએ',
  'Charged (of these {n})': 'ચાર્જ કર્યું (આ {n} માંથી)',
  'Paid to you (of these {n})': 'તમને ચૂકવ્યું (આ {n} માંથી)',
  'Charged (all {n})': 'ચાર્જ કર્યું (બધા {n})',
  'Paid to you (all {n})': 'તમને ચૂકવ્યું (બધા {n})',
  'This is not your DOD deposit amount.': 'આ તમારી DOD જમા રકમ નથી.',
  '{n} other entries on your account': 'તમારા ખાતામાં બીજી {n} એન્ટ્રી',
  '1 other entry on your account': 'તમારા ખાતામાં બીજી 1 એન્ટ્રી',
  '{c} charged, {r} paid to you': '{c} વસૂલ્યા, {r} તમને ચૂકવ્યા',
  '{n} other entries: {money}': 'બીજી {n} એન્ટ્રી: {money}',
  '1 other entry: {money}': 'બીજી 1 એન્ટ્રી: {money}',
  'Outlet {code}': 'પેટ્રોલ પંપ {code}',
  'Order now': 'હમણાં ઓર્ડર આપો',
  'Order today': 'આજે ઓર્ડર આપો',
  'No order today': 'આજે ઓર્ડર નથી',
  'Order a tanker now.': 'હમણાં ટેન્કર ઓર્ડર કરો.',
  'Order a tanker today.': 'આજે ટેન્કર ઓર્ડર કરો.',
  'No order needed today.': 'આજે ઓર્ડરની જરૂર નથી.',
  'What to order': 'શું ઓર્ડર કરવું',
  'Stock and days left': 'સ્ટોક અને બાકી દિવસ',
  Fuel: 'ફ્યુઅલ',
  'Days left': 'બાકી દિવસ',
  'not enough days of sales yet': 'હજી પૂરતા દિવસનું વેચાણ નથી',
  'At the minimum': 'લઘુત્તમ સ્તરે',
  'Next 4 days': 'આગામી 4 દિવસ',
  'No order': 'ઓર્ડર નથી',
  'Depot closed': 'ડેપો બંધ',
  'Copy all order lines': 'ઓર્ડરની બધી લાઇન કૉપી કરો',
  'On the way': 'રસ્તામાં',
  Empty: 'ખાલી',
  'Not a full tanker': 'પૂરું ટેન્કર નથી',
  'No tanker is planned yet.': 'હજી કોઈ ટેન્કર નક્કી નથી.',
  'Credit is enough': 'ક્રેડિટ પૂરતી છે',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"લગભગ" નો અર્થ એ કે ટાંકીનું કદ અથવા ઇનવોઇસના લિટર અંદાજિત છે. પ્લાન સવારના રીડિંગ પરથી બનાવ્યો છે.',
  Chamber: 'ચેમ્બર',
  Litres: 'લિટર',
  Fire: 'આગ',
  'Fuel spill': 'ફ્યુઅલ ઢોળાવું',
  Leak: 'લીકેજ',
  Electrical: 'ઇલેક્ટ્રિકલ',
  Vehicle: 'વાહન',
  Injury: 'ઈજા',
  'Security threat': 'સુરક્ષા ખતરો',
  'Natural disaster': 'કુદરતી આફત',
  Explosion: 'વિસ્ફોટ',
  Siren: 'સાયરન',
  'Chief controller': 'મુખ્ય કંટ્રોલર',
  'Site controller': 'સાઇટ કંટ્રોલર',
  'Fire team': 'ફાયર ટીમ',
  'Medical team': 'મેડિકલ ટીમ',
  Security: 'સિક્યુરિટી',
  'Mutual aid': 'પરસ્પર સહાય',
  'Emergency team': 'ઇમર્જન્સી ટીમ',
  Others: 'અન્ય',
  'How fast each step started': 'દરેક પગલું કેટલી ઝડપથી શરૂ થયું',
  Expected: 'અપેક્ષિત',
  Actual: 'વાસ્તવિક',
  'Photo 1': 'ફોટો 1',
  'Photo 2': 'ફોટો 2',
  'Where it stands': 'હાલની સ્થિતિ',
  Now: 'હવે',
  Next: 'આગળ',
  'Step {n1}': 'પગલું {n1}',
  'We are checking your photos. Then we file it.':
    'અમે તમારા ફોટા તપાસી રહ્યા છીએ. પછી અમે તેને ફાઇલ કરીશું.',
  "We filed your mock drill report on IndianOil's portal.":
    'અમે તમારો મોક ડ્રિલ રિપોર્ટ IndianOil ના પોર્ટલ પર ફાઇલ કર્યો.',
  "IndianOil's officer approves": 'IndianOil ના અધિકારી મંજૂર કરે છે',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil ના અધિકારીની રાહ જોઈ રહ્યા છીએ ({day} મુજબ)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil એ તે પાછું મોકલ્યું છે. મહેરબાની કરીને ફોટો ફરીથી ચેટમાં મોકલો.',
  "Filed {day}. The approval is IndianOil's.": '{day} ના રોજ ફાઇલ કર્યું. મંજૂરી IndianOil ની છે.',
  'Your report arrived': 'તમારો રિપોર્ટ આવી ગયો',
  'We checked the photos': 'અમે ફોટા તપાસ્યા',
  'Filed on the portal': 'પોર્ટલ પર ફાઇલ થયું',
  'Level {level} drill': 'લેવલ {level} ડ્રિલ',
  'Mock drill received, checking the photos': 'મોક ડ્રિલ મળી, ફોટો તપાસી રહ્યા છીએ',
  'Mock drill filed, {d}{len}': 'મોક ડ્રિલ ફાઇલ થઈ, {d}{len}',
  'Send photos again': 'ફોટો ફરીથી મોકલો',
  'Road permit': 'રોડ પરમિટ',
  'Explosive licence': 'વિસ્ફોટક લાઇસન્સ',
  Insurance: 'વીમો',
  'Fitness certificate': 'ફિટનેસ સર્ટિફિકેટ',
  'Pollution (PUC)': 'પ્રદૂષણ (PUC)',
  'Date of manufacture': 'ઉત્પાદન તારીખ',
  'days left': 'દિવસ બાકી',
  'day left': 'દિવસ બાકી',
  'days ago': 'દિવસ પહેલાં',
  'day ago': 'દિવસ પહેલાં',
  'Ran out': 'પૂરું થઈ ગયું',
  'Last day': 'છેલ્લો દિવસ',
  Papers: 'દસ્તાવેજો',
  'ran out {fmtDays} ago': '{fmtDays} પહેલાં પૂરું થઈ ગયું',
  'ends today': 'આજે પૂરું થાય છે',
  'No paper is running out.': 'કોઈ દસ્તાવેજ પૂરો થવાનો નથી.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'સત્તાધિકારી પાસે રિન્યૂ કરાવો. નવી તારીખ અમે અમારા રોજના વાંચનમાં જોઈ લઈશું. કંઈ અપલોડ કરવાનું નથી.',
  'Please send us the new paper. We will file it.':
    'મહેરબાની કરીને અમને નવો દસ્તાવેજ મોકલો. અમે તેને ફાઇલ કરીશું.',
  'Renew it with the authority, then send us the new paper.':
    'તેને સત્તાધિકારી પાસે રિન્યૂ કરાવો, પછી અમને નવો દસ્તાવેજ મોકલો.',
  'Every paper on this list has run out.': 'આ યાદીના દરેક દસ્તાવેજ પૂરા થઈ ગયા છે.',
  'and {more} more {n2}': 'અને {more} વધુ {n2}',
  'Days counted from {fmtDay}': 'દિવસ {fmtDay} થી ગણ્યા',
  'Renew it with the authority. Nothing to upload.':
    'તેને સત્તાધિકારી પાસે રિન્યૂ કરાવો. કંઈ અપલોડ કરવાનું નથી.',
  'Papers running out (as of {fmtDay})': 'પૂરા થવા આવેલા દસ્તાવેજો ({fmtDay} મુજબ)',
  You: 'તમે',
  'Your vendor': 'તમારો વેન્ડર',
  'Your sales officer': 'તમારા સેલ્સ ઓફિસર',
  'Automation data has not reached the portal': 'ઓટોમેશન ડેટા પોર્ટલ સુધી પહોંચ્યો નથી',
  'Automation data is reaching the portal': 'ઓટોમેશન ડેટા પોર્ટલ સુધી પહોંચી રહ્યો છે',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'પંપ પરની ઓટોમેશન લિંક ફરી ચાલુ કરાવો. આ તમારો વેન્ડર ઠીક કરે છે.',
  'An OTP approval is waiting': 'OTP મંજૂરી બાકી છે',
  'No OTP pending': 'કોઈ OTP બાકી નથી',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ડિસ્પેન્સર માટે DU OTP કરો. અમે તમારા માટે તે કરી શકીએ છીએ.',
  'A block is set in SDMS-DAR': 'SDMS-DAR માં બ્લોક મૂકેલો છે',
  'No block in SDMS-DAR': 'SDMS-DAR માં કોઈ બ્લોક નથી',
  'Talk to your sales officer. The block is set on their side.':
    'તમારા સેલ્સ ઓફિસર સાથે વાત કરો. બ્લોક તેમની બાજુએ મૂકેલો છે.',
  'No machine or tank data for 24 hours': '24 કલાકથી મશીન કે ટાંકીનો ડેટા નથી',
  'Machine and tank data is reaching the portal':
    'મશીન અને ટાંકીનો ડેટા પોર્ટલ સુધી પહોંચી રહ્યો છે',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'દરેક ડિસ્પેન્સર અને ટાંકી ફરી રિપોર્ટ કરે છે કે નહીં તે તપાસો. તમારા વેન્ડરને પૂછો.',
  'The quarterly mock drill has not been done': 'ત્રિમાસિક મોક ડ્રિલ થઈ નથી',
  'The quarterly mock drill is done': 'ત્રિમાસિક મોક ડ્રિલ થઈ ગઈ છે',
  'Do the mock drill and file the declaration on the portal.':
    'મોક ડ્રિલ કરો અને પોર્ટલ પર ડેક્લેરેશન ફાઇલ કરો.',
  'Open the mock drill work': 'મોક ડ્રિલનું કામ ખોલો',
  'Electrical audit points are still open': 'ઇલેક્ટ્રિકલ ઓડિટના મુદ્દા હજી ખુલ્લા છે',
  'Electrical audit points are closed': 'ઇલેક્ટ્રિકલ ઓડિટના મુદ્દા બંધ થઈ ગયા છે',
  'Close the audit points and send the proof. We will file it.':
    'ઓડિટના મુદ્દા બંધ કરો અને પુરાવો મોકલો. અમે તેને ફાઇલ કરીશું.',
  'Ask MDG to file it': 'MDG ને ફાઇલ કરવા કહો',
  'The pump is not on automation': 'પંપ ઓટોમેશન પર નથી',
  'The pump is on automation': 'પંપ ઓટોમેશન પર છે',
  'Put the pump back on automation. Ask your vendor.':
    'પંપને ફરી ઓટોમેશન પર લાવો. તમારા વેન્ડરને પૂછો.',
  'Your fuel lifting is stopped.': 'તમારું ફ્યુઅલ ઉપાડવાનું અટકાવી દેવામાં આવ્યું છે.',
  'The stop stays until the work below is done.':
    'નીચેનું કામ પૂરું ન થાય ત્યાં સુધી રોક ચાલુ રહેશે.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'નીચે કંઈ લખેલું નથી, પણ IndianOil હજી રોક બતાવે છે. તમારા સેલ્સ ઓફિસર સાથે વાત કરો.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} બાકી છે. કોઈ પણ એક તમારું ફ્યુઅલ અટકાવી શકે છે.',
  'All clear. Your pump can lift fuel.': 'બધું બરાબર. તમારો પંપ ફ્યુઅલ ઉપાડી શકે છે.',
  'We could not read the supply status. Please check the portal.':
    'અમે સપ્લાયની સ્થિતિ વાંચી શક્યા નહીં. મહેરબાની કરીને પોર્ટલ તપાસો.',
  'Work pending': 'બાકી કામ',
  'All clear': 'બધું ક્લિયર',
  'Could not read': 'વાંચી શકાયું નહીં',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'આમાંથી કોઈ પણ એક બાકી રહે તો પણ IndianOil તમારું ફ્યુઅલ અટકાવી શકે છે.',
  'Every condition': 'દરેક શરત',
  'Who fixes it: {who}': 'કોણ ઠીક કરે: {who}',
  'On the portal: {term}': 'પોર્ટલ પર: {term}',
  "The portal's own words": 'પોર્ટલના પોતાના શબ્દો',
  'We could not read this one. Please check the portal.':
    'અમે આ એક વાંચી શક્યા નહીં. મહેરબાની કરીને પોર્ટલ તપાસો.',
  Fine: 'બરાબર',
  'Part of the list could not be read.': 'યાદીનો થોડો ભાગ વાંચી શકાયો નહીં.',
  'We could not read {n} {n2}. Please check the portal.':
    'અમે {n} {n2} વાંચી શક્યા નહીં. મહેરબાની કરીને પોર્ટલ તપાસો.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'છેલ્લી તપાસ પૂરી થઈ શકી નહીં. આ યાદી છેલ્લી સારી તપાસની છે{n1}.',
  'Checked {when}': 'તપાસ્યું {when}',
  'Fuel lifting stopped': 'ફ્યુઅલ ઉપાડ બંધ',
  '1 item pending': '1 બાબત બાકી',
  '{n} items pending': '{n} બાબતો બાકી',
  Unclear: 'અસ્પષ્ટ',
  'Supply has stopped': 'સપ્લાય બંધ થઈ ગયો છે',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil એ ફ્યુઅલ ઉપાડ બંધ કર્યો છે. શું કરવું તે અહીં છે.',
  '1 supply item is pending': 'સપ્લાયની 1 બાબત બાકી છે',
  '{n} supply items are pending': 'સપ્લાયની {n} બાબતો બાકી છે',
  'Any one can stop your fuel. Take a look.': 'કોઈ પણ એક તમારું ફ્યુઅલ અટકાવી શકે છે. એક નજર નાખો.',
  'Supply status is unclear': 'સપ્લાયની સ્થિતિ અસ્પષ્ટ છે',
  'Please check the IndianOil portal yourself.': 'મહેરબાની કરીને IndianOil પોર્ટલ જાતે તપાસો.',
  Reading: 'રીડિંગ',
  'Reading time not known': 'રીડિંગનો સમય ખબર નથી',
  'This reading is old. Stock now may be different.':
    'આ રીડિંગ જૂનું છે. હમણાંનો સ્ટોક અલગ હોઈ શકે.',
  'Stock reading is old': 'સ્ટોક રીડિંગ જૂનું છે',
  'No reading': 'રીડિંગ નથી',
  "This tank's gauge is not sending a reading": 'આ ટાંકીનું ગેજ રીડિંગ મોકલી રહ્યું નથી',
  'Size not known': 'કદ ખબર નથી',
  'Size is an estimate': 'કદ અંદાજિત છે',
  Low: 'ઓછું',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'સ્ટોક એટલે પાણી વગરનું ફ્યુઅલ. IndianOil ના ટાંકી ગેજ દર 30 મિનિટે રીડિંગ લે છે. તમે પૂછ્યું ત્યારે અમે આ રીડિંગ મેળવ્યું.',
  'Ask again': 'ફરી પૂછો',
  'How much stock is there now?': 'હમણાં કેટલો સ્ટોક છે?',
  'Asked. The new reading will come in your chat.': 'પૂછી લીધું. નવું રીડિંગ તમારી ચેટમાં આવશે.',
  'Newest reading possible at {clock}': 'નવું રીડિંગ {clock} એ મળી શકશે',
  'Tanker {v} has come. Write the density below in your register.':
    'ટેન્કર {v} આવ્યું છે. નીચેની ઘનતા તમારા રજીસ્ટરમાં લખો.',
  'A tanker has come. Write the density below in your register.':
    'ટેન્કર આવ્યું છે. નીચેની ઘનતા તમારા રજીસ્ટરમાં લખો.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'અમે આ ઇનવોઇસ પર ઘનતા વાંચી શક્યા નહીં. મહેરબાની કરીને IndianOil નું ઇનવોઇસ જુઓ.',
  'Tanker number is not on the invoice': 'ઇનવોઇસ પર ટેન્કર નંબર નથી',
  'Write this in your register': 'આ તમારા રજીસ્ટરમાં લખો',
  Density: 'ઘનતા',
  Quantity: 'જથ્થો',
  'Copy all': 'બધું કૉપી કરો',
  'Copy density': 'ઘનતા કૉપી કરો',
  'Could not copy. Press and hold the number to copy it.':
    'કૉપી થઈ શક્યું નહીં. નંબર કૉપી કરવા માટે તેને દબાવી રાખો.',
  'Invoice number': 'ઇનવોઇસ નંબર',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ના ઇનવોઇસમાંથી. અમે અહીં કંઈ તપાસતા નથી.',
  '{n} more lines on the invoice': 'ઇનવોઇસ પર વધુ {n} લાઇન',
  '1 more line on the invoice': 'ઇનવોઇસ પર વધુ 1 લાઇન',
  'Tanker number not recorded': 'ટેન્કર નંબર નોંધાયો નથી',
  "We marked this tanker as received on IndianOil's portal for you.":
    'અમે તમારા માટે IndianOil ના પોર્ટલ પર આ ટેન્કર મળ્યું તરીકે માર્ક કર્યું છે.',
  'The portal shows {n} short.': 'પોર્ટલ પર {n} ઓછું દેખાય છે.',
  'The portal shows this tanker came short.': 'પોર્ટલ પર આ ટેન્કર ઓછું આવ્યું દેખાય છે.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'અમે આ ટેન્કર મળ્યું તરીકે માર્ક કર્યું. અમે પોર્ટલનો ઓછા આવેલ આંકડો વાંચી શક્યા નહીં, એટલે મહેરબાની કરીને પોર્ટલ તપાસો.',
  Entered: 'દાખલ કર્યું',
  'Condition entered': 'સ્થિતિ દાખલ કરી',
  'No shortage': 'કોઈ ઘટ નથી',
  'Short {n}': 'ઓછું {n}',
  'See the portal': 'પોર્ટલ જુઓ',
  "We could not read the portal's shortage figure. Check the portal.":
    'અમે પોર્ટલનો ઓછા આવેલ આંકડો વાંચી શક્યા નહીં. પોર્ટલ તપાસો.',
  'Speak to your IndianOil sales officer': 'તમારા IndianOil સેલ્સ ઓફિસર સાથે વાત કરો',
  "Received: the tanker is marked as received on IndianOil's portal":
    'મળ્યું: ટેન્કર IndianOil ના પોર્ટલ પર મળ્યું તરીકે માર્ક કરેલું છે',
  'Short: the portal shows litres short': 'ઓછું: પોર્ટલ પર લિટર ઓછા દેખાય છે',
  "MDG's team entered this for you.": 'MDG ટીમે આ તમારા માટે દાખલ કર્યું છે.',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG એ વાહનનું નિરીક્ષણ કર્યું નથી અને કોઈ ક્લેમ ફાઇલ કર્યો નથી.',
  'For any change, speak to your IndianOil sales officer.':
    'કોઈ પણ ફેરફાર માટે તમારા IndianOil સેલ્સ ઓફિસર સાથે વાત કરો.',
  'Tanker came short by {n}': 'ટેન્કર {n} ઓછું આવ્યું',
  'Tanker came short': 'ટેન્કર ઓછું આવ્યું',
  'Speak to your IndianOil sales officer.': 'તમારા IndianOil સેલ્સ ઓફિસર સાથે વાત કરો.',
  'Tanker receipt: check the shortage on the portal': 'ટેન્કર રિસીપ્ટ: પોર્ટલ પર ઓછું આવેલ તપાસો',
  'We could not read the shortage figure. We are looking too.':
    'અમે ઓછા આવેલ આંકડો વાંચી શક્યા નહીં. અમે પણ તપાસી રહ્યા છીએ.',
  'Tanker {v}: received, no shortage': 'ટેન્કર {v}: મળ્યું, ઓછું નથી',
  'Tanker {v}: {n} short': 'ટેન્કર {v}: {n} ઓછું',
  'Tanker {v}: check the portal for shortage': 'ટેન્કર {v}: ઓછા આવેલ માટે પોર્ટલ તપાસો',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ટેન્કર રિસીપ્ટ (IndianOil પોર્ટલ પર સ્વીકાર્યું)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG ટીમે આ ડીલરના કહેવા પ્રમાણે દાખલ કર્યું છે. MDG એ વાહનનું નિરીક્ષણ કર્યું નથી અને કોઈ ક્લેમ ફાઇલ કર્યો નથી.',
  Missed: 'ચૂકી ગયું',
  Open: 'ખુલ્લું',
  'All {n} water checks are done.': 'પાણીની બધી {n} તપાસ થઈ ગઈ છે.',
  'Water was checked in {done} of {total} windows.':
    '{total} માંથી {done} સમયગાળામાં પાણીની તપાસ થઈ.',
  'So far {done} of {total}. The day is not over.':
    'અત્યાર સુધી {total} માંથી {done}. દિવસ હજી પૂરો થયો નથી.',
  'The list of checks for this day is empty.': 'આ દિવસ માટે તપાસની યાદી ખાલી છે.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 સમયગાળો નોંધાય તે પહેલાં બંધ થઈ ગયો. સમયગાળો ફક્ત તેના પોતાના સમયમાં જ નોંધી શકાય, એટલે હવે તે થઈ શકતો નથી. તમારે કંઈ કરવાની જરૂર નથી. અમે તેનું કારણ તપાસી રહ્યા છીએ.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} સમયગાળા નોંધાય તે પહેલાં બંધ થઈ ગયા. સમયગાળો ફક્ત તેના પોતાના સમયમાં જ નોંધી શકાય, એટલે હવે તે થઈ શકતા નથી. તમારે કંઈ કરવાની જરૂર નથી. અમે તેનું કારણ તપાસી રહ્યા છીએ.',
  'This is not final. It can change until the day ends.':
    'આ અંતિમ નથી. દિવસ પૂરો થાય ત્યાં સુધી તે બદલાઈ શકે છે.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} તમારા પોતાના સ્ટાફે નોંધ્યા, બાકીના અમારી સેવાએ.',
  'Last checked {when}': 'છેલ્લે તપાસ્યું {when}',
  'Pump hours {from} to {to}': 'પંપનો સમય {from} થી {to}',
  'Pump open round the clock': 'પંપ આખો દિવસ-રાત ખુલ્લો રહે છે',
  'Pump hours are not on the portal': 'પોર્ટલ પર પંપનો સમય નથી',
  'Time windows of the day': 'દિવસના સમયગાળા',
  'so far': 'અત્યાર સુધી',
  'done, {n} missed': 'થઈ ગયું, {n} ચૂકી ગયા',
  '1 water check was missed': 'પાણીની 1 તપાસ ચૂકી ગઈ',
  '{n} water checks were missed': 'પાણીની {n} તપાસ ચૂકી ગઈ',
  'It cannot be recorded now. You do not need to do anything.':
    'તે હવે નોંધી શકાતી નથી. તમારે કંઈ કરવાની જરૂર નથી.',
  'Check windows': 'તપાસના સમયગાળા',
  '1 missed': '1 ચૂકી ગઈ',
  '{n} missed': '{n} ચૂકી ગઈ',
  'Daily sales (DSR)': 'દૈનિક વેચાણ (DSR)',
  'See sales report': 'વેચાણ રિપોર્ટ જુઓ',
  'Stock variation': 'સ્ટોક વેરિએશન',
  'See stock variation': 'સ્ટોક વેરિએશન જુઓ',
  'Tank stock': 'ટાંકીનો સ્ટોક',
  'See tank stock': 'ટાંકીનો સ્ટોક જુઓ',
  'Next tanker plan': 'આગામી ટેન્કર પ્લાન',
  'See next tanker plan': 'આગામી ટેન્કર પ્લાન જુઓ',
  'Tanker density': 'ટેન્કરની ઘનતા',
  'See tanker density': 'ટેન્કરની ઘનતા જુઓ',
  'Tanker receipt': 'ટેન્કર રસીદ',
  'See tanker receipt': 'ટેન્કર રસીદ જુઓ',
  'Fuel order': 'ફ્યુઅલ ઓર્ડર',
  'See fuel order': 'ફ્યુઅલ ઓર્ડર જુઓ',
  'Credit & DOD': 'ક્રેડિટ અને DOD',
  'See Credit & DOD': 'ક્રેડિટ અને DOD જુઓ',
  'Other ledger entries': 'ખાતાની બીજી એન્ટ્રી',
  'See other ledger entries': 'ખાતાની બીજી એન્ટ્રી જુઓ',
  'Calibration subsidy': 'કેલિબ્રેશન સબસિડી',
  'See calibration subsidy': 'કેલિબ્રેશન સબસિડી જુઓ',
  'Water checks': 'પાણીની તપાસ',
  'See water checks': 'પાણીની તપાસ જુઓ',
  'Supply status': 'સપ્લાયની સ્થિતિ',
  'See supply status': 'સપ્લાયની સ્થિતિ જુઓ',
  'See DU OTP': 'DU OTP જુઓ',
  'Declaration filed': 'ડિક્લેરેશન ફાઇલ કર્યું',
  'See declaration filed': 'ફાઇલ કરેલું ડિક્લેરેશન જુઓ',
  'Mock drill': 'મોક ડ્રિલ',
  'See mock drill': 'મોક ડ્રિલ જુઓ',
  'Electrical audit': 'ઇલેક્ટ્રિકલ ઓડિટ',
  'See electrical audit': 'ઇલેક્ટ્રિકલ ઓડિટ જુઓ',
  'Papers running out': 'દસ્તાવેજો પૂરા થવા આવ્યા છે',
  'See papers running out': 'પૂરા થવા આવેલા દસ્તાવેજો જુઓ',
  'News from MDG': 'MDG તરફથી સમાચાર',
  'Open news from MDG': 'MDG તરફથી સમાચાર ખોલો',
  'Sales & stock': 'વેચાણ અને સ્ટોક',
  Tanker: 'ટેન્કર',
  Money: 'પૈસા',
  'Water & supply': 'પાણી અને સપ્લાય',
  'Papers & filings': 'દસ્તાવેજો અને ફાઇલિંગ',
  All: 'બધા',
  Problem: 'સમસ્યા',
  'We are on it': 'અમે તેના પર કામ કરી રહ્યા છીએ',
  'All fine': 'બધું બરાબર',
  Info: 'માહિતી',
  Pending: 'બાકી',
  'Carried forward': 'આગળ લઈ જવાયું',
  confirmed: 'પુષ્ટિ થઈ',
  'Daily target': 'રોજનું લક્ષ્ય',
  'Confirmation screenshots': 'પુષ્ટિના સ્ક્રીનશૉટ',
  Confirmation: 'પુષ્ટિ',
  Day: 'દિવસ',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. પત્ર ડાઉનલોડ કરો અને તેની પ્રિન્ટ કાઢો.\n2. તેના પર સહી કરો અને તમારો સિક્કો લગાવો.\n3. નીચેના બટનથી સહી કરેલા પત્રનો ફોટો અથવા સ્કેન અહીં મોકલો.\nપ્રિન્ટર નથી? અહીં જવાબ આપો અને અમારી ટીમ મદદ કરશે.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en} માટે તમારા કેલિબ્રેશન સબસિડી ક્લેમને તમારી સહીવાળો પત્ર જોઈએ. અમે તમારા માટે પત્ર બનાવી દીધો છે — તે આ મેસેજ સાથે જોડેલો છે.\n{en2}',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'યાદ અપાવીએ છીએ — અમે હજી કેલિબ્રેશન ક્લેમ ({en}) માટે તમારા સહી કરેલા પત્રની રાહ જોઈ રહ્યા છીએ.\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'મહેરબાની કરીને સહી કરેલો કેલિબ્રેશન ક્લેમ પત્ર ({en}) ફરીથી મોકલો. {reason}\n{en2}',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul પરથી PDF ડાઉનલોડ કરો, પછી નીચે “ફાઇલ પસંદ કરો” દબાવો અને તે PDF પસંદ કરો. કાગળનો ફોટો ઉપયોગમાં લઈ શકાશે નહીં.',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'તમારા વાર્ષિક કેલિબ્રેશન સબસિડી ક્લેમ માટે, તમારું કેલિબ્રેશન પ્રમાણપત્ર અને ફીની રસીદ ડાઉનલોડ કરવા અમને તમારું eMaaptaul (બિહાર વજન અને માપ) લૉગિન જોઈએ. તે નીચે ભરો.\nપાસવર્ડ ભૂલી ગયા? “પાસવર્ડ ભૂલી ગયા” દબાવો અને તમારા રજીસ્ટર્ડ મોબાઇલ પર આવેલા OTP થી અમે તેને રીસેટ કરી દઈશું.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat માં તમારું સ્વાગત છે.\n\nપેટ્રોલ પંપ ખોલવા વિશે અહીં કોઈ પણ પ્રશ્ન પૂછો: જમીન, અંતરના નિયમો, લાઇસન્સ, ડીલરની પસંદગી, બાંધકામ અને શરૂઆત. જવાબો ઓઇલ કંપનીઓ અને સરકારના સત્તાવાર નિયમ પુસ્તકોમાંથી આવે છે. તે સામાન્ય માર્ગદર્શન છે, મંજૂરી નથી: ઓઇલ કંપની, PESO અને હાઇવે ઓથોરિટી નક્કી કરે છે.\n\nખાસ સેલ ચાલુ છે: Kavach Shuruaat મર્યાદિત સમય માટે મફત છે. ચૂકવવાનું કંઈ નથી, અને તમે હમણાં જ પૂછવાનું શરૂ કરી શકો છો.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat માં તમારું સ્વાગત છે.\n\nપેટ્રોલ પંપ ખોલવા વિશે અહીં કોઈ પણ પ્રશ્ન પૂછો: જમીન, અંતરના નિયમો, લાઇસન્સ, ડીલરની પસંદગી, બાંધકામ અને શરૂઆત. જવાબો ઓઇલ કંપનીઓ અને સરકારના સત્તાવાર નિયમ પુસ્તકોમાંથી આવે છે. તે સામાન્ય માર્ગદર્શન છે, મંજૂરી નથી: ઓઇલ કંપની, PESO અને હાઇવે ઓથોરિટી નક્કી કરે છે.\n\nપ્લાન માસિક છે, અને પહેલું પેમેન્ટ થતાં જ તે શરૂ થાય છે. પેમેન્ટની વિગતો તમારા WhatsApp અને SMS પર મોકલી દીધી છે.{en}',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'યાદ અપાવીએ છીએ — અમને તમારો છેલ્લો નિરીક્ષણ રિપોર્ટ હજી મળ્યો નથી. તેના વગર તમારી સ્ટોક વેરિએશન શીટ બની શકતી નથી, અને તમારી સેવાઓ તે પછી જ શરૂ થાય છે.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'તમારી સ્ટોક વેરિએશન શીટ બનાવવા માટે અમને તમારો છેલ્લો નિરીક્ષણ રિપોર્ટ જોઈએ — પેટ્રોલ પંપના છેલ્લા નિરીક્ષણ પછી HPCL અધિકારીએ તમને આપેલો કાગળ.\n{en}\n{en2}\nરિપોર્ટ આવ્યા પછી જ તમારી સેવાઓ શરૂ થાય છે.',
  'SAFETY DECLARATION': 'સેફ્ટી ડિક્લેરેશન',
  'WASHROOM CLEANLINESS': 'વૉશરૂમ સ્વચ્છતા',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP એક્નોલેજમેન્ટ',
  'SUPPLY IS STOPPED': 'સપ્લાય બંધ છે',
  'ACKNOWLEDGEMENT PENDING': 'એક્નોલેજમેન્ટ બાકી',
  'EMERGENCY NUMBERS': 'ઇમરજન્સી નંબર',
  'OTHER MOVEMENTS': 'અન્ય હિલચાલ',
  'RO SUPPLY STATUS': 'RO સપ્લાય સ્થિતિ',
  'PENDING WORK': 'બાકી કામ',
  '{n1} NOT CLEAR': '{n1} ક્લિયર નથી',
  'ALL CLEAR': 'બધું ક્લિયર',
  'STATUS UNCLEAR': 'સ્થિતિ સ્પષ્ટ નથી',
  'TANKER DENSITY': 'ટેન્કરની ઘનતા',
  'TANKER NUMBER': 'ટેન્કર નંબર',
  INVOICE: 'ઇનવોઇસ',
  DENSITY: 'ઘનતા',
  'WATER INGRESS TESTING': 'પાણી ઘૂસવાની ચકાસણી',
  COMPLIANCE: 'પાલન',
  'WINDOWS RECORDED': 'નોંધાયેલા સમય-ગાળા',
  MISSED: 'ચૂકી ગયેલા',
  'OPERATING HOURS': 'કામકાજના કલાકો',
  'LAST CHECKED': 'છેલ્લે તપાસ્યું',
  'TIME SLOT': 'સમયનો ગાળો',
  'WATER INGRESS': 'પાણી ઘૂસવું',
  'UPDATED ON': 'અપડેટ થયું',
  'ON PORTAL': 'પોર્ટલ પર',
  'SHORT {n}': 'ઓછું {n}',
  SHORT: 'ઓછું',
  FILED: 'ફાઇલ કર્યું',
  'Add your manager': 'તમારા મેનેજરને ઉમેરો',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'તમારી ટીમ માં નામ, મોબાઇલ નંબર અને અસ્થાયી પાસવર્ડ સાથે તમારા મેનેજરને ઉમેરો; તેઓ પહેલા લૉગિન વખતે પોતાનો પાસવર્ડ પસંદ કરે છે. એક પેટ્રોલ પંપમાં એકથી વધુ મેનેજર હોઈ શકે છે.',
  'Adding your manager': 'તમારા મેનેજરને ઉમેરી રહ્યા છીએ',
  'Settings, then Your team': 'સેટિંગ્સ, પછી તમારી ટીમ',
  'Name, mobile, temporary password': 'નામ, મોબાઇલ, અસ્થાયી પાસવર્ડ',
  'The manager signs in': 'મેનેજર લૉગિન કરે છે',
  'Choosing a new password': 'નવો પાસવર્ડ પસંદ કરવો',
  'The manager chat': 'મેનેજરની ચેટ',
  'More than one manager': 'એકથી વધુ મેનેજર',
  'Any question': 'કોઈપણ પ્રશ્ન',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'રોજિંદી એપની ઓળખ: આજનું પેજ, ત્રણ બટન, અમારી ટીમ સાથે તમારી ચેટ અને સેટઅપ પટ્ટી, પ્રશ્ન પૂછવા, ફોટો મોકલો બટન, રિપોર્ટ બટન, રિપોર્ટ્સ બટન, સેટિંગ્સ અને પાર્ટનર ઉમેરવા.',
  Welcome: 'સ્વાગત છે',
  'The app opens on Today': 'એપ આજે પેજ પર ખુલે છે',
  'The three buttons at the bottom': 'નીચેના ત્રણ બટન',
  'Chat: straight to our team': 'ચેટ: સીધી અમારી ટીમ સાથે',
  'The strip at the top and the setup video': 'ઉપરની પટ્ટી અને સેટઅપ વીડિયો',
  'Type or speak': 'લખો અથવા બોલો',
  'When you need a person, and where your question stands':
    'જ્યારે તમને માણસની જરૂર હોય, અને તમારો પ્રશ્ન ક્યાં પહોંચ્યો છે',
  'When MDG asks you for something': 'જ્યારે MDG તમારી પાસે કંઈક માંગે',
  'The report button': 'રિપોર્ટ બટન',
  'The Reports button and your pump today': 'રિપોર્ટ્સ બટન અને આજે તમારો પેટ્રોલ પંપ',
  Settings: 'સેટિંગ્સ',
  'Add your partner as another owner': 'તમારા પાર્ટનરને બીજા માલિક તરીકે ઉમેરો',
  'Name, mobile and password, then send the invite': 'નામ, મોબાઇલ અને પાસવર્ડ, પછી આમંત્રણ મોકલો',
  'In short': 'ટૂંકમાં',
  'Reports and chat basics': 'રિપોર્ટ અને ચેટની મૂળ વાતો',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'રોજિંદી ચેટની મૂળ વાતો: રિપોર્ટ બટન, Share, જૂના રિપોર્ટ, તમે મોકલેલા ફોટા, શોધ, વૉઇસ નોટ, કૅપ્શન સાથે ફોટો અથવા કાગળ, અને ચેટના નામ નીચેની લાઇન.',
  'The report button: opens in the app': 'રિપોર્ટ બટન: એપમાં જ ખુલે છે',
  'Share and Close': 'Share અને બંધ કરો',
  'Older reports: the Reports button': 'જૂના રિપોર્ટ: રિપોર્ટ્સ બટન',
  'Photos you sent: media, links and docs': 'તમે મોકલેલા ફોટા: મીડિયા, લિંક અને દસ્તાવેજો',
  'Find by a word: Search': 'શબ્દથી શોધો: શોધ',
  'A voice note: hold the mic': 'વૉઇસ નોટ: માઇક દબાવી રાખો',
  'A voice note, hands-free: tap the mic once': 'વૉઇસ નોટ, હાથ વગર: માઇક એક વાર દબાવો',
  'A photo or a paper, with a caption': 'કૅપ્શન સાથે ફોટો અથવા કાગળ',
  'Where your question stands: the line under the name':
    'તમારો પ્રશ્ન ક્યાં પહોંચ્યો છે: નામ નીચેની લાઇન',
  'If you get stuck, write in the chat': 'જો અટકી જાઓ, તો ચેટમાં લખો',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store પરથી ઇન્સ્ટૉલ કરો, એપમાં તમારો પેટ્રોલ પંપ રજીસ્ટર કરો (નામ, મોબાઇલ, પાસવર્ડ, સાઇટનો પ્રકાર, SAP કોડ, શરતો), એકાઉન્ટ તરત ન ખુલે તો શું દેખાય છે, લૉગિન કરવું, પાસવર્ડ ભૂલી જાઓ તો કોડ, અને સૂચનાઓ ચાલુ કરવી.',
  'Just three steps': 'બસ ત્રણ પગલાં',
  'Install the app': 'એપ ઇન્સ્ટૉલ કરો',
  'First time: register': 'પહેલી વાર: નોંધણી કરો',
  'If the account does not open at once': 'જો ખાતું તરત ન ખૂલે',
  'Already registered: sign in': 'પહેલેથી રજીસ્ટર છે: લૉગિન કરો',
  'Forgot your password?': 'પાસવર્ડ ભૂલી ગયા?',
  'Press Sign in': 'લૉગિન દબાવો',
  'Allow notifications': 'સૂચના ચાલુ કરો',
  'The app is running': 'એપ ચાલુ છે',
  'If you need help': 'જો તમને મદદ જોઈએ',
  'Send your last inspection report': 'તમારો છેલ્લો નિરીક્ષણ રિપોર્ટ મોકલો',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL પેટ્રોલ પંપ: લૉગિન પછી MDG ચેટમાં છેલ્લો નિરીક્ષણ રિપોર્ટ માંગે છે. કયું પાનું, તેને ફોટો કે PDF તરીકે કેવી રીતે મોકલવો, પાછો આવે તો શું કરવું, અને સેવાઓ તે પછી જ કેમ શરૂ થાય છે',
  'After the HPCL login, MDG asks for the report': 'HPCL લૉગિન પછી MDG રિપોર્ટ માંગે છે',
  'The paper HPCL’s officer gave you': 'HPCL ના અધિકારીએ આપેલો કાગળ',
  'The page with the date, time, meters and tanks': 'તારીખ, સમય, મીટર અને ટાંકીઓ વાળું પાનું',
  'Send photo, or Choose file for a PDF': 'ફોટો મોકલો, અથવા PDF માટે ફાઇલ પસંદ કરો',
  'The whole page, a clear photo; + for more pages': 'આખું પાનું, સ્પષ્ટ ફોટો; વધુ પાના માટે +',
  'Sent, MDG is checking': 'મોકલાઈ ગયું, MDG તપાસ કરી રહ્યું છે',
  'Not clear? Send it again, then Received': 'સ્પષ્ટ નથી? ફરી મોકલો, પછી મળ્યું',
  'The services start only after the report': 'સેવાઓ રિપોર્ટ પછી જ શરૂ થાય છે',
  'We remind you; ask anything in the chat': 'અમે યાદ અપાવીએ છીએ; ચેટમાં કંઈ પણ પૂછો',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG ચેટમાં Kavach કામનો ફોટો માંગે છે: ફોટો મોકલો દબાવો, સ્પષ્ટ ફોટો લો, MDG ની ટીમ તપાસ કરે છે અને જો કંઈ ખૂટતું હોય તો કારણ સાથે પાછો મોકલે છે.',
  'MDG asks for the photo here': 'MDG ફોટો અહીં માંગે છે',
  'How to take a clear photo': 'સ્પષ્ટ ફોટો કેવી રીતે લેવો',
  "MDG's team checks it": 'MDG ની ટીમ તપાસ કરે છે',
  'If something is missing': 'જો કંઈ ખૂટતું હોય',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "પેટ્રોલ પંપ ખોલવાનું વિચારી રહ્યા છો? એપ મેળવવી, 'હું પેટ્રોલ પંપ ખોલવા માંગુ છું' પસંદ કરવું, ટૂંકું ફોર્મ, ₹199 + GST નો માસિક પ્લાન (પેમેન્ટની વિગતો WhatsApp અને SMS પર), ચેટમાં કંઈ પણ પૂછવું, પ્લાનનું પાનું, અને Dealer Kavach માં જવું.",
  'Planning a petrol pump?': 'પેટ્રોલ પંપ ખોલવાનું વિચારો છો?',
  'Get the app': 'એપ મેળવો',
  'Choose on the first screen': 'પહેલી સ્ક્રીન પર પસંદ કરો',
  'The short form': 'ટૂંકું ફૉર્મ',
  'State, district and a few easy questions': 'રાજ્ય, જિલ્લો અને થોડા સહેલા પ્રશ્નો',
  '₹199 + GST a month, details on WhatsApp and SMS': 'મહિને ₹199 + GST, વિગતો WhatsApp અને SMS પર',
  'Get the payment details again': 'પેમેન્ટની વિગતો ફરીથી મેળવો',
  'Ask anything in the chat': 'ચેટમાં કંઈ પણ પૂછો',
  'Answers based on the rule books': 'નિયમ પુસ્તકો પર આધારિત જવાબો',
  'Hindi or English, any time': 'હિન્દી કે અંગ્રેજી, ગમે ત્યારે',
  'Your plan page': 'તમારા પ્લાનનું પાનું',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "પેટ્રોલ પંપ ખોલવાનું વિચારી રહ્યા છો? 'હું પેટ્રોલ પંપ ખોલવા માંગુ છું' પસંદ કરવું, ટૂંકું ફોર્મ, ₹199 + GST નો માસિક પ્લાન (પેમેન્ટની વિગતો WhatsApp અને SMS પર), ચેટમાં કંઈ પણ પૂછવું, પ્લાનનું પાનું, અને Dealer Kavach માં જવું.",
  "The manager's first day": 'મેનેજરનો પહેલો દિવસ',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'નવા મેનેજર માટે: લૉગિન કરો (રજીસ્ટર ન કરો), તમારો પોતાનો પાસવર્ડ, આજનું પાનું, મેનેજર ચેટ, રિપોર્ટનું બટન, ફોટો કે કાગળ મોકલવો, અને સેટિંગ્સ.',
  'Sign in (do not register)': 'લૉગિન કરો (રજીસ્ટર ન કરો)',
  'Choose your own password': 'તમારો પોતાનો પાસવર્ડ પસંદ કરો',
  'The Today page and the three buttons': 'આજનું પેજ અને ત્રણ બટન',
  'Your one chat: the Manager chat': 'તમારી એક ચેટ: મેનેજર ચેટ',
  'When MDG asks for a photo or a paper': 'જ્યારે MDG ફોટો કે દસ્તાવેજ માંગે',
  'Settings: account, language, help videos': 'સેટિંગ્સ: એકાઉન્ટ, ભાષા, હેલ્પ વીડિયો',
  'How to send MDG your papers and licences': 'MDG ને તમારા દસ્તાવેજો અને લાઇસન્સ કેવી રીતે મોકલવા',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG ચેટમાં દસ્તાવેજ માંગે છે: ફોટો કે PDF મોકલો, અને કોઈ દસ્તાવેજ પૂરો થવાનો હોય તે પહેલાં MDG તમને યાદ અપાવે છે',
  'MDG keeps your papers and licences': 'MDG તમારા દસ્તાવેજો અને લાઇસન્સ સાચવે છે',
  'We ask for a paper in the chat': 'અમે ચેટમાં દસ્તાવેજ માંગીએ છીએ',
  'Tap Send photo, take a clear photo': 'ફોટો મોકલો દબાવો, સ્પષ્ટ ફોટો લો',
  'Sent, then received': 'મોકલ્યો, પછી મળી ગયો',
  'Photo not clear? Send it again': 'ફોટો સ્પષ્ટ નથી? ફરીથી મોકલો',
  'We remind you before the date runs out': 'તારીખ પૂરી થાય તે પહેલાં અમે યાદ અપાવીએ છીએ',
  'Any question, ask in chat': 'કોઈ પણ સવાલ, ચેટમાં પૂછો',
  'Payments & receipts: your bills, receipts and GST invoices':
    'પેમેન્ટ અને રસીદો: તમારાં બિલ, રસીદો અને GST ઇનવોઇસ',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'તમારાં બિલ એપમાં ક્યાં છે: સેટિંગ્સમાં પેમેન્ટ અને રસીદો (ફક્ત માલિક માટે), દરેક બિલ ક્યાં પહોંચ્યું છે, પૂરા થયેલા બિલની રસીદ, અને તેનું GST ઇનવોઇસ ખોલવું અને ડાઉનલોડ કરવું.',
  'Settings → Payments & receipts (owner only)': 'સેટિંગ્સ → પેમેન્ટ અને રસીદો (ફક્ત માલિક માટે)',
  'Your bills and where each one stands': 'તમારાં બિલ અને દરેક ક્યાં પહોંચ્યું છે',
  'Open a bill that is done: the receipt': 'પૂરું થયેલું બિલ ખોલો: રસીદ',
  'The GST invoice and Download': 'GST ઇનવોઇસ અને ડાઉનલોડ',
  'If the invoice says it is being prepared': 'જો ઇનવોઇસ કહે કે તે તૈયાર થઈ રહ્યું છે',
  'Adding a warrior': 'વોરિયર ઉમેરવો',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'તમારા પેટ્રોલ પંપ પર કામ કરતા લોકોને (વોરિયર) એપમાં ઉમેરો: નામ લખો, ઈચ્છો તો ફોન અને ભૂમિકા લખો, પછી સેવ કરો',
  'Who the warriors are': 'વોરિયર કોણ છે',
  'Tap Add warrior': 'વોરિયર ઉમેરો દબાવો',
  "Type the warrior's name": 'વોરિયરનું નામ લખો',
  'Phone and role (optional)': 'ફોન અને ભૂમિકા (વૈકલ્પિક)',
  'Save the warrior': 'વોરિયર સેવ કરો',
  'The warrior is added': 'વોરિયર ઉમેરાઈ ગયો',
  'Adding more warriors': 'વધુ વોરિયર ઉમેરવા',
  'Giving staff points and submitting them': 'સ્ટાફને પોઈન્ટ આપવા અને સબમિટ કરવા',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'વૉરિયર્સ અને પોઇન્ટ્સ માં: કોણે કામ કર્યું અને શું કર્યું તે પસંદ કરો (દરેક લાઇન પર પોઇન્ટ્સ છે), તેને યાદીમાં ઉમેરો, પછી કામના કાગળના ફોટો સાથે સબમિટ કરો. સબમિટ કર્યા પછી પોઇન્ટ્સ બોર્ડમાં જોડાય છે; સબમિટ કરેલી યાદી એપમાં બદલી શકાતી નથી.',
  'Give points: who did the work': 'પોઈન્ટ આપો: કામ કોણે કર્યું',
  'Pick what they did, the points beside each':
    'તેમણે શું કર્યું તે પસંદ કરો, દરેકની બાજુમાં પોઈન્ટ',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "જેમણે કામ કર્યું તે બધા, 'અન્ય' કામનું વર્ણન, યાદીમાં ઉમેરો",
  'Pending submission: the list waits': 'સબમિશન બાકી: યાદી રાહ જુએ છે',
  'Final submit, with a photo of the paper record': 'અંતિમ સબમિટ, કાગળના રેકોર્ડના ફોટા સાથે',
  'Points join the board once submitted': 'સબમિટ થયા પછી પોઈન્ટ બોર્ડમાં જોડાય છે',
  'Why we need your login': 'અમને તમારું લૉગિન કેમ જોઈએ',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'બિલનું સરનામું સેવ થતાં જ ચેટમાં આવતું લૉગિન બૉક્સ: બંને પોર્ટલ, SDMS અને IRAS, માટે યુઝર ID અને પાસવર્ડ, અને તે કેવી રીતે સુરક્ષિત રાખવામાં આવે છે.',
  'Both portal logins': 'બંને પોર્ટલના લૉગિન',
  'What each portal holds': 'દરેક પોર્ટલમાં શું હોય છે',
  "MDG's team works for you": 'MDG ની ટીમ તમારા માટે કામ કરે છે',
  'Everything arrives in this chat': 'બધું આ ચેટમાં આવે છે',
  'Your password is kept safe': 'તમારો પાસવર્ડ સુરક્ષિત રહે છે',
  'The login box': 'લૉગિન બૉક્સ',
  'If you change the password': 'જો તમે પાસવર્ડ બદલો',
  'The portal login box for BPCL and HPCL pumps':
    'BPCL અને HPCL પેટ્રોલ પંપ માટે પોર્ટલ લૉગિન બૉક્સ',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'બિલ પછી તરત ચેટમાં આવતું બૉક્સ: BPCL પેટ્રોલ પંપ માટે BPCL પોર્ટલ અને BROMA/eConnect, HPCL પેટ્રોલ પંપ માટે HPCL પોર્ટલ; તેને ભરવું, સેવ કરવું, અને પાસવર્ડ બદલાય ત્યારે શું કરવું.',
  'Right after the bill, the box arrives in the chat': 'બિલ પછી તરત ચેટમાં બૉક્સ આવે છે',
  'Which portals: BPCL two, HPCL one': 'કયા પોર્ટલ: BPCL ના બે, HPCL નું એક',
  'Fill in the user ID and password, then Save': 'યુઝર ID અને પાસવર્ડ ભરો, પછી સેવ કરો',
  'Kept safe, never shown in the chat': 'સુરક્ષિત રાખીએ છીએ, ચેટમાં ક્યારેય બતાવતા નથી',
  'All logins in: the strip moves on': 'બધા લૉગિન આવી ગયા: પટ્ટી આગળ વધે છે',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL પંપ: પછી છેલ્લા નિરીક્ષણ રિપોર્ટનો ફોટો',
  'Password changed? Press Change': 'પાસવર્ડ બદલાયો? બદલો દબાવો',
  'Settings: profile, password, language and log out':
    'સેટિંગ્સ: પ્રોફાઇલ, પાસવર્ડ, ભાષા અને લૉગ આઉટ',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'સેટિંગ્સમાં શું છે અને તેનો ઉપયોગ કેવી રીતે કરવો: તમારી પ્રોફાઇલ, પાસવર્ડ બદલવો, ભાષા બદલવી, સૂચનાઓની લાઇન (ચાલુ, બંધ, હજી ચાલુ કર્યું નથી), એકથી વધુ પેટ્રોલ પંપ હોય તો પંપ બદલવો, અને લૉગ આઉટ કરવું.',
  'Open Settings and see your profile': 'સેટિંગ્સ ખોલો અને તમારી પ્રોફાઇલ જુઓ',
  'Change your password: Account': 'તમારો પાસવર્ડ બદલો: એકાઉન્ટ',
  'Change the language': 'ભાષા બદલો',
  'The notifications row': 'સૂચના વાળી પંક્તિ',
  'More than one pump: Switch pump': 'એક કરતાં વધુ પંપ: પંપ બદલો',
  'Log out': 'લૉગ આઉટ',
  'Your setup, step by step': 'તમારું સેટઅપ, પગલે પગલે',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'આ ચેટમાં સેટઅપના પાંચ પગલાં: કંપની, બિલનું સરનામું, પેમેન્ટ, લૉગિન, શરૂઆત. બિલનું સરનામું સેવ થતાં બિલ આવે છે, અને પેમેન્ટની રાહ કોઈ જોતું નથી: લૉગિનનું પગલું તરત ખુલે છે. અટવાઈ ગયા? અમારી ટીમ ફોન પર તમારી સાથે પગલું ભરી આપે છે.',
  'You are registered': 'તમે રજિસ્ટર થઈ ગયા છો',
  'The strip at the top': 'ઉપરની પટ્ટી',
  'Step 1: Company': 'પગલું 1: કંપની',
  'Step 2: Bill address': 'પગલું 2: બિલનું સરનામું',
  'Step 3: Payment': 'પગલું 3: પેમેન્ટ',
  'Step 4: Logins': 'પગલું 4: લૉગિન',
  'Last step: Start': 'છેલ્લું પગલું: શરૂ કરો',
  'If a step waits or you get stuck': 'કોઈ પગલું અટકે કે તમે અટવાઈ જાઓ તો',
  'Credit & DOD: how much to deposit, and by when':
    'Credit અને DOD: કેટલું જમા કરવું, અને ક્યાં સુધીમાં',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'જમા કરવાની રકમ અને ક્યાં સુધીમાં: આજેના પાના પર બાકીની ટાઇલ, પછી રકમ, તારીખ, બાકી દિવસો અને ક્રેડિટ લિમિટની રિંગ સાથેનો રિપોર્ટ.',
  'How much to deposit, and by when': 'કેટલું જમા કરવું, અને ક્યાં સુધીમાં',
  'The amount, the date, the days left': 'રકમ, તારીખ, બાકી દિવસો',
  'Your credit limit: used and left': 'તમારી ક્રેડિટ લિમિટ: વપરાયેલી અને બાકી',
  'Nothing to work out': 'કોઈ હિસાબ કરવાની જરૂર નથી',
  'To start: your SDMS login': 'શરૂઆત માટે: તમારું SDMS લૉગિન',
  'Ask it like this': 'આ રીતે પૂછો',
  'Daily Sales Report (DSR)': 'દૈનિક વેચાણ રિપોર્ટ (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'દૈનિક વેચાણ રિપોર્ટ (DSR): આજે પેજ પરનું વેચાણ ટાઇલ, એપમાં ખુલતો રિપોર્ટ (વેચાણ, સ્ટોક, મળેલું, રજીસ્ટરનું પોતાનું ટેબલ), ચેટમાં રિપોર્ટ બટન, અને ચેટમાં તમે શું પૂછી શકો.',
  'The sales tile on Today': 'આજે પેજ પરનું વેચાણ ટાઇલ',
  'The report: sales, stock, received': 'રિપોર્ટ: વેચાણ, સ્ટોક, મળેલું',
  "The register's own table": 'રજીસ્ટરનું પોતાનું ટેબલ',
  'The report button in the chat': 'ચેટમાં રિપોર્ટ બટન',
  'The team does the rest': 'બાકીનું ટીમ કરે છે',
  'Fuel orders from the chat': 'ચેટમાંથી ફ્યુઅલ ઓર્ડર',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'ચેટમાં ટેન્કર લોડનો ઓર્ડર આપો અને રદ કરો: અમે ફક્ત જે ખૂટે છે તે પૂછીએ છીએ, આખો ઓર્ડર તમને પાછો લખી બતાવીએ છીએ, અને તમારી હા પહેલાં કંઈ મૂકતા નથી.',
  'Order in the chat': 'ચેટમાં ઓર્ડર',
  'We ask only what is missing': 'અમે ફક્ત જે ખૂટે છે તે પૂછીએ છીએ',
  'Your own tanker or a hired one': 'તમારું પોતાનું ટેન્કર કે ભાડાનું',
  'The whole order is written back to you': 'આખો ઓર્ડર તમને પાછો લખી મોકલાય છે',
  'Nothing is placed without your yes': 'તમારી હા વિના કંઈ ઓર્ડર થતું નથી',
  'After the yes': 'હા પછી',
  'When a load is already in': 'જ્યારે લોડ આવી ગયો હોય',
  'The tanker number comes to the chat': 'ટેન્કરનો નંબર ચેટમાં આવે છે',
  'Cancelling, the same way': 'રદ કરવું, એ જ રીતે',
  'If the order is refused': 'જો ઓર્ડર નામંજૂર થાય',
  'Say it like this': 'આ રીતે કહો',
  'Load planner': 'લોડ પ્લાનર',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'આગલું ટેન્કર ક્યારે મંગાવવું: આજના પાનાનો આગલા ટેન્કરનો રિપોર્ટ અને ચેટનું બટન, આજે ઓર્ડર આપવો કે નહીં, કયું ફ્યુઅલ અને દરેક ખાનામાં કેટલું ભરાય, આવનારા દિવસોનો પ્લાન, અને ચેટમાં પૂછવું.',
  'When to order the next tanker': 'આગલું ટેન્કર ક્યારે મંગાવવું',
  'It goes with the daily sales report': 'તે રોજના વેચાણ રિપોર્ટ સાથે આવે છે',
  'The Next tanker button in the chat': 'ચેટમાં આગલું ટેન્કર બટન',
  'Order today or not': 'આજે ઓર્ડર આપવો કે નહીં',
  'Which fuel in each compartment': 'દરેક ખાનામાં કયું ફ્યુઅલ',
  'The plan for the coming days': 'આવનારા દિવસોનો પ્લાન',
  'Order by it': 'તેના આધારે ઓર્ડર આપો',
  'Stock in your tanks': 'તમારી ટાંકીઓમાં સ્ટોક',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'નવી સેવા: તમારી ટાંકીઓમાં કેટલું ફ્યુઅલ છે તે પૂછો. ચેટમાં ટાંકી સ્ટોક બટન, દરેક ટાંકીના ફ્યુઅલ અને પાણી સાથેનો રિપોર્ટ, રીડિંગનો સમય, અને માલિક તથા મેનેજર બંને પૂછી શકે છે.',
  'New: stock in your tanks': 'નવું: તમારી ટાંકીઓમાં સ્ટોક',
  'Ask in your own words': 'તમારા પોતાના શબ્દોમાં પૂછો',
  'Each tank, the water and the total': 'દરેક ટાંકી, પાણી અને કુલ',
  'The time of the reading': 'રીડિંગનો સમય',
  'Owners and the manager': 'માલિકો અને મેનેજર',
  'RO supply status': 'RO સપ્લાય સ્થિતિ',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'તમારા પેટ્રોલ પંપ પર સપ્લાય ખુલ્લો છે કે નહીં: આજે પર ધ્યાન આપવા જેવું કાર્ડ, સ્થિતિ અને ગેટ સાથેનો રિપોર્ટ, શું બાકી છે અને શું કરવું, જે બરાબર છે તેના પર ટિક, અને ચેટમાં પૂછવું.',
  'Is supply open or not': 'સપ્લાય ખુલ્લો છે કે નહીં',
  'It goes with the tank water checks': 'તે ટાંકીના પાણીની તપાસ સાથે આવે છે',
  'The report: the state at the top': 'રિપોર્ટ: ઉપર સ્થિતિ',
  'What is pending and what to do': 'શું બાકી છે અને શું કરવું',
  'What is fine has a tick': 'જે બરાબર છે તેના પર ટિક હોય છે',
  'Tank water checks': 'ટાંકીના પાણીની તપાસ',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ટાંકીમાં પાણીની તપાસ: દરેક તપાસનો પોતાનો સમય છે અને અમારી ટીમ તેને સમયસર ભરે છે; આજના પાનાની પાણીની ટાઇલ, આખા દિવસ સાથેનો રિપોર્ટ (નોંધાયેલી કે ચૂકી ગયેલી), પોર્ટલ લૉગિન, અને ચેટમાં પૂછવું.',
  'Every check has its own time': 'દરેક તપાસનો પોતાનો સમય હોય છે',
  'Our team files it on time': 'અમારી ટીમ તેને સમયસર ફાઇલ કરે છે',
  'The water tile on Today': 'આજે પર પાણીની ટાઇલ',
  "The report: the day's record": 'રિપોર્ટ: દિવસની નોંધ',
  'What it needs: the SDMS login': 'તેને શું જોઈએ: SDMS લૉગિન',
  'Reading your stock variation sheet': 'તમારી સ્ટોક વેરિએશન શીટ વાંચવી',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'રોજના રિપોર્ટ સાથે આવતો સ્ટોકના તફાવતનો રિપોર્ટ વાંચવો: કયું ફ્યુઅલ ઓછું કે બરાબર છે, માન્ય મર્યાદાની પટ્ટી અને તમે ક્યાં છો, માઇનસ અને પ્લસ, અને મર્યાદાની બહાર હો ત્યારે શું કરવું.',
  'The stock difference report': 'સ્ટોક તફાવત રિપોર્ટ',
  'On top: which fuel, and the mark': 'ઉપર: કયું ફ્યુઅલ, અને નિશાન',
  'The bar: the permitted band and where you are': 'પટ્ટી: માન્ય મર્યાદા અને તમે ક્યાં છો',
  'Minus is short, plus is over': 'માઇનસ એટલે ઓછું, પ્લસ એટલે વધારે',
  'What to do when it is outside the limit': 'મર્યાદાની બહાર હોય ત્યારે શું કરવું',
  'Tell the team in the chat': 'ચેટમાં ટીમને જણાવો',
  'Do not stay quiet': 'ચૂપ ન રહો',
  'What MDG does for your pump': 'MDG તમારા પેટ્રોલ પંપ માટે શું કરે છે',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG ની ટીમ પેટ્રોલ પંપ માટે દરરોજ શું કરે છે, એક નજરમાં: વેચાણનો રિપોર્ટ અને સ્ટોકનો તફાવત, ક્રેડિટ અને DOD, પાણીની તપાસ, ટેન્કર, સપ્લાય, કાગળ અને લાઇસન્સની યાદ અપાવણી, Kavach તપાસ. બધું આજના પાના, રિપોર્ટ બટન અને ચેટમાં.',
  "MDG's team does the daily work": 'MDG ની ટીમ રોજનું કામ કરે છે',
  'Everything comes to you': 'બધું તમારી પાસે આવે છે',
  'The sales report and the stock difference': 'વેચાણ રિપોર્ટ અને સ્ટોક તફાવત',
  'Water checks, on time': 'પાણીની તપાસ, સમયસર',
  'Tankers: the plan and the density': 'ટેન્કર: પ્લાન અને ઘનતા',
  'Whether supply is open': 'સપ્લાય ખુલ્લો છે કે નહીં',
  'Papers, licences and Kavach': 'દસ્તાવેજો, લાઇસન્સ અને Kavach',
  'Ask anything': 'કંઈ પણ પૂછો',
  "What's new in the app": 'એપમાં નવું શું છે',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'એપ હવે આજે પર ખુલે છે: તમારું કામ, ધ્યાન આપવા જેવું, આજે તમારો પેટ્રોલ પંપ. ચેટમાં રિપોર્ટ બટન જે રિપોર્ટને એપની અંદર ખોલે છે, શેર અને બંધ કરો, અને નીચે ત્રણ ટેબ: આજે, ચેટ, રિપોર્ટ.',
  'Your work, one at a time': 'તમારું કામ, એક પછી એક',
  'Needs a look': 'ધ્યાન આપવા જેવું',
  'Your pump today': 'આજે તમારો પેટ્રોલ પંપ',
  'The sales report table': 'વેચાણ રિપોર્ટનું ટેબલ',
  'The three tabs': 'ત્રણ ટેબ',
  'The letterhead for the letter of authorization': 'અધિકાર પત્ર માટે લેટરહેડ',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'MDG દરેક વર્ક પરમિટ સાથે આવતો ઑથોરાઇઝેશન લેટર લખે છે અને સબમિટ કરે છે; તમારે કંઈ સહી કરવાની નથી. પહેલી વાર લેટરહેડ પસંદ કરો: તમારી પોતાની કોરી શીટનો ફોટો, અથવા MDG નું પોતાનું. તમે એક જ વાર પસંદ કરો છો.',
  'MDG writes the letter, you sign nothing': 'MDG પત્ર લખે છે, તમારે કંઈ સહી કરવાની નથી',
  'Choose the letterhead, once': 'લેટરહેડ પસંદ કરો, એક જ વાર',
  'A photo of your own letterhead': 'તમારા પોતાના લેટરહેડનો ફોટો',
  "MDG's letterhead": 'MDG નું લેટરહેડ',
  'You choose only once': 'તમારે ફક્ત એક જ વાર પસંદ કરવાનું છે',
  'This outlet is not active any more.': 'આ પેટ્રોલ પંપ હવે ચાલુ નથી.',
  'This account is no longer active.': 'આ એકાઉન્ટ હવે ચાલુ નથી.',
  'That report just changed. Try again.': 'તે રિપોર્ટ હમણાં જ બદલાયો છે. ફરી પ્રયત્ન કરો.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'હવે ભરવા માટે કંઈ નથી: મહિનો બદલાઈ ગયો છે અને કુલ આંકડો આખા મહિનાનો છે.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1 તારીખથી {days} તારીખ સુધી વેચાયેલા લિટર, 0 થી {max} વચ્ચેની સંખ્યા તરીકે આપો.',
  'The figure could not be saved to the DSR settings.': 'આ આંકડો DSR સેટિંગમાં સાચવી શકાયો નહીં.',
  'That DU has nothing pending any more.': 'તે DU માં હવે કંઈ બાકી નથી.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'તે હમણાં IndianOil ને સબમિટ થઈ રહ્યું છે. એક મિનિટ રાહ જુઓ.',
  'Press “Do it for me” first.': 'પહેલા “મારા માટે કરો” દબાવો.',
  'There is no DU OTP acknowledgement pending.': 'DU OTP સ્વીકૃતિ માટે કંઈ બાકી નથી.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'આ પેટ્રોલ પંપ માટે અમારી પાસે હજી કેલિબ્રેશન સર્ટિફિકેટ નથી. તે અપલોડ કરો, અથવા eMaaptaul પરથી મેળવો.',
  'Something is still missing. Fill every step first.': 'હજી કંઈક બાકી છે. પહેલા દરેક સ્ટેપ ભરો.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ઇવેન્ટ {id} ની OTP તારીખ પોર્ટલ પરથી વાંચી શકાઈ નથી, તેથી કેલિબ્રેશનની તારીખ ખબર નથી. MDG ટીમ તે જોશે.',
  'That file was not uploaded for this outlet. Upload it again.':
    'તે ફાઇલ આ પેટ્રોલ પંપ માટે અપલોડ થઈ ન હતી. ફરી અપલોડ કરો.',
  'The upload did not arrive. Upload the file again.': 'અપલોડ પહોંચ્યું નથી. ફાઇલ ફરી અપલોડ કરો.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP સ્વીકૃતિની સેવા આ પેટ્રોલ પંપ સાથે જોડાયેલી નથી.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'DU OTP સ્વીકૃતિની સેવા આ પેટ્રોલ પંપ માટે થોડા સમય માટે અટકાવી છે.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ડ્રિલ ફક્ત આજે અથવા ગઈકાલે માટે નોંધી શકાય છે. દિવસ ફરી પસંદ કરો.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'આજ માટે ડ્રિલ નોંધવાનું હજી વહેલું છે. ગઈકાલ પસંદ કરો, અથવા સવારે 10 વાગ્યા પછી ફરી પ્રયત્ન કરો.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'તે ફોટો 5 MB થી મોટો છે, જે IndianOil નું પેજ સ્વીકારતું નથી. નાનો ફોટો મોકલો.',
  'That file is not a picture. Send a photo of the drill.':
    'તે ફાઇલ ચિત્ર નથી. ડ્રિલનો ફોટો મોકલો.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'તે ફાઇલ JPEG, PNG કે WebP ચિત્ર નથી. ડ્રિલનો ફોટો મોકલો.',
  'A mock drill report is already open for this outlet.':
    'આ પેટ્રોલ પંપ માટે મોક ડ્રિલનો રિપોર્ટ પહેલેથી ખુલ્લો છે.',
  'There is no mock drill report open. Start one first.':
    'મોક ડ્રિલનો કોઈ રિપોર્ટ ખુલ્લો નથી. પહેલા એક શરૂ કરો.',
  'There is no mock drill report open.': 'મોક ડ્રિલનો કોઈ રિપોર્ટ ખુલ્લો નથી.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'તે હમણાં IndianOil ના પોર્ટલ પર ફાઇલ થઈ રહ્યું છે. એક મિનિટ રાહ જુઓ.',
  'That report has already been sent. It cannot be changed now.':
    'તે રિપોર્ટ પહેલેથી મોકલાઈ ગયો છે. હવે તેમાં ફેરફાર થઈ શકતો નથી.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil પાસે મૉક ડ્રિલનો એક રિપોર્ટ ફિલ્ડ ઓફિસરની મંજૂરી માટે પહેલેથી પડ્યો છે, તેથી હજી બીજો ભરી શકાતો નથી. અમે ફરીથી તપાસ કરી રહ્યા છીએ; થોડી મિનિટ પછી પ્રયત્ન કરો.',
  'The mock drill service is not switched on for this outlet.':
    'આ પેટ્રોલ પંપ માટે મોક ડ્રિલ સેવા ચાલુ કરેલી નથી.',
  'The mock drill service is not attached to this outlet.':
    'આ પેટ્રોલ પંપ સાથે મોક ડ્રિલ સેવા જોડાયેલી નથી.',
  'The mock drill service is paused for this outlet.':
    'આ પેટ્રોલ પંપ માટે મોક ડ્રિલ સેવા થોભાવેલી છે.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'આ પેટ્રોલ પંપ માટે હજી કોઈ મોક ડ્રિલ મંજૂર થઈ નથી. નવી શરૂ કરો.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'આ રિપોર્ટ છેલ્લી ડ્રિલનો ફરી ઉપયોગ કરે છે. બીજી કટોકટી પસંદ કરવા માટે “નવા પ્રકારની ડ્રિલ” પસંદ કરો.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'આ રિપોર્ટ છેલ્લી ડ્રિલના ફોટાનો ફરી ઉપયોગ કરે છે. નવા ફોટા મોકલવા માટે “નવા પ્રકારની ડ્રિલ” પસંદ કરો.',
  'Pick which emergency you practised first.': 'પહેલા તમે કઈ કટોકટીનો અભ્યાસ કર્યો તે પસંદ કરો.',
  'Send both photos of the drill first ({n} are needed).':
    'પહેલા ડ્રિલના બંને ફોટા મોકલો ({n} જોઈએ છે).',
  'Say which day you did the drill first (today or yesterday).':
    'પહેલા કહો કે તમે ડ્રિલ કયા દિવસે કરી હતી (આજે કે ગઈકાલે).',
  'The scenario and both photos are needed first.': 'પહેલા પરિસ્થિતિ અને બંને ફોટા જોઈએ છે.',
  'The approved drill is gone. Start a new one.': 'મંજૂર થયેલી ડ્રિલ હવે નથી. નવી શરૂ કરો.',
  'There is no step before this one.': 'આ પહેલાનું કોઈ સ્ટેપ નથી.',
  'That work permit is not here': 'તે વર્ક પરમિટ અહીં નથી',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG અત્યારે આ પંપ માટે વર્ક પરમિટ આપી શકતું નથી (સેવા થોડા સમય માટે અટકાવી છે અથવા SDMS લૉગિન ચાલતું નથી). મહેરબાની કરીને SDMS પર જાતે પરમિટ આપો, અથવા આ ચેટમાં MDG ટીમને પૂછો.',
  'Finish the permit you are already filling in first.':
    'પહેલાં જે પરમિટ તમે ભરી રહ્યા છો તે પૂરી કરો.',
  'That answer did not work. Please try again.':
    'તે જવાબ ચાલ્યો નહીં. મહેરબાની કરીને ફરી પ્રયત્ન કરો.',
  'No such file': 'એવી કોઈ ફાઇલ નથી',
  'No such complaint': 'એવી કોઈ ફરિયાદ નથી',
  'This one is not yours to answer': 'આનો જવાબ આપવાનું તમારું કામ નથી',
  'That is not one of the choices': 'તે વિકલ્પોમાંથી એક નથી',
  'Tell me what is still wrong': 'હજી શું ખોટું છે તે અમને કહો',
  'Pick one': 'એક પસંદ કરો',
  'That does not fit the question': 'તે પ્રશ્નને બંધ બેસતું નથી',
  'Pick one of the buttons': 'બટનોમાંથી એક પસંદ કરો',
  'That is not in the summary': 'તે સારાંશમાં નથી',
  'It is not on the portal yet': 'તે હજી પોર્ટલ પર નથી',
  'I could not read that day': 'હું તે દિવસ વાંચી શક્યો નથી',
  'That day has not come yet': 'તે દિવસ હજી આવ્યો નથી',
  '"{name}" cannot be left empty. Pick an answer.': '"{name}" ખાલી છોડી શકાતું નથી. જવાબ પસંદ કરો.',
  '"{name}" — pick a state from the list.': '"{name}" — યાદીમાંથી એક રાજ્ય પસંદ કરો.',
  '"{name}" — pick one of the choices.': '"{name}" — વિકલ્પોમાંથી એક પસંદ કરો.',
  '"{name}" — write an answer.': '"{name}" — જવાબ લખો.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — મહેરબાની કરીને તેને {max} અક્ષર કે તેથી ઓછા રાખો.',
  '"{name}" — write a number.': '"{name}" — સંખ્યા લખો.',
  '"{name}" — the number cannot be less than {min}.': '"{name}" — નંબર {min} થી ઓછો હોઈ શકતો નથી.',
  '"{name}" — the number cannot be more than {max}.': '"{name}" — નંબર {max} થી વધુ હોઈ શકતો નથી.',
  '"{name}" — answer yes or no.': '"{name}" — હા કે ના માં જવાબ આપો.',
  '"{name}" — pick a real date.': '"{name}" — સાચી તારીખ પસંદ કરો.',
  '"{name}" cannot be answered here.': '"{name}" નો જવાબ અહીં આપી શકાતો નથી.',
  'One of these questions is not on the form any more. Please open the form again.':
    'આમાંનો એક પ્રશ્ન હવે ફોર્મમાં નથી. મહેરબાની કરીને ફોર્મ ફરી ખોલો.',
  'DTO trade licence': 'DTO ટ્રેડ લાઇસન્સ',
  'Electrical audit compliance': 'ઇલેક્ટ્રિકલ ઓડિટ પાલન',
  'Density register page': 'ઘનતા રજીસ્ટરનું પાનું',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'તે દિવસના ઘનતા રજીસ્ટરના પાનાનો એક સીધો ફોટો, તારીખ અને દરેક લાઇન વાંચી શકાય તેવી.',
  'Send this register page?': 'આ રજીસ્ટરનું પાનું મોકલો?',
  'Fire NOC': 'ફાયર NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ફાયર NOC નું દરેક પાનું, જે તારીખ સુધી માન્ય છે તે સ્પષ્ટ વાંચી શકાય તેવી.',
  'Send your fire NOC?': 'તમારું ફાયર NOC મોકલો?',
  'A document MDG asked for': 'MDG એ માંગેલો એક દસ્તાવેજ',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG એ જે કાગળનું નામ આપ્યું છે તેનો આખો ફોટો પાડો, સીધો અને સારા અજવાળામાં.',
  'Send this document?': 'આ દસ્તાવેજ મોકલો?',
  'Explosive (PESO) licence': 'વિસ્ફોટક (PESO) લાઇસન્સ',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO લાઇસન્સનું દરેક પાનું, જે તારીખ સુધી ચાલે છે તે સ્પષ્ટ વાંચી શકાય તેવી.',
  'Send your explosive licence?': 'તમારું વિસ્ફોટક લાઇસન્સ મોકલો?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'આખું ટ્રેડ લાઇસન્સ, જે તારીખ સુધી ચાલે છે તે સ્પષ્ટ વાંચી શકાય તેવી.',
  'Send your trade licence?': 'તમારું ટ્રેડ લાઇસન્સ મોકલો?',
  'Weights & Measures licence': 'વજન અને માપ લાઇસન્સ',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'આખું W&M લાઇસન્સ, જે તારીખ સુધી માન્ય છે તે સ્પષ્ટ વાંચી શકાય તેવી.',
  'Send your Weights & Measures licence?': 'તમારું વજન અને માપ લાઇસન્સ મોકલો?',
  'Signed calibration claim letter': 'સહી કરેલો કેલિબ્રેશન ક્લેમ પત્ર',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG એ મોકલેલો પત્ર, પ્રિન્ટ કરેલો, માલિકની સહી અને સિક્કા સાથે, આખું પાનું સ્પષ્ટ વાંચી શકાય તેવું.',
  'Send the signed letter?': 'સહી કરેલો પત્ર મોકલો?',
  'Happy Independence Day': 'સ્વતંત્રતા દિવસની શુભેચ્છાઓ',
  'Happy Republic Day': 'પ્રજાસત્તાક દિવસની શુભેચ્છાઓ',
  'Happy Diwali': 'દિવાળીની શુભેચ્છાઓ',
  'Happy Holi': 'હોળીની શુભેચ્છાઓ',
  'Happy New Year': 'નવા વર્ષની શુભેચ્છાઓ',
  "Update today's DSR (before 10 am)": 'આજનો DSR અપડેટ કરો (સવારે 10 વાગ્યા પહેલાં)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'ગઈકાલના આંકડા સવારે 10 વાગ્યા પહેલાં DSR બુકમાં ઉતારો. આખા પાનાનો ફોટો મોકલો.',
  'Update density book (before 10 am)': 'ઘનતા બુક અપડેટ કરો (સવારે 10 વાગ્યા પહેલાં)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'તમે દરરોજ સવારે મોકલો છો તે ઘનતા રજીસ્ટરના પાનામાંથી અમે આ વાંચીએ છીએ. બીજું કંઈ મોકલવાનું નથી.',
  'Update stock board (by 10 am)': 'સ્ટોક બોર્ડ અપડેટ કરો (સવારે 10 વાગ્યા સુધીમાં)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'સવારનો સ્ટોક બોર્ડ પર લખો. ફોટામાં આખું બોર્ડ અને આજની તારીખ દેખાવી જોઈએ.',
  'Fill toilet inspection sheet': 'ટોઇલેટ નિરીક્ષણ શીટ ભરો',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'શીટ પ્રિન્ટ કરો, દરેક સમયની જગ્યા ભરો, સહી કરો. બધી લાઇનો અને સહી દેખાય તેવો ફોટો મોકલો.',
  'Fill bathroom display sheet outside': 'બહાર બાથરૂમ ડિસ્પ્લે શીટ ભરો',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'શીટ પ્રિન્ટ કરો, બાથરૂમના દરવાજા પર લગાવો અને ભરો. દરવાજો દેખાય તેવો ફોટો મોકલો.',
  'Display PESO licence number': 'PESO લાઇસન્સ નંબર દર્શાવો',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO લાઇસન્સ નંબર ગ્રાહકો જોઈ શકે ત્યાં દર્શાવવો જોઈએ. ફોટામાં નંબર સ્પષ્ટ દેખાવો જોઈએ.',
  'Display emergency number outside': 'બહાર ઇમરજન્સી નંબર દર્શાવો',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'ઇમરજન્સી નંબરોનું પોસ્ટર પ્રિન્ટ કરો અને બહાર લગાવો. દીવાલ પર લગાવેલા તેનો ફોટો મોકલો.',
  'Keep first-aid box stocked': 'ફર્સ્ટ-એઇડ બોક્સ ભરેલું રાખો',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'બોક્સ ખોલો અને અંદરની દરેક વસ્તુનો ફોટો પાડો. દવાઓ તારીખ મુજબ ચાલુ હોવી જોઈએ.',
  'Keep complaint book ready': 'ફરિયાદ બુક તૈયાર રાખો',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'ફરિયાદ બુક કાઉન્ટર પર હોવી જોઈએ. ફોટામાં બુક પહેલા પાના પર ખુલ્લી અને પેટ્રોલ પંપનું નામ દેખાવું જોઈએ.',
  'Keep stock variation within limit': 'સ્ટોકનો તફાવત મર્યાદામાં રાખો',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'અમે આ દિવસના DSR માંથી વાંચીએ છીએ. દરેક પ્રોડક્ટનો તફાવત માન્ય મર્યાદામાં હોવો જોઈએ.',
  'Keep DTO trade licence valid': 'DTO ટ્રેડ લાઇસન્સ ચાલુ રાખો',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'અમે તમારા પંપના દસ્તાવેજોમાંથી પૂરી થવાની તારીખ વાંચીએ છીએ. તેને રિન્યૂ કરાવેલું રાખો અને તારીખ ભરેલી રાખો.',
  'Keep weights & measures certificate valid': 'વજન અને માપ પ્રમાણપત્ર ચાલુ રાખો',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'અમે તમારા પંપના દસ્તાવેજોમાંથી માન્યતાની છેલ્લી તારીખ વાંચીએ છીએ. તેને રિન્યૂ કરાવેલું રાખો અને તારીખ ભરેલી રાખો.',
  'Upload TDS certificate to IOCL portal': 'TDS પ્રમાણપત્ર IOCL પોર્ટલ પર અપલોડ કરો',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS પ્રમાણપત્ર IOCL પોર્ટલ પર અપલોડ કરો. અપલોડ થયાનું દેખાડતું પોર્ટલનું પાનું મોકલો.',
  'File subsidy & claim in SDMS': 'SDMS માં સબસિડી અને ક્લેમ ફાઇલ કરો',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'તમે SDMS માં સબસિડી કે ક્લેમ ફાઇલ કરો ત્યારે, તે ફાઇલ થયાનું દેખાડતું પાનું મોકલો.',
  'Service the air compressor': 'એર કોમ્પ્રેસરની સર્વિસ કરાવો',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'સર્વિસ સ્લિપનો અથવા સર્વિસ સ્ટિકર સાથે કોમ્પ્રેસરનો ફોટો મોકલો. તારીખ વાંચી શકાય તેવી હોવી જોઈએ.',
  'Clean the underground tank chamber': 'ભૂગર્ભ ટાંકીનું ચેમ્બર સાફ કરો',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ટાંકીના ચેમ્બરનું ઢાંકણ ખોલો અને અંદરનો ફોટો પાડો. તે સાફ અને સૂકું હોવું જોઈએ.',
  'Clean the water cooler area': 'વોટર કૂલરની જગ્યા સાફ કરો',
  'Photograph the water cooler and the floor around it after cleaning.':
    'સફાઈ પછી વોટર કૂલરનો અને તેની આસપાસના ફ્લોરનો ફોટો પાડો.',
  'Clean the solar panels': 'સોલર પેનલ સાફ કરો',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'સફાઈ પછી સોલર પેનલનો ફોટો પાડો. તેના પર ધૂળ કે પક્ષીની ચરક ન હોવી જોઈએ.',
  'Display Servo neatly on island': 'આઇલેન્ડ પર Servo વ્યવસ્થિત ગોઠવો',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'Servo ઓઇલ આઇલેન્ડ પર વ્યવસ્થિત ગોઠવો. ફોટામાં આખું ડિસ્પ્લે દેખાવું જોઈએ.',
  'Register equipment complaint': 'સાધનની ફરિયાદ નોંધાવો',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'મશીન, ડિસ્પેન્સર કે પાઇપલાઇનમાં સમસ્યા હોય ત્યારે, તમે નોંધાવેલી ફરિયાદનો ફોટો મોકલો.',
  'Store product samples correctly': 'પ્રોડક્ટના સેમ્પલ બરાબર સાચવો',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'પ્રોડક્ટનું સેમ્પલ લીધા પછી, સેમ્પલ બોક્સ તેની જગ્યાએ મૂકેલા હોય તેનો ફોટો મોકલો.',
  'Do tanker decantation & paperwork': 'ટેન્કર ડિકેન્ટેશન અને કાગળકામ કરો',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'દરેક ટેન્કર ખાલી થયા પછી, ડિકેન્ટેશનના દસ્તાવેજોનો સહી કરેલો ફોટો મોકલો.',
  'Fill mock drill on web portal': 'વેબ પોર્ટલ પર મોક ડ્રીલ ભરો',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'MDG એ તમારા માટે ભરેલી મોક ડ્રીલમાંથી અમે આ વાંચીએ છીએ. કંઈ મોકલવાનું નથી.',
  'Complete safety declaration in SDMS': 'SDMS માં સલામતી ઘોષણા પૂરી કરો',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'અમે MDG દરરોજ ફાઇલ કરે છે તે સલામતી ઘોષણામાંથી આ વાંચીએ છીએ. કંઈ મોકલવાનું નથી.',
  'Declare minimum wages in SDMS': 'SDMS માં ન્યૂનતમ વેતનની ઘોષણા કરો',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS માં લઘુત્તમ વેતન ઘોષણા ભરો. તે સબમિટ થયાનું પેજ મોકલો.',
  'Declare cleanliness in SDMS': 'SDMS માં સ્વચ્છતાની ઘોષણા કરો',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS માં સ્વચ્છતા ઘોષણા ભરો. તે સબમિટ થયાનું પેજ મોકલો.',
  'Fill staff evaluation in SDMS': 'SDMS માં સ્ટાફનું મૂલ્યાંકન ભરો',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS માં સ્ટાફ મૂલ્યાંકન ભરો. તે સબમિટ થયાનું પેજ મોકલો.',
  'Keep RO matching PESO map': 'પેટ્રોલ પંપ PESO ના નકશા સાથે મેળ ખાતો રાખો',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO એ મંજૂર કરેલો નકશો પેટ્રોલ પંપ પર રાખો. નકશાનો ફોટો મોકલો; તે લેઆઉટ સાથે મેળ ખાતો હોવો જોઈએ.',
  'Renew NH/SH road NOC': 'NH/SH રોડ NOC રિન્યૂ કરાવો',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'હાલના રોડ NOC નો ફોટો અથવા PDF મોકલો. માન્યતાની તારીખ વાંચી શકાય તેવી હોવી જોઈએ.',
  'Keep hydrometer/thermometer calibrated': 'હાઇડ્રોમીટર/થર્મોમીટર કેલિબ્રેટ કરાવેલા રાખો',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'હાઇડ્રોમીટર અને થર્મોમીટરના કેલિબ્રેશન સર્ટિફિકેટનો ફોટો અથવા PDF મોકલો.',
  'Keep insurance renewed': 'વીમો રિન્યૂ કરાવેલો રાખો',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'હાલના વીમાના કાગળનો ફોટો અથવા PDF મોકલો. પૂરી થવાની તારીખ વાંચી શકાય તેવી હોવી જોઈએ.',
  'Keep MDG copy at the RO': 'MDG ની નકલ પેટ્રોલ પંપ પર રાખો',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG ની નકલ પેટ્રોલ પંપ પર રાખો. ફોટોમાં કાઉન્ટર પર અથવા ફાઇલમાં નકલ દેખાવી જોઈએ.',
  'Number the earthing pits': 'અર્થિંગ પિટને નંબર આપો',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'દરેક અર્થિંગ પિટ પર રંગથી લખેલો નંબર હોય. દરેક પિટનો તેના નંબર સાથેનો ફોટો મોકલો.',
  'Give all staff ID cards': 'બધા સ્ટાફને ઓળખકાર્ડ આપો',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'દરેક સ્ટાફ સભ્ય ઓળખકાર્ડ પહેરે. કાર્ડ દેખાય તે રીતે ગ્રુપ ફોટો મોકલો.',
  'Keep staff photos on file': 'સ્ટાફના ફોટા ફાઇલમાં રાખો',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'દરેક સ્ટાફ સભ્યનો તાજેતરનો ફોટો ફાઇલમાં રાખો. ફાઇલના પેજનો ફોટો મોકલો.',
  'File DAR in SDMS': 'SDMS માં DAR ફાઇલ કરો',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS માં વાર્ષિક DAR ફાઇલ કરો. તે સબમિટ થયાનું પેજ મોકલો.',
  'Display trade licence copy': 'ટ્રેડ લાયસન્સની નકલ લગાવો',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ટ્રેડ લાયસન્સની નકલ લગાવો. ફોટોમાં દીવાલ પર નકલ વાંચી શકાય તેવી દેખાવી જોઈએ.',
  'Display GST certificate copy': 'GST પ્રમાણપત્રની નકલ લગાવો',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST પ્રમાણપત્રની એક નકલ લગાવો. ફોટોમાં દીવાલ પરની નકલ વાંચી શકાય તેવી દેખાવી જોઈએ.',
  'Display weights & measures copy': 'વજન અને માપની નકલ લગાવો',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'વજન અને માપના પ્રમાણપત્રની નકલ લગાવો. ફોટોમાં દીવાલ પર તે વાંચી શકાય તેવું દેખાવું જોઈએ.',
  'Make work permit in SDMS': 'SDMS માં વર્ક પરમિટ બનાવો',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'કોઈપણ રિપેર અથવા ખોદકામ પહેલાં SDMS માં વર્ક પરમિટ બનાવો અને પરમિટનું પેજ મોકલો.',
  'Keep quality & quantity kit ready': 'ગુણવત્તા અને જથ્થાની કિટ તૈયાર રાખો',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 લિટરનું માપિયું, ફિલ્ટર પેપર અને ઘનતા કિટ ગોઠવો. બધું એક ફોટોમાં હોય.',
  'Display safety signage': 'સલામતીના સંકેતો લગાવો',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'સલામતીના પોસ્ટર (ધૂમ્રપાન ન કરો, એન્જિન બંધ કરો, મોબાઇલ નહીં) લગાવેલા છે. ફોટોમાં તે ફોરકોર્ટ પર દેખાવા જોઈએ.',
  'Keep crocodile clips & bucket ready': 'મગર ક્લિપ અને ડોલ તૈયાર રાખો',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'મગર ક્લિપના વાયર અને એલ્યુમિનિયમની ડોલ તૈયાર રાખો. બંને એક ફોટોમાં હોય.',
  'Keep tanker crocodile clips ready': 'ટેન્કરની મગર ક્લિપ તૈયાર રાખો',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ટેન્કરના અર્થિંગ ક્લિપના વાયર ઉતારવાની જગ્યાએ લગાવેલા છે. ફોટોમાં તે દેખાવા જોઈએ.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'પેટ્રોલ પંપ પરની ઓટોમેશન લિંક ફરી ચાલુ કરાવો — આ તમારા વેન્ડર ઠીક કરે છે.',
  'Approve the pending OTP on the portal.': 'પોર્ટલ પર બાકી રહેલો OTP મંજૂર કરો.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'આ તમારા સેલ્સ ઓફિસર સાથે ઉઠાવો — બ્લોક તેમની બાજુએ લગાવેલો છે.',
  'Check that every dispensing unit and tank is reporting again.':
    'તપાસો કે દરેક ડિસ્પેન્સિંગ યુનિટ અને ટાંકી ફરી રિપોર્ટ કરી રહ્યાં છે.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'ત્રિમાસિક મોક ડ્રિલ કરો અને પોર્ટલ પર ઘોષણા ફાઇલ કરો.',
  'Close the electrical audit points and upload the proof.':
    'ઇલેક્ટ્રિકલ ઓડિટના મુદ્દા પૂરા કરો અને પુરાવો અપલોડ કરો.',
  'Put the outlet back on automation.': 'પેટ્રોલ પંપને ફરી ઓટોમેશન પર લાવો.',
  'Counts only if completed before 10 AM.': 'સવારે 10 વાગ્યા પહેલાં પૂરું થાય તો જ ગણાશે.',
  'per vehicle': 'દરેક વાહન દીઠ',
  'per ₹1000': 'દર ₹1000 દીઠ',
  'per guest': 'દરેક મહેમાન દીઠ',
  'per customer': 'દરેક ગ્રાહક દીઠ',
  'per transaction': 'દરેક ટ્રાન્ઝેક્શન દીઠ',
  'per item': 'દરેક વસ્તુ દીઠ',
  'per tank': 'દરેક ટાંકી દીઠ',
  'per photo': 'દરેક ફોટો દીઠ',
  'Clean the sales building and driveway': 'સેલ્સ બિલ્ડિંગ અને ડ્રાઇવવે સાફ કરો',
  'Clean sales building & driveway': 'સેલ્સ બિલ્ડિંગ અને ડ્રાઇવવે સાફ કરો',
  'Clean the DU island': 'DU આઇલેન્ડ સાફ કરો',
  'Clean DU island': 'DU આઇલેન્ડ સાફ કરો',
  'Maintain the air machine': 'એર મશીનની દેખભાળ રાખો',
  'Maintain air machine': 'એર મશીનની દેખભાળ રાખો',
  'Give air service to a customer': 'ગ્રાહકને હવા ભરવાની સેવા આપો',
  'Give air to a vehicle': 'વાહનમાં હવા ભરી આપો',
  'Clean the men’s and women’s toilets': 'પુરુષો અને મહિલાઓના શૌચાલય સાફ કરો',
  'Clean the toilets': 'શૌચાલય સાફ કરો',
  'Clean underground tank chamber': 'અંડરગ્રાઉન્ડ ટાંકીનો ચેમ્બર સાફ કરો',
  'Clean the water cooler outside and its surroundings':
    'બહારનું વોટર કૂલર અને તેની આસપાસનો વિસ્તાર સાફ કરો',
  'Clean water cooler (outside)': 'વોટર કૂલર સાફ કરો (બહાર)',
  'Clean the water cooler from inside': 'વોટર કૂલર અંદરથી સાફ કરો',
  'Clean water cooler (inside)': 'વોટર કૂલર સાફ કરો (અંદર)',
  'Clean solar panels': 'સોલાર પેનલ સાફ કરો',
  'Stay in proper uniform on the premises during duty hours':
    'ડ્યૂટીના સમયમાં પરિસરમાં યોગ્ય યુનિફોર્મમાં રહો',
  'Proper uniform on duty': 'ડ્યૂટી પર યોગ્ય યુનિફોર્મ',
  'Clean uniform, shoes, I-card and cap.': 'યુનિફોર્મ, બૂટ, ઓળખકાર્ડ અને ટોપી સાફ રાખો.',
  'Clean the CCTV cameras': 'CCTV કેમેરા સાફ કરો',
  'Clean CCTV cameras': 'CCTV કેમેરા સાફ કરો',
  'Clean the electric panel': 'ઇલેક્ટ્રિક પેનલ સાફ કરો',
  'Clean electric panel': 'ઇલેક્ટ્રિક પેનલ સાફ કરો',
  'Clean and maintain all automation-related equipment':
    'ઓટોમેશન સંબંધિત બધા સાધનો સાફ કરો અને તેમની દેખભાળ રાખો',
  'Clean & maintain automation equipment': 'ઓટોમેશનના સાધનો સાફ કરો અને દેખભાળ રાખો',
  'Clean the inverter': 'ઇન્વર્ટર સાફ કરો',
  'Clean inverter': 'ઇન્વર્ટર સાફ કરો',
  'Clean and maintain the DU': 'DU સાફ કરો અને તેની દેખભાળ રાખો',
  'Clean & maintain DU': 'DU સાફ કરો અને સંભાળો',
  'Maintain the green area — watering, weeding, trimming plants':
    'લીલો વિસ્તાર સંભાળો — પાણી આપવું, નીંદણ કાઢવું, છોડ કાપવા',
  'Maintain green area': 'લીલો વિસ્તાર સંભાળો',
  'Fix a technical problem in a tap, motor or flush': 'નળ, મોટર કે ફ્લશની ટેકનિકલ સમસ્યા ઠીક કરો',
  'Fix tap / motor / flush issue': 'નળ / મોટર / ફ્લશની સમસ્યા ઠીક કરો',
  'Any other cleaning-related work beyond the above': 'ઉપરના સિવાય સફાઈ સંબંધિત બીજું કોઈ પણ કામ',
  'Other cleaning work': 'સફાઈનું બીજું કામ',
  'Check the seals of all DUs': 'બધા DU ની સીલ તપાસો',
  'Check all DU seals': 'બધા DU ની સીલ તપાસો',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU ની સમસ્યા/દેખભાળ સંભાળો — વરસાદથી રક્ષણ, નોઝલ/હોઝ બદલવા, તેલની લીકેજ ઠીક કરવી, ફિલ્ટર સાફ કરવા વગેરે.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU ની દેખભાળ (નોઝલ / હોઝ / લીકેજ / ફિલ્ટર)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'નોઝલમાંથી ₹1000 નું HSD અને XTRA GREEN વેચો',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN વેચો',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'નોઝલમાંથી ₹1000 નું MS અને XP-95 વેચો',
  'Clean the generator inside and out and add diesel':
    'જનરેટર અંદર અને બહારથી સાફ કરો અને ડીઝલ ભરો',
  'Clean generator & add diesel': 'જનરેટર સાફ કરો અને ડીઝલ ભરો',
  'With an entry in the generator log book.': 'જનરેટર લૉગ બુકમાં એન્ટ્રી સાથે.',
  'Turn electric switches off and on daily': 'દરરોજ ઇલેક્ટ્રિક સ્વિચ બંધ અને ચાલુ કરો',
  'Daily electric switch on/off': 'દરરોજ ઇલેક્ટ્રિક સ્વિચ ચાલુ/બંધ',
  'Promptly, morning and evening.': 'સમયસર, સવારે અને સાંજે.',
  'Check and fill the battery water': 'બેટરીનું પાણી તપાસો અને ભરો',
  'Check & fill battery water': 'બેટરીનું પાણી તપાસો અને ભરો',
  'Do proper marshaling': 'બરાબર માર્શલિંગ કરો',
  'Proper marshaling': 'બરાબર માર્શલિંગ',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'ગ્રાહકોના વાહનોને યોગ્ય નોઝલ પર મોકલો, જેથી તેમને રાહ જોવી ન પડે.',
  'Display Servo mobil on island': 'આઇલેન્ડ પર Servo mobil ગોઠવો',
  'Remove Servo mobil from the island': 'આઇલેન્ડ પરથી Servo mobil હટાવો',
  'Welcome a guest properly': 'મહેમાનનું બરાબર સ્વાગત કરો',
  'Welcome a guest': 'મહેમાનનું સ્વાગત કરો',
  'Inform the dealer and MDG Services in an emergency':
    'કટોકટીમાં ડીલર અને MDG Services ને જાણ કરો',
  'Report an emergency': 'કટોકટીની જાણ કરો',
  'Draw oil directly from the tanker lorry into the drum': 'ટેન્કર લૉરીમાંથી તેલ સીધું ડ્રમમાં લો',
  'Tanker → drum oil transfer': 'ટેન્કરથી ડ્રમમાં તેલ ભરવું',
  'Accompany the freight oil with the tanker': 'ફ્રેઇટ ઓઇલ સાથે ટેન્કરમાં સાથે જાઓ',
  'Accompany freight oil tanker': 'ફ્રેઇટ ઓઇલ ટેન્કર સાથે જાઓ',
  'Do a transaction on Extra Power': 'Extra Power પર ટ્રાન્ઝેક્શન કરો',
  'Do a transaction on the swiping machine': 'સ્વાઇપિંગ મશીન પર ટ્રાન્ઝેક્શન કરો',
  'Swiping-machine transaction': 'સ્વાઇપિંગ મશીન ટ્રાન્ઝેક્શન',
  'Per item — litres do not matter.': 'દરેક વસ્તુ દીઠ, લિટર મહત્વના નથી.',
  'Any other DU-related work beyond the above': 'ઉપરના સિવાય DU સંબંધિત બીજું કોઈ પણ કામ',
  'Other DU work': 'DU નું બીજું કામ',
  'Fill the DSR book': 'DSR બુક ભરો',
  'Fill DSR book': 'DSR બુક ભરો',
  'Fill the density book': 'ઘનતા બુક ભરો',
  'Fill density book': 'ઘનતા બુક ભરો',
  'Fill the toilet inspection sheet': 'ટોયલેટ નિરીક્ષણ શીટ ભરો',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'હિસાબની ચોપડી લખો (ઉધાર અને જમા, લ્યુબ્રિકન્ટ, ડિજિટલ પેમેન્ટ વગેરે)',
  'Write account book': 'હિસાબ બુક લખો',
  'Keep the stock board updated': 'સ્ટોક બોર્ડ અપડેટ રાખો',
  'Update stock board': 'સ્ટોક બોર્ડ અપડેટ કરો',
  'Deposit cash in the bank': 'બેંકમાં રોકડ જમા કરો',
  'Deposit cash in bank': 'બેંકમાં રોકડ જમા કરો',
  'For the whole day.': 'આખા દિવસ માટે.',
  'Fill the sampling box (complete task)': 'સેમ્પલિંગ બોક્સ ભરો (પૂરું કામ)',
  'Fill sampling box': 'સેમ્પલિંગ બોક્સ ભરો',
  'Empty and refill the tanker lorry in Automation':
    'Automation માં ટેન્કર લૉરી ખાલી કરો અને ફરી ભરો',
  'Automation: empty & refill tanker': 'Automation: ટેન્કર ખાલી કરો અને ફરી ભરો',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation માં ભાવ ન બદલાય ત્યારે મદદ કરો (ડીલરની મંજૂરી પછી)',
  'Help with Automation price change': 'Automation માં ભાવ બદલવામાં મદદ કરો',
  'Help with any problem in Automation (after dealer approval)':
    'Automation ની કોઈ પણ સમસ્યામાં મદદ કરો (ડીલરની મંજૂરી પછી)',
  'Help with an Automation issue': 'Automation ની સમસ્યામાં મદદ કરો',
  'Take a manual dip of the underground tank along with the water dip':
    'પાણીની ડિપ સાથે ભૂગર્ભ ટાંકીની મેન્યુઅલ ડિપ લો',
  'Manual dip + water dip of tank': 'ટાંકીની મેન્યુઅલ ડિપ + પાણીની ડિપ',
  '2 points for each tank.': 'દરેક ટાંકી દીઠ 2 પોઇન્ટ.',
  'Report an emergency (major)': 'કટોકટીની જાણ કરો (મોટી)',
  'Do all the paperwork for the tanker lorry': 'ટેન્કર લૉરીના બધા કાગળિયાનું કામ કરો',
  'Tanker paperwork': 'ટેન્કરના કાગળિયાનું કામ',
  'Take the density of the tanker lorry': 'ટેન્કર લૉરીની ઘનતા લો',
  'Take tanker density': 'ટેન્કરની ઘનતા લો',
  'Any other office-related work beyond the above': 'ઉપરના સિવાય ઓફિસ સંબંધિત બીજું કોઈ પણ કામ',
  'Other office work': 'ઓફિસનું બીજું કામ',
  'Do the customer-attendant accounting (24-hour point)':
    'ગ્રાહક-એટેન્ડન્ટનો હિસાબ કરો (24 કલાકનો પોઇન્ટ)',
  'Customer-attendant accounting': 'ગ્રાહક-એટેન્ડન્ટનો હિસાબ',
  'Shake out the tanker lorry when empty': 'ખાલી થયેલા ટેન્કર લૉરીને ખંખેરો',
  'Shake out empty tanker': 'ખાલી ટેન્કર ખંખેરો',
  'Take the tanker lorry dip (checking water dip too)':
    'ટેન્કર લૉરીની ડીપ લો (પાણીની ડીપ પણ તપાસો)',
  'Take tanker dip (water + product)': 'ટેન્કરની ડીપ લો (પાણી + પ્રોડક્ટ)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'મેનેજર પાસે પાણી અને પ્રોડક્ટની ડીપ નોંધાવો અને ઓફિસમાં રેકોર્ડ થાય તેની ખાતરી કરો.',
  'Do the safety check of the tanker lorry': 'ટેન્કર લૉરીની સેફ્ટી તપાસ કરો',
  'Tanker safety check': 'ટેન્કર સેફ્ટી તપાસ',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ટેન્કર લૉરી ખાલી કરતી વખતે ક્રોકોડાઈલ ક્લિપ લગાવો અને પછી મૂકી દો',
  'Crocodile clip on/off (tanker)': 'ક્રોકોડાઈલ ક્લિપ લગાવવી/કાઢવી (ટેન્કર)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ટેન્કર લૉરી ખાલી કરતી વખતે ફેન્સિંગ ચેઇન લગાવો અને પછી મૂકી દો',
  'Fencing chain on/off (tanker)': 'ફેન્સિંગ ચેઇન લગાવવી/કાઢવી (ટેન્કર)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ટેન્કર લૉરીનું ઇ-લૉક ખોલવામાં સમસ્યા હોય ત્યારે મદદ કરો',
  'Help open tanker e-lock': 'ટેન્કરનું ઇ-લૉક ખોલવામાં મદદ',
  'Do any paint-related work inside the petrol pump':
    'પેટ્રોલ પંપની અંદર પેઇન્ટને લગતું કોઈ પણ કામ કરો',
  'Paint work in the pump': 'પંપમાં પેઇન્ટનું કામ',
  'Park vehicles properly inside the petrol pump': 'પેટ્રોલ પંપની અંદર વાહનો બરાબર પાર્ક કરો',
  'Park vehicles properly': 'વાહનો બરાબર પાર્ક કરો',
  'Do electric work': 'ઇલેક્ટ્રિકનું કામ કરો',
  'Electric work': 'ઇલેક્ટ્રિકનું કામ',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'બધા ઉધાર ગ્રાહકોને તેમની ઉધારની સ્થિતિ જણાવો (SMS, WhatsApp અથવા ફોન દ્વારા)',
  'Inform credit customer of balance': 'ઉધાર ગ્રાહકને તેનું બેલેન્સ જણાવો',
  'Add a new customer': 'નવો ગ્રાહક ઉમેરો',
  'Make the morning breakfast': 'સવારનો નાસ્તો બનાવો',
  'Make morning breakfast': 'સવારનો નાસ્તો બનાવો',
  'Help make the roti for breakfast': 'નાસ્તા માટે રોટલી બનાવવામાં મદદ કરો',
  'Help make breakfast roti': 'નાસ્તાની રોટલી બનાવવામાં મદદ કરો',
  'Make the afternoon meal (lunch)': 'બપોરનું જમવાનું (લંચ) બનાવો',
  'Make lunch': 'લંચ બનાવો',
  'Make the night meal (dinner)': 'રાતનું જમવાનું (ડિનર) બનાવો',
  'Make dinner': 'ડિનર બનાવો',
  'Help make the roti at night': 'રાત્રે રોટલી બનાવવામાં મદદ કરો',
  'Help make dinner roti': 'ડિનરની રોટલી બનાવવામાં મદદ કરો',
  'Wash the kitchen utensils': 'રસોડાના વાસણો ધોવો',
  'Wash kitchen utensils': 'રસોડાના વાસણો ધોવો',
  'Wash the guest utensils': 'મહેમાનોના વાસણો ધોવો',
  'Wash guest utensils': 'મહેમાનોના વાસણો ધોવો',
  'Bring the kitchen supplies from the market': 'બજારમાંથી રસોડાનો સામાન લાવો',
  'Bring kitchen supplies': 'રસોડાનો સામાન લાવો',
  'Drive the vehicle to the refinery, bring the load and return':
    'વાહન રિફાઇનરી લઈ જાઓ, માલ લાવો અને પાછા આવો',
  'Drive to refinery for load': 'માલ માટે રિફાઇનરી સુધી વાહન ચલાવો',
  'Accompany the tanker to the refinery for the load and return':
    'માલ માટે ટેન્કર સાથે રિફાઇનરી જાઓ અને પાછા આવો',
  'Accompany tanker for refinery load': 'રિફાઇનરીના માલ માટે ટેન્કર સાથે જાઓ',
  'Help when the vehicle breaks down': 'વાહન બગડી જાય ત્યારે મદદ કરો',
  'Help with a vehicle breakdown': 'વાહન બગડવા પર મદદ',
  'Do some work on the vehicle to keep it from breaking down':
    'વાહન બગડે નહીં તે માટે તેના પર થોડું કામ કરો',
  'Preventive work on the vehicle': 'વાહન પર બચાવ માટેનું કામ',
  'Sell oil at the petrol pump from the mobile dispenser':
    'પેટ્રોલ પંપ પર મોબાઇલ ડિસ્પેન્સરથી ઓઇલ વેચો',
  'Sell oil from mobile dispenser': 'મોબાઇલ ડિસ્પેન્સરથી ઓઇલ વેચો',
  'Help when the mobile dispenser has any kind of fault':
    'મોબાઇલ ડિસ્પેન્સરમાં કોઈ પણ પ્રકારની ખામી હોય ત્યારે મદદ કરો',
  'Help with a mobile dispenser fault': 'મોબાઇલ ડિસ્પેન્સરની ખામીમાં મદદ',
  'Load oil into the mobile dispenser': 'મોબાઇલ ડિસ્પેન્સરમાં ઓઇલ ભરો',
  'Load oil into mobile dispenser': 'મોબાઇલ ડિસ્પેન્સરમાં ઓઇલ ભરો',
  'Update the mobile dispenser accounts': 'મોબાઇલ ડિસ્પેન્સરનો હિસાબ અપડેટ કરો',
  'Update mobile dispenser accounts': 'મોબાઇલ ડિસ્પેન્સરનો હિસાબ અપડેટ કરો',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'મોબાઇલ ડિસ્પેન્સરનું ટોટલાઇઝર રીડિંગ WhatsApp પર શેર કરો',
  'Share totalizer reading on WhatsApp': 'ટોટલાઇઝર રીડિંગ WhatsApp પર શેર કરો',
  "Clean the mobile dispenser's filter": 'મોબાઇલ ડિસ્પેન્સરનું ફિલ્ટર સાફ કરો',
  'Clean mobile dispenser filter': 'મોબાઇલ ડિસ્પેન્સરનું ફિલ્ટર સાફ કરો',
  'Go to another place and deliver oil from the mobile dispenser':
    'બીજી જગ્યાએ જઈને મોબાઇલ ડિસ્પેન્સરથી ઓઇલ પહોંચાડો',
  'Deliver oil off-site by mobile dispenser': 'મોબાઇલ ડિસ્પેન્સરથી બહાર ઓઇલ પહોંચાડો',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'મર્યાદાથી વધુ પોઝિટિવ તફાવત: લેબ ટેસ્ટિંગ માટે નમૂના લેવામાં આવે છે અને બધા પ્રોડક્ટનું વેચાણ અને પુરવઠો તરત બંધ કરવામાં આવે છે.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'મર્યાદાથી વધુ નેગેટિવ તફાવત: ટેસ્ટિંગ માટે નમૂના લેવામાં આવે છે અને ડીલરનો ખુલાસો માંગવામાં આવે છે; ખુલાસો સંતોષકારક ન લાગે તો પુરવઠો બંધ કરવામાં આવે છે.',
  'What do I need to do now?': 'મારે હવે શું કરવાનું છે?',
  'Where has my setup reached?': 'મારું સેટઅપ ક્યાં સુધી પહોંચ્યું છે?',
  'When will my services start?': 'મારી સેવાઓ ક્યારે શરૂ થશે?',
  'When will I get my first report?': 'મને પહેલો રિપોર્ટ ક્યારે મળશે?',
  'Where do I enter my login?': 'મારો લૉગિન ક્યાં નાખવો?',
  'Where do I fill in the bill name and address?': 'બિલનું નામ અને સરનામું ક્યાં ભરવું?',
  'What is the current stock?': 'અત્યારે સ્ટોક કેટલો છે?',
  'Acknowledge my TT': 'મારી TT સ્વીકારો',
  'Create indent': 'ઇન્ડેન્ટ બનાવો',
  'Which of my services are running?': 'મારી કઈ સેવાઓ ચાલુ છે?',
  'How far from a highway junction must a pump be?':
    'પેટ્રોલ પંપ હાઇવે જંક્શનથી કેટલો દૂર હોવો જોઈએ?',
  'How much land does a pump need?': 'પેટ્રોલ પંપ માટે કેટલી જમીન જોઈએ?',
  'Which licences are needed?': 'કયા લાઇસન્સ જોઈએ?',
  'How does dealer selection work?': 'ડીલરની પસંદગી કેવી રીતે થાય છે?',
  'What does it cost to build a pump?': 'પેટ્રોલ પંપ બનાવવાનો ખર્ચ કેટલો આવે છે?',
  'What does PESO approve?': 'PESO શું મંજૂર કરે છે?',
  'Credit & DOD Monitoring': 'ઉધાર અને DOD મોનિટરિંગ',
  'Custom request': 'ખાસ વિનંતી',
  'Daily Sales Report': 'દૈનિક વેચાણ રિપોર્ટ',
  'Inspection Reports': 'નિરીક્ષણ રિપોર્ટ',
  'IRAS shift data': 'IRAS શિફ્ટ ડેટા',
  'BPCL day readings': 'BPCL દિવસના રીડિંગ',
  'HPCL day readings': 'HPCL દિવસના રીડિંગ',
  'HPCL account and orders': 'HPCL એકાઉન્ટ અને ઓર્ડર',
  'HPCL inspection reports': 'HPCL નિરીક્ષણ રિપોર્ટ',
  'TT Density': 'TT ઘનતા',
  'Tanker documents': 'ટેન્કરના દસ્તાવેજો',
  'Water ingress testing': 'પાણી ઘૂસવાની તપાસ',
  'Calibration subsidy claim': 'કેલિબ્રેશન સબસિડી દાવો',
  'DU OTP acknowledgement': 'DU OTP સ્વીકૃતિ',
  'Mock drill report': 'મોક ડ્રિલ રિપોર્ટ',
  'TT acknowledgement': 'TT સ્વીકૃતિ',
  'Fuel orders': 'ફ્યુઅલ ઓર્ડર',
  'Stock check': 'સ્ટોક તપાસ',
  Complaints: 'ફરિયાદો',
  'Work permits': 'વર્ક પરમિટ',
  'Forgot SDMS password': 'SDMS પાસવર્ડ ભૂલી ગયા',
  'Forgot old SDMS password': 'જૂનો SDMS પાસવર્ડ ભૂલી ગયા',
  'Forgot IRAS password': 'IRAS પાસવર્ડ ભૂલી ગયા',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'દિવસનું વેચાણ અને ટાંકીઓમાં સ્ટોક, દરરોજ બે શીટ તરીકે',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil ના ખાતામાં કેટલા પૈસા પહોંચવા જોઈએ, અને ક્યાં સુધીમાં',
  'the tank water checks, kept up to date on time': 'ટાંકીમાં પાણીની તપાસ, સમયસર અપ ટુ ડેટ રાખેલી',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'દરેક નવા ટેન્કરની ઘનતા, રિપોર્ટ તરીકે જે ટીમની નોંધમાંથી તમારી ચેટમાં ખુલે છે',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'તમારા ટેન્કરના દસ્તાવેજો, જેમ કે રોડ પરમિટ, વીમો અને લાઇસન્સ, એક જગ્યાએ રાખેલા, અને તેમાંથી કોઈ પૂરા થવા આવે તે પહેલાં તમારી ચેટમાં ચેતવણી સાથે',
  'whether supply to the pump is open, and what to do if it stops':
    'પેટ્રોલ પંપને સપ્લાય ચાલુ છે કે નહીં, અને બંધ થાય તો શું કરવું',
  "the pump's inspection reports, kept in one place":
    'પેટ્રોલ પંપના નિરીક્ષણ રિપોર્ટ, એક જગ્યાએ સાચવેલા',
  'when to order the next tanker, planned a few days ahead':
    'આગલું ટેન્કર ક્યારે મંગાવવું, થોડા દિવસ આગળથી આયોજન કરેલું',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'સંમતિ આપનારા મુલાકાતીઓ માટે સંતોષકારક Darpan જવાબો, જોડેલા પેટ્રોલ પંપના પેજ પર સબમિટ કરેલા',
  'the readings of every shift, which the daily sales report is built from':
    'દરેક શિફ્ટના રીડિંગ, જેમાંથી દૈનિક વેચાણ રિપોર્ટ બને છે',
  "the day's meter and tank readings, which the daily sales report is built from":
    'દિવસના મીટર અને ટાંકીના રીડિંગ, જેમાંથી દૈનિક વેચાણ રિપોર્ટ બને છે',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL પેટ્રોલ પંપના દિવસના મીટર અને ટાંકીના રીડિંગ, જેમાંથી દૈનિક વેચાણ રિપોર્ટ બને છે',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'પેટ્રોલ પંપે HPCL ને કેટલું આપવાનું છે, તેના પર HPCL એ લીધેલું વ્યાજ, HPCL ને મળેલા પેમેન્ટ, અને દરેક ફ્યુઅલ ઓર્ડર ક્યાં સુધી પહોંચ્યો છે',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL પેટ્રોલ પંપના QA નિરીક્ષણ રિપોર્ટ, એક જગ્યાએ સાચવેલા',
  'any other piece of work the owner asks MDG for':
    'માલિક MDG પાસે જે બીજું કોઈ પણ કામ કરાવવા માંગે તે',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'વાર્ષિક કેલિબ્રેશન સબસિડી, માલિક માટે IndianOil પાસેથી મેળવેલી',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil ના DU OTP સ્વીકૃતિઓ, માલિક માટે શોધીને ફાઇલ કરેલી, જેથી પુરવઠો બંધ ન થાય',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'માલિક માટે IndianOil ના પોર્ટલ પર ભરેલો ઇમર્જન્સી મોક ડ્રિલ રિપોર્ટ, બે ફોટો અને કયા પ્રકારની ઇમર્જન્સીની પ્રેક્ટિસ કરી તેના આધારે',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'માલિક માટે IndianOil ની ડીલર ઘોષણાઓ અદ્યતન રાખેલી: રોજની સલામતી ઘોષણા, બે ફોટોમાંથી સાપ્તાહિક વૉશરૂમ સ્વચ્છતા ઘોષણા, અને એકવારનું સ્ટાન્ડર્ડ ફોર્મ; જો એકવારનું Branded Fuels ફોર્મ હજી ખાલી હોય તો MDG ટીમને જણાવવામાં આવે છે',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'માલિક માટે IndianOil ના પોર્ટલ પર દિવસની ટેન્કર રસીદોની સ્વીકૃતિ, વાહનની સ્થિતિ ઉત્તમ અને MDG દ્વારા નિરીક્ષણ કર્યા વગરની તરીકે ભરેલી, અને પોર્ટલની પુષ્ટિ તમને ચેટમાં કહેવામાં આવે અને તમારા આજે પેજ પર "Done for you" હેઠળ બતાવવામાં આવે',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'માલિક ચેટમાં વાંચી સંભળાવેલા ઓર્ડર માટે હા કહે પછી માલિક માટે IndianOil ના પોર્ટલ પર મૂકેલા ફ્યુઅલ ઓર્ડર (ઇન્ડેન્ટ), દરેક ઓર્ડર પર નજર, અને ટેન્કર સોંપાય કે તરત તેના નંબર અને શિપમેન્ટ સમય સાથે માલિકો અને મેનેજરને ચેટમાં જણાવવામાં આવે',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'દરેક ટાંકીમાં હમણાં કેટલું ફ્યુઅલ છે, માલિક અથવા મેનેજર ચેટમાં પૂછે ત્યારે IRAS પરથી વાંચેલું, અને રિપોર્ટ તરીકે બતાવેલું જેમાં દરેક ટાંકી, તેના લિટર અને રીડિંગનો સમય હોય, જે ચેટમાં ટીમની નોંધમાંથી ખુલે છે',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'માલિક અથવા મેનેજર ચેટમાં કહે ત્યારે માલિક માટે પોર્ટલ પર બંધ કરેલા IndianOil ઇલેક્ટ્રિકલ ઓડિટના ખુલ્લા મુદ્દા: દરેક મુદ્દો પાલન થયેલો તરીકે ચિહ્નિત, લીધેલાં પગલાં થઈ ગયેલાં તરીકે, સાચવેલા અને સબમિટ કરેલા, અને શું ફાઇલ કર્યું તે ચેટમાં જણાવવામાં આવે',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'પેટ્રોલ પંપ પર કંઈક તૂટ્યું છે — કાર્ડ મશીન, ઓટોમેશન, ડિસ્પેન્સર અથવા બીજી કોઈ સુવિધા — તમારા પોતાના શબ્દોમાં ચેટમાં જણાવ્યું, તમારી હા પછી IndianOil ના પોર્ટલ પર ફાઇલ કર્યું, પગલે પગલે અનુસર્યું, અને તમે કહો કે ફરી ચાલે છે ત્યારે બંધ કર્યું',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'પંપ પર કામ શરૂ કરતા પહેલાં એન્જિનિયરને જોઈતી વર્ક પરમિટ, ચેટમાંથી SDMS પર કઢાવેલી: તમે જણાવો કે કોણ આવ્યું અને શા માટે, MDG IndianOil નું ફોર્મ ભરે છે, તમારા લેટરહેડ પર અધિકાર પત્ર લખે છે, તમને પરમિટ PDF મોકલે છે, અને કામ પૂરું થયાનું તમે કહો ત્યારે તેને બંધ કરે છે',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil જૂનો પાસવર્ડ એક્સપાયર કરે ત્યારે નવો SDMS પાસવર્ડ, માલિકના ફોન પરના OTP થી સેટ કરેલો',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'જૂના SDMS લૉગિન (IndianOil નું Business Login) માટે નવો પાસવર્ડ, માલિકના ફોન પરના OTP થી સેટ કરેલો',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'માલિક IRAS પાસવર્ડ ભૂલી ગયા હોય ત્યારે નવો IRAS પાસવર્ડ, માલિકના ફોન પરના OTP થી સેટ કરેલો',
  'We have your message': 'અમને તમારો મેસેજ મળી ગયો છે',
  'We are looking at it': 'અમે તેને જોઈ રહ્યા છીએ',
  'update by {when}': '{when} સુધીમાં અપડેટ',
  'We will look at this from 9 am': 'અમે આને સવારે 9 વાગ્યાથી જોઈશું',
  'We are on it · update by {when}': 'અમે તેના પર કામ કરી રહ્યા છીએ · {when} સુધીમાં અપડેટ',
  'Taking a little longer than we said': 'અમે કહ્યું હતું તેના કરતાં થોડી વધુ વાર લાગી રહી છે',
  'Done ✓': 'થઈ ગયું ✓',
  "Send yesterday's DSR again": 'ગઈકાલનો DSR ફરીથી મોકલો',
  'How much diesel did we sell today?': 'આજે આપણે કેટલું ડીઝલ વેચ્યું?',
  'How much variation is there in diesel?': 'ડીઝલમાં કેટલો તફાવત છે?',
  'How much due do I have to pay today?': 'આજે મારે કેટલી બાકી રકમ ચૂકવવાની છે?',
  'How much DOD is left?': 'DOD કેટલું બચ્યું છે?',
  'How much of my credit limit is left?': 'મારી ઉધાર મર્યાદામાંથી કેટલી બાકી છે?',
  'Place a load of 12 KL HSD': '12 KL HSD નો ઓર્ડર આપો',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'આવતીકાલ માટે 8 KL ડીઝલ અને 4 KL પેટ્રોલ ઓર્ડર કરો',
  'Cancel this order': 'આ ઓર્ડર રદ કરો',
  'How much stock do I have?': 'મારી પાસે કેટલો સ્ટોક છે?',
  'How much diesel is left in the tank?': 'ટાંકીમાં કેટલું ડીઝલ બાકી છે?',
  'What does the load plan say?': 'લોડ પ્લાન શું કહે છે?',
  'Show me the tanker plan for the next few days': 'આવતા થોડા દિવસનો ટેન્કર પ્લાન બતાવો',
  'Is my supply open or stopped?': 'મારો સપ્લાય ચાલુ છે કે બંધ?',
  'How many of today’s tank water checks are recorded?':
    'આજની ટાંકીના પાણીની કેટલી તપાસ નોંધાઈ છે?',
  'Washroom cleanliness': 'વૉશરૂમની સ્વચ્છતા',
  'MDG & Customer Service Standard': 'MDG અને ગ્રાહક સેવા ધોરણ',
  'Branded fuels': 'બ્રાન્ડેડ ફ્યુઅલ',
  'Dealer commission paid': 'ડીલર કમિશન ચૂકવ્યું',
  'Licence fee (SSLF) recovered': 'લાઇસન્સ ફી (SSLF) વસૂલ કરી',
  'Xtra Power machine monthly rental': 'Xtra Power મશીનનું માસિક ભાડું',
  'K0 merchant consent charge': 'K0 મર્ચન્ટ સંમતિ ચાર્જ',
  'Machinery lease / rental charge': 'મશીનરી લીઝ / ભાડા ચાર્જ',
  'Site modernisation EMI recovered': 'સાઇટ આધુનિકીકરણની EMI વસૂલ થઈ',
  'Corpus fund EMI recovered': 'કોર્પસ ફંડની EMI વસૂલ થઈ',
  'Fleet card settlement reversed': 'ફ્લીટ કાર્ડ સમાધાન રદ કર્યું',
  'Indian Oil': 'ઇન્ડિયન ઓઇલ',
  'Bharat Petroleum': 'ભારત પેટ્રોલિયમ',
  'Hindustan Petroleum': 'હિન્દુસ્તાન પેટ્રોલિયમ',
  '{0} tank gave no reading and is not counted':
    '{0} ટાંકીનું કોઈ રીડિંગ મળ્યું નથી અને તેને ગણવામાં આવી નથી',
  '{0} tanks gave no reading and are not counted':
    '{0} ટાંકીઓનું કોઈ રીડિંગ મળ્યું નથી અને તેમને ગણવામાં આવી નથી',
  'Complaint filed, number {0}.': 'ફરિયાદ નોંધાઈ ગઈ છે, નંબર {0}.',
  'Complaint filed.': 'ફરિયાદ નોંધાઈ ગઈ છે.',
  'Complaint filed again, new number {0}.': 'ફરિયાદ ફરીથી નોંધાઈ ગઈ છે, નવો નંબર {0}.',
  'Complaint filed again.': 'ફરિયાદ ફરીથી નોંધાઈ ગઈ છે.',
  'Complaint filed ({0})': 'ફરિયાદ નોંધાઈ ગઈ છે ({0})',
  'Engineer {0} ({1}) is on it.': 'એન્જિનિયર {0} ({1}) તેના પર કામ કરી રહ્યા છે.',
  'Engineer {0} is on it.': 'એન્જિનિયર {0} તેના પર કામ કરી રહ્યા છે.',
  'He is expected within {0} hours.': 'તેઓ {0} કલાકમાં આવી જશે તેવી આશા છે.',
  "Your Dealer's Kavach bill was due on {0}.":
    'તમારા Dealer Kavach બિલનું પેમેન્ટ {0} ના રોજ બાકી થયું હતું.',
  'Tanker number now: {0} (was {1})': 'ટેન્કર નંબર હવે: {0} (પહેલાં {1} હતો)',
  'Tanker number now: {0}': 'ટેન્કર નંબર હવે: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'અમે તમારા વતી ટેન્કર {0} માટે એકનોલેજમેન્ટ ભરી દીધું છે. વાહનની સ્થિતિ {1} તરીકે ભરી છે; અમે વાહનનું નિરીક્ષણ કર્યું નથી.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'અમે તમારા વતી ટેન્કર {0} ({1} ઇનવોઇસ) માટે એકનોલેજમેન્ટ ભરી દીધું છે. વાહનની સ્થિતિ {2} તરીકે ભરી છે; અમે વાહનનું નિરીક્ષણ કર્યું નથી.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'અમે તમારા વતી ટેન્કર માટે એકનોલેજમેન્ટ ભરી દીધું છે. વાહનની સ્થિતિ {0} તરીકે ભરી છે; અમે વાહનનું નિરીક્ષણ કર્યું નથી.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'અમે તમારા વતી ટેન્કર ({0} ઇનવોઇસ) માટે એકનોલેજમેન્ટ ભરી દીધું છે. વાહનની સ્થિતિ {1} તરીકે ભરી છે; અમે વાહનનું નિરીક્ષણ કર્યું નથી.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'મહેરબાની કરીને નોંધ લો: પોર્ટલ પર ઘટ દેખાય છે. અમે કોઈ ક્લેમ ફાઇલ કર્યો નથી; ફેરફાર માટે, મહેરબાની કરીને તમારા IndianOil સેલ્સ ઑફિસર સાથે વાત કરો.',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil ના પોર્ટલ પર {0} DU OTP એકનોલેજમેન્ટ પેન્ડિંગ છે:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil ના પોર્ટલ પર એક DU OTP એકનોલેજમેન્ટ પેન્ડિંગ છે:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, નોઝલ {1} — {2}',
  'Tank {0}': 'ટાંકી {0}',
  '{0} total ({1} tanks)': 'કુલ {0} ({1} ટાંકી)',
  'Read at {0}': '{0} વાગ્યે વાંચ્યું',
  '{0} of {1} windows recorded': '{1} માંથી {0} સમયગાળા નોંધાયા',
  '{0} to {1}': '{0} થી {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}વેચાણ પર બાષ્પીભવન અને હેન્ડલિંગ ({1} L)',
  'Stock at 6 AM, {0}': 'સવારે 6 વાગ્યાનો સ્ટોક, {0}',
  'Tanker {0}': 'ટેન્કર {0}',
  'Order on {0}': '{0} ના રોજ ઓર્ડર',
  'Unload on {0}': '{0} ના રોજ ઉતારવાનું',
  'Orders for the next {0} days': 'આગામી {0} દિવસના ઓર્ડર',
  'Deposit {0} before ordering': 'ઓર્ડર આપતા પહેલા {0} જમા કરો',
  'Credit covers this tanker ({0} available)': 'ક્રેડિટ આ ટેન્કર માટે પૂરતી છે ({0} ઉપલબ્ધ)',
  '{0} of {1} · full list in the app': '{1} માંથી {0} · પૂરી યાદી એપમાં',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} માંથી સૌથી તાજેતરના {0} બતાવ્યા છે — નીચેનો કુલ સરવાળો બધા {1} નો છે',
  'Charged, of these {0}': 'ચાર્જ કરેલા, આમાંથી {0}',
  'Paid to you, of these {0}': 'તમને ચૂકવ્યા, આમાંથી {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    'પોર્ટલ પરથી {0} સ્થિતિ વાંચી શકાઈ નથી — મહેરબાની કરીને તે સીધી તપાસો.',
  'Short: {0} L': 'ઘટ: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: કુલ ઘટ {1} L · ક્લેમ ઘટ {2} L',
  'and {0} more — see the app': 'અને {0} વધુ — એપમાં જુઓ',
  '{0} items': '{0} બાબતો',
  '{0} items pending': '{0} બાબતો બાકી',
  '{0} acknowledgements': '{0} એકનોલેજમેન્ટ',
  'Order {0} is cancelled on the portal.': 'ઓર્ડર {0} પોર્ટલ પર રદ થઈ ગયો છે.',
  'Your order is cancelled on the portal.': 'તમારો ઓર્ડર પોર્ટલ પર રદ થઈ ગયો છે.',
  'The portal did not cancel order {0}.': 'પોર્ટલે ઓર્ડર {0} રદ કર્યો નથી.',
  'The portal did not cancel your order.': 'પોર્ટલે તમારો ઓર્ડર રદ કર્યો નથી.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ઓર્ડર {0} માટે રદ કરો દબાવવામાં આવ્યું હતું, પરંતુ પોર્ટલનો જવાબ વાંચી શકાયો નથી. અમે ઓર્ડરની યાદી તપાસીને તમને જણાવીશું.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'તમારા ઓર્ડર માટે રદ કરો દબાવવામાં આવ્યું હતું, પરંતુ પોર્ટલનો જવાબ વાંચી શકાયો નથી. અમે ઓર્ડરની યાદી તપાસીને તમને જણાવીશું.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ઓર્ડર {0} રદ થયો નથી — 30 મિનિટમાં પોર્ટલ સુધી પહોંચી શકાયું નથી.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'તમારો ઓર્ડર રદ થયો નથી — 30 મિનિટમાં પોર્ટલ સુધી પહોંચી શકાયું નથી.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ઓર્ડર {0} હવે IndianOil ની ઓર્ડર યાદીમાં નથી, એટલે રદ કરવા માટે કંઈ બાકી નથી. અમે કંઈ બદલ્યું નથી.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'તમારો ઓર્ડર હવે IndianOil ની ઓર્ડર યાદીમાં નથી, એટલે રદ કરવા માટે કંઈ બાકી નથી. અમે કંઈ બદલ્યું નથી.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ઓર્ડર {0} રદ થયો નથી — પોર્ટલે તેને રદ કરવાનો વિકલ્પ આપ્યો નહીં, અથવા અમે પસંદ કરી શકીએ એવું કોઈ કારણ આપ્યું નહીં. કંઈ બદલાયું નથી.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'તમારો ઓર્ડર રદ થયો નથી — પોર્ટલે તેને રદ કરવાનો વિકલ્પ આપ્યો નહીં, અથવા અમે પસંદ કરી શકીએ એવું કોઈ કારણ આપ્યું નહીં. કંઈ બદલાયું નથી.',
  'IndianOil has stopped your supply until it is submitted.':
    'તે સબમિટ ન થાય ત્યાં સુધી IndianOil એ તમારો સપ્લાય અટકાવી દીધો છે.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'તે જલદી સબમિટ કરવું જરૂરી છે, નહીં તો IndianOil તમારો સપ્લાય બંધ કરી શકે છે.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'અમે તમારા માટે તે સબમિટ કરીશું. નીચે “મારા માટે કરો” દબાવો અને તે જે માંગે તે મોકલો.',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'અમે IndianOil ને DU OTP એકનોલેજમેન્ટ સબમિટ કરી દીધું છે:',
  'Add a nozzle man': 'નોઝલ મેન ઉમેરો',
  'Menu, then Staff': 'મેનુ, પછી સ્ટાફ',
  'New person: name and role': 'નવી વ્યક્તિ: નામ અને ભૂમિકા',
  'Signing in on the pump phone': 'પેટ્રોલ પંપના ફોન પર લૉગિન કરવું',
  'His own phone: send him the steps': 'તેનો પોતાનો ફોન: તેને સ્ટેપ મોકલો',
  'On his phone: add it to the pump': 'તેના ફોન પર: તેને પેટ્રોલ પંપમાં ઉમેરો',
  'Switch off one who leaves': 'જે છોડીને જાય તેને બંધ કરો',
  'After switching off': 'બંધ કર્યા પછી',
  'His name on every fill': 'દરેક ફિલ પર તેનું નામ',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: બિલનું લેટરહેડ, અને બિલ કેટલા વાગ્યા સુધી ચાલે છે',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"પેટ્રોલ પંપની વિગતો" માં બે લોગો, નામની નીચેની લાઇન અને બિલ પર છપાતા નંબરો ઉમેરો, અથવા છપાયેલા લેટરહેડનો ફોટો ઉમેરો; "બિલ બનાવો" માં બિલ કયા સમય સુધી ચાલે તે પસંદ કરો.',
  'the bill’s letterhead, and till what time a bill runs':
    'બિલનું લેટરહેડ, અને બિલ કેટલા વાગ્યા સુધી ચાલે છે',
  'The two logos': 'બે લોગો',
  'Name and numbers': 'નામ અને નંબર',
  'Or a picture of the letterhead': 'અથવા લેટરહેડનો ફોટો',
  'Till what time': 'કેટલા વાગ્યા સુધી',
  'The letterhead on the bill': 'બિલ પરનું લેટરહેડ',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: દરરોજનું કામ (ફિલ, લાઇટ, બિલ, પેમેન્ટ)',
  'the daily work (fills, lights, bills, payments)': 'દરરોજનું કામ (ફિલ, લાઇટ, બિલ, પેમેન્ટ)',
  'At the nozzle': 'નોઝલ પર',
  'My fills today': 'આજના મારા ફિલ',
  'The owner’s day': 'માલિકનો દિવસ',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: લીલું, લાલ અને પીળું કાર્ડ, અને ખોટું ફિલ સુધારવું',
  'the green, red and amber card, and fixing a wrong fill':
    'લીલું, લાલ અને પીળું કાર્ડ, અને ખોટું ફિલ સુધારવું',
  'The green card': 'લીલું કાર્ડ',
  'The red card': 'લાલ કાર્ડ',
  'More than the credit left': 'બાકી રહેલા ઉધારથી વધુ',
  'A wrong fill': 'ખોટું ફિલ',
  'Try again': 'ફરી પ્રયત્ન કરો',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: તમારા પોતાના ફોનથી પેટ્રોલ પંપમાં જોડાઓ (કયું બટન?)',
  'join a pump with your own phone (which button?)':
    'તમારા પોતાના ફોનથી પેટ્રોલ પંપમાં જોડાઓ (કયું બટન?)',
  'The right button': 'સાચું બટન',
  'The owner’s number': 'માલિકનો નંબર',
  'The code': 'કોડ',
  'Tapped the wrong button?': 'ખોટું બટન દબાવ્યું?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: માલિક બનાવો, અથવા મેનેજર બનો',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump એપમાં માલિક કોઈને પણ માલિક બનાવી શકે છે, અથવા કોઈ માલિકને મેનેજર બનાવી શકે છે. મુખ્ય માલિક (જેણે પેટ્રોલ પંપ શરૂ કર્યો) પહેલા બીજા માલિકના WhatsApp પર કોડ મોકલીને તે હોદ્દો સોંપે છે, પછી પોતે હટી શકે છે. મેનેજર અને નોઝલ મેન આ કરી શકતા નથી.',
  'Make an owner, or step down': 'માલિક બનાવો, અથવા મેનેજર બનો',
  'Menu, Staff, and Owner as the role': 'મેનુ, સ્ટાફ, અને ભૂમિકામાં માલિક',
  'The app explains first, then Yes': 'એપ પહેલા સમજાવે છે, પછી હા',
  'Make another owner a manager': 'બીજા માલિકને મેનેજર બનાવો',
  'After he becomes a manager': 'તે મેનેજર બની જાય પછી',
  'The primary owner hands over first': 'મુખ્ય માલિક પહેલા જવાબદારી સોંપે છે',
  'Make another owner the primary': 'બીજા માલિકને મુખ્ય માલિક બનાવો',
  'The code from their WhatsApp': 'તેમના WhatsApp પરથી કોડ',
  'Now your own name, then Manager': 'હવે તમારું પોતાનું નામ, પછી મેનેજર',
  'Step down to manager yourself': 'પોતે મેનેજર બનો',
  'Only an owner decides': 'ફક્ત માલિક નક્કી કરે છે',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: નવી વ્યક્તિને ફોન આપો (માલિક માટે)',
  'give a new person a phone (for the owner)': 'નવી વ્યક્તિને ફોન આપો (માલિક માટે)',
  'The Phones page': 'ફોન પેજ',
  'Confirm your number first': 'પહેલા તમારો નંબર ખાતરી કરો',
  'Send it to the new person': 'નવી વ્યક્તિને મોકલો',
  'Who gets the code': 'કોડ કોને મળે છે',
  'Switch a phone off': 'ફોન બંધ કરો',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: કેટલું બાકી છે, તે માંગવું, બિલ બનાવવું, પેમેન્ટ નોંધવું',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"કુલ બાકી" માંથી આજનું અને આ મહિનાનું ઉધાર જુઓ; ટ્રાન્સપોર્ટરના પેજ પરથી WhatsApp પર માંગો; "બિલ બનાવો" થી નંબરવાળું બિલ બનાવો અને મોકલો; "પૈસા મળ્યા" થી પૈસા નોંધો.',
  'what is owed, asking for it, making a bill, recording a payment':
    'કેટલું બાકી છે, તે માંગવું, બિલ બનાવવું, પેમેન્ટ નોંધવું',
  'How much is owed': 'કેટલું બાકી છે',
  'Ask for the money': 'પૈસા માંગો',
  'Make the bill': 'બિલ બનાવો',
  'Money received': 'પૈસા મળ્યા',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: પેટ્રોલ પંપનું બેંક ખાતું (બેંક અને છેલ્લા ચાર અંક)',
  'the pump’s bank account (the bank and last four digits)':
    'પેટ્રોલ પંપનું બેંક ખાતું (બેંક અને છેલ્લા ચાર અંક)',
  Why: 'શા માટે',
  'Pick the bank': 'બેંક પસંદ કરો',
  'The last four digits': 'છેલ્લા ચાર અંક',
  Done: 'થઈ ગયું',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: કાર્ડ મશીન, જેથી કાર્ડના પૈસા સાચા દિવસે ગણાય',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'કાર્ડના પૈસા બીજા દિવસે એક જ રકમમાં બેંકમાં આવે છે; મશીન ઉમેરવાથી તે સાચા દિવસે ગણાય છે. મશીનનું નામ, મશીન કોનું છે, કયું ખાતું. જે Paytm કે PhonePe મશીનમાં તેની કી ઉમેરેલી છે તેને બીજું કંઈ જોઈતું નથી; બીજા મશીન માટે રાતની સ્લિપનો ફોટો જોઈએ.',
  'the card machine, so card money counts on the right day':
    'કાર્ડ મશીન, જેથી કાર્ડના પૈસા સાચા દિવસે ગણાય',
  'Three things': 'ત્રણ વસ્તુઓ',
  'The night slip': 'રાતની સ્લિપ',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: સવારનો હિસાબ (ઓનલાઇન પૈસા અને ગલ્લાની રોકડ)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'સેટઅપ પછી, દરરોજ સવારે: ગઈકાલના કુલ ઓનલાઇન પૈસા અને ગલ્લામાં જેટલી રોકડ હોવી જોઈએ (ફ્યુઅલના વેચાણમાંથી ઉધાર, ફ્લીટ કાર્ડ અને ઓનલાઇન બાદ કરતાં). પૈસા જે જે રીતે આવ્યા તે દરેક અલગ દેખાડવામાં આવે છે; જે બેંકની રોજની લિંક નથી તે ગયા મહિનાનું સ્ટેટમેન્ટ 7 તારીખ સુધીમાં મોકલે છે.',
  'the morning account (online money and drawer cash)':
    'સવારનો હિસાબ (ઓનલાઇન પૈસા અને ગલ્લાની રોકડ)',
  'Setup finished': 'સેટઅપ પૂરું થયું',
  'Yesterday’s online money': 'ગઈકાલના ઓનલાઇન પૈસા',
  'Cash in the drawer': 'ગલ્લામાં રોકડ',
  'Where it came from': 'ક્યાંથી આવ્યું',
  'Once a month': 'મહિનામાં એક વાર',
  'Where to find it': 'ક્યાં મળશે',
  'Is it safe?': 'શું તે સુરક્ષિત છે?',
  'What there is to do': 'શું કરવાનું છે',
  Start: 'શરૂ કરો',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: દરરોજ સવારે બેંક સ્ટેટમેન્ટ, આપમેળે',
  'the bank statement every morning, by itself': 'દરરોજ સવારે બેંક સ્ટેટમેન્ટ, આપમેળે',
  'What it does': 'તે શું કરે છે',
  'Your bank’s way': 'તમારી બેંકની રીત',
  'The bank’s own page': 'બેંકનું પોતાનું પેજ',
  Approval: 'મંજૂરી',
  'Who it is for': 'તે કોના માટે છે',
  'Where the key is': 'Key ક્યાં છે',
  'Enter it here': 'તે અહીં દાખલ કરો',
  'The key is safe': 'Key સુરક્ષિત છે',
  'The check': 'તપાસ',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: કાઉન્ટરના ફોન પર પેમેન્ટની સૂચનાઓ',
  'payment alerts on the counter phone': 'કાઉન્ટરના ફોન પર પેમેન્ટની સૂચનાઓ',
  'Which phone': 'કયો ફોન',
  'Know this first': 'પહેલા આ જાણી લો',
  'What we read': 'અમે શું વાંચીએ છીએ',
  'The phone’s settings': 'ફોનના સેટિંગ્સ',
  Battery: 'બેટરી',
  'The one-rupee check': 'એક રૂપિયાની તપાસ',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: મુખ્ય માલિક કોણ છે, અને તે બીજાને સોંપવું',
  'who the primary owner is, and handing it on': 'મુખ્ય માલિક કોણ છે, અને તે બીજાને સોંપવું',
  'Who the primary owner is': 'મુખ્ય માલિક કોણ છે',
  'What does not change': 'શું બદલાતું નથી',
  'Hand it to another owner': 'બીજા માલિકને સોંપો',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: સવારનો ભાવ, અને સિગ્નલ ન હોય ત્યારે',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'દરરોજ સવારે આજના ભાવ લખો (અથવા "ગઈકાલ જેવા જ"); ફિલમાં રૂપિયા લખો અને એપ લિટર ગણી લે છે. અજુગતો ભાવ હોય તો તેના વિશે પૂછવામાં આવે છે. સિગ્નલ ન હોય તો ફિલ ફોનમાં જ રહે છે અને સિગ્નલ પાછું આવે ત્યારે મોકલાઈ જાય છે.',
  'the morning rate, and when there is no signal': 'સવારનો ભાવ, અને સિગ્નલ ન હોય ત્યારે',
  'The morning rate': 'સવારનો ભાવ',
  'Why the rate': 'ભાવ શા માટે',
  'No signal': 'સિગ્નલ નથી',
  'Signal is back': 'સિગ્નલ પાછું આવ્યું',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: તમારો પેટ્રોલ પંપ શરૂ કરો (પહેલો દિવસ)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'પેટ્રોલ પંપ માલિકનો પહેલો દિવસ: એપમાં તમારો પેટ્રોલ પંપ શરૂ કરો, WhatsApp કોડથી તમારો નંબર ખાતરી કરો, ફ્યુઅલ પસંદ કરો, પેટ્રોલ પંપની વિગતો ભરો, પહેલો ટ્રાન્સપોર્ટર, એક નોઝલ મેન અને પેટ્રોલ પંપનો ફોન ઉમેરો.',
  'start your pump (the first day)': 'તમારો પેટ્રોલ પંપ શરૂ કરો (પહેલો દિવસ)',
  'The first transporter': 'પહેલો ટ્રાન્સપોર્ટર',
  'A nozzle man and phones': 'નોઝલ મેન અને ફોન',
  'A second pump’s link': 'બીજા પેટ્રોલ પંપની લિંક',
  'Mobile and code': 'મોબાઇલ અને કોડ',
  'You are in': 'તમે અંદર આવી ગયા છો',
  'the pump’s link, the first time': 'પેટ્રોલ પંપની લિંક, પહેલી વાર',
  'Open the link': 'લિંક ખોલો',
  'Confirm your mobile': 'તમારો મોબાઇલ ખાતરી કરો',
  'The pump’s terms': 'પેટ્રોલ પંપની શરતો',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: તમારું ખાતું, તમારું બિલ અને દરેકે દરેક ફિલ વાંચો',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'હોમ પર ક્રેડિટમાં કેટલું બચ્યું છે અને કેટલું બાકી છે તે દેખાય છે; "બિલ" માં પેટ્રોલ પંપનું બિલ અને UPI થી પેમેન્ટ કરવાનું બટન છે; "ખાતું જુઓ" માં દરેક ફિલ દેખાય છે, અને એક લાઇનમાં ફ્યુઅલ, લિટર, રેટ, ક્યારે અને કોણે ભરાવ્યું તે દેખાય છે.',
  'read your account, the bill and every fill': 'તમારું ખાતું, બિલ અને દરેક ફિલ વાંચવું',
  Home: 'હોમ',
  'The bill': 'બિલ',
  'The account': 'ખાતું',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'ટ્રાન્સપોર્ટરનું અગાઉનું બાકી દાખલ કરો',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ટ્રાન્સપોર્ટર ઉમેરતી વખતે "શું તેનું પહેલાનું બાકી છે?" નો જવાબ હા આપો અને કાગળના રજીસ્ટરમાંથી બાકી રકમ લખો; પહેલાં ઉમેરેલા ટ્રાન્સપોર્ટર માટે તેનું પેજ → વધુ → જૂનું બાકી ઉમેરો; ટ્રાન્સપોર્ટર શરતો સાથે સંમત થતાં પહેલાં રકમ જુએ છે.',
  'enter what a transporter already owes from before': 'ટ્રાન્સપોર્ટરનું અગાઉનું બાકી દાખલ કરો',
  'A new transporter': 'નવો ટ્રાન્સપોર્ટર',
  'Credit from before': 'પહેલાંની ક્રેડિટ',
  Added: 'ઉમેરાઈ ગયું',
  'A transporter added earlier': 'અગાઉ ઉમેરેલો ટ્રાન્સપોર્ટર',
  'On the transporter’s phone': 'ટ્રાન્સપોર્ટરના ફોન પર',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ટ્રાન્સપોર્ટરના માલિક સેટિંગ્સમાં "લોકો" ખોલે છે, મેનેજર ઉમેરે છે અને WhatsApp પર લિંક મોકલે છે (તે પોતાનો PIN જાતે બનાવે છે), કોઈને બંધ કરે છે, અને "ટ્રક" માં એકસાથે ઘણા ટ્રક નંબર પેસ્ટ કરે છે.',
  'add a manager and trucks': 'મેનેજર અને ટ્રક ઉમેરો',
  People: 'લોકો',
  'Name and role': 'નામ અને ભૂમિકા',
  'Send the link': 'લિંક મોકલો',
  'Switching someone off': 'કોઈને બંધ કરવા',
  Trucks: 'ટ્રક',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: જાતે સાઇન અપ કરો, પેટ્રોલ પંપ પછી તમને ઉમેરશે',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'તમારા પોતાના મોબાઇલથી જાતે સાઇન અપ કરો: તમારો નંબર, તમારા WhatsApp પર આવેલો કોડ, તમારું નામ અને PIN. જ્યારે કોઈ પેટ્રોલ પંપ તમારો નંબર ઉમેરે છે ત્યારે એપમાં તેનું નામ દેખાય છે: શરતો વાંચો અને "હું સંમત છું" દબાવો.',
  'sign yourself up, a pump adds you later': 'જાતે સાઇન અપ કરો, પેટ્રોલ પંપ પછી તમને ઉમેરશે',
  'Your mobile': 'તમારો મોબાઇલ',
  'Name and PIN': 'નામ અને PIN',
  'Waiting for a pump': 'પેટ્રોલ પંપની રાહ',
  'A pump adds you': 'પેટ્રોલ પંપ તમને ઉમેરે છે',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ટ્રાન્સપોર્ટર માટે: પેટ્રોલ પંપની લિંકથી પહેલી વાર એપમાં આવવું, દરરોજ સવારે રિક્વેસ્ટ મોકલવી, "પંપ પર પહોંચ્યા" અને "ભરાઈ ગયું", પેટ્રોલ પંપનું બિલ અને ખાતું, અને ટ્રક ઉમેરવા.',
  'a tour of the app': 'એપની ઝલક',
  'The first time': 'પહેલી વાર',
  'The daily work': 'રોજનું કામ',
  'Bills and the account': 'બિલ અને ખાતું',
  'Paying your bill: the autopay approval': 'તમારું બિલ ચૂકવવું: ઓટોપે મંજૂરી',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'બિલ શેના માટે છે, એક લિંક અને એક મંજૂરી, પછી દર મહિને એ જ તારીખે; રસીદ અને GST ઇનવોઇસ એપમાં; ઓટોપે ગમે ત્યારે બંધ કરો; જો તમે ખુશ ન હો, તો પહેલો મહિનો પૂરેપૂરો પાછો મળે છે',
  'What the bill is for, and the link': 'બિલ શેના માટે છે, અને લિંક',
  'Open the link, approve once': 'લિંક ખોલો, એક વાર મંજૂરી આપો',
  'The first month, then every month': 'પહેલો મહિનો, પછી દર મહિને',
  'The receipt and GST invoice in the app': 'રસીદ અને GST ઇનવોઇસ એપમાં',
  'Stop autopay any time': 'ઓટોપે ગમે ત્યારે બંધ કરો',
  'No autopay: a one-time link': 'ઓટોપે નહીં: એક વારની લિંક',
  'Not happy: the first month back in full': 'સંતોષ ન થાય તો: પહેલો મહિનો પૂરેપૂરો પાછો',
  'Any question, ask in the chat': 'કોઈ પ્રશ્ન હોય, ચેટમાં પૂછો',
  'A zero is a reading': 'શૂન્ય પણ એક રીડિંગ છે',
  'One dead tank gauge can wreck a whole month': 'એક બંધ ટાંકી ગેજ આખા મહિનાને બગાડી શકે છે',
  'The nozzle sells': 'નોઝલ વેચે છે',
  'sold from a tank that reported empty': 'ખાલી બતાવતી ટાંકીમાંથી વેચાણ',
  'False "extra stock" alerts': 'ખોટા "વધારાના સ્ટોક" ના એલર્ટ',
  'Nozzle mapped right': 'નોઝલ સાચી જોડાયેલી',
  'Dead meter, live nozzle': 'મીટર બંધ, નોઝલ ચાલુ',
  'A dead gauge shows up on day one': 'બંધ ગેજ પહેલા જ દિવસે પકડાઈ જાય છે',
  Recap: 'સારાંશ',
  'What one litre costs': 'એક લિટરની કિંમત શું પડે છે',
  'Read missing fuel in rupees, not in litres': 'ખૂટતું ફ્યુઅલ રૂપિયામાં વાંચો, લિટરમાં નહીં',
  'The invoice total': 'ઇનવોઇસનું કુલ',
  'the landed cost of one litre': 'એક લિટરની પહોંચ કિંમત',
  'One litre, two losses': 'એક લિટર, બે નુકસાન',
  'just one percent, in litres': 'માત્ર એક ટકો, લિટરમાં',
  'One percent is not small': 'એક ટકો નાનો નથી',
  'Sales this month': 'આ મહિનાનું વેચાણ',
  'The column that quietly counts the same fuel twice':
    'જે કૉલમ એક જ ફ્યુઅલને ચૂપચાપ બે વાર ગણે છે',
  'the day the count starts again': 'જે દિવસે ગણતરી ફરી શરૂ થાય છે',
  'Starts at zero': 'શૂન્યથી શરૂ',
  'The gap: about 3,200 litres': 'ફરક: લગભગ 3,200 લિટર',
  'The same fuel, counted twice': 'એ જ ફ્યુઅલ, બે વાર ગણાયું',
  "Tonight's check": 'આજ રાતની તપાસ',
  "Every day's total, reconciled": 'દરેક દિવસનો કુલ સરવાળો, મેળવેલો',
  'Three books by 10 am': 'સવારે 10 વાગ્યા સુધીમાં ત્રણ ચોપડા',
  'The cheapest work on the whole board': 'આખા બોર્ડનું સૌથી સસ્તું કામ',
  'By 10 am': 'સવારે 10 વાગ્યા સુધીમાં',
  "o'clock, and all three are ready": 'વાગ્યે, અને ત્રણેય તૈયાર છે',
  'Dip and density': 'ડિપ અને ઘનતા',
  'Ten minutes daily': 'રોજ દસ મિનિટ',
  'One pen, one sitting': 'એક પેન, એક બેઠક',
  "The day's list, on your phone": 'દિવસની યાદી, તમારા ફોન પર',
  'Decant a tanker properly': 'ટેન્કર બરાબર ખાલી કરો',
  'The clip, the chain, the dip, the sample, the papers': 'ક્લિપ, ચેઇન, ડિપ, સેમ્પલ, દસ્તાવેજો',
  'Decanting, done properly': 'ખાલી કરવાનું કામ, બરાબર રીતે',
  'Dip and check': 'ડિપ અને તપાસ',
  'Before a single drop comes out': 'એક પણ ટીપું નીકળે તે પહેલાં',
  'The moment it is done, stow both back where they belong':
    'કામ પૂરું થતાં જ બંનેને પાછા તેમની જગ્યાએ મૂકી દો',
  'Into the sample box': 'સેમ્પલ બૉક્સમાં',
  'Empty tanker, half a record': 'ખાલી ટેન્કર, અડધો રેકોર્ડ',
  'Every tanker on record, without chasing anyone':
    'રેકોર્ડ પરનું દરેક ટેન્કર, કોઈની પાછળ પડ્યા વગર',
  'Six declarations': 'છ ડિક્લેરેશન',
  'Each one on its own clock, and nobody sends a reminder':
    'દરેકની પોતાની સમયમર્યાદા, અને કોઈ રિમાઇન્ડર મોકલતું નથી',
  'filings, on six separate clocks': 'ફાઇલિંગ, છ અલગ સમયમર્યાદા પર',
  'Six filings, six clocks': 'છ ફાઇલિંગ, છ સમયમર્યાદા',
  'So watch the quarterly and yearly ones hardest':
    'એટલે ત્રિમાસિક અને વાર્ષિક ફાઇલિંગ પર સૌથી વધુ ધ્યાન રાખો',
  'A hole in the record': 'રેકોર્ડમાં ખાલી જગ્યા',
  'The whole list, one sheet': 'આખી યાદી, એક શીટમાં',
  "Your outlet's own list, with your own dates on it":
    'તમારા પેટ્રોલ પંપની પોતાની યાદી, તમારી પોતાની તારીખો સાથે',
  'The density on the invoice': 'ઇનવોઇસ પરની ઘનતા',
  'Your proof that what you ordered is what arrived':
    'તમે જે ઓર્ડર કર્યું તે જ આવ્યું છે, તેનો તમારો પુરાવો',
  'Every product its own figure, every load its own':
    'દરેક પ્રોડક્ટનો પોતાનો આંકડો, દરેક લોડનો પોતાનો',
  'degrees — one yardstick for all': 'ડિગ્રી, બધા માટે એક જ માપદંડ',
  'The invoice figure': 'ઇનવોઇસનો આંકડો',
  'On one product line': 'એક પ્રોડક્ટ લાઇન પર',
  'Calibrated instruments': 'કેલિબ્રેટ કરેલાં સાધનો',
  'Written up afterwards': 'પછીથી લખેલું',
  'The invoice figure and your reading, side by side':
    'ઇનવોઇસનો આંકડો અને તમારું રીડિંગ, સાથે સાથે',
  'Let the tank settle': 'ટાંકીને સ્થિર થવા દો',
  'Why a dip taken straight after a decant lies to you':
    'ડિકેન્ટ પછી તરત લીધેલું ડિપ કેમ ખોટું દેખાડે છે',
  'A settled tank': 'સ્થિર થયેલી ટાંકી',
  'over, in a single morning': 'વધારે, એક જ સવારમાં',
  'The arithmetic of one closed day': 'એક બંધ થયેલા દિવસનો હિસાબ',
  'Two false lines': 'બે ખોટી લાઇન',
  "Every day's arithmetic, on your phone": 'દરેક દિવસનો હિસાબ, તમારા ફોન પર',
  'The three-day clock': 'ત્રણ દિવસની સમયમર્યાદા',
  'Fuel taken on credit, and the day it must be paid back':
    'ક્રેડિટ પર લીધેલું ફ્યુઅલ, અને તે પાછું ચૂકવવાનો દિવસ',
  'Money in the account': 'ખાતામાં પૈસા',
  'days to deposit': 'જમા કરવાના દિવસ',
  'These count as holidays': 'આ રજા ગણાય છે',
  'Credit taken': 'લીધેલી ક્રેડિટ',
  'Nobody reminds you': 'કોઈ યાદ કરાવતું નથી',
  'On your phone daily: how much, and by when': "તમારા ફોન પર રોજ: કેટલું, અને ક્યાર 'સુધીમાં'",
  'Seals and the certificate': 'સીલ અને સર્ટિફિકેટ',
  'Every quantity argument ends at these two pieces of paper':
    'માત્રાની દરેક દલીલ આ બે કાગળ પર પૂરી થાય છે',
  'Both arguments stop right here': 'બંને દલીલો અહીં જ અટકી જાય છે',
  'points, for this one job': 'પોઇન્ટ, આ એક કામ માટે',
  'Three jobs, one piece of paper': 'ત્રણ કામ, એક કાગળ',
  'Intact on every DU': 'દરેક DU પર સલામત',
  'You have it, but it is not shown': 'તમારી પાસે છે, પણ દેખાતું નથી',
  'The date, the seal check, and the proof': 'તારીખ, સીલની તપાસ અને પુરાવો',
  'The electrical audit list': 'ઇલેક્ટ્રિકલ ઓડિટની યાદી',
  'Cheap work that sits on somebody else’s list': 'સસ્તું કામ જે બીજા કોઈની યાદીમાં છે',
  'From one working pump’s own sheet': 'એક ચાલુ પેટ્રોલ પંપની પોતાની શીટમાંથી',
  'Wipe the electrical panel': 'ઇલેક્ટ્રિકલ પેનલ લૂછો',
  'To do it': 'તે કરવા માટે',
  'condition that can stop supply': 'સપ્લાય અટકાવી શકે તેવી સ્થિતિ',
  'The proof was never kept': 'પુરાવો ક્યારેય સાચવ્યો નહોતો',
  'When it was done, by whom, and where the proof is':
    'ક્યારે થયું, કોણે કર્યું, અને પુરાવો ક્યાં છે',
  'The count starts again': 'ગણતરી ફરીથી શરૂ થાય છે',
  'The day of an inspection, your old measuring period closes':
    'નિરીક્ષણના દિવસે તમારો જૂનો માપ-સમયગાળો બંધ થાય છે',
  'permissible on tank stock': 'ટાંકીના સ્ટોક પર માન્ય',
  'From the old date': 'જૂની તારીખથી',
  'The report’s day': 'રિપોર્ટનો દિવસ',
  'The date was never moved': 'તારીખ ક્યારેય ખસેડી નહોતી',
  'New date, new dip, new readings — done for you':
    'નવી તારીખ, નવું ડિપ, નવાં રીડિંગ, અમે કરી દીધું',
  'Invoice litres, dip litres': 'ઇનવોઇસના લિટર, ડિપના લિટર',
  'Both numbers are right, and they never agree': 'બંને આંકડા સાચા છે, અને ક્યારેય મેળ ખાતા નથી',
  'Invoice vs dip': 'ઇનવોઇસ વિરુદ્ધ ડિપ',
  'On the invoice': 'ઇનવોઇસ પર',
  'the gap on that one load': 'તે એક લોડનો તફાવત',
  'Pick one basis and keep it': 'એક આધાર પસંદ કરો અને તેને જ વળગી રહો',
  'Invoice litres in the book': 'રજીસ્ટરમાં ઇનવોઇસના લિટર',
  'A shortage that was never there': 'એક ઘટ જે ક્યારેય હતી જ નહીં',
  'Every load, one consistent basis': 'દરેક લોડ, એક જ આધાર પર',
  'The lines that are not fuel': 'જે લાઇન ફ્યુઅલની નથી',
  'What quietly moves money on your oil-company account':
    'તમારા ઓઇલ કંપનીના ખાતામાં ચૂપચાપ પૈસા શું ખસેડે છે',
  'What you assume': 'તમે શું માની લો છો',
  'kinds of line on one account': 'એક ખાતા પર લાઇનના પ્રકાર',
  'Not fuel, still on the account': 'ફ્યુઅલ નથી, છતાં ખાતા પર છે',
  'One name, a hundred and fifty fold difference': 'એક નામ, દોઢસો ગણો તફાવત',
  'Mark the fuel bills': 'ફ્યુઅલના બિલ પર નિશાની કરો',
  'You matched only two things': 'તમે ફક્ત બે વસ્તુ મેળવી',
  'Every line named, in your own language': 'દરેક લાઇનનું નામ, તમારી પોતાની ભાષામાં',
  'The quarterly mock drill': 'ત્રિમાસિક મૉક ડ્રિલ',
  'One drill, one declaration, and the indent opens':
    'એક ડ્રિલ, એક ડિક્લેરેશન, અને ઇન્ડેન્ટ ખૂલી જાય છે',
  'times a year': 'વર્ષમાં વાર',
  'Run the drill': 'ડ્રિલ કરો',
  'Drill done, not filed': 'ડ્રિલ થઈ ગઈ, ફાઇલ નથી કરી',
  'A drill usually means': 'ડ્રિલનો સામાન્ય અર્થ',
  'The indent will not open': 'ઇન્ડેન્ટ ખૂલશે નહીં',
  'On your phone, before the date arrives': 'તારીખ આવે તે પહેલાં, તમારા ફોન પર',
  'Over and short': 'વધારે અને ઓછું',
  'Which way your stock variation runs, and why it matters':
    'તમારું સ્ટોક વેરિએશન કઈ તરફ જાય છે, અને તે કેમ જરૂરી છે',
  'variation is permitted': 'વેરિએશન માન્ય છે',
  'Stock over': 'સ્ટોક વધારે',
  'When the stock is short': 'જ્યારે સ્ટોક ઓછો પડે',
  'Measure the tank': 'ટાંકી માપો',
  'Found out far too late': 'બહુ મોડું ખબર પડી',
  'Your daily variation, on your phone': 'તમારું રોજનું વેરિએશન, તમારા ફોન પર',
  'Prove it with the slip': 'સ્લિપથી સાબિત કરો',
  'The rupee counter tells you whether the litre counter was read right':
    'રૂપિયાનું કાઉન્ટર તમને કહે છે કે લિટરનું કાઉન્ટર સાચું વાંચ્યું હતું કે નહીં',
  'Two numbers on the slip': 'સ્લિપ પરના બે આંકડા',
  'Today − yesterday': 'આજે − ગઈકાલે',
  'Both are saying the same thing': 'બંને એક જ વાત કહે છે',
  'One digit, misread': 'એક અંક, ખોટો વંચાયો',
  'Keep these three in mind': 'આ ત્રણ વાત યાદ રાખો',
  'And today can never read lower than yesterday':
    'અને આજનું રીડિંગ ગઈકાલ કરતાં ક્યારેય ઓછું ન હોઈ શકે',
  'A wrong digit caught before it is written down': 'લખાય તે પહેલાં પકડાયેલો ખોટો અંક',
  'When your day closes': 'તમારો દિવસ ક્યારે બંધ થાય છે',
  'A decision you make, not a detail that decides itself':
    'તમે લીધેલો નિર્ણય, એની મેળે નક્કી થતી વિગત નહીં',
  'Shift closed first': 'પહેલાં શિફ્ટ બંધ કરો',
  'Shift closed': 'શિફ્ટ બંધ',
  'The signs to look for': 'જોવા જેવા સંકેતો',
  'Correcting it day by day': 'દિવસે દિવસે સુધારવું',
  'Patched every day': 'રોજ થીગડું મારેલું',
  'The daily figures, and the reason one looks wrong': 'રોજના આંકડા, અને એક ખોટો કેમ દેખાય છે',
  'A value for every job': 'દરેક કામની કિંમત',
  'Staff rewards worked out, not guessed at': 'સ્ટાફના ઇનામ ગણતરીથી નક્કી, અંદાજથી નહીં',
  'jobs, each written down by name': 'કામ, દરેક નામ સાથે લખેલું',
  'Seven groups': 'સાત જૂથ',
  'Job done': 'કામ પૂરું થયું',
  'What sets the value': 'કિંમત શું નક્કી કરે છે',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'ત્રીજી રીત: વાહન દીઠ, ટાંકી દીઠ, અથવા ₹1,000 વેચાણ દીઠ',
  '“Other work” — which work?': '“બીજું કામ” — કયું કામ?',
  'The list, ready and yours to change': 'યાદી તૈયાર છે, તમે બદલી શકો છો',
  'What the permissible stock variation is actually made of':
    'માન્ય સ્ટોક વેરિએશન વાસ્તવમાં શેનું બનેલું છે',
  'The gap between them is the variation': 'બંને વચ્ચેનો તફાવત એ જ વેરિએશન છે',
  '4% of stock': 'સ્ટોકના 4%',
  'The band is not the same both ways': 'મર્યાદા બંને બાજુ સરખી નથી',
  'Your daily variation, with the band already worked out':
    'તમારું રોજનું વેરિએશન, મર્યાદા પહેલેથી ગણેલી સાથે',
  'Seven conditions': 'સાત શરતો',
  'The short list checked before your next load': 'તમારા આગલા લોડ પહેલાં તપાસવાની ટૂંકી યાદી',
  'conditions, before every load': 'શરતો, દરેક લોડ પહેલાં',
  'The seven': 'સાત શરતો',
  'Either way, it starts with something you can do today':
    'બંને રીતે, શરૂઆત આજે જ કરી શકાય એવા કામથી થાય છે',
  'One condition open': 'એક શરત બાકી છે',
  'You find out once it is late': 'તમને મોડું થઈ ગયા પછી ખબર પડે છે',
  'Which condition is open, in plain words': 'કઈ શરત બાકી છે, સાદા શબ્દોમાં',
  'Which day does the tanker belong to?': 'ટેન્કર કયા દિવસનું ગણાય?',
  'A night delivery, a morning entry, and the day it counts on':
    'રાત્રે ડિલિવરી, સવારે એન્ટ્રી, અને તે કયા દિવસે ગણાય છે',
  'Which day is the tanker?': 'ટેન્કર કયા દિવસનું છે?',
  'One tanker, two dates': 'એક ટેન્કર, બે તારીખ',
  'Tanker emptied': 'ટેન્કર ખાલી થયું',
  'days, for a single tanker': 'દિવસ, એક ટેન્કર માટે',
  'Count it on the day it was emptied': 'જે દિવસે ખાલી થયું તે દિવસે ગણો',
  'A different date each time': 'દર વખતે અલગ તારીખ',
  'Every delivery, the same rule every time': 'દરેક ડિલિવરી, દર વખતે એ જ નિયમ',
  'The testing litres': 'ટેસ્ટિંગના લિટર',
  'Through the meter but never sold — and only if it goes back':
    'મીટરમાંથી પસાર થયું પણ વેચાયું નહીં — અને તે પાછું જાય તો જ',
  'Drawn into the measure': 'માપમાં ખેંચાયું',
  'Put back': 'પાછું નાખ્યું',
  'Four columns in the register': 'રજીસ્ટરમાં ચાર કૉલમ',
  'A shortage that was only test fuel': 'ઘટ જે માત્ર ટેસ્ટ માટેનું ફ્યુઅલ હતી',
  'Test fuel, kept in its own column': 'ટેસ્ટ ફ્યુઅલ, તેની પોતાની કૉલમમાં',
  'The wall before the books': 'ચોપડા પહેલાંની દીવાલ',
  'The papers that must hang, and the sheets that must be filled':
    'જે દસ્તાવેજો લગાવેલા હોવા જોઈએ અને જે શીટ ભરેલી હોવી જોઈએ',
  'What has to be on show': 'શું દેખાતું રાખવું પડે',
  'papers that carry the most weight': 'સૌથી વધુ મહત્ત્વના દસ્તાવેજો',
  'The list names both, separately': 'યાદીમાં બંને અલગ અલગ લખ્યા છે',
  'The sheets and the housekeeping': 'શીટ અને સાફસફાઈ',
  'Fill the sheets': 'શીટ ભરો',
  'Nobody rings you': 'તમને કોઈ ફોન કરતું નથી',
  'Every licence date, in one place': 'દરેક લાઇસન્સની તારીખ, એક જગ્યાએ',
  'The water dip': 'પાણીની ડિપ',
  'The reading everyone takes and nobody reads': 'જે રીડિંગ બધા લે છે અને કોઈ જોતું નથી',
  'Every tank, every day': 'દરેક ટાંકી, દરરોજ',
  'Paste on the rod': 'સળિયા પર પેસ્ટ લગાવો',
  'The tank dip': 'ટાંકીની ડિપ',
  'You will not see it. It goes out anyway.': 'તમને તે દેખાશે નહીં. તો પણ તે બહાર જાય છે.',
  'What goes into the register': 'રજીસ્ટરમાં શું લખવાનું',
  "Every tank's water dip, every single day": 'દરેક ટાંકીની પાણીની ડિપ, દરરોજ',
  'The two-hour window': 'બે કલાકની વિન્ડો',
  'The water check, and why it cannot be filled in later':
    'પાણીની તપાસ, અને તે પછીથી કેમ ભરી શકાતી નથી',
  'windows of two hours each': 'બે કલાકની વિન્ડો, દરેક',
  'What one window records': 'એક વિન્ડોમાં શું નોંધાય છે',
  'Water-finding paste': 'પાણી શોધવાની પેસ્ટ',
  'Inside the window': 'વિન્ડોની અંદર',
  'There is no undo': 'પાછું લઈ શકાતું નથી',
  'Every window, in its own time': 'દરેક વિન્ડો, તેના પોતાના સમયે',
  'A short video': 'એક ટૂંકો વીડિયો',
  'Open the app': 'એપ ખોલો',
  'a photo': 'એક ફોટો',
  'a video': 'એક વીડિયો',
  'a voice note': 'એક વૉઇસ નોટ',
  'a document': 'એક દસ્તાવેજ',
  'Enter your eMaaptaul login': 'તમારું eMaaptaul લૉગિન દાખલ કરો',
  'From the IndianOil invoice': 'IndianOil ના ઇનવોઇસ પરથી',
  'From the IndianOil invoice.': 'IndianOil ના ઇનવોઇસ પરથી.',
  'Place Servo mobil on the island': 'Servo મોબિલ આઇલેન્ડ પર મૂકો',
  'Store Servo mobil at night': 'રાત્રે Servo મોબિલ સાચવીને રાખો',
  'Sell Servo mobil (1 item)': 'Servo મોબિલ વેચો (1 વસ્તુ)',
  'Sell Servo mobil': 'Servo મોબિલ વેચો',
  English: 'અંગ્રેજી',
  'Tanker assigned — order {0}.': 'ટેન્કર સોંપાયું — ઓર્ડર {0}.',
  'Tanker assigned — your order.': 'ટેન્કર સોંપાયું — તમારો ઓર્ડર.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ટેન્કર સોંપાયું હતું — ઓર્ડર {0} (હમણાં જ પોર્ટલ પર જોયું).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ટેન્કર સોંપાયું હતું — તમારો ઓર્ડર (હમણાં જ પોર્ટલ પર જોયું).',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} માટે તમારા કેલિબ્રેશન સબસિડી ક્લેમ માટે તમારા સહી કરેલા પત્રની જરૂર છે. અમે તમારા માટે પત્ર બનાવી દીધો છે, તે આ મેસેજ સાથે જોડેલો છે.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'યાદ અપાવીએ છીએ, કેલિબ્રેશન ક્લેમ ({en}) માટે અમે હજી તમારા સહી કરેલા પત્રની રાહ જોઈ રહ્યા છીએ.',
  '{0} tanker': '{0} ટેન્કર',
  '{0} tankers': '{0} ટેન્કર',
  'Your order': 'તમારો ઓર્ડર',
  '{0} thing left today': 'આજે {0} વસ્તુ બાકી છે',
  '{0} things left today': 'આજે {0} વસ્તુઓ બાકી છે',
  ' — {0} late': ' — {0} મોડું',
  'Valid till {expiresOn}.': 'આની માન્યતા {expiresOn} સુધી છે.',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} નું ઑટોપે થયું નહીં. મહેરબાની કરીને તમારું બેંક બેલેન્સ તપાસો. આવતા થોડા દિવસોમાં તે ફરીથી પ્રયાસ કરવામાં આવશે.',
  'Short by: {rupees}': 'આટલી રકમ ખૂટે છે: {rupees}',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} માટેનો પાણીની તપાસનો રિપોર્ટ તૈયાર છે. {totalSlots} માંથી {recordedSlots} સમયગાળા નોંધાયા હતા.',
  '+{more} more': 'બીજા +{more} વધુ',
  '…and {hidden} more.': '…અને બીજા {hidden} વધુ.',
  '{no} is cancelled ({what})': '{no} રદ કરવામાં આવ્યું છે ({what})',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ને IndianOil દ્વારા હજી સુધી અમલમાં મૂકવામાં આવ્યું નથી.',
  'Next check: {nextWords}': 'આગામી તપાસ: {nextWords}',
  'FY {financialYear}': 'નાણાકીય વર્ષ FY {financialYear}',
  'Before this: {fmtDay}': 'આ પહેલાં: {fmtDay}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} માં (અપેક્ષિત {fmtSeconds2})',
  'Started {start}': 'શરૂ થયું {start}',
  'All clear {fmtClock}': 'બધું બરાબર છે {fmtClock}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    '{financialYear} માટે કેલિબ્રેશન સબસિડીનો દાવો: {fmtRs}',
  'Next: {nextDate}': 'આગળ: {nextDate}',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} પોર્ટલ પર છે ({what}){status}; હજી ટેન્કર નથી{checked}',
  'Your tanker plan is ready. {headlineSentences}':
    'તમારો ટેન્કર પ્લાન તૈયાર છે. {headlineSentences}',
  'Welcome to Dealer Kavach': 'Dealer Kavach માં આપનું સ્વાગત છે',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach એપમાં તમારું સ્વાગત છે',
  'Indian Oil portal': 'IndianOil પોર્ટલ',
  'IndianOil portal': 'IndianOil પોર્ટલ',
  'IndianOil\'s reason: "{reason}"': 'IndianOil નું કારણ: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil નું કારણ: "{notExecutedReason}"',
  'Dealer Kavach: your code': 'Dealer Kavach: તમારો કોડ',
  'Your Dealer Kavach code': 'તમારો Dealer Kavach કોડ',
  'IndianOil will do this work itself.': 'IndianOil આ કામ પોતે કરશે.',
  'IndianOil will do it itself': 'IndianOil પોતે કરશે',
  'IndianOil contractor': 'IndianOil કોન્ટ્રાક્ટર',
  'XtraMile diesel': 'XtraMile ડીઝલ',
  'IndianOil will do this itself': 'IndianOil આ પોતે કરશે',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat ની ફી હટાવી દેવામાં આવી છે',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat માં આપનું સ્વાગત છે',
  'IndianOil says': 'IndianOil કહે છે',
  'IndianOil reference {ref}': 'IndianOil નો સંદર્ભ નંબર {ref}',
  "IndianOil's own words": 'IndianOil ના પોતાના શબ્દોમાં',
  'IndianOil invoice': 'IndianOil નું ઇનવોઇસ',
  'Darpan reports': 'Darpan રિપોર્ટ',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services ની જરૂરિયાત મુજબ WhatsApp ફોટો મોકલો',
  'Send WhatsApp photo to MDG': 'MDG ને WhatsApp ફોટો મોકલો',
  'Darpan feedback': 'Darpan ફીડબેક',
  'How Dealer Kavach works': 'Dealer Kavach કેવી રીતે કામ કરે છે',
  'Getting started with Dealer Kavach': 'Dealer Kavach શરૂ કરવું',
  'Kavach photos': 'Kavach ફોટા',
  'What Kavach is': 'Kavach શું છે',
  'Kavach Shuruaat: help with opening a petrol pump': 'Kavach Shuruaat: પેટ્રોલ પંપ ખોલવામાં મદદ',
  'When the pump opens: Dealer Kavach': 'પંપ ખૂલે ત્યારે: Dealer Kavach',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: નોઝલ મેન ઉમેરો',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: પેટ્રોલ પંપની લિંક, પહેલી વાર',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: મેનેજર અને ટ્રક ઉમેરો',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: એપની ઝલક',
  'With MDG Services': 'MDG Services સાથે',
  'IndianOil reference ': 'IndianOil રેફરન્સ ',
  'IndianOil declarations': 'IndianOil ના ડિક્લેરેશન',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump એપમાં માલિક નોઝલ મેનને નામ અને 6 અંકના PIN સાથે ઉમેરે છે; તે પેટ્રોલ પંપના ફોન પર લૉગિન કરે છે, અથવા તેનો પોતાનો ફોન માલિકના WhatsApp પર મોકલેલા કોડથી જોડાય છે, અને તે છોડી દે ત્યારે તેને બંધ કરી દેવામાં આવે છે.',
  'A 6-digit PIN, then Save': '6 અંકનો PIN, પછી સેવ કરો',
  'The WhatsApp code, then his PIN': 'WhatsApp પરનો કોડ, પછી તેનો PIN',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'નોઝલ મેનનો દિવસ: નામ અને PIN, ટ્રકનો નંબર, લીલું કાર્ડ, રૂપિયા લખવા, ફોટો અને "થઈ ગયું"; લાલ અને પીળા કાર્ડ; "આજે મારા ફિલ"; પછી માલિકનો દિવસ: કુલ બાકી, બિલ અને મળેલા પેમેન્ટ.',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'નોઝલ પર: લીલું એટલે ફિલ કરો; લાલ એટલે આજે કોઈ વિનંતી નથી (ઉધાર નહીં, રોકડ ચાલશે); જો રૂપિયા બાકી રહેલા ઉધારથી વધી જાય તો મેનેજરનો PIN જોઈએ. બે મિનિટની અંદર "સુધારો" દબાવીને ખોટું ફિલ સુધારી શકાય છે.',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: ખોટો અથવા ભૂલી ગયેલો PIN (પંપ એપ)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'ખોટો PIN નાખો ત્યારે કેટલી કોશિશ બાકી છે તે દેખાય છે; પાંચ વાર ખોટો PIN નાખો તો તે પંદર મિનિટ માટે લૉક થઈ જાય છે. માલિક "સ્ટાફ" માંથી PIN બદલે છે, તમે તમારો પોતાનો PIN "મેનુ" માંથી બદલો છો, અને જો મુખ્ય માલિક લૉક થઈ જાય તો MDG ને ફોન કરો.',
  'a wrong or forgotten PIN (Pump app)': 'ખોટો અથવા ભૂલી ગયેલો PIN (પંપ એપ)',
  'A wrong PIN': 'ખોટો PIN',
  'The owner changes the PIN': 'માલિક PIN બદલે છે',
  'Changing your own PIN': 'તમારો પોતાનો PIN બદલવો',
  'The primary owner’s PIN': 'મુખ્ય માલિકનો PIN',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'Khata Kavach પર પહેલેથી હોય એવા પેટ્રોલ પંપ સાથે જોડાવું: "આ ફોન પેટ્રોલ પંપમાં ઉમેરો" દબાવો, મુખ્ય માલિકનો નંબર લખો, કોડ તેના WhatsApp પર જાય છે, પછી તમારું નામ અને PIN. અને જો ખોટું બટન દબાવ્યું હોય તો શું કરવું.',
  'Your name, your PIN': 'તમારું નામ, તમારો PIN',
  'Your PIN, then their mobile': 'તમારો PIN, પછી તેમનો મોબાઇલ',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'માલિક માટે: "મેનુ" માં "ફોન" ખોલો, પહેલી વાર તમારો નંબર કન્ફર્મ કરો, નવી વ્યક્તિને WhatsApp પર ચાર સ્ટેપ મોકલો, કોડ ફક્ત તેને જ આપો. જોડાયેલા ફોનમાં "PIN હજી નાખ્યો નથી" દેખાય છે, અને ખોવાયેલો ફોન બંધ કરી શકાય છે.',
  'His first PIN': 'તેનો પહેલો PIN',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'સૂચના કહે છે કે પેમેન્ટ થયું છે; બેંક ખાતરી કરે છે કે પૈસા ખાતામાં પહોંચ્યા. પેટ્રોલ પંપના ઓનલાઇન પૈસા જે ખાતામાં આવે છે તે ખાતાની બેંક પસંદ કરો અને તેના છેલ્લા ચાર અંક જ લખો. આખો ખાતા નંબર, પાસવર્ડ, PIN કે OTP ક્યારેય ન લખો.',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'મેનુમાં ઓનલાઇન પેમેન્ટ: દરરોજ સવારે ગઈકાલના ઓનલાઇન પૈસા અને ગલ્લામાં જેટલી રોકડ હોવી જોઈએ. એપ ફક્ત જુએ છે: કોઈ બટન પૈસા મોકલતું નથી, અને અમે બેંકનો પાસવર્ડ, PIN કે OTP ક્યારેય માંગતા નથી. એક જ વારનું સેટઅપ; ફક્ત પહેલું સ્ટેપ જરૂરી છે.',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'જ્યારે તમારી બેંક જોડી શકાય ત્યારે દેખાય છે: એક વાર મંજૂરી આપો અને સ્ટેટમેન્ટ દરરોજ સવારે જાતે આવી જાય છે. "બેંક જોડો", તમારો PIN, પછી બેંકના પોતાના પેજ પર લૉગિન અને OTP લખો. કેટલીક બેંકને બે કે ત્રણ દિવસ લાગે છે; અમે ફક્ત વાંચી શકીએ છીએ.',
  'With a Paytm QR or soundbox at the pump, Paytm’s own list comes in even when the phone is off. MID and Merchant Key from Paytm for Business: Developer Settings, API Keys, Production; enter them, "Check and add", your PIN. The key only reads the list.':
    'પેટ્રોલ પંપ પર Paytm QR અથવા સાઉન્ડબોક્સ હોય તો ફોન બંધ હોય ત્યારે પણ Paytm ની પોતાની યાદી આવી જાય છે. Paytm for Business માંથી MID અને Merchant Key લો: Developer Settings, API Keys, Production; તે દાખલ કરો, "તપાસો અને ઉમેરો", તમારો PIN. કી ફક્ત યાદી વાંચે છે.',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'જે Android ફોનમાં PhonePe, Paytm કે બેંક એપની પૈસા મળ્યાની સૂચનાઓ આવે છે તેના પર: "ચાલુ કરો", તમારો PIN, ફોનના સેટિંગમાં Khata Kavach Pump ચાલુ, બેટરી પર કોઈ રોક નહીં, અને એક રૂપિયાની તપાસ. ફક્ત પૈસા મળ્યાની સૂચનાઓ જ વંચાય છે.',
  'Your PIN': 'તમારો PIN',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'જેણે પેટ્રોલ પંપ શરૂ કર્યો તે મુખ્ય માલિક છે; દરેક નવા ફોનનો કોડ તેના WhatsApp પર જાય છે. બીજા માલિકો તેને બદલી શકતા નથી કે બંધ કરી શકતા નથી. બીજા માલિકને સોંપવા માટે: તમારો PIN, તેનો નંબર અને તેના WhatsApp પરનો કોડ.',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: નવો ફોન, ભૂલી ગયેલો PIN, અથવા બીજા પેટ્રોલ પંપની લિંક',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'જેનો નંબર Khata Kavach પર પહેલેથી છે તેમના માટે: "તમારા એકાઉન્ટમાં લૉગિન કરો", તમારો નંબર અને WhatsApp નો કોડ, પછી તમારો PIN. જો તમે ભૂલી ગયા હો, તો "PIN ભૂલી ગયા?" તે જ કોડથી નવો PIN બનાવે છે; તમારા બીજા ફોન લૉગ આઉટ થઈ જાય છે.',
  'new phone, forgotten PIN, or a second pump’s link':
    'નવો ફોન, ભૂલી ગયેલો PIN, અથવા બીજા પેટ્રોલ પંપની લિંક',
  'Forgot your PIN?': 'PIN ભૂલી ગયા?',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'પેટ્રોલ પંપે WhatsApp પર લિંક મોકલી છે: તે ખોલો, તમારું નામ લખો, તમારા પોતાના WhatsApp પરના કોડથી તમારો મોબાઇલ કન્ફર્મ કરો (નંબર પેટ્રોલ પંપે લખ્યો છે, તમારે લખવાનો નથી), તમારો PIN બનાવો, અને પેટ્રોલ પંપની શરતો પર "હું સંમત છું" દબાવો.',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ડિલિવરીની તારીખ વીતી ગઈ છે, અને પોર્ટલ હજી "ORDER NOT EXECUTED" કહે છે.',
  'Keep insulation mat in panel room': 'ઇન્સ્યુલેશન મેટ પેનલ રૂમમાં રાખો',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ઇન્સ્યુલેશન મેટ ઇલેક્ટ્રિકલ પેનલની સામે પડેલી છે. ફોટોમાં મેટ અને પેનલ દેખાય છે.',
  '1 ITEM NOT CLEAR': '1 વસ્તુ સ્પષ્ટ નથી',
  '{0} ITEMS NOT CLEAR': '{0} વસ્તુઓ સ્પષ્ટ નથી',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'માર્ગદર્શિકા {ref} — ટાંકીના સ્ટોકના {rate} વત્તા વેચાણ પર બાષ્પીભવન/હેન્ડલિંગની માન્ય ઘટ',
  'Two allowances, not one': 'બે માન્ય ઘટ, એક નહીં',
  'allowed on the stock in the tank': 'ટાંકીમાંના સ્ટોક પર માન્ય',
  'The evaporation and handling allowance': 'બાષ્પીભવન અને હેન્ડલિંગની માન્ય ઘટ',
  'When the second one applies': 'બીજી ઘટ ક્યારે લાગુ પડે છે',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} માટે {expected} માંથી {recorded} તપાસ નોંધાયેલી છે.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} માટે {expected} માંથી {recorded} તપાસ નોંધાયેલી છે. {window} ની તપાસ હમણાં ખુલ્લી છે.',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'તમારા પેટ્રોલ પંપનું {field}: {value} — {expiry} સુધી માન્ય.',
  '{name} has {points} points for {month}.': '{name} ના {month} માટે {points} પોઇન્ટ છે.',
  'Your {paper} — valid till {expiry}.': 'તમારો {paper} — {expiry} સુધી માન્ય.',
  'As of {when}': '{when} મુજબ',
  '{a} to {b}': '{a} થી {b}',
  'Read from the IndianOil portal: {when}': 'IndianOil પોર્ટલ પરથી વાંચ્યું: {when}',
  'total short {total}, claim short {claim}': 'કુલ ઘટ {total}, ક્લેમ ઘટ {claim}',
  'Five wrong PINs': 'પાંચ વાર ખોટો PIN',
  '{n} day': '{n} દિવસ',
  '{n} days': '{n} દિવસ',
  '{n} nozzle': '{n} નોઝલ',
  '{n} nozzles': '{n} નોઝલ',
  '{n} point': '{n} પૉઇન્ટ',
  '{n} points': '{n} પૉઇન્ટ',
  '{n} min': '{n} મિનિટ',
  '{n} s': '{n} સેકન્ડ',
  'morning {time}': 'સવારે {time}',
  'afternoon {time}': 'બપોરે {time}',
  'evening {time}': 'સાંજે {time}',
  'night {time}': 'રાત્રે {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} માટે ({each} પ્રત્યેક)',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'સબસિડી દાવો દાખલ કર્યો {fmtRs}, {fmtNozzles}',
  'between {from} and {to}': '{from} અને {to} ની વચ્ચે',
  'Page from {portal}': '{portal} નું પેજ',
  'MDG guideline {GUIDELINE_REF}': 'MDG માર્ગદર્શિકા {GUIDELINE_REF}',
  'That is: {fuels}': 'એટલે કે: {fuels}',
  ', for {when}': ', {when} માટે',
  'A full tanker': 'પૂરું ટેન્કર',
  'Half a tanker': 'અડધું ટેન્કર',
  '{a} or {b}': '{a} અથવા {b}',
  '{no} has a tanker{n2} ({what}){checked}': '{no} માટે ટેન્કર છે{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'તમારી હા પછી અડધા કલાક સુધી અમે પ્રયત્ન કરતા રહીશું અને તમને અહીં જણાવીશું. જો તાત્કાલિક હોય, તો તમે જાતે પોર્ટલ પર મૂકી શકો છો — પછી અમને અહીં જણાવો, જેથી તે બે વાર ન મૂકાય.',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'તમારા ખાતાની છેલ્લી {0} એન્ટ્રીઓ જે ફ્યુઅલ નહોતી, તમારી જમા નહોતી અને તમારા કાર્ડ વેચાણ પણ નહોતી.',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'તમારા ખાતાની છેલ્લી {0} એન્ટ્રી જે ફ્યુઅલ નહોતી, તમારી જમા નહોતી અને તમારા કાર્ડ વેચાણ પણ નહોતી.',
  'Reference: {ref}.': 'સંદર્ભ નંબર: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG ને "{titleEn}" પર આ જોવા મળ્યું:\n{note}',
  'Order a tanker today': 'આજે ટેન્કર ઓર્ડર કરો',
  'Order {0} tankers today': 'આજે {0} ટેન્કર ઓર્ડર કરો',
  '{fuels} is running out': '{fuels} પૂરું થવા આવ્યું છે',
  '{fuels} are running out': '{fuels} પૂરા થવા આવ્યા છે',
  '{a} and {b}': '{a} અને {b}',
  '{a}, {b} and {c}': '{a}, {b} અને {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} અને {d}',
  'the depot is closed on {days}': 'ડેપો {days} ના રોજ બંધ છે',
  '{0} windows missed': '{0} સમયગાળા ચૂકી ગયા',
  '{0} window missed': '{0} સમયગાળો ચૂકી ગયો',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} માંથી {nozzlesIncluded} નોઝલ માટે ({each} પ્રત્યેક)',
  '{fmtNum} rupees': '{fmtNum} રૂપિયા',
  'People present {present}.': 'હાજર લોકો {present}.',
  'Head count short {short}.': 'ગણતરીમાં {short} ઓછા.',
  'ends in {fmtDays}': '{fmtDays} માં પૂરું થાય છે',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} નો {name} {when}.',
  'Until {fmtDay}': '{fmtDay} સુધી',
  'and {more} more paper': 'અને {more} વધુ દસ્તાવેજ',
  'and {more} more papers': 'અને {more} વધુ દસ્તાવેજો',
  'and {moreCount} more': 'અને {moreCount} વધુ દસ્તાવેજો',
  'Tank Hisaab': 'ટાંકીનો હિસાબ',
  'See tank hisaab': 'ટાંકીનો હિસાબ જુઓ',
  'The fuel adds up': 'તેલનો હિસાબ બરાબર છે',
  '{n} more than it should be': 'હિસાબ કરતાં {n} વધારે',
  'On this much sale, a loss of up to {n} is normal.': 'આટલા વેચાણ પર {n} સુધીની ઘટ સામાન્ય છે.',
  'Was in the tank': 'ટાંકીમાં હતું',
  'Came by tanker': 'ટેન્કરમાં આવ્યું',
  'Sold from the nozzles': 'નોઝલથી વેચાયું',
  'Should be left': 'આટલું બચવું જોઈતું હતું',
  'Was left': 'આટલું બચ્યું',
  'What is left in the tank matches the sum.': 'ટાંકીમાં જે બચ્યું તે હિસાબ સાથે મળે છે.',
  'The tank has less fuel than it should.': 'ટાંકીમાં હિસાબ કરતાં ઓછું તેલ છે.',
  'The tank has more fuel than it should.': 'ટાંકીમાં હિસાબ કરતાં વધારે તેલ છે.',
  'Net difference': 'કુલ ફરક',
  'Within normal loss (up to {n})': 'સામાન્ય ઘટની અંદર ({n} સુધી)',
  'Normal loss is up to {n}': '{n} સુધીની ઘટ સામાન્ય છે',
  'This much extra is normal': 'આટલું વધારે હોવું સામાન્ય છે',
  'More than is normal': 'સામાન્ય કરતાં વધારે છે',
  'What was actually left?': 'ખરેખર કેટલું બચ્યું?',
  'Should be left (calculated)': 'બચવું જોઈતું હતું (હિસાબથી)',
  'Actually left (dip)': 'ખરેખર બચ્યું (ડિપ)',
  Difference: 'ફરક',
  'Your tanks': 'તમારી ટાંકીઓ',
  'Adds up': 'હિસાબ બરાબર',
  Extra: 'વધારે',
  '{n} tankers': '{n} ટેન્કર',
  'Tankers and nozzles': 'ટેન્કર અને નોઝલ',
  'How Tank Hisaab works': 'ટાંકીનો હિસાબ કેવી રીતે થાય છે',
  'From one low point of the tank to the next':
    'ટાંકીમાં તેલ ઓછું થાય ત્યારથી ફરી ઓછું થાય ત્યાં સુધી',
  'Was in the tank + tanker invoices − nozzle sales':
    'ટાંકીમાં હતું + ટેન્કરનું ઇન્વૉઇસ − નોઝલનું વેચાણ',
  'That is what should be left': 'આટલું તેલ બચવું જોઈએ',
  'We match it with the dip and show the difference': 'ડિપ સાથે મેળવીને ફરક બતાવીએ છીએ',
  'Fuel used to test the nozzles is not counted as sold.':
    'નોઝલના ટેસ્ટિંગનું તેલ વેચાણમાં ગણ્યું નથી.',
  'Why it matters': 'આ કેમ જરૂરી છે',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ટેન્કર 50 થી 100 લિટર ઓછું આવે તો ભરેલી ટાંકીમાં ખબર પડતી નથી, અને આ ઘટ ભેગી થતી જાય છે. અમે રોજ IRAS પરથી આખો હિસાબ મેળવીએ છીએ, તમારે કંઈ કરવાનું નથી.',
  'Choose other dates': 'બીજી તારીખ પસંદ કરો',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ટાંકી {tank}: તેની ગેજ IRAS માં રીડિંગ આપતી નથી, એટલે તેલનો હિસાબ મેળવી શકાતો નથી.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ટાંકી {tank}: એક ટેન્કરનું ઇન્વૉઇસ IRAS માં ભરેલું નથી. ત્યાં ભરીને ફરી પૂછો.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ટાંકી {tank}: IRAS માં તેના નવા આંકડા એકબીજા સાથે મળતા નથી, એટલે અમે મોકલ્યા નથી.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ટાંકી {tank}: તેનું થોડું તાજું વેચાણ કદાચ હજી IRAS માં પહોંચ્યું નથી. કાલે ફરી પૂછો.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ટાંકી {tank}: હજી હિસાબ બન્યો નથી. ટાંકી {litres} L થી નીચે જાય, ભરાય અને ફરી નીચે જાય ત્યારે બનશે.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'આ સૌથી નવો હિસાબ છે, હમણાં જ IRAS જોઈને બનાવ્યો. ટાંકી ફરી ખાલી થશે ત્યારે તેનો આગળનો હિસાબ બનશે.',
  'We checked IRAS just now. There is no result to send yet.':
    'અમે હમણાં જ IRAS જોયું. મોકલવા જેવો કોઈ હિસાબ હજી બન્યો નથી.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS માં તમારા પંપ પર ટાંકી {tank} દેખાતી નથી. ટાંકીનો નંબર એક વાર જોઈ લો.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS અત્યારે બરાબર ખૂલતું નથી, એટલે ટાંકીનો હિસાબ મેળવી શક્યા નથી. 10-15 મિનિટ પછી ફરી પૂછો.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS એ તમારું લૉગિન સ્વીકાર્યું નથી, એટલે ટાંકીનો હિસાબ મેળવી શક્યા નથી. અમે જોઈને અહીં જ જણાવીશું.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'આજે IRAS પર તમારી ટાંકીઓ ઘણી વાર જોઈ છે. કાલે ફરી પૂછો.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'અમે હજી IRAS માંથી તમારા પંપનો પાછલો મહિનો વાંચી રહ્યા છીએ. એક કલાક પછી ફરી પૂછો.',
  'Tankers in between': 'વચ્ચે આવેલાં ટેન્કર',
  'Sold from each nozzle': 'દરેક નોઝલનું વેચાણ',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'આ તેલ કાં તો ટેન્કરમાં ઓછું આવ્યું, કાં તો તે પછી ઘટ્યું. આગલું ટેન્કર ખાલી કરતાં પહેલાં અને પછી ડિપ જરૂર લો.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'કોઈ નોઝલ મીટર કરતાં ઓછું તેલ આપતી હોય, અથવા ટેન્કરમાં તેલ વધારે આવ્યું હોય ત્યારે આવું થાય છે. નોઝલને 5 લિટરના માપથી તપાસી લો.',
  'Tank {t}: the fuel adds up': 'ટાંકી {t}: હિસાબ બરાબર છે',
  'Tank {t}: {n} short': 'ટાંકી {t}: {n} ઓછું',
  'Tank {t}: {n} extra': 'ટાંકી {t}: {n} વધારે',
  'This is more than the normal loss. Please look at the report.':
    'આ સામાન્ય ઘટ કરતાં વધારે છે. રિપોર્ટ જોઈ લો.',
  'Please get the nozzles checked. The report has the details.':
    'નોઝલની તપાસ કરાવી લો. રિપોર્ટમાં બધી વિગત છે.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ટાંકી {tank} ({fuel}) નો હિસાબ મેળવી લીધો છે. {litres} લિટર તેલ ઓછું છે. રિપોર્ટ જોઈ લો.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ટાંકી {tank} ({fuel}) નો હિસાબ મેળવી લીધો છે. હિસાબ કરતાં {litres} લિટર તેલ વધારે છે. રિપોર્ટ જોઈ લો.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ટાંકી {tank} ({fuel}) નો હિસાબ મેળવી લીધો છે. તેલ પૂરું છે, કંઈ ઓછું નથી.',
  'Please check the date once more': 'મહેરબાની કરીને તારીખ ફરી એકવાર તપાસો',
  'Please check the fuel once more': 'મહેરબાની કરીને ફ્યુઅલ ફરી એકવાર તપાસો',
  'Please check the quantity once more': 'મહેરબાની કરીને જથ્થો ફરી એકવાર તપાસો',
  'Please check the tanker once more': 'મહેરબાની કરીને ટેન્કર ફરી એકવાર તપાસો',
  'Please check the split load once more': 'મહેરબાની કરીને સ્પ્લિટ લોડ ફરી એકવાર તપાસો',
  'Please check the pump once more': 'મહેરબાની કરીને પેટ્રોલ પંપ ફરી એકવાર તપાસો',
  'Please check the order once more': 'મહેરબાની કરીને ઓર્ડર ફરી એકવાર તપાસો',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'છેલ્લા ક્રેડિટ રિપોર્ટમાં ({when}) {left} બચ્યા હતા; આ ઓર્ડર ઓછામાં ઓછો {cost} નો છે — પૈસા જમા હોય તો જ તે પાર પડશે',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'છેલ્લા ક્રેડિટ રિપોર્ટ ({when}) પછી {used} ના ઓર્ડર અપાઈ ગયા છે — હવે લગભગ {left} બચ્યા છે; આ ઓર્ડર ઓછામાં ઓછો {cost} નો છે — પૈસા જમા હોય તો જ તે પાર પડશે',
  'Credit lifted — try again': 'ક્રેડિટ ખુલી ગઈ છે — ફરી પ્રયત્ન કરો',
  'Money is in — try again': 'પૈસા જમા થઈ ગયા છે — ફરી પ્રયત્ન કરો',
  'The portal did not take the order — IndianOil is holding your credit.':
    'પોર્ટલે ઓર્ડર લીધો નથી — IndianOil એ તમારી ક્રેડિટ રોકી રાખી છે.',
  'Get the review done with your sales officer, then try again.':
    'તમારા સેલ્સ ઑફિસર પાસે રિવ્યૂ કરાવો, પછી ફરી પ્રયત્ન કરો.',
};
