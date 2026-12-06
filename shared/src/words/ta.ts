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
    'போட்டோ கிடைத்தது. பல விஷயங்கள் காத்திருக்கின்றன — {items} — அதனால் இது எதற்கானது என்று எங்களுக்கு உறுதியாகத் தெரியவில்லை. இது எதற்கானதோ அதற்கு, எங்கள் மெசேஜில் உள்ள “Send photo” ஐ அழுத்துங்கள். நாங்களும் இதைப் பார்ப்போம்.',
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
  'Tap “Send photo” below.': 'கீழே உள்ள “Send photo” ஐ அழுத்துங்கள்.',
  'Tap “Send photo” below, or choose a file.':
    'கீழே உள்ள “Send photo” ஐ அழுத்துங்கள், அல்லது ஒரு ஃபைலைத் தேர்ந்தெடுங்கள்.',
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
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'உங்கள் கிரெடிட் மற்றும் DOD ரிப்போர்ட்டை இப்போது எங்களால் உருவாக்க முடியவில்லை. நாங்கள் பார்த்துக்கொண்டிருக்கிறோம். தயவுசெய்து 10-15 நிமிடங்களில் மீண்டும் கேளுங்கள்.',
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
  "IndianOil's names for these windows": 'இந்த இடைவெளிகளுக்கு IndianOil வைத்துள்ள பெயர்கள்',
  'These are the names on the portal.': 'இவை போர்ட்டலில் உள்ள பெயர்கள்.',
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
  'We have entered the acknowledgement for tanker{truck}{n2} on your behalf. The vehicle condition is entered as {VEHICLE_CONDITION}; we have not inspected the vehicle.':
    'டேங்கர்{truck}{n2} க்கான ஒப்புகையை உங்கள் சார்பாக நாங்கள் உள்ளிட்டுள்ளோம். வாகனத்தின் நிலை {VEHICLE_CONDITION} என்று உள்ளிடப்பட்டுள்ளது; நாங்கள் வாகனத்தை ஆய்வு செய்யவில்லை.',
  '• Invoice {named}: acknowledged': '• இன்வாய்ஸ் {named}: ஒப்புகை அளிக்கப்பட்டது',
  'We have the density for tanker {truck}.': 'டேங்கர் {truck} க்கான அடர்த்தி எங்களிடம் உள்ளது.',
  'We have the density for the new tanker.': 'புதிய டேங்கருக்கான அடர்த்தி எங்களிடம் உள்ளது.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டன, மீதம் தவறவிடப்பட்டன. எவை என்று பார்க்க தயவுசெய்து ரிப்போர்ட்டைத் திறங்கள்.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. இதுவரை {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டுள்ளன.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} க்கான தண்ணீர் சரிபார்ப்பு ரிப்போர்ட் தயாராக உள்ளது. {totalSlots} இல் {recordedSlots} நேரங்கள் பதிவு செய்யப்பட்டன.',
};
