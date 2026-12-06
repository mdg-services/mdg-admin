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
  point: 'পয়েন্ট',
  diesel: 'ডিজেল',
  petrol: 'পেট্রোল',
  "Filed by MDG's team on IndianOil's portal for you.":
    'আপনার হয়ে MDG-র টিম IndianOil-এর পোর্টালে জমা দিয়েছে।',
  'Photo is not shown here': 'ছবি এখানে দেখানো হচ্ছে না',
  'Open full screen': 'পুরো স্ক্রিনে খুলুন',
  'Deposit by {day}': '{day}-এর মধ্যে টাকা জমা দিন',
  'Amount to deposit': 'জমা দেওয়ার টাকার পরিমাণ',
  'Deposit today': 'আজ টাকা জমা দিন',
  Overdue: 'মেয়াদ পেরিয়ে গেছে',
  'Deadline passed': 'সময়সীমা পার হয়ে গেছে',
  'IndianOil holds your advance': 'IndianOil-এর কাছে আপনার অগ্রিম জমা আছে',
  'Nothing due': 'কিছু বাকি নেই',
  'No dues': 'কোনো বাকি নেই',
  'Nothing is due on your IndianOil account.': 'আপনার IndianOil অ্যাকাউন্টে কিছু বাকি নেই।',
  'Due soon': 'শিগগিরই জমার শেষ দিন',
  'To deposit': 'জমা করতে হবে',
  Advance: 'অগ্রিম',
  Settled: 'মিটে গেছে',
  'Deadline was {day}': 'সময়সীমা ছিল {day}',
  'Deadline was about {day}': 'সময়সীমা ছিল প্রায় {day}',
  '{d} overdue': '{d} দিন মেয়াদ পেরিয়ে গেছে',
  'At least {d} overdue': 'কমপক্ষে {d} দিন মেয়াদ পেরিয়ে গেছে',
  'Covers {n} missed deadlines': '{n}টি মিস হওয়া সময়সীমা ধরা আছে',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'এর মধ্যে {n} সবচেয়ে পুরনো বাকি, বাকিটাও মেয়াদ পেরিয়ে গেছে।',
  'Your payment may not be posted yet.': 'আপনার পেমেন্ট হয়তো এখনও হিসাবে যোগ হয়নি।',
  'by {day}': '{day}-এর মধ্যে',
  'by about {day}': 'প্রায় {day} নাগাদ',
  'last day today': 'আজ শেষ দিন',
  'last day tomorrow': 'আগামীকাল শেষ দিন',
  '{d} left': '{d} বাকি',
  'Position as of {day}, not today.': '{day}-এর অবস্থা, আজকের নয়।',
  'Credit is locked': 'ক্রেডিট বন্ধ আছে',
  'Pay for each purchase before loading. Call your sales officer.':
    'লোড করার আগে প্রতিটি কেনার টাকা দিন। আপনার সেলস অফিসারকে ফোন করুন।',
  'The review date, {day}, passed {d} ago.': '{day} তারিখের পর্যালোচনার দিন {d} আগে পার হয়ে গেছে।',
  Locked: 'বন্ধ',
  'This remaining amount cannot be used': 'এই রয়ে যাওয়া পরিমাণ ব্যবহার করা যাবে না',
  used: 'ব্যবহার হয়েছে',
  'Used {p} percent of the limit': 'সীমার {p} শতাংশ ব্যবহার হয়েছে',
  'Credit is locked, the limit cannot be used': 'ক্রেডিট বন্ধ আছে, সীমা ব্যবহার করা যাবে না',
  'Used {n}': 'ব্যবহার হয়েছে {n}',
  'Left {n}': 'বাকি {n}',
  'The limit is nearly full': 'সীমা প্রায় পূর্ণ হয়ে গেছে',
  Limit: 'সীমা',
  Used: 'ব্যবহার হয়েছে',
  Left: 'বাকি আছে',
  'Form of limit': 'সীমার ধরন',
  'Open purchases': 'খোলা কেনাকাটা',
  'Bought {day}': '{day} কেনা হয়েছে',
  'deposit by {day}': '{day}-এর মধ্যে টাকা জমা দিন',
  'Credit review on {day} ({d})': '{day} তারিখে ক্রেডিট পর্যালোচনা ({d})',
  'Credit review is today': 'আজ ক্রেডিট পর্যালোচনা',
  'More details: exact amounts': 'আরও তথ্য: সঠিক পরিমাণ',
  'Figures are up to {when}.': 'হিসাব {when} পর্যন্ত।',
  'Later purchases and payments are not in it.': 'এর পরের ক্রয় ও পেমেন্ট এতে নেই।',
  'Deposit it with IndianOil now.': 'এখনই IndianOil-এ টাকা জমা দিন।',
  ' Credit is also locked.': ' ক্রেডিটও বন্ধ আছে।',
  'The deposit deadline passed': 'জমার শেষ তারিখ পেরিয়ে গেছে',
  '{n} to deposit by {day}': '{day}-এর মধ্যে {n} জমা করতে হবে',
  '{n} to deposit': '{n} জমা করতে হবে',
  '{n} to deposit today': 'আজ {n} জমা করতে হবে',
  '{n} overdue': '{n} মেয়াদ পেরিয়ে গেছে',
  '{n}: deadline passed': '{n}: সময়সীমা পার হয়ে গেছে',
  'IndianOil holds {n} for you': 'IndianOil আপনার জন্য {n} ধরে রেখেছে',
  'Payment may not be posted': 'পেমেন্ট হয়তো হিসাবে যোগ হয়নি',
  'IndianOil holds it for you': 'IndianOil এটি আপনার জন্য ধরে রেখেছে',
  'Limit left {n}': 'সীমা বাকি {n}',
  'Credit locked': 'ক্রেডিট বন্ধ',
  'As of {day}': '{day} পর্যন্ত',
  'Position as of {when}': '{when} পর্যন্ত অবস্থা',
  'From the IndianOil portal, via MDG.': 'IndianOil পোর্টাল থেকে, MDG-র মাধ্যমে।',
  Sold: 'বিক্রি হয়েছে',
  'Stock this morning': 'আজ সকালের স্টক',
  Received: 'পাওয়া গেছে',
  'Not worked out yet': 'এখনও হিসাব করা হয়নি',
  'Not enough weeks to compare yet': 'তুলনা করার মতো যথেষ্ট সপ্তাহ এখনও নেই',
  'from the portal record': 'পোর্টালের রেকর্ড থেকে',
  'entered by hand': 'হাতে লেখা',
  'worked out from the tank dip': 'ট্যাঙ্কের ডিপ থেকে হিসাব করা',
  'by hand': 'হাতে',
  'from dip': 'ডিপ থেকে',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'এটি সংশোধন করা কপি। আগের কপির বদলে এটি ব্যবহার করুন।',
  'Jump to a fuel': 'কোনো জ্বালানিতে যান',
  'Scroll sideways to see all columns': 'সব কলাম দেখতে পাশে স্ক্রল করুন',
  Dip: 'ডিপ',
  'Opening stock': 'শুরুর স্টক',
  'Total stock': 'মোট স্টক',
  Testing: 'টেস্টিং',
  Sales: 'বিক্রি',
  'This month': 'এই মাস',
  Remarks: 'মন্তব্য',
  'Report day': 'রিপোর্টের দিন',
  'Open day': 'খোলা দিন',
  'New month': 'নতুন মাস',
  'Sales for the open day are worked out on the next reading.':
    'খোলা দিনের বিক্রির হিসাব পরের রিডিংয়ে করা হবে।',
  'More details': 'আরও বিবরণ',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'পাওয়া গেছে: "হাতে" মানে কেউ নিজে লিখেছে। "ডিপ থেকে" মানে আমরা ট্যাঙ্কের ডিপ থেকে হিসাব করেছি। বাকি সব পোর্টালের রেকর্ড থেকে।',
  'T4 means tank 4.': 'T4 মানে ট্যাঙ্ক 4।',
  'Remarks are shown as they were typed.': 'মন্তব্য যেমন লেখা হয়েছিল তেমনই দেখানো হয়েছে।',
  'Retired nozzles (meter stopped)': 'বন্ধ হয়ে যাওয়া নজল (মিটার থেমে গেছে)',
  'as of': 'পর্যন্ত',
  'Water dip': 'জলের ডিপ',
  Receipt: 'রসিদ',
  'Opening meter reading': 'শুরুর মিটার রিডিং',
  'Cumulative sales': 'মোট বিক্রি',
  Today: 'আজ',
  'XP95 petrol': 'XP95 পেট্রোল',
  'XG diesel': 'XG ডিজেল',
  Short: 'কম',
  Over: 'বেশি',
  'Within limit': 'সীমার মধ্যে',
  'Not counted yet': 'এখনও গোনা হয়নি',
  'Counting starts after the inspection': 'পরিদর্শনের পর থেকে গোনা শুরু হবে',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'এই দিনটি প্রথম পরিদর্শনের আগের, তাই স্টকের পার্থক্য বিচার করার কিছু নেই। সংখ্যাগুলো শুধু জানার জন্য।',
  'You may be asked to explain': 'আপনার কাছে ব্যাখ্যা চাওয়া হতে পারে',
  'Sales can be stopped': 'বিক্রি বন্ধ করে দেওয়া হতে পারে',
  Variation: 'পার্থক্য',
  'Permissible variation': 'অনুমোদিত পার্থক্য',
  'Beyond the limit': 'সীমার বাইরে',
  'The evaporation allowance counts only when stock is short.':
    'বাষ্পীভবনের ভাতা শুধু তখনই ধরা হয় যখন স্টক কম পড়ে।',
  'How we worked this out': 'আমরা কীভাবে হিসাব করেছি',
  'Meter sales': 'মিটারের বিক্রি',
  'Sales after testing': 'পরীক্ষার পরের বিক্রি',
  'Total stock (book)': 'মোট স্টক (খাতা)',
  'Stock by dip': 'ডিপ অনুযায়ী স্টক',
  'Sales by dip': 'ডিপ অনুযায়ী বিক্রি',
  'This is a corrected copy.': 'এটি একটি সংশোধিত কপি।',
  'Daily sales sheet': 'দৈনিক বিক্রির শিট',
  'E-calibration': 'ই-ক্যালিব্রেশন',
  'Pulsar repair': 'পালসার মেরামত',
  'Part replaced': 'যে অংশ বদলানো হয়েছে',
  'Other reason': 'অন্য কারণ',
  'Supply may stop if this waits': 'এটি আটকে থাকলে সরবরাহ বন্ধ হয়ে যেতে পারে',
  'We are checking the supply': 'আমরা সরবরাহ যাচাই করছি',
  Submitted: 'জমা দেওয়া হয়েছে',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'একটি ডিসপেনসার খোলা হয়েছিল বা আবার যাচাই করা হয়েছে। IndianOil আপনার কাছ থেকে একটি কাগজ চায়।',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'আমরা এটি IndianOil-এ জমা দিয়েছি{n1}। আপনার কিছু করার নেই।',
  '1 dispenser': '1টি ডিসপেনসার',
  '{n} dispensers': '{n}টি ডিসপেনসার',
  'Serial {s}': 'সিরিয়াল {s}',
  Nozzles: 'নজল',
  'Nozzle {n}': 'নজল {n}',
  'Date: {d}': 'তারিখ: {d}',
  'and 1 more dispenser': 'আর 1টি ডিসপেনসার',
  'and {n} more dispensers': 'আর {n}টি ডিসপেনসার',
  '1 more entry is in the chat': 'আরও 1টি এন্ট্রি চ্যাটে আছে',
  '{n} more entries are in the chat': 'আরও {n}টি এন্ট্রি চ্যাটে আছে',
  'What we need from you': 'আপনার কাছ থেকে আমাদের যা লাগবে',
  'Why it was opened': 'কেন এটি খোলা হয়েছিল',
  'Service report': 'সার্ভিস রিপোর্ট',
  'A PDF or a photo is fine.': 'PDF বা ছবি হলেও চলবে।',
  'Papers sent': 'কাগজপত্র পাঠানো হয়েছে',
  Sent: 'পাঠানো হয়েছে',
  'Not sent': 'পাঠানো হয়নি',
  'Another paper': 'আরেকটি কাগজ',
  Reason: 'কারণ',
  'VC number: {n}': 'VC নম্বর: {n}',
  'Calibration date: {d}': 'ক্যালিব্রেশনের তারিখ: {d}',
  'Read from the portal {when}': 'পোর্টাল থেকে পড়া হয়েছে {when}',
  'Submitted {when}': 'জমা দেওয়া হয়েছে {when}',
  'This message has no list of dispensers.': 'এই মেসেজে ডিসপেনসারের কোনো তালিকা নেই।',
  'Supply is stopped: {n} {n2} a paper': 'সরবরাহ বন্ধ: {n} {n2} একটি কাগজ',
  '{n} {n2} a paper from you': '{n} {n2} আপনার কাছ থেকে একটি কাগজ',
  'DU OTP filed: {n} {n2}': 'DU OTP জমা হয়েছে: {n} {n2}',
  'A dispenser paper is needed': 'ডিসপেনসারের একটি কাগজ লাগবে',
  'DU OTP filed': 'DU OTP জমা হয়েছে',
  'Open the DU OTP work': 'DU OTP-র কাজ খুলুন',
  'Order now': 'এখনই অর্ডার করুন',
  'Order today': 'আজ অর্ডার করুন',
  'No order today': 'আজ কোনো অর্ডার নেই',
  'Order a tanker now.': 'এখনই একটি ট্যাঙ্কার অর্ডার করুন।',
  'Order a tanker today.': 'আজ একটি ট্যাঙ্কার অর্ডার করুন।',
  'No order needed today.': 'আজ কোনো অর্ডারের দরকার নেই।',
  'What to order': 'কী অর্ডার করবেন',
  'Stock and days left': 'স্টক আর বাকি দিন',
  'not enough days of sales yet': 'বিক্রির যথেষ্ট দিনের তথ্য এখনও হয়নি',
  'At the minimum': 'সর্বনিম্নে',
  'Next 4 days': 'পরের 4 দিন',
  'Copy all order lines': 'অর্ডারের সব লাইন কপি করুন',
  'On the way': 'পথে আছে',
  'Not a full tanker': 'পুরো ট্যাঙ্কার নয়',
  'No tanker is planned yet.': 'এখনও কোনো ট্যাঙ্কারের পরিকল্পনা নেই।',
  'Credit is enough': 'ক্রেডিট যথেষ্ট আছে',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"প্রায়" মানে ট্যাঙ্কের মাপ বা ইনভয়েসের লিটার আন্দাজ করা। প্ল্যান সকালের রিডিং থেকে বানানো হয়।',
  Chamber: 'চেম্বার',
  Litres: 'লিটার',
  You: 'আপনি',
  'Your vendor': 'আপনার ভেন্ডর',
  'Your sales officer': 'আপনার সেলস অফিসার',
  'Automation data has not reached the portal': 'অটোমেশনের তথ্য পোর্টালে পৌঁছায়নি',
  'Automation data is reaching the portal': 'অটোমেশনের তথ্য পোর্টালে পৌঁছাচ্ছে',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'পাম্পের অটোমেশন লিংক আবার কাজ করার মতো ঠিক করিয়ে নিন। এটি আপনার ভেন্ডর ঠিক করেন।',
  'An OTP approval is waiting': 'একটি OTP অনুমোদন অপেক্ষা করছে',
  'No OTP pending': 'কোনো OTP বাকি নেই',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ডিসপেনসারের জন্য DU OTP করুন। আমরা আপনার হয়ে করে দিতে পারি।',
  'A block is set in SDMS-DAR': 'SDMS-DAR-এ একটি ব্লক দেওয়া আছে',
  'No block in SDMS-DAR': 'SDMS-DAR-এ কোনো ব্লক নেই',
  'Talk to your sales officer. The block is set on their side.':
    'আপনার সেলস অফিসারের সঙ্গে কথা বলুন। ব্লকটি তাঁদের দিক থেকে দেওয়া হয়েছে।',
  'No machine or tank data for 24 hours': '24 ঘণ্টা ধরে মেশিন বা ট্যাঙ্কের কোনো তথ্য নেই',
  'Machine and tank data is reaching the portal': 'মেশিন আর ট্যাঙ্কের তথ্য পোর্টালে পৌঁছাচ্ছে',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'প্রতিটি ডিসপেনসার আর ট্যাঙ্ক আবার তথ্য পাঠাচ্ছে কি না যাচাই করুন। আপনার ভেন্ডরকে জিজ্ঞেস করুন।',
  'The quarterly mock drill has not been done': 'ত্রৈমাসিক মক ড্রিল করা হয়নি',
  'The quarterly mock drill is done': 'ত্রৈমাসিক মক ড্রিল করা হয়ে গেছে',
  'Do the mock drill and file the declaration on the portal.':
    'মক ড্রিল করুন এবং পোর্টালে ঘোষণা জমা দিন।',
  'Open the mock drill work': 'মক ড্রিলের কাজ খুলুন',
  'Electrical audit points are still open': 'ইলেকট্রিক্যাল অডিটের পয়েন্ট এখনও খোলা আছে',
  'Electrical audit points are closed': 'ইলেকট্রিক্যাল অডিটের পয়েন্ট বন্ধ হয়েছে',
  'Close the audit points and send the proof. We will file it.':
    'অডিটের পয়েন্টগুলো বন্ধ করে প্রমাণ পাঠান। আমরা সেটা জমা দেব।',
  'Ask MDG to file it': 'MDG-কে এটি জমা দিতে বলুন',
  'The pump is not on automation': 'পেট্রোল পাম্প অটোমেশনে নেই',
  'The pump is on automation': 'পেট্রোল পাম্প অটোমেশনে আছে',
  'Put the pump back on automation. Ask your vendor.':
    'পেট্রোল পাম্পকে আবার অটোমেশনে আনুন। আপনার ভেন্ডরকে বলুন।',
  'Your fuel lifting is stopped.': 'আপনার জ্বালানি তোলা বন্ধ করা হয়েছে।',
  'The stop stays until the work below is done.': 'নিচের কাজ শেষ না হওয়া পর্যন্ত এই বন্ধ থাকবে।',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'নিচে কিছু তালিকাভুক্ত নেই, কিন্তু IndianOil-এ এখনও একটি স্টপ দেখাচ্ছে। আপনার সেলস অফিসারের সঙ্গে কথা বলুন।',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} বাকি আছে। যেকোনো একটাই আপনার জ্বালানি বন্ধ করে দিতে পারে।',
  'All clear. Your pump can lift fuel.': 'সব ঠিক আছে। আপনার পেট্রোল পাম্প জ্বালানি তুলতে পারবে।',
  'We could not read the supply status. Please check the portal.':
    'আমরা সরবরাহের অবস্থা পড়তে পারিনি। দয়া করে পোর্টাল যাচাই করুন।',
  'Work pending': 'কাজ বাকি',
  'Could not read': 'পড়া যায়নি',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'এগুলোর যেকোনো একটা না করা থাকলেই IndianOil আপনার জ্বালানি বন্ধ করে দিতে পারে।',
  'Every condition': 'সব শর্ত',
  'Who fixes it: {who}': 'কে ঠিক করবেন: {who}',
  'On the portal: {term}': 'পোর্টালে: {term}',
  "The portal's own words": 'পোর্টালের নিজের ভাষায়',
  'We could not read this one. Please check the portal.':
    'আমরা এটা পড়তে পারিনি। দয়া করে পোর্টাল যাচাই করুন।',
  Fine: 'ঠিক আছে',
  'Part of the list could not be read.': 'তালিকার একটা অংশ পড়া যায়নি।',
  'We could not read {n} {n2}. Please check the portal.':
    'আমরা {n} {n2} পড়তে পারিনি। দয়া করে পোর্টাল যাচাই করুন।',
  'The last check could not finish. This list is from the last good check{n1}.':
    'শেষ যাচাই শেষ করা যায়নি। এই তালিকা শেষ সফল যাচাই থেকে নেওয়া{n1}।',
  'Checked {when}': 'যাচাই করা হয়েছে {when}',
  'Fuel lifting stopped': 'জ্বালানি তোলা বন্ধ',
  '1 item pending': '1টা বিষয় বাকি',
  '{n} items pending': '{n}টা বিষয় বাকি',
  Unclear: 'অস্পষ্ট',
  'Supply has stopped': 'সরবরাহ বন্ধ হয়ে গেছে',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil জ্বালানি তোলা বন্ধ করেছে। কী করতে হবে নিচে দেখুন।',
  '1 supply item is pending': 'সরবরাহের 1টা বিষয় বাকি',
  '{n} supply items are pending': 'সরবরাহের {n}টা বিষয় বাকি',
  'Any one can stop your fuel. Take a look.':
    'যেকোনো একটা আপনার জ্বালানি বন্ধ করতে পারে। একবার দেখে নিন।',
  'Supply status is unclear': 'সরবরাহের অবস্থা স্পষ্ট নয়',
  'Please check the IndianOil portal yourself.': 'দয়া করে নিজে IndianOil পোর্টাল যাচাই করুন।',
  Reading: 'রিডিং',
  'Reading time not known': 'রিডিংয়ের সময় জানা নেই',
  'This reading is old. Stock now may be different.':
    'এই রিডিং পুরোনো। এখনকার স্টক অন্য রকম হতে পারে।',
  'Stock reading is old': 'স্টকের রিডিং পুরোনো',
  "This tank's gauge is not sending a reading": 'এই ট্যাঙ্কের গেজ রিডিং পাঠাচ্ছে না',
  'Size not known': 'আকার জানা নেই',
  'Size is an estimate': 'আকার আন্দাজে ধরা',
  Low: 'কম',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'স্টক মানে জল ছাড়া জ্বালানি। IndianOil-এর ট্যাঙ্ক গেজ প্রতি 30 মিনিটে রিডিং নেয়। আপনি চাওয়ার সময় আমরা এই রিডিং এনেছি।',
  'Ask again': 'আবার চান',
  'How much stock is there now?': 'এখন কত স্টক আছে?',
  'Asked. The new reading will come in your chat.': 'চাওয়া হয়েছে। নতুন রিডিং আপনার চ্যাটে আসবে।',
  'Newest reading possible at {clock}': 'নতুন রিডিং পাওয়া যাবে {clock}-এ',
  'Tanker {v} has come. Write the density below in your register.':
    'ট্যাঙ্কার {v} এসেছে। নিচের ঘনত্ব আপনার রেজিস্টারে লিখুন।',
  'A tanker has come. Write the density below in your register.':
    'একটা ট্যাঙ্কার এসেছে। নিচের ঘনত্ব আপনার রেজিস্টারে লিখুন।',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'এই ইনভয়েসে আমরা ঘনত্ব পড়তে পারিনি। দয়া করে IndianOil-এর ইনভয়েস দেখুন।',
  'Tanker number is not on the invoice': 'ইনভয়েসে ট্যাঙ্কারের নম্বর নেই',
  'Write this in your register': 'এটা আপনার রেজিস্টারে লিখুন',
  Density: 'ঘনত্ব',
  'Copy all': 'সব কপি করুন',
  'Copy density': 'ঘনত্ব কপি করুন',
  'Could not copy. Press and hold the number to copy it.':
    'কপি করা যায়নি। কপি করতে নম্বরটা চেপে ধরে রাখুন।',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil-এর ইনভয়েস থেকে নেওয়া। আমরা এখানে কিছু যাচাই করি না।',
  '{n} more lines on the invoice': 'ইনভয়েসে আরও {n}টি লাইন আছে',
  '1 more line on the invoice': 'ইনভয়েসে আরও 1টি লাইন আছে',
  'From the IndianOil invoice.': 'IndianOil-এর ইনভয়েস থেকে নেওয়া।',
  'Tanker number not recorded': 'ট্যাঙ্কারের নম্বর লেখা হয়নি',
  "We marked this tanker as received on IndianOil's portal for you.":
    'IndianOil-এর পোর্টালে আমরা আপনার হয়ে এই ট্যাঙ্কার গৃহীত বলে চিহ্নিত করেছি।',
  'The portal shows {n} short.': 'পোর্টালে {n} কম দেখাচ্ছে।',
  'The portal shows this tanker came short.': 'পোর্টালে দেখাচ্ছে এই ট্যাঙ্কার কম নিয়ে এসেছে।',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'আমরা এই ট্যাঙ্কারটিকে গৃহীত বলে চিহ্নিত করেছি। পোর্টালের ঘাটতির সংখ্যা আমরা পড়তে পারিনি, তাই দয়া করে পোর্টাল যাচাই করুন।',
  Entered: 'ভরা হয়েছে',
  'Condition entered': 'শর্ত ভরা হয়েছে',
  'Short {n}': 'কম {n}',
  'See the portal': 'পোর্টাল দেখুন',
  "We could not read the portal's shortage figure. Check the portal.":
    'পোর্টালের ঘাটতির সংখ্যা আমরা পড়তে পারিনি। পোর্টাল যাচাই করুন।',
  'Speak to your IndianOil sales officer': 'আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন',
  "Received: the tanker is marked as received on IndianOil's portal":
    'গৃহীত: IndianOil-এর পোর্টালে ট্যাঙ্কার গৃহীত বলে চিহ্নিত',
  'Short: the portal shows litres short': 'কম: পোর্টালে লিটার কম দেখাচ্ছে',
  "MDG's team entered this for you.": 'MDG-র টিম আপনার হয়ে এটা ভরেছে।',
  'Tanker came short by {n}': 'ট্যাঙ্কার {n} কম নিয়ে এসেছে',
  'Tanker came short': 'ট্যাঙ্কার কম নিয়ে এসেছে',
  'Speak to your IndianOil sales officer.': 'আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন।',
  'Tanker receipt: check the shortage on the portal': 'ট্যাঙ্কার গ্রহণ: পোর্টালে ঘাটতি যাচাই করুন',
  'We could not read the shortage figure. We are looking too.':
    'আমরা ঘাটতির সংখ্যা পড়তে পারিনি। আমরাও দেখছি।',
  'Tanker {v}: received, no shortage': 'ট্যাঙ্কার {v}: গ্রহণ করা হয়েছে, কোনো ঘাটতি নেই',
  'Tanker {v}: {n} short': 'ট্যাঙ্কার {v}: {n} কম',
  'Tanker {v}: check the portal for shortage': 'ট্যাঙ্কার {v}: ঘাটতির জন্য পোর্টাল যাচাই করুন',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ট্যাঙ্কারের রসিদ (IndianOil পোর্টালে গৃহীত বলে জানানো হয়েছে)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG-র টিম এটা ডিলারের কথামতো লিখেছে। MDG গাড়িটি পরিদর্শন করেনি এবং কোনো ক্লেম জমা দেয়নি।',
  Open: 'খুলুন',
  'All {n} water checks are done.': 'সব {n}টি জল যাচাই হয়ে গেছে।',
  'Water was checked in {done} of {total} windows.':
    '{total}টি সময়ের মধ্যে {done}টিতে জল যাচাই করা হয়েছে।',
  'So far {done} of {total}. The day is not over.':
    'এখন পর্যন্ত {total}-এর মধ্যে {done}। দিন এখনও শেষ হয়নি।',
  'The list of checks for this day is empty.': 'এই দিনের যাচাইয়ের তালিকা খালি।',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1টি সময়সীমা রেকর্ড হওয়ার আগেই শেষ হয়ে গেছে। সময়সীমা শুধু তার নিজের সময়েই রেকর্ড করা যায়, তাই এখন আর করা যাবে না। আপনাকে কিছু করতে হবে না। কেন এমন হলো আমরা দেখছি।',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n}টি সময়সীমা রেকর্ড হওয়ার আগেই শেষ হয়ে গেছে। সময়সীমা শুধু তার নিজের সময়েই রেকর্ড করা যায়, তাই এখন আর করা যাবে না। আপনাকে কিছু করতে হবে না। কেন এমন হলো আমরা দেখছি।',
  'This is not final. It can change until the day ends.':
    'এটা এখনও চূড়ান্ত নয়। দিন শেষ না হওয়া পর্যন্ত বদলাতে পারে।',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} আপনার নিজের কর্মচারীরা লিখেছেন, বাকিটা আমাদের সার্ভিস লিখেছে।',
  'Last checked {when}': 'শেষ যাচাই {when}',
  'Pump hours {from} to {to}': 'পাম্প খোলা থাকে {from} থেকে {to}',
  'Pump open round the clock': 'পাম্প সারাক্ষণ খোলা',
  'Pump hours are not on the portal': 'পাম্পের খোলা থাকার সময় পোর্টালে নেই',
  'Time windows of the day': 'দিনের সময়ের ভাগ',
  "IndianOil's names for these windows": 'এই সময়ের ভাগগুলোর IndianOil-এর দেওয়া নাম',
  'These are the names on the portal.': 'এগুলো পোর্টালে থাকা নাম।',
  'so far': 'এখন পর্যন্ত',
  'done, {n} missed': 'হয়েছে, {n}টি বাদ গেছে',
  '1 water check was missed': '1টি জল যাচাই বাদ গেছে',
  '{n} water checks were missed': '{n}টি জল যাচাই বাদ গেছে',
  'It cannot be recorded now. You do not need to do anything.':
    'এখন আর রেকর্ড করা যাবে না। আপনাকে কিছু করতে হবে না।',
  'Check windows': 'যাচাইয়ের সময়ের ভাগ',
  '1 missed': '1টি বাদ',
  '{n} missed': '{n}টি বাদ',
  'Daily sales (DSR)': 'দৈনিক বিক্রি (DSR)',
  'See sales report': 'বিক্রির রিপোর্ট দেখুন',
  'Stock variation': 'স্টকের পার্থক্য',
  'See stock variation': 'স্টকের তারতম্য দেখুন',
  'Tank stock': 'ট্যাঙ্কের স্টক',
  'See tank stock': 'ট্যাঙ্কের স্টক দেখুন',
  'Next tanker plan': 'পরের ট্যাঙ্কারের পরিকল্পনা',
  'See next tanker plan': 'পরের ট্যাঙ্কারের পরিকল্পনা দেখুন',
  'Tanker density': 'ট্যাঙ্কারের ঘনত্ব',
  'See tanker density': 'ট্যাঙ্কারের ঘনত্ব দেখুন',
  'Tanker receipt': 'ট্যাঙ্কারের রসিদ',
  'See tanker receipt': 'ট্যাঙ্কারের রসিদ দেখুন',
  'Fuel order': 'জ্বালানি অর্ডার',
  'See fuel order': 'জ্বালানি অর্ডার দেখুন',
  'Credit & DOD': 'ক্রেডিট ও DOD',
  'See Credit & DOD': 'ক্রেডিট ও DOD দেখুন',
  'Other ledger entries': 'অন্যান্য খতিয়ানের এন্ট্রি',
  'See other ledger entries': 'অন্যান্য খতিয়ানের এন্ট্রি দেখুন',
  'Calibration subsidy': 'ক্যালিব্রেশন ভর্তুকি',
  'See calibration subsidy': 'ক্যালিব্রেশন ভর্তুকি দেখুন',
  'Water checks': 'জল যাচাই',
  'See water checks': 'জল যাচাই দেখুন',
  'Supply status': 'সরবরাহের অবস্থা',
  'See supply status': 'সরবরাহের অবস্থা দেখুন',
  'See DU OTP': 'DU OTP দেখুন',
  'Declaration filed': 'ঘোষণাপত্র জমা হয়েছে',
  'See declaration filed': 'জমা হওয়া ঘোষণাপত্র দেখুন',
  'Mock drill': 'মক ড্রিল',
  'See mock drill': 'মক ড্রিল দেখুন',
  'Electrical audit': 'বৈদ্যুতিক অডিট',
  'See electrical audit': 'বৈদ্যুতিক অডিট দেখুন',
  'Papers running out': 'মেয়াদ শেষ হতে চলা কাগজপত্র',
  'See papers running out': 'মেয়াদ শেষ হতে চলা কাগজপত্র দেখুন',
  'News from MDG': 'MDG-র খবর',
  'Open news from MDG': 'MDG-র খবর খুলুন',
  'Sales & stock': 'বিক্রি ও স্টক',
  Tanker: 'ট্যাঙ্কার',
  Money: 'টাকাপয়সা',
  'Water & supply': 'জল ও সরবরাহ',
  'Papers & filings': 'কাগজপত্র ও ফাইলিং',
  All: 'সব',
  Problem: 'সমস্যা',
  'We are on it': 'আমরা দেখছি',
  'All fine': 'সব ঠিক আছে',
  Info: 'তথ্য',
  Order: 'অর্ডার',
  'DU OTP acknowledgement pending': 'DU OTP স্বীকৃতি বাকি আছে',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP স্বীকৃতি বাকি থাকায় IndianOil আপনার সরবরাহ বন্ধ করে দিয়েছে। জমা না দেওয়া পর্যন্ত এই বন্ধ থাকবে।',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil-এর পোর্টালে একটি DU OTP স্বীকৃতি বাকি আছে। বেশি দেরি হলে IndianOil আপনার সরবরাহ বন্ধ করে দিতে পারে।',
  PENDING: 'বাকি',
  '1 acknowledgement': '1টি স্বীকৃতি',
  '{n} acknowledgements': '{n}টি স্বীকৃতি',
  Nozzle: 'নজল',
  'OTP date': 'OTP-র তারিখ',
  'and {n} more — see the app': 'আরও {n}টি আছে — অ্যাপে দেখুন',
  'What is pending': 'কী বাকি আছে',
  'What MDG needs from you': 'MDG-র আপনার কাছ থেকে যা লাগবে',
  'Why the DU was opened': 'DU কেন খোলা হয়েছিল',
  'DU service report': 'DU সার্ভিসের রিপোর্ট',
  'Any other paper (if any)': 'অন্য কোনো কাগজ (থাকলে)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF বা ছবি হলেই চলবে। ক্যালিব্রেশনের তারিখ MDG ভরে দেবে।',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'নিচের “Do it for me” চাপুন — MDG-র টিম আপনার হয়ে IndianOil-এর পোর্টালে জমা দেবে।',
  'Read from the IndianOil portal': 'IndianOil পোর্টাল থেকে নেওয়া',
  'Diesel (HSD)': 'ডিজেল (HSD)',
  'Petrol (MS)': 'পেট্রোল (MS)',
  'Next tanker': 'পরের ট্যাঙ্কার',
  'Stock at 6 AM, {d}': 'সকাল 6টার স্টক, {d}',
  'Tanker {n}': 'ট্যাঙ্কার {n}',
  'At the low-stock line': 'কম স্টকের সীমায়',
  'Runs out': 'শেষ হয়ে যাবে',
  days: 'দিন',
  'Loads at depot': 'ডিপোতে লোড হবে',
  Unloads: 'আনলোড হবে',
  about: 'প্রায়',
  'Order on {d}': '{d} তারিখে অর্ডার করুন',
  'Unload on {d}': '{d} তারিখে আনলোড',
  'Orders for the next {n} days': 'পরের {n} দিনের অর্ডার',
  '{n} tanker{n2}': '{n}টি ট্যাঙ্কার{n2}',
  'On the way: about {l} {n2}, billed {d}': 'পথে আছে: প্রায় {l} {n2}, বিল হয়েছে {d}',
  'On the way: {l} {n2}, invoiced {d}': 'পথে আছে: {l} {n2}, ইনভয়েস হয়েছে {d}',
  'Deposit {r} before ordering': 'অর্ডার দেওয়ার আগে {r} জমা দিন',
  'Credit covers this tanker ({r} available)':
    'ক্রেডিটে এই ট্যাঙ্কারের টাকা মিটে যাবে ({r} বাকি আছে)',
  'Daily sale = average of recent normal days.':
    'দৈনিক বিক্রি = সাম্প্রতিক স্বাভাবিক দিনগুলোর গড়।',
  'Can your outlet lift fuel': 'আপনার পেট্রোল পাম্প কি জ্বালানি তুলতে পারবে',
  '1 item': '1টি বিষয়',
  '{n} items': '{n}টি বিষয়',
  'Fuel lifting is stopped': 'জ্বালানি তোলা বন্ধ',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'আপনার পেট্রোল পাম্প এখন Indian Oil থেকে জ্বালানি তুলতে পারছে না। নিচের কাজ শেষ না হওয়া পর্যন্ত এই বন্ধ থাকবে।',
  '{n1} pending': '{n1}টি বাকি',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'এর যেকোনো একটি থাকলেই আপনার পেট্রোল পাম্পের জ্বালানি কেনা বন্ধ হয়ে যেতে পারে। আজ সরবরাহ চলছে, তাই চলার সময়েই এগুলো মিটিয়ে নিন।',
  'Nothing pending': 'কিছু বাকি নেই',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'এই মুহূর্তে আপনার সরবরাহ আটকে রাখার মতো কিছু নেই, আপনার পেট্রোল পাম্প জ্বালানি তুলতে পারবে।',
  'Status unclear': 'অবস্থা স্পষ্ট নয়',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'পোর্টাল যে ভাষায় উত্তর দিয়েছে তা আমরা পড়তে পারিনি। দয়া করে পোর্টালটি নিজে যাচাই করুন।',
  Unknown: 'অজানা',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'এর যেকোনো একটি শর্ত পূরণ না হলেই Indian Oil আপনার পেট্রোল পাম্পের জ্বালানি কেনা বন্ধ করে দিতে পারে।',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n}টি শর্ত পোর্টাল থেকে পড়া যায়নি — দয়া করে সেগুলো সরাসরি যাচাই করুন।',
  'Already clear': 'আগেই ঠিক আছে',
  'Supply status not stated on the portal': 'পোর্টালে সরবরাহের অবস্থা বলা নেই',
  'IRAS reading': 'IRAS-এর রিডিং',
  Outlet: 'পেট্রোল পাম্প',
  'Tank {n}': 'ট্যাঙ্ক {n}',
  "This tank's gauge is not sending readings to IRAS": 'এই ট্যাঙ্কের গেজ IRAS-এ রিডিং পাঠাচ্ছে না',
  '{f} total ({n} tanks)': 'মোট {f} ({n}টি ট্যাঙ্ক)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n}টি ট্যাঙ্ক{n2} কোনো রিডিং দেয়নি এবং {n3}টি গোনা হয়নি',
  'Read at {t}': '{t}-এ পড়া',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'দয়া করে খেয়াল করুন: IRAS-এর শেষ রিডিং {w}-এর। তারপর পাম্পের অটোমেশন থেকে নতুন কোনো রিডিং আসেনি, তাই এখনকার স্টক আলাদা হতে পারে।',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'স্টক = ট্যাঙ্কের জ্বালানি, নিচের জল বাদে। IRAS প্রতি 30 মিনিটে ট্যাঙ্ক পড়ে।',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS পোর্টাল থেকে · আপনার অনুরোধে MDG এনেছে',
  'Tanker receipt acknowledged': 'ট্যাঙ্কারের রসিদ স্বীকার করা হয়েছে',
  'On the IndianOil portal, on your behalf': 'IndianOil পোর্টালে, আপনার হয়ে',
  'Vehicle condition entered': 'গাড়ির অবস্থা লেখা হয়েছে',
  Acknowledged: 'স্বীকার করা হয়েছে',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'দয়া করে মনে রাখবেন: পোর্টালে ঘাটতি দেখাচ্ছে। এ নিয়ে আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন।',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG-র টিম আপনার হয়ে এই স্বীকারোক্তি দিয়েছে।',
  'As confirmed by the IndianOil portal': 'IndianOil পোর্টাল যেমন নিশ্চিত করেছে',
  'See the shortage details on the portal': 'পোর্টালে ঘাটতির বিবরণ দেখুন',
  'Short: {l} L': 'কম: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: মোট কম {t} L · দাবিতে কম {c} L',
  'Write this density in your register.': 'এই ঘনত্ব আপনার রেজিস্টারে লিখে রাখুন।',
  'Daily check for water in the tanks': 'ট্যাঙ্কে জল আছে কি না, রোজকার যাচাই',
  '{r} of {t} windows recorded': '{t}টি উইন্ডোর মধ্যে {r}টি রেকর্ড হয়েছে',
  'FOR THE DAY': 'দিনের জন্য',
  'Nothing missed so far': 'এখনও পর্যন্ত কিছু বাদ পড়েনি',
  'Nothing missed': 'কিছু বাদ পড়েনি',
  'Not stated': 'বলা নেই',
  'Round the clock': 'সারাদিন-রাত',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} রেকর্ড না হয়েই শেষ হয়ে গেছে: {labels}। ঘড়ি সময়ের মধ্যে থাকলেই তবে একটি উইন্ডো পূরণ করা যায়, তাই এগুলো আর ফেরানো যাবে না।',
  'Every window that has closed was recorded.':
    'যে সময়সীমাগুলো শেষ হয়ে গেছে, সবগুলো রেকর্ড হয়েছে।',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'আজকের দিন এখনও চলছে — {enWindows}টি সময় শেষ হতে বাকি, তাই ওপরের সংখ্যাটি চূড়ান্ত নয়।',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'শেষ চেষ্টাটি সম্পূর্ণ হয়নি ({reason}), তাই নিচের ছক শেষ সফল পড়া পর্যন্ত।',
  STATUS: 'অবস্থা',
  Recorded: 'নথিভুক্ত হয়েছে',
  'Still open': 'এখনও খোলা',
  'None found': 'কিছু পাওয়া যায়নি',
  Water: 'জল',
  Stock: 'স্টক',
  'What to do': 'কী করবেন',
  'Supply is stopped': 'সরবরাহ বন্ধ',
  'On the portal': 'পোর্টালে',
  'Calibration certificate': 'ক্যালিব্রেশন সার্টিফিকেট',
  'A short remark': 'একটি ছোট মন্তব্য',
  'Tanker number': 'ট্যাঙ্কার নম্বর',
  Fuel: 'জ্বালানি',
  'Days left': 'বাকি দিন',
  'No order': 'কোনো অর্ডার নেই',
  'Depot closed': 'ডিপো বন্ধ',
  Empty: 'খালি',
  'All clear': 'সব ঠিক আছে',
  'No reading': 'কোনো রিডিং নেই',
  Quantity: 'পরিমাণ',
  'Invoice number': 'ইনভয়েস নম্বর',
  'No shortage': 'কোনো ঘাটতি নেই',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG গাড়িটি পরিদর্শন করেনি এবং কোনো দাবি জমা দেয়নি।',
  'For any change, speak to your IndianOil sales officer.':
    'কোনো পরিবর্তনের জন্য আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন।',
  Missed: 'মিস হয়েছে',
  'We need this from you: {w}.': 'আপনার কাছ থেকে আমাদের এটা লাগবে: {w}।',
  'Reminder — we are still waiting for: {w}.':
    'মনে করিয়ে দিচ্ছি — আমরা এখনও এর জন্য অপেক্ষা করছি: {w}।',
  'Please send this again: {w}.': 'দয়া করে এটা আবার পাঠান: {w}।',
  '{en}: {left}. Please send the new one.': '{en}: {left}। দয়া করে নতুনটা পাঠান।',
  'We have received {what}, thank you.': 'আমরা {what} পেয়েছি, ধন্যবাদ।',
  'Please send {what} again. {reason}': 'দয়া করে {what} আবার পাঠান। {reason}',
  'We already have {en}’s page.': '{en}-এর পাতা আমাদের কাছে আগে থেকেই আছে।',
  'Credit and DOD{n1}, position as of {asOfDate}.': 'ক্রেডিট ও DOD{n1}, {asOfDate}-এর অবস্থা।',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'ক্রেডিট ও DOD{n1}, {asOfDate}-এ IndianOil পোর্টালে যেমন দেখাচ্ছে।',
  'Credit and DOD update{n1}.': 'ক্রেডিট ও DOD-এর আপডেট{n1}।',
  ', locked': ', তালাবন্ধ',
  locked: 'তালাবন্ধ',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'আপনার {cur} সীমার মধ্যে {av} ব্যবহার হয়েছে আর {free} বাকি আছে{form}।',
  'This is the position on that past date, not today.': 'এটা ওই আগের তারিখের অবস্থা, আজকের নয়।',
  'The deposit date has passed: {amt} was due on {since}.':
    'জমার তারিখ পেরিয়ে গেছে: {amt} জমার শেষ দিন ছিল {since}।',
  'If you have already deposited, the portal can take a day or two to show it.':
    'আপনি যদি আগেই জমা দিয়ে থাকেন, তাহলে পোর্টালে সেটা দেখাতে এক-দুই দিন লাগতে পারে।',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} দেওয়ার সময় পেরিয়ে গেছে। শেষ তারিখ ছিল {since} ({days} আগে)।',
  'Please deposit immediately.': 'দয়া করে এখনই জমা দিন।',
  'This covers {n} missed deadlines.': 'এতে {n}টি মিস হওয়া সময়সীমা ধরা হয়েছে।',
  'by approx. {d}': 'আনুমানিক {d} নাগাদ',
  'by {d}': '{d}-এর মধ্যে',
  'No dues.': 'কোনো বাকি নেই।',
  'Your credit is locked, the review date {on} has passed.':
    'আপনার ক্রেডিট লক হয়ে গেছে, পর্যালোচনার তারিখ {on} পেরিয়ে গেছে।',
  'Purchases must now be paid for upfront (cash & carry).':
    'এখন থেকে কেনার টাকা আগেই দিতে হবে (ক্যাশ অ্যান্ড ক্যারি)।',
  'Contact your sales officer to get the account reopened.':
    'অ্যাকাউন্ট আবার চালু করতে আপনার সেলস অফিসারের সঙ্গে যোগাযোগ করুন।',
  ' (position on {en})': ' ({en}-এর অবস্থা)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} দেওয়ার শেষ তারিখ ছিল {en}। আগেই দিয়ে দিয়েছেন? পোর্টালে দেখাতে 1–2 দিন লাগতে পারে।',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil পোর্টালে {amt} বকেয়া দেখাচ্ছে, শেষ তারিখ ছিল {en}। দয়া করে এখনই জমা দিন।',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'আপনার ক্রেডিট লক হয়ে গেছে, পর্যালোচনার তারিখ {en} পেরিয়ে গেছে। দয়া করে আপনার সেলস অফিসারের সঙ্গে কথা বলুন।',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil পোর্টালে {amt} দেওয়ার শেষ তারিখ {en} নাগাদ দেখাচ্ছে। দয়া করে ততদিনের মধ্যে জমা দিন।',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil পোর্টালে {amt} দেওয়ার শেষ তারিখ {en} দেখাচ্ছে। দয়া করে ততদিনের মধ্যে জমা দিন।',
  'We need a document. Please send: {en}.': 'আমাদের একটি কাগজ লাগবে। দয়া করে পাঠান: {en}।',
  'Still waiting for: {en}.': 'এখনও অপেক্ষা করছি: {en}।',
  '{en} has been checked by our team. Thank you.': '{en} আমাদের টিম যাচাই করেছে। ধন্যবাদ।',
  'We have received: {en}.': 'আমরা পেয়েছি: {en}।',
  'Please send {en} again.': 'দয়া করে {en} আবার পাঠান।',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}। দয়া করে নতুনটা পাঠান।',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'স্টক ও বিক্রির তারতম্য অনুমোদিত সীমার মধ্যে আছে। আরও ভালো ফলের জন্য তারতম্য ঋণাত্মক দিকে রাখার চেষ্টা করুন।',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'স্টক ও বিক্রির তারতম্য অনুমোদিত সীমার নিচে আছে। স্টক ঠিক করতে ডিসপেনসার থেকে জ্বালানি টেনে আবার মাটির নিচের ট্যাঙ্কে দিন।',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'স্টক ও বিক্রির তারতম্য অনুমোদিত সীমার উপরে আছে। স্টক ঠিক করতে D.S.R. রেজিস্টারে টেস্টিং লিখুন, অথবা পরের ট্যাঙ্কার খালি করার আগে বাড়তি জ্বালানি আলাদা ড্রামে টেনে নিন।',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'আমাদের DSR {en} থেকে শুরু, তাই মাসের 1 তারিখ থেকে {en2} পর্যন্ত বিক্রি এই মাসের মোটে ধরা নেই। আপনার রেজিস্টার দেখে {en3} পর্যন্ত এই মাসের মোট বিক্রি (লিটারে) পূরণ করুন, তাহলে রিপোর্টে পুরো মাস দেখা যাবে।',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L আপনার {en} পর্যন্ত দৈনিক বিক্রির তুলনায় অস্বাভাবিক রকম বেশি মনে হচ্ছে। দয়া করে একবার আপনার রেজিস্টার যাচাই করুন।',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L আপনার {en} পর্যন্ত দৈনিক বিক্রির তুলনায় অস্বাভাবিক রকম কম মনে হচ্ছে। দয়া করে একবার আপনার রেজিস্টার যাচাই করুন।',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'আমরা {en}-এর DSR ঠিক করেছি। দয়া করে আগের কপি নয়, এটা ব্যবহার করুন।',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en}-এর DSR তৈরি। স্টকের তারতম্য সীমার মধ্যে আছে।',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en}-এর DSR তৈরি। স্টকের তারতম্য সীমার বেশি, দয়া করে একবার দেখুন।',
  'Here are the daily sales for {en}.': 'এই নিন {en}-এর দৈনিক বিক্রি।',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'একটি DU OTP স্বীকৃতি বাকি আছে আর IndianOil আপনার সরবরাহ বন্ধ করে দিয়েছে। নিচে “Do it for me” চাপুন, বাকিটা আমরা করে দেব।',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'একটি DU OTP স্বীকৃতি বাকি আছে। নিচে “Do it for me” চাপুন, বাকিটা আমরা করে দেব।',
  'A DU OTP acknowledgement is pending': 'একটি DU OTP স্বীকৃতি বাকি আছে',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'একটি DU OTP স্বীকৃতি বাকি আছে আর সরবরাহ বন্ধ। আমরা আপনার হয়ে সেটা জমা দিতে পারি।',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil-এর পোর্টালে একটি DU OTP স্বীকৃতি বাকি আছে। আমরা আপনার হয়ে সেটা জমা দিতে পারি।',
  'We submitted the DU OTP acknowledgement': 'আমরা DU OTP স্বীকৃতি জমা দিয়েছি',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'আমরা আপনার DU OTP স্বীকৃতি IndianOil-এ জমা দিয়েছি',
  'The photo is not clear': 'ছবিটা পরিষ্কার নয়',
  'It is the wrong page': 'এটা ভুল পাতা',
  "The numbers don't match": 'সংখ্যাগুলো মিলছে না',
  'It is not updated for today': 'এটা আজকের জন্য আপডেট করা নেই',
  'Kavach: please send again': 'Kavach: দয়া করে আবার পাঠান',
  'Kavach: a note from MDG': 'Kavach: MDG-র একটি নোট',
  'No order needed today — next order on {shortDate}':
    'আজ কোনো অর্ডার লাগবে না — পরের অর্ডার {shortDate} তারিখে',
  'No order needed in the next {horizonDays} days': 'আগামী {horizonDays} দিনে কোনো অর্ডার লাগবে না',
  'Your tanker plan is ready. {headlineSentences}':
    'আপনার ট্যাঙ্কারের পরিকল্পনা তৈরি। {headlineSentences}',
  'We have sent your bill again. Please check {places}.':
    'আমরা আপনার বিল আবার পাঠিয়েছি। দয়া করে {places} যাচাই করুন।',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'আপনার Dealer Kavach-এর বিল দেওয়ার তারিখ ছিল {en}।{en2}',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'আপনার পেট্রোল পাম্প এখন জ্বালানি তুলতে পারছে না। সরবরাহ রিপোর্টে কাজ এখনও বাকি দেখাচ্ছে। দয়া করে কাজটা শেষ করুন, যাতে আবার জ্বালানি তোলা যায়।',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'আপনার সরবরাহে {n1} {n2} এখনও পরিষ্কার নয়, আর এর যেকোনো একটি আপনার জ্বালানি বন্ধ করে দিতে পারে। দয়া করে সরবরাহ রিপোর্ট দেখুন।',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'আপনার সরবরাহ রিপোর্ট তৈরি হয়ে গেছে। এই মুহূর্তে আপনার সরবরাহ আটকে রেখেছে এমন কিছু নেই।',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'আমরা পোর্টাল থেকে পরিষ্কার উত্তর পাইনি। দয়া করে সরবরাহ রিপোর্ট দেখুন, আর নিজেও পোর্টালে যাচাই করুন।',
  'Tanker paper expired': 'ট্যাঙ্কারের কাগজের মেয়াদ শেষ',
  'Tanker papers running out': 'ট্যাঙ্কারের কাগজের মেয়াদ ফুরিয়ে আসছে',
  '…and {hidden} more.': '…আর {hidden}টি আরও।',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'দয়া করে শিগগিরই নবীকরণ করান। নতুন তারিখ IndianOil Partners-এ উঠলে আমরা পরের দিন দেখতে পাই।',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'দয়া করে সময়মতো নবীকরণ করান। নতুন তারিখ IndianOil Partners-এ উঠলে আমরা পরের দিন দেখতে পাই।',
  'Your {names} login is not working': 'আপনার {names} লগইন কাজ করছে না',
  'Enter your {names} login': 'আপনার {names} লগইন লিখুন',
  'We have entered the acknowledgement for tanker{truck}{n2} on your behalf. The vehicle condition is entered as {VEHICLE_CONDITION}; we have not inspected the vehicle.':
    'আমরা আপনার হয়ে ট্যাঙ্কার{truck}{n2}-এর প্রাপ্তিস্বীকার লিখে দিয়েছি। গাড়ির অবস্থা {VEHICLE_CONDITION} লেখা হয়েছে; আমরা গাড়িটি পরিদর্শন করিনি।',
  '{en}\nPlease note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    '{en}\nদয়া করে মনে রাখবেন: পোর্টালে ঘাটতি দেখাচ্ছে। আমরা কোনো দাবি জমা দিইনি; কিছু বদলাতে হলে দয়া করে আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন।',
  '• Invoice {named}: acknowledged': '• ইনভয়েস {named}: স্বীকৃত হয়েছে',
  'We have the density for tanker {truck}.': 'ট্যাঙ্কার {truck}-এর ঘনত্ব আমাদের কাছে আছে।',
  'We have the density for the new tanker.': 'নতুন ট্যাঙ্কারের ঘনত্ব আমাদের কাছে আছে।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে, বাকিগুলো মিস হয়েছে। কোনগুলো, দেখতে দয়া করে রিপোর্টটি খুলুন।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। এখন পর্যন্ত {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে।',
};
