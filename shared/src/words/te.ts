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
};
