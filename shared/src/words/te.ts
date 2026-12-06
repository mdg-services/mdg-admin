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
    'ఫోటో అందింది. చాలా వాటి కోసం ఎదురుచూస్తున్నాము — {items} — కాబట్టి ఇది దేనికో మాకు ఖచ్చితంగా తెలియదు. ఇది ఏ దాని కోసమో దానికి సంబంధించి మా మెసేజ్ లో “Send photo” నొక్కండి. మేము దీన్ని కూడా చూస్తాము.',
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
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'ఇప్పుడు మీ క్రెడిట్ మరియు DOD రిపోర్ట్ తయారు చేయలేకపోయాము. మేము చూస్తున్నాము. దయచేసి 10-15 నిమిషాల తర్వాత మళ్లీ అడగండి.',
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
  "IndianOil's names for these windows": 'ఈ విండోలకు IndianOil పెట్టిన పేర్లు',
  'These are the names on the portal.': 'ఇవి పోర్టల్ లో ఉన్న పేర్లు.',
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
    '{amt} ను {en} లోపు చెల్లించాలి. ఇప్పటికే చెల్లించారా? పోర్టల్‌లో కనిపించడానికి 1–2 రోజులు పట్టవచ్చు.',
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
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది, IndianOil మీ సరఫరాను ఆపేసింది. కింద “Do it for me” నొక్కండి, మిగతాది మేము చూసుకుంటాము.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP అక్నాలెడ్జ్‌మెంట్ పెండింగ్‌లో ఉంది. కింద “Do it for me” నొక్కండి, మిగతాది మేము చూసుకుంటాము.',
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
  'We have entered the acknowledgement for tanker{truck}{n2} on your behalf. The vehicle condition is entered as {VEHICLE_CONDITION}; we have not inspected the vehicle.':
    'ట్యాంకర్{truck}{n2} కోసం అక్నాలెడ్జ్‌మెంట్ ను మేము మీ తరఫున నమోదు చేశాము. వాహనం పరిస్థితి {VEHICLE_CONDITION} అని నమోదు చేశాము; మేము వాహనాన్ని తనిఖీ చేయలేదు.',
  '• Invoice {named}: acknowledged': '• ఇన్వాయిస్ {named}: అక్నాలెడ్జ్ చేశాము',
  'We have the density for tanker {truck}.': 'ట్యాంకర్ {truck} సాంద్రత మా దగ్గర ఉంది.',
  'We have the density for the new tanker.': 'కొత్త ట్యాంకర్ సాంద్రత మా దగ్గర ఉంది.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి, మిగిలినవి మిస్ అయ్యాయి. ఏవో చూడటానికి దయచేసి రిపోర్ట్ తెరవండి.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. ఇప్పటివరకు {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} నాటి నీటి పరిశీలన రిపోర్ట్ సిద్ధంగా ఉంది. {totalSlots} విండోలలో {recordedSlots} నమోదయ్యాయి.',
};
