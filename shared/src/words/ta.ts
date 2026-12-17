/**
 * Words overlay for 'ta': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'செல்லுபடியாகும் வரை',
  "We've told the owners; the order is placed only after an owner says yes.":
    'உரிமையாளர்களிடம் சொல்லிவிட்டோம்; ஒரு உரிமையாளர் ஆம் என்று சொன்ன பிறகுதான் ஆர்டர் செய்யப்படும்.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'உரிமையாளர்களிடம் ஏற்கனவே சொல்லப்பட்டுவிட்டது; ஒரு உரிமையாளர் ஆம் என்று சொன்ன பிறகுதான் ஆர்டர் செய்யப்படும்.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'உங்கள் ஆர்டர் ஒன்று இப்போது உங்கள் "ஆம்" என்பதற்காக காத்திருக்கிறது; இது அதில் சேர்க்கப்படவில்லை. முதலில் அதை முடியுங்கள்; மேனேஜரின் ஆர்டரும் வேண்டுமென்றால், அதற்குப் பிறகு எரிபொருள், KL மற்றும் நாளை எழுதுங்கள்.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'உங்கள் ஆர்டர் ஒன்று ஏற்கனவே தயார் செய்யப்பட்டு வருகிறது; இது அதில் சேர்க்கப்படவில்லை. அந்த ஆர்டரில் சேர்க்க, எரிபொருள் மற்றும் KL எழுதுங்கள்; தனி ஆர்டர் வேண்டுமென்றால், அப்படிச் சொல்லுங்கள்.',
  'To order it, write the fuel, the KL and the day.':
    'ஆர்டர் செய்ய, எரிபொருள், KL மற்றும் நாளை எழுதுங்கள்.',
  "We'll check this and reply right here.": 'இதை நாங்கள் சரிபார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'இப்போது கொஞ்சம் பிஸியாக இருக்கிறோம். நீங்கள் கேட்ட அனைத்தும் எங்களுக்கு வந்துவிட்டது; இங்கேயே பதில் சொல்கிறோம்.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'வணக்கம்! உங்களுக்கு என்ன வேண்டும் — ரிப்போர்ட், அடர்த்தி, ஊழியர் புள்ளிகள், அல்லது ஆவணம்?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    '{date} க்கான Daily Sales Report ஐ அனுப்பியுள்ளோம். எங்கள் மெசேஜில் உள்ள பட்டன் அதைத் திறக்கும்.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} க்கான ரிப்போர்ட் தயாராக உள்ளது, நாங்கள் சரிபார்த்து வருகிறோம். அது முடிந்ததும் இங்கே அனுப்புகிறோம்.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} க்கான ரிப்போர்ட் இன்னும் தயாராகவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} க்கான ரிப்போர்ட் திருத்தப்பட்டு வருகிறது. திருத்திய ரிப்போர்ட் முடிந்ததும் உடனே இங்கே அனுப்புகிறோம்.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} க்கான ரிப்போர்ட் இன்னும் தயாராகவில்லை. எங்களிடம் உள்ள மிகச் சமீபத்தியது {have} க்கானது, அதை ஏற்கனவே அனுப்பிவிட்டோம் — எங்கள் மெசேஜில் உள்ள பட்டன் அதைத் திறக்கும்.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} க்கான ரிப்போர்ட் இன்னும் தயாராகவில்லை. எங்களிடம் உள்ள மிகச் சமீபத்தியது {have} க்கானது, அதை நாங்கள் சரிபார்த்து வருகிறோம்.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} க்கான ரிப்போர்ட் இன்னும் தயாராகவில்லை. எங்களிடம் உள்ள மிகச் சமீபத்தியது {have} க்கானது, அது திருத்தப்பட்டு வருகிறது.',
  'Sending the report for {date} again.': '{date} க்கான ரிப்போர்ட்டை மீண்டும் அனுப்புகிறோம்.',
  'The density register page for {date} has reached us.':
    '{date} க்கான அடர்த்தி ரெஜிஸ்டர் பக்கம் எங்களுக்கு வந்துவிட்டது.',
  "The density register page for {date} hasn't reached us.":
    '{date} க்கான அடர்த்தி ரெஜிஸ்டர் பக்கம் எங்களுக்கு வரவில்லை.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} க்கான அடர்த்தி ரெஜிஸ்டர் பக்கம் எங்களுக்கு வரவில்லை. அந்த நாளின் பக்கத்தின் போட்டோவை இங்கேயே அனுப்புங்கள்.',
  'The most recent density register page we have is for {date}.':
    'எங்களிடம் உள்ள மிகச் சமீபத்திய அடர்த்தி ரெஜிஸ்டர் பக்கம் {date} க்கானது.',
  'No density register page has reached us yet.':
    'எந்த அடர்த்தி ரெஜிஸ்டர் பக்கமும் இதுவரை எங்களுக்கு வரவில்லை.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} க்கு, {expected} சோதனைகளில் {recorded} பதிவாகியுள்ளன. {window} சோதனை இப்போது திறந்திருக்கிறது.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} தேதிக்கான எந்தப் பதிவும் எங்களிடம் இன்னும் இல்லை. நாங்கள் இதைப் பார்த்து வருகிறோம்.',
  'Your outlet’s {field}: {value}': 'உங்கள் பெட்ரோல் பங்கின் {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'உங்கள் பெட்ரோல் பங்கின் {field}: {value} — {expiry} வரை செல்லுபடியாகும்.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'உங்கள் பெட்ரோல் பங்கின் {field}: {value} — {expiry} அன்று காலாவதியாகிவிட்டது.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'உங்கள் {field} இன்னும் எங்கள் பதிவில் இல்லை. எங்களிடம் சொல்லுங்கள், நாங்கள் சேர்த்து விடுகிறோம்.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'இந்த பெட்ரோல் பங்க் விவரங்கள் எங்கள் பதிவில் உள்ளன: {items}. உங்களுக்கு எது வேண்டும் என்று சொல்லுங்கள்.',
  'No outlet details are recorded with us yet.':
    'பெட்ரோல் பங்க் விவரங்கள் எதுவும் இன்னும் எங்களிடம் பதிவாகவில்லை.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'இவை இன்னும் மீதமுள்ளன: {items}. முழுப் பட்டியலும், போட்டோக்களை எங்கே அனுப்ப வேண்டும் என்பதும், கீழே உள்ள Kavach பட்டனின் கீழ் உள்ளன.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'இப்போது உங்கள் பக்கம் எதுவும் மீதமில்லை. MDG இன்னும் சரிபார்த்துக் கொண்டிருப்பவை கீழே உள்ள Kavach பட்டனின் கீழ் காட்டப்படும்.',
  'The team has {points} points for {month}.': '{month} க்கு டீமுக்கு {points} புள்ளிகள் உள்ளன.',
  '{name} is marked on leave for {date}.':
    '{date} க்கு {name} விடுப்பில் என்று குறிக்கப்பட்டுள்ளார்.',
  '{name} is not marked on leave for {date}.':
    '{date} க்கு {name} விடுப்பில் என்று குறிக்கப்படவில்லை.',
  'Points were last submitted for {date} — {points} points.':
    'புள்ளிகள் கடைசியாக {date} க்கு சமர்ப்பிக்கப்பட்டன — {points} புள்ளிகள்.',
  'No points have been submitted yet.': 'புள்ளிகள் இதுவரை சமர்ப்பிக்கப்படவில்லை.',
  'These services are running for your outlet: {services}':
    'உங்கள் பெட்ரோல் பங்குக்கு இந்த சேவைகள் இயங்குகின்றன: {services}',
  'No services are running for your outlet at the moment.':
    'இப்போது உங்கள் பெட்ரோல் பங்குக்கு எந்த சேவையும் இயங்கவில்லை.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} உங்கள் பெட்ரோல் பங்குக்கு இயங்கவில்லை. இயங்குபவை இவை: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} உங்கள் பெட்ரோல் பங்குக்கு இயங்கவில்லை, வேறு எந்த சேவையும் அதற்கு இயங்கவில்லை.',
  'The last work logged was on {date} — {service}.':
    'கடைசியாகப் பதிவான வேலை {date} அன்று — {service}.',
  'No work has been logged yet.': 'வேலை எதுவும் இதுவரை பதிவாகவில்லை.',
  'We need these papers from you: {items}':
    'உங்களிடமிருந்து இந்த ஆவணங்கள் எங்களுக்கு வேண்டும்: {items}',
  'No papers are outstanding right now.': 'இப்போது எந்த ஆவணமும் நிலுவையில் இல்லை.',
  'These papers of yours are on our file: {items}':
    'உங்களின் இந்த ஆவணங்கள் எங்கள் பதிவில் உள்ளன: {items}',
  'None of your papers are on our file yet.':
    'உங்கள் ஆவணங்கள் எதுவும் இன்னும் எங்கள் பதிவில் இல்லை.',
  'These papers are running out: {items}': 'இந்த ஆவணங்களின் காலம் முடியப்போகிறது: {items}',
  'Your {paper} — valid till {expiry}.': 'உங்கள் {paper} — {expiry} வரை செல்லுபடியாகும்.',
  'Your {paper} — it expired on {expiry}.': 'உங்கள் {paper} — {expiry} அன்று காலாவதியாகிவிட்டது.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'உங்கள் {paper} எங்கள் பதிவில் உள்ளது. அதற்கு செல்லுபடியாகும் தேதி எதுவும் பதிவாகவில்லை.',
  'Sending your {paper}.': 'உங்கள் {paper} ஐ அனுப்புகிறோம்.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'உங்கள் {paper} ஐ அனுப்புகிறோம். அதன் செல்லுபடி காலம் முடிந்துவிட்டது — {validity}.',
  "We'll check the rest and reply right here.":
    'மீதியை நாங்கள் சரிபார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'இப்போது உங்கள் பக்கம் எதுவும் காத்திருக்கவில்லை — மீதமுள்ளவை எங்கள் பக்கம் உள்ளன.',
  'We need these from you: {items}': 'உங்களிடமிருந்து இவை எங்களுக்கு வேண்டும்: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'உங்கள் பக்கம் எதுவும் நிலுவையில் இல்லை. இவை எங்களிடம் உள்ளன, நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்: {items}',
  "You're welcome. Anything else, just say so here.":
    'பரவாயில்லை. வேறு ஏதாவது வேண்டுமென்றால், இங்கேயே சொல்லுங்கள்.',
  'All good here, thank you! What would you like to check about your outlet?':
    'இங்கே எல்லாம் நன்றாக உள்ளது, நன்றி! உங்கள் பெட்ரோல் பங்க் பற்றி என்ன சரிபார்க்க விரும்புகிறீர்கள்?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'அந்த எண்ணை சாட்டில் எங்களால் கொடுக்க முடியாது. நாங்கள் பார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  "Right — we'll take this up and reply right here.":
    'சரி — இதை நாங்கள் எடுத்துக்கொண்டு இங்கேயே பதில் சொல்கிறோம்.',
  "Got what you sent. We'll take a look and reply right here.":
    'நீங்கள் அனுப்பியது கிடைத்தது. நாங்கள் பார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'இந்த வாய்ஸ் நோட் எங்களுக்குப் புரியவில்லை. தயவுசெய்து மீண்டும் ரெக்கார்டு செய்யுங்கள், அல்லது உங்கள் கேள்வியை இங்கே டைப் செய்யுங்கள்.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'இந்த வாய்ஸ் நோட் எங்களுக்கு மிக நீளமாக உள்ளது. தயவுசெய்து சிறியதை அனுப்புங்கள், அல்லது உங்கள் கேள்வியை இங்கே டைப் செய்யுங்கள்.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'இந்த வாய்ஸ் நோட் எங்களுக்குப் புரியவில்லை. நாங்கள் பார்க்கிறோம் — அல்லது நீங்கள் இங்கே டைப் செய்யலாம்.',
  "This one needs a proper look from us — we'll reply right here.":
    'இதை நாங்கள் முறையாக ஆராய வேண்டும் — இங்கேயே பதில் சொல்கிறோம்.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'இதற்குப் பதில் சொல்லும் முன் உறுதி செய்ய விரும்புகிறோம் — சரிபார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  'We will see this in the morning and reply right here.':
    'இதை நாங்கள் காலையில் பார்த்து இங்கேயே பதில் சொல்கிறோம்.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'இது எங்களுக்குப் புரியவில்லை, அதனால் உங்கள் மெசேஜ்களைப் பார்க்கிறோம். இங்கே பதில் சொல்கிறோம்.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'உங்கள் சொந்த பெட்ரோல் பங்கின் பதிவுகளை மட்டுமே எங்களால் பார்க்க முடியும். இது வேறு பெட்ரோல் பங்க் பற்றியது என்றால், இங்கேயே எங்களிடம் சொல்லுங்கள்.',
  "Tell us the name and we'll check it for you.":
    'பெயரைச் சொல்லுங்கள், நாங்கள் உங்களுக்காகச் சரிபார்க்கிறோம்.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} தேதிக்கான அடர்த்தி ரெஜிஸ்டர் பக்கம் கிடைத்தது, அது பதிவில் உள்ளது. நாங்கள் பார்க்கிறோம்.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'போட்டோ கிடைத்தது. பல விஷயங்கள் காத்திருக்கின்றன — {items} — அதனால் இது எதற்கானது என்று எங்களுக்கு உறுதியாகத் தெரியவில்லை. இது எதற்கானதோ அதற்கு, எங்கள் மெசேஜில் உள்ள “போட்டோ அனுப்புங்கள்” ஐ அழுத்துங்கள். நாங்களும் இதைப் பார்ப்போம்.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'போட்டோ கிடைத்தது, எங்களிடம் உள்ளது. இப்போது உங்கள் பக்கம் எதுவும் நிலுவையில் இல்லை, ஆனாலும் நாங்கள் இதைப் பார்ப்போம்.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'போட்டோ கிடைத்தது, பார்க்கிறோம். ஆனால் உங்கள் ஆர்டர் இன்னும் முடியவில்லை — தயவுசெய்து மேலே உள்ள எங்கள் கேள்விக்கு இங்கே பதில் சொல்லுங்கள்.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'போட்டோ கிடைத்தது, பார்க்கிறோம். ஆனால் உங்கள் ஆர்டர் இன்னும் முடியவில்லை — கீழே உள்ள எங்கள் கேள்விக்கு உங்கள் பதிலைத் தேர்ந்தெடுங்கள், அல்லது இங்கே எழுதுங்கள்.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'போட்டோ கிடைத்தது, எங்களிடம் உள்ளது, ஆனால் அந்த நாளுக்கான ரெஜிஸ்டரில் இதைச் சேர்க்க முடியவில்லை. நாங்கள் இதைச் சரிசெய்கிறோம்.',
  Autopay: 'ஆட்டோபே',
  'Autopay is on': 'ஆட்டோபே இயக்கத்தில் உள்ளது',
  'Autopay stopped': 'ஆட்டோபே நிறுத்தப்பட்டது',
  'Autopay has ended': 'ஆட்டோபே முடிவடைந்துவிட்டது',
  'We will refund your first month. Our team will call you about it.':
    'உங்கள் முதல் மாதத்தின் பணத்தைத் திருப்பித் தருவோம். இது குறித்து எங்கள் டீம் உங்களை அழைக்கும்.',
  'Refund done': 'பணம் திருப்பித் தரப்பட்டது',
  'Payment date moved': 'பேமெண்ட் தேதி மாற்றப்பட்டது',
  'Payment received': 'பேமெண்ட் பெறப்பட்டது',
  'Got it, thank you. Anything else you wanted to ask?': 'சரி, நன்றி. வேறு ஏதாவது கேட்க வேண்டுமா?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'முடிந்தது — MDG டீமில் இருந்து ஒருவர் உங்களை அழைப்பார். நாங்கள் தினமும் காலை 9 மணி முதல் இரவு 9 மணி வரை வேலை செய்கிறோம்.',
  'We have finished this.': 'இதை நாங்கள் முடித்துவிட்டோம்.',
  'New message': 'புதிய மெசேஜ்',
  'You have a new message': 'உங்களுக்குப் புதிய மெசேஜ் வந்துள்ளது',
  '🎤 Voice message': '🎤 குரல் மெசேஜ்',
  '📷 Photo': '📷 போட்டோ',
  '🎬 Video': '🎬 வீடியோ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'மன்னிக்கவும், இதற்குக் கொஞ்சம் அதிக நேரம் ஆகிறது. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம், விரைவில் இங்கே சொல்வோம்.',
  'Tap “Send photo” below.': 'கீழே உள்ள “போட்டோ அனுப்புங்கள்” ஐ அழுத்துங்கள்.',
  'Tap “Send photo” below, or choose a file.':
    'கீழே உள்ள “போட்டோ அனுப்புங்கள்” ஐ அழுத்துங்கள், அல்லது ஒரு ஃபைலைத் தேர்ந்தெடுங்கள்.',
  'We could not open that file. Please send a photo or PDF.':
    'அந்த ஃபைலை எங்களால் திறக்க முடியவில்லை. தயவுசெய்து போட்டோ அல்லது PDF அனுப்புங்கள்.',
  'We could not open that file. Please send a photo.':
    'அந்த ஃபைலை எங்களால் திறக்க முடியவில்லை. தயவுசெய்து போட்டோ அனுப்புங்கள்.',
  'We already have one for this and are checking it.':
    'இதற்கு ஏற்கனவே ஒன்று எங்களிடம் உள்ளது, அதைச் சரிபார்த்துக்கொண்டிருக்கிறோம்.',
  'We could not record this photo. We will look at it.':
    'இந்த போட்டோவைப் பதிவு செய்ய முடியவில்லை. நாங்கள் இதைப் பார்ப்போம்.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'உங்கள் கிரெடிட் மற்றும் DOD ரிப்போர்ட் தயாராக உள்ளது. ஒருமுறை சரிபார்த்து விரைவில் இங்கே அனுப்புவோம்.',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'உங்கள் கிரெடிட் மற்றும் DOD ரிப்போர்ட்டை இப்போது எங்களால் உருவாக்க முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம்.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil போர்ட்டலில் உங்களுக்கு எந்த பாக்கியும் காட்டவில்லை.',
  "This month's earlier sales": 'இந்த மாதத்தின் முந்தைய விற்பனை',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'மாதம் மாறிவிட்டது — மொத்தம் இப்போது முழு மாதத்தையும் உள்ளடக்குகிறது, அதனால் இங்கே நிரப்ப எதுவும் இல்லை.',
  'Yes, this is right': 'ஆம், இது சரி',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'இந்த மாத மொத்தத்தில் எங்கள் முதல் ரிப்போர்ட்டுக்கு முந்தைய நாட்கள் சேரவில்லை. தயவுசெய்து கீழே உங்கள் ரெஜிஸ்டரில் இருந்து அந்த எண்ணை நிரப்புங்கள்.',
  "Fill in this month's earlier sales": 'இந்த மாதத்தின் முந்தைய விற்பனையை நிரப்புங்கள்',
  'The report you asked for.': 'நீங்கள் கேட்ட ரிப்போர்ட்.',
  'Fuel purchase invoice': 'எரிபொருள் வாங்கிய இன்வாய்ஸ்',
  'Deposit from the dealer': 'டீலரிடமிருந்து டெபாசிட்',
  'Fleet card sales settled': 'ஃப்ளீட் கார்டு விற்பனை தீர்க்கப்பட்டது',
  'Commission paid to the dealer': 'டீலருக்குச் செலுத்திய கமிஷன்',
  'Interest charged on the outstanding': 'பாக்கித் தொகைக்கு விதிக்கப்பட்ட வட்டி',
  'Charge on the account': 'கணக்கில் விதிக்கப்பட்ட கட்டணம்',
  'Loan / EMI recovery': 'கடன் / EMI வசூல்',
  'Entry posted on the wrong side': 'தவறான பக்கத்தில் பதிவான என்ட்ரி',
  'Unrecognised ledger entry': 'அடையாளம் தெரியாத லெட்ஜர் என்ட்ரி',
  'Outstanding does not match the portal': 'பாக்கி போர்ட்டலுடன் ஒத்துப்போகவில்லை',
  Diesel: 'டீசல்',
  Petrol: 'பெட்ரோல்',
  'Pump details': 'பெட்ரோல் பங்க் விவரங்கள்',
  'A few things about your pump. Fill them once; you can change them later.':
    'உங்கள் பெட்ரோல் பங்க் பற்றிய சில விஷயங்கள். ஒருமுறை நிரப்புங்கள்; பிறகு மாற்றிக்கொள்ளலாம்.',
  "Please fill in your pump's details — it takes a minute.":
    'தயவுசெய்து உங்கள் பெட்ரோல் பங்க் விவரங்களை நிரப்புங்கள் — ஒரு நிமிடம் ஆகும்.',
  'Fill in your pump details': 'உங்கள் பெட்ரோல் பங்க் விவரங்களை நிரப்புங்கள்',
  'Which state is your petrol pump in?': 'உங்கள் பெட்ரோல் பங்க் எந்த மாநிலத்தில் உள்ளது?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'வங்கி விடுமுறைகள் மாநிலத்துக்கு மாநிலம் வேறுபடும். இது உங்கள் கிரெடிட் செலுத்தும் தேதிகளைச் சரியாக வைத்திருக்கும்.',
  email: 'இமெயில்',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'உங்கள் பில்லை இப்போது மீண்டும் அனுப்ப முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் கேளுங்கள், அல்லது மேலே உள்ள பில் பட்டையில் "மீண்டும் அனுப்புங்கள்" என்பதை அழுத்துங்கள்.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' பில்லை மீண்டும் பெற, மேலே உள்ள பில் பட்டையில் "மீண்டும் அனுப்புங்கள்" என்பதை அழுத்துங்கள்.',
  'Complete payment': 'பேமெண்ட்டை முடித்திடுங்கள்',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach க்கு வரவேற்கிறோம்! இது MDG டீமுடன் உங்களுக்கான நேரடி சாட் — எதை வேண்டுமானாலும் இங்கே கேளுங்கள். கீழே ஆப் எப்படி வேலை செய்கிறது என்பதற்கான சிறிய வீடியோ உள்ளது. உங்கள் பார்ட்னரை மற்றொரு உரிமையாளராகச் சேர்ப்பது எப்படி என்பதையும் அது காட்டுகிறது, அப்போது நாங்கள் கேட்பதை உங்களில் யார் வேண்டுமானாலும் நிரப்பலாம். தொடங்க, உங்கள் பெட்ரோல் பங்க் எந்த நிறுவனத்துடன் உள்ளது என்று சொல்லுங்கள்.',
  'First step: pick your company below.': 'முதல் படி: கீழே உங்கள் நிறுவனத்தைத் தேர்ந்தெடுங்கள்.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'பில் எந்தப் பெயரிலும் முகவரியிலும் தயாரிக்கப்பட வேண்டும்? விரும்பினால் GST எண்ணைச் சேர்த்துக்கொள்ளுங்கள், அல்லது விட்டுவிடுங்கள்.',
  'Your bill has been sent.': 'உங்கள் பில் அனுப்பப்பட்டது.',
  'We have received your payment, thank you!': 'உங்கள் பேமெண்ட் எங்களுக்குக் கிடைத்தது, நன்றி!',
  'Thank you! We are now getting your services ready to start.':
    'நன்றி! இப்போது உங்கள் சேவைகளைத் தொடங்கத் தயார் செய்கிறோம்.',
  'We helped you get started in the app.': 'ஆப்பில் தொடங்க நாங்கள் உங்களுக்கு உதவினோம்.',
  "We chose your pump's company for you.":
    'உங்கள் பெட்ரோல் பங்க்கின் நிறுவனத்தை நாங்களே தேர்ந்தெடுத்தோம்.',
  'We filled in your bill details for you.':
    'உங்கள் பில் விவரங்களை நாங்கள் உங்களுக்காக நிரப்பியுள்ளோம்.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'உங்கள் சேவைகள் தொடங்கிவிட்டன. முதல் சில நாட்களில் எங்கள் டீம் எல்லாவற்றையும் உன்னிப்பாகக் கவனிக்கும்.',
  "Your pump's company": 'உங்கள் பங்க்கின் நிறுவனம்',
  'Bill name and address': 'பில் பெயர் மற்றும் முகவரி',
  'Your bill': 'உங்கள் பில்',
  'Getting your services ready': 'உங்கள் சேவைகளைத் தொடங்கத் தயார் செய்கிறோம்',
  'We helped you get started': 'தொடங்க நாங்கள் உதவினோம்',
  'We chose your company': 'உங்கள் நிறுவனத்தை நாங்கள் தேர்ந்தெடுத்தோம்',
  'We filled in your bill details': 'உங்கள் பில் விவரங்களை நாங்கள் நிரப்பியுள்ளோம்',
  'Your services have started': 'உங்கள் சேவைகள் தொடங்கிவிட்டன',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ஆப்புக்கு வரவேற்கிறோம்',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'தயவுசெய்து உங்கள் பெட்ரோல் பங்க் எந்த நிறுவனத்துடன் உள்ளது என்று சொல்லுங்கள். இந்த சாட்டில் நிறுவன கார்டைத் திறந்து அதைத் தேர்ந்தெடுங்கள். ஏதாவது கேள்வி இருந்தால் இங்கே கேளுங்கள்.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'உங்கள் பில்லுக்கான பெயர் மற்றும் முகவரி இன்னும் நிலுவையில் உள்ளன. இந்த சாட்டில் உள்ள பில் கார்டைத் திறந்து அவற்றை நிரப்புங்கள். ஏதாவது கேள்வி இருந்தால் இங்கே கேளுங்கள்.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'உங்கள் போர்ட்டல் லாகின்கள் இன்னும் நிலுவையில் உள்ளன. இந்த சாட்டில் உள்ள லாகின் பெட்டியைத் திறந்து அவற்றைச் சேர்த்திடுங்கள். ஏதாவது கேள்வி இருந்தால் இங்கே கேளுங்கள்.',
  'Add your portal logins': 'உங்கள் போர்ட்டல் லாகின்களைச் சேர்த்திடுங்கள்',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'எந்த பாஸ்வேர்டை மாற்ற விரும்புகிறீர்கள்? கீழே தேர்ந்தெடுங்கள் — பிறகு அங்கே புதிய பாஸ்வேர்டை டைப் செய்யுங்கள், அல்லது "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'Which password to change': 'எந்த பாஸ்வேர்டை மாற்ற வேண்டும்',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'உங்களிடம் டேங்கரும் உள்ளதா? ஆம் என்றால், உங்கள் IndianOil Partners லாகினும் எங்களுக்குத் தேவை. கீழே ஆம் அல்லது இல்லை என்பதை அழுத்துங்கள்.',
  'Do you also own a tanker?': 'உங்களுக்கு டேங்கரும் சொந்தமாக உள்ளதா?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ரீசெட் பாதியில் நின்றுவிட்டது. மீண்டும் தொடங்க "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை மீண்டும் அழுத்துங்கள்.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'உங்கள் SDMS பாஸ்வேர்டு இனி வேலை செய்யவில்லை — அது மாற்றப்பட்டிருக்கலாம். புதிய பாஸ்வேர்டை கீழே உள்ளிடுங்கள், அல்லது OTP மூலம் புதியதை அமைக்க "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'Your SDMS password has expired': 'உங்கள் SDMS பாஸ்வேர்டு காலாவதியாகிவிட்டது',
  'Your SDMS password is not working': 'உங்கள் SDMS பாஸ்வேர்டு வேலை செய்யவில்லை',
  'Your SDMS password has expired, we need a new one':
    'உங்கள் SDMS பாஸ்வேர்டு காலாவதியாகிவிட்டது, எங்களுக்குப் புதிய பாஸ்வேர்டு தேவை',
  'Your SDMS password is not working, we need a new one':
    'உங்கள் SDMS பாஸ்வேர்டு வேலை செய்யவில்லை, எங்களுக்குப் புதிய பாஸ்வேர்டு தேவை',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'உங்கள் புதிய IRAS பாஸ்வேர்டு IndianOil இன் இணையதளத்தில் அமைக்கப்பட்டுவிட்டது, அதை நாங்கள் சேமித்துள்ளோம். உங்கள் ரிப்போர்ட்கள் விரைவில் மீண்டும் வரத் தொடங்கும்.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'உங்கள் புதிய IRAS பாஸ்வேர்டை சேமித்துள்ளோம். IndianOil இன் இணையதளம் மாற்றத்தைத் தெளிவாக உறுதிப்படுத்தவில்லை — உங்கள் ரிப்போர்ட்கள் அடுத்த முறை இயங்கும்போது இது சரிபார்க்கப்படும், வேலை செய்யவில்லை என்றால் மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'உங்கள் புதிய பழைய SDMS பாஸ்வேர்டு IndianOil இன் இணையதளத்தில் அமைக்கப்பட்டுவிட்டது, அதை நாங்கள் சேமித்துள்ளோம்.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'உங்கள் புதிய பழைய SDMS பாஸ்வேர்டை சேமித்துள்ளோம். IndianOil இன் இணையதளம் மாற்றத்தைத் தெளிவாக உறுதிப்படுத்தவில்லை — வேலை செய்யவில்லை என்றால் மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'உங்கள் புதிய SDMS பாஸ்வேர்டு IndianOil இன் இணையதளத்தில் அமைக்கப்பட்டுவிட்டது, அதை நாங்கள் சேமித்துள்ளோம். உங்கள் சேவைகள் விரைவில் மீண்டும் இயங்கும்.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'உங்கள் புதிய SDMS பாஸ்வேர்டை சேமித்துள்ளோம். IndianOil இன் இணையதளம் மாற்றத்தை உறுதிப்படுத்தவில்லை, அதனால் உங்கள் சேவைகள் அடுத்த முறை இயங்கும்போது இது சரிபார்க்கப்படும்.',
  'We saved your new IRAS password': 'உங்கள் புதிய IRAS பாஸ்வேர்டை சேமித்தோம்',
  'We saved your new Old SDMS password': 'உங்கள் புதிய பழைய SDMS பாஸ்வேர்டை சேமித்தோம்',
  'We saved your new SDMS password': 'உங்கள் புதிய SDMS பாஸ்வேர்டை சேமித்தோம்',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil இன் இணையதளம் ரீசெட்டுக்கு அந்த யூசர் ஐடியை ஏற்கவில்லை. பெட்டியில் உங்கள் IRAS யூசர் ஐடியை டைப் செய்யுங்கள், பிறகு மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil இடம் இந்த IRAS லாகினுக்குப் பதிவான மொபைல் எண் இல்லை, அதனால் OTP அனுப்ப முடியவில்லை. உங்கள் IndianOil விற்பனை அதிகாரியிடம் அதைச் சேர்க்கச் சொல்லுங்கள், பிறகு மீண்டும் முயற்சி செய்யுங்கள். எங்களுக்கும் தெரிவிக்கப்பட்டுள்ளது.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil இன் இணையதளம் ரீசெட்டுக்கு அந்த யூசர் ஐடியை ஏற்கவில்லை. பெட்டியில் உங்கள் பழைய SDMS யூசர் ஐடியை டைப் செய்யுங்கள், பிறகு மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil இடம் இந்த லாகினுக்குப் பதிவான மொபைல் எண் இல்லை, அதனால் OTP அனுப்ப முடியவில்லை. உங்கள் IndianOil விற்பனை அதிகாரியிடம் அதைச் சேர்க்கச் சொல்லுங்கள், பிறகு மீண்டும் முயற்சி செய்யுங்கள். எங்களுக்கும் தெரிவிக்கப்பட்டுள்ளது.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'இந்த OTP க்கான நேரம் முடிந்துவிட்டது. புதிய OTP பெற மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil இன் இணையதளம் OTP படிவத்தை மூடிவிட்டது. புதிய OTP பெற மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'Stopped: the new password was saved in the box instead.':
    'நிறுத்தப்பட்டது: அதற்குப் பதிலாக புதிய பாஸ்வேர்டு பெட்டியில் சேமிக்கப்பட்டது.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil இடம் இந்த பெட்ரோல் பங்க்கின் SDMS லாகினுக்குப் பதிவான மொபைல் எண் இல்லை, அதனால் OTP அனுப்ப முடியவில்லை. உங்கள் IndianOil விற்பனை அதிகாரியிடம் அதைச் சேர்க்கச் சொல்லுங்கள், பிறகு மீண்டும் முயற்சி செய்யுங்கள். எங்களுக்கும் தெரிவிக்கப்பட்டுள்ளது.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil இணையதளம் இந்த பெட்ரோல் பங்க்கின் SAP கோடை ரீசெட்டுக்கு ஏற்கவில்லை. எங்களுக்குத் தகவல் கிடைத்துவிட்டது, நாங்கள் இதைச் சரிசெய்வோம்.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil இன் இணையதளம் இப்போது சரியாகப் பதிலளிக்கவில்லை. தயவுசெய்து சில நிமிடங்களில் மீண்டும் "பாஸ்வேர்டை மறந்துவிட்டீர்களா?" என்பதை அழுத்துங்கள்.',
  'The reset could not start just now. Please try again in a minute.':
    'ரீசெட்டை இப்போது தொடங்க முடியவில்லை. தயவுசெய்து ஒரு நிமிடம் கழித்து மீண்டும் முயற்சி செய்யுங்கள்.',
  'Last inspection report (HPCL)': 'கடைசி ஆய்வு ரிப்போர்ட் (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ஆய்வு தேதி, நேரம், மீட்டர் மற்றும் டேங்க் அளவீடுகள் உள்ள ரிப்போர்ட் பக்கத்தின் தெளிவான போட்டோவை அனுப்புங்கள். பல பக்கங்கள் இருந்தால் ஒவ்வொன்றின் போட்டோவையும் அனுப்புங்கள்.',
  'A reminder: please send a photo of your last inspection report.':
    'நினைவூட்டல்: தயவுசெய்து உங்கள் கடைசி ஆய்வு ரிப்போர்ட்டின் போட்டோவை அனுப்புங்கள்.',
  'Please send a photo of your last inspection report.':
    'தயவுசெய்து உங்கள் கடைசி ஆய்வு ரிப்போர்ட்டின் போட்டோவை அனுப்புங்கள்.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS இப்போது சரியாகத் திறக்கவில்லை, அதனால் உங்கள் ஸ்டாக்கைப் பார்க்க முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம். தயவுசெய்து 10-15 நிமிடங்களில் மீண்டும் கேளுங்கள்.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS உங்கள் லாகினை ஏற்கவில்லை, அதனால் உங்கள் ஸ்டாக்கைப் பார்க்க முடியவில்லை. நாங்கள் இதைப் பார்த்து இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'கடந்த 24 மணி நேரத்தில் உங்கள் டேங்குகளின் ரீடிங் எதுவும் IRAS இல் இல்லை. பங்க்கின் ஆட்டோமேஷன் (FCC) IRAS க்கு டேட்டா அனுப்பவில்லை போல் தெரிகிறது. நாங்கள் இதைப் பற்றி விசாரித்து வருகிறோம்.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'இன்று போர்ட்டலில் உங்கள் ஸ்டாக்கை ஏற்கனவே பலமுறை சரிபார்த்துவிட்டோம், அதனால் இன்று மீண்டும் சரிபார்க்க முடியாது. தயவுசெய்து நாளை மீண்டும் கேளுங்கள்.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    '{t} நிலவரப்படி IRAS காட்டிய உங்கள் டேங்குகளில் உள்ள ஸ்டாக் இதோ:',
  Tank: 'டேங்க்',
  water: 'தண்ணீர்',
  'no reading': 'அளவீடு இல்லை',
  total: 'மொத்தம்',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'தயவுசெய்து கவனியுங்கள், இது IRAS இல் உள்ள கடைசி அளவீடு. இதற்குப் பிறகு புதியது எதுவும் வரவில்லை.',
  'A DU OTP acknowledgement is waiting': 'DU OTP ஒப்புகை காத்திருக்கிறது',
  'Send the mock drill report': 'மாக் டிரில் ரிப்போர்ட்டை அனுப்புங்கள்',
  'Send 2 washroom photos': '2 வாஷ்ரூம் போட்டோக்களை அனுப்புங்கள்',
  'Enter your eMaaptaul login': 'உங்கள் eMaaptaul லாகினை உள்ளிடுங்கள்',
  'Confirm your fuel order': 'உங்கள் ஃப்யூல் ஆர்டரை உறுதிசெய்யுங்கள்',
  'Reply “yes” in the chat': 'சாட்டில் “ஆம்” என்று பதில் அனுப்புங்கள்',
  'MDG needs a photo from you': 'MDG க்கு உங்களிடமிருந்து ஒரு போட்டோ தேவை',
  'Sign the letter and send it back': 'கடிதத்தில் கையொப்பமிட்டு திருப்பி அனுப்புங்கள்',
  'Choose your oil company': 'உங்கள் ஆயில் நிறுவனத்தைத் தேர்ந்தெடுங்கள்',
  'Fill in your billing details': 'உங்கள் பில்லிங் விவரங்களை நிரப்புங்கள்',
  'See your bill': 'உங்கள் பில்லைப் பாருங்கள்',
  'Give your portal logins': 'உங்கள் போர்ட்டல் லாகின்களைக் கொடுங்கள்',
  'One step of your setup is waiting for you':
    'உங்கள் செட்டப்பின் ஒரு படி உங்களுக்காகக் காத்திருக்கிறது',
  Invoice: 'இன்வாய்ஸ்',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'IndianOil போர்ட்டலில் சலானை (TT Acknowledgement) இப்போது நிரப்ப முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம், இங்கே சொல்வோம்.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — சலானை (TT Acknowledgement) நிரப்பிவிட்டோம், வாகன நிலை Excellent என்று உள்ளிடப்பட்டுள்ளது. ஒவ்வொரு டேங்கருக்கான ரசீதும் சாட்டில் இங்கே வருகிறது.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — இந்த சலானை இன்னும் நிரப்ப முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம், இங்கே சொல்வோம்.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'மற்ற சலான்களை இன்னும் நிரப்ப முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம், இங்கே சொல்வோம்.',
  "Invoice {n} was not in the portal's list.": 'இன்வாய்ஸ் {n} போர்ட்டலின் பட்டியலில் இல்லை.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'நீங்கள் கேட்ட சலான்கள் ஏற்கனவே நிரப்பப்பட்டுவிட்டன. நிரப்ப எதுவும் மீதம் இல்லை.',
  'No unfilled challan was found on the portal.':
    'போர்ட்டலில் நிரப்பப்படாத சலான் எதுவும் கிடைக்கவில்லை.',
  'STOCK VARIATION': 'ஸ்டாக் வேரியேஷன்',
  'Stock check — what to do': 'ஸ்டாக் சரிபார்ப்பு — என்ன செய்ய வேண்டும்',
  'DAILY SALES REPORT': 'தினசரி விற்பனை ரிப்போர்ட்',
  'Yesterday and today': 'நேற்றும் இன்றும்',
  'CURRENT DATE AND TIME': 'தேதி மற்றும் நேரம்',
  'BUSINESS DATE': 'ரிப்போர்ட் தேதி',
  'The evaporation allowance applies to a shortage only':
    'ஆவியாதல் அனுமதி குறைவுக்கு மட்டுமே பொருந்தும்',
  'Stock is fine': 'ஸ்டாக் சரியாக உள்ளது',
  'WITHIN PERMISSIBLE LIMIT': 'அனுமதிக்கப்பட்ட வரம்புக்குள்',
  'Stock is short beyond the limit': 'ஸ்டாக் வரம்புக்கு மேல் குறைவாக உள்ளது',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'வரம்பை மீறிய குறைவு',
  'Stock is over beyond the limit': 'ஸ்டாக் வரம்புக்கு மேல் அதிகமாக உள்ளது',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'வரம்பை மீறிய அதிகம்',
  'EXPLANATION WILL BE CALLED FOR': 'விளக்கம் கேட்கப்படும்',
  'SALES CAN BE STOPPED IMMEDIATELY': 'விற்பனை உடனடியாக நிறுத்தப்படலாம்',
  'WHAT TO DO': 'என்ன செய்ய வேண்டும்',
  VARIATION: 'வேரியேஷன்',
  'Difference between stock and sales': 'ஸ்டாக்கிற்கும் விற்பனைக்கும் இடையிலான வேறுபாடு',
  'PERMISSIBLE VARIATION': 'அனுமதிக்கப்பட்ட வேரியேஷன்',
  'The allowed band': 'அனுமதிக்கப்பட்ட வரம்பு',
  'VARIATION NOT WITHIN LIMIT': 'வேரியேஷன் வரம்புக்குள் இல்லை',
  'How far outside the band': 'வரம்புக்கு வெளியே எவ்வளவு',
  TODAY: 'இன்று',
  '— today’s sales close on tomorrow’s reading': '— இன்றைய விற்பனை நாளைய ரீடிங் மூலம் முடிவாகும்',
  'receipt entered by hand': 'ரசீது கையால் உள்ளிடப்பட்டது',
  'no receipt on the portal; read from the rise in the tank dip':
    'போர்ட்டலில் ரசீது இல்லை; டேங்க் டிப் உயர்ந்ததிலிருந்து கணக்கிடப்பட்டது',
  'a row with one dip predates per-tank readings':
    'ஒரு டிப் மட்டும் உள்ள வரிசை டேங்க் வாரியான ரீடிங்குக்கு முந்தையது',
  DATE: 'தேதி',
  DIP: 'டிப்',
  'WATER<br/>DIP': 'தண்ணீர்<br/>டிப்',
  STOCK: 'ஸ்டாக்',
  'OPENING<br/>STOCK': 'தொடக்க<br/>ஸ்டாக்',
  RECEIPT: 'வரவு',
  'TOTAL<br/>STOCK': 'மொத்த<br/>ஸ்டாக்',
  'OPENING METRE READING': 'தொடக்க மீட்டர் ரீடிங்',
  TESTING: 'டெஸ்டிங்',
  SALES: 'விற்பனை',
  'CUMULATIVE<br/>SALES': 'ஒட்டுமொத்த<br/>விற்பனை',
  'this month': 'இந்த மாதம்',
  REMARKS: 'குறிப்புகள்',
  'PRODUCT : {1}': 'பொருள் : {1}',
  '{0} of tank stock ({1} L)': 'டேங்க் ஸ்டாக்கில் {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)':
    'விற்பனையில் ஆவியாதல் மற்றும் கையாளுதல் {0} ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'வழிகாட்டுதல் {0} — டேங்க் ஸ்டாக்கில் {1} மற்றும் விற்பனையில் ஆவியாதல்/கையாளுதல் அனுமதி',
  'MDG GUIDELINE {0}': 'MDG வழிகாட்டுதல் {0}',
  'No action needed — stock is within the allowed limit':
    'நடவடிக்கை தேவையில்லை — ஸ்டாக் அனுமதிக்கப்பட்ட வரம்புக்குள் உள்ளது',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU இலிருந்து நிலத்தடி டேங்கில் ≈ {1} L நிரப்புங்கள்',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'அடுத்த டிகாண்டிற்கு முன் ≈ {1} L க்கு கணக்கு காட்டுங்கள் (டெஸ்டிங் / எடுத்தது)',
  'Total receipt from {0}': '{0} இலிருந்து மொத்த வரவு',
  'Total test from {0}': '{0} முதல் மொத்த டெஸ்ட்',
  'SOLD {0}': 'விற்பனை {0}',
  SOLD: 'விற்பனை',
  'STOCK IN TANKS NOW': 'இப்போது டேங்குகளில் உள்ள ஸ்டாக்',
  'STOCK IN TANK NOW': 'இப்போது டேங்கில் உள்ள ஸ்டாக்',
  'RECEIVED {0}': 'பெறப்பட்டது {0}',
  RECEIVED: 'பெறப்பட்டது',
  '+ sales before {0}': '+ {0} க்கு முந்தைய விற்பனை',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'இந்த மாத மொத்தம் {0} முதல் கணக்கிடப்படுகிறது; அதற்கு முந்தைய விற்பனை இதில் இல்லை. சாட்டில் உங்கள் சொந்த எண்ணை அனுப்புங்கள், முழு மொத்தமும் காட்டப்படும்.',
  'CREDIT & DOD MONITORING': 'கிரெடிட் மற்றும் DOD கண்காணிப்பு',
  'Your daily credit statement': 'உங்கள் தினசரி கிரெடிட் ஸ்டேட்மெண்ட்',
  'ADVANCE WITH INDIAN OIL': 'இந்தியன் ஆயிலிடம் முன்பணம்',
  'Your money held in your Indian Oil account': 'உங்கள் Indian Oil கணக்கில் உள்ள உங்கள் பணம்',
  'NOTHING DUE': 'பாக்கி எதுவும் இல்லை',
  'Your account is settled — nothing to deposit':
    'உங்கள் கணக்கு தீர்க்கப்பட்டது — டெபாசிட் செய்ய எதுவும் இல்லை',
  'PAST DEADLINE': 'தேதி கடந்துவிட்டது',
  'The amount whose deposit date has passed': 'டெபாசிட் தேதி கடந்துவிட்ட தொகை',
  'OVERDUE AMOUNT': 'தேதி கடந்த பாக்கி',
  'DUE AMOUNT': 'பாக்கித் தொகை',
  'To deposit in your Indian Oil account': 'உங்கள் Indian Oil கணக்கில் டெபாசிட் செய்ய வேண்டியது',
  'DUE AMOUNT below is only part of this': 'கீழே உள்ள பாக்கித் தொகை இதில் ஒரு பகுதி மட்டுமே',
  'DUE DATE': 'கடைசி தேதி',
  'DEADLINE WAS': 'கடைசி தேதி',
  None: 'எதுவும் இல்லை',
  'Nothing to pay': 'செலுத்த எதுவும் இல்லை',
  'Last date to deposit': 'டெபாசிட் செய்ய கடைசி தேதி',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'கிரெடிட் முடக்கப்பட்டது — ரிவ்யூ தேதி கடந்துவிட்டது',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'கிரெடிட் நிறுத்தப்பட்டுள்ளது — ஒவ்வொரு கொள்முதலுக்கும் முன்கூட்டியே பணம் செலுத்த வேண்டும் (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'வரம்பை ரிவ்யூ செய்து கணக்கை மீண்டும் திறக்க உங்கள் விற்பனை அதிகாரியைத் தொடர்புகொள்ளுங்கள்.',
  'YOUR LIMIT': 'உங்கள் கிரெடிட் வரம்பு',
  'CURRENT LIMIT': 'தற்போதைய வரம்பு',
  'The limit set for you': 'உங்களுக்கு நிர்ணயிக்கப்பட்ட வரம்பு',
  'AVAILED LIMIT': 'பயன்படுத்திய வரம்பு',
  'Used so far': 'இதுவரை பயன்படுத்தியது',
  'AVAILABLE LIMIT': 'மீதமுள்ள வரம்பு',
  'Still free to use': 'பயன்படுத்த இன்னும் உள்ளது',
  'This remaining amount cannot be used while the review is lapsed':
    'ரிவ்யூ தேதி கடந்துள்ளதால் மீதமுள்ள இந்தத் தொகையை இப்போது பயன்படுத்த முடியாது',
  'FORM OF LIMIT': 'வரம்பின் வகை',
  'One of these three — yours is highlighted':
    'இந்த மூன்றில் ஒன்று — உங்களுடையது குறிக்கப்பட்டுள்ளது',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'ரிவ்யூ புதுப்பிக்கப்படும் வரை இந்த வரம்பு நிறுத்தப்பட்டுள்ளது — இப்போதைக்கு கொள்முதல்கள் cash & carry',
  'DATA PREPARED AT': 'தரவு தயாரான நேரம்',
  'Figures up to this time · later purchases and payments are not in it':
    'இந்த நேரம் வரையிலான கணக்கு · இதற்குப் பிறகான கொள்முதல்கள், பேமெண்ட்கள் இதில் இல்லை',
  '{0} day ago': '{0} நாள் முன்பு',
  '{0} days ago': '{0} நாட்கள் முன்பு',
  '{0}% used': '{0}% பயன்படுத்தப்பட்டது',
  '{0}% left': '{0}% மீதம்',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'கடைசி தேதி முடிந்து {0} நாள் ஆகிறது — ஒருவேளை பேமெண்ட் இன்னும் பதிவில் இல்லை',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'கடைசி தேதி முடிந்து {0} நாட்கள் ஆகின்றன — ஒருவேளை பேமெண்ட் இன்னும் பதிவில் இல்லை',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'கடைசி தேதி முடிந்து குறைந்தது {0} நாள் ஆகிறது — ஒருவேளை பேமெண்ட் இன்னும் பதிவில் இல்லை',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'கடைசி தேதி முடிந்து குறைந்தது {0} நாட்கள் ஆகின்றன — ஒருவேளை பேமெண்ட் இன்னும் பதிவில் இல்லை',
  'Overdue by {0} day — deposit now': '{0} நாள் தாமதம் — இப்போதே டெபாசிட் செய்யுங்கள்',
  'Overdue by {0} days — deposit now': '{0} நாட்கள் தாமதம் — இப்போதே டெபாசிட் செய்யுங்கள்',
  'Overdue by at least {0} day — deposit now':
    'குறைந்தது {0} நாள் தாமதம் — இப்போதே டெபாசிட் செய்யுங்கள்',
  'Overdue by at least {0} days — deposit now':
    'குறைந்தது {0} நாட்கள் தாமதம் — இப்போதே டெபாசிட் செய்யுங்கள்',
  'Overdue by {0} day': '{0} நாள் தாமதம்',
  'Overdue by {0} days': '{0} நாட்கள் தாமதம்',
  'Due today': 'இன்று கடைசி தேதி',
  'Due tomorrow': 'நாளை கடைசி தேதி',
  '{0} days left': 'இன்னும் {0} நாட்கள் உள்ளன',
  point: 'புள்ளி',
  diesel: 'டீசல்',
  petrol: 'பெட்ரோல்',
  "Filed by MDG's team on IndianOil's portal for you.":
    'IndianOil இன் போர்ட்டலில் MDG டீம் உங்களுக்காகப் பதிவு செய்தது.',
  'Photo is not shown here': 'போட்டோ இங்கே காட்டப்படவில்லை',
  'Photo did not open': 'போட்டோ திறக்கவில்லை',
  'Open full screen': 'முழுத் திரையில் திறங்கள்',
  'Deposit by {day}': '{day} க்குள் டெபாசிட் செய்யுங்கள்',
  'Amount to deposit': 'டெபாசிட் செய்ய வேண்டிய தொகை',
  'Deposit today': 'இன்று டெபாசிட் செய்யுங்கள்',
  Overdue: 'கெடு தேதி கடந்தது',
  'Deadline passed': 'கடைசி தேதி கடந்துவிட்டது',
  'IndianOil holds your advance': 'IndianOil இடம் உங்கள் அட்வான்ஸ் உள்ளது',
  'Nothing due': 'பாக்கி எதுவும் இல்லை',
  'No dues': 'பாக்கி இல்லை',
  'Nothing is due on your IndianOil account.': 'உங்கள் IndianOil கணக்கில் பாக்கி எதுவும் இல்லை.',
  'Due soon': 'விரைவில் செலுத்த வேண்டியது',
  'To deposit': 'டெபாசிட் செய்ய வேண்டியது',
  Advance: 'அட்வான்ஸ்',
  Settled: 'தீர்க்கப்பட்டது',
  'Deadline was {day}': 'கடைசி தேதி {day}',
  'Deadline was about {day}': 'கடைசி தேதி சுமார் {day}',
  '{d} overdue': '{d} தாமதம்',
  'At least {d} overdue': 'குறைந்தது {d} தாமதம்',
  'Covers {n} missed deadlines': 'தவறவிட்ட {n} கடைசி தேதிகளை உள்ளடக்கியது',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'இதில் ஒரு பகுதி: {n} மிகப் பழைய பாக்கி, மீதமும் தாமதமாகவே உள்ளது.',
  'by {day}': '{day} க்குள்',
  'by about {day}': 'சுமார் {day} க்குள்',
  'last day today': 'இன்று கடைசி நாள்',
  'last day tomorrow': 'நாளை கடைசி நாள்',
  '{d} left': '{d} மீதம்',
  'Position as of {day}, not today.': '{day} நிலவரம், இன்றையது அல்ல.',
  'Credit is locked': 'கிரெடிட் பூட்டப்பட்டுள்ளது',
  'Pay for each purchase before loading. Call your sales officer.':
    'ஒவ்வொரு கொள்முதலுக்கும் லோடு செய்வதற்கு முன் பணம் செலுத்துங்கள். உங்கள் விற்பனை அதிகாரியை அழைக்கவும்.',
  'The review date, {day}, passed {d} ago.': 'ரிவ்யூ தேதி {day} {d} முன்பு கடந்துவிட்டது.',
  Locked: 'பூட்டப்பட்டது',
  'This remaining amount cannot be used': 'மீதமுள்ள இந்தத் தொகையைப் பயன்படுத்த முடியாது',
  used: 'பயன்படுத்தியது',
  'Used {p} percent of the limit': 'வரம்பில் {p} சதவீதம் பயன்படுத்தப்பட்டது',
  'Credit is locked, the limit cannot be used':
    'கிரெடிட் பூட்டப்பட்டுள்ளது, வரம்பைப் பயன்படுத்த முடியாது',
  'Used {n}': 'பயன்படுத்தியது {n}',
  'Left {n}': 'மீதம் {n}',
  'The limit is nearly full': 'வரம்பு கிட்டத்தட்ட நிரம்பிவிட்டது',
  Limit: 'வரம்பு',
  Used: 'பயன்படுத்தியது',
  Left: 'மீதம்',
  'Form of limit': 'வரம்பின் வடிவம்',
  'Open purchases': 'திறந்துள்ள கொள்முதல்கள்',
  'Bought {day}': '{day} அன்று வாங்கியது',
  'deposit by {day}': '{day} க்குள் டெபாசிட்',
  'Credit review on {day} ({d})': '{day} அன்று கிரெடிட் மதிப்பாய்வு ({d})',
  'Credit review is today': 'கிரெடிட் மதிப்பாய்வு இன்று',
  'More details: exact amounts': 'மேலும் விவரங்கள்: சரியான தொகைகள்',
  'Figures are up to {when}.': 'புள்ளிவிவரங்கள் {when} வரை உள்ளவை.',
  'Later purchases and payments are not in it.':
    'அதற்குப் பிந்தைய கொள்முதல்களும் பேமெண்ட்களும் இதில் இல்லை.',
  'Deposit it with IndianOil now.': 'இப்போதே IndianOil இடம் டெபாசிட் செய்யுங்கள்.',
  ' Credit is also locked.': ' கிரெடிட்டும் பூட்டப்பட்டுள்ளது.',
  'The deposit deadline passed': 'டெபாசிட் செய்ய வேண்டிய கடைசி நாள் கடந்துவிட்டது',
  '{n} to deposit by {day}': '{day} க்குள் டெபாசிட் செய்ய வேண்டியது {n}',
  '{n} to deposit': 'டெபாசிட் செய்ய வேண்டியது {n}',
  '{n} to deposit today': 'இன்று டெபாசிட் செய்ய வேண்டியது {n}',
  '{n} overdue': '{n} தாமதம்',
  '{n}: deadline passed': '{n}: கடைசி தேதி கடந்துவிட்டது',
  'IndianOil holds {n} for you': 'IndianOil உங்களுக்காக {n} வைத்திருக்கிறது',
  'IndianOil holds it for you': 'IndianOil அதை உங்களுக்காக வைத்திருக்கிறது',
  'Limit left {n}': 'மீதமுள்ள வரம்பு {n}',
  'Credit locked': 'கிரெடிட் பூட்டப்பட்டுள்ளது',
  'As of {day}': '{day} நிலவரப்படி',
  'Position as of {when}': '{when} நிலவரம்',
  'From the IndianOil portal, via MDG.': 'IndianOil போர்ட்டலில் இருந்து, MDG வழியாக.',
  Sold: 'விற்றது',
  'Stock this morning': 'இன்று காலை ஸ்டாக்',
  Received: 'பெறப்பட்டது',
  'Not worked out yet': 'இன்னும் கணக்கிடப்படவில்லை',
  'Not enough weeks to compare yet': 'ஒப்பிட இன்னும் போதுமான வாரங்கள் இல்லை',
  'from the portal record': 'போர்ட்டல் பதிவிலிருந்து',
  'entered by hand': 'கையால் பதிவு செய்தது',
  'worked out from the tank dip': 'டேங்க் டிப்பிலிருந்து கணக்கிட்டது',
  'by hand': 'கையால்',
  'from dip': 'டிப்பிலிருந்து',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'இது திருத்தப்பட்ட நகல். முந்தைய நகலுக்குப் பதிலாக இதைப் பயன்படுத்துங்கள்.',
  'Jump to a fuel': 'ஒரு எரிபொருளுக்குச் செல்லுங்கள்',
  'Scroll sideways to see all columns': 'எல்லா நெடுவரிசைகளையும் பார்க்க பக்கவாட்டில் நகர்த்துங்கள்',
  Dip: 'டிப்',
  'Opening stock': 'தொடக்க ஸ்டாக்',
  'Total stock': 'மொத்த ஸ்டாக்',
  Testing: 'டெஸ்டிங்',
  Sales: 'விற்பனை',
  'This month': 'இந்த மாதம்',
  Remarks: 'குறிப்புகள்',
  'Report day': 'ரிப்போர்ட் நாள்',
  'Open day': 'திறந்த நாள்',
  'New month': 'புதிய மாதம்',
  'Sales for the open day are worked out on the next reading.':
    'திறந்த நாளின் விற்பனை அடுத்த ரீடிங்கில் கணக்கிடப்படும்.',
  'More details': 'மேலும் விவரங்கள்',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'பெறப்பட்டது: "கையால்" என்றால் யாரோ தட்டச்சு செய்தது. "டிப்பிலிருந்து" என்றால் டேங்க் டிப்பிலிருந்து நாங்கள் கணக்கிட்டது. மற்றவை போர்ட்டல் பதிவிலிருந்து.',
  'T4 means tank 4.': 'T4 என்றால் டேங்க் 4.',
  'Remarks are shown as they were typed.': 'குறிப்புகள் தட்டச்சு செய்தபடியே காட்டப்படுகின்றன.',
  'Retired nozzles (meter stopped)': 'நிறுத்தப்பட்ட நோசில்கள் (மீட்டர் நின்றுவிட்டது)',
  'as of': 'நிலவரப்படி',
  'Water dip': 'தண்ணீர் டிப்',
  Receipt: 'ரசீது',
  'Opening meter reading': 'தொடக்க மீட்டர் ரீடிங்',
  'Cumulative sales': 'மொத்த விற்பனை',
  Today: 'இன்று',
  'XP95 petrol': 'XP95 பெட்ரோல்',
  'XG diesel': 'XG டீசல்',
  Short: 'குறைவு',
  Over: 'அதிகம்',
  'Within limit': 'வரம்புக்குள்',
  'Not counted yet': 'இன்னும் எண்ணப்படவில்லை',
  'Counting starts after the inspection': 'ஆய்வுக்குப் பிறகு எண்ணத் தொடங்கும்',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'இந்த நாள் முதல் ஆய்வுக்கு முன்பு வருவதால், மதிப்பிடுவதற்கு ஸ்டாக் மாறுபாடு எதுவும் இல்லை. இந்த எண்கள் தகவலுக்காக மட்டுமே.',
  'You may be asked to explain': 'நீங்கள் விளக்கம் அளிக்கும்படி கேட்கப்படலாம்',
  'Sales can be stopped': 'விற்பனை நிறுத்தப்படலாம்',
  Variation: 'மாறுபாடு',
  'Permissible variation': 'அனுமதிக்கப்பட்ட மாறுபாடு',
  'Beyond the limit': 'வரம்பைத் தாண்டியது',
  'The evaporation allowance counts only when stock is short.':
    'ஆவியாதல் அனுமதி ஸ்டாக் குறைவாக இருக்கும்போது மட்டுமே கணக்கில் வரும்.',
  'How we worked this out': 'இதை நாங்கள் எப்படிக் கணக்கிட்டோம்',
  'Meter sales': 'மீட்டர் விற்பனை',
  'Sales after testing': 'சோதனைக்குப் பிறகான விற்பனை',
  'Total stock (book)': 'மொத்த ஸ்டாக் (புத்தகம்)',
  'Stock by dip': 'டிப் மூலம் ஸ்டாக்',
  'Sales by dip': 'டிப் மூலம் விற்பனை',
  'This is a corrected copy.': 'இது திருத்தப்பட்ட நகல்.',
  'Daily sales sheet': 'தினசரி விற்பனைத் தாள்',
  'E-calibration': 'இ-அளவுத்திருத்தம்',
  'Pulsar repair': 'பல்சர் பழுது',
  'Part replaced': 'மாற்றப்பட்ட பாகம்',
  'Other reason': 'வேறு காரணம்',
  'Supply may stop if this waits': 'இது தாமதமானால் சப்ளை நின்றுவிடலாம்',
  'We are checking the supply': 'சப்ளையை நாங்கள் சரிபார்த்துக் கொண்டிருக்கிறோம்',
  Submitted: 'சமர்ப்பிக்கப்பட்டது',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ஒரு டிஸ்பென்சர் திறக்கப்பட்டது அல்லது மீண்டும் சரிபார்க்கப்பட்டது. IndianOil உங்களிடமிருந்து ஒரு ஆவணம் கேட்கிறது.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'இதை IndianOil இடம் சமர்ப்பித்துவிட்டோம்{n1}. நீங்கள் எதுவும் செய்ய வேண்டியதில்லை.',
  '1 dispenser': '1 டிஸ்பென்சர்',
  '{n} dispensers': '{n} டிஸ்பென்சர்கள்',
  'Serial {s}': 'வரிசை எண் {s}',
  Nozzles: 'நோசில்கள்',
  'Nozzle {n}': 'நோசில் {n}',
  'Date: {d}': 'தேதி: {d}',
  'and 1 more dispenser': 'மேலும் 1 டிஸ்பென்சர்',
  'and {n} more dispensers': 'மேலும் {n} டிஸ்பென்சர்கள்',
  '1 more entry is in the chat': 'மேலும் 1 பதிவு சாட்டில் உள்ளது',
  '{n} more entries are in the chat': 'மேலும் {n} பதிவுகள் சாட்டில் உள்ளன',
  'What we need from you': 'உங்களிடமிருந்து எங்களுக்குத் தேவையானது',
  'Why it was opened': 'இது ஏன் திறக்கப்பட்டது',
  'Service report': 'சர்வீஸ் ரிப்போர்ட்',
  'A PDF or a photo is fine.': 'PDF அல்லது போட்டோ இருந்தால் போதும்.',
  'Papers sent': 'அனுப்பப்பட்ட ஆவணங்கள்',
  Sent: 'அனுப்பப்பட்டது',
  'Not sent': 'அனுப்பப்படவில்லை',
  'Another paper': 'மற்றொரு ஆவணம்',
  Reason: 'காரணம்',
  'Calibration date: {d}': 'அளவுத்திருத்த தேதி: {d}',
  "IndianOil's own words": 'IndianOil இன் சொந்த வார்த்தைகள்',
  'Read from the portal {when}': 'போர்ட்டலில் இருந்து {when} படிக்கப்பட்டது',
  'Submitted {when}': '{when} சமர்ப்பிக்கப்பட்டது',
  'This message has no list of dispensers.': 'இந்த மெசேஜில் டிஸ்பென்சர்களின் பட்டியல் இல்லை.',
  'Supply is stopped: {n} {n2} a paper': 'சப்ளை நிறுத்தப்பட்டுள்ளது: {n} {n2} ஆவணம்',
  '{n} {n2} a paper from you': 'உங்களிடமிருந்து {n} {n2} ஆவணம்',
  'DU OTP filed: {n} {n2}': 'DU OTP பதிவு செய்யப்பட்டது: {n} {n2}',
  'A dispenser paper is needed': 'ஒரு டிஸ்பென்சர் ஆவணம் தேவை',
  'DU OTP filed': 'DU OTP பதிவு செய்யப்பட்டது',
  'Open the DU OTP work': 'DU OTP வேலையைத் திறங்கள்',
  'Order now': 'இப்போது ஆர்டர் செய்யுங்கள்',
  'Order today': 'இன்று ஆர்டர் செய்யுங்கள்',
  'No order today': 'இன்று ஆர்டர் இல்லை',
  'Order a tanker now.': 'இப்போது ஒரு டேங்கர் ஆர்டர் செய்யுங்கள்.',
  'Order a tanker today.': 'இன்று ஒரு டேங்கர் ஆர்டர் செய்யுங்கள்.',
  'No order needed today.': 'இன்று ஆர்டர் தேவையில்லை.',
  'What to order': 'என்ன ஆர்டர் செய்ய வேண்டும்',
  'Stock and days left': 'ஸ்டாக் மற்றும் மீதமுள்ள நாட்கள்',
  'not enough days of sales yet': 'இன்னும் போதுமான நாட்களின் விற்பனை இல்லை',
  'At the minimum': 'குறைந்தபட்சத்தில்',
  'Next 4 days': 'அடுத்த 4 நாட்கள்',
  'Copy all order lines': 'அனைத்து ஆர்டர் வரிகளையும் நகலெடுங்கள்',
  'On the way': 'வழியில் உள்ளது',
  'Not a full tanker': 'முழு டேங்கர் இல்லை',
  'No tanker is planned yet.': 'இன்னும் டேங்கர் எதுவும் திட்டமிடப்படவில்லை.',
  'Credit is enough': 'கிரெடிட் போதுமானது',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"சுமார்" என்றால் டேங்க் கொள்ளளவு அல்லது இன்வாய்ஸ் லிட்டர் ஒரு மதிப்பீடு என்று பொருள். காலை ரீடிங்கிலிருந்து திட்டம் தயாரிக்கப்படுகிறது.',
  Chamber: 'சேம்பர்',
  Litres: 'லிட்டர்',
  You: 'நீங்கள்',
  'Your vendor': 'உங்கள் வெண்டர்',
  'Your sales officer': 'உங்கள் சேல்ஸ் ஆபீசர்',
  'Automation data has not reached the portal': 'ஆட்டோமேஷன் டேட்டா போர்ட்டலுக்கு வந்து சேரவில்லை',
  'Automation data is reaching the portal': 'ஆட்டோமேஷன் டேட்டா போர்ட்டலுக்கு வந்து சேர்கிறது',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'பெட்ரோல் பங்க்கில் ஆட்டோமேஷன் இணைப்பை மீண்டும் வேலை செய்ய வையுங்கள். இதைச் சரிசெய்வது உங்கள் வெண்டரின் வேலை.',
  'An OTP approval is waiting': 'OTP ஒப்புதல் காத்திருக்கிறது',
  'No OTP pending': 'OTP எதுவும் நிலுவையில் இல்லை',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'டிஸ்பென்சருக்கான DU OTP செய்யுங்கள். நாங்கள் உங்களுக்காகச் செய்து தரலாம்.',
  'A block is set in SDMS-DAR': 'SDMS-DAR இல் தடை போடப்பட்டுள்ளது',
  'No block in SDMS-DAR': 'SDMS-DAR இல் தடை இல்லை',
  'Talk to your sales officer. The block is set on their side.':
    'உங்கள் சேல்ஸ் ஆபீசரிடம் பேசுங்கள். தடை அவர்கள் பக்கத்தில் போடப்பட்டுள்ளது.',
  'No machine or tank data for 24 hours': '24 மணி நேரமாக மெஷின் அல்லது டேங்க் டேட்டா இல்லை',
  'Machine and tank data is reaching the portal':
    'மெஷின் மற்றும் டேங்க் டேட்டா போர்ட்டலுக்கு வந்து சேர்கிறது',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'ஒவ்வொரு டிஸ்பென்சரும் டேங்கும் மீண்டும் டேட்டா அனுப்புகிறதா என்று சரிபாருங்கள். உங்கள் வெண்டரிடம் கேளுங்கள்.',
  'The quarterly mock drill has not been done': 'காலாண்டு மாக் டிரில் செய்யப்படவில்லை',
  'The quarterly mock drill is done': 'காலாண்டு மாக் டிரில் செய்யப்பட்டுவிட்டது',
  'Do the mock drill and file the declaration on the portal.':
    'மாக் டிரில் செய்து, போர்ட்டலில் டிக்ளரேஷனைப் பதிவு செய்யுங்கள்.',
  'Open the mock drill work': 'மாக் டிரில் வேலையைத் திறங்கள்',
  'Electrical audit points are still open': 'மின்சார ஆடிட் புள்ளிகள் இன்னும் திறந்திருக்கின்றன',
  'Electrical audit points are closed': 'மின்சார ஆடிட் புள்ளிகள் மூடப்பட்டுவிட்டன',
  'Close the audit points and send the proof. We will file it.':
    'ஆடிட் புள்ளிகளை மூடி, ஆதாரத்தை அனுப்புங்கள். நாங்கள் அதைத் தாக்கல் செய்கிறோம்.',
  'Ask MDG to file it': 'அதைத் தாக்கல் செய்ய MDG இடம் கேளுங்கள்',
  'The pump is not on automation': 'பெட்ரோல் பங்க் ஆட்டோமேஷனில் இல்லை',
  'The pump is on automation': 'பெட்ரோல் பங்க் ஆட்டோமேஷனில் உள்ளது',
  'Put the pump back on automation. Ask your vendor.':
    'பெட்ரோல் பங்கை மீண்டும் ஆட்டோமேஷனில் வையுங்கள். உங்கள் வென்டரிடம் கேளுங்கள்.',
  'Your fuel lifting is stopped.': 'உங்கள் எரிபொருள் எடுப்பது நிறுத்தப்பட்டுள்ளது.',
  'The stop stays until the work below is done.':
    'கீழே உள்ள வேலை முடியும் வரை நிறுத்தம் அப்படியே இருக்கும்.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'கீழே எதுவும் பட்டியலிடப்படவில்லை, ஆனால் IndianOil இன்னும் நிறுத்தத்தைக் காட்டுகிறது. உங்கள் சேல்ஸ் ஆபீசரிடம் பேசுங்கள்.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} நிலுவையில் உள்ளன. இவற்றில் ஏதேனும் ஒன்று உங்கள் எரிபொருளை நிறுத்தலாம்.',
  'All clear. Your pump can lift fuel.':
    'எல்லாம் சரியாக உள்ளது. உங்கள் பெட்ரோல் பங்க் எரிபொருள் எடுக்கலாம்.',
  'We could not read the supply status. Please check the portal.':
    'சப்ளை நிலையை எங்களால் படிக்க முடியவில்லை. தயவுசெய்து போர்ட்டலைச் சரிபார்க்கவும்.',
  'Work pending': 'நிலுவையில் உள்ள வேலை',
  'Could not read': 'படிக்க முடியவில்லை',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'இவற்றில் ஏதேனும் ஒன்றைச் செய்யாமல் விட்டாலே, IndianOil உங்கள் எரிபொருளை நிறுத்தப் போதுமானது.',
  'Every condition': 'ஒவ்வொரு நிபந்தனையும்',
  'Who fixes it: {who}': 'இதைச் சரிசெய்பவர்: {who}',
  'On the portal: {term}': 'போர்ட்டலில்: {term}',
  "The portal's own words": 'போர்ட்டலின் சொந்த வார்த்தைகள்',
  'We could not read this one. Please check the portal.':
    'இதை எங்களால் படிக்க முடியவில்லை. தயவுசெய்து போர்ட்டலைச் சரிபார்க்கவும்.',
  Fine: 'சரி',
  'Part of the list could not be read.': 'பட்டியலின் ஒரு பகுதியைப் படிக்க முடியவில்லை.',
  'We could not read {n} {n2}. Please check the portal.':
    '{n} {n2} எங்களால் படிக்க முடியவில்லை. தயவுசெய்து போர்ட்டலைச் சரிபார்க்கவும்.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'கடைசிச் சரிபார்ப்பை முடிக்க முடியவில்லை. இந்தப் பட்டியல் கடைசியாக வெற்றிகரமாக முடிந்த சரிபார்ப்பிலிருந்து எடுக்கப்பட்டது{n1}.',
  'Checked {when}': 'சரிபார்க்கப்பட்டது: {when}',
  'Fuel lifting stopped': 'எரிபொருள் எடுப்பது நிறுத்தப்பட்டது',
  '1 item pending': '1 விஷயம் நிலுவையில் உள்ளது',
  '{n} items pending': '{n} விஷயங்கள் நிலுவையில் உள்ளன',
  Unclear: 'தெளிவாக இல்லை',
  'Supply has stopped': 'சப்ளை நிறுத்தப்பட்டுள்ளது',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil எரிபொருள் எடுப்பதை நிறுத்தியுள்ளது. என்ன செய்ய வேண்டும் என்பது இங்கே.',
  '1 supply item is pending': '1 சப்ளை விஷயம் நிலுவையில் உள்ளது',
  '{n} supply items are pending': '{n} சப்ளை விஷயங்கள் நிலுவையில் உள்ளன',
  'Any one can stop your fuel. Take a look.':
    'ஏதேனும் ஒன்று உங்கள் எரிபொருளை நிறுத்தலாம். பாருங்கள்.',
  'Supply status is unclear': 'சப்ளை நிலை தெளிவாக இல்லை',
  'Please check the IndianOil portal yourself.':
    'தயவுசெய்து IndianOil போர்ட்டலை நீங்களே சரிபார்க்கவும்.',
  Reading: 'ரீடிங்',
  'Reading time not known': 'ரீடிங் நேரம் தெரியவில்லை',
  'This reading is old. Stock now may be different.':
    'இந்த ரீடிங் பழையது. இப்போதைய ஸ்டாக் வேறுபடலாம்.',
  'Stock reading is old': 'ஸ்டாக் ரீடிங் பழையது',
  'Size not known': 'அளவு தெரியவில்லை',
  'Size is an estimate': 'அளவு ஒரு மதிப்பீடு',
  Low: 'குறைவு',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'ஸ்டாக் என்பது தண்ணீர் இல்லாத எரிபொருள். IndianOil இன் டேங்க் கேஜ் ஒவ்வொரு 30 நிமிடத்துக்கும் ரீடிங் எடுக்கும். நீங்கள் கேட்டபோது இந்த ரீடிங்கை நாங்கள் எடுத்து வந்தோம்.',
  'Ask again': 'மீண்டும் கேளுங்கள்',
  'How much stock is there now?': 'இப்போது எவ்வளவு ஸ்டாக் உள்ளது?',
  'Asked. The new reading will come in your chat.':
    'கேட்கப்பட்டது. புதிய ரீடிங் உங்கள் சாட்டில் வரும்.',
  'Newest reading possible at {clock}': '{clock} இல் மிகப் புதிய ரீடிங் கிடைக்கக்கூடும்',
  'Tanker {v} has come. Write the density below in your register.':
    'டேங்கர் {v} வந்துவிட்டது. கீழே உள்ள அடர்த்தியை உங்கள் ரெஜிஸ்டரில் எழுதுங்கள்.',
  'A tanker has come. Write the density below in your register.':
    'ஒரு டேங்கர் வந்துவிட்டது. கீழே உள்ள அடர்த்தியை உங்கள் ரெஜிஸ்டரில் எழுதுங்கள்.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'இந்த இன்வாய்ஸில் அடர்த்தியைப் படிக்க முடியவில்லை. தயவுசெய்து IndianOil இன்வாய்ஸைப் பாருங்கள்.',
  'Tanker number is not on the invoice': 'இன்வாய்ஸில் டேங்கர் எண் இல்லை',
  'Write this in your register': 'இதை உங்கள் ரெஜிஸ்டரில் எழுதுங்கள்',
  Density: 'அடர்த்தி',
  'Copy all': 'எல்லாவற்றையும் நகலெடுங்கள்',
  'Copy density': 'அடர்த்தியை நகலெடுங்கள்',
  'Could not copy. Press and hold the number to copy it.':
    'நகலெடுக்க முடியவில்லை. எண்ணை அழுத்திப் பிடித்து நகலெடுங்கள்.',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil இன்வாய்ஸிலிருந்து எடுக்கப்பட்டது. இங்கே நாங்கள் எதையும் சரிபார்ப்பதில்லை.',
  '{n} more lines on the invoice': 'இன்வாய்ஸில் மேலும் {n} வரிகள் உள்ளன',
  '1 more line on the invoice': 'இன்வாய்ஸில் மேலும் 1 வரி உள்ளது',
  'From the IndianOil invoice.': 'IndianOil இன்வாய்ஸிலிருந்து எடுக்கப்பட்டது.',
  'Tanker number not recorded': 'டேங்கர் எண் பதிவு செய்யப்படவில்லை',
  "We marked this tanker as received on IndianOil's portal for you.":
    'இந்த டேங்கரை IndianOil போர்ட்டலில் உங்களுக்காகப் பெறப்பட்டதாகக் குறித்தோம்.',
  'The portal shows {n} short.': 'போர்ட்டல் {n} பற்றாக்குறை எனக் காட்டுகிறது.',
  'The portal shows this tanker came short.':
    'இந்த டேங்கர் குறைவாக வந்ததாகப் போர்ட்டல் காட்டுகிறது.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'இந்த டேங்கரைப் பெறப்பட்டதாகக் குறித்துள்ளோம். போர்ட்டலின் பற்றாக்குறை எண்ணை எங்களால் படிக்க முடியவில்லை, எனவே தயவுசெய்து போர்ட்டலைச் சரிபாருங்கள்.',
  Entered: 'பதிவு செய்யப்பட்டது',
  'Condition entered': 'நிபந்தனை பதிவு செய்யப்பட்டது',
  'Short {n}': 'குறைவு {n}',
  'See the portal': 'போர்ட்டலைப் பாருங்கள்',
  "We could not read the portal's shortage figure. Check the portal.":
    'போர்ட்டலின் பற்றாக்குறை எண்ணை எங்களால் படிக்க முடியவில்லை. போர்ட்டலைச் சரிபாருங்கள்.',
  'total short {total}, claim short {claim}': 'மொத்த குறைவு {total}, கிளைம் குறைவு {claim}',
  'Speak to your IndianOil sales officer': 'உங்கள் IndianOil சேல்ஸ் ஆபீசரிடம் பேசுங்கள்',
  "Received: the tanker is marked as received on IndianOil's portal":
    'பெறப்பட்டது: டேங்கர் IndianOil போர்ட்டலில் பெறப்பட்டதாகக் குறிக்கப்பட்டுள்ளது',
  'Short: the portal shows litres short': 'குறைவு: போர்ட்டல் லிட்டர் குறைவாகக் காட்டுகிறது',
  "MDG's team entered this for you.": 'இதை MDG டீம் உங்களுக்காகப் பதிவு செய்தது.',
  'Tanker came short by {n}': 'டேங்கர் {n} குறைவாக வந்தது',
  'Tanker came short': 'டேங்கர் குறைவாக வந்தது',
  'Speak to your IndianOil sales officer.': 'உங்கள் IndianOil சேல்ஸ் ஆபீசரிடம் பேசுங்கள்.',
  'Tanker receipt: check the shortage on the portal':
    'டேங்கர் ரசீது: போர்ட்டலில் பற்றாக்குறையைச் சரிபாருங்கள்',
  'We could not read the shortage figure. We are looking too.':
    'பற்றாக்குறை எண்ணை எங்களால் படிக்க முடியவில்லை. நாங்களும் பார்த்துக் கொண்டிருக்கிறோம்.',
  'Tanker {v}: received, no shortage': 'டேங்கர் {v}: பெறப்பட்டது, பற்றாக்குறை இல்லை',
  'Tanker {v}: {n} short': 'டேங்கர் {v}: {n} குறைவு',
  'Tanker {v}: check the portal for shortage':
    'டேங்கர் {v}: பற்றாக்குறைக்காகப் போர்ட்டலைச் சரிபாருங்கள்',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'டேங்கர் ரசீது (IndianOil போர்ட்டலில் ஒப்புகை செய்யப்பட்டது)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG டீமின் ஊழியர்கள் இதை டீலரின் வார்த்தையின்படி பதிவு செய்தனர். MDG வாகனத்தை ஆய்வு செய்யவில்லை, எந்தக் கோரிக்கையையும் தாக்கல் செய்யவில்லை.',
  Open: 'திறக்கவும்',
  'All {n} water checks are done.': 'அனைத்து {n} தண்ணீர் சரிபார்ப்புகளும் முடிந்தன.',
  'Water was checked in {done} of {total} windows.':
    '{total} நேர இடைவெளிகளில் {done} இல் தண்ணீர் சரிபார்க்கப்பட்டது.',
  'So far {done} of {total}. The day is not over.':
    'இதுவரை {total} இல் {done}. நாள் இன்னும் முடியவில்லை.',
  'The list of checks for this day is empty.':
    'இந்த நாளுக்கான சரிபார்ப்புப் பட்டியல் காலியாக உள்ளது.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 நேர இடைவெளி பதிவு செய்யப்படுவதற்கு முன்பே முடிந்துவிட்டது. ஒரு நேர இடைவெளியை அதற்குரிய நேரத்தில் மட்டுமே பதிவு செய்ய முடியும், எனவே இப்போது செய்ய முடியாது. நீங்கள் எதுவும் செய்ய வேண்டியதில்லை. ஏன் என்று நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} நேர இடைவெளிகள் பதிவு செய்யப்படுவதற்கு முன்பே முடிந்துவிட்டன. ஒரு நேர இடைவெளியை அதற்குரிய நேரத்தில் மட்டுமே பதிவு செய்ய முடியும், எனவே இப்போது செய்ய முடியாது. நீங்கள் எதுவும் செய்ய வேண்டியதில்லை. ஏன் என்று நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  'This is not final. It can change until the day ends.':
    'இது இறுதியானது அல்ல. நாள் முடியும் வரை மாறலாம்.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} உங்கள் சொந்த ஊழியர்களால் பதிவு செய்யப்பட்டன, மீதியை எங்கள் சேவை பதிவு செய்தது.',
  'Last checked {when}': 'கடைசியாகச் சரிபார்த்தது {when}',
  'Pump hours {from} to {to}': 'பங்க் நேரம் {from} முதல் {to} வரை',
  'Pump hours are not on the portal': 'பங்க் நேரம் போர்ட்டலில் இல்லை',
  'Time windows of the day': 'நாளின் நேர இடைவெளிகள்',
  'so far': 'இதுவரை',
  'done, {n} missed': 'முடிந்தது, {n} தவறவிடப்பட்டன',
  '1 water check was missed': '1 தண்ணீர் சரிபார்ப்பு தவறவிடப்பட்டது',
  '{n} water checks were missed': '{n} தண்ணீர் சரிபார்ப்புகள் தவறவிடப்பட்டன',
  'It cannot be recorded now. You do not need to do anything.':
    'இப்போது பதிவு செய்ய முடியாது. நீங்கள் எதுவும் செய்ய வேண்டியதில்லை.',
  'Check windows': 'சரிபார்ப்பு இடைவெளிகள்',
  '1 missed': '1 தவறவிடப்பட்டது',
  '{n} missed': '{n} தவறவிடப்பட்டன',
  'Daily sales (DSR)': 'தினசரி விற்பனை (DSR)',
  'See sales report': 'விற்பனை ரிப்போர்ட்டைப் பாருங்கள்',
  'Stock variation': 'ஸ்டாக் வேறுபாடு',
  'See stock variation': 'ஸ்டாக் வேறுபாட்டைப் பாருங்கள்',
  'Tank stock': 'டேங்க் ஸ்டாக்',
  'See tank stock': 'டேங்க் ஸ்டாக்கைப் பாருங்கள்',
  'Next tanker plan': 'அடுத்த டேங்கர் திட்டம்',
  'See next tanker plan': 'அடுத்த டேங்கர் திட்டத்தைப் பாருங்கள்',
  'Tanker density': 'டேங்கர் அடர்த்தி',
  'See tanker density': 'டேங்கர் அடர்த்தியைப் பாருங்கள்',
  'Tanker receipt': 'டேங்கர் ரசீது',
  'See tanker receipt': 'டேங்கர் ரசீதைப் பாருங்கள்',
  'Fuel order': 'எரிபொருள் ஆர்டர்',
  'See fuel order': 'எரிபொருள் ஆர்டரைப் பாருங்கள்',
  'Credit & DOD': 'கிரெடிட் & DOD',
  'See Credit & DOD': 'கிரெடிட் & DOD பாருங்கள்',
  'Other ledger entries': 'மற்ற பேரேட்டு பதிவுகள்',
  'See other ledger entries': 'மற்ற பேரேட்டு பதிவுகளைப் பாருங்கள்',
  'Calibration subsidy': 'கேலிப்ரேஷன் மானியம்',
  'See calibration subsidy': 'கேலிப்ரேஷன் மானியத்தைப் பாருங்கள்',
  'Water checks': 'தண்ணீர் சரிபார்ப்புகள்',
  'See water checks': 'தண்ணீர் சரிபார்ப்புகளைப் பாருங்கள்',
  'Supply status': 'சப்ளை நிலை',
  'See supply status': 'சப்ளை நிலையைப் பாருங்கள்',
  'See DU OTP': 'DU OTP பாருங்கள்',
  'Declaration filed': 'டிக்ளரேஷன் தாக்கல் செய்யப்பட்டது',
  'See declaration filed': 'தாக்கல் செய்யப்பட்ட டிக்ளரேஷனைப் பாருங்கள்',
  'Mock drill': 'மாக் டிரில்',
  'See mock drill': 'மாக் டிரில்லைப் பாருங்கள்',
  'Electrical audit': 'மின்சார ஆடிட்',
  'See electrical audit': 'மின்சார ஆடிட்டைப் பாருங்கள்',
  'Papers running out': 'தீரப்போகும் ஆவணங்கள்',
  'See papers running out': 'தீரப்போகும் ஆவணங்களைப் பாருங்கள்',
  'News from MDG': 'MDG இலிருந்து செய்திகள்',
  'Open news from MDG': 'MDG இடமிருந்து நியூஸைத் திறங்கள்',
  'Sales & stock': 'விற்பனை & ஸ்டாக்',
  Tanker: 'டேங்கர்',
  Money: 'பணம்',
  'Water & supply': 'தண்ணீர் & சப்ளை',
  'Papers & filings': 'ஆவணங்கள் & தாக்கல்கள்',
  All: 'அனைத்தும்',
  Problem: 'பிரச்சனை',
  'We are on it': 'நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்',
  'All fine': 'எல்லாம் சரி',
  Info: 'தகவல்',
  Order: 'ஆர்டர்',
  'DU OTP acknowledgement pending': 'DU OTP ஒப்புகை நிலுவையில் உள்ளது',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP ஒப்புகை நிலுவையில் இருப்பதால் IndianOil உங்கள் சப்ளையை நிறுத்திவிட்டது. அது சமர்ப்பிக்கப்படும் வரை இந்தத் தடை நீடிக்கும்.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil போர்ட்டலில் DU OTP ஒப்புகை நிலுவையில் உள்ளது. நீண்ட நாள் விட்டுவிட்டால், IndianOil உங்கள் சப்ளையை நிறுத்தக்கூடும்.',
  PENDING: 'நிலுவையில்',
  '1 acknowledgement': '1 ஒப்புகை',
  '{n} acknowledgements': '{n} ஒப்புகைகள்',
  Nozzle: 'நோசில்',
  'OTP date': 'OTP தேதி',
  'and {n} more — see the app': 'மற்றும் மேலும் {n} — ஆப்பில் பாருங்கள்',
  'What is pending': 'நிலுவையில் உள்ளது என்ன',
  'What MDG needs from you': 'உங்களிடமிருந்து MDG க்குத் தேவையானது',
  'Why the DU was opened': 'DU ஏன் திறக்கப்பட்டது',
  'DU service report': 'DU சர்வீஸ் ரிப்போர்ட்',
  'Any other paper (if any)': 'வேறு ஏதேனும் ஆவணம் (இருந்தால்)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF அல்லது போட்டோ போதும். கேலிப்ரேஷன் தேதியை MDG நிரப்பும்.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'கீழே உள்ள “எனக்காகச் செய்யுங்கள்” என்பதை அழுத்துங்கள் — MDG டீம் உங்களுக்காக IndianOil போர்ட்டலில் சமர்ப்பிக்கும்.',
  'Read from the IndianOil portal': 'IndianOil போர்ட்டலில் இருந்து எடுக்கப்பட்டது',
  'Diesel (HSD)': 'டீசல் (HSD)',
  'Petrol (MS)': 'பெட்ரோல் (MS)',
  'Next tanker': 'அடுத்த டேங்கர்',
  'Stock at 6 AM, {d}': 'காலை 6 மணிக்கு ஸ்டாக், {d}',
  'Tanker {n}': 'டேங்கர் {n}',
  'At the low-stock line': 'குறைந்த ஸ்டாக் எல்லையில்',
  'Runs out': 'தீர்ந்துவிடும்',
  days: 'நாட்கள்',
  'Loads at depot': 'டிப்போவில் ஏற்றுதல்',
  Unloads: 'இறக்குதல்',
  about: 'சுமார்',
  'Order on {d}': '{d} அன்று ஆர்டர்',
  'Unload on {d}': '{d} அன்று இறக்குதல்',
  'Orders for the next {n} days': 'அடுத்த {n} நாட்களுக்கான ஆர்டர்கள்',
  '{n} tanker{n2}': '{n} டேங்கர்{n2}',
  'On the way: about {l} {n2}, billed {d}':
    'வழியில் உள்ளது: சுமார் {l} {n2}, {d} பில் செய்யப்பட்டது',
  'On the way: {l} {n2}, invoiced {d}': 'வழியில் உள்ளது: {l} {n2}, இன்வாய்ஸ் செய்யப்பட்ட தேதி {d}',
  'Deposit {r} before ordering': 'ஆர்டர் செய்வதற்கு முன் {r} டெபாசிட் செய்யுங்கள்',
  'Credit covers this tanker ({r} available)': 'கிரெடிட் இந்த டேங்கரை ஈடுசெய்கிறது ({r} உள்ளது)',
  'Daily sale = average of recent normal days.':
    'தினசரி விற்பனை = சமீபத்திய சாதாரண நாட்களின் சராசரி.',
  'Can your outlet lift fuel': 'உங்கள் பெட்ரோல் பங்க் எரிபொருள் எடுக்க முடியுமா',
  '1 item': '1 உருப்படி',
  '{n} items': '{n} உருப்படிகள்',
  'Fuel lifting is stopped': 'எரிபொருள் எடுப்பது நிறுத்தப்பட்டுள்ளது',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'உங்கள் பெட்ரோல் பங்க்கால் இப்போது Indian Oil இடமிருந்து எரிபொருள் எடுக்க முடியாது. கீழே உள்ள வேலை முடியும் வரை இந்தத் தடை நீடிக்கும்.',
  '{n1} pending': '{n1} நிலுவையில்',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'இவற்றில் ஏதேனும் ஒன்று உங்கள் பெட்ரோல் பங்க் எரிபொருள் வாங்குவதை நிறுத்தக்கூடும். இன்று சப்ளை நடந்துகொண்டிருக்கிறது, அது நடக்கும்போதே இவற்றைச் சரிசெய்யுங்கள்.',
  'Nothing pending': 'எதுவும் நிலுவையில் இல்லை',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'தற்போது உங்கள் சப்ளையைத் தடுக்கும் எதுவும் இல்லை, உங்கள் பெட்ரோல் பங்க் எரிபொருள் எடுக்க முடியும்.',
  'Status unclear': 'நிலை தெளிவாக இல்லை',
  Unknown: 'தெரியாது',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'இந்த நிபந்தனைகளில் ஏதேனும் ஒன்று நிறைவேறாமல் இருந்தாலே, உங்கள் பெட்ரோல் பங்க் எரிபொருள் வாங்குவதை Indian Oil நிறுத்த போதுமானது.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} நிபந்தனை(கள்) போர்ட்டலில் இருந்து படிக்க முடியவில்லை, தயவுசெய்து அவற்றை நேரடியாகச் சரிபாருங்கள்.',
  'Already clear': 'ஏற்கனவே தெளிவு',
  'Read from the Indian Oil portal': 'Indian Oil போர்ட்டலில் இருந்து படிக்கப்பட்டது',
  'Supply status not stated on the portal': 'சப்ளை நிலை போர்ட்டலில் குறிப்பிடப்படவில்லை',
  'IRAS reading': 'IRAS அளவீடு',
  Outlet: 'பெட்ரோல் பங்க்',
  'Tank {n}': 'டேங்க் {n}',
  '{f} total ({n} tanks)': 'மொத்தம் {f} ({n} டேங்குகள்)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} டேங்க்{n2} அளவீடு தரவில்லை, {n3} கணக்கில் எடுக்கப்படவில்லை',
  'Read at {t}': '{t} மணிக்குப் படிக்கப்பட்டது',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'தயவுசெய்து கவனியுங்கள்: IRAS இன் கடைசி ரீடிங் {w} இல் எடுக்கப்பட்டது. அதன் பிறகு பெட்ரோல் பங்கின் ஆட்டோமேஷனில் இருந்து அதைவிடப் புதிய ரீடிங் வரவில்லை, எனவே இப்போதைய ஸ்டாக் வேறுபடலாம்.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'ஸ்டாக் = டேங்கில் உள்ள எரிபொருள், அடியில் உள்ள தண்ணீர் இல்லாமல். IRAS ஒவ்வொரு 30 நிமிடத்துக்கும் டேங்குகளைப் படிக்கிறது.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS போர்ட்டலில் இருந்து · உங்கள் கோரிக்கையின் பேரில் MDG எடுத்தது',
  'Tanker receipt acknowledged': 'டேங்கர் ரசீது ஒப்புக்கொள்ளப்பட்டது',
  'On the IndianOil portal, on your behalf': 'IndianOil போர்ட்டலில், உங்கள் சார்பாக',
  'Vehicle condition entered': 'வாகன நிலை பதிவு செய்யப்பட்டது',
  Acknowledged: 'ஒப்புக்கொள்ளப்பட்டது',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'கவனிக்கவும்: போர்ட்டலில் பற்றாக்குறை காட்டுகிறது. அதைப் பற்றி உங்கள் IndianOil விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG இன் டீம் இந்த ஒப்புதலை உங்கள் சார்பாக பதிவு செய்தது.',
  'As confirmed by the IndianOil portal': 'IndianOil போர்ட்டல் உறுதிப்படுத்தியபடி',
  'See the shortage details on the portal': 'போர்ட்டலில் உள்ள பற்றாக்குறை விவரங்களைப் பாருங்கள்',
  'Short: {l} L': 'குறைவு: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: மொத்த குறைவு {t} L · கோரிக்கை குறைவு {c} L',
  'Write this density in your register.': 'இந்த அடர்த்தியை உங்கள் ரெஜிஸ்டரில் எழுதுங்கள்.',
  'From the IndianOil invoice': 'IndianOil இன்வாய்ஸிலிருந்து',
  'Daily check for water in the tanks': 'டேங்குகளில் தண்ணீர் உள்ளதா என தினசரி சோதனை',
  '{r} of {t} windows recorded': '{t} நேர இடைவெளிகளில் {r} பதிவு செய்யப்பட்டன',
  'FOR THE DAY': 'இன்றைய நாளுக்கு',
  'Nothing missed so far': 'இதுவரை எதுவும் தவறவில்லை',
  'Nothing missed': 'எதுவும் தவறவில்லை',
  'Not stated': 'குறிப்பிடப்படவில்லை',
  'Round the clock': 'இரவும் பகலும்',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} பதிவு செய்யப்படாமலேயே முடிந்துவிட்டன: {labels}. நேரம் அந்த நேர வரம்புக்குள் இருக்கும்போது மட்டுமே நிரப்ப முடியும், அதனால் இவற்றை மீட்க முடியாது.',
  'Every window that has closed was recorded.':
    'முடிந்த ஒவ்வொரு நேர இடைவெளியும் பதிவு செய்யப்பட்டது.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'இந்த நாள் இன்னும் நடந்துகொண்டிருக்கிறது — {enWindows} இன்னும் முடியவில்லை, எனவே மேலே உள்ள எண்ணிக்கை இறுதியானது அல்ல.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'கடைசி முயற்சி முடிவடையவில்லை ({reason}), எனவே கீழே உள்ள அட்டவணை கடைசியாக வெற்றிகரமாகப் படித்த நிலையில் உள்ளது.',
  STATUS: 'நிலை',
  Recorded: 'பதிவு செய்யப்பட்டது',
  'Still open': 'இன்னும் திறந்திருக்கிறது',
  'None found': 'எதுவும் கிடைக்கவில்லை',
  Water: 'தண்ணீர்',
  Stock: 'ஸ்டாக்',
  'What to do': 'என்ன செய்ய வேண்டும்',
  'Supply is stopped': 'சப்ளை நிறுத்தப்பட்டுள்ளது',
  'On the portal': 'போர்ட்டலில்',
  'Calibration certificate': 'அளவுதிருத்த சான்றிதழ்',
  'A short remark': 'ஒரு சிறிய குறிப்பு',
  'Tanker number': 'டேங்கர் எண்',
  Fuel: 'எரிபொருள்',
  'Days left': 'மீதமுள்ள நாட்கள்',
  'No order': 'ஆர்டர் இல்லை',
  'Depot closed': 'டிப்போ மூடப்பட்டுள்ளது',
  Empty: 'காலி',
  'All clear': 'எல்லாம் சரியாக உள்ளது',
  'No reading': 'ரீடிங் இல்லை',
  Quantity: 'அளவு',
  'Invoice number': 'இன்வாய்ஸ் எண்',
  'No shortage': 'பற்றாக்குறை இல்லை',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG வாகனத்தை ஆய்வு செய்யவில்லை, எந்த கிளெய்மும் தாக்கல் செய்யவில்லை.',
  'For any change, speak to your IndianOil sales officer.':
    'எந்த மாற்றத்துக்கும் உங்கள் IndianOil சேல்ஸ் அதிகாரியிடம் பேசுங்கள்.',
  Missed: 'தவறவிடப்பட்டது',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} அன்று, {expected} சரிபார்ப்புகளில் {recorded} பதிவு செய்யப்பட்டுள்ளன.',
  '{name} has {points} points for {month}.':
    '{month} மாதத்துக்கு {name} இடம் {points} புள்ளிகள் உள்ளன.',
  'We need this from you: {w}.': 'இது எங்களுக்கு உங்களிடமிருந்து தேவை: {w}.',
  'Reminder — we are still waiting for: {w}.':
    'நினைவூட்டல் — நாங்கள் இன்னும் காத்திருக்கிறோம்: {w}.',
  'Please send this again: {w}.': 'தயவுசெய்து இதை மீண்டும் அனுப்புங்கள்: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. தயவுசெய்து புதியதை அனுப்புங்கள்.',
  'We have received {what}, thank you.': '{what} எங்களுக்குக் கிடைத்தது, நன்றி.',
  'Please send {what} again. {reason}': 'தயவுசெய்து {what} மீண்டும் அனுப்புங்கள். {reason}',
  'We already have {en}’s page.': '{en} இன் பக்கம் எங்களிடம் ஏற்கெனவே உள்ளது.',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'கிரெடிட் மற்றும் DOD{n1}, {asOfDate} நிலவரப்படி நிலை.',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'கிரெடிட் மற்றும் DOD{n1}, {asOfDate} அன்று IndianOil போர்ட்டலில் உள்ளபடி.',
  'Credit and DOD update{n1}.': 'கிரெடிட் மற்றும் DOD புதுப்பிப்பு{n1}.',
  ', locked': ', பூட்டப்பட்டுள்ளது',
  locked: 'பூட்டப்பட்டுள்ளது',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'உங்கள் {cur} வரம்பில், {av} பயன்படுத்தப்பட்டுள்ளது, {free} கிடைக்கிறது{form}.',
  'This is the position on that past date, not today.':
    'இது அந்தக் கடந்த தேதியின் நிலவரம், இன்றைய நிலவரம் அல்ல.',
  'The deposit date has passed: {amt} was due on {since}.':
    'டெபாசிட் தேதி கடந்துவிட்டது: {amt} {since} அன்று செலுத்த வேண்டியிருந்தது.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'நீங்கள் ஏற்கனவே டெபாசிட் செய்திருந்தால், போர்ட்டலில் அது தெரிய ஒரு நாள் அல்லது இரண்டு நாட்கள் ஆகலாம்.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} தாமதமாகிவிட்டது. கடைசி தேதி {since} ({days} முன்பு).',
  'Please deposit immediately.': 'தயவுசெய்து உடனடியாக டெபாசிட் செய்யுங்கள்.',
  'This covers {n} missed deadlines.': 'இது தவறவிட்ட {n} காலக்கெடுக்களை உள்ளடக்கியது.',
  'by approx. {d}': 'தோராயமாக {d} க்குள்',
  'by {d}': '{d} க்குள்',
  '{amt} is due, {by}.': '{amt} செலுத்த வேண்டியுள்ளது, {by}.',
  'No dues.': 'பாக்கி இல்லை.',
  'Your credit is locked, the review date {on} has passed.':
    'உங்கள் கிரெடிட் பூட்டப்பட்டுள்ளது, மறுஆய்வு தேதி {on} கடந்துவிட்டது.',
  'Purchases must now be paid for upfront (cash & carry).':
    'இனி வாங்குவதற்கு முன்கூட்டியே பணம் செலுத்த வேண்டும் (கேஷ் & கேரி).',
  'Contact your sales officer to get the account reopened.':
    'கணக்கை மீண்டும் திறக்க உங்கள் சேல்ஸ் அதிகாரியைத் தொடர்பு கொள்ளுங்கள்.',
  ' (position on {en})': ' ({en} அன்றைய நிலை)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} {en} தேதிக்குள் செலுத்த வேண்டியிருந்தது. ஏற்கனவே செலுத்திவிட்டீர்களா? போர்ட்டலில் தெரிய 1–2 நாட்கள் ஆகலாம்.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil போர்ட்டலில் {amt} தாமதமாக உள்ளது என்று காட்டுகிறது, கடைசி தேதி {en}. தயவுசெய்து இப்போதே டெபாசிட் செய்யுங்கள்.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'உங்கள் கிரெடிட் பூட்டப்பட்டுள்ளது, மறுஆய்வு தேதி {en} கடந்துவிட்டது. தயவுசெய்து உங்கள் விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil போர்ட்டலில் {amt} சுமார் {en} க்குள் செலுத்த வேண்டியுள்ளது என்று காட்டுகிறது. தயவுசெய்து அதற்குள் டெபாசிட் செய்யுங்கள்.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil போர்ட்டலில் {amt} {en} க்குள் செலுத்த வேண்டியுள்ளது என்று காட்டுகிறது. தயவுசெய்து அதற்குள் டெபாசிட் செய்யுங்கள்.',
  'We need a document. Please send: {en}.':
    'எங்களுக்கு ஒரு ஆவணம் தேவை. தயவுசெய்து அனுப்புங்கள்: {en}.',
  'Still waiting for: {en}.': 'இன்னும் காத்திருக்கிறோம்: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} ஐ எங்கள் டீம் சரிபார்த்துவிட்டது. நன்றி.',
  'We have received: {en}.': 'எங்களுக்குக் கிடைத்தது: {en}.',
  'Please send {en} again.': 'தயவுசெய்து {en} ஐ மீண்டும் அனுப்புங்கள்.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. தயவுசெய்து புதியதை அனுப்புங்கள்.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'ஸ்டாக் மற்றும் விற்பனை வேறுபாடு அனுமதிக்கப்பட்ட வரம்புக்குள் உள்ளது. இன்னும் சிறந்த முடிவுக்கு, வேறுபாட்டை எதிர்மறைப் பக்கத்தில் வைத்திருக்க முயலுங்கள்.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'ஸ்டாக்-விற்பனை வேறுபாடு அனுமதிக்கப்பட்ட வரம்புக்குக் கீழே உள்ளது. ஸ்டாக்கைச் சரிசெய்ய, டிஸ்பென்சிங் யூனிட்டிலிருந்து எரிபொருளை மீண்டும் நிலத்தடி டேங்கிற்குள் எடுத்து விடுங்கள்.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'ஸ்டாக்-விற்பனை வேறுபாடு அனுமதிக்கப்பட்ட வரம்புக்கு மேலே உள்ளது. ஸ்டாக்கைச் சரிசெய்ய, D.S.R. புத்தகத்தில் டெஸ்டிங்கைப் பதிவு செய்யுங்கள், அல்லது அடுத்த டேங்கர் டிகான்டேஷனுக்கு முன் கூடுதல் எரிபொருளைத் தனி டிரம்மில் எடுங்கள்.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'எங்கள் DSR {en} அன்று தொடங்குகிறது, அதனால் 1ஆம் தேதி முதல் {en2} வரையிலான விற்பனை மாதத்தின் மொத்தத்தில் இல்லை. உங்கள் ரெஜிஸ்டரில் இருந்து {en3} வரையிலான இந்த மாத மொத்த விற்பனையை (லிட்டரில்) நிரப்புங்கள், அப்போது ரிப்போர்ட் முழு மாதத்தையும் காட்டும்.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L என்பது {en} வரையிலான உங்கள் தினசரி விற்பனைக்கு மிக அதிகமாகத் தெரிகிறது. தயவுசெய்து உங்கள் ரெஜிஸ்டரை ஒருமுறை சரிபார்த்துக் கொள்ளுங்கள்.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L என்பது {en} வரையிலான உங்கள் தினசரி விற்பனைக்கு மிகக் குறைவாகத் தெரிகிறது. தயவுசெய்து உங்கள் ரெஜிஸ்டரை ஒருமுறை சரிபார்த்துக் கொள்ளுங்கள்.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    '{en} க்கான DSR ஐ நாங்கள் திருத்தினோம். தயவுசெய்து முந்தைய நகலை அல்ல, இதையே பயன்படுத்துங்கள்.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} க்கான DSR தயாராக உள்ளது. ஸ்டாக் வேறுபாடு வரம்புக்குள் உள்ளது.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} க்கான DSR தயாராக உள்ளது. ஸ்டாக் வேறுபாடு வரம்பைத் தாண்டியுள்ளது, தயவுசெய்து கவனித்துப் பாருங்கள்.',
  'Here are the daily sales for {en}.': '{en} க்கான தினசரி விற்பனை இதோ.',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ஒப்புகை நிலுவையில் உள்ளது, IndianOil உங்கள் சப்ளையை நிறுத்திவிட்டது. கீழே உள்ள “எனக்காகச் செய்யுங்கள்” என்பதை அழுத்துங்கள், மீதியை நாங்கள் பார்த்துக் கொள்கிறோம்.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ஒப்புகை நிலுவையில் உள்ளது. கீழே உள்ள “எனக்காகச் செய்யுங்கள்” என்பதை அழுத்துங்கள், மீதியை நாங்கள் பார்த்துக் கொள்கிறோம்.',
  'A DU OTP acknowledgement is pending': 'DU OTP ஒப்புகை நிலுவையில் உள்ளது',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP ஒப்புகை நிலுவையில் உள்ளது, சப்ளை நிறுத்தப்பட்டுள்ளது. அதை உங்களுக்காக நாங்கள் சமர்ப்பிக்க முடியும்.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil போர்ட்டலில் DU OTP ஒப்புகை நிலுவையில் உள்ளது. அதை உங்களுக்காக நாங்கள் சமர்ப்பிக்க முடியும்.',
  'We submitted the DU OTP acknowledgement': 'DU OTP ஒப்புகையை நாங்கள் சமர்ப்பித்தோம்',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'உங்கள் DU OTP ஒப்புகையை IndianOil க்கு நாங்கள் சமர்ப்பித்தோம்',
  'The photo is not clear': 'போட்டோ தெளிவாக இல்லை',
  'It is the wrong page': 'இது தவறான பக்கம்',
  "The numbers don't match": 'புள்ளிவிவரங்கள் பொருந்தவில்லை',
  'It is not updated for today': 'இது இன்றைக்கு புதுப்பிக்கப்படவில்லை',
  'Kavach: please send again': 'Kavach: தயவுசெய்து மீண்டும் அனுப்புங்கள்',
  '{n} {n2} left today{lateEn}': 'இன்று {n} {n2} மீதமுள்ளது{lateEn}',
  'Kavach: a note from MDG': 'Kavach: MDG இடமிருந்து ஒரு குறிப்பு',
  '{orderEn} — {en} {n3} running out': '{orderEn} — {en} {n3} தீர்ந்து வருகிறது',
  '{orderEn} — the depot is closed on {listOf}':
    '{orderEn} — {listOf} அன்று டிப்போ மூடப்பட்டுள்ளது',
  'No order needed today — next order on {shortDate}':
    'இன்று ஆர்டர் தேவையில்லை — அடுத்த ஆர்டர் {shortDate} அன்று',
  'No order needed in the next {horizonDays} days':
    'அடுத்த {horizonDays} நாட்களில் ஆர்டர் தேவையில்லை',
  'Your tanker plan is ready. {headlineSentences}':
    'உங்கள் டேங்கர் திட்டம் தயாராக உள்ளது. {headlineSentences}',
  'We have sent your bill again. Please check {places}.':
    'உங்கள் பில்லை மீண்டும் அனுப்பியுள்ளோம். தயவுசெய்து {places} ஐச் சரிபாருங்கள்.',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'உங்கள் Dealer Kavach பில் {en} அன்று செலுத்த வேண்டியிருந்தது.{en2}',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'உங்கள் பெட்ரோல் பங்க்கால் இப்போது எரிபொருள் எடுக்க முடியாது. சப்ளை ரிப்போர்ட்டில் வேலை இன்னும் நிலுவையில் உள்ளது என்று காட்டுகிறது. எரிபொருள் மீண்டும் எடுக்க முடியும்படி அதை முடித்துவிடுங்கள்.',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'உங்கள் சப்ளை {n2} இல் உள்ள {n1} இன்னும் தெளிவாகவில்லை, அவற்றில் ஏதேனும் ஒன்று உங்கள் எரிபொருளை நிறுத்தக்கூடும். தயவுசெய்து சப்ளை ரிப்போர்ட்டைப் பாருங்கள்.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'உங்கள் சப்ளை ரிப்போர்ட் தயாராக உள்ளது. இப்போது உங்கள் சப்ளையைத் தடுக்கும் எதுவும் இல்லை.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'போர்ட்டலில் இருந்து எங்களுக்குத் தெளிவான பதில் கிடைக்கவில்லை. தயவுசெய்து சப்ளை ரிப்போர்ட்டைப் பாருங்கள், நீங்களும் போர்ட்டலைச் சரிபார்த்துக் கொள்ளுங்கள்.',
  'Tanker paper expired': 'டேங்கர் ஆவணம் காலாவதியாகிவிட்டது',
  'Tanker papers running out': 'டேங்கர் ஆவணங்கள் தீர்ந்துகொண்டிருக்கின்றன',
  '…and {hidden} more.': '…இன்னும் {hidden} உள்ளன.',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'தயவுசெய்து விரைவில் புதுப்பித்துக் கொள்ளுங்கள். புதிய தேதி IndianOil Partners இல் வந்ததும், மறுநாள் எங்களுக்குத் தெரியும்.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'தயவுசெய்து சரியான நேரத்தில் புதுப்பித்துக் கொள்ளுங்கள். புதிய தேதி IndianOil Partners இல் வந்ததும், மறுநாள் எங்களுக்குத் தெரியும்.',
  'Your {names} login is not working': 'உங்கள் {names} லாகின் வேலை செய்யவில்லை',
  'Enter your {names} login': 'உங்கள் {names} லாகினை உள்ளிடுங்கள்',
  '• Invoice {named}: acknowledged': '• இன்வாய்ஸ் {named}: ஒப்புகை அளிக்கப்பட்டது',
  'We have the density for tanker {truck}.': 'டேங்கர் {truck} க்கான அடர்த்தி எங்களிடம் உள்ளது.',
  'We have the density for the new tanker.': 'புதிய டேங்கருக்கான அடர்த்தி எங்களிடம் உள்ளது.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டன, மீதம் தவறவிடப்பட்டன. எவை என்று பார்க்க தயவுசெய்து ரிப்போர்ட்டைத் திறங்கள்.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. இதுவரை {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டுள்ளன.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டன.',
  'simple English': 'எளிய ஆங்கிலம்',
  'We have our own tanker': 'எங்களிடம் சொந்த டேங்கர் உள்ளது',
  'Hired tanker': 'வாடகை டேங்கர்',
  'Our own tanker': 'எங்கள் சொந்த டேங்கர்',
  Yes: 'ஆம்',
  No: 'இல்லை',
  'Yes, one more': 'ஆம், இன்னொன்று',
  'No, that is enough': 'இல்லை, அது போதும்',
  'One more': 'இன்னொன்று',
  'Cancel one, place new': 'ஒன்றை ரத்து செய்து, புதியது போடுங்கள்',
  'That is enough': 'அது போதும்',
  'Sorry, I did not quite get that. Please pick one below:':
    'மன்னிக்கவும், எனக்குச் சரியாகப் புரியவில்லை. கீழே உள்ளவற்றில் ஒன்றைத் தேர்ந்தெடுங்கள்:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'இதை ஆர்டர் செய்ய, "ஆம்" என்று பதில் அனுப்புங்கள். அதன் பிறகு முழு ஆர்டரும் இன்னொரு முறை காட்டப்படும்.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'இதை ஆர்டர் செய்ய, "ஆம்" என்று பதில் அனுப்புங்கள் — எந்த நாள் என்பதையும் சொல்லுங்கள். அதன் பிறகு முழு ஆர்டரும் இன்னொரு முறை காட்டப்படும்.',
  'Order no.': 'ஆர்டர் எண்.',
  'Delivery date': 'டெலிவரி தேதி',
  'Cancel this order — please check:':
    'இந்த ஆர்டர் ரத்து செய்யப்பட உள்ளது — தயவுசெய்து சரிபார்க்கவும்:',
  'Last time the portal did not cancel it: "{earlier}"':
    'கடந்த முறை போர்ட்டல் அதை ரத்து செய்யவில்லை: "{earlier}"',
  'Once cancelled it cannot be undone.': 'ரத்து செய்த பிறகு அதைத் திரும்பப் பெற முடியாது.',
  'Reply "yes" to cancel it': 'ரத்து செய்ய "ஆம்" என்று பதில் அனுப்புங்கள்',
  '{length} orders went on the portal{n2}': '{length} ஆர்டர்கள் போர்ட்டலில் போடப்பட்டன{n2}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'லோடு திட்டத்திலிருந்து பரிந்துரை ({planDay}){n2}: {linesText}',
  'Orders already there are subtracted from this: {n1}':
    'ஏற்கனவே கொடுத்த ஆர்டர்களின் அளவு இதிலிருந்து கழிக்கப்பட்டுள்ளது: {n1}',
  'The portal said: "{how}"': 'போர்ட்டல் சொன்னது: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ கடந்த முறை பணம் போதவில்லை — பணம் இருந்தால் மட்டுமே இது நடக்கும்',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (உங்கள் வழக்கமான {klText} KL டேங்கரிலிருந்து)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'சிறிது நேரத்துக்கு முன் நீங்கள் {was} கேட்டீர்கள். அதுவும் இந்த ஆர்டரில் இருக்க வேண்டுமா? "ஆம்" என்று பதில் அனுப்புங்கள், அல்லது எதை விட வேண்டும் என்று சொல்லுங்கள்.',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'சரி — இப்போது உங்கள் ஆர்டரை IndianOil போர்ட்டலில் போடுகிறோம். போர்ட்டல் என்ன சொல்கிறது என்பதை இங்கே சொல்வோம். நிறுத்த, இப்போதே "நிறுத்து" என்று எழுதுங்கள்.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'முடிந்தது — ஆர்டர் நிறுத்தப்பட்டது. அது போர்ட்டலில் வைக்கப்படாது. மாற்றிய ஆர்டரை தயவுசெய்து இன்னொரு முறை முழுமையாகச் சொல்லுங்கள்.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'முடிந்தது — ஆர்டர் நிறுத்தப்பட்டது. அது போர்ட்டலில் வைக்கப்படாது.',
  'Done — the cancel is stopped. The order stays as it was.':
    'சரி — ரத்து செய்வது நிறுத்தப்பட்டது. ஆர்டர் முன்பு இருந்தபடியே இருக்கும்.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'ரத்து கோரிக்கை ஏற்கெனவே போர்ட்டலுக்குச் சென்றுவிட்டது, இப்போது அதை நிறுத்த முடியாது. போர்ட்டலின் பதில் இங்கே வரும்.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ஆர்டர் {sapOrderNo} ஏற்கெனவே போர்ட்டலுக்குச் சென்றுவிட்டது, அதை நிறுத்த முடியாது. ரத்து செய்ய, "cancel" என்று எழுதுங்கள்.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ஆர்டர் இப்போது போர்ட்டலில் வைக்கப்பட்டுக் கொண்டிருக்கிறது, அதை நிறுத்த முடியாது. அதன் பதில் வந்ததும், ரத்து செய்வதற்கான வசதி இங்கே தோன்றும்.',
  'Fine — the order was not placed.': 'சரி — ஆர்டர் போடப்படவில்லை.',
  'No order is being placed right now, so there is nothing to stop.':
    'இப்போது எந்த ஆர்டரும் போடப்படவில்லை, அதனால் நிறுத்த எதுவும் இல்லை.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'சரி — இப்போது IndianOil போர்ட்டலில் ஆர்டரை ரத்து செய்கிறோம். போர்ட்டல் என்ன சொல்கிறது என்பதை இங்கே சொல்வோம்.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'அதற்குப் பதிலாகப் புதிய ஆர்டருக்கு, எரிபொருள், KL மற்றும் எந்த நாள் என்பதை எழுதுங்கள் — ஆர்டர் {sapOrderNo} ரத்து செய்யப்பட்ட பிறகுதான் புதிய ஆர்டர் போடப்படும்.',
  '{klText} KL for which fuel — {n2}?': '{klText} KL எந்த எரிபொருளுக்கு — {n2}?',
  'Which fuel and how many KL — {n1}?': 'எந்த எரிபொருள், எத்தனை KL — {n1}?',
  'Which fuel — {n1}?': 'எந்த எரிபொருள் — {n1}?',
  'How many KL of {en}?': '{en} எத்தனை KL?',
  'How many KL?': 'எத்தனை KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'எந்த நாளில் டெலிவரி செய்ய வேண்டும்? தயவுசெய்து இவற்றில் ஒன்றைத் தேர்ந்தெடுங்கள்: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} க்கு இப்போது போர்ட்டலில் ஆர்டர் செய்ய முடியாது. ',
  'Do you have your own tanker, or does the load come on a hired one?':
    'உங்களிடம் சொந்த டேங்கர் உள்ளதா, அல்லது லோடு வாடகை டேங்கரில் வருமா?',
  'Should this load come on your own tanker or a hired one?':
    'இந்த லோடு உங்கள் சொந்த டேங்கரில் வர வேண்டுமா, அல்லது வாடகை டேங்கரிலா?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'உங்கள் முந்தைய ஆர்டர் போர்ட்டலுக்கு அனுப்பப்பட்டது, அதன் பதில் இன்னும் சரிபார்க்கப்பட்டு வருகிறது. அது தெளிவாகும் வரை புதிய ஆர்டரை எடுக்க முடியாது — அதே லோடு இரண்டு முறை போய்விடக்கூடும். அது முடிவானவுடன் இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ஆர்டரை ரத்து செய்ய, "ஆம்" என்று பதில் அனுப்புங்கள். இல்லையென்றால், "இல்லை" என்று பதில் அனுப்புங்கள்.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ஆர்டரைப் போட, "ஆம்" என்று பதில் அனுப்புங்கள். ஏதேனும் மாற்ற வேண்டுமானால், எதை என்று சொல்லுங்கள்.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'இதை இன்னொரு லோடாகப் போட, "ஆம், இன்னொன்று" என்று பதில் அனுப்புங்கள். இல்லையென்றால், "இல்லை" என்று பதில் அனுப்புங்கள்.',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}இது அதற்கு மேல் இன்னொரு லோடாக இருக்கும் — அதைப் போட, "ஆம், இன்னொன்று" என்று பதில் அனுப்புங்கள்.',
  '{desc} is still open.': '{desc} இன்னும் திறந்தே உள்ளது.',
  'Order {no} is already there.': 'ஆர்டர் {no} ஏற்கனவே உள்ளது.',
  'An order for this fuel is already there.': 'இந்த எரிபொருளுக்கு ஒரு ஆர்டர் ஏற்கனவே உள்ளது.',
  'These orders are still open:': 'இந்த ஆர்டர்கள் இன்னும் திறந்தே உள்ளன:',
  'Do you still want one more load?': 'உங்களுக்கு இப்போதும் இன்னும் ஒரு லோடு வேண்டுமா?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'புதிய லோடும் வேண்டுமா (இன்னொன்று), ஒன்றுக்குப் பதிலாக (பழையதை ரத்து செய்து புதியது போடுவது), அல்லது அது போதுமா?',
  'Which order should be cancelled? Reply with its number:':
    'எந்த ஆர்டரை ரத்து செய்ய வேண்டும்? அதன் எண்ணுடன் பதில் அனுப்புங்கள்:',
  'Number {n1}': 'எண் {n1}',
  'to do': 'செய்ய வேண்டியது',
  'outstanding and late': 'பாக்கி மற்றும் தாமதம்',
  'MDG asked for it again': 'MDG மீண்டும் கேட்டது',
  'MDG is checking it': 'MDG சரிபார்க்கிறது',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ஆர்டர்களை உரிமையாளர்களின் சாட்டிலிருந்து மட்டுமே போட முடியும். தயவுசெய்து ஒரு உரிமையாளரிடம் அங்கே எழுதச் சொல்லுங்கள்.',
  'The manager asked for an order: "{quote}"': 'மேனேஜர் ஒரு ஆர்டர் கேட்டார்: "{quote}"',
  and: 'மற்றும்',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'உங்கள் Kavach Shuruaat திட்டம் இன்னும் செயலில் இல்லை. பேமெண்ட் முடிந்தவுடன் அது தொடங்கும், அதுவரை இங்கே பதில்கள் இருக்காது. பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு அனுப்பப்பட்டன.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' அவற்றைக் கண்டுபிடிக்க முடியவில்லை என்றால், ஆப்பில் "பேமெண்ட் விவரங்களை மீண்டும் அனுப்புங்கள்" என்பதை அழுத்துங்கள்.',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'உங்கள் Kavach Shuruaat திட்டம் இப்போது செயலில் இல்லை. பேமெண்ட் விவரங்களை உங்கள் {where} க்கு அனுப்பியுள்ளோம். தயவுசெய்து பேமெண்ட்டை முடித்திடுங்கள்: அது முடிந்தவுடன், உங்கள் கேள்விகளுக்கான பதில்கள் இங்கே தொடங்கும்.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'உங்கள் Kavach Shuruaat திட்டம் இப்போது செயலில் இல்லை. மன்னிக்கவும், பேமெண்ட் விவரங்களை இப்போது எங்களால் அனுப்ப முடியவில்லை.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' சிறிது நேரம் கழித்து, பேமெண்ட் விவரங்களை மீண்டும் அனுப்பும் பட்டனை ஆப்பில் அழுத்துங்கள்.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' நீங்கள் மீண்டும் தொடங்க விரும்பும்போது, இங்கே ஏதேனும் எழுதுங்கள் அல்லது ஆப்பில் "பேமெண்ட் விவரங்களை மீண்டும் பெறுங்கள்" என்பதை அழுத்துங்கள், பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு மீண்டும் வரும்.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' மீண்டும் தொடங்க, ஆப்பில் "பேமெண்ட் விவரங்களை மீண்டும் பெறுங்கள்" என்பதை அழுத்துங்கள், பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு வரும்.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'உங்கள் Kavach Shuruaat திட்டம் முடிவடைந்துவிட்டது, அதனால் இப்போதைக்கு இங்கே பதில்கள் இல்லை.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' அதை மீண்டும் தொடங்க, ஆப்பில் "மீண்டும் தொடங்குங்கள்" என்பதை அழுத்துங்கள், பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு வரும்.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'உங்கள் Kavach Shuruaat திட்டம் இயங்கவில்லை, அதனால் இப்போதைக்கு இங்கே பதில்கள் இல்லை.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' அதைத் தொடங்க, ஆப்பில் "மீண்டும் தொடங்குங்கள்" என்பதை அழுத்துங்கள், பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு வரும்.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'இன்றைய {limit} கேள்விகளையும் நீங்கள் கேட்டுவிட்டீர்கள். நாளை முதல் மீண்டும் கேட்கலாம்.',
  "I can't read photos or files. Please type your question.":
    'என்னால் போட்டோக்களையோ கோப்புகளையோ படிக்க முடியாது. தயவுசெய்து உங்கள் கேள்வியை டைப் செய்யுங்கள்.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'வாய்ஸ் மெசேஜ் எனக்குப் புரியவில்லை. தயவுசெய்து கேள்வியை டைப் செய்யுங்கள் அல்லது மீண்டும் பதிவு செய்யுங்கள்.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'பெட்ரோல் பங்க் தொடங்குவது மற்றும் நடத்துவது பற்றிய கேள்விகளுக்கு நான் பதில் சொல்கிறேன். தயவுசெய்து உங்கள் கேள்வியைக் கேளுங்கள்.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'மன்னிக்கவும், இப்போது என்னால் பதிலைத் தயாரிக்க முடியவில்லை. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் கேளுங்கள்.',
  '1 day ago': '1 நாள் முன்பு',
  '{d} days ago': '{d} நாட்கள் முன்பு',
  '{p}% used': '{p}% பயன்படுத்தப்பட்டது',
  '{p}% left': '{p}% மீதம்',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{amount} {when} அன்று autopay மூலம் எடுக்கப்படும். நீங்கள் எதுவும் செய்ய வேண்டாம்.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'முதல் மாதத்திற்கு {now} எடுக்கப்பட்டது. {from} முதல் {amount}, பிறகு ஒவ்வொரு மாதமும். நீங்கள் எதுவும் செய்ய வேண்டாம்.',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} ஒவ்வொரு மாதமும் தானாக எடுக்கப்படும். நீங்கள் எதுவும் செய்ய வேண்டாம்.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'இனிமேல் எதுவும் தானாக எடுக்கப்படாது. Dealer Kavach {till} வரை செயல்படும்.',
  'Nothing more will be taken automatically.': 'இனிமேல் எதுவும் தானாக எடுக்கப்படாது.',
  'Autopay did not go through': 'Autopay நடக்கவில்லை',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} autopay நடக்கவில்லை. தயவுசெய்து உங்கள் வங்கி பேலன்ஸைச் சரிபாருங்கள். அடுத்த சில நாட்களில் மீண்டும் முயற்சிக்கப்படும்.',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'Autopay முடிவடைந்துவிட்டது. இந்த மாத பேமெண்ட் பற்றி உங்களுக்கு ஒரு மெசேஜ் அனுப்பியுள்ளோம்.',
  'Autopay has ended.': 'Autopay முடிவடைந்துவிட்டது.',
  'Your first month of {amount} has been refunded.':
    'உங்கள் முதல் மாதத்தின் {amount} திருப்பித் தரப்பட்டது.',
  'Your payment date for {title} is now {shortDay}.':
    '{title} க்கான உங்கள் பேமெண்ட் தேதி இப்போது {shortDay}.',
  'This is done: {named}.': 'இது முடிந்தது: {named}.',
  '📷 {n} photos': '📷 {n} போட்டோக்கள்',
  '🎤 {n} voice messages': '🎤 {n} வாய்ஸ் மெசேஜ்கள்',
  '📎 {n} attachments': '📎 {n} இணைப்புகள்',
  'The reset could not start: {reason}': 'ரீசெட்டைத் தொடங்க முடியவில்லை: {reason}',
  "MDG read today's register page.": 'MDG இன்றைய ரெஜிஸ்டர் பக்கத்தைப் படித்தது.',
  "Not done yet: today's DSR has not come in.": 'இன்னும் முடியவில்லை: இன்றைய DSR வரவில்லை.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'இதை இப்போது தொடங்க முடியவில்லை, நாங்கள் பார்க்கிறோம். தயவுசெய்து பிறகு மீண்டும் முயலுங்கள், அல்லது இங்கே எங்களுக்குச் சொல்லுங்கள்.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'கோடு காலாவதியாகிவிட்டது. புதியது பெற OTP அனுப்புங்கள் என்பதை அழுத்துங்கள்.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'இந்த மொபைல் எண் எடைகள் மற்றும் அளவீடுகள் இணையதளத்தில் பதிவு செய்யப்படவில்லை. எண்ணைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
  'The website did not accept that code. Please try again.':
    'அந்த இணையதளம் அந்த கோடை ஏற்கவில்லை. தயவுசெய்து மீண்டும் முயலுங்கள்.',
  'The website did not send a code. Please try again in a few minutes.':
    'அந்த இணையதளம் கோடு அனுப்பவில்லை. சில நிமிடங்களுக்குப் பிறகு மீண்டும் முயலுங்கள்.',
  'The website has locked this login. We will help you open it.':
    'இணையதளம் இந்த லாகினைப் பூட்டிவிட்டது. அதைத் திறக்க நாங்கள் உதவுவோம்.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'இந்த முறை பாஸ்வேர்டை மாற்ற முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சி செய்யுங்கள், அல்லது இங்கே எங்களிடம் சொல்லுங்கள்.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. கடிதத்தை டவுன்லோடு செய்து பிரிண்ட் எடுங்கள்.\n2. அதில் கையொப்பமிட்டு உங்கள் முத்திரையை இடுங்கள்.\n3. கையொப்பமிட்ட கடிதத்தின் போட்டோவை அல்லது ஸ்கேனை, கீழே உள்ள பட்டன் மூலம் இங்கே அனுப்புங்கள்.\nபிரிண்டர் இல்லையா? இங்கே பதில் அனுப்புங்கள், எங்கள் டீம் உதவும்.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en} க்கான உங்கள் அளவுத்திருத்த மானியக் கோரிக்கைக்கு, நீங்கள் கையொப்பமிட்ட கடிதம் தேவை. கடிதத்தை நாங்கள் உங்களுக்காகத் தயாரித்துள்ளோம் — அது இந்த மெசேஜுடன் இணைக்கப்பட்டுள்ளது.\n{en2}',
  'Please sign the calibration claim letter ({en}) and send it back':
    'தயவுசெய்து அளவுத்திருத்தக் கோரிக்கைக் கடிதத்தில் ({en}) கையொப்பமிட்டு திருப்பி அனுப்புங்கள்',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'அளவுத்திருத்தக் கோரிக்கைக் கடிதத்தை ({en}) பிரிண்ட் எடுத்து, கையொப்பமிட்டு திருப்பி அனுப்புங்கள்.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'நினைவூட்டல் — அளவுத்திருத்தக் கோரிக்கைக்கான ({en}) நீங்கள் கையொப்பமிட்ட கடிதத்துக்காக நாங்கள் இன்னும் காத்திருக்கிறோம்.\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'தயவுசெய்து கையொப்பமிட்ட கேலிப்ரேஷன் கோரிக்கை கடிதத்தை ({en}) மீண்டும் அனுப்புங்கள். {reason}\n{en2}',
  'Still waiting for the signed calibration claim letter ({en}).':
    'கையொப்பமிட்ட கேலிப்ரேஷன் கோரிக்கை கடிதத்துக்காக ({en}) இன்னும் காத்திருக்கிறோம்.',
  'Signed letter: {reason}': 'கையொப்பமிட்ட கடிதம்: {reason}',
  'Calibration certificate ({en})': 'கேலிப்ரேஷன் சான்றிதழ் ({en})',
  'Calibration fee receipt ({en})': 'கேலிப்ரேஷன் கட்டண ரசீது ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'எடைகள் மற்றும் அளவீடுகள் அலுவலகத்தின் அளவீட்டு சரிபார்ப்பு சான்றிதழ் (சரிபார்ப்புச் சான்றிதழ்)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'நீங்கள் செலுத்திய கேலிப்ரேஷன் கட்டணத்துக்கான ரசீது (கருவூல ரசீது)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'நினைவூட்டல் — உங்கள் கேலிப்ரேஷன் மானிய கோரிக்கைக்காக ({en}) {en2} க்காக நாங்கள் இன்னும் காத்திருக்கிறோம்.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'உங்கள் கேலிப்ரேஷன் மானிய கோரிக்கைக்காக ({en}) எங்களுக்கு {en2} தேவை.',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul இலிருந்து PDF ஐப் பதிவிறக்குங்கள், பிறகு கீழே உள்ள “ஃபைலைத் தேர்ந்தெடுங்கள்” ஐ அழுத்தி அந்த PDF ஐத் தேர்ந்தெடுங்கள். தாளின் போட்டோவைப் பயன்படுத்த முடியாது.',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'உங்கள் ஆண்டு கேலிப்ரேஷன் மானிய கோரிக்கைக்கு, உங்கள் கேலிப்ரேஷன் சான்றிதழையும் கட்டண ரசீதையும் பதிவிறக்க, உங்கள் eMaaptaul (பிகார் எடை மற்றும் அளவுகள்) லாகின் எங்களுக்குத் தேவை. கீழே நிரப்புங்கள்.\nபாஸ்வேர்டு நினைவில் இல்லையா? “Forgot password” ஐ அழுத்துங்கள், உங்கள் பதிவு செய்த மொபைலுக்கு அனுப்பப்படும் OTP மூலம் நாங்கள் அதை மாற்றி அமைப்போம்.',
  'We need your eMaaptaul login': 'உங்கள் eMaaptaul லாகின் எங்களுக்குத் தேவை',
  'We need your eMaaptaul login for the calibration claim':
    'கேலிப்ரேஷன் கோரிக்கைக்கு உங்கள் eMaaptaul லாகின் எங்களுக்குத் தேவை',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    '{en} க்கான உங்கள் கேலிப்ரேஷன் மானிய கோரிக்கையை IndianOil இன் போர்ட்டலில் சமர்ப்பித்துள்ளோம்: {nozzleCount} நோசில்கள், {total}.{n4}',
  'We submitted your calibration claim, {total}':
    'உங்கள் கேலிப்ரேஷன் கோரிக்கையைச் சமர்ப்பித்தோம், {total}',
  'Opening the weights and measures site…': 'எடைகள் மற்றும் அளவீடுகள் தளத்தைத் திறக்கிறோம்…',
  'Checking the OTP…': 'OTP ஐ சரிபார்க்கிறோம்…',
  'That OTP did not match. Type the latest OTP again.':
    'அந்த OTP பொருந்தவில்லை. சமீபத்திய OTP ஐ மீண்டும் எழுதுங்கள்.',
  'Type the OTP and the letters you see in the picture.':
    'OTP யையும் படத்தில் தெரியும் எழுத்துகளையும் எழுதுங்கள்.',
  'Several logins use this mobile. Pick the one for your pump.':
    'இந்த மொபைலில் பல லாகின்கள் உள்ளன. உங்கள் பெட்ரோல் பங்குக்கான லாகினைத் தேர்ந்தெடுங்கள்.',
  'Setting the new password…': 'புதிய பாஸ்வேர்டை அமைக்கிறோம்…',
  'Done. Your login is saved and we will take it from here.':
    'முடிந்தது. உங்கள் லாகின் சேமிக்கப்பட்டது, இனி நாங்கள் பார்த்துக் கொள்கிறோம்.',
  'The reset did not work. Please try again in a few minutes.':
    'ரீசெட் வேலை செய்யவில்லை. சில நிமிடங்களுக்குப் பிறகு மீண்டும் முயலுங்கள்.',
  'The OTP timed out. Send a new one.': 'OTP இன் நேரம் முடிந்துவிட்டது. புதிய OTP ஐ அனுப்புங்கள்.',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} க்கு OTP அனுப்பப்பட்டது. 2 நிமிடங்களுக்குள் இங்கே எழுதுங்கள்.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'உங்கள் பதிவு செய்த மொபைலுக்கு OTP அனுப்பப்பட்டது. 2 நிமிடங்களுக்குள் இங்கே எழுதுங்கள்.',
  'The safety declaration is filed': 'பாதுகாப்பு டிக்ளரேஷன் தாக்கல் செய்யப்பட்டது',
  "Today's safety declaration is filed": 'இன்றைய பாதுகாப்பு டிக்ளரேஷன் தாக்கல் செய்யப்பட்டது',
  "This week's washroom declaration is filed":
    'இந்த வாரத்தின் வாஷ்ரூம் டிக்ளரேஷன் தாக்கல் செய்யப்பட்டது',
  'The washroom declaration is filed': 'வாஷ்ரூம் டிக்ளரேஷன் தாக்கல் செய்யப்பட்டது',
  'Filed every day': 'தினமும் தாக்கல் செய்யப்படுகிறது',
  'Filed every {everyDays} days': '{everyDays} நாட்களுக்கு ஒருமுறை தாக்கல் செய்யப்படுகிறது',
  'Next: tomorrow': 'அடுத்தது: நாளை',
  Outside: 'வெளியே',
  Inside: 'உள்ளே',
  "Filed by MDG's team on IndianOil's portal for you":
    'உங்களுக்காக MDG டீம் IndianOil இன் போர்ட்டலில் தாக்கல் செய்தது',
  'Photo not available': 'போட்டோ கிடைக்கவில்லை',
  'We filed the safety declaration.': 'நாங்கள் பாதுகாப்பு டிக்ளரேஷனைத் தாக்கல் செய்தோம்.',
  "We filed today's safety declaration.":
    'நாங்கள் இன்றைய பாதுகாப்பு டிக்ளரேஷனைத் தாக்கல் செய்தோம்.',
  "We filed this week's washroom declaration.":
    'நாங்கள் இந்த வாரத்தின் வாஷ்ரூம் டிக்ளரேஷனைத் தாக்கல் செய்தோம்.',
  'We filed the washroom declaration.': 'நாங்கள் வாஷ்ரூம் டிக்ளரேஷனைத் தாக்கல் செய்தோம்.',
  "The washroom declaration is already on IndianOil's portal.":
    'வாஷ்ரூம் டிக்ளரேஷன் ஏற்கனவே IndianOil போர்ட்டலில் உள்ளது.',
  'We filed your washroom declaration': 'உங்கள் வாஷ்ரூம் டிக்ளரேஷனை நாங்கள் தாக்கல் செய்தோம்',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'வெளியிலிருந்து ஒன்று, உள்ளிருந்து ஒன்று என 2 கழிவறை போட்டோக்களுக்காக நாங்கள் இன்னும் காத்திருக்கிறோம். அவற்றைக் கீழே அனுப்புங்கள், மீதியை நாங்கள் தாக்கல் செய்கிறோம்.',
  'Please send the 2 washroom photos': 'தயவுசெய்து 2 கழிவறை போட்டோக்களை அனுப்புங்கள்',
  'We need 2 washroom photos': 'எங்களுக்கு 2 கழிவறை போட்டோக்கள் தேவை',
  'We are still waiting for the 2 washroom photos':
    '2 கழிவறை போட்டோக்களுக்காக நாங்கள் இன்னும் காத்திருக்கிறோம்',
  'Send 2 washroom photos and we will file the rest':
    '2 கழிவறை போட்டோக்களை அனுப்புங்கள், மீதியை நாங்கள் தாக்கல் செய்கிறோம்',
  'That photo was not uploaded for this outlet. Send it again.':
    'அந்த போட்டோ இந்த பெட்ரோல் பங்க்குக்காக பதிவேற்றப்படவில்லை. மீண்டும் அனுப்புங்கள்.',
  'The photo did not arrive. Send it again.': 'போட்டோ வந்து சேரவில்லை. மீண்டும் அனுப்புங்கள்.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'அந்த போட்டோ 500 KB ஐ விடப் பெரியது, அதை IndianOil இன் பக்கம் ஏற்காது. சிறியதை அனுப்புங்கள், அல்லது கேமராவில் மீண்டும் எடுங்கள்.',
  'That file is not a picture. Send a photo of the washroom.':
    'அந்த ஃபைல் படம் அல்ல. கழிவறையின் போட்டோவை அனுப்புங்கள்.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'அந்த ஃபைல் JPEG படம் அல்ல, IndianOil இன் பக்கம் JPEG ஐ மட்டுமே ஏற்கும். கேமராவில் கழிவறையை போட்டோ எடுத்து அனுப்புங்கள்.',
  'We are not waiting for washroom photos from this outlet right now.':
    'இந்த பெட்ரோல் பங்க்கிலிருந்து கழிவறை போட்டோக்களுக்காக நாங்கள் இப்போது காத்திருக்கவில்லை.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'முதலில் இரண்டு போட்டோக்களையும் அனுப்புங்கள், ஒன்று கழிவறைக்கு வெளியிலிருந்தும் ஒன்று உள்ளிருந்தும்.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'போட்டோக்கள் இன்று உங்கள் சொந்த கழிவறையில் எடுக்கப்பட்டவை என்பதை உறுதிப்படுத்தி, பிறகு அனுப்புங்கள்.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'போட்டோக்களில் ஒன்று முந்தைய நாளுடையது. தயவுசெய்து இன்று இரண்டு போட்டோக்களையும் மீண்டும் எடுங்கள், அல்லது “அதே போட்டோக்களைப் பயன்படுத்து” ஐ அழுத்துங்கள்.',
  'There are no photos from last time to use. Please send new photos.':
    'பயன்படுத்த கடந்த முறையின் போட்டோக்கள் இல்லை. தயவுசெய்து புதிய போட்டோக்களை அனுப்புங்கள்.',
  'The photos from last time are gone. Please send new photos.':
    'கடந்த முறையின் போட்டோக்கள் இல்லாமல் போய்விட்டன. தயவுசெய்து புதிய போட்டோக்களை அனுப்புங்கள்.',
  'That just changed. Try again.': 'அது இப்போதுதான் மாறியது. மீண்டும் முயலுங்கள்.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'IndianOil இன் போர்ட்டலில் அதைத் தாக்கல் செய்ய முடியவில்லை. நாங்கள் பார்க்கிறோம்.',
  'We have sent the document you asked for in your chat.':
    'நீங்கள் கேட்ட ஆவணத்தை உங்கள் சாட்டில் அனுப்பியுள்ளோம்.',
  'PRODUCT : {en}': 'தயாரிப்பு : {en}',
  '{rate} of tank stock ({l} L)': 'டேங்க் ஸ்டாக்கில் {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)':
    '{rate}விற்பனையில் ஆவியாதல் மற்றும் கையாளுதல் ({l} L)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'வழிகாட்டுதல் {ref} — டேங்க் ஸ்டாக்கில் {rate}, அதனுடன் கூடுதலாக விற்பனையில் ஆவியாதல்/கையாளுதல் அனுமதி',
  'MDG GUIDELINE {ref}': 'MDG வழிகாட்டுதல் {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU இலிருந்து நிலத்தடி டேங்கிற்கு ≈ {off} L நிரப்புங்கள்',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'அடுத்த டிகாண்டிற்கு முன் ≈ {off} L க்குக் கணக்குக் காட்டுங்கள் (ஷோ டெஸ்டிங் / வெளியே எடுத்தல்)',
  'Total receipt from {d}': '{d} முதல் மொத்த வரவு',
  'Total test from {d}': '{d} முதல் மொத்த டெஸ்ட்',
  '+ sales before {d}': '+ {d} க்கு முந்தைய விற்பனை',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'இந்த மாதத்தின் மொத்தம் {d} முதல் கணக்கிடப்படுகிறது. அதற்கு முந்தைய விற்பனை அதில் இல்லை. உங்கள் சொந்த எண்ணை சாட்டில் அனுப்புங்கள், முழு மொத்தமும் தெரியும்.',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil இன் போர்ட்டலில் இப்போது திறந்த மின்சார ஆடிட் புள்ளி எதுவும் இல்லை, அதனால் சமர்ப்பிக்க எதுவும் இல்லை.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS போர்ட்டல் உங்கள் லாகினை ஏற்கவில்லை, அதனால் மின் ஆடிட் இணக்கப் பணியைச் செய்ய முடியவில்லை. போர்ட்டலில் எதுவும் சமர்ப்பிக்கப்படவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம், இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'மின்சார ஆடிட் இணக்கத்தை இப்போது செய்ய முடியவில்லை. போர்ட்டலில் எதுவும் சமர்ப்பிக்கப்படவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம், இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'மின்சார ஆடிட் இணக்கம் பாதியில் நின்றுவிட்டது: சில புள்ளிகள் சேமிக்கப்பட்டன, ஆனால் சமர்ப்பிப்பு உறுதியாகவில்லை. நாங்கள் போர்ட்டலைச் சரிபார்த்து இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'மின்சார ஆடிட் இணக்கம் இப்போது நடந்து கொண்டிருக்கிறது. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் கேளுங்கள்.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'மின்சார ஆடிட் இணக்கம் இன்று ஏற்கனவே பலமுறை செய்யப்பட்டுவிட்டது. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம், இங்கே பதில் அனுப்புவோம்.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'மின்சார ஆடிட் இணக்கம் சமர்ப்பிக்கப்பட்டது. IndianOil இன் போர்ட்டலில், {what} இன் {n} புள்ளி(கள்) “ஆம்” (இணங்கியது) என்றும், எடுத்த நடவடிக்கையாக “முடிந்தது” என்றும் குறிக்கப்பட்டு, சேமிக்கப்பட்டு சமர்ப்பிக்கப்பட்டன.',
  'audit no.': 'ஆடிட் எண்.',
  'The portal still shows some points as open. We will check and tell you here.':
    'போர்ட்டலில் சில புள்ளிகள் இன்னும் திறந்திருப்பதாகக் காட்டுகிறது. நாங்கள் சரிபார்த்து இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'Page from {portal}': '{portal} இலிருந்து பக்கம்',
  Page: 'பக்கம்',
  'New fuel order': 'புதிய எரிபொருள் ஆர்டர்',
  'How much?': 'எவ்வளவு?',
  'For which day?': 'எந்த நாளுக்கு?',
  'Does the pump own a tanker?': 'பெட்ரோல் பங்கிற்குச் சொந்த டேங்கர் உள்ளதா?',
  'Which tanker?': 'எந்த டேங்கர்?',
  'An order for this day is already there': 'இந்த நாளுக்கான ஆர்டர் ஏற்கனவே உள்ளது',
  'Place order': 'ஆர்டர் செய்யுங்கள்',
  'Not now': 'இப்போது வேண்டாம்',
  'Start a new order': 'புதிய ஆர்டரைத் தொடங்குங்கள்',
  'Talk to MDG': 'MDG டீமிடம் பேசுங்கள்',
  'I want to talk to the MDG team about the fuel order.':
    'எரிபொருள் ஆர்டர் பற்றி MDG டீமிடம் பேச விரும்புகிறேன்.',
  'Stop it': 'நிறுத்துங்கள்',
  'Placing the order on the portal…': 'போர்ட்டலில் ஆர்டர் செய்யப்படுகிறது…',
  'It takes two or three minutes. The answer comes in this card.':
    'இதற்கு இரண்டு அல்லது மூன்று நிமிடங்கள் ஆகும். பதில் இந்த கார்டில் வரும்.',
  'We will tell you here as soon as a tanker is assigned.':
    'டேங்கர் ஒதுக்கப்பட்டவுடன் இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'This order was not placed.': 'இந்த ஆர்டர் செய்யப்படவில்லை.',
  'This order did not go through. The new one is below.':
    'இந்த ஆர்டர் நடக்கவில்லை. புதியது கீழே உள்ளது.',
  'This order was left unfinished.': 'இந்த ஆர்டர் முடிக்கப்படாமல் விடப்பட்டது.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'இந்த எரிபொருளுக்கான ஆர்டர் இப்போது செய்யப்பட்டுக் கொண்டிருக்கிறது. அதன் பதில் வந்த பிறகு புதியதை ஆர்டர் செய்யுங்கள்.',
  'Order number {no}': 'ஆர்டர் எண் {no}',
  '{kl} KL in all': 'மொத்தம் {kl} KL',
  'Your tanker: {ch} KL': 'உங்கள் டேங்கர்: {ch} KL',
  '₹{v} lakh': '₹{v} லட்சம்',
  'This order was not found.': 'இந்த ஆர்டரைக் கண்டுபிடிக்க முடியவில்லை.',
  'The portal did not take the order — the account is {en} short.':
    'போர்ட்டல் ஆர்டரை ஏற்கவில்லை — கணக்கில் {en} பற்றாக்குறை உள்ளது.',
  'Deposit the money, then try again.':
    'பணத்தை டெபாசிட் செய்யுங்கள், பிறகு மீண்டும் முயற்சி செய்யுங்கள்.',
  'The portal did not take the order — the account is short of money.':
    'போர்ட்டல் ஆர்டரை ஏற்கவில்லை — கணக்கில் பணம் போதவில்லை.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'போர்ட்டல் ஆர்டரை ஏற்கவில்லை — டிப்போவின் டேங்கர் {kl} KL ஐ விடப் பெரியது.',
  'Increase the total and try again.': 'மொத்தத்தை அதிகரித்து மீண்டும் முயற்சி செய்யுங்கள்.',
  'The portal did not take the order. Nothing was ordered.':
    'போர்ட்டல் ஆர்டரை ஏற்கவில்லை. எதுவும் ஆர்டர் செய்யப்படவில்லை.',
  'Our team is looking into it.': 'எங்கள் டீம் இதைப் பார்த்துக் கொண்டிருக்கிறது.',
  'The portal said: "{said}"': 'போர்ட்டல் சொன்னது: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ஆர்டர் சென்றதா இல்லையா என்று எங்களால் சொல்ல முடியவில்லை — எங்கள் டீம் போர்ட்டலைச் சரிபார்த்துக் கொண்டிருக்கிறது.',
  'The portal did not open in time, so the order was not placed.':
    'போர்ட்டல் சரியான நேரத்தில் திறக்கவில்லை, அதனால் ஆர்டர் செய்யப்படவில்லை.',
  'Only an owner can place an order.': 'உரிமையாளர் மட்டுமே ஆர்டர் செய்ய முடியும்.',
  'This order can no longer be changed.': 'இந்த ஆர்டரை இனி மாற்ற முடியாது.',
  'That day can no longer be ordered. Pick another day.':
    'அந்த நாளுக்கு இனி ஆர்டர் செய்ய முடியாது. வேறு நாள் ஒன்றைத் தேர்ந்தெடுங்கள்.',
  'One order cannot carry more than 100 KL.': 'ஒரு ஆர்டரில் 100 KL க்கு மேல் இருக்கக் கூடாது.',
  'The depot does not take a load this small. Increase it.':
    'டிப்போ இவ்வளவு சிறிய லோடை ஏற்காது. அளவை அதிகரியுங்கள்.',
  'That amount cannot be ordered: 1 to 100 KL.':
    'அந்தத் தொகையை ஆர்டர் செய்ய முடியாது: 1 முதல் 100 KL வரை.',
  'That answer was not understood.': 'அந்தப் பதில் புரியவில்லை.',
  'It can no longer be stopped.': 'இதை இனி நிறுத்த முடியாது.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ஆர்டர் போர்ட்டலுக்குச் சென்றுவிட்டது; இனி நிறுத்த முடியாது.',
  'That button was not understood.': 'அந்த பட்டன் புரியவில்லை.',
  'This order has already moved on.': 'இந்த ஆர்டர் ஏற்கனவே அடுத்த கட்டத்துக்குச் சென்றுவிட்டது.',
  'The order has changed. Please check the card again.':
    'ஆர்டர் மாறிவிட்டது. தயவுசெய்து கார்டை மீண்டும் சரிபாருங்கள்.',
  'First tell us: is this one more load?': 'முதலில் சொல்லுங்கள்: இது இன்னொரு லோடா?',
  'The order is not complete or has changed. Please check the card.':
    'ஆர்டர் முழுமையாக இல்லை அல்லது மாறிவிட்டது. தயவுசெய்து கார்டை சரிபாருங்கள்.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'இந்த எரிபொருளுக்கான ஆர்டர் இப்போது செய்யப்படுகிறது. இதன் பதில் வந்த பிறகு இதைச் செய்யுங்கள்.',
  'The last order’s answer is still coming. We will tell you here.':
    'கடைசி ஆர்டரின் பதில் இன்னும் வந்துகொண்டிருக்கிறது. அதை இங்கே சொல்கிறோம்.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS லாகின் வேலை செய்யவில்லை, அதனால் ஆர்டரை வைக்க முடியாது. "SDMS login" என்று எழுதுங்கள்.',
  'A new order for this day has appeared. Please check the card again.':
    'இந்த நாளுக்கு புதிய ஆர்டர் ஒன்று வந்துள்ளது. தயவுசெய்து கார்டை மீண்டும் சரிபாருங்கள்.',
  'Placing orders through us is off right now. Please talk to our team.':
    'எங்கள் மூலம் ஆர்டர் செய்வது இப்போது நிறுத்தப்பட்டுள்ளது. தயவுசெய்து எங்கள் டீமிடம் பேசுங்கள்.',
  'This order is too old. Start a new one.': 'இந்த ஆர்டர் மிகவும் பழையது. புதிதாகத் தொடங்குங்கள்.',
  'The order could not be placed just now. Please talk to our team.':
    'ஆர்டரை இப்போது செய்ய முடியவில்லை. தயவுசெய்து எங்கள் டீமிடம் பேசுங்கள்.',
  'This order is still open.': 'இந்த ஆர்டர் இன்னும் திறந்தே உள்ளது.',
  'This order’s chat was not found.': 'இந்த ஆர்டரின் சாட்டைக் கண்டுபிடிக்க முடியவில்லை.',
  'New fuel order — choose in the card below and tap "Place order".':
    'புதிய எரிபொருள் ஆர்டர் — கீழே உள்ள கார்டில் தேர்ந்தெடுத்து "ஆர்டர் செய்யுங்கள்" அழுத்துங்கள்.',
  'The same order is ready again — check it once and tap "Place order".':
    'அதே ஆர்டர் மீண்டும் தயாராக உள்ளது — ஒரு முறை சரிபார்த்து "ஆர்டர் செய்யுங்கள்" அழுத்துங்கள்.',
  'The card could not be made just now. Please try again shortly.':
    'கார்டை இப்போது உருவாக்க முடியவில்லை. சிறிது நேரத்தில் மீண்டும் முயற்சி செய்யுங்கள்.',
  'Fuel order — please check:': 'எரிபொருள் ஆர்டர் — தயவுசெய்து சரிபாருங்கள்:',
  'Fuel order — pump {code} — please check:':
    'எரிபொருள் ஆர்டர் — பங்க் {code} — தயவுசெய்து சரிபாருங்கள்:',
  'your own tanker': 'உங்கள் சொந்த டேங்கர்',
  'a hired tanker (IndianOil assigns one)': 'வாடகை டேங்கர் (IndianOil ஒன்றை ஒதுக்கும்)',
  'Split load: yes': 'பிரிக்கப்பட்ட லோடு: ஆம்',
  Total: 'மொத்தம்',
  'Reply "yes" to place it': 'ஆர்டர் செய்ய "ஆம்" என்று பதில் அனுப்புங்கள்',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'இந்த ஆர்டர் மேலே உள்ளதற்கு மேல் இன்னும் ஒரு லோடு. இதை ஆர்டர் செய்ய "ஆம், இன்னும் ஒன்று" என்று பதில் அனுப்புங்கள்',
  today: 'இன்று',
  tomorrow: 'நாளை',
  'day after tomorrow': 'நாளை மறுநாள்',
  'It is placed only after the old order {no} is cancelled':
    'பழைய ஆர்டர் {no} ரத்து செய்யப்பட்ட பிறகுதான் இது செய்யப்படும்',
  'Another order for that day': 'அந்த நாளுக்கான மற்றொரு ஆர்டர்',
  'An order for a day nearby': 'அருகிலுள்ள நாளுக்கான ஆர்டர்',
  'Being cancelled': 'ரத்து செய்யப்படுகிறது',
  'being placed now': 'இப்போது செய்யப்படுகிறது',
  'order {no}': 'ஆர்டர் {no}',
  'your order': 'உங்கள் ஆர்டர்',
  "The portal's order list was last read at {at}; it is read again before placing":
    'போர்ட்டலின் ஆர்டர் பட்டியல் கடைசியாக {at} மணிக்குப் படிக்கப்பட்டது; ஆர்டர் செய்வதற்கு முன் மீண்டும் படிக்கப்படும்',
  "The portal's order list has not been read yet; it is read before placing":
    'போர்ட்டலின் ஆர்டர் பட்டியல் இன்னும் படிக்கப்படவில்லை; ஆர்டர் செய்வதற்கு முன் படிக்கப்படும்',
  'Understood from a voice note — please check the figures':
    'வாய்ஸ் நோட்டிலிருந்து புரிந்துகொண்டது — தயவுசெய்து அளவுகளைச் சரிபாருங்கள்',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil பணத்தைச் சரிபார்க்கும்; பணம் குறைவாக இருந்தால் ஆர்டர் ஏற்கப்படாது',
  'Please check the {en} once more': 'தயவுசெய்து {en} ஐ ஒரு முறை மீண்டும் சரிபாருங்கள்',
  date: 'தேதி',
  fuel: 'எரிபொருள்',
  quantity: 'அளவு',
  tanker: 'டேங்கர்',
  'split load': 'பிரிக்கப்பட்ட லோடு',
  pump: 'பங்க்',
  order: 'ஆர்டர்',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL என்பது அனைத்து டேங்குகளும் தாங்கும் அளவை ({k2} KL) விட அதிகம்',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: அந்த நாளில் சுமார் {k} KL க்கு இடம் இருக்கும் ({asOf} லோடு திட்டத்தின்படி); ஆர்டர் {k2} KL',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL என்பது கடந்த 2 மாதங்களின் மிகப்பெரிய ஆர்டரை ({k2} KL) விட மிக அதிகம்',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'மொத்தம் {k} KL என்பது உங்கள் வழக்கமான டேங்கரை ({k2} KL) விடக் குறைவு — பிளான்ட் இதை மறுக்கலாம்',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'உங்கள் டேங்கரின் சேம்பர்கள் ({ch} KL) முழுமையாக நிரம்பாது — தயவுசெய்து அளவுகளைச் சரிபார்த்துக் கொள்ளுங்கள்',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} அன்று டிப்போ மூடப்பட்டுள்ளது — லோடு அடுத்த திறந்த நாளில் புறப்படலாம்',
  'The portal has been failing since {at} — placing it may take longer':
    '{at} முதல் போர்ட்டல் சரியாக வேலை செய்யவில்லை — ஆர்டர் செய்ய அதிக நேரம் ஆகலாம்',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} மணிக்கு IndianOil சப்ளை தடுக்கப்பட்டுள்ளதாகக் காட்டியது{said} — இன்னும் அப்படியே இருந்தால் ஆர்டர் மறுக்கப்படும்',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'கடைசி ஆர்டர் பணம் போதாததால் மறுக்கப்பட்டது, அதற்குப் பிறகு கிரெடிட் ரிப்போர்ட் எதுவும் வரவில்லை — பணம் இருந்தால் மட்டுமே இந்த ஆர்டர் செல்லும்',
  'The portal said: "{text}"': 'போர்ட்டல் சொன்னது: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ஒரு டேங்கர் ஒதுக்கப்பட்டிருந்தது — {no} (இப்போது போர்ட்டலில் பார்த்தது).',
  'Tanker assigned — {no}.': 'டேங்கர் ஒதுக்கப்பட்டது — {no}.',
  'Tanker number: *{tt}*': 'டேங்கர் எண்: *{tt}*',
  'Delivery asked for: {dateWords}': 'கேட்கப்பட்ட டெலிவரி: {dateWords}',
  'Tanker assigned: {tt}': 'டேங்கர் ஒதுக்கப்பட்டது: {tt}',
  'Tanker was assigned': 'டேங்கர் ஒதுக்கப்பட்டது',
  Delivery: 'டெலிவரி',
  'It was tanker {oldTt} before.': 'முன்பு இது டேங்கர் {oldTt} ஆக இருந்தது.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'இந்த ஆர்டர் ஏற்கனவே IndianOil போர்ட்டலில் உள்ளது ({no}), அதனால் மீண்டும் செய்யப்படவில்லை.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'உங்கள் எரிபொருள் ஆர்டர் IndianOil போர்ட்டலில் சென்றுவிட்டது — அது ஆர்டர் பட்டியலில் உள்ளது ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'உங்கள் எரிபொருள் ஆர்டர் IndianOil இன் போர்ட்டலில் வைக்கப்பட்டது{n1}.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'இதை நிறுத்தச் சொன்னீர்கள், ஆனால் அது ஏற்கனவே வைக்கப்பட்டுவிட்டது. ரத்து செய்ய "cancel" என்று எழுதுங்கள் — உங்கள் "ஆம்" என்பதற்குப் பிறகுதான் அது ரத்தாகும்.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'உங்கள் எரிபொருள் ஆர்டரை IndianOil இன் போர்ட்டல் ஏற்கவில்லை. எதுவும் ஆர்டர் செய்யப்படவில்லை.',
  'available limit {v}': 'கிடைக்கும் வரம்பு {v}',
  'due {v}{n2}': 'செலுத்த வேண்டியது {v}{n2}',
  'overdue {v}': 'காலக்கெடு தாண்டியது {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'உங்கள் கணக்கு Cash & Carry இல் உள்ளது — கிரெடிட் இல்லை; ஆர்டருக்கு முன்பே பணம் இருக்க வேண்டும்.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'உங்கள் கிரெடிட் வரம்பின் ஆய்வு தேதி கடந்துவிட்டது — IndianOil வரம்பை நிறுத்தி வைக்கக்கூடும்; தயவுசெய்து விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'அந்தத் தொகையை டெபாசிட் செய்யுங்கள், பிறகு மீண்டும் ஆர்டர் கேளுங்கள் — அது உங்களுக்குப் படித்துக் காட்டப்பட்டு, உங்கள் "ஆம்" க்குப் பிறகு வைக்கப்படும்.',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'ஆலையின் மிகச் சிறிய டேங்கர் இந்த ஆர்டரை விடப் பெரியது — மொத்தம் {total} KL மிகவும் குறைவு.{n2} மீண்டும் ஆர்டர் செய்யுங்கள்.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'எங்கள் டீம் இதைப் பார்த்துக் கொண்டிருக்கிறது; தேவைப்பட்டால் விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'உங்கள் எரிபொருள் ஆர்டர் போர்ட்டலுக்கு அனுப்பப்பட்டது, ஆனால் போர்ட்டலின் பதிலைப் படிக்க முடியவில்லை. போர்ட்டலின் ஆர்டர் பட்டியலைச் சரிபார்த்துக் கொண்டிருக்கிறோம், இங்கே உங்களுக்குச் சொல்வோம்.',
  'Until then, please do not place the same order on the portal yourself.':
    'அதுவரை, தயவுசெய்து அதே ஆர்டரை நீங்களே போர்ட்டலில் வைக்க வேண்டாம்.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'உங்கள் "ஆம்" என்பதற்குப் பிறகு 30 நிமிடங்களுக்குள் போர்ட்டலில் அதை வைக்க முடியவில்லை',
  'placing orders is switched off just now': 'ஆர்டர் வைப்பது இப்போது நிறுத்தப்பட்டுள்ளது',
  "the portal's form did not match your order, so Submit was not pressed":
    'போர்ட்டலின் படிவம் உங்கள் ஆர்டருடன் பொருந்தவில்லை, அதனால் Submit அழுத்தப்படவில்லை',
  'the portal does not offer that fuel for your outlet':
    'உங்கள் பெட்ரோல் பங்க்கிற்கு அந்த எரிபொருளை போர்ட்டல் வழங்கவில்லை',
  'the portal did not accept the delivery date': 'டெலிவரி தேதியை போர்ட்டல் ஏற்கவில்லை',
  'the portal did not accept the quantity': 'அளவை போர்ட்டல் ஏற்கவில்லை',
  "the portal's order screen did not look the way it should":
    'போர்ட்டலின் ஆர்டர் திரை இருக்க வேண்டிய விதத்தில் இல்லை',
  'the portal was too slow': 'போர்ட்டல் மிகவும் மெதுவாக இருந்தது',
  'the last check before pressing Submit did not allow it':
    'Submit அழுத்துவதற்கு முந்தைய கடைசி சரிபார்ப்பு அதை அனுமதிக்கவில்லை',
  "IndianOil refused the pump's SDMS password":
    'பெட்ரோல் பங்க்கின் SDMS பாஸ்வேர்டை IndianOil ஏற்கவில்லை',
  "we do not have the pump's SDMS login": 'பெட்ரோல் பங்க்கின் SDMS லாகின் எங்களிடம் இல்லை',
  'fuel ordering is paused for this pump on our side':
    'இந்த பெட்ரோல் பங்க்கிற்கு எரிபொருள் ஆர்டர் செய்வது எங்கள் பக்கத்தில் நிறுத்தி வைக்கப்பட்டுள்ளது',
  'placing orders through us is not switched on for this pump yet':
    'எங்கள் மூலம் ஆர்டர் வைப்பது இந்த பெட்ரோல் பங்க்கிற்கு இன்னும் இயக்கப்படவில்லை',
  'ordering through us is not set up for this pump':
    'எங்கள் மூலம் ஆர்டர் செய்வது இந்த பெட்ரோல் பங்க்கிற்கு அமைக்கப்படவில்லை',
  'we have paused placing orders for now': 'ஆர்டர் வைப்பதை இப்போதைக்கு நிறுத்தி வைத்துள்ளோம்',
  'the portal did not open in the 30 minutes after your "yes"':
    'உங்கள் "ஆம்" என்பதற்குப் பிறகு 30 நிமிடங்களில் போர்ட்டல் திறக்கவில்லை',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'உங்கள் "ஆம்" என்பதற்குப் பிறகு 30 நிமிடங்களில் போர்ட்டலின் கேப்ட்சாவைக் கடக்க முடியவில்லை',
  'the portal had this login on hold for a while':
    'போர்ட்டல் இந்த லாகினைக் கொஞ்ச நேரம் நிறுத்தி வைத்திருந்தது',
  'someone was working on the portal with the same login':
    'அதே லாகினுடன் வேறு ஒருவர் போர்ட்டலில் வேலை செய்து கொண்டிருந்தார்',
  'the delivery date passed before it could be placed':
    'அதை வைப்பதற்கு முன்பே டெலிவரி தேதி கடந்துவிட்டது',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'போர்ட்டலின் ஆர்டர் பட்டியல் அந்தத் தேதி வரை செல்லவில்லை, அதனால் இரட்டை ஆர்டர் இல்லை என்பதை உறுதிப்படுத்த முடியவில்லை',
  'after your "yes", another order of the same kind appeared on the portal':
    'உங்கள் "ஆம்" என்பதற்குப் பிறகு, அதே வகையான மற்றொரு ஆர்டர் போர்ட்டலில் தோன்றியது',
  'the old order was not cancelled, so the new one was not placed':
    'பழைய ஆர்டர் ரத்து செய்யப்படவில்லை, அதனால் புதியது வைக்கப்படவில்லை',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'பழைய ஆர்டர் ரத்து செய்யப்பட்டதை எங்களால் உறுதிப்படுத்த முடியவில்லை, அதனால் புதியது வைக்கப்படவில்லை',
  'you asked to stop it': 'நீங்கள் அதை நிறுத்தச் சொன்னீர்கள்',
  'our team checked the portal: this order was not placed':
    'எங்கள் டீம் போர்ட்டலைச் சரிபார்த்தது: இந்த ஆர்டர் வைக்கப்படவில்லை',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'உங்கள் முந்தைய ஆர்டர் போர்ட்டலுக்கு அனுப்பப்பட்டது, அதன் பதில் இன்னும் சரிபார்க்கப்பட்டு வருகிறது; ஒரே ஆர்டர் இரண்டு முறை வைக்கப்படாமல் இருக்க, இது அனுப்பப்படவில்லை. எங்கள் டீம் சரிபார்த்து இங்கே உங்களுக்குச் சொல்லும்',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'புதிய பாஸ்வேர்டை சாட்டில் உள்ள SDMS பாஸ்வேர்டு பெட்டியில் போடுங்கள் ("SDMS பாஸ்வேர்டு" என்று எழுதுங்கள்), பிறகு மீண்டும் ஆர்டர் கேளுங்கள். இதற்கிடையில் நீங்களே போர்ட்டலில் வைக்கலாம்.',
  'You can place it on the portal yourself, or tell us here.':
    'நீங்களே போர்ட்டலில் வைக்கலாம், அல்லது இங்கே எங்களிடம் சொல்லுங்கள்.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'அவசரமாக இருந்தால், நீங்களே போர்ட்டலில் வையுங்கள்; இல்லையென்றால் சிறிது நேரம் கழித்து மீண்டும் கேளுங்கள்.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'இன்னும் ஒரு லோடு வேண்டுமானால், மீண்டும் கேளுங்கள் — ஏற்கனவே உள்ள ஆர்டர் முதலில் காட்டப்படும்.',
  'Ask again if you still need it.': 'இன்னும் தேவைப்பட்டால் மீண்டும் கேளுங்கள்.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'உங்கள் எரிபொருள் ஆர்டர் வைக்கப்படவில்லை{n1}. எதுவும் ஆர்டர் செய்யப்படவில்லை.',
  'Already on the portal: {n1}': 'ஏற்கனவே போர்ட்டலில் உள்ளது: {n1}',
  '{No} is cancelled on the portal.': '{No} போர்ட்டலில் ரத்து செய்யப்பட்டுள்ளது.',
  'The portal did not cancel {no}.': '{no} ஐ போர்ட்டல் ரத்து செய்யவில்லை.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} க்கு Cancel அழுத்தப்பட்டது, ஆனால் போர்ட்டலின் பதிலைப் படிக்க முடியவில்லை. ஆர்டர் பட்டியலைச் சரிபார்த்து உங்களுக்குச் சொல்வோம்.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} ரத்து செய்யப்படவில்லை — 30 நிமிடங்களுக்குள் போர்ட்டலை அணுக முடியவில்லை.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} இப்போது IndianOil இன் ஆர்டர் பட்டியலில் இல்லை, அதனால் ரத்து செய்ய எதுவும் இல்லை. நாங்கள் எதையும் மாற்றவில்லை.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'செயல்படுத்தப்படாத ஆர்டர் ரத்து செய்யப்பட்டாலோ திரும்பப் பெறப்பட்டாலோ போர்ட்டல் அதைப் பட்டியலிலிருந்து நீக்கிவிடும் — அதை "ரத்து செய்யப்பட்டது" என்று காட்டாது. அந்த நாளுக்கு இன்னும் எரிபொருள் தேவைப்பட்டால், புதிய ஆர்டர் கேளுங்கள்.',
  '{No} was not cancelled — {en}. Nothing changed.':
    '{No} ரத்து செய்யப்படவில்லை — {en}. எதுவும் மாறவில்லை.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} ரத்து செய்யப்படவில்லை — அதை ரத்து செய்யும் வசதியை போர்ட்டல் வழங்கவில்லை, அல்லது நாங்கள் தேர்ந்தெடுக்கக்கூடிய காரணம் எதுவும் வழங்கவில்லை. எதுவும் மாறவில்லை.',
  'If needed, you can cancel it on the portal yourself.':
    'தேவைப்பட்டால், நீங்களே போர்ட்டலில் ரத்து செய்யலாம்.',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'தயவுசெய்து உடனே டிப்போவிடம் அல்லது விற்பனை அதிகாரியிடம் பேசுங்கள்; எங்கள் டீமும் பார்த்துக் கொண்டிருக்கிறது.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'உங்கள் சார்பில் நாங்கள் தேர்ந்தெடுக்கக்கூடிய காரணம் எதுவும் போர்ட்டலின் ரத்து காரணங்கள் பட்டியலில் இல்லை',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'நாங்கள் இதைப் பார்த்து இங்கே உங்களுக்குச் சொல்வோம். தேவைப்பட்டால், நீங்களும் போர்ட்டலில் ரத்து செய்யலாம்.',
  "this order is no longer on the portal's list — it may already be gone":
    'இந்த ஆர்டர் இப்போது போர்ட்டலின் பட்டியலில் இல்லை — அது ஏற்கனவே நீக்கப்பட்டிருக்கலாம்',
  "We'll check the portal and tell you here.":
    'போர்ட்டலைச் சரிபார்த்து இங்கே உங்களுக்குச் சொல்வோம்.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'சாட்டில் "SDMS பாஸ்வேர்டு" என்று எழுதி புதிய பாஸ்வேர்டைப் போடுங்கள். இதற்கிடையில் நீங்களே போர்ட்டலில் அதை ரத்து செய்யலாம்.',
  'This order': 'இந்த ஆர்டர்',
  ' — as checked at {seen}': ' — {seen} நிலவரப்படி சரிபார்க்கப்பட்டது',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} போர்ட்டலில் வைக்கப்படவில்லை{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} போர்ட்டலுக்கு அனுப்பப்பட்டது, ஆனால் அதன் பதிலைப் படிக்க முடியவில்லை ({what}) — ஆர்டர் பட்டியல் சரிபார்க்கப்படுகிறது; இதற்கிடையில் தயவுசெய்து அதை மீண்டும் வைக்க வேண்டாம்',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} இப்போது போர்ட்டலில் வைக்கப்படுகிறது ({what}) — பதில் சில நிமிடங்களில் இங்கே வரும்',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} போர்ட்டலில் உள்ளது ({what}){status}; இன்னும் டேங்கர் இல்லை{checked}',
  'shipment {ship}': 'ஷிப்மென்ட் {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} க்கு இன்வாய்ஸ் போடப்பட்டுவிட்டது (இன்வாய்ஸ் {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} போர்ட்டலில் மூடப்பட்டுள்ளது{status} — நாங்கள் அதை ரத்து செய்யவில்லை ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'இந்த ஆர்டரை போர்ட்டல் ஏற்கவில்லை ({what}){n2}',
  '{no} is cancelled ({what})': '{no} ரத்து செய்யப்பட்டது ({what})',
  'If needed, speak to the sales officer.': 'தேவைப்பட்டால், விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — டெலிவரி இன்று, ஆனால் மாலை 3 மணி சரிபார்ப்பு வரை டேங்கர் ஒதுக்கப்படவில்லை.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'தேவைப்பட்டால், டிப்போவிடம் அல்லது விற்பனை அதிகாரியிடம் பேசுங்கள். டேங்கர் ஒதுக்கப்பட்டவுடன் இங்கே உங்களுக்குச் சொல்வோம்.',
  'Status on the portal: "{status}"': 'போர்ட்டலில் நிலை: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'இனி தேவையில்லை என்றால், "cancel" என்று எழுதுங்கள் — உங்கள் "ஆம்" என்பதற்குப் பிறகுதான் அது ரத்தாகும். தேவை என்றால், விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} போர்ட்டலில் மூடப்பட்டது — நாங்கள் அதை ரத்து செய்யவில்லை.',
  'The tanker told earlier will not come on this order.':
    'முன்பு சொல்லப்பட்ட டேங்கர் இந்த ஆர்டரில் வராது.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'இன்னும் எரிபொருள் தேவைப்பட்டால், புதிய ஆர்டர் கேளுங்கள், அல்லது விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  'The tanker on {orderLabel} has changed.': '{orderLabel} இல் உள்ள டேங்கர் மாறிவிட்டது.',
  'Tanker number now: {tt}{n2}': 'இப்போதைய டேங்கர் எண்: {tt}{n2}',
  'Shipment: {ship}': 'ஷிப்மென்ட்: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} இல் உள்ள டேங்கரின் கூடுதல் விவரங்கள் வந்துள்ளன.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'குறிப்பு: ஒரே நாளுக்கும் ஒரே எரிபொருளுக்கும் போர்ட்டலில் இரண்டு திறந்த ஆர்டர்கள் உள்ளன — {orderLabel} மற்றும் ஆர்டர் {other}.',
  "the portal's captcha is not getting through": 'போர்ட்டலின் கேப்ட்சா கடக்கவில்லை',
  'the portal has put the login on hold for a while':
    'போர்ட்டல் இந்த லாகினைக் கொஞ்ச நேரம் நிறுத்தி வைத்துள்ளது',
  'someone is working on the portal with the same login':
    'அதே லாகினுடன் வேறு ஒருவர் போர்ட்டலில் வேலை செய்து கொண்டிருக்கிறார்',
  'the portal is not opening just now': 'போர்ட்டல் இப்போது திறக்கவில்லை',
  'Your fuel order is not placed yet — {en}.':
    'உங்கள் எரிபொருள் ஆர்டர் இன்னும் வைக்கப்படவில்லை — {en}.',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    '{n1} வரை தொடர்ந்து முயற்சிப்போம், இங்கே உங்களுக்குச் சொல்வோம். அவசரமாக இருந்தால், நீங்களே போர்ட்டலில் ஆர்டர் செய்யலாம் — அதையும் இங்கே எங்களிடம் சொல்லுங்கள், இதனால் இரண்டு முறை ஆர்டர் செய்யப்படாது.',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'பெட்ரோல் பங்க்கின் SDMS பாஸ்வேர்டு வேலை செய்யாததால், போர்ட்டலில் உங்கள் திறந்த ஆர்டர்களை எங்களால் பார்க்க முடியாது — இப்போதைக்கு டேங்கர்கள் பற்றிய தகவல் உங்களுக்குக் கிடைக்காது.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'இந்த பெட்ரோல் பங்க்கிற்கு எரிபொருள் ஆர்டர்களைச் சரிபார்ப்பது எங்கள் பக்கத்தில் இடைநிறுத்தப்பட்டுள்ளது, அதனால் இப்போதைக்கு டேங்கர்கள் பற்றிய தகவல் உங்களுக்குக் கிடைக்காது.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'சாட்டில் "SDMS பாஸ்வேர்டு" என்று எழுதி புதிய பாஸ்வேர்டைப் போடுங்கள்; சரிபார்ப்புகள் தானாகவே மீண்டும் தொடங்கும்.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'இதற்கிடையில் நீங்களே போர்ட்டலைப் பார்க்கலாம், அல்லது இங்கே எங்களிடம் சொல்லுங்கள்.',
  'The portal did not open just now{n1}.': 'போர்ட்டல் இப்போது திறக்கவில்லை{n1}.',
  'Checked the portal just now ({istClock}):':
    'இப்போது தான் போர்ட்டலைச் சரிபார்த்தோம் ({istClock}):',
  'There is no open order.': 'திறந்த ஆர்டர் எதுவும் இல்லை.',
  'Next check: {nextWords}': 'அடுத்த சரிபார்ப்பு: {nextWords}',
  'XtraPremium (XP)': 'எக்ஸ்ட்ராபிரீமியம் (XP)',
  'XtraGreen (XG)': 'எக்ஸ்ட்ராகிரீன் (XG)',
  Opening: 'தொடக்கம்',
  'DSR book — figures of {label}': 'DSR புத்தகம் — {label} இன் எண்கள்',
  Time: 'நேரம்',
  'Floor clean': 'தரை சுத்தம்',
  'Soap / tissue': 'சோப்பு / டிஷ்யூ',
  'Cleaned by': 'சுத்தம் செய்தவர்',
  Signature: 'கையொப்பம்',
  'Toilet inspection sheet — {shortDate}': 'கழிவறை ஆய்வுத் தாள் — {shortDate}',
  Cleaned: 'சுத்தம் செய்யப்பட்டது',
  Sign: 'கையொப்பமிடுங்கள்',
  'Bathroom cleaning sheet — display on the door':
    'குளியலறை சுத்தம் செய்யும் தாள் — கதவில் காட்சிக்கு வையுங்கள்',
  'Outlet phone': 'பெட்ரோல் பங்க் தொலைபேசி',
  'Waiting for the DSR of {label}.': '{label} இன் DSR க்காகக் காத்திருக்கிறோம்.',
  'The DSR of {label} is being made again.': '{label} இன் DSR மீண்டும் உருவாக்கப்படுகிறது.',
  'The DSR of {label} is being checked.': '{label} இன் DSR சரிபார்க்கப்படுகிறது.',
  'The DSR of {label} has no figures yet.': '{label} இன் DSR இல் இன்னும் எண்கள் இல்லை.',
  'Variation is outside the limit for {names} on {label}.':
    '{label} அன்று {names} க்கு மாறுபாடு வரம்புக்கு வெளியே உள்ளது.',
  'All products within the limit on {label}.':
    '{label} அன்று அனைத்து ப்ராடக்ட்களும் வரம்புக்குள் உள்ளன.',
  'Register page of {label} received.': '{label} இன் ரெஜிஸ்டர் பக்கம் கிடைத்தது.',
  'Waiting for the register page photo of {label}.':
    '{label} இன் ரெஜிஸ்டர் பக்க போட்டோவுக்காகக் காத்திருக்கிறோம்.',
  'DTO trade licence': 'DTO வர்த்தக உரிமம்',
  'Weights & measures certificate': 'எடை மற்றும் அளவீட்டுச் சான்றிதழ்',
  'PESO licence': 'PESO உரிமம்',
  'Your {en} expiry date is not filled in yet.':
    'உங்கள் {en} காலாவதி தேதி இன்னும் நிரப்பப்படவில்லை.',
  'Your {en} expiry date could not be read.': 'உங்கள் {en} காலாவதி தேதியைப் படிக்க முடியவில்லை.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'உங்கள் {en} {expiresOn} அன்று முடிந்துவிட்டது. புதுப்பியுங்கள்.',
  'No mock drill has been filed yet.': 'மாக் டிரில் இன்னும் தாக்கல் செய்யப்படவில்லை.',
  'The last mock drill is too old. A new one is due.':
    'கடைசி மாக் டிரில் மிகவும் பழையதாகிவிட்டது. புதிய ஒன்றைச் செய்ய வேண்டிய நேரம் வந்துவிட்டது.',
  'Mock drill filed on {istDateKey}.': 'மாக் டிரில் {istDateKey} அன்று பதிவு செய்யப்பட்டது.',
  'The safety declaration of {label} is not filed yet.':
    '{label} இன் பாதுகாப்பு பிரகடனம் இன்னும் தாக்கல் செய்யப்படவில்லை.',
  'Safety declaration of {label} filed.': '{label} இன் பாதுகாப்பு பிரகடனம் தாக்கல் செய்யப்பட்டது.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} இன் பாதுகாப்பு பிரகடனம் செல்லவில்லை. MDG பார்த்துக் கொண்டிருக்கிறது.',
  'MDG is checking this.': 'MDG இதைச் சரிபார்க்கிறது.',
  'Entries other than fuel and payments': 'எரிபொருள் மற்றும் பேமெண்ட்கள் தவிர மற்ற பதிவுகள்',
  'Nothing unusual': 'வழக்கத்துக்கு மாறானது எதுவும் இல்லை',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'எரிபொருள், உங்கள் டெபாசிட்கள் மற்றும் உங்கள் கார்டு விற்பனையைத் தவிர வேறு எதுவும் வரவில்லை {p}.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'வழக்கத்துக்கு மாறாக எதுவும் இல்லை — எரிபொருள், உங்கள் டெபாசிட்கள் மற்றும் உங்கள் கார்டு விற்பனை மட்டுமே.',
  'Entries other than fuel and your deposits':
    'எரிபொருள் மற்றும் உங்கள் டெபாசிட்கள் தவிர மற்ற பதிவுகள்',
  '{n} of {m} · full list in the app': '{m} இல் {n} · முழு பட்டியல் ஆப்பில் உள்ளது',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    'மொத்தம் {all} இல் சமீபத்திய {shown} காட்டப்படுகின்றன — கீழுள்ள மொத்தங்கள் அனைத்து {all2} க்கும் உரியவை',
  charged: 'கட்டணம் விதிக்கப்பட்டது',
  'paid to you': 'உங்களுக்குச் செலுத்தப்பட்டது',
  'Charged, of these {n}': 'கட்டணம் விதிக்கப்பட்டது, இவற்றில் {n}',
  'Paid to you, of these {n}': 'இவற்றில் உங்களுக்குச் செலுத்தப்பட்டது, {n}',
  'This is not your DOD deposit amount': 'இது உங்கள் DOD டெபாசிட் தொகை அல்ல',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'உங்கள் கணக்கில் {n2}எரிபொருள், டெபாசிட்கள் மற்றும் கார்டு விற்பனையைத் தவிர {n1}. தயவுசெய்து ரிப்போர்ட்டைப் பாருங்கள்.',
  'This code works for {MINUTES} minutes.': 'இந்தக் கோடு {MINUTES} நிமிடங்கள் வேலை செய்யும்.',
  'Do not share this code with anyone.': 'இந்த கோடை யாரிடமும் பகிர வேண்டாம்.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'நீங்கள் கோடு கேட்கவில்லை என்றால், இந்த இ-மெயிலைப் புறக்கணியுங்கள். உங்கள் பாஸ்வேர்டு அப்படியே இருக்கும்.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'சரி, புதியதைப் பதிவு செய்யவில்லை. இப்போது {n1}: {en}.',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'அந்தப் புகார் ஏற்கெனவே மீண்டும் பதிவு செய்யப்படுகிறது. மேலே உள்ள சுருக்கத்தைப் பாருங்கள், அங்கே ஆம் என்று சொல்லுங்கள்.',
  'That question is closed now. Please look at the box above.':
    'அந்தக் கேள்வி இப்போது மூடப்பட்டுவிட்டது. தயவுசெய்து மேலே உள்ள பெட்டியைப் பாருங்கள்.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'உங்கள் ஆம் தாமதமாக வந்தது, அதனால் எதுவும் பதிவு செய்யப்படவில்லை. இன்னும் வேண்டுமானால் மீண்டும் சொல்லுங்கள்.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 நிமிடங்களில் பதில் வரவில்லை, அதனால் எதுவும் பதிவு செய்யப்படவில்லை. இதை இன்னும் விரும்பினால் மீண்டும் சொல்லுங்கள்.',
  XtraPremium: 'எக்ஸ்ட்ராபிரீமியம்',
  'XP petrol': 'XP பெட்ரோல்',
  'Dispenser {label}': 'டிஸ்பென்சர் {label}',
  'Tank {no}': 'டேங்க் {no}',
  'Card machine {s}': 'கார்டு மெஷின் {s}',
  'Dispenser {en}': 'டிஸ்பென்சர் {en}',
  Dispenser: 'டிஸ்பென்சர்',
  Complaint: 'புகார்',
  'Goes to': 'இவருக்குச் செல்கிறது',
  'Which machine': 'எந்த மெஷின்',
  'E-mail to the card machine company': 'கார்டு மெஷின் நிறுவனத்துக்கு இ-மெயில்',
  'We sent it on {en}': '{en} அன்று அனுப்பினோம்',
  'Sent by you on {en}': '{en} அன்று நீங்கள் அனுப்பினீர்கள்',
  'Nozzles not working': 'நோசில்கள் வேலை செய்யவில்லை',
  'Product dip': 'எரிபொருள் டிப்',
  'Sales stopped': 'விற்பனை நிறுத்தப்பட்டது',
  Fuels: 'எரிபொருட்கள்',
  'Dispensers closed': 'டிஸ்பென்சர்கள் மூடப்பட்டுள்ளன',
  'Nozzles closed': 'நோசில்கள் மூடப்பட்டுள்ளன',
  'You said': 'நீங்கள் சொன்னது',
  'If there is a leak or fire risk right now, stop sales first.':
    'இப்போது கசிவு அல்லது தீ ஆபத்து இருந்தால், முதலில் விற்பனையை நிறுத்துங்கள்.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'இது சரியா? நான் பதிவு செய்யலாமா? "ஆம்" என்று எழுதுங்கள் அல்லது பட்டனை அழுத்துங்கள்.',
  'Complaint ready: {en}': 'புகார் தயார்: {en}',
  'Complaint filed again{n1}.': 'புகார் மீண்டும் பதிவு செய்யப்பட்டது{n1}.',
  'Complaint filed{n1}.': 'புகார் பதிவு செய்யப்பட்டது{n1}.',
  'I will tell you as soon as an engineer is on it.':
    'என்ஜினியர் வேலையைத் தொடங்கியவுடன் உங்களுக்குச் சொல்கிறேன்.',
  'Complaint filed{n1}': 'புகார் பதிவு செய்யப்பட்டது{n1}',
  'This complaint is already filed{n1}{n2}.':
    'இந்தப் புகார் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளது{n1}{n2}.',
  'Now: {en}. I am following that one.': 'இப்போது: {en}. அதைத் தொடர்ந்து கவனிக்கிறேன்.',
  'This complaint is already filed': 'இந்தப் புகார் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளது',
  'The complaint could not be filed{n1}': 'புகாரைப் பதிவு செய்ய முடியவில்லை{n1}',
  'The complaint could not be filed': 'புகாரைப் பதிவு செய்ய முடியவில்லை',
  'Engineer {name}{n2} is on it.': 'என்ஜினியர் {name}{n2} இதைப் பார்த்துக் கொண்டிருக்கிறார்.',
  'An engineer is on it.': 'ஒரு என்ஜினியர் இதைப் பார்த்துக் கொண்டிருக்கிறார்.',
  'He is expected within {etaHours} hours.':
    'அவர் {etaHours} மணி நேரத்துக்குள் வருவார் என எதிர்பார்க்கப்படுகிறது.',
  'An engineer is on it': 'ஒரு என்ஜினியர் இதைப் பார்த்துக் கொண்டிருக்கிறார்',
  'The engineer says "{en}" is fixed.': '"{en}" சரிசெய்யப்பட்டுவிட்டதாக என்ஜினியர் சொல்கிறார்.',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'இப்போது வேலை செய்கிறதா? இன்னும் வேலை செய்யவில்லை என்றால், "இல்லை, இன்னும் வேலை செய்யவில்லை" என்பதை அழுத்துங்கள், நான் மீண்டும் திறக்கிறேன்.',
  'Is it working now?': 'இப்போது வேலை செய்கிறதா?',
  'A reminder: is "{en}" working now?': 'நினைவூட்டல்: "{en}" இப்போது வேலை செய்கிறதா?',
  'If there is no answer IndianOil may close it by itself.':
    'பதில் வராவிட்டால் IndianOil தானாகவே இதை மூடக்கூடும்.',
  'Complaint{n1} has not moved': 'புகார்{n1} நகரவில்லை',
  'Complaint closed ({en})': 'புகார் மூடப்பட்டது ({en})',
  'Complaint closed': 'புகார் மூடப்பட்டது',
  'The complaint has been re-opened.': 'புகார் மீண்டும் திறக்கப்பட்டது.',
  'The engineer will come again.': 'என்ஜினியர் மீண்டும் வருவார்.',
  'Complaint re-opened': 'புகார் மீண்டும் திறக்கப்பட்டது',
  'The vendor sent the complaint back{n1}': 'வெண்டர் புகாரைத் திருப்பி அனுப்பினார்{n1}',
  'Complaint sent back': 'புகார் திருப்பி அனுப்பப்பட்டது',
  'IndianOil will do this work itself.': 'இந்த வேலையை IndianOil தானே செய்யும்.',
  'I will keep you posted.': 'தகவல் தெரிவித்துக் கொண்டே இருப்பேன்.',
  "IndianOil's system closed this complaint.": 'IndianOil இன் சிஸ்டம் இந்தப் புகாரை மூடியது.',
  'Tell me if the problem is still there.': 'பிரச்சனை இன்னும் இருந்தால் எனக்குச் சொல்லுங்கள்.',
  'Complaint closed by the system': 'சிஸ்டம் புகாரை மூடியது',
  'Done, we are taking it up now.': 'சரி, இப்போது இதை எடுத்துக் கொள்கிறோம்.',
  'We already know about this one.': 'இதைப் பற்றி எங்களுக்கு ஏற்கெனவே தெரியும்.',
  'That did not go through just now. Please try again in a little while.':
    'அது இப்போது நடக்கவில்லை. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'கார்டு மெஷின் நிறுவனத்துக்கு நினைவூட்டல் இ-மெயில் அனுப்பியுள்ளேன். நீங்கள் நகலில் இருக்கிறீர்கள்.',
  "I do not have the card machine company's address right now.":
    'கார்டு மெஷின் நிறுவனத்தின் முகவரி இப்போது என்னிடம் இல்லை.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'இந்த இ-மெயிலை இப்போது என்னால் அனுப்ப முடியவில்லை. நீங்களே அனுப்பலாம்.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'கார்டு மெஷின் நிறுவனத்துக்கு நீங்கள் நினைவூட்டியதைப் பதிவு செய்தேன். தொடர்ந்து கவனிக்கிறேன்.',
  'Card machine': 'கார்டு மெஷின்',
  Automation: 'ஆட்டோமேஷன்',
  'Other facility': 'மற்ற வசதி',
  'Card (swipe) machine, paper roll, card money':
    'கார்டு (ஸ்வைப்) மெஷின், பேப்பர் ரோல், கார்டு பணம்',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ஆட்டோமேஷன், BOS கம்ப்யூட்டர், டேங்க் புரோப் (ATG), UPS, ரூட்டர்',
  'Dispenser meter, nozzle, motor, display, hose':
    'டிஸ்பென்சர் மீட்டர், நோசில், மோட்டார், டிஸ்ப்ளே, ஹோஸ்',
  'Tank, pipeline, high mast, hoarding, lights':
    'டேங்க், பைப்லைன், ஹை மாஸ்ட், ஹோர்டிங், விளக்குகள்',
  'Card machine vendor': 'கார்டு மெஷின் வெண்டர்',
  'Automation vendor': 'ஆட்டோமேஷன் வெண்டர்',
  'Dispenser company engineer': 'டிஸ்பென்சர் நிறுவன என்ஜினியர்',
  'Card machine fault': 'கார்டு மெஷின் கோளாறு',
  'Paper roll': 'பேப்பர் ரோல்',
  'Money, changes or help': 'பணம், மாற்றங்கள் அல்லது உதவி',
  'Fleet card (XTRAPOWER)': 'ஃப்ளீட் கார்டு (XTRAPOWER)',
  'Card machine not working': 'கார்டு மெஷின் வேலை செய்யவில்லை',
  'Card machine charger problem': 'கார்டு மெஷின் சார்ஜர் பிரச்சனை',
  'Card machine screen problem': 'கார்டு மெஷின் ஸ்கிரீன் பிரச்சனை',
  'Card machine buttons not working': 'கார்டு மெஷின் பட்டன்கள் வேலை செய்யவில்லை',
  'Card machine broken': 'கார்டு மெஷின் உடைந்துவிட்டது',
  'Card machine not getting network': 'கார்டு மெஷினுக்கு நெட்வொர்க் கிடைக்கவில்லை',
  'Cards not being accepted': 'கார்டுகள் ஏற்கப்படவில்லை',
  'Card machine slip not printing': 'கார்டு மெஷின் ஸ்லிப் பிரின்ட் ஆகவில்லை',
  'Card machine software problem': 'கார்டு மெஷின் சாஃப்ட்வேர் பிரச்சனை',
  'Card machine locked': 'கார்டு மெஷின் லாக் ஆகிவிட்டது',
  'Paper roll stuck or print faint': 'பேப்பர் ரோல் சிக்கிக்கொண்டது அல்லது பிரின்ட் மங்கலாக உள்ளது',
  'Card machine charger or accessories lost':
    'கார்டு மெஷின் சார்ஜர் அல்லது உபகரணங்கள் தொலைந்துவிட்டன',
  'Card machine broken or stolen': 'கார்டு மெஷின் உடைந்தது அல்லது திருடப்பட்டது',
  'Paper rolls needed': 'பேப்பர் ரோல்கள் தேவை',
  'Card settlement problem': 'கார்டு செட்டில்மென்ட் பிரச்சனை',
  'Card money received does not match': 'கிடைத்த கார்டு பணம் பொருந்தவில்லை',
  'A card sale is missing from the settlement':
    'செட்டில்மென்ட்டில் ஒரு கார்டு விற்பனை விடுபட்டுள்ளது',
  'Card money not received by the next day': 'கார்டு பணம் அடுத்த நாள் வரை கிடைக்கவில்லை',
  'Change the bank account for card settlement':
    'கார்டு செட்டில்மென்ட்டுக்கான வங்கிக் கணக்கை மாற்றுங்கள்',
  'Change the registered mobile number': 'பதிவு செய்த மொபைல் எண்ணை மாற்றுங்கள்',
  'Change the registered email': 'பதிவு செய்த இமெயிலை மாற்றுங்கள்',
  'Change of ownership': 'உரிமையாளர் மாற்றம்',
  'Training on the card machine': 'கார்டு மெஷின் பயிற்சி',
  'Help with the card machine': 'கார்டு மெஷினுக்கு உதவி',
  'XTRAPOWER card activation problem': 'XTRAPOWER கார்டு ஆக்டிவேஷன் பிரச்சனை',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER பேட்ச் செட்டில்மென்ட் பிரச்சனை',
  'XTRAPOWER transaction problem': 'XTRAPOWER டிரான்சாக்ஷன் பிரச்சனை',
  'Other XTRAPOWER problem': 'மற்ற XTRAPOWER பிரச்சனை',
  'Dispenser stuck in auto mode': 'டிஸ்பென்சர் ஆட்டோ மோடில் சிக்கிக்கொண்டது',
  'FCC (automation main unit) not working': 'FCC (ஆட்டோமேஷன் முதன்மை யூனிட்) வேலை செய்யவில்லை',
  'UPS battery backup problem': 'UPS பேட்டரி பேக்கப் பிரச்சனை',
  'Both UPS down': 'இரண்டு UPS-உம் செயலிழந்தன',
  'UPS keeps restarting': 'UPS தொடர்ந்து மறுதொடக்கம் ஆகிறது',
  'Price not updating on any dispenser': 'எந்த டிஸ்பென்சரிலும் விலை புதுப்பிக்கப்படவில்லை',
  'Price on all dispensers differs from automation':
    'அனைத்து டிஸ்பென்சர்களிலும் விலை ஆட்டோமேஷனில் உள்ளதிலிருந்து வேறுபடுகிறது',
  'Dispenser not giving fuel in auto mode': 'ஆட்டோ மோடில் டிஸ்பென்சர் எரிபொருள் தரவில்லை',
  'Totaliser reading differs from automation': 'டோட்டலைசர் ரீடிங் ஆட்டோமேஷனிலிருந்து வேறுபடுகிறது',
  'Price not updating on a dispenser': 'ஒரு டிஸ்பென்சரில் விலை புதுப்பிக்கப்படவில்லை',
  'Dispenser price differs from automation':
    'டிஸ்பென்சர் விலை ஆட்டோமேஷனில் உள்ளதிலிருந்து வேறுபடுகிறது',
  'Probe not working on any tank': 'எந்த டேங்கிலும் புரோப் வேலை செய்யவில்லை',
  'Wrong readings on all tanks': 'எல்லா டேங்குகளிலும் தவறான ரீடிங்',
  'Wrong tank reading': 'தவறான டேங்க் ரீடிங்',
  'Tank probe not working': 'டேங்க் புரோப் வேலை செய்யவில்லை',
  'ATG works but readings do not reach the BOS computer':
    'ATG வேலை செய்கிறது ஆனால் அளவீடுகள் BOS கம்ப்யூட்டருக்குச் செல்லவில்லை',
  'ATG console screen is blank': 'ATG கன்சோல் ஸ்கிரீன் காலியாக உள்ளது',
  'ATG console not working': 'ATG கன்சோல் வேலை செய்யவில்லை',
  'Automation software not opening': 'ஆட்டோமேஷன் சாப்ட்வேர் திறக்கவில்லை',
  'BOS computer not working': 'BOS கம்ப்யூட்டர் வேலை செய்யவில்லை',
  'FCC communication failure alarm in BOS': 'BOS-இல் FCC தொடர்பு தோல்வி அலாரம்',
  'FCC keeps rebooting': 'FCC தொடர்ந்து ரீபூட் ஆகிறது',
  'Monitor not working': 'மானிட்டர் வேலை செய்யவில்லை',
  'Cannot mark testing in automation': 'ஆட்டோமேஷனில் டெஸ்டிங்கைக் குறிக்க முடியவில்லை',
  'Internet dongle not working': 'இன்டர்நெட் டாங்கிள் வேலை செய்யவில்லை',
  'Router not working': 'ரூட்டர் வேலை செய்யவில்லை',
  'Totaliser readings on all dispensers differ from automation':
    'எல்லா டிஸ்பென்சர்களிலும் டோட்டலைசர் ரீடிங் ஆட்டோமேஷனிலிருந்து வேறுபடுகிறது',
  'Dispenser RFID tag reader with display not connecting':
    'டிஸ்ப்ளே உள்ள டிஸ்பென்சர் RFID டேக் ரீடர் இணையவில்லை',
  'Tanker delivery recorded wrongly': 'டேங்கர் டெலிவரி தவறாகப் பதிவானது',
  'Invoice not available for the TT receipt entry': 'TT ரசீது பதிவுக்கு இன்வாய்ஸ் கிடைக்கவில்லை',
  'Hand-held tag reader not working': 'கையடக்க டேக் ரீடர் வேலை செய்யவில்லை',
  'Nozzle tag reader not working': 'நோசில் டேக் ரீடர் வேலை செய்யவில்லை',
  'Wrong date or time in BOS/FCC': 'BOS/FCC-யில் தவறான தேதி அல்லது நேரம்',
  'Wrong master data in automation': 'ஆட்டோமேஷனில் தவறான மாஸ்டர் டேட்டா',
  'Dispenser totaliser mismatch': 'டிஸ்பென்சர் டோட்டலைசர் பொருந்தவில்லை',
  'New tank not connected to automation': 'புதிய டேங்க் ஆட்டோமேஷனுடன் இணைக்கப்படவில்லை',
  'Payment or loyalty not working from automation data':
    'ஆட்டோமேஷன் தரவிலிருந்து பேமெண்ட் அல்லது லாயல்டி வேலை செய்யவில்லை',
  'Keyboard not working': 'கீபோர்டு வேலை செய்யவில்லை',
  'Mouse not working': 'மவுஸ் வேலை செய்யவில்லை',
  "Data not reaching IndianOil's server": 'டேட்டா IndianOil சர்வருக்குச் சென்றடையவில்லை',
  'Thermal printer print not visible': 'தெர்மல் பிரிண்டர் பிரிண்ட் தெரியவில்லை',
  'Printer display not working': 'பிரிண்டர் டிஸ்ப்ளே வேலை செய்யவில்லை',
  'Printer keypad not working': 'பிரிண்டர் கீபேட் வேலை செய்யவில்லை',
  'Printer paper jammed': 'பிரிண்டரில் பேப்பர் சிக்கிக்கொண்டது',
  'Printer keeps restarting': 'பிரிண்டர் தொடர்ந்து மறுதொடக்கம் ஆகிறது',
  'Thermal printer not working': 'தெர்மல் பிரிண்டர் வேலை செய்யவில்லை',
  'One UPS down': 'ஒரு UPS செயலிழந்தது',
  'All dispensers stuck in auto mode': 'எல்லா டிஸ்பென்சர்களும் ஆட்டோ மோடில் சிக்கிக்கொண்டன',
  Meter: 'மீட்டர்',
  'Pump and motor': 'பம்ப் மற்றும் மோட்டார்',
  'Reading and display': 'ரீடிங் மற்றும் டிஸ்ப்ளே',
  'Nozzle, hose, printer': 'நோசில், ஹோஸ், பிரிண்டர்',
  Vigilance: 'விஜிலன்ஸ்',
  'Excess delivery': 'அதிகப்படியான டெலிவரி',
  'Short delivery': 'குறைவான டெலிவரி',
  'Slow delivery': 'மெதுவான டெலிவரி',
  'Meter variation': 'மீட்டர் வேறுபாடு',
  'Leak from the meter dome seal': 'மீட்டர் டோம் சீலிலிருந்து கசிவு',
  'Leak at the meter inlet': 'மீட்டர் இன்லெட்டில் கசிவு',
  'Re-calibration needed': 'மறு கேலிபிரேஷன் தேவை',
  'Meter O-ring swollen': 'மீட்டர் ஓ-ரிங் வீங்கிவிட்டது',
  'Other meter problem': 'மற்ற மீட்டர் பிரச்சனை',
  'Pump not drawing fuel': 'பம்ப் எரிபொருளை இழுக்கவில்லை',
  'Inlet filter clogged': 'இன்லெட் ஃபில்டர் அடைத்துக்கொண்டது',
  'Pump rotor jammed': 'பம்ப் ரோட்டர் சிக்கிக்கொண்டது',
  'Pump bush worn out': 'பம்ப் புஷ் தேய்ந்துவிட்டது',
  'Carbon blades worn out': 'கார்பன் பிளேடுகள் தேய்ந்துவிட்டன',
  'Strange noise from the pump': 'பம்பிலிருந்து வித்தியாசமான சத்தம்',
  'Leak from the filter cover': 'ஃபில்டர் கவரிலிருந்து கசிவு',
  'Micro switch problem': 'மைக்ரோ ஸ்விட்ச் பிரச்சனை',
  'Toggle switch problem': 'டாகிள் ஸ்விட்ச் பிரச்சனை',
  '2T dosing pump problem': '2T டோசிங் பம்ப் பிரச்சனை',
  'Fuel overflowing through the vent': 'வென்ட் வழியாக எரிபொருள் வழிகிறது',
  'Water entered the motor': 'மோட்டாரில் தண்ணீர் புகுந்தது',
  'Motor burnt': 'மோட்டார் எரிந்துவிட்டது',
  'Motor overheating': 'மோட்டார் அதிகமாகச் சூடாகிறது',
  'Relay failure': 'ரிலே செயலிழப்பு',
  'MCB problem or tripping': 'MCB பிரச்சனை அல்லது ட்ரிப் ஆகிறது',
  'Other pump unit problem': 'மற்ற பம்ப் யூனிட் பிரச்சனை',
  'Decimal point jumping on the display': 'டிஸ்ப்ளேயில் தசம புள்ளி தாவுகிறது',
  'Register display not working': 'ரெஜிஸ்டர் டிஸ்ப்ளே வேலை செய்யவில்லை',
  'Register card failure': 'ரெஜிஸ்டர் கார்டு பழுது',
  'Totaliser not working': 'டோட்டலைசர் வேலை செய்யவில்லை',
  'Short circuit': 'ஷார்ட் சர்க்யூட்',
  'Motherboard failure': 'மதர்போர்டு பழுது',
  'Other register problem': 'மற்ற ரெஜிஸ்டர் பிரச்சனை',
  'Nozzle trigger hard to press': 'நோசில் டிரிக்கரை அழுத்துவது கடினமாக உள்ளது',
  'Auto nozzle problem': 'ஆட்டோ நோசில் பிரச்சனை',
  'Nozzle or spout leaking': 'நோசில் அல்லது ஸ்பவுட்டில் கசிவு',
  'Spout damaged': 'ஸ்பவுட் சேதமடைந்துள்ளது',
  'Auto cut-off not working': 'ஆட்டோ கட்-ஆஃப் வேலை செய்யவில்லை',
  'Breakaway coupling problem': 'பிரேக்அவே கப்ளிங் பிரச்சனை',
  'Hose pipe damaged': 'ஹோஸ் பைப் சேதமடைந்துள்ளது',
  'Other nozzle or hose problem': 'மற்ற நோசில் அல்லது ஹோஸ் பிரச்சனை',
  'Dispenser printer not working': 'டிஸ்பென்சர் பிரிண்டர் வேலை செய்யவில்லை',
  'Print button not working': 'பிரிண்ட் பட்டன் வேலை செய்யவில்லை',
  'Dispenser printer paper jammed': 'டிஸ்பென்சர் பிரிண்டரில் பேப்பர் சிக்கியுள்ளது',
  'Print not visible on paper': 'பேப்பரில் பிரிண்ட் தெரியவில்லை',
  'Printout incomplete or wrong': 'பிரிண்ட்அவுட் முழுமையாக இல்லை அல்லது தவறாக உள்ளது',
  'Pump inspection by vigilance or QRC': 'விஜிலன்ஸ் அல்லது QRC மூலம் பெட்ரோல் பங்க் ஆய்வு',
  'Civil or electrical work for automation': 'ஆட்டோமேஷனுக்கான சிவில் அல்லது எலக்ட்ரிக்கல் வேலை',
  'Dispenser electrical or pipeline': 'டிஸ்பென்சர் எலக்ட்ரிக்கல் அல்லது பைப்லைன்',
  'High mast': 'ஹை மாஸ்ட்',
  Hoarding: 'ஹோர்டிங்',
  'Monolith or unipole': 'மோனோலித் அல்லது யூனிபோல்',
  Pipeline: 'பைப்லைன்',
  'Storage tank': 'ஸ்டோரேஜ் டேங்க்',
  'CNG maintenance work': 'CNG பராமரிப்பு வேலை',
  'Dispenser electrical fault': 'டிஸ்பென்சர் மின் கோளாறு',
  'Dispenser pipeline fault': 'டிஸ்பென்சர் பைப்லைன் கோளாறு',
  'Other dispenser problem': 'மற்ற டிஸ்பென்சர் பிரச்சனை',
  'Electrical audit compliance': 'எலக்ட்ரிக்கல் ஆடிட் இணக்கம்',
  'High mast panel damaged': 'ஹை மாஸ்ட் பேனல் சேதமடைந்துள்ளது',
  'Other high mast problem': 'மற்ற ஹை மாஸ்ட் பிரச்சனை',
  'Hoarding structure damaged': 'ஹோர்டிங் அமைப்பு சேதமடைந்துள்ளது',
  'Hoarding lights faulty': 'ஹோர்டிங் விளக்குகளில் கோளாறு',
  'Other hoarding problem': 'மற்ற ஹோர்டிங் பிரச்சனை',
  'Monolith lights not working': 'மோனோலித் விளக்குகள் எரியவில்லை',
  'Monolith vinyl faded': 'மோனோலித் வினைல் நிறம் மங்கியுள்ளது',
  'Monolith panels damaged': 'மோனோலித் பேனல்கள் சேதமடைந்துள்ளன',
  'Monolith granite pedestal damaged': 'மோனோலித் கிரானைட் பீடம் சேதமடைந்துள்ளது',
  'Other monolith problem': 'மற்ற மோனோலித் பிரச்சனை',
  'Product pipeline leaking': 'பிராடக்ட் பைப்லைனில் கசிவு',
  'Pipeline not drawing fuel': 'பைப்லைன் எரிபொருளை இழுக்கவில்லை',
  'Check valve faulty': 'செக் வால்வில் கோளாறு',
  'Other pipeline problem': 'மற்ற பைப்லைன் பிரச்சனை',
  'Water entering the tank': 'டேங்க்கில் தண்ணீர் நுழைகிறது',
  'Camlock coupling missing': 'கேம்லாக் கப்ளிங் இல்லை',
  'Camlock coupling leaking': 'கேம்லாக் கப்ளிங்கில் கசிவு',
  'Earthing or bonding faulty': 'எர்த்திங் அல்லது பாண்டிங்கில் கோளாறு',
  'Vent pipe choked': 'வென்ட் பைப் அடைபட்டுள்ளது',
  'Manhole chambers damaged': 'மேன்ஹோல் சேம்பர்கள் சேதமடைந்துள்ளன',
  'Other tank problem': 'மற்ற டேங்க் பிரச்சனை',
  'Another fuel': 'வேறு எரிபொருள்',
  'Complaint filed': 'புகார் பதிவு செய்யப்பட்டது',
  'Engineer assigned': 'இன்ஜினியர் நியமிக்கப்பட்டார்',
  'Engineer says fixed': 'சரிசெய்யப்பட்டது என்று இன்ஜினியர் கூறுகிறார்',
  'I am asking a few things': 'நான் சில விஷயங்களைக் கேட்கிறேன்',
  'Waiting for your yes': 'உங்கள் ஆம் என்ற பதிலுக்காகக் காத்திருக்கிறோம்',
  'Filing the complaint': 'புகாரைப் பதிவு செய்கிறோம்',
  'Filed, waiting for an engineer': 'பதிவு செய்யப்பட்டது, இன்ஜினியருக்காகக் காத்திருக்கிறோம்',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil ஒப்புதல் அளித்தது, இன்ஜினியருக்காகக் காத்திருக்கிறோம்',
  'Engineer says it is fixed': 'சரிசெய்யப்பட்டது என்று இன்ஜினியர் கூறுகிறார்',
  'Sending your answer': 'உங்கள் பதிலை அனுப்புகிறோம்',
  'Re-opened, the engineer will come again': 'மீண்டும் திறக்கப்பட்டது, இன்ஜினியர் மீண்டும் வருவார்',
  'Sent back by the vendor, our team is looking':
    'வெண்டர் திருப்பி அனுப்பிவிட்டார், எங்கள் டீம் பார்த்துக் கொண்டிருக்கிறது',
  'Closed by the system': 'சிஸ்டத்தால் மூடப்பட்டது',
  'You left it': 'நீங்கள் இதை விட்டுவிட்டீர்கள்',
  'Your yes ran out, not filed': 'உங்கள் ஆம் என்ற பதில் காலாவதியாகிவிட்டது, பதிவு செய்யப்படவில்லை',
  'Could not be filed, our team is looking':
    'பதிவு செய்ய முடியவில்லை, எங்கள் டீம் பார்த்துக் கொண்டிருக்கிறது',
  'Checking whether it was filed': 'பதிவு செய்யப்பட்டதா என்று சரிபார்க்கிறோம்',
  'Already filed': 'ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது',
  'Checking where it stands': 'தற்போதைய நிலையைச் சரிபார்க்கிறோம்',
  'Dispensers and automation': 'டிஸ்பென்சர்கள் மற்றும் ஆட்டோமேஷன்',
  'Tanks, probes and ATG': 'டேங்க்குகள், புரோப்கள் மற்றும் ATG',
  'Computer, UPS, internet, printer': 'கம்ப்யூட்டர், UPS, இன்டர்நெட், பிரிண்டர்',
  'Wrong data or readings': 'தவறான தரவு அல்லது ரீடிங்குகள்',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'டெஸ்ட் ரன்: படிவம் நிரப்பப்பட்டு சரிபார்க்கப்பட்டது, அனைத்தும் சரியாக உள்ளது, ஆனால் இன்னும் IndianOil க்கு அனுப்பப்படவில்லை',
  'What is the problem with?': 'பிரச்சனை எதில் உள்ளது?',
  'Which card machine?': 'எந்த கார்டு மெஷின்?',
  'Which dispenser?': 'எந்த டிஸ்பென்சர்?',
  'Which tank?': 'எந்த டேங்க்?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'டேங்கில் பொருளின் டிப் எவ்வளவு? டிப் ராடால் அளந்து எனக்குச் சொல்லுங்கள் (mm இல்).',
  'And the water dip? (in mm, 0 if there is no water)':
    'தண்ணீர் டிப் எவ்வளவு? (mm இல், தண்ணீர் இல்லை என்றால் 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'அந்த டிஸ்பென்சரில் மொத்தம் எத்தனை நோசில்கள் உள்ளன? (எண்ணை எழுதுங்கள்)',
  'How many nozzles are not working?': 'எத்தனை நோசில்கள் வேலை செய்யவில்லை?',
  'Has this stopped sales?': 'இதனால் விற்பனை நின்றுவிட்டதா?',
  'Which fuel is not being sold? (pick one or more)':
    'எந்த எரிபொருள் விற்கப்படவில்லை? (ஒன்று அல்லது பலவற்றைத் தேர்ந்தெடுங்கள்)',
  'How many dispensers are closed?': 'எத்தனை டிஸ்பென்சர்கள் மூடப்பட்டுள்ளன?',
  'Send it for me': 'எனக்காக அனுப்புங்கள்',
  'Your e-mail is copied in': 'உங்களுக்கும் இ-மெயிலின் நகல் அனுப்பப்படும்',
  "I'll send it myself": 'நானே அனுப்புகிறேன்',
  'I write the mail, you just send it': 'மெயிலை நான் எழுதுகிறேன், நீங்கள் அனுப்புங்கள்',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'எங்கள் இ-மெயில் ஏற்கெனவே சென்றிருக்கலாம்: மெயில் சர்வர் பதிலளிக்கவில்லை. நீங்கள் நகலில் இருக்கிறீர்கள், முதலில் உங்கள் இன்பாக்ஸைப் பாருங்கள். அங்கு இல்லை என்றால், நீங்களே அனுப்புங்கள்; அதை நாங்கள் உங்களுக்காக எழுதித் தருகிறோம்.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'இப்போது எங்களால் இ-மெயிலை அனுப்ப முடியவில்லை. நீங்களே அனுப்பலாம்; அதை நாங்கள் உங்களுக்காக எழுதித் தருகிறோம்.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'இதைப் பற்றி கார்டு மெஷின் நிறுவனத்துக்கு முதலில் இ-மெயில் அனுப்ப வேண்டும் என்று IndianOil கேட்கிறது. அதை எப்படி அனுப்பலாம்?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'முழு இ-மெயில் கீழே உள்ளது. நீங்கள் அனுப்பியதும் எங்களுக்குச் சொல்லுங்கள்: அனுப்பிவிட்டீர்களா?',
  'Yes, sent today': 'ஆம், இன்று அனுப்பினேன்',
  'Yes, on another day': 'ஆம், வேறொரு நாளில் அனுப்பினேன்',
  'Which day did you send it?': 'எந்த நாளில் அனுப்பினீர்கள்?',
  Yesterday: 'நேற்று',
  'How many nozzles are closed in all?': 'மொத்தம் எத்தனை நோசில்கள் மூடப்பட்டுள்ளன?',
  'What should change?': 'என்ன மாற்ற வேண்டும்?',
  'Add something': 'ஏதாவது சேர்க்கவும்',
  'What should I add? Write it here.': 'நான் என்ன சேர்க்க வேண்டும்? இங்கே எழுதுங்கள்.',
  'What is still wrong?': 'இன்னும் என்ன தவறாக உள்ளது?',
  'Same problem again': 'அதே பிரச்சனை மீண்டும்',
  'Better, but not fully fixed': 'முன்பை விட நன்றாக உள்ளது, ஆனால் முழுமையாகச் சரியாகவில்லை',
  'No engineer came': 'எந்த இன்ஜினியரும் வரவில்லை',
  'File a new one anyway': 'ஆனாலும் புதிதாகப் பதிவு செய்யுங்கள்',
  'Leave it': 'விட்டுவிடுங்கள்',
  'Yes, reopen it': 'ஆம், மீண்டும் திறங்கள்',
  'I will file the same complaint again, with the same details':
    'அதே விவரங்களுடன் அதே புகாரை நான் மீண்டும் பதிவு செய்கிறேன்',
  'IndianOil will be told it is not fixed':
    'இது சரியாகவில்லை என்று IndianOil க்குத் தெரிவிக்கப்படும்',
  'No, leave it': 'இல்லை, விட்டுவிடுங்கள்',
  'Remind the card-machine company': 'கார்டு மெஷின் நிறுவனத்துக்கு நினைவூட்டுங்கள்',
  'Tell us': 'எங்களுக்குச் சொல்லுங்கள்',
  "I'll wait": 'நான் காத்திருக்கிறேன்',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'எங்கள் நினைவூட்டல் இ-மெயில் ஏற்கெனவே சென்றிருக்கலாம்: மெயில் சர்வர் பதிலளிக்கவில்லை. நீங்கள் நகலில் இருக்கிறீர்கள், முதலில் உங்கள் இன்பாக்ஸைப் பாருங்கள். அங்கு இல்லை என்றால், நீங்களே அனுப்புங்கள்; அதை நாங்கள் உங்களுக்காக எழுதித் தருகிறோம்.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'இப்போது எங்களால் நினைவூட்டல் இ-மெயிலை அனுப்ப முடியவில்லை. நீங்களே அனுப்பலாம்; அதை நாங்கள் உங்களுக்காக எழுதித் தருகிறோம்.',
  'How should the reminder e-mail to the card machine company be sent?':
    'கார்டு மெஷின் நிறுவனத்துக்கான நினைவூட்டல் இ-மெயிலை எப்படி அனுப்பலாம்?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'நினைவூட்டல் இ-மெயில் கீழே உள்ளது. நீங்கள் அனுப்பியதும் எங்களுக்குச் சொல்லுங்கள்: அனுப்பிவிட்டீர்களா?',
  'Yes, I sent it': 'ஆம், அனுப்பிவிட்டேன்',
  'Checking your machines…': 'உங்கள் மெஷின்களைச் சரிபார்க்கிறோம்…',
  'What is wrong?': 'என்ன பிரச்சனை?',
  'Something else': 'வேறு ஏதோ',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    '{n1} ({en}){n3} சரிசெய்யப்பட்டுவிட்டது என்று இன்ஜினியர் சொல்கிறார், நீங்கள் இன்னும் உறுதிப்படுத்தவில்லை. அது இன்னும் வேலை செய்யவில்லையா?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'புகார்{num} ({en}) {days} நாட்களாக எந்த மாற்றமும் இல்லை. IndianOil இதை இன்னும் இவ்வாறு காட்டுகிறது: {en2}.',
  'Attach a photo of a cancelled cheque': 'ரத்து செய்யப்பட்ட செக்கின் போட்டோவை இணையுங்கள்',
  'Attach a screenshot or photo of the missing transaction':
    'வராத பரிவர்த்தனையின் ஸ்கிரீன்ஷாட் அல்லது போட்டோவை இணையுங்கள்',
  ' {eta} hours promised.': ' {eta} மணி நேரம் என்று உறுதி அளிக்கப்பட்டுள்ளது.',
  'Engineer {name} is on it.{en}': 'இன்ஜினியர் {name} இதைப் பார்த்துக் கொண்டிருக்கிறார்.{en}',
  'Already filed, number {number}': 'ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளது, எண் {number}',
  'Not fixed, so it was filed again': 'சரியாகவில்லை, அதனால் மீண்டும் பதிவு செய்யப்பட்டது',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'மாக் டிரில் ரிப்போர்ட்டுக்கு, நீங்கள் பயிற்சி செய்த அவசரநிலையைக் கீழே தேர்ந்தெடுத்து 2 போட்டோக்களை அனுப்புங்கள். மீதியை நாங்கள் நிரப்புவோம்.',
  'Please send the mock drill report': 'தயவுசெய்து மாக் டிரில் ரிப்போர்ட்டை அனுப்புங்கள்',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'மாக் டிரில் ரிப்போர்ட்டுக்கு 2 போட்டோக்களை அனுப்புங்கள், மீதியை நாங்கள் நிரப்புவோம்',
  'Please send the mock drill photos again. {reason}':
    'தயவுசெய்து மாக் டிரில் போட்டோக்களை மீண்டும் அனுப்புங்கள். {reason}',
  'Please send the mock drill photos again':
    'தயவுசெய்து மாக் டிரில் போட்டோக்களை மீண்டும் அனுப்புங்கள்',
  'The mock drill photos need to be sent again, please open the chat':
    'மாக் டிரில் போட்டோக்களை மீண்டும் அனுப்ப வேண்டும், தயவுசெய்து சாட்டைத் திறங்கள்',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'உங்கள் மாக் டிரில் ரிப்போர்ட் எங்களுக்குக் கிடைத்தது. போட்டோக்களைச் சரிபார்த்துக் கொண்டிருக்கிறோம், அதன் பிறகு IndianOil போர்ட்டலில் பதிவு செய்வோம்.',
  'We have your mock drill report': 'உங்கள் மாக் டிரில் ரிப்போர்ட் எங்களுக்குக் கிடைத்தது',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'மாக் டிரில் ரிப்போர்ட்டை IndianOil போர்ட்டலில் பதிவு செய்துவிட்டோம். இப்போது Field Officer இன் ஒப்புதலுக்காகக் காத்திருக்கிறோம்.',
  'We filed the mock drill report': 'மாக் டிரில் ரிப்போர்ட்டைப் பதிவு செய்தோம்',
  'We filed your mock drill report on the IndianOil portal':
    'உங்கள் மாக் டிரில் ரிப்போர்ட்டை IndianOil போர்ட்டலில் பதிவு செய்தோம்',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'நல்ல செய்தி: Kavach Shuruaat க்கான கட்டணம் நீக்கப்பட்டுள்ளது, எங்கள் சேவைகளை நீங்கள் பயன்படுத்தலாம். இது குறைந்த காலத்துக்கான சிறப்பு விற்பனை, எனவே உங்கள் கேள்விகளை இங்கே விருப்பம்போல் கேளுங்கள். செலுத்த வேண்டியது எதுவும் இல்லை.',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat க்கான கட்டணம் நீக்கப்பட்டுள்ளது',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'பேமெண்ட் பெறப்பட்டது, நன்றி. உங்கள் Kavach Shuruaat திட்டம் {day} வரை செயலில் உள்ளது. இப்போதே உங்கள் முதல் கேள்வியைக் கேளுங்கள்.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' அது உங்களுக்கு வந்து சேரவில்லை என்றால், ஆப்பிலிருந்து மீண்டும் கேட்கலாம்.',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'புதிய {en} பாஸ்வேர்டை கீழே உள்ள பெட்டியில் உள்ளிடுங்கள் — அது சாட்டில் ஒருபோதும் காட்டப்படாது.',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} உடன் உங்கள் {en2} லாகினையும் நிரப்புங்கள் (IndianOil இன் Business Login) — ஒரு வேலைக்கு அது எங்களுக்குத் தேவை.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'உங்கள் பெட்ரோல் பங்கில் ஒரு வேலைக்கு உங்கள் {en} லாகின் (IndianOil இன் Business Login) எங்களுக்குத் தேவை. அதைக் கீழே உள்ள பெட்டியில் நிரப்புங்கள் — அது சாட்டில் ஒருபோதும் காட்டப்படாது. பாஸ்வேர்டு நினைவில் இல்லையா? "Forgot password?" ஐ அழுத்துங்கள் — பதிவு செய்யப்பட்ட மொபைலுக்கு OTP வரும்.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'உங்கள் பழைய {en} பாஸ்வேர்டு இனி வேலை செய்யாது — அது மாற்றப்பட்டிருக்கலாம். புதியதைக் கீழே உள்ள பெட்டியில் உள்ளிடுங்கள்.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'உங்கள் சேவைகளை இயக்க எங்களுக்கு உங்கள் {en} லாகின் தேவை. அதைக் கீழே உள்ள பெட்டியில் நிரப்புங்கள் — அது சாட்டில் ஒருபோதும் காட்டப்படாது.',
  'Please add your {slash} login': 'தயவுசெய்து உங்கள் {slash} லாகினைச் சேர்க்கவும்',
  'We need your {slash} login': 'எங்களுக்கு உங்கள் {slash} லாகின் தேவை',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'உங்கள் {name} லாகின் கிடைத்தது, நன்றி. நாங்கள் கேட்ட வேலைக்கு அதைப் பயன்படுத்துவோம்.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'உங்கள் {name} லாகின் கிடைத்தது, நன்றி. உங்கள் சேவைகளின் வேலையைச் செய்ய அதைப் பயன்படுத்துவோம்.',
  'We got your {name} login': 'உங்கள் {name} லாகின் எங்களுக்குக் கிடைத்தது',
  'We entered your {name} login for you.': 'உங்கள் {name} லாகினை நாங்கள் உங்களுக்காக உள்ளிட்டோம்.',
  'We entered your {name} login': 'உங்கள் {name} லாகினை நாங்கள் உள்ளிட்டோம்',
  'We tried your {name} login and it works.':
    'உங்கள் {name} லாகினை முயற்சி செய்தோம், அது வேலை செய்கிறது.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'உங்கள் {name} லாகின் வேலை செய்யவில்லை. தயவுசெய்து ID மற்றும் பாஸ்வேர்டைச் சரிபார்த்து மீண்டும் உள்ளிடுங்கள்.',
  'Your {name} login works': 'உங்கள் {name} லாகின் வேலை செய்கிறது',
  'Your {name} login did not work': 'உங்கள் {name} லாகின் வேலை செய்யவில்லை',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil உங்கள் பதிவு செய்யப்பட்ட மொபைலுக்கு அல்லது இ-மெயிலுக்குப் புதிய {name} பாஸ்வேர்டை அனுப்பியுள்ளது. அது வந்ததும் லாகின் பெட்டியில் உள்ளிடுங்கள்.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'புதிய {name} பாஸ்வேர்டுக்காக IndianOil இடம் கேட்டுள்ளோம். அது உங்கள் பதிவு செய்யப்பட்ட மொபைலுக்கு அல்லது இ-மெயிலுக்கு வந்தால், லாகின் பெட்டியில் உள்ளிடுங்கள்.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'அந்த {name} யூசர் ID ஐ IndianOil அடையாளம் காணவில்லை. லாகின் பெட்டியில் ID ஐ (உங்கள் வெண்டர் SAP கோடு) சரிபார்த்து மீண்டும் முயலுங்கள்.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'உங்கள் {name} பாஸ்வேர்டை இப்போது எங்களால் மீட்டமைக்க முடியவில்லை. தயவுசெய்து சிறிது நேரம் கழித்து லாகின் பெட்டியிலிருந்து மீண்டும் முயலுங்கள்.',
  'A new {name} password was sent': 'புதிய {name} பாஸ்வேர்டு அனுப்பப்பட்டது',
  'We asked IndianOil for a new {name} password':
    'புதிய {name} பாஸ்வேர்டுக்காக IndianOil இடம் கேட்டோம்',
  '{name} password was not reset': '{name} பாஸ்வேர்டு மீட்டமைக்கப்படவில்லை',
  'Stopped: {byName} saved the new password in the box instead.':
    'நிறுத்தப்பட்டது: {byName} புதிய பாஸ்வேர்டை அதற்குப் பதிலாகப் பெட்டியில் சேமித்தார்.',
  "This tank's gauge is not sending readings to IRAS":
    'இந்த டேங்க்கின் கேஜ் IRAS க்கு ரீடிங் அனுப்பவில்லை',
  '{enWindows} missed': '{enWindows} தவறவிடப்பட்டன',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'இன்னும் {n1} மணி நேரத்தில் ({START_IN_MINUTES} நிமிடங்களில் தொடங்கும்)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'ஆதார் எண்ணுக்கு 12 இலக்கங்கள் உண்டு. தயவுசெய்து முழு எண்ணையும் மீண்டும் எழுதுங்கள்.',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 இலக்க மொபைல் எண்ணை எழுதுங்கள், எ.கா. 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'பிறந்த தேதியை 15/08/1990 போல எழுதுங்கள், அல்லது மேலே தேர்ந்தெடுங்கள்.',
  'Type the full e-mail, e.g. name@gmail.com.': 'முழு இ-மெயிலை எழுதுங்கள், எ.கா. name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'வேலை நடக்கும்போது இருக்கும் நபருக்கு 18 வயது அல்லது அதற்கு மேல் இருக்க வேண்டும். தயவுசெய்து சரியான பிறந்த தேதியை எழுதுங்கள்.',
  'That photo did not work ({n1}). Please send it again.':
    'அந்த போட்டோ வேலை செய்யவில்லை ({n1}). தயவுசெய்து மீண்டும் அனுப்புங்கள்.',
  'Work permit': 'பணி அனுமதி',
  'Check the permit details': 'பர்மிட் விவரங்களைச் சரிபாருங்கள்',
  'Permit {number} issued': 'பர்மிட் {number} வழங்கப்பட்டது',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'இன்ஜினியரின் நிறுவன வெண்டர் கோடை அனுப்புங்கள் (10 இலக்க எண் — அது இன்ஜினியரிடம் இருக்கிறது).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'அந்த கோடு கொண்ட நிறுவனம் SDMS இல் இல்லை. இன்ஜினியரிடம் மீண்டும் கேட்டு அனுப்புங்கள்.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'இன்ஜினியர் என்ன வேலை செய்வார்? உங்கள் சொந்த வார்த்தைகளில் எழுதுங்கள் — எ.கா. "டிஸ்பென்சர் 2 ஐ பழுது பார்ப்பது".',
  'Which of these is the work?': 'இவற்றில் எது அந்த வேலை?',
  'Which complaint is this work for?': 'இந்த வேலை எந்த புகாருக்கானது?',
  'Which engineer has come?': 'எந்த இன்ஜினியர் வந்திருக்கிறார்?',
  'Who from the pump will be present during the work?':
    'வேலை நடக்கும்போது பெட்ரோல் பங்க் சார்பில் யார் இருப்பார்கள்?',
  'Is there a work order number? Type it, or tap "None".':
    'வேலை ஆர்டர் எண் இருக்கிறதா? அதை எழுதுங்கள், அல்லது "இல்லை" என்பதை அழுத்துங்கள்.',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'உங்கள் லெட்டர்ஹெட்டின் ஒரு காலித் தாளின் (முழுப் பக்கம்) நேரான, தெளிவான போட்டோவை அனுப்புங்கள்.',
  'Type the full name of the person who will be present.':
    'அங்கு இருக்கப்போகும் நபரின் முழுப் பெயரை எழுதுங்கள்.',
  'Their mobile number?': 'அவரது மொபைல் எண்?',
  'Their date of birth?': 'அவரது பிறந்த தேதி?',
  'Male or female?': 'ஆணா பெண்ணா?',
  'Their e-mail?': 'அவரது இ-மெயில்?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'அவரது ஆதார் எண் (12 இலக்கங்கள்). இது அவரை SDMS இல் சேர்ப்பதற்கு மட்டுமே பயன்படுத்தப்படும்.',
  "Is the engineer's work finished?": 'இன்ஜினியரின் வேலை முடிந்துவிட்டதா?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'உங்கள் லெட்டர்ஹெட்டின் போட்டோவை ஒருமுறை அனுப்புங்கள், எல்லா கடிதங்களும் அதிலேயே தயாரிக்கப்படும்.',
  "{name}'s SDMS validity ended on {till}.": '{name} இன் SDMS செல்லுபடி {till} அன்று முடிந்தது.',
  'Show more names': 'மேலும் பெயர்களைக் காட்டு',
  "Something else — I'll type it": 'வேறு ஏதாவது — நான் எழுதுகிறேன்',
  'Not for a complaint': 'புகாருக்காக அல்ல',
  '{name} — extend by 1 year': '{name} — 1 வருடம் நீட்டிக்கவும்',
  'Someone else will be there': 'வேறொருவர் இருப்பார்',
  Male: 'ஆண்',
  Female: 'பெண்',
  "MDG's letterhead (with the pump's name and code)":
    'MDG இன் லெட்டர்ஹெட் (பெட்ரோல் பங்கின் பெயர் மற்றும் கோடுடன்)',
  "I'll send a photo of a blank letterhead sheet": 'காலி லெட்டர்ஹெட் தாளின் போட்டோவை அனுப்புகிறேன்',
  'Yes, work is done': 'ஆம், வேலை முடிந்தது',
  'Needs more time': 'இன்னும் நேரம் வேண்டும்',
  Company: 'நிறுவனம்',
  Engineer: 'இன்ஜினியர்',
  Work: 'வேலை',
  'From the pump': 'பெட்ரோல் பங்க் தரப்பிலிருந்து',
  'Work order': 'வேலை ஆர்டர்',
  'A few things are needed for the permit.': 'பர்மிட்டுக்குச் சில விஷயங்கள் தேவை.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS இல் நிறுவனத்தையும் அதன் இன்ஜினியர்களையும் தேடுகிறோம் — ஒன்று அல்லது இரண்டு நிமிடம் ஆகும்.',
  'If all is right, tap "Issue permit".':
    'எல்லாம் சரியாக இருந்தால், "பர்மிட் வழங்குங்கள்" ஐ அழுத்துங்கள்.',
  'Issuing the permit on SDMS…': 'SDMS இல் பர்மிட்டை வழங்குகிறோம்…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'பர்மிட் {n} வழங்கப்பட்டது — {till} வரை செல்லுபடியாகும். PDF கீழே உள்ளது; அதை இன்ஜினியரிடம் காட்டுங்கள்.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'இது ஒரு சோதனை: படிவம் நிரப்பப்பட்டு சரிபார்க்கப்பட்டது, ஆனால் SDMS இல் சமர்ப்பிக்கப்படவில்லை.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'பர்மிட்டை வழங்க முடியவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம், உங்களுக்குத் தெரிவிப்போம்.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'பர்மிட் அனுப்பப்பட்டது, ஆனால் SDMS இன் பதில் தொலைந்துவிட்டது. டீம் சரிபார்க்கும் — அது இரண்டு முறை அனுப்பப்படாது.',
  'Closing the permit on SDMS…': 'SDMS இல் பர்மிட்டை மூடுகிறோம்…',
  'Permit {n} is closed.': 'பர்மிட் {n} மூடப்பட்டது.',
  'Okay, no permit was issued.': 'சரி, பர்மிட் எதுவும் வழங்கப்படவில்லை.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'நீங்கள் ஆம் என்று சொன்ன 30 நிமிடங்களுக்குள் பர்மிட்டை வழங்க முடியவில்லை. இன்னும் தேவைப்பட்டால் மீண்டும் கேளுங்கள்.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'பர்மிட் {n} இன் நேரம் முடிந்துவிட்டது. வேலை முடிந்ததும் எங்களுக்குச் சொல்லுங்கள், நாங்கள் அதை மூடுவோம்.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS இல் பர்மிட்டை மூட முடியவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம் — நீங்கள் மீண்டும் "ஆம், வேலை முடிந்தது" ஐ அழுத்தலாம்.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS கம்பெனியின் விவரங்களைத் தரவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம் — அவசரமாக இருந்தால், நீங்களே SDMS இல் பர்மிட்டை வழங்குங்கள்.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'இந்த நிறுவனத்தின் எந்த இன்ஜினியரும் இப்போது SDMS இல் செல்லுபடியாக இல்லை. நிறுவனம் தனது இன்ஜினியரை SDMS இல் சேர்க்க வேண்டும் — எங்களுக்கும் இதைத் தெரிவித்துள்ளனர்.',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'இதோ உங்கள் ஒவ்வொரு சேவைக்கும் ஒரு சிறிய வீடியோ, மேலும் இந்த சாட்டில் கேட்பதற்குப் பயன்படுத்தக்கூடிய வாக்கியங்கள். ஒன்றைப் பார்த்தால் ✓ கிடைக்கும்.',
  'Your videos': 'உங்கள் வீடியோக்கள்',
  Copy: 'நகலெடு',
  Copied: 'நகலெடுக்கப்பட்டது',
  'Press and hold to copy': 'நகலெடுக்க அழுத்திப் பிடியுங்கள்',
  New: 'புதிது',
  Notice: 'அறிவிப்பு',
  Important: 'முக்கியம்',
  'From MDG': 'MDG இடமிருந்து',
  'This one is important. Please read it all.':
    'இது முக்கியமானது. தயவுசெய்து முழுவதும் படியுங்கள்.',
  'opens in the browser': 'பிரவுசரில் திறக்கும்',
  'Watch the video': 'வீடியோவைப் பாருங்கள்',
  'Play the video: {title}': 'வீடியோவை இயக்குங்கள்: {title}',
  'For outlets with {name}': '{name} உள்ள பெட்ரோல் பங்க்குகளுக்கு',
  'Sent {when}': '{when} அனுப்பப்பட்டது',
  'MDG has something important. Please read it.':
    'MDG இடம் முக்கியமான தகவல் உள்ளது. தயவுசெய்து படியுங்கள்.',
  'A letter from MDG': 'MDG இடமிருந்து ஒரு கடிதம்',
  'Not in this claim': 'இந்த க்ளெய்மில் இல்லை',
  Dispensers: 'டிஸ்பென்சர்கள்',
  'No reference shown by the portal.': 'போர்ட்டல் எந்த குறிப்பு எண்ணையும் காட்டவில்லை.',
  Year: 'ஆண்டு',
  'We filed your calibration subsidy claim for {fy}.':
    '{fy} க்கான உங்கள் கேலிபரேஷன் மானிய க்ளெய்மை தாக்கல் செய்துள்ளோம்.',
  'In this claim': 'இந்த க்ளெய்மில்',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}':
    'மானிய க்ளெய்ம் தாக்கல் செய்யப்பட்டது {fmtRs}, {fmtNozzles}',
  'Filed {fmtDay}': '{fmtDay} அன்று தாக்கல் செய்யப்பட்டது',
  'Already there': 'ஏற்கனவே உள்ளது',
  'Safety declaration': 'பாதுகாப்பு டிக்ளரேஷன்',
  'Washroom declaration': 'வாஷ்ரூம் டிக்ளரேஷன்',
  'Last 14 days': 'கடந்த 14 நாட்கள்',
  Filed: 'சமர்ப்பிக்கப்பட்டது',
  'No filing': 'சமர்ப்பிப்பு இல்லை',
  'This report': 'இந்த ரிப்போர்ட்',
  'Outside photo': 'வெளிப்புற போட்டோ',
  'Inside photo': 'உட்புற போட்டோ',
  'Same photos as last time': 'கடந்த முறை இருந்த அதே போட்டோக்கள்',
  'The photos for this one are not kept here.': 'இதற்கான போட்டோக்கள் இங்கே சேமிக்கப்படவில்லை.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'இது ஏற்கனவே IndianOil போர்ட்டலில் இருந்தது. இதை MDG தாக்கல் செய்யவில்லை.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} க்கான பாதுகாப்பு டிக்ளரேஷன் IndianOil இன் போர்ட்டலில் தாக்கல் செய்யப்பட்டுள்ளது.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} க்கான வாஷ்ரூம் டிக்ளரேஷன் IndianOil இன் போர்ட்டலில் தாக்கல் செய்யப்பட்டுள்ளது.',
  'It was for {forDay}. It went in on {filed}.':
    'இது {forDay} க்கானது. {filed} அன்று சமர்ப்பிக்கப்பட்டது.',
  'Filed every day.': 'ஒவ்வொரு நாளும் தாக்கல் செய்யப்பட்டது.',
  'Filed every {days} days.': 'ஒவ்வொரு {days} நாட்களுக்கும் சமர்ப்பிக்கப்பட்டது.',
  'Filed {filed}. Next {next}.': '{filed} அன்று சமர்ப்பிக்கப்பட்டது. அடுத்தது {next}.',
  'Filed {filed}.': '{filed} அன்று சமர்ப்பிக்கப்பட்டது.',
  'Already on the portal, {fmtDay}': 'ஏற்கனவே போர்ட்டலில் உள்ளது, {fmtDay}',
  'Filed, {fmtDay}': 'சமர்ப்பிக்கப்பட்டது, {fmtDay}',
  '{streak} days in a row': 'தொடர்ந்து {streak} நாட்கள்',
  'Before this: {fmtDay}': 'இதற்கு முன்: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} ஏற்கனவே போர்ட்டலில் இருந்தது, {d}',
  '{n} filed, {d}': '{n} சமர்ப்பிக்கப்பட்டன, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'MDG டீம் IndianOil போர்ட்டலில் தாக்கல் செய்தது.',
  Date: 'தேதி',
  'Saved, not confirmed': 'சேமிக்கப்பட்டது, உறுதியாகவில்லை',
  'Not done': 'செய்யப்படவில்லை',
  'Audit {no}': 'ஆடிட் {no}',
  'No audit is open right now.': 'இப்போது எந்த ஆடிட்டும் திறந்திருக்கவில்லை.',
  'Audit checklist': 'ஆடிட் சரிபார்ப்புப் பட்டியல்',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    '{fmtPoints} ஐ IndianOil இன் போர்ட்டலில் முடிந்தவை என்று குறித்து, அவற்றைச் சமர்ப்பித்துவிட்டோம்.',
  'Nothing was open to do.': 'செய்வதற்கு திறந்த நிலையில் எதுவும் இருக்கவில்லை.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'நாங்கள் பாதியில் நின்றுவிட்டோம். புள்ளிகள் சேமிக்கப்பட்டுள்ளன, ஆனால் சமர்ப்பித்தது உறுதியாகவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil இன் போர்ட்டல் லாகினை ஏற்கவில்லை, அதனால் எதுவும் சமர்ப்பிக்கப்படவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  'The audit did not go through. We are looking into it.':
    'ஆடிட் நிறைவேறவில்லை. நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்.',
  'Still open on the portal: {fmtPoints}': 'போர்ட்டலில் இன்னும் திறந்திருப்பது: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'மின்சார ஆடிட் சமர்ப்பிக்கப்பட்டது: {fmtPoints}',
  'Electrical audit: nothing was open': 'மின்சார ஆடிட்: திறந்த நிலையில் எதுவும் இருக்கவில்லை',
  'Electrical audit stopped part-way{n1}': 'மின்சார ஆடிட் பாதியில் நின்றது{n1}',
  'Electrical audit did not go through': 'மின்சார ஆடிட் நிறைவேறவில்லை',
  'The audit stopped part-way': 'ஆடிட் பாதியில் நின்றது',
  'The audit did not go through': 'ஆடிட் நிறைவேறவில்லை',
  'Order placed': 'ஆர்டர் வைக்கப்பட்டது',
  'Tanker assigned': 'டேங்கர் ஒதுக்கப்பட்டது',
  Loaded: 'ஏற்றப்பட்டது',
  Delivered: 'டெலிவரி செய்யப்பட்டது',
  Closed: 'மூடப்பட்டது',
  'Order journey': 'ஆர்டர் பயணம்',
  'Step {i} of 4': 'படி {i} / 4',
  current: 'தற்போதைய',
  done: 'முடிந்தது',
  'not yet': 'இன்னும் இல்லை',
  'This order did not go further': 'இந்த ஆர்டர் அடுத்த கட்டத்திற்குச் செல்லவில்லை',
  'Placing the order': 'ஆர்டர் வைக்கப்படுகிறது',
  'Tanker on the way': 'டேங்கர் வந்துகொண்டிருக்கிறது',
  'Order closed': 'ஆர்டர் முடிக்கப்பட்டது',
  'Order not taken': 'ஆர்டர் எடுக்கப்படவில்லை',
  'Order cancelled': 'ஆர்டர் ரத்து செய்யப்பட்டது',
  'Order not placed': 'ஆர்டர் வைக்கப்படவில்லை',
  '{n} orders': '{n} ஆர்டர்கள்',
  '1 order': '1 ஆர்டர்',
  'Tanker not assigned yet': 'டேங்கர் இன்னும் ஒதுக்கப்படவில்லை',
  'Earlier tanker': 'முந்தைய டேங்கர்',
  'Delivery day': 'டெலிவரி நாள்',
  Shipment: 'சரக்கு',
  'Order number': 'ஆர்டர் எண்',
  'MDG placed this for you': 'இதை MDG உங்களுக்காக ஆர்டர் செய்தது',
  'Placed by you': 'நீங்கள் வைத்தது',
  'Order source': 'ஆர்டர் எங்கிருந்து வந்தது',
  'Seen on the portal just now.': 'போர்ட்டலில் இப்போதுதான் பார்க்கப்பட்டது.',
  'Total {kl}': 'மொத்தம் {kl}',
  'KL not shown': 'KL காட்டப்படவில்லை',
  'As of {when}': '{when} நிலவரப்படி',
  Status: 'நிலை',
  'Not taken': 'எடுக்கப்படவில்லை',
  'Not sure': 'உறுதியாகத் தெரியவில்லை',
  'Not placed': 'ஆர்டர் செய்யப்படவில்லை',
  Cancelled: 'ரத்து செய்யப்பட்டது',
  Cancelling: 'ரத்து செய்யப்படுகிறது',
  'Not run': 'இயங்கவில்லை',
  'No tanker yet': 'இன்னும் டேங்கர் இல்லை',
  Lapsed: 'நேரம் முடிந்தது',
  'Tanker changed': 'டேங்கர் மாற்றப்பட்டது',
  'Tanker details': 'டேங்கர் விவரங்கள்',
  'Maybe a repeat': 'மீண்டும் வந்ததாக இருக்கலாம்',
  'Taking longer': 'அதிக நேரம் எடுக்கிறது',
  'Open orders': 'திறந்த ஆர்டர்கள்',
  'Not following': 'பின்தொடரப்படவில்லை',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'உங்கள் எரிபொருள் ஆர்டர் IndianOil போர்ட்டலில் வைக்கப்பட்டுள்ளது. டேங்கர் ஒதுக்கப்பட்டவுடன் இங்கே உங்களுக்குத் தெரிவிப்போம்.',
  'IndianOil did not take your fuel order.': 'IndianOil உங்கள் எரிபொருள் ஆர்டரை ஏற்கவில்லை.',
  'We could not confirm that the order went through. Please check the portal.':
    'ஆர்டர் சென்றதா என்பதை எங்களால் உறுதிப்படுத்த முடியவில்லை. தயவுசெய்து போர்ட்டலைப் பாருங்கள்.',
  'Your fuel order was not placed.': 'உங்கள் எரிபொருள் ஆர்டர் வைக்கப்படவில்லை.',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'உங்கள் டேங்கர் ஒதுக்கப்பட்டது: {tt}. டெலிவரி {day}.',
  'Your tanker is assigned: {tt}.': 'உங்கள் டேங்கர் ஒதுக்கப்பட்டது: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'உங்கள் டேங்கர் {tt} முன்பே ஒதுக்கப்பட்டது.',
  'Your tanker is assigned.': 'உங்கள் டேங்கர் ஒதுக்கப்பட்டது.',
  'Your fuel order is cancelled.': 'உங்கள் எரிபொருள் ஆர்டர் ரத்து செய்யப்பட்டது.',
  'Your fuel order is being cancelled.': 'உங்கள் எரிபொருள் ஆர்டர் ரத்து செய்யப்படுகிறது.',
  'The portal did not let us cancel. The order is still on.':
    'போர்ட்டல் எங்களை ரத்து செய்ய அனுமதிக்கவில்லை. ஆர்டர் இன்னும் நடப்பில் உள்ளது.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ஆர்டர் ரத்தானதா என்பதை எங்களால் உறுதிப்படுத்த முடியவில்லை. தயவுசெய்து போர்ட்டலைப் பாருங்கள்.',
  'The order was not cancelled.': 'ஆர்டர் ரத்து செய்யப்படவில்லை.',
  'The order had already run out of time.': 'ஆர்டருக்கான நேரம் ஏற்கெனவே முடிந்துவிட்டது.',
  'IndianOil has not run this order.': 'IndianOil இந்த ஆர்டரை இயக்கவில்லை.',
  'No tanker has been assigned to this order by the afternoon.':
    'மதியத்திற்குள் இந்த ஆர்டருக்கு டேங்கர் ஒதுக்கப்படவில்லை.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil இந்த ஆர்டரை இயக்காமலேயே ஆர்டருக்கான நேரம் முடிந்துவிட்டது.',
  'This order is closed on the portal.': 'இந்த ஆர்டர் போர்ட்டலில் மூடப்பட்டுள்ளது.',
  'Your tanker has changed. The new tanker is {tt}.':
    'உங்கள் டேங்கர் மாற்றப்பட்டுள்ளது. புதிய டேங்கர் {tt}.',
  'Your tanker has changed.': 'உங்கள் டேங்கர் மாற்றப்பட்டுள்ளது.',
  'Tanker details added: {tt}.': 'டேங்கர் விவரங்கள் சேர்க்கப்பட்டன: {tt}.',
  'Tanker details added.': 'டேங்கர் விவரங்கள் சேர்க்கப்பட்டன.',
  'This looks like the same order as {other}.': 'இது {other} போன்ற அதே ஆர்டராகத் தெரிகிறது.',
  'This looks like the same order as another one.':
    'இது மற்றொரு ஆர்டர் போன்ற அதே ஆர்டராகத் தெரிகிறது.',
  'Placing your order is taking longer than usual.':
    'உங்கள் ஆர்டரை வைப்பது வழக்கத்தை விட அதிக நேரம் எடுக்கிறது.',
  'We are not able to follow this order.': 'இந்த ஆர்டரை எங்களால் கண்காணிக்க முடியவில்லை.',
  'Your open fuel orders as of {when}.': '{when} நிலவரப்படி உங்கள் திறந்த எரிபொருள் ஆர்டர்கள்.',
  'You have no open fuel orders right now.':
    'இப்போது உங்களுக்குத் திறந்த எரிபொருள் ஆர்டர்கள் எதுவும் இல்லை.',
  'Next check {when}': 'அடுத்த சரிபார்ப்பு {when}',
  'Short by {n}': '{n} குறைவு',
  'Your credit limit was not enough for this order.':
    'இந்த ஆர்டருக்கு உங்கள் கிரெடிட் லிமிட் போதுமானதாக இருக்கவில்லை.',
  'Your credit position ({when})': 'உங்கள் கிரெடிட் நிலை ({when})',
  'To deposit {n}': 'டெபாசிட் செய்ய வேண்டியது {n}',
  'To deposit {n} by {day}': '{day} க்குள் டெபாசிட் செய்ய வேண்டியது {n}',
  'Overdue {n}': 'கெடு தாண்டியது {n}',
  'IndianOil holds your advance {n}': 'IndianOil உங்கள் அட்வான்ஸ் {n} ஐ வைத்திருக்கிறது',
  'Your usual tanker size is {kl}.': 'உங்கள் வழக்கமான டேங்கர் அளவு {kl}.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'IndianOil இல் எங்களால் லாகின் செய்ய முடியவில்லை, அதனால் ஆர்டர் செய்யப்படவில்லை.',
  'The order ran out of time.': 'ஆர்டருக்கான நேரம் முடிந்துவிட்டது.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil தளம் ஒரு சரிபார்ப்பைக் கேட்டது. மீண்டும் முயல்வோம்.',
  'We are waiting a little before trying again.':
    'மீண்டும் முயல்வதற்கு முன் சிறிது நேரம் காத்திருக்கிறோம்.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil தளம் பரபரப்பாக உள்ளது. மீண்டும் முயல்வோம்.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'IndianOil இன் தளத்தை இப்போது எங்களால் அணுக முடியாது. நாங்கள் மீண்டும் முயற்சிப்போம்.',
  'We will keep trying until {when}.': '{when} வரை தொடர்ந்து முயல்வோம்.',
  'The fuel order service is paused, so we are not following this order.':
    'எரிபொருள் ஆர்டர் சேவை தற்காலிகமாக நிறுத்தப்பட்டுள்ளது, அதனால் இந்த ஆர்டரை நாங்கள் கண்காணிக்கவில்லை.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil லாகின் வேலை செய்யவில்லை, அதனால் எங்களால் இந்த ஆர்டரைக் கண்காணிக்க முடியாது.',
  'Fuel order not placed: short of funds': 'எரிபொருள் ஆர்டர் வைக்கப்படவில்லை: நிதி போதவில்லை',
  'IndianOil did not take your fuel order': 'IndianOil உங்கள் எரிபொருள் ஆர்டரை ஏற்கவில்லை',
  'See the reason in the report.': 'காரணத்தை ரிப்போர்ட்டில் பாருங்கள்.',
  'Fuel order was not placed': 'எரிபொருள் ஆர்டர் வைக்கப்படவில்லை',
  'Not sure the order went through': 'ஆர்டர் சென்றதா என்பது உறுதியாகத் தெரியவில்லை',
  'Please check the portal.': 'தயவுசெய்து போர்ட்டலைப் பாருங்கள்.',
  'New tanker {tt}.': 'புதிய டேங்கர் {tt}.',
  'We are watching the portal.': 'நாங்கள் போர்ட்டலைக் கவனித்து வருகிறோம்.',
  'IndianOil has not run the order': 'IndianOil ஆர்டரை இயக்கவில்லை',
  'The order ran out of time': 'ஆர்டருக்கான நேரம் முடிந்துவிட்டது',
  'This order may be a repeat': 'இந்த ஆர்டர் மீண்டும் செய்த ஆர்டராக இருக்கலாம்',
  'We cannot follow this order': 'எங்களால் இந்த ஆர்டரைக் கண்காணிக்க முடியாது',
  'Order {no}': 'ஆர்டர் {no}',
  Period: 'காலம்',
  '{a} to {b}': '{a} முதல் {b} வரை',
  'on {a}': '{a} அன்று',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} இல் புதிய {shown} காட்டப்படுகிறது. மொத்தங்கள் அனைத்து {total} க்கும் உரியவை.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} இல் புதிய {shown} காட்டப்படுகிறது. கீழே உள்ள மொத்தங்கள் இந்த {shown} க்கு மட்டும்.',
  'What it was': 'அது என்ன',
  Amount: 'தொகை',
  Charged: 'கட்டணம் விதிக்கப்பட்டது',
  'Paid to you': 'உங்களுக்குச் செலுத்தப்பட்டது',
  'We are looking into it': 'நாங்கள் இதை விசாரித்து வருகிறோம்',
  'Charged (of these {n})': 'கட்டணம் விதிக்கப்பட்டது (இவற்றில் {n})',
  'Paid to you (of these {n})': 'உங்களுக்குச் செலுத்தப்பட்டது (இவற்றில் {n})',
  'Charged (all {n})': 'கட்டணம் விதிக்கப்பட்டது (மொத்தம் {n})',
  'Paid to you (all {n})': 'உங்களுக்குச் செலுத்தப்பட்டது (மொத்தம் {n})',
  'This is not your DOD deposit amount.': 'இது உங்கள் DOD டெபாசிட் தொகை அல்ல.',
  'Read from the IndianOil portal: {when}': 'IndianOil போர்ட்டலில் இருந்து படிக்கப்பட்டது: {when}',
  '{n} other entries on your account': 'உங்கள் கணக்கில் மேலும் {n} பதிவுகள்',
  '1 other entry on your account': 'உங்கள் கணக்கில் மேலும் 1 பதிவு',
  '{c} charged, {r} paid to you': '{c} கட்டணம் விதிக்கப்பட்டது, {r} உங்களுக்குச் செலுத்தப்பட்டது',
  '{n} other entries: {money}': '{n} மற்ற பதிவுகள்: {money}',
  '1 other entry: {money}': '1 மற்ற பதிவு: {money}',
  'Outlet {code}': 'பெட்ரோல் பங்க் {code}',
  Fire: 'தீ',
  'Fuel spill': 'எரிபொருள் கசிவு',
  Leak: 'கசிவு',
  Electrical: 'மின்சாரம்',
  Vehicle: 'வாகனம்',
  Injury: 'காயம்',
  'Security threat': 'பாதுகாப்பு அச்சுறுத்தல்',
  'Natural disaster': 'இயற்கைப் பேரிடர்',
  Explosion: 'வெடிப்பு',
  Siren: 'சைரன்',
  'Chief controller': 'தலைமைக் கட்டுப்பாட்டாளர்',
  'Site controller': 'தளக் கட்டுப்பாட்டாளர்',
  'Fire team': 'தீயணைப்புக் குழு',
  'Medical team': 'மருத்துவக் குழு',
  Security: 'செக்யூரிட்டி',
  'Mutual aid': 'பரஸ்பர உதவி',
  'Emergency team': 'அவசரகாலக் குழு',
  Others: 'மற்றவை',
  'How fast each step started': 'ஒவ்வொரு படியும் எவ்வளவு வேகமாகத் தொடங்கியது',
  Expected: 'எதிர்பார்த்தது',
  Actual: 'உண்மையில்',
  'Photo 1': 'போட்டோ 1',
  'Photo 2': 'போட்டோ 2',
  'Where it stands': 'தற்போதைய நிலை',
  Now: 'இப்போது',
  Next: 'அடுத்தது',
  'Step {n1}': 'படி {n1}',
  'We are checking your photos. Then we file it.':
    'உங்கள் போட்டோக்களை நாங்கள் சரிபார்க்கிறோம். பிறகு அதைத் தாக்கல் செய்வோம்.',
  "We filed your mock drill report on IndianOil's portal.":
    'உங்கள் மாக் டிரில் ரிப்போர்ட்டை IndianOil இன் போர்ட்டலில் தாக்கல் செய்துவிட்டோம்.',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} இல் (எதிர்பார்த்தது {fmtSeconds2})',
  "IndianOil's officer approves": 'IndianOil அதிகாரி ஒப்புதல் அளிக்கிறார்',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil அதிகாரிக்காகக் காத்திருக்கிறோம் ({day} நிலவரப்படி)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil இதைத் திருப்பி அனுப்பிவிட்டது. தயவுசெய்து போட்டோக்களை சாட்டில் மீண்டும் அனுப்புங்கள்.',
  "Filed {day}. The approval is IndianOil's.":
    '{day} அன்று தாக்கல் செய்யப்பட்டது. ஒப்புதல் IndianOil இடம் உள்ளது.',
  'Your report arrived': 'உங்கள் ரிப்போர்ட் வந்துவிட்டது',
  'We checked the photos': 'போட்டோக்களைச் சரிபார்த்தோம்',
  'Filed on the portal': 'போர்ட்டலில் தாக்கல் செய்யப்பட்டது',
  'Started {start}': 'தொடக்கம் {start}',
  'People present {present}.{n2}': 'இருந்தவர்கள் {present}.{n2}',
  'Level {level} drill': 'நிலை {level} ஒத்திகை',
  'Mock drill received, checking the photos':
    'மாக் டிரில் கிடைத்தது, போட்டோக்களைச் சரிபார்க்கிறோம்',
  'Mock drill filed, {d}{len}': 'மாக் டிரில் தாக்கல் செய்யப்பட்டது, {d}{len}',
  'Send photos again': 'போட்டோக்களை மீண்டும் அனுப்புங்கள்',
  'Road permit': 'சாலை அனுமதி',
  'Explosive licence': 'வெடிபொருள் உரிமம்',
  Insurance: 'காப்பீடு',
  'Fitness certificate': 'தகுதிச் சான்றிதழ்',
  'Pollution (PUC)': 'மாசு கட்டுப்பாடு (PUC)',
  'Date of manufacture': 'தயாரிப்புத் தேதி',
  'days left': 'நாட்கள் உள்ளன',
  'day left': 'நாள் உள்ளது',
  'days ago': 'நாட்களுக்கு முன்',
  'day ago': 'நாள் முன்பு',
  'Ran out': 'காலம் முடிந்தது',
  'Last day': 'கடைசி நாள்',
  Papers: 'ஆவணங்கள்',
  'ran out {fmtDays} ago': '{fmtDays} முன்பு முடிந்துவிட்டது',
  'ends today': 'இன்றுடன் முடிகிறது',
  'ends in {fmtDays}': '{fmtDays} இல் முடிகிறது',
  'No paper is running out.': 'எந்த ஆவணத்தின் காலமும் முடியப் போகவில்லை.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'சம்பந்தப்பட்ட அதிகார அமைப்பிடம் புதுப்பியுங்கள். எங்கள் தினசரி ரீடிங்கில் புதிய தேதியைப் பார்ப்போம். பதிவேற்ற எதுவும் இல்லை.',
  'Please send us the new paper. We will file it.':
    'தயவுசெய்து புதிய ஆவணத்தை எங்களுக்கு அனுப்புங்கள். நாங்கள் அதைத் தாக்கல் செய்வோம்.',
  'Renew it with the authority, then send us the new paper.':
    'சம்பந்தப்பட்ட அதிகார அமைப்பிடம் புதுப்பித்து, பிறகு புதிய ஆவணத்தை எங்களுக்கு அனுப்புங்கள்.',
  'Every paper on this list has run out.':
    'இந்தப் பட்டியலில் உள்ள அனைத்து ஆவணங்களும் காலாவதியாகிவிட்டன.',
  'Days counted from {fmtDay}': '{fmtDay} முதல் நாட்கள் கணக்கிடப்பட்டன',
  'Renew it with the authority. Nothing to upload.':
    'சம்பந்தப்பட்ட அதிகார அமைப்பிடம் புதுப்பியுங்கள். பதிவேற்ற எதுவும் இல்லை.',
  'Papers running out (as of {fmtDay})': 'முடியப்போகும் ஆவணங்கள் ({fmtDay} நிலவரப்படி)',
  Pending: 'நிலுவையில்',
  'Carried forward': 'அடுத்ததற்கு எடுத்துச் செல்லப்பட்டது',
  confirmed: 'உறுதிசெய்யப்பட்டது',
  'Daily target': 'தினசரி இலக்கு',
  'Confirmation screenshots': 'உறுதிப்படுத்தல் ஸ்கிரீன்ஷாட்கள்',
  Confirmation: 'உறுதிப்படுத்தல்',
  'Darpan reports': 'Darpan ரிப்போர்ட்டுகள்',
  Day: 'நாள்',
  'Density register page': 'அடர்த்தி ரெஜிஸ்டர் பக்கம்',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'அந்த நாளின் அடர்த்தி ரெஜிஸ்டர் பக்கத்தின் ஒரே தட்டையான போட்டோ, தேதியும் ஒவ்வொரு வரியும் தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send this register page?': 'இந்த ரெஜிஸ்டர் பக்கத்தை அனுப்பலாமா?',
  'Fire NOC': 'தீ NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'தீ NOC இன் ஒவ்வொரு பக்கமும், அது செல்லுபடியாகும் தேதி தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send your fire NOC?': 'உங்கள் தீ NOC ஐ அனுப்பலாமா?',
  'A document MDG asked for': 'MDG கேட்ட ஒரு ஆவணம்',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG குறிப்பிட்ட முழு பேப்பரையும் தட்டையாக, நல்ல வெளிச்சத்தில் போட்டோ எடுங்கள்.',
  'Send this document?': 'இந்த ஆவணத்தை அனுப்புகிறீர்களா?',
  'Explosive (PESO) licence': 'வெடிபொருள் (PESO) உரிமம்',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO உரிமத்தின் ஒவ்வொரு பக்கமும், அது செல்லுபடியாகும் தேதி தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send your explosive licence?': 'உங்கள் வெடிபொருள் உரிமத்தை அனுப்புகிறீர்களா?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'முழு வர்த்தக உரிமமும், அது செல்லுபடியாகும் தேதி தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send your trade licence?': 'உங்கள் வர்த்தக உரிமத்தை அனுப்புகிறீர்களா?',
  'Weights & Measures licence': 'எடைகள் மற்றும் அளவுகள் உரிமம்',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'முழு W&M உரிமமும், அது செல்லுபடியாகும் தேதி தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send your Weights & Measures licence?':
    'உங்கள் எடைகள் மற்றும் அளவுகள் உரிமத்தை அனுப்புகிறீர்களா?',
  'Signed calibration claim letter': 'கையொப்பமிட்ட அளவீட்டுச் சரிபார்ப்பு க்ளெய்ம் கடிதம்',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG அனுப்பிய கடிதம், உரிமையாளர் பிரிண்ட் எடுத்து, கையொப்பமிட்டு, முத்திரையிட்டது. முழுப் பக்கமும் தெளிவாகப் படிக்கும்படி இருக்க வேண்டும்.',
  'Send the signed letter?': 'கையொப்பமிட்ட கடிதத்தை அனுப்புகிறீர்களா?',
  'Happy Independence Day': 'சுதந்திர தின வாழ்த்துகள்',
  'Happy Republic Day': 'குடியரசு தின வாழ்த்துகள்',
  'Happy Diwali': 'தீபாவளி வாழ்த்துகள்',
  'Happy Holi': 'ஹோலி வாழ்த்துகள்',
  'Happy New Year': 'புத்தாண்டு வாழ்த்துகள்',
  "Update today's DSR (before 10 am)": 'இன்றைய DSR ஐப் புதுப்பியுங்கள் (காலை 10 மணிக்கு முன்)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'காலை 10 மணிக்கு முன் நேற்றைய எண்களை DSR புத்தகத்தில் எழுதுங்கள். முழுப் பக்கத்தின் போட்டோவை அனுப்புங்கள்.',
  'Update density book (before 10 am)':
    'அடர்த்தி புத்தகத்தைப் புதுப்பியுங்கள் (காலை 10 மணிக்கு முன்)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'நீங்கள் தினமும் காலை அனுப்பும் அடர்த்தி ரெஜிஸ்டர் பக்கத்திலிருந்து இதை நாங்கள் படிக்கிறோம். வேறு எதுவும் அனுப்ப வேண்டாம்.',
  'Update stock board (by 10 am)': 'ஸ்டாக் போர்டைப் புதுப்பியுங்கள் (காலை 10 மணிக்குள்)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'காலை ஸ்டாக்கை போர்டில் எழுதுங்கள். போட்டோவில் முழு போர்டும் இன்றைய தேதியும் தெரிய வேண்டும்.',
  'Fill toilet inspection sheet': 'கழிப்பறை ஆய்வுத் தாளை நிரப்புங்கள்',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'தாளைப் பிரிண்ட் எடுத்து, ஒவ்வொரு நேர இடத்தையும் நிரப்பி, கையொப்பமிடுங்கள். எல்லா வரிசைகளும் கையொப்பமும் தெரியும்படி போட்டோ அனுப்புங்கள்.',
  'Fill bathroom display sheet outside': 'வெளியே குளியலறை காட்சித் தாளை நிரப்புங்கள்',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'தாளைப் பிரிண்ட் எடுத்து, குளியலறைக் கதவில் ஒட்டி, நிரப்புங்கள். கதவு தெரியும்படி போட்டோ அனுப்புங்கள்.',
  'Display PESO licence number': 'PESO உரிம எண்ணைக் காட்சிப்படுத்துங்கள்',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO உரிம எண் வாடிக்கையாளர்களுக்குத் தெரியும் இடத்தில் காட்சிப்படுத்தப்பட வேண்டும். போட்டோவில் எண் தெளிவாகத் தெரிய வேண்டும்.',
  'Display emergency number outside': 'வெளியே அவசர எண்ணைக் காட்சிப்படுத்துங்கள்',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'அவசர எண்கள் போஸ்டரைப் பிரிண்ட் எடுத்து வெளியே ஒட்டுங்கள். சுவரில் ஒட்டியிருக்கும் போட்டோவை அனுப்புங்கள்.',
  'Keep first-aid box stocked': 'முதலுதவிப் பெட்டியில் பொருட்களை நிரப்பி வையுங்கள்',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'பெட்டியைத் திறந்து உள்ளே இருக்கும் அனைத்தையும் போட்டோ எடுங்கள். மருந்துகள் காலாவதியாகாமல் இருக்க வேண்டும்.',
  'Keep complaint book ready': 'புகார் புத்தகத்தைத் தயாராக வையுங்கள்',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'புகார் புத்தகம் கவுன்டரில் இருக்க வேண்டும். போட்டோவில் புத்தகம் முதல் பக்கத்தில் திறந்து, பெட்ரோல் பங்க் பெயருடன் தெரிய வேண்டும்.',
  'Keep stock variation within limit': 'ஸ்டாக் வேறுபாட்டை வரம்புக்குள் வைத்திருங்கள்',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'இதை அன்றைய DSR இல் இருந்து நாங்கள் படிக்கிறோம். ஒவ்வொரு பொருளும் அனுமதிக்கப்பட்ட வேறுபாட்டுக்குள் இருக்க வேண்டும்.',
  'Keep DTO trade licence valid': 'DTO வர்த்தக உரிமத்தைச் செல்லுபடியாக வையுங்கள்',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'உங்கள் பங்க் ஆவணங்களிலிருந்து காலாவதி தேதியை நாங்கள் படிக்கிறோம். அதைப் புதுப்பித்து, தேதியை நிரப்பி வையுங்கள்.',
  'Keep weights & measures certificate valid':
    'எடைகள் மற்றும் அளவுகள் சான்றிதழைச் செல்லுபடியாக வையுங்கள்',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'உங்கள் பங்க் ஆவணங்களிலிருந்து செல்லுபடியாகும் கடைசித் தேதியை நாங்கள் படிக்கிறோம். அதைப் புதுப்பித்து, தேதியை நிரப்பி வையுங்கள்.',
  'Upload TDS certificate to IOCL portal': 'TDS சான்றிதழை IOCL போர்ட்டலில் பதிவேற்றுங்கள்',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS சான்றிதழை IOCL போர்ட்டலில் பதிவேற்றுங்கள். அது பதிவேற்றப்பட்டதைக் காட்டும் போர்ட்டல் பக்கத்தை அனுப்புங்கள்.',
  'File subsidy & claim in SDMS': 'SDMS இல் மானியம் மற்றும் க்ளெய்மைப் பதிவு செய்யுங்கள்',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'SDMS இல் மானியம் அல்லது க்ளெய்ம் பதிவு செய்யும்போது, அது பதிவு செய்யப்பட்டதைக் காட்டும் பக்கத்தை அனுப்புங்கள்.',
  'Service the air compressor': 'ஏர் கம்ப்ரசரை சர்வீஸ் செய்யுங்கள்',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'சர்வீஸ் சீட்டின் போட்டோவை அல்லது சர்வீஸ் ஸ்டிக்கருடன் இருக்கும் கம்ப்ரசரின் போட்டோவை அனுப்புங்கள். தேதி படிக்கும்படி இருக்க வேண்டும்.',
  'Clean the underground tank chamber': 'நிலத்தடி டேங்க் அறையைச் சுத்தம் செய்யுங்கள்',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'டேங்க் அறையின் மூடியைத் திறந்து உள்ளே போட்டோ எடுங்கள். அது சுத்தமாகவும் உலர்ந்தும் இருக்க வேண்டும்.',
  'Clean the water cooler area': 'தண்ணீர் கூலர் இடத்தைச் சுத்தம் செய்யுங்கள்',
  'Photograph the water cooler and the floor around it after cleaning.':
    'சுத்தம் செய்த பிறகு தண்ணீர் கூலரையும் அதைச் சுற்றியுள்ள தரையையும் போட்டோ எடுங்கள்.',
  'Clean the solar panels': 'சோலார் பேனல்களைச் சுத்தம் செய்யுங்கள்',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'சுத்தம் செய்த பிறகு சோலார் பேனல்களைப் போட்டோ எடுங்கள். அவற்றில் தூசியோ பறவைக் கழிவோ இருக்கக் கூடாது.',
  'Display Servo neatly on island': 'ஐலண்டில் Servo ஐ நேர்த்தியாகக் காட்சிப்படுத்துங்கள்',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'ஐலண்டில் Servo ஆயில்களை நேர்த்தியாக அடுக்குங்கள். போட்டோவில் முழுக் காட்சியும் தெரிய வேண்டும்.',
  'Register equipment complaint': 'உபகரணப் புகாரைப் பதிவு செய்யுங்கள்',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'இயந்திரம், டிஸ்பென்சர் அல்லது பைப்லைனில் பிரச்சனை இருந்தால், நீங்கள் பதிவு செய்த புகாரின் போட்டோவை அனுப்புங்கள்.',
  'Store product samples correctly': 'தயாரிப்பு மாதிரிகளைச் சரியாகச் சேமித்து வையுங்கள்',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'தயாரிப்பு மாதிரி எடுத்த பிறகு, மாதிரிப் பெட்டி அதன் இடத்தில் வைக்கப்பட்டிருக்கும் போட்டோவை அனுப்புங்கள்.',
  'Do tanker decantation & paperwork': 'டேங்கர் டிகாண்டேஷன் மற்றும் ஆவணப் பணிகளைச் செய்யுங்கள்',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ஒவ்வொரு டேங்கரும் காலியான பிறகு, கையொப்பமிட்ட டிகாண்டேஷன் ஆவணங்களின் போட்டோவை அனுப்புங்கள்.',
  'Fill mock drill on web portal': 'வெப் போர்ட்டலில் மாக் டிரில் நிரப்புங்கள்',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'உங்களுக்காக MDG பதிவு செய்த மாக் டிரில்லிலிருந்து இதை நாங்கள் படிக்கிறோம். எதுவும் அனுப்ப வேண்டாம்.',
  'Complete safety declaration in SDMS': 'SDMS இல் பாதுகாப்பு டிக்ளரேஷனை முடியுங்கள்',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'MDG ஒவ்வொரு நாளும் தாக்கல் செய்யும் பாதுகாப்பு டிக்ளரேஷனில் இருந்து இதை நாங்கள் படிக்கிறோம். நீங்கள் எதுவும் அனுப்ப வேண்டியதில்லை.',
  'Declare minimum wages in SDMS': 'SDMS இல் குறைந்தபட்ச ஊதியத்தை அறிவியுங்கள்',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS இல் குறைந்தபட்ச ஊதிய டிக்ளரேஷனை நிரப்புங்கள். சமர்ப்பிக்கப்பட்டதைக் காட்டும் பக்கத்தை அனுப்புங்கள்.',
  'Declare cleanliness in SDMS': 'SDMS இல் தூய்மையை அறிவியுங்கள்',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS இல் தூய்மை டிக்ளரேஷனை நிரப்புங்கள். சமர்ப்பிக்கப்பட்டதைக் காட்டும் பக்கத்தை அனுப்புங்கள்.',
  'Fill staff evaluation in SDMS': 'SDMS இல் ஊழியர் மதிப்பீட்டை நிரப்புங்கள்',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS இல் ஊழியர் மதிப்பீட்டை நிரப்புங்கள். அது சமர்ப்பிக்கப்பட்டதைக் காட்டும் பக்கத்தை அனுப்புங்கள்.',
  'Keep RO matching PESO map': 'பெட்ரோல் பங்க் அமைப்பை PESO வரைபடத்துடன் பொருந்த வையுங்கள்',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO அங்கீகரித்த வரைபடத்தைப் பெட்ரோல் பங்கில் வைத்திருங்கள். வரைபடத்தின் போட்டோவை அனுப்புங்கள்; அது அமைப்புடன் பொருந்த வேண்டும்.',
  'Renew NH/SH road NOC': 'NH/SH சாலை NOC ஐப் புதுப்பியுங்கள்',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'தற்போதைய சாலை NOC இன் போட்டோ அல்லது PDF ஐ அனுப்புங்கள். செல்லுபடியாகும் தேதி படிக்கும்படி இருக்க வேண்டும்.',
  'Keep hydrometer/thermometer calibrated':
    'ஹைட்ரோமீட்டர்/தெர்மாமீட்டரை அளவுத்திருத்தம் செய்து வையுங்கள்',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'ஹைட்ரோமீட்டர் மற்றும் தெர்மாமீட்டருக்கான அளவுத்திருத்தச் சான்றிதழின் போட்டோ அல்லது PDF ஐ அனுப்புங்கள்.',
  'Keep insurance renewed': 'காப்பீட்டைப் புதுப்பித்து வையுங்கள்',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'தற்போதைய காப்பீட்டு ஆவணத்தின் போட்டோ அல்லது PDF ஐ அனுப்புங்கள். முடிவுத் தேதி படிக்கும்படி இருக்க வேண்டும்.',
  'Keep MDG copy at the RO': 'பெட்ரோல் பங்கில் MDG நகலை வைத்திருங்கள்',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG நகலைப் பெட்ரோல் பங்கில் வைத்திருங்கள். போட்டோவில் கவுன்டரில் அல்லது ஃபைலில் அந்த நகல் தெரிய வேண்டும்.',
  'Number the earthing pits': 'எர்த்திங் குழிகளுக்கு எண் இடுங்கள்',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ஒவ்வொரு எர்த்திங் குழிக்கும் பெயிண்ட் செய்த எண் இருக்க வேண்டும். ஒவ்வொரு குழியின் போட்டோவையும் அதன் எண்ணுடன் அனுப்புங்கள்.',
  'Give all staff ID cards': 'அனைத்து ஊழியர்களுக்கும் ஐடி கார்டு கொடுங்கள்',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'ஒவ்வொரு ஊழியரும் ஐடி கார்டு அணிந்திருக்க வேண்டும். கார்டுகள் தெரியும்படி குழு போட்டோ அனுப்புங்கள்.',
  'Keep staff photos on file': 'ஊழியர்களின் போட்டோக்களை ஃபைலில் வைத்திருங்கள்',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'ஒவ்வொரு ஊழியரின் சமீபத்திய போட்டோவையும் ஃபைலில் வைத்திருங்கள். ஃபைல் பக்கத்தின் போட்டோவை அனுப்புங்கள்.',
  'File DAR in SDMS': 'SDMS இல் DAR ஐப் பதிவு செய்யுங்கள்',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS இல் ஆண்டு DAR ஐப் பதிவு செய்யுங்கள். அது சமர்ப்பிக்கப்பட்டதைக் காட்டும் பக்கத்தை அனுப்புங்கள்.',
  'Display trade licence copy': 'வர்த்தக உரிமத்தின் நகலைக் காட்சிப்படுத்துங்கள்',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'வர்த்தக உரிமத்தின் நகலைக் காட்சிப்படுத்துங்கள். போட்டோவில் சுவரில் உள்ள நகல் படிக்கும்படி தெரிய வேண்டும்.',
  'Display GST certificate copy': 'GST சான்றிதழ் நகலைக் காட்சிப்படுத்துங்கள்',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST சான்றிதழின் நகலைக் காட்சிப்படுத்துங்கள். சுவரில் உள்ள நகல் தெளிவாகப் படிக்கும்படி போட்டோவில் தெரிய வேண்டும்.',
  'Display weights & measures copy': 'எடைகள் மற்றும் அளவுகள் நகலைக் காட்சிப்படுத்துங்கள்',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'எடைகள் மற்றும் அளவுகள் சான்றிதழின் நகலைக் காட்சிப்படுத்துங்கள். போட்டோவில் சுவரில் உள்ள அது படிக்கும்படி தெரிய வேண்டும்.',
  'Make work permit in SDMS': 'SDMS இல் வேலை அனுமதி உருவாக்குங்கள்',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'எந்தப் பழுதுபார்ப்பு அல்லது தோண்டும் வேலைக்கு முன்பும், SDMS இல் வேலை அனுமதியை உருவாக்கி, அனுமதிப் பக்கத்தை அனுப்புங்கள்.',
  'Keep quality & quantity kit ready': 'தரம் மற்றும் அளவு சோதனைக் கிட்டைத் தயாராக வையுங்கள்',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 லிட்டர் அளவுகலம், வடிகட்டும் காகிதம் மற்றும் அடர்த்தி கிட்டை வரிசையாக வையுங்கள். எல்லாவற்றுடனும் ஒரு போட்டோ.',
  'Display safety signage': 'பாதுகாப்பு அறிவிப்புப் பலகைகளை வையுங்கள்',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'பாதுகாப்பு போஸ்டர்கள் (புகைபிடிக்கக் கூடாது, இன்ஜினை அணையுங்கள், மொபைல் கூடாது) ஒட்டப்பட்டுள்ளன. போட்டோவில் அவை முன்புற வளாகத்தில் தெரிகின்றன.',
  'Keep crocodile clips & bucket ready': 'முதலைக் கிளிப்புகளையும் வாளியையும் தயாராக வையுங்கள்',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'முதலைக் கிளிப் வயர்களையும் அலுமினிய வாளியையும் தயாராக வையுங்கள். இரண்டுடனும் ஒரு போட்டோ.',
  'Keep tanker crocodile clips ready': 'டேங்கர் முதலைக் கிளிப்புகளைத் தயாராக வையுங்கள்',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'டேங்கர் எர்த்திங் கிளிப் வயர்கள் இறக்கும் இடத்தில் பொருத்தப்பட்டுள்ளன. போட்டோவில் அவை தெரிகின்றன.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'பெட்ரோல் பங்க்கில் ஆட்டோமேஷன் இணைப்பை மீண்டும் வேலை செய்ய வையுங்கள் — இதை உங்கள் வெண்டர் சரி செய்வார்.',
  'Approve the pending OTP on the portal.': 'போர்ட்டலில் நிலுவையில் உள்ள OTP ஐ அங்கீகரியுங்கள்.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'இதை உங்கள் சேல்ஸ் ஆபீசரிடம் எடுத்துச் செல்லுங்கள் — தடை அவர்கள் பக்கம் போடப்பட்டுள்ளது.',
  'Check that every dispensing unit and tank is reporting again.':
    'ஒவ்வொரு டிஸ்பென்சிங் யூனிட்டும் டேங்கும் மீண்டும் தகவல் அனுப்புகிறதா என்று சரிபார்ப்பு செய்யுங்கள்.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'காலாண்டு மாக் டிரில் நடத்தி, போர்ட்டலில் டிக்ளரேஷனைத் தாக்கல் செய்யுங்கள்.',
  'Close the electrical audit points and upload the proof.':
    'மின்சார ஆடிட் குறைபாடுகளை முடித்து, ஆதாரத்தை பதிவேற்றுங்கள்.',
  'Put the outlet back on automation.': 'பெட்ரோல் பங்க்கை மீண்டும் ஆட்டோமேஷனில் வையுங்கள்.',
  'Counts only if completed before 10 AM.': 'காலை 10 மணிக்கு முன் முடித்தால் மட்டுமே எண்ணப்படும்.',
  'per vehicle': 'ஒரு வாகனத்துக்கு',
  'per ₹1000': 'ஒவ்வொரு ₹1000 க்கும்',
  'per guest': 'ஒரு விருந்தினருக்கு',
  'per customer': 'ஒரு வாடிக்கையாளருக்கு',
  'per transaction': 'ஒரு பரிவர்த்தனைக்கு',
  'per item': 'ஒரு பொருளுக்கு',
  'per tank': 'ஒரு டேங்குக்கு',
  'per photo': 'ஒரு போட்டோவுக்கு',
  'Clean the sales building and driveway':
    'விற்பனை கட்டிடத்தையும் வழித்தடத்தையும் சுத்தம் செய்யுங்கள்',
  'Clean sales building & driveway': 'விற்பனை கட்டிடம் & வழித்தடம் சுத்தம்',
  'Clean the DU island': 'DU தீவை சுத்தம் செய்யுங்கள்',
  'Clean DU island': 'DU தீவு சுத்தம்',
  'Maintain the air machine': 'ஏர் மெஷினைப் பராமரியுங்கள்',
  'Maintain air machine': 'ஏர் மெஷின் பராமரிப்பு',
  'Give air service to a customer': 'வாடிக்கையாளருக்கு காற்று நிரப்பும் சேவை வழங்குங்கள்',
  'Give air to a vehicle': 'வாகனத்துக்கு காற்று நிரப்புங்கள்',
  'Clean the men’s and women’s toilets': 'ஆண்கள் மற்றும் பெண்கள் கழிப்பறைகளை சுத்தம் செய்யுங்கள்',
  'Clean the toilets': 'கழிப்பறைகளை சுத்தம் செய்யுங்கள்',
  'Clean underground tank chamber': 'நிலத்தடி டேங்க் அறையை சுத்தம் செய்யுங்கள்',
  'Clean the water cooler outside and its surroundings':
    'வெளியே உள்ள குடிநீர் குளிர்விப்பானையும் அதன் சுற்றுப்புறத்தையும் சுத்தம் செய்யுங்கள்',
  'Clean water cooler (outside)': 'குடிநீர் குளிர்விப்பான் சுத்தம் (வெளியே)',
  'Clean the water cooler from inside': 'குடிநீர் குளிர்விப்பானை உள்ளே இருந்து சுத்தம் செய்யுங்கள்',
  'Clean water cooler (inside)': 'குடிநீர் குளிர்விப்பான் சுத்தம் (உள்ளே)',
  'Clean solar panels': 'சோலார் பேனல்களை சுத்தம் செய்யுங்கள்',
  'Stay in proper uniform on the premises during duty hours':
    'பணி நேரத்தில் வளாகத்தில் சரியான சீருடையில் இருங்கள்',
  'Proper uniform on duty': 'பணியில் சரியான சீருடை',
  'Clean uniform, shoes, I-card and cap.': 'சுத்தமான சீருடை, ஷூ, அடையாள அட்டை மற்றும் தொப்பி.',
  'Clean the CCTV cameras': 'CCTV கேமராக்களை சுத்தம் செய்யுங்கள்',
  'Clean CCTV cameras': 'CCTV கேமரா சுத்தம்',
  'Clean the electric panel': 'மின் பேனலை சுத்தம் செய்யுங்கள்',
  'Clean electric panel': 'மின் பேனல் சுத்தம்',
  'Clean and maintain all automation-related equipment':
    'ஆட்டோமேஷன் தொடர்பான எல்லா உபகரணங்களையும் சுத்தம் செய்து பராமரியுங்கள்',
  'Clean & maintain automation equipment': 'ஆட்டோமேஷன் உபகரணங்கள் சுத்தம் & பராமரிப்பு',
  'Clean the inverter': 'இன்வர்டரை சுத்தம் செய்யுங்கள்',
  'Clean inverter': 'இன்வர்டர் சுத்தம்',
  'Clean and maintain the DU': 'DU ஐ சுத்தம் செய்து பராமரியுங்கள்',
  'Clean & maintain DU': 'DU சுத்தம் & பராமரிப்பு',
  'Maintain the green area — watering, weeding, trimming plants':
    'பசுமைப் பகுதியைப் பராமரியுங்கள் — தண்ணீர் ஊற்றுதல், களை எடுத்தல், செடிகளை வெட்டுதல்',
  'Maintain green area': 'பசுமைப் பகுதி பராமரிப்பு',
  'Fix a technical problem in a tap, motor or flush':
    'குழாய், மோட்டார் அல்லது ஃப்ளஷ் தொழில்நுட்பப் பிரச்சனையை சரி செய்யுங்கள்',
  'Fix tap / motor / flush issue': 'குழாய் / மோட்டார் / ஃப்ளஷ் பிரச்சனை சரிசெய்தல்',
  'Any other cleaning-related work beyond the above':
    'மேலே உள்ளவை தவிர சுத்தம் தொடர்பான வேறு எந்த வேலையும்',
  'Other cleaning work': 'மற்ற சுத்தம் வேலை',
  'Check the seals of all DUs': 'எல்லா DU களின் சீல்களையும் சரிபாருங்கள்',
  'Check all DU seals': 'எல்லா DU சீல்களையும் சரிபாருங்கள்',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU பிரச்சனைகள் மற்றும் பராமரிப்பைக் கவனியுங்கள் — மழையிலிருந்து பாதுகாப்பு, நோசில்/ஹோஸ் மாற்றுதல், ஆயில் கசிவை சரி செய்தல், ஃபில்டர் சுத்தம் செய்தல் போன்றவை.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU பராமரிப்பு (நோசில் / ஹோஸ் / கசிவு / ஃபில்டர்)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle':
    'நோசிலில் இருந்து ₹1000 க்கு HSD & XTRA GREEN விற்கவும்',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN விற்பனை செய்யுங்கள்',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'நோசிலில் இருந்து ₹1000 க்கு MS & XP-95 விற்கவும்',
  'Sell MS / XP-95': 'MS / XP-95 விற்பனை செய்யுங்கள்',
  'Clean the generator inside and out and add diesel':
    'ஜெனரேட்டரை உள்ளும் புறமும் சுத்தம் செய்து டீசல் நிரப்புங்கள்',
  'Clean generator & add diesel': 'ஜெனரேட்டர் சுத்தம் & டீசல் நிரப்புதல்',
  'With an entry in the generator log book.': 'ஜெனரேட்டர் லாக் புக்கில் பதிவுடன்.',
  'Turn electric switches off and on daily': 'தினமும் மின் சுவிட்சுகளை அணைத்து இயக்குங்கள்',
  'Daily electric switch on/off': 'தினசரி மின் சுவிட்ச் ஆன்/ஆஃப்',
  'Promptly, morning and evening.': 'தவறாமல், காலையிலும் மாலையிலும்.',
  'Check and fill the battery water': 'பேட்டரி தண்ணீரைச் சரிபார்த்து நிரப்புங்கள்',
  'Check & fill battery water': 'பேட்டரி தண்ணீர் சரிபார்ப்பு & நிரப்புதல்',
  'Do proper marshaling': 'வாகனங்களை சரியாக நிறுத்த வழிகாட்டுங்கள்',
  'Proper marshaling': 'சரியான வழிகாட்டுதல்',
  'Place Servo mobil on the island': 'ஐலண்டில் Servo mobil வையுங்கள்',
  'Display Servo mobil on island': 'ஐலண்டில் Servo mobil காட்சிப்படுத்துங்கள்',
  'Remove Servo mobil from the island': 'ஐலண்டிலிருந்து Servo mobil ஐ எடுத்துவிடுங்கள்',
  'Store Servo mobil at night': 'இரவில் Servo mobil ஐ பத்திரமாக வையுங்கள்',
  'Welcome a guest properly': 'விருந்தினரை முறையாக வரவேற்றுங்கள்',
  'Welcome a guest': 'விருந்தினரை வரவேற்றல்',
  'Inform the dealer and MDG Services in an emergency':
    'அவசர நிலையில் டீலருக்கும் MDG Services க்கும் தெரிவியுங்கள்',
  'Report an emergency': 'அவசரநிலையைத் தெரிவியுங்கள்',
  'Draw oil directly from the tanker lorry into the drum':
    'டேங்கர் லாரியிலிருந்து நேரடியாக ஆயிலை டிரம்மில் எடுங்கள்',
  'Tanker → drum oil transfer': 'டேங்கர் → டிரம் ஆயில் மாற்றம்',
  'Accompany the freight oil with the tanker': 'சரக்கு ஆயிலுடன் டேங்கருடன் செல்லுங்கள்',
  'Accompany freight oil tanker': 'சரக்கு ஆயில் டேங்கருடன் செல்லுதல்',
  'Add a customer to Extra Rewards': 'வாடிக்கையாளரை Extra Rewards இல் சேர்க்கவும்',
  'Add customer to Extra Rewards': 'வாடிக்கையாளரை Extra Rewards இல் சேர்த்தல்',
  'Do a transaction on Extra Power': 'Extra Power இல் பரிவர்த்தனை செய்யுங்கள்',
  'Do a transaction on the swiping machine': 'ஸ்வைப்பிங் மெஷினில் பரிவர்த்தனை செய்யுங்கள்',
  'Swiping-machine transaction': 'ஸ்வைப்பிங் மெஷின் பரிவர்த்தனை',
  'Sell Servo mobil (1 item)': 'Servo mobil விற்பனை செய்யுங்கள் (1 பொருள்)',
  'Sell Servo mobil': 'Servo மொபில் விற்பனை செய்யுங்கள்',
  'Any other DU-related work beyond the above': 'மேலே உள்ளவை தவிர DU தொடர்பான வேறு ஏதேனும் வேலை',
  'Other DU work': 'மற்ற DU வேலை',
  'Fill the DSR book': 'DSR ரெஜிஸ்டரை நிரப்புங்கள்',
  'Fill DSR book': 'DSR ரெஜிஸ்டர் நிரப்புங்கள்',
  'Fill the density book': 'அடர்த்தி ரெஜிஸ்டரை நிரப்புங்கள்',
  'Fill density book': 'அடர்த்தி ரெஜிஸ்டர் நிரப்புங்கள்',
  'Fill the toilet inspection sheet': 'கழிப்பறை ஆய்வுத் தாளை நிரப்புங்கள்',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'கணக்கு புத்தகத்தை எழுதுங்கள் (Credit & Debit, லூப்ரிகன்ட், டிஜிட்டல் பேமெண்ட் போன்றவை)',
  'Write account book': 'கணக்கு ரெஜிஸ்டரை எழுதுங்கள்',
  'Keep the stock board updated': 'ஸ்டாக் போர்டை புதுப்பித்து வையுங்கள்',
  'Update stock board': 'ஸ்டாக் போர்டை புதுப்பியுங்கள்',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services கேட்கும்போது WhatsApp இல் போட்டோக்களை அனுப்புங்கள்',
  'Send WhatsApp photo to MDG': 'MDG க்கு WhatsApp இல் போட்டோ அனுப்புங்கள்',
  'Deposit cash in the bank': 'பணத்தை வங்கியில் டெபாசிட் செய்யுங்கள்',
  'Deposit cash in bank': 'பணத்தை வங்கியில் டெபாசிட் செய்தல்',
  'For the whole day.': 'நாள் முழுவதும்.',
  'Fill the sampling box (complete task)': 'சாம்பிளிங் பாக்ஸை நிரப்புங்கள் (முழுமையான வேலை)',
  'Fill sampling box': 'சாம்பிளிங் பாக்ஸ் நிரப்புங்கள்',
  'Empty and refill the tanker lorry in Automation':
    'Automation இல் டேங்கர் லாரியைக் காலி செய்து மீண்டும் நிரப்புங்கள்',
  'Automation: empty & refill tanker': 'Automation: டேங்கரைக் காலி செய்து நிரப்புங்கள்',
  'Do testing in Automation': 'Automation இல் டெஸ்டிங் செய்யுங்கள்',
  'Help with Automation price change': 'Automation விலை மாற்றத்தில் உதவி',
  'Help with any problem in Automation (after dealer approval)':
    'Automation இல் ஏதேனும் பிரச்சனை இருந்தால் உதவுங்கள் (டீலர் ஒப்புதலுக்குப் பிறகு)',
  'Help with an Automation issue': 'Automation பிரச்சனைக்கு உதவுங்கள்',
  'Take a manual dip of the underground tank along with the water dip':
    'தண்ணீர் டிப்புடன் சேர்த்து நிலத்தடி டேங்கின் மேனுவல் டிப் எடுங்கள்',
  'Manual dip + water dip of tank': 'டேங்கின் மேனுவல் டிப் + தண்ணீர் டிப்',
  '2 points for each tank.': 'ஒவ்வொரு டேங்குக்கும் 2 இடங்கள்.',
  'Report an emergency (major)': 'அவசர நிலையைத் தெரிவியுங்கள் (பெரியது)',
  'Do all the paperwork for the tanker lorry': 'டேங்கர் லாரிக்கான அனைத்து ஆவணங்களையும் முடியுங்கள்',
  'Tanker paperwork': 'டேங்கர் ஆவணங்கள்',
  'Take the density of the tanker lorry': 'டேங்கர் லாரியின் அடர்த்தியை எடுங்கள்',
  'Take tanker density': 'டேங்கர் அடர்த்தி எடுங்கள்',
  'Any other office-related work beyond the above':
    'மேலே உள்ளவை தவிர அலுவலகம் தொடர்பான வேறு ஏதேனும் வேலை',
  'Other office work': 'மற்ற அலுவலக வேலை',
  'Do the customer-attendant accounting (24-hour point)':
    'வாடிக்கையாளர்-ஊழியர் கணக்கை முடியுங்கள் (24 மணி நேர பாயிண்ட்)',
  'Customer-attendant accounting': 'வாடிக்கையாளர்-ஊழியர் கணக்கு',
  'Shake out the tanker lorry when empty': 'டேங்கர் லாரி காலியானதும் அதை உலுக்கி எடுங்கள்',
  'Shake out empty tanker': 'காலி டேங்கரை உலுக்குங்கள்',
  'Take the tanker lorry dip (checking water dip too)':
    'டேங்கர் லாரியின் டிப் எடுங்கள் (தண்ணீர் டிப்பையும் சரிபார்த்து)',
  'Take tanker dip (water + product)': 'டேங்கர் டிப் எடுங்கள் (தண்ணீர் + பொருள்)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'தண்ணீர் மற்றும் பொருள் டிப்பை மேனேஜரிடம் பதிவு செய்யச் சொல்லி, அலுவலகப் பதிவு இருப்பதை உறுதி செய்யுங்கள்.',
  'Do the safety check of the tanker lorry': 'டேங்கர் லாரியின் பாதுகாப்புச் சோதனையைச் செய்யுங்கள்',
  'Tanker safety check': 'டேங்கர் பாதுகாப்புச் சோதனை',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'டேங்கர் லாரியைக் காலி செய்யும்போது முதலை கிளிப்பை இணைத்து, பிறகு எடுத்து வையுங்கள்',
  'Crocodile clip on/off (tanker)': 'முதலை கிளிப் போடுதல்/எடுத்தல் (டேங்கர்)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'டேங்கர் லாரியைக் காலி செய்யும்போது ஃபென்சிங் செயினை இணைத்து, பிறகு எடுத்து வையுங்கள்',
  'Fencing chain on/off (tanker)': 'ஃபென்சிங் செயின் போடுதல்/எடுத்தல் (டேங்கர்)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'டேங்கர் லாரியின் e-lock ஐத் திறப்பதில் பிரச்சனை இருந்தால் உதவுங்கள்',
  'Help open tanker e-lock': 'டேங்கர் e-lock திறக்க உதவுங்கள்',
  'Do any paint-related work inside the petrol pump':
    'பெட்ரோல் பங்குக்குள் பெயிண்ட் தொடர்பான ஏதேனும் வேலை செய்யுங்கள்',
  'Paint work in the pump': 'பங்கில் பெயிண்ட் வேலை',
  'Park vehicles properly inside the petrol pump':
    'பெட்ரோல் பங்குக்குள் வாகனங்களை ஒழுங்காக நிறுத்துங்கள்',
  'Park vehicles properly': 'வாகனங்களை ஒழுங்காக நிறுத்துங்கள்',
  'Do electric work': 'மின்சார வேலை செய்யுங்கள்',
  'Electric work': 'மின்சார வேலை',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'அனைத்து கிரெடிட் வாடிக்கையாளர்களுக்கும் அவர்களின் கிரெடிட் நிலையைத் தெரிவியுங்கள் (SMS, WhatsApp அல்லது போன் மூலம்)',
  'Inform credit customer of balance': 'கிரெடிட் வாடிக்கையாளருக்கு பேலன்ஸ் தொகையைத் தெரிவியுங்கள்',
  'Add a new customer': 'புதிய வாடிக்கையாளரைச் சேர்க்கவும்',
  'Make the morning breakfast': 'காலை உணவைத் தயாரியுங்கள்',
  'Make morning breakfast': 'காலை உணவு தயாரியுங்கள்',
  'Help make the roti for breakfast': 'காலை உணவுக்கு ரொட்டி செய்ய உதவுங்கள்',
  'Help make breakfast roti': 'காலை ரொட்டி செய்ய உதவுங்கள்',
  'Make the afternoon meal (lunch)': 'மதிய உணவைத் தயாரியுங்கள் (லஞ்ச்)',
  'Make lunch': 'லஞ்ச் தயாரியுங்கள்',
  'Make the night meal (dinner)': 'இரவு உணவைத் தயாரியுங்கள் (டின்னர்)',
  'Make dinner': 'டின்னர் தயாரியுங்கள்',
  'Help make the roti at night': 'இரவில் ரொட்டி செய்ய உதவுங்கள்',
  'Help make dinner roti': 'டின்னர் ரொட்டி செய்ய உதவுங்கள்',
  'Wash the kitchen utensils': 'சமையலறைப் பாத்திரங்களைக் கழுவுங்கள்',
  'Wash kitchen utensils': 'சமையலறைப் பாத்திரங்கள் கழுவுங்கள்',
  'Wash the guest utensils': 'விருந்தினர் பாத்திரங்களைக் கழுவுங்கள்',
  'Wash guest utensils': 'விருந்தினர் பாத்திரங்கள் கழுவுங்கள்',
  'Bring the kitchen supplies from the market':
    'சமையலறைப் பொருட்களைச் சந்தையிலிருந்து வாங்கி வாருங்கள்',
  'Bring kitchen supplies': 'சமையலறைப் பொருட்களைக் கொண்டு வாருங்கள்',
  'Drive the vehicle to the refinery, bring the load and return':
    'வாகனத்தை ரிஃபைனரிக்கு ஓட்டிச் சென்று, லோடு எடுத்துக்கொண்டு திரும்பி வாருங்கள்',
  'Drive to refinery for load': 'லோடுக்காக ரிஃபைனரிக்கு ஓட்டிச் செல்லுங்கள்',
  'Accompany the tanker to the refinery for the load and return':
    'டேங்கருடன் ரிஃபைனரிக்குச் சென்று, லோடு எடுத்துக்கொண்டு திரும்பி வாருங்கள்',
  'Accompany tanker for refinery load': 'ரிஃபைனரி லோடுக்கு டேங்கருடன் செல்லுங்கள்',
  'Help when the vehicle breaks down': 'வாகனம் பழுதாகும்போது உதவுங்கள்',
  'Help with a vehicle breakdown': 'வாகனம் பழுதானால் உதவுங்கள்',
  'Do some work on the vehicle to keep it from breaking down':
    'வாகனம் பழுதாகாமல் இருக்க அதில் சில வேலைகளைச் செய்யுங்கள்',
  'Preventive work on the vehicle': 'வாகனத்தில் முன்கூட்டிய பராமரிப்பு வேலை',
  'Sell oil at the petrol pump from the mobile dispenser':
    'நடமாடும் டிஸ்பென்சரிலிருந்து பெட்ரோல் பங்கில் ஆயில் விற்பனை செய்யுங்கள்',
  'Sell oil from mobile dispenser': 'நடமாடும் டிஸ்பென்சரிலிருந்து ஆயில் விற்பனை செய்யுங்கள்',
  'Help when the mobile dispenser has any kind of fault':
    'நடமாடும் டிஸ்பென்சரில் ஏதேனும் கோளாறு இருந்தால் உதவுங்கள்',
  'Help with a mobile dispenser fault': 'நடமாடும் டிஸ்பென்சர் கோளாறுக்கு உதவுங்கள்',
  'Load oil into the mobile dispenser': 'நடமாடும் டிஸ்பென்சரில் ஆயிலை நிரப்புங்கள்',
  'Load oil into mobile dispenser': 'நடமாடும் டிஸ்பென்சரில் ஆயில் நிரப்புங்கள்',
  'Update the mobile dispenser accounts': 'நடமாடும் டிஸ்பென்சரின் கணக்குகளைப் புதுப்பியுங்கள்',
  'Update mobile dispenser accounts': 'நடமாடும் டிஸ்பென்சர் கணக்குகளைப் புதுப்பியுங்கள்',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'நடமாடும் டிஸ்பென்சரின் டோட்டலைசர் ரீடிங்கை WhatsApp இல் பகிருங்கள்',
  'Share totalizer reading on WhatsApp': 'டோட்டலைசர் ரீடிங்கை WhatsApp இல் பகிருங்கள்',
  "Clean the mobile dispenser's filter": 'நடமாடும் டிஸ்பென்சரின் ஃபில்டரைச் சுத்தம் செய்யுங்கள்',
  'Clean mobile dispenser filter': 'நடமாடும் டிஸ்பென்சர் ஃபில்டரைச் சுத்தம் செய்யுங்கள்',
  'Go to another place and deliver oil from the mobile dispenser':
    'வேறு இடத்திற்குச் சென்று மொபைல் டிஸ்பென்சரிலிருந்து எண்ணெய் டெலிவரி செய்யுங்கள்',
  'Deliver oil off-site by mobile dispenser':
    'மொபைல் டிஸ்பென்சர் மூலம் வெளி இடத்தில் எண்ணெய் டெலிவரி',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'வரம்பைத் தாண்டிய நேர்மறை வேறுபாடு: ஆய்வகச் சோதனைக்காக மாதிரிகள் எடுக்கப்படும், அனைத்துப் பொருட்களின் விற்பனையும் விநியோகமும் உடனடியாக நிறுத்தப்படும்.',
  English: 'ஆங்கிலம்',
  'What do I need to do now?': 'நான் இப்போது என்ன செய்ய வேண்டும்?',
  'Where has my setup reached?': 'என் செட்அப் எது வரை வந்துள்ளது?',
  'When will my services start?': 'என் சேவைகள் எப்போது தொடங்கும்?',
  'When will I get my first report?': 'என் முதல் ரிப்போர்ட் எப்போது கிடைக்கும்?',
  'Where do I enter my login?': 'என் லாகினை எங்கே உள்ளிடுவது?',
  'Where do I fill in the bill name and address?': 'பில் பெயர் மற்றும் முகவரியை எங்கே நிரப்புவது?',
  'What is the current stock?': 'தற்போதைய ஸ்டாக் எவ்வளவு?',
  'Acknowledge my TT': 'என் TT ஐ ஒப்புதல் செய்யுங்கள்',
  'Create indent': 'இன்டென்ட் உருவாக்குங்கள்',
  'Which of my services are running?': 'என் சேவைகளில் எவை இயங்குகின்றன?',
  'How far from a highway junction must a pump be?':
    'நெடுஞ்சாலை சந்திப்பிலிருந்து பெட்ரோல் பங்க் எவ்வளவு தூரத்தில் இருக்க வேண்டும்?',
  'How much land does a pump need?': 'ஒரு பெட்ரோல் பங்கிற்கு எவ்வளவு நிலம் தேவை?',
  'Which licences are needed?': 'எந்த உரிமங்கள் தேவை?',
  'How does dealer selection work?': 'டீலர் தேர்வு எப்படி நடக்கிறது?',
  'What does it cost to build a pump?': 'ஒரு பெட்ரோல் பங்க் கட்ட எவ்வளவு செலவாகும்?',
  'What does PESO approve?': 'PESO எதற்கு ஒப்புதல் அளிக்கிறது?',
  'Credit & DOD Monitoring': 'Credit & DOD கண்காணிப்பு',
  'Custom request': 'தனிப்பட்ட கோரிக்கை',
  'Daily Sales Report': 'தினசரி விற்பனை ரிப்போர்ட்',
  'Inspection Reports': 'ஆய்வு ரிப்போர்ட்கள்',
  'IRAS shift data': 'IRAS ஷிஃப்ட் தரவு',
  'BPCL day readings': 'BPCL நாள் ரீடிங்குகள்',
  'HPCL day readings': 'HPCL நாள் ரீடிங்குகள்',
  'HPCL account and orders': 'HPCL கணக்கு மற்றும் ஆர்டர்கள்',
  'HPCL inspection reports': 'HPCL ஆய்வு ரிப்போர்ட்கள்',
  'TT Density': 'TT அடர்த்தி',
  'Tanker documents': 'டேங்கர் ஆவணங்கள்',
  'Water ingress testing': 'தண்ணீர் உள்ளே புகுதல் சோதனை',
  'Calibration subsidy claim': 'அளவீட்டு மானியம் கோரிக்கை',
  'DU OTP acknowledgement': 'DU OTP ஒப்புகை',
  'Mock drill report': 'மாக் டிரில் ரிப்போர்ட்',
  'TT acknowledgement': 'TT ஒப்புதல்',
  'Fuel orders': 'எரிபொருள் ஆர்டர்கள்',
  'Stock check': 'ஸ்டாக் சரிபார்ப்பு',
  Complaints: 'புகார்கள்',
  'Work permits': 'வேலை அனுமதிகள்',
  'Forgot SDMS password': 'SDMS பாஸ்வேர்டு மறந்துவிட்டது',
  'Forgot old SDMS password': 'பழைய SDMS பாஸ்வேர்டு மறந்துவிட்டது',
  'Forgot IRAS password': 'IRAS பாஸ்வேர்டு மறந்துவிட்டது',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'அன்றைய விற்பனையும் டேங்குகளில் உள்ள ஸ்டாக்கும், தினமும் இரண்டு ஷீட்டுகளாக',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil கணக்கிற்கு எவ்வளவு சென்று சேர வேண்டும், எப்போதுக்குள்',
  'the tank water checks, kept up to date on time':
    'டேங்க் தண்ணீர் சோதனைகள், சரியான நேரத்தில் புதுப்பிக்கப்பட்டு',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ஒவ்வொரு புதிய டேங்கரின் அடர்த்தி, உங்கள் சாட்டில் டீமின் குறிப்பிலிருந்து திறக்கும் ரிப்போர்ட்டாக',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'உங்கள் டேங்கரின் ஆவணங்களான சாலை அனுமதி, இன்சூரன்ஸ், உரிமங்கள் ஆகியவை ஓரிடத்தில் வைக்கப்படும்; அவற்றில் ஏதாவது ஒன்று முடியும் தருவாயில் இருந்தால், அதற்கு முன் உங்கள் சாட்டில் எச்சரிக்கை வரும்',
  'whether supply to the pump is open, and what to do if it stops':
    'பெட்ரோல் பங்கிற்கான சப்ளை திறந்திருக்கிறதா, அது நின்றால் என்ன செய்ய வேண்டும்',
  "the pump's inspection reports, kept in one place":
    'பெட்ரோல் பங்கின் ஆய்வு ரிப்போர்ட்கள், ஒரே இடத்தில் வைக்கப்பட்டு',
  'when to order the next tanker, planned a few days ahead':
    'அடுத்த டேங்கரை எப்போது ஆர்டர் செய்ய வேண்டும், சில நாட்களுக்கு முன்பே திட்டமிடப்பட்டு',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'சம்மதம் தெரிவிக்கும் பார்வையாளர்களின் திருப்திகரமான Darpan பதில்கள், இணைக்கப்பட்ட பெட்ரோல் பங்க் பக்கத்தில் சமர்ப்பிக்கப்படும்',
  'the readings of every shift, which the daily sales report is built from':
    'ஒவ்வொரு ஷிஃப்ட்டின் ரீடிங்குகள், இவற்றிலிருந்து தினசரி விற்பனை ரிப்போர்ட் உருவாக்கப்படுகிறது',
  "the day's meter and tank readings, which the daily sales report is built from":
    'அன்றைய மீட்டர் மற்றும் டேங்க் ரீடிங்குகள், இவற்றிலிருந்து தினசரி விற்பனை ரிப்போர்ட் உருவாக்கப்படுகிறது',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'ஒரு HPCL பெட்ரோல் பங்கின் நாள் மீட்டர் மற்றும் டேங்க் ரீடிங்குகள், இவற்றிலிருந்து தினசரி விற்பனை ரிப்போர்ட் உருவாக்கப்படுகிறது',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'பெட்ரோல் பங்க் HPCL க்குச் செலுத்த வேண்டிய தொகை, அதற்கு HPCL விதித்த வட்டி, HPCL பெற்ற பேமெண்ட்கள், ஒவ்வொரு எரிபொருள் ஆர்டரும் எந்த நிலையில் உள்ளது என்பது',
  "an HPCL pump's QA inspection reports, kept in one place":
    'ஒரு HPCL பெட்ரோல் பங்கின் QA ஆய்வு ரிப்போர்ட்கள், ஒரே இடத்தில் வைக்கப்பட்டு',
  'any other piece of work the owner asks MDG for':
    'உரிமையாளர் MDG இடம் கேட்கும் வேறு எந்த வேலையும்',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'ஆண்டு அளவீட்டு மானியம், உரிமையாளருக்காக IndianOil இடமிருந்து கோரப்படுகிறது',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'இரண்டு போட்டோக்கள் மற்றும் பயிற்சி செய்த அவசரநிலை வகையிலிருந்து, உரிமையாளருக்காக IndianOil போர்ட்டலில் தாக்கல் செய்யப்படும் அவசரகால மாக் டிரில் ரிப்போர்ட்',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil இன் டீலர் டிக்ளரேஷன்கள் உரிமையாளருக்காகப் புதுப்பித்த நிலையில் வைக்கப்படும்: தினசரி பாதுகாப்பு டிக்ளரேஷன், இரண்டு போட்டோக்களில் இருந்து வாராந்திர வாஷ்ரூம் தூய்மை டிக்ளரேஷன், ஒருமுறை நிரப்பும் நிலையான படிவம்; ஒருமுறை நிரப்பும் Branded Fuels படிவம் இன்னும் காலியாக இருந்தால் MDG டீம் க்குத் தெரிவிக்கப்படும்',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'உரிமையாளர் சாட்டில் படித்துக் காட்டப்பட்ட ஆர்டருக்கு ஆம் என்று சொன்ன பிறகு, உரிமையாளருக்காக IndianOil போர்ட்டலில் எரிபொருள் ஆர்டர்கள் (இன்டென்ட்கள்) போடப்படுகின்றன, ஒவ்வொரு ஆர்டரும் கண்காணிக்கப்படுகிறது, டேங்கர் ஒதுக்கப்பட்ட உடனே அதன் எண்ணுடனும் ஷிப்மெண்ட் நேரத்துடனும் உரிமையாளர்களுக்கும் மேனேஜருக்கும் சாட்டில் சொல்லப்படுகிறது',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'ஒவ்வொரு டேங்கிலும் இப்போது உள்ள எரிபொருள், உரிமையாளர் அல்லது மேனேஜர் சாட்டில் கேட்கும்போதெல்லாம் IRAS இலிருந்து படிக்கப்பட்டு, ஒவ்வொரு டேங்க், அதன் லிட்டர்கள் மற்றும் ரீடிங் நேரத்துடன் ரிப்போர்ட்டாகக் காட்டப்படுகிறது, இது சாட்டில் டீமின் குறிப்பிலிருந்து திறக்கும்',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'உரிமையாளர் அல்லது மேனேஜர் சாட்டில் கேட்கும்போது, IndianOil மின்சார ஆடிட்டின் திறந்த புள்ளிகள் உரிமையாளருக்காக போர்ட்டலில் முடிக்கப்படுகின்றன: ஒவ்வொரு புள்ளியும் இணங்கியது என்று குறிக்கப்பட்டு, எடுத்த நடவடிக்கை முடிந்தது என்று உள்ளிடப்பட்டு, சேமித்து சமர்ப்பிக்கப்படுகிறது, தாக்கல் செய்தது சாட்டில் சொல்லப்படுகிறது',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'பெட்ரோல் பங்கில் ஏதாவது உடைந்துவிட்டால் — கார்டு மெஷின், ஆட்டோமேஷன், டிஸ்பென்சர் அல்லது வேறு வசதி — உங்கள் சொந்த வார்த்தைகளில் சாட்டில் தெரிவிக்கலாம், உங்கள் ஆம் என்ற பிறகு IndianOil போர்ட்டலில் பதிவு செய்யப்பட்டு, படிப்படியாகப் பின்தொடரப்பட்டு, அது மீண்டும் வேலை செய்கிறது என்று நீங்கள் சொன்னதும் முடிக்கப்படுகிறது',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'வேலை தொடங்கும் முன் பெட்ரோல் பங்கில் இன்ஜினியருக்குத் தேவையான வேலை அனுமதி, சாட்டிலிருந்தே SDMS இல் வழங்கப்படும்: யார் வந்தார், எதற்காக என்று சொல்லுங்கள்; MDG IndianOil இன் படிவத்தை நிரப்பி, உங்கள் லெட்டர்ஹெட்டில் அங்கீகாரக் கடிதத்தை எழுதி, அனுமதி PDF ஐ உங்களுக்கு அனுப்பி, வேலை முடிந்தது என்று நீங்கள் சொன்னதும் அதை முடித்து வைக்கும்',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil பழைய பாஸ்வேர்டை காலாவதியாக்கும்போது புதிய SDMS பாஸ்வேர்டு, உரிமையாளரின் போனுக்கு வரும் OTP மூலம் அமைக்கப்படும்',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'பழைய SDMS லாகினுக்கான (IndianOil இன் Business Login) புதிய பாஸ்வேர்டு, உரிமையாளரின் போனுக்கு வரும் OTP மூலம் அமைக்கப்படும்',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'உரிமையாளர் IRAS பாஸ்வேர்டை மறந்துவிட்டால் புதிய IRAS பாஸ்வேர்டு, உரிமையாளரின் போனுக்கு வரும் OTP மூலம் அமைக்கப்படும்',
  'We have your message': 'உங்கள் மெசேஜ் எங்களுக்குக் கிடைத்தது',
  'We are looking at it': 'நாங்கள் பார்த்துக் கொண்டிருக்கிறோம்',
  'update by {when}': '{when} க்குள் அப்டேட்',
  'We will look at this from 9 am': 'காலை 9 மணியிலிருந்து இதைப் பார்ப்போம்',
  'We are on it · update by {when}': 'நாங்கள் பார்த்துக் கொண்டிருக்கிறோம் · {when} க்குள் அப்டேட்',
  'Taking a little longer than we said': 'நாங்கள் சொன்னதை விட சற்று அதிக நேரம் ஆகிறது',
  'Done ✓': 'முடிந்தது ✓',
  "Send yesterday's DSR again": 'நேற்றைய DSR ஐ மீண்டும் அனுப்புங்கள்',
  'How much diesel did we sell today?': 'இன்று நாம் எவ்வளவு டீசல் விற்றோம்?',
  'How much variation is there in diesel?': 'டீசலில் எவ்வளவு வேறுபாடு உள்ளது?',
  'How much due do I have to pay today?': 'இன்று நான் எவ்வளவு பாக்கி செலுத்த வேண்டும்?',
  'How much DOD is left?': 'DOD இல் எவ்வளவு மீதம் உள்ளது?',
  'How much of my credit limit is left?': 'என் கிரெடிட் வரம்பில் எவ்வளவு மீதம் உள்ளது?',
  'Place a load of 12 KL HSD': '12 KL HSD லோடு ஆர்டர் செய்யுங்கள்',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'நாளைக்கு 8 KL டீசலும் 4 KL பெட்ரோலும் ஆர்டர் செய்யுங்கள்',
  'Cancel this order': 'இந்த ஆர்டரை ரத்து செய்யுங்கள்',
  'How much stock do I have?': 'என்னிடம் எவ்வளவு ஸ்டாக் உள்ளது?',
  'How much diesel is left in the tank?': 'டேங்கில் எவ்வளவு டீசல் மீதம் உள்ளது?',
  'What does the load plan say?': 'லோடு பிளான் என்ன சொல்கிறது?',
  'Show me the tanker plan for the next few days':
    'அடுத்த சில நாட்களுக்கான டேங்கர் பிளானைக் காட்டுங்கள்',
  'Is my supply open or stopped?': 'என் சப்ளை திறந்திருக்கிறதா அல்லது நின்றுவிட்டதா?',
  'How many of today’s tank water checks are recorded?':
    'இன்றைய டேங்க் தண்ணீர் சோதனைகளில் எத்தனை பதிவாகியுள்ளன?',
  'Washroom cleanliness': 'வாஷ்ரூம் சுத்தம்',
  'MDG & Customer Service Standard': 'MDG மற்றும் வாடிக்கையாளர் சேவை தரநிலை',
  'Branded fuels': 'பிராண்டட் எரிபொருட்கள்',
  'Dealer commission paid': 'டீலர் கமிஷன் செலுத்தப்பட்டது',
  'Licence fee (SSLF) recovered': 'உரிமக் கட்டணம் (SSLF) வசூலிக்கப்பட்டது',
  'K0 merchant consent charge': 'K0 வணிகர் சம்மதக் கட்டணம்',
  'Machinery lease / rental charge': 'இயந்திர குத்தகை / வாடகைக் கட்டணம்',
  'Site modernisation EMI recovered': 'தள நவீனமயமாக்கல் EMI வசூலிக்கப்பட்டது',
  'Corpus fund EMI recovered': 'கார்பஸ் நிதி EMI வசூலிக்கப்பட்டது',
  'Fleet card settlement reversed': 'ஃப்ளீட் கார்டு செட்டில்மெண்ட் மாற்றியமைக்கப்பட்டது',
  'SHORT {n}': 'குறைவு {n}',
  SHORT: 'குறைவு',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP ஒப்புகை',
  'SUPPLY IS STOPPED': 'சப்ளை நிறுத்தப்பட்டுள்ளது',
  'ACKNOWLEDGEMENT PENDING': 'ஒப்புகை நிலுவையில் உள்ளது',
  'RO SUPPLY STATUS': 'RO சப்ளை நிலை',
  'PENDING WORK': 'நிலுவையில் உள்ள வேலை',
  '{n1} NOT CLEAR': '{n1} தெளிவாக இல்லை',
  'ALL CLEAR': 'எல்லாம் தெளிவு',
  'STATUS UNCLEAR': 'நிலை தெளிவாக இல்லை',
  'TANKER DENSITY': 'டேங்கர் அடர்த்தி',
  'TANKER NUMBER': 'டேங்கர் எண்',
  INVOICE: 'இன்வாய்ஸ்',
  DENSITY: 'அடர்த்தி',
  'WATER INGRESS TESTING': 'தண்ணீர் உள்புகுதல் சோதனை',
  COMPLIANCE: 'இணக்கம்',
  'WINDOWS RECORDED': 'பதிவு செய்யப்பட்ட இடைவெளிகள்',
  MISSED: 'தவறியவை',
  'OPERATING HOURS': 'செயல்படும் நேரம்',
  'LAST CHECKED': 'கடைசியாகச் சரிபார்த்தது',
  'TIME SLOT': 'நேர இடைவெளி',
  'WATER INGRESS': 'தண்ணீர் உள்புகுதல்',
  'UPDATED ON': 'புதுப்பிக்கப்பட்ட தேதி',
  'SAFETY DECLARATION': 'பாதுகாப்பு டிக்ளரேஷன்',
  'WASHROOM CLEANLINESS': 'கழிவறை சுத்தம்',
  'EMERGENCY NUMBERS': 'அவசர எண்கள்',
  'OTHER MOVEMENTS': 'மற்ற பதிவுகள்',
  'ON PORTAL': 'போர்ட்டலில் உள்ளது',
  FILED: 'சமர்ப்பிக்கப்பட்டது',
  'Add your manager': 'உங்கள் மேனேஜரைச் சேர்க்கவும்',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'உங்கள் குழு என்பதன் கீழ் உங்கள் மேனேஜரைப் பெயர், மொபைல் எண் மற்றும் தற்காலிக பாஸ்வேர்டுடன் சேர்க்கவும்; முதல் முறை சைன்-இன் செய்யும்போது அவர்கள் தங்கள் சொந்த பாஸ்வேர்டைத் தேர்ந்தெடுப்பார்கள். ஒரு பெட்ரோல் பங்கில் ஒன்றுக்கு மேற்பட்ட மேனேஜர்கள் இருக்கலாம்.',
  'Adding your manager': 'உங்கள் மேனேஜரைச் சேர்க்கிறோம்',
  'Settings, then Your team': 'செட்டிங்ஸ், பிறகு உங்கள் டீம்',
  'Name, mobile, temporary password': 'பெயர், மொபைல், தற்காலிக பாஸ்வேர்டு',
  'The manager signs in': 'மேனேஜர் லாகின் செய்கிறார்',
  'Choosing a new password': 'புதிய பாஸ்வேர்டைத் தேர்ந்தெடுத்தல்',
  'The manager chat': 'மேனேஜர் சாட்',
  'More than one manager': 'ஒன்றுக்கு மேற்பட்ட மேனேஜர்கள்',
  'Any question': 'எந்தக் கேள்வியும்',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'தினசரி ஆப்பின் சுற்றுப்பயணம்: இன்றைய பக்கம், மூன்று பட்டன்கள், எங்கள் டீமுடன் உங்கள் சாட் மற்றும் செட்அப் பட்டை, கேள்விகள் கேட்பது, போட்டோ அனுப்பும் பட்டன், ரிப்போர்ட் பட்டன், ரிப்போர்ட்கள் பட்டன், செட்டிங்ஸ், மற்றும் பார்ட்னரைச் சேர்ப்பது.',
  Welcome: 'வரவேற்கிறோம்',
  'The app opens on Today': 'ஆப் இன்று பக்கத்தில் திறக்கிறது',
  'The three buttons at the bottom': 'கீழே உள்ள மூன்று பட்டன்கள்',
  'Chat: straight to our team': 'சாட்: நேராக எங்கள் டீமிடம்',
  'The strip at the top and the setup video': 'மேலே உள்ள பட்டையும் செட்அப் வீடியோவும்',
  'Type or speak': 'டைப் செய்யுங்கள் அல்லது பேசுங்கள்',
  'When you need a person, and where your question stands':
    'உங்களுக்கு ஒரு நபர் தேவைப்படும்போது, உங்கள் கேள்வி எந்த நிலையில் உள்ளது',
  'When MDG asks you for something': 'MDG உங்களிடம் ஏதாவது கேட்கும்போது',
  'The report button': 'ரிப்போர்ட் பட்டன்',
  'The Reports button and your pump today':
    'ரிப்போர்ட்கள் பட்டனும் இன்றைய உங்கள் பெட்ரோல் பங்க்கும்',
  Settings: 'செட்டிங்ஸ்',
  'Add your partner as another owner': 'உங்கள் பார்ட்னரை மற்றொரு உரிமையாளராகச் சேர்க்கவும்',
  'Name, mobile and password, then send the invite':
    'பெயர், மொபைல் மற்றும் பாஸ்வேர்டு, பிறகு அழைப்பை அனுப்புங்கள்',
  'In short': 'சுருக்கமாக',
  'Reports and chat basics': 'ரிப்போர்ட் மற்றும் சாட் அடிப்படைகள்',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'தினசரி சாட் அடிப்படைகள்: ரிப்போர்ட் பட்டன், ஷேர், பழைய ரிப்போர்ட்கள், நீங்கள் அனுப்பிய போட்டோக்கள், தேடல், குரல் மெசேஜ்கள், கேப்ஷனுடன் போட்டோ அல்லது ஆவணம், மற்றும் சாட் பெயருக்குக் கீழே உள்ள வரி.',
  'The report button: opens in the app': 'ரிப்போர்ட் பட்டன்: ஆப்பிலேயே திறக்கும்',
  'Share and Close': 'ஷேர் மற்றும் குளோஸ்',
  'Older reports: the Reports button': 'பழைய ரிப்போர்ட்கள்: ரிப்போர்ட்கள் பட்டன்',
  'Photos you sent: media, links and docs':
    'நீங்கள் அனுப்பிய போட்டோக்கள்: மீடியா, லிங்க்குகள் மற்றும் ஆவணங்கள்',
  'Find by a word: Search': 'ஒரு வார்த்தையால் கண்டுபிடியுங்கள்: தேடல்',
  'A voice note: hold the mic': 'குரல் மெசேஜ்: மைக்கை அழுத்திப் பிடியுங்கள்',
  'A voice note, hands-free: tap the mic once':
    'கைகள் தேவையில்லாத குரல் மெசேஜ்: மைக்கை ஒரு முறை தட்டுங்கள்',
  'A photo or a paper, with a caption': 'போட்டோ அல்லது ஆவணம், கேப்ஷனுடன்',
  'Where your question stands: the line under the name':
    'உங்கள் கேள்வி எந்த நிலையில் உள்ளது: பெயருக்குக் கீழே உள்ள வரி',
  'If you get stuck, write in the chat': 'சிக்கிக் கொண்டால், சாட்டில் எழுதுங்கள்',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store இலிருந்து இன்ஸ்டால் செய்தல், ஆப்பில் உங்கள் பெட்ரோல் பங்கைப் பதிவு செய்தல் (பெயர், மொபைல், பாஸ்வேர்டு, தள வகை, SAP கோடு, விதிமுறைகள்), கணக்கு உடனே திறக்கவில்லை என்றால் என்ன தெரியும், சைன்-இன் செய்தல், பாஸ்வேர்டை மறந்துவிட்டால் வரும் கோடு, மற்றும் அறிவிப்புகளை அனுமதித்தல்.',
  'Just three steps': 'வெறும் மூன்று படிகள்',
  'Install the app': 'ஆப்பை இன்ஸ்டால் செய்யுங்கள்',
  'First time: register': 'முதல் முறை: பதிவு செய்யுங்கள்',
  'If the account does not open at once': 'அக்கவுண்ட் உடனே திறக்கவில்லை என்றால்',
  'Already registered: sign in': 'ஏற்கனவே பதிவு செய்துவிட்டீர்களா: சைன்-இன் செய்யுங்கள்',
  'Forgot your password?': 'உங்கள் பாஸ்வேர்டை மறந்துவிட்டீர்களா?',
  'Press Sign in': 'சைன்-இன் என்பதை அழுத்துங்கள்',
  'Allow notifications': 'அறிவிப்புகளை அனுமதியுங்கள்',
  'The app is running': 'ஆப் இயங்குகிறது',
  'If you need help': 'உங்களுக்கு உதவி தேவைப்பட்டால்',
  'Send your last inspection report': 'உங்கள் கடைசி ஆய்வு ரிப்போர்ட்டை அனுப்புங்கள்',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL பெட்ரோல் பங்க்குகள்: லாகினுக்குப் பிறகு, கடைசி ஆய்வு ரிப்போர்ட்டை MDG சாட்டில் கேட்கும். எந்தப் பக்கம், அதை போட்டோக்களாக அல்லது PDF ஆக எப்படி அனுப்புவது, அது திரும்பி வந்தால் என்ன செய்வது, அது வந்த பிறகுதான் சேவைகள் ஏன் தொடங்குகின்றன',
  'After the HPCL login, MDG asks for the report':
    'HPCL லாகினுக்குப் பிறகு, MDG ரிப்போர்ட்டைக் கேட்கும்',
  'The paper HPCL’s officer gave you': 'HPCL அதிகாரி உங்களுக்குக் கொடுத்த ஆவணம்',
  'The page with the date, time, meters and tanks':
    'தேதி, நேரம், மீட்டர்கள் மற்றும் டேங்குகள் உள்ள பக்கம்',
  'Send photo, or Choose file for a PDF':
    'போட்டோ அனுப்புங்கள், அல்லது PDF க்கு கோப்பைத் தேர்ந்தெடுங்கள்',
  'The whole page, a clear photo; + for more pages':
    'முழுப் பக்கமும், தெளிவான போட்டோ; கூடுதல் பக்கங்களுக்கு +',
  'Sent, MDG is checking': 'அனுப்பப்பட்டது, MDG சரிபார்க்கிறது',
  'The services start only after the report': 'ரிப்போர்ட்டுக்குப் பிறகுதான் சேவைகள் தொடங்கும்',
  'We remind you; ask anything in the chat':
    'நாங்கள் நினைவூட்டுவோம்; சாட்டில் எதை வேண்டுமானாலும் கேளுங்கள்',
  'Kavach photos': 'Kavach போட்டோக்கள்',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG சாட்டில் Kavach பணிக்கான போட்டோ கேட்கும்: போட்டோ அனுப்புங்கள் பட்டனை அழுத்தி, தெளிவான படம் எடுங்கள், MDG டீம் அதைச் சரிபார்த்து, ஏதாவது விடுபட்டிருந்தால் காரணத்துடன் திருப்பி அனுப்பும்.',
  'What Kavach is': 'Kavach என்றால் என்ன',
  'MDG asks for the photo here': 'MDG போட்டோவை இங்கே கேட்கும்',
  'How to take a clear photo': 'தெளிவான போட்டோ எடுப்பது எப்படி',
  "MDG's team checks it": 'MDG டீம் சரிபார்க்கும்',
  'If something is missing': 'ஏதாவது விடுபட்டிருந்தால்',
  'Kavach Shuruaat: help with opening a petrol pump': 'Kavach Shuruaat: பெட்ரோல் பங்க் தொடங்க உதவி',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "பெட்ரோல் பங்க் தொடங்கத் திட்டமிடுகிறீர்களா? ஆப்பைப் பெறுதல், 'நான் ஒரு பெட்ரோல் பங்க் தொடங்க விரும்புகிறேன்' என்பதைத் தேர்ந்தெடுத்தல், சிறிய படிவம், மாதம் ₹199 + GST திட்டம் (பேமெண்ட் விவரங்கள் WhatsApp மற்றும் SMS இல்), சாட்டில் எதை வேண்டுமானாலும் கேட்பது, திட்டப் பக்கம், மற்றும் Dealer Kavach க்கு மாறுதல்.",
  'Planning a petrol pump?': 'பெட்ரோல் பங்க் தொடங்கத் திட்டமிடுகிறீர்களா?',
  'Get the app': 'ஆப்பைப் பெறுங்கள்',
  'Choose on the first screen': 'முதல் திரையில் தேர்ந்தெடுங்கள்',
  'The short form': 'சுருக்கமான படிவம்',
  'State, district and a few easy questions': 'மாநிலம், மாவட்டம் மற்றும் சில எளிய கேள்விகள்',
  '₹199 + GST a month, details on WhatsApp and SMS':
    'மாதம் ₹199 + GST, விவரங்கள் WhatsApp மற்றும் SMS இல்',
  'Get the payment details again': 'பேமெண்ட் விவரங்களை மீண்டும் பெறுங்கள்',
  'Ask anything in the chat': 'சாட்டில் எதையும் கேளுங்கள்',
  'Answers based on the rule books': 'விதிமுறை புத்தகங்களின் அடிப்படையில் பதில்கள்',
  'Hindi or English, any time': 'இந்தி அல்லது ஆங்கிலம், எப்போது வேண்டுமானாலும்',
  'Your plan page': 'உங்கள் திட்டப் பக்கம்',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "பெட்ரோல் பங்க் தொடங்கத் திட்டமிடுகிறீர்களா? 'நான் ஒரு பெட்ரோல் பங்க் தொடங்க விரும்புகிறேன்' என்பதைத் தேர்ந்தெடுத்தல், சிறிய படிவம், மாதம் ₹199 + GST திட்டம் (பேமெண்ட் விவரங்கள் WhatsApp மற்றும் SMS இல்), சாட்டில் எதை வேண்டுமானாலும் கேட்பது, திட்டப் பக்கம், மற்றும் Dealer Kavach க்கு மாறுதல்.",
  "The manager's first day": 'மேனேஜரின் முதல் நாள்',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'புதிய மேனேஜருக்கு: சைன்-இன் செய்யுங்கள் (பதிவு செய்ய வேண்டாம்), உங்கள் சொந்த பாஸ்வேர்டு, இன்று பக்கம், மேனேஜர் சாட், ரிப்போர்ட் பட்டன், போட்டோ அல்லது ஆவணத்தை அனுப்புதல், மற்றும் செட்டிங்ஸ்.',
  'Sign in (do not register)': 'சைன்-இன் செய்யுங்கள் (பதிவு செய்ய வேண்டாம்)',
  'Choose your own password': 'உங்கள் சொந்த பாஸ்வேர்டைத் தேர்ந்தெடுங்கள்',
  'The Today page and the three buttons': 'இன்று பக்கமும் மூன்று பட்டன்களும்',
  'Your one chat: the Manager chat': 'உங்கள் ஒரே சாட்: மேனேஜர் சாட்',
  'When MDG asks for a photo or a paper': 'MDG போட்டோ அல்லது ஆவணம் கேட்கும்போது',
  'Settings: account, language, help videos': 'செட்டிங்ஸ்: கணக்கு, மொழி, உதவி வீடியோக்கள்',
  'How to send MDG your papers and licences':
    'MDG க்கு உங்கள் ஆவணங்களையும் உரிமங்களையும் அனுப்புவது எப்படி',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG சாட்டில் ஆவணம் கேட்கும்: போட்டோ அல்லது PDF அனுப்புங்கள், ஒன்று முடியப்போகும் முன் MDG உங்களுக்கு நினைவூட்டும்',
  'MDG keeps your papers and licences': 'MDG உங்கள் ஆவணங்களையும் உரிமங்களையும் பாதுகாக்கிறது',
  'We ask for a paper in the chat': 'சாட்டில் ஆவணம் கேட்கிறோம்',
  'Tap Send photo, take a clear photo': 'போட்டோ அனுப்பு பட்டனை அழுத்தி, தெளிவான போட்டோ எடுங்கள்',
  'Sent, then received': 'அனுப்பப்பட்டது, பிறகு பெறப்பட்டது',
  'We remind you before the date runs out': 'தேதி முடியும் முன் நினைவூட்டுகிறோம்',
  'Any question, ask in chat': 'எந்தக் கேள்வியையும் சாட்டில் கேளுங்கள்',
  'Payments & receipts: your bills, receipts and GST invoices':
    'பேமெண்ட்கள் & ரசீதுகள்: உங்கள் பில்கள், ரசீதுகள் மற்றும் GST இன்வாய்ஸ்கள்',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ஆப்பில் உங்கள் பில்கள் எங்கே உள்ளன: செட்டிங்ஸில் பேமெண்ட்கள் & ரசீதுகள் (உரிமையாளருக்கு மட்டும்), ஒவ்வொரு பில்லும் எந்த நிலையில் உள்ளது, முடிந்த பில்லின் ரசீது, மற்றும் அதன் GST இன்வாய்ஸைத் திறந்து டவுன்லோடு செய்தல்.',
  'Settings → Payments & receipts (owner only)':
    'செட்டிங்ஸ் → பேமெண்ட் மற்றும் ரசீதுகள் (உரிமையாளர் மட்டும்)',
  'Your bills and where each one stands': 'உங்கள் பில்கள் மற்றும் ஒவ்வொன்றும் எந்த நிலையில் உள்ளது',
  'Open a bill that is done: the receipt': 'முடிந்த பில்லைத் திறக்கவும்: ரசீது',
  'The GST invoice and Download': 'GST இன்வாய்ஸ் மற்றும் டவுன்லோடு',
  'If the invoice says it is being prepared': 'இன்வாய்ஸ் தயாராகிக் கொண்டிருக்கிறது என்று வந்தால்',
  'Adding a warrior': 'வாரியரைச் சேர்ப்பது',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'உங்கள் பெட்ரோல் பங்கில் வேலை செய்பவர்களை (வாரியர்கள்) ஆப்பில் சேர்க்கலாம்: பெயரை எழுதுங்கள், விருப்பமிருந்தால் போன் மற்றும் பணியை எழுதி, சேமியுங்கள்',
  'Who the warriors are': 'வாரியர்கள் யார்',
  "Type the warrior's name": 'வாரியரின் பெயரை எழுதுங்கள்',
  'Phone and role (optional)': 'போன் மற்றும் பணி (விருப்பம்)',
  'Save the warrior': 'வாரியரைச் சேமியுங்கள்',
  'The warrior is added': 'வாரியர் சேர்க்கப்பட்டார்',
  'Adding more warriors': 'மேலும் வாரியர்களைச் சேர்ப்பது',
  'Giving staff points and submitting them':
    'ஊழியர்களுக்குப் புள்ளிகள் கொடுப்பதும் சமர்ப்பிப்பதும்',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'Warriors & points இல்: யார் வேலை செய்தார்கள், என்ன செய்தார்கள் என்பதைத் தேர்ந்தெடுங்கள் (ஒவ்வொரு வரியிலும் புள்ளிகள் உள்ளன), அதைப் பட்டியலில் சேருங்கள், பிறகு காகிதப் பதிவின் போட்டோவுடன் சமர்ப்பியுங்கள். சமர்ப்பித்த பிறகே புள்ளிகள் பலகையில் சேரும்; சமர்ப்பித்த பட்டியலை ஆப்பில் மாற்ற முடியாது.',
  'Give points: who did the work': 'புள்ளிகள் கொடுங்கள்: யார் வேலை செய்தார்கள்',
  'Pick what they did, the points beside each':
    'அவர்கள் செய்ததைத் தேர்ந்தெடுங்கள், ஒவ்வொன்றின் அருகிலும் புள்ளிகள்',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "அதைச் செய்த அனைவரும், 'மற்றவை' வேலைக்கு ஒரு விளக்கம், பட்டியலில் சேர்க்கவும்",
  'Pending submission: the list waits': 'சமர்ப்பிப்பு நிலுவையில்: பட்டியல் காத்திருக்கிறது',
  'Final submit, with a photo of the paper record':
    'இறுதி சமர்ப்பிப்பு, காகிதப் பதிவின் போட்டோவுடன்',
  'Points join the board once submitted': 'சமர்ப்பித்த பிறகு புள்ளிகள் பலகையில் சேரும்',
  'Why we need your login': 'உங்கள் லாகின் ஏன் தேவை',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'பில் முகவரி சேமிக்கப்பட்டவுடன் சாட்டில் வரும் லாகின் பெட்டி: SDMS மற்றும் IRAS ஆகிய இரண்டு போர்ட்டல்களுக்கும் யூசர் ஐடி மற்றும் பாஸ்வேர்டு, மற்றும் அது எப்படிப் பாதுகாப்பாக வைக்கப்படுகிறது.',
  'Both portal logins': 'இரண்டு போர்ட்டல் லாகின்களும்',
  'What each portal holds': 'ஒவ்வொரு போர்ட்டலிலும் என்ன இருக்கிறது',
  "MDG's team works for you": 'MDG டீம் உங்களுக்காக வேலை செய்கிறது',
  'Everything arrives in this chat': 'எல்லாமே இந்த சாட்டில் வரும்',
  'Your password is kept safe': 'உங்கள் பாஸ்வேர்டு பாதுகாப்பாக வைக்கப்படுகிறது',
  'The login box': 'லாகின் பெட்டி',
  'If you change the password': 'பாஸ்வேர்டை மாற்றினால்',
  'The portal login box for BPCL and HPCL pumps':
    'BPCL மற்றும் HPCL பெட்ரோல் பங்க்குகளுக்கான போர்ட்டல் லாகின் பெட்டி',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'பில் வந்தவுடன் சாட்டில் வரும் பெட்டி: BPCL பெட்ரோல் பங்குக்கு BPCL போர்ட்டல் மற்றும் BROMA/eConnect, HPCL பெட்ரோல் பங்குக்கு HPCL போர்ட்டல்; அதை நிரப்புதல், சேமித்தல், மற்றும் பாஸ்வேர்டு மாறினால் என்ன செய்வது.',
  'Right after the bill, the box arrives in the chat': 'பில் வந்தவுடன், பெட்டி சாட்டில் வரும்',
  'Which portals: BPCL two, HPCL one': 'எந்த போர்ட்டல்கள்: BPCL இரண்டு, HPCL ஒன்று',
  'Fill in the user ID and password, then Save':
    'யூசர் ஐடி மற்றும் பாஸ்வேர்டை நிரப்புங்கள், பிறகு சேமியுங்கள்',
  'Kept safe, never shown in the chat': 'பாதுகாப்பாக வைக்கப்படும், சாட்டில் ஒருபோதும் காட்டப்படாது',
  'All logins in: the strip moves on':
    'எல்லா லாகின்களும் வந்துவிட்டன: ஸ்ட்ரிப் அடுத்த படிக்குச் செல்லும்',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL பெட்ரோல் பங்க்: பிறகு கடைசி ஆய்வு ரிப்போர்ட்டின் போட்டோ',
  'Password changed? Press Change': 'பாஸ்வேர்டு மாறியதா? மாற்று என்பதை அழுத்துங்கள்',
  'Settings: profile, password, language and log out':
    'செட்டிங்ஸ்: சுயவிவரம், பாஸ்வேர்டு, மொழி மற்றும் லாக் அவுட்',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'செட்டிங்ஸில் என்ன உள்ளது, அதை எப்படிப் பயன்படுத்துவது: உங்கள் சுயவிவரம், பாஸ்வேர்டை மாற்றுதல், மொழியை மாற்றுதல், அறிவிப்பு வரி (இயக்கத்தில், அணைத்து, இன்னும் இயக்கப்படவில்லை), உங்களிடம் ஒன்றுக்கு மேற்பட்ட பெட்ரோல் பங்க் இருந்தால் மாறுதல், மற்றும் லாக் அவுட் செய்தல்.',
  'Open Settings and see your profile': 'செட்டிங்ஸைத் திறந்து உங்கள் ப்ரொஃபைலைப் பாருங்கள்',
  'Change your password: Account': 'உங்கள் பாஸ்வேர்டை மாற்றுங்கள்: கணக்கு',
  'Change the language': 'மொழியை மாற்றுங்கள்',
  'The notifications row': 'அறிவிப்புகள் வரிசை',
  'More than one pump: Switch pump': 'ஒன்றுக்கு மேற்பட்ட பெட்ரோல் பங்க்: Switch pump',
  'Log out': 'லாக் அவுட்',
  'Your setup, step by step': 'உங்கள் செட்டப், படிப்படியாக',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'இந்த சாட்டில் ஐந்து செட்டப் படிகள்: நிறுவனம், பில் முகவரி, பேமெண்ட், லாகின்கள், தொடக்கம். பில் முகவரி சேமிக்கப்பட்டவுடன் பில் வரும், பேமெண்ட்டுக்காக எதுவும் காத்திருக்காது: லாகின் படி உடனே திறக்கும். சிக்கலா? போனில் உங்களுடன் சேர்ந்து டீம் ஒரு படியை நிரப்பும்.',
  'You are registered': 'நீங்கள் பதிவு செய்யப்பட்டுவிட்டீர்கள்',
  'The strip at the top': 'மேலே உள்ள பட்டை',
  'Step 1: Company': 'படி 1: நிறுவனம்',
  'Step 2: Bill address': 'படி 2: பில் முகவரி',
  'Step 3: Payment': 'படி 3: பேமெண்ட்',
  'Step 4: Logins': 'படி 4: லாகின்கள்',
  'Last step: Start': 'கடைசி படி: தொடங்குங்கள்',
  'If a step waits or you get stuck': 'ஒரு படி காத்திருந்தால் அல்லது சிக்கிக்கொண்டால்',
  'Credit & DOD: how much to deposit, and by when':
    'Credit & DOD: எவ்வளவு டெபாசிட் செய்ய வேண்டும், எப்போதுக்குள்',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'டெபாசிட் செய்ய வேண்டிய தொகையும் எப்போதுக்குள் என்பதும்: இன்று பக்கத்தில் உள்ள பாக்கி டைல், பிறகு தொகை, தேதி, மீதமுள்ள நாட்கள் மற்றும் கிரெடிட் வரம்பு வளையத்துடன் ரிப்போர்ட்.',
  'How much to deposit, and by when': 'எவ்வளவு டெபாசிட் செய்ய வேண்டும், எப்போதுக்குள்',
  'The amount, the date, the days left': 'தொகை, தேதி, மீதமுள்ள நாட்கள்',
  'Your credit limit: used and left': 'உங்கள் கிரெடிட் வரம்பு: பயன்படுத்தியது மற்றும் மீதம்',
  'Nothing to work out': 'கணக்கிட எதுவும் இல்லை',
  'To start: your SDMS login': 'தொடங்க: உங்கள் SDMS லாகின்',
  'Ask it like this': 'இப்படிக் கேளுங்கள்',
  'Daily Sales Report (DSR)': 'தினசரி விற்பனை ரிப்போர்ட் (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'தினசரி விற்பனை ரிப்போர்ட் (DSR): இன்று பக்கத்தில் உள்ள விற்பனை டைல், ஆப்பில் திறக்கும் ரிப்போர்ட் (விற்பனை, ஸ்டாக், பெறப்பட்டவை, ரெஜிஸ்டரின் சொந்த அட்டவணை), சாட்டில் உள்ள ரிப்போர்ட் பட்டன், மற்றும் சாட்டில் நீங்கள் கேட்கக்கூடியவை.',
  'The sales tile on Today': 'இன்று பக்கத்தில் விற்பனை டைல்',
  'The report: sales, stock, received': 'ரிப்போர்ட்: விற்பனை, ஸ்டாக், பெறப்பட்டவை',
  "The register's own table": 'ரெஜிஸ்டரின் சொந்த அட்டவணை',
  'The report button in the chat': 'சாட்டில் ரிப்போர்ட் பட்டன்',
  'The team does the rest': 'மீதியை டீம் பார்த்துக்கொள்ளும்',
  'Fuel orders from the chat': 'சாட்டிலிருந்து ஃப்யூயல் ஆர்டர்கள்',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'சாட்டில் டேங்கர் லோடை ஆர்டர் செய்யவும் ரத்து செய்யவும்: விடுபட்டதை மட்டுமே கேட்போம், முழு ஆர்டரையும் உங்களுக்கு மீண்டும் எழுதிக் காட்டுவோம், நீங்கள் ஆம் என்பதற்கு முன் எதையும் செய்ய மாட்டோம்.',
  'Order in the chat': 'சாட்டிலேயே ஆர்டர்',
  'We ask only what is missing': 'குறைவானதை மட்டுமே கேட்கிறோம்',
  'Your own tanker or a hired one': 'உங்கள் சொந்த டேங்கர் அல்லது வாடகை டேங்கர்',
  'The whole order is written back to you': 'முழு ஆர்டரும் உங்களுக்கு மீண்டும் எழுதி அனுப்பப்படும்',
  'Nothing is placed without your yes': 'உங்கள் ஆம் இல்லாமல் எதுவும் வைக்கப்படாது',
  'After the yes': 'ஆம் என்றதற்குப் பிறகு',
  'When a load is already in': 'ஒரு லோடு ஏற்கெனவே வந்திருக்கும்போது',
  'The tanker number comes to the chat': 'டேங்கர் எண் சாட்டிற்கு வரும்',
  'Cancelling, the same way': 'ரத்து செய்வதும் அதே முறையில்',
  'If the order is refused': 'ஆர்டர் மறுக்கப்பட்டால்',
  'Say it like this': 'இப்படிச் சொல்லுங்கள்',
  'Load planner': 'லோடு பிளானர்',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'அடுத்த டேங்கரை எப்போது ஆர்டர் செய்வது: இன்று பக்கத்திலிருந்தும் சாட் பட்டனிலிருந்தும் வரும் அடுத்த டேங்கர் ரிப்போர்ட், இன்று ஆர்டர் செய்ய வேண்டுமா, எந்த எரிபொருள், ஒவ்வொரு கம்பார்ட்மென்ட்டிலும் எவ்வளவு போகும், வரும் நாட்களுக்கான திட்டம், மற்றும் சாட்டில் கேட்பது.',
  'When to order the next tanker': 'அடுத்த டேங்கரை எப்போது ஆர்டர் செய்வது',
  'It goes with the daily sales report': 'இது தினசரி விற்பனை ரிப்போர்ட்டுடன் வரும்',
  'The Next tanker button in the chat': 'சாட்டில் உள்ள அடுத்த டேங்கர் பட்டன்',
  'Which fuel in each compartment': 'ஒவ்வொரு அறையிலும் எந்த எரிபொருள்',
  'The plan for the coming days': 'வரும் நாட்களுக்கான திட்டம்',
  'Order by it': 'இதன்படி ஆர்டர் செய்யுங்கள்',
  'Stock in your tanks': 'உங்கள் டேங்க்குகளில் ஸ்டாக்',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'புதிய சேவை: உங்கள் டேங்க்குகளில் எவ்வளவு எரிபொருள் உள்ளது என்று கேளுங்கள். சாட்டில் டேங்க் ஸ்டாக் பட்டன், ஒவ்வொரு டேங்க்கின் எரிபொருள் மற்றும் தண்ணீருடன் ரிப்போர்ட், அளவீடு எடுத்த நேரம், உரிமையாளர் மற்றும் மேனேஜர் இருவரும் கேட்கலாம்.',
  'New: stock in your tanks': 'புதியது: உங்கள் டேங்க்குகளில் ஸ்டாக்',
  'Ask in your own words': 'உங்கள் சொந்த வார்த்தைகளில் கேளுங்கள்',
  'Each tank, the water and the total': 'ஒவ்வொரு டேங்க், தண்ணீர் மற்றும் மொத்தம்',
  'The time of the reading': 'அளவீடு எடுத்த நேரம்',
  'Owners and the manager': 'உரிமையாளர்களும் மேனேஜரும்',
  'RO supply status': 'RO சப்ளை நிலை',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'உங்கள் பெட்ரோல் பங்குக்கு சப்ளை திறந்திருக்கிறதா என்பது: இன்று பக்கத்தில் கவனிக்க வேண்டியவை கார்டு, நிலை மற்றும் கேட்டுடன் ரிப்போர்ட், நிலுவையில் உள்ளவை மற்றும் செய்ய வேண்டியவை, சரியாக உள்ளவற்றுக்கு டிக், சாட்டில் கேட்கும் வசதி.',
  'It goes with the tank water checks': 'இது டேங்க் தண்ணீர் சரிபார்ப்புகளுடன் வரும்',
  'The report: the state at the top': 'ரிப்போர்ட்: மேலே நிலை',
  'What is pending and what to do': 'நிலுவையில் உள்ளவை மற்றும் செய்ய வேண்டியவை',
  'What is fine has a tick': 'சரியாக உள்ளவற்றுக்கு டிக் உண்டு',
  'Tank water checks': 'டேங்க் தண்ணீர் சரிபார்ப்புகள்',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'டேங்க் தண்ணீர் சரிபார்ப்புகள்: ஒவ்வொரு சரிபார்ப்புக்கும் அதன் சொந்த நேரம் உண்டு, எங்கள் டீம் அதை நேரத்தில் பதிவு செய்கிறது; இன்று பக்கத்தில் உள்ள தண்ணீர் டைல், முழு நாளுடன் ரிப்போர்ட் (பதிவானது அல்லது தவறியது), போர்ட்டல் லாகின், மற்றும் சாட்டில் கேட்பது.',
  'Every check has its own time': 'ஒவ்வொரு சரிபார்ப்புக்கும் தனி நேரம் உண்டு',
  'Our team files it on time': 'எங்கள் டீம் சரியான நேரத்தில் தாக்கல் செய்கிறது',
  'The water tile on Today': 'இன்று பக்கத்தில் தண்ணீர் டைல்',
  "The report: the day's record": 'ரிப்போர்ட்: அன்றைய பதிவு',
  'What it needs: the SDMS login': 'இதற்குத் தேவை: SDMS லாகின்',
  'Reading your stock variation sheet': 'உங்கள் ஸ்டாக் வேறுபாட்டுத் தாளைப் படிப்பது',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'தினசரி ரிப்போர்ட்டுடன் வரும் ஸ்டாக் வேறுபாடு ரிப்போர்ட்டைப் படிப்பது: எந்த எரிபொருள் குறைவு அல்லது சரி, அனுமதிக்கப்பட்ட வரம்புப் பட்டை மற்றும் நீங்கள் எங்கே இருக்கிறீர்கள், மைனஸ் மற்றும் பிளஸ், வரம்புக்கு வெளியே இருந்தால் என்ன செய்வது.',
  'The stock difference report': 'ஸ்டாக் வித்தியாச ரிப்போர்ட்',
  'On top: which fuel, and the mark': 'மேலே: எந்த எரிபொருள், மற்றும் குறி',
  'The bar: the permitted band and where you are':
    'பட்டை: அனுமதிக்கப்பட்ட வரம்பும் நீங்கள் இருக்கும் இடமும்',
  'Minus is short, plus is over': 'மைனஸ் என்றால் குறைவு, பிளஸ் என்றால் கூடுதல்',
  'What to do when it is outside the limit': 'வரம்புக்கு வெளியே இருந்தால் என்ன செய்வது',
  'Tell the team in the chat': 'சாட்டில் டீமிடம் சொல்லுங்கள்',
  'Do not stay quiet': 'அமைதியாக இருக்காதீர்கள்',
  'What MDG does for your pump': 'உங்கள் பெட்ரோல் பங்குக்காக MDG செய்வது',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG டீம் பெட்ரோல் பங்குக்காக ஒவ்வொரு நாளும் செய்வது, ஒரே பார்வையில்: விற்பனை ரிப்போர்ட் மற்றும் ஸ்டாக் வேறுபாடு, கிரெடிட் மற்றும் DOD, தண்ணீர் சரிபார்ப்புகள், டேங்கர்கள், சப்ளை, ஆவணங்கள் மற்றும் உரிம நினைவூட்டல்கள், Kavach சரிபார்ப்புகள். அனைத்தும் இன்று பக்கத்திலும், ரிப்போர்ட் பட்டனிலும், சாட்டிலும்.',
  "MDG's team does the daily work": 'MDG டீம் தினசரி வேலையைச் செய்கிறது',
  'Everything comes to you': 'எல்லாம் உங்களுக்கு வந்து சேரும்',
  'The sales report and the stock difference': 'விற்பனை ரிப்போர்ட்டும் ஸ்டாக் வித்தியாசமும்',
  'Water checks, on time': 'தண்ணீர் சரிபார்ப்புகள், சரியான நேரத்தில்',
  'Tankers: the plan and the density': 'டேங்கர்கள்: திட்டமும் அடர்த்தியும்',
  'Whether supply is open': 'சப்ளை திறந்திருக்கிறதா என்பது',
  'Papers, licences and Kavach': 'ஆவணங்கள், உரிமங்கள் மற்றும் Kavach',
  'Ask anything': 'எதையும் கேளுங்கள்',
  "What's new in the app": 'ஆப்பில் புதியவை',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ஆப் இப்போது இன்று பக்கத்தில் திறக்கிறது: உங்கள் வேலை, கவனிக்க வேண்டியவை, இன்று உங்கள் பெட்ரோல் பங்க். சாட்டில் ரிப்போர்ட்டை ஆப்புக்குள்ளேயே திறக்கும் ரிப்போர்ட் பட்டன், பகிர் மற்றும் மூடு, கீழே மூன்று டேப்கள்: இன்று, சாட்கள், ரிப்போர்ட்கள்.',
  'Your work, one at a time': 'உங்கள் வேலை, ஒவ்வொன்றாக',
  'Needs a look': 'கவனிக்க வேண்டியவை',
  'Your pump today': 'இன்று உங்கள் பெட்ரோல் பங்க்',
  'The sales report table': 'விற்பனை ரிப்போர்ட் அட்டவணை',
  'The three tabs': 'மூன்று டேப்கள்',
  'The letterhead for the letter of authorization': 'அங்கீகார கடிதத்துக்கான லெட்டர்ஹெட்',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'ஒவ்வொரு வேலை அனுமதியுடனும் வரும் அங்கீகாரக் கடிதத்தை MDG எழுதிச் சமர்ப்பிக்கும்; நீங்கள் எதிலும் கையெழுத்திட வேண்டாம். முதல் முறை, லெட்டர்ஹெட்டைத் தேர்ந்தெடுங்கள்: உங்கள் சொந்த வெற்றுத் தாளின் போட்டோ, அல்லது MDG இன் சொந்தத் தாள். ஒரு முறை மட்டுமே தேர்ந்தெடுக்க வேண்டும்.',
  'MDG writes the letter, you sign nothing':
    'MDG கடிதம் எழுதுகிறது, நீங்கள் எதிலும் கையெழுத்திட வேண்டாம்',
  'Choose the letterhead, once': 'லெட்டர்ஹெட்டை ஒருமுறை தேர்ந்தெடுங்கள்',
  'A photo of your own letterhead': 'உங்கள் சொந்த லெட்டர்ஹெட்டின் போட்டோ',
  "MDG's letterhead": 'MDG லெட்டர்ஹெட்',
  'You choose only once': 'ஒருமுறை மட்டுமே தேர்ந்தெடுக்க வேண்டும்',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'சுத்தம் குறித்த அறிவிப்புக்காக IndianOil க்கு இந்த வாரம் உங்கள் கழிவறையின் 2 போட்டோக்கள் தேவை, ஒன்று வெளியிலிருந்து, ஒன்று உள்ளிருந்து. அவற்றை கீழே அனுப்புங்கள், மீதியை நாங்கள் தாக்கல் செய்கிறோம்.',
  'The photos have already been sent. We are filing the declaration.':
    'போட்டோக்கள் ஏற்கனவே அனுப்பப்பட்டுவிட்டன. நாங்கள் அறிவிப்பை தாக்கல் செய்கிறோம்.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'கடைசி அறிவிப்பை எங்களால் தாக்கல் செய்ய முடியவில்லை, அதைப் பார்த்துக் கொண்டிருக்கிறோம். இப்போது உங்களிடமிருந்து எதுவும் தேவையில்லை.',
  'The declarations service is not switched on for this outlet.':
    'இந்த பெட்ரோல் பங்க்கிற்கு அறிவிப்புகள் சேவை இயக்கப்படவில்லை.',
  'The portal does not offer this fuel for this pump.':
    'இந்த பெட்ரோல் பங்க்கிற்கு இந்த எரிபொருளை போர்ட்டல் வழங்கவில்லை.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'இரண்டும் வேண்டுமென்றால், நீங்கள் எதுவும் செய்ய வேண்டாம். ஒன்று தவறாக இருந்தால், எங்களிடம் சொல்லுங்கள் — நாங்கள் எதையும் தாங்களாகவே ரத்து செய்ய மாட்டோம்.',
  'IndianOil will do this itself': 'IndianOil இதைத் தானே செய்யும்',
  'This outlet is not active any more.': 'இந்த பெட்ரோல் பங்க் இனி செயலில் இல்லை.',
  'This account is no longer active.': 'இந்த கணக்கு இனி செயலில் இல்லை.',
  'That report just changed. Try again.':
    'அந்த ரிப்போர்ட் இப்போதுதான் மாறியது. மீண்டும் முயற்சி செய்யுங்கள்.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'இப்போது நிரப்ப எதுவும் இல்லை: மாதம் மாறிவிட்டது, மொத்தம் முழு மாதத்தையும் உள்ளடக்கியது.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1ஆம் தேதி முதல் {days}ஆம் தேதி வரை விற்ற லிட்டரை, 0 முதல் {max} வரை ஒரு எண்ணாகக் கொடுங்கள்.',
  'The figure could not be saved to the DSR settings.':
    'அந்த எண்ணை DSR அமைப்புகளில் சேமிக்க முடியவில்லை.',
  'That DU has nothing pending any more.': 'அந்த DU க்கு இனி நிலுவையில் எதுவும் இல்லை.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'இது இப்போது IndianOil இடம் சமர்ப்பிக்கப்படுகிறது. ஒரு நிமிடம் காத்திருங்கள்.',
  'Press “Do it for me” first.': 'முதலில் “எனக்காக செய்யுங்கள்” ஐ அழுத்துங்கள்.',
  'There is no DU OTP acknowledgement pending.': 'நிலுவையில் உள்ள DU OTP ஒப்புகை எதுவும் இல்லை.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'இந்த பெட்ரோல் பங்க்கிற்கான அளவுத்திருத்தச் சான்றிதழ் எங்களிடம் இன்னும் இல்லை. அதைப் பதிவேற்றுங்கள், அல்லது eMaaptaul இலிருந்து பெறுங்கள்.',
  'Something is still missing. Fill every step first.':
    'இன்னும் ஏதோ விடுபட்டுள்ளது. முதலில் எல்லா படிகளையும் நிரப்புங்கள்.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'நிகழ்வு {id} இன் OTP தேதியை போர்ட்டலில் இருந்து படிக்க முடியவில்லை, அதனால் அளவுத்திருத்த தேதி தெரியவில்லை. MDG டீம் அதைப் பார்க்கும்.',
  'That file was not uploaded for this outlet. Upload it again.':
    'அந்த கோப்பு இந்த பெட்ரோல் பங்க்கிற்காக பதிவேற்றப்படவில்லை. மீண்டும் பதிவேற்றுங்கள்.',
  'The upload did not arrive. Upload the file again.':
    'பதிவேற்றம் வந்து சேரவில்லை. கோப்பை மீண்டும் பதிவேற்றுங்கள்.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP ஒப்புகை சேவை இந்த பெட்ரோல் பங்க்குடன் இணைக்கப்படவில்லை.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'DU OTP ஒப்புகை சேவை இந்த பெட்ரோல் பங்க்கிற்கு தற்காலிகமாக நிறுத்தப்பட்டுள்ளது.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ஒரு டிரில்லை இன்று அல்லது நேற்றுக்கு மட்டுமே பதிவு செய்ய முடியும். தேதியை மீண்டும் தேர்ந்தெடுங்கள்.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'இன்றைக்கான டிரில்லைப் பதிவு செய்ய இது மிகவும் முன்னதாக உள்ளது. நேற்றைத் தேர்ந்தெடுங்கள், அல்லது காலை 10 மணிக்குப் பிறகு மீண்டும் முயற்சி செய்யுங்கள்.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'அந்த போட்டோ 5 MB ஐ விடப் பெரியது, IndianOil இன் பக்கம் அதை ஏற்காது. சிறியதை அனுப்புங்கள்.',
  'That file is not a picture. Send a photo of the drill.':
    'அந்த கோப்பு ஒரு படம் இல்லை. டிரில்லின் போட்டோவை அனுப்புங்கள்.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'அந்த கோப்பு JPEG, PNG அல்லது WebP படம் இல்லை. டிரில்லின் போட்டோவை அனுப்புங்கள்.',
  'A mock drill report is already open for this outlet.':
    'இந்த பெட்ரோல் பங்க்கிற்கு ஒரு மாக் டிரில் ரிப்போர்ட் ஏற்கனவே திறந்திருக்கிறது.',
  'There is no mock drill report open. Start one first.':
    'திறந்திருக்கும் மாக் டிரில் ரிப்போர்ட் எதுவும் இல்லை. முதலில் ஒன்றைத் தொடங்குங்கள்.',
  'There is no mock drill report open.': 'திறந்திருக்கும் மாக் டிரில் ரிப்போர்ட் எதுவும் இல்லை.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'இது இப்போது IndianOil இன் போர்ட்டலில் பதிவு செய்யப்படுகிறது. ஒரு நிமிடம் காத்திருங்கள்.',
  'That report has already been sent. It cannot be changed now.':
    'அந்த ரிப்போர்ட் ஏற்கனவே அனுப்பப்பட்டுவிட்டது. இப்போது அதை மாற்ற முடியாது.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'Field Officer இன் ஒப்புதலுக்காக IndianOil இல் ஏற்கனவே ஒரு மாக் டிரில் ரிப்போர்ட் காத்திருக்கிறது, அதனால் இன்னொன்றை இப்போது தாக்கல் செய்ய முடியாது. நாங்கள் மீண்டும் சரிபார்க்கிறோம்; சில நிமிடங்களில் முயற்சி செய்யுங்கள்.',
  'The mock drill service is not switched on for this outlet.':
    'இந்த பெட்ரோல் பங்க்கிற்கு மாக் டிரில் சேவை இயக்கப்படவில்லை.',
  'The mock drill service is not attached to this outlet.':
    'இந்த பெட்ரோல் பங்க்கிற்கு மாக் டிரில் சேவை இணைக்கப்படவில்லை.',
  'The mock drill service is paused for this outlet.':
    'இந்த பெட்ரோல் பங்க்கிற்கு மாக் டிரில் சேவை இடைநிறுத்தப்பட்டுள்ளது.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'இந்த பெட்ரோல் பங்க்கிற்கு எந்த மாக் டிரில்லும் இன்னும் அங்கீகரிக்கப்படவில்லை. புதியதைத் தொடங்குங்கள்.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'இந்த ரிப்போர்ட் கடைசி டிரில்லையே மீண்டும் பயன்படுத்துகிறது. வேறு அவசரநிலையைத் தேர்ந்தெடுக்க “புதிய வகை டிரில்” ஐத் தேர்ந்தெடுங்கள்.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'இந்த ரிப்போர்ட் கடைசி டிரில்லின் போட்டோக்களையே மீண்டும் பயன்படுத்துகிறது. புதியவற்றை அனுப்ப “புதிய வகை டிரில்” ஐத் தேர்ந்தெடுங்கள்.',
  'Pick which emergency you practised first.':
    'முதலில் நீங்கள் எந்த அவசரநிலையைப் பயிற்சி செய்தீர்கள் என்பதைத் தேர்ந்தெடுங்கள்.',
  'Send both photos of the drill first ({n} are needed).':
    'முதலில் டிரில்லின் இரண்டு போட்டோக்களையும் அனுப்புங்கள் ({n} தேவை).',
  'Say which day you did the drill first (today or yesterday).':
    'முதலில் நீங்கள் எந்த நாளில் டிரில் செய்தீர்கள் என்று சொல்லுங்கள் (இன்று அல்லது நேற்று).',
  'The scenario and both photos are needed first.':
    'முதலில் சூழ்நிலையும் இரண்டு போட்டோக்களும் தேவை.',
  'The approved drill is gone. Start a new one.':
    'அங்கீகரிக்கப்பட்ட டிரில் இல்லாமல் போய்விட்டது. புதியதைத் தொடங்குங்கள்.',
  'There is no step before this one.': 'இதற்கு முந்தைய படி எதுவும் இல்லை.',
  'That work permit is not here': 'அந்த வேலை அனுமதி இங்கே இல்லை',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'இந்த பெட்ரோல் பங்க்கிற்கு இப்போது MDG வேலை அனுமதிகளை வழங்க முடியாது (சேவை நிறுத்தப்பட்டுள்ளது அல்லது SDMS லாகின் வேலை செய்யவில்லை). தயவுசெய்து SDMS இல் நீங்களே வழங்குங்கள், அல்லது இந்த சாட்டில் MDG டீமிடம் கேளுங்கள்.',
  'Finish the permit you are already filling in first.':
    'முதலில் நீங்கள் ஏற்கனவே நிரப்பிக் கொண்டிருக்கும் அனுமதியை முடியுங்கள்.',
  'That answer did not work. Please try again.':
    'அந்த பதில் வேலை செய்யவில்லை. தயவுசெய்து மீண்டும் முயற்சி செய்யுங்கள்.',
  'No such file': 'அப்படி ஒரு கோப்பு இல்லை',
  'No such complaint': 'அப்படி ஒரு புகார் இல்லை',
  'This one is not yours to answer': 'இதற்குப் பதில் சொல்வது உங்களுடைய வேலை இல்லை',
  'That is not one of the choices': 'அது தேர்வுகளில் ஒன்று இல்லை',
  'Tell me what is still wrong': 'இன்னும் என்ன தவறு என்று எங்களிடம் சொல்லுங்கள்',
  'Pick one': 'ஒன்றைத் தேர்ந்தெடுங்கள்',
  'That does not fit the question': 'அது கேள்விக்குப் பொருந்தவில்லை',
  'Pick one of the buttons': 'பட்டன்களில் ஒன்றைத் தேர்ந்தெடுங்கள்',
  'That is not in the summary': 'அது சுருக்கத்தில் இல்லை',
  'It is not on the portal yet': 'அது இன்னும் போர்ட்டலில் இல்லை',
  'I could not read that day': 'அந்த நாளைப் படிக்க முடியவில்லை',
  'That day has not come yet': 'அந்த நாள் இன்னும் வரவில்லை',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ஐ காலியாக விட முடியாது. ஒரு பதிலைத் தேர்ந்தெடுங்கள்.',
  '"{name}" — pick a state from the list.':
    '"{name}" — பட்டியலில் இருந்து ஒரு மாநிலத்தைத் தேர்ந்தெடுங்கள்.',
  '"{name}" — pick one of the choices.': '"{name}" — தேர்வுகளில் ஒன்றைத் தேர்ந்தெடுங்கள்.',
  '"{name}" — write an answer.': '"{name}" — ஒரு பதிலை எழுதுங்கள்.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — தயவுசெய்து {max} எழுத்துகளுக்கு மிகாமல் வைத்திருங்கள்.',
  '"{name}" — write a number.': '"{name}" — ஒரு எண்ணை எழுதுங்கள்.',
  '"{name}" — the number cannot be less than {min}.':
    '"{name}" — எண் {min} ஐ விடக் குறைவாக இருக்கக்கூடாது.',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — எண் {max} ஐ விட அதிகமாக இருக்கக்கூடாது.',
  '"{name}" — answer yes or no.': '"{name}" — ஆம் அல்லது இல்லை என்று பதில் சொல்லுங்கள்.',
  '"{name}" — pick a real date.': '"{name}" — சரியான தேதியைத் தேர்ந்தெடுங்கள்.',
  '"{name}" cannot be answered here.': '"{name}" க்கு இங்கே பதில் அளிக்க முடியாது.',
  'One of these questions is not on the form any more. Please open the form again.':
    'இந்த கேள்விகளில் ஒன்று இனி படிவத்தில் இல்லை. தயவுசெய்து படிவத்தை மீண்டும் திறங்கள்.',
  '{0} tank gave no reading and is not counted':
    '{0} டேங்கில் ரீடிங் கிடைக்கவில்லை, அதனால் அது கணக்கில் எடுக்கப்படவில்லை',
  '{0} tanks gave no reading and are not counted':
    '{0} டேங்குகளில் ரீடிங் கிடைக்கவில்லை, அதனால் அவை கணக்கில் எடுக்கப்படவில்லை',
  'Complaint filed, number {0}.': 'புகார் பதிவு செய்யப்பட்டது, எண் {0}.',
  'Complaint filed.': 'புகார் பதிவு செய்யப்பட்டது.',
  'Complaint filed again, new number {0}.': 'புகார் மீண்டும் பதிவு செய்யப்பட்டது, புதிய எண் {0}.',
  'Complaint filed again.': 'புகார் மீண்டும் பதிவு செய்யப்பட்டது.',
  'Complaint filed ({0})': 'புகார் பதிவு செய்யப்பட்டது ({0})',
  'Engineer {0} ({1}) is on it.': 'இன்ஜினியர் {0} ({1}) இதைப் பார்த்துக் கொண்டிருக்கிறார்.',
  'Engineer {0} is on it.': 'இன்ஜினியர் {0} இதைப் பார்த்துக் கொண்டிருக்கிறார்.',
  'He is expected within {0} hours.':
    'அவர் {0} மணி நேரத்திற்குள் வருவார் என எதிர்பார்க்கப்படுகிறது.',
  "Your Dealer's Kavach bill was due on {0}.":
    'உங்கள் Dealer Kavach பில் {0} அன்று செலுத்த வேண்டியதாக இருந்தது.',
  'Tanker number now: {0} (was {1})': 'டேங்கர் எண் இப்போது: {0} (முன்பு {1})',
  'Tanker number now: {0}': 'டேங்கர் எண் இப்போது: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'டேங்கர் {0} க்கான ஒப்புகையை உங்கள் சார்பாக நாங்கள் பதிவு செய்துள்ளோம். வாகனத்தின் நிலை {1} என்று பதிவு செய்யப்பட்டுள்ளது; நாங்கள் வாகனத்தை ஆய்வு செய்யவில்லை.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'டேங்கர் {0} ({1} இன்வாய்ஸ்கள்) க்கான ஒப்புகையை உங்கள் சார்பாக நாங்கள் பதிவு செய்துள்ளோம். வாகனத்தின் நிலை {2} என்று பதிவு செய்யப்பட்டுள்ளது; நாங்கள் வாகனத்தை ஆய்வு செய்யவில்லை.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'டேங்கருக்கான ஒப்புகையை உங்கள் சார்பாக நாங்கள் பதிவு செய்துள்ளோம். வாகனத்தின் நிலை {0} என்று பதிவு செய்யப்பட்டுள்ளது; நாங்கள் வாகனத்தை ஆய்வு செய்யவில்லை.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'டேங்கருக்கான ({0} இன்வாய்ஸ்கள்) ஒப்புகையை உங்கள் சார்பாக நாங்கள் பதிவு செய்துள்ளோம். வாகனத்தின் நிலை {1} என்று பதிவு செய்யப்பட்டுள்ளது; நாங்கள் வாகனத்தை ஆய்வு செய்யவில்லை.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'கவனியுங்கள்: போர்ட்டலில் பற்றாக்குறை காட்டப்படுகிறது. நாங்கள் எந்த கிளெய்மும் தாக்கல் செய்யவில்லை; மாற்றம் தேவைப்பட்டால், தயவுசெய்து உங்கள் IndianOil விற்பனை அதிகாரியிடம் பேசுங்கள்.',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil போர்ட்டலில் {0} DU OTP ஒப்புகைகள் நிலுவையில் உள்ளன:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil போர்ட்டலில் ஒரு DU OTP ஒப்புகை நிலுவையில் உள்ளது:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, நோசில் {1} — {2}',
  'Tank {0}': 'டேங்க் {0}',
  '{0} total ({1} tanks)': 'மொத்தம் {0} ({1} டேங்க்குகள்)',
  'Read at {0}': '{0} மணிக்கு எடுக்கப்பட்டது',
  '{0} of {1} windows recorded': '{1} நேர இடைவெளிகளில் {0} பதிவாகியுள்ளன',
  '{0} to {1}': '{0} முதல் {1} வரை',
  '{0}evaporation & handling on sales ({1} L)':
    '{0}ஆவியாதல் மற்றும் கையாளுதல், விற்பனையில் ({1} L)',
  'Stock at 6 AM, {0}': 'காலை 6 மணிக்கு ஸ்டாக், {0}',
  'Tanker {0}': 'டேங்கர் {0}',
  'Order on {0}': '{0} அன்று ஆர்டர்',
  'Unload on {0}': '{0} அன்று இறக்குதல்',
  'Orders for the next {0} days': 'அடுத்த {0} நாட்களுக்கான ஆர்டர்கள்',
  'Deposit {0} before ordering': 'ஆர்டர் செய்வதற்கு முன் {0} டெபாசிட் செய்யுங்கள்',
  'Credit covers this tanker ({0} available)':
    'இந்த டேங்கருக்கு கிரெடிட் போதுமானது ({0} கையிருப்பில் உள்ளது)',
  '{0} of {1} · full list in the app': '{1} இல் {0} · முழு பட்டியல் ஆப்பில் உள்ளது',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} இல் மிகச் சமீபத்திய {0} காட்டப்படுகின்றன — கீழே உள்ள மொத்தங்கள் அனைத்து {1} ஐயும் உள்ளடக்கியவை',
  'Charged, of these {0}': 'கட்டணம் வசூலிக்கப்பட்டது, இவற்றில் {0}',
  'Paid to you, of these {0}': 'உங்களுக்குச் செலுத்தப்பட்டது, இவற்றில் {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} நிபந்தனை(கள்) போர்ட்டலில் இருந்து படிக்க முடியவில்லை — தயவுசெய்து அவற்றை நேரடியாகச் சரிபார்த்துக் கொள்ளுங்கள்.',
  'Short: {0} L': 'பற்றாக்குறை: {0} L',
  '{0}: total short {1} L · claim short {2} L':
    '{0}: மொத்த பற்றாக்குறை {1} L · கிளெய்ம் பற்றாக்குறை {2} L',
  'and {0} more — see the app': 'மேலும் {0} உள்ளன — ஆப்பில் பாருங்கள்',
  '{0} items': '{0} பொருட்கள்',
  '{0} items pending': '{0} பொருட்கள் நிலுவையில் உள்ளன',
  '{0} acknowledgements': '{0} ஒப்புகைகள்',
  'Order {0} is cancelled on the portal.': 'ஆர்டர் {0} போர்ட்டலில் ரத்து செய்யப்பட்டுள்ளது.',
  'Your order is cancelled on the portal.': 'உங்கள் ஆர்டர் போர்ட்டலில் ரத்து செய்யப்பட்டுள்ளது.',
  'The portal did not cancel order {0}.': 'போர்ட்டல் ஆர்டர் {0} ஐ ரத்து செய்யவில்லை.',
  'The portal did not cancel your order.': 'போர்ட்டல் உங்கள் ஆர்டரை ரத்து செய்யவில்லை.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ஆர்டர் {0} க்கு ரத்து செய்யும் பொத்தான் அழுத்தப்பட்டது, ஆனால் போர்ட்டலின் பதிலைப் படிக்க முடியவில்லை. நாங்கள் ஆர்டர் பட்டியலைச் சரிபார்த்து உங்களுக்குத் தெரிவிப்போம்.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'உங்கள் ஆர்டருக்கு ரத்து செய்யும் பொத்தான் அழுத்தப்பட்டது, ஆனால் போர்ட்டலின் பதிலைப் படிக்க முடியவில்லை. நாங்கள் ஆர்டர் பட்டியலைச் சரிபார்த்து உங்களுக்குத் தெரிவிப்போம்.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ஆர்டர் {0} ரத்து செய்யப்படவில்லை — 30 நிமிடங்களுக்குள் போர்ட்டலை அணுக முடியவில்லை.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'உங்கள் ஆர்டர் ரத்து செய்யப்படவில்லை — 30 நிமிடங்களுக்குள் போர்ட்டலை அணுக முடியவில்லை.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ஆர்டர் {0} இப்போது IndianOil இன் ஆர்டர் பட்டியலில் இல்லை, அதனால் ரத்து செய்ய எதுவும் மீதமில்லை. நாங்கள் எதையும் மாற்றவில்லை.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'உங்கள் ஆர்டர் இப்போது IndianOil இன் ஆர்டர் பட்டியலில் இல்லை, அதனால் ரத்து செய்ய எதுவும் மீதமில்லை. நாங்கள் எதையும் மாற்றவில்லை.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ஆர்டர் {0} ரத்து செய்யப்படவில்லை — போர்ட்டல் அதை ரத்து செய்யும் வசதியை வழங்கவில்லை, அல்லது நாங்கள் தேர்ந்தெடுக்கக்கூடிய காரணம் எதையும் வழங்கவில்லை. எதுவும் மாறவில்லை.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'உங்கள் ஆர்டர் ரத்து செய்யப்படவில்லை — போர்ட்டல் அதை ரத்து செய்யும் வசதியை வழங்கவில்லை, அல்லது நாங்கள் தேர்ந்தெடுக்கக்கூடிய காரணம் எதையும் வழங்கவில்லை. எதுவும் மாறவில்லை.',
  'IndianOil has stopped your supply until it is submitted.':
    'இது சமர்ப்பிக்கப்படும் வரை IndianOil உங்கள் சப்ளையை நிறுத்தியுள்ளது.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'இதை விரைவில் சமர்ப்பிக்க வேண்டும், இல்லையெனில் IndianOil உங்கள் சப்ளையை நிறுத்தக்கூடும்.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'இதை நாங்கள் உங்களுக்காகச் சமர்ப்பிப்போம். கீழே உள்ள “எனக்காக செய்யுங்கள்” ஐ அழுத்தி, அது கேட்பதை அனுப்புங்கள்.',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'DU OTP ஒப்புகையை நாங்கள் IndianOil க்கு சமர்ப்பித்துள்ளோம்:',
  'When the pump opens: Dealer Kavach': 'பெட்ரோல் பங்க் திறக்கும்போது: Dealer Kavach',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: நோசில் ஊழியரைச் சேர்ப்பது',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ஆப்பில் உரிமையாளர் நோசில் ஊழியரைப் பெயர் மற்றும் 6 இலக்க PIN உடன் சேர்க்கிறார்; அவர் பெட்ரோல் பங்க்கின் போனில் லாகின் செய்கிறார், அல்லது உரிமையாளரின் WhatsApp க்கு அனுப்பப்படும் குறியீட்டைக் கொண்டு அவருடைய சொந்த போன் சேர்கிறது, அவர் வேலையை விட்டு விலகும்போது அவர் முடக்கப்படுகிறார்.',
  'Add a nozzle man': 'நோசில் ஊழியரைச் சேருங்கள்',
  'Menu, then Staff': 'மெனு, பிறகு ஊழியர்',
  'New person: name and role': 'புதிய நபர்: பெயர் மற்றும் பொறுப்பு',
  'A 6-digit PIN, then Save': '6 இலக்க PIN, பிறகு சேமியுங்கள்',
  'Signing in on the pump phone': 'பெட்ரோல் பங்க் போனில் லாகின் செய்வது',
  'His own phone: send him the steps': 'அவருடைய சொந்த போன்: அவருக்கு படிகளை அனுப்புங்கள்',
  'On his phone: add it to the pump': 'அவருடைய போனில்: பெட்ரோல் பங்கில் சேர்த்துக் கொள்ளுங்கள்',
  'The WhatsApp code, then his PIN': 'WhatsApp குறியீடு, அதன் பிறகு அவருடைய PIN',
  'Switch off one who leaves': 'விலகுபவரை முடக்குங்கள்',
  'After switching off': 'நிறுத்திய பிறகு',
  'His name on every fill': 'ஒவ்வொரு நிரப்புதலிலும் அவருடைய பெயர்',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: பில்லின் லெட்டர்ஹெட், மற்றும் ஒரு பில் எந்த நேரம் வரை செல்லும்',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"பெட்ரோல் பங்க் விவரங்கள்" இல் இரண்டு லோகோக்கள், பெயருக்குக் கீழே உள்ள வரி, பில்களில் அச்சிடப்படும் எண்கள் ஆகியவற்றைச் சேர்த்திடுங்கள், அல்லது அச்சிடப்பட்ட லெட்டர்ஹெட்டின் படத்தைச் சேர்த்திடுங்கள்; "பில் போடுங்கள்" இல் பில் எந்த நேரம் வரை செல்லும் என்பதைத் தேர்ந்தெடுங்கள்.',
  'the bill’s letterhead, and till what time a bill runs':
    'பில்லின் லெட்டர்ஹெட், மற்றும் ஒரு பில் எந்த நேரம் வரை செல்லும்',
  'The two logos': 'இரண்டு லோகோக்கள்',
  'Name and numbers': 'பெயர் மற்றும் எண்கள்',
  'Or a picture of the letterhead': 'அல்லது லெட்டர்ஹெட்டின் படம்',
  'Till what time': 'எத்தனை மணி வரை',
  'The letterhead on the bill': 'பில்லில் உள்ள லெட்டர்ஹெட்',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: தினசரி வேலை (நிரப்புதல்கள், விளக்குகள், பில்கள், பேமெண்ட்கள்)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'நோசில் ஊழியரின் நாள்: பெயர் மற்றும் PIN, லாரி எண், பச்சை கார்டு, ரூபாயை டைப் செய்வது, ஒரு போட்டோ மற்றும் "முடிந்தது"; சிவப்பு மற்றும் மஞ்சள் கார்டுகள்; "இன்று நான் நிரப்பியவை"; பிறகு உரிமையாளரின் நாள்: மொத்த பாக்கி, பில்கள் மற்றும் பெறப்பட்ட பேமெண்ட்கள்.',
  'the daily work (fills, lights, bills, payments)':
    'தினசரி வேலை (நிரப்புதல்கள், விளக்குகள், பில்கள், பேமெண்ட்கள்)',
  'At the nozzle': 'நோசிலில்',
  'My fills today': 'இன்று என் நிரப்புதல்கள்',
  'The owner’s day': 'உரிமையாளரின் நாள்',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: பச்சை, சிவப்பு, ஆம்பர் கார்டு மற்றும் தவறான நிரப்புதலைச் சரிசெய்வது',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'நோசிலில்: பச்சை என்றால் நிரப்புங்கள்; சிவப்பு என்றால் இன்று கோரிக்கை இல்லை (கிரெடிட் இல்லை, கேஷ் பரவாயில்லை); ரூபாய் மீதமுள்ள கிரெடிட்டைத் தாண்டினால் மேனேஜரின் PIN தேவை. தவறான நிரப்புதல் இரண்டு நிமிடங்களுக்குள் "திருத்துங்கள்" மூலம் சரி செய்யப்படும்.',
  'the green, red and amber card, and fixing a wrong fill':
    'பச்சை, சிவப்பு, ஆம்பர் கார்டு மற்றும் தவறான நிரப்புதலைச் சரிசெய்வது',
  'The green card': 'பச்சை கார்டு',
  'The red card': 'சிவப்பு கார்டு',
  'More than the credit left': 'மீதமுள்ள கிரெடிட்டை விட அதிகம்',
  'A wrong fill': 'தவறான நிரப்புதல்',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: தவறான அல்லது மறந்துவிட்ட PIN (Pump ஆப்)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'தவறான PIN எத்தனை முயற்சிகள் மீதம் உள்ளன என்பதைக் காட்டும்; ஐந்து தவறான முயற்சிகள் அதை பதினைந்து நிமிடங்களுக்குப் பூட்டிவிடும். உரிமையாளர் PIN ஐ "ஊழியர்கள்" பகுதியிலிருந்து மாற்றுவார், நீங்கள் உங்கள் சொந்த PIN ஐ "மெனு" வில் இருந்து மாற்றுவீர்கள், முதன்மை உரிமையாளர் பூட்டப்பட்டிருந்தால் MDG ஐ அழையுங்கள்.',
  'a wrong or forgotten PIN (Pump app)': 'தவறான அல்லது மறந்துவிட்ட PIN (Pump ஆப்)',
  'A wrong PIN': 'தவறான PIN',
  'The owner changes the PIN': 'உரிமையாளர் PIN ஐ மாற்றுகிறார்',
  'Try again': 'மீண்டும் முயற்சி செய்யுங்கள்',
  'Changing your own PIN': 'உங்கள் சொந்த PIN ஐ மாற்றுவது',
  'The primary owner’s PIN': 'முதன்மை உரிமையாளரின் PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: உங்கள் சொந்த போனில் பெட்ரோல் பங்கில் சேர்வது (எந்த பட்டன்?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ஏற்கனவே Khata Kavach இல் உள்ள பெட்ரோல் பங்க்கில் சேருவது: "இந்த போனை பெட்ரோல் பங்க்கில் சேர்த்திடுங்கள்" என்பதை அழுத்துங்கள், முதன்மை உரிமையாளரின் எண்ணை டைப் செய்யுங்கள், குறியீடு அவருடைய WhatsApp க்கு செல்லும், பிறகு உங்கள் பெயர் மற்றும் PIN. மேலும், தவறான பட்டனை அழுத்திவிட்டால் என்ன செய்ய வேண்டும் என்பதும்.',
  'join a pump with your own phone (which button?)':
    'உங்கள் சொந்த போனில் பெட்ரோல் பங்கில் சேர்வது (எந்த பட்டன்?)',
  'The right button': 'சரியான பட்டன்',
  'The owner’s number': 'உரிமையாளரின் எண்',
  'The code': 'கோடு',
  'Your name, your PIN': 'உங்கள் பெயர், உங்கள் PIN',
  'Tapped the wrong button?': 'தவறான பட்டனை அழுத்திவிட்டீர்களா?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: உரிமையாளராக்குவது, அல்லது மேனேஜராக இறங்குவது',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ஆப்பில் ஒரு உரிமையாளர் யாரையும் உரிமையாளராக்கலாம், அல்லது ஒரு உரிமையாளரை மேனேஜராக்கலாம். முதன்மை உரிமையாளர் (பெட்ரோல் பங்க்கைத் தொடங்கியவர்) முதலில் அந்தப் பொறுப்பை ஒப்படைக்கிறார், மற்றொரு உரிமையாளரின் WhatsApp க்கு அனுப்பப்படும் குறியீடு மூலம், பிறகு விலகலாம். மேனேஜர்களாலும் நோசில் ஊழியர்களாலும் இதைச் செய்ய முடியாது.',
  'Make an owner, or step down': 'உரிமையாளராக்குங்கள், அல்லது இறங்குங்கள்',
  'Menu, Staff, and Owner as the role': 'மெனு, ஊழியர், பொறுப்பாக உரிமையாளர்',
  'The app explains first, then Yes': 'ஆப் முதலில் விளக்குகிறது, பிறகு ஆம்',
  'Make another owner a manager': 'மற்றொரு உரிமையாளரை மேனேஜராக்குங்கள்',
  'After he becomes a manager': 'அவர் மேனேஜரான பிறகு',
  'The primary owner hands over first': 'முதன்மை உரிமையாளர் முதலில் ஒப்படைக்கிறார்',
  'Make another owner the primary': 'மற்றொரு உரிமையாளரை முதன்மையாக்குங்கள்',
  'Your PIN, then their mobile': 'உங்கள் PIN, அதன் பிறகு அவர்களுடைய மொபைல்',
  'The code from their WhatsApp': 'அவர்களின் WhatsApp இலிருந்து வந்த கோடு',
  'Now your own name, then Manager': 'இப்போது உங்கள் சொந்த பெயர், பிறகு மேனேஜர்',
  'Step down to manager yourself': 'நீங்களே மேனேஜராக இறங்குங்கள்',
  'Only an owner decides': 'உரிமையாளர் மட்டுமே முடிவு செய்வார்',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: புதிய நபருக்கு போன் கொடுங்கள் (உரிமையாளருக்காக)',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'உரிமையாளருக்கு: மெனுவில் "போன்கள்" என்பதைத் திறவுங்கள், முதல் முறை உங்கள் எண்ணை உறுதிசெய்யுங்கள், நான்கு படிகளை புதிய நபருக்கு WhatsApp இல் அனுப்புங்கள், குறியீட்டை அவரிடம் மட்டும் கொடுங்கள். சேர்ந்த போனில் "PIN இன்னும் உள்ளிடப்படவில்லை" என்று காட்டும், தொலைந்த போனை முடக்கலாம்.',
  'give a new person a phone (for the owner)': 'புதிய நபருக்கு போன் கொடுங்கள் (உரிமையாளருக்காக)',
  'The Phones page': 'போன்கள் பக்கம்',
  'Confirm your number first': 'முதலில் உங்கள் எண்ணை உறுதி செய்யுங்கள்',
  'Send it to the new person': 'புதிய நபருக்கு அனுப்புங்கள்',
  'Who gets the code': 'கோடு யாருக்குக் கிடைக்கும்',
  'His first PIN': 'அவருடைய முதல் PIN',
  'Switch a phone off': 'ஒரு போனை நிறுத்துங்கள்',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: எவ்வளவு பாக்கி உள்ளது, அதைக் கேட்பது, பில் போடுவது, ஒரு பேமெண்ட்டைப் பதிவு செய்வது',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"மொத்த பாக்கி" இல் இன்றைய கிரெடிட்டையும் மாதத்தையும் பாருங்கள்; டிரான்ஸ்போர்ட்டரின் பக்கத்திலிருந்து WhatsApp இல் கேளுங்கள்; "பில் போடுங்கள்" மூலம் எண்ணிட்ட பில்லைப் போட்டு அனுப்புங்கள்; "பணம் பெறப்பட்டது" மூலம் பணத்தைப் பதிவு செய்யுங்கள்.',
  'what is owed, asking for it, making a bill, recording a payment':
    'எவ்வளவு பாக்கி உள்ளது, அதைக் கேட்பது, பில் போடுவது, ஒரு பேமெண்ட்டைப் பதிவு செய்வது',
  'How much is owed': 'எவ்வளவு பாக்கி',
  'Ask for the money': 'பணத்தைக் கேளுங்கள்',
  'Make the bill': 'பில்லைப் போடுங்கள்',
  'Money received': 'பணம் பெறப்பட்டது',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: பெட்ரோல் பங்கின் வங்கிக் கணக்கு (வங்கி மற்றும் கடைசி நான்கு எண்கள்)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'ஒரு அறிவிப்பு பேமெண்ட் செய்யப்பட்டது என்று சொல்லும்; பணம் கணக்கிற்கு வந்தது என்பதை வங்கி உறுதிப்படுத்தும். பெட்ரோல் பங்க்கின் ஆன்லைன் பணம் எந்தக் கணக்கிற்குச் செல்கிறதோ அந்தக் கணக்கின் வங்கியைத் தேர்ந்தெடுங்கள், அதன் கடைசி நான்கு இலக்கங்களை மட்டும் டைப் செய்யுங்கள். முழு கணக்கு எண், பாஸ்வேர்டு, PIN அல்லது OTP ஆகியவற்றை ஒருபோதும் டைப் செய்யாதீர்கள்.',
  'the pump’s bank account (the bank and last four digits)':
    'பெட்ரோல் பங்கின் வங்கிக் கணக்கு (வங்கி மற்றும் கடைசி நான்கு எண்கள்)',
  Why: 'ஏன்',
  'Pick the bank': 'வங்கியைத் தேர்ந்தெடுங்கள்',
  'The last four digits': 'கடைசி நான்கு எண்கள்',
  Done: 'முடிந்தது',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: கார்டு மெஷின், கார்டு பணம் சரியான நாளில் கணக்கில் சேர்வதற்காக',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'கார்டு பணம் மறுநாள் ஒரே தொகையாக வங்கியை அடையும்; மெஷினைச் சேர்த்தால் அது சரியான நாளில் கணக்கிடப்படும். மெஷினின் பெயர், யாருடைய மெஷின், எந்தக் கணக்கு. அதன் கீ சேர்க்கப்பட்ட Paytm அல்லது PhonePe மெஷினுக்கு வேறு எதுவும் தேவையில்லை; மற்றவற்றுக்கு இரவு ஸ்லிப்பின் போட்டோ தேவை.',
  'the card machine, so card money counts on the right day':
    'கார்டு மெஷின், கார்டு பணம் சரியான நாளில் கணக்கில் சேர்வதற்காக',
  'Three things': 'மூன்று விஷயங்கள்',
  'The night slip': 'இரவு சிலிப்',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: காலைக் கணக்கு (ஆன்லைன் பணம் மற்றும் கல்லாவில் உள்ள ரொக்கம்)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'செட்டப்புக்குப் பிறகு, தினமும் காலை: நேற்றைய மொத்த ஆன்லைன் பணம் மற்றும் கல்லாவில் இருக்க வேண்டிய ரொக்கம் (எரிபொருள் விற்பனையில் இருந்து கிரெடிட், ஃப்ளீட் கார்டுகள் மற்றும் ஆன்லைனைக் கழித்தது). பணம் வந்த ஒவ்வொரு வழியும் தனித்தனியாகக் காட்டப்படும்; தினசரி இணைப்பு இல்லாத வங்கி கடந்த மாதத்தின் ஸ்டேட்மெண்ட்டை 7 ஆம் தேதிக்குள் அனுப்பும்.',
  'the morning account (online money and drawer cash)':
    'காலைக் கணக்கு (ஆன்லைன் பணம் மற்றும் கல்லாவில் உள்ள ரொக்கம்)',
  'Setup finished': 'செட்டப் முடிந்தது',
  'Yesterday’s online money': 'நேற்றைய ஆன்லைன் பணம்',
  'Cash in the drawer': 'டிராயரில் உள்ள பணம்',
  'Where it came from': 'எங்கிருந்து வந்தது',
  'Once a month': 'மாதத்துக்கு ஒரு முறை',
  'Khata Kavach Pump: what Online payments is, and is it safe':
    'Khata Kavach Pump: ஆன்லைன் பேமெண்ட் என்றால் என்ன, அது பாதுகாப்பானதா',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'மெனுவில் உள்ள "ஆன்லைன் பேமெண்ட்கள்": தினமும் காலை, நேற்றைய ஆன்லைன் பணம் மற்றும் கல்லாவில் இருக்க வேண்டிய ரொக்கம். ஆப் பார்க்க மட்டுமே செய்யும்: பணத்தை அனுப்பும் பட்டன் எதுவும் இல்லை, மேலும் நாங்கள் வங்கி பாஸ்வேர்டு, PIN அல்லது OTP ஐ ஒருபோதும் கேட்க மாட்டோம். ஒருமுறை மட்டும் செய்யும் செட்டப்; முதல் படி மட்டுமே தேவை.',
  'what Online payments is, and is it safe': 'ஆன்லைன் பேமெண்ட் என்றால் என்ன, அது பாதுகாப்பானதா',
  'Where to find it': 'எங்கே கிடைக்கும்',
  'Is it safe?': 'இது பாதுகாப்பானதா?',
  'What there is to do': 'செய்ய வேண்டியது என்ன',
  Start: 'தொடங்குங்கள்',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ஒவ்வொரு காலையும் தானாக வரும் வங்கி ஸ்டேட்மெண்ட்',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'உங்கள் வங்கியை இணைக்க முடிந்தால் இது காட்டப்படும்: ஒருமுறை அனுமதியுங்கள், ஸ்டேட்மெண்ட் தினமும் காலை தானாகவே வரும். "வங்கியை இணையுங்கள்", உங்கள் PIN, பிறகு வங்கியின் சொந்தப் பக்கத்தில் லாகின் மற்றும் OTP ஐ டைப் செய்யுங்கள். சில வங்கிகளுக்கு இரண்டு அல்லது மூன்று நாட்கள் ஆகும்; எங்களால் படிக்க மட்டுமே முடியும்.',
  'the bank statement every morning, by itself': 'ஒவ்வொரு காலையும் தானாக வரும் வங்கி ஸ்டேட்மெண்ட்',
  'What it does': 'இது என்ன செய்கிறது',
  'Your bank’s way': 'உங்கள் வங்கியின் வழி',
  'The bank’s own page': 'வங்கியின் சொந்த பக்கம்',
  Approval: 'ஒப்புதல்',
  'Who it is for': 'இது யாருக்கு',
  'Where the key is': 'கீ எங்கே இருக்கிறது',
  'Enter it here': 'இங்கே உள்ளிடுங்கள்',
  'The key is safe': 'கீ பாதுகாப்பாக உள்ளது',
  'The check': 'சரிபார்ப்பு',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: கவுண்ட்டர் போனில் பேமெண்ட் அறிவிப்புகள்',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'PhonePe, Paytm அல்லது வங்கி ஆப்பின் பணம் பெறப்பட்டது என்ற அறிவிப்புகளைப் பெறும் Android போனில்: "ஆன் செய்யுங்கள்", உங்கள் PIN, போனின் செட்டிங்ஸில் Khata Kavach Pump ஐ ஆன் செய்தல், பேட்டரி கட்டுப்பாடு எதுவும் இல்லை, மற்றும் ஒரு ரூபாய் சரிபார்ப்பு. பணம் பெறப்பட்டது என்ற அறிவிப்புகள் மட்டுமே படிக்கப்படும்.',
  'payment alerts on the counter phone': 'கவுண்ட்டர் போனில் பேமெண்ட் அறிவிப்புகள்',
  'Which phone': 'எந்த போன்',
  'Know this first': 'முதலில் இதைத் தெரிந்து கொள்ளுங்கள்',
  'What we read': 'நாங்கள் எதைப் படிக்கிறோம்',
  'Your PIN': 'உங்கள் PIN',
  'The phone’s settings': 'ஃபோனின் செட்டிங்ஸ்',
  Battery: 'பேட்டரி',
  'The one-rupee check': 'ஒரு ரூபாய் சரிபார்ப்பு',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: முதன்மை உரிமையாளர் யார், அதை இன்னொருவருக்கு மாற்றுவது',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'பெட்ரோல் பங்க்கைத் தொடங்கியவர் முதன்மை உரிமையாளர்; ஒவ்வொரு புதிய போனின் குறியீடும் அவருடைய WhatsApp க்கு செல்லும். மற்ற உரிமையாளர்களால் அவரை மாற்றவோ முடக்கவோ முடியாது. இதை மற்றொரு உரிமையாளரிடம் ஒப்படைக்க: உங்கள் PIN, அவருடைய எண் மற்றும் அவருடைய WhatsApp இல் வரும் குறியீடு.',
  'who the primary owner is, and handing it on':
    'முதன்மை உரிமையாளர் யார், அதை இன்னொருவருக்கு மாற்றுவது',
  'Who the primary owner is': 'முதன்மை உரிமையாளர் யார்',
  'What does not change': 'எது மாறாது',
  'Hand it to another owner': 'இன்னொரு உரிமையாளரிடம் ஒப்படையுங்கள்',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'தினமும் காலை இன்றைய ரேட்களை உள்ளிடுங்கள் (அல்லது "நேற்றைப் போலவே"); ஒரு நிரப்புதலில் ரூபாயை டைப் செய்யுங்கள், ஆப் லிட்டரைக் கணக்கிடும். வழக்கத்துக்கு மாறான ரேட் இருந்தால் அதைப் பற்றிக் கேட்கப்படும். சிக்னல் இல்லாவிட்டால் நிரப்புதல் போனிலேயே இருக்கும், சிக்னல் திரும்பியதும் செல்லும்.',
  'the morning rate, and when there is no signal': 'காலை ரேட், சிக்னல் இல்லாதபோது',
  'The morning rate': 'காலை ரேட்',
  'Why the rate': 'ஏன் ரேட்',
  'No signal': 'சிக்னல் இல்லை',
  'Signal is back': 'சிக்னல் திரும்பி வந்துவிட்டது',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: உங்கள் பெட்ரோல் பங்க்கைத் தொடங்குங்கள் (முதல் நாள்)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'பெட்ரோல் பங்க் உரிமையாளரின் முதல் நாள்: ஆப்பில் உங்கள் பெட்ரோல் பங்க்கைத் தொடங்குங்கள், WhatsApp கோடு மூலம் உங்கள் எண்ணை உறுதி செய்யுங்கள், எரிபொருள்கள், பெட்ரோல் பங்க் விவரங்கள், முதல் டிரான்ஸ்போர்ட்டர், ஒரு நோசில் ஊழியர் மற்றும் பெட்ரோல் பங்க் ஃபோனைத் தேர்ந்தெடுங்கள்.',
  'start your pump (the first day)': 'உங்கள் பெட்ரோல் பங்க்கைத் தொடங்குங்கள் (முதல் நாள்)',
  'The first transporter': 'முதல் டிரான்ஸ்போர்ட்டர்',
  'A nozzle man and phones': 'நோசில் ஊழியர் மற்றும் ஃபோன்கள்',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: புதிய போன், மறந்துவிட்ட PIN, அல்லது இரண்டாவது பெட்ரோல் பங்க்கின் லிங்க்',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'எண் ஏற்கனவே Khata Kavach இல் உள்ளவர்களுக்கு: "உங்கள் கணக்கில் லாகின் செய்யுங்கள்", உங்கள் எண் மற்றும் WhatsApp குறியீடு, அதன் பிறகு உங்கள் PIN. அதை மறந்துவிட்டால், "உங்கள் PIN ஐ மறந்துவிட்டீர்களா?" அதே குறியீட்டைக் கொண்டு புதிய PIN ஐ உருவாக்கும்; உங்கள் மற்ற போன்கள் லாகவுட் செய்யப்படும்.',
  'new phone, forgotten PIN, or a second pump’s link':
    'புதிய போன், மறந்துவிட்ட PIN, அல்லது இரண்டாவது பெட்ரோல் பங்க்கின் லிங்க்',
  'A second pump’s link': 'இரண்டாவது பெட்ரோல் பங்க்கின் லிங்க்',
  'Mobile and code': 'மொபைல் மற்றும் கோடு',
  'Forgot your PIN?': 'உங்கள் PIN ஐ மறந்துவிட்டீர்களா?',
  'You are in': 'நீங்கள் உள்ளே வந்துவிட்டீர்கள்',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'பெட்ரோல் பங்க் WhatsApp இல் ஒரு லிங்க் அனுப்பியது: அதைத் திறவுங்கள், உங்கள் பெயரை உள்ளிடுங்கள், உங்கள் சொந்த WhatsApp இல் வரும் குறியீட்டைக் கொண்டு உங்கள் மொபைலை உறுதிசெய்யுங்கள் (எண்ணை பெட்ரோல் பங்க் டைப் செய்தது, நீங்கள் டைப் செய்யவில்லை), உங்கள் PIN ஐ உருவாக்குங்கள், பெட்ரோல் பங்க்கின் விதிமுறைகளில் "நான் ஒப்புக்கொள்கிறேன்" என்பதை அழுத்துங்கள்.',
  'the pump’s link, the first time': 'பெட்ரோல் பங்க்கின் லிங்க், முதல் முறை',
  'Open the link': 'லிங்கைத் திறங்கள்',
  'Confirm your mobile': 'உங்கள் மொபைலை உறுதி செய்யுங்கள்',
  'The pump’s terms': 'பெட்ரோல் பங்க்கின் விதிமுறைகள்',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: உங்கள் கணக்கையும், பில்லையும், ஒவ்வொரு நிரப்புதலையும் பாருங்கள்',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'முகப்பில் மீதமுள்ள கிரெடிட்டும் பாக்கியும் காட்டப்படும்; "பில்கள்" இல் பெட்ரோல் பங்க்கின் பில் மற்றும் UPI மூலம் பணம் செலுத்தும் பட்டன் இருக்கும்; "கணக்கைப் பாருங்கள்" ஒவ்வொரு நிரப்புதலையும் பட்டியலிடும், ஒவ்வொரு வரியிலும் எரிபொருள், லிட்டர், ரேட், எப்போது, யார் நிரப்பினார் என்பது காட்டப்படும்.',
  'read your account, the bill and every fill':
    'உங்கள் கணக்கையும், பில்லையும், ஒவ்வொரு நிரப்புதலையும் பாருங்கள்',
  Home: 'முகப்பு',
  'The bill': 'பில்',
  'The account': 'அக்கவுண்ட்',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ஒரு டிரான்ஸ்போர்ட்டர் முன்பிருந்தே தர வேண்டிய தொகையை உள்ளிடுங்கள்',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'டிரான்ஸ்போர்ட்டரைச் சேர்க்கும்போது, "அவருக்கு முன்பிருந்து பாக்கி உள்ளதா?" என்பதற்கு "ஆம்" என்று பதிலளித்து, பேப்பர் புத்தகத்தில் உள்ள பாக்கியை டைப் செய்யுங்கள்; முன்பே சேர்த்தவருக்கு, அவருடைய பக்கம் → மேலும் → "பழைய பாக்கியைச் சேர்த்திடுங்கள்"; விதிமுறைகளை ஒப்புக்கொள்வதற்கு முன் டிரான்ஸ்போர்ட்டர் அந்தத் தொகையைப் பார்ப்பார்.',
  'enter what a transporter already owes from before':
    'ஒரு டிரான்ஸ்போர்ட்டர் முன்பிருந்தே தர வேண்டிய தொகையை உள்ளிடுங்கள்',
  'A new transporter': 'புதிய டிரான்ஸ்போர்ட்டர்',
  'Credit from before': 'முன்பிருந்த கிரெடிட்',
  Added: 'சேர்க்கப்பட்டது',
  'A transporter added earlier': 'முன்பே சேர்க்கப்பட்ட டிரான்ஸ்போர்ட்டர்',
  'On the transporter’s phone': 'டிரான்ஸ்போர்ட்டரின் ஃபோனில்',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'போக்குவரத்து நிறுவன உரிமையாளர் Settings இல் People ஐத் திறந்து, ஒரு மேனேஜரைச் சேர்த்து, WhatsApp இல் லிங்கை அனுப்புகிறார் (அவர் தனது சொந்த PIN ஐ உருவாக்குகிறார்), ஒருவரை முடக்குகிறார், மேலும் Trucks இல் பல டிரக் எண்களை ஒரே நேரத்தில் ஒட்டுகிறார்.',
  'add a manager and trucks': 'மேனேஜரையும் லாரிகளையும் சேர்க்கவும்',
  People: 'நபர்கள்',
  'Name and role': 'பெயர் மற்றும் பொறுப்பு',
  'Send the link': 'லிங்கை அனுப்புங்கள்',
  'Switching someone off': 'ஒருவரை நிறுத்துவது',
  Trucks: 'லாரிகள்',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: நீங்களே பதிவு செய்யுங்கள், பெட்ரோல் பங்க் பிறகு உங்களைச் சேர்க்கும்',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'உங்கள் சொந்த மொபைல் எண்ணுடன் நீங்களே பதிவு செய்யுங்கள்: உங்கள் எண், உங்கள் WhatsApp இல் வரும் கோடு, உங்கள் பெயர் மற்றும் PIN. ஒரு பெட்ரோல் பங்க் உங்கள் எண்ணைச் சேர்க்கும்போது, அதன் பெயர் ஆப்பில் தெரியும்: விதிமுறைகளைப் படித்து "I agree" ஐ அழுத்துங்கள்.',
  'sign yourself up, a pump adds you later':
    'நீங்களே பதிவு செய்யுங்கள், பெட்ரோல் பங்க் பிறகு உங்களைச் சேர்க்கும்',
  'Your mobile': 'உங்கள் மொபைல்',
  'Name and PIN': 'பெயர் மற்றும் PIN',
  'Waiting for a pump': 'பெட்ரோல் பங்க்கிற்காகக் காத்திருக்கிறது',
  'A pump adds you': 'பெட்ரோல் பங்க் உங்களைச் சேர்க்கும்',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'போக்குவரத்து நிறுவனத்திற்கு: பெட்ரோல் பங்க்கின் லிங்க் மூலம் முதல் முறை உள்ளே வருவது, தினமும் காலை கோரிக்கைகளை அனுப்புவது, "reached the pump" மற்றும் "filled", பெட்ரோல் பங்க்கின் பில் மற்றும் கணக்கு, மேலும் டிரக்குகளைச் சேர்ப்பது.',
  'a tour of the app': 'ஆப்பின் சுற்றுப்பயணம்',
  'The first time': 'முதல் முறை',
  'The daily work': 'தினசரி வேலை',
  'Bills and the account': 'பில்கள் மற்றும் கணக்கு',
  'Paying your bill: the autopay approval': 'உங்கள் பில்லைச் செலுத்துவது: autopay ஒப்புதல்',
  'What the bill is for, and the link': 'பில் எதற்காக, மற்றும் லிங்க்',
  'Open the link, approve once': 'லிங்கைத் திறந்து, ஒருமுறை ஒப்புக்கொள்ளுங்கள்',
  'The first month, then every month': 'முதல் மாதம், பிறகு ஒவ்வொரு மாதமும்',
  'The receipt and GST invoice in the app': 'ரசீது மற்றும் GST இன்வாய்ஸ் ஆப்பில்',
  'Stop autopay any time': 'autopay ஐ எந்த நேரத்திலும் நிறுத்துங்கள்',
  'No autopay: a one-time link': 'autopay இல்லை: ஒரு முறை லிங்க்',
  'Any question, ask in the chat': 'எந்தக் கேள்வியாக இருந்தாலும் சாட்டில் கேளுங்கள்',
  'A zero is a reading': 'பூஜ்ஜியமும் ஒரு ரீடிங்தான்',
  'One dead tank gauge can wreck a whole month':
    'ஒரு செயலிழந்த டேங்க் கேஜ் ஒரு மாதம் முழுவதையும் கெடுத்துவிடும்',
  'The nozzle sells': 'நோசில் விற்கிறது',
  'sold from a tank that reported empty': 'காலி என்று காட்டிய டேங்க்கிலிருந்து விற்பனை',
  'False "extra stock" alerts': 'தவறான "கூடுதல் ஸ்டாக்" அறிவிப்புகள்',
  'Nozzle mapped right': 'நோசில் சரியாக இணைக்கப்பட்டுள்ளது',
  'Dead meter, live nozzle': 'மீட்டர் செயலிழந்தது, நோசில் இயங்குகிறது',
  'A dead gauge shows up on day one': 'செயலிழந்த கேஜ் முதல் நாளே தெரிந்துவிடும்',
  Recap: 'சுருக்கம்',
  'What one litre costs': 'ஒரு லிட்டருக்கு ஆகும் செலவு',
  'Read missing fuel in rupees, not in litres':
    'காணாமல் போன எரிபொருளை லிட்டரில் அல்ல, ரூபாயில் படியுங்கள்',
  'The invoice total': 'இன்வாய்ஸ் மொத்தத் தொகை',
  'the landed cost of one litre': 'ஒரு லிட்டரின் வந்து சேர்ந்த செலவு',
  'One litre, two losses': 'ஒரு லிட்டர், இரண்டு இழப்புகள்',
  'just one percent, in litres': 'வெறும் ஒரு சதவீதம், லிட்டர்களில்',
  'One percent is not small': 'ஒரு சதவீதம் சிறியது அல்ல',
  'Sales this month': 'இந்த மாத விற்பனை',
  'The column that quietly counts the same fuel twice':
    'ஒரே எரிபொருளை அமைதியாக இரண்டு முறை எண்ணும் நெடுவரிசை',
  'the day the count starts again': 'எண்ணிக்கை மீண்டும் தொடங்கும் நாள்',
  'Starts at zero': 'பூஜ்ஜியத்திலிருந்து தொடங்கும்',
  'The gap: about 3,200 litres': 'வித்தியாசம்: சுமார் 3,200 லிட்டர்',
  'The same fuel, counted twice': 'ஒரே எரிபொருள், இரண்டு முறை எண்ணப்பட்டது',
  "Tonight's check": 'இன்றிரவின் சரிபார்ப்பு',
  "Every day's total, reconciled": 'ஒவ்வொரு நாளின் மொத்தமும் சரிபார்த்து ஒப்பிடப்பட்டது',
  'Three books by 10 am': 'காலை 10 மணிக்குள் மூன்று ரெஜிஸ்டர்கள்',
  'The cheapest work on the whole board': 'முழு பலகையிலும் மிகவும் மலிவான வேலை',
  'By 10 am': 'காலை 10 மணிக்குள்',
  "o'clock, and all three are ready": 'மணிக்கு, மூன்றும் தயாராக இருக்கும்',
  'Dip and density': 'டிப் மற்றும் அடர்த்தி',
  'Ten minutes daily': 'தினமும் பத்து நிமிடம்',
  'One pen, one sitting': 'ஒரு பேனா, ஒரே அமர்வு',
  "The day's list, on your phone": 'அன்றைய பட்டியல், உங்கள் ஃபோனில்',
  'Decant a tanker properly': 'டேங்கரை சரியாக இறக்குங்கள்',
  'The clip, the chain, the dip, the sample, the papers': 'கிளிப், செயின், டிப், மாதிரி, ஆவணங்கள்',
  'Decanting, done properly': 'சரியாக இறக்குதல்',
  'Dip and check': 'டிப் எடுத்துச் சரிபார்ப்பு',
  'Before a single drop comes out': 'ஒரு துளி வெளியே வருவதற்கு முன்',
  'The moment it is done, stow both back where they belong':
    'முடிந்த உடனே, இரண்டையும் அதனதன் இடத்தில் வைத்துவிடுங்கள்',
  'Into the sample box': 'சாம்பிள் பெட்டிக்குள்',
  'Empty tanker, half a record': 'காலி டேங்கர், பாதி பதிவு',
  'Every tanker on record, without chasing anyone':
    'பதிவில் உள்ள ஒவ்வொரு டேங்கரும், யாரையும் துரத்தாமல்',
  'Six declarations': 'ஆறு அறிவிப்புப் படிவங்கள்',
  'Each one on its own clock, and nobody sends a reminder':
    'ஒவ்வொன்றுக்கும் தனி கடிகாரம், யாரும் நினைவூட்டல் அனுப்புவதில்லை',
  'filings, on six separate clocks': 'தாக்கல்கள், ஆறு தனித்தனி கடிகாரங்களில்',
  'Six filings, six clocks': 'ஆறு தாக்கல்கள், ஆறு கடிகாரங்கள்',
  'So watch the quarterly and yearly ones hardest':
    'ஆகவே காலாண்டு மற்றும் ஆண்டுக்கான தாக்கல்களை மிகவும் கவனமாகப் பாருங்கள்',
  'A hole in the record': 'பதிவில் ஒரு இடைவெளி',
  'The whole list, one sheet': 'முழுப் பட்டியலும், ஒரே தாளில்',
  "Your outlet's own list, with your own dates on it":
    'உங்கள் பெட்ரோல் பங்க்கின் சொந்தப் பட்டியல், உங்கள் சொந்தத் தேதிகளுடன்',
  'The density on the invoice': 'இன்வாய்ஸில் உள்ள அடர்த்தி',
  'Your proof that what you ordered is what arrived':
    'நீங்கள் ஆர்டர் செய்தது தான் வந்தது என்பதற்கான உங்கள் ஆதாரம்',
  'Every product its own figure, every load its own':
    'ஒவ்வொரு பொருளுக்கும் தனி அளவு, ஒவ்வொரு லோடுக்கும் தனி அளவு',
  'degrees — one yardstick for all': 'டிகிரி — அனைத்துக்கும் ஒரே அளவுகோல்',
  'The invoice figure': 'இன்வாய்ஸ் அளவு',
  'On one product line': 'ஒரு பொருள் வரிசையில்',
  'Calibrated instruments': 'அளவுத்திருத்தம் செய்யப்பட்ட கருவிகள்',
  'Written up afterwards': 'பிறகு எழுதப்பட்டது',
  'The invoice figure and your reading, side by side': 'இன்வாய்ஸ் அளவும் உங்கள் அளவீடும், அருகருகே',
  'Let the tank settle': 'டேங்க் அமைதியாக நிற்கட்டும்',
  'Why a dip taken straight after a decant lies to you':
    'டெக்கான்ட் செய்த உடனே எடுத்த டிப் ஏன் தவறான அளவைக் காட்டுகிறது',
  'A settled tank': 'அமைதியான டேங்க்',
  'over, in a single morning': 'அதிகமாக, ஒரே காலையில்',
  'The arithmetic of one closed day': 'முடிந்த ஒரு நாளின் கணக்கு',
  'Two false lines': 'இரண்டு தவறான வரிகள்',
  "Every day's arithmetic, on your phone": 'ஒவ்வொரு நாளின் கணக்கும், உங்கள் போனில்',
  'The three-day clock': 'மூன்று நாள் கடிகாரம்',
  'Money in the account': 'கணக்கில் உள்ள பணம்',
  'days to deposit': 'டெபாசிட் செய்ய நாட்கள்',
  'These count as holidays': 'இவை விடுமுறை நாட்களாகக் கணக்கில் வரும்',
  'Credit taken': 'எடுத்த கடன்',
  'Nobody reminds you': 'யாரும் உங்களுக்கு நினைவூட்டுவதில்லை',
  'On your phone daily: how much, and by when': 'தினமும் உங்கள் போனில்: எவ்வளவு, எப்போதுக்குள்',
  'Seals and the certificate': 'சீல்களும் சான்றிதழும்',
  'Every quantity argument ends at these two pieces of paper':
    'அளவு பற்றிய ஒவ்வொரு வாதமும் இந்த இரண்டு தாள்களில் முடிகிறது',
  'Both arguments stop right here': 'இரண்டு வாதங்களும் இங்கேயே நிற்கின்றன',
  'points, for this one job': 'புள்ளிகள், இந்த ஒரு வேலைக்கு',
  'Three jobs, one piece of paper': 'மூன்று வேலைகள், ஒரே தாள்',
  'Intact on every DU': 'ஒவ்வொரு DU-விலும் சேதமில்லாமல் உள்ளது',
  'You have it, but it is not shown': 'உங்களிடம் உள்ளது, ஆனால் காட்டப்படவில்லை',
  'The date, the seal check, and the proof': 'தேதி, சீல் சரிபார்ப்பு, மற்றும் ஆதாரம்',
  'The electrical audit list': 'மின்சார ஆடிட் பட்டியல்',
  'Cheap work that sits on somebody else’s list': 'வேறொருவரின் பட்டியலில் இருக்கும் மலிவான வேலை',
  'From one working pump’s own sheet': 'செயல்படும் ஒரு பெட்ரோல் பங்க்கின் சொந்தத் தாளிலிருந்து',
  'Wipe the electrical panel': 'மின்சார பேனலைத் துடைத்து சுத்தம் செய்யுங்கள்',
  'To do it': 'இதைச் செய்ய',
  'condition that can stop supply': 'விநியோகத்தை நிறுத்தக்கூடிய நிலை',
  'The proof was never kept': 'ஆதாரம் ஒருபோதும் வைக்கப்படவில்லை',
  'When it was done, by whom, and where the proof is':
    'எப்போது செய்யப்பட்டது, யாரால், ஆதாரம் எங்கே இருக்கிறது',
  'The count starts again': 'எண்ணிக்கை மீண்டும் தொடங்குகிறது',
  'The day of an inspection, your old measuring period closes':
    'ஆய்வு நடக்கும் நாளில், உங்கள் பழைய அளவீட்டுக் காலம் முடிவடைகிறது',
  'permissible on tank stock': 'டேங்க் ஸ்டாக்கில் அனுமதிக்கப்பட்ட அளவு',
  'From the old date': 'பழைய தேதியிலிருந்து',
  'The report’s day': 'ரிப்போர்ட்டின் நாள்',
  'The date was never moved': 'தேதி ஒருபோதும் மாற்றப்படவில்லை',
  'New date, new dip, new readings — done for you':
    'புதிய தேதி, புதிய டிப், புதிய ரீடிங்குகள் — உங்களுக்காக நாங்களே செய்கிறோம்',
  'Invoice litres, dip litres': 'இன்வாய்ஸ் லிட்டர், டிப் லிட்டர்',
  'Both numbers are right, and they never agree':
    'இரண்டு எண்களும் சரிதான், ஆனால் அவை ஒருபோதும் ஒத்துப்போவதில்லை',
  'Invoice vs dip': 'இன்வாய்ஸ் மற்றும் டிப்',
  'On the invoice': 'இன்வாய்ஸில்',
  'the gap on that one load': 'அந்த ஒரு லோடில் உள்ள வித்தியாசம்',
  'Pick one basis and keep it': 'ஒரு அடிப்படையைத் தேர்ந்தெடுத்து அதையே பின்பற்றுங்கள்',
  'Invoice litres in the book': 'ரெஜிஸ்டரில் உள்ள இன்வாய்ஸ் லிட்டர்',
  'Every load, one consistent basis': 'ஒவ்வொரு லோடும், ஒரே சீரான அடிப்படையில்',
  'What quietly moves money on your oil-company account':
    'உங்கள் எண்ணெய் நிறுவனக் கணக்கில் அமைதியாகப் பணத்தை நகர்த்துவது எது',
  'What you assume': 'நீங்கள் எடுத்துக்கொள்வது',
  'kinds of line on one account': 'ஒரே கணக்கில் உள்ள வரிகளின் வகைகள்',
  'Not fuel, still on the account': 'எரிபொருள் அல்ல, ஆனாலும் கணக்கில் உள்ளது',
  'One name, a hundred and fifty fold difference': 'ஒரே பெயர், நூற்று ஐம்பது மடங்கு வித்தியாசம்',
  'Mark the fuel bills': 'எரிபொருள் பில்களைக் குறியிடுங்கள்',
  'You matched only two things': 'நீங்கள் இரண்டு விஷயங்களை மட்டுமே பொருத்திப் பார்த்தீர்கள்',
  'Every line named, in your own language': 'ஒவ்வொரு வரிக்கும் பெயர், உங்கள் சொந்த மொழியில்',
  'The quarterly mock drill': 'காலாண்டு மாக் டிரில்',
  'One drill, one declaration, and the indent opens':
    'ஒரு ட்ரில், ஒரு அறிவிப்புப் படிவம், பிறகு இண்டென்ட் திறக்கும்',
  'times a year': 'ஆண்டுக்கு முறை',
  'Run the drill': 'டிரில்லை நடத்துங்கள்',
  'Drill done, not filed': 'டிரில் முடிந்தது, தாக்கல் செய்யப்படவில்லை',
  'A drill usually means': 'டிரில் என்பது பொதுவாக',
  'The indent will not open': 'இண்டென்ட் திறக்காது',
  'On your phone, before the date arrives': 'உங்கள் போனில், தேதி வருவதற்கு முன்பே',
  'Over and short': 'அதிகம் மற்றும் குறைவு',
  'Which way your stock variation runs, and why it matters':
    'உங்கள் ஸ்டாக் மாறுபாடு எந்தப் பக்கம் செல்கிறது, அது ஏன் முக்கியம்',
  'variation is permitted': 'மாறுபாடு அனுமதிக்கப்படுகிறது',
  'Stock over': 'ஸ்டாக் அதிகம்',
  'When the stock is short': 'ஸ்டாக் குறைவாக இருக்கும்போது',
  'Measure the tank': 'டேங்க்கை அளந்து பாருங்கள்',
  'Found out far too late': 'மிகவும் தாமதமாகத் தெரிய வந்தது',
  'Your daily variation, on your phone': 'உங்கள் தினசரி மாறுபாடு, உங்கள் போனில்',
  'Prove it with the slip': 'ஸ்லிப்பைக் கொண்டு நிரூபியுங்கள்',
  'The rupee counter tells you whether the litre counter was read right':
    'லிட்டர் கவுண்டர் சரியாகப் படிக்கப்பட்டதா என்பதை ரூபாய் கவுண்டர் சொல்கிறது',
  'Two numbers on the slip': 'ஸ்லிப்பில் உள்ள இரண்டு எண்கள்',
  'Today − yesterday': 'இன்று − நேற்று',
  'Both are saying the same thing': 'இரண்டும் ஒரே விஷயத்தைச் சொல்கின்றன',
  'One digit, misread': 'ஒரு இலக்கம், தவறாகப் படிக்கப்பட்டது',
  'Keep these three in mind': 'இந்த மூன்றையும் நினைவில் வைத்துக்கொள்ளுங்கள்',
  'And today can never read lower than yesterday':
    'மேலும் இன்றைய அளவு நேற்றைய அளவை விடக் குறைவாக ஒருபோதும் இருக்கக் கூடாது',
  'A wrong digit caught before it is written down': 'எழுதுவதற்கு முன்பே பிடிபட்ட தவறான இலக்கம்',
  'When your day closes': 'உங்கள் நாள் முடியும்போது',
  'A decision you make, not a detail that decides itself':
    'நீங்களே எடுக்கும் முடிவு, தானாக முடிவாகும் விவரம் அல்ல',
  'Shift closed first': 'முதலில் ஷிஃப்ட் முடிக்கப்பட்டது',
  'Shift closed': 'ஷிஃப்ட் முடிக்கப்பட்டது',
  'The signs to look for': 'பார்க்க வேண்டிய அறிகுறிகள்',
  'Correcting it day by day': 'நாளுக்கு நாள் சரிசெய்வது',
  'Patched every day': 'ஒவ்வொரு நாளும் ஒட்டுப்போடுவது',
  'The daily figures, and the reason one looks wrong':
    'தினசரி எண்கள், ஒன்று தவறாகத் தெரிவதற்கான காரணம்',
  'A value for every job': 'ஒவ்வொரு வேலைக்கும் ஒரு மதிப்பு',
  'jobs, each written down by name': 'வேலைகள், ஒவ்வொன்றும் பெயருடன் எழுதப்பட்டுள்ளது',
  'Seven groups': 'ஏழு குழுக்கள்',
  'Job done': 'வேலை முடிந்தது',
  'What sets the value': 'மதிப்பை எது தீர்மானிக்கிறது',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'மூன்றாவது வழி: ஒரு வாகனத்திற்கு, ஒரு டேங்க்கிற்கு, அல்லது ₹1,000 விற்பனைக்கு',
  '“Other work” — which work?': '“மற்ற வேலை” — எந்த வேலை?',
  'The list, ready and yours to change': 'பட்டியல் தயார், நீங்கள் மாற்றிக்கொள்ளலாம்',
  'Two allowances, not one': 'ஒன்று அல்ல, இரண்டு அனுமதிகள்',
  'What the permissible stock variation is actually made of':
    'அனுமதிக்கப்பட்ட ஸ்டாக் மாறுபாடு உண்மையில் எதனால் ஆனது',
  'The gap between them is the variation': 'இரண்டுக்கும் இடையிலான வித்தியாசமே மாறுபாடு',
  'allowed on the stock in the tank': 'டேங்கில் உள்ள ஸ்டாக்கிற்கு அனுமதிக்கப்பட்டது',
  'The evaporation and handling allowance': 'ஆவியாதல் மற்றும் கையாளுதல் அனுமதி',
  'When the second one applies': 'இரண்டாவது எப்போது பொருந்தும்',
  '4% of stock': 'ஸ்டாக்கில் 4%',
  'The band is not the same both ways': 'இரு பக்கமும் வரம்பு ஒரே மாதிரி இல்லை',
  'Your daily variation, with the band already worked out':
    'உங்கள் தினசரி மாறுபாடு, வரம்பு ஏற்கனவே கணக்கிடப்பட்டு',
  'Seven conditions': 'ஏழு நிபந்தனைகள்',
  'The short list checked before your next load':
    'உங்கள் அடுத்த லோடுக்கு முன் சரிபார்க்கும் சிறிய பட்டியல்',
  'conditions, before every load': 'ஒவ்வொரு லோடுக்கும் முன் நிபந்தனைகள்',
  'The seven': 'அந்த ஏழு',
  'Either way, it starts with something you can do today':
    'எப்படி இருந்தாலும், இன்றே நீங்கள் செய்யக்கூடிய ஒன்றிலிருந்து தொடங்குகிறது',
  'One condition open': 'ஒரு நிபந்தனை திறந்துள்ளது',
  'You find out once it is late': 'தாமதமான பிறகுதான் உங்களுக்குத் தெரிய வருகிறது',
  'Which condition is open, in plain words': 'எந்த நிபந்தனை திறந்துள்ளது, எளிய வார்த்தைகளில்',
  'Which day does the tanker belong to?': 'டேங்கர் எந்த நாளைச் சேர்ந்தது?',
  'A night delivery, a morning entry, and the day it counts on':
    'இரவு டெலிவரி, காலை பதிவு, அது கணக்கில் வரும் நாள்',
  'Which day is the tanker?': 'டேங்கர் எந்த நாள்?',
  'One tanker, two dates': 'ஒரு டேங்கர், இரண்டு தேதிகள்',
  'Tanker emptied': 'டேங்கர் காலி செய்யப்பட்டது',
  'days, for a single tanker': 'நாட்கள், ஒரே டேங்கருக்கு',
  'Count it on the day it was emptied': 'அது காலி செய்யப்பட்ட நாளில் கணக்கிடுங்கள்',
  'A different date each time': 'ஒவ்வொரு முறையும் வேறு தேதி',
  'Every delivery, the same rule every time': 'ஒவ்வொரு டெலிவரியும், ஒவ்வொரு முறையும் அதே விதி',
  'The testing litres': 'சோதனை லிட்டர்கள்',
  'Through the meter but never sold — and only if it goes back':
    'மீட்டர் வழியாகச் சென்றது ஆனால் விற்கப்படவில்லை — அது திரும்பச் சென்றால் மட்டுமே',
  'Drawn into the measure': 'அளவு பாத்திரத்தில் எடுக்கப்பட்டது',
  'Put back': 'திரும்ப ஊற்றப்பட்டது',
  'Four columns in the register': 'ரெஜிஸ்டரில் நான்கு நெடுவரிசைகள்',
  'A shortage that was only test fuel': 'சோதனை எரிபொருள் மட்டுமே ஆன ஒரு பற்றாக்குறை',
  'Test fuel, kept in its own column': 'சோதனை எரிபொருள், தனி நெடுவரிசையில் வைக்கப்படுகிறது',
  'The wall before the books': 'புத்தகங்களுக்கு முன் உள்ள சுவர்',
  'The papers that must hang, and the sheets that must be filled':
    'தொங்க விட வேண்டிய ஆவணங்களும், நிரப்ப வேண்டிய தாள்களும்',
  'What has to be on show': 'எது காட்சிக்கு இருக்க வேண்டும்',
  'papers that carry the most weight': 'அதிக முக்கியத்துவம் உள்ள ஆவணங்கள்',
  'The list names both, separately': 'பட்டியல் இரண்டையும் தனித்தனியாகக் குறிப்பிடுகிறது',
  'The sheets and the housekeeping': 'தாள்களும் சுத்தம் பராமரிப்பும்',
  'Fill the sheets': 'தாள்களை நிரப்புங்கள்',
  'Nobody rings you': 'யாரும் உங்களுக்கு போன் செய்ய மாட்டார்கள்',
  'Every licence date, in one place': 'ஒவ்வொரு உரிமத் தேதியும், ஒரே இடத்தில்',
  'The water dip': 'தண்ணீர் டிப்',
  'The reading everyone takes and nobody reads':
    'எல்லோரும் எடுக்கும், ஆனால் யாரும் படிக்காத அளவீடு',
  'Every tank, every day': 'ஒவ்வொரு டேங்கும், ஒவ்வொரு நாளும்',
  'Paste on the rod': 'ராடில் பேஸ்ட் தடவுங்கள்',
  'The tank dip': 'டேங்க் டிப்',
  'You will not see it. It goes out anyway.':
    'நீங்கள் இதைப் பார்க்க மாட்டீர்கள். ஆனாலும் இது அனுப்பப்படும்.',
  'What goes into the register': 'ரெஜிஸ்டரில் எது எழுதப்படுகிறது',
  "Every tank's water dip, every single day": 'ஒவ்வொரு டேங்கின் தண்ணீர் டிப், ஒவ்வொரு நாளும்',
  'The two-hour window': 'இரண்டு மணி நேர இடைவெளி',
  'The water check, and why it cannot be filled in later':
    'தண்ணீர் சரிபார்ப்பு, அதை ஏன் பிறகு நிரப்ப முடியாது',
  'windows of two hours each': 'தலா இரண்டு மணி நேர இடைவெளிகள்',
  'What one window records': 'ஒரு இடைவெளி எதைப் பதிவு செய்கிறது',
  'Water-finding paste': 'தண்ணீரைக் கண்டறியும் பேஸ்ட்',
  'Inside the window': 'இடைவெளிக்குள்',
  'There is no undo': 'செயல்தவிர்க்க வழியில்லை',
  'Every window, in its own time': 'ஒவ்வொரு இடைவெளியும், அதன் சொந்த நேரத்தில்',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'ஒரு டேங்கர் ஏற்கெனவே அதில் உள்ளது, ரத்து செய்தால் டேங்கர் நிற்கும் என்பது உறுதி இல்லை',
  'A short video': 'ஒரு சிறிய வீடியோ',
  'Open the app': 'ஆப்பைத் திறங்கள்',
  'a photo': 'ஒரு போட்டோ',
  'a video': 'ஒரு வீடியோ',
  'a voice note': 'ஒரு வாய்ஸ் நோட்',
  'a document': 'ஒரு ஆவணம்',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'என்ஜினியரின் அதிகாரக் கடிதத்தை நாங்கள் தயாரித்து சமர்ப்பிக்கிறோம் — நீங்கள் எதிலும் கையெழுத்திட வேண்டாம். அது எந்த லெட்டர்ஹெட்டில் இருக்க வேண்டும்? (ஒரு முறை மட்டும் தேர்ந்தெடுங்கள்)',
  "This tank's gauge is not sending a reading": 'இந்த டேங்கின் கேஜ் ரீடிங்கை அனுப்பவில்லை',
  'Pump open round the clock': 'இரவும் பகலும் திறந்திருக்கும் பெட்ரோல் பங்க்',
  'Automation testing': 'தானியங்கி சோதனை',
  'IndianOil declarations': 'IndianOil அறிவிப்புப் படிவங்கள்',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'IndianOil போர்ட்டலில் உரிமையாளருக்காக அன்றைய டேங்கர் ரசீதுகள் ஒப்புதல் அளிக்கப்பட்டு, வாகன நிலை சிறப்பாக உள்ளது என்று பதிவு செய்யப்பட்டு, MDG ஆய்வு செய்யவில்லை என்றும், போர்ட்டலின் உறுதிப்படுத்தல் சாட்டில் உங்களுக்குத் தெரிவிக்கப்பட்டு, இன்று பக்கத்தில் Done for you இன் கீழ் பட்டியலிடப்படுகிறது',
  'Xtra Power machine monthly rental': 'Xtra Power இயந்திர மாத வாடகை',
  'Tanker assigned — order {0}.': 'டேங்கர் ஒதுக்கப்பட்டது — ஆர்டர் {0}.',
  'Tanker assigned — your order.': 'டேங்கர் ஒதுக்கப்பட்டது — உங்கள் ஆர்டர்.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ஒரு டேங்கர் ஒதுக்கப்பட்டிருந்தது — ஆர்டர் {0} (இப்போதுதான் போர்ட்டலில் பார்க்கப்பட்டது).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ஒரு டேங்கர் ஒதுக்கப்பட்டிருந்தது — உங்கள் ஆர்டர் (இப்போதுதான் போர்ட்டலில் பார்க்கப்பட்டது).',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} க்கான உங்கள் அளவீட்டு மானிய கோரிக்கைக்கு, நீங்கள் கையொப்பமிட்ட கடிதம் தேவை. கடிதத்தை நாங்கள் உங்களுக்காகத் தயார் செய்துள்ளோம், இந்த மெசேஜுடன் இணைத்திருக்கிறோம்.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'நினைவூட்டல் — அளவீட்டு கோரிக்கைக்கான ({en}) நீங்கள் கையொப்பமிட்ட கடிதத்திற்காக நாங்கள் இன்னும் காத்திருக்கிறோம்.',
  '{0} tanker': '{0} டேங்கர்',
  '{0} tankers': '{0} டேங்கர்கள்',
  'Your order': 'உங்கள் ஆர்டர்',
  '{0} thing left today': 'இன்று {0} வேலை மீதம்',
  '{0} things left today': 'இன்று {0} வேலைகள் மீதம்',
  ' — {0} late': ' — {0} தாமதம்',
  'Valid till {expiresOn}.': '{expiresOn} வரை செல்லுபடியாகும்.',
  'Short by: {rupees}': 'உங்களுக்குக் குறைவாக உள்ள தொகை: {rupees}',
  'All clear {fmtClock}': 'எல்லாம் சரியாக உள்ளது {fmtClock}',
  '+{more} more': 'இன்னும் +{more} உள்ளன',
  'We received {amount} for {title}. Thank you.':
    '{title} க்காக {amount} எங்களுக்குக் கிடைத்தது. நன்றி.',
  'FY {financialYear}': 'நிதியாண்டு FY {financialYear}',
  'VC number: {n}': 'VC எண்: {n}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'மானியம் கோரிக்கை (கேலிப்ரேஷன்) {financialYear}: {fmtRs}',
  'Next: {nextDate}': 'அடுத்தது: {nextDate}',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ஐ IndianOil இன்னும் நிறைவேற்றவில்லை.',
  'Welcome to Dealer Kavach': 'Dealer Kavach க்கு வரவேற்கிறோம்',
  'IndianOil will do it itself': 'IndianOil தானே செய்யும்',
  'IndianOil contractor': 'IndianOil ஒப்பந்ததாரர்',
  'XtraMile diesel': 'XtraMile டீசல்',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat க்கு வரவேற்கிறோம்',
  ' — IndianOil: "{reason}"': ' — IndianOil கூறியது: "{reason}"',
  'IndianOil portal': 'IndianOil போர்ட்டல்',
  'IndianOil invoice': 'IndianOil இன்வாய்ஸ்',
  'Indian Oil portal': 'Indian Oil போர்ட்டல்',
  'IndianOil\'s reason: "{reason}"': 'IndianOil இன் காரணம்: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil இன் காரணம்: "{notExecutedReason}"',
  'IndianOil says': 'IndianOil கூறுவது',
  'IndianOil reference {ref}': 'IndianOil குறிப்பு எண் {ref}',
  'IndianOil reference ': 'IndianOil குறிப்பு எண் ',
  'Darpan feedback': 'Darpan கருத்து',
  'How Dealer Kavach works': 'Dealer Kavach எப்படி வேலை செய்கிறது',
  'Getting started with Dealer Kavach': 'Dealer Kavach ஐத் தொடங்குவது',
  'Khata Kavach Pump: Paytm’s own list (MID and Merchant Key)':
    'Khata Kavach Pump: Paytm இன் சொந்த பட்டியல் (MID மற்றும் Merchant Key)',
  'Paytm’s own list (MID and Merchant Key)': 'Paytm இன் சொந்த பட்டியல் (MID மற்றும் Merchant Key)',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: காலை ரேட், சிக்னல் இல்லாதபோது',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: பெட்ரோல் பங்க்கின் லிங்க், முதல் முறை',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: மேனேஜரையும் லாரிகளையும் சேர்க்கவும்',
  'With MDG Services': 'MDG Services உடன்',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil உங்கள் SDMS பாஸ்வேர்டை காலாவதியாக்கிவிட்டது (சில மாதங்களுக்கு ஒரு முறை அது புதிய பாஸ்வேர்டு கேட்கும்). நீங்கள் ஏற்கனவே புதியதை அமைத்திருந்தால், அதை கீழே உள்ளிடுங்கள். இல்லையென்றால், "Forgot password?" ஐ அழுத்துங்கள் — SDMS இல் பதிவு செய்த மொபைலுக்கு ஒரு OTP வரும்; அந்த OTP ஐயும் உங்கள் புதிய பாஸ்வேர்டையும் இங்கே உள்ளிடுங்கள், மீதியை நாங்கள் பார்த்துக் கொள்கிறோம்.',
  'A payment made in the last day or two may not appear here yet.':
    'கடந்த ஒரு அல்லது இரண்டு நாட்களில் செலுத்திய பேமெண்ட் இங்கே இன்னும் தெரியாமல் இருக்கலாம்.',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'இந்த எரிபொருள் உங்கள் பெட்ரோல் பங்க்கில் ஒப்பந்தத்தில் உள்ளது; ஒப்பந்த எரிபொருள்களுக்கு நாங்கள் ஆர்டர் செய்வதில்லை',
  'Your payment may not be posted yet.': 'உங்கள் பேமெண்ட் இன்னும் பதிவாகாமல் இருக்கலாம்.',
  'Payment may not be posted': 'பேமெண்ட் பதிவாகாமல் இருக்கலாம்',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'போர்ட்டல் எங்களுக்குப் படிக்க முடியாத வார்த்தைகளில் பதிலளித்தது. தயவுசெய்து போர்ட்டலை நீங்களே சரிபார்த்துக் கொள்ளுங்கள்.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'பேமெண்ட் வராததால் உங்கள் Kavach Shuruaat திட்டம் நிறுத்தி வைக்கப்பட்டுள்ளது.',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — டெலிவரி தேதி கடந்துவிட்டது, போர்ட்டல் இன்னும் "ORDER NOT EXECUTED" என்று காட்டுகிறது.',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'உங்கள் கணக்கில் எரிபொருள், உங்கள் டெபாசிட் மற்றும் உங்கள் கார்டு விற்பனை அல்லாத கடைசி {n} {n2}.',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'உங்கள் கணக்கில் {p} எரிபொருளும் இல்லாத, உங்கள் டெபாசிட்டும் இல்லாத, உங்கள் கார்டு விற்பனையும் இல்லாத பதிவுகள் — மொத்தம் {all}.',
  'We are looking into it. You do not need to do anything yet.':
    'நாங்கள் பார்த்துக் கொண்டிருக்கிறோம். நீங்கள் இப்போதைக்கு எதுவும் செய்ய வேண்டியதில்லை.',
  '{n} entries on your account that are not fuel and not your deposits.':
    'உங்கள் கணக்கில் எரிபொருளும் இல்லாத, உங்கள் டெபாசிட்டுகளும் இல்லாத {n} பதிவுகள் உள்ளன.',
  '1 entry on your account that is not fuel and not your deposit.':
    'உங்கள் கணக்கில் எரிபொருளும் அல்லாத, உங்கள் டெபாசிட்டும் அல்லாத 1 பதிவு உள்ளது.',
  'Entry we do not know yet': 'எங்களுக்கு இன்னும் தெரியாத பதிவு',
  'Keep insulation mat in panel room': 'இன்சுலேஷன் மேட்டை பேனல் அறையில் வைத்திருங்கள்',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'வாடிக்கையாளர் வாகனங்களைச் சரியான நோசிலுக்கு அனுப்புங்கள், அப்போது அவர்கள் காத்திருக்க வேண்டியதில்லை.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'வரம்பைத் தாண்டிய எதிர்மறை மாறுபாடு: சோதனைக்காக மாதிரிகள் எடுக்கப்படும், டீலரின் விளக்கம் கேட்கப்படும்; திருப்திகரமாக இல்லையென்றால் சப்ளை நிறுத்தப்படும்.',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil இன் DU OTP ஒப்புகைகள், சப்ளை நிறுத்தப்படாமல் இருக்க உரிமையாளருக்காகக் கண்டறிந்து தாக்கல் செய்யப்பட்டன',
  'Not clear? Send it again, then Received':
    'தெளிவாக இல்லையா? மீண்டும் அனுப்புங்கள், பிறகு பெறப்பட்டது',
  'Photo not clear? Send it again': 'போட்டோ தெளிவாக இல்லையா? மீண்டும் அனுப்புங்கள்',
  'Order today or not': 'இன்று ஆர்டர் செய்யலாமா வேண்டாமா',
  'Is supply open or not': 'சப்ளை திறந்துள்ளதா இல்லையா',
  'Not happy: the first month back in full':
    'திருப்தி இல்லையா: முதல் மாதம் முழுவதும் திரும்பக் கிடைக்கும்',
  'A shortage that was never there': 'இல்லாத ஒரு பற்றாக்குறை',
  'Staff rewards worked out, not guessed at':
    'ஊழியர் வெகுமதிகள் கணக்கிடப்படுகின்றன, ஊகிக்கப்படுவதில்லை',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'இன்சுலேஷன் மேட் மின் பேனலுக்கு முன்னால் கிடக்கிறது. போட்டோவில் மேட்டும் பேனலும் தெரிகின்றன.',
  'Per item — litres do not matter.': 'ஒரு பொருளுக்கு — லிட்டர் முக்கியமில்லை.',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation இல் விலை மாறாதபோது உதவி (டீலர் ஒப்புதலுக்குப் பிறகு)',
  '1 ITEM NOT CLEAR': '1 பொருள் தெளிவாக இல்லை',
  '{0} ITEMS NOT CLEAR': '{0} பொருட்கள் தெளிவாக இல்லை',
  'HIGH SPEED DIESEL': 'ஹை ஸ்பீடு டீசல்',
  'MOTOR SPIRIT': 'மோட்டார் ஸ்பிரிட்',
  'Fuel taken on credit, and the day it must be paid back':
    'கடனில் எடுத்த எரிபொருள், மற்றும் அதைச் செலுத்த வேண்டிய நாள்',
  'Dealer Kavach: your code': 'Dealer Kavach: உங்கள் குறியீடு',
  'Your Dealer Kavach code': 'உங்கள் Dealer Kavach குறியீடு',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ஆப்பின் அறிமுகம்',
  'The lines that are not fuel': 'எரிபொருள் அல்லாத உருப்படிகள்',
  'Five wrong PINs': 'ஐந்து தவறான PIN',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'பில் எதற்காக, ஒரு லிங்க் மற்றும் ஒரு ஒப்புதல், பிறகு ஒவ்வொரு மாதமும் அதே தேதியில்; ரசீது மற்றும் GST இன்வாய்ஸ் ஆப்பில்; autopay ஐ எந்த நேரத்திலும் நிறுத்தலாம்; உங்களுக்குத் திருப்தி இல்லையென்றால், முதல் மாதத் தொகை முழுமையாகத் திரும்ப வரும்',
  '{n} day': '{n} நாள்',
  '{n} days': '{n} நாட்கள்',
  '{n} nozzle': '{n} நோசில்',
  '{n} nozzles': '{n} நோசில்கள்',
  '{n} point': '{n} புள்ளி',
  '{n} points': '{n} புள்ளிகள்',
  '{n} min': '{n} நிமிடம்',
  '{n} s': '{n} விநாடி',
  'morning {time}': 'காலை {time}',
  'afternoon {time}': 'மதியம் {time}',
  'evening {time}': 'மாலை {time}',
  'night {time}': 'இரவு {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} க்கு (ஒவ்வொன்றுக்கும் {each})',
  'between {from} and {to}': '{from} முதல் {to} வரை',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'நினைவூட்டல் — உங்கள் கடைசி ஆய்வு ரிப்போர்ட் எங்களுக்கு இன்னும் கிடைக்கவில்லை. அது இல்லாமல் உங்கள் ஸ்டாக் வேரியேஷன் ஷீட்டை உருவாக்க முடியாது, உங்கள் சேவைகள் அது வந்த பிறகுதான் தொடங்கும்.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'உங்கள் ஸ்டாக் வேரியேஷன் ஷீட்டை உருவாக்க, உங்கள் கடைசி ஆய்வு ரிப்போர்ட் எங்களுக்குத் தேவை — பெட்ரோல் பங்கின் கடைசி ஆய்வுக்குப் பிறகு HPCL அதிகாரி உங்களுக்குக் கொடுத்த தாள்.\n{en}\n{en2}\nரிப்போர்ட் வந்த பிறகுதான் உங்கள் சேவைகள் தொடங்கும்.',
  'MDG guideline {GUIDELINE_REF}': 'MDG வழிகாட்டுதல் {GUIDELINE_REF}',
  'That is: {fuels}': 'அதாவது: {fuels}',
  ', for {when}': ', {when} க்கு',
  'The earlier order{n1}{n2}: {linesText}': 'முந்தைய ஆர்டர்{n1}{n2}: {linesText}',
  'A full tanker': 'முழு டேங்கர்',
  'Half a tanker': 'அரை டேங்கர்',
  '{a} or {b}': '{a} அல்லது {b}',
  '{no} has a tanker{n2} ({what}){checked}': '{no} க்கு ஒரு டேங்கர் உள்ளது{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'நீங்கள் ஆம் என்று சொன்ன பிறகு அரை மணி நேரம் வரை தொடர்ந்து முயற்சிப்போம், இங்கே உங்களுக்குச் சொல்வோம். அவசரமாக இருந்தால், நீங்களே போர்ட்டலில் ஆர்டர் செய்யலாம் — அதையும் இங்கே எங்களிடம் சொல்லுங்கள், இதனால் இரண்டு முறை ஆர்டர் செய்யப்படாது.',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'உங்கள் கணக்கில் எரிபொருள், உங்கள் டெபாசிட் மற்றும் உங்கள் கார்டு விற்பனை அல்லாத கடைசி {0} பதிவுகள்.',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'உங்கள் கணக்கில் எரிபொருள், உங்கள் டெபாசிட் மற்றும் உங்கள் கார்டு விற்பனை அல்லாத கடைசி {0} பதிவு.',
  'Reference: {ref}.': 'குறிப்பு எண்: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG இதை "{titleEn}" இல் கவனித்தது:\n{note}',
  'Order a tanker today': 'இன்று ஒரு டேங்கர் ஆர்டர் செய்யுங்கள்',
  'Order {0} tankers today': 'இன்று {0} டேங்கர்கள் ஆர்டர் செய்யுங்கள்',
  '{fuels} is running out': '{fuels} தீரப்போகிறது',
  '{fuels} are running out': '{fuels} தீரப்போகின்றன',
  '{a} and {b}': '{a} மற்றும் {b}',
  '{a}, {b} and {c}': '{a}, {b} மற்றும் {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} மற்றும் {d}',
  'the depot is closed on {days}': '{days} அன்று டிப்போ மூடப்பட்டுள்ளது',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat க்கு வரவேற்கிறோம்.\n\nபுதிய பெட்ரோல் பங்க் தொடங்குவது பற்றி எந்தக் கேள்வியையும் இங்கே கேளுங்கள்: நிலம், தூர விதிகள், உரிமங்கள், டீலர் தேர்வு, கட்டுமானம் மற்றும் செயல்பாட்டைத் தொடங்குதல். பதில்கள் எண்ணெய் நிறுவனங்கள் மற்றும் அரசாங்கத்தின் அதிகாரப்பூர்வ விதிப் புத்தகங்களிலிருந்து வருகின்றன. இவை பொதுவான வழிகாட்டுதல் மட்டுமே, அனுமதி அல்ல: எண்ணெய் நிறுவனம், PESO மற்றும் நெடுஞ்சாலைத் துறை முடிவு செய்யும்.\n\nசிறப்பு விற்பனை நடைபெறுகிறது: Kavach Shuruaat குறிப்பிட்ட காலத்திற்கு இலவசம். நீங்கள் எதுவும் செலுத்த வேண்டியதில்லை, இப்போதே கேட்கத் தொடங்கலாம்.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat க்கு வரவேற்கிறோம்.\n\nபுதிய பெட்ரோல் பங்க் தொடங்குவது பற்றி எந்தக் கேள்வியையும் இங்கே கேளுங்கள்: நிலம், தூர விதிகள், உரிமங்கள், டீலர் தேர்வு, கட்டுமானம் மற்றும் செயல்பாட்டைத் தொடங்குதல். பதில்கள் எண்ணெய் நிறுவனங்கள் மற்றும் அரசாங்கத்தின் அதிகாரப்பூர்வ விதிப் புத்தகங்களிலிருந்து வருகின்றன. இவை பொதுவான வழிகாட்டுதல் மட்டுமே, அனுமதி அல்ல: எண்ணெய் நிறுவனம், PESO மற்றும் நெடுஞ்சாலைத் துறை முடிவு செய்யும்.\n\nதிட்டம் மாதாந்திரமானது, முதல் பேமெண்ட் முடிந்தவுடன் தொடங்கும். பேமெண்ட் விவரங்கள் உங்கள் WhatsApp மற்றும் SMS க்கு அனுப்பப்பட்டுள்ளன.{en}',
  '{0} windows missed': '{0} நேர இடைவெளிகள் தவறவிடப்பட்டன',
  '{0} window missed': '{0} நேர இடைவெளி தவறவிடப்பட்டது',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} நோசில்களில் {nozzlesIncluded} க்கு (ஒவ்வொன்றுக்கும் {each})',
  '{fmtNum} rupees': '{fmtNum} ரூபாய்',
  'People present {present}.': 'இருந்தவர்கள் {present}.',
  'Head count short {short}.': 'ஆள் எண்ணிக்கை {short} குறைவாக இருந்தது.',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} இன் {name} {when}.',
  'Until {fmtDay}': '{fmtDay} வரை',
  'and {more} more paper': 'மேலும் {more} ஆவணம் உள்ளது',
  'and {more} more papers': 'மேலும் {more} ஆவணங்கள் உள்ளன',
  'and {moreCount} more': 'மேலும் {moreCount} உள்ளன',
  'Tank Hisaab': 'டேங்க் கணக்கு',
  'See tank hisaab': 'டேங்க் கணக்கைப் பாருங்கள்',
  'The fuel adds up': 'எண்ணெய் கணக்கு சரியாக உள்ளது',
  '{n} more than it should be': 'கணக்கை விட {n} அதிகம்',
  'On this much sale, a loss of up to {n} is normal.':
    'இவ்வளவு விற்பனைக்கு {n} வரை குறைவது வழக்கம்தான்.',
  'Was in the tank': 'டேங்கில் இருந்தது',
  'Came by tanker': 'டேங்கரில் வந்தது',
  'Sold from the nozzles': 'நோசில்களில் விற்றது',
  'Should be left': 'மீதம் இருக்க வேண்டியது',
  'Was left': 'மீதம் இருந்தது',
  'What is left in the tank matches the sum.': 'டேங்கில் மீதம் உள்ளது கணக்குடன் பொருந்துகிறது.',
  'The tank has less fuel than it should.': 'டேங்கில் கணக்கை விடக் குறைவான எண்ணெய் உள்ளது.',
  'The tank has more fuel than it should.': 'டேங்கில் கணக்கை விட அதிக எண்ணெய் உள்ளது.',
  'Net difference': 'மொத்த வித்தியாசம்',
  'Within normal loss (up to {n})': 'வழக்கமான குறைவுக்குள் ({n} வரை)',
  'Normal loss is up to {n}': '{n} வரை குறைவது வழக்கம்தான்',
  'This much extra is normal': 'இவ்வளவு அதிகம் இருப்பது வழக்கம்தான்',
  'More than is normal': 'வழக்கத்தை விட அதிகம்',
  'What was actually left?': 'உண்மையில் எவ்வளவு மீதம்?',
  'Should be left (calculated)': 'மீதம் இருக்க வேண்டியது (கணக்குப்படி)',
  'Actually left (dip)': 'உண்மையில் மீதம் (டிப்)',
  Difference: 'வித்தியாசம்',
  'Your tanks': 'உங்கள் டேங்குகள்',
  'Adds up': 'கணக்கு சரி',
  Extra: 'அதிகம்',
  '{n} tankers': '{n} டேங்கர்கள்',
  'Tankers and nozzles': 'டேங்கர்கள், நோசில்கள்',
  'How Tank Hisaab works': 'டேங்க் கணக்கு எப்படி நடக்கிறது',
  'From one low point of the tank to the next':
    'டேங்கில் எண்ணெய் குறைந்ததிலிருந்து அடுத்த முறை குறையும் வரை',
  'Was in the tank + tanker invoices − nozzle sales':
    'டேங்கில் இருந்தது + டேங்கர் இன்வாய்ஸ் − நோசில் விற்பனை',
  'That is what should be left': 'இவ்வளவு மீதம் இருக்க வேண்டும்',
  'We match it with the dip and show the difference':
    'டிப்புடன் ஒப்பிட்டு வித்தியாசத்தைக் காட்டுகிறோம்',
  'Fuel used to test the nozzles is not counted as sold.':
    'நோசில் சோதனைக்கு எடுத்த எண்ணெய் விற்பனையில் சேர்க்கப்படவில்லை.',
  'Why it matters': 'இது ஏன் முக்கியம்',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'டேங்கர் 50 முதல் 100 லிட்டர் குறைவாக வந்தால் நிரம்பிய டேங்கில் தெரியாது, அந்தக் குறைவு சேர்ந்துகொண்டே போகும். நாங்கள் தினமும் IRAS-இல் இருந்து முழுக் கணக்கையும் சரிபார்க்கிறோம், நீங்கள் எதுவும் செய்ய வேண்டாம்.',
  'Choose other dates': 'வேறு தேதியைத் தேர்ந்தெடுங்கள்',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'டேங்க் {tank}: இதன் கேஜ் IRAS-இல் ரீடிங் தரவில்லை, அதனால் எண்ணெய் கணக்கைச் சரிபார்க்க முடியவில்லை.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'டேங்க் {tank}: ஒரு டேங்கரின் இன்வாய்ஸ் IRAS-இல் சேர்க்கப்படவில்லை. அங்கே சேர்த்துவிட்டு மீண்டும் கேளுங்கள்.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'டேங்க் {tank}: IRAS-இல் இதன் புதிய கணக்குகள் ஒன்றோடொன்று பொருந்தவில்லை, அதனால் அனுப்பவில்லை.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'டேங்க் {tank}: இதன் சில புதிய விற்பனைகள் இன்னும் IRAS-க்கு வராமல் இருக்கலாம். நாளை மீண்டும் கேளுங்கள்.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'டேங்க் {tank}: இன்னும் கணக்கு ஆகவில்லை. டேங்க் {litres} L-க்குக் கீழே போய், நிரப்பி, மீண்டும் கீழே போனதும் வரும்.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'இதுதான் புதிய கணக்கு, இப்போதே IRAS பார்த்துக் கணக்கிட்டது. டேங்க் மீண்டும் குறையும்போது அடுத்த கணக்கு வரும்.',
  'We checked IRAS just now. There is no result to send yet.':
    'நாங்கள் இப்போதே IRAS பார்த்தோம். அனுப்புவதற்கு இன்னும் எந்தக் கணக்கும் ஆகவில்லை.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS-இல் உங்கள் பம்பில் டேங்க் {tank} இல்லை. டேங்க் எண்ணை ஒருமுறை பாருங்கள்.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS இப்போது சரியாகத் திறக்கவில்லை, அதனால் டேங்க் கணக்கைச் சரிபார்க்க முடியவில்லை. 10-15 நிமிடம் கழித்து மீண்டும் கேளுங்கள்.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS உங்கள் லாகினை ஏற்கவில்லை, அதனால் டேங்க் கணக்கைச் சரிபார்க்க முடியவில்லை. நாங்கள் பார்த்து இங்கேயே சொல்கிறோம்.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'இன்று IRAS-இல் உங்கள் டேங்குகளைப் பலமுறை பார்த்துவிட்டோம். நாளை மீண்டும் கேளுங்கள்.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'IRAS-இல் இருந்து உங்கள் பம்பின் கடந்த மாதத்தை இன்னும் படித்துக்கொண்டிருக்கிறோம். ஒரு மணி நேரம் கழித்து மீண்டும் கேளுங்கள்.',
  'Tankers in between': 'இடையில் வந்த டேங்கர்கள்',
  'Sold from each nozzle': 'ஒவ்வொரு நோசிலின் விற்பனை',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'இந்த எண்ணெய் டேங்கரிலேயே குறைவாக வந்திருக்கும், அல்லது அதன் பிறகு குறைந்திருக்கும். அடுத்த டேங்கரை இறக்கும் முன்பும் பின்பும் டிப் எடுத்துக்கொள்ளுங்கள்.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ஒரு நோசில் மீட்டரை விடக் குறைவாக எண்ணெய் தந்தாலோ, டேங்கரில் அதிகமாக வந்திருந்தாலோ இப்படி ஆகும். 5 லிட்டர் அளவையால் நோசில்களைச் சரிபாருங்கள்.',
  'Tank {t}: the fuel adds up': 'டேங்க் {t}: கணக்கு சரியாக உள்ளது',
  'Tank {t}: {n} short': 'டேங்க் {t}: {n} குறைவு',
  'Tank {t}: {n} extra': 'டேங்க் {t}: {n} அதிகம்',
  'This is more than the normal loss. Please look at the report.':
    'இது வழக்கமான குறைவை விட அதிகம். அறிக்கையைப் பாருங்கள்.',
  'Please get the nozzles checked. The report has the details.':
    'நோசில்களைச் சோதிக்கச் செய்யுங்கள். விவரங்கள் அறிக்கையில் உள்ளன.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'டேங்க் {tank} ({fuel}) கணக்கைச் சரிபார்த்தோம். {litres} லிட்டர் எண்ணெய் குறைவாக உள்ளது. அறிக்கையைப் பாருங்கள்.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'டேங்க் {tank} ({fuel}) கணக்கைச் சரிபார்த்தோம். கணக்கை விட {litres} லிட்டர் எண்ணெய் அதிகமாக உள்ளது. அறிக்கையைப் பாருங்கள்.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'டேங்க் {tank} ({fuel}) கணக்கைச் சரிபார்த்தோம். எண்ணெய் முழுதாக உள்ளது, எதுவும் குறையவில்லை.',
  'Please check the date once more': 'தயவுசெய்து தேதியை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the fuel once more': 'தயவுசெய்து எரிபொருளை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the quantity once more': 'தயவுசெய்து அளவை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the tanker once more': 'தயவுசெய்து டேங்கரை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the split load once more':
    'தயவுசெய்து பிரிக்கப்பட்ட லோடை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the pump once more': 'தயவுசெய்து பெட்ரோல் பங்க்கை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'Please check the order once more': 'தயவுசெய்து ஆர்டரை மீண்டும் ஒருமுறை சரிபாருங்கள்',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'கடைசி கிரெடிட் ரிப்போர்ட்டில் ({when}) {left} மீதம் இருந்தது; இந்த ஆர்டர் குறைந்தது {cost} மதிப்புள்ளது — பணம் இருந்தால் மட்டுமே அது செல்லும்',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'கடைசி கிரெடிட் ரிப்போர்ட்டுக்குப் ({when}) பிறகு {used} மதிப்புள்ள ஆர்டர்கள் செய்யப்பட்டுள்ளன — இப்போது சுமார் {left} மீதம் உள்ளது; இந்த ஆர்டர் குறைந்தது {cost} மதிப்புள்ளது — பணம் இருந்தால் மட்டுமே அது செல்லும்',
  'Credit lifted — try again': 'கிரெடிட் தடை நீங்கியது — மீண்டும் முயற்சி செய்யுங்கள்',
  'Money is in — try again': 'பணம் கணக்கில் வந்துவிட்டது — மீண்டும் முயற்சி செய்யுங்கள்',
  'The portal did not take the order — IndianOil is holding your credit.':
    'போர்ட்டல் ஆர்டரை ஏற்கவில்லை — IndianOil உங்கள் கிரெடிட்டை நிறுத்தி வைத்துள்ளது.',
  'Get the review done with your sales officer, then try again.':
    'உங்கள் சேல்ஸ் ஆபீசரிடம் ரிவ்யூ செய்துகொண்டு, பிறகு மீண்டும் முயற்சி செய்யுங்கள்.',
};
