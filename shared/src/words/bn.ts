/**
 * Words overlay for 'bn': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'মেয়াদ পর্যন্ত',
  "We've told the owners; the order is placed only after an owner says yes.":
    'আমরা মালিকদের জানিয়েছি; কোনো মালিক হ্যাঁ বললে তবেই অর্ডার দেওয়া হবে।',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'মালিকদের আগেই জানানো হয়েছে; কোনো মালিক হ্যাঁ বললে তবেই অর্ডার দেওয়া হবে।',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'আপনার একটি অর্ডার এখন আপনার "হ্যাঁ"-র অপেক্ষায় আছে — এটা তাতে যোগ করা হয়নি। আগে সেটা শেষ করুন; ম্যানেজারের অর্ডারও চাইলে তার পরে জ্বালানি, KL আর দিন লিখুন।',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'আপনার একটি অর্ডার আগে থেকেই তৈরি করা হচ্ছে — এটা তাতে যোগ করা হয়নি। ওই অর্ডারে যোগ করতে জ্বালানি আর KL লিখুন; আলাদা অর্ডার চাইলে সেটা বলুন।',
  'To order it, write the fuel, the KL and the day.': 'অর্ডার দিতে জ্বালানি, KL আর দিন লিখুন।',
  "We'll check this and reply right here.": 'আমরা এটা যাচাই করে এখানেই উত্তর দেব।',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'আমরা এখন একটু ব্যস্ত আছি। আপনি যা জিজ্ঞেস করেছেন সবই আমাদের কাছে পৌঁছেছে — আমরা এখানেই উত্তর দেব।',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'নমস্কার! আপনার কী দরকার — রিপোর্ট, ঘনত্ব, কর্মচারীদের পয়েন্ট, নাকি কাগজপত্র?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'আমরা {date}-এর Daily Sales Report পাঠিয়েছি। আমাদের মেসেজের বোতামটি চাপলে সেটা খুলবে।',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date}-এর রিপোর্ট তৈরি আছে এবং আমরা সেটা যাচাই করছি। যাচাই শেষ হলে এখানে পাঠাব।',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date}-এর রিপোর্ট এখনও তৈরি হয়নি। আমরা দেখছি।',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date}-এর রিপোর্ট ঠিক করা হচ্ছে। ঠিক করা শেষ হলেই সংশোধিত রিপোর্টটি এখানে পাঠাব।',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date}-এর রিপোর্ট এখনও তৈরি হয়নি। আমাদের কাছে সবচেয়ে নতুন রিপোর্টটি {have}-এর, আর সেটা আমরা আগেই পাঠিয়ে দিয়েছি — আমাদের মেসেজের বোতামটি চাপলে সেটা খুলবে।',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date}-এর রিপোর্ট এখনও তৈরি হয়নি। আমাদের কাছে সবচেয়ে নতুন রিপোর্টটি {have}-এর, আর সেটা আমরা যাচাই করছি।',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date}-এর রিপোর্ট এখনও তৈরি হয়নি। আমাদের কাছে সবচেয়ে সাম্প্রতিক রিপোর্টটি {have}-এর, আর সেটা ঠিক করা হচ্ছে।',
  'Sending the report for {date} again.': '{date}-এর রিপোর্ট আবার পাঠাচ্ছি।',
  'The density register page for {date} has reached us.':
    '{date}-এর ঘনত্ব রেজিস্টারের পাতা আমাদের কাছে পৌঁছেছে।',
  "The density register page for {date} hasn't reached us.":
    '{date}-এর ঘনত্ব রেজিস্টারের পাতা আমাদের কাছে পৌঁছায়নি।',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date}-এর ঘনত্ব রেজিস্টারের পাতা আমাদের কাছে পৌঁছায়নি। ওই দিনের পাতার একটি ছবি এখানেই পাঠান।',
  'The most recent density register page we have is for {date}.':
    'আমাদের কাছে সবচেয়ে সাম্প্রতিক ঘনত্ব রেজিস্টারের পাতা {date}-এর।',
  'No density register page has reached us yet.':
    'এখনও কোনো ঘনত্ব রেজিস্টারের পাতা আমাদের কাছে পৌঁছায়নি।',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date}-এর জন্য {expected}টির মধ্যে {recorded}টি যাচাই নথিভুক্ত হয়েছে।',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date}-এর জন্য {expected}টির মধ্যে {recorded}টি যাচাই নথিভুক্ত হয়েছে। {window}-এরটি এখন খোলা আছে।',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date}-এর জন্য আমাদের কাছে এখনও কিছু রেকর্ড করা নেই। আমরা বিষয়টা দেখছি।',
  'Your outlet’s {field}: {value}': 'আপনার পেট্রোল পাম্পের {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'আপনার পেট্রোল পাম্পের {field}: {value} — মেয়াদ {expiry} পর্যন্ত।',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'আপনার পেট্রোল পাম্পের {field}: {value} — মেয়াদ {expiry} তারিখে শেষ হয়ে গেছে।',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'আপনার {field} এখনও আমাদের কাছে নেই। আমাদের জানান, আমরা যোগ করে নেব।',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'আপনার পেট্রোল পাম্পের এই তথ্যগুলো আমাদের নথিতে আছে: {items}। কোনটা দরকার, আমাদের বলুন।',
  'No outlet details are recorded with us yet.':
    'পেট্রোল পাম্পের কোনো তথ্য এখনও আমাদের কাছে নথিভুক্ত নেই।',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'এগুলো এখনও বাকি আছে: {items}। পুরো তালিকা আর ছবি কোথায় পাঠাতে হবে, তা নিচের Kavach বোতামের মধ্যে আছে।',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'এখন আপনার দিকে কিছু বাকি নেই। MDG এখনও যা যাচাই করছে তা নিচের Kavach বোতামের মধ্যে দেখা যাবে।',
  'The team has {points} points for {month}.': '{month}-এর জন্য টিমের {points} পয়েন্ট আছে।',
  '{name} is marked on leave for {date}.': '{name}-কে {date}-এর জন্য ছুটিতে দেখানো হয়েছে।',
  '{name} is not marked on leave for {date}.': '{name}-কে {date}-এর জন্য ছুটিতে দেখানো হয়নি।',
  'Points were last submitted for {date} — {points} points.':
    'পয়েন্ট শেষবার জমা দেওয়া হয়েছে {date}-এর জন্য — {points} পয়েন্ট।',
  'No points have been submitted yet.': 'এখনও কোনো পয়েন্ট জমা দেওয়া হয়নি।',
  'These services are running for your outlet: {services}':
    'আপনার পেট্রোল পাম্পের জন্য এই পরিষেবাগুলো চলছে: {services}',
  'No services are running for your outlet at the moment.':
    'এই মুহূর্তে আপনার পেট্রোল পাম্পের জন্য কোনো পরিষেবা চলছে না।',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} আপনার পেট্রোল পাম্পের জন্য চলছে না। যেগুলো চলছে: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} আপনার পেট্রোল পাম্পের জন্য চলছে না, আর অন্য কোনো পরিষেবাও চলছে না।',
  'The last work logged was on {date} — {service}.':
    'শেষ কাজ নথিভুক্ত হয়েছে {date} তারিখে — {service}।',
  'No work has been logged yet.': 'এখনও কোনো কাজ নথিভুক্ত হয়নি।',
  'We need these papers from you: {items}': 'আপনার কাছ থেকে আমাদের এই কাগজপত্র দরকার: {items}',
  'No papers are outstanding right now.': 'এই মুহূর্তে কোনো কাগজপত্র বাকি নেই।',
  'These papers of yours are on our file: {items}':
    'আপনার এই কাগজপত্রগুলো আমাদের কাছে আছে: {items}',
  'None of your papers are on our file yet.': 'আপনার কোনো কাগজপত্র এখনও আমাদের কাছে নেই।',
  'These papers are running out: {items}': 'এই কাগজপত্রগুলোর মেয়াদ ফুরিয়ে আসছে: {items}',
  'Your {paper} — valid till {expiry}.': 'আপনার {paper} — মেয়াদ {expiry} পর্যন্ত।',
  'Your {paper} — it expired on {expiry}.': 'আপনার {paper} — মেয়াদ {expiry} তারিখে শেষ হয়ে গেছে।',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'আপনার {paper} আমাদের কাছে আছে। এতে মেয়াদের কোনো তারিখ নথিভুক্ত নেই।',
  'Sending your {paper}.': 'আপনার {paper} পাঠাচ্ছি।',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'আপনার {paper} পাঠাচ্ছি। এর মেয়াদ আর নেই — {validity}।',
  "We'll check the rest and reply right here.": 'বাকিটা আমরা যাচাই করে এখানেই উত্তর দেব।',
  "Nothing is waiting on you right now — what's left is on our side.":
    'এখন আপনার কাছে কিছু আটকে নেই — যা বাকি আছে তা আমাদের দিকে।',
  'We need these from you: {items}': 'আপনার কাছ থেকে আমাদের এগুলো দরকার: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'আপনার দিকে কিছু বাকি নেই। এগুলো আমাদের কাছে আছে এবং আমরা দেখছি: {items}',
  "You're welcome. Anything else, just say so here.":
    'ধন্যবাদের কিছু নেই। আর কিছু লাগলে এখানেই বলুন।',
  'All good here, thank you! What would you like to check about your outlet?':
    'সব ঠিক আছে, ধন্যবাদ! আপনার পেট্রোল পাম্পের কী যাচাই করতে চান?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'এই সংখ্যাটা আমরা চ্যাটে দিতে পারি না। আমরা বিষয়টা দেখে এখানেই উত্তর দেব।',
  "Right — we'll take this up and reply right here.":
    'ঠিক আছে — আমরা এটা হাতে নিয়ে এখানেই উত্তর দেব।',
  "Got what you sent. We'll take a look and reply right here.":
    'আপনার পাঠানো জিনিস পেয়েছি। আমরা দেখে এখানেই উত্তর দেব।',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'আমরা এই ভয়েস মেসেজটা বুঝতে পারিনি। দয়া করে আবার রেকর্ড করুন, অথবা আপনার প্রশ্ন এখানে লিখুন।',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'এই ভয়েস মেসেজটা আমাদের জন্য খুব লম্বা। দয়া করে ছোট একটি পাঠান, অথবা আপনার প্রশ্ন এখানে লিখুন।',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'আমরা এই ভয়েস মেসেজটা বুঝতে পারিনি। আমরা দেখব — অথবা আপনি এখানে লিখেও দিতে পারেন।',
  "This one needs a proper look from us — we'll reply right here.":
    'এটা আমাদের ঠিকমতো দেখতে হবে — আমরা এখানেই উত্তর দেব।',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'উত্তর দেওয়ার আগে আমরা নিশ্চিত হতে চাই — যাচাই করে এখানেই উত্তর দেব।',
  'We will see this in the morning and reply right here.':
    'আমরা এটা সকালে দেখব এবং এখানেই উত্তর দেব।',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'আমরা এটা বুঝতে পারিনি, তাই আপনার মেসেজগুলো দেখছি। আমরা এখানে উত্তর দেব।',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'আমরা শুধু আপনার নিজের পেট্রোল পাম্পের রেকর্ড দেখতে পারি। এটা অন্য কোনো পেট্রোল পাম্পের বিষয়ে হলে আমাদের এখানেই বলুন।',
  "Tell us the name and we'll check it for you.":
    'নামটা আমাদের বলুন, আমরা আপনার জন্য যাচাই করে দেব।',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date}-এর ঘনত্ব রেজিস্টারের পাতা পেয়েছি এবং সেটা নথিভুক্ত হয়েছে। আমরা দেখব।',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ছবি পেয়েছি। কয়েকটা বিষয় অপেক্ষায় আছে — {items} — তাই ছবিটা কোনটার জন্য, তা আমরা নিশ্চিত নই। ছবিটা যেটার জন্য, আমাদের সেই মেসেজের “ছবি পাঠান” চাপুন। আমরাও ছবিটা দেখব।',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ছবি পেয়েছি, আমাদের কাছে আছে। এখন আপনার দিক থেকে কিছু বাকি নেই, তবুও আমরা এটা একবার দেখব।',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ছবি পেয়েছি, আমরা দেখব। কিন্তু আপনার অর্ডার এখনও সম্পূর্ণ হয়নি — দয়া করে আমাদের ওপরের প্রশ্নের উত্তর এখানে দিন।',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ছবি পেয়েছি, আমরা দেখব। কিন্তু আপনার অর্ডার এখনও সম্পূর্ণ হয়নি — আমাদের নিচের প্রশ্নের উত্তর বেছে নিন, অথবা এখানে লিখুন।',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ছবি পেয়েছি, আমাদের কাছে আছে, কিন্তু সেই দিনের রেজিস্টারে এটা যোগ করতে পারিনি। আমরা এটা ঠিক করে নেব।',
  Autopay: 'অটোপে',
  'Autopay is on': 'অটোপে চালু আছে',
  'Autopay stopped': 'অটোপে থেমে গেছে',
  'Autopay did not go through': 'অটোপে হয়নি',
  'Autopay has ended': 'অটোপে শেষ হয়ে গেছে',
  'We will refund your first month. Our team will call you about it.':
    'আমরা আপনার প্রথম মাসের টাকা ফেরত দেব। আমাদের টিম এ নিয়ে আপনাকে ফোন করবে।',
  'Refund done': 'টাকা ফেরত হয়ে গেছে',
  'Payment date moved': 'পেমেন্টের তারিখ সরানো হয়েছে',
  'Payment received': 'পেমেন্ট পাওয়া গেছে',
  'Got it, thank you. Anything else you wanted to ask?': 'বুঝেছি, ধন্যবাদ। আর কিছু জানতে চান?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'হয়ে গেছে — MDG টিমের কেউ আপনাকে ফোন করবেন। আমরা প্রতিদিন সকাল 9টা থেকে রাত 9টা পর্যন্ত কাজ করি।',
  'We have finished this.': 'আমরা এটা শেষ করেছি।',
  'New message': 'নতুন মেসেজ',
  'You have a new message': 'আপনার একটি নতুন মেসেজ এসেছে',
  '🎤 Voice message': '🎤 ভয়েস মেসেজ',
  '📷 Photo': '📷 ছবি',
  '🎬 Video': '🎬 ভিডিও',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'দুঃখিত, এতে একটু বেশি সময় লাগছে। আমরা কাজ করছি এবং শীঘ্রই এখানে জানাব।',
  'Tap “Send photo” below.': 'নিচে “ছবি পাঠান” চাপুন।',
  'Tap “Send photo” below, or choose a file.': 'নিচে “ছবি পাঠান” চাপুন, অথবা একটি ফাইল বেছে নিন।',
  'We could not open that file. Please send a photo or PDF.':
    'আমরা ওই ফাইলটি খুলতে পারিনি। দয়া করে একটি ছবি বা PDF পাঠান।',
  'We could not open that file. Please send a photo.':
    'আমরা ওই ফাইলটি খুলতে পারিনি। দয়া করে একটি ছবি পাঠান।',
  'We already have one for this and are checking it.':
    'এর জন্য আমাদের কাছে আগেই একটি আছে এবং আমরা সেটা যাচাই করছি।',
  'We could not record this photo. We will look at it.':
    'আমরা এই ছবিটি নথিভুক্ত করতে পারিনি। আমরা এটা দেখব।',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'আপনার ক্রেডিট ও DOD রিপোর্ট তৈরি হয়েছে। আমরা একবার যাচাই করছি এবং শীঘ্রই এখানে পাঠাব।',
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'আমরা এখন আপনার ক্রেডিট ও DOD রিপোর্ট তৈরি করতে পারিনি। আমরা বিষয়টি দেখছি। দয়া করে 10-15 মিনিট পরে আবার চান।',
  'The IndianOil portal shows no dues for you.': 'IndianOil পোর্টালে আপনার কোনও বাকি দেখাচ্ছে না।',
  "This month's earlier sales": 'এই মাসে আগে হওয়া বিক্রি',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'মাস বদলে গেছে — এখন মোট হিসাব পুরো মাসের, তাই এখানে কিছু পূরণ করার নেই।',
  'Yes, this is right': 'হ্যাঁ, এটা ঠিক আছে',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'এই মাসের মোটের মধ্যে আমাদের প্রথম রিপোর্টের আগের দিনগুলো ধরা নেই। দয়া করে নিচে আপনার রেজিস্টার থেকে সেই অঙ্কটা পূরণ করুন।',
  "Fill in this month's earlier sales": 'এই মাসের আগের বিক্রি পূরণ করুন',
  'The report you asked for.': 'আপনার চাওয়া রিপোর্ট।',
  'Fuel purchase invoice': 'জ্বালানি কেনার ইনভয়েস',
  'Deposit from the dealer': 'ডিলারের জমা',
  'Fleet card sales settled': 'ফ্লিট কার্ডের বিক্রির নিষ্পত্তি হয়েছে',
  'Commission paid to the dealer': 'ডিলারকে পরিশোধ করা কমিশন',
  'Interest charged on the outstanding': 'বাকি টাকার উপর সুদ ধরা হয়েছে',
  'Charge on the account': 'অ্যাকাউন্টে চার্জ',
  'Loan / EMI recovery': 'ঋণ / EMI আদায়',
  'Entry posted on the wrong side': 'ভুল দিকে এন্ট্রি হয়েছে',
  'Unrecognised ledger entry': 'অচেনা খতিয়ান এন্ট্রি',
  'Outstanding does not match the portal': 'বাকি টাকা পোর্টালের সঙ্গে মিলছে না',
  Diesel: 'ডিজেল',
  Petrol: 'পেট্রোল',
  'Pump details': 'পাম্পের বিবরণ',
  'A few things about your pump. Fill them once; you can change them later.':
    'আপনার পাম্প সম্পর্কে কয়েকটা কথা। একবার পূরণ করুন; পরে বদলাতে পারবেন।',
  "Please fill in your pump's details — it takes a minute.":
    'দয়া করে আপনার পাম্পের বিবরণ পূরণ করুন — এক মিনিট লাগবে।',
  'Fill in your pump details': 'আপনার পাম্পের বিবরণ পূরণ করুন',
  'Which state is your petrol pump in?': 'আপনার পেট্রোল পাম্প কোন রাজ্যে?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'ব্যাঙ্ক ছুটি এক রাজ্য থেকে আরেক রাজ্যে আলাদা। এতে আপনার ক্রেডিটের পেমেন্টের শেষ তারিখ ঠিক থাকে।',
  email: 'ইমেল',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'এখন আপনার বিল আবার পাঠানো গেল না। একটু পরে আবার বলুন, অথবা ওপরের বিল স্ট্রিপে "আবার পাঠান" চাপুন।',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' বিল আবার পেতে ওপরের বিল স্ট্রিপে "আবার পাঠান" চাপুন।',
  'Complete payment': 'পেমেন্ট সম্পূর্ণ করুন',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach-এ স্বাগতম! এটা MDG টিমের সঙ্গে আপনার সরাসরি চ্যাট — এখানে যা খুশি জিজ্ঞেস করুন। নিচে অ্যাপ কীভাবে কাজ করে তার একটি ছোট ভিডিও আছে। এতে আপনার অংশীদারকে আরেকজন মালিক হিসেবে যোগ করার উপায়ও দেখানো আছে, যাতে আমরা যা জানতে চাই, আপনাদের দুজনের যে কেউ তা ভরে দিতে পারেন। শুরু করতে, আপনার পেট্রোল পাম্প কোন কোম্পানির সঙ্গে, তা আমাদের জানান।',
  'First step: pick your company below.': 'প্রথম ধাপ: নিচে আপনার কোম্পানি বেছে নিন।',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'বিল কোন নাম ও ঠিকানায় করতে হবে? চাইলে GST নম্বর দিন, না চাইলে ছেড়ে দিন।',
  'Your bill has been sent.': 'আপনার বিল পাঠানো হয়েছে।',
  'We have received your payment, thank you!': 'আপনার পেমেন্ট আমরা পেয়েছি, ধন্যবাদ!',
  'Thank you! We are now getting your services ready to start.':
    'ধন্যবাদ! আমরা এখন আপনার সার্ভিসগুলো শুরুর জন্য তৈরি করছি।',
  'We helped you get started in the app.': 'অ্যাপে শুরু করতে আমরা আপনাকে সাহায্য করেছি।',
  "We chose your pump's company for you.": 'আমরা আপনার পাম্পের কোম্পানি আপনার হয়ে বেছে দিয়েছি।',
  'We filled in your bill details for you.': 'আপনার বিলের তথ্য আমরা আপনার হয়ে ভরে দিয়েছি।',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'আপনার সার্ভিস শুরু হয়ে গেছে। প্রথম কয়েক দিন আমাদের টিম সবকিছুর ওপর কড়া নজর রাখবে।',
  "Your pump's company": 'আপনার পাম্পের কোম্পানি',
  'Bill name and address': 'বিলের নাম ও ঠিকানা',
  'Your bill': 'আপনার বিল',
  'Getting your services ready': 'আপনার সার্ভিস তৈরি হচ্ছে',
  'We helped you get started': 'আমরা আপনাকে শুরু করতে সাহায্য করেছি',
  'We chose your company': 'আমরা আপনার কোম্পানি বেছে দিয়েছি',
  'We filled in your bill details': 'আমরা আপনার বিলের তথ্য ভরে দিয়েছি',
  'Your services have started': 'আপনার সার্ভিস শুরু হয়েছে',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'দয়া করে আপনার পেট্রোল পাম্প কোন কোম্পানির সঙ্গে, তা আমাদের জানান। এই চ্যাটে কোম্পানির কার্ডটি খুলে সেটা বেছে নিন। কোনও প্রশ্ন থাকলে এখানে জিজ্ঞেস করুন।',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'আপনার বিলের নাম ও ঠিকানা এখনও বাকি আছে। এই চ্যাটে বিল কার্ডটি খুলে ভরে দিন। কোনো প্রশ্ন থাকলে এখানেই জিজ্ঞেস করুন।',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'আপনার পোর্টালের লগইনগুলো এখনও বাকি আছে। এই চ্যাটে লগইন বক্সটি খুলে সেগুলো যোগ করুন। কোনো প্রশ্ন থাকলে এখানেই জিজ্ঞেস করুন।',
  'Add your portal logins': 'আপনার পোর্টালের লগইনগুলো যোগ করুন',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'কোন পাসওয়ার্ড বদলাতে চান? নিচ থেকে বেছে নিন — তারপর সেখানে নতুনটা লিখুন, অথবা "Forgot password?" চাপুন।',
  'Which password to change': 'কোন পাসওয়ার্ড বদলাবেন',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'আপনার কি ট্যাঙ্কারও আছে? থাকলে আমাদের আপনার IndianOil Partners লগইনও লাগবে। নিচে হ্যাঁ বা না চাপুন।',
  'Do you also own a tanker?': 'আপনার কি ট্যাঙ্কারও আছে?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'রিসেট মাঝপথে থেমে গেছে। আবার শুরু করতে Forgot password আবার চাপুন।',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil আপনার SDMS পাসওয়ার্ডের মেয়াদ শেষ করে দিয়েছে (তারা কয়েক মাস পরপর নতুন পাসওয়ার্ড চায়)। নতুন পাসওয়ার্ড আগেই বানিয়ে থাকলে নিচে লিখুন। না বানিয়ে থাকলে "Forgot password?" চাপুন — SDMS-এ নথিভুক্ত মোবাইলে একটা OTP আসবে; OTP আর আপনার নতুন পাসওয়ার্ড এখানে লিখুন, বাকিটা আমরা করে নেব।',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'আপনার SDMS পাসওয়ার্ড আর কাজ করছে না — হয়তো বদলে গেছে। নতুনটা নিচে লিখুন, অথবা OTP দিয়ে নতুন পাসওয়ার্ড বানাতে "Forgot password?" চাপুন।',
  'Your SDMS password has expired': 'আপনার SDMS পাসওয়ার্ডের মেয়াদ শেষ হয়ে গেছে',
  'Your SDMS password is not working': 'আপনার SDMS পাসওয়ার্ড কাজ করছে না',
  'Your SDMS password has expired, we need a new one':
    'আপনার SDMS পাসওয়ার্ডের মেয়াদ শেষ হয়ে গেছে, আমাদের নতুন পাসওয়ার্ড লাগবে',
  'Your SDMS password is not working, we need a new one':
    'আপনার SDMS পাসওয়ার্ড কাজ করছে না, আমাদের নতুন পাসওয়ার্ড লাগবে',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'আপনার নতুন IRAS পাসওয়ার্ড IndianOil-এর ওয়েবসাইটে বসে গেছে, আর আমরা সেটা সেভ করে রেখেছি। আপনার রিপোর্ট একটু পরেই আবার আসতে শুরু করবে।',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'আমরা আপনার নতুন IRAS পাসওয়ার্ড সেভ করে রেখেছি। IndianOil-এর ওয়েবসাইট স্পষ্ট করে জানায়নি যে পাসওয়ার্ড বদলেছে — পরেরবার আপনার রিপোর্ট চলার সময় এটা যাচাই হবে, আর কাজ না করলে আবার Forgot password চাপুন।',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'আপনার নতুন Old SDMS পাসওয়ার্ড IndianOil-এর ওয়েবসাইটে বসে গেছে, আর আমরা সেটা সেভ করে রেখেছি।',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'আমরা আপনার নতুন Old SDMS পাসওয়ার্ড সেভ করে রেখেছি। IndianOil-এর ওয়েবসাইট স্পষ্ট করে জানায়নি যে পাসওয়ার্ড বদলেছে — কাজ না করলে আবার Forgot password চাপুন।',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'আপনার নতুন SDMS পাসওয়ার্ড IndianOil-এর ওয়েবসাইটে বসে গেছে, আর আমরা সেটা সেভ করে রেখেছি। আপনার সার্ভিস একটু পরেই আবার চলবে।',
  'We saved your new IRAS password': 'আমরা আপনার নতুন IRAS পাসওয়ার্ড সেভ করেছি',
  'We saved your new Old SDMS password': 'আমরা আপনার নতুন Old SDMS পাসওয়ার্ড সেভ করেছি',
  'We saved your new SDMS password': 'আমরা আপনার নতুন SDMS পাসওয়ার্ড সেভ করেছি',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil-এর ওয়েবসাইট রিসেটের জন্য ওই user ID নেয়নি। বক্সে আপনার IRAS user ID লিখুন, তারপর আবার Forgot password চাপুন।',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil-এর কাছে এই IRAS লগইনের কোনো মোবাইল নম্বর নথিভুক্ত নেই, তাই OTP পাঠানো যায়নি। আপনার IndianOil সেলস অফিসারকে নম্বরটা যোগ করতে বলুন, তারপর আবার চেষ্টা করুন। আমাদেরও জানানো হয়েছে।',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil-এর ওয়েবসাইট রিসেটের জন্য ওই user ID নেয়নি। বক্সে আপনার Old SDMS user ID লিখুন, তারপর আবার Forgot password চাপুন।',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil-এর কাছে এই লগইনের কোনো মোবাইল নম্বর নথিভুক্ত নেই, তাই OTP পাঠানো যায়নি। আপনার IndianOil সেলস অফিসারকে নম্বরটা যোগ করতে বলুন, তারপর আবার চেষ্টা করুন। আমাদেরও জানানো হয়েছে।',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'এই OTP-র সময় শেষ হয়ে গেছে। নতুন OTP পেতে Forgot password আবার চাপুন।',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil-এর ওয়েবসাইট OTP ফর্মটি বন্ধ করে দিয়েছে। নতুন OTP পেতে Forgot password আবার চাপুন।',
  'Stopped: the new password was saved in the box instead.':
    'থেমে গেছে: তার বদলে নতুন পাসওয়ার্ডটি বক্সে সেভ করা হয়েছে।',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil-এর কাছে এই পেট্রোল পাম্পের SDMS লগইনের কোনো মোবাইল নম্বর নথিভুক্ত নেই, তাই OTP পাঠানো যায়নি। আপনার IndianOil সেলস অফিসারকে নম্বরটা যোগ করতে বলুন, তারপর আবার চেষ্টা করুন। আমাদেরও জানানো হয়েছে।',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil-এর ওয়েবসাইট রিসেটের জন্য এই পেট্রোল পাম্পের SAP কোড নেয়নি। আমাদের জানানো হয়েছে এবং আমরা এটা ঠিক করে নেব।',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil-এর ওয়েবসাইট এখন ঠিকমতো সাড়া দেয়নি। দয়া করে কয়েক মিনিট পরে Forgot password আবার চাপুন।',
  'The reset could not start just now. Please try again in a minute.':
    'এখন রিসেট শুরু করা যায়নি। দয়া করে এক মিনিট পরে আবার চেষ্টা করুন।',
  'Last inspection report (HPCL)': 'শেষ পরিদর্শন রিপোর্ট (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'রিপোর্টের যে পাতায় পরিদর্শনের তারিখ, সময় এবং মিটার ও ট্যাঙ্কের রিডিং আছে, তার একটি পরিষ্কার ছবি পাঠান। একাধিক পাতা থাকলে প্রতিটির ছবি পাঠান।',
  'A reminder: please send a photo of your last inspection report.':
    'মনে করিয়ে দিচ্ছি: দয়া করে আপনার শেষ পরিদর্শন রিপোর্টের একটি ছবি পাঠান।',
  'Please send a photo of your last inspection report.':
    'দয়া করে আপনার শেষ পরিদর্শন রিপোর্টের একটি ছবি পাঠান।',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS এখন ঠিকমতো খুলছে না, তাই আমরা আপনার স্টক দেখতে পারিনি। আমরা বিষয়টি দেখছি। দয়া করে 10-15 মিনিট পরে আবার চান।',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS আপনার লগইন নেয়নি, তাই আমরা আপনার স্টক দেখতে পারিনি। আমরা দেখছি, আর এখানেই আপনাকে জানাব।',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'গত 24 ঘণ্টায় IRAS-এ আপনার ট্যাঙ্কের কোনও রিডিং নেই। মনে হচ্ছে পাম্পের অটোমেশন (FCC) IRAS-এ ডেটা পাঠাচ্ছে না। আমরা বিষয়টি দেখছি।',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'আজ আমরা পোর্টালে আপনার স্টক আগেই অনেকবার যাচাই করেছি, তাই আজ আর যাচাই করতে পারব না। দয়া করে আগামীকাল আবার চান।',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'আপনার ট্যাঙ্কগুলোর স্টক, {t}-এ IRAS যেমন দেখিয়েছিল:',
  Tank: 'ট্যাঙ্ক',
  water: 'জল',
  'no reading': 'কোনও রিডিং নেই',
  total: 'মোট',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'দয়া করে মনে রাখবেন, এটাই IRAS-এর কাছে থাকা শেষ রিডিং। এরপর নতুন কোনও রিডিং আসেনি।',
  'A DU OTP acknowledgement is waiting': 'একটি DU OTP স্বীকৃতি অপেক্ষা করছে',
  'Send the mock drill report': 'মক ড্রিল রিপোর্ট পাঠান',
  'Send 2 washroom photos': '2টি ওয়াশরুমের ছবি পাঠান',
  'Enter your eMaaptaul login': 'আপনার eMaaptaul লগইন দিন',
  'Confirm your fuel order': 'আপনার ফুয়েল অর্ডার নিশ্চিত করুন',
  'Reply “yes” in the chat': 'চ্যাটে “হ্যাঁ” লিখে উত্তর দিন',
  'MDG needs a photo from you': 'MDG-র আপনার কাছ থেকে একটি ছবি দরকার',
  'Sign the letter and send it back': 'চিঠিতে সই করে ফেরত পাঠান',
  'Choose your oil company': 'আপনার তেল কোম্পানি বেছে নিন',
  'Fill in your billing details': 'আপনার বিলের তথ্য ভরুন',
  'See your bill': 'আপনার বিল দেখুন',
  'Give your portal logins': 'আপনার পোর্টালের লগইনগুলো দিন',
  'One step of your setup is waiting for you': 'আপনার সেটআপের একটি ধাপ আপনার অপেক্ষায় আছে',
  Invoice: 'ইনভয়েস',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'আমরা এখন IndianOil পোর্টালে চালান (TT Acknowledgement) পূরণ করতে পারিনি। আমরা বিষয়টি দেখছি এবং এখানে জানাব।',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — আমরা চালান (TT Acknowledgement) পূরণ করেছি, গাড়ির অবস্থা “চমৎকার” লিখে। প্রতিটি ট্যাঙ্কারের রসিদ এই চ্যাটে আসছে।',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — আমরা এই চালান এখনও পূরণ করতে পারিনি। আমরা বিষয়টি দেখছি এবং এখানে জানাব।',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'আমরা অন্য চালানগুলো এখনও পূরণ করতে পারিনি। আমরা বিষয়টি দেখছি এবং এখানে জানাব।',
  "Invoice {n} was not in the portal's list.": 'ইনভয়েস {n} পোর্টালের তালিকায় ছিল না।',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'আপনার চাওয়া চালানগুলো আগেই পূরণ করা হয়েছিল। পূরণ করার মতো আর কিছু বাকি নেই।',
  'No unfilled challan was found on the portal.': 'পোর্টালে কোনও অপূরণ চালান পাওয়া যায়নি।',
  'STOCK VARIATION': 'স্টক ভেরিয়েশন',
  'Stock check — what to do': 'স্টক যাচাই — কী করতে হবে',
  'DAILY SALES REPORT': 'দৈনিক বিক্রির রিপোর্ট',
  'Yesterday and today': 'গতকাল ও আজের হিসাব',
  'CURRENT DATE AND TIME': 'তারিখ ও সময়',
  'BUSINESS DATE': 'রিপোর্টের তারিখ',
  'The evaporation allowance applies to a shortage only':
    'বাষ্পীভবনের অনুমোদিত সীমা শুধু ঘাটতির ক্ষেত্রে প্রযোজ্য',
  'Stock is fine': 'স্টক ঠিক আছে',
  'WITHIN PERMISSIBLE LIMIT': 'অনুমোদিত সীমার মধ্যে',
  'Stock is short beyond the limit': 'স্টক অনুমোদিত সীমার চেয়েও কম',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'সীমার বেশি ঘাটতি',
  'Stock is over beyond the limit': 'স্টক অনুমোদিত সীমার চেয়েও বেশি',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'সীমার বেশি বাড়তি',
  'EXPLANATION WILL BE CALLED FOR': 'ব্যাখ্যা চাওয়া হবে',
  'SALES CAN BE STOPPED IMMEDIATELY': 'বিক্রি এখনই বন্ধ করা যেতে পারে',
  'WHAT TO DO': 'কী করবেন',
  VARIATION: 'ভেরিয়েশন',
  'Difference between stock and sales': 'স্টক ও বিক্রির পার্থক্য',
  'PERMISSIBLE VARIATION': 'অনুমোদিত ভেরিয়েশন',
  'The allowed band': 'অনুমোদিত সীমা',
  'VARIATION NOT WITHIN LIMIT': 'ভেরিয়েশন সীমার মধ্যে নয়',
  'How far outside the band': 'সীমার কতটা বাইরে',
  TODAY: 'আজ',
  '— today’s sales close on tomorrow’s reading': '— আজকের বিক্রি আগামীকালের রিডিং ধরে হিসাব হবে',
  'receipt entered by hand': 'রসিদ হাতে লেখা হয়েছে',
  'no receipt on the portal; read from the rise in the tank dip':
    'পোর্টালে রসিদ ছিল না; ট্যাঙ্কের ডিপ বাড়া দেখে ধরা হয়েছে',
  'a row with one dip predates per-tank readings': 'একটি ডিপের সারি ট্যাঙ্ক-ভিত্তিক রিডিংয়ের আগের',
  DATE: 'তারিখ',
  DIP: 'ডিপ',
  'WATER<br/>DIP': 'পানি<br/>ডিপ',
  STOCK: 'স্টক',
  'OPENING<br/>STOCK': 'শুরুর<br/>স্টক',
  RECEIPT: 'প্রাপ্তি',
  'TOTAL<br/>STOCK': 'মোট<br/>স্টক',
  'OPENING METRE READING': 'শুরুর মিটার রিডিং',
  TESTING: 'টেস্টিং',
  SALES: 'বিক্রি',
  'CUMULATIVE<br/>SALES': 'মোট<br/>বিক্রি',
  'this month': 'এই মাস',
  REMARKS: 'মন্তব্য',
  'PRODUCT : {1}': 'পণ্য : {1}',
  '{0} of tank stock ({1} L)': 'ট্যাঙ্ক স্টকের {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'বিক্রির উপর {0} বাষ্পীভবন ও হ্যান্ডলিং ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'নির্দেশিকা {0} — ট্যাঙ্ক স্টকের {1} আর বিক্রির উপর বাষ্পীভবন/হ্যান্ডলিংয়ের অনুমোদিত সীমা',
  'MDG GUIDELINE {0}': 'MDG নির্দেশিকা {0}',
  'No action needed — stock is within the allowed limit':
    'কিছু করতে হবে না — স্টক অনুমোদিত সীমার মধ্যে',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU থেকে মাটির নিচের ট্যাঙ্কে ≈ {1} L ঢেলে দিন',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'পরের ডিক্যান্টের আগে ≈ {1} L-এর হিসাব দিন (টেস্টিং / তুলে নেওয়া দেখান)',
  'Total receipt from {0}': '{0} থেকে মোট প্রাপ্তি',
  'Total test from {0}': '{0} থেকে মোট টেস্ট',
  'SOLD {0}': 'বিক্রি {0}',
  SOLD: 'বিক্রি',
  'STOCK IN TANKS NOW': 'এখন ট্যাঙ্কগুলোর স্টক',
  'STOCK IN TANK NOW': 'এখন ট্যাঙ্কের স্টক',
  'RECEIVED {0}': 'প্রাপ্ত {0}',
  RECEIVED: 'প্রাপ্ত',
  '+ sales before {0}': '+ {0}-এর আগের বিক্রি',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'এই মাসের মোট {0} থেকে ধরা হয়েছে; তার আগের বিক্রি এতে নেই। চ্যাটে আপনার নিজের হিসাব পাঠান, তাহলে পুরো মোট দেখা যাবে।',
  'CREDIT & DOD MONITORING': 'ক্রেডিট ও DOD নজরদারি',
  'Your daily credit statement': 'আপনার দৈনিক ক্রেডিটের হিসাব',
  'ADVANCE WITH INDIAN OIL': 'Indian Oil-এর কাছে আপনার অগ্রিম জমা',
  'Your money held in your Indian Oil account': 'আপনার Indian Oil অ্যাকাউন্টে জমা থাকা আপনার টাকা',
  'NOTHING DUE': 'কিছু বাকি নেই',
  'Your account is settled — nothing to deposit':
    'আপনার অ্যাকাউন্টের হিসাব মিটে গেছে — কিছু জমা দিতে হবে না',
  'PAST DEADLINE': 'তারিখ পেরিয়ে গেছে',
  'The amount whose deposit date has passed': 'যে টাকা জমা দেওয়ার তারিখ পেরিয়ে গেছে',
  'OVERDUE AMOUNT': 'তারিখ পেরোনো বাকি টাকা',
  'DUE AMOUNT': 'বাকি টাকা',
  'To deposit in your Indian Oil account': 'Indian Oil অ্যাকাউন্টে জমা দিতে হবে',
  'DUE AMOUNT below is only part of this': 'নিচের জমা দেওয়ার টাকা এর একটি অংশ মাত্র',
  'DUE DATE': 'শেষ তারিখ',
  'DEADLINE WAS': 'শেষ তারিখ ছিল',
  None: 'কিছু নেই',
  'Nothing to pay': 'কিছু দেওয়ার নেই',
  'Last date to deposit': 'জমা দেওয়ার শেষ তারিখ',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ক্রেডিট বন্ধ — রিভিউয়ের তারিখ পেরিয়ে গেছে',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ক্রেডিট বন্ধ — প্রতিটি কেনার দাম আগাম দিতে হবে (cash & carry)।',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'সীমার রিভিউ ও অ্যাকাউন্ট আবার চালু করাতে আপনার সেলস অফিসারের সঙ্গে যোগাযোগ করুন।',
  'YOUR LIMIT': 'আপনার সীমা',
  'CURRENT LIMIT': 'বর্তমান সীমা',
  'The limit set for you': 'আপনার জন্য নির্ধারিত সীমা',
  'AVAILED LIMIT': 'ব্যবহার হয়েছে',
  'Used so far': 'এ পর্যন্ত ব্যবহার',
  'AVAILABLE LIMIT': 'অবশিষ্ট সীমা',
  'Still free to use': 'ব্যবহারের জন্য বাকি',
  'This remaining amount cannot be used while the review is lapsed':
    'রিভিউয়ের তারিখ পেরিয়ে যাওয়ায় এই অবশিষ্ট টাকা এখন ব্যবহার করা যাবে না',
  'FORM OF LIMIT': 'সীমার ধরন',
  'One of these three — yours is highlighted': 'এই তিনটির একটি — আপনারটি আলাদা করে দেখানো',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'রিভিউ নতুন না হওয়া পর্যন্ত এই সীমা বন্ধ — এখন সব কেনাকাটা cash & carry',
  'DATA PREPARED AT': 'হিসাবের সময়',
  'Figures up to this time · later purchases and payments are not in it':
    'এই সময় পর্যন্ত হিসাব · পরের কেনাকাটা ও পেমেন্ট এতে নেই',
  '{0} day ago': '{0} দিন আগে',
  '{0} days ago': '{0} দিন আগে',
  '{0}% used': '{0}% ব্যবহার হয়েছে',
  '{0}% left': '{0}% বাকি',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'সময়সীমা {0} দিন আগে পার হয়েছে — পেমেন্ট হয়তো এখনও দেখা যাচ্ছে না',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'সময়সীমা {0} দিন আগে পার হয়েছে — পেমেন্ট হয়তো এখনও দেখা যাচ্ছে না',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'সময়সীমা কমপক্ষে {0} দিন আগে পার হয়েছে — পেমেন্ট হয়তো এখনও দেখা যাচ্ছে না',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'সময়সীমা কমপক্ষে {0} দিন আগে পার হয়েছে — পেমেন্ট হয়তো এখনও দেখা যাচ্ছে না',
  'Overdue by {0} day — deposit now': '{0} দিন দেরি হয়েছে — এখনই জমা দিন',
  'Overdue by {0} days — deposit now': '{0} দিন দেরি হয়েছে — এখনই জমা দিন',
  'Overdue by at least {0} day — deposit now': 'কমপক্ষে {0} দিন দেরি হয়েছে — এখনই জমা দিন',
  'Overdue by at least {0} days — deposit now': 'কমপক্ষে {0} দিন দেরি হয়েছে — এখনই জমা দিন',
  'Overdue by {0} day': '{0} দিন দেরি হয়েছে',
  'Overdue by {0} days': '{0} দিন দেরি হয়েছে',
  'Due today': 'আজ জমার শেষ দিন',
  'Due tomorrow': 'আগামীকাল জমার শেষ দিন',
  '{0} days left': 'আর {0} দিন বাকি',
};
