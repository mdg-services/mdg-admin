/**
 * Words overlay for 'te': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'వరకు చెల్లుతుంది',
  "We've told the owners; the order is placed only after an owner says yes.":
    'మేము యజమానులకు చెప్పాము; ఒక యజమాని అవును అన్న తర్వాత మాత్రమే ఆర్డర్ పెడతాము.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'యజమానులకు ఇప్పటికే చెప్పాము; ఒక యజమాని అవును అన్న తర్వాత మాత్రమే ఆర్డర్ పెడతాము.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'మీ ఆర్డర్ ఒకటి ఇప్పుడు మీ "అవును" కోసం ఎదురుచూస్తోంది — ఇది దానిలో కలపలేదు. ముందు అది పూర్తి చేయండి; మేనేజర్ ఆర్డర్ కూడా కావాలంటే, దాని తర్వాత ఫ్యూయల్, KL, రోజు రాయండి.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'మీ ఆర్డర్ ఒకటి ఇప్పటికే సిద్ధమవుతోంది — ఇది దానిలో కలపలేదు. దానిలో కలపాలంటే ఫ్యూయల్, KL రాయండి; వేరే ఆర్డర్ కావాలంటే అలా చెప్పండి.',
  'To order it, write the fuel, the KL and the day.': 'ఆర్డర్ ఇవ్వడానికి ఫ్యూయల్, KL, రోజు రాయండి.',
  "We'll check this and reply right here.": 'మేము దీన్ని పరిశీలించి ఇక్కడే జవాబు ఇస్తాము.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'మేము ఇప్పుడు కొంచెం బిజీగా ఉన్నాము. మీరు అడిగినవన్నీ మాకు అందాయి — ఇక్కడే జవాబు ఇస్తాము.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'నమస్కారం! మీకు ఏం కావాలి — రిపోర్ట్, సాంద్రత, సిబ్బంది పాయింట్లు, లేదా ఏదైనా పత్రం?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    '{date} కి సంబంధించిన Daily Sales Report ను మేము పంపాము. మా మెసేజ్ లోని బటన్ నొక్కితే అది తెరుచుకుంటుంది.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} రిపోర్ట్ సిద్ధంగా ఉంది, మేము దాన్ని పరిశీలిస్తున్నాము. అది పూర్తయ్యాక ఇక్కడే పంపుతాము.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} రిపోర్ట్ ఇంకా సిద్ధం కాలేదు. మేము దాన్ని చూస్తున్నాము.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} రిపోర్ట్ సరిచేస్తున్నాము. సరిచేసిన రిపోర్ట్ పూర్తవగానే ఇక్కడే పంపుతాము.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} రిపోర్ట్ ఇంకా సిద్ధం కాలేదు. మా దగ్గర ఉన్న కొత్త రిపోర్ట్ {have}ది, దాన్ని ఇప్పటికే పంపాము — మా మెసేజ్ లోని బటన్ నొక్కితే అది తెరుచుకుంటుంది.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} రిపోర్ట్ ఇంకా సిద్ధం కాలేదు. మా దగ్గర ఉన్న తాజా రిపోర్ట్ {have} ది, దాన్ని మేము పరిశీలిస్తున్నాము.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} రిపోర్ట్ ఇంకా సిద్ధం కాలేదు. మా దగ్గర ఉన్న తాజా రిపోర్ట్ {have} ది, అది సరిచేస్తున్నాము.',
  'Sending the report for {date} again.': '{date} రిపోర్ట్ ను మళ్ళీ పంపుతున్నాము.',
  'The density register page for {date} has reached us.':
    '{date} సాంద్రత రిజిస్టర్ పేజీ మాకు అందింది.',
  "The density register page for {date} hasn't reached us.":
    '{date} సాంద్రత రిజిస్టర్ పేజీ మాకు అందలేదు.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} సాంద్రత రిజిస్టర్ పేజీ మాకు అందలేదు. ఆ రోజు పేజీ ఫోటోను ఇక్కడే పంపండి.',
  'The most recent density register page we have is for {date}.':
    'మా దగ్గర ఉన్న తాజా సాంద్రత రిజిస్టర్ పేజీ {date} ది.',
  'No density register page has reached us yet.': 'సాంద్రత రిజిస్టర్ పేజీ ఏదీ మాకు ఇంకా అందలేదు.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} కి సంబంధించి మా దగ్గర ఇంకా ఏమీ నమోదు కాలేదు. మేము దీన్ని చూస్తున్నాము.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'మీ పెట్రోల్ బంక్ {field}: {value} — అది {expiry} న ముగిసిపోయింది.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'మీ {field} ఇంకా మా దగ్గర నమోదు కాలేదు. మాకు చెప్పండి, మేము చేరుస్తాము.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'ఈ పెట్రోల్ బంక్ వివరాలు మా దగ్గర ఉన్నాయి: {items}. మీకు ఏది కావాలో మాకు చెప్పండి.',
  'No outlet details are recorded with us yet.':
    'పెట్రోల్ బంక్ వివరాలు ఏవీ మా దగ్గర ఇంకా నమోదు కాలేదు.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'ఇవి ఇంకా మిగిలి ఉన్నాయి: {items}. పూర్తి జాబితా, ఫోటోలు ఎక్కడ పంపాలో కింద ఉన్న Kavach బటన్ లో ఉంది.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ప్రస్తుతం మీ వైపు ఏమీ మిగలలేదు. MDG ఇంకా పరిశీలిస్తున్నవి కింద ఉన్న Kavach బటన్ లో కనిపిస్తాయి.',
  'The team has {points} points for {month}.': '{month} కి టీమ్ కి {points} పాయింట్లు ఉన్నాయి.',
  '{name} is marked on leave for {date}.': '{date} కి {name} సెలవులో ఉన్నట్లు నమోదైంది.',
  '{name} is not marked on leave for {date}.': '{date} కి {name} సెలవులో ఉన్నట్లు నమోదు కాలేదు.',
  'Points were last submitted for {date} — {points} points.':
    'పాయింట్లు చివరిసారిగా {date} కి సమర్పించారు — {points} పాయింట్లు.',
  'No points have been submitted yet.': 'పాయింట్లు ఇంకా ఏవీ సమర్పించలేదు.',
  'These services are running for your outlet: {services}':
    'మీ పెట్రోల్ బంక్ కి ఈ సేవలు నడుస్తున్నాయి: {services}',
  'No services are running for your outlet at the moment.':
    'ప్రస్తుతం మీ పెట్రోల్ బంక్ కి ఏ సేవా నడవడం లేదు.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    'మీ పెట్రోల్ బంక్ కి {service} నడవడం లేదు. నడుస్తున్నవి ఇవి: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    'మీ పెట్రోల్ బంక్ కి {service} నడవడం లేదు, వేరే ఏ సేవా కూడా నడవడం లేదు.',
  'The last work logged was on {date} — {service}.': 'చివరిగా నమోదైన పని {date} న — {service}.',
  'No work has been logged yet.': 'పని ఇంకా ఏదీ నమోదు కాలేదు.',
  'We need these papers from you: {items}': 'మాకు మీ నుండి ఈ పత్రాలు కావాలి: {items}',
  'No papers are outstanding right now.': 'ప్రస్తుతం ఏ పత్రాలూ బాకీ లేవు.',
  'These papers of yours are on our file: {items}': 'మీ ఈ పత్రాలు మా దగ్గర ఉన్నాయి: {items}',
  'None of your papers are on our file yet.': 'మీ పత్రాలు ఏవీ మా దగ్గర ఇంకా లేవు.',
  'These papers are running out: {items}': 'ఈ పత్రాల గడువు ముగిసిపోవస్తోంది: {items}',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'మీ {paper} మా దగ్గర ఉంది. దానికి చెల్లుబాటు తేదీ నమోదు కాలేదు.',
  'Sending your {paper}.': 'మీ {paper} పంపుతున్నాము.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'మీ {paper} పంపుతున్నాము. అది ఇప్పుడు చెల్లుబాటులో లేదు — {validity}.',
  "We'll check the rest and reply right here.": 'మిగిలినవి పరిశీలించి ఇక్కడే జవాబు ఇస్తాము.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ప్రస్తుతం మీ కోసం ఏదీ ఎదురుచూడటం లేదు — మిగిలినది మా వైపు ఉంది.',
  'We need these from you: {items}': 'మాకు మీ నుండి ఇవి కావాలి: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'మీ వైపు ఏదీ బాకీ లేదు. ఇవి మా దగ్గర ఉన్నాయి, మేము వాటిని చూస్తున్నాము: {items}',
  "You're welcome. Anything else, just say so here.": 'పర్వాలేదు. ఇంకేమైనా ఉంటే ఇక్కడే చెప్పండి.',
  'All good here, thank you! What would you like to check about your outlet?':
    'ఇక్కడ అంతా బాగుంది, ధన్యవాదాలు! మీ పెట్రోల్ బంక్ గురించి ఏం చూడాలనుకుంటున్నారు?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ఆ సంఖ్యను మేము చాట్ ద్వారా ఇవ్వలేము. మేము దాన్ని పరిశీలించి ఇక్కడే జవాబు ఇస్తాము.',
  "Right — we'll take this up and reply right here.":
    'సరే — మేము దీన్ని చేపట్టి ఇక్కడే జవాబు ఇస్తాము.',
  "Got what you sent. We'll take a look and reply right here.":
    'మీరు పంపింది అందింది. మేము చూసి ఇక్కడే జవాబు ఇస్తాము.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ఈ వాయిస్ మెసేజ్ మాకు అర్థం కాలేదు. దయచేసి మళ్ళీ రికార్డ్ చేయండి, లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'ఈ వాయిస్ మెసేజ్ మాకు మరీ పెద్దదిగా ఉంది. దయచేసి చిన్నది పంపండి, లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ఈ వాయిస్ మెసేజ్ మాకు అర్థం కాలేదు. మేము పరిశీలిస్తాము — లేదా మీరు ఇక్కడ టైప్ చేయవచ్చు.',
  "This one needs a proper look from us — we'll reply right here.":
    'దీన్ని మేము సరిగ్గా చూడాలి — ఇక్కడే జవాబు ఇస్తాము.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'దీనికి జవాబు ఇచ్చే ముందు మాకు ఖచ్చితంగా తెలియాలి — పరిశీలించి ఇక్కడే జవాబు ఇస్తాము.',
  'We will see this in the morning and reply right here.':
    'దీన్ని మేము ఉదయం చూసి ఇక్కడే జవాబు ఇస్తాము.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ఇది మాకు అర్థం కాలేదు, అందుకే మీ మెసేజ్ లను చూస్తున్నాము. ఇక్కడే జవాబు ఇస్తాము.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'మేము మీ సొంత పెట్రోల్ బంక్ రికార్డులను మాత్రమే చూడగలము. ఇది వేరే పెట్రోల్ బంక్ గురించి అయితే, ఇక్కడే మాకు చెప్పండి.',
  "Tell us the name and we'll check it for you.": 'పేరు మాకు చెప్పండి, మేము మీ కోసం పరిశీలిస్తాము.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} సాంద్రత రిజిస్టర్ పేజీ అందింది, అది రికార్డులో ఉంది. మేము చూస్తాము.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ఫోటో అందింది. చాలా వాటి కోసం ఎదురుచూస్తున్నాము — {items} — కాబట్టి ఇది దేనికో మాకు ఖచ్చితంగా తెలియదు. ఇది ఏ దాని కోసమో దానికి సంబంధించి మా మెసేజ్ లో “ఫోటో పంపండి” నొక్కండి. మేము దీన్ని కూడా చూస్తాము.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ఫోటో అందింది, మా దగ్గర ఉంది. ప్రస్తుతం మీ వైపు ఏదీ బాకీ లేదు, అయినా మేము దీన్ని చూస్తాము.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ఫోటో అందింది, మేము చూస్తాము. కానీ మీ ఆర్డర్ ఇంకా పూర్తి కాలేదు — దయచేసి పైన ఉన్న మా ప్రశ్నకు ఇక్కడే జవాబు ఇవ్వండి.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ఫోటో అందింది, మేము చూస్తాము. కానీ మీ ఆర్డర్ ఇంకా పూర్తి కాలేదు — కింద ఉన్న మా ప్రశ్నకు మీ జవాబును ఎంచుకోండి, లేదా ఇక్కడ టైప్ చేయండి.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ఫోటో అందింది, మా దగ్గర ఉంది, కానీ దాన్ని ఆ రోజు రిజిస్టర్ లో చేర్చలేకపోయాము. మేము సరిచేస్తాము.',
  Autopay: 'ఆటోపే',
  'Autopay is on': 'ఆటోపే ఆన్ లో ఉంది',
  'Autopay stopped': 'ఆటోపే ఆగిపోయింది',
  'Autopay did not go through': 'ఆటోపే పూర్తి కాలేదు',
  'Autopay has ended': 'ఆటోపే ముగిసింది',
  'We will refund your first month. Our team will call you about it.':
    'మేము మీ మొదటి నెల డబ్బును తిరిగి ఇస్తాము. దీని గురించి మా టీమ్ మీకు కాల్ చేస్తుంది.',
  'Refund done': 'డబ్బు తిరిగి ఇవ్వడం పూర్తయింది',
  'Payment date moved': 'పేమెంట్ తేదీ మారింది',
  'Payment received': 'పేమెంట్ అందింది',
  'Got it, thank you. Anything else you wanted to ask?':
    'సరే, ధన్యవాదాలు. ఇంకేమైనా అడగాలనుకున్నారా?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'అయింది — MDG టీమ్ నుండి ఒకరు మీకు ఫోన్ చేస్తారు. మేము ప్రతి రోజు ఉదయం 9 నుండి రాత్రి 9 వరకు పని చేస్తాము.',
  'We have finished this.': 'మేము దీన్ని పూర్తి చేశాము.',
  'New message': 'కొత్త మెసేజ్',
  'You have a new message': 'మీకు కొత్త మెసేజ్ వచ్చింది',
  '🎤 Voice message': '🎤 వాయిస్ మెసేజ్',
  '📷 Photo': '📷 ఫోటో',
  '🎬 Video': '🎬 వీడియో',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'క్షమించండి, దీనికి కొంచెం ఎక్కువ సమయం పడుతోంది. మేము చూస్తున్నాము, త్వరలో ఇక్కడే మీకు తెలియజేస్తాము.',
  'Tap “Send photo” below.': 'కింద ఉన్న “ఫోటో పంపండి” నొక్కండి.',
  'Tap “Send photo” below, or choose a file.':
    'కింద ఉన్న “ఫోటో పంపండి” నొక్కండి, లేదా ఒక ఫైల్ ఎంచుకోండి.',
  'We could not open that file. Please send a photo or PDF.':
    'ఆ ఫైల్ తెరవలేకపోయాము. దయచేసి ఫోటో లేదా PDF పంపండి.',
  'We could not open that file. Please send a photo.': 'ఆ ఫైల్ తెరవలేకపోయాము. దయచేసి ఫోటో పంపండి.',
  'We already have one for this and are checking it.':
    'దీని కోసం మా దగ్గర ఇప్పటికే ఒకటి ఉంది, దాన్ని పరిశీలిస్తున్నాము.',
  'We could not record this photo. We will look at it.':
    'ఈ ఫోటోను నమోదు చేయలేకపోయాము. మేము దీన్ని చూస్తాము.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'మీ క్రెడిట్ మరియు DOD రిపోర్ట్ సిద్ధంగా ఉంది. మేము ఒకసారి పరిశీలించి, త్వరలో ఇక్కడ పంపుతాము.',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'ఇప్పుడు మీ క్రెడిట్ మరియు DOD రిపోర్ట్ తయారు చేయలేకపోయాము. మేము చూస్తున్నాము.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil పోర్టల్ లో మీకు ఎలాంటి బాకీ లేదని చూపిస్తోంది.',
  "This month's earlier sales": 'ఈ నెలలో ఇంతకు ముందటి అమ్మకాలు',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'నెల మారింది — ఇప్పుడు మొత్తంలో నెల అంతా కలిసి ఉంది, కాబట్టి ఇక్కడ నింపాల్సింది ఏమీ లేదు.',
  'Yes, this is right': 'అవును, ఇది సరైనదే',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'ఈ నెల మొత్తంలో మా మొదటి రిపోర్ట్ కంటే ముందు రోజులు చేరలేదు. దయచేసి కింద మీ రిజిస్టర్ చూసి ఆ సంఖ్యను నింపండి.',
  "Fill in this month's earlier sales": 'ఈ నెలలో ఇంతకు ముందటి అమ్మకాలను నింపండి',
  'The report you asked for.': 'మీరు అడిగిన రిపోర్ట్.',
  'Fuel purchase invoice': 'ఇంధనం కొనుగోలు ఇన్వాయిస్',
  'Deposit from the dealer': 'డీలర్ నుండి డిపాజిట్',
  'Fleet card sales settled': 'ఫ్లీట్ కార్డ్ అమ్మకాలు సెటిల్ అయ్యాయి',
  'Commission paid to the dealer': 'డీలర్ కి చెల్లించిన కమీషన్',
  'Interest charged on the outstanding': 'బాకీ మీద వేసిన వడ్డీ',
  'Charge on the account': 'ఖాతా మీద ఛార్జ్',
  'Loan / EMI recovery': 'లోన్ / EMI వసూలు',
  'Entry posted on the wrong side': 'ఎంట్రీ తప్పు వైపు నమోదైంది',
  'Unrecognised ledger entry': 'గుర్తు తెలియని లెడ్జర్ ఎంట్రీ',
  'Outstanding does not match the portal': 'బాకీ పోర్టల్ తో సరిపోవడం లేదు',
  Diesel: 'డీజిల్',
  Petrol: 'పెట్రోల్',
  'Pump details': 'పెట్రోల్ బంక్ వివరాలు',
  'A few things about your pump. Fill them once; you can change them later.':
    'మీ పెట్రోల్ బంక్ గురించి కొన్ని వివరాలు. ఒకసారి నింపండి; తర్వాత మార్చుకోవచ్చు.',
  "Please fill in your pump's details — it takes a minute.":
    'దయచేసి మీ పెట్రోల్ బంక్ వివరాలు నింపండి — దీనికి ఒక నిమిషం పడుతుంది.',
  'Fill in your pump details': 'మీ పెట్రోల్ బంక్ వివరాలు నింపండి',
  'Which state is your petrol pump in?': 'మీ పెట్రోల్ బంక్ ఏ రాష్ట్రంలో ఉంది?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'బ్యాంక్ సెలవులు రాష్ట్రం రాష్ట్రానికి వేరుగా ఉంటాయి. దీనివల్ల మీ క్రెడిట్ గడువు తేదీలు సరిగ్గా ఉంటాయి.',
  email: 'ఈమెయిల్',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'ఇప్పుడు మీ బిల్లును మళ్లీ పంపలేకపోయాము. కొంత సేపటి తర్వాత మళ్లీ అడగండి, లేదా పైన ఉన్న బిల్లు పట్టీలో "మళ్లీ పంపండి" నొక్కండి.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' బిల్లు మళ్లీ కావాలంటే, పైన ఉన్న బిల్లు పట్టీలో "మళ్లీ పంపండి" నొక్కండి.',
  'Complete payment': 'పేమెంట్ పూర్తి చేయండి',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach కి స్వాగతం! ఇది MDG టీమ్ తో మీ నేరుగా చాట్ — ఏదైనా ఇక్కడే అడగండి. యాప్ ఎలా పనిచేస్తుందో కింద ఒక చిన్న వీడియో ఉంది. మీ భాగస్వామిని మరొక యజమానిగా ఎలా చేర్చాలో కూడా అందులో చూపిస్తాము, తద్వారా మేము అడిగినవి మీలో ఎవరైనా నింపవచ్చు. మొదలుపెట్టడానికి, మీ పెట్రోల్ బంక్ ఏ కంపెనీతో ఉందో మాకు చెప్పండి.',
  'First step: pick your company below.': 'మొదటి దశ: కింద మీ కంపెనీని ఎంచుకోండి.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'బిల్లు ఏ పేరు, చిరునామాతో చేయాలి? కావాలంటే GST నంబర్ రాయండి, లేదా వదిలేయండి.',
  'Your bill has been sent.': 'మీ బిల్లు పంపాము.',
  'We have received your payment, thank you!': 'మీ పేమెంట్ అందింది, ధన్యవాదాలు!',
  'Thank you! We are now getting your services ready to start.':
    'ధన్యవాదాలు! ఇప్పుడు మీ సేవలను మొదలుపెట్టడానికి సిద్ధం చేస్తున్నాము.',
  'We helped you get started in the app.': 'యాప్ లో మీరు మొదలుపెట్టడానికి మేము సహాయం చేశాము.',
  "We chose your pump's company for you.": 'మీ పెట్రోల్ బంక్ కంపెనీని మేము మీ కోసం ఎంచుకున్నాము.',
  'We filled in your bill details for you.': 'మీ బిల్లు వివరాలను మేమే మీ కోసం నింపాము.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'మీ సేవలు మొదలయ్యాయి. మొదటి రోజుల్లో మా టీమ్ అన్నింటినీ దగ్గరగా గమనిస్తుంది.',
  "Your pump's company": 'మీ పెట్రోల్ బంక్ కంపెనీ',
  'Bill name and address': 'బిల్లు పేరు, చిరునామా',
  'Your bill': 'మీ బిల్లు',
  'Getting your services ready': 'సేవలను సిద్ధం చేస్తున్నాము',
  'We helped you get started': 'మేము మొదలుపెట్టడానికి సహాయం చేశాము',
  'We chose your company': 'మేము మీ కంపెనీని ఎంచుకున్నాము',
  'We filled in your bill details': 'మీ బిల్లు వివరాలను మేమే నింపాము',
  'Your services have started': 'మీ సేవలు మొదలయ్యాయి',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'మీ పెట్రోల్ బంక్ ఏ కంపెనీతో ఉందో దయచేసి మాకు చెప్పండి. ఈ చాట్ లో కంపెనీ కార్డ్ తెరిచి, దాన్ని ఎంచుకోండి. ఏదైనా ప్రశ్న ఉంటే ఇక్కడే అడగండి.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'మీ బిల్లు పేరు, చిరునామా ఇంకా పెండింగ్ లో ఉన్నాయి. ఈ చాట్ లో బిల్లు కార్డ్ ను తెరిచి వాటిని నింపండి. ఏదైనా ప్రశ్న ఉంటే ఇక్కడ అడగండి.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'మీ పోర్టల్ లాగిన్లు ఇంకా పెండింగ్ లో ఉన్నాయి. ఈ చాట్ లో లాగిన్ బాక్స్ ను తెరిచి వాటిని జోడించండి. ఏదైనా ప్రశ్న ఉంటే ఇక్కడ అడగండి.',
  'Add your portal logins': 'మీ పోర్టల్ లాగిన్లను జోడించండి',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'మీరు ఏ పాస్వర్డ్ మార్చాలనుకుంటున్నారు? కింద ఎంచుకోండి — తర్వాత అక్కడ కొత్తది టైప్ చేయండి, లేదా "పాస్వర్డ్ మర్చిపోయారా?" నొక్కండి.',
  'Which password to change': 'ఏ పాస్వర్డ్ మార్చాలి',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'మీకు ట్యాంకర్ కూడా ఉందా? ఉంటే, మాకు మీ IndianOil Partners లాగిన్ కూడా కావాలి. కింద అవును లేదా కాదు నొక్కండి.',
  'Do you also own a tanker?': 'మీకు ట్యాంకర్ కూడా ఉందా?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'రీసెట్ మధ్యలో ఆగిపోయింది. మళ్లీ మొదలుపెట్టడానికి పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil వైపు మీ SDMS పాస్వర్డ్ గడువు ముగిసింది (కొన్ని నెలలకు ఒకసారి కొత్తది అడుగుతుంది). మీరు ఇప్పటికే కొత్తది సెట్ చేసుకుంటే, కింద రాయండి. లేకపోతే, "పాస్వర్డ్ మర్చిపోయారా?" నొక్కండి — SDMS లో రిజిస్టర్ అయిన మొబైల్ కి OTP వస్తుంది; ఆ OTP, మీ కొత్త పాస్వర్డ్ ఇక్కడ టైప్ చేయండి, మిగతాది మేము చేస్తాము.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'మీ SDMS పాస్వర్డ్ ఇకపై పని చేయడం లేదు — అది మారి ఉండవచ్చు. కొత్తది కింద రాయండి, లేదా OTP తో కొత్తది సెట్ చేయడానికి "పాస్వర్డ్ మర్చిపోయారా?" నొక్కండి.',
  'Your SDMS password has expired': 'మీ SDMS పాస్వర్డ్ గడువు ముగిసింది',
  'Your SDMS password is not working': 'మీ SDMS పాస్వర్డ్ పని చేయడం లేదు',
  'Your SDMS password has expired, we need a new one':
    'మీ SDMS పాస్వర్డ్ గడువు ముగిసింది, మాకు కొత్తది కావాలి',
  'Your SDMS password is not working, we need a new one':
    'మీ SDMS పాస్వర్డ్ పని చేయడం లేదు, మాకు కొత్తది కావాలి',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'మీ కొత్త IRAS పాస్వర్డ్ IndianOil వెబ్సైట్ లో సెట్ అయింది, మేము దాన్ని సేవ్ చేశాము. మీ రిపోర్ట్లు కొద్దిసేపట్లో మళ్లీ రావడం మొదలవుతాయి.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'మీ కొత్త IRAS పాస్వర్డ్ ను సేవ్ చేశాము. IndianOil వెబ్సైట్ మార్పును స్పష్టంగా నిర్ధారించలేదు — తర్వాతి సారి మీ రిపోర్ట్లు రన్ అయినప్పుడు అది చెక్ అవుతుంది, అది పని చేయకపోతే, పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'మీ కొత్త Old SDMS పాస్వర్డ్ IndianOil వెబ్సైట్ లో సెట్ అయింది, మేము దాన్ని సేవ్ చేశాము.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'మీ కొత్త Old SDMS పాస్వర్డ్ ను సేవ్ చేశాము. IndianOil వెబ్సైట్ మార్పును స్పష్టంగా నిర్ధారించలేదు — అది పని చేయకపోతే, పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'మీ కొత్త SDMS పాస్వర్డ్ IndianOil వెబ్సైట్ లో సెట్ అయింది, మేము దాన్ని సేవ్ చేశాము. మీ సేవలు కొద్దిసేపట్లో మళ్లీ నడుస్తాయి.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'మీ కొత్త SDMS పాస్వర్డ్ ను సేవ్ చేశాము. IndianOil వెబ్సైట్ మార్పును నిర్ధారించలేదు, కాబట్టి తర్వాతి సారి మీ సేవలు నడిచినప్పుడు అది చెక్ అవుతుంది.',
  'We saved your new IRAS password': 'మీ కొత్త IRAS పాస్వర్డ్ ను సేవ్ చేశాము',
  'We saved your new Old SDMS password': 'మీ కొత్త Old SDMS పాస్వర్డ్ ను సేవ్ చేశాము',
  'We saved your new SDMS password': 'మీ కొత్త SDMS పాస్వర్డ్ ను సేవ్ చేశాము',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'రీసెట్ కోసం ఆ యూజర్ ఐడీని IndianOil వెబ్సైట్ అంగీకరించలేదు. బాక్స్ లో మీ IRAS యూజర్ ఐడీ టైప్ చేయండి, తర్వాత పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ఈ IRAS లాగిన్ కి IndianOil రికార్డ్ లో మొబైల్ నంబర్ లేదు, అందుకే OTP పంపడం కుదరలేదు. మీ IndianOil సేల్స్ ఆఫీసర్ ను దాన్ని చేర్చమని అడగండి, తర్వాత మళ్లీ ప్రయత్నించండి. ఈ విషయం మాకు కూడా తెలిసింది.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'రీసెట్ కోసం ఆ యూజర్ ఐడీని IndianOil వెబ్సైట్ అంగీకరించలేదు. బాక్స్ లో మీ Old SDMS యూజర్ ఐడీ టైప్ చేయండి, తర్వాత పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ఈ లాగిన్ కి IndianOil రికార్డ్ లో మొబైల్ నంబర్ లేదు, అందుకే OTP పంపడం కుదరలేదు. మీ IndianOil సేల్స్ ఆఫీసర్ ను దాన్ని చేర్చమని అడగండి, తర్వాత మళ్లీ ప్రయత్నించండి. ఈ విషయం మాకు కూడా తెలిసింది.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'ఈ OTP సమయం అయిపోయింది. కొత్త OTP కోసం పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil వెబ్సైట్ OTP ఫారమ్ ను మూసివేసింది. కొత్త OTP కోసం పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  'Stopped: the new password was saved in the box instead.':
    'ఆగిపోయింది: కొత్త పాస్వర్డ్ బదులుగా బాక్స్ లో సేవ్ అయింది.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'ఈ పెట్రోల్ బంక్ SDMS లాగిన్ కి IndianOil రికార్డ్ లో మొబైల్ నంబర్ లేదు, అందుకే OTP పంపడం కుదరలేదు. మీ IndianOil సేల్స్ ఆఫీసర్ ను దాన్ని చేర్చమని అడగండి, తర్వాత మళ్లీ ప్రయత్నించండి. ఈ విషయం మాకు కూడా తెలిసింది.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'రీసెట్ కోసం IndianOil వెబ్సైట్ ఈ పెట్రోల్ బంక్ SAP కోడ్ ని అంగీకరించలేదు. మాకు ఈ విషయం తెలిసింది, మేము సరిచేస్తాము.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'ఇప్పుడే IndianOil వెబ్సైట్ సరిగ్గా స్పందించలేదు. దయచేసి కొన్ని నిమిషాల తర్వాత పాస్వర్డ్ మర్చిపోయారా ను మళ్లీ నొక్కండి.',
  'The reset could not start just now. Please try again in a minute.':
    'ఇప్పుడు రీసెట్ మొదలవ్వలేదు. దయచేసి ఒక నిమిషం తర్వాత మళ్లీ ప్రయత్నించండి.',
  'Last inspection report (HPCL)': 'చివరి తనిఖీ రిపోర్ట్ (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'తనిఖీ తేదీ, సమయం, మీటర్ మరియు ట్యాంక్ రీడింగ్స్ ఉన్న రిపోర్ట్ పేజీ ఫోటోను స్పష్టంగా తీసి పంపండి. చాలా పేజీలు ఉంటే, ప్రతి పేజీ ఫోటో పంపండి.',
  'A reminder: please send a photo of your last inspection report.':
    'గుర్తు చేస్తున్నాము: దయచేసి మీ చివరి తనిఖీ రిపోర్ట్ ఫోటో పంపండి.',
  'Please send a photo of your last inspection report.':
    'దయచేసి మీ చివరి తనిఖీ రిపోర్ట్ ఫోటో పంపండి.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ఇప్పుడు సరిగ్గా తెరుచుకోవడం లేదు, అందుకే మీ స్టాక్ చూడలేకపోయాము. మేము చూస్తున్నాము. దయచేసి 10-15 నిమిషాల తర్వాత మళ్లీ అడగండి.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS మీ లాగిన్ ను అంగీకరించలేదు, అందుకే మీ స్టాక్ చూడలేకపోయాము. మేము చూసి ఇక్కడ మీకు చెబుతాము.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'గత 24 గంటల్లో మీ ట్యాంకుల రీడింగ్ IRAS లో లేదు. పెట్రోల్ బంక్ ఆటోమేషన్ (FCC) IRAS కి డేటా పంపడం లేదని అనిపిస్తోంది. మేము చూస్తున్నాము.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ఈ రోజు మీ స్టాక్ ని పోర్టల్ లో ఇప్పటికే చాలాసార్లు చూశాము, అందుకే ఈ రోజు మళ్లీ చూడలేము. దయచేసి రేపు మళ్లీ అడగండి.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    '{t} కి IRAS చూపించిన ప్రకారం, మీ ట్యాంకుల్లో ఉన్న స్టాక్ ఇది:',
  Tank: 'ట్యాంక్',
  water: 'నీళ్లు',
  'no reading': 'రీడింగ్ లేదు',
  total: 'మొత్తం',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'దయచేసి గమనించండి, ఇది IRAS దగ్గర ఉన్న చివరి రీడింగ్. దీని కంటే కొత్తది ఏదీ అప్పటి నుండి రాలేదు.',
  'A DU OTP acknowledgement is waiting': 'ఒక DU OTP అక్నాలెడ్జ్మెంట్ మీ కోసం ఎదురు చూస్తోంది',
  'Send the mock drill report': 'మాక్ డ్రిల్ రిపోర్ట్ పంపండి',
  'Send 2 washroom photos': '2 వాష్ రూమ్ ఫోటోలు పంపండి',
  'Enter your eMaaptaul login': 'మీ eMaaptaul లాగిన్ ను నమోదు చేయండి',
  'Confirm your fuel order': 'మీ ఫ్యూయల్ ఆర్డర్ నిర్ధారించండి',
  'Reply “yes” in the chat': 'చాట్ లో “అవును” అని జవాబు ఇవ్వండి',
  'MDG needs a photo from you': 'MDG కి మీ నుండి ఒక ఫోటో కావాలి',
  'Sign the letter and send it back': 'లెటర్ మీద సంతకం చేసి తిరిగి పంపండి',
  'Choose your oil company': 'మీ ఆయిల్ కంపెనీని ఎంచుకోండి',
  'Fill in your billing details': 'మీ బిల్లింగ్ వివరాలను నింపండి',
  'See your bill': 'మీ బిల్లు చూడండి',
  'Give your portal logins': 'మీ పోర్టల్ లాగిన్లు ఇవ్వండి',
  'One step of your setup is waiting for you': 'మీ సెటప్ లో ఒక దశ మీ కోసం ఎదురుచూస్తోంది',
  Invoice: 'ఇన్వాయిస్',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'ఇప్పుడు IndianOil పోర్టల్ లో చలాన్ (TT Acknowledgement) నింపలేకపోయాము. మేము చూస్తున్నాము, ఇక్కడే మీకు తెలియజేస్తాము.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — చలాన్ (TT Acknowledgement) నింపాము, వాహనం పరిస్థితిని ఎక్సలెంట్ గా నమోదు చేశాము. ప్రతి ట్యాంకర్ రసీదు ఇక్కడ చాట్ లో వస్తోంది.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ఈ చలాన్ ని ఇంకా నింపలేకపోయాము. మేము చూస్తున్నాము, ఇక్కడే మీకు తెలియజేస్తాము.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'మిగతా చలాన్లను ఇంకా నింపలేకపోయాము. మేము చూస్తున్నాము, ఇక్కడే మీకు తెలియజేస్తాము.',
  "Invoice {n} was not in the portal's list.": 'ఇన్వాయిస్ {n} పోర్టల్ జాబితాలో లేదు.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'మీరు అడిగిన చలాన్లు ఇప్పటికే నింపి ఉన్నాయి. నింపడానికి ఏమీ మిగలలేదు.',
  'No unfilled challan was found on the portal.': 'పోర్టల్ లో నింపని చలాన్ ఏదీ కనిపించలేదు.',
  'STOCK VARIATION': 'స్టాక్ వేరియేషన్',
  'Stock check — what to do': 'స్టాక్ పరిశీలన — ఏం చేయాలి',
  'DAILY SALES REPORT': 'రోజువారీ అమ్మకాల రిపోర్ట్',
  'Yesterday and today': 'నిన్న, ఈ రోజు లెక్క',
  'CURRENT DATE AND TIME': 'ఈ రోజు తేదీ, సమయం',
  'BUSINESS DATE': 'రిపోర్ట్ తేదీ',
  'The evaporation allowance applies to a shortage only':
    'ఆవిరి అలవెన్స్ కొరతకు మాత్రమే వర్తిస్తుంది',
  'Stock is fine': 'స్టాక్ సరిగ్గా ఉంది',
  'WITHIN PERMISSIBLE LIMIT': 'అనుమతించిన పరిమితిలో',
  'Stock is short beyond the limit': 'స్టాక్ పరిమితి దాటి తక్కువగా ఉంది',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'పరిమితి దాటిన కొరత',
  'Stock is over beyond the limit': 'స్టాక్ పరిమితి దాటి ఎక్కువగా ఉంది',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'పరిమితి దాటిన అధికం',
  'EXPLANATION WILL BE CALLED FOR': 'వివరణ అడుగుతారు',
  'SALES CAN BE STOPPED IMMEDIATELY': 'అమ్మకాలను వెంటనే ఆపవచ్చు',
  'WHAT TO DO': 'ఏం చేయాలి',
  VARIATION: 'వేరియేషన్',
  'Difference between stock and sales': 'స్టాక్, అమ్మకాల మధ్య తేడా',
  'PERMISSIBLE VARIATION': 'అనుమతించిన వేరియేషన్',
  'The allowed band': 'అనుమతించిన పరిధి',
  'VARIATION NOT WITHIN LIMIT': 'వేరియేషన్ పరిమితిలో లేదు',
  'How far outside the band': 'పరిధి కంటే ఎంత బయట',
  TODAY: 'ఈ రోజు',
  '— today’s sales close on tomorrow’s reading': '— ఈ రోజు అమ్మకాలు రేపటి రీడింగ్ ప్రకారం తేలుతాయి',
  'receipt entered by hand': 'రసీదు చేతితో రాశారు',
  'no receipt on the portal; read from the rise in the tank dip':
    'పోర్టల్ లో రసీదు లేదు; ట్యాంక్ డిప్ పెరుగుదల నుండి లెక్కించారు',
  'a row with one dip predates per-tank readings':
    'ఒకే డిప్ ఉన్న వరుస ట్యాంక్ వారీ రీడింగ్‌ల కంటే ముందుది',
  DATE: 'తేదీ',
  DIP: 'డిప్',
  'WATER<br/>DIP': 'నీరు<br/>డిప్',
  STOCK: 'స్టాక్',
  'OPENING<br/>STOCK': 'ప్రారంభ<br/>స్టాక్',
  RECEIPT: 'రసీదు',
  'TOTAL<br/>STOCK': 'మొత్తం<br/>స్టాక్',
  'OPENING METRE READING': 'మొదటి మీటర్ రీడింగ్',
  TESTING: 'టెస్టింగ్',
  SALES: 'అమ్మకాలు',
  'CUMULATIVE<br/>SALES': 'మొత్తం<br/>అమ్మకాలు',
  'this month': 'ఈ నెల',
  REMARKS: 'గమనికలు',
  'PRODUCT : {1}': 'ఉత్పత్తి : {1}',
  '{0} of tank stock ({1} L)': 'ట్యాంక్ స్టాక్ లో {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'అమ్మకాలపై {0} ఆవిరి & నిర్వహణ ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'మార్గదర్శకం {0} — ట్యాంక్ స్టాక్ లో {1}, దానికి తోడు అమ్మకాలపై ఆవిరి/నిర్వహణ అలవెన్స్',
  'MDG GUIDELINE {0}': 'MDG మార్గదర్శకం {0}',
  'No action needed — stock is within the allowed limit':
    'ఏమీ చేయనవసరం లేదు — స్టాక్ అనుమతించిన పరిమితిలో ఉంది',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU నుండి భూగర్భ ట్యాంక్ లోకి ≈ {1} L నింపండి',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'తదుపరి డికాంట్ కి ముందు ≈ {1} L కి లెక్క చూపండి (టెస్టింగ్ / తీసివేత)',
  'Total receipt from {0}': '{0} నుండి మొత్తం రసీదు',
  'Total test from {0}': '{0} నుండి మొత్తం టెస్ట్',
  'SOLD {0}': 'అమ్మకం {0}',
  SOLD: 'అమ్మకం',
  'STOCK IN TANKS NOW': 'ఇప్పుడు ట్యాంకుల్లో స్టాక్',
  'STOCK IN TANK NOW': 'ఇప్పుడు ట్యాంక్ లో స్టాక్',
  'RECEIVED {0}': 'అందినది {0}',
  RECEIVED: 'అందినది',
  '+ sales before {0}': '+ {0} కి ముందు అమ్మకాలు',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ఈ నెల మొత్తం {0} నుండి మొదలవుతుంది; అంతకు ముందు అమ్మకాలు అందులో లేవు. మీ సొంత లెక్కను చాట్ లో పంపండి, అప్పుడు పూర్తి మొత్తం కనిపిస్తుంది.',
  'CREDIT & DOD MONITORING': 'క్రెడిట్ & DOD పర్యవేక్షణ',
  'Your daily credit statement': 'మీ రోజువారీ క్రెడిట్ లెక్క',
  'ADVANCE WITH INDIAN OIL': 'ఇండియన్ ఆయిల్ వద్ద అడ్వాన్స్',
  'Your money held in your Indian Oil account': 'మీ Indian Oil ఖాతాలో ఉన్న మీ డబ్బు',
  'NOTHING DUE': 'బాకీ ఏమీ లేదు',
  'Your account is settled — nothing to deposit': 'మీ ఖాతా సెటిల్ అయింది — జమ చేయాల్సింది ఏమీ లేదు',
  'PAST DEADLINE': 'గడువు దాటింది',
  'The amount whose deposit date has passed': 'జమ చేయాల్సిన తేదీ దాటిపోయిన మొత్తం',
  'OVERDUE AMOUNT': 'గడువు దాటిన బాకీ',
  'DUE AMOUNT': 'జమ చేయాల్సిన మొత్తం',
  'To deposit in your Indian Oil account': 'మీ Indian Oil ఖాతాలో జమ చేయాలి',
  'DUE AMOUNT below is only part of this': 'కింద ఉన్న జమ చేయాల్సిన మొత్తం ఇందులో ఒక భాగం మాత్రమే',
  'DUE DATE': 'చివరి తేదీ',
  'DEADLINE WAS': 'గడువు తేదీ',
  None: 'ఏమీ లేదు',
  'Nothing to pay': 'బాకీ ఏమీ లేదు',
  'Last date to deposit': 'జమ చేయడానికి చివరి తేదీ',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'క్రెడిట్ లాక్ — రివ్యూ తేదీ దాటింది',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'క్రెడిట్ ఆగిపోయింది — ప్రతి కొనుగోలుకు ముందే డబ్బు చెల్లించాలి (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'పరిమితిని సమీక్షించి ఖాతా మళ్లీ తెరిపించడానికి మీ సేల్స్ ఆఫీసర్ ని సంప్రదించండి.',
  'YOUR LIMIT': 'మీ క్రెడిట్ పరిమితి',
  'CURRENT LIMIT': 'ప్రస్తుత పరిమితి',
  'The limit set for you': 'మీకు నిర్ణయించిన పరిమితి',
  'AVAILED LIMIT': 'వాడిన పరిమితి',
  'Used so far': 'ఇప్పటి వరకు వాడిన మొత్తం',
  'AVAILABLE LIMIT': 'మిగిలిన పరిమితి',
  'Still free to use': 'వాడడానికి మిగిలిన మొత్తం',
  'This remaining amount cannot be used while the review is lapsed':
    'రివ్యూ తేదీ దాటినందున ఈ మిగిలిన మొత్తం ఇప్పుడు వాడుకోలేరు',
  'FORM OF LIMIT': 'పరిమితి రకం',
  'One of these three — yours is highlighted': 'ఈ మూడింటిలో ఒకటి — మీది హైలైట్ అయింది',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'రివ్యూ మళ్లీ చేసే వరకు ఈ పరిమితి నిలిపివేశారు — ఇప్పుడు కొనుగోళ్లు cash & carry',
  'DATA PREPARED AT': 'లెక్క తయారైన సమయం',
  'Figures up to this time · later purchases and payments are not in it':
    'ఈ సమయం వరకు లెక్కలు · తర్వాతి కొనుగోళ్లు, పేమెంట్లు ఇందులో లేవు',
  '{0} day ago': '{0} రోజు క్రితం',
  '{0} days ago': '{0} రోజుల క్రితం',
  '{0}% used': '{0}% వాడారు',
  '{0}% left': '{0}% మిగిలింది',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'గడువు {0} రోజు క్రితం ముగిసింది — బహుశా పేమెంట్ ఇంకా కనిపించడం లేదు',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'గడువు {0} రోజుల క్రితం ముగిసింది — బహుశా పేమెంట్ ఇంకా కనిపించడం లేదు',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'గడువు కనీసం {0} రోజు క్రితం ముగిసింది — బహుశా పేమెంట్ ఇంకా కనిపించడం లేదు',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'గడువు కనీసం {0} రోజుల క్రితం ముగిసింది — బహుశా పేమెంట్ ఇంకా కనిపించడం లేదు',
  'Overdue by {0} day — deposit now': '{0} రోజు ఆలస్యం — ఇప్పుడే డిపాజిట్ చేయండి',
  'Overdue by {0} days — deposit now': '{0} రోజులు ఆలస్యం — ఇప్పుడే డిపాజిట్ చేయండి',
  'Overdue by at least {0} day — deposit now': 'కనీసం {0} రోజు ఆలస్యం — ఇప్పుడే డిపాజిట్ చేయండి',
  'Overdue by at least {0} days — deposit now': 'కనీసం {0} రోజులు ఆలస్యం — ఇప్పుడే డిపాజిట్ చేయండి',
  'Overdue by {0} day': '{0} రోజు ఆలస్యం',
  'Overdue by {0} days': '{0} రోజులు ఆలస్యం',
  'Due today': 'ఈ రోజు గడువు',
  'Due tomorrow': 'రేపు గడువు',
  '{0} days left': '{0} రోజులు మిగిలి ఉన్నాయి',
  point: 'పాయింట్',
  diesel: 'డీజిల్',
  petrol: 'పెట్రోల్',
  "Filed by MDG's team on IndianOil's portal for you.":
    'IndianOil పోర్టల్‌లో మీ కోసం MDG టీమ్ దాఖలు చేసింది.',
  'Photo did not open': 'ఫోటో తెరుచుకోలేదు',
  'Open full screen': 'పూర్తి స్క్రీన్‌లో తెరవండి',
  'Deposit by {day}': '{day} కల్లా డిపాజిట్ చేయండి',
  'Amount to deposit': 'డిపాజిట్ చేయాల్సిన మొత్తం',
  'Deposit today': 'ఈ రోజు డిపాజిట్ చేయండి',
  Overdue: 'చెల్లింపు గడువు దాటింది',
  'Deadline passed': 'గడువు ముగిసింది',
  'IndianOil holds your advance': 'IndianOil మీ అడ్వాన్స్ ను తన దగ్గర ఉంచింది',
  'Nothing due': 'బాకీ ఏమీ లేదు',
  'No dues': 'బాకీ లేదు',
  'Nothing is due on your IndianOil account.': 'మీ IndianOil ఖాతాలో బాకీ ఏమీ లేదు.',
  'Due soon': 'త్వరలో చెల్లించాలి',
  'To deposit': 'డిపాజిట్ చేయాలి',
  Advance: 'అడ్వాన్స్',
  Settled: 'సెటిల్ అయింది',
  'Deadline was {day}': 'గడువు {day} గా ఉండేది',
  'Deadline was about {day}': 'గడువు సుమారు {day} గా ఉండేది',
  '{d} overdue': 'చెల్లింపు గడువు దాటి {d} అయింది',
  'At least {d} overdue': 'చెల్లింపు గడువు దాటి కనీసం {d} అయింది',
  'Covers {n} missed deadlines': 'మిస్ అయిన {n} గడువులను కవర్ చేస్తుంది',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'దీనిలో {n} అన్నిటికంటే పాత బాకీ, మిగతాది కూడా చెల్లింపు గడువు దాటింది.',
  'by {day}': '{day} కల్లా',
  'by about {day}': 'సుమారు {day} కల్లా',
  'last day today': 'ఈ రోజే చివరి రోజు',
  'last day tomorrow': 'రేపే చివరి రోజు',
  '{d} left': '{d} మిగిలింది',
  'Position as of {day}, not today.': '{day} నాటి స్థితి, ఈ రోజుది కాదు.',
  'Credit is locked': 'క్రెడిట్ లాక్ అయింది',
  'Pay for each purchase before loading. Call your sales officer.':
    'లోడింగ్ కి ముందే ప్రతి కొనుగోలుకు పేమెంట్ చేయండి. మీ సేల్స్ ఆఫీసర్ కి కాల్ చేయండి.',
  'The review date, {day}, passed {d} ago.': 'సమీక్ష తేదీ {day} {d} క్రితమే దాటిపోయింది.',
  Locked: 'లాక్ అయింది',
  'This remaining amount cannot be used': 'మిగిలిన ఈ మొత్తాన్ని వాడలేరు',
  used: 'వాడినది',
  'Used {p} percent of the limit': 'లిమిట్ లో {p} శాతం వాడారు',
  'Credit is locked, the limit cannot be used': 'క్రెడిట్ లాక్ అయింది, లిమిట్ ను వాడలేరు',
  'Used {n}': 'వాడినది {n}',
  'Left {n}': 'మిగిలినది {n}',
  'The limit is nearly full': 'లిమిట్ దాదాపు నిండిపోయింది',
  Limit: 'లిమిట్',
  Used: 'వాడినది',
  Left: 'మిగిలినది',
  'Form of limit': 'లిమిట్ రూపం',
  'Open purchases': 'తెరిచి ఉన్న కొనుగోళ్లు',
  'Bought {day}': '{day} న కొన్నారు',
  'deposit by {day}': '{day} కల్లా డిపాజిట్',
  'Credit review on {day} ({d})': '{day} న క్రెడిట్ రివ్యూ ({d})',
  'Credit review is today': 'క్రెడిట్ రివ్యూ ఈ రోజు',
  'More details: exact amounts': 'మరిన్ని వివరాలు: ఖచ్చితమైన మొత్తాలు',
  'Figures are up to {when}.': 'అంకెలు {when} వరకు ఉన్నవి.',
  'Later purchases and payments are not in it.': 'ఆ తర్వాతి కొనుగోళ్లు, పేమెంట్లు ఇందులో లేవు.',
  'Deposit it with IndianOil now.': 'దీన్ని ఇప్పుడు IndianOil లో డిపాజిట్ చేయండి.',
  ' Credit is also locked.': ' క్రెడిట్ కూడా లాక్ అయింది.',
  'The deposit deadline passed': 'డిపాజిట్ గడువు దాటిపోయింది',
  '{n} to deposit by {day}': '{day} కల్లా {n} డిపాజిట్ చేయాలి',
  '{n} to deposit': '{n} డిపాజిట్ చేయాలి',
  '{n} to deposit today': 'ఈ రోజు {n} డిపాజిట్ చేయాలి',
  '{n} overdue': '{n} గడువు దాటిన బాకీ',
  '{n}: deadline passed': '{n}: గడువు ముగిసింది',
  'IndianOil holds {n} for you': 'IndianOil మీ కోసం {n} తన దగ్గర ఉంచింది',
  'IndianOil holds it for you': 'IndianOil దాన్ని మీ కోసం ఉంచింది',
  'Limit left {n}': 'మిగిలిన లిమిట్ {n}',
  'Credit locked': 'క్రెడిట్ లాక్ అయింది',
  'As of {day}': '{day} నాటికి ఉన్నట్లు',
  'Position as of {when}': '{when} నాటి స్థితి',
  'From the IndianOil portal, via MDG.': 'IndianOil పోర్టల్ నుండి, MDG ద్వారా.',
  Sold: 'అమ్మినది',
  'Stock this morning': 'ఈ ఉదయం స్టాక్',
  Received: 'అందినది',
  'Not worked out yet': 'ఇంకా లెక్క వేయలేదు',
  'Not enough weeks to compare yet': 'పోల్చడానికి ఇంకా తగినన్ని వారాలు లేవు',
  'from the portal record': 'పోర్టల్ రికార్డ్ నుండి',
  'entered by hand': 'చేత్తో నమోదు చేసినది',
  'worked out from the tank dip': 'ట్యాంక్ డిప్ నుండి లెక్క వేసినది',
  'by hand': 'చేత్తో',
  'from dip': 'డిప్ నుండి',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ఇది సరిదిద్దిన కాపీ. ముందటి కాపీకి బదులుగా దీన్ని వాడండి.',
  'Jump to a fuel': 'ఫ్యూయల్‌కి వెళ్లండి',
  'Scroll sideways to see all columns': 'అన్ని కాలమ్‌లు చూడటానికి పక్కకు స్క్రోల్ చేయండి',
  Dip: 'డిప్',
  'Opening stock': 'ప్రారంభ స్టాక్',
  'Total stock': 'మొత్తం స్టాక్',
  Testing: 'టెస్టింగ్',
  Sales: 'అమ్మకాలు',
  'This month': 'ఈ నెల',
  Remarks: 'వ్యాఖ్యలు',
  'Report day': 'రిపోర్ట్ రోజు',
  'Open day': 'తెరిచి ఉన్న రోజు',
  'New month': 'కొత్త నెల',
  'Sales for the open day are worked out on the next reading.':
    'తెరిచి ఉన్న రోజు అమ్మకాలను తర్వాతి రీడింగ్‌లో లెక్క వేస్తాము.',
  'More details': 'మరిన్ని వివరాలు',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'అందినది: "చేత్తో" అంటే ఎవరో టైప్ చేసి నమోదు చేశారు. "డిప్ నుండి" అంటే ట్యాంక్ డిప్ నుండి మేము లెక్క వేశాము. మిగతావన్నీ పోర్టల్ రికార్డ్ నుండి.',
  'T4 means tank 4.': 'T4 అంటే ట్యాంక్ 4.',
  'Remarks are shown as they were typed.': 'వ్యాఖ్యలు ఎలా టైప్ చేశారో అలాగే చూపిస్తాము.',
  'Retired nozzles (meter stopped)': 'నిలిపివేసిన నాజిల్స్ (మీటర్ ఆగిపోయింది)',
  'as of': 'నాటికి ఉన్నట్లు',
  'Water dip': 'నీటి డిప్',
  Receipt: 'రసీదు',
  'Opening meter reading': 'ప్రారంభ మీటర్ రీడింగ్',
  'Cumulative sales': 'మొత్తం అమ్మకాలు',
  Today: 'ఈ రోజు',
  'XP95 petrol': 'XP95 పెట్రోల్',
  'XG diesel': 'XG డీజిల్',
  Short: 'తక్కువ',
  Over: 'ఎక్కువ',
  'Within limit': 'లిమిట్ లోపు',
  'Not counted yet': 'ఇంకా లెక్కించలేదు',
  'Counting starts after the inspection': 'తనిఖీ తర్వాత లెక్కింపు మొదలవుతుంది',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'ఈ తేదీ మొదటి తనిఖీకి ముందుది, కాబట్టి అంచనా వేయడానికి స్టాక్ వ్యత్యాసం ఏమీ లేదు. ఈ లెక్కలు సమాచారం కోసం.',
  'You may be asked to explain': 'వివరణ ఇవ్వమని అడగవచ్చు',
  'Sales can be stopped': 'అమ్మకాలను ఆపివేయవచ్చు',
  Variation: 'వ్యత్యాసం',
  'Permissible variation': 'అనుమతించిన వ్యత్యాసం',
  'Beyond the limit': 'లిమిట్ దాటింది',
  'The evaporation allowance counts only when stock is short.':
    'ఆవిరి అనుమతి స్టాక్ తక్కువగా ఉన్నప్పుడు మాత్రమే లెక్కలోకి వస్తుంది.',
  'How we worked this out': 'మేము దీన్ని ఎలా లెక్కించామో',
  'Meter sales': 'మీటర్ అమ్మకాలు',
  'Sales after testing': 'టెస్టింగ్ తర్వాత అమ్మకాలు',
  'Total stock (book)': 'మొత్తం స్టాక్ (బుక్)',
  'Stock by dip': 'డిప్ ప్రకారం స్టాక్',
  'Sales by dip': 'డిప్ ప్రకారం అమ్మకాలు',
  'This is a corrected copy.': 'ఇది సరిదిద్దిన కాపీ.',
  'Daily sales sheet': 'రోజువారీ అమ్మకాల షీట్',
  'E-calibration': 'ఈ-కాలిబ్రేషన్',
  'Pulsar repair': 'పల్సర్ రిపేర్',
  'Part replaced': 'పార్ట్ మార్చాము',
  'Other reason': 'ఇతర కారణం',
  'Supply may stop if this waits': 'ఇది ఆలస్యమైతే సరఫరా ఆగిపోవచ్చు',
  'We are checking the supply': 'మేము సరఫరాను పరిశీలిస్తున్నాము',
  Submitted: 'సమర్పించాము',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ఒక డిస్పెన్సర్ తెరిచారు లేదా మళ్ళీ పరిశీలించారు. IndianOil కి మీ నుండి ఒక పత్రం కావాలి.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'మేము దీన్ని IndianOil కి సమర్పించాము{n1}. మీరు ఏమీ చేయనవసరం లేదు.',
  '1 dispenser': '1 డిస్పెన్సర్',
  '{n} dispensers': '{n} డిస్పెన్సర్లు',
  'Serial {s}': 'సీరియల్ {s}',
  Nozzles: 'నాజిల్స్',
  'Nozzle {n}': 'నాజిల్ {n}',
  'Date: {d}': 'తేదీ: {d}',
  'and 1 more dispenser': 'ఇంకా 1 డిస్పెన్సర్',
  'and {n} more dispensers': 'ఇంకా {n} డిస్పెన్సర్లు',
  '1 more entry is in the chat': 'ఇంకో 1 ఎంట్రీ చాట్ లో ఉంది',
  '{n} more entries are in the chat': 'ఇంకో {n} ఎంట్రీలు చాట్ లో ఉన్నాయి',
  'What we need from you': 'మాకు మీ నుండి కావలసినవి',
  'Why it was opened': 'దీన్ని ఎందుకు తెరిచారు',
  'Service report': 'సర్వీస్ రిపోర్ట్',
  'A PDF or a photo is fine.': 'PDF లేదా ఫోటో అయినా సరిపోతుంది.',
  'Papers sent': 'పత్రాలు పంపారు',
  Sent: 'పంపారు',
  'Not sent': 'పంపలేదు',
  'Another paper': 'మరొక పత్రం',
  Reason: 'కారణం',
  'VC number: {n}': 'VC నంబర్: {n}',
  'Calibration date: {d}': 'కాలిబ్రేషన్ తేదీ: {d}',
  "IndianOil's own words": 'IndianOil వారి స్వంత మాటల్లో',
  'Read from the portal {when}': 'పోర్టల్ నుండి చదివింది {when}',
  'Submitted {when}': 'సమర్పించింది {when}',
  'This message has no list of dispensers.': 'ఈ మెసేజ్ లో డిస్పెన్సర్ల జాబితా లేదు.',
  'Supply is stopped: {n} {n2} a paper': 'సరఫరా ఆగిపోయింది: {n} {n2} ఒక పత్రం',
  '{n} {n2} a paper from you': 'మీ నుండి {n} {n2} పత్రం కావాలి',
  'DU OTP filed: {n} {n2}': 'DU OTP ఫైల్ అయింది: {n} {n2}',
  'A dispenser paper is needed': 'డిస్పెన్సర్ పత్రం అవసరం',
  'DU OTP filed': 'DU OTP ఫైల్ అయింది',
  'Open the DU OTP work': 'DU OTP పని తెరవండి',
  'Order now': 'ఇప్పుడే ఆర్డర్ ఇవ్వండి',
  'Order today': 'ఈ రోజు ఆర్డర్ ఇవ్వండి',
  'No order today': 'ఈ రోజు ఆర్డర్ లేదు',
  'Order a tanker now.': 'ఇప్పుడే ట్యాంకర్ ఆర్డర్ ఇవ్వండి.',
  'Order a tanker today.': 'ఈ రోజు ట్యాంకర్ ఆర్డర్ ఇవ్వండి.',
  'No order needed today.': 'ఈ రోజు ఆర్డర్ అవసరం లేదు.',
  'What to order': 'ఏమి ఆర్డర్ ఇవ్వాలి',
  'Stock and days left': 'స్టాక్, మిగిలిన రోజులు',
  'not enough days of sales yet': 'ఇంకా తగినన్ని రోజుల అమ్మకాలు లేవు',
  'At the minimum': 'కనీస స్థాయిలో',
  'Next 4 days': 'రాబోయే 4 రోజులు',
  'Copy all order lines': 'ఆర్డర్ లైన్లన్నీ కాపీ చేయండి',
  'On the way': 'దారిలో ఉంది',
  'Not a full tanker': 'పూర్తి ట్యాంకర్ కాదు',
  'No tanker is planned yet.': 'ఇంకా ట్యాంకర్ ఏదీ ప్లాన్ చేయలేదు.',
  'Credit is enough': 'క్రెడిట్ సరిపోతుంది',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"సుమారు" అంటే ట్యాంక్ సైజు లేదా ఇన్వాయిస్ లీటర్లు అంచనా అని అర్థం. ప్లాన్ ఉదయం తీసుకున్న రీడింగ్ నుండి తయారవుతుంది.',
  Chamber: 'ఛాంబర్',
  Litres: 'లీటర్లు',
  You: 'మీరు',
  'Your vendor': 'మీ వెండర్',
  'Your sales officer': 'మీ సేల్స్ ఆఫీసర్',
  'Automation data has not reached the portal': 'ఆటోమేషన్ డేటా పోర్టల్ కి చేరలేదు',
  'Automation data is reaching the portal': 'ఆటోమేషన్ డేటా పోర్టల్ కి చేరుతోంది',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'బంక్ లో ఆటోమేషన్ లింక్ మళ్ళీ పని చేసేలా చూడండి. ఇది మీ వెండర్ సరిచేస్తారు.',
  'An OTP approval is waiting': 'ఒక OTP ఆమోదం వేచి ఉంది',
  'No OTP pending': 'OTP ఏదీ పెండింగ్ లో లేదు',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'డిస్పెన్సర్ కి DU OTP చేయండి. మేము మీ కోసం చేయగలము.',
  'A block is set in SDMS-DAR': 'SDMS-DAR లో బ్లాక్ పెట్టారు',
  'No block in SDMS-DAR': 'SDMS-DAR లో బ్లాక్ లేదు',
  'Talk to your sales officer. The block is set on their side.':
    'మీ సేల్స్ ఆఫీసర్ తో మాట్లాడండి. బ్లాక్ వారి వైపు నుండి పెట్టారు.',
  'No machine or tank data for 24 hours': '24 గంటలుగా మెషిన్, ట్యాంక్ డేటా రావడం లేదు',
  'Machine and tank data is reaching the portal': 'మెషిన్, ట్యాంక్ డేటా పోర్టల్ కి చేరుతోంది',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'ప్రతి డిస్పెన్సర్, ట్యాంక్ మళ్ళీ రిపోర్ట్ చేస్తున్నాయో లేదో చూడండి. మీ వెండర్ ను అడగండి.',
  'The quarterly mock drill has not been done': 'త్రైమాసిక మాక్ డ్రిల్ ఇంకా చేయలేదు',
  'The quarterly mock drill is done': 'త్రైమాసిక మాక్ డ్రిల్ పూర్తయింది',
  'Do the mock drill and file the declaration on the portal.':
    'మాక్ డ్రిల్ చేసి, పోర్టల్ లో డిక్లరేషన్ ఫైల్ చేయండి.',
  'Open the mock drill work': 'మాక్ డ్రిల్ పని తెరవండి',
  'Electrical audit points are still open': 'ఎలక్ట్రికల్ ఆడిట్ పాయింట్లు ఇంకా తెరిచే ఉన్నాయి',
  'Electrical audit points are closed': 'ఎలక్ట్రికల్ ఆడిట్ పాయింట్లు మూసివేయబడ్డాయి',
  'Close the audit points and send the proof. We will file it.':
    'ఆడిట్ పాయింట్లను మూసివేసి రుజువు పంపండి. మేము దాన్ని ఫైల్ చేస్తాము.',
  'Ask MDG to file it': 'ఫైల్ చేయమని MDG ని అడగండి',
  'The pump is not on automation': 'పెట్రోల్ బంక్ ఆటోమేషన్ లో లేదు',
  'The pump is on automation': 'పెట్రోల్ బంక్ ఆటోమేషన్ లో ఉంది',
  'Put the pump back on automation. Ask your vendor.':
    'పెట్రోల్ బంక్ ను మళ్ళీ ఆటోమేషన్ లో పెట్టండి. మీ వెండర్ ను అడగండి.',
  'Your fuel lifting is stopped.': 'మీ ఫ్యూయల్ లిఫ్టింగ్ ఆగిపోయింది.',
  'The stop stays until the work below is done.':
    'కింద ఉన్న పని పూర్తయ్యే వరకు ఈ ఆపివేత కొనసాగుతుంది.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'కింద ఏమీ లేదు, కానీ IndianOil ఇంకా ఆపివేత చూపిస్తోంది. మీ సేల్స్ ఆఫీసర్ తో మాట్లాడండి.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} పెండింగ్ లో ఉన్నాయి. వీటిలో ఏ ఒక్కటైనా మీ ఫ్యూయల్ ను ఆపగలదు.',
  'All clear. Your pump can lift fuel.':
    'అన్నీ సరిగా ఉన్నాయి. మీ పెట్రోల్ బంక్ ఫ్యూయల్ లిఫ్ట్ చేయవచ్చు.',
  'We could not read the supply status. Please check the portal.':
    'మేము సప్లై స్థితిని చదవలేకపోయాము. దయచేసి పోర్టల్ ను పరిశీలించండి.',
  'Work pending': 'పెండింగ్ లో ఉన్న పని',
  'Could not read': 'చదవలేకపోయాము',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'వీటిలో ఏ ఒక్కటి చేయకుండా వదిలినా IndianOil మీ ఫ్యూయల్ ను ఆపడానికి సరిపోతుంది.',
  'Every condition': 'అన్ని షరతులు',
  'Who fixes it: {who}': 'ఎవరు సరిచేస్తారు: {who}',
  'On the portal: {term}': 'పోర్టల్ లో: {term}',
  "The portal's own words": 'పోర్టల్ సొంత మాటలు',
  'We could not read this one. Please check the portal.':
    'దీన్ని మేము చదవలేకపోయాము. దయచేసి పోర్టల్ ను పరిశీలించండి.',
  Fine: 'బాగుంది',
  'Part of the list could not be read.': 'జాబితాలో కొంత భాగాన్ని చదవలేకపోయాము.',
  'We could not read {n} {n2}. Please check the portal.':
    '{n} {n2} ను మేము చదవలేకపోయాము. దయచేసి పోర్టల్ ను పరిశీలించండి.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'చివరి పరిశీలన పూర్తి కాలేదు. ఈ జాబితా చివరి సరైన పరిశీలనది{n1}.',
  'Checked {when}': 'పరిశీలించింది {when}',
  'Fuel lifting stopped': 'ఫ్యూయల్ లిఫ్టింగ్ ఆగిపోయింది',
  '1 item pending': '1 అంశం పెండింగ్ లో ఉంది',
  '{n} items pending': '{n} అంశాలు పెండింగ్ లో ఉన్నాయి',
  Unclear: 'స్పష్టంగా లేదు',
  'Supply has stopped': 'సప్లై ఆగిపోయింది',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ఫ్యూయల్ లిఫ్టింగ్ ను ఆపింది. ఇప్పుడు ఏం చేయాలో ఇక్కడ ఉంది.',
  '1 supply item is pending': '1 సప్లై అంశం పెండింగ్ లో ఉంది',
  '{n} supply items are pending': '{n} సప్లై అంశాలు పెండింగ్ లో ఉన్నాయి',
  'Any one can stop your fuel. Take a look.':
    'వీటిలో ఏ ఒక్కటైనా మీ ఫ్యూయల్ ను ఆపగలదు. ఒకసారి చూడండి.',
  'Supply status is unclear': 'సప్లై స్థితి స్పష్టంగా లేదు',
  'Please check the IndianOil portal yourself.': 'దయచేసి IndianOil పోర్టల్ ను మీరే పరిశీలించండి.',
  Reading: 'రీడింగ్',
  'Reading time not known': 'రీడింగ్ సమయం తెలియదు',
  'This reading is old. Stock now may be different.':
    'ఈ రీడింగ్ పాతది. ఇప్పుడు స్టాక్ వేరేగా ఉండవచ్చు.',
  'Stock reading is old': 'స్టాక్ రీడింగ్ పాతది',
  "This tank's gauge is not sending a reading": 'ఈ ట్యాంక్ గేజ్ రీడింగ్ పంపడం లేదు',
  'Size not known': 'సైజు తెలియదు',
  'Size is an estimate': 'సైజు అంచనా మాత్రమే',
  Low: 'తక్కువ',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'స్టాక్ అంటే నీళ్లు లేని ఫ్యూయల్. IndianOil ట్యాంక్ గేజ్ ప్రతి 30 నిమిషాలకు ఒకసారి చదువుతుంది. మీరు అడిగినప్పుడు మేము ఈ రీడింగ్ తెచ్చాము.',
  'Ask again': 'మళ్ళీ అడగండి',
  'How much stock is there now?': 'ఇప్పుడు స్టాక్ ఎంత ఉంది?',
  'Asked. The new reading will come in your chat.': 'అడిగాము. కొత్త రీడింగ్ మీ చాట్ లో వస్తుంది.',
  'Newest reading possible at {clock}': '{clock} కి తాజా రీడింగ్ సాధ్యం',
  'Tanker {v} has come. Write the density below in your register.':
    'ట్యాంకర్ {v} వచ్చింది. కింద ఉన్న సాంద్రతను మీ రిజిస్టర్ లో రాయండి.',
  'A tanker has come. Write the density below in your register.':
    'ట్యాంకర్ వచ్చింది. కింద ఉన్న సాంద్రతను మీ రిజిస్టర్ లో రాయండి.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ఈ ఇన్వాయిస్ లో సాంద్రత మాకు చదవడం కుదరలేదు. దయచేసి IndianOil ఇన్వాయిస్ చూడండి.',
  'Tanker number is not on the invoice': 'ఇన్వాయిస్ లో ట్యాంకర్ నంబర్ లేదు',
  'Write this in your register': 'దీన్ని మీ రిజిస్టర్ లో రాయండి',
  Density: 'సాంద్రత',
  'Copy all': 'అన్నీ కాపీ చేయండి',
  'Copy density': 'సాంద్రత కాపీ చేయండి',
  'Could not copy. Press and hold the number to copy it.':
    'కాపీ చేయలేకపోయాము. కాపీ చేయడానికి నంబర్ ను నొక్కి పట్టుకోండి.',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ఇన్వాయిస్ నుండి తీసుకున్నది. ఇక్కడ మేము ఏమీ పరిశీలించము.',
  '{n} more lines on the invoice': 'ఇన్వాయిస్ లో మరో {n} లైన్లు',
  '1 more line on the invoice': 'ఇన్వాయిస్ లో మరో 1 లైన్',
  'Tanker number not recorded': 'ట్యాంకర్ నంబర్ నమోదు కాలేదు',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ఈ ట్యాంకర్ ను మేము మీ కోసం IndianOil పోర్టల్ లో అందినట్లుగా గుర్తించాము.',
  'The portal shows {n} short.': 'పోర్టల్ లో {n} కొరత చూపిస్తోంది.',
  'The portal shows this tanker came short.': 'ఈ ట్యాంకర్ తక్కువగా వచ్చిందని పోర్టల్ చూపిస్తోంది.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ఈ ట్యాంకర్ ను అందినట్లు మార్క్ చేశాము. పోర్టల్ లోని షార్టేజ్ లెక్కను మేము చదవలేకపోయాము, కాబట్టి దయచేసి పోర్టల్ ను పరిశీలించండి.',
  Entered: 'నమోదు చేసింది',
  'Condition entered': 'షరతు నమోదు చేసింది',
  'Short {n}': 'తక్కువ {n}',
  'See the portal': 'పోర్టల్ చూడండి',
  "We could not read the portal's shortage figure. Check the portal.":
    'పోర్టల్ లోని షార్టేజ్ లెక్కను మేము చదవలేకపోయాము. పోర్టల్ ను చూడండి.',
  'total short {total}, claim short {claim}': 'మొత్తం తక్కువ {total}, క్లెయిమ్ తక్కువ {claim}',
  'Speak to your IndianOil sales officer': 'మీ IndianOil సేల్స్ ఆఫీసర్ తో మాట్లాడండి',
  "Received: the tanker is marked as received on IndianOil's portal":
    'అందింది: ట్యాంకర్ IndianOil పోర్టల్ లో అందినట్లుగా గుర్తించబడింది',
  'Short: the portal shows litres short': 'తక్కువ: పోర్టల్ లీటర్లు తక్కువగా చూపిస్తోంది',
  "MDG's team entered this for you.": 'దీన్ని MDG టీమ్ మీ కోసం నమోదు చేసింది.',
  'Tanker came short by {n}': 'ట్యాంకర్ {n} తక్కువగా వచ్చింది',
  'Tanker came short': 'ట్యాంకర్ తక్కువగా వచ్చింది',
  'Speak to your IndianOil sales officer.': 'మీ IndianOil సేల్స్ ఆఫీసర్ తో మాట్లాడండి.',
  'Tanker receipt: check the shortage on the portal':
    'ట్యాంకర్ రసీదు: పోర్టల్ లో షార్టేజ్ ను చూడండి',
  'We could not read the shortage figure. We are looking too.':
    'షార్టేజ్ లెక్కను మేము చదవలేకపోయాము. మేము కూడా చూస్తున్నాము.',
  'Tanker {v}: received, no shortage': 'ట్యాంకర్ {v}: అందింది, షార్టేజ్ లేదు',
  'Tanker {v}: {n} short': 'ట్యాంకర్ {v}: {n} తక్కువ',
  'Tanker {v}: check the portal for shortage': 'ట్యాంకర్ {v}: షార్టేజ్ కోసం పోర్టల్ ను చూడండి',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ట్యాంకర్ రసీదు (IndianOil పోర్టల్ లో అంగీకరించబడింది)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'డీలర్ మాట ప్రకారం MDG టీమ్ దీన్ని నమోదు చేసింది. MDG వాహనాన్ని తనిఖీ చేయలేదు, ఏ క్లెయిమ్ ఫైల్ చేయలేదు.',
  Open: 'తెరవండి',
  'All {n} water checks are done.': 'మొత్తం {n} నీటి పరిశీలనలు పూర్తయ్యాయి.',
  'Water was checked in {done} of {total} windows.':
    '{total} విండోలలో {done} లో నీటి తనిఖీ జరిగింది.',
  'So far {done} of {total}. The day is not over.':
    'ఇప్పటివరకు {total} లో {done}. రోజు ఇంకా ముగియలేదు.',
  'The list of checks for this day is empty.': 'ఈ రోజు తనిఖీల జాబితా ఖాళీగా ఉంది.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 విండో నమోదు కాకముందే ముగిసిపోయింది. ఒక విండోను దాని సొంత సమయంలో మాత్రమే నమోదు చేయగలము, కాబట్టి ఇప్పుడు చేయడం కుదరదు. మీరు ఏమీ చేయనవసరం లేదు. ఎందుకో మేము చూస్తున్నాము.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} విండోలు నమోదు కాకముందే ముగిసిపోయాయి. ఒక విండోను దాని సొంత సమయంలో మాత్రమే నమోదు చేయగలము, కాబట్టి ఇప్పుడు చేయడం కుదరదు. మీరు ఏమీ చేయనవసరం లేదు. ఎందుకో మేము చూస్తున్నాము.',
  'This is not final. It can change until the day ends.':
    'ఇది ఇంకా తుది కాదు. రోజు ముగిసే వరకు మారవచ్చు.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} మీ సిబ్బందే నమోదు చేశారు, మిగతావి మా సర్వీస్ నమోదు చేసింది.',
  'Last checked {when}': 'చివరిగా పరిశీలించింది {when}',
  'Pump hours {from} to {to}': 'పెట్రోల్ బంక్ సమయాలు {from} నుండి {to} వరకు',
  'Pump open round the clock': 'పెట్రోల్ బంక్ రోజంతా తెరిచి ఉంటుంది',
  'Pump hours are not on the portal': 'పెట్రోల్ బంక్ సమయాలు పోర్టల్ లో లేవు',
  'Time windows of the day': 'రోజులోని సమయ విండోలు',
  'so far': 'ఇప్పటివరకు',
  'done, {n} missed': 'పూర్తయ్యాయి, {n} మిస్ అయ్యాయి',
  '1 water check was missed': '1 నీటి తనిఖీ మిస్ అయింది',
  '{n} water checks were missed': '{n} నీటి తనిఖీలు మిస్ అయ్యాయి',
  'It cannot be recorded now. You do not need to do anything.':
    'ఇప్పుడు దీన్ని నమోదు చేయడం కుదరదు. మీరు ఏమీ చేయనవసరం లేదు.',
  'Check windows': 'తనిఖీ విండోలు',
  '1 missed': '1 మిస్ అయింది',
  '{n} missed': '{n} మిస్ అయ్యాయి',
  'Daily sales (DSR)': 'రోజువారీ అమ్మకాలు (DSR)',
  'See sales report': 'అమ్మకాల రిపోర్ట్ చూడండి',
  'Stock variation': 'స్టాక్ వ్యత్యాసం',
  'See stock variation': 'స్టాక్ వ్యత్యాసం చూడండి',
  'Tank stock': 'ట్యాంక్ స్టాక్',
  'See tank stock': 'ట్యాంక్ స్టాక్ చూడండి',
  'Next tanker plan': 'తదుపరి ట్యాంకర్ ప్లాన్',
  'See next tanker plan': 'తదుపరి ట్యాంకర్ ప్లాన్ చూడండి',
  'Tanker density': 'ట్యాంకర్ సాంద్రత',
  'See tanker density': 'ట్యాంకర్ సాంద్రత చూడండి',
  'Tanker receipt': 'ట్యాంకర్ రసీదు',
  'See tanker receipt': 'ట్యాంకర్ రసీదు చూడండి',
  'Fuel order': 'ఫ్యూయల్ ఆర్డర్',
  'See fuel order': 'ఫ్యూయల్ ఆర్డర్ చూడండి',
  'Credit & DOD': 'క్రెడిట్ & DOD',
  'See Credit & DOD': 'క్రెడిట్ & DOD చూడండి',
  'Other ledger entries': 'ఇతర లెడ్జర్ ఎంట్రీలు',
  'See other ledger entries': 'ఇతర లెడ్జర్ ఎంట్రీలు చూడండి',
  'Calibration subsidy': 'కాలిబ్రేషన్ సబ్సిడీ',
  'See calibration subsidy': 'కాలిబ్రేషన్ సబ్సిడీ చూడండి',
  'Water checks': 'నీటి తనిఖీలు',
  'See water checks': 'నీటి తనిఖీలు చూడండి',
  'Supply status': 'సప్లై స్థితి',
  'See supply status': 'సప్లై స్థితి చూడండి',
  'See DU OTP': 'DU OTP చూడండి',
  'Declaration filed': 'డిక్లరేషన్ దాఖలు చేశాము',
  'See declaration filed': 'దాఖలు చేసిన డిక్లరేషన్ చూడండి',
  'Mock drill': 'మాక్ డ్రిల్',
  'See mock drill': 'మాక్ డ్రిల్ చూడండి',
  'Electrical audit': 'ఎలక్ట్రికల్ ఆడిట్',
  'See electrical audit': 'ఎలక్ట్రికల్ ఆడిట్ చూడండి',
  'Papers running out': 'గడువు ముగియబోతున్న పత్రాలు',
  'See papers running out': 'గడువు ముగియబోతున్న పత్రాలు చూడండి',
  'News from MDG': 'MDG నుండి వార్తలు',
  'Open news from MDG': 'MDG నుండి వార్తలు తెరవండి',
  'Sales & stock': 'అమ్మకాలు & స్టాక్',
  Tanker: 'ట్యాంకర్',
  Money: 'డబ్బు',
  'Water & supply': 'నీరు & సప్లై',
  'Papers & filings': 'పత్రాలు & ఫైలింగ్స్',
  All: 'అన్నీ',
  Problem: 'సమస్య',
  'We are on it': 'మేము చూస్తున్నాము',
  'All fine': 'అంతా బాగుంది',
  Info: 'సమాచారం',
  Order: 'ఆర్డర్',
  'DU OTP acknowledgement pending': 'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉన్నందున IndianOil మీ సరఫరాను ఆపేసింది. అది సమర్పించే వరకు ఈ ఆపివేత కొనసాగుతుంది.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil పోర్టల్‌లో DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది. చాలా కాలం అలాగే వదిలేస్తే IndianOil మీ సరఫరాను ఆపవచ్చు.',
  PENDING: 'పెండింగ్',
  '1 acknowledgement': '1 అక్నాలెడ్జ్‌మెంట్',
  '{n} acknowledgements': '{n} అక్నాలెడ్జ్‌మెంట్లు',
  Nozzle: 'నాజిల్',
  'OTP date': 'OTP తేదీ',
  'and {n} more — see the app': 'ఇంకా {n} — యాప్ లో చూడండి',
  'What is pending': 'పెండింగ్ లో ఉన్నవి',
  'What MDG needs from you': 'MDG కి మీ నుండి ఏం కావాలి',
  'Why the DU was opened': 'DU ను ఎందుకు తెరిచారు',
  'DU service report': 'DU సర్వీస్ రిపోర్ట్',
  'Any other paper (if any)': 'ఇంకేదైనా పత్రం (ఉంటే)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF లేదా ఫోటో అయినా సరిపోతుంది. కాలిబ్రేషన్ తేదీని MDG నింపుతుంది.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'కింద “నా కోసం చేయండి” నొక్కండి — MDG టీమ్ మీ కోసం దీన్ని IndianOil పోర్టల్ లో సమర్పిస్తుంది.',
  'Read from the IndianOil portal': 'IndianOil పోర్టల్ నుండి చదివింది',
  'Diesel (HSD)': 'డీజిల్ (HSD)',
  'Petrol (MS)': 'పెట్రోల్ (MS)',
  'Next tanker': 'తర్వాతి ట్యాంకర్',
  'Stock at 6 AM, {d}': '{d} ఉదయం 6 గంటలకు స్టాక్',
  'Tanker {n}': 'ట్యాంకర్ {n}',
  'At the low-stock line': 'తక్కువ స్టాక్ గీత వద్ద',
  'Runs out': 'అయిపోతుంది',
  days: 'రోజులు',
  'Loads at depot': 'డిపోలో లోడింగ్',
  Unloads: 'అన్‌లోడింగ్',
  about: 'సుమారు',
  'Order on {d}': '{d} న ఆర్డర్',
  'Unload on {d}': '{d} న అన్‌లోడ్',
  'Orders for the next {n} days': 'వచ్చే {n} రోజులకు ఆర్డర్లు',
  '{n} tanker{n2}': '{n} ట్యాంకర్{n2}',
  'On the way: about {l} {n2}, billed {d}': 'దారిలో ఉంది: సుమారు {l} {n2}, {d} న బిల్లు అయింది',
  'On the way: {l} {n2}, invoiced {d}': 'దారిలో ఉంది: {l} {n2}, {d} న ఇన్వాయిస్ అయింది',
  'Deposit {r} before ordering': 'ఆర్డర్ ఇవ్వడానికి ముందు {r} డిపాజిట్ చేయండి',
  'Credit covers this tanker ({r} available)':
    'ఈ ట్యాంకర్‌కి క్రెడిట్ సరిపోతుంది ({r} అందుబాటులో ఉంది)',
  'Daily sale = average of recent normal days.': 'రోజువారీ అమ్మకం = ఇటీవలి సాధారణ రోజుల సగటు.',
  'Can your outlet lift fuel': 'మీ పెట్రోల్ బంక్ ఫ్యూయల్ తీసుకోగలదా',
  '1 item': '1 అంశం',
  '{n} items': '{n} అంశాలు',
  'Fuel lifting is stopped': 'ఫ్యూయల్ తీసుకోవడం ఆగిపోయింది',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'మీ పెట్రోల్ బంక్ ఇప్పుడు Indian Oil నుండి ఫ్యూయల్ తీసుకోలేదు. కింద ఉన్న పని పూర్తయ్యే వరకు ఈ ఆపివేత కొనసాగుతుంది.',
  '{n1} pending': '{n1} పెండింగ్',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'వీటిలో ఏ ఒక్కటైనా మీ పెట్రోల్ బంక్ ఫ్యూయల్ కొనడాన్ని ఆపగలదు. ఈ రోజు సరఫరా నడుస్తోంది, అది నడుస్తున్నప్పుడే వీటిని క్లియర్ చేయండి.',
  'Nothing pending': 'ఏదీ పెండింగ్ లేదు',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'ప్రస్తుతం మీ సరఫరాను ఏదీ ఆపడం లేదు, మీ పెట్రోల్ బంక్ ఫ్యూయల్ తీసుకోగలదు.',
  'Status unclear': 'స్థితి స్పష్టంగా లేదు',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'పోర్టల్ ఇచ్చిన సమాధానం మాకు చదవడం సాధ్యం కాలేదు. దయచేసి పోర్టల్‌ను మీరే పరిశీలించండి.',
  Unknown: 'తెలియదు',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'ఈ షరతుల్లో ఏ ఒక్కటి తీరకపోయినా Indian Oil మీ పెట్రోల్ బంక్ ఫ్యూయల్ కొనడాన్ని ఆపడానికి సరిపోతుంది.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} షరతు(లు) పోర్టల్ నుండి చదవడం సాధ్యం కాలేదు, దయచేసి వాటిని నేరుగా పరిశీలించండి.',
  'Already clear': 'ఇప్పటికే క్లియర్',
  'Read from the Indian Oil portal': 'Indian Oil పోర్టల్ నుండి చదివింది',
  'Supply status not stated on the portal': 'సరఫరా స్థితి పోర్టల్‌లో చెప్పలేదు',
  'IRAS reading': 'IRAS రీడింగ్',
  Outlet: 'పెట్రోల్ బంక్',
  'Tank {n}': 'ట్యాంక్ {n}',
  "This tank's gauge is not sending readings to IRAS":
    'ఈ ట్యాంక్ గేజ్ IRAS కి రీడింగ్‌లు పంపడం లేదు',
  '{f} total ({n} tanks)': 'మొత్తం {f} ({n} ట్యాంక్‌లు)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ట్యాంక్{n2} రీడింగ్ ఇవ్వలేదు, {n3} లెక్కలోకి తీసుకోలేదు',
  'Read at {t}': '{t} కి చదివింది',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'దయచేసి గమనించండి: IRAS చివరి రీడింగ్ {w} నాటిది. అప్పటి నుండి బంక్ ఆటోమేషన్ నుండి కొత్త రీడింగ్ రాలేదు, కాబట్టి ఇప్పటి స్టాక్ వేరుగా ఉండవచ్చు.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'స్టాక్ = ట్యాంక్‌లో ఉన్న ఫ్యూయల్, దాని కింద ఉన్న నీరు లేకుండా. IRAS ప్రతి 30 నిమిషాలకు ట్యాంక్‌లను చదువుతుంది.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS పోర్టల్ నుండి · మీ అభ్యర్థన మేరకు MDG తీసుకున్నది',
  'Tanker receipt acknowledged': 'ట్యాంకర్ రసీదు అంగీకరించబడింది',
  'On the IndianOil portal, on your behalf': 'IndianOil పోర్టల్‌లో, మీ తరఫున',
  'Vehicle condition entered': 'వాహన స్థితి నమోదు చేశాము',
  Acknowledged: 'అంగీకరించబడింది',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'దయచేసి గమనించండి: పోర్టల్‌లో షార్టేజ్ కనిపిస్తోంది. దాని గురించి మీ IndianOil సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG టీమ్ ఈ అంగీకారాన్ని మీ తరఫున నమోదు చేసింది.',
  'As confirmed by the IndianOil portal': 'IndianOil పోర్టల్ నిర్ధారించినట్లు',
  'See the shortage details on the portal': 'పోర్టల్‌లో షార్టేజ్ వివరాలు చూడండి',
  'Short: {l} L': 'తక్కువ: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: మొత్తం తక్కువ {t} L · క్లెయిమ్ తక్కువ {c} L',
  'Write this density in your register.': 'ఈ సాంద్రతను మీ రిజిస్టర్‌లో రాయండి.',
  'Daily check for water in the tanks': 'ట్యాంక్‌లలో నీటి కోసం రోజువారీ తనిఖీ',
  '{r} of {t} windows recorded': '{t} విండోలలో {r} నమోదయ్యాయి',
  'FOR THE DAY': 'ఈ రోజు కోసం',
  'Nothing missed so far': 'ఇప్పటి వరకు ఏదీ మిస్ కాలేదు',
  'Nothing missed': 'ఏదీ మిస్ కాలేదు',
  'Not stated': 'చెప్పలేదు',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} రికార్డ్ చేయకుండానే ముగిశాయి: {labels}. సమయం ఆ విండో లోపల ఉన్నప్పుడు మాత్రమే విండోను నింపగలము, కాబట్టి వీటిని తిరిగి నింపలేము.',
  'Every window that has closed was recorded.': 'ముగిసిన ప్రతి విండో నమోదైంది.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'ఈ రోజు ఇంకా నడుస్తోంది, {enWindows} ఇంకా ముగియలేదు, కాబట్టి పైన ఉన్న సంఖ్య తుది సంఖ్య కాదు.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'చివరి ప్రయత్నం పూర్తి కాలేదు ({reason}), కాబట్టి కింద ఉన్న గ్రిడ్ చివరి విజయవంతమైన రీడింగ్ నాటిది.',
  STATUS: 'స్థితి',
  Recorded: 'నమోదైంది',
  'Still open': 'ఇంకా తెరిచే ఉంది',
  'None found': 'ఏదీ కనబడలేదు',
  Water: 'నీరు',
  Stock: 'స్టాక్',
  'What to do': 'ఏం చేయాలి',
  'Supply is stopped': 'సరఫరా ఆగిపోయింది',
  'On the portal': 'పోర్టల్ లో',
  'Calibration certificate': 'కాలిబ్రేషన్ సర్టిఫికెట్',
  'A short remark': 'చిన్న వ్యాఖ్య',
  'Tanker number': 'ట్యాంకర్ నంబర్',
  Fuel: 'ఫ్యూయల్',
  'Days left': 'మిగిలిన రోజులు',
  'No order': 'ఆర్డర్ లేదు',
  'Depot closed': 'డిపో మూసివేశారు',
  Empty: 'ఖాళీ',
  'All clear': 'అంతా సరిగ్గా ఉంది',
  'No reading': 'రీడింగ్ లేదు',
  Quantity: 'పరిమాణం',
  'Invoice number': 'ఇన్వాయిస్ నంబర్',
  'No shortage': 'షార్టేజ్ లేదు',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG వాహనాన్ని తనిఖీ చేయలేదు, క్లెయిమ్ కూడా దాఖలు చేయలేదు.',
  'For any change, speak to your IndianOil sales officer.':
    'ఏ మార్పు కోసమైనా మీ IndianOil సేల్స్ ఆఫీసర్ తో మాట్లాడండి.',
  Missed: 'మిస్ అయింది',
  'We need this from you: {w}.': 'ఇది మీ నుండి మాకు కావాలి: {w}.',
  'Reminder — we are still waiting for: {w}.':
    'గుర్తు చేస్తున్నాము — మేము ఇంకా వీటి కోసం ఎదురు చూస్తున్నాము: {w}.',
  'Please send this again: {w}.': 'దయచేసి ఇది మళ్లీ పంపండి: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. దయచేసి కొత్తది పంపండి.',
  'We have received {what}, thank you.': 'మాకు {what} అందింది, ధన్యవాదాలు.',
  'Please send {what} again. {reason}': 'దయచేసి {what} మళ్లీ పంపండి. {reason}',
  'We already have {en}’s page.': '{en} పేజీ మా దగ్గర ఇప్పటికే ఉంది.',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'క్రెడిట్ మరియు DOD{n1}, {asOfDate} నాటి స్థితి.',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'క్రెడిట్ మరియు DOD{n1}, {asOfDate} న IndianOil పోర్టల్‌లో ఉన్నట్లు.',
  'Credit and DOD update{n1}.': 'క్రెడిట్ మరియు DOD అప్‌డేట్{n1}.',
  ', locked': ', లాక్ అయింది',
  locked: 'లాక్ అయింది',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'మీ {cur} పరిమితిలో, {av} వాడారు, {free} అందుబాటులో ఉంది{form}.',
  'This is the position on that past date, not today.':
    'ఇది ఆ గడిచిన తేదీ నాటి పరిస్థితి, ఈ రోజుది కాదు.',
  'The deposit date has passed: {amt} was due on {since}.':
    'డిపాజిట్ తేదీ దాటిపోయింది: {amt} ను {since} నాటికి చెల్లించాలి.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'మీరు ఇప్పటికే డిపాజిట్ చేసి ఉంటే, పోర్టల్‌లో కనిపించడానికి ఒకటి రెండు రోజులు పట్టవచ్చు.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} బాకీ గడువు దాటింది. చివరి తేదీ {since} ({days} క్రితం).',
  'Please deposit immediately.': 'దయచేసి వెంటనే డిపాజిట్ చేయండి.',
  'This covers {n} missed deadlines.': 'ఇందులో {n} మిస్ అయిన గడువులు ఉన్నాయి.',
  'by approx. {d}': 'సుమారు {d} లోపు',
  'by {d}': '{d} లోపు',
  '{amt} is due, {by}.': '{amt} చెల్లించాల్సి ఉంది, {by}.',
  'No dues.': 'బాకీలు లేవు.',
  'Your credit is locked, the review date {on} has passed.':
    'మీ క్రెడిట్ లాక్ అయింది, రివ్యూ తేదీ {on} దాటిపోయింది.',
  'Purchases must now be paid for upfront (cash & carry).':
    'ఇప్పుడు కొనుగోళ్లకు ముందుగానే డబ్బు చెల్లించాలి (క్యాష్ & క్యారీ).',
  'Contact your sales officer to get the account reopened.':
    'ఖాతాను మళ్లీ తెరిపించడానికి మీ సేల్స్ ఆఫీసర్ ను సంప్రదించండి.',
  ' (position on {en})': ' ({en} నాటి స్థితి)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} ను {en} లోపు చెల్లించాల్సి ఉండింది. ఇప్పటికే చెల్లించారా? పోర్టల్‌లో కనిపించడానికి 1–2 రోజులు పట్టవచ్చు.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil పోర్టల్‌లో {amt} బాకీ గడువు దాటినట్లు కనిపిస్తోంది, చివరి తేదీ {en}. దయచేసి ఇప్పుడే డిపాజిట్ చేయండి.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'మీ క్రెడిట్ లాక్ అయింది, రివ్యూ తేదీ {en} దాటిపోయింది. దయచేసి మీ సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil పోర్టల్‌లో {amt} సుమారు {en} లోపు చెల్లించాల్సినట్లు కనిపిస్తోంది. దయచేసి అప్పటిలోపు డిపాజిట్ చేయండి.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil పోర్టల్‌లో {amt} {en} లోపు చెల్లించాల్సినట్లు కనిపిస్తోంది. దయచేసి అప్పటిలోపు డిపాజిట్ చేయండి.',
  'We need a document. Please send: {en}.': 'మాకు ఒక పత్రం కావాలి. దయచేసి పంపండి: {en}.',
  'Still waiting for: {en}.': 'ఇంకా వీటి కోసం ఎదురు చూస్తున్నాము: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} ను మా టీమ్ పరిశీలించింది. ధన్యవాదాలు.',
  'We have received: {en}.': 'మాకు అందినవి: {en}.',
  'Please send {en} again.': 'దయచేసి {en} మళ్లీ పంపండి.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. దయచేసి కొత్తది పంపండి.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'స్టాక్, అమ్మకాల వ్యత్యాసం అనుమతించిన పరిమితిలో ఉంది. ఇంకా మంచి ఫలితం కోసం, వ్యత్యాసాన్ని మైనస్ వైపు ఉంచేలా చూడండి.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'స్టాక్, అమ్మకాల వ్యత్యాసం అనుమతించిన పరిమితి కంటే తక్కువగా ఉంది. స్టాక్ సరిచేయడానికి డిస్పెన్సింగ్ యూనిట్ నుండి ఫ్యూయల్‌ను తిరిగి అండర్‌గ్రౌండ్ ట్యాంక్‌లోకి తీసుకోండి.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'స్టాక్, అమ్మకాల వ్యత్యాసం అనుమతించిన పరిమితి కంటే ఎక్కువగా ఉంది. స్టాక్ సరిచేయడానికి D.S.R. రిజిస్టర్‌లో టెస్టింగ్ నమోదు చేయండి, లేదా తదుపరి ట్యాంకర్ డీకాంటేషన్ ముందు ఎక్కువైన ఫ్యూయల్‌ను వేరే డ్రమ్‌లోకి తీసుకోండి.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'మా DSR {en} నుండి మొదలవుతుంది, కాబట్టి 1వ తేదీ నుండి {en2} వరకు అమ్మకాలు నెల మొత్తంలో లేవు. మీ రిజిస్టర్ నుండి {en3} వరకు ఈ నెల మొత్తం అమ్మకాలను (లీటర్లలో) నింపండి, అప్పుడు రిపోర్ట్ పూర్తి నెలను చూపిస్తుంది.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} వరకు మీ రోజువారీ అమ్మకాలకు {litres} L చాలా ఎక్కువగా కనిపిస్తోంది. దయచేసి మీ రిజిస్టర్ ఒకసారి చూడండి.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} వరకు మీ రోజువారీ అమ్మకాలకు {litres} L చాలా తక్కువగా కనిపిస్తోంది. దయచేసి మీ రిజిస్టర్ ఒకసారి చూడండి.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} DSR సిద్ధంగా ఉంది. స్టాక్ వ్యత్యాసం పరిమితిలో ఉంది.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} DSR సిద్ధంగా ఉంది. స్టాక్ వ్యత్యాసం పరిమితి దాటింది, దయచేసి ఒకసారి చూడండి.',
  'Here are the daily sales for {en}.': '{en} రోజువారీ అమ్మకాలు ఇవిగో.',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది, IndianOil మీ సరఫరాను ఆపేసింది. కింద “నా కోసం చేయండి” నొక్కండి, మిగతాది మేము చూసుకుంటాము.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది. కింద “నా కోసం చేయండి” నొక్కండి, మిగతాది మేము చూసుకుంటాము.',
  'A DU OTP acknowledgement is pending': 'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది, సరఫరా ఆగిపోయింది. దాన్ని మేము మీ కోసం సమర్పించగలము.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil పోర్టల్‌లో DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది. దాన్ని మేము మీ కోసం సమర్పించగలము.',
  'We submitted the DU OTP acknowledgement': 'మేము DU OTP అక్నాలెడ్జ్‌మెంట్ సమర్పించాము',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'మేము మీ DU OTP అక్నాలెడ్జ్‌మెంట్‌ను IndianOil కి సమర్పించాము',
  'The photo is not clear': 'ఫోటో స్పష్టంగా లేదు',
  'It is the wrong page': 'ఇది తప్పు పేజీ',
  "The numbers don't match": 'లెక్కలు సరిపోవడం లేదు',
  'It is not updated for today': 'ఇది ఈ రోజుకు అప్‌డేట్ కాలేదు',
  'Kavach: please send again': 'Kavach: దయచేసి మళ్లీ పంపండి',
  '{n} {n2} left today{lateEn}': 'ఈ రోజు {n} {n2} మిగిలాయి{lateEn}',
  'Kavach: a note from MDG': 'Kavach: MDG నుండి ఒక గమనిక',
  'No order needed today — next order on {shortDate}':
    'ఈ రోజు ఆర్డర్ అవసరం లేదు — తదుపరి ఆర్డర్ {shortDate} న',
  'No order needed in the next {horizonDays} days':
    'రాబోయే {horizonDays} రోజుల్లో ఆర్డర్ అవసరం లేదు',
  'We have sent your bill again. Please check {places}.':
    'మేము మీ బిల్లును మళ్ళీ పంపాము. దయచేసి {places} చూడండి.',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'మీ పెట్రోల్ బంక్ ఇప్పుడు ఫ్యూయల్ తీసుకోలేదు. సరఫరా రిపోర్ట్‌లో ఇంకా పూర్తి కాని పని కనిపిస్తోంది. ఫ్యూయల్ మళ్ళీ తీసుకోవడానికి దయచేసి ఆ పని పూర్తి చేయండి.',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'మీ సరఫరా {n2} లో {n1} ఇంకా స్పష్టంగా లేవు, వాటిలో ఏ ఒక్కటైనా మీ ఫ్యూయల్ ను ఆపివేయవచ్చు. దయచేసి సరఫరా రిపోర్ట్ చూడండి.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'మీ సరఫరా రిపోర్ట్ సిద్ధంగా ఉంది. ప్రస్తుతం మీ సరఫరాను ఏదీ ఆపడం లేదు.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'పోర్టల్ నుండి మాకు స్పష్టమైన సమాధానం రాలేదు. దయచేసి సరఫరా రిపోర్ట్ చూడండి, పోర్టల్ ను మీరు కూడా స్వయంగా పరిశీలించండి.',
  'Tanker paper expired': 'ట్యాంకర్ పత్రం గడువు ముగిసింది',
  'Tanker papers running out': 'ట్యాంకర్ పత్రాల గడువు ముగియబోతోంది',
  '…and {hidden} more.': '…ఇంకా {hidden} ఉన్నాయి.',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'దయచేసి త్వరగా రెన్యూ చేయించండి. కొత్త తేదీ IndianOil Partners లో వచ్చిన తర్వాత, మాకు మరుసటి రోజు కనిపిస్తుంది.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'దయచేసి సమయానికి రెన్యూ చేయించండి. కొత్త తేదీ IndianOil Partners లో వచ్చిన తర్వాత, మాకు మరుసటి రోజు కనిపిస్తుంది.',
  'Your {names} login is not working': 'మీ {names} లాగిన్ పని చేయడం లేదు',
  'Enter your {names} login': 'మీ {names} లాగిన్ ఎంటర్ చేయండి',
  '• Invoice {named}: acknowledged': '• ఇన్వాయిస్ {named}: అక్నాలెడ్జ్ చేశాము',
  'We have the density for tanker {truck}.': 'ట్యాంకర్ {truck} సాంద్రత మా దగ్గర ఉంది.',
  'We have the density for the new tanker.': 'కొత్త ట్యాంకర్ సాంద్రత మా దగ్గర ఉంది.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి, మిగిలినవి మిస్ అయ్యాయి. ఏవో చూడటానికి దయచేసి రిపోర్ట్ తెరవండి.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. ఇప్పటివరకు {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి.',
  'simple English': 'సరళమైన ఇంగ్లీష్',
  'We have our own tanker': 'మాకు సొంత ట్యాంకర్ ఉంది',
  'Hired tanker': 'అద్దె ట్యాంకర్',
  'Our own tanker': 'మా సొంత ట్యాంకర్',
  Yes: 'అవును',
  No: 'కాదు',
  'Yes, one more': 'అవును, ఇంకొకటి',
  'No, that is enough': 'కాదు, అది చాలు',
  'One more': 'ఇంకొకటి',
  'Cancel one, place new': 'ఒకటి రద్దు చేసి కొత్తది ఇవ్వండి',
  'That is enough': 'అది చాలు',
  'Sorry, I did not quite get that. Please pick one below:':
    'క్షమించండి, నాకు సరిగ్గా అర్థం కాలేదు. దయచేసి కింద ఉన్నవాటిలో ఒకటి ఎంచుకోండి:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'దీన్ని ఆర్డర్ ఇవ్వడానికి "అవును" అని బదులివ్వండి. ఆ తర్వాత మొత్తం ఆర్డర్ మరొకసారి చూపిస్తాము.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'దీన్ని ఆర్డర్ ఇవ్వడానికి "అవును" అని బదులివ్వండి, రోజు కూడా చెప్పండి. ఆ తర్వాత మొత్తం ఆర్డర్ మరొకసారి చూపిస్తాము.',
  'Order no.': 'ఆర్డర్ నంబర్',
  'Delivery date': 'డెలివరీ తేదీ',
  'Cancel this order — please check:': 'ఈ ఆర్డర్ రద్దు కాబోతోంది — దయచేసి పరిశీలించండి:',
  'Last time the portal did not cancel it: "{earlier}"':
    'గత సారి పోర్టల్ దీన్ని రద్దు చేయలేదు: "{earlier}"',
  'Once cancelled it cannot be undone.': 'రద్దు చేసిన తర్వాత దాన్ని వెనక్కి తీసుకోవడం సాధ్యం కాదు.',
  'Reply "yes" to cancel it': 'దీన్ని రద్దు చేయడానికి "అవును" అని బదులివ్వండి',
  '{length} orders went on the portal{n2}': '{length} ఆర్డర్లు పోర్టల్ లో పెట్టబడ్డాయి{n2}',
  'Orders already there are subtracted from this: {n1}':
    'ఇప్పటికే ఇచ్చిన ఆర్డర్ల పరిమాణాన్ని దీని నుండి తగ్గించి లెక్కించాం: {n1}',
  'The portal said: "{how}"': 'పోర్టల్ ఇలా చెప్పింది: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ గత సారి డబ్బు సరిపోలేదు — డబ్బు ఉంటేనే ఇది వెళ్తుంది',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'మీరు కొంత సేపటి క్రితం {was} అడిగారు. అది కూడా ఈ ఆర్డర్ లో ఉండాలా? "అవును" అని బదులివ్వండి, లేదా ఏది తీసివేయాలో చెప్పండి.',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'సరే, మేము ఇప్పుడు మీ ఆర్డర్ ను IndianOil పోర్టల్ లో ఇస్తున్నాము. పోర్టల్ ఏం చెబుతుందో ఇక్కడే మీకు చెబుతాము. దీన్ని ఆపాలంటే ఇప్పుడే "stop" అని రాయండి.',
  'Done — the cancel is stopped. The order stays as it was.':
    'సరే, రద్దు చేయడం ఆపేశాము. ఆర్డర్ ఉన్నట్లే ఉంది.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'రద్దు అభ్యర్థన ఇప్పటికే పోర్టల్ కి వెళ్ళిపోయింది, ఇప్పుడు దాన్ని ఆపలేము. పోర్టల్ సమాధానం ఇక్కడికి వస్తుంది.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ఆర్డర్ {sapOrderNo} ఇప్పటికే పోర్టల్ కి వెళ్ళిపోయింది, దాన్ని ఆపలేము. రద్దు చేయడానికి "cancel" అని రాయండి.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ఆర్డర్ ఇప్పుడే పోర్టల్ లో ఇవ్వబడుతోంది, దాన్ని ఆపలేము. దాని సమాధానం వచ్చినప్పుడు రద్దు చేసే ఎంపిక ఇక్కడ కనిపిస్తుంది.',
  'Fine — the order was not placed.': 'సరే, ఆర్డర్ ఇవ్వలేదు.',
  'No order is being placed right now, so there is nothing to stop.':
    'ఇప్పుడు ఏ ఆర్డర్ ఇవ్వడం లేదు, కాబట్టి ఆపడానికి ఏమీ లేదు.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'సరే, మేము ఇప్పుడు IndianOil పోర్టల్‌లో ఆర్డర్‌ను రద్దు చేస్తున్నాము. పోర్టల్ ఏం చెబుతుందో ఇక్కడే మీకు చెబుతాము.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'దాని స్థానంలో కొత్త ఆర్డర్ కోసం ఫ్యూయల్, KL, రోజు రాయండి. ఆర్డర్ {sapOrderNo} రద్దు అయిన తర్వాతే కొత్త ఆర్డర్ పెడతాము.',
  'Which fuel and how many KL — {n1}?': 'ఏ ఫ్యూయల్, ఎన్ని KL, {n1}?',
  'Which fuel — {n1}?': 'ఏ ఫ్యూయల్, {n1}?',
  'How many KL?': 'ఎన్ని KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'ఏ రోజు డెలివరీ కావాలి? దయచేసి వీటిలో ఒకటి ఎంచుకోండి: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} కి ఇప్పుడు పోర్టల్ లో ఆర్డర్ ఇవ్వలేము. ',
  'Do you have your own tanker, or does the load come on a hired one?':
    'మీకు సొంత ట్యాంకర్ ఉందా, లేక లోడ్ అద్దె ట్యాంకర్ లో వస్తుందా?',
  'Should this load come on your own tanker or a hired one?':
    'ఈ లోడ్ మీ సొంత ట్యాంకర్ లో రావాలా లేక అద్దె ట్యాంకర్ లోనా?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'మీ ముందటి ఆర్డర్ పోర్టల్ కి పంపబడింది, దాని సమాధానం ఇంకా పరిశీలనలో ఉంది. అది తేలే వరకు కొత్త ఆర్డర్ తీసుకోలేము — అదే లోడ్ రెండు సార్లు వెళ్ళిపోవచ్చు. అది తేలిన వెంటనే మేము ఇక్కడ చెబుతాము.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ఆర్డర్‌ను రద్దు చేయడానికి "అవును" అని బదులివ్వండి. వద్దంటే "కాదు" అని బదులివ్వండి.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ఆర్డర్ ఇవ్వడానికి "అవును" అని బదులివ్వండి. ఏదైనా మార్చాలంటే ఏమిటో చెప్పండి.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'దీన్ని ఇంకొక లోడ్ గా ఇవ్వడానికి "అవును, ఇంకొకటి" అని బదులివ్వండి. వద్దంటే "కాదు" అని బదులివ్వండి.',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}ఇది దాని మీద ఇంకొక లోడ్ అవుతుంది. దీన్ని ఇవ్వడానికి "అవును, ఇంకొకటి" అని బదులివ్వండి.',
  '{desc} is still open.': '{desc} ఇంకా తెరిచే ఉంది.',
  'Order {no} is already there.': 'ఆర్డర్ {no} ఇప్పటికే ఉంది.',
  'An order for this fuel is already there.': 'ఈ ఫ్యూయల్ ఆర్డర్ ఒకటి ఇప్పటికే ఉంది.',
  'These orders are still open:': 'ఈ ఆర్డర్లు ఇంకా తెరిచే ఉన్నాయి:',
  'Do you still want one more load?': 'మీకు ఇంకా ఇంకొక లోడ్ కావాలా?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'మీకు కొత్త లోడ్ కూడా కావాలా (ఇంకొకటి), లేక ఒకదాని స్థానంలో (పాతది రద్దు చేసి కొత్తది ఇవ్వడం), లేక అది చాలా?',
  'Which order should be cancelled? Reply with its number:':
    'ఏ ఆర్డర్ రద్దు చేయాలి? దాని నంబర్‌తో బదులివ్వండి:',
  'Number {n1}': 'నంబర్ {n1}',
  'to do': 'చేయవలసినవి',
  'outstanding and late': 'బాకీ ఉంది, ఆలస్యం అయింది',
  'MDG asked for it again': 'MDG మళ్లీ అడిగింది',
  'MDG is checking it': 'MDG పరిశీలిస్తోంది',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ఆర్డర్లు యజమానుల చాట్ నుండి మాత్రమే ఇవ్వగలరు. దయచేసి అక్కడ రాయమని ఒక యజమానిని అడగండి.',
  'The manager asked for an order: "{quote}"': 'మేనేజర్ ఆర్డర్ అడిగారు: "{quote}"',
  and: 'మరియు',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'మీ Kavach Shuruaat ప్లాన్ ఇంకా మొదలు కాలేదు. పేమెంట్ పూర్తయిన వెంటనే మొదలవుతుంది, అప్పటి వరకు ఇక్కడ సమాధానాలు ఉండవు. పేమెంట్ వివరాలు మీ WhatsApp కి, SMS కి పంపాము.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' అవి మీకు కనిపించకపోతే, యాప్ లో "పేమెంట్ వివరాలను మళ్ళీ పంపండి" నొక్కండి.',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'మీ Kavach Shuruaat ప్లాన్ ఇప్పుడు మొదలు కాలేదు. పేమెంట్ వివరాలను మీ {where} కి పంపాము. దయచేసి పేమెంట్ పూర్తి చేయండి: పూర్తయిన వెంటనే మీ ప్రశ్నలకు సమాధానాలు ఇక్కడ మొదలవుతాయి.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'మీ Kavach Shuruaat ప్లాన్ ఇప్పుడు మొదలు కాలేదు. క్షమించండి, పేమెంట్ వివరాలను ఇప్పుడు పంపలేకపోయాము.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' కొంత సేపటి తర్వాత, పేమెంట్ వివరాలను మళ్ళీ పంపే బటన్ ను యాప్ లో నొక్కండి.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'పేమెంట్ రాలేదు కాబట్టి మీ Kavach Shuruaat ప్లాన్ తాత్కాలికంగా ఆగింది.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' మీరు మళ్ళీ మొదలుపెట్టాలనుకున్నప్పుడు, ఇక్కడ ఏదైనా రాయండి లేదా యాప్ లో "పేమెంట్ వివరాలను మళ్ళీ తీసుకోండి" నొక్కండి, పేమెంట్ వివరాలు మళ్ళీ మీ WhatsApp కి, SMS కి వస్తాయి.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' మళ్ళీ మొదలుపెట్టడానికి యాప్ లో "పేమెంట్ వివరాలను మళ్ళీ తీసుకోండి" నొక్కండి, పేమెంట్ వివరాలు మీ WhatsApp కి, SMS కి వస్తాయి.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'మీ Kavach Shuruaat ప్లాన్ ముగిసింది, కాబట్టి ప్రస్తుతం ఇక్కడ సమాధానాలు ఉండవు.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' మళ్ళీ మొదలుపెట్టడానికి యాప్ లో "మళ్ళీ మొదలుపెట్టండి" నొక్కండి, పేమెంట్ వివరాలు మీ WhatsApp కి, SMS కి వస్తాయి.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'మీ Kavach Shuruaat ప్లాన్ నడవడం లేదు, కాబట్టి ప్రస్తుతం ఇక్కడ సమాధానాలు ఉండవు.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' దాన్ని మొదలుపెట్టడానికి యాప్ లో "మళ్ళీ మొదలుపెట్టండి" నొక్కండి, పేమెంట్ వివరాలు మీ WhatsApp కి, SMS కి వస్తాయి.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'ఈ రోజు అడగగలిగిన మొత్తం {limit} ప్రశ్నలను మీరు అడిగేశారు. రేపటి నుండి మళ్ళీ అడగవచ్చు.',
  "I can't read photos or files. Please type your question.":
    'నేను ఫోటోలు, ఫైళ్లు చదవలేను. దయచేసి మీ ప్రశ్న రాయండి.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'వాయిస్ మెసేజ్ నాకు అర్థం కాలేదు. దయచేసి ప్రశ్న రాయండి లేదా మళ్లీ రికార్డ్ చేయండి.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'నేను పెట్రోల్ బంక్ ను తెరవడం, నడపడం గురించిన ప్రశ్నలకు సమాధానం ఇస్తాను. దయచేసి మీ ప్రశ్న అడగండి.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'క్షమించండి, ఇప్పుడు సమాధానం సిద్ధం చేయలేకపోయాను. దయచేసి కొంత సేపటి తర్వాత మళ్లీ అడగండి.',
  '1 day ago': '1 రోజు క్రితం',
  '{d} days ago': '{d} రోజుల క్రితం',
  '{p}% used': '{p}% వాడారు',
  '{p}% left': '{p}% మిగిలింది',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{amount} ను {when} న ఆటోపే ద్వారా తీసుకుంటాము. మీరు చేయాల్సింది ఏమీ లేదు.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'మొదటి నెలకు {now} తీసుకున్నాము. {from} నుండి {amount}, ఆ తర్వాత ప్రతి నెలా. మీరు చేయాల్సింది ఏమీ లేదు.',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} ప్రతి నెలా దానంతట అదే తీసుకుంటాము. మీరు చేయాల్సింది ఏమీ లేదు.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'ఇక ఏమీ ఆటోమేటిక్ గా తీసుకోబడదు. Dealer Kavach {till} వరకు పని చేస్తుంది.',
  'Nothing more will be taken automatically.': 'ఇక ఏమీ ఆటోమేటిక్ గా తీసుకోబడదు.',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} ఆటోపే వెళ్ళలేదు. దయచేసి మీ బ్యాంక్ బ్యాలెన్స్ ను పరిశీలించండి. రాబోయే కొన్ని రోజుల్లో మళ్ళీ ప్రయత్నిస్తాము.',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'ఆటోపే ముగిసింది. ఈ నెల పేమెంట్ గురించి మీకు మెసేజ్ పంపాము.',
  'Autopay has ended.': 'ఆటోపే ముగిసింది.',
  'Your first month of {amount} has been refunded.': 'మీ మొదటి నెల {amount} తిరిగి ఇవ్వబడింది.',
  'This is done: {named}.': 'ఇది పూర్తయింది: {named}.',
  '📷 {n} photos': '📷 {n} ఫోటోలు',
  '🎤 {n} voice messages': '🎤 {n} వాయిస్ మెసేజ్‌లు',
  '📎 {n} attachments': '📎 {n} అటాచ్‌మెంట్లు',
  'The reset could not start: {reason}': 'రీసెట్ మొదలుపెట్టలేకపోయాము: {reason}',
  "MDG read today's register page.": 'MDG ఈ రోజు రిజిస్టర్ పేజీని చదివింది.',
  "Not done yet: today's DSR has not come in.": 'ఇంకా పూర్తి కాలేదు: ఈ రోజు DSR రాలేదు.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'దీన్ని ఇప్పుడు మొదలుపెట్టలేకపోయాము, మేము దీన్ని చూస్తాము. దయచేసి కొంతసేపటి తర్వాత మళ్లీ ప్రయత్నించండి, లేదా ఇక్కడ మాకు చెప్పండి.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'కోడ్ గడువు ముగిసిపోయింది. కొత్తది పొందడానికి Send OTP నొక్కండి.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'ఈ మొబైల్ నంబర్ తూనికలు, కొలతల వెబ్‌సైట్‌లో నమోదు కాలేదు. నంబర్ పరిశీలించి మళ్లీ ప్రయత్నించండి.',
  'The website did not accept that code. Please try again.':
    'వెబ్‌సైట్ ఆ కోడ్‌ను అంగీకరించలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
  'The website did not send a code. Please try again in a few minutes.':
    'వెబ్‌సైట్ కోడ్ పంపలేదు. దయచేసి కొన్ని నిమిషాల తర్వాత మళ్లీ ప్రయత్నించండి.',
  'The website has locked this login. We will help you open it.':
    'వెబ్ సైట్ ఈ లాగిన్ ను లాక్ చేసింది. దాన్ని తెరవడానికి మేము సహాయం చేస్తాము.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'ఈసారి పాస్వర్డ్ రీసెట్ కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి, లేదా ఇక్కడ మాకు చెప్పండి.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. లేఖను డౌన్‌లోడ్ చేసి ప్రింట్ తీయండి.\n2. దానిపై సంతకం చేసి మీ స్టాంప్ వేయండి.\n3. సంతకం చేసిన లేఖ ఫోటో లేదా స్కాన్‌ను కింద ఉన్న బటన్‌తో ఇక్కడ పంపండి.\nప్రింటర్ లేదా? ఇక్కడ రిప్లై ఇవ్వండి, మా టీమ్ సహాయం చేస్తుంది.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en} కోసం మీ క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్‌కు మీరు సంతకం చేసిన లేఖ కావాలి. మేము మీ కోసం లేఖను తయారు చేసాము — ఇది ఈ మెసేజ్‌కు జతచేయబడింది.\n{en2}',
  'Please sign the calibration claim letter ({en}) and send it back':
    'దయచేసి క్యాలిబ్రేషన్ క్లెయిమ్ లేఖ ({en}) పై సంతకం చేసి తిరిగి పంపండి',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'క్యాలిబ్రేషన్ క్లెయిమ్ లేఖ ({en}) ను ప్రింట్ తీసి, సంతకం చేసి తిరిగి పంపండి.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'గుర్తుచేస్తున్నాము — క్యాలిబ్రేషన్ క్లెయిమ్ ({en}) కోసం మీరు సంతకం చేసిన లేఖ కోసం మేము ఇంకా ఎదురుచూస్తున్నాము.\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'దయచేసి సంతకం చేసిన క్యాలిబ్రేషన్ క్లెయిమ్ లేఖ ({en}) ను మళ్లీ పంపండి. {reason}\n{en2}',
  'Still waiting for the signed calibration claim letter ({en}).':
    'సంతకం చేసిన క్యాలిబ్రేషన్ క్లెయిమ్ లేఖ ({en}) కోసం ఇంకా ఎదురుచూస్తున్నాము.',
  'Signed letter: {reason}': 'సంతకం చేసిన లేఖ: {reason}',
  'Calibration certificate ({en})': 'క్యాలిబ్రేషన్ సర్టిఫికెట్ ({en})',
  'Calibration fee receipt ({en})': 'కాలిబ్రేషన్ ఫీజు రసీదు ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'తూనికలు, కొలతల కార్యాలయం నుండి క్యాలిబ్రేషన్ సర్టిఫికెట్ (Certificate of Verification)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'మీరు చెల్లించిన కాలిబ్రేషన్ ఫీజు రసీదు (ట్రెజరీ రసీదు)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'గుర్తుచేస్తున్నాము — మీ క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్ ({en}) కోసం {en2} కోసం మేము ఇంకా ఎదురుచూస్తున్నాము.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'మీ క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్ ({en}) కోసం మాకు {en2} కావాలి.',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'మీ వార్షిక కాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్ కోసం, మీ కాలిబ్రేషన్ సర్టిఫికెట్, ఫీజు రసీదు డౌన్లోడ్ చేయడానికి మాకు మీ eMaaptaul (బీహార్ తూనికలు, కొలతల శాఖ) లాగిన్ కావాలి. దాన్ని కింద నింపండి.\nపాస్వర్డ్ మర్చిపోయారా? “పాస్వర్డ్ మర్చిపోయారా” నొక్కండి, మీ రిజిస్టర్డ్ మొబైల్ కి వచ్చే OTP తో మేము దాన్ని రీసెట్ చేస్తాము.',
  'We need your eMaaptaul login': 'మాకు మీ eMaaptaul లాగిన్ కావాలి',
  'We need your eMaaptaul login for the calibration claim':
    'కాలిబ్రేషన్ క్లెయిమ్ కోసం మాకు మీ eMaaptaul లాగిన్ కావాలి',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    '{en} కోసం మీ క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్‌ను IndianOil పోర్టల్‌లో సమర్పించాము: {nozzleCount} నాజిల్స్, {total}.{n4}',
  'We submitted your calibration claim, {total}':
    'మేము మీ క్యాలిబ్రేషన్ క్లెయిమ్‌ను సమర్పించాము, {total}',
  'Opening the weights and measures site…': 'తూనికలు, కొలతల సైట్ తెరుస్తున్నాము…',
  'Checking the OTP…': 'OTP ని పరిశీలిస్తున్నాము…',
  'That OTP did not match. Type the latest OTP again.':
    'ఆ OTP సరిపోలేదు. తాజా OTP ని మళ్ళీ టైప్ చేయండి.',
  'Type the OTP and the letters you see in the picture.':
    'OTP ని, ఫోటోలో కనిపించే అక్షరాలను టైప్ చేయండి.',
  'Several logins use this mobile. Pick the one for your pump.':
    'ఈ మొబైల్ నంబర్ తో చాలా లాగిన్ లు ఉన్నాయి. మీ పెట్రోల్ బంక్ ది ఎంచుకోండి.',
  'Setting the new password…': 'కొత్త పాస్వర్డ్ ను పెడుతున్నాము…',
  'Done. Your login is saved and we will take it from here.':
    'అయింది. మీ లాగిన్ సేవ్ అయింది, ఇక మేము చూసుకుంటాము.',
  'The reset did not work. Please try again in a few minutes.':
    'రీసెట్ పని చేయలేదు. దయచేసి కొన్ని నిమిషాల తర్వాత మళ్లీ ప్రయత్నించండి.',
  'The OTP timed out. Send a new one.': 'OTP గడువు ముగిసింది. కొత్తది పంపండి.',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} కి OTP పంపాము. 2 నిమిషాల లోపు ఇక్కడ టైప్ చేయండి.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'మీ రిజిస్టర్డ్ మొబైల్ కి OTP పంపాము. 2 నిమిషాల లోపు ఇక్కడ టైప్ చేయండి.',
  'The safety declaration is filed': 'భద్రత డిక్లరేషన్ దాఖలు అయింది',
  "Today's safety declaration is filed": 'ఈ రోజు భద్రత డిక్లరేషన్ దాఖలు అయింది',
  "This week's washroom declaration is filed": 'ఈ వారం వాష్‌రూమ్ డిక్లరేషన్ దాఖలు అయింది',
  'The washroom declaration is filed': 'వాష్‌రూమ్ డిక్లరేషన్ దాఖలు అయింది',
  'Filed every day': 'ప్రతి రోజు ఫైల్ చేస్తాము',
  'Filed every {everyDays} days': 'ప్రతి {everyDays} రోజులకు ఫైల్ చేస్తాము',
  'Next: tomorrow': 'తర్వాత: రేపు',
  Outside: 'బయట',
  Inside: 'లోపల',
  "Filed by MDG's team on IndianOil's portal for you":
    'మీ కోసం MDG టీమ్ IndianOil పోర్టల్‌లో ఫైల్ చేసింది',
  'Photo not available': 'ఫోటో అందుబాటులో లేదు',
  'We filed the safety declaration.': 'మేము భద్రత డిక్లరేషన్ దాఖలు చేసాము.',
  "We filed today's safety declaration.": 'మేము ఈ రోజు భద్రత డిక్లరేషన్ దాఖలు చేసాము.',
  "We filed this week's washroom declaration.": 'మేము ఈ వారం వాష్‌రూమ్ డిక్లరేషన్ దాఖలు చేసాము.',
  'We filed the washroom declaration.': 'మేము వాష్‌రూమ్ డిక్లరేషన్ దాఖలు చేసాము.',
  "The washroom declaration is already on IndianOil's portal.":
    'వాష్‌రూమ్ డిక్లరేషన్ ఇప్పటికే IndianOil పోర్టల్ లో ఉంది.',
  'We filed your washroom declaration': 'మేము మీ వాష్‌రూమ్ డిక్లరేషన్ దాఖలు చేసాము',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'వాష్‌రూమ్ ఫోటోలు 2 కోసం మేము ఇంకా ఎదురుచూస్తున్నాము, ఒకటి బయట నుండి, ఒకటి లోపల నుండి. వాటిని కింద పంపండి, మిగతాది మేము ఫైల్ చేస్తాము.',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'పరిశుభ్రత డిక్లరేషన్ కోసం IndianOil కి ఈ వారం మీ వాష్‌రూమ్ ఫోటోలు 2 కావాలి, ఒకటి బయట నుండి, ఒకటి లోపల నుండి. వాటిని కింద పంపండి, మిగిలినది మేము దాఖలు చేస్తాము.',
  'Please send the 2 washroom photos': 'దయచేసి వాష్‌రూమ్ ఫోటోలు 2 పంపండి',
  'We need 2 washroom photos': 'మాకు వాష్‌రూమ్ ఫోటోలు 2 కావాలి',
  'We are still waiting for the 2 washroom photos':
    'వాష్‌రూమ్ ఫోటోలు 2 కోసం మేము ఇంకా ఎదురుచూస్తున్నాము',
  'Send 2 washroom photos and we will file the rest':
    'వాష్‌రూమ్ ఫోటోలు 2 పంపండి, మిగతాది మేము ఫైల్ చేస్తాము',
  'That photo was not uploaded for this outlet. Send it again.':
    'ఆ ఫోటో ఈ పెట్రోల్ బంక్ కోసం అప్‌లోడ్ కాలేదు. దాన్ని మళ్లీ పంపండి.',
  'The photo did not arrive. Send it again.': 'ఫోటో రాలేదు. దాన్ని మళ్లీ పంపండి.',
  'That file is not a picture. Send a photo of the washroom.':
    'ఆ ఫైల్ చిత్రం కాదు. వాష్‌రూమ్ ఫోటో పంపండి.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ఆ ఫైల్ JPEG చిత్రం కాదు, IndianOil పేజీ JPEG మాత్రమే తీసుకుంటుంది. కెమెరాతో వాష్‌రూమ్ ఫోటో తీసి పంపండి.',
  'We are not waiting for washroom photos from this outlet right now.':
    'ఈ పెట్రోల్ బంక్ నుండి వాష్‌రూమ్ ఫోటోల కోసం మేము ఇప్పుడు ఎదురుచూడడం లేదు.',
  'The photos have already been sent. We are filing the declaration.':
    'ఫోటోలు ఇప్పటికే పంపారు. మేము డిక్లరేషన్ దాఖలు చేస్తున్నాము.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'మేము చివరి డిక్లరేషన్ దాఖలు చేయలేకపోయాము, దాన్ని చూస్తున్నాము. ఇప్పటికి మీరు ఏమీ చేయాల్సిన అవసరం లేదు.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'ముందుగా రెండు ఫోటోలు పంపండి, ఒకటి వాష్‌రూమ్ బయట నుండి, ఒకటి లోపల నుండి.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'దయచేసి ఫోటోలు ఈ రోజు మీ సొంత వాష్‌రూమ్‌వే తీసినవని నిర్ధారించి, ఆ తర్వాత పంపండి.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'ఫోటోలలో ఒకటి ఇంతకు ముందు రోజుది. దయచేసి రెండు ఫోటోలను ఈ రోజు మళ్లీ తీయండి, లేదా “అవే ఫోటోలు వాడండి” నొక్కండి.',
  'There are no photos from last time to use. Please send new photos.':
    'వాడడానికి గత సారి ఫోటోలు లేవు. దయచేసి కొత్త ఫోటోలు పంపండి.',
  'The photos from last time are gone. Please send new photos.':
    'గత సారి ఫోటోలు పోయాయి. దయచేసి కొత్త ఫోటోలు పంపండి.',
  'The declarations service is not switched on for this outlet.':
    'ఈ పెట్రోల్ బంక్ కి డిక్లరేషన్ల సర్వీస్ ఆన్ చేయలేదు.',
  'That just changed. Try again.': 'అది ఇప్పుడే మారింది. మళ్లీ ప్రయత్నించండి.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'దీన్ని IndianOil పోర్టల్‌లో ఫైల్ చేయలేకపోయాము. మేము దీన్ని చూస్తున్నాము.',
  'We have sent the document you asked for in your chat.':
    'మీరు అడిగిన పత్రాన్ని మీ చాట్‌లో పంపాము.',
  'PRODUCT : {en}': 'ప్రొడక్ట్ : {en}',
  '{rate} of tank stock ({l} L)': 'ట్యాంక్ స్టాక్‌లో {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)': 'అమ్మకాలపై ఆవిరి, హ్యాండ్లింగ్ {rate} ({l} L)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'మార్గదర్శకం {ref} — ట్యాంక్ స్టాక్‌లో {rate}, దానితో పాటు అమ్మకాలపై ఆవిరి/హ్యాండ్లింగ్ అనుమతి',
  'MDG GUIDELINE {ref}': 'MDG మార్గదర్శకం {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU నుండి భూగర్భ ట్యాంక్‌లోకి ≈ {off} L నింపండి',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'తదుపరి డికాంట్ కంటే ముందు ≈ {off} L లెక్క చూపండి (టెస్టింగ్ చూపండి / తీసిన దానికి)',
  'Total receipt from {d}': '{d} నుండి మొత్తం రిసీట్',
  'Total test from {d}': '{d} నుండి మొత్తం టెస్ట్',
  '+ sales before {d}': '+ {d} కి ముందు అమ్మకాలు',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ఈ నెల మొత్తం {d} నుండి లెక్కిస్తుంది; దానికి ముందు అమ్మకాలు అందులో లేవు. మీ సొంత లెక్కను చాట్‌లో పంపండి, అప్పుడు పూర్తి మొత్తం కనిపిస్తుంది.',
  Kavach: 'కవచ్',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil పోర్టల్‌లో ఇప్పుడు ఓపెన్ ఎలక్ట్రికల్ ఆడిట్ పాయింట్ ఏదీ కనిపించడం లేదు, కాబట్టి సమర్పించడానికి ఏమీ లేదు.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS పోర్టల్ మీ లాగిన్ ను అంగీకరించలేదు, అందువల్ల ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ చేయలేకపోయాము. పోర్టల్ లో ఏమీ సమర్పించలేదు. మేము దాన్ని చూస్తున్నాము, ఇక్కడే మీకు తెలియజేస్తాము.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ ఇప్పుడు చేయడం కుదరలేదు. పోర్టల్‌లో ఏదీ సమర్పించలేదు. మేము దాన్ని చూస్తున్నాము, ఇక్కడే మీకు తెలియజేస్తాము.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ మధ్యలో ఆగిపోయింది: కొన్ని పాయింట్లు సేవ్ అయ్యాయి, కానీ సమర్పణ నిర్ధారణ కాలేదు. మేము పోర్టల్‌ను పరిశీలించి ఇక్కడే మీకు చెబుతాము.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ పని ఇప్పుడే జరుగుతోంది. దయచేసి కొంత సేపటి తర్వాత మళ్లీ అడగండి.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ ఈ రోజు ఇప్పటికే చాలాసార్లు నడిచింది. మేము దాన్ని చూస్తున్నాము, ఇక్కడే జవాబు ఇస్తాము.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్ సమర్పించాము. IndianOil పోర్టల్‌లో {what} యొక్క {n} పాయింట్(లు) "అవును" (పాటించినవి)గా, తీసుకున్న చర్యగా "పూర్తయింది" తో గుర్తించి, సేవ్ చేసి, సమర్పించాము.',
  'audit no.': 'ఆడిట్ నం.',
  'The portal still shows some points as open. We will check and tell you here.':
    'పోర్టల్‌లో ఇంకా కొన్ని పాయింట్లు ఓపెన్‌గా కనిపిస్తున్నాయి. మేము పరిశీలించి ఇక్కడే మీకు చెబుతాము.',
  Page: 'పేజీ',
  'New fuel order': 'కొత్త ఫ్యూయల్ ఆర్డర్',
  'How much?': 'ఎంత?',
  'For which day?': 'ఏ రోజుకి?',
  'Does the pump own a tanker?': 'పెట్రోల్ బంక్‌కి సొంత ట్యాంకర్ ఉందా?',
  'Which tanker?': 'ఏ ట్యాంకర్?',
  'An order for this day is already there': 'ఆ రోజుకి ఆర్డర్ ఇప్పటికే ఉంది',
  'Place order': 'ఆర్డర్ ఇవ్వండి',
  'Not now': 'ఇప్పుడు కాదు',
  'Start a new order': 'కొత్త ఆర్డర్ మొదలుపెట్టండి',
  'Talk to MDG': 'MDG తో మాట్లాడండి',
  'I want to talk to the MDG team about the fuel order.':
    'ఫ్యూయల్ ఆర్డర్ గురించి నేను MDG టీమ్‌తో మాట్లాడాలనుకుంటున్నాను.',
  'Stop it': 'ఆపండి',
  'Placing the order on the portal…': 'పోర్టల్‌లో ఆర్డర్ ఇస్తున్నాము…',
  'It takes two or three minutes. The answer comes in this card.':
    'దీనికి రెండు మూడు నిమిషాలు పడుతుంది. జవాబు ఈ కార్డ్‌లోనే వస్తుంది.',
  'We will tell you here as soon as a tanker is assigned.':
    'ట్యాంకర్ కేటాయించగానే మేము ఇక్కడే మీకు చెబుతాము.',
  'This order was not placed.': 'ఈ ఆర్డర్ ఇవ్వలేదు.',
  'This order did not go through. The new one is below.':
    'ఈ ఆర్డర్ వెళ్ళలేదు. కొత్తది క్రింద ఉంది.',
  'This order was left unfinished.': 'ఈ ఆర్డర్ అసంపూర్తిగా ఆగిపోయింది.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'ఈ ఫ్యూయల్ కి ఆర్డర్ ఇప్పుడే ఇస్తున్నాము. దాని సమాధానం వచ్చిన తర్వాత కొత్తది ఇవ్వండి.',
  'Order number {no}': 'ఆర్డర్ నంబర్ {no}',
  'Your tanker: {ch} KL': 'మీ ట్యాంకర్: {ch} KL',
  '₹{v} lakh': '₹{v} లక్షలు',
  'This order was not found.': 'ఈ ఆర్డర్ కనిపించలేదు.',
  'The portal did not take the order — the account is {en} short.':
    'పోర్టల్ ఆర్డర్ తీసుకోలేదు — ఖాతాలో {en} లోటు ఉంది.',
  'Deposit the money, then try again.': 'డబ్బు డిపాజిట్ చేసి, మళ్లీ ప్రయత్నించండి.',
  'The portal did not take the order — the account is short of money.':
    'పోర్టల్ ఆర్డర్ ను తీసుకోలేదు — ఖాతాలో డబ్బు తక్కువగా ఉంది.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'పోర్టల్ ఆర్డర్ తీసుకోలేదు — డిపో ట్యాంకర్ {kl} KL కంటే పెద్దది.',
  'Increase the total and try again.': 'మొత్తం పెంచి మళ్ళీ ప్రయత్నించండి.',
  'The portal did not take the order. Nothing was ordered.':
    'పోర్టల్ ఆర్డర్ తీసుకోలేదు. ఏదీ ఆర్డర్ కాలేదు.',
  'Our team is looking into it.': 'మా టీమ్ దీన్ని చూస్తోంది.',
  'The portal said: "{said}"': 'పోర్టల్ ఇలా చెప్పింది: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ఆర్డర్ వెళ్ళిందో లేదో మేము చెప్పలేకపోయాము — మా టీమ్ పోర్టల్ ని పరిశీలిస్తోంది.',
  'The portal did not open in time, so the order was not placed.':
    'పోర్టల్ సమయానికి తెరుచుకోలేదు, అందుకే ఆర్డర్ ఇవ్వలేదు.',
  'Only an owner can place an order.': 'ఆర్డర్ ఇవ్వడం యజమాని మాత్రమే చేయగలరు.',
  'This order can no longer be changed.': 'ఈ ఆర్డర్ ను ఇక మార్చలేరు.',
  'That day can no longer be ordered. Pick another day.':
    'ఆ రోజుకి ఇక ఆర్డర్ ఇవ్వలేరు. వేరే రోజు ఎంచుకోండి.',
  'The portal does not offer this fuel for this pump.':
    'ఈ బంక్ కి ఈ ఫ్యూయల్ ను పోర్టల్ ఇవ్వడం లేదు.',
  'One order cannot carry more than 100 KL.': 'ఒక ఆర్డర్ లో 100 KL కంటే ఎక్కువ ఉండకూడదు.',
  'That amount cannot be ordered: 1 to 100 KL.': 'ఆ మొత్తానికి ఆర్డర్ ఇవ్వలేము: 1 నుండి 100 KL.',
  'That answer was not understood.': 'ఆ సమాధానం అర్థం కాలేదు.',
  'It can no longer be stopped.': 'దీన్ని ఇక ఆపలేరు.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ఆర్డర్ పోర్టల్ కి వెళ్ళింది; దీన్ని ఇక ఆపలేరు.',
  'That button was not understood.': 'ఆ బటన్ అర్థం కాలేదు.',
  'This order has already moved on.': 'ఈ ఆర్డర్ ఇప్పటికే ముందుకు వెళ్ళింది.',
  'The order has changed. Please check the card again.':
    'ఆర్డర్ మారింది. దయచేసి కార్డ్ ను మళ్ళీ చూడండి.',
  'First tell us: is this one more load?': 'ముందు మాకు చెప్పండి: ఇది ఇంకో లోడ్ ఆ?',
  'The order is not complete or has changed. Please check the card.':
    'ఆర్డర్ పూర్తి కాలేదు లేదా మారింది. దయచేసి కార్డ్ ను చూడండి.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'ఈ ఫ్యూయల్ కి ఆర్డర్ ఇప్పుడు ఇస్తున్నాము. దాని సమాధానం వచ్చిన తర్వాత దీన్ని ఇవ్వండి.',
  'The last order’s answer is still coming. We will tell you here.':
    'చివరి ఆర్డర్ సమాధానం ఇంకా వస్తోంది. మేము మీకు ఇక్కడే చెబుతాము.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS లాగిన్ పని చేయడం లేదు, అందువల్ల ఆర్డర్ ఇవ్వలేము. "SDMS login" అని రాయండి.',
  'A new order for this day has appeared. Please check the card again.':
    'ఆ రోజుకి కొత్త ఆర్డర్ కనిపించింది. దయచేసి కార్డ్ ను మళ్ళీ చూడండి.',
  'Placing orders through us is off right now. Please talk to our team.':
    'మా ద్వారా ఆర్డర్లు ఇవ్వడం ప్రస్తుతం ఆపివేసి ఉంది. దయచేసి మా టీమ్ తో మాట్లాడండి.',
  'This order is too old. Start a new one.': 'ఈ ఆర్డర్ చాలా పాతది. కొత్తది మొదలుపెట్టండి.',
  'The order could not be placed just now. Please talk to our team.':
    'ఆర్డర్ ఇప్పుడు ఇవ్వలేకపోయాము. దయచేసి మా టీమ్ తో మాట్లాడండి.',
  'This order is still open.': 'ఈ ఆర్డర్ ఇంకా తెరిచే ఉంది.',
  'This order’s chat was not found.': 'ఈ ఆర్డర్ చాట్ కనిపించలేదు.',
  'New fuel order — choose in the card below and tap "Place order".':
    'కొత్త ఫ్యూయల్ ఆర్డర్ — క్రింది కార్డ్ లో ఎంచుకుని "Place order" నొక్కండి.',
  'The same order is ready again — check it once and tap "Place order".':
    'అదే ఆర్డర్ మళ్ళీ సిద్ధంగా ఉంది — ఒకసారి చూసి "Place order" నొక్కండి.',
  'The card could not be made just now. Please try again shortly.':
    'కార్డ్ ను ఇప్పుడు తయారు చేయలేకపోయాము. దయచేసి కాసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.',
  'Fuel order — please check:': 'ఫ్యూయల్ ఆర్డర్ — దయచేసి పరిశీలించండి:',
  'Fuel order — pump {code} — please check:': 'ఫ్యూయల్ ఆర్డర్ — బంక్ {code} — దయచేసి పరిశీలించండి:',
  'your own tanker': 'మీ సొంత ట్యాంకర్',
  'a hired tanker (IndianOil assigns one)': 'అద్దె ట్యాంకర్ (IndianOil ఒకటి కేటాయిస్తుంది)',
  'Split load: yes': 'లోడ్ విభజన: అవును',
  Total: 'మొత్తం',
  'Reply "yes" to place it': 'ఆర్డర్ ఇవ్వడానికి "అవును" అని జవాబు ఇవ్వండి',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ఈ ఆర్డర్ పైన ఉన్నదానికి అదనంగా ఇంకో లోడ్. దీన్ని ఇవ్వడానికి "అవును, ఇంకొకటి" అని జవాబు ఇవ్వండి',
  today: 'ఈ రోజు',
  tomorrow: 'రేపు',
  'day after tomorrow': 'ఎల్లుండి',
  'It is placed only after the old order {no} is cancelled':
    'పాత ఆర్డర్ {no} రద్దు అయిన తర్వాత మాత్రమే ఇది ఇస్తాము',
  'Another order for that day': 'ఆ రోజుకి ఇంకో ఆర్డర్',
  'An order for a day nearby': 'దగ్గరి రోజుకి ఒక ఆర్డర్',
  'Being cancelled': 'రద్దు అవుతోంది',
  'being placed now': 'ఇప్పుడు ఇస్తున్నాము',
  'order {no}': 'ఆర్డర్ {no}',
  'your order': 'మీ ఆర్డర్',
  "The portal's order list was last read at {at}; it is read again before placing":
    'పోర్టల్ ఆర్డర్ జాబితా చివరిగా {at} కి చదివాము; ఆర్డర్ ఇచ్చే ముందు మళ్ళీ చదువుతాము',
  "The portal's order list has not been read yet; it is read before placing":
    'పోర్టల్ ఆర్డర్ జాబితాను ఇంకా చదవలేదు; ఆర్డర్ ఇచ్చే ముందు చదువుతాము',
  'Understood from a voice note — please check the figures':
    'వాయిస్ నోట్ నుండి అర్థం చేసుకున్నాము — దయచేసి లెక్కలు పరిశీలించండి',
  'Please check the {en} once more': 'దయచేసి {en} ను ఇంకోసారి పరిశీలించండి',
  date: 'తేదీ',
  fuel: 'ఫ్యూయల్',
  quantity: 'పరిమాణం',
  tanker: 'ట్యాంకర్',
  'split load': 'లోడ్ విభజన',
  pump: 'బంక్',
  order: 'ఆర్డర్',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL అంటే అన్ని ట్యాంకులు కలిపి పట్టే పరిమాణం ({k2} KL) కంటే ఎక్కువ',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: ఆ రోజు సుమారు {k} KL కి చోటు ఉంటుంది ({asOf} లోడ్ ప్లాన్ ప్రకారం); ఆర్డర్ {k2} KL',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL గత 2 నెలల్లో అతి పెద్ద ఆర్డర్ ({k2} KL) కంటే చాలా ఎక్కువ',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'మొత్తం {k} KL మీ మామూలు ట్యాంకర్ ({k2} KL) కంటే తక్కువ — ప్లాంట్ తిరస్కరించవచ్చు',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} నాడు డిపో మూసి ఉంది — లోడ్ తర్వాతి తెరిచే రోజున బయలుదేరవచ్చు',
  'The portal has been failing since {at} — placing it may take longer':
    'పోర్టల్ {at} నుండి పని చేయడం లేదు — ఆర్డర్ ఇవ్వడానికి ఎక్కువ సమయం పట్టవచ్చు',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} కి IndianOil సరఫరా నిలిపివేసినట్లు చూపింది{said} — ఇంకా అలాగే ఉంటే ఆర్డర్ తిరస్కరించబడుతుంది',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'చివరి ఆర్డర్ డబ్బు తక్కువగా ఉండటంతో తిరస్కరించారు, ఆ తర్వాత క్రెడిట్ రిపోర్ట్ రాలేదు — ఖాతాలో డబ్బు ఉంటేనే ఈ ఆర్డర్ వెళ్తుంది',
  'The portal said: "{text}"': 'పోర్టల్ ఇలా చెప్పింది: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ట్యాంకర్ కేటాయించబడింది — {no} (ఇప్పుడే పోర్టల్ లో కనిపించింది).',
  'Tanker assigned — {no}.': 'ట్యాంకర్ కేటాయించబడింది — {no}.',
  'Tanker number: *{tt}*': 'ట్యాంకర్ నంబర్: *{tt}*',
  'Tanker assigned: {tt}': 'ట్యాంకర్ కేటాయించబడింది: {tt}',
  'Tanker was assigned': 'ట్యాంకర్ కేటాయించారు',
  Delivery: 'డెలివరీ',
  'It was tanker {oldTt} before.': 'ముందు ఇది ట్యాంకర్ {oldTt} గా ఉండేది.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'ఈ ఆర్డర్ ఇప్పటికే IndianOil పోర్టల్‌లో ఉంది ({no}), అందుకే మళ్ళీ ఇవ్వలేదు.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'మీ ఫ్యూయల్ ఆర్డర్ IndianOil పోర్టల్‌లో చేరింది — అది ఆర్డర్ జాబితాలో ఉంది ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'మీ ఫ్యూయల్ ఆర్డర్ IndianOil పోర్టల్‌లో ఇవ్వబడింది{n1}.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'మీరు దాన్ని ఆపమని అడిగారు, కానీ అది అప్పటికే ఇవ్వబడింది. రద్దు చేయడానికి "cancel" అని రాయండి — మీరు "అవును" అన్న తర్వాతే అది రద్దవుతుంది.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil పోర్టల్ మీ ఫ్యూయల్ ఆర్డర్‌ను అంగీకరించలేదు. ఏదీ ఆర్డర్ కాలేదు.',
  'Short by: {rupees}': 'తక్కువ ఉన్నది: {rupees}',
  'available limit {v}': 'అందుబాటులో ఉన్న లిమిట్ {v}',
  'due {v}{n2}': 'బాకీ {v}{n2}',
  'overdue {v}': 'గడువు దాటిన బాకీ {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'మీ ఖాతా Cash & Carry లో ఉంది — క్రెడిట్ లేదు; ఆర్డర్ కు ముందే డబ్బు జమ చేయాలి.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'మీ క్రెడిట్ లిమిట్ రివ్యూ తేదీ దాటిపోయింది — IndianOil లిమిట్ ను హోల్డ్ లో పెట్టవచ్చు; దయచేసి సేల్స్ ఆఫీసర్ తో మాట్లాడండి.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'ఆ మొత్తాన్ని డిపాజిట్ చేసి, తర్వాత మళ్లీ ఆర్డర్ అడగండి — అది మీకు చదివి వినిపిస్తాము, మీ "అవును" తర్వాత ఇస్తాము.',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'ప్లాంట్‌లోని అతి చిన్న ట్యాంకర్ ఈ ఆర్డర్ కంటే పెద్దది — మొత్తం {total} KL చాలా తక్కువ.{n2} మళ్ళీ ఆర్డర్ ఇవ్వండి.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'మా టీమ్ దీన్ని చూస్తోంది; అవసరమైతే సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'మీ ఫ్యూయల్ ఆర్డర్ పోర్టల్‌కు పంపబడింది, కానీ పోర్టల్ ఇచ్చిన సమాధానం చదవడం కుదరలేదు. మేము పోర్టల్ ఆర్డర్ జాబితాను పరిశీలిస్తున్నాము, ఇక్కడే మీకు చెబుతాము.',
  'Until then, please do not place the same order on the portal yourself.':
    'అప్పటి వరకు, దయచేసి అదే ఆర్డర్ ను మీరే పోర్టల్ లో ఇవ్వకండి.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'మీరు "అవును" అన్న తర్వాత 30 నిమిషాల్లో దాన్ని పోర్టల్‌లో ఇవ్వడం కుదరలేదు',
  'placing orders is switched off just now': 'ఆర్డర్లు ఇవ్వడం ఇప్పుడు ఆపివేయబడి ఉంది',
  "the portal's form did not match your order, so Submit was not pressed":
    'పోర్టల్ ఫారం మీ ఆర్డర్‌తో సరిపోలేదు, అందుకే Submit నొక్కలేదు',
  'the portal does not offer that fuel for your outlet':
    'మీ బంక్ కోసం పోర్టల్ ఆ ఫ్యూయల్‌ను ఇవ్వడం లేదు',
  'the portal did not accept the delivery date': 'పోర్టల్ డెలివరీ తేదీని అంగీకరించలేదు',
  'the portal did not accept the quantity': 'పోర్టల్ పరిమాణాన్ని అంగీకరించలేదు',
  "the portal's order screen did not look the way it should":
    'పోర్టల్ ఆర్డర్ స్క్రీన్ ఉండాల్సిన విధంగా కనిపించలేదు',
  'the portal was too slow': 'పోర్టల్ మరీ నెమ్మదిగా ఉండింది',
  'the last check before pressing Submit did not allow it':
    'Submit నొక్కే ముందు చేసిన చివరి పరిశీలన దీన్ని అనుమతించలేదు',
  "IndianOil refused the pump's SDMS password":
    'పెట్రోల్ బంక్ SDMS పాస్వర్డ్ ను IndianOil తిరస్కరించింది',
  "we do not have the pump's SDMS login": 'పెట్రోల్ బంక్ SDMS లాగిన్ మా దగ్గర లేదు',
  'fuel ordering is paused for this pump on our side':
    'ఈ పెట్రోల్ బంక్ కోసం ఫ్యూయల్ ఆర్డర్ ఇవ్వడం మా వైపు నుండి ఆపి ఉంచాము',
  'placing orders through us is not switched on for this pump yet':
    'మా ద్వారా ఆర్డర్లు ఇవ్వడం ఈ పెట్రోల్ బంక్ కోసం ఇంకా ఆన్ చేయలేదు',
  'ordering through us is not set up for this pump':
    'మా ద్వారా ఆర్డర్ ఇవ్వడం ఈ పెట్రోల్ బంక్ కోసం సెట్ చేయలేదు',
  'we have paused placing orders for now': 'ఆర్డర్లు ఇవ్వడం ప్రస్తుతానికి ఆపి ఉంచాము',
  'the portal did not open in the 30 minutes after your "yes"':
    'మీరు "అవును" అన్న తర్వాత 30 నిమిషాల్లో పోర్టల్ తెరుచుకోలేదు',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'మీరు "అవును" అన్న తర్వాత 30 నిమిషాల్లో పోర్టల్ captcha దాటడం కుదరలేదు',
  'the portal had this login on hold for a while': 'పోర్టల్ ఈ లాగిన్ ను కొంతసేపు నిలిపి ఉంచింది',
  'someone was working on the portal with the same login':
    'ఎవరో అదే లాగిన్ తో పోర్టల్ లో పని చేస్తున్నారు',
  'the delivery date passed before it could be placed':
    'ఆర్డర్ ఇవ్వకముందే డెలివరీ తేదీ దాటిపోయింది',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'పోర్టల్ ఆర్డర్ జాబితా ఆ తేదీ వరకు రాలేదు, అందుకే ఇది డూప్లికేట్ అయ్యే అవకాశం లేదని చెప్పలేకపోయాము',
  'after your "yes", another order of the same kind appeared on the portal':
    'మీరు "అవును" అన్న తర్వాత, అదే రకమైన మరో ఆర్డర్ పోర్టల్‌లో కనిపించింది',
  'the old order was not cancelled, so the new one was not placed':
    'పాత ఆర్డర్ రద్దు కాలేదు, అందుకే కొత్తది ఇవ్వలేదు',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'పాత ఆర్డర్ రద్దయిందని నిర్ధారించలేకపోయాము, అందుకే కొత్తది ఇవ్వలేదు',
  'you asked to stop it': 'మీరు దాన్ని ఆపమని అడిగారు',
  'our team checked the portal: this order was not placed':
    'మా టీమ్ పోర్టల్‌ను పరిశీలించింది: ఈ ఆర్డర్ ఇవ్వబడలేదు',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'మీ ముందటి ఆర్డర్ పోర్టల్‌కు పంపబడింది, దాని సమాధానం ఇంకా పరిశీలనలో ఉంది; అదే ఆర్డర్ రెండుసార్లు ఇవ్వకుండా ఉండటానికి, దీన్ని పంపలేదు. మా టీమ్ పరిశీలించి ఇక్కడే మీకు చెబుతుంది',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'చాట్ లోని SDMS పాస్వర్డ్ బాక్స్ లో కొత్త పాస్వర్డ్ ను పెట్టండి ("SDMS password" అని రాయండి), తర్వాత మళ్లీ ఆర్డర్ అడగండి. ఈలోగా మీరే పోర్టల్ లో ఆర్డర్ ఇవ్వవచ్చు.',
  'You can place it on the portal yourself, or tell us here.':
    'మీరే దాన్ని పోర్టల్‌లో ఇవ్వవచ్చు, లేదా ఇక్కడ మాకు చెప్పండి.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'అత్యవసరమైతే, మీరే పోర్టల్‌లో ఇవ్వండి; లేకపోతే కొంత సేపటి తర్వాత మళ్ళీ అడగండి.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'ఇంకో లోడ్ కావాలంటే, మళ్ళీ అడగండి — ఇప్పటికే ఉన్న ఆర్డర్ ముందుగా చూపిస్తాము.',
  'Ask again if you still need it.': 'ఇది ఇంకా అవసరమైతే మళ్ళీ అడగండి.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'మీ ఫ్యూయల్ ఆర్డర్ ఇవ్వబడలేదు{n1}. ఏదీ ఆర్డర్ కాలేదు.',
  'Already on the portal: {n1}': 'ఇప్పటికే పోర్టల్‌లో ఉంది: {n1}',
  '{No} is cancelled on the portal.': '{No} పోర్టల్‌లో రద్దయింది.',
  'The portal did not cancel {no}.': 'పోర్టల్ {no} ను రద్దు చేయలేదు.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} కోసం రద్దు నొక్కడం జరిగింది, కానీ పోర్టల్ ఇచ్చిన సమాధానం చదవడం కుదరలేదు. మేము ఆర్డర్ జాబితాను పరిశీలించి మీకు చెబుతాము.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} రద్దు కాలేదు — 30 నిమిషాల్లో పోర్టల్‌ను చేరుకోలేకపోయాము.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} ఇప్పుడు IndianOil ఆర్డర్ జాబితాలో లేదు, కాబట్టి రద్దు చేయడానికి ఏమీ మిగలలేదు. మేము ఏమీ మార్చలేదు.',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} రద్దు కాలేదు — {en}. ఏమీ మారలేదు.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} రద్దు కాలేదు — దాన్ని రద్దు చేసే అవకాశాన్ని పోర్టల్ ఇవ్వలేదు, లేదా మేము ఎంచుకోగల కారణం ఇవ్వలేదు. ఏమీ మారలేదు.',
  'If needed, you can cancel it on the portal yourself.':
    'అవసరమైతే, మీరే పోర్టల్‌లో దాన్ని రద్దు చేయవచ్చు.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'దానిపై ఇప్పటికే ట్యాంకర్ ఉంది, రద్దు చేస్తే ట్యాంకర్ ఆగుతుందని ఖచ్చితంగా చెప్పలేము',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'దయచేసి వెంటనే డిపో లేదా సేల్స్ ఆఫీసర్‌తో మాట్లాడండి; మా టీమ్ కూడా చూస్తోంది.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'పోర్టల్ రద్దు కారణాల జాబితాలో మేము మీ తరఫున ఎంచుకోగల కారణం ఏదీ లేదు',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'మేము దీన్ని చూసి ఇక్కడే మీకు చెబుతాము. అవసరమైతే, మీరు కూడా పోర్టల్‌లో దాన్ని రద్దు చేయవచ్చు.',
  "this order is no longer on the portal's list — it may already be gone":
    'ఈ ఆర్డర్ ఇప్పుడు పోర్టల్ జాబితాలో లేదు — అది ఇప్పటికే పోయి ఉండవచ్చు',
  "We'll check the portal and tell you here.": 'మేము పోర్టల్‌ను పరిశీలించి ఇక్కడే మీకు చెబుతాము.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'చాట్ లో "SDMS password" అని రాసి కొత్త పాస్వర్డ్ ను పెట్టండి. ఈలోగా మీరే పోర్టల్ లో దాన్ని రద్దు చేయవచ్చు.',
  'This order': 'ఈ ఆర్డర్',
  ' — as checked at {seen}': ' — {seen} నాటికి పరిశీలించినట్లు',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} పోర్టల్‌లో ఇవ్వబడలేదు{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} పోర్టల్ కు పంపాము కానీ దాని సమాధానం చదవలేకపోయాము ({what}) — ఆర్డర్ జాబితాను పరిశీలిస్తున్నాము; దయచేసి ఈలోగా దాన్ని మళ్లీ ఇవ్వకండి',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} ఇప్పుడు పోర్టల్‌లో ఇవ్వబడుతోంది ({what}) — సమాధానం కొన్ని నిమిషాల్లో ఇక్కడికి వస్తుంది',
  'shipment {ship}': 'షిప్‌మెంట్ {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} కి ఇన్వాయిస్ అయింది (ఇన్వాయిస్ {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} పోర్టల్‌లో మూసివేయబడింది{status} — మేము దాన్ని రద్దు చేయలేదు ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'పోర్టల్ ఈ ఆర్డర్‌ను అంగీకరించలేదు ({what}){n2}',
  'If needed, speak to the sales officer.': 'అవసరమైతే, సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — డెలివరీ ఈ రోజే, కానీ మధ్యాహ్నం 3 గంటల పరిశీలన నాటికి ట్యాంకర్ కేటాయించలేదు.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'అవసరమైతే, డిపో లేదా సేల్స్ ఆఫీసర్‌తో మాట్లాడండి. ట్యాంకర్ కేటాయించగానే ఇక్కడే మీకు చెబుతాము.',
  'Status on the portal: "{status}"': 'పోర్టల్‌లో స్థితి: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'ఇక మీకు అవసరం లేకపోతే, "cancel" అని రాయండి — మీరు "అవును" అన్న తర్వాతే అది రద్దవుతుంది. ఇంకా అవసరమైతే, సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} పోర్టల్‌లో మూసివేయబడింది — మేము దాన్ని రద్దు చేయలేదు.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'మీకు ఇంకా ఫ్యూయల్ కావాలంటే, కొత్త ఆర్డర్ అడగండి, లేదా సేల్స్ ఆఫీసర్‌తో మాట్లాడండి.',
  'Tanker number now: {tt}{n2}': 'ఇప్పుడు ట్యాంకర్ నంబర్: {tt}{n2}',
  'Shipment: {ship}': 'షిప్‌మెంట్: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} లోని ట్యాంకర్ గురించి మరిన్ని వివరాలు వచ్చాయి.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'గమనిక: పోర్టల్‌లో ఒకే రోజు, ఒకే ఫ్యూయల్ కోసం రెండు ఓపెన్ ఆర్డర్లు ఉన్నాయి — {orderLabel} మరియు ఆర్డర్ {other}.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'మీకు రెండూ కావాలంటే, ఏమీ చేయనవసరం లేదు. ఒకటి పొరపాటు అయితే, మాకు చెప్పండి — మేము ఎప్పుడూ మా అంతట ఏదీ రద్దు చేయము.',
  "the portal's captcha is not getting through": 'పోర్టల్ captcha దాటడం లేదు',
  'the portal has put the login on hold for a while': 'పోర్టల్ ఈ లాగిన్ ను కొంతసేపు నిలిపి ఉంచింది',
  'someone is working on the portal with the same login':
    'ఎవరో అదే లాగిన్ తో పోర్టల్ లో పని చేస్తున్నారు',
  'the portal is not opening just now': 'పోర్టల్ ఇప్పుడే తెరుచుకోవడం లేదు',
  'Your fuel order is not placed yet — {en}.': 'మీ ఫ్యూయల్ ఆర్డర్ ఇంకా ఇవ్వలేదు — {en}.',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'పెట్రోల్ బంక్ SDMS పాస్వర్డ్ పని చేయడం లేదు, అందువల్ల పోర్టల్ లో మీ ఓపెన్ ఆర్డర్లను మేము చూడలేము — ప్రస్తుతానికి ట్యాంకర్ల గురించి మీకు ఎలాంటి సమాచారం రాదు.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'చాట్ లో "SDMS password" అని రాసి కొత్త పాస్వర్డ్ ను పెట్టండి; పరిశీలనలు మళ్లీ వాటంతట అవే మొదలవుతాయి.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ఈ లోపు మీరే పోర్టల్ ను చూడవచ్చు, లేదా ఇక్కడ మాకు చెప్పండి.',
  'The portal did not open just now{n1}.': 'పోర్టల్ ఇప్పుడే తెరుచుకోలేదు{n1}.',
  'Checked the portal just now ({istClock}):': 'ఇప్పుడే పోర్టల్ ను పరిశీలించాము ({istClock}):',
  'There is no open order.': 'తెరిచి ఉన్న ఆర్డర్ ఏదీ లేదు.',
  'Next check: {nextWords}': 'తదుపరి పరిశీలన: {nextWords}',
  Opening: 'ఓపెనింగ్',
  'DSR book — figures of {label}': 'DSR బుక్ — {label} గణాంకాలు',
  Time: 'సమయం',
  'Floor clean': 'నేల శుభ్రం',
  'Soap / tissue': 'సబ్బు / టిష్యూ',
  'Cleaned by': 'శుభ్రం చేసినవారు',
  Signature: 'సంతకం',
  'Toilet inspection sheet — {shortDate}': 'టాయిలెట్ తనిఖీ షీట్ — {shortDate}',
  Cleaned: 'శుభ్రం చేశారు',
  Sign: 'సంతకం చేయండి',
  'Bathroom cleaning sheet — display on the door': 'వాష్‌రూమ్ శుభ్రత షీట్ — తలుపు మీద ఉంచండి',
  'Outlet phone': 'పెట్రోల్ బంక్ ఫోన్',
  'Waiting for the DSR of {label}.': '{label} DSR కోసం ఎదురుచూస్తున్నాము.',
  'The DSR of {label} is being made again.': '{label} DSR ను మళ్లీ తయారు చేస్తున్నాము.',
  'The DSR of {label} is being checked.': '{label} DSR ను పరిశీలిస్తున్నాము.',
  'The DSR of {label} has no figures yet.': '{label} DSR లో ఇంకా గణాంకాలు లేవు.',
  'Variation is outside the limit for {names} on {label}.':
    '{label} నాడు {names} కి తేడా పరిమితికి మించి ఉంది.',
  'All products within the limit on {label}.': '{label} లో అన్ని ఉత్పత్తులు పరిమితి లోపలే ఉన్నాయి.',
  'Register page of {label} received.': '{label} రిజిస్టర్ పేజీ అందింది.',
  'Waiting for the register page photo of {label}.':
    '{label} రిజిస్టర్ పేజీ ఫోటో కోసం ఎదురుచూస్తున్నాము.',
  'DTO trade licence': 'DTO ట్రేడ్ లైసెన్స్',
  'Weights & measures certificate': 'తూనికలు, కొలతల సర్టిఫికెట్',
  'PESO licence': 'PESO లైసెన్స్',
  'Your {en} expiry date is not filled in yet.': 'మీ {en} గడువు తేదీ ఇంకా నింపలేదు.',
  'Your {en} expiry date could not be read.': 'మీ {en} గడువు తేదీ చదవడం కుదరలేదు.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'మీ {en} గడువు {expiresOn} న ముగిసింది. రెన్యూ చేయండి.',
  'No mock drill has been filed yet.': 'ఇంకా ఏ మాక్ డ్రిల్ నమోదు చేయలేదు.',
  'The last mock drill is too old. A new one is due.':
    'చివరి మాక్ డ్రిల్ మరీ పాతది. కొత్తది చేయాల్సి ఉంది.',
  'Mock drill filed on {istDateKey}.': 'మాక్ డ్రిల్ {istDateKey} న నమోదు చేశారు.',
  'The safety declaration of {label} is not filed yet.':
    '{label} భద్రతా డిక్లరేషన్ ఇంకా ఫైల్ చేయలేదు.',
  'Safety declaration of {label} filed.': '{label} భద్రతా డిక్లరేషన్ ఫైల్ అయింది.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} భద్రతా డిక్లరేషన్ వెళ్ళలేదు. MDG దీన్ని చూస్తోంది.',
  'MDG is checking this.': 'MDG దీన్ని పరిశీలిస్తోంది.',
  'Entries other than fuel and payments': 'ఫ్యూయల్, పేమెంట్లు కాకుండా ఇతర ఎంట్రీలు',
  'Nothing unusual': 'అసాధారణంగా ఏమీ లేదు',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ఫ్యూయల్, మీ డిపాజిట్లు, మీ కార్డ్ అమ్మకాలు తప్ప మరేదీ కనిపించలేదు {p}.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'మామూలు వాటికి బయట ఏమీ లేదు — ఫ్యూయల్, మీ డిపాజిట్లు, మీ కార్డ్ అమ్మకాలు మాత్రమే ఉన్నాయి.',
  'Entries other than fuel and your deposits': 'ఫ్యూయల్, మీ డిపాజిట్లు కాకుండా ఇతర ఎంట్రీలు',
  '{n} of {m} · full list in the app': '{m} లో {n} · పూర్తి జాబితా యాప్ లో ఉంది',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    'మొత్తం {all} లో ఇటీవలి {shown} చూపుతున్నాము — కింది మొత్తాలు అన్ని {all2} ను కలిపి ఉన్నాయి',
  charged: 'చార్జ్ చేసినవి',
  'paid to you': 'మీకు చెల్లించినవి',
  'Charged, of these {n}': 'వీటిలో చార్జ్ చేసినవి {n}',
  'Paid to you, of these {n}': 'వీటిలో మీకు చెల్లించినవి {n}',
  'This is not your DOD deposit amount': 'ఇది మీ DOD డిపాజిట్ మొత్తం కాదు',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'మీ ఖాతాలో {n2}ఫ్యూయల్, డిపాజిట్లు, కార్డ్ అమ్మకాలు కాకుండా {n1}. దయచేసి రిపోర్ట్ చూడండి.',
  'This code works for {MINUTES} minutes.': 'ఈ కోడ్ {MINUTES} నిమిషాలు పని చేస్తుంది.',
  'Do not share this code with anyone.': 'ఈ కోడ్ ను ఎవరికీ చెప్పకండి.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'మీరు కోడ్ అడగకపోతే, ఈ ఈమెయిల్ ను పట్టించుకోకండి. మీ పాస్వర్డ్ అలాగే ఉంటుంది.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'సరే, కొత్తది నమోదు చేయలేదు. ఇప్పుడు {n1}: {en}.',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ఆ ఫిర్యాదు ఇప్పటికే మళ్లీ నమోదు అవుతోంది. పైన సారాంశాన్ని చూసి అక్కడ అవును అని చెప్పండి.',
  'That question is closed now. Please look at the box above.':
    'ఆ ప్రశ్న ఇప్పుడు ముగిసింది. దయచేసి పైన ఉన్న బాక్స్ చూడండి.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'మీ అవును చాలా ఆలస్యంగా వచ్చింది, అందుకే ఏదీ నమోదు చేయలేదు. మీకు ఇంకా కావాలంటే మళ్ళీ చెప్పండి.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 నిమిషాల్లో సమాధానం రాలేదు, అందుకే ఏదీ నమోదు చేయలేదు. మీకు ఇంకా కావాలంటే మళ్ళీ చెప్పండి.',
  'XP petrol': 'XP పెట్రోల్',
  'Dispenser {label}': 'డిస్పెన్సర్ {label}',
  'Tank {no}': 'ట్యాంక్ {no}',
  'Card machine {s}': 'కార్డ్ మెషిన్ {s}',
  'Dispenser {en}': 'డిస్పెన్సర్ {en}',
  Dispenser: 'డిస్పెన్సర్',
  Complaint: 'ఫిర్యాదు',
  'Goes to': 'ఎవరికి వెళ్తుంది',
  'Which machine': 'ఏ మెషిన్',
  'E-mail to the card machine company': 'కార్డ్ మెషిన్ కంపెనీకి ఇ-మెయిల్',
  'We sent it on {en}': 'మేము దీన్ని {en} న పంపాము',
  'Sent by you on {en}': 'మీరు {en} న పంపారు',
  'Nozzles not working': 'నాజిల్స్ పని చేయడం లేదు',
  'Product dip': 'ప్రొడక్ట్ డిప్',
  'Sales stopped': 'అమ్మకాలు ఆగిపోయాయి',
  Fuels: 'ఫ్యూయల్స్',
  'Dispensers closed': 'డిస్పెన్సర్లు మూసివేశారు',
  'Nozzles closed': 'నాజిల్స్ మూసివేశారు',
  'You said': 'మీరు చెప్పింది',
  'If there is a leak or fire risk right now, stop sales first.':
    'ఇప్పుడు లీకేజీ లేదా అగ్ని ప్రమాదం ఉంటే, ముందు అమ్మకాలు ఆపండి.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'ఇది సరైనదేనా? నేను దీన్ని నమోదు చేయమంటారా? "అవును" అని రాయండి లేదా బటన్ నొక్కండి.',
  'Complaint ready: {en}': 'ఫిర్యాదు సిద్ధంగా ఉంది: {en}',
  'Complaint filed again{n1}.': 'ఫిర్యాదు మళ్ళీ నమోదు చేశాము{n1}.',
  'Complaint filed{n1}.': 'ఫిర్యాదు నమోదు చేశాము{n1}.',
  'I will tell you as soon as an engineer is on it.':
    'ఒక ఇంజనీర్ దీని మీద ఉన్నారని తెలియగానే మీకు చెబుతాను.',
  'Complaint filed{n1}': 'ఫిర్యాదు నమోదు చేశాము{n1}',
  'This complaint is already filed{n1}{n2}.': 'ఈ ఫిర్యాదు ఇప్పటికే నమోదు అయింది{n1}{n2}.',
  'Now: {en}. I am following that one.': 'ఇప్పుడు: {en}. నేను ఆ ఫిర్యాదును గమనిస్తున్నాను.',
  'This complaint is already filed': 'ఈ ఫిర్యాదు ఇప్పటికే నమోదు అయింది',
  'The complaint could not be filed{n1}': 'ఫిర్యాదు నమోదు చేయడం కుదరలేదు{n1}',
  'The complaint could not be filed': 'ఫిర్యాదు నమోదు చేయడం కుదరలేదు',
  'Engineer {name}{n2} is on it.': 'ఇంజనీర్ {name}{n2} దీనిపై పని చేస్తున్నారు.',
  'An engineer is on it.': 'ఒక ఇంజనీర్ దీనిపై పని చేస్తున్నారు.',
  'He is expected within {etaHours} hours.': 'ఆయన {etaHours} గంటల లోపు వస్తారని అంచనా.',
  'An engineer is on it': 'ఒక ఇంజనీర్ దీనిపై పని చేస్తున్నారు',
  'The engineer says "{en}" is fixed.': '"{en}" సరి చేశామని ఇంజనీర్ చెబుతున్నారు.',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'ఇప్పుడు పని చేస్తోందా? ఇంకా పని చేయకపోతే "కాదు, ఇంకా పని చేయడం లేదు" నొక్కండి, నేను దీన్ని మళ్ళీ తెరుస్తాను.',
  'Is it working now?': 'ఇప్పుడు పని చేస్తోందా?',
  'A reminder: is "{en}" working now?': 'గుర్తు చేస్తున్నాము: "{en}" ఇప్పుడు పని చేస్తోందా?',
  'If there is no answer IndianOil may close it by itself.':
    'సమాధానం రాకపోతే IndianOil దీన్ని తానే మూసివేయవచ్చు.',
  'Complaint{n1} has not moved': 'ఫిర్యాదు{n1} ముందుకు కదల్లేదు',
  'Complaint closed ({en})': 'ఫిర్యాదు మూసివేశారు ({en})',
  'Complaint closed': 'ఫిర్యాదు మూసివేశారు',
  'The complaint has been re-opened.': 'ఫిర్యాదు మళ్ళీ తెరిచాము.',
  'The engineer will come again.': 'ఇంజనీర్ మళ్ళీ వస్తారు.',
  'Complaint re-opened': 'ఫిర్యాదు మళ్ళీ తెరిచాము',
  'The vendor sent the complaint back{n1}': 'వెండర్ ఫిర్యాదును వెనక్కి పంపారు{n1}',
  'Complaint sent back': 'ఫిర్యాదును వెనక్కి పంపారు',
  'IndianOil will do this work itself.': 'ఈ పనిని IndianOil తానే చేస్తుంది.',
  'I will keep you posted.': 'మీకు తెలియజేస్తూ ఉంటాను.',
  "IndianOil's system closed this complaint.": 'IndianOil సిస్టమ్ ఈ ఫిర్యాదును మూసివేసింది.',
  'Tell me if the problem is still there.': 'సమస్య ఇంకా ఉంటే నాకు చెప్పండి.',
  'Complaint closed by the system': 'సిస్టమ్ ఫిర్యాదును మూసివేసింది',
  'Done, we are taking it up now.': 'సరే, ఇప్పుడు దీన్ని చేపడుతున్నాము.',
  'We already know about this one.': 'ఇది మాకు ఇప్పటికే తెలుసు.',
  'That did not go through just now. Please try again in a little while.':
    'అది ఇప్పుడు పూర్తి కాలేదు. దయచేసి కాసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'నేను కార్డ్ మెషిన్ కంపెనీకి గుర్తు చేస్తూ ఇ-మెయిల్ పంపాను. మీరు కాపీలో ఉన్నారు.',
  "I do not have the card machine company's address right now.":
    'కార్డ్ మెషిన్ కంపెనీ చిరునామా ఇప్పుడు నా దగ్గర లేదు.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'ఈ ఈమెయిల్ ను ఇప్పుడు నేను పంపలేను. మీరే పంపవచ్చు.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'మీరు కార్డ్ మెషిన్ కంపెనీకి గుర్తు చేసినట్లు నమోదు చేశాను. నేను దీన్ని గమనిస్తూనే ఉంటాను.',
  'Card machine': 'కార్డ్ మెషిన్',
  Automation: 'ఆటోమేషన్',
  'Other facility': 'ఇతర సౌకర్యం',
  'Card (swipe) machine, paper roll, card money':
    'కార్డ్ (స్వైప్) మెషిన్, పేపర్ రోల్, కార్డ్ డబ్బు',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ఆటోమేషన్, BOS కంప్యూటర్, ట్యాంక్ ప్రోబ్ (ATG), UPS, రూటర్',
  'Dispenser meter, nozzle, motor, display, hose':
    'డిస్పెన్సర్ మీటర్, నాజిల్, మోటార్, డిస్ప్లే, హోస్',
  'Tank, pipeline, high mast, hoarding, lights': 'ట్యాంక్, పైప్‌లైన్, హై మాస్ట్, హోర్డింగ్, లైట్లు',
  'Card machine vendor': 'కార్డ్ మెషిన్ వెండర్',
  'Automation vendor': 'ఆటోమేషన్ వెండర్',
  'Dispenser company engineer': 'డిస్పెన్సర్ కంపెనీ ఇంజనీర్',
  'Card machine fault': 'కార్డ్ మెషిన్ లోపం',
  'Paper roll': 'పేపర్ రోల్',
  'Money, changes or help': 'డబ్బు, మార్పులు లేదా సహాయం',
  'Fleet card (XTRAPOWER)': 'ఫ్లీట్ కార్డ్ (XTRAPOWER)',
  'Card machine not working': 'కార్డ్ మెషిన్ పని చేయడం లేదు',
  'Card machine charger problem': 'కార్డ్ మెషిన్ ఛార్జర్ సమస్య',
  'Card machine screen problem': 'కార్డ్ మెషిన్ స్క్రీన్ సమస్య',
  'Card machine buttons not working': 'కార్డ్ మెషిన్ బటన్లు పని చేయడం లేదు',
  'Card machine broken': 'కార్డ్ మెషిన్ పాడైంది',
  'Card machine not getting network': 'కార్డ్ మెషిన్‌కు నెట్‌వర్క్ రావడం లేదు',
  'Cards not being accepted': 'కార్డులు అంగీకరించడం లేదు',
  'Card machine slip not printing': 'కార్డ్ మెషిన్ స్లిప్ ప్రింట్ కావడం లేదు',
  'Card machine software problem': 'కార్డ్ మెషిన్ సాఫ్ట్‌వేర్ సమస్య',
  'Card machine locked': 'కార్డ్ మెషిన్ లాక్ అయింది',
  'Paper roll stuck or print faint': 'పేపర్ రోల్ ఇరుక్కుపోయింది లేదా ప్రింట్ మసకగా ఉంది',
  'Card machine charger or accessories lost': 'కార్డ్ మెషిన్ ఛార్జర్ లేదా ఉపకరణాలు పోయాయి',
  'Card machine broken or stolen': 'కార్డ్ మెషిన్ పగిలింది లేదా దొంగిలించబడింది',
  'Paper rolls needed': 'పేపర్ రోల్స్ కావాలి',
  'Card settlement problem': 'కార్డ్ సెటిల్‌మెంట్ సమస్య',
  'Card money received does not match': 'అందిన కార్డ్ డబ్బు సరిపోలడం లేదు',
  'A card sale is missing from the settlement': 'సెటిల్‌మెంట్‌లో ఒక కార్డ్ అమ్మకం లేదు',
  'Card money not received by the next day': 'కార్డ్ డబ్బు మరుసటి రోజుకు అందలేదు',
  'Change the bank account for card settlement': 'కార్డ్ సెటిల్‌మెంట్ కోసం బ్యాంక్ ఖాతాను మార్చండి',
  'Change the registered mobile number': 'రిజిస్టర్ చేసిన మొబైల్ నంబర్ మార్చండి',
  'Change the registered email': 'రిజిస్టర్ చేసిన ఈమెయిల్ మార్చండి',
  'Change of ownership': 'యజమాని మార్పు',
  'Training on the card machine': 'కార్డ్ మెషిన్ పై శిక్షణ',
  'Help with the card machine': 'కార్డ్ మెషిన్ విషయంలో సహాయం',
  'XTRAPOWER card activation problem': 'XTRAPOWER కార్డ్ యాక్టివేషన్ సమస్య',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER బ్యాచ్ సెటిల్‌మెంట్ సమస్య',
  'XTRAPOWER transaction problem': 'XTRAPOWER ట్రాన్సాక్షన్ సమస్య',
  'Other XTRAPOWER problem': 'ఇతర XTRAPOWER సమస్య',
  'Dispenser stuck in auto mode': 'డిస్పెన్సర్ ఆటో మోడ్‌లో ఇరుక్కుపోయింది',
  'FCC (automation main unit) not working': 'FCC (ఆటోమేషన్ ప్రధాన యూనిట్) పని చేయడం లేదు',
  'UPS battery backup problem': 'UPS బ్యాటరీ బ్యాకప్ సమస్య',
  'Both UPS down': 'రెండు UPS లు పని చేయడం లేదు',
  'UPS keeps restarting': 'UPS మళ్ళీ మళ్ళీ రీస్టార్ట్ అవుతోంది',
  'Price not updating on any dispenser': 'ఏ డిస్పెన్సర్ లోనూ ధర అప్డేట్ కావడం లేదు',
  'Price on all dispensers differs from automation':
    'అన్ని డిస్పెన్సర్లలో ధర ఆటోమేషన్ తో సరిపోవడం లేదు',
  'Dispenser not giving fuel in auto mode': 'ఆటో మోడ్‌లో డిస్పెన్సర్ ఫ్యూయల్ ఇవ్వడం లేదు',
  'Totaliser reading differs from automation': 'టోటలైజర్ రీడింగ్ ఆటోమేషన్ తో సరిపోలడం లేదు',
  'Price not updating on a dispenser': 'ఒక డిస్పెన్సర్ లో ధర అప్డేట్ కావడం లేదు',
  'Dispenser price differs from automation': 'డిస్పెన్సర్ ధర ఆటోమేషన్ తో సరిపోవడం లేదు',
  'Probe not working on any tank': 'ఏ ట్యాంక్ లోనూ ప్రోబ్ పని చేయడం లేదు',
  'Wrong readings on all tanks': 'అన్ని ట్యాంక్ లలో రీడింగ్ లు తప్పుగా ఉన్నాయి',
  'Wrong tank reading': 'ట్యాంక్ రీడింగ్ తప్పుగా ఉంది',
  'Tank probe not working': 'ట్యాంక్ ప్రోబ్ పని చేయడం లేదు',
  'ATG works but readings do not reach the BOS computer':
    'ATG పని చేస్తోంది కానీ రీడింగ్లు BOS కంప్యూటర్ కి చేరడం లేదు',
  'ATG console screen is blank': 'ATG కన్సోల్ స్క్రీన్ ఖాళీగా ఉంది',
  'ATG console not working': 'ATG కన్సోల్ పని చేయడం లేదు',
  'Automation software not opening': 'ఆటోమేషన్ సాఫ్ట్‌వేర్ తెరుచుకోవడం లేదు',
  'BOS computer not working': 'BOS కంప్యూటర్ పని చేయడం లేదు',
  'FCC communication failure alarm in BOS': 'BOS లో FCC కమ్యూనికేషన్ ఫెయిల్యూర్ అలారం',
  'FCC keeps rebooting': 'FCC మళ్ళీ మళ్ళీ రీబూట్ అవుతోంది',
  'Monitor not working': 'మానిటర్ పని చేయడం లేదు',
  'Cannot mark testing in automation': 'ఆటోమేషన్ లో టెస్టింగ్ ను మార్క్ చేయలేకపోతున్నాము',
  'Internet dongle not working': 'ఇంటర్నెట్ డాంగిల్ పని చేయడం లేదు',
  'Router not working': 'రౌటర్ పని చేయడం లేదు',
  'Totaliser readings on all dispensers differ from automation':
    'అన్ని డిస్పెన్సర్ల టోటలైజర్ రీడింగ్ లు ఆటోమేషన్ తో సరిపోలడం లేదు',
  'Dispenser RFID tag reader with display not connecting':
    'డిస్ప్లే ఉన్న డిస్పెన్సర్ RFID ట్యాగ్ రీడర్ కనెక్ట్ కావడం లేదు',
  'Tanker delivery recorded wrongly': 'ట్యాంకర్ డెలివరీ తప్పుగా నమోదైంది',
  'Invoice not available for the TT receipt entry': 'TT రసీదు ఎంట్రీకి ఇన్వాయిస్ అందుబాటులో లేదు',
  'Hand-held tag reader not working': 'హ్యాండ్‌హెల్డ్ ట్యాగ్ రీడర్ పని చేయడం లేదు',
  'Nozzle tag reader not working': 'నాజిల్ ట్యాగ్ రీడర్ పని చేయడం లేదు',
  'Wrong date or time in BOS/FCC': 'BOS/FCC లో తేదీ లేదా సమయం తప్పుగా ఉంది',
  'Wrong master data in automation': 'ఆటోమేషన్ లో మాస్టర్ డేటా తప్పుగా ఉంది',
  'Dispenser totaliser mismatch': 'డిస్పెన్సర్ టోటలైజర్ సరిపోలడం లేదు',
  'New tank not connected to automation': 'కొత్త ట్యాంక్ ఆటోమేషన్ కి కనెక్ట్ కాలేదు',
  'Payment or loyalty not working from automation data':
    'ఆటోమేషన్ డేటా నుండి పేమెంట్ లేదా లాయల్టీ పని చేయడం లేదు',
  'Keyboard not working': 'కీబోర్డ్ పని చేయడం లేదు',
  'Mouse not working': 'మౌస్ పని చేయడం లేదు',
  "Data not reaching IndianOil's server": 'డేటా IndianOil సర్వర్ కి చేరడం లేదు',
  'Thermal printer print not visible': 'థర్మల్ ప్రింటర్ ప్రింట్ కనిపించడం లేదు',
  'Printer display not working': 'ప్రింటర్ డిస్ప్లే పని చేయడం లేదు',
  'Printer keypad not working': 'ప్రింటర్ కీప్యాడ్ పని చేయడం లేదు',
  'Printer paper jammed': 'ప్రింటర్ లో పేపర్ ఇరుక్కుపోయింది',
  'Printer keeps restarting': 'ప్రింటర్ మళ్ళీ మళ్ళీ రీస్టార్ట్ అవుతోంది',
  'Thermal printer not working': 'థర్మల్ ప్రింటర్ పని చేయడం లేదు',
  'One UPS down': 'ఒక UPS పని చేయడం లేదు',
  'All dispensers stuck in auto mode': 'అన్ని డిస్పెన్సర్లు ఆటో మోడ్‌లో ఇరుక్కుపోయాయి',
  Meter: 'మీటర్',
  'Pump and motor': 'పంపు, మోటార్',
  'Reading and display': 'రీడింగ్, డిస్ప్లే',
  'Nozzle, hose, printer': 'నాజిల్, హోస్, ప్రింటర్',
  Vigilance: 'విజిలెన్స్',
  'Excess delivery': 'ఎక్కువ డెలివరీ',
  'Short delivery': 'డెలివరీ తక్కువగా వస్తోంది',
  'Slow delivery': 'డెలివరీ నెమ్మదిగా ఉంది',
  'Meter variation': 'మీటర్ తేడా',
  'Leak from the meter dome seal': 'మీటర్ డోమ్ సీల్ నుండి లీక్ అవుతోంది',
  'Leak at the meter inlet': 'మీటర్ ఇన్లెట్ దగ్గర లీక్ అవుతోంది',
  'Re-calibration needed': 'మళ్ళీ క్యాలిబ్రేషన్ చేయాలి',
  'Meter O-ring swollen': 'మీటర్ O-రింగ్ ఉబ్బిపోయింది',
  'Other meter problem': 'ఇతర మీటర్ సమస్య',
  'Pump not drawing fuel': 'పంపు ఫ్యూయల్ లాగడం లేదు',
  'Inlet filter clogged': 'ఇన్లెట్ ఫిల్టర్ మూసుకుపోయింది',
  'Pump rotor jammed': 'పంపు రోటర్ జామ్ అయింది',
  'Pump bush worn out': 'పంపు బుష్ అరిగిపోయింది',
  'Carbon blades worn out': 'కార్బన్ బ్లేడ్లు అరిగిపోయాయి',
  'Strange noise from the pump': 'పంపు నుండి వింత శబ్దం వస్తోంది',
  'Leak from the filter cover': 'ఫిల్టర్ కవర్ నుండి లీక్ అవుతోంది',
  'Micro switch problem': 'మైక్రో స్విచ్ సమస్య',
  'Toggle switch problem': 'టోగుల్ స్విచ్ సమస్య',
  '2T dosing pump problem': '2T డోసింగ్ పంపు సమస్య',
  'Fuel overflowing through the vent': 'వెంట్ ద్వారా ఫ్యూయల్ పొంగిపోతోంది',
  'Water entered the motor': 'మోటార్ లోకి నీళ్లు వెళ్లాయి',
  'Motor burnt': 'మోటార్ కాలిపోయింది',
  'Motor overheating': 'మోటార్ ఎక్కువగా వేడెక్కుతోంది',
  'Relay failure': 'రిలే ఫెయిల్ అయింది',
  'MCB problem or tripping': 'MCB సమస్య లేదా ట్రిప్ అవుతోంది',
  'Other pump unit problem': 'పంప్ యూనిట్‌లో ఇతర సమస్య',
  'Decimal point jumping on the display': 'డిస్‌ప్లేలో దశాంశ చుక్క (డెసిమల్ పాయింట్) గెంతుతోంది',
  'Register display not working': 'రిజిస్టర్ డిస్‌ప్లే పని చేయడం లేదు',
  'Register card failure': 'రిజిస్టర్ కార్డ్ ఫెయిల్ అయింది',
  'Totaliser not working': 'టోటలైజర్ పని చేయడం లేదు',
  'Short circuit': 'షార్ట్ సర్క్యూట్',
  'Motherboard failure': 'మదర్‌బోర్డ్ ఫెయిల్ అయింది',
  'Other register problem': 'రిజిస్టర్‌లో ఇతర సమస్య',
  'Nozzle trigger hard to press': 'నాజిల్ ట్రిగ్గర్ నొక్కడం కష్టంగా ఉంది',
  'Auto nozzle problem': 'ఆటో నాజిల్ సమస్య',
  'Nozzle or spout leaking': 'నాజిల్ లేదా స్పౌట్ లీక్ అవుతోంది',
  'Spout damaged': 'స్పౌట్ పాడైంది',
  'Auto cut-off not working': 'ఆటో కట్-ఆఫ్ పని చేయడం లేదు',
  'Breakaway coupling problem': 'బ్రేక్‌అవే కప్లింగ్ సమస్య',
  'Hose pipe damaged': 'హోస్ పైపు పాడైంది',
  'Other nozzle or hose problem': 'నాజిల్ లేదా హోస్‌లో ఇతర సమస్య',
  'Dispenser printer not working': 'డిస్పెన్సర్ ప్రింటర్ పని చేయడం లేదు',
  'Print button not working': 'ప్రింట్ బటన్ పని చేయడం లేదు',
  'Dispenser printer paper jammed': 'డిస్పెన్సర్ ప్రింటర్‌లో పేపర్ ఇరుక్కుపోయింది',
  'Print not visible on paper': 'పేపర్ మీద ప్రింట్ కనిపించడం లేదు',
  'Printout incomplete or wrong': 'ప్రింట్‌అవుట్ అసంపూర్తిగా లేదా తప్పుగా ఉంది',
  'Pump inspection by vigilance or QRC': 'విజిలెన్స్ లేదా QRC ద్వారా పెట్రోల్ బంక్ తనిఖీ',
  'Civil or electrical work for automation': 'ఆటోమేషన్ కోసం సివిల్ లేదా ఎలక్ట్రికల్ పని',
  'Dispenser electrical or pipeline': 'డిస్పెన్సర్ ఎలక్ట్రికల్ లేదా పైప్‌లైన్',
  'High mast': 'హై మాస్ట్',
  Hoarding: 'హోర్డింగ్',
  'Monolith or unipole': 'మోనోలిత్ లేదా యూనిపోల్',
  Pipeline: 'పైప్‌లైన్',
  'Storage tank': 'స్టోరేజ్ ట్యాంక్',
  'CNG maintenance work': 'CNG నిర్వహణ పని',
  'Dispenser electrical fault': 'డిస్పెన్సర్ ఎలక్ట్రికల్ లోపం',
  'Dispenser pipeline fault': 'డిస్పెన్సర్ పైప్‌లైన్ లోపం',
  'Other dispenser problem': 'డిస్పెన్సర్‌లో ఇతర సమస్య',
  'Electrical audit compliance': 'ఎలక్ట్రికల్ ఆడిట్ కంప్లయన్స్',
  'High mast panel damaged': 'హై మాస్ట్ ప్యానెల్ పాడైంది',
  'Other high mast problem': 'హై మాస్ట్‌లో ఇతర సమస్య',
  'Hoarding structure damaged': 'హోర్డింగ్ నిర్మాణం పాడైంది',
  'Hoarding lights faulty': 'హోర్డింగ్ లైట్లు సరిగా లేవు',
  'Other hoarding problem': 'హోర్డింగ్‌లో ఇతర సమస్య',
  'Monolith lights not working': 'మోనోలిత్ లైట్లు వెలగడం లేదు',
  'Monolith vinyl faded': 'మోనోలిత్ వినైల్ వెలిసిపోయింది',
  'Monolith panels damaged': 'మోనోలిత్ ప్యానెల్స్ పాడయ్యాయి',
  'Monolith granite pedestal damaged': 'మోనోలిత్ గ్రానైట్ పీఠం పాడైంది',
  'Other monolith problem': 'మోనోలిత్‌లో ఇతర సమస్య',
  'Product pipeline leaking': 'ప్రొడక్ట్ పైప్‌లైన్ లీక్ అవుతోంది',
  'Pipeline not drawing fuel': 'పైప్‌లైన్ ఫ్యూయల్ లాగడం లేదు',
  'Check valve faulty': 'చెక్ వాల్వ్ సరిగా లేదు',
  'Other pipeline problem': 'పైప్‌లైన్‌లో ఇతర సమస్య',
  'Water entering the tank': 'ట్యాంక్‌లోకి నీరు వస్తోంది',
  'Camlock coupling missing': 'క్యామ్‌లాక్ కప్లింగ్ లేదు',
  'Camlock coupling leaking': 'క్యామ్‌లాక్ కప్లింగ్ లీక్ అవుతోంది',
  'Earthing or bonding faulty': 'ఎర్తింగ్ లేదా బాండింగ్ సరిగా లేదు',
  'Vent pipe choked': 'వెంట్ పైపు మూసుకుపోయింది',
  'Manhole chambers damaged': 'మ్యాన్‌హోల్ ఛాంబర్లు పాడయ్యాయి',
  'Other tank problem': 'ట్యాంక్‌లో ఇతర సమస్య',
  'Another fuel': 'మరో ఫ్యూయల్',
  'Complaint filed': 'ఫిర్యాదు నమోదు చేశాము',
  'Engineer assigned': 'ఇంజనీర్‌ను నియమించాము',
  'Engineer says fixed': 'సరి చేశామని ఇంజనీర్ చెబుతున్నారు',
  'I am asking a few things': 'నేను కొన్ని విషయాలు అడుగుతున్నాను',
  'Waiting for your yes': 'మీ అవును కోసం ఎదురు చూస్తున్నాము',
  'Filing the complaint': 'ఫిర్యాదు నమోదు చేస్తున్నాము',
  'Filed, waiting for an engineer': 'నమోదు అయింది, ఇంజనీర్ కోసం ఎదురు చూస్తున్నాము',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil ఆమోదించింది, ఇంజనీర్ కోసం ఎదురు చూస్తున్నాము',
  'Engineer says it is fixed': 'సరి అయిందని ఇంజనీర్ చెబుతున్నారు',
  'Sending your answer': 'మీ సమాధానం పంపుతున్నాము',
  'Re-opened, the engineer will come again': 'మళ్లీ తెరిచాము, ఇంజనీర్ మళ్లీ వస్తారు',
  'Sent back by the vendor, our team is looking': 'వెండర్ వెనక్కి పంపారు, మా టీమ్ చూస్తోంది',
  'IndianOil will do this itself': 'దీన్ని IndianOil తానే చేస్తుంది',
  'Closed by the system': 'సిస్టమ్ మూసివేసింది',
  'You left it': 'మీరు దీన్ని వదిలేశారు',
  'Your yes ran out, not filed': 'మీ అవును గడువు ముగిసింది, నమోదు కాలేదు',
  'Could not be filed, our team is looking': 'నమోదు చేయడం కుదరలేదు, మా టీమ్ చూస్తోంది',
  'Checking whether it was filed': 'నమోదు అయిందో లేదో పరిశీలిస్తున్నాము',
  'Already filed': 'ఇప్పటికే నమోదు అయింది',
  'Checking where it stands': 'ఇప్పుడు ఏ స్థితిలో ఉందో పరిశీలిస్తున్నాము',
  'Dispensers and automation': 'డిస్పెన్సర్లు, ఆటోమేషన్',
  'Tanks, probes and ATG': 'ట్యాంకులు, ప్రోబ్‌లు, ATG',
  'Computer, UPS, internet, printer': 'కంప్యూటర్, UPS, ఇంటర్నెట్, ప్రింటర్',
  'Wrong data or readings': 'తప్పు డేటా లేదా రీడింగ్‌లు',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'టెస్ట్ రన్: ఫారం నింపి పరిశీలించాము, అన్నీ సరిగ్గా ఉన్నాయి, కానీ ఇంకా IndianOil కి పంపలేదు',
  'What is the problem with?': 'సమస్య దేనితో ఉంది?',
  'Which card machine?': 'ఏ కార్డ్ మెషిన్?',
  'Which dispenser?': 'ఏ డిస్పెన్సర్?',
  'Which tank?': 'ఏ ట్యాంక్?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ట్యాంక్‌లో ప్రొడక్ట్ డిప్ ఎంత? డిప్ రాడ్‌తో కొలిచి నాకు చెప్పండి (mm లో).',
  'And the water dip? (in mm, 0 if there is no water)': 'మరి నీటి డిప్? (mm లో, నీరు లేకపోతే 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ఆ డిస్పెన్సర్‌కి మొత్తం ఎన్ని నాజిల్స్ ఉన్నాయి? (సంఖ్య రాయండి)',
  'How many nozzles are not working?': 'ఎన్ని నాజిల్స్ పని చేయడం లేదు?',
  'Has this stopped sales?': 'దీని వల్ల అమ్మకాలు ఆగిపోయాయా?',
  'Which fuel is not being sold? (pick one or more)':
    'ఏ ఫ్యూయల్ అమ్మడం లేదు? (ఒకటి లేదా ఎక్కువ ఎంచుకోండి)',
  'How many dispensers are closed?': 'ఎన్ని డిస్పెన్సర్లు మూసి ఉన్నాయి?',
  'Send it for me': 'నా కోసం పంపండి',
  'Your e-mail is copied in': 'మీకు కూడా ఈ-మెయిల్ కాపీ వెళ్తుంది',
  "I'll send it myself": 'నేనే పంపుకుంటాను',
  'I write the mail, you just send it': 'మెయిల్ నేను రాస్తాను, మీరు పంపండి',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'మా ఈ-మెయిల్ ఇప్పటికే వెళ్లి ఉండవచ్చు: మెయిల్ సర్వర్ స్పందించలేదు. మీరు కాపీలో ఉన్నారు, కాబట్టి ముందు మీ ఇన్‌బాక్స్ చూడండి. అక్కడ లేకపోతే, మీరే పంపండి; అది నేను మీకు రాసి ఇస్తాను.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ఇప్పుడు ఈ-మెయిల్ పంపలేకపోయాము. మీరే పంపవచ్చు; అది నేను మీకు రాసి ఇస్తాను.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'దీని గురించి ముందు కార్డ్ మెషిన్ కంపెనీకి ఈ-మెయిల్ పంపాలని IndianOil కోరుతోంది. దాన్ని ఎలా పంపాలి?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'పూర్తి ఈ-మెయిల్ కింద ఉంది. మీరు పంపిన తర్వాత నాకు చెప్పండి: పంపారా?',
  'Yes, sent today': 'అవును, ఈ రోజు పంపాను',
  'Yes, on another day': 'అవును, వేరే రోజు పంపాను',
  'Which day did you send it?': 'ఏ రోజు పంపారు?',
  Yesterday: 'నిన్న',
  'How many nozzles are closed in all?': 'మొత్తం ఎన్ని నాజిల్స్ మూసి ఉన్నాయి?',
  'What should change?': 'ఏం మారాలి?',
  'Add something': 'ఏదైనా జోడించండి',
  'What should I add? Write it here.': 'నేను ఏం జోడించాలి? ఇక్కడ రాయండి.',
  'What is still wrong?': 'ఇంకా ఏం తప్పుగా ఉంది?',
  'Same problem again': 'అదే సమస్య మళ్లీ వచ్చింది',
  'Better, but not fully fixed': 'మెరుగైంది, కానీ పూర్తిగా సరి కాలేదు',
  'No engineer came': 'ఇంజనీర్ ఎవరూ రాలేదు',
  'File a new one anyway': 'అయినా కొత్తది పెట్టండి',
  'Leave it': 'వదిలేయండి',
  'Yes, reopen it': 'అవును, మళ్లీ తెరవండి',
  'I will file the same complaint again, with the same details':
    'అదే వివరాలతో అదే ఫిర్యాదును మళ్లీ పెడతాను',
  'No, leave it': 'కాదు, వదిలేయండి',
  'Remind the card-machine company': 'కార్డ్ మెషిన్ కంపెనీకి గుర్తు చేయండి',
  'Tell us': 'మాకు చెప్పండి',
  "I'll wait": 'నేను ఆగుతాను',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'మా రిమైండర్ ఈ-మెయిల్ ఇప్పటికే వెళ్లి ఉండవచ్చు: మెయిల్ సర్వర్ స్పందించలేదు. మీరు కాపీలో ఉన్నారు, కాబట్టి ముందు మీ ఇన్‌బాక్స్ చూడండి. అక్కడ లేకపోతే, మీరే పంపండి; అది నేను మీకు రాసి ఇస్తాను.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ఇప్పుడు రిమైండర్ ఈ-మెయిల్ పంపలేకపోయాము. మీరే పంపవచ్చు; అది నేను మీకు రాసి ఇస్తాను.',
  'How should the reminder e-mail to the card machine company be sent?':
    'కార్డ్ మెషిన్ కంపెనీకి రిమైండర్ ఈ-మెయిల్ ఎలా పంపాలి?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'రిమైండర్ ఈ-మెయిల్ కింద ఉంది. మీరు పంపిన తర్వాత నాకు చెప్పండి: పంపారా?',
  'Yes, I sent it': 'అవును, నేను పంపాను',
  'Checking your machines…': 'మీ మెషిన్లను పరిశీలిస్తున్నాము…',
  'What is wrong?': 'ఏం తప్పుగా ఉంది?',
  'Something else': 'మరేదైనా',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    '{n1} ({en}){n3} సరి అయిందని ఇంజనీర్ చెబుతున్నారు, మీరు ఇంకా నిర్ధారించలేదు. ఇంకా పని చేయడం లేదా?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'ఫిర్యాదు{num} ({en}) {days} రోజులుగా ముందుకు కదల్లేదు. IndianOil ఇంకా దీన్ని ఇలా చూపిస్తోంది: {en2}.',
  string: 'స్ట్రింగ్',
  'Attach a photo of a cancelled cheque': 'రద్దు చేసిన చెక్కు ఫోటోను జోడించండి',
  'Attach a screenshot or photo of the missing transaction':
    'కనిపించని ట్రాన్సాక్షన్ స్క్రీన్‌షాట్ లేదా ఫోటోను జోడించండి',
  'Engineer {name} is on it.{en}': 'ఇంజనీర్ {name} దీని మీద పని చేస్తున్నారు.{en}',
  'Already filed, number {number}': 'ఇప్పటికే పెట్టాము, నంబర్ {number}',
  'Not fixed, so it was filed again': 'సరి కాలేదు, అందుకే మళ్లీ పెట్టాము',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'మాక్ డ్రిల్ రిపోర్ట్ కోసం, మీరు ఏ అత్యవసర పరిస్థితిని అభ్యాసం చేశారో కింద ఎంచుకుని 2 ఫోటోలు పంపండి. మిగతాది మేము నింపుతాము.',
  'Please send the mock drill report': 'దయచేసి మాక్ డ్రిల్ రిపోర్ట్ పంపండి',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'మాక్ డ్రిల్ రిపోర్ట్ కోసం 2 ఫోటోలు పంపండి, మిగతాది మేము నింపుతాము',
  'Please send the mock drill photos again. {reason}':
    'దయచేసి మాక్ డ్రిల్ ఫోటోలను మళ్లీ పంపండి. {reason}',
  'Please send the mock drill photos again': 'దయచేసి మాక్ డ్రిల్ ఫోటోలను మళ్లీ పంపండి',
  'The mock drill photos need to be sent again, please open the chat':
    'మాక్ డ్రిల్ ఫోటోలను మళ్లీ పంపాలి, దయచేసి చాట్ తెరవండి',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'మాకు మీ మాక్ డ్రిల్ రిపోర్ట్ అందింది. ఫోటోలను పరిశీలిస్తున్నాము, ఆ తర్వాత IndianOil పోర్టల్‌లో పెడతాము.',
  'We have your mock drill report': 'మాకు మీ మాక్ డ్రిల్ రిపోర్ట్ అందింది',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'మాక్ డ్రిల్ రిపోర్ట్‌ను IndianOil పోర్టల్‌లో పెట్టాము. ఇప్పుడు ఫీల్డ్ ఆఫీసర్ ఆమోదం కోసం ఎదురుచూస్తున్నాము.',
  'We filed the mock drill report': 'మేము మాక్ డ్రిల్ రిపోర్ట్‌ను పెట్టాము',
  'We filed your mock drill report on the IndianOil portal':
    'మేము మీ మాక్ డ్రిల్ రిపోర్ట్‌ను IndianOil పోర్టల్‌లో పెట్టాము',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'శుభవార్త: Kavach Shuruaat ఫీజు తీసేశాము, మీరు మా సేవలను వాడుకోవచ్చు. ఇది కొంతకాలం మాత్రమే ఉండే ప్రత్యేక సేల్, కాబట్టి మీ ప్రశ్నలను ఇక్కడ మీకు నచ్చినంత అడగండి. చెల్లించాల్సింది ఏమీ లేదు.',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'పేమెంట్ అందింది, ధన్యవాదాలు. మీ Kavach Shuruaat ప్లాన్ {day} వరకు అమలులో ఉంది. ఇప్పుడే మీ మొదటి ప్రశ్న అడగండి.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat కి స్వాగతం.\n\nపెట్రోల్ బంక్ మొదలుపెట్టడం గురించి ఏ ప్రశ్న అయినా ఇక్కడ అడగండి: స్థలం, దూరం నియమాలు, లైసెన్సులు, డీలర్ ఎంపిక, నిర్మాణం, కమిషనింగ్. సమాధానాలు ఆయిల్ కంపెనీలు, ప్రభుత్వం అధికారిక నియమ పుస్తకాల నుండి వస్తాయి. ఇవి సాధారణ మార్గదర్శకం మాత్రమే, ఆమోదం కాదు: ఆయిల్ కంపెనీ, PESO, హైవే అథారిటీ నిర్ణయిస్తాయి.\n\nప్రత్యేక సేల్ నడుస్తోంది: కొంతకాలం పాటు Kavach Shuruaat ఉచితం. చెల్లించాల్సింది ఏమీ లేదు, మీరు ఇప్పుడే అడగడం మొదలుపెట్టవచ్చు.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat కి స్వాగతం.\n\nపెట్రోల్ బంక్ మొదలుపెట్టడం గురించి ఏ ప్రశ్న అయినా ఇక్కడ అడగండి: స్థలం, దూరం నియమాలు, లైసెన్సులు, డీలర్ ఎంపిక, నిర్మాణం, కమిషనింగ్. సమాధానాలు ఆయిల్ కంపెనీలు, ప్రభుత్వం అధికారిక నియమ పుస్తకాల నుండి వస్తాయి. ఇవి సాధారణ మార్గదర్శకం మాత్రమే, ఆమోదం కాదు: ఆయిల్ కంపెనీ, PESO, హైవే అథారిటీ నిర్ణయిస్తాయి.\n\nప్లాన్ నెలవారీ, మొదటి పేమెంట్ అయిన వెంటనే మొదలవుతుంది. పేమెంట్ వివరాలు మీ WhatsApp, SMS కి పంపాము.{en}',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} తో పాటు మీ {en2} లాగిన్ (IndianOil Business Login) కూడా నింపండి — ఒక పని కోసం మాకు అది కావాలి.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'మీ పెట్రోల్ బంక్ లో ఒక పని కోసం మాకు మీ {en} లాగిన్ (IndianOil Business Login) కావాలి. కింది బాక్స్ లో నింపండి — అది చాట్ లో ఎప్పుడూ కనిపించదు. పాస్వర్డ్ గుర్తు లేదా? "పాస్వర్డ్ మర్చిపోయారా?" నొక్కండి — రిజిస్టర్ అయిన మొబైల్ కి OTP వస్తుంది.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'మీ పాత {en} పాస్వర్డ్ ఇక పని చేయడం లేదు — అది మారి ఉండవచ్చు. కొత్తది కింది బాక్స్ లో రాయండి.',
  'Please add your {slash} login': 'దయచేసి మీ {slash} లాగిన్ ను చేర్చండి',
  'We need your {slash} login': 'మాకు మీ {slash} లాగిన్ కావాలి',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'మీ {name} లాగిన్ అందింది, ధన్యవాదాలు. మేము అడిగిన పని కోసం దాన్ని వాడతాము.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'మీ {name} లాగిన్ అందింది, ధన్యవాదాలు. మీ సేవల పని చేయడానికి దాన్ని వాడతాము.',
  'We got your {name} login': 'మాకు మీ {name} లాగిన్ అందింది',
  'We entered your {name} login for you.': 'మేము మీ {name} లాగిన్ ను మీ కోసం నమోదు చేశాము.',
  'We entered your {name} login': 'మేము మీ {name} లాగిన్ ను నమోదు చేశాము',
  'We tried your {name} login and it works.':
    'మేము మీ {name} లాగిన్ ను ప్రయత్నించాము, అది పని చేస్తోంది.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'మీ {name} లాగిన్ పని చేయలేదు. దయచేసి ID, పాస్వర్డ్ ను పరిశీలించి మళ్ళీ నమోదు చేయండి.',
  'Your {name} login works': 'మీ {name} లాగిన్ పని చేస్తోంది',
  'Your {name} login did not work': 'మీ {name} లాగిన్ పని చేయలేదు',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil మీ రిజిస్టర్ అయిన మొబైల్ లేదా ఈమెయిల్ కి కొత్త {name} పాస్వర్డ్ పంపింది. అది వచ్చినప్పుడు లాగిన్ బాక్స్ లో నమోదు చేయండి.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'మేము IndianOil ను కొత్త {name} పాస్వర్డ్ అడిగాము. అది మీ రిజిస్టర్ అయిన మొబైల్ లేదా ఈమెయిల్ కి వస్తే, లాగిన్ బాక్స్ లో నమోదు చేయండి.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'ఆ {name} యూజర్ ID ని IndianOil గుర్తించలేదు. లాగిన్ బాక్స్ లో ID (మీ వెండర్ SAP కోడ్) ను పరిశీలించి మళ్ళీ ప్రయత్నించండి.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'మేము ఇప్పుడు మీ {name} పాస్వర్డ్ ను రీసెట్ చేయలేకపోయాము. దయచేసి కొంతసేపటి తర్వాత లాగిన్ బాక్స్ నుండి మళ్ళీ ప్రయత్నించండి.',
  'A new {name} password was sent': 'కొత్త {name} పాస్వర్డ్ పంపారు',
  'We asked IndianOil for a new {name} password':
    'మేము IndianOil ను కొత్త {name} పాస్వర్డ్ అడిగాము',
  '{name} password was not reset': '{name} పాస్వర్డ్ రీసెట్ కాలేదు',
  'Stopped: {byName} saved the new password in the box instead.':
    'ఆపేశాము: {byName} కొత్త పాస్వర్డ్ ను బదులుగా బాక్స్ లో సేవ్ చేశారు.',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'గుర్తు చేస్తున్నాము — మీ చివరి తనిఖీ రిపోర్ట్ ఇంకా మాకు అందలేదు. అది లేకుండా మీ స్టాక్ తేడా షీట్ తయారు చేయలేము, మీ సేవలు కూడా అది వచ్చాకే మొదలవుతాయి.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'మీ స్టాక్ తేడా షీట్ తయారు చేయడానికి మాకు మీ చివరి తనిఖీ రిపోర్ట్ కావాలి — పెట్రోల్ బంక్ చివరి తనిఖీ తర్వాత HPCL అధికారి మీకు ఇచ్చిన పత్రం.\n{en}\n{en2}\nరిపోర్ట్ వచ్చాకే మీ సేవలు మొదలవుతాయి.',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'ఇప్పటి నుండి {n1} గంటల్లో ({START_IN_MINUTES} నిమిషాల్లో మొదలవుతుంది)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'ఆధార్ నంబర్ లో 12 అంకెలు ఉంటాయి. దయచేసి మొత్తం నంబర్ ను మళ్ళీ రాయండి.',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 అంకెల మొబైల్ నంబర్ రాయండి, ఉదా. 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'పుట్టిన తేదీని 15/08/1990 లాగా రాయండి, లేదా పైన ఎంచుకోండి.',
  'Type the full e-mail, e.g. name@gmail.com.': 'పూర్తి ఈ-మెయిల్ రాయండి, ఉదా. name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'పని సమయంలో అక్కడ ఉన్న వ్యక్తికి 18 ఏళ్లు లేదా అంతకంటే ఎక్కువ ఉండాలి. దయచేసి సరైన పుట్టిన తేదీని రాయండి.',
  'That photo did not work ({n1}). Please send it again.':
    'ఆ ఫోటో పని చేయలేదు ({n1}). దయచేసి మళ్ళీ పంపండి.',
  'Work permit': 'వర్క్ పర్మిట్',
  'Check the permit details': 'పర్మిట్ వివరాలను పరిశీలించండి',
  'Permit {number} issued': 'పర్మిట్ {number} జారీ అయింది',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'ఇంజనీర్ కంపెనీ వెండర్ కోడ్ పంపండి (10 అంకెల నంబర్ — ఇది ఇంజనీర్ దగ్గర ఉంది).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'ఆ కోడ్ ఉన్న కంపెనీ SDMS లో లేదు. ఇంజనీర్‌ను మళ్ళీ అడిగి పంపండి.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'ఇంజనీర్ ఏ పని చేస్తారు? మీ మాటల్లో రాయండి — ఉదా. "డిస్పెన్సర్ 2 రిపేర్".',
  'Which of these is the work?': 'వీటిలో ఏది ఈ పని?',
  'Which complaint is this work for?': 'ఈ పని ఏ ఫిర్యాదు కోసం?',
  'Which engineer has come?': 'ఏ ఇంజనీర్ వచ్చారు?',
  'Who from the pump will be present during the work?':
    'పని సమయంలో పెట్రోల్ బంక్ నుండి ఎవరు ఉంటారు?',
  'Is there a work order number? Type it, or tap "None".':
    'వర్క్ ఆర్డర్ నంబర్ ఉందా? దాన్ని రాయండి, లేదా "ఏదీ లేదు" నొక్కండి.',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'ఇంజనీర్ అధికార లేఖను మేము తయారు చేసి సమర్పిస్తాము — మీరు దేనిపైనా సంతకం చేయరు. అది ఏ లెటర్ హెడ్ మీద ఉండాలి? (మీరు ఒక్కసారే ఎంచుకుంటారు)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'మీ లెటర్‌హెడ్ ఖాళీ షీట్ ఒకదాని ఫోటో (పూర్తి పేజీ) నేరుగా, స్పష్టంగా పంపండి.',
  'Type the full name of the person who will be present.': 'ఉండబోయే వ్యక్తి పూర్తి పేరు రాయండి.',
  'Their mobile number?': 'వారి మొబైల్ నంబర్?',
  'Their date of birth?': 'వారి పుట్టిన తేదీ?',
  'Male or female?': 'పురుషులా లేదా స్త్రీనా?',
  'Their e-mail?': 'వారి ఈమెయిల్?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'వారి ఆధార్ నంబర్ (12 అంకెలు). ఇది SDMS లో వారిని చేర్చడానికి మాత్రమే వాడుతారు.',
  "Is the engineer's work finished?": 'ఇంజనీర్ పని పూర్తయిందా?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'మీ లెటర్‌హెడ్ ఫోటో ఒక్కసారి పంపండి, ప్రతి లెటర్ దానిపైనే తయారవుతుంది.',
  "{name}'s SDMS validity ended on {till}.": '{name} SDMS చెల్లుబాటు {till} న ముగిసింది.',
  'Show more names': 'మరిన్ని పేర్లు చూపండి',
  "Something else — I'll type it": 'ఇంకేదైనా — నేను రాస్తాను',
  'Not for a complaint': 'ఫిర్యాదు కోసం కాదు',
  '{name} — extend by 1 year': '{name} — 1 సంవత్సరం పొడిగించండి',
  'Someone else will be there': 'వేరే ఎవరో ఉంటారు',
  Male: 'పురుషుడు',
  Female: 'స్త్రీ',
  "MDG's letterhead (with the pump's name and code)":
    'MDG లెటర్‌హెడ్ (పెట్రోల్ బంక్ పేరు, కోడ్‌తో)',
  "I'll send a photo of a blank letterhead sheet": 'నేను ఖాళీ లెటర్‌హెడ్ షీట్ ఫోటో పంపుతాను',
  'Yes, work is done': 'అవును, పని పూర్తయింది',
  'Needs more time': 'ఇంకా సమయం కావాలి',
  Company: 'కంపెనీ',
  Engineer: 'ఇంజనీర్',
  Work: 'పని',
  'From the pump': 'పెట్రోల్ బంక్ నుండి',
  'Work order': 'వర్క్ ఆర్డర్',
  'A few things are needed for the permit.': 'పర్మిట్ కోసం కొన్ని విషయాలు కావాలి.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS లో కంపెనీ, దాని ఇంజనీర్ల కోసం వెతుకుతున్నాము — ఒకటి రెండు నిమిషాలు.',
  'If all is right, tap "Issue permit".': 'అంతా సరిగ్గా ఉంటే, "పర్మిట్ జారీ చేయండి" నొక్కండి.',
  'Issuing the permit on SDMS…': 'SDMS లో పర్మిట్ జారీ చేస్తున్నాము…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'పర్మిట్ {n} జారీ అయింది — {till} వరకు చెల్లుబాటు అవుతుంది. PDF కింద ఉంది; దీన్ని ఇంజనీర్ కు చూపించండి.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'ఇది పరీక్ష: ఫారమ్ నింపి పరిశీలించాము, కానీ SDMS లో సమర్పించలేదు.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'పర్మిట్ జారీ కాలేదు. మేము దాన్ని చూస్తున్నాము, మీకు తెలియజేస్తాము.',
  'Closing the permit on SDMS…': 'SDMS లో పర్మిట్ క్లోజ్ చేస్తున్నాము…',
  'Permit {n} is closed.': 'పర్మిట్ {n} క్లోజ్ అయింది.',
  'Okay, no permit was issued.': 'సరే, పర్మిట్ ఏదీ జారీ కాలేదు.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'మీరు అవును అన్న 30 నిమిషాల లోపల పర్మిట్ జారీ చేయడం కుదరలేదు. ఇంకా అవసరమైతే మళ్ళీ అడగండి.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'పర్మిట్ {n} సమయం అయిపోయింది. పని పూర్తయినప్పుడు మాకు చెప్పండి, మేము దాన్ని క్లోజ్ చేస్తాము.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS లో పర్మిట్ క్లోజ్ కాలేదు. మేము దాన్ని చూస్తున్నాము — మీరు "అవును, పని పూర్తయింది" ను మళ్లీ నొక్కవచ్చు.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS కంపెనీ వివరాలను ఇవ్వలేదు. మేము దాన్ని చూస్తున్నాము — అర్జెంట్ అయితే, మీరే SDMS లో పర్మిట్ జారీ చేయండి.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'ఈ కంపెనీ ఇంజనీర్లలో ఎవరికీ ఇప్పుడు SDMS లో చెల్లుబాటు లేదు. కంపెనీ తమ ఇంజనీర్‌ను SDMS లో చేర్చాలి — ఈ విషయం మాకు కూడా చెప్పారు.',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'మీ ప్రతి సర్వీస్ కోసం ఒక చిన్న వీడియో ఇదిగో, అలాగే ఈ చాట్‌లో అడగడానికి వాడగల వాక్యాలు. ఒకటి చూస్తే ✓ వస్తుంది.',
  'Your videos': 'మీ వీడియోలు',
  'Photo is not shown here': 'ఫోటో ఇక్కడ చూపడం లేదు',
  Copy: 'కాపీ',
  Copied: 'కాపీ అయింది',
  'Press and hold to copy': 'కాపీ చేయడానికి నొక్కి పట్టుకోండి',
  New: 'కొత్త',
  Notice: 'నోటీసు',
  Important: 'ముఖ్యమైనది',
  'From MDG': 'MDG నుండి',
  'This one is important. Please read it all.': 'ఇది ముఖ్యమైనది. దయచేసి మొత్తం చదవండి.',
  'opens in the browser': 'బ్రౌజర్‌లో తెరుచుకుంటుంది',
  'Watch the video': 'వీడియో చూడండి',
  'Play the video: {title}': 'వీడియో ప్లే చేయండి: {title}',
  'For outlets with {name}': '{name} ఉన్న పెట్రోల్ బంక్‌ల కోసం',
  'MDG has something important. Please read it.': 'MDG దగ్గర ముఖ్యమైన విషయం ఉంది. దయచేసి చదవండి.',
  'A letter from MDG': 'MDG నుండి ఒక లేఖ',
  'Not in this claim': 'ఈ క్లెయిమ్‌లో లేదు',
  Dispensers: 'డిస్పెన్సర్లు',
  'No reference shown by the portal.': 'పోర్టల్ ఏ రిఫరెన్స్ చూపలేదు.',
  Year: 'సంవత్సరం',
  'We filed your calibration subsidy claim for {fy}.':
    '{fy} కోసం మీ క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్ దాఖలు చేశాము.',
  'In this claim': 'ఈ క్లెయిమ్‌లో',
  'Already there': 'ఇప్పటికే ఉంది',
  'Safety declaration': 'సేఫ్టీ డిక్లరేషన్',
  'Washroom declaration': 'వాష్ రూమ్ డిక్లరేషన్',
  'Last 14 days': 'చివరి 14 రోజులు',
  Filed: 'దాఖలు చేసింది',
  'No filing': 'దాఖలు లేదు',
  'This report': 'ఈ రిపోర్ట్',
  'Outside photo': 'బయటి ఫోటో',
  'Inside photo': 'లోపలి ఫోటో',
  'Same photos as last time': 'గత సారి లాగే ఫోటోలు',
  'The photos for this one are not kept here.': 'దీనికి సంబంధించిన ఫోటోలు ఇక్కడ ఉంచలేదు.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'ఇది ఇప్పటికే IndianOil పోర్టల్ లో ఉంది. MDG దీన్ని దాఖలు చేయలేదు.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} నాటి సేఫ్టీ డిక్లరేషన్ IndianOil పోర్టల్ లో ఫైల్ అయింది.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} నాటి వాష్ రూమ్ డిక్లరేషన్ IndianOil పోర్టల్ లో ఫైల్ అయింది.',
  'It was for {forDay}. It went in on {filed}.':
    'అది {forDay} కోసం ఉండింది. {filed} న దాఖలు అయింది.',
  'Filed every day.': 'ప్రతి రోజు దాఖలు చేసింది.',
  'Filed every {days} days.': 'ప్రతి {days} రోజులకు దాఖలు చేసింది.',
  'Filed {filed}. Next {next}.': '{filed} న దాఖలు చేసింది. తర్వాత {next}.',
  'Filed {filed}.': '{filed} న దాఖలు చేసింది.',
  'Already on the portal, {fmtDay}': 'ఇప్పటికే పోర్టల్ లో ఉంది, {fmtDay}',
  'Filed, {fmtDay}': 'దాఖలు చేసింది, {fmtDay}',
  '{streak} days in a row': 'వరుసగా {streak} రోజులు',
  '{n} was already on the portal, {d}': '{n} ఇప్పటికే పోర్టల్ లో ఉండింది, {d}',
  '{n} filed, {d}': '{n} దాఖలు చేసింది, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'IndianOil పోర్టల్ లో MDG టీమ్ దాఖలు చేసింది.',
  Date: 'తేదీ',
  'Saved, not confirmed': 'సేవ్ చేశాము, నిర్ధారణ కాలేదు',
  'Not done': 'పూర్తి కాలేదు',
  'Audit {no}': 'ఆడిట్ {no}',
  'No audit is open right now.': 'ఇప్పుడు ఏ ఆడిట్ తెరిచి లేదు.',
  'Audit checklist': 'ఆడిట్ చెక్‌లిస్ట్',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    '{fmtPoints} ను IndianOil పోర్టల్ లో పూర్తయినవిగా గుర్తించి సమర్పించాము.',
  'Nothing was open to do.': 'చేయడానికి ఏదీ తెరిచి లేదు.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'మధ్యలో ఆగిపోయాము. పాయింట్లు సేవ్ అయ్యాయి కానీ సమర్పణ నిర్ధారణ కాలేదు. మేము దీన్ని చూస్తున్నాము.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil పోర్టల్ లాగిన్‌ను అంగీకరించలేదు, అందుకే ఏదీ నమోదు కాలేదు. మేము దాన్ని చూస్తున్నాము.',
  'The audit did not go through. We are looking into it.':
    'ఆడిట్ పూర్తి కాలేదు. మేము దీన్ని చూస్తున్నాము.',
  'Still open on the portal: {fmtPoints}': 'పోర్టల్ లో ఇంకా తెరిచి ఉన్నవి: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ఎలక్ట్రికల్ ఆడిట్ దాఖలు అయింది: {fmtPoints}',
  'Electrical audit: nothing was open': 'ఎలక్ట్రికల్ ఆడిట్: ఏదీ తెరిచి లేకపోయింది',
  'Electrical audit stopped part-way{n1}': 'ఎలక్ట్రికల్ ఆడిట్ మధ్యలో ఆగిపోయింది{n1}',
  'Electrical audit did not go through': 'ఎలక్ట్రికల్ ఆడిట్ పూర్తి కాలేదు',
  'The audit stopped part-way': 'ఆడిట్ మధ్యలో ఆగిపోయింది',
  'The audit did not go through': 'ఆడిట్ జరగలేదు',
  'We are looking into it. You do not need to do anything yet.':
    'మేము దాన్ని చూస్తున్నాము. మీరు ఇప్పుడే ఏమీ చేయనవసరం లేదు.',
  'Order placed': 'ఆర్డర్ ఇచ్చాము',
  'Tanker assigned': 'ట్యాంకర్ కేటాయించాము',
  Loaded: 'లోడ్ అయింది',
  Delivered: 'డెలివరీ అయింది',
  Closed: 'ముగిసింది',
  'Order journey': 'ఆర్డర్ ప్రయాణం',
  'Step {i} of 4': '4 లో {i}వ దశ',
  current: 'ఇప్పటిది',
  done: 'పూర్తయింది',
  'not yet': 'ఇంకా కాలేదు',
  'This order did not go further': 'ఈ ఆర్డర్ ముందుకు వెళ్ళలేదు',
  'Placing the order': 'ఆర్డర్ ఇస్తున్నాము',
  'Tanker on the way': 'ట్యాంకర్ దారిలో ఉంది',
  'Order closed': 'ఆర్డర్ ముగిసింది',
  'Order not taken': 'ఆర్డర్ తీసుకోలేదు',
  'Order cancelled': 'ఆర్డర్ రద్దు అయింది',
  'Order not placed': 'ఆర్డర్ ఇవ్వలేదు',
  '{n} orders': '{n} ఆర్డర్లు',
  '1 order': '1 ఆర్డర్',
  'Tanker not assigned yet': 'ట్యాంకర్ ఇంకా కేటాయించలేదు',
  'Earlier tanker': 'ముందటి ట్యాంకర్',
  'Delivery day': 'డెలివరీ రోజు',
  Shipment: 'షిప్‌మెంట్',
  'Order number': 'ఆర్డర్ నంబర్',
  'MDG placed this for you': 'దీన్ని MDG మీ కోసం ఆర్డర్ చేసింది',
  'Placed by you': 'మీరు ఇచ్చిన ఆర్డర్',
  'Order source': 'ఆర్డర్ ఎక్కడి నుండి',
  'Seen on the portal just now.': 'ఇప్పుడే పోర్టల్‌లో కనిపించింది.',
  'Total {kl}': 'మొత్తం {kl}',
  'KL not shown': 'KL కనిపించలేదు',
  Status: 'స్థితి',
  'Not taken': 'తీసుకోలేదు',
  'Not sure': 'ఖచ్చితంగా తెలియదు',
  'Not placed': 'ఆర్డర్ కాలేదు',
  Cancelled: 'రద్దు చేశారు',
  Cancelling: 'రద్దు అవుతోంది',
  'Not run': 'నడపలేదు',
  'No tanker yet': 'ఇంకా ట్యాంకర్ లేదు',
  Lapsed: 'గడువు తీరిపోయింది',
  'Tanker changed': 'ట్యాంకర్ మారింది',
  'Tanker details': 'ట్యాంకర్ వివరాలు',
  'Maybe a repeat': 'మళ్లీ ఇచ్చినది కావచ్చు',
  'Taking longer': 'ఇంకా ఎక్కువ సమయం పడుతోంది',
  'Open orders': 'పెండింగ్ ఆర్డర్లు',
  'Not following': 'గమనించడం లేదు',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'మీ ఫ్యూయల్ ఆర్డర్ IndianOil పోర్టల్‌లో ఇచ్చాము. ట్యాంకర్ కేటాయించగానే మేము ఇక్కడ చెబుతాము.',
  'IndianOil did not take your fuel order.': 'IndianOil మీ ఫ్యూయల్ ఆర్డర్ తీసుకోలేదు.',
  'We could not confirm that the order went through. Please check the portal.':
    'ఆర్డర్ వెళ్లిందో లేదో మేము నిర్ధారించలేకపోయాము. దయచేసి పోర్టల్ చూడండి.',
  'Your fuel order was not placed.': 'మీ ఫ్యూయల్ ఆర్డర్ ఇవ్వలేదు.',
  'Your tanker is assigned: {tt}. Delivery {day}.': 'మీ ట్యాంకర్ కేటాయించారు: {tt}. డెలివరీ {day}.',
  'Your tanker is assigned: {tt}.': 'మీ ట్యాంకర్ కేటాయించారు: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'మీ ట్యాంకర్ {tt} ఇంతకు ముందే కేటాయించారు.',
  'Your tanker is assigned.': 'మీ ట్యాంకర్ కేటాయించారు.',
  'Your fuel order is cancelled.': 'మీ ఫ్యూయల్ ఆర్డర్ రద్దు అయింది.',
  'Your fuel order is being cancelled.': 'మీ ఫ్యూయల్ ఆర్డర్ రద్దు అవుతోంది.',
  'The portal did not let us cancel. The order is still on.':
    'పోర్టల్ మమ్మల్ని రద్దు చేయనివ్వలేదు. ఆర్డర్ ఇంకా కొనసాగుతోంది.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ఆర్డర్ రద్దు అయిందో లేదో మేము నిర్ధారించలేకపోయాము. దయచేసి పోర్టల్ చూడండి.',
  'The order was not cancelled.': 'ఆర్డర్ రద్దు కాలేదు.',
  'The order had already run out of time.': 'ఆర్డర్ కు సమయం ఇప్పటికే అయిపోయింది.',
  'IndianOil has not run this order.': 'IndianOil ఈ ఆర్డర్‌ను నడపలేదు.',
  'No tanker has been assigned to this order by the afternoon.':
    'మధ్యాహ్నం అయ్యేసరికి ఈ ఆర్డర్‌కు ట్యాంకర్ కేటాయించలేదు.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil నడపకుండానే ఆర్డర్ గడువు ముగిసింది.',
  'This order is closed on the portal.': 'ఈ ఆర్డర్ పోర్టల్‌లో మూసివేశారు.',
  'Your tanker has changed. The new tanker is {tt}.': 'మీ ట్యాంకర్ మారింది. కొత్త ట్యాంకర్ {tt}.',
  'Your tanker has changed.': 'మీ ట్యాంకర్ మారింది.',
  'Tanker details added: {tt}.': 'ట్యాంకర్ వివరాలు చేర్చాము: {tt}.',
  'Tanker details added.': 'ట్యాంకర్ వివరాలు చేర్చాము.',
  'This looks like the same order as {other}.': 'ఇది {other} తో ఒకే ఆర్డర్ లా ఉంది.',
  'This looks like the same order as another one.': 'ఇది మరో ఆర్డర్ తో ఒకే ఆర్డర్ లా ఉంది.',
  'Placing your order is taking longer than usual.':
    'మీ ఆర్డర్ ఇవ్వడానికి మామూలు కంటే ఎక్కువ సమయం పడుతోంది.',
  'We are not able to follow this order.': 'ఈ ఆర్డర్‌ను మేము గమనించలేకపోతున్నాము.',
  'Your open fuel orders as of {when}.': '{when} నాటికి మీ పెండింగ్ ఫ్యూయల్ ఆర్డర్లు.',
  'You have no open fuel orders right now.': 'ప్రస్తుతం మీకు ఓపెన్ ఫ్యూయల్ ఆర్డర్లు లేవు.',
  'Next check {when}': 'తర్వాతి పరిశీలన {when}',
  'Short by {n}': '{n} తక్కువ',
  'Your credit limit was not enough for this order.': 'ఈ ఆర్డర్‌కు మీ క్రెడిట్ పరిమితి సరిపోలేదు.',
  'Your credit position ({when})': 'మీ క్రెడిట్ పరిస్థితి ({when})',
  'To deposit {n}': 'డిపాజిట్ చేయాల్సింది {n}',
  'To deposit {n} by {day}': '{day} లోపు డిపాజిట్ చేయాల్సింది {n}',
  'Overdue {n}': 'గడువు దాటినది {n}',
  'IndianOil holds your advance {n}': 'IndianOil మీ అడ్వాన్స్ {n} ని ఉంచుకుని ఉంది',
  'Your usual tanker size is {kl}.': 'మీ మామూలు ట్యాంకర్ సైజు {kl}.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'మేము IndianOil లో సైన్ ఇన్ కాలేకపోయాము, అందుకే ఆర్డర్ ఇవ్వలేదు.',
  'The order ran out of time.': 'ఆర్డర్ గడువు ముగిసింది.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil సైట్ ఒక పరిశీలన అడిగింది. మేము మళ్లీ ప్రయత్నిస్తాము.',
  'We are waiting a little before trying again.': 'మళ్లీ ప్రయత్నించే ముందు కొంచెం ఆగుతున్నాము.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil సైట్ బిజీగా ఉంది. మేము మళ్లీ ప్రయత్నిస్తాము.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'ప్రస్తుతం మేము IndianOil సైట్‌ను అందుకోలేకపోతున్నాము. మేము మళ్ళీ ప్రయత్నిస్తాము.',
  'We will keep trying until {when}.': '{when} వరకు ప్రయత్నిస్తూనే ఉంటాము.',
  'The fuel order service is paused, so we are not following this order.':
    'ఫ్యూయల్ ఆర్డర్ సేవ ఆగి ఉంది, అందుకే ఈ ఆర్డర్‌ను గమనించడం లేదు.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil లాగిన్ పని చేయడం లేదు, అందుకే ఈ ఆర్డర్‌ను మేము ఫాలో చేయలేము.',
  'Fuel order not placed: short of funds': 'ఫ్యూయల్ ఆర్డర్ ఇవ్వలేదు: డబ్బు తక్కువ పడింది',
  'IndianOil did not take your fuel order': 'IndianOil మీ ఫ్యూయల్ ఆర్డర్ తీసుకోలేదు',
  'See the reason in the report.': 'కారణం రిపోర్ట్‌లో చూడండి.',
  'Fuel order was not placed': 'ఫ్యూయల్ ఆర్డర్ ఇవ్వలేదు',
  'Not sure the order went through': 'ఆర్డర్ వెళ్లిందో లేదో ఖచ్చితంగా తెలియదు',
  'Please check the portal.': 'దయచేసి పోర్టల్ చూడండి.',
  'New tanker {tt}.': 'కొత్త ట్యాంకర్ {tt}.',
  'We are watching the portal.': 'మేము పోర్టల్‌ను గమనిస్తున్నాము.',
  'IndianOil has not run the order': 'IndianOil ఆర్డర్‌ను నడపలేదు',
  'The order ran out of time': 'ఆర్డర్ సమయం అయిపోయింది',
  'This order may be a repeat': 'ఈ ఆర్డర్ మళ్లీ ఇచ్చినది కావచ్చు',
  'We cannot follow this order': 'ఈ ఆర్డర్‌ను మేము ఫాలో చేయలేము',
  'Order {no}': 'ఆర్డర్ {no}',
  Period: 'కాలం',
  '{a} to {b}': '{a} నుండి {b} వరకు',
  'on {a}': '{a} న',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    'మొత్తం {total} లో కొత్తవి {shown} చూపిస్తున్నాము. మొత్తాలు అన్ని {total} కి సంబంధించినవి.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    'మొత్తం {total} లో కొత్తవి {shown} చూపిస్తున్నాము. కింది మొత్తాలు ఈ {shown} వాటివి.',
  'What it was': 'అది ఏమిటి',
  Amount: 'మొత్తం',
  Charged: 'ఛార్జ్ చేసినది',
  'Paid to you': 'మీకు చెల్లించినది',
  'We are looking into it': 'మేము దాన్ని చూస్తున్నాము',
  'Charged (of these {n})': 'ఛార్జ్ చేసినది (ఈ {n} లో)',
  'Paid to you (of these {n})': 'మీకు చెల్లించినది (ఈ {n} లో)',
  'Charged (all {n})': 'ఛార్జ్ చేసినది (మొత్తం {n})',
  'Paid to you (all {n})': 'మీకు చెల్లించినది (మొత్తం {n})',
  'This is not your DOD deposit amount.': 'ఇది మీ DOD డిపాజిట్ మొత్తం కాదు.',
  '{n} other entries on your account': 'మీ ఖాతాలో ఇతర ఎంట్రీలు {n}',
  '1 other entry on your account': 'మీ ఖాతాలో మరో ఎంట్రీ 1',
  '{c} charged, {r} paid to you': '{c} ఛార్జ్ చేశారు, {r} మీకు చెల్లించారు',
  '{n} other entries: {money}': 'ఇతర {n} ఎంట్రీలు: {money}',
  '1 other entry: {money}': 'ఇతర 1 ఎంట్రీ: {money}',
  Fire: 'అగ్ని ప్రమాదం',
  'Fuel spill': 'ఫ్యూయల్ ఒలికిపోవడం',
  Leak: 'లీకేజీ',
  Electrical: 'ఎలక్ట్రికల్',
  Vehicle: 'వాహనం',
  Injury: 'గాయం',
  'Security threat': 'భద్రతా ముప్పు',
  'Natural disaster': 'ప్రకృతి విపత్తు',
  Explosion: 'పేలుడు',
  Siren: 'సైరన్',
  'Chief controller': 'చీఫ్ కంట్రోలర్',
  'Site controller': 'సైట్ కంట్రోలర్',
  'Fire team': 'ఫైర్ టీమ్',
  'Medical team': 'మెడికల్ టీమ్',
  Security: 'సెక్యూరిటీ',
  'Mutual aid': 'పరస్పర సహాయం',
  'Emergency team': 'ఎమర్జెన్సీ టీమ్',
  Others: 'ఇతరాలు',
  'How fast each step started': 'ప్రతి దశ ఎంత త్వరగా మొదలైంది',
  Expected: 'అనుకున్నది',
  Actual: 'నిజంగా జరిగింది',
  'Photo 1': 'ఫోటో 1',
  'Photo 2': 'ఫోటో 2',
  'Where it stands': 'ప్రస్తుత స్థితి',
  Now: 'ఇప్పుడు',
  Next: 'తర్వాత',
  'Step {n1}': 'దశ {n1}',
  'We are checking your photos. Then we file it.':
    'మేము మీ ఫోటోలను పరిశీలిస్తున్నాము. తర్వాత దాఖలు చేస్తాము.',
  "We filed your mock drill report on IndianOil's portal.":
    'మీ మాక్ డ్రిల్ రిపోర్ట్ ను మేము IndianOil పోర్టల్ లో దాఖలు చేశాము.',
  "IndianOil's officer approves": 'IndianOil అధికారి ఆమోదిస్తారు',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil అధికారి కోసం ఎదురుచూస్తున్నాము ({day} నాటి స్థితి)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil తిప్పి పంపింది. దయచేసి ఫోటోలను చాట్ లో మళ్ళీ పంపండి.',
  'Your report arrived': 'మీ రిపోర్ట్ అందింది',
  'We checked the photos': 'మేము ఫోటోలను పరిశీలించాము',
  'Filed on the portal': 'పోర్టల్ లో దాఖలు చేశాము',
  'Level {level} drill': 'స్థాయి {level} డ్రిల్',
  'Mock drill received, checking the photos': 'మాక్ డ్రిల్ అందింది, ఫోటోలను పరిశీలిస్తున్నాము',
  'Mock drill filed, {d}{len}': 'మాక్ డ్రిల్ దాఖలు చేశాము, {d}{len}',
  'Send photos again': 'ఫోటోలను మళ్ళీ పంపండి',
  'Road permit': 'రోడ్ పర్మిట్',
  'Explosive licence': 'పేలుడు పదార్థాల లైసెన్స్',
  Insurance: 'బీమా',
  'Fitness certificate': 'ఫిట్‌నెస్ సర్టిఫికెట్',
  'Pollution (PUC)': 'కాలుష్య (PUC)',
  'Date of manufacture': 'తయారీ తేదీ',
  'days left': 'రోజులు మిగిలి ఉన్నాయి',
  'day left': 'రోజు మిగిలి ఉంది',
  'days ago': 'రోజుల క్రితం',
  'day ago': 'రోజు క్రితం',
  'Ran out': 'గడువు ముగిసింది',
  'Last day': 'చివరి రోజు',
  Papers: 'పత్రాలు',
  'ran out {fmtDays} ago': '{fmtDays} క్రితం గడువు ముగిసింది',
  'ends today': 'ఈ రోజు ముగుస్తుంది',
  'No paper is running out.': 'ఏ పత్రమూ గడువు ముగియడం లేదు.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'అధికారుల దగ్గర రెన్యూ చేయించండి. కొత్త తేదీని మేము మా రోజువారీ పరిశీలనలో చూస్తాము. ఏమీ అప్‌లోడ్ చేయనవసరం లేదు.',
  'Please send us the new paper. We will file it.':
    'దయచేసి కొత్త పత్రాన్ని మాకు పంపండి. మేము దాన్ని దాఖలు చేస్తాము.',
  'Renew it with the authority, then send us the new paper.':
    'అధికారుల దగ్గర రెన్యూ చేయించి, తర్వాత కొత్త పత్రాన్ని మాకు పంపండి.',
  'Every paper on this list has run out.': 'ఈ జాబితాలోని ప్రతి పత్రం గడువు ముగిసింది.',
  'and {more} more {n2}': 'ఇంకా {more} మరిన్ని {n2}',
  'Days counted from {fmtDay}': '{fmtDay} నుండి లెక్కించిన రోజులు',
  '+{more} more': '+{more} మరిన్ని',
  'Renew it with the authority. Nothing to upload.':
    'అధికారుల దగ్గర రెన్యూ చేయించండి. ఏమీ అప్‌లోడ్ చేయనవసరం లేదు.',
  'Papers running out (as of {fmtDay})': 'గడువు ముగియబోతున్న పత్రాలు ({fmtDay} నాటి స్థితి)',
  Pending: 'పెండింగ్',
  'Carried forward': 'తరువాతికి తీసుకెళ్లారు',
  confirmed: 'నిర్ధారించబడింది',
  'Daily target': 'రోజువారీ లక్ష్యం',
  'Confirmation screenshots': 'నిర్ధారణ స్క్రీన్షాట్లు',
  Confirmation: 'నిర్ధారణ',
  Day: 'రోజు',
  'Density register page': 'సాంద్రత రిజిస్టర్ పేజీ',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'ఆ రోజు సాంద్రత రిజిస్టర్ పేజీ యొక్క ఒక చదునైన ఫోటో, తేదీ, ప్రతి లైన్ స్పష్టంగా చదవగలిగేలా ఉండాలి.',
  'Send this register page?': 'ఈ రిజిస్టర్ పేజీని పంపాలా?',
  'Fire NOC': 'ఫైర్ NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ఫైర్ NOC లోని ప్రతి పేజీ, ఏ తేదీ వరకు చెల్లుతుందో స్పష్టంగా చదవగలిగేలా ఉండాలి.',
  'Send your fire NOC?': 'మీ ఫైర్ NOC ని పంపాలా?',
  'A document MDG asked for': 'MDG అడిగిన పత్రం',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG చెప్పిన పత్రం మొత్తాన్ని ఫ్లాట్‌గా, మంచి వెలుతురులో ఫోటో తీయండి.',
  'Send this document?': 'ఈ పత్రాన్ని పంపాలా?',
  'Explosive (PESO) licence': 'ఎక్స్‌ప్లోసివ్ (PESO) లైసెన్స్',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO లైసెన్స్ లోని ప్రతి పేజీ, అది ఎప్పటివరకు ఉందో ఆ తేదీ స్పష్టంగా కనిపించేలా.',
  'Send your explosive licence?': 'మీ ఎక్స్‌ప్లోసివ్ లైసెన్స్ పంపాలా?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'ట్రేడ్ లైసెన్స్ మొత్తం, అది ఎప్పటివరకు ఉందో ఆ తేదీ స్పష్టంగా కనిపించేలా.',
  'Send your trade licence?': 'మీ ట్రేడ్ లైసెన్స్ పంపాలా?',
  'Weights & Measures licence': 'తూనికలు & కొలతల లైసెన్స్',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'W&M లైసెన్స్ మొత్తం, అది ఎప్పటివరకు చెల్లుతుందో ఆ తేదీ స్పష్టంగా కనిపించేలా.',
  'Send your Weights & Measures licence?': 'మీ తూనికలు & కొలతల లైసెన్స్ పంపాలా?',
  'Signed calibration claim letter': 'సంతకం చేసిన క్యాలిబ్రేషన్ క్లెయిమ్ లేఖ',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG పంపిన లేఖను ప్రింట్ తీసి, యజమాని సంతకం చేసి, స్టాంప్ వేసి పంపండి — పేజీ మొత్తం, స్పష్టంగా చదవగలిగేలా.',
  'Send the signed letter?': 'సంతకం చేసిన లేఖను పంపాలా?',
  'Happy Independence Day': 'స్వాతంత్ర్య దినోత్సవ శుభాకాంక్షలు',
  'Happy Republic Day': 'గణతంత్ర దినోత్సవ శుభాకాంక్షలు',
  'Happy Diwali': 'దీపావళి శుభాకాంక్షలు',
  'Happy Holi': 'హోలీ శుభాకాంక్షలు',
  'Happy New Year': 'నూతన సంవత్సర శుభాకాంక్షలు',
  "Update today's DSR (before 10 am)": 'ఈ రోజు DSR అప్‌డేట్ చేయండి (ఉదయం 10 లోపు)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'నిన్నటి లెక్కలను ఉదయం 10 లోపు DSR పుస్తకంలో రాయండి. పేజీ మొత్తం ఫోటో పంపండి.',
  'Update density book (before 10 am)': 'సాంద్రత పుస్తకం అప్‌డేట్ చేయండి (ఉదయం 10 లోపు)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'మీరు రోజూ ఉదయం పంపే సాంద్రత రిజిస్టర్ పేజీ నుండి మేము దీన్ని చదువుతాము. ఇంకేమీ పంపవద్దు.',
  'Update stock board (by 10 am)': 'స్టాక్ బోర్డు అప్‌డేట్ చేయండి (ఉదయం 10 లోగా)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'ఉదయం స్టాక్ ను బోర్డు మీద రాయండి. ఫోటోలో బోర్డు మొత్తం, ఈ రోజు తేదీ కనిపించాలి.',
  'Fill toilet inspection sheet': 'టాయిలెట్ తనిఖీ షీట్ నింపండి',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'షీట్ ప్రింట్ తీసి, ప్రతి సమయం గడిని నింపి, సంతకం చేయండి. అన్ని వరుసలు, సంతకం కనిపించేలా ఫోటో పంపండి.',
  'Fill bathroom display sheet outside': 'బాత్రూమ్ బయట డిస్‌ప్లే షీట్ నింపండి',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'షీట్ ప్రింట్ తీసి, బాత్రూమ్ తలుపుకు అతికించి, నింపండి. తలుపు కనిపించేలా ఫోటో పంపండి.',
  'Display PESO licence number': 'PESO లైసెన్స్ నంబర్ ప్రదర్శించండి',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO లైసెన్స్ నంబర్ కస్టమర్లకు కనిపించే చోట ప్రదర్శించాలి. ఫోటోలో నంబర్ స్పష్టంగా కనిపించాలి.',
  'Display emergency number outside': 'బయట ఎమర్జెన్సీ నంబర్ ప్రదర్శించండి',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'ఎమర్జెన్సీ నంబర్ల పోస్టర్ ప్రింట్ తీసి బయట అతికించండి. గోడపై ఉన్నట్లు ఫోటో పంపండి.',
  'Keep first-aid box stocked': 'ఫస్ట్ ఎయిడ్ బాక్స్ లో సామాగ్రి ఉంచండి',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'బాక్స్ తెరిచి లోపల ఉన్నవన్నీ ఫోటో తీయండి. మందులు గడువు తీరనివి అయి ఉండాలి.',
  'Keep complaint book ready': 'ఫిర్యాదుల పుస్తకం సిద్ధంగా ఉంచండి',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'ఫిర్యాదుల పుస్తకం కౌంటర్ దగ్గర ఉండాలి. ఫోటోలో పుస్తకం మొదటి పేజీలో తెరిచి, పెట్రోల్ బంక్ పేరుతో కనిపించాలి.',
  'Keep stock variation within limit': 'స్టాక్ తేడాను పరిమితిలో ఉంచండి',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'మేము దీన్ని ఆ రోజు DSR నుండి చదువుతాము. ప్రతి ప్రొడక్ట్ అనుమతించిన తేడా లోపలే ఉండాలి.',
  'Keep DTO trade licence valid': 'DTO ట్రేడ్ లైసెన్స్ చెల్లుబాటులో ఉంచండి',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'మేము గడువు తేదీని మీ బంక్ పత్రాల నుండి చదువుతాము. దాన్ని రెన్యూ చేసి, తేదీని నింపి ఉంచండి.',
  'Keep weights & measures certificate valid': 'తూనికలు & కొలతల సర్టిఫికెట్ చెల్లుబాటులో ఉంచండి',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'మేము చెల్లుబాటు తేదీని మీ బంక్ పత్రాల నుండి చదువుతాము. దాన్ని రెన్యూ చేసి, తేదీని నింపి ఉంచండి.',
  'Upload TDS certificate to IOCL portal': 'TDS సర్టిఫికెట్ ను IOCL పోర్టల్ లో అప్‌లోడ్ చేయండి',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS సర్టిఫికెట్ ను IOCL పోర్టల్ లో అప్‌లోడ్ చేయండి. అప్‌లోడ్ అయినట్లు చూపించే పోర్టల్ పేజీని పంపండి.',
  'File subsidy & claim in SDMS': 'SDMS లో సబ్సిడీ & క్లెయిమ్ దాఖలు చేయండి',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'మీరు SDMS లో సబ్సిడీ లేదా క్లెయిమ్ దాఖలు చేసినప్పుడు, అది దాఖలైనట్లు చూపించే పేజీని పంపండి.',
  'Service the air compressor': 'ఎయిర్ కంప్రెసర్ కు సర్వీస్ చేయించండి',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'సర్వీస్ స్లిప్ ఫోటో లేదా సర్వీస్ స్టిక్కర్ ఉన్న కంప్రెసర్ ఫోటో పంపండి. తేదీ చదవగలిగేలా ఉండాలి.',
  'Clean the underground tank chamber': 'భూగర్భ ట్యాంక్ చాంబర్ శుభ్రం చేయండి',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ట్యాంక్ చాంబర్ మూత తెరిచి లోపల ఫోటో తీయండి. అది శుభ్రంగా, పొడిగా ఉండాలి.',
  'Clean the water cooler area': 'వాటర్ కూలర్ ప్రాంతం శుభ్రం చేయండి',
  'Photograph the water cooler and the floor around it after cleaning.':
    'శుభ్రం చేసిన తర్వాత వాటర్ కూలర్, దాని చుట్టూ ఉన్న నేల ఫోటో తీయండి.',
  'Clean the solar panels': 'సోలార్ ప్యానెళ్లు శుభ్రం చేయండి',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'శుభ్రం చేసిన తర్వాత సోలార్ ప్యానెళ్ల ఫోటో తీయండి. వాటిపై దుమ్ము, పక్షుల రెట్ట ఉండకూడదు.',
  'Display Servo neatly on island': 'ఐలాండ్ మీద Servo ను అందంగా ప్రదర్శించండి',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'Servo ఆయిల్స్ ను ఐలాండ్ మీద అందంగా సర్దండి. ఫోటోలో డిస్‌ప్లే మొత్తం కనిపించాలి.',
  'Register equipment complaint': 'పరికరం ఫిర్యాదు నమోదు చేయండి',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'మెషిన్, డిస్పెన్సర్ లేదా పైప్‌లైన్ లో సమస్య ఉన్నప్పుడు, మీరు నమోదు చేసిన ఫిర్యాదు ఫోటో పంపండి.',
  'Store product samples correctly': 'ఉత్పత్తి నమూనాలను సరిగ్గా భద్రపరచండి',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'ఉత్పత్తి నమూనా తీసిన తర్వాత, శాంపిల్ బాక్స్ దాని స్థానంలో భద్రపరిచిన ఫోటో పంపండి.',
  'Do tanker decantation & paperwork': 'ట్యాంకర్ డీకాంటేషన్ & పత్రాల పని చేయండి',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ప్రతి ట్యాంకర్ ఖాళీ చేసిన తర్వాత, సంతకం చేసిన డీకాంటేషన్ పత్రాల ఫోటో పంపండి.',
  'Fill mock drill on web portal': 'వెబ్ పోర్టల్ లో మాక్ డ్రిల్ నింపండి',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'MDG మీ కోసం దాఖలు చేసిన మాక్ డ్రిల్ నుండి మేము దీన్ని చదువుతాము. పంపడానికి ఏమీ లేదు.',
  'Complete safety declaration in SDMS': 'SDMS లో సేఫ్టీ డిక్లరేషన్ పూర్తి చేయండి',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'MDG ప్రతి రోజు ఫైల్ చేసే సేఫ్టీ డిక్లరేషన్ నుండి మేము దీన్ని చదువుతాము. మీరు ఏమీ పంపాల్సిన అవసరం లేదు.',
  'Declare minimum wages in SDMS': 'SDMS లో కనీస వేతనాలను డిక్లేర్ చేయండి',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS లో కనీస వేతనాల డిక్లరేషన్ నింపండి. అది సబ్మిట్ అయినట్లు చూపే పేజీని పంపండి.',
  'Declare cleanliness in SDMS': 'SDMS లో పరిశుభ్రతను డిక్లేర్ చేయండి',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS లో శుభ్రత డిక్లరేషన్ నింపండి. అది సబ్మిట్ అయినట్లు చూపే పేజీని పంపండి.',
  'Fill staff evaluation in SDMS': 'SDMS లో సిబ్బంది మూల్యాంకనం నింపండి',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS లో సిబ్బంది మూల్యాంకనం నింపండి. అది సమర్పించినట్లు చూపించే పేజీని పంపండి.',
  'Keep RO matching PESO map': 'RO ను PESO మ్యాప్ కు సరిపోయేలా ఉంచండి',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO ఆమోదించిన మ్యాప్ ను పెట్రోల్ బంక్ లో ఉంచండి. మ్యాప్ ఫోటో పంపండి; అది లేఅవుట్ కు సరిపోలాలి.',
  'Renew NH/SH road NOC': 'NH/SH రోడ్ NOC ను రెన్యూ చేయండి',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'ప్రస్తుత రోడ్ NOC ఫోటో లేదా PDF పంపండి. చెల్లుబాటు తేదీ చదవగలిగేలా ఉండాలి.',
  'Keep hydrometer/thermometer calibrated': 'హైడ్రోమీటర్/థర్మామీటర్ క్యాలిబ్రేషన్ లో ఉంచండి',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'హైడ్రోమీటర్, థర్మామీటర్ ల క్యాలిబ్రేషన్ సర్టిఫికెట్ ఫోటో లేదా PDF పంపండి.',
  'Keep insurance renewed': 'ఇన్సూరెన్స్ రెన్యూ చేసి ఉంచండి',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'ప్రస్తుత ఇన్సూరెన్స్ పత్రం ఫోటో లేదా PDF పంపండి. ముగింపు తేదీ చదవగలిగేలా ఉండాలి.',
  'Keep MDG copy at the RO': 'RO వద్ద MDG కాపీ ఉంచండి',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG కాపీని పెట్రోల్ బంక్ లో ఉంచండి. కౌంటర్ మీద లేదా ఫైల్ లో కాపీ ఉన్నట్లు ఫోటో పంపండి.',
  'Number the earthing pits': 'ఎర్తింగ్ పిట్లకు నంబర్లు వేయండి',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ప్రతి ఎర్తింగ్ పిట్ కు పెయింట్ తో నంబర్ వేయాలి. ప్రతి పిట్ ను దాని నంబర్ తో ఫోటో తీసి పంపండి.',
  'Give all staff ID cards': 'సిబ్బంది అందరికీ ID కార్డ్ లు ఇవ్వండి',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'ప్రతి సిబ్బంది ID కార్డ్ ధరించాలి. కార్డ్ లు కనిపించేలా గ్రూప్ ఫోటో పంపండి.',
  'Keep staff photos on file': 'సిబ్బంది ఫోటోలను ఫైల్ లో ఉంచండి',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'ప్రతి సిబ్బంది తాజా ఫోటోను ఫైల్ లో ఉంచండి. ఫైల్ పేజీ ఫోటో పంపండి.',
  'File DAR in SDMS': 'SDMS లో DAR దాఖలు చేయండి',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS లో వార్షిక DAR దాఖలు చేయండి. అది సమర్పించినట్లు చూపించే పేజీని పంపండి.',
  'Display trade licence copy': 'ట్రేడ్ లైసెన్స్ కాపీని ప్రదర్శించండి',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ట్రేడ్ లైసెన్స్ కాపీని ప్రదర్శించండి. గోడపై కాపీ చదవగలిగేలా కనిపించే ఫోటో పంపండి.',
  'Display GST certificate copy': 'GST సర్టిఫికెట్ కాపీని ప్రదర్శించండి',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST సర్టిఫికెట్ కాపీని ప్రదర్శించండి. గోడపై ఉన్న కాపీ స్పష్టంగా చదవగలిగేలా ఫోటోలో కనిపించాలి.',
  'Display weights & measures copy': 'తూనికలు & కొలతల కాపీని ప్రదర్శించండి',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'తూనికలు & కొలతల సర్టిఫికెట్ కాపీని ప్రదర్శించండి. గోడపై చదవగలిగేలా కనిపించే ఫోటో పంపండి.',
  'Make work permit in SDMS': 'SDMS లో వర్క్ పర్మిట్ తీసుకోండి',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'ఏదైనా రిపేర్ లేదా తవ్వకం పని ముందు, SDMS లో వర్క్ పర్మిట్ తీసుకుని ఆ పర్మిట్ పేజీని పంపండి.',
  'Keep quality & quantity kit ready': 'క్వాలిటీ & క్వాంటిటీ కిట్ సిద్ధంగా ఉంచండి',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 లీటర్ల కొలత పాత్ర, ఫిల్టర్ పేపర్, సాంద్రత కిట్ పెట్టండి. అన్నీ కనిపించేలా ఒక ఫోటో.',
  'Display safety signage': 'భద్రతా సూచన బోర్డులు పెట్టండి',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'భద్రతా పోస్టర్లు (పొగ తాగరాదు, ఇంజిన్ ఆఫ్ చేయండి, మొబైల్ వద్దు) పెట్టారు. ఫోటోలో అవి ఫోర్కోర్ట్‌లో కనిపిస్తాయి.',
  'Keep crocodile clips & bucket ready': 'క్రొకడైల్ క్లిప్పులు, బకెట్ సిద్ధంగా ఉంచండి',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'క్రొకడైల్ క్లిప్ వైర్లు, అల్యూమినియం బకెట్ సిద్ధంగా ఉంచండి. రెండూ కనిపించేలా ఒక ఫోటో.',
  'Keep tanker crocodile clips ready': 'ట్యాంకర్ క్రొకడైల్ క్లిప్పులు సిద్ధంగా ఉంచండి',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ట్యాంకర్ ఎర్తింగ్ క్లిప్ వైర్లు అన్‌లోడింగ్ చేసే చోట పెట్టి ఉన్నాయి. ఫోటోలో అవి కనిపిస్తాయి.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'పెట్రోల్ బంక్ లోని ఆటోమేషన్ లింక్ మళ్ళీ పని చేసేలా చేయండి — ఇది మీ వెండర్ సరిచేస్తారు.',
  'Approve the pending OTP on the portal.': 'పోర్టల్ లో పెండింగ్ ఉన్న OTP ని ఆమోదించండి.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'దీని గురించి మీ సేల్స్ ఆఫీసర్ తో మాట్లాడండి — బ్లాక్ వారి వైపు నుండి పెట్టబడింది.',
  'Check that every dispensing unit and tank is reporting again.':
    'ప్రతి డిస్పెన్సింగ్ యూనిట్, ట్యాంక్ మళ్ళీ రిపోర్ట్ చేస్తున్నాయో లేదో చూడండి.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'త్రైమాసిక మాక్ డ్రిల్ నిర్వహించి, పోర్టల్ లో డిక్లరేషన్ ఫైల్ చేయండి.',
  'Close the electrical audit points and upload the proof.':
    'ఎలక్ట్రికల్ ఆడిట్ పాయింట్లను పూర్తి చేసి రుజువు అప్‌లోడ్ చేయండి.',
  'Put the outlet back on automation.': 'పెట్రోల్ బంక్ ను మళ్ళీ ఆటోమేషన్ పై పెట్టండి.',
  'Counts only if completed before 10 AM.': 'ఉదయం 10 గంటల లోపు పూర్తి చేస్తేనే లెక్కలోకి వస్తుంది.',
  'per vehicle': 'ప్రతి వాహనానికి',
  'per ₹1000': '₹1000 కి',
  'per guest': 'ప్రతి అతిథికి',
  'per customer': 'ప్రతి కస్టమర్ కి',
  'per transaction': 'ప్రతి ట్రాన్సాక్షన్ కి',
  'per item': 'ప్రతి వస్తువుకి',
  'per tank': 'ప్రతి ట్యాంక్ కి',
  'per photo': 'ప్రతి ఫోటోకి',
  'Clean the sales building and driveway': 'సేల్స్ బిల్డింగ్, డ్రైవ్‌వే శుభ్రం చేయండి',
  'Clean sales building & driveway': 'సేల్స్ బిల్డింగ్, డ్రైవ్‌వే శుభ్రం',
  'Clean the DU island': 'DU ఐలాండ్ శుభ్రం చేయండి',
  'Clean DU island': 'DU ఐలాండ్ శుభ్రం',
  'Maintain the air machine': 'ఎయిర్ మెషిన్ ను చూసుకోండి',
  'Maintain air machine': 'ఎయిర్ మెషిన్ నిర్వహణ',
  'Give air service to a customer': 'కస్టమర్ కి గాలి సర్వీస్ ఇవ్వండి',
  'Give air to a vehicle': 'వాహనానికి గాలి ఇవ్వండి',
  'Clean the men’s and women’s toilets': 'పురుషుల, మహిళల టాయిలెట్లు శుభ్రం చేయండి',
  'Clean the toilets': 'టాయిలెట్లు శుభ్రం చేయండి',
  'Clean underground tank chamber': 'అండర్‌గ్రౌండ్ ట్యాంక్ చాంబర్ శుభ్రం చేయండి',
  'Clean the water cooler outside and its surroundings':
    'బయట ఉన్న వాటర్ కూలర్, దాని చుట్టుపక్కల శుభ్రం చేయండి',
  'Clean water cooler (outside)': 'వాటర్ కూలర్ శుభ్రం (బయట)',
  'Clean the water cooler from inside': 'వాటర్ కూలర్ ను లోపల నుండి శుభ్రం చేయండి',
  'Clean water cooler (inside)': 'వాటర్ కూలర్ శుభ్రం (లోపల)',
  'Clean solar panels': 'సోలార్ ప్యానెల్స్ శుభ్రం చేయండి',
  'Stay in proper uniform on the premises during duty hours':
    'డ్యూటీ సమయంలో ప్రాంగణంలో సరైన యూనిఫామ్ లో ఉండండి',
  'Proper uniform on duty': 'డ్యూటీలో సరైన యూనిఫామ్',
  'Clean uniform, shoes, I-card and cap.': 'శుభ్రమైన యూనిఫామ్, షూస్, I-కార్డ్, క్యాప్.',
  'Clean the CCTV cameras': 'CCTV కెమెరాలు శుభ్రం చేయండి',
  'Clean CCTV cameras': 'CCTV కెమెరాల శుభ్రం',
  'Clean the electric panel': 'ఎలక్ట్రిక్ ప్యానెల్ శుభ్రం చేయండి',
  'Clean electric panel': 'ఎలక్ట్రిక్ ప్యానెల్ శుభ్రం',
  'Clean and maintain all automation-related equipment':
    'ఆటోమేషన్ కి సంబంధించిన పరికరాలన్నీ శుభ్రం చేసి చూసుకోండి',
  'Clean & maintain automation equipment': 'ఆటోమేషన్ పరికరాల శుభ్రం, నిర్వహణ',
  'Clean the inverter': 'ఇన్వర్టర్ శుభ్రం చేయండి',
  'Clean inverter': 'ఇన్వర్టర్ శుభ్రం',
  'Clean and maintain the DU': 'DU ను శుభ్రం చేసి చూసుకోండి',
  'Clean & maintain DU': 'DU శుభ్రం, నిర్వహణ',
  'Maintain the green area — watering, weeding, trimming plants':
    'పచ్చని ప్రాంతాన్ని చూసుకోండి — నీళ్లు పోయడం, కలుపు తీయడం, మొక్కలు కత్తిరించడం',
  'Maintain green area': 'పచ్చని ప్రాంతం నిర్వహణ',
  'Fix a technical problem in a tap, motor or flush':
    'ట్యాప్, మోటార్ లేదా ఫ్లష్ లో సాంకేతిక సమస్యను సరిచేయండి',
  'Fix tap / motor / flush issue': 'ట్యాప్ / మోటార్ / ఫ్లష్ సమస్య సరిచేయండి',
  'Any other cleaning-related work beyond the above':
    'పైవాటికి మించి శుభ్రతకు సంబంధించిన ఇతర పని ఏదైనా',
  'Other cleaning work': 'ఇతర శుభ్రత పని',
  'Check the seals of all DUs': 'అన్ని DU ల సీళ్లు పరిశీలించండి',
  'Check all DU seals': 'అన్ని DU సీళ్ల పరిశీలన',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU సమస్యలు, నిర్వహణ చూసుకోండి — వర్షం నుండి రక్షణ, నాజిల్/హోస్ మార్చడం, ఆయిల్ లీకులు సరిచేయడం, ఫిల్టర్లు శుభ్రం చేయడం మొదలైనవి.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU నిర్వహణ (నాజిల్ / హోస్ / లీక్ / ఫిల్టర్)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'నాజిల్ నుండి ₹1000 HSD & XTRA GREEN అమ్మండి',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN అమ్మండి',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'నాజిల్ నుండి ₹1000 MS & XP-95 అమ్మండి',
  'Sell MS / XP-95': 'MS / XP-95 అమ్మండి',
  'Clean the generator inside and out and add diesel':
    'జనరేటర్ ను లోపల, బయట శుభ్రం చేసి డీజిల్ నింపండి',
  'Clean generator & add diesel': 'జనరేటర్ శుభ్రం, డీజిల్ నింపడం',
  'With an entry in the generator log book.': 'జనరేటర్ లాగ్ బుక్ లో నమోదుతో.',
  'Turn electric switches off and on daily': 'ప్రతి రోజు ఎలక్ట్రిక్ స్విచ్‌లు ఆఫ్ చేసి ఆన్ చేయండి',
  'Daily electric switch on/off': 'రోజూ ఎలక్ట్రిక్ స్విచ్ ఆన్/ఆఫ్',
  'Promptly, morning and evening.': 'సమయానికి, ఉదయం మరియు సాయంత్రం.',
  'Check and fill the battery water': 'బ్యాటరీ నీళ్లు చూసి నింపండి',
  'Check & fill battery water': 'బ్యాటరీ నీళ్ల పరిశీలన, నింపడం',
  'Do proper marshaling': 'సరిగ్గా వాహనాలను నిలపడంలో సహాయం చేయండి',
  'Proper marshaling': 'సరైన మార్షలింగ్',
  'Display Servo mobil on island': 'ఐలాండ్ పై Servo mobil ప్రదర్శన',
  'Store Servo mobil at night': 'రాత్రి Servo mobil భద్రపరచండి',
  'Welcome a guest properly': 'అతిథిని సరిగ్గా స్వాగతించండి',
  'Welcome a guest': 'అతిథికి స్వాగతం',
  'Inform the dealer and MDG Services in an emergency':
    'అత్యవసర పరిస్థితిలో డీలర్ కి, MDG Services కి తెలియజేయండి',
  'Report an emergency': 'అత్యవసర పరిస్థితి తెలియజేయండి',
  'Draw oil directly from the tanker lorry into the drum':
    'ట్యాంకర్ లారీ నుండి నేరుగా డ్రమ్ లోకి ఆయిల్ తీయండి',
  'Tanker → drum oil transfer': 'ట్యాంకర్ → డ్రమ్ ఆయిల్ మార్పిడి',
  'Accompany the freight oil with the tanker': 'ఫ్రైట్ ఆయిల్ తో పాటు ట్యాంకర్ తో వెళ్ళండి',
  'Accompany freight oil tanker': 'ఫ్రైట్ ఆయిల్ ట్యాంకర్ తో వెళ్ళడం',
  'Do a transaction on Extra Power': 'Extra Power లో ట్రాన్సాక్షన్ చేయండి',
  'Do a transaction on the swiping machine': 'స్వైపింగ్ మెషిన్ లో ట్రాన్సాక్షన్ చేయండి',
  'Swiping-machine transaction': 'స్వైపింగ్ మెషిన్ ట్రాన్సాక్షన్',
  'Sell Servo mobil (1 item)': 'Servo మొబిల్ అమ్మండి (1 వస్తువు)',
  'Sell Servo mobil': 'Servo మొబిల్ అమ్మండి',
  'Per item — litres do not matter.': 'ఒక్కో వస్తువుకు లెక్క — లీటర్లతో సంబంధం లేదు.',
  'Any other DU-related work beyond the above': 'పైవాటికి అదనంగా DU కి సంబంధించిన ఇతర పని ఏదైనా',
  'Other DU work': 'ఇతర DU పని',
  'Fill the DSR book': 'DSR రిజిస్టర్ నింపండి',
  'Fill DSR book': 'DSR రిజిస్టర్ నింపండి',
  'Fill the density book': 'సాంద్రత రిజిస్టర్ నింపండి',
  'Fill density book': 'సాంద్రత రిజిస్టర్ నింపండి',
  'Fill the toilet inspection sheet': 'వాష్‌రూమ్ తనిఖీ షీట్ నింపండి',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'ఖాతా పుస్తకం రాయండి (క్రెడిట్ & డెబిట్, లూబ్రికెంట్, డిజిటల్ పేమెంట్ మొదలైనవి)',
  'Write account book': 'ఖాతా రిజిస్టర్ రాయండి',
  'Keep the stock board updated': 'స్టాక్ బోర్డును తాజాగా ఉంచండి',
  'Update stock board': 'స్టాక్ బోర్డు అప్‌డేట్ చేయండి',
  'Deposit cash in the bank': 'బ్యాంకులో నగదు డిపాజిట్ చేయండి',
  'Deposit cash in bank': 'బ్యాంకులో నగదు డిపాజిట్ చేయడం',
  'For the whole day.': 'రోజంతా.',
  'Fill the sampling box (complete task)': 'శాంప్లింగ్ బాక్స్ నింపండి (పూర్తి పని)',
  'Fill sampling box': 'శాంప్లింగ్ బాక్స్ నింపండి',
  'Empty and refill the tanker lorry in Automation':
    'Automation లో ట్యాంకర్ లారీని ఖాళీ చేసి మళ్లీ నింపండి',
  'Automation: empty & refill tanker': 'Automation: ట్యాంకర్ ఖాళీ చేసి నింపండి',
  'Help with any problem in Automation (after dealer approval)':
    'Automation లో ఏ సమస్య వచ్చినా సహాయం చేయండి (డీలర్ అనుమతి తర్వాత)',
  'Help with an Automation issue': 'Automation సమస్యకు సహాయం చేయండి',
  'Take a manual dip of the underground tank along with the water dip':
    'భూగర్భ ట్యాంక్ మాన్యువల్ డిప్ ను వాటర్ డిప్ తో పాటు తీసుకోండి',
  'Manual dip + water dip of tank': 'ట్యాంక్ మాన్యువల్ డిప్ + వాటర్ డిప్',
  '2 points for each tank.': 'ప్రతి ట్యాంక్ కి 2 పాయింట్లు.',
  'Report an emergency (major)': 'అత్యవసర పరిస్థితిని (పెద్దది) తెలియజేయండి',
  'Do all the paperwork for the tanker lorry': 'ట్యాంకర్ లారీ పత్రాల పని అంతా చేయండి',
  'Tanker paperwork': 'ట్యాంకర్ పత్రాలు',
  'Take the density of the tanker lorry': 'ట్యాంకర్ లారీ సాంద్రత తీసుకోండి',
  'Take tanker density': 'ట్యాంకర్ సాంద్రత తీసుకోండి',
  'Any other office-related work beyond the above':
    'పైవాటికి అదనంగా ఆఫీస్ కి సంబంధించిన ఇతర పని ఏదైనా',
  'Other office work': 'ఇతర ఆఫీస్ పని',
  'Do the customer-attendant accounting (24-hour point)':
    'కస్టమర్-అటెండెంట్ లెక్కలు చేయండి (24 గంటల పాయింట్)',
  'Customer-attendant accounting': 'కస్టమర్-అటెండెంట్ లెక్కలు',
  'Shake out the tanker lorry when empty': 'ఖాళీ అయిన ట్యాంకర్ లారీని దులపండి',
  'Shake out empty tanker': 'ఖాళీ ట్యాంకర్ దులపండి',
  'Take the tanker lorry dip (checking water dip too)':
    'ట్యాంకర్ లారీ డిప్ తీసుకోండి (వాటర్ డిప్ కూడా చూడండి)',
  'Take tanker dip (water + product)': 'ట్యాంకర్ డిప్ తీసుకోండి (వాటర్ + ప్రొడక్ట్)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'వాటర్, ప్రొడక్ట్ డిప్ ను మేనేజర్ తో నమోదు చేయించి, ఆఫీస్ రికార్డ్ ఉండేలా చూడండి.',
  'Do the safety check of the tanker lorry': 'ట్యాంకర్ లారీ భద్రత తనిఖీ చేయండి',
  'Tanker safety check': 'ట్యాంకర్ భద్రత తనిఖీ',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ట్యాంకర్ లారీని ఖాళీ చేసేటప్పుడు క్రొకడైల్ క్లిప్ పెట్టి, తర్వాత తీసి భద్రపరచండి',
  'Crocodile clip on/off (tanker)': 'క్రొకడైల్ క్లిప్ పెట్టడం/తీయడం (ట్యాంకర్)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ట్యాంకర్ లారీని ఖాళీ చేసేటప్పుడు ఫెన్సింగ్ చైన్ పెట్టి, తర్వాత తీసి భద్రపరచండి',
  'Fencing chain on/off (tanker)': 'ఫెన్సింగ్ చైన్ పెట్టడం/తీయడం (ట్యాంకర్)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ట్యాంకర్ లారీ ఈ-లాక్ తెరవడంలో సమస్య వచ్చినప్పుడు సహాయం చేయండి',
  'Help open tanker e-lock': 'ట్యాంకర్ ఈ-లాక్ తెరవడానికి సహాయం చేయండి',
  'Do any paint-related work inside the petrol pump':
    'పెట్రోల్ బంక్ లోపల పెయింట్ కి సంబంధించిన ఏ పని అయినా చేయండి',
  'Paint work in the pump': 'బంక్ లో పెయింట్ పని',
  'Park vehicles properly inside the petrol pump':
    'పెట్రోల్ బంక్ లోపల వాహనాలను సరిగ్గా పార్క్ చేయండి',
  'Park vehicles properly': 'వాహనాలను సరిగ్గా పార్క్ చేయండి',
  'Do electric work': 'కరెంటు పని చేయండి',
  'Electric work': 'కరెంటు పని',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'క్రెడిట్ కస్టమర్లందరికీ వారి క్రెడిట్ స్థితిని తెలియజేయండి (SMS, WhatsApp లేదా కాల్ ద్వారా)',
  'Inform credit customer of balance': 'క్రెడిట్ కస్టమర్ కి బ్యాలెన్స్ తెలియజేయండి',
  'Add a new customer': 'కొత్త కస్టమర్ ను చేర్చండి',
  'Make the morning breakfast': 'ఉదయం టిఫిన్ తయారు చేయండి',
  'Make morning breakfast': 'ఉదయం టిఫిన్ చేయండి',
  'Help make the roti for breakfast': 'టిఫిన్ కోసం రొట్టెలు చేయడంలో సహాయం చేయండి',
  'Help make breakfast roti': 'టిఫిన్ రొట్టెలు చేయడంలో సహాయం చేయండి',
  'Make the afternoon meal (lunch)': 'మధ్యాహ్న భోజనం తయారు చేయండి',
  'Make lunch': 'మధ్యాహ్న భోజనం చేయండి',
  'Make the night meal (dinner)': 'రాత్రి భోజనం తయారు చేయండి',
  'Make dinner': 'రాత్రి భోజనం చేయండి',
  'Help make the roti at night': 'రాత్రి రొట్టెలు చేయడంలో సహాయం చేయండి',
  'Help make dinner roti': 'రాత్రి భోజనం రొట్టెలు చేయడంలో సహాయం చేయండి',
  'Wash the kitchen utensils': 'వంటగది పాత్రలు కడగండి',
  'Wash kitchen utensils': 'వంటగది పాత్రలు కడగండి',
  'Wash the guest utensils': 'అతిథుల పాత్రలు కడగండి',
  'Wash guest utensils': 'అతిథుల పాత్రలు కడగండి',
  'Bring the kitchen supplies from the market': 'వంటగది సామాను మార్కెట్ నుండి తీసుకురండి',
  'Bring kitchen supplies': 'వంటగది సామాను తీసుకురండి',
  'Drive the vehicle to the refinery, bring the load and return':
    'వాహనాన్ని రిఫైనరీకి నడిపి, లోడ్ తీసుకుని తిరిగి రండి',
  'Drive to refinery for load': 'లోడ్ కోసం రిఫైనరీకి వాహనం నడపండి',
  'Accompany the tanker to the refinery for the load and return':
    'లోడ్ కోసం ట్యాంకర్ తో పాటు రిఫైనరీకి వెళ్లి తిరిగి రండి',
  'Accompany tanker for refinery load': 'రిఫైనరీ లోడ్ కోసం ట్యాంకర్ తో వెళ్లండి',
  'Help when the vehicle breaks down': 'వాహనం చెడిపోయినప్పుడు సహాయం చేయండి',
  'Help with a vehicle breakdown': 'వాహనం చెడిపోతే సహాయం చేయండి',
  'Do some work on the vehicle to keep it from breaking down':
    'వాహనం చెడిపోకుండా ఉండేందుకు కొంత పని చేయండి',
  'Preventive work on the vehicle': 'వాహనానికి ముందస్తు నిర్వహణ పని',
  'Sell oil at the petrol pump from the mobile dispenser':
    'పెట్రోల్ బంక్ లో మొబైల్ డిస్పెన్సర్ నుండి ఆయిల్ అమ్మండి',
  'Sell oil from mobile dispenser': 'మొబైల్ డిస్పెన్సర్ నుండి ఆయిల్ అమ్మండి',
  'Help when the mobile dispenser has any kind of fault':
    'మొబైల్ డిస్పెన్సర్ లో ఏ రకమైన లోపం వచ్చినా సహాయం చేయండి',
  'Help with a mobile dispenser fault': 'మొబైల్ డిస్పెన్సర్ లోపానికి సహాయం చేయండి',
  'Load oil into the mobile dispenser': 'మొబైల్ డిస్పెన్సర్ లో ఆయిల్ నింపండి',
  'Load oil into mobile dispenser': 'మొబైల్ డిస్పెన్సర్ లో ఆయిల్ నింపండి',
  'Update the mobile dispenser accounts': 'మొబైల్ డిస్పెన్సర్ లెక్కలు అప్‌డేట్ చేయండి',
  'Update mobile dispenser accounts': 'మొబైల్ డిస్పెన్సర్ లెక్కలు అప్‌డేట్ చేయండి',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'మొబైల్ డిస్పెన్సర్ టోటలైజర్ రీడింగ్ ను WhatsApp లో షేర్ చేయండి',
  'Share totalizer reading on WhatsApp': 'టోటలైజర్ రీడింగ్ ను WhatsApp లో షేర్ చేయండి',
  "Clean the mobile dispenser's filter": 'మొబైల్ డిస్పెన్సర్ ఫిల్టర్ ను శుభ్రం చేయండి',
  'Clean mobile dispenser filter': 'మొబైల్ డిస్పెన్సర్ ఫిల్టర్ శుభ్రం చేయండి',
  'Go to another place and deliver oil from the mobile dispenser':
    'వేరే చోటికి వెళ్లి మొబైల్ డిస్పెన్సర్ నుండి ఆయిల్ డెలివరీ చేయండి',
  'Deliver oil off-site by mobile dispenser': 'మొబైల్ డిస్పెన్సర్ ద్వారా బయటి చోట ఆయిల్ డెలివరీ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'పరిమితి దాటిన పాజిటివ్ తేడా: ల్యాబ్ పరీక్ష కోసం శాంపిల్స్ తీసుకుంటారు, అన్ని ప్రొడక్ట్ల అమ్మకాలు, సరఫరాలు వెంటనే నిలిపివేస్తారు.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'పరిమితి దాటిన నెగటివ్ తేడా: పరీక్ష కోసం శాంపిల్స్ తీసుకుంటారు, డీలర్ వివరణ కోరతారు; అది సంతృప్తికరంగా లేకపోతే సరఫరా నిలిపివేస్తారు.',
  'HIGH SPEED DIESEL': 'హై స్పీడ్ డీజిల్ (HIGH SPEED DIESEL)',
  'MOTOR SPIRIT': 'మోటార్ స్పిరిట్ (MOTOR SPIRIT)',
  XTRAPREMIUM: 'ఎక్స్‌ట్రాప్రీమియం (XTRAPREMIUM)',
  XTRAGREEN: 'ఎక్స్‌ట్రాగ్రీన్ (XTRAGREEN)',
  SPEED: 'స్పీడ్ (SPEED)',
  English: 'ఇంగ్లీష్',
  'What do I need to do now?': 'నేను ఇప్పుడు ఏమి చేయాలి?',
  'Where has my setup reached?': 'నా సెటప్ ఎక్కడి వరకు వచ్చింది?',
  'When will my services start?': 'నా సర్వీసులు ఎప్పుడు మొదలవుతాయి?',
  'When will I get my first report?': 'నాకు మొదటి రిపోర్ట్ ఎప్పుడు వస్తుంది?',
  'Where do I enter my login?': 'నా లాగిన్ ను ఎక్కడ ఎంటర్ చేయాలి?',
  'Where do I fill in the bill name and address?': 'బిల్లు పేరు, చిరునామా ఎక్కడ నింపాలి?',
  'What is the current stock?': 'ప్రస్తుత స్టాక్ ఎంత ఉంది?',
  'Acknowledge my TT': 'నా TT ని అక్నాలెడ్జ్ చేయండి',
  'Create indent': 'ఇండెంట్ రూపొందించండి',
  'Which of my services are running?': 'నా సర్వీసులలో ఏవి నడుస్తున్నాయి?',
  'How far from a highway junction must a pump be?':
    'పెట్రోల్ బంక్ హైవే జంక్షన్ నుండి ఎంత దూరంలో ఉండాలి?',
  'How much land does a pump need?': 'పెట్రోల్ బంక్ కి ఎంత భూమి కావాలి?',
  'Which licences are needed?': 'ఏ లైసెన్సులు కావాలి?',
  'How does dealer selection work?': 'డీలర్ ఎంపిక ఎలా జరుగుతుంది?',
  'What does it cost to build a pump?': 'పెట్రోల్ బంక్ కట్టడానికి ఎంత ఖర్చవుతుంది?',
  'What does PESO approve?': 'PESO దేనికి ఆమోదం ఇస్తుంది?',
  'Credit & DOD Monitoring': 'క్రెడిట్ & DOD పర్యవేక్షణ',
  'Custom request': 'ప్రత్యేక అభ్యర్థన',
  'Daily Sales Report': 'రోజువారీ అమ్మకాల రిపోర్ట్',
  'Inspection Reports': 'తనిఖీ రిపోర్టులు',
  'IRAS shift data': 'IRAS షిఫ్ట్ డేటా',
  'BPCL day readings': 'BPCL రోజు రీడింగులు',
  'HPCL day readings': 'HPCL రోజు రీడింగులు',
  'HPCL account and orders': 'HPCL ఖాతా, ఆర్డర్లు',
  'HPCL inspection reports': 'HPCL తనిఖీ రిపోర్టులు',
  'TT Density': 'TT సాంద్రత',
  'Tanker documents': 'ట్యాంకర్ పత్రాలు',
  'Water ingress testing': 'నీరు చేరడం పరీక్ష',
  'Calibration subsidy claim': 'కాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్',
  'DU OTP acknowledgement': 'DU OTP అంగీకారం',
  'Mock drill report': 'మాక్ డ్రిల్ రిపోర్ట్',
  'TT acknowledgement': 'TT అక్నాలెడ్జ్‌మెంట్',
  'Fuel orders': 'ఫ్యూయల్ ఆర్డర్లు',
  'Stock check': 'స్టాక్ పరిశీలన',
  Complaints: 'ఫిర్యాదులు',
  'Work permits': 'వర్క్ పర్మిట్లు',
  'Forgot SDMS password': 'SDMS పాస్వర్డ్ మర్చిపోయారా',
  'Forgot old SDMS password': 'పాత SDMS పాస్వర్డ్ మర్చిపోయారా',
  'Forgot IRAS password': 'IRAS పాస్వర్డ్ మర్చిపోయారా',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'ఆ రోజు అమ్మకాలు, ట్యాంకుల్లో ఉన్న స్టాక్, రెండు షీట్లుగా ప్రతి రోజూ',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil ఖాతాకు ఎంత చేరాలి, ఏ తేదీలోగా',
  'the tank water checks, kept up to date on time':
    'ట్యాంక్ నీటి పరీక్షలు, సమయానికి తాజాగా నమోదు చేసి ఉంచడం',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ప్రతి కొత్త ట్యాంకర్ సాంద్రత, మీ చాట్ లో టీమ్ పంపిన నోట్ నుండి తెరుచుకునే రిపోర్ట్ గా',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'మీ ట్యాంకర్ పత్రాలు, అంటే రోడ్ పర్మిట్, ఇన్సూరెన్స్, లైసెన్సులు, అన్నీ ఒకే చోట ఉంచుతాము; వాటిలో ఏదైనా అయిపోవడానికి ముందు మీ చాట్ లో హెచ్చరిక వస్తుంది',
  'whether supply to the pump is open, and what to do if it stops':
    'పెట్రోల్ బంక్ కి సరఫరా తెరిచి ఉందా లేదా, ఆగితే ఏమి చేయాలి',
  "the pump's inspection reports, kept in one place":
    'పెట్రోల్ బంక్ తనిఖీ రిపోర్టులు, ఒకే చోట ఉంచడం',
  'when to order the next tanker, planned a few days ahead':
    'తర్వాతి ట్యాంకర్ ఎప్పుడు ఆర్డర్ చేయాలి, కొన్ని రోజుల ముందే ప్లాన్ చేసి',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'సమ్మతి ఇచ్చిన సందర్శకుల సంతృప్తికరమైన Darpan స్పందనలు, మ్యాప్ చేసిన పెట్రోల్ బంక్ పేజీకి సబ్మిట్ అవుతాయి',
  'the readings of every shift, which the daily sales report is built from':
    'ప్రతి షిఫ్ట్ రీడింగులు, వీటితోనే రోజువారీ అమ్మకాల రిపోర్ట్ తయారవుతుంది',
  "the day's meter and tank readings, which the daily sales report is built from":
    'ఆ రోజు మీటర్, ట్యాంక్ రీడింగులు, వీటితోనే రోజువారీ అమ్మకాల రిపోర్ట్ తయారవుతుంది',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL పెట్రోల్ బంక్ కి చెందిన ఒక రోజు మీటర్, ట్యాంక్ రీడింగులు, వీటితోనే రోజువారీ అమ్మకాల రిపోర్ట్ తయారవుతుంది',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'పెట్రోల్ బంక్ HPCL కి ఎంత బాకీ ఉంది, దానిపై HPCL వేసిన వడ్డీ, HPCL కి అందిన పేమెంట్లు, ప్రతి ఫ్యూయల్ ఆర్డర్ ఏ స్థితిలో ఉంది',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL పెట్రోల్ బంక్ QA తనిఖీ రిపోర్టులు, ఒకే చోట ఉంచడం',
  'any other piece of work the owner asks MDG for': 'యజమాని MDG ని అడిగే ఇతర ఏ పని అయినా',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'ఏటా వచ్చే కాలిబ్రేషన్ సబ్సిడీ, యజమాని తరపున IndianOil నుండి క్లెయిమ్ చేయడం',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'రెండు ఫోటోలు, ప్రాక్టీస్ చేసిన అత్యవసర పరిస్థితి రకం ఆధారంగా, యజమాని తరపున IndianOil పోర్టల్ లో నమోదు చేసే అత్యవసర మాక్ డ్రిల్ రిపోర్ట్',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'యజమాని కోసం IndianOil డీలర్ డిక్లరేషన్లను అప్ టు డేట్ గా ఉంచుతాము: రోజువారీ సేఫ్టీ డిక్లరేషన్, రెండు ఫోటోలతో వారానికోసారి వాష్ రూమ్ శుభ్రత డిక్లరేషన్, ఒక్కసారి నింపే స్టాండర్డ్ ఫారం; ఒక్కసారి నింపే Branded Fuels ఫారం ఇంకా ఖాళీగా ఉంటే MDG టీమ్ కి తెలియజేస్తాము',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'చాట్ లో చదివి వినిపించిన ఆర్డర్ కి యజమాని అవును అన్న తర్వాత, యజమాని తరపున IndianOil పోర్టల్ లో పెట్టే ఫ్యూయల్ ఆర్డర్లు (ఇండెంట్లు), ప్రతి ఆర్డర్ ను ట్రాక్ చేస్తూ, ట్యాంకర్ కేటాయించిన క్షణమే దాని నంబర్, షిప్‌మెంట్ సమయంతో సహా యజమానులకు, మేనేజర్ కు చాట్ లో చెప్పడం',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'యజమాని లేదా మేనేజర్ చాట్ లో అడిగినప్పుడల్లా IRAS నుండి చదివిన ప్రతి ట్యాంక్ లో ఇప్పుడున్న ఇంధనం, ప్రతి ట్యాంక్, దాని లీటర్లు, రీడింగ్ సమయంతో రిపోర్ట్ గా చూపడం, అది చాట్ లో టీమ్ నోట్ నుండి తెరుచుకుంటుంది',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'యజమాని లేదా మేనేజర్ చాట్ లో అడిగినప్పుడు, యజమాని తరపున పోర్టల్ లో IndianOil ఎలక్ట్రికల్ ఆడిట్ లోని ఓపెన్ పాయింట్లను మూసివేయడం: ప్రతి పాయింట్ ను పాటించినట్లుగా గుర్తించి, తీసుకున్న చర్యను పూర్తయినట్లు నమోదు చేసి, సేవ్ చేసి, సబ్మిట్ చేసి, ఏమి ఫైల్ చేశామో చాట్ లో చెప్పడం',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'పెట్రోల్ బంక్ లో ఏదైనా చెడిపోతే, కార్డ్ మెషిన్, ఆటోమేషన్, డిస్పెన్సర్ లేదా మరో సదుపాయం, మీ మాటల్లో చాట్ లో చెప్పడం, మీరు అవును అన్న తర్వాత IndianOil పోర్టల్ లో ఫైల్ చేయడం, అడుగడుగునా అనుసరించడం, అది మళ్ళీ పని చేస్తోందని మీరు చెప్పినప్పుడు మూసివేయడం',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'ఇంజినీర్ పంప్ దగ్గర పని మొదలుపెట్టే ముందు కావలసిన వర్క్ పర్మిట్, చాట్ నుండి SDMS లో ఇస్తాము: ఎవరు వచ్చారో, దేనికో చెప్పండి, MDG IndianOil ఫారం నింపుతుంది, మీ లెటర్ హెడ్ పై అధికార లేఖ రాస్తుంది, మీకు పర్మిట్ PDF పంపుతుంది, పని అయిపోయిందని మీరు చెప్పగానే దాన్ని మూసివేస్తుంది',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil పాత పాస్వర్డ్ గడువు ముగించినప్పుడు కొత్త SDMS పాస్వర్డ్, యజమాని ఫోన్ కి వచ్చే OTP తో సెట్ చేస్తాము',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'పాత SDMS లాగిన్ (IndianOil Business Login) కి కొత్త పాస్వర్డ్, యజమాని ఫోన్ కి వచ్చే OTP తో సెట్ చేస్తాము',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'యజమాని IRAS పాస్వర్డ్ మర్చిపోయినప్పుడు కొత్త పాస్వర్డ్, యజమాని ఫోన్ కి వచ్చే OTP తో సెట్ చేస్తాము',
  'We have your message': 'మీ మెసేజ్ మాకు అందింది',
  'We are looking at it': 'మేము దాన్ని చూస్తున్నాము',
  'update by {when}': '{when} లోగా అప్‌డేట్',
  'We will look at this from 9 am': 'మేము దీన్ని ఉదయం 9 గంటల నుండి చూస్తాము',
  'We are on it · update by {when}': 'మేము దీని మీద ఉన్నాము · {when} లోగా అప్‌డేట్',
  'Taking a little longer than we said': 'మేము చెప్పిన దానికంటే కొంచెం ఎక్కువ సమయం పడుతోంది',
  'Done ✓': 'పూర్తయింది ✓',
  "Send yesterday's DSR again": 'నిన్నటి DSR ను మళ్ళీ పంపండి',
  'How much diesel did we sell today?': 'ఈ రోజు మనం ఎన్ని లీటర్ల డీజిల్ అమ్మాము?',
  'How much variation is there in diesel?': 'డీజిల్ లో ఎంత తేడా ఉంది?',
  'How much due do I have to pay today?': 'ఈ రోజు నేను ఎంత బాకీ చెల్లించాలి?',
  'How much DOD is left?': 'DOD ఎంత మిగిలి ఉంది?',
  'How much of my credit limit is left?': 'నా క్రెడిట్ పరిమితిలో ఎంత మిగిలింది?',
  'Place a load of 12 KL HSD': '12 KL HSD లోడ్ ఆర్డర్ ఇవ్వండి',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'రేపటికి 8 KL డీజిల్, 4 KL పెట్రోల్ ఆర్డర్ ఇవ్వండి',
  'Cancel this order': 'ఈ ఆర్డర్ ను రద్దు చేయండి',
  'How much stock do I have?': 'నా దగ్గర ఎంత స్టాక్ ఉంది?',
  'How much diesel is left in the tank?': 'ట్యాంక్ లో ఎంత డీజిల్ మిగిలి ఉంది?',
  'What does the load plan say?': 'లోడ్ ప్లాన్ ఏమి చెబుతోంది?',
  'Show me the tanker plan for the next few days': 'రాబోయే కొన్ని రోజుల ట్యాంకర్ ప్లాన్ చూపించండి',
  'Is my supply open or stopped?': 'నా సరఫరా తెరిచి ఉందా లేదా ఆగిపోయిందా?',
  'How many of today’s tank water checks are recorded?':
    'ఈ రోజు ట్యాంక్ నీటి పరీక్షలలో ఎన్ని నమోదయ్యాయి?',
  'Washroom cleanliness': 'వాష్‌రూమ్ పరిశుభ్రత',
  'MDG & Customer Service Standard': 'MDG & కస్టమర్ సర్వీస్ స్టాండర్డ్',
  'Branded fuels': 'బ్రాండెడ్ ఫ్యూయల్స్',
  'Dealer commission paid': 'డీలర్ కమిషన్ చెల్లించారు',
  'Licence fee (SSLF) recovered': 'లైసెన్స్ ఫీజు (SSLF) వసూలు చేశారు',
  'Xtra Power machine monthly rental': 'Xtra Power మెషిన్ నెలవారీ అద్దె',
  'K0 merchant consent charge': 'K0 మర్చంట్ సమ్మతి ఛార్జీ',
  'Machinery lease / rental charge': 'యంత్రాల లీజు / అద్దె ఛార్జీ',
  'Site modernisation EMI recovered': 'సైట్ ఆధునికీకరణ EMI వసూలైంది',
  'Corpus fund EMI recovered': 'కార్పస్ ఫండ్ EMI వసూలైంది',
  'Fleet card settlement reversed': 'ఫ్లీట్ కార్డ్ సెటిల్‌మెంట్ రివర్స్ అయింది',
  'SHORT {n}': 'తక్కువ {n}',
  SHORT: 'తక్కువ',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP అక్నాలెడ్జ్‌మెంట్',
  'SUPPLY IS STOPPED': 'సప్లై ఆగిపోయింది',
  'ACKNOWLEDGEMENT PENDING': 'అక్నాలెడ్జ్‌మెంట్ పెండింగ్ లో ఉంది',
  'RO SUPPLY STATUS': 'RO సరఫరా స్థితి',
  'PENDING WORK': 'పెండింగ్ పని',
  '{n1} NOT CLEAR': '{n1} క్లియర్ కాలేదు',
  'ALL CLEAR': 'అన్నీ క్లియర్',
  'STATUS UNCLEAR': 'స్థితి స్పష్టంగా లేదు',
  'TANKER DENSITY': 'ట్యాంకర్ సాంద్రత',
  'TANKER NUMBER': 'ట్యాంకర్ నంబర్',
  INVOICE: 'ఇన్వాయిస్',
  DENSITY: 'సాంద్రత',
  'WATER INGRESS TESTING': 'నీరు చేరిక పరీక్ష',
  COMPLIANCE: 'నిబంధనల పాలన',
  'WINDOWS RECORDED': 'నమోదైన విండోలు',
  MISSED: 'మిస్ అయినవి',
  'OPERATING HOURS': 'పని వేళలు',
  'LAST CHECKED': 'చివరిగా పరిశీలించినది',
  'TIME SLOT': 'సమయ స్లాట్',
  'WATER INGRESS': 'నీరు చేరిక',
  'UPDATED ON': 'అప్‌డేట్ చేసిన తేదీ',
  'SAFETY DECLARATION': 'భద్రత డిక్లరేషన్',
  'WASHROOM CLEANLINESS': 'వాష్‌రూమ్ శుభ్రత',
  'EMERGENCY NUMBERS': 'అత్యవసర నంబర్లు',
  'OTHER MOVEMENTS': 'ఇతర కదలికలు',
  'ON PORTAL': 'పోర్టల్ లో ఉంది',
  FILED: 'దాఖలు చేసింది',
  'Add your manager': 'మీ మేనేజర్‌ను చేర్చండి',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'మీ టీమ్ లో మీ మేనేజర్ ను పేరు, మొబైల్ నంబర్, తాత్కాలిక పాస్వర్డ్ తో చేర్చండి; మొదటిసారి సైన్ ఇన్ చేసినప్పుడు వారు తమ సొంత పాస్వర్డ్ ను ఎంచుకుంటారు. ఒక పెట్రోల్ బంక్ కి ఒకరి కంటే ఎక్కువ మంది మేనేజర్లు ఉండవచ్చు.',
  'Adding your manager': 'మీ మేనేజర్‌ను చేరుస్తున్నాము',
  'Settings, then Your team': 'సెట్టింగ్స్, ఆ తర్వాత మీ టీమ్',
  'Name, mobile, temporary password': 'పేరు, మొబైల్, తాత్కాలిక పాస్వర్డ్',
  'The manager signs in': 'మేనేజర్ లాగిన్ అవుతారు',
  'Choosing a new password': 'కొత్త పాస్వర్డ్ ఎంచుకోవడం',
  'The manager chat': 'మేనేజర్ చాట్',
  'More than one manager': 'ఒకరి కంటే ఎక్కువ మేనేజర్లు',
  'Any question': 'ఏ ప్రశ్న అయినా',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'రోజువారీ యాప్ పరిచయం: ఈ రోజు పేజీ, మూడు బటన్లు, మా టీమ్‌తో మీ చాట్, సెటప్ స్ట్రిప్, ప్రశ్నలు అడగడం, ఫోటో పంపండి బటన్, రిపోర్ట్ బటన్, రిపోర్ట్స్ బటన్, సెట్టింగ్స్, భాగస్వామిని చేర్చడం.',
  Welcome: 'స్వాగతం',
  'The app opens on Today': 'యాప్ ఈ రోజు పేజీలో తెరుచుకుంటుంది',
  'The three buttons at the bottom': 'కింద ఉన్న మూడు బటన్లు',
  'Chat: straight to our team': 'చాట్: నేరుగా మా టీమ్‌కి',
  'The strip at the top and the setup video': 'పైన ఉన్న స్ట్రిప్, సెటప్ వీడియో',
  'Type or speak': 'టైప్ చేయండి లేదా మాట్లాడండి',
  'When you need a person, and where your question stands':
    'మీకు మనిషి అవసరమైనప్పుడు, మీ ప్రశ్న ఏ స్థితిలో ఉందో',
  'When MDG asks you for something': 'MDG మిమ్మల్ని ఏదైనా అడిగినప్పుడు',
  'The report button': 'రిపోర్ట్ బటన్',
  'The Reports button and your pump today': 'రిపోర్ట్స్ బటన్, ఈ రోజు మీ పెట్రోల్ బంక్',
  Settings: 'సెట్టింగ్స్',
  'Add your partner as another owner': 'మీ భాగస్వామిని మరొక యజమానిగా చేర్చండి',
  'Name, mobile and password, then send the invite':
    'పేరు, మొబైల్, పాస్వర్డ్ ఇచ్చి, ఆ తర్వాత ఆహ్వానం పంపండి',
  'In short': 'క్లుప్తంగా',
  'Reports and chat basics': 'రిపోర్ట్స్, చాట్ ప్రాథమిక అంశాలు',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'రోజువారీ చాట్ ప్రాథమిక అంశాలు: రిపోర్ట్ బటన్, షేర్, పాత రిపోర్ట్స్, మీరు పంపిన ఫోటోలు, సెర్చ్, వాయిస్ నోట్స్, క్యాప్షన్‌తో ఫోటో లేదా పేపర్, చాట్ పేరు కింద ఉన్న లైన్.',
  'The report button: opens in the app': 'రిపోర్ట్ బటన్: యాప్‌లోనే తెరుచుకుంటుంది',
  'Share and Close': 'షేర్, క్లోజ్',
  'Older reports: the Reports button': 'పాత రిపోర్ట్స్: రిపోర్ట్స్ బటన్',
  'Photos you sent: media, links and docs': 'మీరు పంపిన ఫోటోలు: మీడియా, లింకులు, డాక్స్',
  'Find by a word: Search': 'ఒక పదంతో వెతకండి: సెర్చ్',
  'A voice note: hold the mic': 'వాయిస్ నోట్: మైక్ నొక్కి పట్టుకోండి',
  'A voice note, hands-free: tap the mic once':
    'వాయిస్ నోట్, చేతులు ఖాళీగా: మైక్ ఒక్కసారి నొక్కండి',
  'A photo or a paper, with a caption': 'ఫోటో లేదా పేపర్, క్యాప్షన్‌తో',
  'Where your question stands: the line under the name':
    'మీ ప్రశ్న ఏ స్థితిలో ఉంది: పేరు కింద ఉన్న లైన్',
  'If you get stuck, write in the chat': 'ఇబ్బంది అయితే, చాట్‌లో రాయండి',
  'Just three steps': 'కేవలం మూడు అడుగులు',
  'Install the app': 'యాప్ ఇన్‌స్టాల్ చేయండి',
  'First time: register': 'మొదటిసారి: రిజిస్టర్ చేసుకోండి',
  'Already registered: sign in': 'ఇప్పటికే నమోదు చేసుకున్నారా: సైన్ ఇన్ చేయండి',
  'Forgot your password?': 'పాస్వర్డ్ మర్చిపోయారా?',
  'Press Sign in': 'సైన్ ఇన్ నొక్కండి',
  'Allow notifications': 'నోటిఫికేషన్లను అనుమతించండి',
  'The app is running': 'యాప్ నడుస్తోంది',
  'If you need help': 'మీకు సహాయం కావాలంటే',
  'Send your last inspection report': 'మీ చివరి తనిఖీ రిపోర్ట్ పంపండి',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL బంకులు: లాగిన్ తర్వాత, చివరి తనిఖీ రిపోర్ట్ కోసం MDG చాట్ లో అడుగుతుంది. ఏ పేజీ, దాన్ని ఫోటోలుగా లేదా PDF గా ఎలా పంపాలి, అది తిరిగి వస్తే ఏమి చేయాలి, అది అందిన తర్వాతే సేవలు ఎందుకు మొదలవుతాయి',
  'After the HPCL login, MDG asks for the report': 'HPCL లాగిన్ తర్వాత, MDG రిపోర్ట్ అడుగుతుంది',
  'The paper HPCL’s officer gave you': 'HPCL అధికారి మీకు ఇచ్చిన పేపర్',
  'The page with the date, time, meters and tanks': 'తేదీ, సమయం, మీటర్లు, ట్యాంక్లు ఉన్న పేజీ',
  'Send photo, or Choose file for a PDF': 'ఫోటో పంపండి, లేదా PDF కోసం ఫైల్ ఎంచుకోండి',
  'The whole page, a clear photo; + for more pages':
    'పూర్తి పేజీ, స్పష్టమైన ఫోటో; మరిన్ని పేజీలకు +',
  'Sent, MDG is checking': 'పంపాము, MDG పరిశీలిస్తోంది',
  'The services start only after the report': 'రిపోర్ట్ తర్వాతే సేవలు మొదలవుతాయి',
  'We remind you; ask anything in the chat': 'మేము గుర్తు చేస్తాము; చాట్‌లో ఏదైనా అడగండి',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG చాట్‌లో Kavach పని ఫోటో అడుగుతుంది: ఫోటో పంపండి నొక్కండి, స్పష్టమైన ఫోటో తీయండి, MDG టీమ్ దాన్ని పరిశీలించి, ఏదైనా లేకపోతే కారణంతో తిరిగి పంపుతుంది.',
  'MDG asks for the photo here': 'MDG ఫోటోను ఇక్కడ అడుగుతుంది',
  'How to take a clear photo': 'స్పష్టమైన ఫోటో ఎలా తీయాలి',
  "MDG's team checks it": 'MDG టీమ్ దాన్ని పరిశీలిస్తుంది',
  'If something is missing': 'ఏదైనా లేకపోతే',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: పెట్రోల్ బంక్ ప్రారంభించడానికి సహాయం',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "పెట్రోల్ బంక్ పెట్టాలని అనుకుంటున్నారా? యాప్ ను పొందడం, 'నేను పెట్రోల్ బంక్ ప్రారంభించాలనుకుంటున్నాను' ఎంచుకోవడం, చిన్న ఫారం, నెలకు ₹199 + GST ప్లాన్ (పేమెంట్ వివరాలు WhatsApp, SMS లో), చాట్ లో ఏదైనా అడగడం, ప్లాన్ పేజీ, Dealer Kavach కి మారడం.",
  'Planning a petrol pump?': 'పెట్రోల్ బంక్ పెట్టాలని ఆలోచిస్తున్నారా?',
  'Get the app': 'యాప్ పొందండి',
  'Choose on the first screen': 'మొదటి స్క్రీన్‌లో ఎంచుకోండి',
  'The short form': 'చిన్న ఫారమ్',
  'State, district and a few easy questions': 'రాష్ట్రం, జిల్లా, కొన్ని సులభమైన ప్రశ్నలు',
  '₹199 + GST a month, details on WhatsApp and SMS': 'నెలకు ₹199 + GST, వివరాలు WhatsApp, SMS లో',
  'Get the payment details again': 'పేమెంట్ వివరాలను మళ్ళీ పొందండి',
  'Ask anything in the chat': 'చాట్‌లో ఏదైనా అడగండి',
  'Answers based on the rule books': 'రూల్ బుక్‌ల ఆధారంగా సమాధానాలు',
  'Hindi or English, any time': 'హిందీ లేదా ఇంగ్లీష్, ఎప్పుడైనా',
  'Your plan page': 'మీ ప్లాన్ పేజీ',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "పెట్రోల్ బంక్ పెట్టాలని అనుకుంటున్నారా? 'నేను పెట్రోల్ బంక్ ప్రారంభించాలనుకుంటున్నాను' ఎంచుకోవడం, చిన్న ఫారం, నెలకు ₹199 + GST ప్లాన్ (పేమెంట్ వివరాలు WhatsApp, SMS లో), చాట్ లో ఏదైనా అడగడం, ప్లాన్ పేజీ, Dealer Kavach కి మారడం.",
  "The manager's first day": 'మేనేజర్ మొదటి రోజు',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'కొత్త మేనేజర్ కోసం: సైన్ ఇన్ చేయండి (నమోదు చేయకండి), మీ సొంత పాస్వర్డ్, ఈ రోజు పేజీ, మేనేజర్ చాట్, రిపోర్ట్ బటన్, ఫోటో లేదా పత్రం పంపడం, సెట్టింగ్స్.',
  'Sign in (do not register)': 'సైన్ ఇన్ చేయండి (నమోదు చేయకండి)',
  'Choose your own password': 'మీ సొంత పాస్వర్డ్ ఎంచుకోండి',
  'The Today page and the three buttons': 'Today పేజీ, మూడు బటన్లు',
  'Your one chat: the Manager chat': 'మీ ఒకే చాట్: మేనేజర్ చాట్',
  'When MDG asks for a photo or a paper': 'MDG ఫోటో లేదా పత్రం అడిగినప్పుడు',
  'Settings: account, language, help videos': 'సెట్టింగ్స్: ఖాతా, భాష, హెల్ప్ వీడియోలు',
  'How to send MDG your papers and licences': 'MDG కి మీ పత్రాలు, లైసెన్స్‌లు ఎలా పంపాలి',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG చాట్‌లో ఒక పత్రం అడుగుతుంది: ఫోటో లేదా PDF పంపండి, ఏదైనా పత్రం గడువు ముగిసేలోపు MDG మీకు గుర్తు చేస్తుంది',
  'MDG keeps your papers and licences': 'MDG మీ పత్రాలను, లైసెన్స్‌లను భద్రంగా ఉంచుతుంది',
  'We ask for a paper in the chat': 'మేము చాట్‌లో ఒక పత్రం అడుగుతాము',
  'Tap Send photo, take a clear photo': 'ఫోటో పంపండి నొక్కి, స్పష్టమైన ఫోటో తీయండి',
  'Sent, then received': 'పంపారు, తర్వాత అందింది',
  'We remind you before the date runs out': 'తేదీ ముగిసేలోపు మేము మీకు గుర్తు చేస్తాము',
  'Any question, ask in chat': 'ఏ ప్రశ్న అయినా చాట్‌లో అడగండి',
  'Payments & receipts: your bills, receipts and GST invoices':
    'పేమెంట్లు, రసీదులు: మీ బిల్లులు, రసీదులు, GST ఇన్వాయిస్లు',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'మీ బిల్లులు యాప్ లో ఎక్కడ ఉన్నాయి: సెట్టింగ్స్ లో పేమెంట్లు, రసీదులు (యజమానికి మాత్రమే), ప్రతి బిల్లు ఏ స్థితిలో ఉంది, పూర్తయిన బిల్లు రసీదు, దాని GST ఇన్వాయిస్ ను తెరవడం, డౌన్లోడ్ చేయడం.',
  'Settings → Payments & receipts (owner only)':
    'సెట్టింగ్స్ → పేమెంట్లు, రసీదులు (యజమాని మాత్రమే)',
  'Your bills and where each one stands': 'మీ బిల్లులు, ప్రతి ఒక్కటి ఏ స్థితిలో ఉంది',
  'Open a bill that is done: the receipt': 'పూర్తయిన బిల్లును తెరవండి: రసీదు',
  'The GST invoice and Download': 'GST ఇన్వాయిస్, డౌన్లోడ్',
  'If the invoice says it is being prepared': 'ఇన్వాయిస్ సిద్ధమవుతోంది అని వస్తే',
  'Adding a warrior': 'వారియర్‌ను చేర్చడం',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'మీ బంక్‌లో పనిచేసే వారిని (వారియర్లు) యాప్‌లో చేర్చండి: పేరు రాయండి, కావాలంటే ఫోన్, పాత్ర రాసి, సేవ్ చేయండి',
  'Who the warriors are': 'వారియర్లు ఎవరు',
  'Tap Add warrior': 'వారియర్‌ను చేర్చండి నొక్కండి',
  "Type the warrior's name": 'వారియర్ పేరు రాయండి',
  'Phone and role (optional)': 'ఫోన్, పాత్ర (ఐచ్ఛికం)',
  'Save the warrior': 'వారియర్‌ను సేవ్ చేయండి',
  'The warrior is added': 'వారియర్ చేరారు',
  'Adding more warriors': 'మరికొందరు వారియర్లను చేర్చడం',
  'Giving staff points and submitting them': 'సిబ్బందికి పాయింట్లు ఇచ్చి, సబ్మిట్ చేయడం',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'వారియర్స్, పాయింట్లు లో: ఎవరు పని చేశారో, వారు ఏమి చేశారో ఎంచుకోండి (పాయింట్లు ప్రతి వరుసలో ఉంటాయి), దాన్ని జాబితాలో చేర్చండి, ఆ తర్వాత కాగితపు రికార్డు ఫోటోతో సమర్పించండి. సమర్పించిన తర్వాతే పాయింట్లు బోర్డులో చేరతాయి; సమర్పించిన జాబితాను యాప్ లో మార్చలేరు.',
  'Give points: who did the work': 'పాయింట్లు ఇవ్వండి: పని ఎవరు చేశారు',
  'Pick what they did, the points beside each':
    'వారు ఏం చేశారో ఎంచుకోండి, ప్రతిదాని పక్కన పాయింట్లు ఉంటాయి',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "చేసిన అందరూ, 'ఇతర' పనికి వివరణ, జాబితాలో చేర్చండి",
  'Pending submission: the list waits': 'సబ్మిషన్ పెండింగ్: జాబితా ఎదురుచూస్తోంది',
  'Final submit, with a photo of the paper record': 'చివరి సబ్మిట్, కాగితం రికార్డ్ ఫోటోతో',
  'Points join the board once submitted': 'సబ్మిట్ చేశాక పాయింట్లు బోర్డ్‌లో చేరతాయి',
  'Why we need your login': 'మాకు మీ లాగిన్ ఎందుకు కావాలి',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'బిల్లు చిరునామా సేవ్ అయిన వెంటనే చాట్ లో వచ్చే లాగిన్ బాక్స్: రెండు పోర్టల్స్, SDMS, IRAS కి యూజర్ ID, పాస్వర్డ్, అవి ఎలా సురక్షితంగా ఉంచబడతాయి.',
  'Both portal logins': 'రెండు పోర్టల్ లాగిన్లు',
  'What each portal holds': 'ప్రతి పోర్టల్‌లో ఏముంది',
  "MDG's team works for you": 'MDG టీమ్ మీ కోసం పని చేస్తుంది',
  'Everything arrives in this chat': 'ప్రతిదీ ఈ చాట్‌లోకే వస్తుంది',
  'Your password is kept safe': 'మీ పాస్వర్డ్ సురక్షితంగా ఉంటుంది',
  'The login box': 'లాగిన్ బాక్స్',
  'If you change the password': 'మీరు పాస్వర్డ్ మార్చినట్లయితే',
  'The portal login box for BPCL and HPCL pumps': 'BPCL, HPCL బంకుల కోసం పోర్టల్ లాగిన్ బాక్స్',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'బిల్లు వచ్చిన వెంటనే చాట్ లో వచ్చే బాక్స్: BPCL బంకుకు BPCL పోర్టల్, BROMA/eConnect; HPCL బంకుకు HPCL పోర్టల్; దాన్ని నింపడం, సేవ్ చేయడం, పాస్వర్డ్ మారినప్పుడు ఏమి చేయాలి.',
  'Right after the bill, the box arrives in the chat':
    'బిల్లు వచ్చిన వెంటనే, బాక్స్ చాట్ లో వస్తుంది',
  'Which portals: BPCL two, HPCL one': 'ఏ పోర్టల్స్: BPCL రెండు, HPCL ఒకటి',
  'Fill in the user ID and password, then Save':
    'యూజర్ ID, పాస్వర్డ్ నింపి, ఆ తర్వాత Save నొక్కండి',
  'All logins in: the strip moves on': 'అన్ని లాగిన్లు అయ్యాయి: స్ట్రిప్ ముందుకు వెళ్తుంది',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL బంక్: తర్వాత చివరి తనిఖీ రిపోర్ట్ ఫోటో',
  'Password changed? Press Change': 'పాస్వర్డ్ మారిందా? Change నొక్కండి',
  'Settings: profile, password, language and log out':
    'సెట్టింగ్స్: ప్రొఫైల్, పాస్వర్డ్, భాష, లాగ్ అవుట్',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'సెట్టింగ్స్ లో ఏమి ఉంటాయి, ఎలా వాడాలి: మీ ప్రొఫైల్, పాస్వర్డ్ మార్చడం, భాష మార్చడం, నోటిఫికేషన్ వరుస (ఆన్, ఆఫ్, ఇంకా ఆన్ చేయలేదు), ఒకటి కంటే ఎక్కువ బంకులు ఉంటే బంక్ మార్చడం, లాగ్ అవుట్ చేయడం.',
  'Open Settings and see your profile': 'సెట్టింగ్స్ తెరిచి మీ ప్రొఫైల్ చూడండి',
  'Change your password: Account': 'మీ పాస్వర్డ్ మార్చండి: ఖాతా',
  'Change the language': 'భాషను మార్చండి',
  'The notifications row': 'నోటిఫికేషన్ల వరుస',
  'More than one pump: Switch pump': 'ఒకటి కంటే ఎక్కువ బంక్‌లు: Switch pump',
  'Log out': 'లాగ్ అవుట్',
  'Your setup, step by step': 'మీ సెటప్, అడుగడుగునా',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'ఈ చాట్ లో ఐదు సెటప్ దశలు: కంపెనీ, బిల్లు చిరునామా, పేమెంట్, లాగిన్లు, ప్రారంభం. బిల్లు చిరునామా సేవ్ అయిన వెంటనే బిల్లు వస్తుంది, పేమెంట్ కోసం ఏదీ ఆగదు: లాగిన్ల దశ వెంటనే తెరుచుకుంటుంది. ఇరుక్కుపోయారా? మా టీమ్ ఫోన్ లో మీతో కలిసి ఒక దశను నింపుతుంది.',
  'You are registered': 'మీరు నమోదు అయ్యారు',
  'The strip at the top': 'పైన ఉన్న పట్టీ',
  'Step 1: Company': 'అడుగు 1: కంపెనీ',
  'Step 2: Bill address': 'దశ 2: బిల్లు చిరునామా',
  'Step 3: Payment': 'దశ 3: పేమెంట్',
  'Step 4: Logins': 'దశ 4: లాగిన్లు',
  'Last step: Start': 'చివరి అడుగు: ప్రారంభం',
  'If a step waits or you get stuck': 'ఏదైనా అడుగు ఆగినా, ఇరుక్కుపోయినా',
  'Credit & DOD: how much to deposit, and by when': 'Credit & DOD: ఎంత డిపాజిట్ చేయాలి, ఎప్పటిలోగా',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'డిపాజిట్ చేయాల్సిన మొత్తం, ఎప్పటిలోగా: ఈ రోజు పేజీలో బాకీల టైల్, ఆ తర్వాత మొత్తం, తేదీ, మిగిలిన రోజులు, క్రెడిట్ పరిమితి రింగ్ ఉన్న రిపోర్ట్.',
  'How much to deposit, and by when': 'ఎంత డిపాజిట్ చేయాలి, ఎప్పటిలోగా',
  'The amount, the date, the days left': 'మొత్తం, తేదీ, మిగిలిన రోజులు',
  'Your credit limit: used and left': 'మీ క్రెడిట్ పరిమితి: వాడినది, మిగిలినది',
  'Nothing to work out': 'లెక్కలు వేయాల్సిన పనిలేదు',
  'To start: your SDMS login': 'మొదలుపెట్టడానికి: మీ SDMS లాగిన్',
  'Ask it like this': 'ఇలా అడగండి',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'రోజువారీ అమ్మకాల రిపోర్ట్ (DSR): Today లోని అమ్మకాల టైల్, యాప్‌లో తెరిచే రిపోర్ట్ (అమ్మకాలు, స్టాక్, రసీదులు, రిజిస్టర్ సొంత పట్టిక), చాట్‌లోని రిపోర్ట్ బటన్, చాట్‌లో మీరు అడగగలవి.',
  'The sales tile on Today': 'Today లోని అమ్మకాల టైల్',
  'The report: sales, stock, received': 'రిపోర్ట్: అమ్మకాలు, స్టాక్, అందినవి',
  "The register's own table": 'రిజిస్టర్ సొంత పట్టిక',
  'The report button in the chat': 'చాట్‌లోని రిపోర్ట్ బటన్',
  'The team does the rest': 'మిగతాది టీమ్ చూసుకుంటుంది',
  'Fuel orders from the chat': 'చాట్ నుండి ఫ్యూయల్ ఆర్డర్లు',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'చాట్‌లో ట్యాంకర్ లోడ్‌ను ఆర్డర్ చేయండి, రద్దు చేయండి: లేనిది మాత్రమే అడుగుతాము, మొత్తం ఆర్డర్‌ను మీకు తిరిగి రాసి చూపిస్తాము, మీరు అవును అనేవరకు ఏదీ ఇవ్వము.',
  'Order in the chat': 'చాట్‌లో ఆర్డర్',
  'We ask only what is missing': 'తప్పిపోయినది మాత్రమే అడుగుతాము',
  'Your own tanker or a hired one': 'మీ సొంత ట్యాంకర్ లేదా అద్దెది',
  'The whole order is written back to you': 'మొత్తం ఆర్డర్ మీకు తిరిగి రాసి చూపిస్తాము',
  'Nothing is placed without your yes': 'మీ అవును లేకుండా ఏదీ ఆర్డర్ చేయము',
  'After the yes': 'అవును అన్న తర్వాత',
  'When a load is already in': 'లోడ్ ఇప్పటికే వచ్చి ఉన్నప్పుడు',
  'The tanker number comes to the chat': 'ట్యాంకర్ నంబర్ చాట్‌కు వస్తుంది',
  'Cancelling, the same way': 'రద్దు చేయడం కూడా అలాగే',
  'If the order is refused': 'ఆర్డర్‌ను తిరస్కరిస్తే',
  'Say it like this': 'ఇలా చెప్పండి',
  'Load planner': 'లోడ్ ప్లానర్',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'తర్వాతి ట్యాంకర్ ను ఎప్పుడు ఆర్డర్ చేయాలి: ఈ రోజు పేజీ నుండి తర్వాతి ట్యాంకర్ రిపోర్ట్, చాట్ బటన్, ఈ రోజు ఆర్డర్ చేయాలా వద్దా, ఏ ఫ్యూయల్, ప్రతి కంపార్ట్మెంట్ లో ఎంత వెళ్తుంది, రాబోయే రోజుల ప్లాన్, చాట్ లో అడగడం.',
  'When to order the next tanker': 'తర్వాతి ట్యాంకర్ ఎప్పుడు ఆర్డర్ చేయాలి',
  'It goes with the daily sales report': 'ఇది రోజువారీ అమ్మకాల రిపోర్ట్‌తో పాటు వస్తుంది',
  'The Next tanker button in the chat': 'చాట్‌లో తర్వాతి ట్యాంకర్ బటన్',
  'Which fuel in each compartment': 'ప్రతి కంపార్ట్‌మెంట్‌లో ఏ ఫ్యూయల్',
  'The plan for the coming days': 'రాబోయే రోజుల ప్లాన్',
  'Order by it': 'దాని ప్రకారం ఆర్డర్ చేయండి',
  'Stock in your tanks': 'మీ ట్యాంక్‌లలో స్టాక్',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'కొత్త సేవ: మీ ట్యాంక్‌లలో ఎంత ఫ్యూయల్ ఉందో అడగండి. చాట్‌లో ట్యాంక్ స్టాక్ బటన్, ప్రతి ట్యాంక్ ఫ్యూయల్, నీటితో రిపోర్ట్, రీడింగ్ సమయం, యజమాని మరియు మేనేజర్ ఇద్దరూ అడగవచ్చు.',
  'New: stock in your tanks': 'కొత్తది: మీ ట్యాంక్‌లలో స్టాక్',
  'Ask in your own words': 'మీ సొంత మాటల్లో అడగండి',
  'Each tank, the water and the total': 'ప్రతి ట్యాంక్, నీరు, మొత్తం',
  'The time of the reading': 'రీడింగ్ సమయం',
  'Owners and the manager': 'యజమానులు, మేనేజర్',
  'RO supply status': 'RO సరఫరా స్థితి',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'మీ పెట్రోల్ బంక్‌కు సరఫరా తెరిచి ఉందా లేదా: ఈ రోజులో చూడాల్సినవి కార్డ్, రాష్ట్రం మరియు గేట్‌తో రిపోర్ట్, ఏవి మిగిలి ఉన్నాయి, ఏం చేయాలి, బాగున్నవాటికి టిక్, చాట్‌లో అడగడం.',
  'It goes with the tank water checks': 'ఇది ట్యాంక్ నీటి తనిఖీలతో పాటు వస్తుంది',
  'The report: the state at the top': 'రిపోర్ట్: పైన స్థితి',
  'What is pending and what to do': 'ఏవి మిగిలి ఉన్నాయి, ఏం చేయాలి',
  'What is fine has a tick': 'బాగున్నవాటికి టిక్ ఉంటుంది',
  'Tank water checks': 'ట్యాంక్ నీటి తనిఖీలు',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ట్యాంక్ నీటి తనిఖీలు: ప్రతి తనిఖీకి దాని సొంత సమయం ఉంటుంది, మా టీమ్ దాన్ని సమయానికి నమోదు చేస్తుంది; ఈ రోజు పేజీలో నీటి టైల్, రోజంతా (నమోదైనవి లేదా మిస్ అయినవి) ఉన్న రిపోర్ట్, పోర్టల్ లాగిన్, చాట్ లో అడగడం.',
  'Every check has its own time': 'ప్రతి తనిఖీకి దాని సొంత సమయం ఉంటుంది',
  'Our team files it on time': 'మా టీమ్ సమయానికి దాఖలు చేస్తుంది',
  'The water tile on Today': 'ఈ రోజులో నీటి టైల్',
  "The report: the day's record": 'రిపోర్ట్: ఆ రోజు రికార్డు',
  'What it needs: the SDMS login': 'దీనికి కావాల్సింది: SDMS లాగిన్',
  'Reading your stock variation sheet': 'మీ స్టాక్ వ్యత్యాస షీట్ ను చదవడం',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'రోజువారీ రిపోర్ట్ తో వచ్చే స్టాక్ తేడా రిపోర్ట్ ను చదవడం: ఏ ఫ్యూయల్ తక్కువగా ఉంది లేదా సరిగ్గా ఉంది, అనుమతించిన పరిధి బార్ అందులో మీరు ఎక్కడ ఉన్నారు, మైనస్, ప్లస్, పరిమితి దాటినప్పుడు ఏమి చేయాలి.',
  'The stock difference report': 'స్టాక్ తేడా రిపోర్ట్',
  'On top: which fuel, and the mark': 'పైన: ఏ ఫ్యూయల్, మరియు గుర్తు',
  'The bar: the permitted band and where you are': 'బార్: అనుమతించిన పరిధి, మీరు ఎక్కడ ఉన్నారు',
  'Minus is short, plus is over': 'మైనస్ అంటే తక్కువ, ప్లస్ అంటే ఎక్కువ',
  'What to do when it is outside the limit': 'పరిమితి దాటినప్పుడు ఏమి చేయాలి',
  'Tell the team in the chat': 'చాట్‌లో టీమ్‌కు చెప్పండి',
  'Do not stay quiet': 'మౌనంగా ఉండకండి',
  'What MDG does for your pump': 'మీ పెట్రోల్ బంక్ కోసం MDG ఏం చేస్తుంది',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG టీమ్ ప్రతి రోజు బంక్ కోసం ఏమి చేస్తుందో ఒక్క చూపులో: అమ్మకాల రిపోర్ట్, స్టాక్ తేడా, క్రెడిట్, DOD, నీటి తనిఖీలు, ట్యాంకర్లు, సరఫరా, కాగితం, లైసెన్స్ రిమైండర్లు, Kavach తనిఖీలు. అన్నీ ఈ రోజు పేజీలో, రిపోర్ట్స్ బటన్ లో, చాట్ లో.',
  "MDG's team does the daily work": 'రోజువారీ పని MDG టీమ్ చేస్తుంది',
  'Everything comes to you': 'అన్నీ మీకే వస్తాయి',
  'The sales report and the stock difference': 'అమ్మకాల రిపోర్ట్ మరియు స్టాక్ తేడా',
  'Water checks, on time': 'నీటి తనిఖీలు, సమయానికి',
  'Tankers: the plan and the density': 'ట్యాంకర్లు: ప్లాన్, సాంద్రత',
  'Whether supply is open': 'సరఫరా తెరిచి ఉందా లేదా',
  'Papers, licences and Kavach': 'పత్రాలు, లైసెన్సులు మరియు Kavach',
  'Ask anything': 'ఏదైనా అడగండి',
  "What's new in the app": 'యాప్‌లో కొత్తవి',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'యాప్ ఇప్పుడు ఈ రోజు పేజీలో తెరుచుకుంటుంది: మీ పని, చూడాల్సినవి, ఈ రోజు మీ పెట్రోల్ బంక్. చాట్‌లో రిపోర్ట్ బటన్ రిపోర్ట్‌ను యాప్ లోపలే తెరుస్తుంది, షేర్ మరియు మూసివేయి, అలాగే కింద మూడు ట్యాబ్‌లు: ఈ రోజు, చాట్‌లు, రిపోర్ట్‌లు.',
  'Your work, one at a time': 'మీ పని, ఒక్కొక్కటిగా',
  'Needs a look': 'చూడాల్సినవి',
  'Your pump today': 'ఈ రోజు మీ పెట్రోల్ బంక్',
  'The sales report table': 'అమ్మకాల రిపోర్ట్ పట్టిక',
  'The three tabs': 'మూడు ట్యాబ్‌లు',
  'The letterhead for the letter of authorization': 'అధికార లేఖ కోసం లెటర్‌హెడ్',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'ప్రతి వర్క్ పర్మిట్ తో వచ్చే అధికార లేఖను MDG రాసి సమర్పిస్తుంది; మీరు ఏమీ సంతకం చేయరు. మొదటిసారి లెటర్ హెడ్ ను ఎంచుకోండి: మీ సొంత ఖాళీ కాగితం ఫోటో, లేదా MDG సొంతది. మీరు ఒక్కసారే ఎంచుకుంటారు.',
  'MDG writes the letter, you sign nothing': 'లేఖను MDG రాస్తుంది, మీరు ఏమీ సంతకం చేయనవసరం లేదు',
  'Choose the letterhead, once': 'లెటర్‌హెడ్‌ను ఒక్కసారి ఎంచుకోండి',
  'A photo of your own letterhead': 'మీ సొంత లెటర్‌హెడ్ ఫోటో',
  "MDG's letterhead": 'MDG లెటర్‌హెడ్',
  'You choose only once': 'మీరు ఒక్కసారే ఎంచుకోవాలి',
  'This outlet is not active any more.': 'ఈ పెట్రోల్ బంక్ ఇప్పుడు యాక్టివ్ గా లేదు.',
  'This account is no longer active.': 'ఈ ఖాతా ఇప్పుడు యాక్టివ్ గా లేదు.',
  'That report just changed. Try again.': 'ఆ రిపోర్ట్ ఇప్పుడే మారింది. మళ్ళీ ప్రయత్నించండి.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'ఇప్పుడు నింపడానికి ఏమీ లేదు: నెల మారింది, మొత్తం నెల అంతటినీ కవర్ చేస్తోంది.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1వ తేదీ నుండి {days}వ తేదీ వరకు అమ్మిన లీటర్లను 0 నుండి {max} మధ్య సంఖ్యగా ఇవ్వండి.',
  'The figure could not be saved to the DSR settings.':
    'ఆ సంఖ్యను DSR సెట్టింగ్స్ లో సేవ్ చేయలేకపోయాము.',
  'That DU has nothing pending any more.': 'ఆ DU కి ఇక పెండింగ్ ఏమీ లేదు.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'ఇప్పుడే IndianOil కి సమర్పిస్తున్నారు. ఒక నిమిషం ఆగండి.',
  'There is no DU OTP acknowledgement pending.': 'DU OTP అక్నాలెడ్జ్మెంట్ ఏదీ పెండింగ్ లో లేదు.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'ఈ పెట్రోల్ బంక్ కి మా దగ్గర ఇంకా క్యాలిబ్రేషన్ సర్టిఫికెట్ లేదు. దాన్ని అప్‌లోడ్ చేయండి, లేదా eMaaptaul నుండి తెచ్చుకోండి.',
  'Something is still missing. Fill every step first.':
    'ఇంకా ఏదో మిగిలి ఉంది. ముందు ప్రతి స్టెప్ నింపండి.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ఈవెంట్ {id} OTP తేదీ పోర్టల్ నుండి చదవడం కుదరలేదు, అందుకే కాలిబ్రేషన్ తేదీ తెలియదు. MDG టీమ్ దీన్ని చూస్తుంది.',
  'That file was not uploaded for this outlet. Upload it again.':
    'ఆ ఫైల్ ఈ పెట్రోల్ బంక్ కోసం అప్‌లోడ్ కాలేదు. మళ్ళీ అప్‌లోడ్ చేయండి.',
  'The upload did not arrive. Upload the file again.':
    'అప్‌లోడ్ చేరలేదు. ఫైల్ ను మళ్ళీ అప్‌లోడ్ చేయండి.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP అక్నాలెడ్జ్మెంట్ సర్వీస్ ఈ పెట్రోల్ బంక్ కి జత చేయలేదు.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'DU OTP అక్నాలెడ్జ్మెంట్ సర్వీస్ ఈ పెట్రోల్ బంక్ కి తాత్కాలికంగా ఆగింది.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'డ్రిల్ ను ఈ రోజు లేదా నిన్నటికి మాత్రమే నమోదు చేయవచ్చు. రోజును మళ్ళీ ఎంచుకోండి.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'ఈ రోజుకు డ్రిల్ నమోదు చేయడానికి ఇంకా చాలా ముందుగా ఉంది. నిన్నటి రోజును ఎంచుకోండి, లేదా ఉదయం 10 గంటల తర్వాత మళ్ళీ ప్రయత్నించండి.',
  'That file is not a picture. Send a photo of the drill.': 'ఆ ఫైల్ ఫోటో కాదు. డ్రిల్ ఫోటో పంపండి.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ఆ ఫైల్ JPEG, PNG లేదా WebP ఫోటో కాదు. డ్రిల్ ఫోటో పంపండి.',
  'A mock drill report is already open for this outlet.':
    'ఈ పెట్రోల్ బంక్ కి మాక్ డ్రిల్ రిపోర్ట్ ఇప్పటికే తెరిచి ఉంది.',
  'There is no mock drill report open. Start one first.':
    'తెరిచి ఉన్న మాక్ డ్రిల్ రిపోర్ట్ ఏదీ లేదు. ముందు ఒకటి మొదలుపెట్టండి.',
  'There is no mock drill report open.': 'తెరిచి ఉన్న మాక్ డ్రిల్ రిపోర్ట్ ఏదీ లేదు.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'ఇప్పుడే IndianOil పోర్టల్ లో దాఖలు చేస్తున్నారు. ఒక నిమిషం ఆగండి.',
  'That report has already been sent. It cannot be changed now.':
    'ఆ రిపోర్ట్ ఇప్పటికే పంపబడింది. ఇప్పుడు మార్చడం సాధ్యం కాదు.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil దగ్గర ఫీల్డ్ ఆఫీసర్ ఆమోదం కోసం ఇప్పటికే ఒక మాక్ డ్రిల్ రిపోర్ట్ వేచి ఉంది, కాబట్టి మరొకటి ఇంకా ఫైల్ చేయలేము. మేము మళ్ళీ పరిశీలిస్తున్నాము; కొన్ని నిమిషాల్లో ప్రయత్నించండి.',
  'The mock drill service is not switched on for this outlet.':
    'ఈ పెట్రోల్ బంక్ కి మాక్ డ్రిల్ సర్వీస్ ఆన్ చేయలేదు.',
  'The mock drill service is not attached to this outlet.':
    'ఈ పెట్రోల్ బంక్ కి మాక్ డ్రిల్ సర్వీస్ జత చేయలేదు.',
  'The mock drill service is paused for this outlet.':
    'ఈ పెట్రోల్ బంక్ కి మాక్ డ్రిల్ సర్వీస్ ప్రస్తుతానికి ఆపి ఉంది.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'ఈ పెట్రోల్ బంక్ కి ఇంకా ఏ మాక్ డ్రిల్ కూ ఆమోదం రాలేదు. కొత్తది మొదలుపెట్టండి.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'ఈ రిపోర్ట్ చివరి డ్రిల్ నే మళ్ళీ వాడుతోంది. వేరే అత్యవసర పరిస్థితిని ఎంచుకోవడానికి “కొత్త రకం డ్రిల్” ఎంచుకోండి.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'ఈ రిపోర్ట్ చివరి డ్రిల్ ఫోటోలనే మళ్ళీ వాడుతోంది. కొత్తవి పంపడానికి “కొత్త రకం డ్రిల్” ఎంచుకోండి.',
  'Pick which emergency you practised first.':
    'ముందు మీరు ఏ అత్యవసర పరిస్థితి సాధన చేశారో ఎంచుకోండి.',
  'Send both photos of the drill first ({n} are needed).':
    'ముందు డ్రిల్ రెండు ఫోటోలనూ పంపండి ({n} కావాలి).',
  'Say which day you did the drill first (today or yesterday).':
    'ముందు డ్రిల్ ను ఏ రోజు చేశారో చెప్పండి (ఈ రోజు లేదా నిన్న).',
  'The scenario and both photos are needed first.': 'ముందు సన్నివేశం, రెండు ఫోటోలు కావాలి.',
  'The approved drill is gone. Start a new one.':
    'ఆమోదం వచ్చిన డ్రిల్ ఇప్పుడు లేదు. కొత్తది మొదలుపెట్టండి.',
  'There is no step before this one.': 'దీనికి ముందు స్టెప్ లేదు.',
  'That work permit is not here': 'ఆ వర్క్ పర్మిట్ ఇక్కడ లేదు',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'ఇప్పుడు ఈ పెట్రోల్ బంక్ కి MDG వర్క్ పర్మిట్లు ఇవ్వలేము (సర్వీస్ తాత్కాలికంగా ఆగింది లేదా SDMS లాగిన్ పని చేయడం లేదు). దయచేసి మీరే SDMS లో ఇష్యూ చేయండి, లేదా ఈ చాట్ లో MDG టీమ్ ని అడగండి.',
  'Finish the permit you are already filling in first.':
    'ముందు మీరు ఇప్పటికే నింపుతున్న పర్మిట్ ను పూర్తి చేయండి.',
  'That answer did not work. Please try again.': 'ఆ జవాబు పని చేయలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.',
  'No such file': 'అలాంటి ఫైల్ లేదు',
  'No such complaint': 'అలాంటి ఫిర్యాదు లేదు',
  'This one is not yours to answer': 'దీనికి జవాబు ఇవ్వడం మీ పని కాదు',
  'That is not one of the choices': 'అది ఎంపికలలో ఒకటి కాదు',
  'Tell me what is still wrong': 'ఇంకా ఏది తప్పుగా ఉందో చెప్పండి',
  'Pick one': 'ఒకటి ఎంచుకోండి',
  'Pick one of the buttons': 'బటన్లలో ఒకటి ఎంచుకోండి',
  'That is not in the summary': 'అది సారాంశంలో లేదు',
  'It is not on the portal yet': 'అది ఇంకా పోర్టల్ లో లేదు',
  'I could not read that day': 'ఆ రోజును చదవలేకపోయాను',
  'That day has not come yet': 'ఆ రోజు ఇంకా రాలేదు',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ను ఖాళీగా వదలకూడదు. ఒక సమాధానం ఎంచుకోండి.',
  '"{name}" — pick a state from the list.': '"{name}" — జాబితా నుండి ఒక రాష్ట్రాన్ని ఎంచుకోండి.',
  '"{name}" — pick one of the choices.': '"{name}" — ఎంపికలలో ఒకటి ఎంచుకోండి.',
  '"{name}" — write an answer.': '"{name}" — జవాబు రాయండి.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — దయచేసి {max} అక్షరాలు లేదా అంతకంటే తక్కువలో ఉంచండి.',
  '"{name}" — write a number.': '"{name}" — సంఖ్య రాయండి.',
  '"{name}" — the number cannot be less than {min}.':
    '"{name}" — సంఖ్య {min} కంటే తక్కువ ఉండకూడదు.',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — సంఖ్య {max} కంటే ఎక్కువ ఉండకూడదు.',
  '"{name}" — answer yes or no.': '"{name}" — అవును లేదా కాదు అని జవాబు ఇవ్వండి.',
  '"{name}" — pick a real date.': '"{name}" — సరైన తేదీని ఎంచుకోండి.',
  '"{name}" cannot be answered here.': '"{name}" కి ఇక్కడ సమాధానం ఇవ్వలేరు.',
  'One of these questions is not on the form any more. Please open the form again.':
    'ఈ ప్రశ్నలలో ఒకటి ఇప్పుడు ఫారమ్ లో లేదు. దయచేసి ఫారమ్ ను మళ్ళీ తెరవండి.',
  '{0} tank gave no reading and is not counted':
    '{0} ట్యాంక్ రీడింగ్ ఇవ్వలేదు, అందుకే లెక్కలోకి తీసుకోలేదు',
  '{0} tanks gave no reading and are not counted':
    '{0} ట్యాంక్‌లు రీడింగ్ ఇవ్వలేదు, అందుకే లెక్కలోకి తీసుకోలేదు',
  'Complaint filed, number {0}.': 'ఫిర్యాదు నమోదు చేశాము, నంబర్ {0}.',
  'Complaint filed.': 'ఫిర్యాదు నమోదు చేశాము.',
  'Complaint filed again, new number {0}.': 'ఫిర్యాదు మళ్ళీ నమోదు చేశాము, కొత్త నంబర్ {0}.',
  'Complaint filed again.': 'ఫిర్యాదు మళ్ళీ నమోదు చేశాము.',
  'Complaint filed ({0})': 'ఫిర్యాదు నమోదు చేశాము ({0})',
  'Engineer {0} ({1}) is on it.': 'ఇంజినీర్ {0} ({1}) దీని మీద ఉన్నారు.',
  'Engineer {0} is on it.': 'ఇంజినీర్ {0} దీని మీద ఉన్నారు.',
  'He is expected within {0} hours.': 'ఆయన {0} గంటల్లో వస్తారని అనుకుంటున్నాము.',
  "Your Dealer's Kavach bill was due on {0}.":
    'మీ Dealer Kavach బిల్లు {0} న చెల్లించాల్సి ఉండేది.',
  'Tanker number now: {0} (was {1})': 'ట్యాంకర్ నంబర్ ఇప్పుడు: {0} (ముందు {1})',
  'Tanker number now: {0}': 'ట్యాంకర్ నంబర్ ఇప్పుడు: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ట్యాంకర్ {0} కి అక్నాలెడ్జ్‌మెంట్‌ను మేము మీ తరపున నమోదు చేశాము. వాహనం పరిస్థితి {1} గా నమోదు చేశాము; మేము వాహనాన్ని తనిఖీ చేయలేదు.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ట్యాంకర్ {0} ({1} ఇన్వాయిస్‌లు) కి అక్నాలెడ్జ్‌మెంట్‌ను మేము మీ తరపున నమోదు చేశాము. వాహనం పరిస్థితి {2} గా నమోదు చేశాము; మేము వాహనాన్ని తనిఖీ చేయలేదు.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ట్యాంకర్ కి అక్నాలెడ్జ్‌మెంట్‌ను మేము మీ తరపున నమోదు చేశాము. వాహనం పరిస్థితి {0} గా నమోదు చేశాము; మేము వాహనాన్ని తనిఖీ చేయలేదు.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ట్యాంకర్ ({0} ఇన్వాయిస్‌లు) కి అక్నాలెడ్జ్‌మెంట్‌ను మేము మీ తరపున నమోదు చేశాము. వాహనం పరిస్థితి {1} గా నమోదు చేశాము; మేము వాహనాన్ని తనిఖీ చేయలేదు.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'దయచేసి గమనించండి: పోర్టల్ లో కొరత చూపిస్తోంది. మేము ఎలాంటి క్లెయిమ్ పెట్టలేదు; మార్పు కావాలంటే దయచేసి మీ IndianOil సేల్స్ ఆఫీసర్ తో మాట్లాడండి.',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil పోర్టల్ లో {0} DU OTP అక్నాలెడ్జ్‌మెంట్‌లు పెండింగ్ లో ఉన్నాయి:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil పోర్టల్ లో ఒక DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్ లో ఉంది:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, నాజిల్ {1} — {2}',
  'Tank {0}': 'ట్యాంక్ {0}',
  '{0} total ({1} tanks)': 'మొత్తం {0} ({1} ట్యాంక్‌లు)',
  'Read at {0}': '{0} కి చదివింది',
  '{0} of {1} windows recorded': '{1} విండోలకు గాను {0} నమోదయ్యాయి',
  '{0} to {1}': '{0} నుండి {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}ఆవిరి, హ్యాండ్లింగ్ అమ్మకాలపై ({1} L)',
  'Stock at 6 AM, {0}': 'ఉదయం 6 గంటలకు స్టాక్, {0}',
  'Tanker {0}': 'ట్యాంకర్ {0}',
  'Order on {0}': '{0} న ఆర్డర్',
  'Unload on {0}': '{0} న అన్‌లోడ్',
  'Orders for the next {0} days': 'రాబోయే {0} రోజుల ఆర్డర్లు',
  'Deposit {0} before ordering': 'ఆర్డర్ ఇవ్వడానికి ముందు {0} డిపాజిట్ చేయండి',
  'Credit covers this tanker ({0} available)':
    'ఈ ట్యాంకర్ కి క్రెడిట్ సరిపోతుంది ({0} అందుబాటులో ఉంది)',
  '{0} of {1} · full list in the app': '{1} లో {0} · పూర్తి జాబితా యాప్‌లో',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} లో ఇటీవలి {0} చూపిస్తున్నాము — కింద ఉన్న మొత్తాలు మొత్తం {1} కి వర్తిస్తాయి',
  'Charged, of these {0}': 'ఛార్జ్ చేసినవి, వీటిలో {0}',
  'Paid to you, of these {0}': 'మీకు చెల్లించినవి, వీటిలో {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} పరిస్థితి(లు) పోర్టల్ నుండి చదవలేకపోయాము — దయచేసి వాటిని నేరుగా పరిశీలించండి.',
  'Short: {0} L': 'కొరత: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: మొత్తం కొరత {1} L · క్లెయిమ్ కొరత {2} L',
  'and {0} more — see the app': 'ఇంకా {0} ఉన్నాయి — యాప్‌లో చూడండి',
  '{0} items': '{0} అంశాలు',
  '{0} items pending': '{0} అంశాలు పెండింగ్‌లో ఉన్నాయి',
  '{0} acknowledgements': '{0} అక్నాలెడ్జ్‌మెంట్‌లు',
  'Order {0} is cancelled on the portal.': 'ఆర్డర్ {0} పోర్టల్ లో రద్దు అయింది.',
  'Your order is cancelled on the portal.': 'మీ ఆర్డర్ పోర్టల్ లో రద్దు అయింది.',
  'The portal did not cancel order {0}.': 'పోర్టల్ ఆర్డర్ {0} ని రద్దు చేయలేదు.',
  'The portal did not cancel your order.': 'పోర్టల్ మీ ఆర్డర్ ని రద్దు చేయలేదు.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ఆర్డర్ {0} కోసం రద్దు నొక్కాము, కానీ పోర్టల్ ఇచ్చిన సమాధానం చదవలేకపోయాము. మేము ఆర్డర్ జాబితాను చూసి మీకు చెబుతాము.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'మీ ఆర్డర్ కోసం రద్దు నొక్కాము, కానీ పోర్టల్ ఇచ్చిన సమాధానం చదవలేకపోయాము. మేము ఆర్డర్ జాబితాను చూసి మీకు చెబుతాము.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ఆర్డర్ {0} రద్దు కాలేదు — 30 నిమిషాల లోపల పోర్టల్ ని అందుకోలేకపోయాము.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'మీ ఆర్డర్ రద్దు కాలేదు — 30 నిమిషాల లోపల పోర్టల్ ని అందుకోలేకపోయాము.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ఆర్డర్ {0} ఇప్పుడు IndianOil ఆర్డర్ జాబితాలో లేదు, కాబట్టి రద్దు చేయడానికి ఏమీ లేదు. మేము ఏమీ మార్చలేదు.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'మీ ఆర్డర్ ఇప్పుడు IndianOil ఆర్డర్ జాబితాలో లేదు, కాబట్టి రద్దు చేయడానికి ఏమీ లేదు. మేము ఏమీ మార్చలేదు.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ఆర్డర్ {0} రద్దు కాలేదు — పోర్టల్ దాన్ని రద్దు చేసే అవకాశం ఇవ్వలేదు, లేదా మేము ఎంచుకోగలిగే కారణం ఏదీ ఇవ్వలేదు. ఏమీ మారలేదు.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'మీ ఆర్డర్ రద్దు కాలేదు — పోర్టల్ దాన్ని రద్దు చేసే అవకాశం ఇవ్వలేదు, లేదా మేము ఎంచుకోగలిగే కారణం ఏదీ ఇవ్వలేదు. ఏమీ మారలేదు.',
  'IndianOil has stopped your supply until it is submitted.':
    'ఇది సమర్పించే వరకు IndianOil మీ సరఫరాను ఆపేసింది.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'దీన్ని త్వరలో సమర్పించాలి, లేకపోతే IndianOil మీ సరఫరాను ఆపవచ్చు.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'మేము దీన్ని మీ కోసం సమర్పిస్తాము. కింద ఉన్న “నా కోసం చేయండి” నొక్కి, అది అడిగినది పంపండి.',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'మేము IndianOil కి DU OTP అక్నాలెడ్జ్‌మెంట్‌ను సమర్పించాము:',
  'When the pump opens: Dealer Kavach': 'పెట్రోల్ బంక్ తెరిచినప్పుడు: Dealer Kavach',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: నాజిల్ మనిషిని చేర్చండి',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump యాప్‌లో యజమాని నాజిల్ మనిషిని పేరు, 6 అంకెల PIN తో చేరుస్తారు; అతను బంక్ ఫోన్‌లో లాగిన్ అవుతాడు, లేదా యజమాని WhatsApp కి వచ్చిన కోడ్‌తో అతని సొంత ఫోన్ చేరుతుంది, అతను వెళ్లిపోయినప్పుడు అతన్ని ఆపివేస్తారు.',
  'Add a nozzle man': 'నాజిల్ మనిషిని చేర్చండి',
  'Menu, then Staff': 'మెనూ, తర్వాత సిబ్బంది',
  'New person: name and role': 'కొత్త వ్యక్తి: పేరు, పాత్ర',
  'A 6-digit PIN, then Save': '6 అంకెల PIN, తర్వాత సేవ్ చేయండి',
  'Signing in on the pump phone': 'పెట్రోల్ బంక్ ఫోన్‌లో లాగిన్ అవ్వడం',
  'His own phone: send him the steps': 'అతని సొంత ఫోన్: అతనికి స్టెప్స్ పంపండి',
  'On his phone: add it to the pump': 'అతని ఫోన్‌లో: పెట్రోల్ బంక్‌కి చేర్చండి',
  'The WhatsApp code, then his PIN': 'WhatsApp కోడ్, తర్వాత అతని PIN',
  'Switch off one who leaves': 'వెళ్ళిపోయే వ్యక్తిని ఆఫ్ చేయండి',
  'After switching off': 'ఆఫ్ చేసిన తర్వాత',
  'His name on every fill': 'ప్రతి ఫిల్ మీద అతని పేరు',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: బిల్లు లెటర్‌హెడ్, బిల్లు ఏ సమయం వరకు నడుస్తుంది',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"Pump details" లో రెండు లోగోలు, పేరు కింద ఉండే లైన్, బిల్లులపై ముద్రించే నంబర్లు చేర్చండి, లేదా ముద్రించిన లెటర్‌హెడ్ ఫోటో చేర్చండి; "Make a bill" లో బిల్లు ఏ సమయం వరకు నడుస్తుందో ఎంచుకోండి.',
  'the bill’s letterhead, and till what time a bill runs':
    'బిల్లు లెటర్‌హెడ్, బిల్లు ఏ సమయం వరకు నడుస్తుంది',
  'The two logos': 'రెండు లోగోలు',
  'Name and numbers': 'పేరు, నంబర్లు',
  'Or a picture of the letterhead': 'లేదా లెటర్‌హెడ్ ఫోటో',
  'Till what time': 'ఎన్ని గంటల వరకు',
  'The letterhead on the bill': 'బిల్లుపై లెటర్‌హెడ్',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: రోజువారీ పని (ఫిల్లింగ్‌లు, లైట్లు, బిల్లులు, పేమెంట్లు)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'నాజిల్ మనిషి రోజు: పేరు, PIN, ట్రక్ నంబర్, ఆకుపచ్చ కార్డ్, రూపాయలు టైప్ చేయడం, ఫోటో, Done; ఎరుపు, అంబర్ కార్డ్‌లు; "My fills today"; తర్వాత యజమాని రోజు: మొత్తం బాకీ, బిల్లులు, అందిన పేమెంట్లు.',
  'the daily work (fills, lights, bills, payments)':
    'రోజువారీ పని (ఫిల్లింగ్‌లు, లైట్లు, బిల్లులు, పేమెంట్లు)',
  'At the nozzle': 'నాజిల్ దగ్గర',
  'My fills today': 'ఈ రోజు నా ఫిల్స్',
  'The owner’s day': 'యజమాని రోజు',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: ఆకుపచ్చ, ఎరుపు, అంబర్ కార్డ్, తప్పు ఫిల్‌ను సరిచేయడం',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'నాజిల్ దగ్గర: ఆకుపచ్చ అంటే నింపండి; ఎరుపు అంటే ఈ రోజు అభ్యర్థన లేదు (క్రెడిట్ లేదు, నగదు పర్వాలేదు); రూపాయలు మిగిలిన క్రెడిట్ దాటితే మేనేజర్ PIN కావాలి. తప్పు ఫిల్లింగ్‌ను రెండు నిమిషాల లోపు "Fix" తో సరిచేయవచ్చు.',
  'the green, red and amber card, and fixing a wrong fill':
    'ఆకుపచ్చ, ఎరుపు, అంబర్ కార్డ్, తప్పు ఫిల్‌ను సరిచేయడం',
  'The green card': 'ఆకుపచ్చ కార్డ్',
  'The red card': 'ఎరుపు కార్డ్',
  'More than the credit left': 'మిగిలిన క్రెడిట్ కంటే ఎక్కువ',
  'A wrong fill': 'తప్పు ఫిల్',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'తప్పు PIN వేస్తే ఇంకా ఎన్ని ప్రయత్నాలు మిగిలి ఉన్నాయో చూపిస్తుంది; ఐదు తప్పులు వేస్తే పదిహేను నిమిషాలు లాక్ అవుతుంది. యజమాని PIN ని Staff నుండి మారుస్తారు, మీ సొంత PIN ని మీరు Menu నుండి మార్చుకుంటారు, ప్రధాన యజమాని లాక్ అయితే MDG కి కాల్ చేయండి.',
  'a wrong or forgotten PIN (Pump app)': 'తప్పు లేదా మర్చిపోయిన PIN (Pump యాప్)',
  'A wrong PIN': 'తప్పు PIN',
  'The owner changes the PIN': 'యజమాని PIN ని మారుస్తారు',
  'Try again': 'మళ్ళీ ప్రయత్నించండి',
  'Changing your own PIN': 'మీ సొంత PIN ని మార్చుకోవడం',
  'The primary owner’s PIN': 'ప్రధాన యజమాని PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: మీ సొంత ఫోన్‌తో పెట్రోల్ బంక్‌లో చేరండి (ఏ బటన్?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ఇప్పటికే Khata Kavach లో ఉన్న పెట్రోల్ బంక్‌లో చేరడం: "Add this phone to a pump" నొక్కండి, ప్రధాన యజమాని నంబర్ టైప్ చేయండి, కోడ్ అతని WhatsApp కి వెళ్తుంది, తర్వాత మీ పేరు, PIN. తప్పు బటన్ నొక్కితే ఏం చేయాలి.',
  'join a pump with your own phone (which button?)':
    'మీ సొంత ఫోన్‌తో పెట్రోల్ బంక్‌లో చేరండి (ఏ బటన్?)',
  'The right button': 'సరైన బటన్',
  'The owner’s number': 'యజమాని నంబర్',
  'The code': 'కోడ్',
  'Your name, your PIN': 'మీ పేరు, మీ PIN',
  'Tapped the wrong button?': 'తప్పు బటన్ నొక్కారా?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: యజమానిని చేయండి, లేదా మేనేజర్‌గా మారండి',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump యాప్‌లో యజమాని ఎవరినైనా యజమానిని చేయవచ్చు, లేదా ఒక యజమానిని మేనేజర్‌ను చేయవచ్చు. ప్రధాన యజమాని (బంక్‌ను మొదలుపెట్టినవారు) ఈ పాత్రను ముందుగా అప్పగిస్తారు, మరో యజమాని WhatsApp కి వచ్చే కోడ్‌తో, తర్వాత తాను తప్పుకోవచ్చు. మేనేజర్లు, నాజిల్ మనుషులు చేయలేరు.',
  'Make an owner, or step down': 'యజమానిని చేయండి, లేదా మేనేజర్‌గా మారండి',
  'Menu, Staff, and Owner as the role': 'మెనూ, సిబ్బంది, పాత్రగా యజమాని',
  'The app explains first, then Yes': 'యాప్ ముందు వివరిస్తుంది, తర్వాత అవును',
  'Make another owner a manager': 'మరో యజమానిని మేనేజర్‌గా చేయండి',
  'After he becomes a manager': 'అతను మేనేజర్ అయిన తర్వాత',
  'The primary owner hands over first': 'ప్రధాన యజమాని మొదట అప్పగిస్తారు',
  'Make another owner the primary': 'మరో యజమానిని ప్రధాన యజమానిగా చేయండి',
  'Your PIN, then their mobile': 'మీ PIN, తర్వాత వారి మొబైల్',
  'Now your own name, then Manager': 'ఇప్పుడు మీ సొంత పేరు, తర్వాత మేనేజర్',
  'Step down to manager yourself': 'మీరే మేనేజర్‌గా మారండి',
  'Only an owner decides': 'యజమాని మాత్రమే నిర్ణయిస్తారు',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: కొత్త వ్యక్తికి ఫోన్ ఇవ్వండి (యజమాని కోసం)',
  'give a new person a phone (for the owner)': 'కొత్త వ్యక్తికి ఫోన్ ఇవ్వండి (యజమాని కోసం)',
  'The Phones page': 'ఫోన్ల పేజీ',
  'Confirm your number first': 'ముందు మీ నంబర్‌ను నిర్ధారించండి',
  'Send it to the new person': 'కొత్త వ్యక్తికి పంపండి',
  'Who gets the code': 'కోడ్ ఎవరికి వస్తుంది',
  'His first PIN': 'అతని మొదటి PIN',
  'Switch a phone off': 'ఫోన్‌ను ఆఫ్ చేయండి',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: ఎంత బాకీ ఉంది, దాన్ని అడగడం, బిల్లు చేయడం, పేమెంట్ నమోదు చేయడం',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"Total owed" నుండి ఈ రోజు క్రెడిట్, నెల క్రెడిట్ చూడండి; ట్రాన్స్‌పోర్టర్ పేజీ నుండి WhatsApp లో అడగండి; "Make bill" తో నంబర్ ఉన్న బిల్లు చేసి పంపండి; "Money received" తో అందిన డబ్బును నమోదు చేయండి.',
  'what is owed, asking for it, making a bill, recording a payment':
    'ఎంత బాకీ ఉంది, దాన్ని అడగడం, బిల్లు చేయడం, పేమెంట్ నమోదు చేయడం',
  'How much is owed': 'ఎంత బాకీ ఉంది',
  'Ask for the money': 'డబ్బు అడగండి',
  'Make the bill': 'బిల్లు చేయండి',
  'Money received': 'డబ్బు అందింది',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: పెట్రోల్ బంక్ బ్యాంక్ అకౌంట్ (బ్యాంక్, చివరి నాలుగు అంకెలు)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'పేమెంట్ జరిగిందని ఒక అలర్ట్ చెబుతుంది; డబ్బు ఖాతాకు చేరిందని బ్యాంక్ నిర్ధారిస్తుంది. బంక్ ఆన్‌లైన్ డబ్బు వెళ్లే ఖాతా బ్యాంక్‌ను ఎంచుకుని, దాని చివరి నాలుగు అంకెలు మాత్రమే టైప్ చేయండి. ఎప్పుడూ పూర్తి ఖాతా నంబర్, పాస్వర్డ్, PIN లేదా OTP టైప్ చేయవద్దు.',
  'the pump’s bank account (the bank and last four digits)':
    'పెట్రోల్ బంక్ బ్యాంక్ అకౌంట్ (బ్యాంక్, చివరి నాలుగు అంకెలు)',
  Why: 'ఎందుకు',
  'Pick the bank': 'బ్యాంక్‌ను ఎంచుకోండి',
  'The last four digits': 'చివరి నాలుగు అంకెలు',
  Done: 'పూర్తయింది',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: కార్డ్ మెషిన్, కార్డ్ డబ్బు సరైన రోజున లెక్కలోకి రావడానికి',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'కార్డ్ డబ్బు మరుసటి రోజు ఒకే మొత్తంగా బ్యాంక్‌కు చేరుతుంది; మెషిన్‌ను చేర్చితే అది సరైన రోజున లెక్కలోకి వస్తుంది. మెషిన్ పేరు, ఎవరి మెషిన్, ఏ ఖాతా. కీ చేర్చిన Paytm లేదా PhonePe మెషిన్‌కు ఇంకేమీ అవసరం లేదు; మిగతా వాటికి రాత్రి స్లిప్ ఫోటో కావాలి.',
  'the card machine, so card money counts on the right day':
    'కార్డ్ మెషిన్, కార్డ్ డబ్బు సరైన రోజున లెక్కలోకి రావడానికి',
  'Three things': 'మూడు విషయాలు',
  'The night slip': 'రాత్రి స్లిప్',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: ఉదయపు లెక్క (ఆన్‌లైన్ డబ్బు, డ్రాయర్ నగదు)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'సెటప్ తర్వాత, ప్రతి ఉదయం: నిన్నటి మొత్తం ఆన్‌లైన్ డబ్బు, డ్రాయర్‌లో ఉండాల్సిన నగదు (ఫ్యూయల్ అమ్మకాలు మైనస్ క్రెడిట్, ఫ్లీట్ కార్డ్‌లు, ఆన్‌లైన్). డబ్బు వచ్చిన ప్రతి మార్గం విడిగా చూపిస్తుంది; రోజువారీ లింక్ లేని బ్యాంక్ గత నెల స్టేట్‌మెంట్‌ను 7వ తేదీలోగా పంపుతుంది.',
  'the morning account (online money and drawer cash)':
    'ఉదయపు లెక్క (ఆన్‌లైన్ డబ్బు, డ్రాయర్ నగదు)',
  'Setup finished': 'సెటప్ పూర్తయింది',
  'Yesterday’s online money': 'నిన్నటి ఆన్‌లైన్ డబ్బు',
  'Cash in the drawer': 'డ్రాయర్‌లో క్యాష్',
  'Where it came from': 'ఎక్కడినుండి వచ్చింది',
  'Once a month': 'నెలకు ఒకసారి',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'Menu లో Online payments: ప్రతి ఉదయం, నిన్నటి ఆన్‌లైన్ డబ్బు, డ్రాయర్‌లో ఉండాల్సిన నగదు. యాప్ చూడటం మాత్రమే చేస్తుంది: డబ్బు పంపే బటన్ లేదు, బ్యాంక్ పాస్వర్డ్, PIN లేదా OTP ని మేము ఎప్పుడూ అడగము. ఒక్కసారి చేసే సెటప్; మొదటి దశ మాత్రమే అవసరం.',
  'what Online payments is, and is it safe': 'Online payments అంటే ఏమిటి, అది సురక్షితమేనా',
  'Where to find it': 'ఎక్కడ దొరుకుతుంది',
  'Is it safe?': 'సురక్షితమేనా?',
  'What there is to do': 'ఏం చేయాలి',
  Start: 'ప్రారంభం',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ప్రతి ఉదయం బ్యాంక్ స్టేట్‌మెంట్, దానంతట అదే',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'మీ బ్యాంక్‌ను లింక్ చేయగలిగినప్పుడు కనిపిస్తుంది: ఒక్కసారి ఆమోదించండి, ప్రతి ఉదయం స్టేట్‌మెంట్ దానంతట అదే వస్తుంది. "Link bank", మీ PIN, తర్వాత బ్యాంక్ సొంత పేజీలో లాగిన్, OTP మీరే టైప్ చేయండి. కొన్ని బ్యాంక్‌లకు రెండు మూడు రోజులు పడుతుంది; మేము చదవడం మాత్రమే చేయగలము.',
  'the bank statement every morning, by itself': 'ప్రతి ఉదయం బ్యాంక్ స్టేట్‌మెంట్, దానంతట అదే',
  'What it does': 'ఇది ఏం చేస్తుంది',
  'Your bank’s way': 'మీ బ్యాంక్ పద్ధతి',
  'The bank’s own page': 'బ్యాంక్ స్వంత పేజీ',
  Approval: 'ఆమోదం',
  'Who it is for': 'ఇది ఎవరికి',
  'Where the key is': 'కీ ఎక్కడ ఉంది',
  'Enter it here': 'ఇక్కడ నమోదు చేయండి',
  'The key is safe': 'కీ సురక్షితంగా ఉంటుంది',
  'The check': 'పరిశీలన',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'PhonePe, Paytm లేదా బ్యాంక్ యాప్ డబ్బు అందిన అలర్ట్‌లు వచ్చే Android ఫోన్‌లో: "Switch on", మీ PIN, ఫోన్ సెట్టింగ్స్‌లో Khata Kavach Pump ఆన్, బ్యాటరీ పరిమితి వద్దు, ఒక రూపాయి పరిశీలన. డబ్బు అందిన అలర్ట్‌లు మాత్రమే చదువుతుంది.',
  'payment alerts on the counter phone': 'కౌంటర్ ఫోన్‌లో పేమెంట్ అలర్ట్‌లు',
  'Which phone': 'ఏ ఫోన్',
  'Know this first': 'ముందు ఇది తెలుసుకోండి',
  'What we read': 'మేము ఏం చదువుతాము',
  'Your PIN': 'మీ PIN',
  'The phone’s settings': 'ఫోన్ సెట్టింగ్స్',
  Battery: 'బ్యాటరీ',
  'The one-rupee check': 'ఒక రూపాయి పరిశీలన',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: ప్రధాన యజమాని ఎవరు, దాన్ని మరొకరికి అప్పగించడం',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'బంక్‌ను మొదలుపెట్టినవారు ప్రధాన యజమాని; ప్రతి కొత్త ఫోన్ కోడ్ అతని WhatsApp కి వెళ్తుంది. ఇతర యజమానులు అతన్ని మార్చలేరు, ఆపివేయలేరు. మరో యజమానికి అప్పగించడానికి: మీ PIN, అతని నంబర్, అతని WhatsApp లో వచ్చిన కోడ్.',
  'who the primary owner is, and handing it on': 'ప్రధాన యజమాని ఎవరు, దాన్ని మరొకరికి అప్పగించడం',
  'Who the primary owner is': 'ప్రధాన యజమాని ఎవరు',
  'Hand it to another owner': 'మరొక యజమానికి అప్పగించండి',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'ప్రతి ఉదయం ఈ రోజు రేట్లు ఎంటర్ చేయండి (లేదా "same as yesterday"); ఫిల్లింగ్‌లో రూపాయలు టైప్ చేస్తే యాప్ లీటర్లు లెక్కిస్తుంది. వింత రేటు ఉంటే అడుగుతుంది. సిగ్నల్ లేకపోతే ఫిల్లింగ్ ఫోన్‌లోనే ఉండి, సిగ్నల్ తిరిగి వచ్చినప్పుడు వెళ్తుంది.',
  'the morning rate, and when there is no signal': 'ఉదయం రేటు, సిగ్నల్ లేనప్పుడు',
  'The morning rate': 'ఉదయం రేటు',
  'Why the rate': 'రేటు ఎందుకు',
  'No signal': 'సిగ్నల్ లేదు',
  'Signal is back': 'సిగ్నల్ మళ్ళీ వచ్చింది',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: మీ పెట్రోల్ బంక్ మొదలుపెట్టండి (మొదటి రోజు)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'పెట్రోల్ బంక్ యజమాని మొదటి రోజు: యాప్‌లో మీ పెట్రోల్ బంక్ మొదలుపెట్టండి, WhatsApp కోడ్‌తో మీ నంబర్ నిర్ధారించండి, ఫ్యూయల్స్, పెట్రోల్ బంక్ వివరాలు, మొదటి ట్రాన్స్‌పోర్టర్, ఒక నాజిల్ మనిషి, పెట్రోల్ బంక్ ఫోన్ ఎంచుకోండి.',
  'start your pump (the first day)': 'మీ పెట్రోల్ బంక్ మొదలుపెట్టండి (మొదటి రోజు)',
  'The first transporter': 'మొదటి ట్రాన్స్‌పోర్టర్',
  'A nozzle man and phones': 'నాజిల్ మనిషి, ఫోన్లు',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: కొత్త ఫోన్, మర్చిపోయిన PIN, లేదా రెండో పెట్రోల్ బంక్ లింక్',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'నంబర్ ఇప్పటికే Khata Kavach లో ఉన్నవారి కోసం: "Sign in to your account", మీ నంబర్, WhatsApp కోడ్, తర్వాత మీ PIN. మర్చిపోతే, "Forgot your PIN?" అదే కోడ్‌తో కొత్తది చేస్తుంది; మీ ఇతర ఫోన్‌లు లాగౌట్ అవుతాయి.',
  'new phone, forgotten PIN, or a second pump’s link':
    'కొత్త ఫోన్, మర్చిపోయిన PIN, లేదా రెండో పెట్రోల్ బంక్ లింక్',
  'A second pump’s link': 'రెండో పెట్రోల్ బంక్ లింక్',
  'Mobile and code': 'మొబైల్ మరియు కోడ్',
  'You are in': 'మీరు లోపలికి వచ్చారు',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'పెట్రోల్ బంక్ WhatsApp లో లింక్ పంపింది: దాన్ని తెరవండి, మీ పేరు ఎంటర్ చేయండి, మీ సొంత WhatsApp కి వచ్చిన కోడ్‌తో మీ మొబైల్‌ను నిర్ధారించండి (నంబర్‌ను బంక్ వారు టైప్ చేశారు, మీరు కాదు), మీ PIN చేసుకోండి, బంక్ నిబంధనలపై "I agree" నొక్కండి.',
  'the pump’s link, the first time': 'పెట్రోల్ బంక్ లింక్, మొదటిసారి',
  'Open the link': 'లింక్ తెరవండి',
  'Confirm your mobile': 'మీ మొబైల్ నిర్ధారించండి',
  'The pump’s terms': 'బంక్ నిబంధనలు',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'Home లో మిగిలిన క్రెడిట్, బాకీ కనిపిస్తాయి; "Bills" లో బంక్ బిల్లు, UPI పే బటన్ ఉంటాయి; "See account" లో ప్రతి ఫిల్లింగ్ జాబితా ఉంటుంది, ఒక లైన్‌లో ఫ్యూయల్, లీటర్లు, రేటు, ఎప్పుడు, ఎవరు నింపారు అని చూపిస్తుంది.',
  'read your account, the bill and every fill': 'మీ ఖాతా, బిల్లు, ప్రతి ఫిల్లింగ్ చదవండి',
  Home: 'హోమ్',
  'The bill': 'బిల్లు',
  'The account': 'ఖాతా',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ట్రాన్స్‌పోర్టర్ ఇంతకు ముందు నుండి బాకీ ఉన్నది నమోదు చేయండి',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ట్రాన్స్‌పోర్టర్‌ను చేర్చేటప్పుడు, "Does he owe from before?" కి అవును అని సమాధానం ఇచ్చి, కాగితం పుస్తకంలోని బ్యాలెన్స్ టైప్ చేయండి; ముందే చేర్చినవారికి, అతని పేజీ → More → Add the old balance; నిబంధనలకు ఒప్పుకునే ముందు ట్రాన్స్‌పోర్టర్ ఆ మొత్తాన్ని చూస్తాడు.',
  'enter what a transporter already owes from before':
    'ట్రాన్స్‌పోర్టర్ ఇంతకు ముందు నుండి బాకీ ఉన్నది నమోదు చేయండి',
  'A new transporter': 'కొత్త ట్రాన్స్‌పోర్టర్',
  'Credit from before': 'ముందు నుండి ఉన్న క్రెడిట్',
  Added: 'చేర్చబడింది',
  'A transporter added earlier': 'ఇంతకు ముందు చేర్చిన ట్రాన్స్‌పోర్టర్',
  'On the transporter’s phone': 'ట్రాన్స్‌పోర్టర్ ఫోన్‌లో',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ట్రాన్స్‌పోర్టర్ యజమాని Settings లో People తెరిచి, మేనేజర్‌ను చేర్చి WhatsApp లో లింక్ పంపుతారు (అతను తన సొంత PIN చేసుకుంటాడు), ఎవరినైనా ఆపివేస్తారు, Trucks లో ఒకేసారి చాలా ట్రక్ నంబర్లను పేస్ట్ చేస్తారు.',
  'add a manager and trucks': 'మేనేజర్‌ను, ట్రక్కులను చేర్చండి',
  People: 'మనుషులు',
  'Name and role': 'పేరు, పాత్ర',
  'Send the link': 'లింక్ పంపండి',
  'Switching someone off': 'ఒకరిని ఆపివేయడం',
  Trucks: 'ట్రక్కులు',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: మీరే సైన్ అప్ అవ్వండి, పెట్రోల్ బంక్ మిమ్మల్ని తర్వాత చేర్చుతుంది',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'మీ సొంత మొబైల్ తో మీరే సైన్ అప్ అవ్వండి: మీ నంబర్, మీ WhatsApp లోని కోడ్, మీ పేరు, PIN. పెట్రోల్ బంక్ మీ నంబర్ ను చేర్చినప్పుడు, దాని పేరు యాప్ లో కనిపిస్తుంది: నిబంధనలు చదివి "నేను అంగీకరిస్తున్నాను" నొక్కండి.',
  'sign yourself up, a pump adds you later':
    'మీరే సైన్ అప్ అవ్వండి, పెట్రోల్ బంక్ మిమ్మల్ని తర్వాత చేర్చుతుంది',
  'Your mobile': 'మీ మొబైల్',
  'Name and PIN': 'పేరు మరియు PIN',
  'Waiting for a pump': 'పెట్రోల్ బంక్ కోసం ఎదురుచూస్తున్నారు',
  'A pump adds you': 'పెట్రోల్ బంక్ మిమ్మల్ని చేర్చుతుంది',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ట్రాన్స్పోర్టర్ కోసం: పెట్రోల్ బంక్ లింక్ నుండి మొదటిసారి లాగిన్ అవ్వడం, ప్రతి ఉదయం రిక్వెస్ట్ లు పంపడం, "పెట్రోల్ బంక్ కి చేరింది", "నింపారు", పెట్రోల్ బంక్ బిల్లు, అకౌంట్, ట్రక్కులను చేర్చడం.',
  'a tour of the app': 'యాప్ పరిచయం',
  'The first time': 'మొదటిసారి',
  'The daily work': 'రోజువారీ పని',
  'Bills and the account': 'బిల్లులు మరియు అకౌంట్',
  'Paying your bill: the autopay approval': 'మీ బిల్లు పేమెంట్: ఆటోపే ఆమోదం',
  'What the bill is for, and the link': 'బిల్లు దేనికి, మరియు లింక్',
  'Open the link, approve once': 'లింక్ తెరవండి, ఒక్కసారి ఆమోదించండి',
  'The first month, then every month': 'మొదటి నెల, తర్వాత ప్రతి నెల',
  'The receipt and GST invoice in the app': 'యాప్ లో రసీదు, GST ఇన్వాయిస్',
  'Stop autopay any time': 'ఆటోపేను ఎప్పుడైనా ఆపవచ్చు',
  'No autopay: a one-time link': 'ఆటోపే లేదు: ఒకసారి వాడే లింక్',
  'Not happy: the first month back in full': 'సంతృప్తి లేకపోతే: మొదటి నెల పూర్తిగా వెనక్కి',
  'Any question, ask in the chat': 'ఏ ప్రశ్న ఉన్నా, చాట్‌లో అడగండి',
  'A zero is a reading': 'సున్నా కూడా ఒక రీడింగ్',
  'One dead tank gauge can wreck a whole month':
    'ఒక్క పాడైన ట్యాంక్ గేజ్ మొత్తం నెలను పాడు చేయగలదు',
  'The nozzle sells': 'నాజిల్ అమ్ముతుంది',
  'sold from a tank that reported empty': 'ఖాళీ అని చూపిన ట్యాంక్ నుండి అమ్మినది',
  'False "extra stock" alerts': 'తప్పుడు "అదనపు స్టాక్" అలర్ట్‌లు',
  'Nozzle mapped right': 'నాజిల్ సరిగ్గా జత చేశారు',
  'Dead meter, live nozzle': 'పని చేయని మీటర్, పని చేసే నాజిల్',
  'A dead gauge shows up on day one': 'పని చేయని గేజ్ మొదటి రోజే తెలుస్తుంది',
  Recap: 'సారాంశం',
  'What one litre costs': 'ఒక లీటర్ ఖరీదు ఎంత',
  'The invoice total': 'ఇన్వాయిస్ మొత్తం',
  'the landed cost of one litre': 'ఒక లీటర్ మీ బంక్‌కి చేరే ఖరీదు',
  'One litre, two losses': 'ఒక లీటర్, రెండు నష్టాలు',
  'just one percent, in litres': 'కేవలం ఒక శాతం, లీటర్లలో',
  'One percent is not small': 'ఒక శాతం చిన్నది కాదు',
  'Sales this month': 'ఈ నెల అమ్మకాలు',
  'The column that quietly counts the same fuel twice':
    'ఒకే ఫ్యూయల్‌ని నిశ్శబ్దంగా రెండుసార్లు లెక్కించే కాలమ్',
  'the day the count starts again': 'లెక్క మళ్ళీ మొదలయ్యే రోజు',
  'Starts at zero': 'సున్నా నుండి మొదలవుతుంది',
  'The gap: about 3,200 litres': 'తేడా: సుమారు 3,200 లీటర్లు',
  'The same fuel, counted twice': 'ఒకే ఫ్యూయల్, రెండుసార్లు లెక్కించారు',
  "Tonight's check": 'ఈ రాత్రి పరిశీలన',
  "Every day's total, reconciled": 'ప్రతి రోజు మొత్తం, సరిచూసినది',
  'Three books by 10 am': 'ఉదయం 10 గంటలకల్లా మూడు పుస్తకాలు',
  'The cheapest work on the whole board': 'మొత్తం బోర్డులో అత్యంత చవకైన పని',
  'By 10 am': 'ఉదయం 10 గంటలకల్లా',
  "o'clock, and all three are ready": 'గంటలకు, మూడూ సిద్ధంగా ఉంటాయి',
  'Dip and density': 'డిప్, సాంద్రత',
  'Ten minutes daily': 'రోజూ పది నిమిషాలు',
  'One pen, one sitting': 'ఒక పెన్ను, ఒకే సారి కూర్చొని',
  "The day's list, on your phone": 'ఈ రోజు జాబితా, మీ ఫోన్‌లో',
  'Decant a tanker properly': 'ట్యాంకర్‌ను సరిగ్గా డికాంట్ చేయండి',
  'The clip, the chain, the dip, the sample, the papers': 'క్లిప్, చైన్, డిప్, శాంపిల్, పత్రాలు',
  'Decanting, done properly': 'డికాంటింగ్, సరిగ్గా చేయడం',
  'Dip and check': 'డిప్ తీసి పరిశీలించండి',
  'Before a single drop comes out': 'ఒక్క చుక్క కూడా రాకముందే',
  'The moment it is done, stow both back where they belong':
    'పని పూర్తి కాగానే, రెండింటినీ వాటి స్థానంలో తిరిగి పెట్టండి',
  'Into the sample box': 'శాంపిల్ బాక్స్‌లోకి',
  'Empty tanker, half a record': 'ఖాళీ ట్యాంకర్, సగం రికార్డు',
  'Every tanker on record, without chasing anyone':
    'ప్రతి ట్యాంకర్ రికార్డులో ఉంటుంది, ఎవరి వెంటా పడాల్సిన అవసరం లేదు',
  'Six declarations': 'ఆరు డిక్లరేషన్లు',
  'Each one on its own clock, and nobody sends a reminder':
    'ప్రతిదానికీ దాని సొంత గడువు, ఎవరూ రిమైండర్ పంపరు',
  'filings, on six separate clocks': 'ఆరు వేర్వేరు గడువులపై దాఖలు చేయాల్సినవి',
  'Six filings, six clocks': 'ఆరు దాఖలాలు, ఆరు గడువులు',
  'So watch the quarterly and yearly ones hardest':
    'కాబట్టి త్రైమాసిక, వార్షిక వాటిని అన్నింటికంటే ఎక్కువ గమనించండి',
  'A hole in the record': 'రికార్డులో ఖాళీ',
  'The whole list, one sheet': 'పూర్తి జాబితా, ఒకే షీట్‌లో',
  "Your outlet's own list, with your own dates on it":
    'మీ పెట్రోల్ బంక్ సొంత జాబితా, మీ సొంత తేదీలతో',
  'The density on the invoice': 'ఇన్వాయిస్ లో సాంద్రత',
  'Your proof that what you ordered is what arrived':
    'మీరు ఆర్డర్ చేసినదే వచ్చిందనడానికి మీ రుజువు',
  'Every product its own figure, every load its own':
    'ప్రతి ఉత్పత్తికి దాని సొంత సంఖ్య, ప్రతి లోడ్‌కి దాని సొంతం',
  'degrees — one yardstick for all': 'డిగ్రీలు — అందరికీ ఒకే కొలమానం',
  'The invoice figure': 'ఇన్వాయిస్ లోని సంఖ్య',
  'On one product line': 'ఒకే ఉత్పత్తి లైన్‌పై',
  'Calibrated instruments': 'క్యాలిబ్రేట్ చేసిన పరికరాలు',
  'Written up afterwards': 'తర్వాత రాసినది',
  'The invoice figure and your reading, side by side':
    'ఇన్వాయిస్ లోని సంఖ్య, మీ రీడింగ్, పక్కపక్కనే',
  'Let the tank settle': 'ట్యాంక్ స్థిరపడనివ్వండి',
  'Why a dip taken straight after a decant lies to you':
    'డికాంట్ చేసిన వెంటనే తీసిన డిప్ ఎందుకు తప్పుగా చూపిస్తుంది',
  'A settled tank': 'స్థిరపడిన ట్యాంక్',
  'over, in a single morning': 'ఒకే ఉదయంలో ఎక్కువగా',
  'The arithmetic of one closed day': 'ముగిసిన ఒక రోజు లెక్క',
  'Two false lines': 'రెండు తప్పుడు లైన్లు',
  "Every day's arithmetic, on your phone": 'ప్రతి రోజు లెక్క, మీ ఫోన్‌లో',
  'The three-day clock': 'మూడు రోజుల గడువు',
  'Money in the account': 'అకౌంట్ లో ఉన్న డబ్బు',
  'days to deposit': 'డిపాజిట్ చేయడానికి రోజులు',
  'These count as holidays': 'ఇవి సెలవులుగా లెక్కిస్తారు',
  'Credit taken': 'తీసుకున్న క్రెడిట్',
  'Nobody reminds you': 'మీకు ఎవరూ గుర్తు చేయరు',
  'On your phone daily: how much, and by when': 'రోజూ మీ ఫోన్‌లో: ఎంత, ఎప్పటికల్లా',
  'Seals and the certificate': 'సీళ్లు, సర్టిఫికెట్',
  'Every quantity argument ends at these two pieces of paper':
    'పరిమాణం గురించిన ప్రతి వాదనా ఈ రెండు కాగితాల దగ్గరే ముగుస్తుంది',
  'Both arguments stop right here': 'రెండు వాదనలూ ఇక్కడే ఆగిపోతాయి',
  'points, for this one job': 'పాయింట్లు, ఈ ఒక్క పని కోసం',
  'Three jobs, one piece of paper': 'మూడు పనులు, ఒకే కాగితం',
  'Intact on every DU': 'ప్రతి DU పై చెక్కుచెదరకుండా',
  'You have it, but it is not shown': 'మీ దగ్గర ఉంది, కానీ చూపించడం లేదు',
  'The date, the seal check, and the proof': 'తేదీ, సీల్ పరిశీలన, రుజువు',
  'The electrical audit list': 'ఎలక్ట్రికల్ ఆడిట్ జాబితా',
  'Cheap work that sits on somebody else’s list': 'చవకైన పని, కానీ వేరొకరి జాబితాలో ఉన్నది',
  'From one working pump’s own sheet': 'పని చేస్తున్న ఒక పెట్రోల్ బంక్ సొంత షీట్ నుండి',
  'Wipe the electrical panel': 'ఎలక్ట్రికల్ ప్యానెల్‌ను తుడవండి',
  'To do it': 'దీన్ని చేయడానికి',
  'condition that can stop supply': 'సరఫరాను ఆపగలిగే పరిస్థితి',
  'The proof was never kept': 'రుజువు ఎప్పుడూ భద్రపరచలేదు',
  'When it was done, by whom, and where the proof is':
    'ఎప్పుడు చేశారు, ఎవరు చేశారు, రుజువు ఎక్కడ ఉంది',
  'The count starts again': 'లెక్క మళ్ళీ మొదలవుతుంది',
  'The day of an inspection, your old measuring period closes':
    'తనిఖీ రోజున, మీ పాత కొలత కాలం ముగుస్తుంది',
  'permissible on tank stock': 'ట్యాంక్ స్టాక్ మీద అనుమతించిన మొత్తం',
  'From the old date': 'పాత తేదీ నుండి',
  'The report’s day': 'రిపోర్ట్ రోజు',
  'The date was never moved': 'తేదీ ఎప్పుడూ మార్చలేదు',
  'New date, new dip, new readings — done for you':
    'కొత్త తేదీ, కొత్త డిప్, కొత్త రీడింగ్లు — మీ కోసం చేసి ఉంటాయి',
  'Invoice litres, dip litres': 'ఇన్వాయిస్ లీటర్లు, డిప్ లీటర్లు',
  'Invoice vs dip': 'ఇన్వాయిస్ వర్సెస్ డిప్',
  'On the invoice': 'ఇన్వాయిస్ లో',
  'the gap on that one load': 'ఆ ఒక్క లోడ్ లో తేడా',
  'Pick one basis and keep it': 'ఒక ప్రాతిపదికను ఎంచుకుని దానినే కొనసాగించండి',
  'Invoice litres in the book': 'రిజిస్టర్ లో ఇన్వాయిస్ లీటర్లు',
  'Every load, one consistent basis': 'ప్రతి లోడ్ కి ఒకే ప్రాతిపదిక',
  'What quietly moves money on your oil-company account':
    'మీ ఆయిల్ కంపెనీ అకౌంట్ లో చప్పుడు లేకుండా డబ్బు కదిలించేవి ఏమిటి',
  'What you assume': 'మీరు ఊహించేది',
  'kinds of line on one account': 'ఒకే ఖాతాలో ఉండే లైన్ల రకాలు',
  'Not fuel, still on the account': 'ఫ్యూయల్ కాదు, అయినా ఖాతాలో ఉంది',
  'One name, a hundred and fifty fold difference': 'ఒకే పేరు, నూట యాభై రెట్ల తేడా',
  'Mark the fuel bills': 'ఫ్యూయల్ బిల్లులకు గుర్తు పెట్టండి',
  'You matched only two things': 'మీరు రెండు విషయాలను మాత్రమే సరిచూశారు',
  'Every line named, in your own language': 'ప్రతి లైన్ కి పేరు, మీ సొంత భాషలో',
  'The quarterly mock drill': 'మూడు నెలలకోసారి చేసే మాక్ డ్రిల్',
  'One drill, one declaration, and the indent opens':
    'ఒక డ్రిల్, ఒక డిక్లరేషన్, అప్పుడు ఇండెంట్ తెరుచుకుంటుంది',
  'times a year': 'సంవత్సరానికి ఇన్ని సార్లు',
  'Run the drill': 'డ్రిల్ చేయండి',
  'Drill done, not filed': 'డ్రిల్ చేశారు, ఫైల్ చేయలేదు',
  'A drill usually means': 'డ్రిల్ అంటే సాధారణంగా',
  'On your phone, before the date arrives': 'తేదీ రాకముందే మీ ఫోన్ లో',
  'Over and short': 'ఎక్కువ, తక్కువ',
  'Which way your stock variation runs, and why it matters':
    'మీ స్టాక్ వేరియేషన్ ఏ వైపు వెళ్తోంది, అది ఎందుకు ముఖ్యం',
  'variation is permitted': 'వేరియేషన్ కు అనుమతి ఉంది',
  'Stock over': 'స్టాక్ ఎక్కువ',
  'When the stock is short': 'స్టాక్ తక్కువ ఉన్నప్పుడు',
  'Measure the tank': 'ట్యాంక్ ను కొలవండి',
  'Found out far too late': 'చాలా ఆలస్యంగా తెలిసింది',
  'Your daily variation, on your phone': 'మీ రోజువారీ వేరియేషన్, మీ ఫోన్ లో',
  'Prove it with the slip': 'స్లిప్ తో రుజువు చేయండి',
  'The rupee counter tells you whether the litre counter was read right':
    'లీటర్ కౌంటర్ సరిగ్గా చదివారో లేదో రూపాయి కౌంటర్ చెబుతుంది',
  'Two numbers on the slip': 'స్లిప్ మీద రెండు సంఖ్యలు',
  'Today − yesterday': 'ఈ రోజు − నిన్న',
  'Both are saying the same thing': 'రెండూ ఒకే విషయాన్ని చెబుతున్నాయి',
  'One digit, misread': 'ఒక అంకె తప్పుగా చదివారు',
  'Keep these three in mind': 'ఈ మూడింటిని గుర్తుంచుకోండి',
  'A wrong digit caught before it is written down': 'తప్పు అంకెను రాయకముందే పట్టుకోవడం',
  'When your day closes': 'మీ రోజు ముగిసినప్పుడు',
  'A decision you make, not a detail that decides itself':
    'మీరు తీసుకునే నిర్ణయం, తనంతట తాను తేలే చిన్న విషయం కాదు',
  'Shift closed first': 'ముందుగా షిఫ్ట్ ముగించారు',
  'Shift closed': 'షిఫ్ట్ ముగిసింది',
  'The signs to look for': 'చూడవలసిన సంకేతాలు',
  'Correcting it day by day': 'రోజు రోజుకూ సరిచేయడం',
  'Patched every day': 'ప్రతి రోజూ సర్దుబాటు చేస్తున్నారు',
  'The daily figures, and the reason one looks wrong':
    'రోజువారీ లెక్కలు, ఒకటి తప్పుగా కనిపించడానికి కారణం',
  'A value for every job': 'ప్రతి పనికి ఒక విలువ',
  'Staff rewards worked out, not guessed at': 'సిబ్బంది రివార్డ్లు ఊహతో కాదు, లెక్కతో',
  'jobs, each written down by name': 'పనులు, ప్రతిదీ పేరుతో రాసి ఉంది',
  'Seven groups': 'ఏడు గ్రూపులు',
  'Job done': 'పని పూర్తయింది',
  'What sets the value': 'విలువను ఏది నిర్ణయిస్తుంది',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'మూడో పద్ధతి: ఒక్కో వాహనానికి, ఒక్కో ట్యాంక్ కి, లేదా ప్రతి ₹1,000 అమ్మకాలకు',
  '“Other work” — which work?': '“ఇతర పని” — ఏ పని?',
  'The list, ready and yours to change': 'జాబితా సిద్ధంగా ఉంది, మీరు మార్చుకోవచ్చు',
  'Two allowances, not one': 'ఒకటి కాదు, రెండు అలవెన్సులు',
  'What the permissible stock variation is actually made of':
    'అనుమతించిన స్టాక్ వేరియేషన్ లో అసలు ఏమేమి ఉంటాయి',
  'The gap between them is the variation': 'వాటి మధ్య తేడానే వేరియేషన్',
  'allowed on the stock in the tank': 'ట్యాంక్ లోని స్టాక్ మీద అనుమతించినది',
  'The evaporation and handling allowance': 'ఆవిరి, హ్యాండ్లింగ్ అలవెన్స్',
  'When the second one applies': 'రెండోది ఎప్పుడు వర్తిస్తుంది',
  '4% of stock': 'స్టాక్ లో 4%',
  'Your daily variation, with the band already worked out':
    'మీ రోజువారీ వేరియేషన్, బ్యాండ్ ముందే లెక్క వేసి',
  'Seven conditions': 'ఏడు షరతులు',
  'The short list checked before your next load': 'మీ తదుపరి లోడ్ ముందు సరిచూసుకునే చిన్న జాబితా',
  'conditions, before every load': 'ప్రతి లోడ్ ముందు చూడవలసిన షరతులు',
  'The seven': 'ఆ ఏడు',
  'Either way, it starts with something you can do today':
    'ఏ విధంగా అయినా, మీరు ఈ రోజే చేయగలిగిన దానితో మొదలవుతుంది',
  'One condition open': 'ఒక షరతు తెరిచి ఉంది',
  'You find out once it is late': 'ఆలస్యమైన తర్వాతే మీకు తెలుస్తుంది',
  'Which condition is open, in plain words': 'ఏ షరతు తెరిచి ఉందో, సాదా మాటల్లో',
  'Which day does the tanker belong to?': 'ట్యాంకర్ ఏ రోజుకు చెందుతుంది?',
  'A night delivery, a morning entry, and the day it counts on':
    'రాత్రి డెలివరీ, ఉదయం ఎంట్రీ, అది లెక్కలోకి వచ్చే రోజు',
  'Which day is the tanker?': 'ట్యాంకర్ ఏ రోజుది?',
  'One tanker, two dates': 'ఒక ట్యాంకర్, రెండు తేదీలు',
  'Tanker emptied': 'ట్యాంకర్ ఖాళీ చేశారు',
  'days, for a single tanker': 'ఒక్క ట్యాంకర్ కి ఇన్ని రోజులు',
  'Count it on the day it was emptied': 'ఖాళీ చేసిన రోజే లెక్కించండి',
  'A different date each time': 'ప్రతిసారీ వేరే తేదీ',
  'Every delivery, the same rule every time': 'ప్రతి డెలివరీకి, ప్రతిసారీ అదే నియమం',
  'The testing litres': 'పరీక్ష లీటర్లు',
  'Through the meter but never sold — and only if it goes back':
    'మీటర్ గుండా వెళ్ళింది కానీ అమ్మలేదు — అది తిరిగి వెళ్తేనే',
  'Drawn into the measure': 'కొలతలోకి తీసుకున్నది',
  'Put back': 'తిరిగి పెట్టినది',
  'Four columns in the register': 'రిజిస్టర్‌లో నాలుగు కాలమ్‌లు',
  'A shortage that was only test fuel': 'కేవలం పరీక్ష ఫ్యూయల్ వల్ల వచ్చిన తగ్గుదల',
  'Test fuel, kept in its own column': 'పరీక్ష ఫ్యూయల్, దాని సొంత కాలమ్‌లో',
  'The wall before the books': 'పుస్తకాల ముందు గోడ',
  'The papers that must hang, and the sheets that must be filled':
    'గోడపై వేలాడదీయాల్సిన పత్రాలు, నింపాల్సిన షీట్లు',
  'What has to be on show': 'కనిపించేలా ఉండాల్సినవి',
  'papers that carry the most weight': 'అత్యంత ముఖ్యమైన పత్రాలు',
  'The list names both, separately': 'జాబితాలో రెండూ, వేర్వేరుగా ఉంటాయి',
  'The sheets and the housekeeping': 'షీట్లు, పరిశుభ్రత పనులు',
  'Fill the sheets': 'షీట్లు నింపండి',
  'Nobody rings you': 'ఎవరూ మీకు ఫోన్ చేయరు',
  'Every licence date, in one place': 'ప్రతి లైసెన్స్ తేదీ, ఒకే చోట',
  'The water dip': 'నీటి డిప్',
  'The reading everyone takes and nobody reads': 'అందరూ తీసుకునే, ఎవరూ చదవని రీడింగ్',
  'Every tank, every day': 'ప్రతి ట్యాంక్, ప్రతి రోజు',
  'Paste on the rod': 'రాడ్‌కు పేస్ట్ రాయండి',
  'The tank dip': 'ట్యాంక్ డిప్',
  'What goes into the register': 'రిజిస్టర్‌లో ఏమి రాయాలి',
  "Every tank's water dip, every single day": 'ప్రతి ట్యాంక్ నీటి డిప్, ప్రతి రోజూ',
  'The two-hour window': 'రెండు గంటల విండో',
  'windows of two hours each': 'ఒక్కొక్కటి రెండు గంటల విండోలు',
  'What one window records': 'ఒక విండో ఏమి నమోదు చేస్తుంది',
  'Water-finding paste': 'నీటిని గుర్తించే పేస్ట్',
  'Inside the window': 'విండో లోపల',
  'There is no undo': 'వెనక్కి తీసుకునే అవకాశం లేదు',
  'Every window, in its own time': 'ప్రతి విండో, దాని సొంత సమయంలో',
  'Daily Sales Report (DSR)': 'డైలీ సేల్స్ రిపోర్ట్ (DSR)',
  'A short video': 'చిన్న వీడియో',
  'Open the app': 'యాప్ తెరవండి',
  'a photo': 'ఒక ఫోటో',
  'a video': 'ఒక వీడియో',
  'a voice note': 'ఒక వాయిస్ నోట్',
  'a document': 'ఒక పత్రం',
  'That does not fit the question': 'ఇది ప్రశ్నకు సరిపోవడం లేదు',
  'Remove Servo mobil from the island': 'ఐలాండ్ నుండి Servo mobil తీసివేయండి',
  'Add a customer to Extra Rewards': 'Extra Rewards లో ఒక కస్టమర్‌ను చేర్చండి',
  'Help with Automation price change': 'ఆటోమేషన్ లో ధర మార్పు విషయంలో సహాయం',
  'IndianOil declarations': 'IndianOil వారి డిక్లరేషన్లు',
  'Tanker assigned — order {0}.': 'ట్యాంకర్ కేటాయించాము — ఆర్డర్ {0}.',
  'Tanker assigned — your order.': 'ట్యాంకర్ కేటాయించాము — మీ ఆర్డర్.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ట్యాంకర్ కేటాయించారు — ఆర్డర్ {0} (ఇప్పుడే పోర్టల్ లో కనిపించింది).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ట్యాంకర్ కేటాయించారు — మీ ఆర్డర్ (ఇప్పుడే పోర్టల్ లో కనిపించింది).',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} కోసం మీ కాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్‌కు మీరు సంతకం చేసిన లేఖ కావాలి. ఆ లేఖను మేమే మీ కోసం తయారు చేశాము — అది ఈ మెసేజ్‌తో జతచేశాము.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'గుర్తు చేస్తున్నాము — కాలిబ్రేషన్ క్లెయిమ్ ({en}) కోసం మీరు సంతకం చేసిన లేఖ కోసం మేము ఇంకా ఎదురుచూస్తున్నాము.',
  '{0} tanker': '{0} ట్యాంకర్',
  '{0} tankers': '{0} ట్యాంకర్లు',
  ' {eta} hours promised.': ' {eta} గంటలు అని మాట ఇచ్చారు.',
  'Your order': 'మీ ఆర్డర్',
  '{0} thing left today': 'ఈ రోజు {0} పని మిగిలింది',
  '{0} things left today': 'ఈ రోజు {0} పనులు మిగిలాయి',
  ' — {0} late': ' — {0} ఆలస్యం',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul నుండి PDF డౌన్‌లోడ్ చేసుకోండి, తర్వాత కింద ఉన్న “Choose file” నొక్కి ఆ PDF ని ఎంచుకోండి. పత్రం ఫోటోను ఉపయోగించలేము.',
  'Valid till {expiresOn}.': '{expiresOn} వరకు చెల్లుబాటు అవుతుంది.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'మేము {en} కి DSR ను సరిదిద్దాము. దయచేసి ఇదే వాడండి, ఇంతకు ముందటి కాపీ వాడకండి.',
  'We received {amount} for {title}. Thank you.': '{title} కోసం మాకు {amount} అందింది. ధన్యవాదాలు.',
  'Your payment date for {title} is now {shortDay}.':
    '{title} కోసం మీ పేమెంట్ తేదీ ఇప్పుడు {shortDay} గా ఉంది.',
  '{no} is cancelled ({what})': '{no} రద్దు అయింది ({what})',
  'Delivery asked for: {dateWords}': 'అడిగిన డెలివరీ: {dateWords}',
  'FY {financialYear}': 'ఆర్థిక సంవత్సరం {financialYear}',
  'Before this: {fmtDay}': 'దీనికి ముందు: {fmtDay}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} లో (అనుకున్నది {fmtSeconds2})',
  'Started {start}': 'మొదలైంది {start}',
  'All clear {fmtClock}': 'అంతా సరిగా ఉంది {fmtClock}',
  "Filed {day}. The approval is IndianOil's.": '{day} న ఫైల్ చేశాము. ఆమోదం IndianOil దే.',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'క్యాలిబ్రేషన్ సబ్సిడీ క్లెయిమ్ {financialYear}: {fmtRs}',
  'Filed {fmtDay}': 'ఫైల్ చేసింది {fmtDay}',
  'Sent {when}': 'పంపింది {when}',
  'Next: {nextDate}': 'తర్వాత: {nextDate}',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} పోర్టల్ లో ఉంది ({what}){status}; ఇంకా ట్యాంకర్ లేదు{checked}',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ను IndianOil వారు ఇంకా అమలు చేయలేదు.',
  'The tanker on {orderLabel} has changed.': '{orderLabel} లోని ట్యాంకర్ మారింది.',
  'Your tanker plan is ready. {headlineSentences}':
    'మీ ట్యాంకర్ ప్లాన్ సిద్ధంగా ఉంది. {headlineSentences}',
  'Welcome to Dealer Kavach': 'Dealer Kavach కి స్వాగతం',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach యాప్ కి స్వాగతం',
  'Dealer Kavach: your code': 'Dealer Kavach: మీ కోడ్',
  'Your Dealer Kavach code': 'మీ Dealer Kavach కోడ్',
  'IndianOil will do it itself': 'IndianOil తానే చేస్తుంది',
  'IndianOil contractor': 'IndianOil కాంట్రాక్టర్',
  'XtraMile diesel': 'XtraMile డీజిల్',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat కోసం ఉన్న ఫీజును తీసేశాము',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat కి స్వాగతం',
  'From the IndianOil invoice.': 'IndianOil ఇన్వాయిస్ నుండి.',
  'IndianOil portal': 'IndianOil పోర్టల్',
  'From the IndianOil invoice': 'IndianOil ఇన్వాయిస్ నుండి',
  'IndianOil invoice': 'IndianOil ఇన్వాయిస్',
  'Indian Oil portal': 'Indian Oil పోర్టల్',
  'IndianOil\'s reason: "{reason}"': 'IndianOil చెప్పిన కారణం: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil చెప్పిన కారణం: "{notExecutedReason}"',
  'IndianOil says': 'IndianOil ఇలా చెబుతోంది',
  'IndianOil reference {ref}': 'IndianOil రిఫరెన్స్ {ref}',
  'IndianOil reference ': 'IndianOil రిఫరెన్స్ ',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services కోరినట్లు WhatsApp ఫోటోలు పంపండి',
  'Send WhatsApp photo to MDG': 'MDG కి WhatsApp ఫోటో పంపండి',
  'Darpan feedback': 'Darpan ఫీడ్‌బ్యాక్',
  'How Dealer Kavach works': 'Dealer Kavach ఎలా పని చేస్తుంది',
  'Getting started with Dealer Kavach': 'Dealer Kavach తో మొదలుపెట్టడం',
  'Kavach photos': 'Kavach ఫోటోలు',
  'What Kavach is': 'Kavach అంటే ఏమిటి',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: తప్పు లేదా మర్చిపోయిన PIN (Pump యాప్)',
  'The code from their WhatsApp': 'వారి WhatsApp లోని కోడ్',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: కౌంటర్ ఫోన్‌లో పేమెంట్ అలర్ట్‌లు',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: ఉదయం రేటు, సిగ్నల్ లేనప్పుడు',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: పెట్రోల్ బంక్ లింక్, మొదటిసారి',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: మీ ఖాతా, బిల్లు, ప్రతి ఫిల్లింగ్ చదవండి',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: మేనేజర్‌ను, ట్రక్కులను చేర్చండి',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: యాప్ పరిచయం',
  'With MDG Services': 'MDG Services తో',
  'Darpan reports': 'Darpan రిపోర్ట్‌లు',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'అయింది — ఆర్డర్ ఆపాము. ఇది పోర్టల్ లో పెట్టబడదు. దయచేసి మార్చిన ఆర్డర్ ను మళ్ళీ ఒకసారి పూర్తిగా చెప్పండి.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'అయింది — ఆర్డర్ ఆపాము. ఇది పోర్టల్ లో పెట్టబడదు.',
  'A payment made in the last day or two may not appear here yet.':
    'గత ఒకటి రెండు రోజుల్లో చేసిన పేమెంట్ ఇక్కడ ఇంకా కనిపించకపోవచ్చు.',
  'The depot does not take a load this small. Increase it.':
    'ఇంత చిన్న లోడ్‌ను డిపో తీసుకోదు. పరిమాణం పెంచండి.',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil నిధులను పరిశీలిస్తుంది; అవి తక్కువగా ఉంటే, ఆర్డర్ తీసుకోదు',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'ఈ ఫ్యూయల్ మీ పెట్రోల్ బంక్ లో కాంట్రాక్ట్ పై ఉంది; మేము కాంట్రాక్ట్ ఫ్యూయల్స్ ఆర్డర్ చేయము',
  'The tanker told earlier will not come on this order.':
    'ముందు చెప్పిన ట్యాంకర్ ఈ ఆర్డర్ పై రాదు.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'ఈ పెట్రోల్ బంక్ కి ఫ్యూయల్ ఆర్డర్ల పరిశీలన మా వైపు తాత్కాలికంగా ఆపి ఉంచాము, అందుకే ప్రస్తుతానికి ట్యాంకర్ల గురించి మీకు ఏ సమాచారం రాదు.',
  'IndianOil will be told it is not fixed': 'ఇది సరి కాలేదని IndianOil కి తెలియజేస్తాము',
  ' If it has not reached you, you can ask for it again from the app.':
    ' అది మీకు చేరకపోతే, యాప్ నుండి మళ్లీ అడగవచ్చు.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'పర్మిట్ పంపాము కానీ SDMS నుండి వచ్చిన సమాధానం పోయింది. టీమ్ పరిశీలిస్తుంది — రెండోసారి పంపడం జరగదు.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'ఆ ఫోటో 5 MB కంటే పెద్దది, IndianOil పేజీ దాన్ని తీసుకోదు. చిన్నది పంపండి.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'ఆ ఫోటో 500 KB కంటే పెద్దది, IndianOil పేజీ దాన్ని తీసుకోదు. చిన్నది పంపండి, లేదా కెమెరాతో మళ్లీ తీయండి.',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'మీ ట్యాంకర్ చాంబర్లు ({ch} KL) పూర్తిగా నిండవు — దయచేసి పరిమాణాలను చూడండి',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'కింది బాక్స్ లో కొత్త {en} పాస్వర్డ్ రాయండి — అది చాట్ లో ఎప్పుడూ కనిపించదు.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'మీ సర్వీసులను నడపడానికి మాకు మీ {en} లాగిన్ కావాలి. దాన్ని కింది బాక్స్ లో నింపండి — అది చాట్ లో ఎప్పుడూ కనిపించదు.',
  'Your payment may not be posted yet.': 'మీ పేమెంట్ ఇంకా నమోదు కాకపోవచ్చు.',
  'Payment may not be posted': 'పేమెంట్ నమోదు కాకపోవచ్చు',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'అమలు కాని ఆర్డర్‌ను రద్దు చేసినా లేదా వెనక్కి తీసుకున్నా పోర్టల్ దాన్ని జాబితా నుండి తీసివేస్తుంది — దాన్ని "Cancelled" అని చూపించదు. ఆ రోజుకు మీకు ఇంకా ఫ్యూయల్ కావాలంటే, కొత్త ఆర్డర్ అడగండి.',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — డెలివరీ తేదీ దాటిపోయింది, పోర్టల్ లో ఇంకా "ORDER NOT EXECUTED" అని ఉంది.',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    '{n1} వరకు మేము ప్రయత్నిస్తూనే ఉంటాము, ఇక్కడ మీకు చెబుతాము. అత్యవసరం అయితే, మీరే పోర్టల్ లో ఆర్డర్ ఇవ్వవచ్చు — తర్వాత ఇక్కడ మాకు చెప్పండి, అప్పుడు రెండుసార్లు ఆర్డర్ అవ్వదు.',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'మీ ఖాతాలో ఫ్యూయల్ కానివి, మీ డిపాజిట్ కానివి, మీ కార్డ్ అమ్మకాలు కానివి అయిన చివరి {n} {n2}.',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'మీ ఖాతాలో {p} ఫ్యూయల్ కానివి, మీ డిపాజిట్ కానివి, మీ కార్డ్ అమ్మకాలు కానివి అయిన ఎంట్రీలు — మొత్తం {all}.',
  '{n} entries on your account that are not fuel and not your deposits.':
    'మీ ఖాతాలో ఫ్యూయల్ కానివి, మీ డిపాజిట్లు కానివి {n} ఎంట్రీలు ఉన్నాయి.',
  '1 entry on your account that is not fuel and not your deposit.':
    'మీ ఖాతాలో ఫ్యూయల్ కానిది, మీ డిపాజిట్ కానిది 1 ఎంట్రీ ఉంది.',
  'Entry we do not know yet': 'మాకు ఇంకా తెలియని ఎంట్రీ',
  'Keep insulation mat in panel room': 'ప్యానెల్ గదిలో ఇన్సులేషన్ మ్యాట్ ఉంచండి',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'కస్టమర్ వాహనాలను సరైన నాజిల్ కి పంపండి, అప్పుడు వారు వేచి ఉండరు.',
  'Help when the price does not change in Automation (after dealer approval)':
    'డీలర్ ఆమోదం తర్వాత ఆటోమేషన్ లో ధర మారకపోతే సహాయం',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store నుండి ఇన్‌స్టాల్ చేయండి, యాప్‌లో మీ పెట్రోల్ బంక్‌ను నమోదు చేయండి (పేరు, మొబైల్, పాస్వర్డ్, సైట్ రకం, SAP కోడ్, నిబంధనలు), ఖాతా వెంటనే తెరుచుకోకపోతే ఏం కనిపిస్తుంది, లాగిన్ అవ్వడం, పాస్వర్డ్ మర్చిపోతే వచ్చే కోడ్, నోటిఫికేషన్‌లను అనుమతించడం.',
  'If the account does not open at once': 'అకౌంట్ వెంటనే తెరుచుకోకపోతే',
  'Kept safe, never shown in the chat': 'భద్రంగా ఉంచుతాము, చాట్ లో ఎప్పుడూ చూపించము',
  'Order today or not': 'ఈ రోజు ఆర్డర్ ఇవ్వాలా వద్దా',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'యజమాని కోసం: Menu లో Phones తెరవండి, మొదటిసారి మీ నంబర్‌ను నిర్ధారించండి, నాలుగు దశలను కొత్త వ్యక్తికి WhatsApp లో పంపండి, కోడ్‌ను అతనికి మాత్రమే ఇవ్వండి. చేరిన ఫోన్‌లో "PIN not entered yet" కనిపిస్తుంది, పోయిన ఫోన్‌ను ఆపివేయవచ్చు.',
  'Read missing fuel in rupees, not in litres':
    'తక్కువైన ఫ్యూయల్ ను లీటర్లలో కాకుండా రూపాయలలో చదవండి',
  'Both numbers are right, and they never agree': 'రెండు సంఖ్యలూ సరైనవే, అయినా అవి ఎప్పుడూ కలవవు',
  'A shortage that was never there': 'అసలు లేని కొరత',
  'The indent will not open': 'ఇండెంట్ తెరుచుకోదు',
  'And today can never read lower than yesterday':
    'అలాగే ఈ రోజు రీడింగ్ నిన్నటి కంటే ఎప్పుడూ తక్కువ ఉండదు',
  'The band is not the same both ways': 'రెండు వైపులా పరిమితి ఒకేలా ఉండదు',
  'You will not see it. It goes out anyway.': 'మీకు అది కనిపించదు. అయినా అది బయటకు వెళ్తుంది.',
  'The water check, and why it cannot be filled in later':
    'నీటి తనిఖీ, దాన్ని తర్వాత నింపడం ఎందుకు కుదరదు',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ఇన్సులేషన్ మ్యాట్ ఎలక్ట్రికల్ ప్యానెల్ ముందు ఉంటుంది. ఫోటోలో మ్యాట్, ప్యానెల్ రెండూ కనిపిస్తాయి.',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'సరఫరా ఆగకుండా, యజమాని కోసం గుర్తించి ఫైల్ చేసిన IndianOil వారి DU OTP అక్నాలెడ్జ్మెంట్లు',
  '1 ITEM NOT CLEAR': '1 అంశం స్పష్టంగా లేదు',
  '{0} ITEMS NOT CLEAR': '{0} అంశాలు స్పష్టంగా లేవు',
  'Fuel taken on credit, and the day it must be paid back':
    'క్రెడిట్ పై తీసుకున్న ఫ్యూయల్, చెల్లించాల్సిన రోజు',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} కి, {expected} తనిఖీలలో {recorded} నమోదయ్యాయి.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} కి, {expected} తనిఖీలలో {recorded} నమోదయ్యాయి. {window} తనిఖీ ఇప్పుడు తెరిచి ఉంది.',
  'Your outlet’s {field}: {value}': 'మీ పెట్రోల్ బంక్ {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'మీ పెట్రోల్ బంక్ {field}: {value} — {expiry} వరకు చెల్లుతుంది.',
  '{name} has {points} points for {month}.': '{month} కి {name} కి {points} పాయింట్లు ఉన్నాయి.',
  'Your {paper} — valid till {expiry}.': 'మీ {paper} — {expiry} వరకు చెల్లుతుంది.',
  'Your {paper} — it expired on {expiry}.': 'మీ {paper} — అది {expiry} న ముగిసిపోయింది.',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'ఆ రోజు ట్యాంకర్ రసీదులను యజమాని తరపున IndianOil పోర్టల్‌లో అందినట్లు నిర్ధారించడం, వాహన పరిస్థితిని “అత్యుత్తమం”గా నమోదు చేయడం (MDG తనిఖీ చేయలేదు), పోర్టల్ నిర్ధారణను చాట్‌లో మీకు తెలియజేయడం, మీ Today పేజీలో Done for you కింద చూపడం',
  'What does not change': 'ఏది మారదు',
  '{kl} KL in all': 'మొత్తం {kl} KL',
  'As of {when}': '{when} నాటికి',
  'Read from the IndianOil portal: {when}': 'IndianOil పోర్టల్ నుండి చదివినది: {when}',
  'Outlet {code}': 'బంక్ {code}',
  'Five wrong PINs': 'ఐదు తప్పు PIN లు',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'బిల్లు దేనికి, ఒక లింక్, ఒక ఆమోదం, ఆ తర్వాత ప్రతి నెల అదే తేదీన; యాప్ లో రసీదు, GST ఇన్వాయిస్; ఆటోపేను ఎప్పుడైనా ఆపవచ్చు; మీకు నచ్చకపోతే, మొదటి నెల డబ్బు పూర్తిగా తిరిగి వస్తుంది',
  '{n} day': '{n} రోజు',
  '{n} days': '{n} రోజులు',
  '{n} nozzle': '{n} నాజిల్',
  '{n} nozzles': '{n} నాజిల్స్',
  '{n} point': '{n} పాయింట్',
  '{n} points': '{n} పాయింట్లు',
  '{n} min': '{n} నిమిషాలు',
  '{n} s': '{n} సెకన్లు',
  'morning {time}': 'ఉదయం {time}',
  'afternoon {time}': 'మధ్యాహ్నం {time}',
  'evening {time}': 'సాయంత్రం {time}',
  'night {time}': 'రాత్రి {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} కి ({each} చొప్పున)',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}':
    'సబ్సిడీ క్లెయిమ్ దాఖలు చేశాము {fmtRs}, {fmtNozzles}',
  'between {from} and {to}': '{from} నుండి {to} మధ్య',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'లోడ్ ప్లాన్ ({planDay}){n2} నుండి సూచన: {linesText}',
  'How many KL of {en}?': '{en} ఎన్ని KL కావాలి?',
  ' — IndianOil: "{reason}"': ' — IndianOil చెప్పింది: "{reason}"',
  'Page from {portal}': '{portal} నుండి పేజీ',
  'MDG guideline {GUIDELINE_REF}': 'MDG మార్గదర్శకం {GUIDELINE_REF}',
  'That is: {fuels}': 'అంటే: {fuels}',
  ', for {when}': ', {when} కోసం',
  'The earlier order{n1}{n2}: {linesText}': 'ముందటి ఆర్డర్{n1}{n2}: {linesText}',
  'A full tanker': 'పూర్తి ట్యాంకర్',
  'Half a tanker': 'సగం ట్యాంకర్',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (మీ మామూలు {klText} KL ట్యాంకర్ ప్రకారం)',
  '{a} or {b}': '{a} లేదా {b}',
  '{klText} KL for which fuel — {n2}?': '{klText} KL ఏ ఫ్యూయల్ కోసం — {n2}?',
  '{no} has a tanker{n2} ({what}){checked}': '{no} కి ట్యాంకర్ ఉంది{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'మీరు "అవును" అన్న తర్వాత అరగంట వరకు మేము ప్రయత్నిస్తూనే ఉంటాము, ఇక్కడ మీకు చెబుతాము. అత్యవసరం అయితే, మీరే పోర్టల్ లో ఆర్డర్ ఇవ్వవచ్చు — తర్వాత ఇక్కడ మాకు చెప్పండి, అప్పుడు రెండుసార్లు ఆర్డర్ అవ్వదు.',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'మీ ఖాతాలో ఫ్యూయల్ కానివి, మీ డిపాజిట్ కానివి, మీ కార్డ్ అమ్మకాలు కానివి అయిన చివరి {0} ఎంట్రీలు.',
  'Reference: {ref}.': 'రిఫరెన్స్: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG ఈ విషయాన్ని "{titleEn}" లో గమనించింది:\n{note}',
  'Order a tanker today': 'ఈ రోజు ట్యాంకర్ ఆర్డర్ ఇవ్వండి',
  'Order {0} tankers today': 'ఈ రోజు {0} ట్యాంకర్లు ఆర్డర్ ఇవ్వండి',
  '{fuels} is running out': '{fuels} అయిపోవస్తోంది',
  '{fuels} are running out': '{fuels} అయిపోవస్తున్నాయి',
  '{a} and {b}': '{a} మరియు {b}',
  '{a}, {b} and {c}': '{a}, {b} మరియు {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} మరియు {d}',
  'the depot is closed on {days}': '{days} న డిపో మూసి ఉంది',
  '{0} windows missed': '{0} విండోలు మిస్ అయ్యాయి',
  '{0} window missed': '{0} విండో మిస్ అయింది',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} నాజిల్స్ లో {nozzlesIncluded} కి ({each} చొప్పున)',
  '{fmtNum} rupees': '{fmtNum} రూపాయలు',
  'People present {present}.': 'హాజరైన వారు {present}.',
  'Head count short {short}.': 'హెడ్ కౌంట్ {short} తక్కువ.',
  'ends in {fmtDays}': '{fmtDays} లో ముగుస్తుంది',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} యొక్క {name} {when}.',
  'Until {fmtDay}': '{fmtDay} వరకు',
  'and {more} more paper': 'ఇంకా {more} పత్రం',
  'and {more} more papers': 'ఇంకా {more} పత్రాలు',
  'and {moreCount} more': 'ఇంకా {moreCount} పత్రాలు',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'మీ ఖాతాలో చివరి {0} ఎంట్రీ — ఇది ఫ్యూయల్ కాదు, మీ డిపాజిట్ కాదు, మీ కార్డ్ అమ్మకాలు కాదు.',
  'Tank Hisaab': 'ట్యాంక్ లెక్క',
  'See tank hisaab': 'ట్యాంక్ లెక్క చూడండి',
  'The fuel adds up': 'నూనె లెక్క సరిపోయింది',
  '{n} more than it should be': 'లెక్క కంటే {n} ఎక్కువ',
  'On this much sale, a loss of up to {n} is normal.': 'ఇంత అమ్మకానికి {n} వరకు తగ్గడం మామూలే.',
  'Was in the tank': 'ట్యాంక్‌లో ఉన్నది',
  'Came by tanker': 'ట్యాంకర్‌లో వచ్చింది',
  'Sold from the nozzles': 'నాజిల్స్ నుంచి అమ్మింది',
  'Should be left': 'ఇంత మిగలాలి',
  'Was left': 'ఇంత మిగిలింది',
  'What is left in the tank matches the sum.': 'ట్యాంక్‌లో మిగిలింది లెక్కతో సరిపోతోంది.',
  'The tank has less fuel than it should.': 'ట్యాంక్‌లో లెక్క కంటే తక్కువ నూనె ఉంది.',
  'The tank has more fuel than it should.': 'ట్యాంక్‌లో లెక్క కంటే ఎక్కువ నూనె ఉంది.',
  'Net difference': 'మొత్తం తేడా',
  'Within normal loss (up to {n})': 'మామూలు తగ్గుదల లోపే ({n} వరకు)',
  'Normal loss is up to {n}': '{n} వరకు తగ్గడం మామూలే',
  'This much extra is normal': 'ఇంత ఎక్కువ ఉండటం మామూలే',
  'More than is normal': 'మామూలు కంటే ఎక్కువ',
  'What was actually left?': 'నిజంగా ఎంత మిగిలింది?',
  'Should be left (calculated)': 'మిగలాల్సింది (లెక్క ప్రకారం)',
  'Actually left (dip)': 'నిజంగా మిగిలింది (డిప్)',
  Difference: 'తేడా',
  'Your tanks': 'మీ ట్యాంకులు',
  'Adds up': 'లెక్క సరి',
  Extra: 'ఎక్కువ',
  '{n} tankers': '{n} ట్యాంకర్లు',
  'Tankers and nozzles': 'ట్యాంకర్లు, నాజిల్స్',
  'How Tank Hisaab works': 'ట్యాంక్ లెక్క ఎలా జరుగుతుంది',
  'From one low point of the tank to the next':
    'ట్యాంక్‌లో నూనె తగ్గినప్పటి నుంచి మళ్లీ తగ్గే వరకు',
  'Was in the tank + tanker invoices − nozzle sales':
    'ట్యాంక్‌లో ఉన్నది + ట్యాంకర్ ఇన్వాయిస్ − నాజిల్ అమ్మకం',
  'That is what should be left': 'ఇంత నూనె మిగలాలి',
  'We match it with the dip and show the difference': 'డిప్‌తో సరిచూసి తేడా చూపిస్తాం',
  'Fuel used to test the nozzles is not counted as sold.':
    'నాజిల్ పరీక్షకు వాడిన నూనెను అమ్మకంలో కలపలేదు.',
  'Why it matters': 'ఇది ఎందుకు ముఖ్యం',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ట్యాంకర్ 50 నుంచి 100 లీటర్లు తక్కువ వస్తే నిండిన ట్యాంక్‌లో తెలియదు, ఆ తగ్గుదల పెరుగుతూ పోతుంది. మేము రోజూ IRAS నుంచి మొత్తం లెక్క సరిచూస్తాం, మీరు ఏమీ చేయక్కర్లేదు.',
  'Choose other dates': 'వేరే తేదీ ఎంచుకోండి',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ట్యాంక్ {tank}: దీని గేజ్ IRAS లో రీడింగ్ ఇవ్వడం లేదు, అందుకే నూనె లెక్క సరిచూడలేం.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ట్యాంక్ {tank}: ఒక ట్యాంకర్ ఇన్వాయిస్ IRAS లో నింపలేదు. అక్కడ నింపి మళ్లీ అడగండి.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ట్యాంక్ {tank}: IRAS లో దీని కొత్త లెక్కలు ఒకదానితో ఒకటి సరిపోవడం లేదు, అందుకే పంపలేదు.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ట్యాంక్ {tank}: దీని కొన్ని తాజా అమ్మకాలు ఇంకా IRAS కి చేరి ఉండకపోవచ్చు. రేపు మళ్లీ అడగండి.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ట్యాంక్ {tank}: ఇంకా లెక్క రాలేదు. ట్యాంక్ {litres} L కంటే తగ్గి, నింపాక, మళ్లీ తగ్గినప్పుడు వస్తుంది.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'ఇదే అన్నిటికంటే కొత్త లెక్క, ఇప్పుడే IRAS చూసి చేసింది. ట్యాంక్‌లో నూనె మళ్లీ తగ్గినప్పుడు తర్వాతి లెక్క వస్తుంది.',
  'We checked IRAS just now. There is no result to send yet.':
    'మేము ఇప్పుడే IRAS చూశాం. పంపడానికి ఇంకా ఏ లెక్కా రాలేదు.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS లో మీ పంప్‌లో ట్యాంక్ {tank} కనిపించడం లేదు. ట్యాంక్ నంబర్ ఒకసారి చూడండి.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ఇప్పుడు సరిగ్గా తెరుచుకోవడం లేదు, అందుకే ట్యాంక్ లెక్క సరిచూడలేకపోయాం. 10-15 నిమిషాల తర్వాత మళ్లీ అడగండి.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS మీ లాగిన్ ఒప్పుకోలేదు, అందుకే ట్యాంక్ లెక్క సరిచూడలేకపోయాం. మేము చూసి ఇక్కడే చెబుతాం.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'ఈ రోజు IRAS లో మీ ట్యాంకులు చాలాసార్లు చూశాం. రేపు మళ్లీ అడగండి.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'మేము ఇంకా IRAS నుంచి మీ పంప్ గత నెల వివరాలు చదువుతున్నాం. ఒక గంట తర్వాత మళ్లీ అడగండి.',
  'Tankers in between': 'మధ్యలో వచ్చిన ట్యాంకర్లు',
  'Sold from each nozzle': 'ఒక్కో నాజిల్ అమ్మకం',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'ఈ నూనె ట్యాంకర్‌లోనే తక్కువ వచ్చి ఉండాలి, లేదా ఆ తర్వాత తగ్గి ఉండాలి. వచ్చే ట్యాంకర్ దింపే ముందు, దింపిన తర్వాత డిప్ తీసుకోండి.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ఏదైనా నాజిల్ మీటర్ కంటే తక్కువ నూనె ఇస్తున్నా, ట్యాంకర్‌లో ఎక్కువ వచ్చినా ఇలా అవుతుంది. 5 లీటర్ల కొలతతో నాజిల్స్ సరిచూసుకోండి.',
  'Tank {t}: the fuel adds up': 'ట్యాంక్ {t}: లెక్క సరిపోయింది',
  'Tank {t}: {n} short': 'ట్యాంక్ {t}: {n} తక్కువ',
  'Tank {t}: {n} extra': 'ట్యాంక్ {t}: {n} ఎక్కువ',
  'This is more than the normal loss. Please look at the report.':
    'ఇది మామూలు తగ్గుదల కంటే ఎక్కువ. రిపోర్ట్ చూడండి.',
  'Please get the nozzles checked. The report has the details.':
    'నాజిల్స్ పరీక్ష చేయించండి. వివరాలు రిపోర్ట్‌లో ఉన్నాయి.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ట్యాంక్ {tank} ({fuel}) లెక్క చూశాం. {litres} లీటర్ల నూనె తక్కువగా ఉంది. రిపోర్ట్ చూడండి.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ట్యాంక్ {tank} ({fuel}) లెక్క చూశాం. లెక్క కంటే {litres} లీటర్ల నూనె ఎక్కువగా ఉంది. రిపోర్ట్ చూడండి.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ట్యాంక్ {tank} ({fuel}) లెక్క చూశాం. నూనె సరిగ్గా ఉంది, ఏమీ తక్కువ లేదు.',
  'Please check the date once more': 'దయచేసి తేదీని ఇంకోసారి పరిశీలించండి',
  'Please check the fuel once more': 'దయచేసి ఫ్యూయల్‌ను ఇంకోసారి పరిశీలించండి',
  'Please check the quantity once more': 'దయచేసి పరిమాణాన్ని ఇంకోసారి పరిశీలించండి',
  'Please check the tanker once more': 'దయచేసి ట్యాంకర్‌ను ఇంకోసారి పరిశీలించండి',
  'Please check the split load once more': 'దయచేసి లోడ్ విభజనను ఇంకోసారి పరిశీలించండి',
  'Please check the pump once more': 'దయచేసి పెట్రోల్ బంక్‌ను ఇంకోసారి పరిశీలించండి',
  'Please check the order once more': 'దయచేసి ఆర్డర్‌ను ఇంకోసారి పరిశీలించండి',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'చివరి క్రెడిట్ రిపోర్ట్ ({when}) ప్రకారం {left} మిగిలి ఉంది; ఈ ఆర్డర్ కనీసం {cost} విలువైనది — ఖాతాలో డబ్బు ఉంటేనే అది వెళ్తుంది',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'చివరి క్రెడిట్ రిపోర్ట్ ({when}) తర్వాత {used} విలువైన ఆర్డర్లు ఇచ్చారు — ఇప్పుడు సుమారు {left} మిగిలి ఉంది; ఈ ఆర్డర్ కనీసం {cost} విలువైనది — ఖాతాలో డబ్బు ఉంటేనే అది వెళ్తుంది',
  'Credit lifted — try again': 'క్రెడిట్ మళ్ళీ అందుబాటులోకి వచ్చింది — మళ్ళీ ప్రయత్నించండి',
  'Money is in — try again': 'డబ్బు జమ అయింది — మళ్ళీ ప్రయత్నించండి',
  'The portal did not take the order — IndianOil is holding your credit.':
    'పోర్టల్ ఆర్డర్ తీసుకోలేదు — IndianOil మీ క్రెడిట్ ను ఆపి ఉంచింది.',
  'Get the review done with your sales officer, then try again.':
    'మీ సేల్స్ ఆఫీసర్‌తో రివ్యూ చేయించుకుని, తర్వాత మళ్ళీ ప్రయత్నించండి.',
};
