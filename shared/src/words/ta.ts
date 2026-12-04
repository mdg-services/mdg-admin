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
};
