/**
 * Words overlay for 'ur': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'اس تاریخ تک درست',
  "We've told the owners; the order is placed only after an owner says yes.":
    'ہم نے مالکان کو بتا دیا ہے؛ آرڈر تبھی دیا جائے گا جب کوئی مالک جی ہاں کہے۔',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'مالکان کو پہلے ہی بتایا جا چکا ہے؛ آرڈر تبھی دیا جائے گا جب کوئی مالک جی ہاں کہے۔',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'آپ کا ایک آرڈر ابھی آپ کی "جی ہاں" کا انتظار کر رہا ہے، یہ اس میں شامل نہیں کیا گیا۔ پہلے اسے مکمل کریں؛ اگر مینیجر کا آرڈر بھی چاہیے تو اس کے بعد ایندھن، KL اور دن لکھیں۔',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'آپ کا ایک آرڈر پہلے ہی تیار کیا جا رہا ہے، یہ اس میں شامل نہیں کیا گیا۔ اسے اس آرڈر میں شامل کرنے کے لیے ایندھن اور KL لکھیں؛ الگ آرڈر کے لیے یہ بتائیں۔',
  'To order it, write the fuel, the KL and the day.': 'آرڈر دینے کے لیے ایندھن، KL اور دن لکھیں۔',
  "We'll check this and reply right here.": 'ہم اسے جانچیں گے اور یہیں جواب دیں گے۔',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'ہم ابھی کچھ مصروف ہیں۔ آپ نے جو کچھ پوچھا ہے وہ ہم تک پہنچ گیا ہے، ہم یہیں جواب دیں گے۔',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'ہیلو! آپ کو کیا چاہیے، رپورٹ، کثافت، عملے کے پوائنٹس یا کاغذات؟',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'ہم نے {date} کی ڈیلی سیلز رپورٹ بھیج دی ہے۔ ہمارے میسج کا بٹن اسے کھولتا ہے۔',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} کی رپورٹ تیار ہے اور ہم اسے جانچ رہے ہیں۔ جانچ پوری ہوتے ہی ہم اسے یہیں بھیجیں گے۔',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} کی رپورٹ ابھی تیار نہیں ہے۔ ہم اسے دیکھ رہے ہیں۔',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} کی رپورٹ درست کی جا رہی ہے۔ درست ہوتے ہی ہم درست رپورٹ یہیں بھیجیں گے۔',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} کی رپورٹ ابھی تیار نہیں ہے۔ ہمارے پاس سب سے نئی رپورٹ {have} کی ہے اور ہم اسے پہلے ہی بھیج چکے ہیں، ہمارے میسج کا بٹن اسے کھولتا ہے۔',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} کی رپورٹ ابھی تیار نہیں ہے۔ ہمارے پاس سب سے حالیہ رپورٹ {have} کی ہے اور ہم اسے جانچ رہے ہیں۔',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} کی رپورٹ ابھی تیار نہیں ہے۔ ہمارے پاس سب سے حالیہ رپورٹ {have} کی ہے اور اسے درست کیا جا رہا ہے۔',
  'Sending the report for {date} again.': '{date} کی رپورٹ دوبارہ بھیجی جا رہی ہے۔',
  'The density register page for {date} has reached us.':
    '{date} کا کثافت رجسٹر کا صفحہ ہمیں مل گیا ہے۔',
  "The density register page for {date} hasn't reached us.":
    '{date} کا کثافت رجسٹر کا صفحہ ہمیں نہیں ملا۔',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} کا کثافت رجسٹر کا صفحہ ہمیں نہیں ملا۔ اس دن کے صفحے کی تصویر یہیں بھیجیں۔',
  'The most recent density register page we have is for {date}.':
    'ہمارے پاس کثافت رجسٹر کا سب سے حالیہ صفحہ {date} کا ہے۔',
  'No density register page has reached us yet.': 'کثافت رجسٹر کا کوئی صفحہ ابھی تک ہمیں نہیں ملا۔',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} کے لیے {expected} میں سے {recorded} جانچ درج ہو چکی ہیں۔',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} کے لیے {expected} میں سے {recorded} جانچ درج ہو چکی ہیں۔ {window} والی جانچ ابھی کھلی ہے۔',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    'ہمارے پاس {date} کا ابھی تک کچھ درج نہیں ہے۔ ہم اس کی چھان بین کر رہے ہیں۔',
  'Your outlet’s {field}: {value}': 'آپ کے پیٹرول پمپ کا {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'آپ کے پیٹرول پمپ کا {field}: {value}، {expiry} تک درست۔',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'آپ کے پیٹرول پمپ کا {field}: {value}، یہ {expiry} کو ختم ہو گیا۔',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'آپ کا {field} ابھی ہمارے ریکارڈ میں نہیں ہے۔ ہمیں بتائیں، ہم شامل کر دیں گے۔',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'پیٹرول پمپ کی یہ تفصیلات ہمارے ریکارڈ میں ہیں: {items}۔ بتائیں کہ آپ کو کون سی چاہیے۔',
  'No outlet details are recorded with us yet.':
    'پیٹرول پمپ کی کوئی تفصیل ابھی ہمارے پاس درج نہیں ہے۔',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'یہ ابھی باقی ہیں: {items}۔ مکمل فہرست اور تصویریں بھیجنے کی جگہ نیچے Kavach بٹن کے تحت ہے۔',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ابھی آپ کی طرف کچھ باقی نہیں ہے۔ MDG جو ابھی جانچ رہا ہے وہ نیچے Kavach بٹن کے تحت نظر آتا ہے۔',
  'The team has {points} points for {month}.': 'ٹیم کے {month} کے لیے {points} پوائنٹس ہیں۔',
  '{name} has {points} points for {month}.': '{name} کے {month} کے لیے {points} پوائنٹس ہیں۔',
  '{name} is marked on leave for {date}.': '{name} کو {date} کے لیے چھٹی پر نشان زد کیا گیا ہے۔',
  '{name} is not marked on leave for {date}.':
    '{name} کو {date} کے لیے چھٹی پر نشان زد نہیں کیا گیا۔',
  'Points were last submitted for {date} — {points} points.':
    'پوائنٹس آخری بار {date} کے لیے جمع کرائے گئے تھے، {points} پوائنٹس۔',
  'No points have been submitted yet.': 'ابھی تک کوئی پوائنٹس جمع نہیں کرائے گئے۔',
  'These services are running for your outlet: {services}':
    'آپ کے پیٹرول پمپ کے لیے یہ سروسز چل رہی ہیں: {services}',
  'No services are running for your outlet at the moment.':
    'اس وقت آپ کے پیٹرول پمپ کے لیے کوئی سروس نہیں چل رہی۔',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} آپ کے پیٹرول پمپ کے لیے نہیں چل رہی۔ جو چل رہی ہیں وہ یہ ہیں: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} آپ کے پیٹرول پمپ کے لیے نہیں چل رہی، اور کوئی دوسری سروس بھی نہیں چل رہی۔',
  'The last work logged was on {date} — {service}.': 'آخری کام {date} کو درج ہوا تھا، {service}۔',
  'No work has been logged yet.': 'ابھی تک کوئی کام درج نہیں ہوا۔',
  'We need these papers from you: {items}': 'ہمیں آپ سے یہ کاغذات چاہییں: {items}',
  'No papers are outstanding right now.': 'ابھی کوئی کاغذات باقی نہیں ہیں۔',
  'These papers of yours are on our file: {items}': 'آپ کے یہ کاغذات ہمارے ریکارڈ میں ہیں: {items}',
  'None of your papers are on our file yet.': 'آپ کے کوئی کاغذات ابھی ہمارے ریکارڈ میں نہیں ہیں۔',
  'These papers are running out: {items}': 'یہ کاغذات ختم ہونے کے قریب ہیں: {items}',
  'Your {paper} — it expired on {expiry}.': 'آپ کا {paper}، یہ {expiry} کو ختم ہو گیا۔',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'آپ کا {paper} ہمارے ریکارڈ میں ہے۔ اس کے ساتھ درستگی کی کوئی تاریخ درج نہیں ہے۔',
  'Sending your {paper}.': 'آپ کا {paper} بھیجا جا رہا ہے۔',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'آپ کا {paper} بھیجا جا رہا ہے۔ یہ اب مدت میں نہیں ہے، {validity}۔',
  "We'll check the rest and reply right here.": 'ہم باقی کو جانچیں گے اور یہیں جواب دیں گے۔',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ابھی آپ کی طرف کچھ باقی نہیں ہے، جو باقی ہے وہ ہماری طرف ہے۔',
  'We need these from you: {items}': 'ہمیں آپ سے یہ چاہییں: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'آپ کی طرف سے کچھ بقایا نہیں ہے۔ یہ ہمارے پاس ہیں اور ہم انہیں دیکھ رہے ہیں: {items}',
  "You're welcome. Anything else, just say so here.": 'خوش آمدید۔ اور کچھ چاہیے تو بس یہیں بتائیں۔',
  'All good here, thank you! What would you like to check about your outlet?':
    'سب ٹھیک ہے، شکریہ! آپ اپنے پیٹرول پمپ کے بارے میں کیا جانچنا چاہیں گے؟',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'یہ اعداد و شمار ہم چیٹ پر نہیں بتا سکتے۔ ہم اسے دیکھیں گے اور یہیں جواب دیں گے۔',
  "Right — we'll take this up and reply right here.":
    'ٹھیک ہے، ہم اسے دیکھیں گے اور یہیں جواب دیں گے۔',
  "Got what you sent. We'll take a look and reply right here.":
    'آپ نے جو بھیجا وہ مل گیا۔ ہم دیکھیں گے اور یہیں جواب دیں گے۔',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ہم یہ وائس نوٹ سمجھ نہیں سکے۔ براہ کرم دوبارہ ریکارڈ کریں، یا اپنا سوال یہیں لکھیں۔',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'یہ وائس نوٹ ہمارے لیے بہت لمبا ہے۔ براہ کرم چھوٹا بھیجیں، یا اپنا سوال یہیں لکھیں۔',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ہم یہ وائس نوٹ سمجھ نہیں سکے۔ ہم اسے دیکھیں گے، یا آپ اسے یہیں لکھ سکتے ہیں۔',
  "This one needs a proper look from us — we'll reply right here.":
    'اس پر ہمیں ٹھیک سے دیکھنے کی ضرورت ہے، ہم یہیں جواب دیں گے۔',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'ہم جواب دینے سے پہلے پکا کر لینا چاہتے ہیں، ہم جانچ کر یہیں جواب دیں گے۔',
  'We will see this in the morning and reply right here.':
    'ہم اسے صبح دیکھیں گے اور یہیں جواب دیں گے۔',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ہم یہ سمجھ نہیں سکے، اس لیے آپ کے میسج دیکھ رہے ہیں۔ ہم یہیں جواب دیں گے۔',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'ہم صرف آپ کے اپنے پیٹرول پمپ کا ریکارڈ دیکھ سکتے ہیں۔ اگر یہ کسی دوسرے پیٹرول پمپ کے بارے میں ہے تو ہمیں یہیں بتائیں۔',
  "Tell us the name and we'll check it for you.": 'ہمیں نام بتائیں، ہم آپ کے لیے جانچ لیں گے۔',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} کے کثافت رجسٹر کا صفحہ مل گیا اور ریکارڈ میں آ گیا ہے۔ ہم دیکھیں گے۔',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'تصویر مل گئی۔ کئی چیزیں باقی ہیں، {items}، اس لیے ہم یقین سے نہیں کہہ سکتے کہ یہ کس کی ہے۔ جس کی ہے اس کے لیے ہمارے میسج پر "Send photo" دبائیں۔ ہم اسے بھی دیکھیں گے۔',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'تصویر مل گئی، ہمارے پاس ہے۔ ابھی آپ کی طرف کچھ باقی نہیں ہے، لیکن ہم پھر بھی اسے دیکھیں گے۔',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'تصویر مل گئی، ہم اسے دیکھیں گے۔ لیکن آپ کا آرڈر ابھی مکمل نہیں ہوا، براہ کرم اوپر ہمارے سوال کا جواب یہیں دیں۔',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'تصویر مل گئی، ہم اسے دیکھیں گے۔ لیکن آپ کا آرڈر ابھی مکمل نہیں ہوا، براہ کرم نیچے ہمارے سوال کا جواب منتخب کریں، یا یہیں لکھیں۔',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'تصویر مل گئی، ہمارے پاس ہے، لیکن ہم اسے اس دن کے رجسٹر میں شامل نہیں کر سکے۔ ہم اسے ٹھیک کر لیں گے۔',
  'Autopay is on': 'Autopay چالو ہوا ہے',
  'Autopay stopped': 'Autopay روک دیا گیا',
  'Autopay did not go through': 'Autopay مکمل نہیں ہو سکا',
  'Autopay has ended': 'Autopay ختم ہو گیا ہے',
  'We will refund your first month. Our team will call you about it.':
    'ہم آپ کے پہلے مہینے کا ریفنڈ کریں گے۔ ہماری ٹیم اس کے بارے میں آپ کو فون کرے گی۔',
  'Refund done': 'ریفنڈ ہو گیا',
  'Payment date moved': 'ادائیگی کی تاریخ بدل دی گئی',
  'Payment received': 'ادائیگی موصول ہو گئی',
  'Got it, thank you. Anything else you wanted to ask?':
    'سمجھ گئے، شکریہ۔ کیا آپ کچھ اور پوچھنا چاہتے تھے؟',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'ہو گیا — MDG ٹیم کا کوئی فرد آپ کو کال کرے گا۔ ہم ہر روز صبح 9 بجے سے رات 9 بجے تک کام کرتے ہیں۔',
  'We have finished this.': 'ہم نے یہ مکمل کر لیا ہے۔',
  'New message': 'نیا میسج',
  'You have a new message': 'آپ کے لیے نیا میسج آیا ہے',
  '🎤 Voice message': '🎤 آواز والا میسج',
  '📷 Photo': '📷 تصویر',
  '🎬 Video': '🎬 ویڈیو',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'معذرت، اس میں کچھ زیادہ وقت لگ رہا ہے۔ ہم اس پر کام کر رہے ہیں اور جلد ہی آپ کو یہاں بتائیں گے۔',
  'Tap “Send photo” below.': 'نیچے “تصویر بھیجیں” دبائیں۔',
  'Tap “Send photo” below, or choose a file.':
    'نیچے “تصویر بھیجیں” دبائیں، یا کوئی فائل منتخب کریں۔',
  'We could not open that file. Please send a photo or PDF.':
    'ہم وہ فائل کھول نہیں سکے۔ براہ کرم تصویر یا PDF بھیجیں۔',
  'We could not open that file. Please send a photo.':
    'ہم وہ فائل کھول نہیں سکے۔ براہ کرم تصویر بھیجیں۔',
  'We already have one for this and are checking it.':
    'اس کے لیے ہمارے پاس پہلے سے ایک موجود ہے اور ہم اسے جانچ رہے ہیں۔',
  'We could not record this photo. We will look at it.':
    'ہم اس تصویر کو درج نہیں کر سکے۔ ہم اسے دیکھیں گے۔',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'آپ کی کریڈٹ اور DOD رپورٹ تیار ہے۔ ہم اسے ایک بار جانچ رہے ہیں اور جلد یہاں بھیجیں گے۔',
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'ہم ابھی آپ کی کریڈٹ اور DOD رپورٹ نہیں بنا سکے۔ ہم اس کو دیکھ رہے ہیں۔ براہ کرم 10-15 منٹ بعد دوبارہ پوچھیں۔',
  'The IndianOil portal shows no dues for you.':
    'IndianOil پورٹل پر آپ کا کوئی بقایا نہیں دکھ رہا۔',
  "This month's earlier sales": 'اس مہینے کی پہلے کی فروخت',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'مہینہ بدل گیا ہے — اب کل رقم پورے مہینے کی ہے، اس لیے یہاں کچھ بھرنے کی ضرورت نہیں۔',
  'Yes, this is right': 'جی ہاں، یہ ٹھیک ہے',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'اس مہینے کی کل میں ہماری پہلی رپورٹ سے پہلے کے دن شامل نہیں ہیں۔ براہ کرم وہ رقم نیچے اپنے رجسٹر سے بھر دیں۔',
  "Fill in this month's earlier sales": 'اس مہینے کی پہلے کی فروخت بھریں',
  'The report you asked for.': 'آپ کی مانگی ہوئی رپورٹ۔',
  'Fuel purchase invoice': 'ایندھن کی خریداری کی انوائس',
  'Deposit from the dealer': 'ڈیلر کی طرف سے جمع',
  'Fleet card sales settled': 'فلیٹ کارڈ کی فروخت کا حساب برابر ہو گیا',
  'Commission paid to the dealer': 'ڈیلر کو ادا کیا گیا کمیشن',
  'Interest charged on the outstanding': 'بقایا پر لگایا گیا سود',
  'Charge on the account': 'اکاؤنٹ پر لگایا گیا چارج',
  'Loan / EMI recovery': 'قرض / EMI کی وصولی',
  'Entry posted on the wrong side': 'اندراج غلط طرف پوسٹ ہو گیا',
  'Unrecognised ledger entry': 'نامعلوم لیجر اندراج',
  'Outstanding does not match the portal': 'بقایا پورٹل سے میل نہیں کھاتا',
  Diesel: 'ڈیزل',
  Petrol: 'پیٹرول',
  'Pump details': 'پیٹرول پمپ کی تفصیل',
  'A few things about your pump. Fill them once; you can change them later.':
    'آپ کے پیٹرول پمپ کے بارے میں کچھ باتیں۔ انہیں ایک بار بھر دیں؛ بعد میں بدل بھی سکتے ہیں۔',
  "Please fill in your pump's details — it takes a minute.":
    'براہ کرم اپنے پیٹرول پمپ کی تفصیل بھریں — ایک منٹ لگتا ہے۔',
  'Fill in your pump details': 'اپنے پیٹرول پمپ کی تفصیل بھریں',
  'Which state is your petrol pump in?': 'آپ کا پیٹرول پمپ کس ریاست میں ہے؟',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'بینک کی چھٹیاں ہر ریاست میں الگ ہوتی ہیں۔ اس سے آپ کے کریڈٹ کی آخری تاریخیں درست رہتی ہیں۔',
  email: 'ای میل',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'ہم ابھی آپ کا بل دوبارہ نہیں بھیج سکے۔ تھوڑی دیر بعد دوبارہ کہیں، یا اوپر بل کی پٹی پر "دوبارہ بھیجیں" دبائیں۔',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' بل دوبارہ حاصل کرنے کے لیے اوپر بل کی پٹی پر "دوبارہ بھیجیں" دبائیں۔',
  'Complete payment': 'ادائیگی مکمل کریں',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach میں خوش آمدید! یہ MDG کی ٹیم کے ساتھ آپ کی سیدھی چیٹ ہے — یہاں کچھ بھی پوچھیں۔ نیچے ایک چھوٹی ویڈیو ہے کہ ایپ کیسے کام کرتی ہے۔ اس میں یہ بھی ہے کہ اپنے ساتھی کو دوسرے مالک کے طور پر کیسے شامل کریں، تاکہ ہم جو پوچھیں وہ آپ دونوں میں سے کوئی بھی بھر سکے۔ شروع کرنے کے لیے ہمیں بتائیں کہ آپ کا پیٹرول پمپ کس کمپنی کے ساتھ ہے۔',
  'First step: pick your company below.': 'پہلا قدم: نیچے اپنی کمپنی منتخب کریں۔',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'بل کس نام اور پتے پر بنایا جائے؟ چاہیں تو GST نمبر لکھ دیں، یا چھوڑ دیں۔',
  'Your bill has been sent.': 'آپ کا بل بھیج دیا گیا ہے۔',
  'We have received your payment, thank you!': 'ہمیں آپ کی ادائیگی مل گئی ہے، شکریہ!',
  'Thank you! We are now getting your services ready to start.':
    'شکریہ! ہم اب آپ کی سروسز شروع کرنے کے لیے تیار کر رہے ہیں۔',
  'We helped you get started in the app.': 'ہم نے ایپ میں آپ کو شروع کرنے میں مدد کی۔',
  "We chose your pump's company for you.": 'ہم نے آپ کے پیٹرول پمپ کی کمپنی آپ کے لیے منتخب کر دی۔',
  'We filled in your bill details for you.': 'ہم نے آپ کے لیے آپ کے بل کی تفصیل بھر دی ہے۔',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'آپ کی سروسز شروع ہو گئی ہیں۔ پہلے دنوں میں ہماری ٹیم ہر چیز پر گہری نظر رکھے گی۔',
  "Your pump's company": 'آپ کے پیٹرول پمپ کی کمپنی',
  'Bill name and address': 'بل کا نام اور پتہ',
  'Your bill': 'آپ کا بل',
  'Getting your services ready': 'آپ کی سروسز تیار ہو رہی ہیں',
  'We helped you get started': 'ہم نے آپ کو شروع کرنے میں مدد کی',
  'We chose your company': 'ہم نے آپ کی کمپنی منتخب کی',
  'We filled in your bill details': 'ہم نے آپ کے بل کی تفصیل بھر دی',
  'Your services have started': 'آپ کی سروسز شروع ہو گئی ہیں',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ایپ میں خوش آمدید',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'براہ کرم ہمیں بتائیں کہ آپ کا پیٹرول پمپ کس کمپنی کے ساتھ ہے۔ اس چیٹ میں کمپنی کا کارڈ کھولیں اور اسے منتخب کریں۔ کوئی سوال ہو تو یہاں پوچھیں۔',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'آپ کے بل کا نام اور پتہ ابھی بھرنا باقی ہے۔ اس چیٹ میں بل کارڈ کھولیں اور انہیں بھر دیں۔ کوئی سوال ہو تو یہاں پوچھیں۔',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'آپ کے پورٹل لاگ ان ابھی دینے باقی ہیں۔ اس چیٹ میں لاگ ان باکس کھولیں اور انہیں شامل کریں۔ کوئی سوال ہو تو یہاں پوچھیں۔',
  'Add your portal logins': 'اپنے پورٹل لاگ ان شامل کریں',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'آپ کون سا پاس ورڈ بدلنا چاہتے ہیں؟ نیچے اسے منتخب کریں — پھر وہاں نیا پاس ورڈ لکھیں، یا "پاس ورڈ بھول گئے؟" دبائیں۔',
  'Which password to change': 'کون سا پاس ورڈ بدلنا ہے',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'کیا آپ کا اپنا ٹینکر بھی ہے؟ اگر جی ہاں، تو ہمیں آپ کا IndianOil Partners لاگ ان بھی چاہیے۔ نیچے جی ہاں یا نہیں دبائیں۔',
  'Do you also own a tanker?': 'کیا آپ کا اپنا ٹینکر بھی ہے؟',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ری سیٹ بیچ میں رک گیا۔ نئے سرے سے شروع کرنے کے لیے دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil نے آپ کا SDMS پاس ورڈ ایکسپائر کر دیا ہے (وہ ہر کچھ مہینے بعد نیا پاس ورڈ مانگتے ہیں)۔ اگر آپ نے نیا پاس ورڈ پہلے ہی بنا لیا ہے تو اسے نیچے لکھیں۔ اگر نہیں، تو "پاس ورڈ بھول گئے؟" دبائیں — SDMS میں رجسٹرڈ موبائل پر ایک OTP آئے گا؛ OTP اور اپنا نیا پاس ورڈ یہاں لکھیں، باقی کام ہم کر دیں گے۔',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'آپ کا SDMS پاس ورڈ اب کام نہیں کر رہا — ہو سکتا ہے وہ بدل دیا گیا ہو۔ نیا پاس ورڈ نیچے لکھیں، یا OTP کے ذریعے نیا پاس ورڈ بنانے کے لیے "پاس ورڈ بھول گئے؟" دبائیں۔',
  'Your SDMS password has expired': 'آپ کا SDMS پاس ورڈ ایکسپائر ہو گیا ہے',
  'Your SDMS password is not working': 'آپ کا SDMS پاس ورڈ کام نہیں کر رہا',
  'Your SDMS password has expired, we need a new one':
    'آپ کا SDMS پاس ورڈ ایکسپائر ہو گیا ہے، ہمیں نیا پاس ورڈ چاہیے',
  'Your SDMS password is not working, we need a new one':
    'آپ کا SDMS پاس ورڈ کام نہیں کر رہا، ہمیں نیا پاس ورڈ چاہیے',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'آپ کا نیا IRAS پاس ورڈ IndianOil کی ویب سائٹ پر سیٹ ہو گیا ہے اور ہم نے اسے محفوظ کر لیا ہے۔ آپ کی رپورٹیں تھوڑی دیر میں دوبارہ آنا شروع ہو جائیں گی۔',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'ہم نے آپ کا نیا IRAS پاس ورڈ محفوظ کر لیا ہے۔ IndianOil کی ویب سائٹ نے تبدیلی کی صاف تصدیق نہیں کی — اگلی بار آپ کی رپورٹیں چلنے پر اس کی جانچ کی جائے گی، اور اگر یہ کام نہ کرے تو دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'آپ کے پرانے SDMS کا نیا پاس ورڈ IndianOil کی ویب سائٹ پر سیٹ ہو گیا ہے اور ہم نے اسے محفوظ کر لیا ہے۔',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'ہم نے آپ کے پرانے SDMS کا نیا پاس ورڈ محفوظ کر لیا ہے۔ IndianOil کی ویب سائٹ نے تبدیلی کی صاف تصدیق نہیں کی — اگر یہ کام نہ کرے تو دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'آپ کا نیا SDMS پاس ورڈ IndianOil کی ویب سائٹ پر سیٹ ہو گیا ہے اور ہم نے اسے محفوظ کر لیا ہے۔ آپ کی سروسز تھوڑی دیر میں دوبارہ چلیں گی۔',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'ہم نے آپ کا نیا SDMS پاس ورڈ محفوظ کر لیا ہے۔ IndianOil کی ویب سائٹ نے تبدیلی کی تصدیق نہیں کی، اس لیے اگلی بار آپ کی سروسز چلنے پر اس کی جانچ کی جائے گی۔',
  'We saved your new IRAS password': 'ہم نے آپ کا نیا IRAS پاس ورڈ محفوظ کر لیا',
  'We saved your new Old SDMS password': 'ہم نے آپ کے پرانے SDMS کا نیا پاس ورڈ محفوظ کر لیا',
  'We saved your new SDMS password': 'ہم نے آپ کا نیا SDMS پاس ورڈ محفوظ کر لیا',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil کی ویب سائٹ نے ری سیٹ کے لیے وہ یوزر ID قبول نہیں کی۔ باکس میں اپنی IRAS یوزر ID لکھیں، پھر دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil کے پاس اس IRAS لاگ ان کے لیے کوئی موبائل نمبر درج نہیں ہے، اس لیے OTP نہیں بھیجا جا سکا۔ اپنے IndianOil سیلز آفیسر سے اسے شامل کرنے کو کہیں، پھر دوبارہ کوشش کریں۔ ہمیں بھی بتایا گیا ہے۔',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil کی ویب سائٹ نے ری سیٹ کے لیے وہ یوزر ID قبول نہیں کی۔ باکس میں پرانے SDMS کی اپنی یوزر ID لکھیں، پھر دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil کے پاس اس لاگ ان کے لیے کوئی موبائل نمبر درج نہیں ہے، اس لیے OTP نہیں بھیجا جا سکا۔ اپنے IndianOil سیلز آفیسر سے اسے شامل کرنے کو کہیں، پھر دوبارہ کوشش کریں۔ ہمیں بھی بتایا گیا ہے۔',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'اس OTP کا وقت ختم ہو گیا۔ نیا OTP حاصل کرنے کے لیے دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil کی ویب سائٹ نے OTP کا فارم بند کر دیا۔ نیا OTP حاصل کرنے کے لیے دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  'Stopped: the new password was saved in the box instead.':
    'روکا گیا: اس کے بجائے نیا پاس ورڈ باکس میں محفوظ کر لیا گیا۔',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil کے پاس اس پیٹرول پمپ کے SDMS لاگ ان کے لیے کوئی موبائل نمبر درج نہیں ہے، اس لیے OTP نہیں بھیجا جا سکا۔ اپنے IndianOil سیلز آفیسر سے اسے شامل کرنے کو کہیں، پھر دوبارہ کوشش کریں۔ ہمیں بھی بتایا گیا ہے۔',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil کی ویب سائٹ نے اس پیٹرول پمپ کا SAP کوڈ ری سیٹ کے لیے قبول نہیں کیا۔ ہمیں بتا دیا گیا ہے اور ہم اسے ٹھیک کر دیں گے۔',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil کی ویب سائٹ نے ابھی ٹھیک سے جواب نہیں دیا۔ براہ کرم کچھ منٹ بعد دوبارہ پاس ورڈ بھول گئے دبائیں۔',
  'The reset could not start just now. Please try again in a minute.':
    'ری سیٹ ابھی شروع نہیں ہو سکا۔ براہ کرم ایک منٹ بعد دوبارہ کوشش کریں۔',
  'Last inspection report (HPCL)': 'آخری معائنہ رپورٹ (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'رپورٹ کے اس صفحے کی صاف تصویر بھیجیں جس پر معائنہ کی تاریخ، وقت، اور میٹر اور ٹینک کی ریڈنگ ہو۔ اگر کئی صفحے ہوں تو ہر ایک کی تصویر بھیجیں۔',
  'A reminder: please send a photo of your last inspection report.':
    'یاد دہانی: براہ کرم اپنی آخری معائنہ رپورٹ کی تصویر بھیجیں۔',
  'Please send a photo of your last inspection report.':
    'براہ کرم اپنی آخری معائنہ رپورٹ کی تصویر بھیجیں۔',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ابھی ٹھیک سے نہیں کھل رہا، اس لیے ہم آپ کا اسٹاک نہیں دیکھ سکے۔ ہم اس کو دیکھ رہے ہیں۔ براہ کرم 10-15 منٹ بعد دوبارہ پوچھیں۔',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS نے آپ کا لاگ ان قبول نہیں کیا، اس لیے ہم آپ کا اسٹاک نہیں دیکھ سکے۔ ہم اس کی چھان بین کر کے آپ کو یہیں بتائیں گے۔',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'IRAS کے پاس پچھلے 24 گھنٹوں میں آپ کے ٹینکوں کی کوئی ریڈنگ نہیں ہے۔ لگتا ہے پیٹرول پمپ کا آٹومیشن (FCC) IRAS کو ڈیٹا نہیں بھیج رہا۔ ہم اس کو دیکھ رہے ہیں۔',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ہم آج پورٹل پر آپ کا اسٹاک پہلے ہی کئی بار جانچ چکے ہیں، اس لیے آج دوبارہ جانچ نہیں سکتے۔ براہ کرم آئندہ کل دوبارہ پوچھیں۔',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'یہ آپ کے ٹینکوں کا اسٹاک ہے، جیسا IRAS نے {t} پر دکھایا:',
  Tank: 'ٹینک',
  water: 'پانی',
  'no reading': 'ریڈنگ نہیں ہے',
  total: 'کل',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'براہ کرم نوٹ کریں، یہ IRAS کے پاس موجود آخری ریڈنگ ہے۔ اس کے بعد کوئی نئی ریڈنگ نہیں آئی۔',
  'A DU OTP acknowledgement is waiting': 'ایک DU OTP ایکنالجمنٹ انتظار میں ہے',
  'Send the mock drill report': 'ماک ڈرل رپورٹ بھیجیں',
  'Send 2 washroom photos': 'واش روم کی 2 تصویریں بھیجیں',
  'Enter your eMaaptaul login': 'اپنا eMaaptaul لاگ ان لکھیں',
  'Confirm your fuel order': 'اپنے فیول آرڈر کی تصدیق کریں',
  'Reply “yes” in the chat': 'چیٹ میں “جی ہاں” لکھ کر جواب دیں',
  'MDG needs a photo from you': 'MDG کو آپ سے ایک تصویر چاہیے',
  'Sign the letter and send it back': 'خط پر دستخط کریں اور واپس بھیجیں',
  'Choose your oil company': 'اپنی آئل کمپنی منتخب کریں',
  'Fill in your billing details': 'اپنے بل کی تفصیلات بھریں',
  'See your bill': 'اپنا بل دیکھیں',
  'Give your portal logins': 'اپنے پورٹل لاگ ان دیں',
  'One step of your setup is waiting for you': 'آپ کے سیٹ اپ کا ایک قدم آپ کا منتظر ہے',
  Invoice: 'انوائس',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'ہم ابھی IndianOil پورٹل پر چالان (TT Acknowledgement) نہیں بھر سکے۔ ہم اس کو دیکھ رہے ہیں اور آپ کو یہاں بتائیں گے۔',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — ہم نے چالان (TT Acknowledgement) بھر دیا ہے، گاڑی کی حالت بہترین (Excellent) درج کی گئی ہے۔ ہر ٹینکر کی رسید یہاں چیٹ میں آ رہی ہے۔',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ہم یہ چالان ابھی نہیں بھر سکے۔ ہم اس کو دیکھ رہے ہیں اور آپ کو یہاں بتائیں گے۔',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'ہم باقی چالان ابھی نہیں بھر سکے۔ ہم اس کو دیکھ رہے ہیں اور آپ کو یہاں بتائیں گے۔',
  "Invoice {n} was not in the portal's list.": 'پورٹل کی فہرست میں انوائس {n} نہیں تھی۔',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'آپ کے مانگے ہوئے چالان پہلے ہی بھرے جا چکے تھے۔ کچھ بھرنے کو باقی نہیں ہے۔',
  'No unfilled challan was found on the portal.': 'پورٹل پر کوئی نہ بھرا ہوا چالان نہیں ملا۔',
  'STOCK VARIATION': 'اسٹاک ویریشن',
  'Stock check — what to do': 'اسٹاک کی جانچ — کیا کرنا ہے',
  'DAILY SALES REPORT': 'روزانہ فروخت کی رپورٹ',
  'Yesterday and today': 'گزشتہ کل اور آج',
  'CURRENT DATE AND TIME': 'تاریخ اور وقت',
  'BUSINESS DATE': 'رپورٹ کی تاریخ',
  'The evaporation allowance applies to a shortage only':
    'بخارات کی گنجائش صرف کمی پر لاگو ہوتی ہے',
  'Stock is fine': 'اسٹاک ٹھیک ہے',
  'WITHIN PERMISSIBLE LIMIT': 'جائز حد کے اندر',
  'Stock is short beyond the limit': 'اسٹاک حد سے زیادہ کم ہے',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'جائز حد سے زیادہ کمی',
  'Stock is over beyond the limit': 'اسٹاک حد سے زیادہ ہے',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'جائز حد سے زیادہ اضافہ',
  'EXPLANATION WILL BE CALLED FOR': 'وضاحت طلب کی جائے گی',
  'SALES CAN BE STOPPED IMMEDIATELY': 'فروخت فوراً روکی جا سکتی ہے',
  'WHAT TO DO': 'کیا کریں',
  VARIATION: 'ویریشن',
  'Difference between stock and sales': 'اسٹاک اور فروخت کا فرق',
  'PERMISSIBLE VARIATION': 'جائز ویریشن',
  'The allowed band': 'مقررہ حد',
  'VARIATION NOT WITHIN LIMIT': 'ویریشن حد کے اندر نہیں',
  'How far outside the band': 'حد سے کتنا باہر',
  TODAY: 'آج',
  '— today’s sales close on tomorrow’s reading': '— آج کی فروخت آئندہ کل کی ریڈنگ سے طے ہوگی',
  'receipt entered by hand': 'رسید ہاتھ سے بھری گئی',
  'no receipt on the portal; read from the rise in the tank dip':
    'پورٹل پر رسید نہیں تھی؛ ٹینک کی ڈپ بڑھنے سے اندازہ لگایا گیا',
  'a row with one dip predates per-tank readings': 'ایک ڈپ والی قطار ٹینک وار ریڈنگ سے پہلے کی ہے',
  DATE: 'تاریخ',
  DIP: 'ڈپ',
  'WATER<br/>DIP': 'پانی<br/>ڈپ',
  STOCK: 'اسٹاک',
  'OPENING<br/>STOCK': 'ابتدائی<br/>اسٹاک',
  RECEIPT: 'رسید',
  'TOTAL<br/>STOCK': 'کل<br/>اسٹاک',
  'OPENING METRE READING': 'شروعاتی میٹر ریڈنگ',
  TESTING: 'ٹیسٹنگ',
  SALES: 'فروخت',
  'CUMULATIVE<br/>SALES': 'کل<br/>فروخت',
  'this month': 'اس مہینے',
  REMARKS: 'تبصرہ',
  'PRODUCT : {1}': 'پروڈکٹ : {1}',
  '{0} of tank stock ({1} L)': 'ٹینک اسٹاک کا {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'فروخت پر {0} بخارات اور ہینڈلنگ ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'گائیڈ لائن {0} — ٹینک اسٹاک کا {1} اور فروخت پر بخارات/ہینڈلنگ کی گنجائش',
  'MDG GUIDELINE {0}': 'MDG گائیڈ لائن {0}',
  'No action needed — stock is within the allowed limit':
    'کوئی کارروائی ضروری نہیں — اسٹاک جائز حد کے اندر ہے',
  'Top up ≈ {1} L from the DU into the underground tank': 'DU سے زیر زمین ٹینک میں ≈ {1} L بھریں',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'اگلی ڈیکینٹ سے پہلے ≈ {1} L کا حساب دیں (ٹیسٹنگ دکھائیں / نکال دیں)',
  'Total receipt from {0}': '{0} سے کل رسید',
  'Total test from {0}': '{0} سے کل ٹیسٹ',
  'SOLD {0}': 'فروخت {0}',
  SOLD: 'فروخت',
  'STOCK IN TANKS NOW': 'ٹینکوں میں اسٹاک ابھی',
  'STOCK IN TANK NOW': 'ٹینک میں اسٹاک ابھی',
  'RECEIVED {0}': 'وصول {0}',
  RECEIVED: 'وصول',
  '+ sales before {0}': '+ {0} سے پہلے کی فروخت',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'اس مہینے کا کل {0} سے گنا جاتا ہے؛ اس سے پہلے کی فروخت اس میں شامل نہیں۔ اپنا عدد چیٹ میں بھیجیں تو پورا کل دکھائی دے گا۔',
  'CREDIT & DOD MONITORING': 'کریڈٹ اور DOD کی نگرانی',
  'Your daily credit statement': 'آپ کا روزانہ ادھار کا اسٹیٹمنٹ',
  'ADVANCE WITH INDIAN OIL': 'Indian Oil کے پاس ایڈوانس',
  'Your money held in your Indian Oil account': 'Indian Oil کے اکاؤنٹ میں آپ کی جمع شدہ رقم',
  'NOTHING DUE': 'کچھ بقایا نہیں',
  'Your account is settled — nothing to deposit': 'آپ کا حساب برابر ہے — جمع کرنے کے لیے کچھ نہیں',
  'PAST DEADLINE': 'آخری تاریخ گزر چکی',
  'The amount whose deposit date has passed': 'وہ رقم جس کی جمع کرنے کی تاریخ گزر چکی ہے',
  'OVERDUE AMOUNT': 'تاریخ گزری بقایا رقم',
  'DUE AMOUNT': 'جمع کرنے والی رقم',
  'To deposit in your Indian Oil account': 'Indian Oil کے اکاؤنٹ میں جمع کرنی ہے',
  'DUE AMOUNT below is only part of this': 'نیچے دی گئی جمع کرنے والی رقم اس کا صرف ایک حصہ ہے',
  'DUE DATE': 'آخری تاریخ',
  'DEADLINE WAS': 'آخری تاریخ تھی',
  None: 'کچھ نہیں',
  'Nothing to pay': 'کوئی بقایا نہیں',
  'Last date to deposit': 'جمع کرنے کی آخری تاریخ',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ادھار بند — ریویو کی تاریخ گزر گئی',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ادھار بند ہے — ہر خریداری کی ادائیگی پہلے کرنی ہوگی (cash & carry)۔',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'حد کا ریویو کرانے اور اکاؤنٹ دوبارہ چالو کرانے کے لیے اپنے سیلز آفیسر سے رابطہ کریں۔',
  'YOUR LIMIT': 'آپ کی ادھار حد',
  'CURRENT LIMIT': 'موجودہ حد',
  'The limit set for you': 'آپ کے لیے مقرر کی گئی حد',
  'AVAILED LIMIT': 'استعمال شدہ حد',
  'Used so far': 'اب تک استعمال شدہ رقم',
  'AVAILABLE LIMIT': 'بچی ہوئی حد',
  'Still free to use': 'استعمال کے لیے باقی رقم',
  'This remaining amount cannot be used while the review is lapsed':
    'ریویو کی تاریخ گزرنے کی وجہ سے یہ بچی ہوئی رقم ابھی استعمال نہیں ہو سکتی',
  'FORM OF LIMIT': 'حد کی قسم',
  'One of these three — yours is highlighted': 'ان تین میں سے ایک، آپ کا نمایاں ہے',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'ریویو کی تجدید ہونے تک یہ حد بند ہے — فی الحال تمام خریداری cash & carry ہے',
  'DATA PREPARED AT': 'حساب تیار ہونے کا وقت',
  'Figures up to this time · later purchases and payments are not in it':
    'اس وقت تک کا حساب · بعد کی خریداری اور ادائیگی اس میں شامل نہیں',
  '{0} day ago': '{0} دن پہلے',
  '{0} days ago': '{0} دن پہلے',
  '{0}% used': '{0}% استعمال ہوا',
  '{0}% left': '{0}% باقی',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'آخری تاریخ {0} دن پہلے گزر گئی — ادائیگی شاید ابھی درج نہ ہوئی ہو',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'آخری تاریخ {0} دن پہلے گزر گئی — ادائیگی شاید ابھی درج نہ ہوئی ہو',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'آخری تاریخ کم از کم {0} دن پہلے گزر گئی — ادائیگی شاید ابھی درج نہ ہوئی ہو',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'آخری تاریخ کم از کم {0} دن پہلے گزر گئی — ادائیگی شاید ابھی درج نہ ہوئی ہو',
  'Overdue by {0} day — deposit now': '{0} دن کی تاخیر — ابھی جمع کریں',
  'Overdue by {0} days — deposit now': '{0} دن کی تاخیر — ابھی جمع کریں',
  'Overdue by at least {0} day — deposit now': 'کم از کم {0} دن کی تاخیر — ابھی جمع کریں',
  'Overdue by at least {0} days — deposit now': 'کم از کم {0} دن کی تاخیر — ابھی جمع کریں',
  'Overdue by {0} day': '{0} دن کی تاخیر',
  'Overdue by {0} days': '{0} دن کی تاخیر',
  'Due today': 'آج آخری تاریخ ہے',
  'Due tomorrow': 'آئندہ کل آخری تاریخ ہے',
  '{0} days left': '{0} دن باقی',
  'The safety declaration is filed': 'حفاظتی اعلان درج کر دیا گیا ہے',
  "Today's safety declaration is filed": 'آج کا حفاظتی اعلان درج کر دیا گیا ہے',
  "This week's washroom declaration is filed": 'اس ہفتے کا واش روم کا اعلان درج کر دیا گیا ہے',
  'The washroom declaration is filed': 'واش روم کا اعلان درج کر دیا گیا ہے',
  'Filed every day': 'ہر روز داخل کیا جاتا ہے',
  'Filed every {everyDays} days': 'ہر {everyDays} دن بعد داخل کیا جاتا ہے',
  'Next: tomorrow': 'اگلا: آئندہ کل',
  Outside: 'باہر',
  Inside: 'اندر',
  "Filed by MDG's team on IndianOil's portal for you":
    'MDG ٹیم نے آپ کے لیے IndianOil کے پورٹل پر داخل کیا',
  'Photo not available': 'تصویر دستیاب نہیں',
  'We filed the safety declaration.': 'ہم نے حفاظتی اعلان درج کر دیا۔',
  "We filed today's safety declaration.": 'ہم نے آج کا حفاظتی اعلان درج کر دیا۔',
  "We filed this week's washroom declaration.": 'ہم نے اس ہفتے کا واش روم کا اعلان درج کر دیا۔',
  'We filed the washroom declaration.': 'ہم نے واش روم کا اعلان درج کر دیا۔',
  "The washroom declaration is already on IndianOil's portal.":
    'واش روم کا اعلان پہلے سے IndianOil کے پورٹل پر موجود ہے۔',
  'We filed your washroom declaration': 'ہم نے آپ کا واش روم کا اعلان درج کر دیا',
  'Entries other than fuel and payments': 'ایندھن اور ادائیگیوں کے علاوہ اندراجات',
  'Nothing unusual': 'کچھ غیر معمولی نہیں',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ایندھن، آپ کی جمع اور آپ کی کارڈ فروخت {p} کے علاوہ کچھ نہیں آیا۔',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'معمول سے ہٹ کر کچھ نہیں، صرف ایندھن، آپ کی جمع اور آپ کی کارڈ فروخت۔',
  'Entries other than fuel and your deposits': 'ایندھن اور آپ کی جمع کے علاوہ اندراجات',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'آپ کے کھاتے کے آخری {n} {n2}، جو نہ ایندھن تھے، نہ آپ کی جمع اور نہ آپ کی کارڈ فروخت۔',
  '{n} of {m} · full list in the app': '{m} میں سے {n} · مکمل فہرست ایپ میں',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'آپ کے کھاتے کے وہ اندراجات {p}، جو نہ ایندھن تھے، نہ آپ کی جمع اور نہ آپ کی کارڈ فروخت، کل {all}۔',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    'کل {all} میں سے سب سے حالیہ {shown} دکھائے جا رہے ہیں — نیچے کے کل میں سب {all2} شامل ہیں',
  charged: 'چارج کیا گیا',
  'paid to you': 'آپ کو ادا کیا گیا',
  'Charged, of these {n}': 'چارج کیا گیا، ان {n} میں سے',
  'Paid to you, of these {n}': 'آپ کو ادا کیا گیا، ان {n} میں سے',
  'This is not your DOD deposit amount': 'یہ آپ کی DOD جمع کی رقم نہیں ہے',
  'on {from}': '{from} کے دن',
  'between {from} and {to}': '{from} اور {to} کے درمیان',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'آپ کے کھاتے میں {n1} {n2}ایندھن، جمع اور کارڈ فروخت کے علاوہ ہیں۔ براہ کرم رپورٹ دیکھیں۔',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'ماک ڈرل رپورٹ کے لیے نیچے منتخب کریں کہ آپ نے کون سی ایمرجنسی کی مشق کی، اور 2 تصویریں بھیجیں۔ باقی ہم بھر دیں گے۔',
  'Please send the mock drill report': 'براہ کرم ماک ڈرل رپورٹ بھیجیں',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'ماک ڈرل رپورٹ کے لیے 2 تصویریں بھیجیں اور باقی ہم بھر دیں گے',
  'Please send the mock drill photos again. {reason}':
    'براہ کرم ماک ڈرل کی تصویریں دوبارہ بھیجیں۔ {reason}',
  'Please send the mock drill photos again': 'براہ کرم ماک ڈرل کی تصویریں دوبارہ بھیجیں',
  'The mock drill photos need to be sent again, please open the chat':
    'ماک ڈرل کی تصویریں دوبارہ بھیجنی ہیں، براہ کرم چیٹ کھولیں',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'ہمیں آپ کی ماک ڈرل رپورٹ مل گئی ہے۔ ہم تصویریں جانچ رہے ہیں، اس کے بعد اسے IndianOil پورٹل پر داخل کریں گے۔',
  'We have your mock drill report': 'ہمیں آپ کی ماک ڈرل رپورٹ مل گئی ہے',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'ہم نے ماک ڈرل رپورٹ IndianOil پورٹل پر داخل کر دی ہے۔ اب ہم فیلڈ آفیسر کی منظوری کا انتظار کر رہے ہیں۔',
  'We filed the mock drill report': 'ہم نے ماک ڈرل رپورٹ داخل کر دی',
  'We filed your mock drill report on the IndianOil portal':
    'ہم نے آپ کی ماک ڈرل رپورٹ IndianOil پورٹل پر داخل کر دی',
  Date: 'تاریخ',
  'What it was': 'یہ کیا تھا',
  Amount: 'رقم',
};
