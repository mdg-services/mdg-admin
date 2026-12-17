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
    'تصویر مل گئی۔ کئی چیزیں باقی ہیں، {items}، اس لیے ہم یقین سے نہیں کہہ سکتے کہ یہ کس کی ہے۔ جس کی ہے اس کے لیے ہمارے میسج پر "تصویر بھیجیں" دبائیں۔ ہم اسے بھی دیکھیں گے۔',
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
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'ہم ابھی آپ کی کریڈٹ اور DOD رپورٹ نہیں بنا سکے۔ ہم اس کو دیکھ رہے ہیں۔',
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
  'to do': 'کرنا ہے',
  'outstanding and late': 'بقایا اور تاخیر سے',
  'MDG asked for it again': 'MDG نے اسے دوبارہ مانگا',
  'MDG is checking it': 'MDG اسے جانچ رہی ہے',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'آرڈر صرف مالکان کی چیٹ سے دیے جا سکتے ہیں۔ براہ کرم کسی مالک سے کہیں کہ وہ اسے وہاں لکھیں۔',
  'The manager asked for an order: "{quote}"': 'مینیجر نے آرڈر مانگا: "{quote}"',
  'Your {paper} — valid till {expiry}.': 'آپ کا {paper} — {expiry} تک جائز ہے۔',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{amount} آٹو پے کے ذریعے {when} کو لیے جائیں گے۔ آپ کو کچھ کرنے کی ضرورت نہیں۔',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'پہلے مہینے کے لیے {now} لیے گئے۔ {amount} {from} سے، پھر ہر مہینے۔ آپ کو کچھ کرنے کی ضرورت نہیں۔',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} ہر مہینے خود بخود لیے جائیں گے۔ آپ کو کچھ کرنے کی ضرورت نہیں۔',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'اس کے بعد خود بخود کچھ نہیں لیا جائے گا۔ Dealer Kavach {till} تک چلتا ہے۔',
  'Nothing more will be taken automatically.': 'اس کے بعد خود بخود کچھ نہیں لیا جائے گا۔',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} کی آٹو پے نہیں ہو سکی۔ براہ کرم اپنا بینک بیلنس دیکھیں۔ اگلے کچھ دنوں میں دوبارہ کوشش کی جائے گی۔',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'Autopay ختم ہو گئی ہے۔ ہم نے آپ کو اس مہینے کی ادائیگی کے بارے میں میسج بھیجا ہے۔',
  'Autopay has ended.': 'Autopay ختم ہو گئی ہے۔',
  'Your first month of {amount} has been refunded.':
    'آپ کے پہلے مہینے کے {amount} کا ریفنڈ ہو گیا ہے۔',
  '📷 {n} photos': '📷 {n} تصویریں',
  '🎤 {n} voice messages': '🎤 {n} وائس میسج',
  '📎 {n} attachments': '📎 {n} اٹیچمنٹ',
  'We need this from you: {w}.': 'ہمیں آپ سے یہ چاہیے: {w}۔',
  'Reminder — we are still waiting for: {w}.': 'یاد دہانی — ہم اب بھی انتظار کر رہے ہیں: {w}۔',
  'Please send this again: {w}.': 'براہ کرم یہ دوبارہ بھیجیں: {w}۔',
  '{en}: {left}. Please send the new one.': '{en}: {left}۔ براہ کرم نیا بھیجیں۔',
  'We have received {what}, thank you.': 'ہمیں {what} مل گیا ہے، شکریہ۔',
  'Please send {what} again. {reason}': 'براہ کرم {what} دوبارہ بھیجیں۔ {reason}',
  'We already have {en}’s page.': 'ہمارے پاس {en} کا صفحہ پہلے سے موجود ہے۔',
  'Credit and DOD update{n1}.': 'Credit اور DOD کی تازہ اطلاع{n1}۔',
  ', locked': '، مقفل',
  locked: 'مقفل',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'آپ کی {cur} حد میں سے {av} استعمال ہوئی ہے اور {free} دستیاب ہے{form}۔',
  'This is the position on that past date, not today.':
    'یہ اس گزشتہ تاریخ کی صورتحال ہے، آج کی نہیں۔',
  'A payment made in the last day or two may not appear here yet.':
    'پچھلے ایک دو دن میں کی گئی ادائیگی ابھی یہاں نظر نہیں آ سکتی۔',
  'The deposit date has passed: {amt} was due on {since}.':
    'جمع کرنے کی تاریخ گزر چکی ہے: {amt} کی آخری تاریخ {since} تھی۔',
  'If you have already deposited, the portal can take a day or two to show it.':
    'اگر آپ پہلے ہی جمع کر چکے ہیں تو پورٹل میں نظر آنے میں ایک دو دن لگ سکتے ہیں۔',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} کی ادائیگی میں تاخیر ہو گئی ہے۔ آخری تاریخ {since} تھی ({days} پہلے)۔',
  'Please deposit immediately.': 'براہ کرم فوراً جمع کریں۔',
  'This covers {n} missed deadlines.': 'اس میں {n} چھوٹی ہوئی آخری تاریخیں شامل ہیں۔',
  'by approx. {d}': 'تقریباً {d} تک',
  'by {d}': '{d} تک',
  '{amt} is due, {by}.': '{amt} بقایا ہیں، {by}۔',
  'No dues.': 'کوئی بقایا نہیں۔',
  'Your credit is locked, the review date {on} has passed.':
    'آپ کا کریڈٹ لاک ہے، جائزے کی تاریخ {on} گزر چکی ہے۔',
  'Purchases must now be paid for upfront (cash & carry).':
    'اب خریداری کی ادائیگی پہلے کرنی ہوگی (cash & carry)۔',
  'Contact your sales officer to get the account reopened.':
    'اکاؤنٹ دوبارہ کھلوانے کے لیے اپنے سیلز آفیسر سے رابطہ کریں۔',
  ' (position on {en})': ' ({en} کی صورتحال)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} کی آخری تاریخ {en} تھی۔ پہلے ہی ادا کر دیا ہے؟ پورٹل کو 1–2 دن لگ سکتے ہیں۔',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil پورٹل میں {amt} کی ادائیگی میں تاخیر دکھائی دے رہی ہے، آخری تاریخ {en} تھی۔ براہ کرم اسے ابھی جمع کریں۔',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'آپ کا کریڈٹ لاک ہے، جائزے کی تاریخ {en} گزر چکی ہے۔ براہ کرم اپنے سیلز آفیسر سے بات کریں۔',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil پورٹل میں {amt} تقریباً {en} تک بقایا دکھ رہے ہیں۔ براہ کرم اس تک جمع کریں۔',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil پورٹل میں {amt} {en} تک بقایا دکھ رہے ہیں۔ براہ کرم اس تک جمع کریں۔',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'اسٹاک اور فروخت کا variation مقررہ حد کے اندر ہے۔ اور بہتر نتیجے کے لیے variation کو منفی طرف رکھنے کی کوشش کریں۔',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'اسٹاک اور فروخت کا variation مقررہ حد سے کم ہے۔ اسٹاک درست کرنے کے لیے ڈسپنسر سے ایندھن واپس زیر زمین ٹینک میں ڈالیں۔',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'اسٹاک اور فروخت کا variation مقررہ حد سے زیادہ ہے۔ اسٹاک درست کرنے کے لیے D.S.R. رجسٹر میں ٹیسٹنگ درج کریں، یا اگلی ٹینکر ڈیکینٹیشن سے پہلے زائد ایندھن الگ ڈرم میں نکال لیں۔',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'ہمارا DSR {en} سے شروع ہوتا ہے، اس لیے 1 تاریخ سے {en2} تک کی فروخت مہینے کے کل میں شامل نہیں ہے۔ اپنے رجسٹر سے {en3} تک اس مہینے کی کل فروخت (لیٹر میں) بھریں، تو رپورٹ میں پورا مہینہ نظر آئے گا۔',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L آپ کی {en} تک کی روزانہ فروخت کے لیے بہت زیادہ لگ رہا ہے۔ براہ کرم ایک بار اپنا رجسٹر دیکھ لیں۔',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L آپ کی {en} تک کی روزانہ فروخت کے لیے بہت کم لگ رہا ہے۔ براہ کرم ایک بار اپنا رجسٹر دیکھ لیں۔',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'ہم نے {en} کا DSR درست کر دیا ہے۔ براہ کرم یہی استعمال کریں، پہلے والی کاپی نہیں۔',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} کی DSR تیار ہے۔ اسٹاک variation حد کے اندر ہے۔',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} کی DSR تیار ہے۔ اسٹاک variation حد سے زیادہ ہے، براہ کرم ایک نظر دیکھیں۔',
  'Here are the daily sales for {en}.': 'یہ {en} کی روزانہ فروخت ہے۔',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP acknowledgement باقی ہے اور IndianOil نے آپ کی سپلائی روک دی ہے۔ نیچے “میرے لیے کر دیں” دبائیں، باقی ہم کر لیں گے۔',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP acknowledgement باقی ہے۔ نیچے “میرے لیے کر دیں” دبائیں، باقی ہم کر لیں گے۔',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP acknowledgement باقی ہے اور سپلائی رکی ہوئی ہے۔ ہم اسے آپ کے لیے جمع کر سکتے ہیں۔',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil کے پورٹل پر DU OTP acknowledgement باقی ہے۔ ہم اسے آپ کے لیے جمع کر سکتے ہیں۔',
  '{orderEn} — {en} {n3} running out': '{orderEn} — {en} {n3} ختم ہو رہا ہے',
  'No order needed today — next order on {shortDate}':
    'آج آرڈر کی ضرورت نہیں — اگلا آرڈر {shortDate} کو',
  'No order needed in the next {horizonDays} days':
    'اگلے {horizonDays} دنوں میں آرڈر کی ضرورت نہیں',
  'Your tanker plan is ready. {headlineSentences}': 'آپ کا ٹینکر پلان تیار ہے۔ {headlineSentences}',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'آپ کا پیٹرول پمپ ابھی ایندھن نہیں اٹھا سکتا۔ سپلائی رپورٹ میں کام ابھی باقی دکھ رہا ہے۔ براہ کرم اسے پورا کریں تاکہ ایندھن دوبارہ اٹھایا جا سکے۔',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'آپ کی سپلائی کے {n2} میں {n1} ابھی تک صاف نہیں ہیں، اور ان میں سے کوئی بھی ایک آپ کا ایندھن روک سکتا ہے۔ براہ کرم سپلائی رپورٹ دیکھیں۔',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'آپ کی سپلائی رپورٹ تیار ہے۔ اس وقت کوئی چیز آپ کی سپلائی کو نہیں روک رہی۔',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'ہمیں پورٹل سے صاف جواب نہیں مل سکا۔ براہ کرم سپلائی رپورٹ دیکھیں اور پورٹل خود بھی جانچ لیں۔',
  'Your {names} login is not working': 'آپ کے {names} لاگ ان کام نہیں کر رہے',
  'Enter your {names} login': 'اپنے {names} لاگ ان لکھیں',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} کی پانی کی جانچ کی رپورٹ تیار ہے۔ اب تک {totalSlots} میں سے {recordedSlots} ونڈو درج ہوئیں۔',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} کی پانی کی جانچ کی رپورٹ تیار ہے۔ {totalSlots} میں سے {recordedSlots} ونڈو درج ہوئیں۔',
  Order: 'آرڈر',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'IndianOil نے آپ کی سپلائی روک دی ہے کیونکہ DU OTP کی acknowledgement باقی ہے۔ جمع ہونے تک یہ روک برقرار رہے گی۔',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil پورٹل پر DU OTP کی acknowledgement باقی ہے۔ زیادہ دیر چھوڑنے پر IndianOil آپ کی سپلائی روک سکتا ہے۔',
  PENDING: 'باقی ہے',
  Nozzle: 'نوزل',
  'OTP date': 'OTP کی تاریخ',
  'and {n} more — see the app': 'اور {n} مزید — ایپ میں دیکھیں',
  'What is pending': 'کیا باقی ہے',
  'What MDG needs from you': 'MDG کو آپ سے کیا چاہیے',
  'Why the DU was opened': 'DU کیوں کھولا گیا',
  'DU service report': 'DU سروس رپورٹ',
  'Any other paper (if any)': 'کوئی اور کاغذ (اگر ہو)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF یا تصویر ٹھیک ہے۔ MDG معائنے کی تاریخ خود بھر دیتی ہے۔',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'نیچے “میرے لیے کر دیں” دبائیں — MDG کی ٹیم اسے آپ کے لیے IndianOil کے پورٹل پر جمع کرائے گی۔',
  'Read from the IndianOil portal': 'IndianOil پورٹل سے پڑھا گیا',
  'Diesel (HSD)': 'ڈیزل (HSD)',
  'Petrol (MS)': 'پیٹرول (MS)',
  'Next tanker': 'اگلا ٹینکر',
  'Stock at 6 AM, {d}': 'صبح 6 بجے کا اسٹاک، {d}',
  'Tanker {n}': 'ٹینکر {n}',
  'At the low-stock line': 'کم اسٹاک کی حد پر',
  'Runs out': 'ختم ہوگا',
  days: 'دن',
  'Loads at depot': 'ڈپو سے لوڈ',
  Unloads: 'ان لوڈ',
  about: 'تقریباً',
  'Order on {d}': '{d} کو آرڈر',
  'Unload on {d}': '{d} کو ان لوڈ',
  'Orders for the next {n} days': 'اگلے {n} دن کے آرڈر',
  '{n} tanker{n2}': '{n} ٹینکر{n2}',
  'On the way: about {l} {n2}, billed {d}': 'راستے میں: تقریباً {l} {n2}، {d} کو بل ہوا',
  'On the way: {l} {n2}, invoiced {d}': 'راستے میں: {l} {n2}، {d} کو انوائس ہوا',
  'Deposit {r} before ordering': 'آرڈر سے پہلے {r} جمع کریں',
  'Credit covers this tanker ({r} available)': 'کریڈٹ اس ٹینکر کو پورا کرتا ہے ({r} دستیاب)',
  'Daily sale = average of recent normal days.': 'روزانہ کی فروخت = حالیہ عام دنوں کی اوسط۔',
  'Can your outlet lift fuel': 'کیا آپ کا پیٹرول پمپ ایندھن اٹھا سکتا ہے',
  '1 item': '1 چیز',
  '{n} items': '{n} چیزیں',
  'Fuel lifting is stopped': 'ایندھن اٹھانا بند ہے',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'آپ کا پیٹرول پمپ ابھی Indian Oil سے ایندھن نہیں اٹھا سکتا۔ نیچے کا کام پورا ہونے تک یہ روک برقرار رہے گی۔',
  '{n1} pending': '{n1} باقی',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'ان میں سے کوئی بھی ایک بات آپ کے پیٹرول پمپ کو ایندھن خریدنے سے روک سکتی ہے۔ آج سپلائی چل رہی ہے — جب تک چل رہی ہے انہیں صاف کر لیں۔',
  'Nothing pending': 'کچھ باقی نہیں',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'اس وقت آپ کی سپلائی کو کوئی چیز نہیں روک رہی، اور آپ کا پیٹرول پمپ ایندھن اٹھا سکتا ہے۔',
  'Status unclear': 'حالت واضح نہیں',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'پورٹل نے ایسے الفاظ میں جواب دیا جو ہم پڑھ نہیں سکے۔ براہ کرم پورٹل خود جانچ لیں۔',
  Unknown: 'نامعلوم',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'ان میں سے کوئی بھی ایک شرط پوری نہ ہو تو Indian Oil کے لیے آپ کے پیٹرول پمپ کو ایندھن خریدنے سے روکنا کافی ہے۔',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} شرط پورٹل سے پڑھی نہیں جا سکی — براہ کرم انہیں خود جانچ لیں۔',
  'Already clear': 'پہلے سے صاف',
  'Read from the Indian Oil portal': 'Indian Oil پورٹل سے پڑھا گیا',
  'Supply status not stated on the portal': 'پورٹل پر سپلائی کی حالت نہیں بتائی گئی',
  'IRAS reading': 'IRAS کی ریڈنگ',
  Outlet: 'پیٹرول پمپ',
  'Tank {n}': 'ٹینک {n}',
  "This tank's gauge is not sending readings to IRAS": 'اس ٹینک کا گیج IRAS کو ریڈنگ نہیں بھیج رہا',
  '{f} total ({n} tanks)': '{f} کل ({n} ٹینک)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ٹینک{n2} نے ریڈنگ نہیں دی اور {n3} شمار نہیں ہوئے',
  'Read at {t}': '{t} پر پڑھا گیا',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'براہ کرم نوٹ کریں: IRAS کی آخری ریڈنگ {w} کی ہے۔ اس کے بعد پیٹرول پمپ کی آٹومیشن سے کوئی نئی ریڈنگ نہیں آئی، اس لیے اس وقت کا اسٹاک مختلف ہو سکتا ہے۔',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'اسٹاک = ٹینک میں موجود ایندھن، نیچے کے پانی کے بغیر۔ IRAS ہر 30 منٹ پر ٹینک پڑھتا ہے۔',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS پورٹل سے · آپ کے کہنے پر MDG نے حاصل کیا',
  'On the IndianOil portal, on your behalf': 'IndianOil پورٹل پر، آپ کی طرف سے',
  'Vehicle condition entered': 'گاڑی کی حالت درج کر دی گئی',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'براہ کرم دھیان دیں: پورٹل پر کمی دکھائی دے رہی ہے۔ اس کے بارے میں اپنے IndianOil سیلز آفیسر سے بات کریں۔',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG ٹیم نے یہ acknowledgement آپ کی طرف سے درج کی۔',
  'As confirmed by the IndianOil portal': 'جیسا IndianOil پورٹل نے تصدیق کی',
  'See the shortage details on the portal': 'پورٹل پر کمی کی تفصیل دیکھیں',
  'Short: {l} L': 'کمی: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: کل کمی {t} L · دعوے کی کمی {c} L',
  'Write this density in your register.': 'یہ کثافت اپنے رجسٹر میں لکھیں۔',
  'From the IndianOil invoice': 'IndianOil کی انوائس سے',
  'Daily check for water in the tanks': 'ٹینکوں میں پانی کی روزانہ جانچ',
  '{r} of {t} windows recorded': '{t} میں سے {r} وقفے درج',
  'FOR THE DAY': 'آج کے دن کے لیے',
  'Nothing missed so far': 'اب تک کچھ نہیں چھوٹا',
  'Nothing missed': 'کچھ نہیں چھوٹا',
  'Not stated': 'درج نہیں',
  'Round the clock': 'چوبیس گھنٹے',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} درج کیے بغیر بند ہو گئیں: {labels}۔ ونڈو اسی وقت بھری جا سکتی ہے جب گھڑی اس کے اندر ہو، اس لیے انہیں واپس نہیں بھرا جا سکتا۔',
  'Every window that has closed was recorded.': 'جتنے وقفے بند ہو چکے ہیں، سب درج ہیں۔',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'یہ دن ابھی جاری ہے — {enWindows} وقفے بند ہونا باقی ہیں، اس لیے اوپر کا عدد حتمی نہیں ہے۔',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'آخری کوشش مکمل نہیں ہوئی ({reason})، اس لیے نیچے کا گرڈ آخری کامیاب ریڈنگ کے مطابق ہے۔',
  STATUS: 'حالت',
  Recorded: 'درج',
  'Still open': 'ابھی کھلا ہے',
  'None found': 'کچھ نہیں ملا',
  Water: 'پانی',
  Stock: 'اسٹاک',
  'What to do': 'کیا کرنا ہے',
  'Supply is stopped': 'سپلائی بند ہے',
  'On the portal': 'پورٹل پر',
  'Calibration certificate': 'کیلیبریشن سرٹیفکیٹ',
  'A short remark': 'ایک مختصر ریمارک',
  'Tanker number': 'ٹینکر نمبر',
  Fuel: 'ایندھن',
  'Days left': 'باقی دن',
  'No order': 'کوئی آرڈر نہیں',
  'Depot closed': 'ڈپو بند',
  Empty: 'خالی',
  'All clear': 'سب ٹھیک',
  'No reading': 'ریڈنگ نہیں',
  Quantity: 'مقدار',
  'Invoice number': 'انوائس نمبر',
  'No shortage': 'کوئی کمی نہیں',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG نے گاڑی کا معائنہ نہیں کیا اور کوئی دعویٰ داخل نہیں کیا۔',
  'For any change, speak to your IndianOil sales officer.':
    'کسی بھی تبدیلی کے لیے اپنے IndianOil سیلز آفیسر سے بات کریں۔',
  point: 'پوائنٹ',
  diesel: 'ڈیزل',
  petrol: 'پیٹرول',
  "Filed by MDG's team on IndianOil's portal for you.":
    'MDG کی ٹیم نے آپ کے لیے IndianOil کے پورٹل پر جمع کرایا۔',
  'Photo is not shown here': 'تصویر یہاں نہیں دکھائی گئی',
  'Photo did not open': 'تصویر نہیں کھلی',
  'Open full screen': 'پوری اسکرین میں کھولیں',
  Copy: 'کاپی',
  Copied: 'کاپی ہو گیا',
  'Press and hold to copy': 'کاپی کرنے کے لیے دبائے رکھیں',
  'Deposit by {day}': '{day} تک جمع کرائیں',
  'Amount to deposit': 'جمع کرانے کی رقم',
  'Deposit today': 'آج جمع کرائیں',
  Overdue: 'آخری تاریخ گزر گئی',
  'Deadline passed': 'آخری تاریخ گزر گئی',
  'IndianOil holds your advance': 'IndianOil کے پاس آپ کی ایڈوانس رقم ہے',
  'Nothing due': 'کچھ بقایا نہیں',
  'No dues': 'کوئی بقایا نہیں',
  'Nothing is due on your IndianOil account.': 'آپ کے IndianOil اکاؤنٹ میں کچھ بقایا نہیں ہے۔',
  'Due soon': 'جلد بقایا',
  'To deposit': 'جمع کرانے کے لیے',
  Advance: 'ایڈوانس',
  Settled: 'حساب برابر',
  'Deadline was {day}': 'آخری تاریخ {day} تھی',
  'Deadline was about {day}': 'آخری تاریخ تقریباً {day} تھی',
  '{d} overdue': '{d} کی تاخیر',
  'At least {d} overdue': 'کم از کم {d} کی تاخیر',
  'Covers {n} missed deadlines': '{n} چھوٹی ہوئی آخری تاریخوں کو شامل کرتا ہے',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'اس میں سے {n} سب سے پرانا بقایا ہے، باقی کی بھی آخری تاریخ گزر چکی ہے۔',
  'Your payment may not be posted yet.': 'ہو سکتا ہے آپ کی ادائیگی ابھی درج نہ ہوئی ہو۔',
  'by about {day}': 'تقریباً {day} تک',
  'last day today': 'آج آخری دن ہے',
  'last day tomorrow': 'آئندہ کل آخری دن ہے',
  '{d} left': '{d} باقی',
  'Position as of {day}, not today.': '{day} تک کی پوزیشن، آج کی نہیں۔',
  'Credit is locked': 'کریڈٹ بند ہے',
  'Pay for each purchase before loading. Call your sales officer.':
    'لوڈنگ سے پہلے ہر خریداری کی ادائیگی کریں۔ اپنے سیلز آفیسر کو فون کریں۔',
  'The review date, {day}, passed {d} ago.': 'جائزے کی تاریخ، {day}، کو {d} گزر چکے ہیں۔',
  Locked: 'بند',
  'This remaining amount cannot be used': 'یہ باقی رقم استعمال نہیں ہو سکتی',
  used: 'استعمال ہوا',
  'Used {p} percent of the limit': 'حد کا {p} فیصد استعمال ہو چکا',
  'Credit is locked, the limit cannot be used': 'کریڈٹ بند ہے، حد استعمال نہیں ہو سکتی',
  'Used {n}': 'استعمال {n}',
  'Left {n}': 'باقی {n}',
  'The limit is nearly full': 'حد تقریباً بھر چکی ہے',
  Limit: 'حد',
  Used: 'استعمال ہوا',
  Left: 'باقی',
  'Form of limit': 'حد کی شکل',
  'Open purchases': 'کھلی خریداریاں',
  'Bought {day}': '{day} کو خریدا',
  'deposit by {day}': '{day} تک جمع کرائیں',
  'Credit review on {day} ({d})': '{day} کو کریڈٹ کا جائزہ ({d})',
  'Credit review is today': 'آج کریڈٹ کا جائزہ ہے',
  'More details: exact amounts': 'مزید تفصیل: صحیح رقمیں',
  'Figures are up to {when}.': 'اعداد و شمار {when} تک کے ہیں۔',
  'Later purchases and payments are not in it.':
    'بعد کی خریداریاں اور ادائیگیاں اس میں شامل نہیں ہیں۔',
  'Deposit it with IndianOil now.': 'اسے ابھی IndianOil میں جمع کرائیں۔',
  ' Credit is also locked.': ' کریڈٹ بھی بند ہے۔',
  'The deposit deadline passed': 'جمع کرانے کی آخری تاریخ گزر گئی',
  '{n} to deposit by {day}': '{day} تک {n} جمع کرانے ہیں',
  '{n} to deposit': '{n} جمع کرانے ہیں',
  '{n} to deposit today': 'آج {n} جمع کرانے ہیں',
  '{n} overdue': '{n} کی آخری تاریخ گزر چکی',
  '{n}: deadline passed': '{n}: آخری تاریخ گزر گئی',
  'IndianOil holds {n} for you': 'IndianOil آپ کے لیے {n} رکھتا ہے',
  'Payment may not be posted': 'ادائیگی شاید درج نہ ہوئی ہو',
  'IndianOil holds it for you': 'IndianOil اسے آپ کے لیے رکھتا ہے',
  'Limit left {n}': 'باقی حد {n}',
  'Credit locked': 'کریڈٹ بند',
  'As of {day}': '{day} کے مطابق',
  'Position as of {when}': '{when} تک کی پوزیشن',
  'From the IndianOil portal, via MDG.': 'IndianOil پورٹل سے، MDG کے ذریعے۔',
  Sold: 'فروخت ہوا',
  'Stock this morning': 'آج صبح کا اسٹاک',
  Received: 'موصول ہوا',
  'Not worked out yet': 'ابھی حساب نہیں ہوا',
  'Not enough weeks to compare yet': 'موازنے کے لیے ابھی کافی ہفتے نہیں ہیں',
  'from the portal record': 'پورٹل کے ریکارڈ سے',
  'entered by hand': 'ہاتھ سے لکھا گیا',
  'worked out from the tank dip': 'ٹینک ڈپ سے حساب کیا گیا',
  'by hand': 'ہاتھ سے',
  'from dip': 'ڈپ سے',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'یہ درست کی ہوئی کاپی ہے۔ پہلی کاپی کی جگہ اسے استعمال کریں۔',
  'Jump to a fuel': 'کسی ایندھن پر جائیں',
  'Scroll sideways to see all columns': 'تمام کالم دیکھنے کے لیے اطراف میں اسکرول کریں',
  Dip: 'ڈپ',
  'Opening stock': 'ابتدائی اسٹاک',
  'Total stock': 'کل اسٹاک',
  Testing: 'ٹیسٹنگ',
  Sales: 'فروخت',
  'This month': 'اس مہینے',
  Remarks: 'ریمارکس',
  'Report day': 'رپورٹ کا دن',
  'Open day': 'کھلا دن',
  'New month': 'نیا مہینہ',
  'Sales for the open day are worked out on the next reading.':
    'کھلے دن کی فروخت کا حساب اگلی ریڈنگ پر کیا جاتا ہے۔',
  'More details': 'مزید تفصیل',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'موصول: "ہاتھ سے" کا مطلب ہے کسی نے خود لکھا۔ "ڈپ سے" کا مطلب ہے ہم نے ٹینک ڈپ سے حساب کیا۔ باقی سب پورٹل کے ریکارڈ سے ہے۔',
  'T4 means tank 4.': 'T4 کا مطلب ٹینک 4 ہے۔',
  'Remarks are shown as they were typed.': 'ریمارکس ویسے ہی دکھائے گئے ہیں جیسے لکھے گئے تھے۔',
  'Retired nozzles (meter stopped)': 'بند نوزل (میٹر رک گیا)',
  'as of': 'کے مطابق',
  'Water dip': 'پانی کا ڈپ',
  Receipt: 'رسید',
  'Opening meter reading': 'ابتدائی میٹر ریڈنگ',
  'Cumulative sales': 'مجموعی فروخت',
  Today: 'آج',
  'XP95 petrol': 'XP95 پیٹرول',
  'XG diesel': 'XG ڈیزل',
  Short: 'کم',
  Over: 'زیادہ',
  'Within limit': 'حد کے اندر',
  'Not counted yet': 'ابھی گنا نہیں گیا',
  'Counting starts after the inspection': 'معائنہ کے بعد گنتی شروع ہوگی',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'یہ دن پہلے معائنہ سے پہلے کا ہے، اس لیے اسٹاک کے فرق (variation) کو پرکھنے کی کوئی بات نہیں۔ یہ اعداد صرف جانکاری کے لیے ہیں۔',
  'You may be asked to explain': 'آپ سے وضاحت مانگی جا سکتی ہے',
  'Sales can be stopped': 'فروخت روکی جا سکتی ہے',
  Variation: 'فرق',
  'Permissible variation': 'جائز فرق',
  'Beyond the limit': 'حد سے باہر',
  'The evaporation allowance counts only when stock is short.':
    'بخارات کا الاؤنس صرف اسٹاک کم ہونے پر گنا جاتا ہے۔',
  'How we worked this out': 'ہم نے یہ کیسے نکالا',
  'Meter sales': 'میٹر کی فروخت',
  'Sales after testing': 'ٹیسٹنگ کے بعد کی فروخت',
  'Total stock (book)': 'کل اسٹاک (کتاب کے مطابق)',
  'Stock by dip': 'ڈپ کے مطابق اسٹاک',
  'Sales by dip': 'ڈپ کے مطابق فروخت',
  'This is a corrected copy.': 'یہ درست کی ہوئی کاپی ہے۔',
  'Daily sales sheet': 'روزانہ فروخت کی شیٹ',
  'MDG guideline {GUIDELINE_REF}': 'MDG گائیڈ لائن {GUIDELINE_REF}',
  'E-calibration': 'ای کیلیبریشن',
  'Pulsar repair': 'Pulsar کی مرمت',
  'Part replaced': 'پرزہ بدلا گیا',
  'Other reason': 'کوئی اور وجہ',
  'Supply may stop if this waits': 'اگر یہ رکا رہا تو سپلائی رک سکتی ہے',
  'We are checking the supply': 'ہم سپلائی کی جانچ کر رہے ہیں',
  Submitted: 'جمع کر دیا گیا',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ایک ڈسپنسر کھولا یا دوبارہ جانچا گیا۔ IndianOil کو آپ سے ایک کاغذ چاہیے۔',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'ہم نے یہ IndianOil{n1} کو پیش کر دیا۔ آپ کو کچھ کرنا نہیں ہے۔',
  '1 dispenser': '1 ڈسپنسر',
  '{n} dispensers': '{n} ڈسپنسر',
  'Serial {s}': 'سیریل {s}',
  Nozzles: 'نوزل',
  'Nozzle {n}': 'نوزل {n}',
  'Date: {d}': 'تاریخ: {d}',
  'and 1 more dispenser': 'اور 1 ڈسپنسر',
  'and {n} more dispensers': 'اور {n} ڈسپنسر',
  '1 more entry is in the chat': '1 اور اندراج چیٹ میں ہے',
  '{n} more entries are in the chat': '{n} اور اندراج چیٹ میں ہیں',
  'What we need from you': 'ہمیں آپ سے کیا چاہیے',
  'Why it was opened': 'یہ کیوں کھولا گیا',
  'Service report': 'سروس رپورٹ',
  'A PDF or a photo is fine.': 'PDF یا تصویر ٹھیک ہے۔',
  'Papers sent': 'کاغذات بھیج دیے گئے',
  Sent: 'بھیج دیا',
  'Not sent': 'نہیں بھیجا',
  'Another paper': 'ایک اور کاغذ',
  Reason: 'وجہ',
  'VC number: {n}': 'VC نمبر: {n}',
  'Calibration date: {d}': 'کیلیبریشن کی تاریخ: {d}',
  "IndianOil's own words": 'IndianOil کے اپنے الفاظ',
  'Read from the portal {when}': 'پورٹل سے پڑھا گیا {when}',
  'Submitted {when}': 'پیش کیا گیا {when}',
  'This message has no list of dispensers.': 'اس میسج میں ڈسپنسر کی فہرست نہیں ہے۔',
  'Supply is stopped: {n} {n2} a paper': 'سپلائی رکی ہوئی ہے: {n} {n2} کاغذ',
  '{n} {n2} a paper from you': '{n} {n2} آپ سے ایک کاغذ',
  'DU OTP filed: {n} {n2}': 'DU OTP فائل ہو گیا: {n} {n2}',
  'A dispenser paper is needed': 'ڈسپنسر کا کاغذ چاہیے',
  'DU OTP filed': 'DU OTP فائل ہو گیا',
  'Open the DU OTP work': 'DU OTP کا کام کھولیں',
  'Order now': 'ابھی آرڈر کریں',
  'Order today': 'آج آرڈر کریں',
  'No order today': 'آج کوئی آرڈر نہیں',
  'Order a tanker now.': 'ابھی ٹینکر کا آرڈر دیں۔',
  'Order a tanker today.': 'آج ٹینکر کا آرڈر دیں۔',
  'No order needed today.': 'آج آرڈر کی ضرورت نہیں۔',
  'What to order': 'کیا آرڈر کریں',
  'Stock and days left': 'اسٹاک اور بچے ہوئے دن',
  'not enough days of sales yet': 'فروخت کے دن ابھی کافی نہیں ہیں',
  'At the minimum': 'کم سے کم پر',
  'Next 4 days': 'اگلے 4 دن',
  'Copy all order lines': 'آرڈر کی ساری لائنیں کاپی کریں',
  'On the way': 'راستے میں',
  'Not a full tanker': 'پورا ٹینکر نہیں',
  'No tanker is planned yet.': 'ابھی کوئی ٹینکر پلان نہیں کیا گیا۔',
  'Credit is enough': 'کریڈٹ کافی ہے',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"تقریباً" کا مطلب ہے کہ ٹینک کا سائز یا انوائس کے لیٹر اندازے سے ہیں۔ منصوبہ صبح کی ریڈنگ سے بنایا گیا ہے۔',
  Chamber: 'چیمبر',
  Litres: 'لیٹر',
  You: 'آپ',
  'Your vendor': 'آپ کا وینڈر',
  'Your sales officer': 'آپ کا سیلز آفیسر',
  'Automation data has not reached the portal': 'آٹومیشن کا ڈیٹا پورٹل تک نہیں پہنچا',
  'Automation data is reaching the portal': 'آٹومیشن کا ڈیٹا پورٹل تک پہنچ رہا ہے',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'پیٹرول پمپ پر آٹومیشن کا لنک پھر سے چالو کروائیں۔ یہ آپ کا وینڈر ٹھیک کرتا ہے۔',
  'An OTP approval is waiting': 'OTP کی ایک منظوری انتظار میں ہے',
  'No OTP pending': 'کوئی OTP انتظار میں نہیں',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ڈسپنسر کا DU OTP کریں۔ ہم آپ کے لیے کر سکتے ہیں۔',
  'A block is set in SDMS-DAR': 'SDMS-DAR میں بلاک لگا ہوا ہے',
  'No block in SDMS-DAR': 'SDMS-DAR میں کوئی بلاک نہیں',
  'Talk to your sales officer. The block is set on their side.':
    'اپنے سیلز آفیسر سے بات کریں۔ بلاک ان کی طرف سے لگا ہے۔',
  'No machine or tank data for 24 hours': '24 گھنٹے سے مشین اور ٹینک کا ڈیٹا نہیں آیا',
  'Machine and tank data is reaching the portal': 'مشین اور ٹینک کا ڈیٹا پورٹل تک پہنچ رہا ہے',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'جانچ لیں کہ ہر ڈسپنسر اور ٹینک پھر سے ڈیٹا بھیج رہا ہے۔ اپنے وینڈر سے پوچھیں۔',
  'The quarterly mock drill has not been done': 'سہ ماہی موک ڈرل نہیں ہوئی ہے',
  'The quarterly mock drill is done': 'سہ ماہی موک ڈرل ہو چکی ہے',
  'Do the mock drill and file the declaration on the portal.':
    'ماک ڈرل کریں اور پورٹل پر اعلامیہ درج کریں۔',
  'Open the mock drill work': 'موک ڈرل کا کام کھولیں',
  'Electrical audit points are still open': 'بجلی کے آڈٹ کے نکات ابھی کھلے ہیں',
  'Electrical audit points are closed': 'بجلی کے آڈٹ کے نکات بند ہو گئے ہیں',
  'Close the audit points and send the proof. We will file it.':
    'آڈٹ کے نکات بند کریں اور ثبوت بھیجیں۔ ہم اسے فائل کریں گے۔',
  'Ask MDG to file it': 'MDG سے اسے فائل کرنے کو کہیں',
  'The pump is not on automation': 'پیٹرول پمپ آٹومیشن پر نہیں ہے',
  'The pump is on automation': 'پیٹرول پمپ آٹومیشن پر ہے',
  'Put the pump back on automation. Ask your vendor.':
    'پیٹرول پمپ کو پھر سے آٹومیشن پر لائیں۔ اپنے وینڈر سے پوچھیں۔',
  'Your fuel lifting is stopped.': 'آپ کا ایندھن اٹھانا بند ہے۔',
  'The stop stays until the work below is done.': 'نیچے کا کام پورا ہونے تک یہ بندش رہے گی۔',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'نیچے کچھ درج نہیں ہے، لیکن IndianOil پر اب بھی بندش دکھ رہی ہے۔ اپنے سیلز آفیسر سے بات کریں۔',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} باقی ہیں۔ ان میں سے کوئی ایک بھی آپ کا ایندھن روک سکتا ہے۔',
  'All clear. Your pump can lift fuel.': 'سب ٹھیک ہے۔ آپ کا پیٹرول پمپ ایندھن اٹھا سکتا ہے۔',
  'We could not read the supply status. Please check the portal.':
    'ہم سپلائی کی صورتحال نہیں پڑھ سکے۔ براہ کرم پورٹل جانچ لیں۔',
  'Work pending': 'باقی کام',
  'Could not read': 'پڑھا نہیں جا سکا',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'ان میں سے کوئی ایک بھی ادھورا رہ جائے تو IndianOil کے لیے آپ کا ایندھن روکنے کو یہی کافی ہے۔',
  'Every condition': 'ہر شرط',
  'Who fixes it: {who}': 'کون ٹھیک کرتا ہے: {who}',
  'On the portal: {term}': 'پورٹل پر: {term}',
  "The portal's own words": 'پورٹل کے اپنے الفاظ',
  'We could not read this one. Please check the portal.':
    'ہم اسے نہیں پڑھ سکے۔ براہ کرم پورٹل جانچ لیں۔',
  Fine: 'ٹھیک',
  'Part of the list could not be read.': 'فہرست کا کچھ حصہ پڑھا نہیں جا سکا۔',
  'We could not read {n} {n2}. Please check the portal.':
    'ہم {n} {n2} نہیں پڑھ سکے۔ براہ کرم پورٹل جانچ لیں۔',
  'The last check could not finish. This list is from the last good check{n1}.':
    'آخری جانچ پوری نہیں ہو سکی۔ یہ فہرست آخری ٹھیک جانچ کی ہے{n1}۔',
  'Checked {when}': 'جانچ کی گئی {when}',
  'Fuel lifting stopped': 'ایندھن اٹھانا بند',
  '1 item pending': '1 چیز باقی ہے',
  '{n} items pending': '{n} چیزیں باقی ہیں',
  Unclear: 'واضح نہیں',
  'Supply has stopped': 'سپلائی رک گئی ہے',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil نے ایندھن اٹھانا بند کر دیا ہے۔ کرنا یہ ہے۔',
  '1 supply item is pending': 'سپلائی کی 1 چیز باقی ہے',
  '{n} supply items are pending': 'سپلائی کی {n} چیزیں باقی ہیں',
  'Any one can stop your fuel. Take a look.':
    'کوئی ایک بھی آپ کا ایندھن روک سکتا ہے۔ ذرا دیکھ لیں۔',
  'Supply status is unclear': 'سپلائی کی صورتحال واضح نہیں ہے',
  'Please check the IndianOil portal yourself.': 'براہ کرم IndianOil کا پورٹل خود جانچ لیں۔',
  Reading: 'ریڈنگ',
  'Reading time not known': 'ریڈنگ کا وقت معلوم نہیں',
  'This reading is old. Stock now may be different.':
    'یہ ریڈنگ پرانی ہے۔ اب کا اسٹاک مختلف ہو سکتا ہے۔',
  'Stock reading is old': 'اسٹاک کی ریڈنگ پرانی ہے',
  "This tank's gauge is not sending a reading": 'اس ٹینک کا گیج ریڈنگ نہیں بھیج رہا',
  'Size not known': 'سائز معلوم نہیں',
  'Size is an estimate': 'سائز اندازے کا ہے',
  Low: 'کم',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'اسٹاک کا مطلب پانی کے بغیر ایندھن ہے۔ IndianOil کا ٹینک گیج ہر 30 منٹ پر ریڈنگ لیتا ہے۔ یہ ریڈنگ ہم نے آپ کے پوچھنے پر لی۔',
  'Ask again': 'دوبارہ پوچھیں',
  'How much stock is there now?': 'ابھی کتنا اسٹاک ہے؟',
  'Asked. The new reading will come in your chat.': 'پوچھ لیا گیا۔ نئی ریڈنگ آپ کی چیٹ میں آئے گی۔',
  'Newest reading possible at {clock}': 'سب سے نئی ریڈنگ {clock} پر لی جا سکتی ہے',
  'Tanker {v} has come. Write the density below in your register.':
    'ٹینکر {v} آ گیا ہے۔ نیچے کی کثافت اپنے رجسٹر میں لکھیں۔',
  'A tanker has come. Write the density below in your register.':
    'ایک ٹینکر آ گیا ہے۔ نیچے کی کثافت اپنے رجسٹر میں لکھیں۔',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ہم اس انوائس پر کثافت نہیں پڑھ سکے۔ براہ کرم IndianOil کی انوائس دیکھیں۔',
  'Tanker number is not on the invoice': 'ٹینکر نمبر انوائس پر نہیں ہے',
  'Write this in your register': 'یہ اپنے رجسٹر میں لکھیں',
  Density: 'کثافت',
  'Copy all': 'سب کاپی کریں',
  'Copy density': 'کثافت کاپی کریں',
  'Could not copy. Press and hold the number to copy it.':
    'کاپی نہیں ہو سکا۔ نمبر کو دبائے رکھیں تاکہ کاپی ہو جائے۔',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil کی انوائس سے۔ ہم یہاں کچھ نہیں جانچتے۔',
  '{n} more lines on the invoice': 'انوائس پر {n} اور لائنیں',
  '1 more line on the invoice': 'انوائس پر 1 اور لائن',
  'From the IndianOil invoice.': 'IndianOil کی انوائس سے۔',
  'Tanker number not recorded': 'ٹینکر کا نمبر درج نہیں ہوا',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ہم نے آپ کے لیے اس ٹینکر کو IndianOil کے پورٹل پر موصول شدہ لکھ دیا ہے۔',
  'The portal shows {n} short.': 'پورٹل کے مطابق {n} کم ہے۔',
  'The portal shows this tanker came short.': 'پورٹل کے مطابق یہ ٹینکر کم مقدار میں آیا۔',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ہم نے اس ٹینکر کو موصول شدہ لکھ دیا ہے۔ ہم پورٹل کا کمی کا اعداد نہیں پڑھ سکے، اس لیے براہ کرم پورٹل دیکھیں۔',
  Entered: 'درج ہو گیا',
  'Condition entered': 'حالت درج کی گئی',
  'Short {n}': '{n} کم',
  'See the portal': 'پورٹل دیکھیں',
  "We could not read the portal's shortage figure. Check the portal.":
    'ہم پورٹل کا کمی کا اعداد نہیں پڑھ سکے۔ پورٹل دیکھیں۔',
  'total short {total}, claim short {claim}': 'کل کمی {total}، دعوے کی کمی {claim}',
  'Speak to your IndianOil sales officer': 'اپنے IndianOil سیلز آفیسر سے بات کریں',
  "Received: the tanker is marked as received on IndianOil's portal":
    'موصول: IndianOil کے پورٹل پر ٹینکر کو موصول درج کیا گیا ہے',
  'Short: the portal shows litres short': 'کم: پورٹل پر لیٹر کم دکھائی دے رہے ہیں',
  "MDG's team entered this for you.": 'یہ MDG ٹیم نے آپ کے لیے درج کیا ہے۔',
  'Tanker came short by {n}': 'ٹینکر {n} کم آیا',
  'Tanker came short': 'ٹینکر کم آیا',
  'Speak to your IndianOil sales officer.': 'اپنے IndianOil سیلز آفیسر سے بات کریں۔',
  'Tanker receipt: check the shortage on the portal': 'ٹینکر کی وصولی: پورٹل پر کمی دیکھیں',
  'We could not read the shortage figure. We are looking too.':
    'ہم کمی کا عدد نہیں پڑھ سکے۔ ہم بھی دیکھ رہے ہیں۔',
  'Tanker {v}: received, no shortage': 'ٹینکر {v}: موصول ہو گیا، کوئی کمی نہیں',
  'Tanker {v}: {n} short': 'ٹینکر {v}: {n} کم',
  'Tanker {v}: check the portal for shortage': 'ٹینکر {v}: کمی کے لیے پورٹل دیکھیں',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ٹینکر کی رسید (IndianOil پورٹل پر acknowledgement ہو چکا ہے)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG ٹیم نے یہ ڈیلر کی بات کی بنیاد پر درج کیا ہے۔ MDG نے گاڑی کا معائنہ نہیں کیا اور کوئی دعویٰ داخل نہیں کیا۔',
  Open: 'کھلا',
  'All {n} water checks are done.': 'پانی کی تمام {n} جانچ ہو چکی ہیں۔',
  'Water was checked in {done} of {total} windows.':
    '{total} میں سے {done} وقفوں میں پانی کی جانچ ہوئی۔',
  'So far {done} of {total}. The day is not over.':
    'اب تک {total} میں سے {done}۔ دن ابھی ختم نہیں ہوا۔',
  'The list of checks for this day is empty.': 'اس دن کی جانچ کی فہرست خالی ہے۔',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 ونڈو درج ہونے سے پہلے بند ہو گئی۔ ونڈو صرف اپنے وقت میں درج ہو سکتی ہے، اس لیے اب نہیں ہو سکتی۔ آپ کو کچھ کرنے کی ضرورت نہیں۔ ہم دیکھ رہے ہیں کہ ایسا کیوں ہوا۔',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} ونڈو درج ہونے سے پہلے بند ہو گئیں۔ ونڈو صرف اپنے وقت میں درج ہو سکتی ہے، اس لیے اب نہیں ہو سکتی۔ آپ کو کچھ کرنے کی ضرورت نہیں۔ ہم دیکھ رہے ہیں کہ ایسا کیوں ہوا۔',
  'This is not final. It can change until the day ends.':
    'یہ حتمی نہیں ہے۔ دن ختم ہونے تک بدل سکتا ہے۔',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} آپ کے اپنے عملے نے درج کیے، باقی ہماری سروس نے۔',
  'Last checked {when}': 'آخری جانچ {when}',
  'Pump hours {from} to {to}': 'پیٹرول پمپ کے اوقات {from} سے {to}',
  'Pump open round the clock': 'پیٹرول پمپ چوبیس گھنٹے کھلا ہے',
  'Pump hours are not on the portal': 'پیٹرول پمپ کے اوقات پورٹل پر نہیں ہیں',
  'Time windows of the day': 'دن کی ٹائم ونڈوز',
  'so far': 'اب تک',
  'done, {n} missed': 'مکمل، {n} مس ہو گئیں',
  '1 water check was missed': 'پانی کی 1 جانچ مس ہو گئی',
  '{n} water checks were missed': 'پانی کی {n} جانچ مس ہو گئیں',
  'It cannot be recorded now. You do not need to do anything.':
    'یہ اب درج نہیں ہو سکتا۔ آپ کو کچھ کرنے کی ضرورت نہیں۔',
  'Check windows': 'جانچ کے وقفے',
  '1 missed': '1 مس ہو گئی',
  '{n} missed': '{n} مس ہو گئیں',
  'Daily sales (DSR)': 'روزانہ فروخت (DSR)',
  'See sales report': 'فروخت کی رپورٹ دیکھیں',
  'Stock variation': 'اسٹاک ویریشن',
  'See stock variation': 'اسٹاک ویریشن دیکھیں',
  'Tank stock': 'ٹینک اسٹاک',
  'See tank stock': 'ٹینک اسٹاک دیکھیں',
  'Next tanker plan': 'اگلے ٹینکر کا منصوبہ',
  'See next tanker plan': 'اگلے ٹینکر کا منصوبہ دیکھیں',
  'Tanker density': 'ٹینکر کی کثافت',
  'See tanker density': 'ٹینکر کی کثافت دیکھیں',
  'Tanker receipt': 'ٹینکر کی رسید',
  'See tanker receipt': 'ٹینکر کی رسید دیکھیں',
  'Fuel order': 'ایندھن کا آرڈر',
  'See fuel order': 'ایندھن کا آرڈر دیکھیں',
  'See Credit & DOD': 'Credit & DOD دیکھیں',
  'Other ledger entries': 'دیگر کھاتے کی اندراجات',
  'See other ledger entries': 'دیگر کھاتے کی اندراجات دیکھیں',
  'Calibration subsidy': 'کیلیبریشن سبسڈی',
  'See calibration subsidy': 'کیلیبریشن سبسڈی دیکھیں',
  'Water checks': 'پانی کی جانچ',
  'See water checks': 'پانی کی جانچ دیکھیں',
  'Supply status': 'سپلائی کی صورتحال',
  'See supply status': 'سپلائی کی صورتحال دیکھیں',
  'See DU OTP': 'DU OTP دیکھیں',
  'Declaration filed': 'اعلامیہ فائل ہو گیا',
  'See declaration filed': 'فائل کیا گیا اعلامیہ دیکھیں',
  'Mock drill': 'ماک ڈرل',
  'See mock drill': 'ماک ڈرل دیکھیں',
  'Electrical audit': 'بجلی کا آڈٹ',
  'See electrical audit': 'بجلی کا آڈٹ دیکھیں',
  'Papers running out': 'ختم ہوتے کاغذات',
  'See papers running out': 'ختم ہوتے کاغذات دیکھیں',
  'News from MDG': 'MDG کی خبریں',
  'Open news from MDG': 'MDG کی خبریں کھولیں',
  'Sales & stock': 'فروخت اور اسٹاک',
  Tanker: 'ٹینکر',
  Money: 'پیسے',
  'Water & supply': 'پانی اور سپلائی',
  'Papers & filings': 'کاغذات اور فائلنگ',
  All: 'سب',
  Problem: 'مسئلہ',
  'We are on it': 'ہم دیکھ رہے ہیں',
  'All fine': 'سب ٹھیک ہے',
  Info: 'معلومات',
  'We have sent your bill again. Please check {places}.':
    'ہم نے آپ کا بل دوبارہ بھیج دیا ہے۔ براہ کرم {places} کی جانچ کریں۔',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'آپ کے Dealer Kavach کے بل کی آخری تاریخ {en} تھی۔{en2}',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'نیچے دیے گئے باکس میں نیا {en} پاس ورڈ لکھیں — یہ چیٹ میں کبھی نہیں دکھایا جاتا۔',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} اپنا {en2} لاگ ان بھی بھر دیں (IndianOil کا Business Login) — ہمیں ایک کام کے لیے اس کی ضرورت ہے۔',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'ہمیں آپ کے پیٹرول پمپ پر ایک کام کے لیے آپ کا {en} لاگ ان (IndianOil کا Business Login) چاہیے۔ نیچے دیے گئے باکس میں اسے بھر دیں — یہ چیٹ میں کبھی نہیں دکھایا جاتا۔ پاس ورڈ یاد نہیں؟ "پاس ورڈ بھول گئے؟" دبائیں — رجسٹرڈ موبائل پر OTP آئے گا۔',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'آپ کا پرانا {en} پاس ورڈ اب کام نہیں کرتا — ہو سکتا ہے وہ بدل دیا گیا ہو۔ نیچے دیے گئے باکس میں نیا پاس ورڈ لکھیں۔',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'آپ کی سروسز چلانے کے لیے ہمیں آپ کا {en} لاگ ان چاہیے۔ نیچے دیے گئے باکس میں اسے بھر دیں — یہ چیٹ میں کبھی نہیں دکھایا جاتا۔',
  'Please add your {slash} login': 'براہ کرم اپنا {slash} لاگ ان شامل کریں',
  'We need your {slash} login': 'ہمیں آپ کا {slash} لاگ ان چاہیے',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'ہمیں آپ کا {name} لاگ ان مل گیا، شکریہ۔ جس کام کے لیے ہم نے کہا تھا، اس کے لیے ہم اسے استعمال کریں گے۔',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'ہمیں آپ کا {name} لاگ ان مل گیا، شکریہ۔ ہم اسے آپ کی سروسز کا کام کرنے کے لیے استعمال کریں گے۔',
  'We got your {name} login': 'ہمیں آپ کا {name} لاگ ان مل گیا',
  'We entered your {name} login for you.': 'ہم نے آپ کے لیے آپ کا {name} لاگ ان بھر دیا ہے۔',
  'We entered your {name} login': 'ہم نے آپ کا {name} لاگ ان بھر دیا',
  'We tried your {name} login and it works.':
    'ہم نے آپ کا {name} لاگ ان آزما کر دیکھا اور وہ کام کر رہا ہے۔',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'آپ کا {name} لاگ ان نہیں چلا۔ براہ کرم آئی ڈی اور پاس ورڈ جانچ کر دوبارہ لکھیں۔',
  'Your {name} login works': 'آپ کا {name} لاگ ان کام کر رہا ہے',
  'Your {name} login did not work': 'آپ کا {name} لاگ ان نہیں چلا',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil نے آپ کے رجسٹرڈ موبائل یا ای میل پر نیا {name} پاس ورڈ بھیجا ہے۔ جب وہ آ جائے تو اسے لاگ ان باکس میں لکھیں۔',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'ہم نے IndianOil سے نیا {name} پاس ورڈ مانگا ہے۔ اگر وہ آپ کے رجسٹرڈ موبائل یا ای میل پر پہنچ جائے تو اسے لاگ ان باکس میں لکھیں۔',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil نے اس {name} یوزر آئی ڈی کو نہیں پہچانا۔ لاگ ان باکس میں آئی ڈی (آپ کا وینڈر SAP کوڈ) جانچیں اور دوبارہ کوشش کریں۔',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'ہم ابھی آپ کا {name} پاس ورڈ ری سیٹ نہیں کر سکے۔ براہ کرم کچھ دیر بعد لاگ ان باکس سے دوبارہ کوشش کریں۔',
  'A new {name} password was sent': 'نیا {name} پاس ورڈ بھیج دیا گیا',
  'We asked IndianOil for a new {name} password': 'ہم نے IndianOil سے نیا {name} پاس ورڈ مانگا',
  '{name} password was not reset': '{name} پاس ورڈ ری سیٹ نہیں ہوا',
  'Stopped: {byName} saved the new password in the box instead.':
    'روک دیا گیا: {byName} نے اس کے بجائے باکس میں نیا پاس ورڈ محفوظ کر دیا۔',
  'DTO trade licence': 'DTO ٹریڈ لائسنس',
  'Electrical audit compliance': 'الیکٹریکل آڈٹ کی تعمیل',
  'Density register page': 'کثافت رجسٹر کا صفحہ',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'اس دن کے کثافت رجسٹر کے صفحے کی ایک سیدھی تصویر، جس میں تاریخ اور ہر لائن صاف پڑھی جا سکے۔',
  'Send this register page?': 'یہ رجسٹر کا صفحہ بھیجیں؟',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'Fire NOC کا ہر صفحہ، اس تاریخ کے ساتھ جس تک وہ درست ہے، صاف پڑھی جا سکے۔',
  'Send your fire NOC?': 'اپنا Fire NOC بھیجیں؟',
  'A document MDG asked for': 'ایک کاغذ جو MDG نے مانگا',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG نے جس کاغذ کا نام لیا اس کی پوری تصویر لیں، سیدھی اور اچھی روشنی میں۔',
  'Send this document?': 'یہ کاغذ بھیجیں؟',
  'Explosive (PESO) licence': 'دھماکہ خیز مادے (PESO) کا لائسنس',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO لائسنس کا ہر صفحہ، اس تاریخ کے ساتھ جس تک وہ چلتا ہے، صاف پڑھی جا سکے۔',
  'Send your explosive licence?': 'اپنا دھماکہ خیز مادے کا لائسنس بھیجیں؟',
  'The whole trade licence, with the date it runs to clearly readable.':
    'پورا ٹریڈ لائسنس، اس تاریخ کے ساتھ جس تک وہ چلتا ہے، صاف پڑھی جا سکے۔',
  'Send your trade licence?': 'اپنا ٹریڈ لائسنس بھیجیں؟',
  'Weights & Measures licence': 'باٹ اور پیمائش کا لائسنس',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'پورا W&M لائسنس، اس تاریخ کے ساتھ جس تک وہ درست ہے، صاف پڑھی جا سکے۔',
  'Send your Weights & Measures licence?': 'اپنا باٹ اور پیمائش کا لائسنس بھیجیں؟',
  'Signed calibration claim letter': 'دستخط شدہ کیلیبریشن کلیم کا خط',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG کا بھیجا ہوا خط، پرنٹ کیا ہوا، مالک کے دستخط اور مہر کے ساتھ — پورا صفحہ، صاف پڑھا جا سکے۔',
  'Send the signed letter?': 'دستخط شدہ خط بھیجیں؟',
  'Happy Independence Day': 'یومِ آزادی مبارک',
  'Happy Republic Day': 'یومِ جمہوریہ مبارک',
  'Happy Diwali': 'دیوالی مبارک',
  'Happy Holi': 'ہولی مبارک',
  'Happy New Year': 'نیا سال مبارک',
  "Update today's DSR (before 10 am)": 'آج کا DSR اپڈیٹ کریں (صبح 10 بجے سے پہلے)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'گزشتہ کل کے اعداد DSR کی کتاب میں صبح 10 بجے سے پہلے اتار لیں۔ پورے صفحے کی تصویر بھیجیں۔',
  'Update density book (before 10 am)': 'کثافت کی کتاب اپڈیٹ کریں (صبح 10 بجے سے پہلے)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'ہم یہ آپ کے ہر صبح بھیجے ہوئے کثافت رجسٹر کے صفحے سے پڑھتے ہیں۔ مزید کچھ بھیجنا نہیں ہے۔',
  'Update stock board (by 10 am)': 'اسٹاک بورڈ اپڈیٹ کریں (صبح 10 بجے تک)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'صبح کا اسٹاک بورڈ پر لکھیں۔ تصویر میں پورا بورڈ اور آج کی تاریخ نظر آنی چاہیے۔',
  'Fill toilet inspection sheet': 'ٹوائلٹ معائنہ شیٹ بھریں',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'شیٹ پرنٹ کریں، ہر وقت کا خانہ بھریں، دستخط کریں۔ ایسی تصویر بھیجیں جس میں تمام قطاریں اور دستخط نظر آئیں۔',
  'Fill bathroom display sheet outside': 'باہر باتھ روم ڈسپلے شیٹ بھریں',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'شیٹ پرنٹ کریں، باتھ روم کے دروازے پر لگائیں اور بھریں۔ ایسی تصویر بھیجیں جس میں دروازہ نظر آئے۔',
  'Display PESO licence number': 'PESO لائسنس نمبر دکھائیں',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO لائسنس نمبر ایسی جگہ لگا ہونا چاہیے جہاں گاہک دیکھ سکیں۔ تصویر میں نمبر صاف نظر آنا چاہیے۔',
  'Display emergency number outside': 'باہر ایمرجنسی نمبر دکھائیں',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'ایمرجنسی نمبروں کا پوسٹر پرنٹ کریں اور باہر لگائیں۔ دیوار پر لگے ہوئے کی تصویر بھیجیں۔',
  'Keep first-aid box stocked': 'فرسٹ ایڈ باکس بھرا رکھیں',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'باکس کھولیں اور اندر کی ہر چیز کی تصویر لیں۔ دوائیں میعاد کے اندر ہونی چاہئیں۔',
  'Keep complaint book ready': 'شکایت کی کتاب تیار رکھیں',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'شکایت کی کتاب کاؤنٹر پر ہونی چاہیے۔ تصویر میں کتاب پہلے صفحے پر کھلی ہو اور پیٹرول پمپ کا نام نظر آئے۔',
  'Keep stock variation within limit': 'اسٹاک ویریشن حد کے اندر رکھیں',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'ہم یہ آج کی DSR سے پڑھتے ہیں۔ ہر پروڈکٹ کا فرق منظور شدہ حد کے اندر ہونا چاہیے۔',
  'Keep DTO trade licence valid': 'DTO ٹریڈ لائسنس درست رکھیں',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'ہم ختم ہونے کی تاریخ آپ کے پمپ کے کاغذات سے پڑھتے ہیں۔ اسے نیا کرائے رکھیں اور تاریخ بھری رکھیں۔',
  'Keep weights & measures certificate valid': 'باٹ اور پیمائش کا سرٹیفکیٹ درست رکھیں',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'ہم درست رہنے کی آخری تاریخ آپ کے پمپ کے کاغذات سے پڑھتے ہیں۔ اسے نیا کرائے رکھیں اور تاریخ بھری رکھیں۔',
  'Upload TDS certificate to IOCL portal': 'IOCL پورٹل پر TDS سرٹیفکیٹ اپلوڈ کریں',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'IOCL پورٹل پر TDS سرٹیفکیٹ اپلوڈ کریں۔ پورٹل کا وہ صفحہ بھیجیں جو دکھائے کہ وہ اپلوڈ ہو گیا۔',
  'File subsidy & claim in SDMS': 'SDMS میں سبسڈی اور کلیم فائل کریں',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'جب آپ SDMS میں سبسڈی یا کلیم فائل کریں تو وہ صفحہ بھیجیں جو دکھائے کہ وہ فائل ہو گیا۔',
  'Service the air compressor': 'ایئر کمپریسر کی سروس کرائیں',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'سروس کی پرچی کی تصویر یا سروس اسٹیکر لگے کمپریسر کی تصویر بھیجیں۔ تاریخ پڑھی جانی چاہیے۔',
  'Clean the underground tank chamber': 'زیر زمین ٹینک چیمبر کی صفائی کریں',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ٹینک چیمبر کا ڈھکن کھولیں اور اندر کی تصویر لیں۔ وہ صاف اور خشک ہونا چاہیے۔',
  'Clean the water cooler area': 'واٹر کولر کی جگہ صاف کریں',
  'Photograph the water cooler and the floor around it after cleaning.':
    'صفائی کے بعد واٹر کولر اور اس کے آس پاس کے فرش کی تصویر لیں۔',
  'Clean the solar panels': 'سولر پینل صاف کریں',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'صفائی کے بعد سولر پینل کی تصویر لیں۔ ان پر دھول یا پرندوں کی بیٹ نہ ہو۔',
  'Display Servo neatly on island': 'آئی لینڈ پر Servo کو ترتیب سے سجائیں',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'آئی لینڈ پر Servo کے تیل ترتیب سے لگائیں۔ تصویر میں پورا ڈسپلے نظر آئے۔',
  'Register equipment complaint': 'آلات کی شکایت درج کریں',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'جب کسی مشین، ڈسپنسر یا پائپ لائن میں مسئلہ ہو تو آپ نے جو شکایت درج کی اس کی تصویر بھیجیں۔',
  'Store product samples correctly': 'پروڈکٹ کے نمونے صحیح طرح رکھیں',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'پروڈکٹ کا نمونہ لینے کے بعد نمونے کے باکس کی تصویر بھیجیں جو اپنی جگہ پر رکھا ہو۔',
  'Do tanker decantation & paperwork': 'ٹینکر ڈیکینٹیشن اور کاغذی کارروائی کریں',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ہر ٹینکر خالی ہونے کے بعد ڈیکینٹیشن کے کاغذات کی دستخط شدہ تصویر بھیجیں۔',
  'Fill mock drill on web portal': 'ویب پورٹل پر ماک ڈرل بھریں',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'ہم یہ اس ماک ڈرل سے پڑھتے ہیں جو MDG ٹیم نے آپ کے لیے فائل کی۔ بھیجنے کے لیے کچھ نہیں ہے۔',
  'Complete safety declaration in SDMS': 'SDMS میں سیفٹی ڈیکلریشن مکمل کریں',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'ہم یہ اس سیفٹی ڈیکلریشن سے پڑھتے ہیں جو MDG روز فائل کرتی ہے۔ کچھ بھیجنا نہیں ہے۔',
  'Declare minimum wages in SDMS': 'SDMS میں کم از کم اجرت کا اعلان کریں',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS میں کم از کم اجرت کا ڈیکلریشن بھریں۔ جمع ہونے کا ثبوت دکھانے والا صفحہ بھیجیں۔',
  'Declare cleanliness in SDMS': 'SDMS میں صفائی کا اعلان کریں',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS میں صفائی کا ڈیکلریشن بھریں۔ جمع ہونے کا ثبوت دکھانے والا صفحہ بھیجیں۔',
  'Fill staff evaluation in SDMS': 'SDMS میں عملے کی جانچ بھریں',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS میں عملے کی تشخیص بھریں۔ وہ صفحہ بھیجیں جس سے ظاہر ہو کہ یہ جمع ہو گئی ہے۔',
  'Keep RO matching PESO map': 'RO کو PESO سے منظور شدہ نقشے کے مطابق رکھیں',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO سے منظور شدہ نقشہ پیٹرول پمپ پر رکھیں۔ نقشے کی تصویر بھیجیں؛ وہ لے آؤٹ سے ملتا ہونا چاہیے۔',
  'Renew NH/SH road NOC': 'NH/SH روڈ NOC کی تجدید کروائیں',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'موجودہ روڈ NOC کی تصویر یا PDF بھیجیں۔ میعاد کی تاریخ پڑھی جانے کے قابل ہونی چاہیے۔',
  'Keep hydrometer/thermometer calibrated': 'ہائیڈرو میٹر/تھرمامیٹر کی کیلیبریشن کروا کر رکھیں',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'ہائیڈرو میٹر اور تھرمامیٹر کے کیلیبریشن سرٹیفکیٹ کی تصویر یا PDF بھیجیں۔',
  'Keep insurance renewed': 'انشورنس کی تجدید کروا کر رکھیں',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'موجودہ انشورنس کے کاغذ کی تصویر یا PDF بھیجیں۔ ختم ہونے کی تاریخ پڑھی جانے کے قابل ہونی چاہیے۔',
  'Keep MDG copy at the RO': 'MDG کی کاپی RO پر رکھیں',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG کی کاپی پیٹرول پمپ پر رکھیں۔ تصویر میں کاپی کاؤنٹر یا فائل پر نظر آئے۔',
  'Number the earthing pits': 'ارتھنگ پٹ پر نمبر لگائیں',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ہر ارتھنگ پٹ پر پینٹ سے نمبر لکھا ہو۔ ہر پٹ کی اس کے نمبر کے ساتھ تصویر بھیجیں۔',
  'Give all staff ID cards': 'تمام عملے کو آئی ڈی کارڈ دیں',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'عملے کا ہر فرد آئی ڈی کارڈ پہنے۔ گروپ تصویر بھیجیں جس میں کارڈ نظر آئیں۔',
  'Keep staff photos on file': 'عملے کی تصاویر فائل میں رکھیں',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'عملے کے ہر فرد کی حالیہ تصویر فائل میں رکھیں۔ فائل کے صفحے کی تصویر بھیجیں۔',
  'File DAR in SDMS': 'SDMS میں DAR جمع کریں',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS میں سالانہ DAR جمع کریں۔ وہ صفحہ بھیجیں جس سے ظاہر ہو کہ یہ جمع ہو گئی ہے۔',
  'Display trade licence copy': 'ٹریڈ لائسنس کی کاپی لگائیں',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ٹریڈ لائسنس کی کاپی لگائیں۔ تصویر میں کاپی دیوار پر پڑھنے کے قابل نظر آئے۔',
  'Display GST certificate copy': 'GST سرٹیفکیٹ کی کاپی لگائیں',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST سرٹیفکیٹ کی ایک کاپی لگائیں۔ تصویر میں دیوار پر لگی کاپی صاف پڑھی جا سکے۔',
  'Display weights & measures copy': 'باٹ اور پیمانے کی کاپی لگائیں',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'باٹ اور پیمانے کے سرٹیفکیٹ کی کاپی لگائیں۔ تصویر میں وہ دیوار پر پڑھنے کے قابل نظر آئے۔',
  'Make work permit in SDMS': 'SDMS میں ورک پرمٹ بنائیں',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'کسی بھی مرمت یا کھدائی کے کام سے پہلے SDMS میں ورک پرمٹ بنائیں اور پرمٹ کا صفحہ بھیجیں۔',
  'Keep quality & quantity kit ready': 'کوالٹی اور کوانٹٹی کٹ تیار رکھیں',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 لیٹر کا پیمانہ، فلٹر پیپر اور کثافت کٹ سامنے رکھیں۔ سب کی ایک تصویر بھیجیں۔',
  'Display safety signage': 'حفاظتی نشانات لگائیں',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'حفاظتی پوسٹر (سگریٹ نوشی منع، انجن بند کریں، موبائل منع) لگے ہوں۔ تصویر میں وہ فور کورٹ پر نظر آئیں۔',
  'Keep crocodile clips & bucket ready': 'مگرمچھ کلپ اور بالٹی تیار رکھیں',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'مگرمچھ کلپ والے تار اور ایلومینیم کی بالٹی تیار رکھیں۔ دونوں کی ایک تصویر بھیجیں۔',
  'Keep tanker crocodile clips ready': 'ٹینکر کے مگرمچھ کلپ تیار رکھیں',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ٹینکر کی ارتھنگ کلپ کے تار ان لوڈنگ کی جگہ پر لگے ہوئے ہیں۔ تصویر میں وہ نظر آئیں۔',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'پیٹرول پمپ پر آٹومیشن لنک دوبارہ چالو کروائیں، یہ آپ کا وینڈر ٹھیک کرتا ہے۔',
  'Approve the pending OTP on the portal.': 'پورٹل پر بقایا OTP کو منظور کریں۔',
  'Take this up with your Sales Officer — the block is set on their side.':
    'یہ بات اپنے سیلز آفیسر سے اٹھائیں، رکاوٹ ان کی طرف سے لگائی گئی ہے۔',
  'Check that every dispensing unit and tank is reporting again.':
    'جانچ لیں کہ ہر ڈسپنسنگ یونٹ اور ٹینک دوبارہ رپورٹ کر رہا ہے۔',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'سہ ماہی ماک ڈرل کریں اور پورٹل پر ڈیکلریشن فائل کریں۔',
  'Close the electrical audit points and upload the proof.':
    'بجلی کے آڈٹ کے نکات بند کریں اور ثبوت اپ لوڈ کریں۔',
  'Put the outlet back on automation.': 'پیٹرول پمپ کو دوبارہ آٹومیشن پر لائیں۔',
  'Counts only if completed before 10 AM.': 'صرف تب شمار ہوگا جب صبح 10 بجے سے پہلے مکمل ہو۔',
  'per vehicle': 'فی گاڑی',
  'per ₹1000': 'ہر ₹1000 پر',
  'per guest': 'فی مہمان',
  'per customer': 'فی گاہک',
  'per transaction': 'فی ٹرانزیکشن',
  'per item': 'فی چیز',
  'per tank': 'فی ٹینک',
  'per photo': 'فی تصویر',
  'Clean the sales building and driveway': 'سیلز بلڈنگ اور ڈرائیو وے صاف کریں',
  'Clean sales building & driveway': 'سیلز بلڈنگ اور ڈرائیو وے صاف کریں',
  'Clean the DU island': 'DU آئی لینڈ صاف کریں',
  'Clean DU island': 'DU آئی لینڈ صاف کریں',
  'Maintain the air machine': 'ہوا والی مشین کی دیکھ بھال کریں',
  'Maintain air machine': 'ہوا مشین کی دیکھ بھال',
  'Give air service to a customer': 'گاہک کو ہوا بھر کر دیں',
  'Give air to a vehicle': 'گاڑی میں ہوا بھریں',
  'Clean the men’s and women’s toilets': 'مردوں اور عورتوں کے ٹوائلٹ صاف کریں',
  'Clean the toilets': 'ٹوائلٹ صاف کریں',
  'Clean underground tank chamber': 'زیر زمین ٹینک چیمبر صاف کریں',
  'Clean the water cooler outside and its surroundings':
    'باہر کا واٹر کولر اور اس کے آس پاس کی جگہ صاف کریں',
  'Clean water cooler (outside)': 'واٹر کولر صاف کریں (باہر سے)',
  'Clean the water cooler from inside': 'واٹر کولر اندر سے صاف کریں',
  'Clean water cooler (inside)': 'واٹر کولر صاف کریں (اندر سے)',
  'Clean solar panels': 'سولر پینل صاف کریں',
  'Stay in proper uniform on the premises during duty hours':
    'ڈیوٹی کے اوقات میں احاطے میں صحیح یونیفارم میں رہیں',
  'Proper uniform on duty': 'ڈیوٹی پر صحیح یونیفارم',
  'Clean uniform, shoes, I-card and cap.': 'صاف یونیفارم، جوتے، آئی ڈی کارڈ اور ٹوپی۔',
  'Clean the CCTV cameras': 'CCTV کیمرے صاف کریں',
  'Clean CCTV cameras': 'CCTV کیمرے صاف کریں',
  'Clean the electric panel': 'بجلی کا پینل صاف کریں',
  'Clean electric panel': 'بجلی کا پینل صاف کریں',
  'Clean and maintain all automation-related equipment':
    'آٹومیشن سے متعلق تمام سامان صاف کریں اور اس کی دیکھ بھال کریں',
  'Clean & maintain automation equipment': 'آٹومیشن کا سامان صاف کریں اور سنبھالیں',
  'Clean the inverter': 'انورٹر صاف کریں',
  'Clean inverter': 'انورٹر صاف کریں',
  'Clean and maintain the DU': 'DU کو صاف کریں اور اس کی دیکھ بھال کریں',
  'Clean & maintain DU': 'DU کی صفائی اور دیکھ بھال',
  'Maintain the green area — watering, weeding, trimming plants':
    'ہری جگہ کی دیکھ بھال، پانی دینا، گھاس نکالنا، پودے کاٹنا چھانٹنا',
  'Maintain green area': 'ہری جگہ کی دیکھ بھال',
  'Fix a technical problem in a tap, motor or flush': 'نل، موٹر یا فلش کی تکنیکی خرابی ٹھیک کرنا',
  'Fix tap / motor / flush issue': 'نل / موٹر / فلش کا مسئلہ ٹھیک کرنا',
  'Any other cleaning-related work beyond the above': 'اوپر کے علاوہ صفائی سے جڑا کوئی اور کام',
  'Other cleaning work': 'صفائی کا دوسرا کام',
  'Check the seals of all DUs': 'تمام DU کی سیل جانچنا',
  'Check all DU seals': 'تمام DU کی سیل کی جانچ',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU کے مسئلے اور دیکھ بھال، بارش سے بچاؤ، نوزل یا ہوز بدلنا، تیل کا رساؤ ٹھیک کرنا، فلٹر صاف کرنا وغیرہ',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU کی دیکھ بھال (نوزل / ہوز / رساؤ / فلٹر)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'نوزل سے ₹1000 کا HSD اور XTRA GREEN بیچیں',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN کی فروخت کرنا',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'نوزل سے ₹1000 کا MS اور XP-95 بیچیں',
  'Sell MS / XP-95': 'MS / XP-95 کی فروخت کرنا',
  'Clean the generator inside and out and add diesel':
    'جنریٹر کو اندر اور باہر سے صاف کرنا اور ڈیزل ڈالنا',
  'Clean generator & add diesel': 'جنریٹر کی صفائی اور ڈیزل ڈالنا',
  'With an entry in the generator log book.': 'جنریٹر لاگ بک میں اندراج کے ساتھ۔',
  'Turn electric switches off and on daily': 'بجلی کے سوئچ روزانہ بند اور چالو کرنا',
  'Daily electric switch on/off': 'روزانہ بجلی کے سوئچ آن / آف',
  'Promptly, morning and evening.': 'وقت پر، صبح اور شام۔',
  'Check and fill the battery water': 'بیٹری کا پانی جانچنا اور بھرنا',
  'Check & fill battery water': 'بیٹری کا پانی جانچیں اور بھریں',
  'Do proper marshaling': 'ٹھیک سے مارشلنگ کرنا',
  'Proper marshaling': 'ٹھیک مارشلنگ',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'گاہکوں کی گاڑیاں صحیح نوزل پر بھیجیں تاکہ انہیں انتظار نہ کرنا پڑے۔',
  'Place Servo mobil on the island': 'آئی لینڈ پر Servo mobil رکھنا',
  'Display Servo mobil on island': 'آئی لینڈ پر Servo mobil سجانا',
  'Remove Servo mobil from the island': 'آئی لینڈ سے Servo mobil ہٹانا',
  'Store Servo mobil at night': 'رات کو Servo mobil سنبھال کر رکھنا',
  'Welcome a guest properly': 'مہمان کا ٹھیک سے استقبال کرنا',
  'Welcome a guest': 'مہمان کا استقبال',
  'Inform the dealer and MDG Services in an emergency':
    'ہنگامی حالت میں ڈیلر اور MDG Services کو بتانا',
  'Report an emergency': 'ہنگامی حالت کی اطلاع دیں',
  'Draw oil directly from the tanker lorry into the drum': 'ٹینکر لاری سے تیل سیدھا ڈرم میں نکالنا',
  'Tanker → drum oil transfer': 'ٹینکر سے ڈرم میں تیل منتقل کرنا',
  'Accompany the freight oil with the tanker': 'فریٹ آئل کے ٹینکر کے ساتھ جانا',
  'Accompany freight oil tanker': 'فریٹ آئل ٹینکر کے ساتھ جانا',
  'Add a customer to Extra Rewards': 'گاہک کو Extra Rewards میں شامل کرنا',
  'Add customer to Extra Rewards': 'گاہک کو Extra Rewards میں شامل کریں',
  'Do a transaction on Extra Power': 'Extra Power پر ٹرانزیکشن کرنا',
  'Do a transaction on the swiping machine': 'سوائپ مشین پر ٹرانزیکشن کرنا',
  'Swiping-machine transaction': 'سوائپ مشین ٹرانزیکشن',
  'Sell Servo mobil (1 item)': 'Servo mobil کی فروخت (1 آئٹم)',
  'Per item — litres do not matter.': 'ہر چیز کے حساب سے، لیٹر سے فرق نہیں پڑتا۔',
  'Any other DU-related work beyond the above': 'اوپر کے علاوہ DU سے جڑا کوئی اور کام',
  'Other DU work': 'DU کا دوسرا کام',
  'Fill the DSR book': 'DSR بک بھرنا',
  'Fill DSR book': 'DSR بک بھریں',
  'Fill the density book': 'کثافت کی بک بھرنا',
  'Fill density book': 'کثافت بک بھریں',
  'Fill the toilet inspection sheet': 'ٹوائلٹ معائنہ شیٹ بھرنا',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'حساب کی کتاب لکھیں (کریڈٹ اور ڈیبٹ، لبریکنٹ، ڈیجیٹل ادائیگی وغیرہ)',
  'Write account book': 'حساب کی بک لکھنا',
  'Keep the stock board updated': 'اسٹاک بورڈ اپ ٹو ڈیٹ رکھنا',
  'Update stock board': 'اسٹاک بورڈ اپ ڈیٹ کریں',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services کی ضرورت کے مطابق WhatsApp پر تصویریں بھیجنا',
  'Send WhatsApp photo to MDG': 'MDG کو WhatsApp پر تصویر بھیجیں',
  'Deposit cash in the bank': 'بینک میں کیش جمع کریں',
  'Deposit cash in bank': 'بینک میں کیش جمع کریں',
  'For the whole day.': 'پورے دن کے لیے۔',
  'Fill the sampling box (complete task)': 'سیمپلنگ باکس بھرنا (مکمل کام)',
  'Fill sampling box': 'سیمپلنگ باکس بھریں',
  'Empty and refill the tanker lorry in Automation':
    'Automation میں ٹینکر لاری خالی کرنا اور دوبارہ بھرنا',
  'Automation: empty & refill tanker': 'Automation: ٹینکر خالی کریں اور بھریں',
  'Do testing in Automation': 'Automation میں ٹیسٹنگ کرنا',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation میں قیمت نہ بدلنے پر مدد (ڈیلر کی منظوری کے بعد)',
  'Help with Automation price change': 'Automation میں قیمت بدلنے میں مدد',
  'Help with any problem in Automation (after dealer approval)':
    'Automation کے کسی بھی مسئلے میں مدد کرنا (ڈیلر کی منظوری کے بعد)',
  'Help with an Automation issue': 'Automation کے مسئلے میں مدد',
  'Take a manual dip of the underground tank along with the water dip':
    'پانی کی ڈپ کے ساتھ زیر زمین ٹینک کی مینول ڈپ لینا',
  'Manual dip + water dip of tank': 'ٹینک کی مینول ڈپ اور پانی کی ڈپ',
  '2 points for each tank.': 'ہر ٹینک کے لیے 2 پوائنٹ۔',
  'Report an emergency (major)': 'ہنگامی حالت کی اطلاع دیں (بڑی)',
  'Do all the paperwork for the tanker lorry': 'ٹینکر لاری کے تمام کاغذات کا کام کرنا',
  'Tanker paperwork': 'ٹینکر کے کاغذات',
  'Take the density of the tanker lorry': 'ٹینکر لاری کی کثافت لینا',
  'Take tanker density': 'ٹینکر کی کثافت لیں',
  'Any other office-related work beyond the above': 'اوپر کے علاوہ دفتر سے جڑا کوئی اور کام',
  'Other office work': 'دفتر کا دوسرا کام',
  'Do the customer-attendant accounting (24-hour point)':
    'کسٹمر اٹینڈنٹ کا حساب کریں (24 گھنٹے کا پوائنٹ)',
  'Customer-attendant accounting': 'کسٹمر اٹینڈنٹ کا حساب',
  'Shake out the tanker lorry when empty': 'خالی ہونے پر ٹینکر لاری کو جھاڑ کر خالی کریں',
  'Shake out empty tanker': 'خالی ٹینکر جھاڑیں',
  'Take the tanker lorry dip (checking water dip too)':
    'ٹینکر لاری کی ڈپ لیں (پانی کی ڈپ بھی جانچیں)',
  'Take tanker dip (water + product)': 'ٹینکر ڈپ لیں (پانی اور پروڈکٹ)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'مینیجر سے پانی اور پروڈکٹ کی ڈپ درج کروائیں اور دفتر کا ریکارڈ یقینی بنائیں۔',
  'Do the safety check of the tanker lorry': 'ٹینکر لاری کی حفاظتی جانچ کریں',
  'Tanker safety check': 'ٹینکر کی حفاظتی جانچ',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ٹینکر لاری خالی کرتے وقت کروکوڈائل کلپ لگائیں اور رکھ دیں',
  'Crocodile clip on/off (tanker)': 'کروکوڈائل کلپ لگانا/ہٹانا (ٹینکر)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ٹینکر لاری خالی کرتے وقت فینسنگ چین لگائیں اور رکھ دیں',
  'Fencing chain on/off (tanker)': 'فینسنگ چین لگانا/ہٹانا (ٹینکر)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ٹینکر لاری کا ای-لاک کھولنے میں مسئلہ ہو تو مدد کریں',
  'Help open tanker e-lock': 'ٹینکر ای-لاک کھولنے میں مدد',
  'Do any paint-related work inside the petrol pump':
    'پیٹرول پمپ کے اندر پینٹ سے متعلق کوئی بھی کام کریں',
  'Paint work in the pump': 'پمپ میں پینٹ کا کام',
  'Park vehicles properly inside the petrol pump': 'پیٹرول پمپ کے اندر گاڑیاں ٹھیک سے پارک کروائیں',
  'Park vehicles properly': 'گاڑیاں ٹھیک سے پارک کروائیں',
  'Do electric work': 'بجلی کا کام کریں',
  'Electric work': 'بجلی کا کام',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'تمام کریڈٹ گاہکوں کو ان کے کریڈٹ کی صورتحال بتائیں (SMS، WhatsApp یا فون سے)',
  'Inform credit customer of balance': 'کریڈٹ گاہک کو اس کا بیلنس بتائیں',
  'Add a new customer': 'نیا کسٹمر شامل کریں',
  'Make the morning breakfast': 'صبح کا ناشتہ بنائیں',
  'Make morning breakfast': 'صبح کا ناشتہ بنائیں',
  'Help make the roti for breakfast': 'ناشتے کی روٹی بنانے میں مدد کریں',
  'Help make breakfast roti': 'ناشتے کی روٹی بنانے میں مدد',
  'Make the afternoon meal (lunch)': 'دوپہر کا کھانا بنائیں',
  'Make lunch': 'دوپہر کا کھانا بنائیں',
  'Make the night meal (dinner)': 'رات کا کھانا بنائیں',
  'Make dinner': 'رات کا کھانا بنائیں',
  'Help make the roti at night': 'رات کو روٹی بنانے میں مدد کریں',
  'Help make dinner roti': 'رات کی روٹی بنانے میں مدد',
  'Wash the kitchen utensils': 'باورچی خانے کے برتن دھوئیں',
  'Wash kitchen utensils': 'باورچی خانے کے برتن دھوئیں',
  'Wash the guest utensils': 'مہمانوں کے برتن دھوئیں',
  'Wash guest utensils': 'مہمانوں کے برتن دھوئیں',
  'Bring the kitchen supplies from the market': 'بازار سے باورچی خانے کا سامان لائیں',
  'Bring kitchen supplies': 'باورچی خانے کا سامان لائیں',
  'Drive the vehicle to the refinery, bring the load and return':
    'گاڑی چلا کر ریفائنری جائیں، لوڈ لائیں اور واپس آئیں',
  'Drive to refinery for load': 'لوڈ کے لیے ریفائنری تک گاڑی چلائیں',
  'Accompany the tanker to the refinery for the load and return':
    'لوڈ کے لیے ٹینکر کے ساتھ ریفائنری جائیں اور واپس آئیں',
  'Accompany tanker for refinery load': 'ریفائنری لوڈ کے لیے ٹینکر کے ساتھ جائیں',
  'Help when the vehicle breaks down': 'گاڑی خراب ہو جائے تو مدد کریں',
  'Help with a vehicle breakdown': 'گاڑی کی خرابی میں مدد',
  'Do some work on the vehicle to keep it from breaking down':
    'گاڑی خراب ہونے سے بچانے کے لیے اس پر کچھ کام کریں',
  'Preventive work on the vehicle': 'گاڑی پر احتیاطی کام',
  'Sell oil at the petrol pump from the mobile dispenser':
    'موبائل ڈسپنسر سے پیٹرول پمپ پر تیل بیچیں',
  'Sell oil from mobile dispenser': 'موبائل ڈسپنسر سے تیل بیچیں',
  'Help when the mobile dispenser has any kind of fault':
    'موبائل ڈسپنسر میں کسی بھی قسم کی خرابی ہو تو مدد کریں',
  'Help with a mobile dispenser fault': 'موبائل ڈسپنسر کی خرابی میں مدد',
  'Load oil into the mobile dispenser': 'موبائل ڈسپنسر میں تیل بھریں',
  'Load oil into mobile dispenser': 'موبائل ڈسپنسر میں تیل بھریں',
  'Update the mobile dispenser accounts': 'موبائل ڈسپنسر کا حساب اپ ڈیٹ کریں',
  'Update mobile dispenser accounts': 'موبائل ڈسپنسر کا حساب اپ ڈیٹ کریں',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'موبائل ڈسپنسر کی ٹوٹلائزر ریڈنگ WhatsApp پر شیئر کریں',
  'Share totalizer reading on WhatsApp': 'ٹوٹلائزر ریڈنگ WhatsApp پر شیئر کریں',
  "Clean the mobile dispenser's filter": 'موبائل ڈسپنسر کا فلٹر صاف کریں',
  'Clean mobile dispenser filter': 'موبائل ڈسپنسر کا فلٹر صاف کریں',
  'Go to another place and deliver oil from the mobile dispenser':
    'کسی دوسری جگہ جا کر موبائل ڈسپنسر سے تیل پہنچائیں',
  'Deliver oil off-site by mobile dispenser': 'موبائل ڈسپنسر سے باہر تیل پہنچائیں',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'حد سے زیادہ مثبت فرق پر: لیب ٹیسٹنگ کے لیے نمونے لیے جاتے ہیں اور تمام پروڈکٹس کی فروخت اور سپلائی فوراً روک دی جاتی ہے۔',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'حد سے زیادہ منفی فرق پر: ٹیسٹنگ کے لیے نمونے لیے جاتے ہیں اور ڈیلر سے وضاحت مانگی جاتی ہے؛ وضاحت تسلی بخش نہ ہو تو سپلائی روک دی جاتی ہے۔',
  'What do I need to do now?': 'مجھے ابھی کیا کرنا ہے؟',
  'Where has my setup reached?': 'میرا سیٹ اپ کہاں تک پہنچا ہے؟',
  'When will my services start?': 'میری سروسز کب شروع ہوں گی؟',
  'When will I get my first report?': 'مجھے پہلی رپورٹ کب ملے گی؟',
  'Where do I enter my login?': 'میں اپنا لاگ ان کہاں درج کروں؟',
  'Where do I fill in the bill name and address?': 'میں بل کا نام اور پتہ کہاں بھروں؟',
  'What is the current stock?': 'اسٹاک اس وقت کتنا ہے؟',
  'Create indent': 'انڈینٹ بنائیں',
  'Which of my services are running?': 'میری کون سی سروسز چل رہی ہیں؟',
  'How far from a highway junction must a pump be?':
    'پیٹرول پمپ ہائی وے کے موڑ سے کتنی دوری پر ہونا چاہیے؟',
  'How much land does a pump need?': 'پیٹرول پمپ کے لیے کتنی زمین چاہیے؟',
  'Which licences are needed?': 'کون سے لائسنس درکار ہیں؟',
  'How does dealer selection work?': 'ڈیلر کا انتخاب کیسے ہوتا ہے؟',
  'What does it cost to build a pump?': 'پیٹرول پمپ بنانے میں کتنا خرچ آتا ہے؟',
  'What does PESO approve?': 'PESO کس چیز کی منظوری دیتا ہے؟',
  'Credit & DOD Monitoring': 'کریڈٹ اور DOD مانیٹرنگ',
  'Custom request': 'خصوصی درخواست',
  'Daily Sales Report': 'روزانہ فروخت کی رپورٹ',
  'Inspection Reports': 'معائنہ کی رپورٹیں',
  'IRAS shift data': 'IRAS شفٹ کا ڈیٹا',
  'BPCL day readings': 'BPCL کی دن کی ریڈنگ',
  'HPCL day readings': 'HPCL کی دن کی ریڈنگ',
  'HPCL account and orders': 'HPCL اکاؤنٹ اور آرڈر',
  'HPCL inspection reports': 'HPCL معائنہ کی رپورٹیں',
  'TT Density': 'TT کثافت',
  'Tanker documents': 'ٹینکر کے کاغذات',
  'Water ingress testing': 'پانی داخل ہونے کی جانچ',
  'Darpan feedback': 'درپن کی رائے',
  'Calibration subsidy claim': 'کیلیبریشن سبسڈی کا دعویٰ',
  'Mock drill report': 'موک ڈرل کی رپورٹ',
  'IndianOil declarations': 'IndianOil کے ڈیکلریشن',
  'Fuel orders': 'ایندھن کے آرڈر',
  'Stock check': 'اسٹاک کی جانچ',
  Complaints: 'شکایات',
  'Work permits': 'ورک پرمٹ',
  'Forgot SDMS password': 'SDMS پاس ورڈ بھول گئے',
  'Forgot old SDMS password': 'پرانا SDMS پاس ورڈ بھول گئے',
  'Forgot IRAS password': 'IRAS پاس ورڈ بھول گئے',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'دن کی فروخت اور ٹینکوں کا اسٹاک، ہر روز دو شیٹ کی صورت میں',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil کے اکاؤنٹ میں کتنی رقم پہنچنی ہے، اور کب تک',
  'the tank water checks, kept up to date on time':
    'ٹینک میں پانی کی جانچ، وقت پر اپ ٹو ڈیٹ رکھی گئی',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ہر نئے ٹینکر کی کثافت، ایک رپورٹ کی صورت میں جو آپ کی چیٹ میں ٹیم کے نوٹ سے کھلتی ہے',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'آپ کے ٹینکر کے کاغذات، جیسے روڈ پرمٹ، انشورنس اور لائسنس، ایک جگہ رکھے ہوئے، اور ان میں سے کوئی ختم ہونے سے پہلے آپ کی چیٹ میں انتباہ',
  'whether supply to the pump is open, and what to do if it stops':
    'پیٹرول پمپ کو سپلائی کھلی ہے یا نہیں، اور رک جائے تو کیا کرنا ہے',
  "the pump's inspection reports, kept in one place":
    'پیٹرول پمپ کی معائنہ کی رپورٹیں، ایک جگہ سنبھال کر رکھی گئی',
  'when to order the next tanker, planned a few days ahead':
    'اگلا ٹینکر کب منگوانا ہے، چند دن پہلے سے طے کیا ہوا',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'رضامند وزیٹرز کے تسلی بخش Darpan جوابات، متعلقہ پیٹرول پمپ کے صفحے پر جمع کیے گئے',
  'the readings of every shift, which the daily sales report is built from':
    'ہر شفٹ کی ریڈنگ، جن سے روزانہ فروخت کی رپورٹ بنتی ہے',
  "the day's meter and tank readings, which the daily sales report is built from":
    'دن کی میٹر اور ٹینک کی ریڈنگ، جن سے روزانہ فروخت کی رپورٹ بنتی ہے',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL کے پیٹرول پمپ کے دن کی میٹر اور ٹینک کی ریڈنگ، جن سے روزانہ فروخت کی رپورٹ بنتی ہے',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'پیٹرول پمپ کے ذمے HPCL کا کتنا بقایا ہے، اس پر HPCL نے کتنا سود لگایا، HPCL کو کون سی ادائیگیاں ملیں، اور ہر ایندھن کا آرڈر کس مرحلے پر ہے',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL کے پیٹرول پمپ کی QA معائنہ کی رپورٹیں، ایک جگہ سنبھال کر رکھی گئی',
  'any other piece of work the owner asks MDG for':
    'کام کا کوئی بھی دوسرا حصہ جو مالک MDG سے مانگتا ہے',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'سالانہ کیلیبریشن سبسڈی، جو مالک کے لیے IndianOil سے مانگی جاتی ہے',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil کے DU OTP acknowledgement، جو مالک کے لیے پہچان کر فائل کیے جاتے ہیں تاکہ سپلائی نہ رکے',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'ہنگامی موک ڈرل کی رپورٹ، جو مالک کے لیے IndianOil کے پورٹل پر دو تصویروں اور کی گئی ہنگامی صورتحال کی قسم سے جمع کی جاتی ہے',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil کے ڈیلر ڈیکلریشن مالک کے لیے تازہ رکھے جاتے ہیں: روزانہ سیفٹی ڈیکلریشن، دو تصویروں سے ہفتہ وار واش روم کی صفائی کا ڈیکلریشن، اور ایک بار کا معیاری فارم؛ اگر ایک بار کا Branded Fuels فارم ابھی خالی ہو تو MDG ٹیم کو بتایا جاتا ہے',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'دن کی ٹینکر کی رسیدوں کا acknowledgement، جو مالک کے لیے IndianOil کے پورٹل پر دیا جاتا ہے، گاڑی کی حالت excellent لکھی جاتی ہے اور MDG نے اس کا معائنہ نہیں کیا ہوتا، اور پورٹل کی تصدیق آپ کو چیٹ میں بتائی جاتی ہے اور آپ کے آج کے صفحے پر Done for you کے تحت درج ہوتی ہے',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'ایندھن کے آرڈر (indents)، جو چیٹ میں پڑھ کر سنائے گئے آرڈر پر مالک کے جی ہاں کہنے کے بعد IndianOil کے پورٹل پر مالک کے لیے لگائے جاتے ہیں، ہر آرڈر پر نظر رکھی جاتی ہے، اور جیسے ہی ٹینکر مقرر ہوتا ہے، اس کے نمبر اور روانگی کے وقت کے ساتھ مالکان اور مینیجر کو چیٹ میں بتایا جاتا ہے',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'ہر ٹینک میں ابھی کتنا ایندھن ہے، جب بھی مالک یا مینیجر چیٹ میں پوچھے IRAS سے پڑھا جاتا ہے، اور ایک رپورٹ کی صورت میں دکھایا جاتا ہے جس میں ہر ٹینک، اس کے لیٹر اور ریڈنگ کا وقت ہوتا ہے، اور وہ چیٹ میں ٹیم کے نوٹ سے کھلتی ہے',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil کے الیکٹریکل آڈٹ کے کھلے نکات، جب مالک یا مینیجر چیٹ میں کہے تو مالک کے لیے پورٹل پر بند کیے جاتے ہیں: ہر نکتے کو complied with لکھا جاتا ہے اور کی گئی کارروائی کو مکمل، محفوظ اور جمع کیا جاتا ہے، اور جو جمع کیا گیا وہ چیٹ میں بتایا جاتا ہے',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'پیٹرول پمپ پر کوئی خرابی — کارڈ مشین، آٹومیشن، ڈسپنسر یا کوئی اور سہولت — چیٹ میں آپ اپنے الفاظ میں بتائیں، آپ کے جی ہاں کے بعد IndianOil کے پورٹل پر درج کی جاتی ہے، قدم بہ قدم پیچھا کیا جاتا ہے، اور جب آپ بتائیں کہ دوبارہ چل رہی ہے تو بند کی جاتی ہے',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'وہ ورک پرمٹ جو انجینئر کو پیٹرول پمپ پر کام شروع کرنے سے پہلے چاہیے، چیٹ سے SDMS پر جاری کیا جاتا ہے: بتائیں کون آیا اور کس کام کے لیے، MDG IndianOil کا فارم بھرتی ہے، آپ کے لیٹر ہیڈ پر اجازت نامہ لکھتی ہے، آپ کو پرمٹ کا PDF بھیجتی ہے، اور جب آپ کہیں کہ کام ہو گیا تو اسے بند کر دیتی ہے',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'نیا SDMS پاس ورڈ، جب IndianOil پرانا ایکسپائر کر دے، مالک کے فون کے OTP سے سیٹ کیا جاتا ہے',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'پرانے SDMS لاگ ان (IndianOil کا Business Login) کا نیا پاس ورڈ، مالک کے فون کے OTP سے سیٹ کیا جاتا ہے',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'نیا IRAS پاس ورڈ، جب مالک اسے بھول جائیں، مالک کے فون کے OTP سے سیٹ کیا جاتا ہے',
  'We have your message': 'ہمیں آپ کا میسج مل گیا',
  'We are looking at it': 'ہم اسے دیکھ رہے ہیں',
  'update by {when}': '{when} تک اطلاع',
  'We will look at this from 9 am': 'ہم اسے صبح 9 بجے سے دیکھیں گے',
  'We are on it · update by {when}': 'ہم اس پر کام کر رہے ہیں · {when} تک اطلاع',
  'Taking a little longer than we said': 'ہمارے بتائے ہوئے وقت سے کچھ زیادہ لگ رہا ہے',
  'Done ✓': 'ہو گیا ✓',
  "Send yesterday's DSR again": 'گزشتہ کل کی DSR دوبارہ بھیجیں',
  'How much diesel did we sell today?': 'آج ہم نے کتنا ڈیزل بیچا؟',
  'How much variation is there in diesel?': 'ڈیزل میں کتنا فرق ہے؟',
  'How much due do I have to pay today?': 'آج مجھے کتنا بقایا ادا کرنا ہے؟',
  'How much DOD is left?': 'DOD میں کتنا باقی ہے؟',
  'How much of my credit limit is left?': 'میری کریڈٹ حد میں سے کتنی باقی ہے؟',
  'Place a load of 12 KL HSD': '12 KL HSD کا لوڈ لگائیں',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'آئندہ کل کے لیے 8 KL ڈیزل اور 4 KL پیٹرول کا آرڈر دیں',
  'Cancel this order': 'یہ آرڈر منسوخ کریں',
  'How much stock do I have?': 'میرے پاس کتنا اسٹاک ہے؟',
  'How much diesel is left in the tank?': 'ٹینک میں کتنا ڈیزل باقی ہے؟',
  'What does the load plan say?': 'لوڈ پلان میں کیا لکھا ہے؟',
  'Show me the tanker plan for the next few days': 'مجھے آئندہ کچھ دنوں کا ٹینکر پلان دکھائیں',
  'Is my supply open or stopped?': 'میری سپلائی کھلی ہے یا رکی ہوئی ہے؟',
  'How many of today’s tank water checks are recorded?':
    'آج کی ٹینک میں پانی کی کتنی جانچیں درج ہوئی ہیں؟',
  'Washroom cleanliness': 'واش روم کی صفائی',
  'MDG & Customer Service Standard': 'MDG اور کسٹمر سروس کا معیار',
  'Branded fuels': 'برانڈڈ ایندھن',
  'Dealer commission paid': 'ڈیلر کمیشن ادا کیا گیا',
  'Licence fee (SSLF) recovered': 'لائسنس فیس (SSLF) کی ریکوری ہو گئی',
  'Xtra Power machine monthly rental': 'Xtra Power مشین کا ماہانہ کرایہ',
  'K0 merchant consent charge': 'K0 مرچنٹ رضامندی چارج',
  'Machinery lease / rental charge': 'مشینری لیز / کرایہ چارج',
  'Site modernisation EMI recovered': 'سائٹ ماڈرنائزیشن کی EMI وصول کی گئی',
  'Corpus fund EMI recovered': 'کارپس فنڈ کی EMI وصول کی گئی',
  'Fleet card settlement reversed': 'فلیٹ کارڈ کا حساب الٹ دیا گیا',
  New: 'نیا',
  Notice: 'اطلاع',
  Important: 'اہم',
  'From MDG': 'MDG کی طرف سے',
  'This one is important. Please read it all.': 'یہ اہم ہے۔ براہ کرم پورا پڑھیں۔',
  'opens in the browser': 'براؤزر میں کھلتا ہے',
  'Watch the video': 'ویڈیو دیکھیں',
  'Play the video: {title}': 'ویڈیو چلائیں: {title}',
  'For outlets with {name}': 'ان پیٹرول پمپ کے لیے جن میں {name} ہے',
  'Sent {when}': '{when} بھیجا گیا',
  'MDG has something important. Please read it.': 'MDG کی طرف سے ایک اہم بات ہے۔ براہ کرم پڑھیں۔',
  'A letter from MDG': 'MDG کی طرف سے ایک خط',
  'Not in this claim': 'اس کلیم میں نہیں',
  Dispensers: 'ڈسپنسر',
  'No reference shown by the portal.': 'پورٹل نے کوئی ریفرنس نہیں دکھایا۔',
  Year: 'سال',
  'We filed your calibration subsidy claim for {fy}.':
    'ہم نے {fy} کے لیے آپ کا کیلیبریشن سبسڈی کلیم فائل کر دیا ہے۔',
  'In this claim': 'اس کلیم میں',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'سبسڈی کلیم فائل ہوا {fmtRs}، {fmtNozzles}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'کیلیبریشن سبسڈی کلیم {financialYear}: {fmtRs}',
  'Filed {fmtDay}': 'فائل ہوا {fmtDay}',
  'Already there': 'پہلے سے موجود',
  'Safety declaration': 'حفاظتی ڈیکلریشن',
  'Washroom declaration': 'واش روم کا ڈیکلریشن',
  'Last 14 days': 'پچھلے 14 دن',
  Filed: 'فائل ہوا',
  'No filing': 'کوئی فائلنگ نہیں',
  'This report': 'یہ رپورٹ',
  'Outside photo': 'باہر کی تصویر',
  'Inside photo': 'اندر کی تصویر',
  'Same photos as last time': 'وہی تصویریں جو پچھلی بار تھیں',
  'The photos for this one are not kept here.': 'اس کی تصویریں یہاں محفوظ نہیں ہیں۔',
  "This was already on IndianOil's portal. MDG did not file it.":
    'یہ پہلے سے IndianOil کے پورٹل پر تھا۔ MDG نے اسے فائل نہیں کیا۔',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} کا حفاظتی ڈیکلریشن IndianOil کے پورٹل پر جمع ہو گیا ہے۔',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} کا واش روم کا ڈیکلریشن IndianOil کے پورٹل پر جمع ہو گیا ہے۔',
  'It was for {forDay}. It went in on {filed}.': 'یہ {forDay} کے لیے تھا۔ یہ {filed} کو فائل ہوا۔',
  'Filed every day.': 'ہر دن فائل ہوتا ہے۔',
  'Filed every {days} days.': 'ہر {days} دن بعد فائل ہوتا ہے۔',
  'Filed {filed}. Next {next}.': '{filed} کو فائل ہوا۔ اگلا {next}۔',
  'Filed {filed}.': '{filed} کو فائل ہوا۔',
  'Already on the portal, {fmtDay}': 'پورٹل پر پہلے سے موجود، {fmtDay}',
  'Filed, {fmtDay}': 'فائل ہوا، {fmtDay}',
  '{streak} days in a row': 'لگاتار {streak} دن',
  'Before this: {fmtDay}': 'اس سے پہلے: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} پورٹل پر پہلے سے موجود تھا، {d}',
  '{n} filed, {d}': '{n} فائل ہوا، {d}',
  "Filed by MDG's team on IndianOil's portal.": 'IndianOil کے پورٹل پر MDG کی ٹیم نے فائل کیا۔',
  'Saved, not confirmed': 'محفوظ ہوا، تصدیق نہیں ہوئی',
  'Not done': 'نہیں ہوا',
  'Audit {no}': 'آڈٹ {no}',
  'No audit is open right now.': 'اس وقت کوئی آڈٹ کھلا نہیں ہے۔',
  'Audit checklist': 'آڈٹ چیک لسٹ',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'ہم نے IndianOil کے پورٹل پر {fmtPoints} کو مکمل نشان زد کیا اور جمع کر دیا۔',
  'Nothing was open to do.': 'کرنے کے لیے کچھ بھی کھلا نہیں تھا۔',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'ہم بیچ میں رک گئے۔ پوائنٹ محفوظ ہیں لیکن جمع ہونے کی تصدیق نہیں ہوئی۔ ہم اسے دیکھ رہے ہیں۔',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil کے پورٹل نے لاگ ان قبول نہیں کیا، اس لیے کچھ جمع نہیں ہوا۔ ہم اسے دیکھ رہے ہیں۔',
  'The audit did not go through. We are looking into it.':
    'آڈٹ پورا نہیں ہوا۔ ہم اسے دیکھ رہے ہیں۔',
  'Still open on the portal: {fmtPoints}': 'پورٹل پر اب بھی کھلا ہے: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'الیکٹریکل آڈٹ فائل ہوا: {fmtPoints}',
  'Electrical audit: nothing was open': 'الیکٹریکل آڈٹ: کچھ بھی کھلا نہیں تھا',
  'Electrical audit stopped part-way{n1}': 'الیکٹریکل آڈٹ بیچ میں رک گیا{n1}',
  'Electrical audit did not go through': 'الیکٹریکل آڈٹ پورا نہیں ہوا',
  'The audit stopped part-way': 'آڈٹ بیچ میں رک گیا',
  'The audit did not go through': 'آڈٹ پورا نہیں ہوا',
  'We are looking into it. You do not need to do anything yet.':
    'ہم اسے دیکھ رہے ہیں۔ ابھی آپ کو کچھ کرنے کی ضرورت نہیں ہے۔',
  'Order placed': 'آرڈر دے دیا گیا',
  'Tanker assigned': 'ٹینکر مقرر ہو گیا',
  Loaded: 'لوڈ ہو گیا',
  Delivered: 'ڈیلیور ہو گیا',
  Closed: 'بند',
  'Order journey': 'آرڈر کا سفر',
  'Step {i} of 4': 'مرحلہ {i} از 4',
  current: 'موجودہ',
  done: 'مکمل',
  'not yet': 'ابھی نہیں',
  'This order did not go further': 'یہ آرڈر آگے نہیں بڑھا',
  'Placing the order': 'آرڈر دیا جا رہا ہے',
  'Tanker on the way': 'ٹینکر راستے میں ہے',
  'Order closed': 'آرڈر بند ہو گیا',
  'Order not taken': 'آرڈر نہیں لیا گیا',
  'Order cancelled': 'آرڈر منسوخ ہو گیا',
  'Order not placed': 'آرڈر نہیں دیا گیا',
  '{n} orders': '{n} آرڈر',
  '1 order': '1 آرڈر',
  'Tanker not assigned yet': 'ٹینکر ابھی مقرر نہیں ہوا',
  'Earlier tanker': 'پچھلا ٹینکر',
  'Delivery day': 'ڈیلیوری کا دن',
  Shipment: 'کھیپ',
  'Order number': 'آرڈر نمبر',
  'MDG placed this for you': 'یہ آرڈر MDG نے آپ کے لیے دیا',
  'Placed by you': 'آپ نے دیا',
  'Order source': 'آرڈر کا ذریعہ',
  'Seen on the portal just now.': 'ابھی پورٹل پر دیکھا گیا۔',
  'Total {kl}': 'کل {kl}',
  'KL not shown': 'KL نظر نہیں آ رہا',
  'As of {when}': '{when} تک کی حالت کے مطابق',
  Status: 'حالت',
  'Not taken': 'قبول نہیں ہوا',
  'Not sure': 'یقین نہیں',
  'Not placed': 'دیا نہیں گیا',
  Cancelled: 'منسوخ',
  Cancelling: 'منسوخ ہو رہا ہے',
  'Not run': 'چلایا نہیں گیا',
  'No tanker yet': 'ابھی تک ٹینکر نہیں',
  Lapsed: 'میعاد ختم',
  'Tanker changed': 'ٹینکر بدل گیا',
  'Tanker details': 'ٹینکر کی تفصیل',
  'Maybe a repeat': 'شاید دوبارہ ہو',
  'Taking longer': 'زیادہ وقت لگ رہا ہے',
  'Open orders': 'کھلے آرڈر',
  'Not following': 'نگرانی نہیں ہو رہی',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'آپ کا ایندھن کا آرڈر IndianOil کے پورٹل پر دے دیا گیا ہے۔ ٹینکر الاٹ ہوتے ہی ہم آپ کو یہیں بتائیں گے۔',
  'IndianOil did not take your fuel order.': 'IndianOil نے آپ کا ایندھن کا آرڈر قبول نہیں کیا۔',
  'We could not confirm that the order went through. Please check the portal.':
    'ہم تصدیق نہیں کر سکے کہ آرڈر ہو گیا۔ براہ کرم پورٹل دیکھیں۔',
  'Your fuel order was not placed.': 'آپ کا ایندھن کا آرڈر نہیں دیا گیا۔',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'آپ کا ٹینکر الاٹ ہو گیا ہے: {tt}۔ ڈیلیوری {day}۔',
  'Your tanker is assigned: {tt}.': 'آپ کا ٹینکر الاٹ ہو گیا ہے: {tt}۔',
  'Your tanker {tt} was assigned earlier.': 'آپ کا ٹینکر {tt} پہلے ہی الاٹ ہو چکا تھا۔',
  'Your tanker is assigned.': 'آپ کا ٹینکر الاٹ ہو گیا ہے۔',
  'Your fuel order is cancelled.': 'آپ کا ایندھن کا آرڈر منسوخ ہو گیا ہے۔',
  'Your fuel order is being cancelled.': 'آپ کا ایندھن کا آرڈر منسوخ کیا جا رہا ہے۔',
  'The portal did not let us cancel. The order is still on.':
    'پورٹل نے ہمیں منسوخ کرنے نہیں دیا۔ آرڈر ابھی چالو ہے۔',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ہم تصدیق نہیں کر سکے کہ آرڈر منسوخ ہوا۔ براہ کرم پورٹل دیکھیں۔',
  'The order was not cancelled.': 'آرڈر منسوخ نہیں ہوا۔',
  'The order had already run out of time.': 'آرڈر کی مدت پہلے ہی ختم ہو چکی تھی۔',
  'IndianOil has not run this order.': 'IndianOil نے یہ آرڈر نہیں چلایا۔',
  'No tanker has been assigned to this order by the afternoon.':
    'دوپہر تک اس آرڈر کے لیے کوئی ٹینکر الاٹ نہیں ہوا۔',
  'The order ran out of time without IndianOil running it.':
    'IndianOil کے آرڈر چلائے بغیر اس کی مدت ختم ہو گئی۔',
  'This order is closed on the portal.': 'یہ آرڈر پورٹل پر بند ہے۔',
  'Your tanker has changed. The new tanker is {tt}.': 'آپ کا ٹینکر بدل گیا ہے۔ نیا ٹینکر {tt} ہے۔',
  'Your tanker has changed.': 'آپ کا ٹینکر بدل گیا ہے۔',
  'Tanker details added: {tt}.': 'ٹینکر کی تفصیل شامل ہو گئی: {tt}۔',
  'Tanker details added.': 'ٹینکر کی تفصیل شامل ہو گئی۔',
  'This looks like the same order as {other}.': 'یہ آرڈر {other} جیسا ہی لگتا ہے۔',
  'This looks like the same order as another one.': 'یہ آرڈر کسی دوسرے آرڈر جیسا ہی لگتا ہے۔',
  'Placing your order is taking longer than usual.':
    'آپ کا آرڈر دینے میں معمول سے زیادہ وقت لگ رہا ہے۔',
  'We are not able to follow this order.': 'ہم اس آرڈر کی نگرانی نہیں کر پا رہے۔',
  'Your open fuel orders as of {when}.': '{when} تک کی حالت کے مطابق آپ کے کھلے ایندھن کے آرڈر۔',
  'You have no open fuel orders right now.': 'ابھی آپ کا کوئی ایندھن کا آرڈر کھلا نہیں ہے۔',
  'Next check {when}': 'اگلی جانچ {when}',
  'Short by {n}': '{n} کی کمی',
  'Your credit limit was not enough for this order.':
    'آپ کی کریڈٹ حد اس آرڈر کے لیے کافی نہیں تھی۔',
  'Your credit position ({when})': 'آپ کی کریڈٹ کی صورتحال ({when})',
  'To deposit {n}': '{n} جمع کرانے کے لیے',
  'To deposit {n} by {day}': '{day} تک {n} جمع کرانے کے لیے',
  'Overdue {n}': 'مقررہ تاریخ گزر چکی {n}',
  'IndianOil holds your advance {n}': 'IndianOil کے پاس آپ کا ایڈوانس {n} رکھا ہوا ہے',
  'Your usual tanker size is {kl}.': 'آپ کے عام ٹینکر کی گنجائش {kl} ہے۔',
  'We could not sign in to IndianOil, so the order was not placed.':
    'ہم IndianOil میں لاگ ان نہیں کر سکے، اس لیے آرڈر نہیں دیا گیا۔',
  'The order ran out of time.': 'آرڈر کا وقت ختم ہو گیا۔',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil کی سائٹ نے جانچ مانگی۔ ہم دوبارہ کوشش کریں گے۔',
  'We are waiting a little before trying again.':
    'ہم دوبارہ کوشش کرنے سے پہلے تھوڑا انتظار کر رہے ہیں۔',
  "IndianOil's site is busy. We will try again.":
    'IndianOil کی سائٹ مصروف ہے۔ ہم دوبارہ کوشش کریں گے۔',
  "We cannot reach IndianOil's site right now. We will try again.":
    'ہم ابھی IndianOil کی سائٹ تک نہیں پہنچ پا رہے۔ ہم دوبارہ کوشش کریں گے۔',
  'We will keep trying until {when}.': 'ہم {when} تک کوشش کرتے رہیں گے۔',
  'The fuel order service is paused, so we are not following this order.':
    'ایندھن آرڈر کی سروس روکی گئی ہے، اس لیے ہم اس آرڈر کی نگرانی نہیں کر رہے۔',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil کا لاگ ان کام نہیں کر رہا، اس لیے ہم اس آرڈر کو فالو نہیں کر سکتے۔',
  'Fuel order not placed: short of funds': 'ایندھن کا آرڈر نہیں دیا گیا: رقم کم ہے',
  'IndianOil did not take your fuel order': 'IndianOil نے آپ کا ایندھن کا آرڈر قبول نہیں کیا',
  'See the reason in the report.': 'وجہ رپورٹ میں دیکھیں۔',
  'Fuel order was not placed': 'ایندھن کا آرڈر نہیں دیا گیا',
  'Not sure the order went through': 'یقین نہیں کہ آرڈر ہو گیا',
  'Please check the portal.': 'براہ کرم پورٹل دیکھیں۔',
  'New tanker {tt}.': 'نیا ٹینکر {tt}۔',
  'We are watching the portal.': 'ہم پورٹل پر نظر رکھے ہوئے ہیں۔',
  'IndianOil has not run the order': 'IndianOil نے آرڈر نہیں چلایا',
  'The order ran out of time': 'آرڈر کی مدت ختم ہو گئی',
  'This order may be a repeat': 'یہ آرڈر دوبارہ ہو سکتا ہے',
  'We cannot follow this order': 'ہم اس آرڈر کو فالو نہیں کر سکتے',
  'Order {no}': 'آرڈر {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'آپ کے اکاؤنٹ میں {n} اندراجات ایسے ہیں جو نہ ایندھن کے ہیں اور نہ آپ کی جمع کے۔',
  '1 entry on your account that is not fuel and not your deposit.':
    'آپ کے اکاؤنٹ میں 1 اندراج ایسا ہے جو نہ ایندھن کا ہے اور نہ آپ کی جمع کا۔',
  Period: 'مدت',
  '{a} to {b}': '{a} سے {b} تک',
  'on {a}': '{a} کو',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} میں سے سب سے نئے {shown} دکھائے جا رہے ہیں۔ کل میں سبھی {total} شامل ہیں۔',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} میں سے سب سے نئے {shown} دکھائے جا رہے ہیں۔ نیچے کے کل ان {shown} کے ہیں۔',
  Charged: 'چارج کیا گیا',
  'Paid to you': 'آپ کو ادا کیا گیا',
  'Entry we do not know yet': 'ایسا اندراج جسے ہم ابھی نہیں جانتے',
  'We are looking into it': 'ہم اسے دیکھ رہے ہیں',
  'Charged (of these {n})': 'چارج کیا گیا (ان میں سے {n})',
  'Paid to you (of these {n})': 'آپ کو ادا کیا گیا (ان میں سے {n})',
  'Charged (all {n})': 'چارج کیا گیا (سبھی {n})',
  'Paid to you (all {n})': 'آپ کو ادا کیا گیا (کل {n})',
  'This is not your DOD deposit amount.': 'یہ آپ کی DOD جمع کی رقم نہیں ہے۔',
  'Read from the IndianOil portal: {when}': 'IndianOil پورٹل سے پڑھا گیا: {when}',
  '{n} other entries on your account': 'آپ کے اکاؤنٹ پر {n} دوسری اندراجات',
  '1 other entry on your account': 'آپ کے اکاؤنٹ پر 1 دوسری اندراج',
  '{c} charged, {r} paid to you': '{c} چارج کیے گئے، {r} آپ کو ادا کیے گئے',
  '{n} other entries: {money}': '{n} دوسرے اندراجات: {money}',
  '1 other entry: {money}': '1 دوسرا اندراج: {money}',
  'Outlet {code}': 'پیٹرول پمپ {code}',
  Fire: 'آگ',
  'Fuel spill': 'ایندھن کا رساؤ',
  Leak: 'لیک',
  Electrical: 'بجلی',
  Vehicle: 'گاڑی',
  Injury: 'چوٹ',
  'Security threat': 'سیکیورٹی کا خطرہ',
  'Natural disaster': 'قدرتی آفت',
  Explosion: 'دھماکا',
  Siren: 'سائرن',
  'Chief controller': 'چیف کنٹرولر',
  'Site controller': 'سائٹ کنٹرولر',
  'Fire team': 'فائر ٹیم',
  'Medical team': 'میڈیکل ٹیم',
  Security: 'سیکیورٹی',
  'Mutual aid': 'باہمی مدد',
  'Emergency team': 'ایمرجنسی ٹیم',
  Others: 'دیگر',
  'How fast each step started': 'ہر قدم کتنی جلدی شروع ہوا',
  Expected: 'متوقع',
  Actual: 'اصل',
  'Photo 1': 'تصویر 1',
  'Photo 2': 'تصویر 2',
  'Where it stands': 'اب تک کی صورتحال',
  Now: 'اب',
  Next: 'اگلا',
  'Step {n1}': 'قدم {n1}',
  'We are checking your photos. Then we file it.':
    'ہم آپ کی تصویریں جانچ رہے ہیں۔ پھر اسے فائل کریں گے۔',
  "We filed your mock drill report on IndianOil's portal.":
    'ہم نے آپ کی ماک ڈرل رپورٹ IndianOil کے پورٹل پر فائل کر دی۔',
  "IndianOil's officer approves": 'IndianOil کے افسر منظوری دیتے ہیں',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil کے افسر کا انتظار ہے ({day} تک کی صورتحال)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil نے اسے واپس بھیج دیا۔ براہ کرم تصویریں چیٹ میں دوبارہ بھیجیں۔',
  "Filed {day}. The approval is IndianOil's.": '{day} کو فائل کیا گیا۔ منظوری IndianOil کی ہے۔',
  'Your report arrived': 'آپ کی رپورٹ پہنچ گئی',
  'We checked the photos': 'ہم نے تصویریں جانچ لیں',
  'Filed on the portal': 'پورٹل پر فائل ہو گئی',
  'People present {present}.{n2}': 'موجود لوگ {present}۔{n2}',
  'Level {level} drill': 'لیول {level} ڈرل',
  'Mock drill received, checking the photos': 'ماک ڈرل موصول ہو گئی، تصویریں جانچی جا رہی ہیں',
  'Mock drill filed, {d}{len}': 'ماک ڈرل فائل ہو گئی، {d}{len}',
  'Send photos again': 'تصویریں دوبارہ بھیجیں',
  'Road permit': 'روڈ پرمٹ',
  'Explosive licence': 'ایکسپلوزیو لائسنس',
  Insurance: 'انشورنس',
  'Fitness certificate': 'فٹنس سرٹیفکیٹ',
  'Pollution (PUC)': 'آلودگی (PUC)',
  'Date of manufacture': 'تیاری کی تاریخ',
  'days left': 'دن باقی',
  'day left': 'دن باقی',
  'days ago': 'دن پہلے',
  'day ago': 'دن پہلے',
  'Ran out': 'ختم ہو گیا',
  'Last day': 'آخری دن',
  Papers: 'کاغذات',
  'ran out {fmtDays} ago': '{fmtDays} پہلے ختم ہو گیا',
  'ends today': 'آج ختم ہو رہا ہے',
  'ends in {fmtDays}': '{fmtDays} میں ختم ہو رہا ہے',
  'No paper is running out.': 'کوئی کاغذ ختم ہونے والا نہیں ہے۔',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'اتھارٹی سے اسے رینیو کرائیں۔ نئی تاریخ ہمیں روزانہ کی جانچ میں نظر آ جائے گی۔ کچھ اپ لوڈ کرنے کی ضرورت نہیں۔',
  'Please send us the new paper. We will file it.':
    'براہ کرم ہمیں نیا کاغذ بھیجیں۔ ہم اسے فائل کریں گے۔',
  'Renew it with the authority, then send us the new paper.':
    'اتھارٹی سے اسے رینیو کرائیں، پھر ہمیں نیا کاغذ بھیجیں۔',
  'Every paper on this list has run out.': 'اس فہرست کا ہر کاغذ ختم ہو چکا ہے۔',
  'and {more} more {n2}': 'اور {more} مزید {n2}',
  'Days counted from {fmtDay}': 'دن {fmtDay} سے گنے گئے',
  '+{more} more': '+{more} مزید',
  'Renew it with the authority. Nothing to upload.':
    'اتھارٹی سے اسے رینیو کرائیں۔ کچھ اپ لوڈ کرنے کی ضرورت نہیں۔',
  'Papers running out (as of {fmtDay})': 'ختم ہونے والے کاغذات ({fmtDay} تک کی صورتحال)',
  Pending: 'زیر التوا',
  'Carried forward': 'آگے بڑھایا گیا',
  confirmed: 'تصدیق شدہ',
  'Daily target': 'روزانہ کا ہدف',
  'Confirmation screenshots': 'تصدیق کے اسکرین شاٹ',
  Confirmation: 'تصدیق',
  'Darpan reports': 'Darpan رپورٹیں',
  Day: 'دن',
  'simple English': 'سادہ انگریزی',
  'We have our own tanker': 'ہمارا اپنا ٹینکر ہے',
  'Hired tanker': 'کرائے کا ٹینکر',
  'Our own tanker': 'ہمارا اپنا ٹینکر',
  Yes: 'جی ہاں',
  No: 'نہیں',
  'Yes, one more': 'جی ہاں، ایک اور',
  'No, that is enough': 'نہیں، بس اتنا کافی ہے',
  'One more': 'ایک اور',
  'Cancel one, place new': 'ایک منسوخ کریں، نیا لگائیں',
  'That is enough': 'بس اتنا کافی ہے',
  'Sorry, I did not quite get that. Please pick one below:':
    'معاف کیجیے، بات پوری سمجھ نہیں آئی۔ براہ کرم نیچے سے ایک چنیں:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'یہ آرڈر دینے کے لیے "جی ہاں" لکھیں۔ اس کے بعد پورا آرڈر ایک بار پھر دکھایا جائے گا۔',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'یہ آرڈر دینے کے لیے "جی ہاں" لکھیں اور دن بھی بتائیں۔ اس کے بعد پورا آرڈر ایک بار پھر دکھایا جائے گا۔',
  'Order no.': 'آرڈر نمبر',
  'Delivery date': 'ڈیلیوری کی تاریخ',
  'Cancel this order — please check:': 'یہ آرڈر منسوخ ہونے والا ہے، براہ کرم جانچ لیں:',
  'Last time the portal did not cancel it: "{earlier}"':
    'پچھلی بار پورٹل نے اسے منسوخ نہیں کیا تھا: "{earlier}"',
  'Once cancelled it cannot be undone.': 'ایک بار منسوخ ہونے کے بعد اسے واپس نہیں لیا جا سکتا۔',
  'Reply "yes" to cancel it': 'اسے منسوخ کرنے کے لیے "جی ہاں" لکھیں',
  '{length} orders went on the portal{n2}': '{length} آرڈر پورٹل پر لگ گئے{n2}',
  'Orders already there are subtracted from this: {n1}':
    'پہلے سے دیے گئے آرڈرز کی مقدار اس میں سے کم کر دی گئی ہے: {n1}',
  'The earlier order{n1}{n2}: {linesText}': 'پہلے کا آرڈر{n1}{n2}: {linesText}',
  'The portal said: "{how}"': 'پورٹل نے کہا: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ پچھلی بار رقم کم پڑ گئی تھی — آرڈر تبھی جائے گا جب رقم کھاتے میں ہو',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (آپ کے معمول کے {klText} KL کے ٹینکر سے)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'آپ نے کچھ دیر پہلے {was} مانگا تھا۔ کیا وہ اس آرڈر میں بھی رہے؟ "جی ہاں" لکھیں، یا بتائیں کہ کیا ہٹانا ہے۔',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ٹھیک ہے، ہم آپ کا آرڈر اب IndianOil کے پورٹل پر لگا رہے ہیں۔ پورٹل جو کہے گا وہ ہم آپ کو یہیں بتائیں گے۔ اسے روکنے کے لیے ابھی "stop" لکھیں۔',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'ہو گیا — آرڈر روک دیا گیا ہے۔ یہ پورٹل پر نہیں لگایا جائے گا۔ براہ کرم بدلا ہوا آرڈر ایک بار پھر پورا لکھیں۔',
  'Done — the order is stopped. It will not be placed on the portal.':
    'ہو گیا — آرڈر روک دیا گیا ہے۔ یہ پورٹل پر نہیں لگایا جائے گا۔',
  'Done — the cancel is stopped. The order stays as it was.':
    'ہو گیا، منسوخی روک دی گئی۔ آرڈر جیسا تھا ویسا ہی رہے گا۔',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'کینسل پہلے ہی پورٹل پر جا چکا ہے اور اب روکا نہیں جا سکتا۔ پورٹل کا جواب یہیں آئے گا۔',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'آرڈر {sapOrderNo} پہلے ہی پورٹل پر جا چکا ہے اور روکا نہیں جا سکتا۔ اسے کینسل کرنے کے لیے "cancel" لکھیں۔',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'آرڈر ابھی پورٹل پر لگایا جا رہا ہے اور روکا نہیں جا سکتا۔ جب اس کا جواب آئے گا تو کینسل کرنے کا آپشن یہیں نظر آئے گا۔',
  'Fine — the order was not placed.': 'ٹھیک ہے، آرڈر نہیں لگایا گیا۔',
  'No order is being placed right now, so there is nothing to stop.':
    'ابھی کوئی آرڈر نہیں لگ رہا، اس لیے روکنے کے لیے کچھ نہیں ہے۔',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ٹھیک ہے، ہم آرڈر کو اب IndianOil کے پورٹل پر منسوخ کر رہے ہیں۔ پورٹل جو کہے گا وہ ہم آپ کو یہیں بتائیں گے۔',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'اس کی جگہ نئے آرڈر کے لیے ایندھن، KL اور دن لکھیں۔ نیا آرڈر پرانے آرڈر {sapOrderNo} کے منسوخ ہونے کے بعد ہی لگے گا۔',
  '{klText} KL for which fuel — {n2}?': '{klText} KL کس ایندھن کے لیے، {n2}؟',
  'Which fuel and how many KL — {n1}?': 'کون سا ایندھن اور کتنے KL، {n1}؟',
  'Which fuel — {n1}?': 'کون سا ایندھن، {n1}؟',
  'How many KL of {en}?': '{en} کے کتنے KL؟',
  'How many KL?': 'کتنے KL؟',
  'Which day should it be delivered? Please pick one of: {days}.':
    'ڈیلیوری کس دن چاہیے؟ براہ کرم ان میں سے ایک چنیں: {days}۔',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} کا آرڈر ابھی پورٹل پر نہیں دیا جا سکتا۔ ',
  'Do you have your own tanker, or does the load come on a hired one?':
    'کیا آپ کا اپنا ٹینکر ہے، یا لوڈ کرائے کے ٹینکر پر آئے گا؟',
  'Should this load come on your own tanker or a hired one?':
    'کیا یہ لوڈ آپ کے اپنے ٹینکر پر آئے یا کرائے کے ٹینکر پر؟',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'آپ کا پچھلا آرڈر پورٹل پر بھیجا گیا تھا اور اس کا جواب ابھی جانچا جا رہا ہے۔ جب تک یہ صاف نہیں ہوتا، نیا آرڈر نہیں لیا جا سکتا — وہی لوڈ دو بار جا سکتا ہے۔ جیسے ہی معاملہ طے ہو گا، ہم آپ کو یہیں بتائیں گے۔',
  'To cancel the order, reply "yes". If not, reply "no".':
    'آرڈر منسوخ کرنے کے لیے "جی ہاں" لکھیں۔ ورنہ "نہیں" لکھیں۔',
  'To place the order, reply "yes". If anything should change, say what.':
    'آرڈر دینے کے لیے "جی ہاں" لکھیں۔ اگر کچھ بدلنا ہو تو بتائیں کہ کیا۔',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'اسے ایک اور لوڈ کے طور پر لگانے کے لیے "جی ہاں، ایک اور" لکھیں۔ ورنہ "نہیں" لکھیں۔',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}یہ اس کے اوپر ایک اور لوڈ ہوگا، اسے لگانے کے لیے "جی ہاں، ایک اور" لکھیں۔',
  '{desc} is still open.': '{desc} ابھی کھلا ہوا ہے۔',
  'Order {no} is already there.': 'آرڈر {no} پہلے سے موجود ہے۔',
  'An order for this fuel is already there.': 'اس ایندھن کا ایک آرڈر پہلے سے موجود ہے۔',
  'These orders are still open:': 'یہ آرڈر ابھی کھلے ہوئے ہیں:',
  'Do you still want one more load?': 'کیا آپ کو اب بھی ایک اور لوڈ چاہیے؟',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'کیا آپ نیا لوڈ بھی چاہتے ہیں (ایک اور)، یا ایک کی جگہ (پرانا منسوخ کر کے نیا لگائیں)، یا بس اتنا کافی ہے؟',
  'Which order should be cancelled? Reply with its number:':
    'کون سا آرڈر منسوخ کرنا ہے؟ اس کا نمبر لکھ کر جواب دیں:',
  'Number {n1}': 'نمبر {n1}',
  and: 'اور',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'آپ کا Kavach Shuruaat پلان ابھی فعال نہیں ہے۔ یہ ادائیگی ہوتے ہی شروع ہو جائے گا، اور تب تک یہاں جواب نہیں ملیں گے۔ ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر بھیج دی گئی تھی۔',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' اگر آپ کو وہ نہ ملے تو ایپ میں "ادائیگی کی تفصیل دوبارہ بھیجیں" دبائیں۔',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'آپ کا Kavach Shuruaat پلان ابھی فعال نہیں ہے۔ ہم نے ادائیگی کی تفصیل آپ کے {where} پر بھیج دی ہے۔ براہ کرم ادائیگی مکمل کریں: جیسے ہی ہو جائے گی، آپ کے سوالوں کے جواب یہیں شروع ہو جائیں گے۔',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'آپ کا Kavach Shuruaat پلان ابھی فعال نہیں ہے۔ معذرت، ہم ابھی ادائیگی کی تفصیل نہیں بھیج سکے۔',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' تھوڑی دیر بعد ایپ میں وہ بٹن دبائیں جو ادائیگی کی تفصیل دوبارہ بھیجتا ہے۔',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'آپ کا Kavach Shuruaat پلان روک دیا گیا ہے کیونکہ ادائیگی نہیں آئی۔',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' جب بھی آپ دوبارہ شروع کرنا چاہیں، یہاں کچھ بھی لکھیں یا ایپ میں "ادائیگی کی تفصیل دوبارہ حاصل کریں" دبائیں، اور ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر دوبارہ آ جائے گی۔',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' دوبارہ شروع کرنے کے لیے ایپ میں "ادائیگی کی تفصیل دوبارہ حاصل کریں" دبائیں، اور ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر آ جائے گی۔',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'آپ کا Kavach Shuruaat پلان ختم ہو گیا ہے، اس لیے فی الحال یہاں جواب نہیں ملیں گے۔',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' اسے دوبارہ شروع کرنے کے لیے ایپ میں "دوبارہ شروع کریں" دبائیں، اور ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر آ جائے گی۔',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'آپ کا Kavach Shuruaat پلان چل نہیں رہا، اس لیے فی الحال یہاں جواب نہیں ملیں گے۔',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' اسے شروع کرنے کے لیے ایپ میں "دوبارہ شروع کریں" دبائیں، اور ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر آ جائے گی۔',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'آپ آج کے تمام {limit} سوال پوچھ چکے ہیں۔ آپ آئندہ کل سے دوبارہ پوچھ سکتے ہیں۔',
  "I can't read photos or files. Please type your question.":
    'ہم تصویریں یا فائلیں نہیں پڑھ سکتے۔ براہ کرم اپنا سوال لکھیں۔',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'وائس نوٹ سمجھ نہیں آیا۔ براہ کرم سوال لکھیں یا دوبارہ ریکارڈ کریں۔',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'ہم پیٹرول پمپ کھولنے اور چلانے کے بارے میں سوالوں کے جواب دیتے ہیں۔ براہ کرم اپنا سوال پوچھیں۔',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'معاف کیجیے، ابھی جواب تیار نہیں ہو سکا۔ براہ کرم تھوڑی دیر بعد دوبارہ پوچھیں۔',
  'Your payment date for {title} is now {shortDay}.':
    '{title} کے لیے آپ کی ادائیگی کی تاریخ اب {shortDay} ہے۔',
  'We received {amount} for {title}. Thank you.': 'ہمیں {title} کے لیے {amount} موصول ہوئے۔ شکریہ۔',
  'This is done: {named}.': 'یہ ہو گیا: {named}۔',
  'The reset could not start: {reason}': 'ری سیٹ شروع نہیں ہو سکا: {reason}',
  "MDG read today's register page.": 'MDG نے آج کا رجسٹر پیج پڑھ لیا۔',
  "Not done yet: today's DSR has not come in.": 'ابھی نہیں ہوا: آج کی DSR نہیں آئی۔',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'ہم اسے ابھی شروع نہیں کر سکے اور اس کو دیکھیں گے۔ براہ کرم بعد میں دوبارہ کوشش کریں، یا ہمیں یہیں بتائیں۔',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'کوڈ کا وقت ختم ہو گیا۔ نیا کوڈ لینے کے لیے Send OTP دبائیں۔',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'یہ موبائل نمبر اوزان و پیمائش کی ویب سائٹ پر رجسٹر نہیں ہے۔ نمبر جانچ کر دوبارہ کوشش کریں۔',
  'The website did not accept that code. Please try again.':
    'ویب سائٹ نے وہ کوڈ قبول نہیں کیا۔ براہ کرم دوبارہ کوشش کریں۔',
  'The website did not send a code. Please try again in a few minutes.':
    'ویب سائٹ نے کوڈ نہیں بھیجا۔ براہ کرم کچھ منٹ بعد دوبارہ کوشش کریں۔',
  'The website has locked this login. We will help you open it.':
    'ویب سائٹ نے اس لاگ ان کو لاک کر دیا ہے۔ ہم اسے کھولنے میں آپ کی مدد کریں گے۔',
  'The password could not be reset this time. Please try again, or tell us here.':
    'اس بار پاس ورڈ ری سیٹ نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں، یا ہمیں یہیں بتائیں۔',
  'Please sign the calibration claim letter ({en}) and send it back':
    'براہ کرم کیلیبریشن کلیم کے خط ({en}) پر دستخط کر کے واپس بھیجیں',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'کیلیبریشن کلیم کا خط ({en}) پرنٹ کریں، اس پر دستخط کریں اور واپس بھیجیں۔',
  'Still waiting for the signed calibration claim letter ({en}).':
    'دستخط شدہ کیلیبریشن کلیم کے خط ({en}) کا ابھی بھی انتظار ہے۔',
  'Signed letter: {reason}': 'دستخط شدہ خط: {reason}',
  'Calibration certificate ({en})': 'کیلیبریشن سرٹیفکیٹ ({en})',
  'Calibration fee receipt ({en})': 'کیلیبریشن فیس کی رسید ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'اوزان و پیمائش کے دفتر کا کیلیبریشن سرٹیفکیٹ (Certificate of Verification)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'آپ کی ادا کی ہوئی کیلیبریشن فیس کی رسید (خزانے کی رسید)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'یاد دہانی: آپ کے کیلیبریشن سبسڈی کلیم ({en}) کے لیے ہم ابھی بھی {en2} کا انتظار کر رہے ہیں۔',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'آپ کے کیلیبریشن سبسڈی کلیم ({en}) کے لیے ہمیں {en2} چاہیے۔',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul سے PDF ڈاؤن لوڈ کریں، پھر نیچے "فائل منتخب کریں" دبائیں اور وہی PDF چنیں۔ کاغذ کی تصویر استعمال نہیں ہو سکتی۔',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'آپ کے سالانہ کیلیبریشن سبسڈی کلیم کے لیے، آپ کا کیلیبریشن سرٹیفکیٹ اور فیس کی رسید ڈاؤن لوڈ کرنے کے لیے ہمیں آپ کا eMaaptaul (بہار ناپ تول) لاگ ان چاہیے۔ اسے نیچے بھریں۔\nپاس ورڈ بھول گئے؟ "پاس ورڈ بھول گئے" دبائیں اور ہم آپ کے رجسٹرڈ موبائل پر آنے والے OTP سے اسے ری سیٹ کر دیں گے۔',
  'We need your eMaaptaul login': 'ہمیں آپ کا eMaaptaul لاگ ان چاہیے',
  'We need your eMaaptaul login for the calibration claim':
    'کیلیبریشن کلیم کے لیے ہمیں آپ کا eMaaptaul لاگ ان چاہیے',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    'ہم نے IndianOil کے پورٹل پر {en} کے لیے آپ کا کیلیبریشن سبسڈی کلیم جمع کر دیا ہے: {nozzleCount} نوزل، {total}۔{n4}',
  'We submitted your calibration claim, {total}': 'ہم نے آپ کا کیلیبریشن کلیم جمع کر دیا، {total}',
  'Opening the weights and measures site…': 'اوزان و پیمائش کی سائٹ کھل رہی ہے…',
  'Checking the OTP…': 'OTP جانچا جا رہا ہے…',
  'That OTP did not match. Type the latest OTP again.':
    'وہ OTP میل نہیں کھایا۔ تازہ ترین OTP دوبارہ لکھیں۔',
  'Type the OTP and the letters you see in the picture.':
    'OTP اور تصویر میں نظر آنے والے حروف لکھیں۔',
  'Several logins use this mobile. Pick the one for your pump.':
    'اس موبائل نمبر سے کئی لاگ ان جڑے ہیں۔ اپنے پیٹرول پمپ والا چنیں۔',
  'Setting the new password…': 'نیا پاس ورڈ لگایا جا رہا ہے…',
  'Done. Your login is saved and we will take it from here.':
    'ہو گیا۔ آپ کا لاگ ان محفوظ ہو گیا ہے اور آگے کا کام ہم سنبھال لیں گے۔',
  'The reset did not work. Please try again in a few minutes.':
    'ری سیٹ کام نہیں کیا۔ براہ کرم کچھ منٹ بعد دوبارہ کوشش کریں۔',
  'The OTP timed out. Send a new one.': 'OTP کا وقت ختم ہو گیا۔ نیا بھیجیں۔',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} پر OTP بھیجا گیا ہے۔ اسے 2 منٹ کے اندر یہاں لکھیں۔',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'آپ کے رجسٹرڈ موبائل پر OTP بھیجا گیا ہے۔ اسے 2 منٹ کے اندر یہاں لکھیں۔',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'ہم ابھی بھی واش روم کی 2 تصویروں کا انتظار کر رہے ہیں، ایک باہر سے اور ایک اندر سے۔ انہیں نیچے بھیجیں، باقی ہم جمع کر دیں گے۔',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'IndianOil کو صفائی کے اعلان کے لیے اس ہفتے آپ کے واش روم کی 2 تصویریں چاہییں، ایک باہر سے اور ایک اندر سے۔ انہیں نیچے بھیجیں اور باقی کام ہم داخل کر دیں گے۔',
  'Please send the 2 washroom photos': 'براہ کرم واش روم کی 2 تصویریں بھیجیں',
  'We need 2 washroom photos': 'ہمیں واش روم کی 2 تصویریں چاہییں',
  'We are still waiting for the 2 washroom photos':
    'ہم ابھی بھی واش روم کی 2 تصویروں کا انتظار کر رہے ہیں',
  'Send 2 washroom photos and we will file the rest':
    'واش روم کی 2 تصویریں بھیجیں، باقی ہم جمع کر دیں گے',
  'That photo was not uploaded for this outlet. Send it again.':
    'وہ تصویر اس پیٹرول پمپ کے لیے اپ لوڈ نہیں ہوئی۔ اسے دوبارہ بھیجیں۔',
  'The photo did not arrive. Send it again.': 'تصویر نہیں پہنچی۔ اسے دوبارہ بھیجیں۔',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'وہ تصویر 500 KB سے بڑی ہے، جو IndianOil کا پیج نہیں لیتا۔ چھوٹی تصویر بھیجیں، یا کیمرے سے دوبارہ کھینچیں۔',
  'That file is not a picture. Send a photo of the washroom.':
    'وہ فائل تصویر نہیں ہے۔ واش روم کی تصویر بھیجیں۔',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'وہ فائل JPEG تصویر نہیں ہے، اور IndianOil کا پیج صرف JPEG لیتا ہے۔ کیمرے سے واش روم کی تصویر کھینچ کر بھیجیں۔',
  'We are not waiting for washroom photos from this outlet right now.':
    'ہم اس وقت اس پیٹرول پمپ سے واش روم کی تصویروں کا انتظار نہیں کر رہے۔',
  'The photos have already been sent. We are filing the declaration.':
    'تصویریں پہلے ہی بھیجی جا چکی ہیں۔ ہم اعلان داخل کر رہے ہیں۔',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'ہم پچھلا اعلان داخل نہیں کر سکے اور ہم اسے دیکھ رہے ہیں۔ ابھی آپ سے کچھ درکار نہیں ہے۔',
  'Send both photos first, one from outside and one from inside the washroom.':
    'پہلے دونوں تصویریں بھیجیں، ایک واش روم کے باہر کی اور ایک اندر کی۔',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'براہ کرم تصدیق کریں کہ تصویریں آج آپ کے اپنے واش روم کی لی گئی ہیں، پھر انہیں بھیجیں۔',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'ایک تصویر کسی پہلے دن کی ہے۔ براہ کرم آج دونوں تصویریں دوبارہ لیں، یا “وہی تصویریں استعمال کریں” دبائیں۔',
  'There are no photos from last time to use. Please send new photos.':
    'پچھلی بار کی کوئی تصویر استعمال کے لیے موجود نہیں ہے۔ براہ کرم نئی تصویریں بھیجیں۔',
  'The photos from last time are gone. Please send new photos.':
    'پچھلی بار کی تصویریں ختم ہو گئی ہیں۔ براہ کرم نئی تصویریں بھیجیں۔',
  'The declarations service is not switched on for this outlet.':
    'اس پیٹرول پمپ کے لیے اعلانات کی سروس چالو نہیں ہے۔',
  'That just changed. Try again.': 'یہ ابھی بدل گیا ہے۔ دوبارہ کوشش کریں۔',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'ہم اسے IndianOil کے پورٹل پر درج نہیں کر سکے۔ ہم اسے دیکھ رہے ہیں۔',
  'We need a document. Please send: {en}.': 'ہمیں ایک کاغذ چاہیے۔ براہ کرم بھیجیں: {en}۔',
  'Still waiting for: {en}.': 'ابھی تک انتظار ہے: {en}۔',
  '{en} has been checked by our team. Thank you.': '{en} ہماری ٹیم نے جانچ لیا ہے۔ شکریہ۔',
  'We have received: {en}.': 'ہمیں مل گیا ہے: {en}۔',
  'Please send {en} again.': 'براہ کرم {en} دوبارہ بھیجیں۔',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}۔ براہ کرم نیا بھیجیں۔',
  'We have sent the document you asked for in your chat.':
    'آپ نے جو کاغذ مانگا تھا وہ ہم نے آپ کی چیٹ میں بھیج دیا ہے۔',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil کے پورٹل پر ابھی کوئی کھلا الیکٹریکل آڈٹ پوائنٹ نظر نہیں آ رہا، اس لیے جمع کرنے کے لیے کچھ نہیں تھا۔',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS پورٹل نے آپ کا لاگ ان قبول نہیں کیا، اس لیے الیکٹریکل آڈٹ کی تعمیل نہیں ہو سکی۔ پورٹل پر کچھ جمع نہیں کیا گیا۔ ہم اسے دیکھ رہے ہیں اور آپ کو یہیں بتائیں گے۔',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'الیکٹریکل آڈٹ کی تعمیل ابھی نہیں ہو سکی۔ پورٹل پر کچھ جمع نہیں کیا گیا۔ ہم اسے دیکھ رہے ہیں اور آپ کو یہیں بتائیں گے۔',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'الیکٹریکل آڈٹ کی تعمیل بیچ میں رک گئی: کچھ پوائنٹ محفوظ ہو گئے، لیکن جمع کرنے کی تصدیق نہیں ہوئی۔ ہم پورٹل جانچیں گے اور آپ کو یہیں بتائیں گے۔',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'الیکٹریکل آڈٹ کی تعمیل پر ابھی کام ہو رہا ہے۔ براہ کرم تھوڑی دیر بعد دوبارہ پوچھیں۔',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'الیکٹریکل آڈٹ کی تعمیل آج کئی بار چلائی جا چکی ہے۔ ہم اسے دیکھ رہے ہیں اور یہیں جواب دیں گے۔',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'الیکٹریکل آڈٹ کی تعمیل جمع ہو گئی ہے۔ IndianOil کے پورٹل پر {what} کے {n} پوائنٹ کو کارروائی کے طور پر “ہو گیا” کے ساتھ “جی ہاں” (تعمیل ہوئی) نشان زد کر کے محفوظ اور جمع کر دیا گیا۔',
  'audit no.': 'آڈٹ نمبر',
  'The portal still shows some points as open. We will check and tell you here.':
    'پورٹل پر ابھی بھی کچھ پوائنٹ کھلے دکھائی دے رہے ہیں۔ ہم جانچیں گے اور آپ کو یہیں بتائیں گے۔',
  'Page from {portal}': '{portal} کا صفحہ',
  Page: 'صفحہ',
  'New fuel order': 'نیا ایندھن آرڈر',
  'How much?': 'کتنا؟',
  'For which day?': 'کس دن کے لیے؟',
  'Does the pump own a tanker?': 'کیا پیٹرول پمپ کا اپنا ٹینکر ہے؟',
  'Which tanker?': 'کون سا ٹینکر؟',
  'An order for this day is already there': 'اس دن کا آرڈر پہلے سے موجود ہے',
  'Place order': 'آرڈر دیں',
  'Not now': 'ابھی نہیں',
  'Start a new order': 'نیا آرڈر شروع کریں',
  'Talk to MDG': 'MDG سے بات کریں',
  'I want to talk to the MDG team about the fuel order.':
    'مجھے ایندھن آرڈر کے بارے میں MDG ٹیم سے بات کرنی ہے۔',
  'Stop it': 'اسے روکیں',
  'Placing the order on the portal…': 'پورٹل پر آرڈر دیا جا رہا ہے…',
  'It takes two or three minutes. The answer comes in this card.':
    'اس میں دو تین منٹ لگتے ہیں۔ جواب اسی کارڈ میں آئے گا۔',
  'We will tell you here as soon as a tanker is assigned.':
    'ٹینکر مقرر ہوتے ہی ہم آپ کو یہیں بتائیں گے۔',
  'This order was not placed.': 'یہ آرڈر نہیں دیا گیا۔',
  'This order did not go through. The new one is below.':
    'یہ آرڈر پورا نہیں ہو سکا۔ نیا آرڈر نیچے ہے۔',
  'This order was left unfinished.': 'یہ آرڈر ادھورا چھوڑ دیا گیا۔',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'اس ایندھن کا آرڈر ابھی دیا جا رہا ہے۔ اس کا جواب آنے کے بعد نیا آرڈر دیں۔',
  'Order number {no}': 'آرڈر نمبر {no}',
  'Your tanker: {ch} KL': 'آپ کا ٹینکر: {ch} KL',
  '₹{v} lakh': '₹{v} لاکھ',
  'This order was not found.': 'یہ آرڈر نہیں ملا۔',
  'The portal did not take the order — the account is {en} short.':
    'پورٹل نے آرڈر نہیں لیا، اکاؤنٹ میں {en} کی کمی ہے۔',
  'Deposit the money, then try again.': 'رقم جمع کریں، پھر دوبارہ کوشش کریں۔',
  'The portal did not take the order — the account is short of money.':
    'پورٹل نے آرڈر نہیں لیا — اکاؤنٹ میں رقم کم ہے۔',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'پورٹل نے آرڈر نہیں لیا، ڈپو کا ٹینکر {kl} KL سے بڑا ہے۔',
  'Increase the total and try again.': 'ٹوٹل بڑھائیں اور دوبارہ کوشش کریں۔',
  'The portal did not take the order. Nothing was ordered.':
    'پورٹل نے آرڈر نہیں لیا۔ کچھ آرڈر نہیں ہوا۔',
  'Our team is looking into it.': 'ہماری ٹیم اسے دیکھ رہی ہے۔',
  'The portal said: "{said}"': 'پورٹل نے کہا: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ہم نہیں جان سکے کہ آرڈر ہوا یا نہیں، ہماری ٹیم پورٹل جانچ رہی ہے۔',
  'The portal did not open in time, so the order was not placed.':
    'پورٹل وقت پر نہیں کھلا، اس لیے آرڈر نہیں دیا گیا۔',
  'Only an owner can place an order.': 'آرڈر صرف مالک دے سکتا ہے۔',
  'This order can no longer be changed.': 'اس آرڈر میں اب تبدیلی نہیں ہو سکتی۔',
  'That day can no longer be ordered. Pick another day.':
    'اس دن کا آرڈر اب نہیں دیا جا سکتا۔ کوئی اور دن منتخب کریں۔',
  'The portal does not offer this fuel for this pump.':
    'پورٹل اس پیٹرول پمپ کے لیے یہ ایندھن نہیں دیتا۔',
  'One order cannot carry more than 100 KL.': 'ایک آرڈر میں 100 KL سے زیادہ نہیں ہو سکتا۔',
  'The depot does not take a load this small. Increase it.':
    'ڈپو اتنا چھوٹا لوڈ نہیں لیتا۔ اسے بڑھائیں۔',
  'That amount cannot be ordered: 1 to 100 KL.': 'یہ مقدار آرڈر نہیں کی جا سکتی: 1 سے 100 KL۔',
  'That answer was not understood.': 'وہ جواب سمجھ میں نہیں آیا۔',
  'It can no longer be stopped.': 'اب اسے روکا نہیں جا سکتا۔',
  'The order has gone to the portal; it can no longer be stopped.':
    'آرڈر پورٹل کو جا چکا ہے، اب اسے روکا نہیں جا سکتا۔',
  'That button was not understood.': 'وہ بٹن سمجھ میں نہیں آیا۔',
  'This order has already moved on.': 'یہ آرڈر پہلے ہی آگے بڑھ چکا ہے۔',
  'The order has changed. Please check the card again.':
    'آرڈر بدل گیا ہے۔ براہ کرم کارڈ دوبارہ دیکھیں۔',
  'First tell us: is this one more load?': 'پہلے ہمیں بتائیں: کیا یہ ایک اور لوڈ ہے؟',
  'The order is not complete or has changed. Please check the card.':
    'آرڈر مکمل نہیں ہے یا بدل گیا ہے۔ براہ کرم کارڈ دیکھیں۔',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'اس ایندھن کا آرڈر ابھی دیا جا رہا ہے۔ اس کا جواب آنے کے بعد یہ آرڈر دیں۔',
  'The last order’s answer is still coming. We will tell you here.':
    'پچھلے آرڈر کا جواب ابھی آ رہا ہے۔ ہم آپ کو یہیں بتائیں گے۔',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS لاگ ان کام نہیں کر رہا، اس لیے آرڈر نہیں دیا جا سکتا۔ "SDMS login" لکھیں۔',
  'A new order for this day has appeared. Please check the card again.':
    'اس دن کا ایک نیا آرڈر آ گیا ہے۔ براہ کرم کارڈ دوبارہ دیکھیں۔',
  'Placing orders through us is off right now. Please talk to our team.':
    'ہمارے ذریعے آرڈر دینا ابھی بند ہے۔ براہ کرم ہماری ٹیم سے بات کریں۔',
  'This order is too old. Start a new one.': 'یہ آرڈر بہت پرانا ہو گیا ہے۔ نیا شروع کریں۔',
  'The order could not be placed just now. Please talk to our team.':
    'آرڈر ابھی نہیں دیا جا سکا۔ براہ کرم ہماری ٹیم سے بات کریں۔',
  'This order is still open.': 'یہ آرڈر ابھی کھلا ہے۔',
  'This order’s chat was not found.': 'اس آرڈر کی چیٹ نہیں ملی۔',
  'New fuel order — choose in the card below and tap "Place order".':
    'نیا ایندھن آرڈر — نیچے کارڈ میں منتخب کریں اور "آرڈر دیں" دبائیں۔',
  'The same order is ready again — check it once and tap "Place order".':
    'وہی آرڈر دوبارہ تیار ہے — ایک بار دیکھ لیں اور "آرڈر دیں" دبائیں۔',
  'The card could not be made just now. Please try again shortly.':
    'کارڈ ابھی نہیں بن سکا۔ براہ کرم تھوڑی دیر میں دوبارہ کوشش کریں۔',
  'Fuel order — please check:': 'ایندھن آرڈر — براہ کرم دیکھ لیں:',
  'Fuel order — pump {code} — please check:':
    'ایندھن آرڈر — پیٹرول پمپ {code} — براہ کرم دیکھ لیں:',
  'your own tanker': 'آپ کا اپنا ٹینکر',
  'a hired tanker (IndianOil assigns one)': 'کرائے کا ٹینکر (IndianOil ایک مقرر کرتا ہے)',
  'Split load: yes': 'تقسیم شدہ لوڈ: جی ہاں',
  Total: 'ٹوٹل',
  'Reply "yes" to place it': 'آرڈر دینے کے لیے "جی ہاں" لکھیں',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'یہ آرڈر اوپر والے آرڈر کے علاوہ ایک اور لوڈ ہے۔ اسے دینے کے لیے "جی ہاں، ایک اور" لکھیں',
  today: 'آج',
  tomorrow: 'آئندہ کل',
  'day after tomorrow': 'پرسوں',
  'It is placed only after the old order {no} is cancelled':
    'یہ تبھی دیا جاتا ہے جب پرانا آرڈر {no} منسوخ ہو جائے',
  'Another order for that day': 'اسی دن کا ایک اور آرڈر',
  'An order for a day nearby': 'قریبی دن کا ایک آرڈر',
  'Being cancelled': 'منسوخ کیا جا رہا ہے',
  'being placed now': 'ابھی دیا جا رہا ہے',
  'order {no}': 'آرڈر {no}',
  'your order': 'آپ کا آرڈر',
  "The portal's order list was last read at {at}; it is read again before placing":
    'پورٹل کی آرڈر لسٹ آخری بار {at} پر پڑھی گئی تھی؛ آرڈر دینے سے پہلے اسے دوبارہ پڑھا جاتا ہے',
  "The portal's order list has not been read yet; it is read before placing":
    'پورٹل کی آرڈر لسٹ ابھی تک نہیں پڑھی گئی؛ آرڈر دینے سے پہلے اسے پڑھا جاتا ہے',
  'Understood from a voice note — please check the figures':
    'وائس نوٹ سے سمجھا گیا ہے — براہ کرم اعداد جانچ لیں',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil رقم کی جانچ کرتا ہے؛ اگر رقم کم پڑ جائے تو آرڈر نہیں لیا جاتا',
  'Please check the {en} once more': 'براہ کرم {en} ایک بار پھر جانچ لیں',
  date: 'تاریخ',
  fuel: 'ایندھن',
  quantity: 'مقدار',
  tanker: 'ٹینکر',
  'split load': 'تقسیم شدہ لوڈ',
  pump: 'پیٹرول پمپ',
  order: 'آرڈر',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ٹینکوں کی کل گنجائش ({k2} KL) سے زیادہ ہے',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: اس دن تقریباً {k} KL کی جگہ ہو گی ({asOf} کے لوڈ پلان کے مطابق)؛ آرڈر {k2} KL کا ہے',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL پچھلے 2 مہینوں کے سب سے بڑے آرڈر ({k2} KL) سے کافی زیادہ ہے',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'کل ملا کر {k} KL آپ کے معمول کے ٹینکر ({k2} KL) سے کم ہے — پلانٹ اسے منع کر سکتا ہے',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'آپ کے ٹینکر کے خانے ({ch} KL) پورے نہیں بھریں گے — براہ کرم مقدار جانچ لیں',
  'The depot is closed on {day} — the load may leave on the next open day':
    'ڈپو {day} کو بند ہے — لوڈ اگلے کھلے دن روانہ ہو سکتا ہے',
  'The portal has been failing since {at} — placing it may take longer':
    'پورٹل {at} سے خراب چل رہا ہے — آرڈر دینے میں زیادہ وقت لگ سکتا ہے',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} پر IndianOil نے سپلائی بند دکھائی{said} — اگر اب بھی بند ہے تو آرڈر منع کر دیا جائے گا',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'پچھلا آرڈر رقم کم ہونے کی وجہ سے رد ہوا تھا، اور اس کے بعد کریڈٹ رپورٹ نہیں آئی — آرڈر تبھی جائے گا جب رقم کھاتے میں ہو',
  'The portal said: "{text}"': 'پورٹل نے کہا: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ایک ٹینکر الاٹ ہو چکا تھا — {no} (ابھی پورٹل پر دیکھا گیا)۔',
  'Tanker assigned — {no}.': 'ٹینکر الاٹ ہو گیا — {no}۔',
  'Tanker number: *{tt}*': 'ٹینکر نمبر: *{tt}*',
  'Delivery asked for: {dateWords}': 'مانگی گئی ڈیلیوری: {dateWords}',
  'Tanker assigned: {tt}': 'ٹینکر الاٹ ہوا: {tt}',
  'Tanker was assigned': 'ٹینکر الاٹ ہو گیا',
  Delivery: 'ڈیلیوری',
  'It was tanker {oldTt} before.': 'پہلے یہ ٹینکر {oldTt} تھا۔',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'یہ آرڈر پہلے سے IndianOil کے پورٹل پر ({no}) موجود ہے، اس لیے دوبارہ نہیں دیا گیا۔',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'آپ کا ایندھن کا آرڈر IndianOil کے پورٹل پر لگ گیا — وہ آرڈر لسٹ میں ({no}) موجود ہے۔',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'آپ کا ایندھن کا آرڈر IndianOil کے پورٹل پر دے دیا گیا ہے{n1}۔',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'آپ نے اسے روکنے کو کہا تھا، لیکن وہ پہلے ہی دیا جا چکا تھا۔ اسے منسوخ کرنے کے لیے "cancel" لکھیں — وہ آپ کے "جی ہاں" کے بعد ہی منسوخ ہوگا۔',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil کے پورٹل نے آپ کا ایندھن کا آرڈر قبول نہیں کیا۔ کچھ آرڈر نہیں ہوا۔',
  'available limit {v}': 'دستیاب حد {v}',
  'due {v}{n2}': 'بقایا {v}{n2}',
  'overdue {v}': 'مقررہ مدت سے زیادہ بقایا {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'آپ کا اکاؤنٹ Cash & Carry پر ہے — کوئی کریڈٹ نہیں ہے؛ آرڈر سے پہلے رقم جمع ہونی چاہیے۔',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'آپ کی کریڈٹ حد کی جائزہ تاریخ گزر چکی ہے — IndianOil حد روک سکتا ہے؛ براہ کرم سیلز آفیسر سے بات کریں۔',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'وہ رقم جمع کریں، پھر دوبارہ آرڈر مانگیں — وہ آپ کو پڑھ کر سنایا جائے گا اور آپ کے "yes" کے بعد لگایا جائے گا۔',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'پلانٹ کا سب سے چھوٹا ٹینکر اس آرڈر سے بڑا ہے — کل {total} KL بہت کم ہے۔{n2} اور دوبارہ آرڈر کریں۔',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'ہماری ٹیم اسے دیکھ رہی ہے؛ ضرورت ہو تو سیلز آفیسر سے بات کریں۔',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'آپ کا ایندھن کا آرڈر پورٹل کو بھیجا گیا، لیکن پورٹل کا جواب پڑھا نہیں جا سکا۔ ہم پورٹل کی آرڈر لسٹ جانچ رہے ہیں اور آپ کو یہیں بتائیں گے۔',
  'Until then, please do not place the same order on the portal yourself.':
    'تب تک براہ کرم وہی آرڈر خود پورٹل پر نہ لگائیں۔',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'آپ کے "جی ہاں" کے 30 منٹ کے اندر اسے پورٹل پر نہیں دیا جا سکا',
  'placing orders is switched off just now': 'آرڈر دینا ابھی بند ہے',
  "the portal's form did not match your order, so Submit was not pressed":
    'پورٹل کا فارم آپ کے آرڈر سے نہیں ملا، اس لیے Submit نہیں دبایا گیا',
  'the portal does not offer that fuel for your outlet':
    'پورٹل آپ کے پیٹرول پمپ کے لیے وہ ایندھن نہیں دیتا',
  'the portal did not accept the delivery date': 'پورٹل نے ڈیلیوری کی تاریخ قبول نہیں کی',
  'the portal did not accept the quantity': 'پورٹل نے مقدار قبول نہیں کی',
  "the portal's order screen did not look the way it should":
    'پورٹل کی آرڈر اسکرین ویسی نہیں تھی جیسی ہونی چاہیے',
  'the portal was too slow': 'پورٹل بہت سست تھا',
  'the last check before pressing Submit did not allow it':
    'Submit دبانے سے پہلے کی آخری جانچ نے اجازت نہیں دی',
  "IndianOil refused the pump's SDMS password":
    'IndianOil نے پیٹرول پمپ کا SDMS پاس ورڈ قبول نہیں کیا',
  "we do not have the pump's SDMS login": 'ہمارے پاس پیٹرول پمپ کا SDMS لاگ ان نہیں ہے',
  'fuel ordering is paused for this pump on our side':
    'اس پیٹرول پمپ کے لیے ایندھن کا آرڈر ہماری طرف سے روکا گیا ہے',
  'placing orders through us is not switched on for this pump yet':
    'اس پیٹرول پمپ کے لیے ہمارے ذریعے آرڈر دینا ابھی چالو نہیں ہے',
  'ordering through us is not set up for this pump':
    'اس پیٹرول پمپ کے لیے ہمارے ذریعے آرڈر دینا سیٹ نہیں ہے',
  'we have paused placing orders for now': 'ہم نے فی الحال آرڈر دینا روک دیا ہے',
  'the portal did not open in the 30 minutes after your "yes"':
    'آپ کے "جی ہاں" کے بعد 30 منٹ میں پورٹل نہیں کھلا',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'آپ کے "جی ہاں" کے بعد 30 منٹ میں پورٹل کا captcha پار نہیں ہو سکا',
  'the portal had this login on hold for a while':
    'پورٹل نے اس لاگ ان کو کچھ دیر کے لیے روک رکھا تھا',
  'someone was working on the portal with the same login':
    'کوئی اسی لاگ ان سے پورٹل پر کام کر رہا تھا',
  'the delivery date passed before it could be placed':
    'آرڈر دینے سے پہلے ڈیلیوری کی تاریخ گزر گئی',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'پورٹل کی آرڈر لسٹ اس تاریخ تک نہیں پہنچی، اس لیے ڈپلیکیٹ کو خارج نہیں کیا جا سکا',
  'after your "yes", another order of the same kind appeared on the portal':
    'آپ کے "جی ہاں" کے بعد پورٹل پر اسی قسم کا ایک اور آرڈر آ گیا',
  'the old order was not cancelled, so the new one was not placed':
    'پرانا آرڈر منسوخ نہیں ہوا، اس لیے نیا آرڈر نہیں دیا گیا',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'ہم یہ تصدیق نہیں کر سکے کہ پرانا آرڈر منسوخ ہوا، اس لیے نیا آرڈر نہیں دیا گیا',
  'you asked to stop it': 'آپ نے اسے روکنے کو کہا تھا',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'یہ ایندھن آپ کے پیٹرول پمپ پر کنٹریکٹ پر ہے۔ ہم کنٹریکٹ والے ایندھن کا آرڈر نہیں دیتے',
  'our team checked the portal: this order was not placed':
    'ہماری ٹیم نے پورٹل جانچا: یہ آرڈر نہیں دیا گیا تھا',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'آپ کا پہلے والا آرڈر پورٹل کو بھیجا گیا تھا اور اس کا جواب ابھی جانچا جا رہا ہے؛ تاکہ ایک ہی آرڈر دو بار نہ لگے، یہ آرڈر نہیں بھیجا گیا۔ ہماری ٹیم جانچ کر آپ کو یہیں بتائے گی',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'نیا پاس ورڈ چیٹ میں SDMS پاس ورڈ والے باکس میں ڈالیں ("SDMS password" لکھیں)، پھر آرڈر دوبارہ مانگیں۔ اس دوران آپ خود پورٹل پر آرڈر دے سکتے ہیں۔',
  'You can place it on the portal yourself, or tell us here.':
    'آپ اسے خود پورٹل پر دے سکتے ہیں، یا ہمیں یہیں بتائیں۔',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'اگر ضروری ہو تو خود پورٹل پر آرڈر دیں؛ ورنہ کچھ دیر بعد دوبارہ کہیں۔',
  'If you want one more load, ask again — the order already there will be shown first.':
    'اگر آپ کو ایک اور لوڈ چاہیے تو دوبارہ کہیں — پہلے سے موجود آرڈر پہلے دکھایا جائے گا۔',
  'Ask again if you still need it.': 'اگر اب بھی ضرورت ہو تو دوبارہ کہیں۔',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'آپ کا ایندھن کا آرڈر نہیں دیا گیا{n1}۔ کچھ آرڈر نہیں ہوا۔',
  'Already on the portal: {n1}': 'پورٹل پر پہلے سے موجود: {n1}',
  '{No} is cancelled on the portal.': '{No} پورٹل پر منسوخ ہو گیا ہے۔',
  'The portal did not cancel {no}.': 'پورٹل نے {no} منسوخ نہیں کیا۔',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} کے لیے Cancel دبایا گیا، لیکن پورٹل کا جواب پڑھا نہیں جا سکا۔ ہم آرڈر لسٹ جانچ کر آپ کو بتائیں گے۔',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} منسوخ نہیں ہوا — 30 منٹ میں پورٹل تک رسائی نہیں ہو سکی۔',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} اب IndianOil کی آرڈر لسٹ میں نہیں ہے، اس لیے منسوخ کرنے کو کچھ نہیں بچا۔ ہم نے کچھ نہیں بدلا۔',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'پورٹل بغیر پورے ہوئے آرڈر کو منسوخ یا واپس لیے جانے پر لسٹ سے ہٹا دیتا ہے — وہ اسے "منسوخ" نہیں دکھاتا۔ اگر آپ کو اس دن کے لیے اب بھی ایندھن چاہیے تو نیا آرڈر مانگیں۔',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} منسوخ نہیں ہوا — {en}۔ کچھ نہیں بدلا۔',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} منسوخ نہیں ہوا — پورٹل نے اسے منسوخ کرنے کی پیشکش نہیں کی، یا کوئی ایسی وجہ نہیں دی جو ہم چن سکیں۔ کچھ نہیں بدلا۔',
  'If needed, you can cancel it on the portal yourself.':
    'ضرورت ہو تو آپ اسے خود پورٹل پر منسوخ کر سکتے ہیں۔',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'اس پر ٹینکر پہلے سے لگا ہے، اور یقینی نہیں کہ منسوخی ٹینکر کو روک دے گی',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'براہ کرم فوراً ڈپو یا سیلز آفیسر سے بات کریں؛ ہماری ٹیم بھی دیکھ رہی ہے۔',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'پورٹل کی منسوخی کی وجوہات کی لسٹ میں کوئی ایسی وجہ نہیں تھی جو ہم آپ کی طرف سے چن سکیں',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'ہم اسے دیکھیں گے اور آپ کو یہیں بتائیں گے۔ ضرورت ہو تو آپ اسے خود پورٹل پر بھی منسوخ کر سکتے ہیں۔',
  "this order is no longer on the portal's list — it may already be gone":
    'یہ آرڈر اب پورٹل کی لسٹ میں نہیں ہے — ہو سکتا ہے وہ پہلے ہی ہٹ چکا ہو',
  "We'll check the portal and tell you here.": 'ہم پورٹل دیکھ کر آپ کو یہیں بتائیں گے۔',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'چیٹ میں "SDMS password" لکھیں اور نیا پاس ورڈ ڈالیں۔ اس دوران آپ خود پورٹل پر اسے منسوخ کر سکتے ہیں۔',
  'This order': 'یہ آرڈر',
  ' — as checked at {seen}': ' — جیسا {seen} پر جانچا گیا',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} پورٹل پر نہیں لگایا گیا{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} پورٹل کو بھیجا گیا تھا مگر اس کا جواب پڑھا نہیں جا سکا ({what}) — آرڈر کی فہرست کی جانچ ہو رہی ہے؛ براہ کرم اس دوران اسے دوبارہ نہ دیں',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} ابھی پورٹل پر لگایا جا رہا ہے ({what}) — جواب چند منٹ میں یہیں آئے گا',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} پورٹل پر ہے ({what}){status}؛ ابھی ٹینکر نہیں ہے{checked}',
  'shipment {ship}': 'شپمنٹ {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} کی انوائس بن چکی ہے (انوائس {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} پورٹل پر بند ہے{status} — ہم نے اسے کینسل نہیں کیا ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'پورٹل نے یہ آرڈر قبول نہیں کیا ({what}){n2}',
  '{no} is cancelled ({what})': '{no} کینسل ہو گیا ہے ({what})',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} پر IndianOil کی طرف سے ابھی کارروائی نہیں ہوئی۔',
  'If needed, speak to the sales officer.': 'ضرورت ہو تو سیلز آفیسر سے بات کریں۔',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ڈیلیوری آج ہے، لیکن دوپہر 3 بجے کی جانچ تک کوئی ٹینکر مقرر نہیں ہوا۔',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'ضرورت ہو تو ڈپو یا سیلز آفیسر سے بات کریں۔ ٹینکر مقرر ہوتے ہی ہم آپ کو یہیں بتائیں گے۔',
  'Status on the portal: "{status}"': 'پورٹل پر اسٹیٹس: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'اگر آپ کو اب ضرورت نہیں ہے تو "cancel" لکھیں — یہ آپ کے "yes" کے بعد ہی کینسل ہوگا۔ اگر ضرورت ہے تو سیلز آفیسر سے بات کریں۔',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} پورٹل پر بند کر دیا گیا — ہم نے اسے کینسل نہیں کیا۔',
  'The tanker told earlier will not come on this order.':
    'پہلے بتایا گیا ٹینکر اس آرڈر پر نہیں آئے گا۔',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'اگر آپ کو اب بھی ایندھن چاہیے تو نیا آرڈر مانگیں، یا سیلز آفیسر سے بات کریں۔',
  'The tanker on {orderLabel} has changed.': '{orderLabel} کا ٹینکر بدل گیا ہے۔',
  'Tanker number now: {tt}{n2}': 'اب ٹینکر نمبر: {tt}{n2}',
  'Shipment: {ship}': 'شپمنٹ: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} کے ٹینکر کی مزید تفصیل آ گئی ہے۔',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'نوٹ: پورٹل پر ایک ہی دن اور ایک ہی ایندھن کے دو کھلے آرڈر ہیں — {orderLabel} اور آرڈر {other}۔',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'اگر آپ کو دونوں چاہئیں تو کچھ کرنے کی ضرورت نہیں۔ اگر کوئی ایک غلطی سے ہے تو ہمیں بتائیں — ہم خود سے کبھی کچھ منسوخ نہیں کرتے۔',
  "the portal's captcha is not getting through": 'پورٹل کا کیپچا پاس نہیں ہو رہا',
  'the portal has put the login on hold for a while':
    'پورٹل نے لاگ ان کو کچھ دیر کے لیے روک دیا ہے',
  'someone is working on the portal with the same login':
    'کوئی اسی لاگ ان سے پورٹل پر کام کر رہا ہے',
  'the portal is not opening just now': 'پورٹل ابھی نہیں کھل رہا',
  'Your fuel order is not placed yet — {en}.': 'آپ کا ایندھن کا آرڈر ابھی نہیں لگا ہے — {en}۔',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'ہم {n1} تک کوشش کرتے رہیں گے اور آپ کو یہیں بتائیں گے۔ اگر جلدی ہے تو آپ خود پورٹل پر لگا سکتے ہیں — پھر ہمیں یہیں بتا دیں، تاکہ دو بار نہ لگے۔',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'پیٹرول پمپ کا SDMS پاس ورڈ کام نہیں کر رہا، اس لیے ہم پورٹل پر آپ کے کھلے آرڈر نہیں دیکھ سکتے — فی الحال آپ کو ٹینکر کی کوئی اطلاع نہیں ملے گی۔',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'ہماری طرف سے اس پیٹرول پمپ کے لیے ایندھن کے آرڈر کی جانچ فی الحال روکی گئی ہے، اس لیے فی الحال آپ کو ٹینکر کی کوئی اطلاع نہیں ملے گی۔',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'چیٹ میں "SDMS password" لکھیں اور نیا پاس ورڈ ڈالیں؛ جانچ خود بخود دوبارہ شروع ہو جائے گی۔',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'اس دوران آپ خود پورٹل دیکھ سکتے ہیں، یا ہمیں یہیں بتا سکتے ہیں۔',
  'The portal did not open just now{n1}.': 'پورٹل ابھی ابھی نہیں کھلا{n1}۔',
  'Checked the portal just now ({istClock}):': 'ابھی پورٹل جانچا ({istClock}):',
  'There is no open order.': 'کوئی کھلا آرڈر نہیں ہے۔',
  'The photo is not clear': 'تصویر صاف نہیں ہے',
  'It is the wrong page': 'یہ غلط صفحہ ہے',
  "The numbers don't match": 'اعداد و شمار ملتے نہیں',
  'It is not updated for today': 'یہ آج کے لیے اپ ڈیٹ نہیں ہے',
  'Kavach: please send again': 'Kavach: براہ کرم دوبارہ بھیجیں',
  'Kavach: a note from MDG': 'Kavach: MDG کی طرف سے ایک نوٹ',
  Opening: 'اوپننگ',
  'DSR book — figures of {label}': 'DSR بک — {label} کے اعداد',
  Time: 'وقت',
  'Floor clean': 'فرش صاف',
  'Soap / tissue': 'صابن / ٹشو',
  'Cleaned by': 'صفائی کرنے والا',
  Signature: 'دستخط',
  'Toilet inspection sheet — {shortDate}': 'ٹوائلٹ معائنہ شیٹ — {shortDate}',
  Cleaned: 'صفائی ہو گئی',
  Sign: 'دستخط کریں',
  'Bathroom cleaning sheet — display on the door': 'باتھ روم صفائی شیٹ — دروازے پر لگائیں',
  'Outlet phone': 'پیٹرول پمپ کا فون',
  'Waiting for the DSR of {label}.': '{label} کی DSR کا انتظار ہے۔',
  'The DSR of {label} is being made again.': '{label} کی DSR دوبارہ بنائی جا رہی ہے۔',
  'The DSR of {label} is being checked.': '{label} کی DSR کی جانچ ہو رہی ہے۔',
  'The DSR of {label} has no figures yet.': '{label} کی DSR میں ابھی کوئی اعداد نہیں ہیں۔',
  'Variation is outside the limit for {names} on {label}.':
    '{label} کو {names} کے لیے ویری ایشن حد سے باہر ہے۔',
  'All products within the limit on {label}.': '{label} کو تمام مصنوعات حد کے اندر ہیں۔',
  'Register page of {label} received.': '{label} کا رجسٹر صفحہ موصول ہو گیا۔',
  'Waiting for the register page photo of {label}.': '{label} کے رجسٹر صفحے کی تصویر کا انتظار ہے۔',
  'Weights & measures certificate': 'باٹ اور پیمانہ سرٹیفکیٹ',
  'PESO licence': 'PESO لائسنس',
  'Your {en} expiry date is not filled in yet.':
    'آپ کے {en} کی ختم ہونے کی تاریخ ابھی بھری نہیں گئی ہے۔',
  'Your {en} expiry date could not be read.': 'آپ کے {en} کی ختم ہونے کی تاریخ پڑھی نہیں جا سکی۔',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'آپ کا {en} {expiresOn} کو ختم ہو گیا۔ اسے رینیو کریں۔',
  'No mock drill has been filed yet.': 'ابھی تک کوئی موک ڈرل درج نہیں کی گئی ہے۔',
  'The last mock drill is too old. A new one is due.':
    'پچھلی موک ڈرل بہت پرانی ہو گئی ہے۔ نئی ڈرل کا وقت آ گیا ہے۔',
  'Mock drill filed on {istDateKey}.': 'موک ڈرل {istDateKey} کو درج کی گئی۔',
  'The safety declaration of {label} is not filed yet.':
    '{label} کا سیفٹی ڈیکلریشن ابھی داخل نہیں کیا گیا۔',
  'Safety declaration of {label} filed.': '{label} کا سیفٹی ڈیکلریشن داخل کر دیا گیا۔',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} کا سیفٹی ڈیکلریشن داخل نہیں ہو سکا۔ MDG اسے دیکھ رہی ہے۔',
  'MDG is checking this.': 'MDG اس کی جانچ کر رہا ہے۔',
  'This code works for {MINUTES} minutes.': 'یہ کوڈ {MINUTES} منٹ تک چلے گا۔',
  'Do not share this code with anyone.': 'یہ کوڈ کسی کے ساتھ شیئر نہ کریں۔',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'اگر آپ نے کوڈ نہیں مانگا تھا تو اس ای میل کو نظر انداز کریں۔ آپ کا پاس ورڈ جیسا ہے ویسا ہی رہے گا۔',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ٹھیک ہے، میں نے نیا درج نہیں کیا۔ اب {n1}: {en}۔',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'وہ شکایت پہلے ہی دوبارہ درج کی جا رہی ہے۔ اوپر کا خلاصہ دیکھیں اور وہیں جی ہاں کہیں۔',
  'That question is closed now. Please look at the box above.':
    'وہ سوال اب بند ہو چکا ہے۔ براہ کرم اوپر والا باکس دیکھیں۔',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'آپ کا جی ہاں دیر سے آیا، اس لیے کچھ درج نہیں ہوا۔ اگر اب بھی چاہتے ہیں تو مجھے دوبارہ بتائیں۔',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 منٹ میں کوئی جواب نہیں آیا، اس لیے کچھ درج نہیں ہوا۔ اگر اب بھی چاہتے ہیں تو مجھے دوبارہ بتائیں۔',
  'XP petrol': 'XP پیٹرول',
  'Dispenser {label}': 'ڈسپنسر {label}',
  'Tank {no}': 'ٹینک {no}',
  'Card machine {s}': 'کارڈ مشین {s}',
  'Dispenser {en}': 'ڈسپنسر {en}',
  Dispenser: 'ڈسپنسر',
  Complaint: 'شکایت',
  'Goes to': 'کس کو جاتی ہے',
  'Which machine': 'کون سی مشین',
  'E-mail to the card machine company': 'کارڈ مشین کمپنی کو ای میل',
  'We sent it on {en}': '{en} کو ہم نے اسے بھیجا',
  'Sent by you on {en}': '{en} کو آپ کی طرف سے بھیجا گیا',
  'Nozzles not working': 'نوزل کام نہیں کر رہے',
  'Product dip': 'پروڈکٹ ڈپ',
  'Sales stopped': 'فروخت بند ہو گئی',
  Fuels: 'ایندھن',
  'Dispensers closed': 'ڈسپنسر بند ہیں',
  'Nozzles closed': 'نوزل بند ہیں',
  'You said': 'آپ نے کہا',
  'If there is a leak or fire risk right now, stop sales first.':
    'اگر ابھی لیکیج ہے یا آگ لگنے کا خطرہ ہے تو پہلے فروخت بند کریں۔',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'کیا یہ صحیح ہے؟ کیا میں اسے درج کروں؟ "جی ہاں" لکھیں یا بٹن دبائیں۔',
  'Complaint ready: {en}': 'شکایت تیار ہے: {en}',
  'Complaint filed again{n1}.': 'شکایت دوبارہ درج کی گئی{n1}۔',
  'Complaint filed{n1}.': 'شکایت درج کی گئی{n1}۔',
  'I will tell you as soon as an engineer is on it.': 'انجینئر کے لگتے ہی میں آپ کو بتا دوں گا۔',
  'Complaint filed{n1}': 'شکایت درج کی گئی{n1}',
  'This complaint is already filed{n1}{n2}.': 'یہ شکایت پہلے ہی درج ہے{n1}{n2}۔',
  'Now: {en}. I am following that one.': 'اب: {en}۔ میں اسی پر نظر رکھ رہا ہوں۔',
  'This complaint is already filed': 'یہ شکایت پہلے ہی درج ہے',
  'The complaint could not be filed{n1}': 'شکایت درج نہیں ہو سکی{n1}',
  'The complaint could not be filed': 'شکایت درج نہیں ہو سکی',
  'Engineer {name}{n2} is on it.': 'انجینئر {name}{n2} اس پر لگے ہیں۔',
  'An engineer is on it.': 'ایک انجینئر اس پر لگا ہے۔',
  'He is expected within {etaHours} hours.': 'ان کے {etaHours} گھنٹوں کے اندر آنے کی امید ہے۔',
  'An engineer is on it': 'ایک انجینئر اس پر لگا ہے',
  'The engineer says "{en}" is fixed.': 'انجینئر کہتا ہے کہ "{en}" ٹھیک ہو گیا ہے۔',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'کیا اب یہ چل رہا ہے؟ اگر ابھی بھی نہیں چل رہا تو "نہیں، ابھی بھی نہیں چل رہا" دبائیں، میں اسے دوبارہ کھول دوں گا۔',
  'Is it working now?': 'کیا اب یہ چل رہا ہے؟',
  'A reminder: is "{en}" working now?': 'یاد دہانی: کیا "{en}" اب چل رہا ہے؟',
  'If there is no answer IndianOil may close it by itself.':
    'اگر جواب نہ ملا تو IndianOil اسے خود بند کر سکتا ہے۔',
  'Complaint{n1} has not moved': 'شکایت{n1} آگے نہیں بڑھی',
  'Complaint closed ({en})': 'شکایت بند ہو گئی ({en})',
  'Complaint closed': 'شکایت بند ہو گئی',
  'The complaint has been re-opened.': 'شکایت دوبارہ کھول دی گئی ہے۔',
  'The engineer will come again.': 'انجینئر دوبارہ آئے گا۔',
  'Complaint re-opened': 'شکایت دوبارہ کھولی گئی',
  'The vendor sent the complaint back{n1}': 'وینڈر نے شکایت واپس بھیج دی{n1}',
  'Complaint sent back': 'شکایت واپس بھیج دی گئی',
  'IndianOil will do this work itself.': 'یہ کام IndianOil خود کرے گا۔',
  'I will keep you posted.': 'میں آپ کو خبر دیتا رہوں گا۔',
  "IndianOil's system closed this complaint.": 'IndianOil کے سسٹم نے یہ شکایت بند کر دی۔',
  'Tell me if the problem is still there.': 'اگر مسئلہ ابھی بھی ہے تو مجھے بتائیں۔',
  'Complaint closed by the system': 'سسٹم نے شکایت بند کر دی',
  'Done, we are taking it up now.': 'ٹھیک ہے، ہم اسے ابھی دیکھ رہے ہیں۔',
  'We already know about this one.': 'ہمیں اس کے بارے میں پہلے سے معلوم ہے۔',
  'That did not go through just now. Please try again in a little while.':
    'وہ ابھی نہیں ہو سکا۔ براہ کرم تھوڑی دیر میں دوبارہ کوشش کریں۔',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'میں نے کارڈ مشین کمپنی کو یاد دہانی کی ای میل بھیج دی ہے۔ آپ کاپی میں ہیں۔',
  "I do not have the card machine company's address right now.":
    'ابھی میرے پاس کارڈ مشین کمپنی کا پتہ نہیں ہے۔',
  'I cannot send this e-mail right now. You can send it yourself.':
    'میں ابھی یہ ای میل نہیں بھیج سکتا۔ آپ اسے خود بھیج سکتے ہیں۔',
  'Noted that you reminded the card machine company. I will keep following it.':
    'نوٹ کر لیا کہ آپ نے کارڈ مشین کمپنی کو یاد دلایا۔ میں اسے دیکھتا رہوں گا۔',
  'Card machine': 'کارڈ مشین',
  Automation: 'آٹومیشن',
  'Other facility': 'دوسری سہولت',
  'Card (swipe) machine, paper roll, card money': 'کارڈ (سوائپ) مشین، پیپر رول، کارڈ کے پیسے',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'آٹومیشن، BOS کمپیوٹر، ٹینک پروب (ATG)، UPS، راؤٹر',
  'Dispenser meter, nozzle, motor, display, hose': 'ڈسپنسر میٹر، نوزل، موٹر، ڈسپلے، ہوز',
  'Tank, pipeline, high mast, hoarding, lights': 'ٹینک، پائپ لائن، ہائی ماسٹ، ہورڈنگ، لائٹیں',
  'Card machine vendor': 'کارڈ مشین وینڈر',
  'Automation vendor': 'آٹومیشن وینڈر',
  'Dispenser company engineer': 'ڈسپنسر کمپنی کا انجینئر',
  'IndianOil contractor': 'IndianOil کا ٹھیکیدار',
  'Card machine fault': 'کارڈ مشین کی خرابی',
  'Paper roll': 'پیپر رول',
  'Money, changes or help': 'پیسے، تبدیلی یا مدد',
  'Fleet card (XTRAPOWER)': 'فلیٹ کارڈ (XTRAPOWER)',
  'Card machine not working': 'کارڈ مشین کام نہیں کر رہی',
  'Card machine charger problem': 'کارڈ مشین کے چارجر کا مسئلہ',
  'Card machine screen problem': 'کارڈ مشین کی اسکرین کا مسئلہ',
  'Card machine buttons not working': 'کارڈ مشین کے بٹن کام نہیں کر رہے',
  'Card machine broken': 'کارڈ مشین ٹوٹ گئی',
  'Card machine not getting network': 'کارڈ مشین کو نیٹ ورک نہیں مل رہا',
  'Cards not being accepted': 'کارڈ قبول نہیں ہو رہے',
  'Card machine slip not printing': 'کارڈ مشین کی پرچی پرنٹ نہیں ہو رہی',
  'Card machine software problem': 'کارڈ مشین کے سافٹ ویئر کا مسئلہ',
  'Card machine locked': 'کارڈ مشین لاک ہو گئی',
  'Paper roll stuck or print faint': 'پیپر رول پھنس گیا ہے یا پرنٹ ہلکا آ رہا ہے',
  'Card machine charger or accessories lost': 'کارڈ مشین کا چارجر یا لوازمات کھو گئے',
  'Card machine broken or stolen': 'کارڈ مشین ٹوٹ گئی یا چوری ہو گئی',
  'Paper rolls needed': 'پیپر رول چاہئیں',
  'Card settlement problem': 'کارڈ سیٹلمنٹ کا مسئلہ',
  'Card money received does not match': 'موصول ہوئے کارڈ کے پیسے میل نہیں کھاتے',
  'A card sale is missing from the settlement': 'سیٹلمنٹ میں کارڈ کی ایک فروخت غائب ہے',
  'Card money not received by the next day': 'کارڈ کے پیسے اگلے دن تک موصول نہیں ہوئے',
  'Change the bank account for card settlement': 'کارڈ سیٹلمنٹ کا بینک اکاؤنٹ بدلیں',
  'Change the registered mobile number': 'رجسٹرڈ موبائل نمبر بدلیں',
  'Change the registered email': 'رجسٹرڈ ای میل بدلیں',
  'Change of ownership': 'مالکانہ حق کی تبدیلی',
  'Training on the card machine': 'کارڈ مشین کی ٹریننگ',
  'Help with the card machine': 'کارڈ مشین میں مدد',
  'XTRAPOWER card activation problem': 'XTRAPOWER کارڈ ایکٹیویشن کا مسئلہ',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER بیچ سیٹلمنٹ کا مسئلہ',
  'XTRAPOWER transaction problem': 'XTRAPOWER ٹرانزیکشن کا مسئلہ',
  'Other XTRAPOWER problem': 'XTRAPOWER کا دوسرا مسئلہ',
  'Dispenser stuck in auto mode': 'ڈسپنسر آٹو موڈ میں پھنس گیا',
  'FCC (automation main unit) not working': 'FCC (آٹومیشن کا مین یونٹ) کام نہیں کر رہا',
  'UPS battery backup problem': 'UPS بیٹری بیک اپ کا مسئلہ',
  'Both UPS down': 'دونوں UPS بند ہیں',
  'UPS keeps restarting': 'UPS بار بار ری اسٹارٹ ہو رہا ہے',
  'Price not updating on any dispenser': 'کسی بھی ڈسپنسر پر قیمت اپڈیٹ نہیں ہو رہی',
  'Price on all dispensers differs from automation': 'تمام ڈسپنسر پر قیمت آٹومیشن سے مختلف ہے',
  'Dispenser not giving fuel in auto mode': 'ڈسپنسر آٹو موڈ میں ایندھن نہیں دے رہا',
  'Totaliser reading differs from automation': 'ٹوٹلائزر کی ریڈنگ آٹومیشن سے مختلف ہے',
  'Price not updating on a dispenser': 'ایک ڈسپنسر پر قیمت اپڈیٹ نہیں ہو رہی',
  'Dispenser price differs from automation': 'ڈسپنسر کی قیمت آٹومیشن سے مختلف ہے',
  'Probe not working on any tank': 'کسی بھی ٹینک میں پروب کام نہیں کر رہا',
  'Wrong readings on all tanks': 'تمام ٹینکوں کی ریڈنگ غلط ہے',
  'Wrong tank reading': 'ٹینک کی ریڈنگ غلط ہے',
  'Tank probe not working': 'ٹینک کا پروب کام نہیں کر رہا',
  'ATG works but readings do not reach the BOS computer':
    'ATG کام کرتا ہے مگر ریڈنگ BOS کمپیوٹر تک نہیں پہنچتی',
  'ATG console screen is blank': 'ATG کنسول کی اسکرین خالی ہے',
  'ATG console not working': 'ATG کنسول کام نہیں کر رہا',
  'Automation software not opening': 'آٹومیشن سافٹ ویئر نہیں کھل رہا',
  'BOS computer not working': 'BOS کمپیوٹر کام نہیں کر رہا',
  'FCC communication failure alarm in BOS': 'BOS میں FCC کمیونیکیشن فیل ہونے کا الارم',
  'FCC keeps rebooting': 'FCC بار بار ری بوٹ ہو رہا ہے',
  'Monitor not working': 'مانیٹر کام نہیں کر رہا',
  'Cannot mark testing in automation': 'آٹومیشن میں ٹیسٹنگ کا نشان نہیں لگایا جا سکتا',
  'Internet dongle not working': 'انٹرنیٹ ڈونگل کام نہیں کر رہا',
  'Router not working': 'راؤٹر کام نہیں کر رہا',
  'Totaliser readings on all dispensers differ from automation':
    'تمام ڈسپنسروں کی ٹوٹلائزر ریڈنگ آٹومیشن سے مختلف ہے',
  'Dispenser RFID tag reader with display not connecting':
    'ڈسپنسر کا ڈسپلے والا RFID ٹیگ ریڈر کنیکٹ نہیں ہو رہا',
  'Tanker delivery recorded wrongly': 'ٹینکر ڈیلیوری غلط درج ہو گئی',
  'Invoice not available for the TT receipt entry': 'TT رسید کے اندراج کے لیے انوائس دستیاب نہیں',
  'Hand-held tag reader not working': 'ہینڈ ہیلڈ ٹیگ ریڈر کام نہیں کر رہا',
  'Nozzle tag reader not working': 'نوزل ٹیگ ریڈر کام نہیں کر رہا',
  'Wrong date or time in BOS/FCC': 'BOS/FCC میں غلط تاریخ یا وقت',
  'Wrong master data in automation': 'آٹومیشن میں غلط ماسٹر ڈیٹا',
  'Dispenser totaliser mismatch': 'ڈسپنسر ٹوٹلائزر میں فرق',
  'New tank not connected to automation': 'نیا ٹینک آٹومیشن سے جڑا نہیں ہے',
  'Payment or loyalty not working from automation data':
    'آٹومیشن ڈیٹا سے ادائیگی یا لائلٹی کام نہیں کر رہی',
  'Keyboard not working': 'کی بورڈ کام نہیں کر رہا',
  'Mouse not working': 'ماؤس کام نہیں کر رہا',
  "Data not reaching IndianOil's server": 'ڈیٹا IndianOil کے سرور تک نہیں پہنچ رہا',
  'Thermal printer print not visible': 'تھرمل پرنٹر کی پرنٹنگ نظر نہیں آ رہی',
  'Printer display not working': 'پرنٹر کا ڈسپلے کام نہیں کر رہا',
  'Printer keypad not working': 'پرنٹر کا کی پیڈ کام نہیں کر رہا',
  'Printer paper jammed': 'پرنٹر میں کاغذ پھنس گیا',
  'Printer keeps restarting': 'پرنٹر بار بار ری اسٹارٹ ہو رہا ہے',
  'Thermal printer not working': 'تھرمل پرنٹر کام نہیں کر رہا',
  'One UPS down': 'ایک UPS بند ہے',
  'All dispensers stuck in auto mode': 'تمام ڈسپنسر آٹو موڈ میں پھنس گئے',
  Meter: 'میٹر',
  'Pump and motor': 'پمپ اور موٹر',
  'Reading and display': 'ریڈنگ اور ڈسپلے',
  'Nozzle, hose, printer': 'نوزل، ہوز، پرنٹر',
  Vigilance: 'ویجیلنس',
  'Excess delivery': 'زائد ڈیلیوری',
  'Short delivery': 'کم ڈیلیوری',
  'Slow delivery': 'سست ڈیلیوری',
  'Meter variation': 'میٹر ویری ایشن',
  'Leak from the meter dome seal': 'میٹر ڈوم سیل سے لیکیج',
  'Leak at the meter inlet': 'میٹر کے ان لیٹ پر لیکیج',
  'Re-calibration needed': 'دوبارہ کیلیبریشن ضروری ہے',
  'Meter O-ring swollen': 'میٹر کا او رنگ پھول گیا',
  'Other meter problem': 'میٹر کا دوسرا مسئلہ',
  'Pump not drawing fuel': 'پمپ ایندھن نہیں کھینچ رہا',
  'Inlet filter clogged': 'ان لیٹ فلٹر بند ہو گیا',
  'Pump rotor jammed': 'پمپ کا روٹر جام ہو گیا',
  'Pump bush worn out': 'پمپ کی بش گھس گئی',
  'Carbon blades worn out': 'کاربن بلیڈ گھس گئے',
  'Strange noise from the pump': 'پمپ سے عجیب آواز آ رہی ہے',
  'Leak from the filter cover': 'فلٹر کے کور سے لیکیج',
  'Micro switch problem': 'مائیکرو سوئچ کا مسئلہ',
  'Toggle switch problem': 'ٹوگل سوئچ کا مسئلہ',
  '2T dosing pump problem': '2T ڈوزنگ پمپ کا مسئلہ',
  'Fuel overflowing through the vent': 'ویںٹ سے ایندھن اوور فلو ہو رہا ہے',
  'Water entered the motor': 'موٹر میں پانی چلا گیا',
  'Motor burnt': 'موٹر جل گئی',
  'Motor overheating': 'موٹر زیادہ گرم ہو رہی ہے',
  'Relay failure': 'ریلے فیل ہو گیا',
  'MCB problem or tripping': 'MCB کا مسئلہ یا ٹرپ ہونا',
  'Other pump unit problem': 'پمپ یونٹ کا دوسرا مسئلہ',
  'Decimal point jumping on the display': 'ڈسپلے پر اعشاریہ کا نشان اچھل رہا ہے',
  'Register display not working': 'رجسٹر ڈسپلے کام نہیں کر رہا',
  'Register card failure': 'رجسٹر کارڈ فیل ہو گیا',
  'Totaliser not working': 'ٹوٹلائزر کام نہیں کر رہا',
  'Short circuit': 'شارٹ سرکٹ',
  'Motherboard failure': 'مدر بورڈ فیل ہو گیا',
  'Other register problem': 'رجسٹر کا دوسرا مسئلہ',
  'Nozzle trigger hard to press': 'نوزل کا ٹریگر دبانے میں سخت ہے',
  'Auto nozzle problem': 'آٹو نوزل کا مسئلہ',
  'Nozzle or spout leaking': 'نوزل یا اسپاؤٹ سے لیکیج',
  'Spout damaged': 'اسپاؤٹ ٹوٹ گیا',
  'Auto cut-off not working': 'آٹو کٹ آف کام نہیں کر رہا',
  'Breakaway coupling problem': 'بریک اوے کپلنگ کا مسئلہ',
  'Hose pipe damaged': 'ہوز پائپ خراب ہو گیا',
  'Other nozzle or hose problem': 'نوزل یا ہوز کا دوسرا مسئلہ',
  'Dispenser printer not working': 'ڈسپنسر کا پرنٹر کام نہیں کر رہا',
  'Print button not working': 'پرنٹ بٹن کام نہیں کر رہا',
  'Dispenser printer paper jammed': 'ڈسپنسر کے پرنٹر میں کاغذ پھنس گیا',
  'Print not visible on paper': 'کاغذ پر پرنٹ نظر نہیں آ رہا',
  'Printout incomplete or wrong': 'پرنٹ ادھورا یا غلط ہے',
  'Pump inspection by vigilance or QRC': 'ویجیلنس یا QRC کی طرف سے پیٹرول پمپ کا معائنہ',
  'Civil or electrical work for automation': 'آٹومیشن کے لیے سول یا الیکٹریکل کام',
  'Dispenser electrical or pipeline': 'ڈسپنسر کی بجلی یا پائپ لائن',
  'High mast': 'ہائی ماسٹ',
  Hoarding: 'ہورڈنگ',
  'Monolith or unipole': 'مونولتھ یا یونی پول',
  Pipeline: 'پائپ لائن',
  'Storage tank': 'اسٹوریج ٹینک',
  'CNG maintenance work': 'CNG کی دیکھ بھال کا کام',
  'Dispenser electrical fault': 'ڈسپنسر کی بجلی کی خرابی',
  'Dispenser pipeline fault': 'ڈسپنسر کی پائپ لائن کی خرابی',
  'Other dispenser problem': 'ڈسپنسر کا دوسرا مسئلہ',
  'High mast panel damaged': 'ہائی ماسٹ کا پینل ٹوٹ گیا ہے',
  'Other high mast problem': 'ہائی ماسٹ کا دوسرا مسئلہ',
  'Hoarding structure damaged': 'ہورڈنگ کا ڈھانچہ ٹوٹ گیا ہے',
  'Hoarding lights faulty': 'ہورڈنگ کی لائٹیں خراب ہیں',
  'Other hoarding problem': 'ہورڈنگ کا دوسرا مسئلہ',
  'Monolith lights not working': 'مونولتھ کی لائٹیں کام نہیں کر رہیں',
  'Monolith vinyl faded': 'مونولتھ کا وینائل پھیکا پڑ گیا ہے',
  'Monolith panels damaged': 'مونولتھ کے پینل ٹوٹ گئے ہیں',
  'Monolith granite pedestal damaged': 'مونولتھ کا گرینائٹ کا چبوترہ ٹوٹ گیا ہے',
  'Other monolith problem': 'مونولتھ کا دوسرا مسئلہ',
  'Product pipeline leaking': 'پروڈکٹ پائپ لائن لیک کر رہی ہے',
  'Pipeline not drawing fuel': 'پائپ لائن ایندھن نہیں کھینچ رہی',
  'Check valve faulty': 'چیک والو خراب ہے',
  'Other pipeline problem': 'پائپ لائن کا دوسرا مسئلہ',
  'Water entering the tank': 'ٹینک میں پانی آ رہا ہے',
  'Camlock coupling missing': 'کیم لاک کپلنگ غائب ہے',
  'Camlock coupling leaking': 'کیم لاک کپلنگ لیک کر رہی ہے',
  'Earthing or bonding faulty': 'ارتھنگ یا بانڈنگ خراب ہے',
  'Vent pipe choked': 'وینٹ پائپ بند ہے',
  'Manhole chambers damaged': 'مین ہول چیمبر ٹوٹ گئے ہیں',
  'Other tank problem': 'ٹینک کا دوسرا مسئلہ',
  'Another fuel': 'دوسرا ایندھن',
  'Complaint filed': 'شکایت درج کر دی گئی',
  'Engineer assigned': 'انجینئر مقرر کر دیا گیا',
  'Engineer says fixed': 'انجینئر کہتا ہے ٹھیک ہو گیا',
  'I am asking a few things': 'میں کچھ باتیں پوچھ رہا ہوں',
  'Waiting for your yes': 'آپ کی جی ہاں کا انتظار ہے',
  'Filing the complaint': 'شکایت درج کی جا رہی ہے',
  'Filed, waiting for an engineer': 'درج ہو گئی، انجینئر کا انتظار ہے',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil نے منظور کر لیا، انجینئر کا انتظار ہے',
  'Engineer says it is fixed': 'انجینئر کہتا ہے یہ ٹھیک ہو گیا ہے',
  'Sending your answer': 'آپ کا جواب بھیجا جا رہا ہے',
  'Re-opened, the engineer will come again': 'دوبارہ کھولا گیا، انجینئر پھر آئے گا',
  'Sent back by the vendor, our team is looking': 'وینڈر نے واپس بھیج دیا، ہماری ٹیم دیکھ رہی ہے',
  'IndianOil will do this itself': 'IndianOil یہ خود کرے گا',
  'Closed by the system': 'سسٹم نے بند کر دیا',
  'You left it': 'آپ نے اسے چھوڑ دیا',
  'Your yes ran out, not filed': 'آپ کی جی ہاں کی مدت ختم ہو گئی، درج نہیں ہوئی',
  'Could not be filed, our team is looking': 'درج نہیں ہو سکی، ہماری ٹیم دیکھ رہی ہے',
  'Checking whether it was filed': 'جانچ ہو رہی ہے کہ درج ہوئی یا نہیں',
  'Already filed': 'پہلے ہی درج ہو چکی ہے',
  'Checking where it stands': 'دیکھ رہے ہیں کہ بات کہاں تک پہنچی',
  'Dispensers and automation': 'ڈسپنسر اور آٹومیشن',
  'Tanks, probes and ATG': 'ٹینک، پروب اور ATG',
  'Computer, UPS, internet, printer': 'کمپیوٹر، UPS، انٹرنیٹ، پرنٹر',
  'Wrong data or readings': 'غلط ڈیٹا یا ریڈنگ',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ٹیسٹ رن: فارم بھرا اور جانچا گیا، سب ٹھیک ہے، لیکن ابھی IndianOil کو نہیں بھیجا گیا',
  'What is the problem with?': 'مسئلہ کس چیز کے ساتھ ہے؟',
  'Which card machine?': 'کون سی کارڈ مشین؟',
  'Which dispenser?': 'کون سا ڈسپنسر؟',
  'Which tank?': 'کون سا ٹینک؟',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ٹینک میں پروڈکٹ ڈپ کتنا ہے؟ ڈپ راڈ سے ناپ کر بتائیں (mm میں)۔',
  'And the water dip? (in mm, 0 if there is no water)': 'اور پانی کا ڈپ؟ (mm میں، پانی نہ ہو تو 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'اس ڈسپنسر میں کل کتنے نوزل ہیں؟ (نمبر لکھیں)',
  'How many nozzles are not working?': 'کتنے نوزل کام نہیں کر رہے؟',
  'Has this stopped sales?': 'کیا اس کی وجہ سے فروخت رک گئی ہے؟',
  'Which fuel is not being sold? (pick one or more)':
    'کون سا ایندھن نہیں بک رہا؟ (ایک یا زیادہ منتخب کریں)',
  'How many dispensers are closed?': 'کتنے ڈسپنسر بند ہیں؟',
  'Send it for me': 'میری طرف سے بھیج دیں',
  'Your e-mail is copied in': 'آپ کو ای میل کی کاپی میں رکھا گیا ہے',
  "I'll send it myself": 'میں خود بھیجوں گا',
  'I write the mail, you just send it': 'ای میل میں لکھوں گا، آپ بس بھیج دیں',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ہماری ای میل شاید جا چکی ہو: میل سرور نے جواب نہیں دیا۔ آپ کاپی میں ہیں، اس لیے پہلے اپنا ان باکس دیکھیں۔ اگر وہاں نہ ہو تو خود بھیجیں؛ میں اسے آپ کے لیے لکھ دوں گا۔',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ہم ابھی ای میل نہیں بھیج سکے۔ آپ خود بھیج سکتے ہیں؛ میں اسے آپ کے لیے لکھ دوں گا۔',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil کا کہنا ہے کہ پہلے کارڈ مشین کمپنی کو اس بارے میں ای میل بھیجی جائے۔ اسے کیسے بھیجا جائے؟',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'پوری ای میل نیچے ہے۔ بھیجنے کے بعد مجھے بتائیں: کیا آپ نے بھیج دی ہے؟',
  'Yes, sent today': 'جی ہاں، آج بھیجی',
  'Yes, on another day': 'جی ہاں، کسی اور دن بھیجی',
  'Which day did you send it?': 'آپ نے کس دن بھیجی تھی؟',
  Yesterday: 'گزشتہ کل',
  'How many nozzles are closed in all?': 'کل ملا کر کتنے نوزل بند ہیں؟',
  'What should change?': 'کیا بدلنا چاہیے؟',
  'Add something': 'کچھ شامل کریں',
  'What should I add? Write it here.': 'کیا شامل کروں؟ یہاں لکھیں۔',
  'What is still wrong?': 'ابھی کیا خرابی باقی ہے؟',
  'Same problem again': 'وہی مسئلہ دوبارہ',
  'Better, but not fully fixed': 'بہتر ہے، لیکن پوری طرح ٹھیک نہیں ہوا',
  'No engineer came': 'کوئی انجینئر نہیں آیا',
  'File a new one anyway': 'پھر بھی نئی درج کریں',
  'Leave it': 'رہنے دیں',
  'Yes, reopen it': 'جی ہاں، دوبارہ کھولیں',
  'I will file the same complaint again, with the same details':
    'میں وہی شکایت انہی تفصیلات کے ساتھ دوبارہ درج کروں گا',
  'IndianOil will be told it is not fixed': 'IndianOil کو بتایا جائے گا کہ یہ ٹھیک نہیں ہوا',
  'No, leave it': 'نہیں، رہنے دیں',
  'Remind the card-machine company': 'کارڈ مشین کمپنی کو یاد دہانی بھیجیں',
  'Tell us': 'ہمیں بتائیں',
  "I'll wait": 'میں انتظار کروں گا',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ہماری یاد دہانی کی ای میل شاید پہلے ہی جا چکی ہے: میل سرور نے جواب نہیں دیا۔ آپ کاپی میں ہیں، اس لیے پہلے اپنا ان باکس دیکھیں۔ اگر وہاں نہ ہو تو خود بھیج دیں؛ میں آپ کے لیے لکھ دوں گا۔',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ہم ابھی یاد دہانی کی ای میل نہیں بھیج سکے۔ آپ خود بھیج سکتے ہیں؛ میں آپ کے لیے لکھ دوں گا۔',
  'How should the reminder e-mail to the card machine company be sent?':
    'کارڈ مشین کمپنی کو یاد دہانی کی ای میل کیسے بھیجی جائے؟',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'یاد دہانی کی ای میل نیچے ہے۔ بھیجنے کے بعد مجھے بتائیں: کیا آپ نے بھیج دی؟',
  'Yes, I sent it': 'جی ہاں، میں نے بھیج دی',
  'Checking your machines…': 'آپ کی مشینیں جانچ رہے ہیں…',
  'What is wrong?': 'کیا خرابی ہے؟',
  'Something else': 'کچھ اور',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'انجینئر کا کہنا ہے کہ {n1} ({en}){n3} ٹھیک ہو گیا ہے، اور آپ نے ابھی تصدیق نہیں کی۔ کیا یہ اب بھی کام نہیں کر رہا؟',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'شکایت{num} ({en}) پر {days} دن سے کوئی پیش رفت نہیں ہوئی۔ IndianOil پر یہ اب بھی اس حالت میں دکھائی دے رہی ہے: {en2}۔',
  'Attach a photo of a cancelled cheque': 'منسوخ شدہ چیک کی تصویر لگائیں',
  'Attach a screenshot or photo of the missing transaction':
    'غائب ٹرانزیکشن کا اسکرین شاٹ یا تصویر لگائیں',
  ' {eta} hours promised.': ' {eta} گھنٹے کا وعدہ کیا گیا ہے۔',
  'Engineer {name} is on it.{en}': 'انجینئر {name} اس پر کام کر رہے ہیں۔{en}',
  'Already filed, number {number}': 'پہلے ہی درج ہے، نمبر {number}',
  'Not fixed, so it was filed again': 'ٹھیک نہیں ہوا، اس لیے دوبارہ درج کیا گیا',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'خوشخبری: Kavach Shuruaat کی فیس ہٹا دی گئی ہے، اور آپ ہماری خدمات استعمال کر سکتے ہیں۔ یہ محدود وقت کے لیے خاص سیل ہے، اس لیے یہاں اپنے سوال بے جھجک پوچھیں۔ کچھ بھی ادا کرنا نہیں ہے۔',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat کی فیس ہٹا دی گئی ہے',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'ادائیگی موصول ہو گئی، شکریہ۔ آپ کا Kavach Shuruaat پلان {day} تک چالو ہے۔ اب اپنا پہلا سوال پوچھیں۔',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}، Kavach Shuruaat میں خوش آمدید۔\n\nپیٹرول پمپ کھولنے کے بارے میں یہاں کوئی بھی سوال پوچھیں: زمین، فاصلے کے اصول، لائسنس، ڈیلر کا انتخاب، تعمیر اور شروعات۔ جواب تیل کمپنیوں اور حکومت کی سرکاری رول بکس سے آتے ہیں۔ یہ عمومی رہنمائی ہے، منظوری نہیں: فیصلہ تیل کمپنی، PESO اور ہائی وے اتھارٹی کرتی ہیں۔\n\nخاص سیل چل رہی ہے: Kavach Shuruaat محدود وقت کے لیے مفت ہے۔ کچھ بھی ادا کرنا نہیں ہے، اور آپ ابھی پوچھنا شروع کر سکتے ہیں۔',
  ' If it has not reached you, you can ask for it again from the app.':
    ' اگر یہ آپ تک نہیں پہنچا تو آپ ایپ سے دوبارہ منگوا سکتے ہیں۔',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}، Kavach Shuruaat میں خوش آمدید۔\n\nپیٹرول پمپ کھولنے کے بارے میں یہاں کوئی بھی سوال پوچھیں: زمین، فاصلے کے اصول، لائسنس، ڈیلر کا انتخاب، تعمیر اور شروعات۔ جواب تیل کمپنیوں اور حکومت کی سرکاری رول بکس سے آتے ہیں۔ یہ عمومی رہنمائی ہے، منظوری نہیں: فیصلہ تیل کمپنی، PESO اور ہائی وے اتھارٹی کرتی ہیں۔\n\nپلان ماہانہ ہے، اور پہلی ادائیگی ہوتے ہی شروع ہو جاتا ہے۔ ادائیگی کی تفصیل آپ کے WhatsApp اور SMS پر بھیج دی گئی ہے۔{en}',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'یاد دہانی — ہمیں آپ کی پچھلی معائنہ رپورٹ ابھی تک نہیں ملی۔ اس کے بغیر آپ کی اسٹاک ویری ایشن شیٹ نہیں بن سکتی، اور آپ کی خدمات اس کے بعد ہی شروع ہوں گی۔\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'آپ کی اسٹاک ویری ایشن شیٹ بنانے کے لیے ہمیں آپ کی پچھلی معائنہ رپورٹ چاہیے — وہ کاغذ جو HPCL کے افسر نے پیٹرول پمپ کے پچھلے معائنہ کے بعد آپ کو دیا تھا۔\n{en}\n{en2}\nآپ کی خدمات رپورٹ آنے کے بعد ہی شروع ہوں گی۔',
  'Tanker paper expired': 'ٹینکر کے کاغذات ایکسپائر ہو گئے',
  'Tanker papers running out': 'ٹینکر کے کاغذات ختم ہونے والے ہیں',
  '…and {hidden} more.': '…اور {hidden} مزید۔',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'براہ کرم جلد اسے رینیو کروائیں۔ جب IndianOil Partners پر نئی تاریخ آ جائے گی تو ہمیں اگلے دن نظر آ جائے گی۔',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'براہ کرم وقت پر رینیو کروائیں۔ جب IndianOil Partners پر نئی تاریخ آ جائے گی تو ہمیں اگلے دن نظر آ جائے گی۔',
  'We have the density for tanker {truck}.': 'ہمارے پاس ٹینکر {truck} کی کثافت موجود ہے۔',
  'We have the density for the new tanker.': 'ہمارے پاس نئے ٹینکر کی کثافت موجود ہے۔',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'اب سے {n1} گھنٹے بعد ({START_IN_MINUTES} منٹ میں شروع ہو گا)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'آدھار نمبر 12 ہندسوں کا ہوتا ہے۔ براہ کرم پورا نمبر دوبارہ لکھیں۔',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 ہندسوں کا موبائل نمبر لکھیں، جیسے 9876543210۔',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'تاریخ پیدائش 15/08/1990 کی طرح لکھیں، یا اوپر سے منتخب کریں۔',
  'Type the full e-mail, e.g. name@gmail.com.': 'پوری ای میل لکھیں، جیسے name@gmail.com۔',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'کام کے وقت موجود شخص کی عمر 18 سال یا اس سے زیادہ ہونی چاہیے۔ براہ کرم صحیح تاریخ پیدائش لکھیں۔',
  'That photo did not work ({n1}). Please send it again.':
    'وہ تصویر کام نہیں آئی ({n1})۔ براہ کرم دوبارہ بھیجیں۔',
  'Work permit': 'ورک پرمٹ',
  'Check the permit details': 'پرمٹ کی تفصیل جانچیں',
  'Permit {number} issued': 'پرمٹ {number} جاری ہو گیا',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'انجینئر کی کمپنی کا وینڈر کوڈ بھیجیں (10 ہندسوں کا نمبر، یہ انجینئر کے پاس ہوتا ہے)۔',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS پر اس کوڈ والی کوئی کمپنی نہیں ہے۔ انجینئر سے دوبارہ پوچھ کر بھیجیں۔',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'انجینئر کیا کام کرے گا؟ اپنے الفاظ میں لکھیں، جیسے "ڈسپنسر 2 کی مرمت"۔',
  'Which of these is the work?': 'ان میں سے کون سا کام ہے؟',
  'Which complaint is this work for?': 'یہ کام کس شکایت کے لیے ہے؟',
  'Which engineer has come?': 'کون سا انجینئر آیا ہے؟',
  'Who from the pump will be present during the work?':
    'کام کے دوران پیٹرول پمپ کی طرف سے کون موجود رہے گا؟',
  'Is there a work order number? Type it, or tap "None".':
    'کیا ورک آرڈر نمبر ہے؟ اسے لکھیں، یا "کوئی نہیں" دبائیں۔',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'ہم انجینئر کا اجازت نامہ بناتے ہیں اور جمع کرتے ہیں — آپ کو کچھ سائن نہیں کرنا۔ یہ کس لیٹر ہیڈ پر ہو؟ (آپ ایک بار چنیں گے)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'اپنے لیٹر ہیڈ کی ایک خالی شیٹ کی سیدھی اور صاف تصویر بھیجیں (پورا صفحہ)۔',
  'Type the full name of the person who will be present.': 'موجود رہنے والے شخص کا پورا نام لکھیں۔',
  'Their mobile number?': 'ان کا موبائل نمبر؟',
  'Their date of birth?': 'ان کی تاریخ پیدائش؟',
  'Male or female?': 'مرد یا عورت؟',
  'Their e-mail?': 'ان کی ای میل؟',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'ان کا آدھار نمبر (12 ہندسے)۔ یہ صرف انہیں SDMS پر شامل کرنے کے لیے استعمال ہوتا ہے۔',
  "Is the engineer's work finished?": 'کیا انجینئر کا کام مکمل ہو گیا ہے؟',
  'Send a photo of your letterhead once and every letter is made on it.':
    'اپنے لیٹر ہیڈ کی تصویر ایک بار بھیجیں اور ہر خط اسی پر بنایا جائے گا۔',
  "{name}'s SDMS validity ended on {till}.": '{name} کی SDMS کی میعاد {till} کو ختم ہو گئی تھی۔',
  'Show more names': 'مزید نام دکھائیں',
  "Something else — I'll type it": 'کچھ اور — میں خود لکھوں گا',
  'Not for a complaint': 'کسی شکایت کے لیے نہیں',
  '{name} — extend by 1 year': '{name} — 1 سال بڑھائیں',
  'Someone else will be there': 'کوئی اور موجود ہو گا',
  Male: 'مرد',
  Female: 'عورت',
  "MDG's letterhead (with the pump's name and code)":
    'MDG کا لیٹر ہیڈ (پیٹرول پمپ کے نام اور کوڈ کے ساتھ)',
  "I'll send a photo of a blank letterhead sheet": 'میں خالی لیٹر ہیڈ شیٹ کی تصویر بھیجوں گا',
  'Yes, work is done': 'جی ہاں، کام ہو گیا',
  'Needs more time': 'مزید وقت چاہیے',
  Company: 'کمپنی',
  Engineer: 'انجینئر',
  Work: 'کام',
  'From the pump': 'پیٹرول پمپ کی طرف سے',
  'Work order': 'ورک آرڈر',
  'A few things are needed for the permit.': 'پرمٹ کے لیے کچھ چیزیں درکار ہیں۔',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS پر کمپنی اور اس کے انجینئروں کو دیکھ رہے ہیں — ایک دو منٹ لگیں گے۔',
  'If all is right, tap "Issue permit".': 'اگر سب ٹھیک ہے تو "Issue permit" دبائیں۔',
  'Issuing the permit on SDMS…': 'SDMS پر پرمٹ جاری کیا جا رہا ہے…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'پرمٹ {n} جاری ہو گیا ہے — {till} تک جائز ہے۔ PDF نیچے ہے؛ انجینئر کو دکھائیں۔',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'یہ ایک ٹیسٹ تھا: فارم بھرا اور جانچا گیا، لیکن SDMS پر جمع نہیں کیا گیا۔',
  'The permit could not be issued. We are looking into it and will tell you.':
    'پرمٹ جاری نہیں ہو سکا۔ ہم اسے دیکھ رہے ہیں اور آپ کو بتائیں گے۔',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'پرمٹ بھیجا گیا مگر SDMS کا جواب کھو گیا۔ ٹیم جانچے گی — یہ دو بار نہیں بھیجا جائے گا۔',
  'Closing the permit on SDMS…': 'SDMS پر پرمٹ بند کیا جا رہا ہے…',
  'Permit {n} is closed.': 'پرمٹ {n} بند ہو گیا ہے۔',
  'Okay, no permit was issued.': 'ٹھیک ہے، کوئی پرمٹ جاری نہیں ہوا۔',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'آپ کی جی ہاں کے 30 منٹ کے اندر پرمٹ جاری نہیں ہو سکا۔ اگر اب بھی ضرورت ہو تو دوبارہ مانگیں۔',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'پرمٹ {n} کا وقت ختم ہو گیا ہے۔ کام ہو جائے تو ہمیں بتائیں، ہم اسے بند کر دیں گے۔',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS پر پرمٹ بند نہیں ہو سکا۔ ہم اسے دیکھ رہے ہیں — آپ دوبارہ "Yes, work is done" دبا سکتے ہیں۔',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS نے کمپنی کی تفصیل نہیں دی۔ ہم اسے دیکھ رہے ہیں — اگر ضروری ہو تو پرمٹ خود SDMS پر جاری کریں۔',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'اس کمپنی کا کوئی انجینئر ابھی SDMS پر درست نہیں ہے۔ کمپنی کو اپنا انجینئر SDMS پر شامل کرنا ہوگا — ہمیں بھی بتایا گیا ہے۔',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'یہ آپ کی ہر سروس کے لیے ایک مختصر ویڈیو ہے، اور وہ جملے ہیں جو آپ اس چیٹ میں پوچھنے کے لیے استعمال کر سکتے ہیں۔ ایک دیکھیں تو ✓ ملے گا۔',
  'Your videos': 'آپ کی ویڈیوز',
  'SUPPLY IS STOPPED': 'سپلائی بند ہے',
  'RO SUPPLY STATUS': 'RO سپلائی کی حالت',
  'PENDING WORK': 'باقی کام',
  '{n1} NOT CLEAR': '{n1} صاف نہیں',
  'ALL CLEAR': 'سب صاف',
  'STATUS UNCLEAR': 'حالت واضح نہیں',
  'TANKER DENSITY': 'ٹینکر کثافت',
  'TANKER NUMBER': 'ٹینکر نمبر',
  INVOICE: 'انوائس',
  DENSITY: 'کثافت',
  'WATER INGRESS TESTING': 'پانی داخل ہونے کی جانچ',
  COMPLIANCE: 'تعمیل',
  'WINDOWS RECORDED': 'درج وقفے',
  'OPERATING HOURS': 'کام کے اوقات',
  'LAST CHECKED': 'آخری جانچ',
  'TIME SLOT': 'وقت کا وقفہ',
  'WATER INGRESS': 'پانی کا داخلہ',
  'UPDATED ON': 'تازہ کاری کی تاریخ',
  'SHORT {n}': '{n} کم',
  SHORT: 'کم',
  'ON PORTAL': 'پورٹل پر',
  'EMERGENCY NUMBERS': 'ہنگامی نمبر',
  FILED: 'فائل ہو گیا',
  'Add your manager': 'اپنا مینیجر شامل کریں',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'آپ کی ٹیم میں نام، موبائل نمبر اور عارضی پاس ورڈ کے ساتھ اپنا مینیجر شامل کریں؛ پہلے سائن ان پر انہیں اپنا پاس ورڈ خود چننا ہوتا ہے۔ ایک پیٹرول پمپ کے ایک سے زیادہ مینیجر ہو سکتے ہیں۔',
  'Adding your manager': 'آپ کا مینیجر شامل کیا جا رہا ہے',
  'Settings, then Your team': 'سیٹنگز، پھر آپ کی ٹیم',
  'Name, mobile, temporary password': 'نام، موبائل، عارضی پاس ورڈ',
  'The manager signs in': 'مینیجر لاگ ان کرتا ہے',
  'Choosing a new password': 'نیا پاس ورڈ چننا',
  'The manager chat': 'مینیجر کی چیٹ',
  'More than one manager': 'ایک سے زیادہ مینیجر',
  'Any question': 'کوئی بھی سوال',
  'How Dealer Kavach works': 'Dealer Kavach کیسے کام کرتا ہے',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'روزمرہ کی ایپ کا تعارف: آج کا صفحہ، تینوں بٹن، ہماری ٹیم کے ساتھ آپ کی چیٹ اور سیٹ اپ کی پٹی، سوال پوچھنا، تصویر بھیجیں بٹن، رپورٹ کا بٹن، رپورٹیں بٹن، سیٹنگز، اور پارٹنر کو شامل کرنا۔',
  Welcome: 'خوش آمدید',
  'The app opens on Today': 'ایپ آج کے صفحے پر کھلتی ہے',
  'The three buttons at the bottom': 'نیچے کے تین بٹن',
  'Chat: straight to our team': 'چیٹ: سیدھا ہماری ٹیم سے',
  'The strip at the top and the setup video': 'اوپر کی پٹی اور سیٹ اپ ویڈیو',
  'Type or speak': 'لکھیں یا بولیں',
  'When you need a person, and where your question stands':
    'جب آپ کو کسی شخص کی ضرورت ہو، اور آپ کا سوال کہاں تک پہنچا',
  'When MDG asks you for something': 'جب MDG آپ سے کچھ مانگتی ہے',
  'The report button': 'رپورٹ کا بٹن',
  'The Reports button and your pump today': 'رپورٹیں بٹن اور آج آپ کا پیٹرول پمپ',
  Settings: 'سیٹنگز',
  'Add your partner as another owner': 'اپنے پارٹنر کو دوسرے مالک کے طور پر شامل کریں',
  'Name, mobile and password, then send the invite': 'نام، موبائل اور پاس ورڈ، پھر دعوت بھیجیں',
  'In short': 'مختصر میں',
  'Reports and chat basics': 'رپورٹیں اور چیٹ کی بنیادی باتیں',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'روزمرہ چیٹ کی بنیادی باتیں: رپورٹ کا بٹن، شیئر، پرانی رپورٹیں، آپ کی بھیجی ہوئی تصویریں، تلاش، وائس نوٹ، کیپشن کے ساتھ تصویر یا کاغذ، اور چیٹ کے نام کے نیچے کی لائن۔',
  'The report button: opens in the app': 'رپورٹ کا بٹن: ایپ میں کھلتی ہے',
  'Share and Close': 'شیئر اور بند کریں',
  'Older reports: the Reports button': 'پرانی رپورٹیں: رپورٹیں بٹن',
  'Photos you sent: media, links and docs': 'آپ کی بھیجی ہوئی تصویریں: میڈیا، لنک اور دستاویزات',
  'Find by a word: Search': 'لفظ سے ڈھونڈیں: تلاش',
  'A voice note: hold the mic': 'وائس نوٹ: مائک دبائے رکھیں',
  'A voice note, hands-free: tap the mic once': 'وائس نوٹ، ہاتھ لگائے بغیر: مائک ایک بار دبائیں',
  'A photo or a paper, with a caption': 'کیپشن کے ساتھ تصویر یا کاغذ',
  'Where your question stands: the line under the name':
    'آپ کا سوال کہاں تک پہنچا: نام کے نیچے کی لائن',
  'If you get stuck, write in the chat': 'اگر آپ پھنس جائیں تو چیٹ میں لکھیں',
  'Getting started with Dealer Kavach': 'Dealer Kavach کے ساتھ شروعات',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store سے انسٹال کریں، ایپ میں اپنا پیٹرول پمپ رجسٹر کریں (نام، موبائل، پاس ورڈ، سائٹ کی قسم، SAP کوڈ، شرائط)، اگر اکاؤنٹ فوراً نہ کھلے تو آپ کو کیا نظر آتا ہے، سائن ان، پاس ورڈ بھول جانے پر کوڈ، اور اطلاعات کی اجازت دینا۔',
  'Just three steps': 'بس تین قدم',
  'Install the app': 'ایپ انسٹال کریں',
  'First time: register': 'پہلی بار: رجسٹر کریں',
  'If the account does not open at once': 'اگر اکاؤنٹ فوراً نہ کھلے',
  'Already registered: sign in': 'پہلے سے رجسٹر ہیں: سائن ان کریں',
  'Forgot your password?': 'پاس ورڈ بھول گئے؟',
  'Press Sign in': 'سائن ان دبائیں',
  'Allow notifications': 'اطلاعات کی اجازت دیں',
  'The app is running': 'ایپ چل رہی ہے',
  'If you need help': 'اگر آپ کو مدد چاہیے',
  'Send your last inspection report': 'اپنی آخری معائنہ رپورٹ بھیجیں',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL پیٹرول پمپ: لاگ ان کے بعد MDG چیٹ میں آخری معائنہ رپورٹ مانگتی ہے۔ کون سا صفحہ، اسے تصویروں یا PDF کی شکل میں کیسے بھیجیں، واپس آ جائے تو کیا کریں، اور سروسز اس کے بعد ہی کیوں شروع ہوتی ہیں',
  'After the HPCL login, MDG asks for the report': 'HPCL لاگ ان کے بعد MDG رپورٹ مانگتی ہے',
  'The paper HPCL’s officer gave you': 'وہ کاغذ جو HPCL کے افسر نے آپ کو دیا',
  'The page with the date, time, meters and tanks': 'وہ صفحہ جس پر تاریخ، وقت، میٹر اور ٹینک ہیں',
  'Send photo, or Choose file for a PDF': 'تصویر بھیجیں، یا PDF کے لیے فائل منتخب کریں',
  'The whole page, a clear photo; + for more pages': 'پورا صفحہ، صاف تصویر؛ مزید صفحوں کے لیے +',
  'Sent, MDG is checking': 'بھیج دیا، MDG جانچ رہی ہے',
  'Not clear? Send it again, then Received': 'صاف نہیں؟ دوبارہ بھیجیں، پھر موصول',
  'The services start only after the report': 'خدمات رپورٹ کے بعد ہی شروع ہوتی ہیں',
  'We remind you; ask anything in the chat': 'ہم یاد دلاتے ہیں؛ چیٹ میں کچھ بھی پوچھیں',
  'Kavach photos': 'Kavach تصویریں',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG چیٹ میں Kavach کام کی تصویر مانگتی ہے: تصویر بھیجیں دبائیں، صاف تصویر لیں، MDG کی ٹیم اسے جانچتی ہے اور اگر کچھ کم ہو تو وجہ کے ساتھ واپس بھیجتی ہے۔',
  'MDG asks for the photo here': 'MDG تصویر یہاں مانگتی ہے',
  'How to take a clear photo': 'صاف تصویر کیسے لیں',
  "MDG's team checks it": 'MDG کی ٹیم اسے جانچتی ہے',
  'If something is missing': 'اگر کچھ کم ہو',
  'Kavach Shuruaat: help with opening a petrol pump': 'Kavach Shuruaat: پیٹرول پمپ کھولنے میں مدد',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "نیا پیٹرول پمپ کھولنے کا ارادہ ہے؟ ایپ حاصل کرنا، 'مجھے پیٹرول پمپ کھولنا ہے' چننا، مختصر فارم، ₹199 + GST ماہانہ پلان (ادائیگی کی تفصیل WhatsApp اور SMS پر)، چیٹ میں کچھ بھی پوچھنا، پلان کا صفحہ، اور Dealer Kavach پر جانا۔",
  'Planning a petrol pump?': 'پیٹرول پمپ کا منصوبہ ہے؟',
  'Get the app': 'ایپ حاصل کریں',
  'Choose on the first screen': 'پہلی اسکرین پر منتخب کریں',
  'The short form': 'مختصر فارم',
  'State, district and a few easy questions': 'ریاست، ضلع اور چند آسان سوال',
  '₹199 + GST a month, details on WhatsApp and SMS': '₹199 + GST ماہانہ، تفصیل WhatsApp اور SMS پر',
  'Get the payment details again': 'ادائیگی کی تفصیل دوبارہ حاصل کریں',
  'Ask anything in the chat': 'چیٹ میں کچھ بھی پوچھیں',
  'Answers based on the rule books': 'جوابات رول بکس کی بنیاد پر',
  'Hindi or English, any time': 'ہندی یا انگریزی، کسی بھی وقت',
  'Your plan page': 'آپ کے پلان کا صفحہ',
  'When the pump opens: Dealer Kavach': 'جب پیٹرول پمپ کھلے: Dealer Kavach',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "نیا پیٹرول پمپ کھولنے کا ارادہ ہے؟ 'مجھے پیٹرول پمپ کھولنا ہے' چننا، مختصر فارم، ₹199 + GST ماہانہ پلان (ادائیگی کی تفصیل WhatsApp اور SMS پر)، چیٹ میں کچھ بھی پوچھنا، پلان کا صفحہ، اور Dealer Kavach پر جانا۔",
  "The manager's first day": 'مینیجر کا پہلا دن',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'نئے مینیجر کے لیے: سائن ان کرنا (رجسٹر نہ کریں)، اپنا پاس ورڈ، آج کا صفحہ، مینیجر چیٹ، رپورٹ کا بٹن، تصویر یا کاغذ بھیجنا، اور سیٹنگز۔',
  'Sign in (do not register)': 'سائن ان کریں (رجسٹر نہ کریں)',
  'Choose your own password': 'اپنا پاس ورڈ خود چنیں',
  'The Today page and the three buttons': 'آج کا صفحہ اور تین بٹن',
  'Your one chat: the Manager chat': 'آپ کی ایک چیٹ: مینیجر چیٹ',
  'When MDG asks for a photo or a paper': 'جب MDG تصویر یا کاغذ مانگے',
  'Settings: account, language, help videos': 'سیٹنگز: اکاؤنٹ، زبان، مدد کی ویڈیوز',
  'How to send MDG your papers and licences': 'MDG کو اپنے کاغذات اور لائسنس کیسے بھیجیں',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG چیٹ میں کاغذ مانگتی ہے: تصویر یا PDF بھیجیں، اور کوئی کاغذ ختم ہونے سے پہلے MDG آپ کو یاد دلاتی ہے',
  'MDG keeps your papers and licences': 'MDG آپ کے کاغذات اور لائسنس سنبھال کر رکھتی ہے',
  'We ask for a paper in the chat': 'ہم چیٹ میں کاغذ مانگتے ہیں',
  'Tap Send photo, take a clear photo': 'تصویر بھیجیں دبائیں، صاف تصویر لیں',
  'Sent, then received': 'بھیجی گئی، پھر موصول ہو گئی',
  'Photo not clear? Send it again': 'تصویر صاف نہیں؟ دوبارہ بھیجیں',
  'We remind you before the date runs out': 'تاریخ ختم ہونے سے پہلے ہم آپ کو یاد دلاتے ہیں',
  'Any question, ask in chat': 'کوئی بھی سوال ہو، چیٹ میں پوچھیں',
  'Payments & receipts: your bills, receipts and GST invoices':
    'ادائیگیاں اور رسیدیں: آپ کے بل، رسیدیں اور GST انوائسز',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ایپ میں آپ کے بل کہاں ہیں: سیٹنگز میں ادائیگیاں اور رسیدیں (صرف مالک کے لیے)، ہر بل کس حالت میں ہے، مکمل ہو چکے بل کی رسید، اور اس کی GST انوائس کھولنا اور ڈاؤن لوڈ کرنا۔',
  'Settings → Payments & receipts (owner only)': 'سیٹنگز ← ادائیگیاں اور رسیدیں (صرف مالک کے لیے)',
  'Your bills and where each one stands': 'آپ کے بل اور ہر بل کس حالت میں ہے',
  'Open a bill that is done: the receipt': 'مکمل ہو چکا بل کھولیں: رسید',
  'The GST invoice and Download': 'GST انوائس اور ڈاؤن لوڈ',
  'If the invoice says it is being prepared': 'اگر انوائس پر لکھا ہو کہ وہ تیار کی جا رہی ہے',
  'Adding a warrior': 'وارئیر شامل کرنا',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'اپنے پیٹرول پمپ پر کام کرنے والے لوگوں (وارئیرز) کو ایپ میں شامل کریں: نام لکھیں، چاہیں تو فون اور کردار لکھیں، پھر محفوظ کریں',
  'Who the warriors are': 'وارئیرز کون ہیں',
  "Type the warrior's name": 'وارئیر کا نام لکھیں',
  'Phone and role (optional)': 'فون اور کردار (اختیاری)',
  'Save the warrior': 'وارئیر کو محفوظ کریں',
  'The warrior is added': 'وارئیر شامل ہو گیا',
  'Adding more warriors': 'مزید وارئیرز شامل کرنا',
  'Giving staff points and submitting them': 'عملے کو پوائنٹس دینا اور انہیں جمع کرانا',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'وارئرز اور پوائنٹس میں: منتخب کریں کہ کام کس نے کیا اور کیا کیا (ہر قطار میں پوائنٹس درج ہیں)، اسے فہرست میں شامل کریں، پھر کاغذی ریکارڈ کی تصویر کے ساتھ جمع کریں۔ جمع ہونے کے بعد پوائنٹس بورڈ میں شامل ہو جاتے ہیں؛ جمع کی ہوئی فہرست ایپ میں بدلی نہیں جا سکتی۔',
  'Open Warriors & points in Settings': 'سیٹنگز میں Warriors & points کھولیں',
  'Give points: who did the work': 'پوائنٹس دیں: کام کس نے کیا',
  'Pick what they did, the points beside each':
    'منتخب کریں کہ انہوں نے کیا کیا، ہر ایک کے ساتھ پوائنٹس',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "جس جس نے کیا، 'Other' کام کی تفصیل، فہرست میں شامل کریں",
  'Pending submission: the list waits': 'جمع ہونا باقی: فہرست انتظار میں رہتی ہے',
  'Final submit, with a photo of the paper record': 'آخری جمع کرانا، کاغذی ریکارڈ کی تصویر کے ساتھ',
  'Points join the board once submitted': 'جمع ہونے کے بعد پوائنٹس بورڈ میں شامل ہوتے ہیں',
  'Why we need your login': 'ہمیں آپ کا لاگ ان کیوں چاہیے',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'بل کا پتہ محفوظ ہوتے ہی چیٹ میں آنے والا لاگ ان باکس: دونوں پورٹلز، SDMS اور IRAS، کا یوزر آئی ڈی اور پاس ورڈ، اور اسے کیسے محفوظ رکھا جاتا ہے۔',
  'Both portal logins': 'دونوں پورٹلز کے لاگ ان',
  'What each portal holds': 'ہر پورٹل میں کیا ہے',
  "MDG's team works for you": 'MDG ٹیم آپ کے لیے کام کرتی ہے',
  'Everything arrives in this chat': 'سب کچھ اسی چیٹ میں آتا ہے',
  'Your password is kept safe': 'آپ کا پاس ورڈ محفوظ رکھا جاتا ہے',
  'The login box': 'لاگ ان باکس',
  'If you change the password': 'اگر آپ پاس ورڈ بدلیں',
  'The portal login box for BPCL and HPCL pumps':
    'BPCL اور HPCL پیٹرول پمپ کے لیے پورٹل لاگ ان باکس',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'بل کے فوراً بعد چیٹ میں آنے والا باکس: BPCL پیٹرول پمپ کے لیے BPCL پورٹل اور BROMA/eConnect، HPCL پیٹرول پمپ کے لیے HPCL پورٹل؛ اسے بھرنا، محفوظ کرنا، اور پاس ورڈ بدلنے پر کیا کرنا ہے۔',
  'Right after the bill, the box arrives in the chat': 'بل کے فوراً بعد باکس چیٹ میں آتا ہے',
  'Which portals: BPCL two, HPCL one': 'کون سے پورٹل: BPCL کے دو، HPCL کا ایک',
  'Fill in the user ID and password, then Save': 'یوزر آئی ڈی اور پاس ورڈ بھریں، پھر محفوظ کریں',
  'Kept safe, never shown in the chat': 'محفوظ رکھا جاتا ہے، چیٹ میں کبھی نہیں دکھایا جاتا',
  'All logins in: the strip moves on': 'تمام لاگ ان آ گئے: پٹی آگے بڑھ جاتی ہے',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL پیٹرول پمپ: پھر پچھلی معائنہ رپورٹ کی تصویر',
  'Password changed? Press Change': 'پاس ورڈ بدل گیا؟ بدلیں دبائیں',
  'Settings: profile, password, language and log out': 'سیٹنگز: پروفائل، پاس ورڈ، زبان اور لاگ آؤٹ',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'سیٹنگز میں کیا ہے اور اسے کیسے استعمال کریں: آپ کا پروفائل، اپنا پاس ورڈ بدلنا، زبان بدلنا، اطلاعات کی قطار (آن، آف، ابھی آن نہیں کی گئی)، ایک سے زیادہ ہوں تو پیٹرول پمپ بدلنا، اور لاگ آؤٹ کرنا۔',
  'Open Settings and see your profile': 'سیٹنگز کھولیں اور اپنی پروفائل دیکھیں',
  'Change your password: Account': 'اپنا پاس ورڈ بدلیں: اکاؤنٹ',
  'Change the language': 'زبان بدلیں',
  'The notifications row': 'اطلاعات کی قطار',
  'More than one pump: Switch pump': 'ایک سے زیادہ پیٹرول پمپ: Switch pump',
  'Log out': 'لاگ آؤٹ',
  'Your setup, step by step': 'آپ کا سیٹ اپ، قدم بہ قدم',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'اس چیٹ میں سیٹ اپ کے پانچ مرحلے: کمپنی، بل کا پتہ، ادائیگی، لاگ ان، شروع۔ بل کا پتہ محفوظ ہوتے ہی بل آ جاتا ہے، اور کوئی چیز ادائیگی کا انتظار نہیں کرتی: لاگ ان کا مرحلہ فوراً کھل جاتا ہے۔ کہیں اٹک گئے؟ ٹیم فون پر آپ کے ساتھ مل کر کوئی بھی مرحلہ بھر دیتی ہے۔',
  'You are registered': 'آپ رجسٹر ہو گئے ہیں',
  'The strip at the top': 'اوپر کی پٹی',
  'Step 1: Company': 'قدم 1: کمپنی',
  'Step 2: Bill address': 'مرحلہ 2: بل کا پتہ',
  'Step 3: Payment': 'مرحلہ 3: ادائیگی',
  'Step 4: Logins': 'مرحلہ 4: لاگ ان',
  'Last step: Start': 'آخری قدم: شروع کریں',
  'If a step waits or you get stuck': 'اگر کوئی قدم رکا ہو یا آپ پھنس جائیں',
  'Credit & DOD: how much to deposit, and by when': 'کریڈٹ اور DOD: کتنا جمع کرنا ہے، اور کب تک',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'جمع کرنے کی رقم اور کب تک: آج کے صفحے پر بقایا کی ٹائل، پھر رپورٹ جس میں رقم، تاریخ، باقی دن اور کریڈٹ کی حد کا دائرہ ہے۔',
  'How much to deposit, and by when': 'کتنا جمع کرنا ہے، اور کب تک',
  'The amount, the date, the days left': 'رقم، تاریخ، باقی دن',
  'Your credit limit: used and left': 'آپ کی کریڈٹ کی حد: استعمال ہوئی اور باقی',
  'Nothing to work out': 'کچھ حساب لگانے کی ضرورت نہیں',
  'To start: your SDMS login': 'شروع کرنے کے لیے: آپ کا SDMS لاگ ان',
  'Ask it like this': 'اس طرح پوچھیں',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'روزانہ فروخت کی رپورٹ (DSR): آج پر فروخت کا ٹائل، ایپ میں کھلنے والی رپورٹ (فروخت، اسٹاک، وصولی، رجسٹر کی اپنی ٹیبل)، چیٹ میں رپورٹ کا بٹن، اور چیٹ میں آپ کیا پوچھ سکتے ہیں۔',
  'The sales tile on Today': 'آج پر فروخت کا ٹائل',
  'The report: sales, stock, received': 'رپورٹ: فروخت، اسٹاک، وصول شدہ',
  "The register's own table": 'رجسٹر کی اپنی ٹیبل',
  'The report button in the chat': 'چیٹ میں رپورٹ کا بٹن',
  'The team does the rest': 'باقی کام ٹیم کرتی ہے',
  'Fuel orders from the chat': 'چیٹ سے فیول آرڈر',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'چیٹ میں ٹینکر لوڈ کا آرڈر دیں اور منسوخ کریں: ہم صرف وہی پوچھتے ہیں جو کم ہو، پورا آرڈر آپ کو لکھ کر سناتے ہیں، اور آپ کی جی ہاں سے پہلے کچھ نہیں لگاتے۔',
  'Order in the chat': 'چیٹ میں آرڈر',
  'We ask only what is missing': 'ہم صرف وہی پوچھتے ہیں جو کم ہے',
  'Your own tanker or a hired one': 'آپ کا اپنا ٹینکر یا کرائے کا',
  'The whole order is written back to you': 'پورا آرڈر آپ کو لکھ کر دکھایا جاتا ہے',
  'Nothing is placed without your yes': 'آپ کی جی ہاں کے بغیر کچھ نہیں لگایا جاتا',
  'After the yes': 'جی ہاں کے بعد',
  'When a load is already in': 'جب لوڈ پہلے سے آ چکا ہو',
  'The tanker number comes to the chat': 'ٹینکر کا نمبر چیٹ میں آتا ہے',
  'Cancelling, the same way': 'منسوخ کرنا، اسی طرح',
  'If the order is refused': 'اگر آرڈر مسترد ہو جائے',
  'Say it like this': 'اس طرح کہیں',
  'Load planner': 'لوڈ پلانر',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'اگلے ٹینکر کا آرڈر کب دیں: آج کے صفحے اور چیٹ کے بٹن سے اگلے ٹینکر کی رپورٹ، کیا آج آرڈر دینا ہے، کون سا ایندھن اور ہر کمپارٹمنٹ میں کتنا جائے گا، آنے والے دنوں کا پلان، اور چیٹ میں پوچھنا۔',
  'When to order the next tanker': 'اگلا ٹینکر کب منگوانا ہے',
  'It goes with the daily sales report': 'یہ روزانہ کی فروخت کی رپورٹ کے ساتھ آتا ہے',
  'The Next tanker button in the chat': 'چیٹ میں اگلا ٹینکر کا بٹن',
  'Order today or not': 'آج آرڈر دینا ہے یا نہیں',
  'Which fuel in each compartment': 'ہر خانے میں کون سا ایندھن',
  'The plan for the coming days': 'آنے والے دنوں کا پلان',
  'Order by it': 'اسی کے مطابق آرڈر دیں',
  'Stock in your tanks': 'آپ کے ٹینکوں میں اسٹاک',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'ایک نئی سروس: پوچھیں کہ آپ کے ٹینکوں میں کتنا ایندھن ہے۔ چیٹ میں ٹینک اسٹاک کا بٹن، ہر ٹینک کے ایندھن اور پانی کے ساتھ رپورٹ، ریڈنگ کا وقت، اور مالک اور مینیجر دونوں پوچھ سکتے ہیں۔',
  'New: stock in your tanks': 'نیا: آپ کے ٹینکوں میں اسٹاک',
  'Ask in your own words': 'اپنے الفاظ میں پوچھیں',
  'Each tank, the water and the total': 'ہر ٹینک، پانی اور کل',
  'The time of the reading': 'ریڈنگ کا وقت',
  'Owners and the manager': 'مالک اور مینیجر',
  'RO supply status': 'RO سپلائی کی صورتحال',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'آپ کے پیٹرول پمپ کی سپلائی کھلی ہے یا نہیں: آج پر دیکھنے لائق کارڈ، حالت اور گیٹ کے ساتھ رپورٹ، کیا باقی ہے اور کیا کرنا ہے، جو ٹھیک ہے اس پر ٹک، اور چیٹ میں پوچھنا۔',
  'Is supply open or not': 'سپلائی کھلی ہے یا نہیں',
  'It goes with the tank water checks': 'یہ ٹینک کے پانی کی جانچ کے ساتھ آتا ہے',
  'The report: the state at the top': 'رپورٹ: اوپر حالت',
  'What is pending and what to do': 'کیا باقی ہے اور کیا کرنا ہے',
  'What is fine has a tick': 'جو ٹھیک ہے اس پر ٹک ہوتا ہے',
  'Tank water checks': 'ٹینک کے پانی کی جانچ',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ٹینک میں پانی کی جانچ: ہر جانچ کا اپنا وقت ہے اور ہماری ٹیم اسے وقت پر جمع کرتی ہے؛ آج کے صفحے پر پانی کی ٹائل، پورے دن کی رپورٹ (درج یا رہ گئی)، پورٹل لاگ ان، اور چیٹ میں پوچھنا۔',
  'Every check has its own time': 'ہر جانچ کا اپنا وقت ہوتا ہے',
  'Our team files it on time': 'ہماری ٹیم وقت پر جمع کراتی ہے',
  'The water tile on Today': 'آج پر پانی کی ٹائل',
  "The report: the day's record": 'رپورٹ: دن کا ریکارڈ',
  'What it needs: the SDMS login': 'اس کے لیے کیا چاہیے: SDMS لاگ ان',
  'Reading your stock variation sheet': 'اپنی اسٹاک ویری ایشن شیٹ پڑھنا',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'روزانہ کی رپورٹ کے ساتھ آنے والی اسٹاک کے فرق کی رپورٹ پڑھنا: کون سا ایندھن کم ہے یا ٹھیک ہے، اجازت شدہ حد کی پٹی اور آپ کہاں ہیں، مائنس اور پلس، اور حد سے باہر ہونے پر کیا کرنا ہے۔',
  'The stock difference report': 'اسٹاک کے فرق کی رپورٹ',
  'On top: which fuel, and the mark': 'اوپر: کون سا ایندھن، اور نشان',
  'The bar: the permitted band and where you are': 'پٹی: اجازت شدہ حد اور آپ کہاں ہیں',
  'Minus is short, plus is over': 'مائنس کمی ہے، پلس زیادہ ہے',
  'What to do when it is outside the limit': 'حد سے باہر ہو تو کیا کریں',
  'Tell the team in the chat': 'چیٹ میں ٹیم کو بتائیں',
  'Do not stay quiet': 'خاموش نہ رہیں',
  'What MDG does for your pump': 'MDG آپ کے پیٹرول پمپ کے لیے کیا کرتا ہے',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG ٹیم پیٹرول پمپ کے لیے ہر روز کیا کرتی ہے، ایک نظر میں: فروخت کی رپورٹ اور اسٹاک کا فرق، کریڈٹ اور DOD، پانی کی جانچ، ٹینکر، سپلائی، کاغذات اور لائسنس کی یاد دہانیاں، Kavach کی جانچ۔ سب کچھ آج کے صفحے، رپورٹس کے بٹن اور چیٹ میں۔',
  "MDG's team does the daily work": 'MDG کی ٹیم روزانہ کا کام کرتی ہے',
  'Everything comes to you': 'سب کچھ آپ تک آتا ہے',
  'The sales report and the stock difference': 'فروخت کی رپورٹ اور اسٹاک کا فرق',
  'Water checks, on time': 'پانی کی جانچ، وقت پر',
  'Tankers: the plan and the density': 'ٹینکر: پلان اور کثافت',
  'Whether supply is open': 'سپلائی کھلی ہے یا نہیں',
  'Papers, licences and Kavach': 'کاغذات، لائسنس اور Kavach',
  'Ask anything': 'کچھ بھی پوچھیں',
  "What's new in the app": 'ایپ میں نیا کیا ہے',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ایپ اب آج پر کھلتی ہے: آپ کا کام، دیکھنے لائق باتیں، آج آپ کا پیٹرول پمپ۔ چیٹ میں رپورٹ کا بٹن جو رپورٹ کو ایپ کے اندر کھولتا ہے، Share اور Close، اور نیچے تین ٹیب: آج، چیٹ، رپورٹ۔',
  'Your work, one at a time': 'آپ کا کام، ایک ایک کر کے',
  'Needs a look': 'دیکھنے لائق',
  'Your pump today': 'آج آپ کا پیٹرول پمپ',
  'The sales report table': 'فروخت کی رپورٹ کا ٹیبل',
  'The three tabs': 'تین ٹیب',
  'The letterhead for the letter of authorization': 'اجازت نامے کے خط کا لیٹر ہیڈ',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'ہر ورک پرمٹ کے ساتھ آنے والا آتھرائزیشن لیٹر MDG کی طرف سے لکھا اور جمع کیا جاتا ہے؛ آپ کو کچھ سائن نہیں کرنا ہوتا۔ پہلی بار لیٹر ہیڈ چنیں: آپ کی اپنی خالی شیٹ کی تصویر، یا MDG کا اپنا۔ آپ ایک ہی بار چنتے ہیں۔',
  'MDG writes the letter, you sign nothing': 'MDG خط لکھتا ہے، آپ کو کچھ دستخط نہیں کرنا',
  'Choose the letterhead, once': 'لیٹر ہیڈ چنیں، صرف ایک بار',
  'A photo of your own letterhead': 'آپ کے اپنے لیٹر ہیڈ کی تصویر',
  "MDG's letterhead": 'MDG کا لیٹر ہیڈ',
  'You choose only once': 'آپ کو صرف ایک بار چننا ہے',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. خط ڈاؤن لوڈ کریں اور پرنٹ کریں۔\n2. اس پر دستخط کریں اور اپنی مہر لگائیں۔\n3. نیچے دیے گئے بٹن سے دستخط شدہ خط کی تصویر یا اسکین یہاں بھیجیں۔\nپرنٹر نہیں ہے؟ یہاں جواب دیں، ہماری ٹیم مدد کرے گی۔',
  'IndianOil will do it itself': 'IndianOil خود کر دے گا',
  'This outlet is not active any more.': 'یہ پیٹرول پمپ اب فعال نہیں ہے۔',
  'This account is no longer active.': 'یہ اکاؤنٹ اب فعال نہیں ہے۔',
  'That report just changed. Try again.': 'وہ رپورٹ ابھی بدل گئی ہے۔ دوبارہ کوشش کریں۔',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'اب بھرنے کے لیے کچھ نہیں ہے: مہینہ بدل گیا ہے اور کل میں پورا مہینہ شامل ہے۔',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1 تاریخ سے {days} تاریخ تک فروخت ہوئے لیٹر 0 سے {max} کے درمیان ایک نمبر کی صورت میں لکھیں۔',
  'The figure could not be saved to the DSR settings.':
    'یہ عدد DSR کی سیٹنگ میں محفوظ نہیں ہو سکی۔',
  'That DU has nothing pending any more.': 'اس DU میں اب کچھ بھی بقایا نہیں ہے۔',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'یہ ابھی IndianOil کو جمع کیا جا رہا ہے۔ ایک منٹ رکیں۔',
  'Press “Do it for me” first.': 'پہلے “میرے لیے کر دیں” دبائیں۔',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'اس پیٹرول پمپ کا کیلیبریشن سرٹیفکیٹ ہمارے پاس ابھی نہیں ہے۔ اسے اپ لوڈ کریں، یا eMaaptaul سے حاصل کریں۔',
  'Something is still missing. Fill every step first.': 'ابھی کچھ باقی ہے۔ پہلے ہر مرحلہ بھریں۔',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'پورٹل سے event {id} کی OTP تاریخ پڑھی نہیں جا سکی، اس لیے کیلیبریشن کی تاریخ معلوم نہیں ہے۔ MDG ٹیم اسے دیکھے گی۔',
  'That file was not uploaded for this outlet. Upload it again.':
    'وہ فائل اس پیٹرول پمپ کے لیے اپ لوڈ نہیں ہوئی تھی۔ دوبارہ اپ لوڈ کریں۔',
  'The upload did not arrive. Upload the file again.':
    'اپ لوڈ پہنچا نہیں۔ فائل دوبارہ اپ لوڈ کریں۔',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP acknowledgement سروس اس پیٹرول پمپ سے جڑی ہوئی نہیں ہے۔',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'اس پیٹرول پمپ کے لیے DU OTP acknowledgement سروس عارضی طور پر روکی گئی ہے۔',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ڈرل صرف آج یا گزشتہ کل کی درج ہو سکتی ہے۔ دن دوبارہ منتخب کریں۔',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'آج کی ڈرل درج کرنا ابھی جلدی ہے۔ گزشتہ کل منتخب کریں، یا صبح 10 بجے کے بعد دوبارہ کوشش کریں۔',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'وہ تصویر 5 MB سے بڑی ہے، جسے IndianOil کا صفحہ قبول نہیں کرتا۔ چھوٹی تصویر بھیجیں۔',
  'That file is not a picture. Send a photo of the drill.':
    'وہ فائل تصویر نہیں ہے۔ ڈرل کی تصویر بھیجیں۔',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'وہ فائل JPEG، PNG یا WebP تصویر نہیں ہے۔ ڈرل کی تصویر بھیجیں۔',
  'A mock drill report is already open for this outlet.':
    'اس پیٹرول پمپ کے لیے موک ڈرل کی رپورٹ پہلے سے کھلی ہوئی ہے۔',
  'There is no mock drill report open. Start one first.':
    'موک ڈرل کی کوئی رپورٹ کھلی ہوئی نہیں ہے۔ پہلے ایک شروع کریں۔',
  'There is no mock drill report open.': 'موک ڈرل کی کوئی رپورٹ کھلی ہوئی نہیں ہے۔',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'یہ ابھی IndianOil کے پورٹل پر جمع کی جا رہی ہے۔ ایک منٹ رکیں۔',
  'That report has already been sent. It cannot be changed now.':
    'وہ رپورٹ پہلے ہی بھیجی جا چکی ہے۔ اب اسے بدلا نہیں جا سکتا۔',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil کے پاس ماک ڈرل کی ایک رپورٹ پہلے سے Field Officer کی منظوری کے انتظار میں ہے، اس لیے ابھی دوسری جمع نہیں کی جا سکتی۔ ہم دوبارہ جانچ رہے ہیں؛ چند منٹ بعد کوشش کریں۔',
  'The mock drill service is not switched on for this outlet.':
    'اس پیٹرول پمپ کے لیے موک ڈرل سروس چالو نہیں ہے۔',
  'The mock drill service is not attached to this outlet.':
    'موک ڈرل سروس اس پیٹرول پمپ سے جڑی ہوئی نہیں ہے۔',
  'The mock drill service is paused for this outlet.':
    'اس پیٹرول پمپ کے لیے موک ڈرل سروس عارضی طور پر روکی گئی ہے۔',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'اس پیٹرول پمپ کے لیے ابھی کوئی موک ڈرل منظور نہیں ہوئی۔ نئی شروع کریں۔',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'یہ رپورٹ پچھلی ڈرل کو ہی دوبارہ استعمال کرتی ہے۔ دوسری ایمرجنسی چننے کے لیے “ایک نئی قسم کی ڈرل” منتخب کریں۔',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'یہ رپورٹ پچھلی ڈرل کی تصویریں ہی دوبارہ استعمال کرتی ہے۔ نئی تصویریں بھیجنے کے لیے “ایک نئی قسم کی ڈرل” منتخب کریں۔',
  'Pick which emergency you practised first.': 'پہلے چنیں کہ آپ نے کون سی ایمرجنسی کی مشق کی۔',
  'Send both photos of the drill first ({n} are needed).':
    'پہلے ڈرل کی دونوں تصویریں بھیجیں ({n} درکار ہیں)۔',
  'Say which day you did the drill first (today or yesterday).':
    'پہلے بتائیں کہ آپ نے ڈرل کس دن کی (آج یا گزشتہ کل)۔',
  'The scenario and both photos are needed first.': 'پہلے منظر نامہ اور دونوں تصویریں درکار ہیں۔',
  'The approved drill is gone. Start a new one.': 'منظور شدہ ڈرل اب موجود نہیں ہے۔ نئی شروع کریں۔',
  'There is no step before this one.': 'اس سے پہلے کوئی مرحلہ نہیں ہے۔',
  'That work permit is not here': 'وہ ورک پرمٹ یہاں نہیں ہے',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG اس وقت اس پیٹرول پمپ کے لیے ورک پرمٹ جاری نہیں کر سکتا (سروس عارضی طور پر روکی گئی ہے یا SDMS لاگ ان کام نہیں کر رہا)۔ براہ کرم اسے خود SDMS پر جاری کریں، یا اس چیٹ میں MDG ٹیم سے پوچھیں۔',
  'Finish the permit you are already filling in first.':
    'پہلے وہ پرمٹ مکمل کریں جو آپ پہلے سے بھر رہے ہیں۔',
  'That answer did not work. Please try again.': 'وہ جواب کام نہیں کیا۔ براہ کرم دوبارہ کوشش کریں۔',
  'No such file': 'ایسی کوئی فائل نہیں ہے',
  'No such complaint': 'ایسی کوئی شکایت نہیں ہے',
  'This one is not yours to answer': 'اس کا جواب دینا آپ کا کام نہیں ہے',
  'That is not one of the choices': 'یہ انتخابات میں سے نہیں ہے',
  'Tell me what is still wrong': 'ہمیں بتائیں کہ اب بھی کیا غلط ہے',
  'Pick one': 'کوئی ایک چنیں',
  'That does not fit the question': 'یہ سوال سے میل نہیں کھاتا',
  'Pick one of the buttons': 'بٹنوں میں سے کوئی ایک چنیں',
  'That is not in the summary': 'یہ خلاصے میں نہیں ہے',
  'It is not on the portal yet': 'یہ ابھی پورٹل پر نہیں ہے',
  'I could not read that day': 'میں وہ دن پڑھ نہیں سکا',
  'That day has not come yet': 'وہ دن ابھی آیا نہیں ہے',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" خالی نہیں چھوڑا جا سکتا۔ ایک جواب منتخب کریں۔',
  '"{name}" — pick a state from the list.': '"{name}" — فہرست میں سے ایک ریاست چنیں۔',
  '"{name}" — pick one of the choices.': '"{name}" — انتخابات میں سے کوئی ایک چنیں۔',
  '"{name}" — write an answer.': '"{name}" — ایک جواب لکھیں۔',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — براہ کرم اسے {max} حروف یا اس سے کم رکھیں۔',
  '"{name}" — write a number.': '"{name}" — ایک نمبر لکھیں۔',
  '"{name}" — the number cannot be less than {min}.': '"{name}" — نمبر {min} سے کم نہیں ہو سکتا۔',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — نمبر {max} سے زیادہ نہیں ہو سکتا۔',
  '"{name}" — answer yes or no.': '"{name}" — جی ہاں یا نہیں میں جواب دیں۔',
  '"{name}" — pick a real date.': '"{name}" — ایک صحیح تاریخ چنیں۔',
  '"{name}" cannot be answered here.': '"{name}" کا جواب یہاں نہیں دیا جا سکتا۔',
  'One of these questions is not on the form any more. Please open the form again.':
    'ان سوالوں میں سے ایک اب فارم میں نہیں ہے۔ براہ کرم فارم دوبارہ کھولیں۔',
  '{0} tank gave no reading and is not counted':
    '{0} ٹینک کی ریڈنگ نہیں ملی اور اسے شمار نہیں کیا گیا',
  '{0} tanks gave no reading and are not counted':
    '{0} ٹینکوں کی ریڈنگ نہیں ملی اور انہیں شمار نہیں کیا گیا',
  'Complaint filed, number {0}.': 'شکایت درج کر دی گئی، نمبر {0}۔',
  'Complaint filed.': 'شکایت درج کر دی گئی۔',
  'Complaint filed again, new number {0}.': 'شکایت دوبارہ درج کر دی گئی، نیا نمبر {0}۔',
  'Complaint filed again.': 'شکایت دوبارہ درج کر دی گئی۔',
  'Complaint filed ({0})': 'شکایت درج کر دی گئی ({0})',
  'Engineer {0} ({1}) is on it.': 'انجینئر {0} ({1}) اس پر کام کر رہے ہیں۔',
  'Engineer {0} is on it.': 'انجینئر {0} اس پر کام کر رہے ہیں۔',
  'He is expected within {0} hours.': 'ان کے {0} گھنٹوں کے اندر پہنچنے کی امید ہے۔',
  "Your Dealer's Kavach bill was due on {0}.": 'آپ کے Dealer Kavach کا بل {0} کو واجب الادا تھا۔',
  'Tanker number now: {0} (was {1})': 'ٹینکر نمبر اب: {0} (پہلے {1} تھا)',
  'Tanker number now: {0}': 'ٹینکر نمبر اب: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ہم نے آپ کی طرف سے ٹینکر {0} کا acknowledgement درج کر دیا ہے۔ گاڑی کی حالت {1} درج کی گئی ہے؛ ہم نے گاڑی کا معائنہ نہیں کیا۔',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ہم نے آپ کی طرف سے ٹینکر {0} ({1} انوائس) کا acknowledgement درج کر دیا ہے۔ گاڑی کی حالت {2} درج کی گئی ہے؛ ہم نے گاڑی کا معائنہ نہیں کیا۔',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ہم نے آپ کی طرف سے ٹینکر کا acknowledgement درج کر دیا ہے۔ گاڑی کی حالت {0} درج کی گئی ہے؛ ہم نے گاڑی کا معائنہ نہیں کیا۔',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ہم نے آپ کی طرف سے ٹینکر ({0} انوائس) کا acknowledgement درج کر دیا ہے۔ گاڑی کی حالت {1} درج کی گئی ہے؛ ہم نے گاڑی کا معائنہ نہیں کیا۔',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'براہ کرم نوٹ کریں: پورٹل پر کمی دکھائی دے رہی ہے۔ ہم نے کوئی کلیم داخل نہیں کیا؛ تبدیلی کے لیے براہ کرم اپنے IndianOil سیلز آفیسر سے بات کریں۔',
  '• DU {0}, nozzle {1} — {2}': '• ڈسپنسر {0}، نوزل {1} — {2}',
  'Tank {0}': 'ٹینک {0}',
  '{0} total ({1} tanks)': 'کل {0} ({1} ٹینک)',
  'Read at {0}': '{0} پر پڑھا گیا',
  '{0} of {1} windows recorded': '{1} میں سے {0} ونڈو درج ہوئیں',
  '{0} to {1}': '{0} سے {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}بخارات اور ہینڈلنگ، فروخت پر ({1} L)',
  'Stock at 6 AM, {0}': 'صبح 6 بجے کا اسٹاک، {0}',
  'Tanker {0}': 'ٹینکر {0}',
  'Order on {0}': '{0} کو آرڈر',
  'Unload on {0}': '{0} کو اتارنا',
  'Orders for the next {0} days': 'اگلے {0} دنوں کے آرڈر',
  'Deposit {0} before ordering': 'آرڈر دینے سے پہلے {0} جمع کریں',
  'Credit covers this tanker ({0} available)': 'کریڈٹ اس ٹینکر کے لیے کافی ہے ({0} دستیاب)',
  '{0} of {1} · full list in the app': '{1} میں سے {0} · مکمل فہرست ایپ میں',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} میں سے سب سے نئے {0} دکھائے جا رہے ہیں — نیچے کے کل میں تمام {1} شامل ہیں',
  'Charged, of these {0}': 'چارج کیا گیا، ان میں سے {0}',
  'Paid to you, of these {0}': 'آپ کو ادا کیا گیا، ان میں سے {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} حالت پورٹل سے پڑھی نہیں جا سکی — براہ کرم انہیں خود جانچ لیں۔',
  'Short: {0} L': 'کمی: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: کل کمی {1} L · کلیم کی کمی {2} L',
  'and {0} more — see the app': 'اور {0} مزید — ایپ میں دیکھیں',
  '{0} items': '{0} آئٹم',
  '{0} items pending': '{0} آئٹم بقایا',
  'Order {0} is cancelled on the portal.': 'آرڈر {0} پورٹل پر منسوخ ہو گیا ہے۔',
  'Your order is cancelled on the portal.': 'آپ کا آرڈر پورٹل پر منسوخ ہو گیا ہے۔',
  'The portal did not cancel order {0}.': 'پورٹل نے آرڈر {0} منسوخ نہیں کیا۔',
  'The portal did not cancel your order.': 'پورٹل نے آپ کا آرڈر منسوخ نہیں کیا۔',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'آرڈر {0} کے لیے منسوخ کا بٹن دبایا گیا، لیکن پورٹل کا جواب پڑھا نہیں جا سکا۔ ہم آرڈر کی فہرست جانچ کر آپ کو بتائیں گے۔',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'آپ کے آرڈر کے لیے منسوخ کا بٹن دبایا گیا، لیکن پورٹل کا جواب پڑھا نہیں جا سکا۔ ہم آرڈر کی فہرست جانچ کر آپ کو بتائیں گے۔',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'آرڈر {0} منسوخ نہیں ہوا — 30 منٹ کے اندر پورٹل تک رسائی نہیں ہو سکی۔',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'آپ کا آرڈر منسوخ نہیں ہوا — 30 منٹ کے اندر پورٹل تک رسائی نہیں ہو سکی۔',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'آرڈر {0} اب IndianOil کی آرڈر فہرست میں نہیں ہے، اس لیے منسوخ کرنے کو کچھ نہیں بچا۔ ہم نے کچھ نہیں بدلا۔',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'آپ کا آرڈر اب IndianOil کی آرڈر فہرست میں نہیں ہے، اس لیے منسوخ کرنے کو کچھ نہیں بچا۔ ہم نے کچھ نہیں بدلا۔',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'آرڈر {0} منسوخ نہیں ہوا — پورٹل نے اسے منسوخ کرنے کا اختیار نہیں دیا، یا کوئی ایسی وجہ نہیں دی جو ہم چن سکتے۔ کچھ نہیں بدلا۔',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'آپ کا آرڈر منسوخ نہیں ہوا — پورٹل نے اسے منسوخ کرنے کا اختیار نہیں دیا، یا کوئی ایسی وجہ نہیں دی جو ہم چن سکتے۔ کچھ نہیں بدلا۔',
  'IndianOil has stopped your supply until it is submitted.':
    'جب تک یہ جمع نہیں کیا جاتا، IndianOil نے آپ کی سپلائی روک دی ہے۔',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'اسے جلد جمع کرانا ضروری ہے، ورنہ IndianOil آپ کی سپلائی روک سکتی ہے۔',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'ہم اسے آپ کے لیے جمع کرائیں گے۔ نیچے “میرے لیے کر دیں” دبائیں اور جو مانگا گیا ہے وہ بھیجیں۔',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: نوزل مین شامل کریں',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ایپ میں مالک کی طرف سے نوزل مین کو نام اور 6 ہندسوں کے PIN کے ساتھ شامل کیا جاتا ہے؛ وہ پیٹرول پمپ کے فون پر لاگ ان کرتا ہے، یا اس کا اپنا فون مالک کے WhatsApp پر بھیجے گئے کوڈ سے جڑ جاتا ہے، اور جب وہ چلا جاتا ہے تو اسے بند کر دیا جاتا ہے۔',
  'Add a nozzle man': 'نوزل مین شامل کریں',
  'Menu, then Staff': 'مینو، پھر عملہ',
  'New person: name and role': 'نیا شخص: نام اور رول',
  'A 6-digit PIN, then Save': '6 ہندسوں کا PIN، پھر محفوظ کریں',
  'Signing in on the pump phone': 'پیٹرول پمپ کے فون پر لاگ ان کرنا',
  'His own phone: send him the steps': 'اس کا اپنا فون: اسے مراحل بھیجیں',
  'On his phone: add it to the pump': 'اس کے فون پر: اسے پیٹرول پمپ میں شامل کریں',
  'The WhatsApp code, then his PIN': 'WhatsApp کا کوڈ، پھر اس کا PIN',
  'Switch off one who leaves': 'جو چھوڑ کر جائے اسے بند کریں',
  'After switching off': 'بند کرنے کے بعد',
  'His name on every fill': 'ہر فل پر اس کا نام',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: بل کا لیٹر ہیڈ، اور بل کس وقت تک چلتا ہے',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"پیٹرول پمپ کی تفصیل" میں دو لوگو، نام کے نیچے کی لائن اور بل پر چھپنے والے نمبر شامل کریں، یا چھپے ہوئے لیٹر ہیڈ کی تصویر؛ "بل بنائیں" میں منتخب کریں کہ وہ کس وقت تک چلتا ہے۔',
  'the bill’s letterhead, and till what time a bill runs':
    'بل کا لیٹر ہیڈ، اور بل کس وقت تک چلتا ہے',
  'The two logos': 'دونوں لوگو',
  'Name and numbers': 'نام اور نمبر',
  'Or a picture of the letterhead': 'یا لیٹر ہیڈ کی تصویر',
  'Till what time': 'کس وقت تک',
  'The letterhead on the bill': 'بل پر لیٹر ہیڈ',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: روزانہ کا کام (فلنگ، لائٹیں، بل، ادائیگیاں)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'نوزل مین کا دن: نام اور PIN، ٹرک نمبر، ہرا کارڈ، روپے لکھنا، ایک تصویر اور ہو گیا؛ لال اور پیلے کارڈ؛ "آج کی میری فلنگ"؛ پھر مالک کا دن: کل بقایا، بل اور موصول ہوئی ادائیگیاں۔',
  'the daily work (fills, lights, bills, payments)': 'روزانہ کا کام (فلنگ، لائٹیں، بل، ادائیگیاں)',
  'At the nozzle': 'نوزل پر',
  'My fills today': 'آج کے میرے فل',
  'The owner’s day': 'مالک کا دن',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: ہرا، لال اور پیلا کارڈ، اور غلط فل کو ٹھیک کرنا',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'نوزل پر: ہرا یعنی ایندھن بھریں؛ لال یعنی آج کوئی درخواست نہیں (کریڈٹ نہیں، کیش ٹھیک ہے)؛ اگر روپے بچے ہوئے کریڈٹ سے بڑھ جائیں تو مینیجر کا PIN چاہیے۔ غلط فلنگ دو منٹ کے اندر "ٹھیک کریں" سے درست کی جا سکتی ہے۔',
  'the green, red and amber card, and fixing a wrong fill':
    'ہرا، لال اور پیلا کارڈ، اور غلط فل کو ٹھیک کرنا',
  'The green card': 'ہرا کارڈ',
  'The red card': 'لال کارڈ',
  'More than the credit left': 'بچے ہوئے کریڈٹ سے زیادہ',
  'A wrong fill': 'غلط فل',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: غلط یا بھولا ہوا PIN (پمپ ایپ)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'غلط PIN ڈالنے پر دکھایا جاتا ہے کہ کتنی کوششیں باقی ہیں؛ پانچ غلط PIN اسے پندرہ منٹ کے لیے لاک کر دیتے ہیں۔ مالک PIN کو عملہ سے بدلتا ہے، آپ اپنا PIN مینو سے بدلتے ہیں، اور اگر پرائمری مالک لاک ہو جائے تو MDG کو فون کریں۔',
  'a wrong or forgotten PIN (Pump app)': 'غلط یا بھولا ہوا PIN (پمپ ایپ)',
  'A wrong PIN': 'غلط PIN',
  'The owner changes the PIN': 'مالک PIN بدلتا ہے',
  'Try again': 'دوبارہ کوشش کریں',
  'Changing your own PIN': 'اپنا PIN بدلنا',
  'The primary owner’s PIN': 'پرائمری مالک کا PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: اپنے فون سے پیٹرول پمپ میں شامل ہوں (کون سا بٹن؟)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ایسے پیٹرول پمپ سے جڑنا جو پہلے سے Khata Kavach پر ہے: "اس فون کو پیٹرول پمپ میں شامل کریں" دبائیں، پرائمری مالک کا نمبر لکھیں، کوڈ اس کے WhatsApp پر جاتا ہے، پھر آپ کا نام اور PIN۔ اور اگر آپ نے غلط بٹن دبا دیا ہو تو کیا کریں۔',
  'join a pump with your own phone (which button?)':
    'اپنے فون سے پیٹرول پمپ میں شامل ہوں (کون سا بٹن؟)',
  'The right button': 'صحیح بٹن',
  'The owner’s number': 'مالک کا نمبر',
  'The code': 'کوڈ',
  'Your name, your PIN': 'آپ کا نام، آپ کا PIN',
  'Tapped the wrong button?': 'غلط بٹن دب گیا؟',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: مالک بنائیں، یا مینیجر بن جائیں',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ایپ میں مالک کسی کو بھی مالک بنا سکتا ہے، یا کسی مالک کو مینیجر بنا سکتا ہے۔ پرائمری مالک (جس نے پیٹرول پمپ شروع کیا) سب سے پہلے یہ کردار دوسرے مالک کو دیتا ہے، دوسرے مالک کے WhatsApp پر کوڈ بھیج کر، پھر خود ہٹ سکتا ہے۔ مینیجر اور نوزل مین ایسا نہیں کر سکتے۔',
  'Make an owner, or step down': 'مالک بنائیں، یا مینیجر بن جائیں',
  'Menu, Staff, and Owner as the role': 'مینو، عملہ، اور رول میں مالک',
  'The app explains first, then Yes': 'ایپ پہلے سمجھاتی ہے، پھر جی ہاں',
  'Make another owner a manager': 'دوسرے مالک کو مینیجر بنائیں',
  'After he becomes a manager': 'اس کے مینیجر بننے کے بعد',
  'The primary owner hands over first': 'پہلے بنیادی مالک ذمہ داری سونپتا ہے',
  'Make another owner the primary': 'دوسرے مالک کو بنیادی مالک بنائیں',
  'Your PIN, then their mobile': 'آپ کا PIN، پھر ان کا موبائل',
  'The code from their WhatsApp': 'ان کے WhatsApp کا کوڈ',
  'Now your own name, then Manager': 'اب اپنا نام، پھر مینیجر',
  'Step down to manager yourself': 'خود مینیجر بن جائیں',
  'Only an owner decides': 'صرف مالک فیصلہ کرتا ہے',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: نئے شخص کو فون دیں (مالک کے لیے)',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'مالک کے لیے: مینو میں فون کھولیں، پہلی بار اپنے نمبر کی تصدیق کنفرم کریں، چار قدم نئے شخص کو WhatsApp پر بھیجیں، کوڈ صرف اسی کو دیں۔ جڑا ہوا فون "PIN ابھی نہیں ڈالا گیا" دکھاتا ہے، اور کھویا ہوا فون بند کیا جا سکتا ہے۔',
  'give a new person a phone (for the owner)': 'نئے شخص کو فون دیں (مالک کے لیے)',
  'The Phones page': 'فون والا صفحہ',
  'Confirm your number first': 'پہلے اپنا نمبر کنفرم کریں',
  'Send it to the new person': 'اسے نئے شخص کو بھیجیں',
  'Who gets the code': 'کوڈ کسے ملتا ہے',
  'His first PIN': 'اس کا پہلا PIN',
  'Switch a phone off': 'فون بند کریں',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: کتنا بقایا ہے، اسے مانگنا، بل بنانا، ادائیگی درج کرنا',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    'آج کا کریڈٹ اور مہینے کا "کل بقایا" سے دیکھیں؛ ٹرانسپورٹر کے صفحے سے WhatsApp پر مانگیں؛ "بل بنائیں" سے نمبر والا بل بنائیں اور بھیجیں؛ "پیسے موصول ہوئے" سے پیسے درج کریں۔',
  'what is owed, asking for it, making a bill, recording a payment':
    'کتنا بقایا ہے، اسے مانگنا، بل بنانا، ادائیگی درج کرنا',
  'How much is owed': 'کتنا بقایا ہے',
  'Ask for the money': 'پیسے مانگیں',
  'Make the bill': 'بل بنائیں',
  'Money received': 'پیسے موصول ہوئے',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: پیٹرول پمپ کا بینک اکاؤنٹ (بینک اور آخری چار ہندسے)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'اطلاع بتاتی ہے کہ ادائیگی ہو گئی ہے؛ بینک کنفرم کرتا ہے کہ پیسے اکاؤنٹ میں پہنچ گئے۔ اس اکاؤنٹ کا بینک منتخب کریں جس میں پیٹرول پمپ کے آن لائن پیسے آتے ہیں اور صرف اس کے آخری چار ہندسے لکھیں۔ پورا اکاؤنٹ نمبر، پاس ورڈ، PIN یا OTP کبھی نہیں۔',
  'the pump’s bank account (the bank and last four digits)':
    'پیٹرول پمپ کا بینک اکاؤنٹ (بینک اور آخری چار ہندسے)',
  Why: 'کیوں',
  'Pick the bank': 'بینک چنیں',
  'The last four digits': 'آخری چار ہندسے',
  Done: 'ہو گیا',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: کارڈ مشین، تاکہ کارڈ کے پیسے صحیح دن گنے جائیں',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'کارڈ کے پیسے اگلے دن ایک ہی رقم میں بینک پہنچتے ہیں؛ مشین شامل کرنے سے وہ صحیح دن گنے جاتے ہیں۔ مشین کا نام، مشین کس کی ہے، کون سا اکاؤنٹ۔ جس Paytm یا PhonePe مشین میں اس کی چابی شامل ہو اسے مزید کچھ نہیں چاہیے؛ باقی کے لیے رات کی سلپ کی تصویر چاہیے۔',
  'the card machine, so card money counts on the right day':
    'کارڈ مشین، تاکہ کارڈ کے پیسے صحیح دن گنے جائیں',
  'Three things': 'تین چیزیں',
  'The night slip': 'رات کی پرچی',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: صبح کا حساب (آن لائن پیسے اور دراز کا کیش)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'سیٹ اپ کے بعد، ہر صبح: گزشتہ کل کے کل آن لائن پیسے اور دراز میں جتنا کیش ہونا چاہیے (ایندھن کی فروخت میں سے کریڈٹ، فلیٹ کارڈ اور آن لائن گھٹا کر)۔ پیسے آنے کا ہر طریقہ الگ دکھایا جاتا ہے؛ جس بینک کا روزانہ کا لنک نہیں ہوتا، وہ پچھلے مہینے کا اسٹیٹمنٹ 7 تاریخ تک بھیجتا ہے۔',
  'the morning account (online money and drawer cash)':
    'صبح کا حساب (آن لائن پیسے اور دراز کا کیش)',
  'Setup finished': 'سیٹ اپ مکمل ہو گیا',
  'Yesterday’s online money': 'گزشتہ کل کے آن لائن پیسے',
  'Cash in the drawer': 'دراز میں نقد',
  'Where it came from': 'کہاں سے آیا',
  'Once a month': 'مہینے میں ایک بار',
  'Khata Kavach Pump: what Online payments is, and is it safe':
    'Khata Kavach Pump: آن لائن ادائیگیاں کیا ہیں، اور کیا یہ محفوظ ہے',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'مینو میں آن لائن ادائیگیاں: ہر صبح، گزشتہ کل کے آن لائن پیسے اور دراز میں جتنا کیش ہونا چاہیے۔ ایپ صرف دیکھتی ہے: کوئی بٹن پیسے نہیں بھیجتا، اور ہم بینک کا پاس ورڈ، PIN یا OTP کبھی نہیں مانگتے۔ ایک بار کا سیٹ اپ؛ صرف پہلا قدم چاہیے۔',
  'what Online payments is, and is it safe': 'آن لائن ادائیگیاں کیا ہیں، اور کیا یہ محفوظ ہے',
  'Where to find it': 'کہاں ملے گا',
  'Is it safe?': 'کیا یہ محفوظ ہے؟',
  'What there is to do': 'کیا کرنا ہے',
  Start: 'شروع کریں',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ہر صبح بینک اسٹیٹمنٹ، خود بخود',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'یہ تب دکھایا جاتا ہے جب آپ کا بینک لنک ہو سکتا ہو: ایک بار اپروو کریں اور اسٹیٹمنٹ ہر صبح خود بخود آ جاتا ہے۔ "بینک لنک کریں"، آپ کا PIN، پھر بینک کے اپنے صفحے پر آپ لاگ ان اور OTP لکھتے ہیں۔ کچھ بینک دو یا تین دن لیتے ہیں؛ ہم صرف پڑھ سکتے ہیں۔',
  'the bank statement every morning, by itself': 'ہر صبح بینک اسٹیٹمنٹ، خود بخود',
  'What it does': 'یہ کیا کرتا ہے',
  'Your bank’s way': 'آپ کے بینک کا طریقہ',
  'The bank’s own page': 'بینک کا اپنا صفحہ',
  Approval: 'منظوری',
  'Who it is for': 'یہ کس کے لیے ہے',
  'Where the key is': 'Key کہاں ہے',
  'Enter it here': 'اسے یہاں درج کریں',
  'The key is safe': 'Key محفوظ ہے',
  'The check': 'جانچ',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: کاؤنٹر کے فون پر ادائیگی کی اطلاعات',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'اس Android فون پر جہاں PhonePe، Paytm یا بینک ایپ کی پیسے موصول ہونے کی اطلاعات آتی ہیں: "آن کریں"، آپ کا PIN، فون کی سیٹنگز میں Khata Kavach Pump آن کریں، بیٹری پر کوئی پابندی نہ رکھیں، اور ایک روپے کی جانچ۔ صرف پیسے موصول ہونے کی اطلاعات پڑھی جاتی ہیں۔',
  'payment alerts on the counter phone': 'کاؤنٹر کے فون پر ادائیگی کی اطلاعات',
  'Which phone': 'کون سا فون',
  'Know this first': 'پہلے یہ جان لیں',
  'What we read': 'ہم کیا پڑھتے ہیں',
  'Your PIN': 'آپ کا PIN',
  'The phone’s settings': 'فون کی سیٹنگز',
  Battery: 'بیٹری',
  'The one-rupee check': 'ایک روپے کی جانچ',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: پرائمری مالک کون ہے، اور اسے آگے سونپنا',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'جس شخص نے پیٹرول پمپ شروع کیا وہ پرائمری مالک ہے؛ ہر نئے فون کا کوڈ اس کے WhatsApp پر جاتا ہے۔ دوسرے مالک اسے بدل یا بند نہیں کر سکتے۔ یہ کردار کسی دوسرے مالک کو دینے کے لیے: آپ کا PIN، اس کا نمبر اور اس کے WhatsApp پر آیا کوڈ۔',
  'who the primary owner is, and handing it on': 'پرائمری مالک کون ہے، اور اسے آگے سونپنا',
  'Who the primary owner is': 'پرائمری مالک کون ہے',
  'What does not change': 'کیا نہیں بدلتا',
  'Hand it to another owner': 'کسی دوسرے مالک کو سونپیں',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: صبح کا ریٹ، اور جب سگنل نہ ہو',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'ہر صبح آج کے ریٹ لکھیں (یا "گزشتہ کل جیسا ہی")؛ فلنگ میں روپے لکھیں اور ایپ لیٹر خود نکال لیتی ہے۔ عجیب ریٹ ہو تو اس کے بارے میں پوچھا جاتا ہے۔ سگنل نہ ہو تو فلنگ فون پر رکھی رہتی ہے اور سگنل لوٹنے پر چلی جاتی ہے۔',
  'the morning rate, and when there is no signal': 'صبح کا ریٹ، اور جب سگنل نہ ہو',
  'The morning rate': 'صبح کا ریٹ',
  'Why the rate': 'ریٹ کیوں',
  'No signal': 'سگنل نہیں',
  'Signal is back': 'سگنل واپس آ گیا',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: اپنا پیٹرول پمپ شروع کریں (پہلا دن)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'پیٹرول پمپ مالک کا پہلا دن: ایپ میں اپنا پیٹرول پمپ شروع کریں، WhatsApp کوڈ سے اپنا نمبر تصدیق کریں، ایندھن، پیٹرول پمپ کی تفصیل، پہلا ٹرانسپورٹر، ایک نوزل مین اور پیٹرول پمپ کا فون منتخب کریں۔',
  'start your pump (the first day)': 'اپنا پیٹرول پمپ شروع کریں (پہلا دن)',
  'The first transporter': 'پہلا ٹرانسپورٹر',
  'A nozzle man and phones': 'ایک نوزل مین اور فون',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: نیا فون، بھولا ہوا PIN، یا دوسرے پیٹرول پمپ کا لنک',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'اس کے لیے جس کا نمبر پہلے سے Khata Kavach پر ہے: "اپنے اکاؤنٹ میں لاگ ان کریں"، آپ کا نمبر اور WhatsApp کا کوڈ، پھر آپ کا PIN۔ اگر آپ بھول گئے ہوں تو "PIN بھول گئے؟" سے اسی کوڈ کے ساتھ نیا PIN بن جاتا ہے؛ آپ کے باقی فون لاگ آؤٹ ہو جاتے ہیں۔',
  'new phone, forgotten PIN, or a second pump’s link':
    'نیا فون، بھولا ہوا PIN، یا دوسرے پیٹرول پمپ کا لنک',
  'A second pump’s link': 'دوسرے پیٹرول پمپ کا لنک',
  'Mobile and code': 'موبائل اور کوڈ',
  'Forgot your PIN?': 'PIN بھول گئے؟',
  'You are in': 'آپ اندر آ گئے',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'پیٹرول پمپ نے WhatsApp پر ایک لنک بھیجا: اسے کھولیں، اپنا نام لکھیں، اپنے WhatsApp پر آئے کوڈ سے اپنا موبائل کنفرم کریں (نمبر پیٹرول پمپ نے لکھا ہے، آپ کو نہیں لکھنا)، اپنا PIN بنائیں، اور پیٹرول پمپ کی شرائط پر "میں متفق ہوں" دبائیں۔',
  'the pump’s link, the first time': 'پیٹرول پمپ کا لنک، پہلی بار',
  'Open the link': 'لنک کھولیں',
  'Confirm your mobile': 'اپنا موبائل تصدیق کریں',
  'The pump’s terms': 'پیٹرول پمپ کی شرائط',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: اپنا اکاؤنٹ، بل اور ہر فلنگ دیکھیں',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'ہوم پر بچا ہوا کریڈٹ اور بقایا دکھایا جاتا ہے؛ "بل" میں پیٹرول پمپ کا بل اور UPI سے ادائیگی کا بٹن ہے؛ "اکاؤنٹ دیکھیں" ہر فلنگ دکھاتا ہے، اور ہر لائن میں ایندھن، لیٹر، ریٹ، کب اور کس نے بھرا دکھایا جاتا ہے۔',
  'read your account, the bill and every fill': 'اپنا اکاؤنٹ، بل اور ہر فلنگ دیکھیں',
  Home: 'ہوم',
  'The bill': 'بل',
  'The account': 'اکاؤنٹ',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ٹرانسپورٹر کا پہلے سے بقایا درج کریں',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ٹرانسپورٹر شامل کرتے وقت "کیا اس پر پہلے کا بقایا ہے؟" کا جواب جی ہاں دیں اور کاغذی رجسٹر سے بقایا لکھیں؛ پہلے شامل کیے گئے ٹرانسپورٹر کے لیے: اس کا صفحہ → مزید → پرانا بقایا شامل کریں؛ ٹرانسپورٹر شرائط سے اتفاق کرنے سے پہلے رقم دیکھتا ہے۔',
  'enter what a transporter already owes from before': 'ٹرانسپورٹر کا پہلے سے بقایا درج کریں',
  'A new transporter': 'نیا ٹرانسپورٹر',
  'Credit from before': 'پہلے کا ادھار',
  Added: 'شامل کر دیا گیا',
  'A transporter added earlier': 'پہلے شامل کیا گیا ٹرانسپورٹر',
  'On the transporter’s phone': 'ٹرانسپورٹر کے فون پر',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ٹرانسپورٹر کا مالک سیٹنگز میں لوگ کھولتا ہے، مینیجر شامل کرتا ہے اور WhatsApp پر لنک بھیجتا ہے (وہ اپنا PIN خود بناتا ہے)، کسی کو بند کر دیتا ہے، اور ٹرک میں ایک ساتھ کئی ٹرک نمبر پیسٹ کرتا ہے۔',
  'add a manager and trucks': 'مینیجر اور ٹرکس شامل کریں',
  People: 'لوگ',
  'Name and role': 'نام اور کردار',
  'Send the link': 'لنک بھیجیں',
  'Switching someone off': 'کسی کو بند کرنا',
  Trucks: 'ٹرکس',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: خود سائن اپ کریں، پیٹرول پمپ بعد میں آپ کو شامل کرے گا',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'اپنے موبائل سے خود سائن اپ کریں: آپ کا نمبر، آپ کے WhatsApp پر آیا کوڈ، آپ کا نام اور PIN۔ جب کوئی پیٹرول پمپ آپ کا نمبر شامل کرتا ہے تو اس کا نام ایپ میں نظر آتا ہے: شرائط پڑھیں اور "میں متفق ہوں" دبائیں۔',
  'sign yourself up, a pump adds you later':
    'خود سائن اپ کریں، پیٹرول پمپ بعد میں آپ کو شامل کرے گا',
  'Your mobile': 'آپ کا موبائل',
  'Name and PIN': 'نام اور PIN',
  'Waiting for a pump': 'پیٹرول پمپ کا انتظار',
  'A pump adds you': 'پیٹرول پمپ آپ کو شامل کرتا ہے',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ٹرانسپورٹر کے لیے: پیٹرول پمپ کے لنک سے پہلی بار اندر آنا، ہر صبح درخواستیں بھیجنا، "پیٹرول پمپ پر پہنچ گیا" اور "بھر گیا"، پیٹرول پمپ کا بل اور حساب، اور ٹرک شامل کرنا۔',
  'a tour of the app': 'ایپ کا دورہ',
  'The first time': 'پہلی بار',
  'The daily work': 'روزانہ کا کام',
  'Bills and the account': 'بل اور حساب',
  'Paying your bill: the autopay approval': 'اپنا بل ادا کرنا: Autopay کی منظوری',
  'What the bill is for, and the link': 'بل کس چیز کا ہے، اور لنک',
  'Open the link, approve once': 'لنک کھولیں، ایک بار منظوری دیں',
  'The first month, then every month': 'پہلا مہینہ، پھر ہر مہینہ',
  'The receipt and GST invoice in the app': 'ایپ میں رسید اور GST انوائس',
  'Stop autopay any time': 'کسی بھی وقت Autopay بند کریں',
  'No autopay: a one-time link': 'Autopay نہیں: ایک بار کا لنک',
  'Any question, ask in the chat': 'کوئی بھی سوال ہو تو چیٹ میں پوچھیں',
  'A zero is a reading': 'صفر بھی ایک ریڈنگ ہے',
  'One dead tank gauge can wreck a whole month': 'ایک خراب ٹینک گیج پورے مہینے کو بگاڑ سکتا ہے',
  'The nozzle sells': 'نوزل فروخت کرتا ہے',
  'sold from a tank that reported empty': 'ایسے ٹینک سے فروخت جو خالی بتا رہا تھا',
  'False "extra stock" alerts': 'جھوٹے "اضافی اسٹاک" الرٹ',
  'Nozzle mapped right': 'نوزل صحیح جوڑا گیا',
  'Dead meter, live nozzle': 'میٹر بند، نوزل چالو',
  'A dead gauge shows up on day one': 'خراب گیج پہلے ہی دن پکڑا جاتا ہے',
  Recap: 'خلاصہ',
  'What one litre costs': 'ایک لیٹر کی لاگت کیا ہے',
  'Read missing fuel in rupees, not in litres': 'غائب ایندھن کو روپے میں دیکھیں، لیٹر میں نہیں',
  'The invoice total': 'انوائس کا کل',
  'the landed cost of one litre': 'ایک لیٹر کی پہنچنے تک کی لاگت',
  'One litre, two losses': 'ایک لیٹر، دو نقصان',
  'just one percent, in litres': 'صرف ایک فیصد، لیٹر میں',
  'One percent is not small': 'ایک فیصد چھوٹا نہیں ہے',
  'Sales this month': 'اس مہینے کی فروخت',
  'The column that quietly counts the same fuel twice':
    'وہ کالم جو چپکے سے ایک ہی ایندھن کو دو بار گنتا ہے',
  'the day the count starts again': 'وہ دن جب گنتی دوبارہ شروع ہوتی ہے',
  'Starts at zero': 'صفر سے شروع',
  'The gap: about 3,200 litres': 'فرق: تقریباً 3,200 لیٹر',
  'The same fuel, counted twice': 'ایک ہی ایندھن، دو بار گنا گیا',
  "Tonight's check": 'آج رات کی جانچ',
  "Every day's total, reconciled": 'ہر دن کا کل، حساب ملا کر',
  'Three books by 10 am': 'صبح 10 بجے تک تین رجسٹر',
  'The cheapest work on the whole board': 'پورے بورڈ پر سب سے سستا کام',
  'By 10 am': 'صبح 10 بجے تک',
  "o'clock, and all three are ready": 'بجے، اور تینوں تیار ہیں',
  'Dip and density': 'ڈپ اور کثافت',
  'Ten minutes daily': 'روزانہ دس منٹ',
  'One pen, one sitting': 'ایک قلم، ایک نشست',
  "The day's list, on your phone": 'آج کی فہرست، آپ کے فون پر',
  'Decant a tanker properly': 'ٹینکر ٹھیک سے خالی کریں',
  'The clip, the chain, the dip, the sample, the papers': 'کلپ، زنجیر، ڈپ، نمونہ، کاغذات',
  'Decanting, done properly': 'ٹھیک طریقے سے خالی کرنا',
  'Dip and check': 'ڈپ اور جانچ',
  'Before a single drop comes out': 'ایک بوند بھی نکلنے سے پہلے',
  'The moment it is done, stow both back where they belong':
    'جیسے ہی کام ہو جائے، دونوں کو واپس ان کی جگہ پر رکھ دیں',
  'Into the sample box': 'سیمپل باکس میں',
  'Empty tanker, half a record': 'خالی ٹینکر، آدھا ریکارڈ',
  'Every tanker on record, without chasing anyone':
    'ریکارڈ میں موجود ہر ٹینکر، کسی کے پیچھے پڑے بغیر',
  'Six declarations': 'چھ ڈیکلریشن',
  'Each one on its own clock, and nobody sends a reminder':
    'ہر ایک اپنی اپنی گھڑی پر، اور کوئی یاد دہانی نہیں بھیجتا',
  'filings, on six separate clocks': 'فائلنگ، چھ الگ الگ گھڑیوں پر',
  'Six filings, six clocks': 'چھ فائلنگ، چھ گھڑیاں',
  'So watch the quarterly and yearly ones hardest':
    'اس لیے سہ ماہی اور سالانہ والی پر سب سے زیادہ نظر رکھیں',
  'A hole in the record': 'ریکارڈ میں ایک خالی جگہ',
  'The whole list, one sheet': 'پوری فہرست، ایک شیٹ میں',
  "Your outlet's own list, with your own dates on it":
    'آپ کے پیٹرول پمپ کی اپنی فہرست، آپ کی اپنی تاریخوں کے ساتھ',
  'The density on the invoice': 'انوائس پر کثافت',
  'Your proof that what you ordered is what arrived': 'آپ کا ثبوت کہ جو آپ نے آرڈر کیا وہی پہنچا',
  'Every product its own figure, every load its own':
    'ہر پروڈکٹ کا اپنا اعداد و شمار، ہر لوڈ کا اپنا',
  'degrees — one yardstick for all': 'ڈگری، سب کے لیے ایک ہی پیمانہ',
  'The invoice figure': 'انوائس کا عدد',
  'On one product line': 'ایک ہی پروڈکٹ لائن پر',
  'Calibrated instruments': 'کیلیبریٹ کیے ہوئے آلات',
  'Written up afterwards': 'بعد میں لکھا ہوا',
  'The invoice figure and your reading, side by side': 'انوائس کا عدد اور آپ کی ریڈنگ، ساتھ ساتھ',
  'Let the tank settle': 'ٹینک کو ٹھہرنے دیں',
  'Why a dip taken straight after a decant lies to you':
    'ڈیکینٹ کے فوراً بعد لی گئی ڈپ غلط کیوں بتاتی ہے',
  'A settled tank': 'ایک ٹھہرا ہوا ٹینک',
  'over, in a single morning': 'زیادہ، صرف ایک صبح میں',
  'The arithmetic of one closed day': 'ایک بند دن کا حساب',
  'Two false lines': 'دو غلط لائنیں',
  "Every day's arithmetic, on your phone": 'ہر دن کا حساب، آپ کے فون پر',
  'The three-day clock': 'تین دن کی گھڑی',
  'Fuel taken on credit, and the day it must be paid back':
    'ادھار پر لیا ایندھن، اور اسے ادا کرنے کا دن',
  'Money in the account': 'اکاؤنٹ میں رقم',
  'days to deposit': 'جمع کرنے کے دن',
  'These count as holidays': 'یہ چھٹی شمار ہوتی ہیں',
  'Credit taken': 'لیا گیا ادھار',
  'Nobody reminds you': 'کوئی آپ کو یاد نہیں دلاتا',
  'On your phone daily: how much, and by when': 'آپ کے فون پر روزانہ: کتنا، اور آخری تاریخ کب ہے',
  'Seals and the certificate': 'سیل اور سرٹیفکیٹ',
  'Every quantity argument ends at these two pieces of paper':
    'مقدار کی ہر بحث انہی دو کاغذات پر ختم ہوتی ہے',
  'Both arguments stop right here': 'دونوں بحثیں یہیں رک جاتی ہیں',
  'points, for this one job': 'پوائنٹس، صرف اسی ایک کام کے لیے',
  'Three jobs, one piece of paper': 'تین کام، ایک کاغذ',
  'Intact on every DU': 'ہر DU پر سلامت',
  'You have it, but it is not shown': 'آپ کے پاس ہے، لیکن دکھایا نہیں گیا',
  'The date, the seal check, and the proof': 'تاریخ، سیل کی جانچ، اور ثبوت',
  'The electrical audit list': 'الیکٹریکل آڈٹ کی فہرست',
  'Cheap work that sits on somebody else’s list': 'سستا کام جو کسی اور کی فہرست میں پڑا ہے',
  'From one working pump’s own sheet': 'ایک چلتے ہوئے پیٹرول پمپ کی اپنی شیٹ سے',
  'Wipe the electrical panel': 'الیکٹریکل پینل کو صاف کریں',
  'To do it': 'اسے کرنے کے لیے',
  'condition that can stop supply': 'ایسی حالت جو سپلائی روک سکتی ہے',
  'The proof was never kept': 'ثبوت کبھی رکھا ہی نہیں گیا',
  'When it was done, by whom, and where the proof is': 'کب کیا گیا، کس نے کیا، اور ثبوت کہاں ہے',
  'The count starts again': 'گنتی پھر سے شروع ہوتی ہے',
  'The day of an inspection, your old measuring period closes':
    'معائنے کے دن، آپ کی پرانی پیمائش کی مدت بند ہو جاتی ہے',
  'permissible on tank stock': 'ٹینک اسٹاک پر قابل اجازت',
  'From the old date': 'پرانی تاریخ سے',
  'What Form SL.5(R) carries': 'Form SL.5(R) میں کیا ہوتا ہے',
  'The report’s day': 'رپورٹ کا دن',
  'The date was never moved': 'تاریخ کبھی بدلی نہیں گئی',
  'New date, new dip, new readings — done for you':
    'نئی تاریخ، نئی ڈپ، نئی ریڈنگ، سب ہم نے آپ کے لیے کر دیا',
  'Invoice litres, dip litres': 'انوائس کے لیٹر، ڈپ کے لیٹر',
  'Both numbers are right, and they never agree':
    'دونوں عدد صحیح ہیں، اور یہ کبھی آپس میں میل نہیں کھاتے',
  'Invoice vs dip': 'انوائس بمقابلہ ڈپ',
  'On the invoice': 'انوائس پر',
  'the gap on that one load': 'اس ایک لوڈ پر فرق',
  'Pick one basis and keep it': 'ایک بنیاد چنیں اور اسی پر قائم رہیں',
  'Invoice litres in the book': 'رجسٹر میں انوائس کے لیٹر',
  'A shortage that was never there': 'ایسی کمی جو کبھی تھی ہی نہیں',
  'Every load, one consistent basis': 'ہر لوڈ، ایک ہی بنیاد پر',
  'The lines that are not fuel': 'وہ لائنیں جو ایندھن نہیں ہیں',
  'What quietly moves money on your oil-company account':
    'آپ کے آئل کمپنی اکاؤنٹ میں خاموشی سے رقم کو کیا ادھر ادھر کرتا ہے',
  'What you assume': 'جو آپ فرض کرتے ہیں',
  'kinds of line on one account': 'ایک ہی اکاؤنٹ پر لائنوں کی قسمیں',
  'Not fuel, still on the account': 'ایندھن نہیں، پھر بھی اکاؤنٹ پر',
  'One name, a hundred and fifty fold difference': 'ایک نام، ڈیڑھ سو گنا فرق',
  'Mark the fuel bills': 'ایندھن کے بلوں پر نشان لگائیں',
  'You matched only two things': 'آپ نے صرف دو چیزیں ملائیں',
  'Every line named, in your own language': 'ہر لائن کا نام، آپ کی اپنی زبان میں',
  'The quarterly mock drill': 'سہ ماہی ماک ڈرل',
  'One drill, one declaration, and the indent opens':
    'ایک ڈرل، ایک ڈیکلریشن، اور انڈینٹ کھل جاتا ہے',
  'times a year': 'سال میں بار',
  'Run the drill': 'ڈرل کریں',
  'Drill done, not filed': 'ڈرل ہو گئی، فائل نہیں ہوئی',
  'A drill usually means': 'ڈرل کا عام طور پر مطلب ہوتا ہے',
  'The indent will not open': 'انڈینٹ نہیں کھلے گا',
  'On your phone, before the date arrives': 'آپ کے فون پر، تاریخ آنے سے پہلے',
  'Over and short': 'زیادہ اور کم',
  'Which way your stock variation runs, and why it matters':
    'آپ کا اسٹاک ویری ایشن کس طرف جا رہا ہے، اور یہ کیوں اہم ہے',
  'variation is permitted': 'ویری ایشن کی اجازت ہے',
  'Stock over': 'اسٹاک زیادہ',
  'When the stock is short': 'جب اسٹاک کم ہو',
  'Measure the tank': 'ٹینک کی پیمائش کریں',
  'Found out far too late': 'بہت دیر سے پتہ چلا',
  'Your daily variation, on your phone': 'آپ کا روزانہ ویری ایشن، آپ کے فون پر',
  'Prove it with the slip': 'سلپ سے ثابت کریں',
  'The rupee counter tells you whether the litre counter was read right':
    'روپے کا کاؤنٹر بتاتا ہے کہ لیٹر کا کاؤنٹر ٹھیک پڑھا گیا یا نہیں',
  'Two numbers on the slip': 'سلپ پر دو نمبر',
  'Today − yesterday': 'آج − گزشتہ کل',
  'Both are saying the same thing': 'دونوں ایک ہی بات کہہ رہے ہیں',
  'One digit, misread': 'ایک ہندسہ، غلط پڑھا گیا',
  'Keep these three in mind': 'ان تین باتوں کو یاد رکھیں',
  'And today can never read lower than yesterday':
    'اور آج کی ریڈنگ گزشتہ کل سے کبھی کم نہیں ہو سکتی',
  'A wrong digit caught before it is written down': 'لکھنے سے پہلے پکڑا گیا غلط ہندسہ',
  'When your day closes': 'جب آپ کا دن بند ہوتا ہے',
  'A decision you make, not a detail that decides itself':
    'ایک فیصلہ جو آپ کرتے ہیں، ایسی تفصیل نہیں جو خود طے ہو جائے',
  'Shift closed first': 'پہلے شفٹ بند کریں',
  'Shift closed': 'شفٹ بند ہو گئی',
  'The signs to look for': 'دیکھنے کی نشانیاں',
  'Correcting it day by day': 'دن بہ دن درست کرنا',
  'Patched every day': 'ہر دن ٹھیک کیا گیا',
  'The daily figures, and the reason one looks wrong':
    'روزانہ کے اعداد و شمار، اور وجہ کہ ایک غلط کیوں لگتا ہے',
  'A value for every job': 'ہر کام کی ایک قدر',
  'Staff rewards worked out, not guessed at': 'عملے کے انعام کا حساب لگایا گیا، اندازہ نہیں',
  'jobs, each written down by name': 'کام، ہر ایک نام کے ساتھ لکھا ہوا',
  'Seven groups': 'سات گروپ',
  'Job done': 'کام مکمل',
  'What sets the value': 'قدر کیسے طے ہوتی ہے',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'تیسرا طریقہ: ہر گاڑی کے حساب سے، ہر ٹینک کے حساب سے، یا فروخت کے ہر ₹1,000 پر',
  '“Other work” — which work?': '“دوسرا کام” — کون سا کام؟',
  'The list, ready and yours to change': 'فہرست تیار ہے اور آپ بدل سکتے ہیں',
  'Two allowances, not one': 'دو الاؤنس، ایک نہیں',
  'What the permissible stock variation is actually made of':
    'جائز اسٹاک ویری ایشن اصل میں کن چیزوں سے بنتا ہے',
  'The gap between them is the variation': 'ان دونوں کے درمیان کا فرق ہی ویری ایشن ہے',
  'allowed on the stock in the tank': 'ٹینک میں موجود اسٹاک پر جائز',
  'The evaporation and handling allowance': 'بخارات اور ہینڈلنگ کا الاؤنس',
  'When the second one applies': 'دوسرا کب لاگو ہوتا ہے',
  '4% of stock': 'اسٹاک کا 4%',
  'The band is not the same both ways': 'حد دونوں طرف ایک جیسی نہیں ہے',
  'Your daily variation, with the band already worked out':
    'آپ کا روزانہ ویری ایشن، جس میں حد پہلے سے نکال دی گئی ہے',
  'Seven conditions': 'سات شرطیں',
  'The short list checked before your next load':
    'آپ کے اگلے لوڈ سے پہلے جانچی جانے والی مختصر فہرست',
  'conditions, before every load': 'شرطیں، ہر لوڈ سے پہلے',
  'The seven': 'وہ سات',
  'Either way, it starts with something you can do today':
    'دونوں صورتوں میں، شروعات ایسی چیز سے ہوتی ہے جو آپ آج کر سکتے ہیں',
  'One condition open': 'ایک شرط کھلی ہے',
  'You find out once it is late': 'آپ کو تب پتا چلتا ہے جب دیر ہو چکی ہوتی ہے',
  'Which condition is open, in plain words': 'کون سی شرط کھلی ہے، سادہ لفظوں میں',
  'Which day does the tanker belong to?': 'ٹینکر کس دن کا شمار ہوگا؟',
  'A night delivery, a morning entry, and the day it counts on':
    'رات کی ڈیلیوری، صبح کی انٹری، اور وہ دن جس پر وہ گنی جاتی ہے',
  'Which day is the tanker?': 'ٹینکر کون سے دن کا ہے؟',
  'One tanker, two dates': 'ایک ٹینکر، دو تاریخیں',
  'Tanker emptied': 'ٹینکر خالی کر دیا گیا',
  'days, for a single tanker': 'دن، ایک ٹینکر کے لیے',
  'Count it on the day it was emptied': 'اسے اسی دن گنیں جس دن وہ خالی کیا گیا',
  'A different date each time': 'ہر بار الگ تاریخ',
  'Every delivery, the same rule every time': 'ہر ڈیلیوری، ہر بار وہی اصول',
  'The testing litres': 'ٹیسٹنگ کے لیٹر',
  'Through the meter but never sold — and only if it goes back':
    'میٹر سے گزرا مگر بکا نہیں — اور صرف تب جب وہ واپس جائے',
  'Drawn into the measure': 'ماپ میں کھینچا گیا',
  'Put back': 'واپس ڈال دیا گیا',
  'Four columns in the register': 'رجسٹر میں چار کالم',
  'A shortage that was only test fuel': 'ایسی کمی جو صرف ٹیسٹ کا ایندھن تھی',
  'Test fuel, kept in its own column': 'ٹیسٹ کا ایندھن، اپنے الگ کالم میں',
  'The wall before the books': 'کھاتوں سے پہلے کی دیوار',
  'The papers that must hang, and the sheets that must be filled':
    'وہ کاغذات جو لگے ہونے چاہییں، اور وہ شیٹیں جو بھری ہونی چاہییں',
  'What has to be on show': 'کیا نظر آنا ضروری ہے',
  'papers that carry the most weight': 'سب سے اہم کاغذات',
  'The list names both, separately': 'فہرست میں دونوں کے نام الگ الگ ہیں',
  'The sheets and the housekeeping': 'شیٹیں اور صفائی ستھرائی',
  'Fill the sheets': 'شیٹیں بھریں',
  'Nobody rings you': 'آپ کو کوئی فون نہیں کرتا',
  'Every licence date, in one place': 'لائسنس کی ہر تاریخ، ایک جگہ',
  'The water dip': 'پانی کی ڈپ',
  'The reading everyone takes and nobody reads': 'وہ ریڈنگ جو سب لیتے ہیں اور کوئی پڑھتا نہیں',
  'Every tank, every day': 'ہر ٹینک، ہر روز',
  'Paste on the rod': 'راڈ پر پیسٹ لگائیں',
  'The tank dip': 'ٹینک کی ڈپ',
  'You will not see it. It goes out anyway.': 'آپ اسے نہیں دیکھیں گے۔ پھر بھی یہ چلا جاتا ہے۔',
  'What goes into the register': 'رجسٹر میں کیا جاتا ہے',
  "Every tank's water dip, every single day": 'ہر ٹینک کی پانی کی ڈپ، ہر ایک دن',
  'The two-hour window': 'دو گھنٹے کی کھڑکی',
  'The water check, and why it cannot be filled in later':
    'پانی کی جانچ، اور اسے بعد میں کیوں نہیں بھرا جا سکتا',
  'windows of two hours each': 'دو دو گھنٹے کی کھڑکیاں',
  'What one window records': 'ایک کھڑکی میں کیا درج ہوتا ہے',
  'Water-finding paste': 'پانی پکڑنے والا پیسٹ',
  'Inside the window': 'کھڑکی کے اندر',
  'There is no undo': 'اسے واپس نہیں کیا جا سکتا',
  'Every window, in its own time': 'ہر کھڑکی، اپنے وقت پر',
  'Daily Sales Report (DSR)': 'روزانہ فروخت کی رپورٹ (DSR)',
  'SAFETY DECLARATION': 'حفاظتی ڈیکلریشن',
  'WASHROOM CLEANLINESS': 'واش روم کی صفائی',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP ایکنالجمنٹ',
  'ACKNOWLEDGEMENT PENDING': 'اکنالجمنٹ باقی ہے',
  'DU OTP acknowledgement pending': 'DU OTP ایکنالجمنٹ پینڈنگ',
  'A DU OTP acknowledgement is pending': 'ایک DU OTP ایکنالجمنٹ پینڈنگ ہے',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'ہم نے DU OTP ایکنالجمنٹ IndianOil کو جمع کر دیا ہے:',
  'We submitted the DU OTP acknowledgement': 'ہم نے DU OTP ایکنالجمنٹ جمع کر دیا',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'ہم نے آپ کا DU OTP ایکنالجمنٹ IndianOil کو جمع کر دیا',
  'A short video': 'ایک مختصر ویڈیو',
  'OTHER MOVEMENTS': 'دوسری نقل و حرکت',
  'Open the app': 'ایپ کھولیں',
  'a photo': 'ایک تصویر',
  'a video': 'ایک ویڈیو',
  'a voice note': 'ایک وائس نوٹ',
  'a document': 'ایک دستاویز',
  'Tanker receipt acknowledged': 'ٹینکر کی وصولی کا اکنالجمنٹ ہو گیا',
  Acknowledged: 'اکنالج ہو گیا',
  'IndianOil invoice': 'IndianOil والی انوائس',
  'There is no DU OTP acknowledgement pending.': 'کوئی DU OTP ایکنالجمنٹ پینڈنگ نہیں ہے۔',
  'Automation testing': 'آٹومیشن ٹیسٹنگ',
  'Acknowledge my TT': 'میرے TT کا اکنالجمنٹ کریں',
  'DU OTP acknowledgement': 'DU OTP ایکنالجمنٹ',
  'TT acknowledgement': 'TT اکنالجمنٹ',
  'Tanker assigned — order {0}.': 'ٹینکر مقرر کر دیا گیا — آرڈر {0}۔',
  'Tanker assigned — your order.': 'ٹینکر مقرر کر دیا گیا — آپ کا آرڈر۔',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ٹینکر مقرر ہو چکا تھا — آرڈر {0} (ابھی پورٹل پر دیکھا گیا)۔',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ٹینکر مقرر ہو چکا تھا — آپ کا آرڈر (ابھی پورٹل پر دیکھا گیا)۔',
  '{0} tanker': '{0} ٹینکر',
  '{0} tankers': '{0} ٹینکر',
  'Started {start}': 'شروع ہوا {start}',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} کے لیے آپ کے کیلیبریشن سبسڈی کلیم کے واسطے آپ کے دستخط والا ایک خط درکار ہے۔ ہم نے آپ کے لیے خط بنا دیا ہے، وہ اس میسج کے ساتھ لگا ہوا ہے۔',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'یاد دہانی: ہم کیلیبریشن کلیم ({en}) کے لیے آپ کے دستخط شدہ خط کا اب بھی انتظار کر رہے ہیں۔',
  'Your order': 'آپ کا آرڈر',
  '{0} thing left today': 'آج {0} کام باقی ہے',
  '{0} things left today': 'آج {0} کام باقی ہیں',
  ' — {0} late': ' — {0} دیر سے',
  'Valid till {expiresOn}.': 'یہ {expiresOn} تک درست رہے گا۔',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil کے پورٹل پر {0} DU OTP اکنالجمنٹ باقی ہیں:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil کے پورٹل پر ایک DU OTP اکنالجمنٹ باقی ہے:',
  '1 acknowledgement': '1 ایکنالجمنٹ',
  '{0} acknowledgements': '{0} ایکنالجمنٹ',
  'Short by: {rupees}': 'کمی کی رقم: {rupees}',
  'All clear {fmtClock}': 'سب ٹھیک ہے {fmtClock}',
  'Next: {nextDate}': 'اگلی تاریخ: {nextDate}',
  'Next check: {nextWords}': 'اگلی جانچ: {nextWords}',
  'FY {financialYear}': 'مالی سال {financialYear}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} میں (متوقع {fmtSeconds2})',
  'Welcome to Dealer Kavach': 'Dealer Kavach میں خوش آمدید',
  'Dealer Kavach: your code': 'Dealer Kavach: آپ کا کوڈ',
  'Your Dealer Kavach code': 'آپ کا Dealer Kavach کوڈ',
  'XtraMile diesel': 'XtraMile ڈیزل',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat میں خوش آمدید',
  ' — IndianOil: "{reason}"': ' — IndianOil کی طرف سے: "{reason}"',
  'IndianOil portal': 'IndianOil پورٹل',
  'IndianOil says': 'IndianOil کہتا ہے',
  'IndianOil reference {ref}': 'IndianOil ریفرنس {ref}',
  'IndianOil reference ': 'IndianOil کا حوالہ ',
  'IndianOil\'s reason: "{reason}"': 'IndianOil کی وجہ: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil کی وجہ: "{notExecutedReason}"',
  'Indian Oil portal': 'Indian Oil پورٹل',
  'What Kavach is': 'Kavach کیا ہے',
  'Khata Kavach Pump: Paytm’s own list (MID and Merchant Key)':
    'Khata Kavach Pump: Paytm کی اپنی فہرست (MID اور Merchant Key)',
  'Paytm’s own list (MID and Merchant Key)': 'Paytm کی اپنی فہرست (MID اور Merchant Key)',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: پیٹرول پمپ کا لنک، پہلی بار',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: مینیجر اور ٹرکس شامل کریں',
  'With MDG Services': 'MDG Services کے ساتھ',
  'Keep insulation mat in panel room': 'پینل روم میں انسولیشن میٹ رکھیں',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ڈیلیوری کی تاریخ گزر چکی ہے، اور پورٹل پر اب بھی "ORDER NOT EXECUTED" ہے۔',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'انسولیشن میٹ بجلی کے پینل کے سامنے بچھی ہے۔ تصویر میں میٹ اور پینل دونوں نظر آتے ہیں۔',
  '1 ITEM NOT CLEAR': '1 چیز واضح نہیں',
  '{0} ITEMS NOT CLEAR': '{0} چیزیں واضح نہیں',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} کی پانی کی جانچ کی رپورٹ تیار ہے۔ {totalSlots} میں سے {recordedSlots} وقفے درج ہوئے اور باقی درج نہیں ہو سکے۔ کون سے درج نہیں ہوئے، یہ دیکھنے کے لیے براہ کرم رپورٹ کھولیں۔',
  '{enWindows} missed': '{enWindows} درج نہیں ہوئے',
  MISSED: 'درج نہیں ہوئے',
  Missed: 'درج نہیں ہوا',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ایپ کا تعارف',
  'by {day}': '{day} تک',
  '{kl} KL in all': 'کل ملا کر {kl} KL',
  'Five wrong PINs': 'پانچ غلط PIN',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'بل کس چیز کا ہے، ایک لنک اور ایک منظوری، پھر ہر مہینے اسی تاریخ کو؛ ایپ میں رسید اور GST انوائس؛ کسی بھی وقت Autopay بند کریں؛ اگر آپ مطمئن نہ ہوں تو پہلے مہینے کا پورا ریفنڈ ملتا ہے',
  'Not happy: the first month back in full': 'مطمئن نہ ہوں تو: پہلے مہینے کی پوری رقم واپس',
  '{n} day': '{n} دن',
  '{n} days': '{n} دن',
  '{n} nozzle': '{n} نوزل',
  '{n} nozzles': '{n} نوزل',
  '{n} point': '{n} پوائنٹ',
  '{n} points': '{n} پوائنٹ',
  '{n} min': '{n} منٹ',
  '{n} s': '{n} سیکنڈ',
  'morning {time}': 'صبح {time}',
  'afternoon {time}': 'دوپہر {time}',
  'evening {time}': 'شام {time}',
  'night {time}': 'رات {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} کے لیے ({each} فی کس)',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'لوڈ پلان کی تجویز ({planDay}){n2}: {linesText}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'براہ کرم کیلیبریشن کلیم کا دستخط شدہ خط ({en}) دوبارہ بھیجیں۔ {reason}\n{en2}',
  'That is: {fuels}': 'یعنی: {fuels}',
  ', for {when}': '، {when} کے لیے',
  'A full tanker': 'پورا ٹینکر',
  'Half a tanker': 'آدھا ٹینکر',
  '{a} or {b}': '{a} یا {b}',
  '{no} has a tanker{n2} ({what}){checked}': '{no} کے لیے ٹینکر ہے{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'ہم آپ کے جی ہاں کے آدھے گھنٹے بعد تک کوشش کرتے رہیں گے اور آپ کو یہیں بتائیں گے۔ اگر جلدی ہے تو آپ خود پورٹل پر لگا سکتے ہیں — پھر ہمیں یہیں بتا دیں، تاکہ دو بار نہ لگے۔',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'آپ کے کھاتے کے آخری {0} اندراجات، جو نہ ایندھن تھے، نہ آپ کی جمع اور نہ آپ کی کارڈ فروخت۔',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'آپ کے کھاتے کا آخری {0} اندراج، جو نہ ایندھن تھا، نہ آپ کی جمع اور نہ آپ کی کارڈ فروخت۔',
  'Reference: {ref}.': 'ریفرنس: {ref}۔',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG نے "{titleEn}" پر یہ دیکھا:\n{note}',
  'Order a tanker today': 'آج ٹینکر کا آرڈر دیں',
  'Order {0} tankers today': 'آج {0} ٹینکروں کا آرڈر دیں',
  '{fuels} is running out': '{fuels} ختم ہو رہا ہے',
  '{fuels} are running out': '{fuels} ختم ہو رہے ہیں',
  '{a} and {b}': '{a} اور {b}',
  '{a}, {b} and {c}': '{a}، {b} اور {c}',
  '{a}, {b}, {c} and {d}': '{a}، {b}، {c} اور {d}',
  'the depot is closed on {days}': 'ڈپو {days} کو بند ہے',
  '{0} windows missed': '{0} ونڈو درج نہیں ہوئیں',
  '{0} window missed': '{0} ونڈو درج نہیں ہوئی',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} میں سے {nozzlesIncluded} نوزل کے لیے ({each} فی کس)',
  '{fmtNum} rupees': '{fmtNum} روپے',
  'People present {present}.': 'موجود لوگ {present}۔',
  'Head count short {short}.': 'گنتی میں {short} کی کمی رہی۔',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} کا {name} {when}۔',
  'Until {fmtDay}': '{fmtDay} تک',
  'and {more} more paper': 'اور {more} مزید کاغذ',
  'and {more} more papers': 'اور {more} مزید کاغذات',
  'and {moreCount} more': 'اور {moreCount} مزید',
  'Tank Hisaab': 'ٹینک کا حساب',
  'See tank hisaab': 'ٹینک کا حساب دیکھیں',
  'The fuel adds up': 'تیل کا حساب پورا ہے',
  '{n} more than it should be': 'حساب سے {n} زیادہ',
  'On this much sale, a loss of up to {n} is normal.':
    'اتنی فروخت پر {n} تک کی کمی معمول کی بات ہے۔',
  'Was in the tank': 'ٹینک میں تھا',
  'Came by tanker': 'ٹینکر سے آیا',
  'Sold from the nozzles': 'نوزل سے بکا',
  'Should be left': 'اتنا بچنا چاہیے تھا',
  'Was left': 'اتنا بچا',
  'What is left in the tank matches the sum.': 'ٹینک میں بچا ہوا تیل حساب سے ملتا ہے۔',
  'The tank has less fuel than it should.': 'ٹینک میں حساب سے کم تیل ہے۔',
  'The tank has more fuel than it should.': 'ٹینک میں حساب سے زیادہ تیل ہے۔',
  'Net difference': 'کل فرق',
  'Within normal loss (up to {n})': 'معمول کی کمی کے اندر ({n} تک)',
  'Normal loss is up to {n}': '{n} تک کی کمی معمول کی بات ہے',
  'This much extra is normal': 'اتنا زیادہ ہونا معمول کی بات ہے',
  'More than is normal': 'معمول سے زیادہ ہے',
  'What was actually left?': 'اصل میں کتنا بچا؟',
  'Should be left (calculated)': 'بچنا چاہیے تھا (حساب سے)',
  'Actually left (dip)': 'اصل میں بچا (ڈِپ)',
  Difference: 'فرق',
  'Your tanks': 'آپ کے ٹینک',
  'Adds up': 'حساب پورا',
  Extra: 'زیادہ',
  '{n} tankers': '{n} ٹینکر',
  'Tankers and nozzles': 'ٹینکر اور نوزل',
  'How Tank Hisaab works': 'ٹینک کا حساب کیسے ہوتا ہے',
  'From one low point of the tank to the next': 'ٹینک میں تیل کم ہونے سے اگلی بار کم ہونے تک',
  'Was in the tank + tanker invoices − nozzle sales':
    'ٹینک میں تھا + ٹینکر کا انوائس − نوزل کی فروخت',
  'That is what should be left': 'اتنا تیل بچنا چاہیے تھا',
  'We match it with the dip and show the difference': 'ڈِپ سے ملا کر فرق بتاتے ہیں',
  'Fuel used to test the nozzles is not counted as sold.':
    'نوزل کی جانچ کا تیل فروخت میں نہیں گنا گیا۔',
  'Why it matters': 'یہ کیوں ضروری ہے',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ٹینکر 50 سے 100 لیٹر کم آئے تو بھرے ٹینک میں پتا نہیں چلتا، اور یہی کمی جڑتی جاتی ہے۔ ہم روز IRAS سے پورا حساب ملاتے ہیں، آپ کو کچھ نہیں کرنا۔',
  'Choose other dates': 'دوسری تاریخ چنیے',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ٹینک {tank}: اس کی گیج IRAS میں ریڈنگ نہیں دے رہی، اس لیے تیل کا حساب نہیں مل سکتا۔',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ٹینک {tank}: ایک ٹینکر کا انوائس IRAS میں نہیں بھرا ہے۔ اسے وہاں بھر کر پھر پوچھ لیجیے۔',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ٹینک {tank}: IRAS میں اس کے نئے اعداد آپس میں نہیں مل رہے، اس لیے ہم نے نہیں بھیجے۔',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ٹینک {tank}: اس کی کچھ تازہ فروخت شاید ابھی IRAS میں نہیں پہنچی۔ کل پھر پوچھ لیجیے۔',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ٹینک {tank}: ابھی حساب نہیں بنا۔ ٹینک {litres} L سے نیچے جائے، بھرے، اور پھر نیچے جائے، تب بنے گا۔',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'یہ سب سے نیا حساب ہے، ابھی IRAS دیکھ کر بنایا ہے۔ ٹینک پھر خالی ہونے پر اس کا اگلا حساب بنے گا۔',
  'We checked IRAS just now. There is no result to send yet.':
    'ہم نے ابھی IRAS میں دیکھا۔ بھیجنے لائق کوئی حساب ابھی نہیں بنا ہے۔',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS میں آپ کے پمپ پر ٹینک {tank} نہیں دکھ رہا۔ ٹینک کا نمبر ایک بار دیکھ لیجیے۔',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ابھی ٹھیک سے نہیں کھل رہا، اس لیے ٹینک کا حساب نہیں ملا پائے۔ 10-15 منٹ بعد پھر پوچھ لیجیے۔',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS نے آپ کا لاگ ان نہیں مانا، اس لیے ٹینک کا حساب نہیں ملا پائے۔ ہم دیکھ کر یہیں بتاتے ہیں۔',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'آج IRAS پر آپ کے ٹینک بہت بار دیکھ چکے ہیں۔ کل پھر پوچھ لیجیے۔',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'ہم ابھی IRAS سے آپ کے پمپ کا پچھلا مہینہ پڑھ رہے ہیں۔ ایک گھنٹے بعد پھر پوچھ لیجیے۔',
  'Tankers in between': 'بیچ میں آئے ٹینکر',
  'Sold from each nozzle': 'ہر نوزل کی فروخت',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'یہ تیل یا تو ٹینکر میں کم آیا، یا اس کے بعد کم ہوا۔ اگلا ٹینکر خالی کرانے سے پہلے اور بعد میں ڈِپ ضرور لیجیے۔',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ایسا تب ہوتا ہے جب کوئی نوزل میٹر سے کم تیل دے رہی ہو، یا ٹینکر میں تیل زیادہ آیا ہو۔ نوزل کو 5 لیٹر کے ماپ سے جانچ لیجیے۔',
  'Tank {t}: the fuel adds up': 'ٹینک {t}: حساب پورا ہے',
  'Tank {t}: {n} short': 'ٹینک {t}: {n} کم',
  'Tank {t}: {n} extra': 'ٹینک {t}: {n} زیادہ',
  'This is more than the normal loss. Please look at the report.':
    'یہ معمول کی کمی سے زیادہ ہے۔ رپورٹ دیکھ لیجیے۔',
  'Please get the nozzles checked. The report has the details.':
    'نوزل کی جانچ کرا لیجیے۔ رپورٹ میں پوری تفصیل ہے۔',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ٹینک {tank} ({fuel}) کا حساب ملا لیا ہے۔ {litres} لیٹر تیل کم نکلا ہے۔ رپورٹ دیکھ لیجیے۔',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ٹینک {tank} ({fuel}) کا حساب ملا لیا ہے۔ حساب سے {litres} لیٹر تیل زیادہ ہے۔ رپورٹ دیکھ لیجیے۔',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ٹینک {tank} ({fuel}) کا حساب ملا لیا ہے۔ تیل پورا ہے، کوئی کمی نہیں ہے۔',
  'Please check the date once more': 'براہ کرم تاریخ ایک بار پھر جانچ لیں',
  'Please check the fuel once more': 'براہ کرم ایندھن ایک بار پھر جانچ لیں',
  'Please check the quantity once more': 'براہ کرم مقدار ایک بار پھر جانچ لیں',
  'Please check the tanker once more': 'براہ کرم ٹینکر ایک بار پھر جانچ لیں',
  'Please check the split load once more': 'براہ کرم تقسیم شدہ لوڈ ایک بار پھر جانچ لیں',
  'Please check the pump once more': 'براہ کرم پیٹرول پمپ ایک بار پھر جانچ لیں',
  'Please check the order once more': 'براہ کرم آرڈر ایک بار پھر جانچ لیں',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'آخری کریڈٹ رپورٹ ({when}) میں {left} کی رقم باقی تھی؛ یہ آرڈر کم از کم {cost} کا ہے — آرڈر تبھی جائے گا جب رقم کھاتے میں ہو',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'آخری کریڈٹ رپورٹ ({when}) کے بعد {used} کی مالیت کے آرڈر دیے جا چکے ہیں — اب تقریباً {left} کی رقم باقی ہے؛ یہ آرڈر کم از کم {cost} کا ہے — آرڈر تبھی جائے گا جب رقم کھاتے میں ہو',
  'Credit lifted — try again': 'کریڈٹ کھل گیا ہے — دوبارہ کوشش کریں',
  'Money is in — try again': 'رقم جمع ہو گئی ہے — دوبارہ کوشش کریں',
  'The portal did not take the order — IndianOil is holding your credit.':
    'پورٹل نے آرڈر نہیں لیا — IndianOil نے آپ کا کریڈٹ روک رکھا ہے۔',
  'Get the review done with your sales officer, then try again.':
    'اپنے سیلز آفیسر سے ریویو کرا لیں، پھر دوبارہ کوشش کریں۔',
};
