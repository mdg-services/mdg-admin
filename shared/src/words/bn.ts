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
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'আমরা এখন আপনার ক্রেডিট ও DOD রিপোর্ট তৈরি করতে পারিনি। আমরা বিষয়টি দেখছি।',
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
    'কোন পাসওয়ার্ড বদলাতে চান? নিচ থেকে বেছে নিন — তারপর সেখানে নতুনটা লিখুন, অথবা "পাসওয়ার্ড ভুলে গেছেন?" চাপুন।',
  'Which password to change': 'কোন পাসওয়ার্ড বদলাবেন',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'আপনার কি ট্যাঙ্কারও আছে? থাকলে আমাদের আপনার IndianOil Partners লগইনও লাগবে। নিচে হ্যাঁ বা না চাপুন।',
  'Do you also own a tanker?': 'আপনার কি ট্যাঙ্কারও আছে?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'রিসেট মাঝপথে থেমে গেছে। আবার শুরু করতে Forgot password আবার চাপুন।',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil আপনার SDMS পাসওয়ার্ডের মেয়াদ শেষ করে দিয়েছে (তারা কয়েক মাস পরপর নতুন পাসওয়ার্ড চায়)। নতুন পাসওয়ার্ড আগেই বানিয়ে থাকলে নিচে লিখুন। না বানিয়ে থাকলে "পাসওয়ার্ড ভুলে গেছেন?" চাপুন — SDMS-এ নথিভুক্ত মোবাইলে একটা OTP আসবে; OTP আর আপনার নতুন পাসওয়ার্ড এখানে লিখুন, বাকিটা আমরা করে নেব।',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'আপনার SDMS পাসওয়ার্ড আর কাজ করছে না — হয়তো বদলে গেছে। নতুনটা নিচে লিখুন, অথবা OTP দিয়ে নতুন পাসওয়ার্ড বানাতে "পাসওয়ার্ড ভুলে গেছেন?" চাপুন।',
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
    'নিচের “আমার হয়ে করে দিন” চাপুন — MDG-র টিম আপনার হয়ে IndianOil-এর পোর্টালে জমা দেবে।',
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
    'একটি DU OTP স্বীকৃতি বাকি আছে আর IndianOil আপনার সরবরাহ বন্ধ করে দিয়েছে। নিচে “আমার হয়ে করে দিন” চাপুন, বাকিটা আমরা করে দেব।',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'একটি DU OTP স্বীকৃতি বাকি আছে। নিচে “আমার হয়ে করে দিন” চাপুন, বাকিটা আমরা করে দেব।',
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
  '• Invoice {named}: acknowledged': '• ইনভয়েস {named}: স্বীকৃত হয়েছে',
  'We have the density for tanker {truck}.': 'ট্যাঙ্কার {truck}-এর ঘনত্ব আমাদের কাছে আছে।',
  'We have the density for the new tanker.': 'নতুন ট্যাঙ্কারের ঘনত্ব আমাদের কাছে আছে।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে, বাকিগুলো মিস হয়েছে। কোনগুলো, দেখতে দয়া করে রিপোর্টটি খুলুন।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। এখন পর্যন্ত {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en}-এর জল পরীক্ষার রিপোর্ট তৈরি। {totalSlots}-এর মধ্যে {recordedSlots}টি সময়ের রিডিং নথিভুক্ত হয়েছে।',
  'simple English': 'সহজ ইংরেজি',
  'We have our own tanker': 'আমাদের নিজেদের ট্যাঙ্কার আছে',
  'Hired tanker': 'ভাড়ার ট্যাঙ্কার',
  'Our own tanker': 'আমাদের নিজের ট্যাঙ্কার',
  Yes: 'হ্যাঁ',
  No: 'না',
  'Yes, one more': 'হ্যাঁ, আরও একটা',
  'No, that is enough': 'না, এটাই যথেষ্ট',
  'One more': 'আরও একটা',
  'Cancel one, place new': 'একটা বাতিল করে নতুন দিন',
  'That is enough': 'এটাই যথেষ্ট',
  'Sorry, I did not quite get that. Please pick one below:':
    'দুঃখিত, আমি ঠিক বুঝতে পারিনি। দয়া করে নিচের থেকে একটা বেছে নিন:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'এটা অর্ডার করতে "হ্যাঁ" লিখে উত্তর দিন। এরপর পুরো অর্ডারটা আরেকবার দেখানো হবে।',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'এটা অর্ডার করতে "হ্যাঁ" লিখে উত্তর দিন — আর দিনটাও বলুন। এরপর পুরো অর্ডারটা আরেকবার দেখানো হবে।',
  'Order no.': 'অর্ডার নম্বর',
  'Delivery date': 'ডেলিভারির তারিখ',
  'Cancel this order — please check:': 'এই অর্ডার বাতিল করা হবে — দয়া করে যাচাই করুন:',
  'Once cancelled it cannot be undone.': 'একবার বাতিল করলে আর ফেরানো যায় না।',
  'Reply "yes" to cancel it': 'বাতিল করতে "হ্যাঁ" লিখে উত্তর দিন',
  '{length} orders went on the portal{n2}': 'পোর্টালে {length}টা অর্ডার গেছে{n2}',
  'Orders already there are subtracted from this: {n1}':
    'আগে থেকে দেওয়া অর্ডারের পরিমাণ এখান থেকে কমিয়ে ধরা হয়েছে: {n1}',
  'The portal said: "{how}"': 'পোর্টাল বলেছে: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ গতবার টাকা কম পড়েছিল — টাকা থাকলেই তবে এটা যাবে',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (আপনার সাধারণ {klText} KL-এর ট্যাঙ্কার থেকে)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'আপনি কিছুক্ষণ আগে {was} চেয়েছিলেন। সেটা কি এই অর্ডারেও থাকবে? "হ্যাঁ" লিখে উত্তর দিন, অথবা কী বাদ দেবেন বলুন।',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ঠিক আছে — আমরা এখন IndianOil-এর পোর্টালে আপনার অর্ডার দিচ্ছি। পোর্টাল কী বলে তা আমরা এখানে জানাব। থামাতে চাইলে এখনই "stop" লিখুন।',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'হয়ে গেছে — অর্ডারটা থামানো হয়েছে। এটা পোর্টালে দেওয়া হবে না। দয়া করে বদলানো অর্ডারটা আরেকবার পুরো করে বলুন।',
  'Done — the order is stopped. It will not be placed on the portal.':
    'হয়ে গেছে — অর্ডারটা থামানো হয়েছে। এটা পোর্টালে দেওয়া হবে না।',
  'Done — the cancel is stopped. The order stays as it was.':
    'হয়ে গেছে — বাতিল করা থামানো হয়েছে। অর্ডার যেমন ছিল তেমনই আছে।',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'বাতিলের অনুরোধ আগেই পোর্টালে চলে গেছে, এখন আর থামানো যাবে না। পোর্টালের উত্তর এখানে আসবে।',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'অর্ডার {sapOrderNo} আগেই পোর্টালে চলে গেছে, থামানো যাবে না। বাতিল করতে "cancel" লিখুন।',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'অর্ডারটা এই মুহূর্তে পোর্টালে দেওয়া হচ্ছে, থামানো যাবে না। এর উত্তর এলে বাতিলের বিকল্প এখানে দেখা যাবে।',
  'Fine — the order was not placed.': 'ঠিক আছে — অর্ডার দেওয়া হয়নি।',
  'No order is being placed right now, so there is nothing to stop.':
    'এখন কোনো অর্ডার দেওয়া হচ্ছে না, তাই থামানোর মতো কিছু নেই।',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ঠিক আছে — আমরা এখন IndianOil-এর পোর্টালে অর্ডারটা বাতিল করছি। পোর্টাল কী বলে তা আমরা এখানে জানাব।',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'তার জায়গায় নতুন অর্ডারের জন্য জ্বালানি, KL আর দিন লিখুন — অর্ডার {sapOrderNo} বাতিল হওয়ার পরেই নতুন অর্ডারটা দেওয়া হবে।',
  'Which fuel and how many KL — {n1}?': 'কোন জ্বালানি আর কত KL — {n1}?',
  'Which fuel — {n1}?': 'কোন জ্বালানি — {n1}?',
  'How many KL?': 'কত KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'কোন দিন ডেলিভারি চান? দয়া করে এগুলোর একটা বেছে নিন: {days}।',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} এখন পোর্টালে অর্ডার করা যাচ্ছে না। ',
  'Do you have your own tanker, or does the load come on a hired one?':
    'আপনার কি নিজের ট্যাঙ্কার আছে, নাকি মাল ভাড়ার ট্যাঙ্কারে আসে?',
  'Should this load come on your own tanker or a hired one?':
    'এই মাল কি আপনার নিজের ট্যাঙ্কারে আসবে, নাকি ভাড়ার ট্যাঙ্কারে?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'আপনার আগের অর্ডার পোর্টালে পাঠানো হয়েছে, আর তার উত্তর এখনও যাচাই হচ্ছে। এটা পরিষ্কার না হওয়া পর্যন্ত নতুন অর্ডার নেওয়া যাবে না — একই লোড দুবার চলে যেতে পারে। মিটে গেলেই আমরা এখানে জানিয়ে দেব।',
  'To cancel the order, reply "yes". If not, reply "no".':
    'অর্ডার বাতিল করতে "হ্যাঁ" লিখে উত্তর দিন। না করতে চাইলে "না" লিখুন।',
  'To place the order, reply "yes". If anything should change, say what.':
    'অর্ডার দিতে "হ্যাঁ" লিখে উত্তর দিন। কিছু বদলাতে হলে কী বদলাবেন বলুন।',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'এটা আরও একটা মাল হিসেবে দিতে "হ্যাঁ, আরও একটা" লিখে উত্তর দিন। না চাইলে "না" লিখুন।',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}এটা তার ওপর আরও একটা মাল হবে — দিতে হলে "হ্যাঁ, আরও একটা" লিখে উত্তর দিন।',
  '{desc} is still open.': '{desc} এখনও খোলা আছে।',
  'Order {no} is already there.': 'অর্ডার {no} আগে থেকেই আছে।',
  'An order for this fuel is already there.': 'এই জ্বালানির একটা অর্ডার আগে থেকেই আছে।',
  'These orders are still open:': 'এই অর্ডারগুলো এখনও খোলা আছে:',
  'Do you still want one more load?': 'আপনি কি এখনও আরও একটা মাল চান?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'আপনি কি আরও একটা নতুন মাল চান (আরও একটা), নাকি একটার জায়গায় (পুরনোটা বাতিল করে নতুন দিন), নাকি এটাই যথেষ্ট?',
  'Which order should be cancelled? Reply with its number:':
    'কোন অর্ডার বাতিল করবেন? তার নম্বর লিখে উত্তর দিন:',
  'Number {n1}': 'নম্বর {n1}',
  'to do': 'করার আছে',
  'outstanding and late': 'বাকি আর দেরি হয়ে গেছে',
  'MDG asked for it again': 'MDG আবার চেয়েছে',
  'MDG is checking it': 'MDG যাচাই করছে',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'অর্ডার শুধু মালিকদের চ্যাট থেকেই দেওয়া যায়। দয়া করে একজন মালিককে সেখানে লিখতে বলুন।',
  'The manager asked for an order: "{quote}"': 'ম্যানেজার একটা অর্ডার চেয়েছেন: "{quote}"',
  and: 'আর',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'আপনার Kavach Shuruaat প্ল্যান এখনও চালু হয়নি। পেমেন্ট হয়ে গেলেই এটা চালু হবে, আর তার আগে এখানে কোনো উত্তর পাওয়া যাবে না। পেমেন্টের তথ্য আপনার WhatsApp আর SMS-এ পাঠানো হয়েছে।',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'আপনার Kavach Shuruaat প্ল্যান এখন চালু নেই। পেমেন্টের তথ্য আমরা আপনার {where}-এ পাঠিয়েছি। দয়া করে পেমেন্ট সম্পূর্ণ করুন: হয়ে গেলেই আপনার প্রশ্নের উত্তর এখানে আসা শুরু হবে।',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'আপনার Kavach Shuruaat প্ল্যান এখন চালু নেই। দুঃখিত, এখনই পেমেন্টের তথ্য পাঠাতে পারিনি।',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' একটু পরে অ্যাপে পেমেন্টের তথ্য আবার পাঠানোর বোতামটা চাপুন।',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'পেমেন্ট না আসায় আপনার Kavach Shuruaat প্ল্যান থামিয়ে রাখা হয়েছে।',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' যখন আবার শুরু করতে চান, এখানে যেকোনো কিছু লিখুন বা অ্যাপে "পেমেন্টের তথ্য আবার নিন" চাপুন, তাহলে পেমেন্টের তথ্য আবার আপনার WhatsApp আর SMS-এ আসবে।',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' আবার শুরু করতে অ্যাপে "পেমেন্টের তথ্য আবার নিন" চাপুন, তাহলে পেমেন্টের তথ্য আপনার WhatsApp আর SMS-এ আসবে।',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'আপনার Kavach Shuruaat প্ল্যান শেষ হয়ে গেছে, তাই এখন এখানে কোনো উত্তর পাওয়া যাবে না।',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' আবার চালু করতে অ্যাপে "আবার শুরু করুন" চাপুন, তাহলে পেমেন্টের তথ্য আপনার WhatsApp আর SMS-এ আসবে।',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'আপনার Kavach Shuruaat প্ল্যান চলছে না, তাই এখন এখানে কোনো উত্তর পাওয়া যাবে না।',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' চালু করতে অ্যাপে "আবার শুরু করুন" চাপুন, তাহলে পেমেন্টের তথ্য আপনার WhatsApp আর SMS-এ আসবে।',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'আজকের {limit}টা প্রশ্নই আপনি করে ফেলেছেন। আগামীকাল থেকে আবার করতে পারবেন।',
  "I can't read photos or files. Please type your question.":
    'আমি ছবি বা ফাইল পড়তে পারি না। দয়া করে আপনার প্রশ্নটা লিখুন।',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'আমি ভয়েস মেসেজটা বুঝতে পারিনি। দয়া করে প্রশ্নটা লিখুন অথবা আবার রেকর্ড করুন।',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'আমি পেট্রোল পাম্প খোলা আর চালানো নিয়ে প্রশ্নের উত্তর দিই। দয়া করে আপনার প্রশ্ন করুন।',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'দুঃখিত, এখন উত্তরটা তৈরি করতে পারিনি। দয়া করে একটু পরে আবার জিজ্ঞাসা করুন।',
  '1 day ago': '1 দিন আগে',
  '{d} days ago': '{d} দিন আগে',
  '{p}% used': '{p}% ব্যবহার হয়েছে',
  '{p}% left': '{p}% বাকি',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{when} তারিখে অটোপে-তে {amount} কাটা হবে। আপনার কিছু করার নেই।',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'প্রথম মাসের জন্য {now} কাটা হয়েছে। {from} থেকে {amount}, তারপর প্রতি মাসে। আপনার কিছু করার নেই।',
  '{amount} will be taken each month by itself. Nothing to do.':
    'প্রতি মাসে {amount} নিজে থেকেই কাটা হবে। আপনার কিছু করার নেই।',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'আর কিছুই নিজে থেকে কাটা হবে না। Dealer Kavach {till} পর্যন্ত চলবে।',
  'Nothing more will be taken automatically.': 'আর কিছুই নিজে থেকে কাটা হবে না।',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount}-এর অটোপে হয়নি। দয়া করে আপনার ব্যাংকের ব্যালেন্স দেখুন। আগামী কয়েক দিনের মধ্যে আবার চেষ্টা করা হবে।',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'অটোপে শেষ হয়ে গেছে। এই মাসের পেমেন্ট নিয়ে আমরা আপনাকে একটা মেসেজ পাঠিয়েছি।',
  'Autopay has ended.': 'অটোপে শেষ হয়ে গেছে।',
  'Your first month of {amount} has been refunded.':
    'আপনার প্রথম মাসের {amount} ফেরত দেওয়া হয়েছে।',
  'Your payment date for {title} is now {shortDay}.':
    '{title}-এর জন্য আপনার পেমেন্টের তারিখ এখন {shortDay}।',
  'We received {amount} for {title}. Thank you.': '{title}-এর জন্য আমরা {amount} পেয়েছি। ধন্যবাদ।',
  'This is done: {named}.': 'এটা করা হয়ে গেছে: {named}।',
  '📷 {n} photos': '📷 {n}টা ছবি',
  '🎤 {n} voice messages': '🎤 {n}টা ভয়েস মেসেজ',
  '📎 {n} attachments': '📎 {n}টা সংযুক্তি',
  'The reset could not start: {reason}': 'রিসেট শুরু করা যায়নি: {reason}',
  "MDG read today's register page.": 'MDG আজকের রেজিস্টারের পাতাটা পড়েছে।',
  "Not done yet: today's DSR has not come in.": 'এখনও হয়নি: আজকের DSR আসেনি।',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'আমরা এখনই এটা শুরু করতে পারিনি, বিষয়টা দেখছি। দয়া করে পরে আবার চেষ্টা করুন, অথবা এখানে আমাদের জানান।',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'কোডের সময় শেষ হয়ে গেছে। নতুন কোড পেতে Send OTP চাপুন।',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'এই মোবাইল নম্বরটি ওজন ও পরিমাপ বিভাগের ওয়েবসাইটে নথিভুক্ত নয়। নম্বরটি যাচাই করে আবার চেষ্টা করুন।',
  'The website did not accept that code. Please try again.':
    'ওয়েবসাইট ওই কোডটি নেয়নি। দয়া করে আবার চেষ্টা করুন।',
  'The website did not send a code. Please try again in a few minutes.':
    'ওয়েবসাইট কোনো কোড পাঠায়নি। দয়া করে কয়েক মিনিট পরে আবার চেষ্টা করুন।',
  'The website has locked this login. We will help you open it.':
    'ওয়েবসাইট এই লগইনটা আটকে দিয়েছে। এটা খুলতে আমরা আপনাকে সাহায্য করব।',
  'The password could not be reset this time. Please try again, or tell us here.':
    'এবার পাসওয়ার্ড রিসেট করা যায়নি। দয়া করে আবার চেষ্টা করুন, অথবা এখানে আমাদের জানান।',
  'Please sign the calibration claim letter ({en}) and send it back':
    'দয়া করে ক্যালিব্রেশন দাবির চিঠিটা ({en}) সই করে ফেরত পাঠান',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'ক্যালিব্রেশন দাবির চিঠিটা ({en}) প্রিন্ট করুন, সই করুন আর ফেরত পাঠান।',
  'Still waiting for the signed calibration claim letter ({en}).':
    'সই করা ক্যালিব্রেশন দাবির চিঠির ({en}) অপেক্ষায় এখনও আছি।',
  'Signed letter: {reason}': 'সই করা চিঠি: {reason}',
  'Calibration certificate ({en})': 'ক্যালিব্রেশন সার্টিফিকেট ({en})',
  'Calibration fee receipt ({en})': 'ক্যালিব্রেশন ফির রসিদ ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'ওজন ও পরিমাপ অফিসের ক্যালিব্রেশন সার্টিফিকেট (Certificate of Verification)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'আপনার দেওয়া ক্যালিব্রেশন ফির রসিদ (ট্রেজারি রসিদ)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'মনে করিয়ে দিচ্ছি — আপনার ক্যালিব্রেশন ভর্তুকির দাবির ({en}) জন্য আমরা এখনও {en2}-এর অপেক্ষায় আছি।',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'আপনার ক্যালিব্রেশন ভর্তুকির দাবির ({en}) জন্য আমাদের {en2} লাগবে।',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul থেকে PDF ডাউনলোড করুন, তারপর নিচের “ফাইল বেছে নিন” চাপুন আর সেই PDF বেছে নিন। কাগজের ছবি দিয়ে হবে না।',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'আপনার বার্ষিক ক্যালিব্রেশন ভর্তুকির দাবির জন্য, ক্যালিব্রেশন সার্টিফিকেট আর ফির রসিদ ডাউনলোড করতে আমাদের আপনার eMaaptaul (বিহারের ওজন ও পরিমাপ বিভাগ) লগইন লাগবে। নিচে ভরে দিন।\nপাসওয়ার্ড ভুলে গেছেন? “Forgot password” চাপুন, আর আপনার নিবন্ধিত মোবাইলে পাঠানো OTP দিয়ে আমরা এটা রিসেট করে দেব।',
  'We need your eMaaptaul login': 'আমাদের আপনার eMaaptaul লগইন লাগবে',
  'We need your eMaaptaul login for the calibration claim':
    'ক্যালিব্রেশনের দাবির জন্য আমাদের আপনার eMaaptaul লগইন লাগবে',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    '{en}-এর জন্য আপনার ক্যালিব্রেশন ভর্তুকির দাবি আমরা IndianOil-এর পোর্টালে জমা দিয়েছি: {nozzleCount}টি নজল, {total}।{n4}',
  'We submitted your calibration claim, {total}':
    'আমরা আপনার ক্যালিব্রেশন দাবি জমা দিয়েছি, {total}',
  'Opening the weights and measures site…': 'ওজন ও পরিমাপ সাইট খুলছি…',
  'Checking the OTP…': 'OTP যাচাই হচ্ছে…',
  'Type the OTP and the letters you see in the picture.':
    'OTP আর ছবিতে যে অক্ষরগুলো দেখছেন সেগুলো লিখুন।',
  'Several logins use this mobile. Pick the one for your pump.':
    'এই মোবাইলে কয়েকটা লগইন আছে। আপনার পেট্রোল পাম্পের লগইনটা বেছে নিন।',
  'Setting the new password…': 'নতুন পাসওয়ার্ড বসানো হচ্ছে…',
  'Done. Your login is saved and we will take it from here.':
    'হয়ে গেছে। আপনার লগইন সেভ হয়েছে, এবার থেকে আমরা সামলে নেব।',
  'The reset did not work. Please try again in a few minutes.':
    'রিসেট হয়নি। দয়া করে কয়েক মিনিট পরে আবার চেষ্টা করুন।',
  'The OTP timed out. Send a new one.': 'OTP-র সময় শেষ হয়ে গেছে। নতুন একটা পাঠান।',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked}-এ একটা OTP পাঠানো হয়েছে। 2 মিনিটের মধ্যে এখানে লিখুন।',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'আপনার নিবন্ধিত মোবাইলে একটা OTP পাঠানো হয়েছে। 2 মিনিটের মধ্যে এখানে লিখুন।',
  'A payment made in the last day or two may not appear here yet.':
    'গত এক-দুই দিনে করা পেমেন্ট হয়তো এখনও এখানে দেখা যাবে না।',
  'The safety declaration is filed': 'নিরাপত্তা ঘোষণা জমা দেওয়া হয়েছে',
  "Today's safety declaration is filed": 'আজকের নিরাপত্তা ঘোষণা জমা দেওয়া হয়েছে',
  "This week's washroom declaration is filed": 'এই সপ্তাহের ওয়াশরুম ঘোষণা জমা দেওয়া হয়েছে',
  'The washroom declaration is filed': 'ওয়াশরুম ঘোষণা জমা দেওয়া হয়েছে',
  'Filed every day': 'প্রতিদিন জমা হয়',
  'Filed every {everyDays} days': 'প্রতি {everyDays} দিনে জমা হয়',
  'Next: tomorrow': 'পরেরটা: আগামীকাল',
  Outside: 'বাইরে',
  Inside: 'ভেতরে',
  "Filed by MDG's team on IndianOil's portal for you":
    'আপনার হয়ে MDG-র টিম IndianOil-এর পোর্টালে জমা দিয়েছে',
  'Photo not available': 'ছবি পাওয়া যাচ্ছে না',
  'We filed the safety declaration.': 'আমরা নিরাপত্তা ঘোষণা জমা দিয়েছি।',
  "We filed today's safety declaration.": 'আমরা আজকের নিরাপত্তা ঘোষণা জমা দিয়েছি।',
  "We filed this week's washroom declaration.": 'আমরা এই সপ্তাহের ওয়াশরুম ঘোষণা জমা দিয়েছি।',
  'We filed the washroom declaration.': 'আমরা ওয়াশরুম ঘোষণা জমা দিয়েছি।',
  "The washroom declaration is already on IndianOil's portal.":
    'ওয়াশরুম ঘোষণা IndianOil-এর পোর্টালে আগেই আছে।',
  'We filed your washroom declaration': 'আমরা আপনার ওয়াশরুম ঘোষণা জমা দিয়েছি',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'শৌচাগারের 2টি ছবির অপেক্ষায় আমরা এখনও আছি, একটা বাইরে থেকে আর একটা ভেতর থেকে। নিচে পাঠান, বাকিটা আমরা জমা দেব।',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'পরিচ্ছন্নতার ঘোষণার জন্য IndianOil-এর এই সপ্তাহে আপনার ওয়াশরুমের 2টি ছবি লাগবে, একটি বাইরে থেকে আর একটি ভেতর থেকে। ছবি দুটি নিচে পাঠান, বাকি কাজ আমরা করব।',
  'Please send the 2 washroom photos': 'দয়া করে শৌচাগারের 2টি ছবি পাঠান',
  'We need 2 washroom photos': 'আমাদের শৌচাগারের 2টি ছবি লাগবে',
  'We are still waiting for the 2 washroom photos': 'শৌচাগারের 2টি ছবির অপেক্ষায় আমরা এখনও আছি',
  'Send 2 washroom photos and we will file the rest':
    'শৌচাগারের 2টি ছবি পাঠান, বাকিটা আমরা জমা দেব',
  'That photo was not uploaded for this outlet. Send it again.':
    'ওই ছবি এই পেট্রোল পাম্পের জন্য আপলোড হয়নি। আবার পাঠান।',
  'The photo did not arrive. Send it again.': 'ছবিটা এসে পৌঁছায়নি। আবার পাঠান।',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'ওই ছবি 500 KB-র চেয়ে বড়, IndianOil-এর পেজ সেটা নেয় না। ছোট ছবি পাঠান, অথবা ক্যামেরা দিয়ে আবার তুলুন।',
  'That file is not a picture. Send a photo of the washroom.':
    'ওই ফাইল ছবি নয়। শৌচাগারের একটা ছবি পাঠান।',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ওই ফাইল JPEG ছবি নয়, আর IndianOil-এর পেজ শুধু JPEG নেয়। ক্যামেরা দিয়ে শৌচাগারের একটা ছবি তুলে পাঠান।',
  'We are not waiting for washroom photos from this outlet right now.':
    'এই পেট্রোল পাম্পের শৌচাগারের ছবির জন্য আমরা এখন অপেক্ষা করছি না।',
  'The photos have already been sent. We are filing the declaration.':
    'ছবিগুলো আগেই পাঠানো হয়ে গেছে। আমরা ঘোষণা জমা দিচ্ছি।',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'আমরা শেষ ঘোষণাটি জমা দিতে পারিনি, আমরা দেখছি। আপনাকে এখনই কিছু করতে হবে না।',
  'Send both photos first, one from outside and one from inside the washroom.':
    'আগে দুটো ছবিই পাঠান, একটা শৌচাগারের বাইরে থেকে আর একটা ভেতর থেকে।',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'দয়া করে নিশ্চিত করুন যে ছবিগুলো আজ আপনার নিজের শৌচাগারের তোলা, তারপর পাঠান।',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'একটা ছবি আগের দিনের। দয়া করে আজ দুটো ছবিই আবার তুলুন, অথবা “আগের ছবিগুলোই ব্যবহার করুন” চাপুন।',
  'There are no photos from last time to use. Please send new photos.':
    'আগের বারের কোনো ছবি নেই যা ব্যবহার করা যায়। দয়া করে নতুন ছবি পাঠান।',
  'The photos from last time are gone. Please send new photos.':
    'আগের বারের ছবিগুলো আর নেই। দয়া করে নতুন ছবি পাঠান।',
  'The declarations service is not switched on for this outlet.':
    'এই পেট্রোল পাম্পের জন্য ঘোষণা সার্ভিস চালু করা নেই।',
  'That just changed. Try again.': 'এটা এইমাত্র বদলে গেছে। আবার চেষ্টা করুন।',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'আমরা এটা IndianOil-এর পোর্টালে জমা দিতে পারিনি। আমরা দেখছি।',
  'We have sent the document you asked for in your chat.':
    'আপনার চাওয়া কাগজ আমরা আপনার চ্যাটে পাঠিয়ে দিয়েছি।',
  'PRODUCT : {en}': 'পণ্য : {en}',
  '{rate} of tank stock ({l} L)': 'ট্যাঙ্ক স্টকের {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)':
    'বিক্রিতে বাষ্পীভবন ও হ্যান্ডলিংয়ের {rate} ({l} L)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'নির্দেশিকা {ref} — ট্যাঙ্ক স্টকের {rate} এবং বিক্রিতে বাষ্পীভবন/হ্যান্ডলিং ভাতা',
  'MDG GUIDELINE {ref}': 'MDG নির্দেশিকা {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU থেকে আন্ডারগ্রাউন্ড ট্যাঙ্কে প্রায় {off} লিটার ভরে দিন',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'পরের ডিকান্টের আগে প্রায় {off} লিটারের হিসাব দিন (টেস্টিং / বের করে নেওয়া দেখান)',
  'Total receipt from {d}': '{d} থেকে মোট রিসিপ্ট',
  'Total test from {d}': '{d} থেকে মোট টেস্ট',
  '+ sales before {d}': '+ {d}-এর আগের বিক্রি',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'এই মাসের মোট {d} থেকে গোনা হয়; তার আগের বিক্রি এতে নেই। চ্যাটে আপনার নিজের হিসাব পাঠান, তাহলে পুরো মোট দেখা যাবে।',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil-এর পোর্টালে এখন কোনো খোলা ইলেকট্রিক্যাল অডিট পয়েন্ট দেখাচ্ছে না, তাই জমা দেওয়ার কিছু ছিল না।',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS পোর্টাল আপনার লগইন নেয়নি, তাই ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্স করা যায়নি। পোর্টালে কিছুই জমা দেওয়া হয়নি। আমরা দেখছি, আর এখানেই আপনাকে জানাব।',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্স এই মুহূর্তে করা যায়নি। পোর্টালে কিছু জমা পড়েনি। আমরা দেখছি, এখানেই আপনাকে জানাব।',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্স মাঝপথে থেমে গেছে: কিছু পয়েন্ট সেভ হয়েছে, কিন্তু জমা হওয়ার নিশ্চিতি নেই। আমরা পোর্টাল যাচাই করে এখানে জানাব।',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্সের কাজ এখন চলছে। দয়া করে একটু পরে আবার জিজ্ঞেস করুন।',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্স আজ ইতিমধ্যে কয়েকবার চালানো হয়েছে। আমরা দেখছি এবং এখানে উত্তর দেব।',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ইলেকট্রিক্যাল অডিটের কমপ্লায়েন্স জমা হয়েছে। IndianOil-এর পোর্টালে {what}-এর {n}টি পয়েন্টে "হ্যাঁ" (পালিত) দেওয়া হয়েছে, নেওয়া ব্যবস্থা হিসেবে "হয়ে গেছে" দিয়ে সেভ করে জমা করা হয়েছে।',
  'audit no.': 'অডিট নং',
  'The portal still shows some points as open. We will check and tell you here.':
    'পোর্টালে এখনও কিছু পয়েন্ট খোলা দেখাচ্ছে। আমরা যাচাই করে এখানে জানাব।',
  Page: 'পেজ',
  'New fuel order': 'নতুন জ্বালানি অর্ডার',
  'How much?': 'কতটা?',
  'For which day?': 'কোন দিনের জন্য?',
  'Does the pump own a tanker?': 'পেট্রোল পাম্পের নিজের ট্যাঙ্কার আছে কি?',
  'Which tanker?': 'কোন ট্যাঙ্কার?',
  'An order for this day is already there': 'এই দিনের একটি অর্ডার আগেই আছে',
  'Place order': 'অর্ডার দিন',
  'Not now': 'এখন না',
  'Start a new order': 'নতুন অর্ডার শুরু করুন',
  'Talk to MDG': 'MDG-র সঙ্গে কথা বলুন',
  'I want to talk to the MDG team about the fuel order.':
    'আমি জ্বালানি অর্ডার নিয়ে MDG টিমের সঙ্গে কথা বলতে চাই।',
  'Stop it': 'থামান',
  'Placing the order on the portal…': 'পোর্টালে অর্ডার দেওয়া হচ্ছে…',
  'It takes two or three minutes. The answer comes in this card.':
    'দুই-তিন মিনিট লাগে। উত্তর এই কার্ডেই আসবে।',
  'We will tell you here as soon as a tanker is assigned.':
    'ট্যাঙ্কার ঠিক হওয়ামাত্র আমরা এখানে জানাব।',
  'This order was not placed.': 'এই অর্ডার দেওয়া হয়নি।',
  'This order did not go through. The new one is below.': 'এই অর্ডারটি হয়নি। নতুনটি নিচে আছে।',
  'This order was left unfinished.': 'এই অর্ডার অসম্পূর্ণ রয়ে গেছে।',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'এই জ্বালানির একটি অর্ডার এখন দেওয়া হচ্ছে। তার উত্তর আসার পর নতুন অর্ডার দিন।',
  'Order number {no}': 'অর্ডার নম্বর {no}',
  'Your tanker: {ch} KL': 'আপনার ট্যাঙ্কার: {ch} KL',
  '₹{v} lakh': '₹{v} লাখ',
  'This order was not found.': 'এই অর্ডারটি পাওয়া যায়নি।',
  'The portal did not take the order — the account is {en} short.':
    'পোর্টাল অর্ডার নেয়নি — অ্যাকাউন্টে {en} কম পড়েছে।',
  'Deposit the money, then try again.': 'টাকা জমা দিন, তারপর আবার চেষ্টা করুন।',
  'The portal did not take the order — the account is short of money.':
    'পোর্টাল অর্ডার নেয়নি — অ্যাকাউন্টে টাকা কম পড়েছে।',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'পোর্টাল অর্ডার নেয়নি — ডিপোর ট্যাঙ্কার {kl} KL-এর চেয়ে বড়।',
  'Increase the total and try again.': 'মোট পরিমাণ বাড়িয়ে আবার চেষ্টা করুন।',
  'The portal did not take the order. Nothing was ordered.':
    'পোর্টাল অর্ডার নেয়নি। কিছুই অর্ডার করা হয়নি।',
  'Our team is looking into it.': 'আমাদের টিম বিষয়টা দেখছে।',
  'The portal said: "{said}"': 'পোর্টাল বলেছে: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'অর্ডারটা গেছে কি না আমরা বুঝতে পারিনি — আমাদের টিম পোর্টাল যাচাই করছে।',
  'The portal did not open in time, so the order was not placed.':
    'পোর্টাল সময়মতো খোলেনি, তাই অর্ডার দেওয়া হয়নি।',
  'Only an owner can place an order.': 'শুধু মালিকই অর্ডার দিতে পারেন।',
  'This order can no longer be changed.': 'এই অর্ডার আর বদলানো যাবে না।',
  'That day can no longer be ordered. Pick another day.':
    'ওই দিনের জন্য আর অর্ডার দেওয়া যাবে না। অন্য দিন বেছে নিন।',
  'The portal does not offer this fuel for this pump.':
    'পোর্টাল এই পেট্রোল পাম্পের জন্য এই জ্বালানি দিচ্ছে না।',
  'One order cannot carry more than 100 KL.': 'একটি অর্ডারে 100 KL-এর বেশি দেওয়া যায় না।',
  'The depot does not take a load this small. Increase it.':
    'ডিপো এত ছোট লোড নেয় না। পরিমাণ বাড়ান।',
  'That amount cannot be ordered: 1 to 100 KL.': 'এই পরিমাণ অর্ডার করা যায় না: 1 থেকে 100 KL।',
  'That answer was not understood.': 'ওই উত্তরটা বোঝা যায়নি।',
  'It can no longer be stopped.': 'এটা আর থামানো যাবে না।',
  'The order has gone to the portal; it can no longer be stopped.':
    'অর্ডার পোর্টালে চলে গেছে; এটা আর থামানো যাবে না।',
  'That button was not understood.': 'ওই বোতামটা বোঝা যায়নি।',
  'This order has already moved on.': 'এই অর্ডার ইতিমধ্যে পরের ধাপে চলে গেছে।',
  'The order has changed. Please check the card again.':
    'অর্ডার বদলে গেছে। দয়া করে কার্ডটা আবার যাচাই করুন।',
  'First tell us: is this one more load?': 'আগে আমাদের বলুন: এটা কি আরও একটা লোড?',
  'The order is not complete or has changed. Please check the card.':
    'অর্ডার সম্পূর্ণ নয় বা বদলে গেছে। দয়া করে কার্ড যাচাই করুন।',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'এই জ্বালানির একটা অর্ডার এখন দেওয়া হচ্ছে। তার উত্তরের পর এটা দিন।',
  'The last order’s answer is still coming. We will tell you here.':
    'আগের অর্ডারের উত্তর এখনও আসছে। আমরা এখানেই জানাব।',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS লগইন কাজ করছে না, তাই অর্ডার দেওয়া যাচ্ছে না। "SDMS login" লিখুন।',
  'A new order for this day has appeared. Please check the card again.':
    'এই দিনের জন্য একটা নতুন অর্ডার এসেছে। দয়া করে কার্ডটা আবার যাচাই করুন।',
  'Placing orders through us is off right now. Please talk to our team.':
    'আমাদের মাধ্যমে অর্ডার দেওয়া এখন বন্ধ আছে। দয়া করে আমাদের টিমের সঙ্গে কথা বলুন।',
  'This order is too old. Start a new one.': 'এই অর্ডারটি অনেক পুরনো। নতুন করে শুরু করুন।',
  'The order could not be placed just now. Please talk to our team.':
    'এখন অর্ডার দেওয়া গেল না। দয়া করে আমাদের টিমের সঙ্গে কথা বলুন।',
  'This order is still open.': 'এই অর্ডারটি এখনও খোলা আছে।',
  'This order’s chat was not found.': 'এই অর্ডারের চ্যাট পাওয়া যায়নি।',
  'New fuel order — choose in the card below and tap "Place order".':
    'নতুন জ্বালানি অর্ডার — নিচের কার্ডে বেছে নিন আর "Place order" চাপুন।',
  'The same order is ready again — check it once and tap "Place order".':
    'একই অর্ডার আবার তৈরি — একবার যাচাই করে "Place order" চাপুন।',
  'The card could not be made just now. Please try again shortly.':
    'এখন কার্ড তৈরি করা গেল না। একটু পরে আবার চেষ্টা করুন।',
  'Fuel order — please check:': 'জ্বালানি অর্ডার — দয়া করে যাচাই করুন:',
  'Fuel order — pump {code} — please check:':
    'জ্বালানি অর্ডার — পেট্রোল পাম্প {code} — দয়া করে যাচাই করুন:',
  'your own tanker': 'আপনার নিজের ট্যাঙ্কার',
  'a hired tanker (IndianOil assigns one)': 'ভাড়ার ট্যাঙ্কার (IndianOil একটা ঠিক করে দেয়)',
  'Split load: yes': 'স্প্লিট লোড: হ্যাঁ',
  Total: 'মোট',
  'Reply "yes" to place it': 'অর্ডার দিতে "হ্যাঁ" লিখে উত্তর দিন',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ওপরের অর্ডার ছাড়াও এটা আরও একটা আলাদা লোড হবে। এটা দিতে "হ্যাঁ, আরও একটা" লিখে উত্তর দিন',
  today: 'আজ',
  tomorrow: 'আগামীকাল',
  'day after tomorrow': 'পরশু',
  'It is placed only after the old order {no} is cancelled':
    'পুরনো অর্ডার {no} বাতিল হওয়ার পরেই এটা দেওয়া হবে',
  'Another order for that day': 'ওই দিনের আরেকটা অর্ডার',
  'An order for a day nearby': 'কাছাকাছি একটা দিনের অর্ডার',
  'Being cancelled': 'বাতিল হচ্ছে',
  'being placed now': 'এখন দেওয়া হচ্ছে',
  'order {no}': 'অর্ডার {no}',
  'your order': 'আপনার অর্ডার',
  "The portal's order list was last read at {at}; it is read again before placing":
    'পোর্টালের অর্ডার তালিকা শেষবার {at}-এ পড়া হয়েছে; অর্ডার দেওয়ার আগে আবার পড়া হবে',
  "The portal's order list has not been read yet; it is read before placing":
    'পোর্টালের অর্ডার তালিকা এখনও পড়া হয়নি; অর্ডার দেওয়ার আগে পড়া হবে',
  'Understood from a voice note — please check the figures':
    'ভয়েস নোট থেকে বোঝা হয়েছে — দয়া করে অঙ্কগুলো যাচাই করুন',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil টাকা যাচাই করে; কম থাকলে অর্ডার নেওয়া হয় না',
  'Please check the {en} once more': 'দয়া করে {en} আরেকবার যাচাই করুন',
  date: 'তারিখ',
  fuel: 'জ্বালানি',
  quantity: 'পরিমাণ',
  tanker: 'ট্যাঙ্কার',
  'split load': 'ভাগ করা লোড',
  pump: 'পেট্রোল পাম্প',
  order: 'অর্ডার',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ট্যাঙ্কগুলোর মোট ধারণক্ষমতার ({k2} KL) চেয়ে বেশি',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: সেদিন প্রায় {k} KL জায়গা থাকবে ({asOf}-এর লোড প্ল্যান অনুযায়ী); অর্ডার {k2} KL',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL গত 2 মাসের সবচেয়ে বড় অর্ডারের ({k2} KL) চেয়ে অনেক বেশি',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'মোট {k} KL আপনার সাধারণ ট্যাঙ্কারের ({k2} KL) চেয়ে কম — প্ল্যান্ট এটা নাও নিতে পারে',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'আপনার ট্যাঙ্কারের চেম্বার ({ch} KL) পুরো ভরবে না — দয়া করে পরিমাণ যাচাই করুন',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} তারিখে ডিপো বন্ধ — পরের খোলা দিনে লোড যেতে পারে',
  'The portal has been failing since {at} — placing it may take longer':
    'পোর্টাল {at} থেকে কাজ করছে না — অর্ডার দিতে বেশি সময় লাগতে পারে',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at}-এ IndianOil সরবরাহ বন্ধ দেখিয়েছিল{said} — এখনও বন্ধ থাকলে অর্ডার নেওয়া হবে না',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'শেষ অর্ডারটি টাকা কম থাকায় নেওয়া হয়নি, আর তারপর কোনো ক্রেডিট রিপোর্ট আসেনি — টাকা জমা থাকলে তবেই এই অর্ডারটা যাবে',
  'The portal said: "{text}"': 'পোর্টাল বলেছে: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'একটা ট্যাঙ্কার ঠিক করা হয়েছিল — {no} (এইমাত্র পোর্টালে দেখা গেছে)।',
  'Tanker assigned — {no}.': 'ট্যাঙ্কার ঠিক হয়েছে — {no}।',
  'Tanker number: *{tt}*': 'ট্যাঙ্কার নম্বর: *{tt}*',
  'Delivery asked for: {dateWords}': 'ডেলিভারি চাওয়া হয়েছে: {dateWords}',
  'Tanker assigned: {tt}': 'ট্যাঙ্কার ঠিক হয়েছে: {tt}',
  'Tanker was assigned': 'ট্যাঙ্কার ঠিক হয়েছে',
  Delivery: 'ডেলিভারি',
  'It was tanker {oldTt} before.': 'আগে এটা ট্যাঙ্কার {oldTt} ছিল।',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'এই অর্ডার ইতিমধ্যে IndianOil-এর পোর্টালে আছে ({no}), তাই আবার দেওয়া হয়নি।',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'আপনার জ্বালানি অর্ডার IndianOil-এর পোর্টালে চলে গেছে — এটা অর্ডার তালিকায় আছে ({no})।',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'আপনার জ্বালানি অর্ডার IndianOil-এর পোর্টালে দেওয়া হয়েছে{n1}।',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'আপনি এটা থামাতে বলেছিলেন, কিন্তু এটা আগেই দেওয়া হয়ে গেছে। বাতিল করতে "cancel" লিখুন — আপনার "হ্যাঁ"-র পরেই শুধু এটা বাতিল হবে।',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil-এর পোর্টাল আপনার জ্বালানি অর্ডার নেয়নি। কিছুই অর্ডার হয়নি।',
  'available limit {v}': 'ব্যবহারের মতো লিমিট {v}',
  'due {v}{n2}': 'বাকি আছে {v}{n2}',
  'overdue {v}': 'মেয়াদ পেরোনো বাকি {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'আপনার অ্যাকাউন্ট ক্যাশ অ্যান্ড ক্যারিতে আছে — কোনো ক্রেডিট নেই; অর্ডারের আগে টাকা জমা থাকতে হবে।',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'আপনার ক্রেডিট লিমিটের রিভিউয়ের তারিখ পেরিয়ে গেছে — IndianOil লিমিট আটকে রাখতে পারে; দয়া করে সেলস অফিসারের সঙ্গে কথা বলুন।',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'ওই টাকা জমা দিন, তারপর আবার অর্ডার চান — অর্ডারটি আপনাকে পড়ে শোনানো হবে আর আপনি "হ্যাঁ" বললে সেটি দেওয়া হবে।',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'প্ল্যান্টের সবচেয়ে ছোট ট্যাঙ্কারও এই অর্ডারের চেয়ে বড় — মোট {total} KL খুব কম।{n2} আর আবার অর্ডার করুন।',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'আমাদের টিম দেখছে; দরকার হলে সেলস অফিসারের সঙ্গে কথা বলুন।',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'আপনার জ্বালানি অর্ডার পোর্টালে পাঠানো হয়েছে, কিন্তু পোর্টালের উত্তর পড়া যায়নি। আমরা পোর্টালের অর্ডার তালিকা যাচাই করছি এবং এখানে আপনাকে জানাব।',
  'Until then, please do not place the same order on the portal yourself.':
    'ততক্ষণ দয়া করে একই অর্ডার নিজে পোর্টালে দেবেন না।',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'আপনার "হ্যাঁ"-র পর 30 মিনিটের মধ্যে এটা পোর্টালে দেওয়া যায়নি',
  'placing orders is switched off just now': 'অর্ডার দেওয়া এখন বন্ধ আছে',
  "the portal's form did not match your order, so Submit was not pressed":
    'পোর্টালের ফর্ম আপনার অর্ডারের সঙ্গে মেলেনি, তাই Submit চাপা হয়নি',
  'the portal does not offer that fuel for your outlet':
    'পোর্টাল আপনার পেট্রোল পাম্পের জন্য ওই জ্বালানি দেয় না',
  'the portal did not accept the delivery date': 'পোর্টাল ডেলিভারির তারিখ নেয়নি',
  'the portal did not accept the quantity': 'পোর্টাল পরিমাণ নেয়নি',
  "the portal's order screen did not look the way it should":
    'পোর্টালের অর্ডার স্ক্রিন যেমন হওয়ার কথা তেমন দেখায়নি',
  'the portal was too slow': 'পোর্টাল খুব ধীর ছিল',
  "IndianOil refused the pump's SDMS password": 'IndianOil পেট্রোল পাম্পের SDMS পাসওয়ার্ড নেয়নি',
  "we do not have the pump's SDMS login": 'আমাদের কাছে পেট্রোল পাম্পের SDMS লগইন নেই',
  'fuel ordering is paused for this pump on our side':
    'এই পাম্পের জন্য জ্বালানি অর্ডার আমাদের দিকে থেকে বন্ধ রাখা হয়েছে',
  'placing orders through us is not switched on for this pump yet':
    'আমাদের মাধ্যমে অর্ডার দেওয়া এই পাম্পের জন্য এখনও চালু করা হয়নি',
  'ordering through us is not set up for this pump':
    'আমাদের মাধ্যমে অর্ডার দেওয়া এই পাম্পের জন্য সেট করা নেই',
  'we have paused placing orders for now': 'আমরা আপাতত অর্ডার দেওয়া বন্ধ রেখেছি',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'আপনার "হ্যাঁ"-র পর 30 মিনিটে পোর্টালের ক্যাপচা পার করা যায়নি',
  'the portal had this login on hold for a while': 'পোর্টাল কিছুক্ষণের জন্য এই লগইন আটকে রেখেছিল',
  'someone was working on the portal with the same login': 'কেউ একই লগইনে পোর্টালে কাজ করছিল',
  'the delivery date passed before it could be placed':
    'অর্ডার দেওয়ার আগেই ডেলিভারির তারিখ পেরিয়ে গেছে',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'পোর্টালের অর্ডার তালিকা ওই তারিখ পর্যন্ত পৌঁছায়নি, তাই একই অর্ডার দুবার হয়ে যাওয়ার সম্ভাবনা বাদ দেওয়া যায়নি',
  'after your "yes", another order of the same kind appeared on the portal':
    'আপনার "হ্যাঁ"-র পর পোর্টালে একই ধরনের আরেকটি অর্ডার এসে গেছে',
  'the old order was not cancelled, so the new one was not placed':
    'পুরনো অর্ডার বাতিল হয়নি, তাই নতুনটা দেওয়া হয়নি',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'পুরনো অর্ডার বাতিল হয়েছে কি না নিশ্চিত হতে পারিনি, তাই নতুনটা দেওয়া হয়নি',
  'you asked to stop it': 'আপনি এটা থামাতে বলেছিলেন',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'এই জ্বালানি আপনার পেট্রোল পাম্পে চুক্তিতে আছে; আমরা চুক্তির জ্বালানি অর্ডার করি না',
  'our team checked the portal: this order was not placed':
    'আমাদের টিম পোর্টাল যাচাই করেছে: এই অর্ডার দেওয়া হয়নি',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'আপনার আগের অর্ডার পোর্টালে পাঠানো হয়েছে এবং তার উত্তর এখনও যাচাই হচ্ছে; একই অর্ডার যাতে দুবার না হয়, তাই এটা পাঠানো হয়নি। আমাদের টিম যাচাই করে এখানে আপনাকে জানাবে',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'চ্যাটে SDMS পাসওয়ার্ডের বক্সে নতুন পাসওয়ার্ড দিন ("SDMS password" লিখুন), তারপর আবার অর্ডার চান। এর মধ্যে আপনি নিজে পোর্টালে অর্ডার দিতে পারেন।',
  'You can place it on the portal yourself, or tell us here.':
    'আপনি নিজে পোর্টালে এটা দিতে পারেন, অথবা এখানে আমাদের বলুন।',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'জরুরি হলে নিজে পোর্টালে অর্ডার দিন; না হলে কিছুক্ষণ পরে আবার বলুন।',
  'If you want one more load, ask again — the order already there will be shown first.':
    'আরও এক লোড চাইলে আবার বলুন — আগে থেকে থাকা অর্ডারটা প্রথমে দেখানো হবে।',
  'Ask again if you still need it.': 'এখনও দরকার হলে আবার বলুন।',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'আপনার জ্বালানি অর্ডার দেওয়া হয়নি{n1}। কিছুই অর্ডার হয়নি।',
  'Already on the portal: {n1}': 'পোর্টালে আগে থেকেই আছে: {n1}',
  '{No} is cancelled on the portal.': 'পোর্টালে {No} বাতিল হয়েছে।',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no}-এর জন্য Cancel চাপা হয়েছিল, কিন্তু পোর্টালের উত্তর পড়া যায়নি। আমরা অর্ডার তালিকা যাচাই করে আপনাকে জানাব।',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} বাতিল হয়নি — 30 মিনিটের মধ্যে পোর্টালে পৌঁছানো যায়নি।',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} আর IndianOil-এর অর্ডার তালিকায় নেই, তাই বাতিল করার মতো কিছু নেই। আমরা কিছু বদলাইনি।',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'কোনো অর্ডার বাতিল বা তুলে নেওয়া হলে পোর্টাল সেই অসম্পন্ন অর্ডার তালিকা থেকে সরিয়ে দেয় — "বাতিল করা হয়েছে" বলে দেখায় না। ওই দিনের জন্য এখনও জ্বালানি লাগলে নতুন অর্ডার চান।',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} বাতিল হয়নি — {en}। কিছু বদলায়নি।',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} বাতিল হয়নি — পোর্টাল বাতিল করার সুযোগ দেয়নি, অথবা আমরা বেছে নিতে পারি এমন কোনো কারণ দেয়নি। কিছু বদলায়নি।',
  'If needed, you can cancel it on the portal yourself.':
    'দরকার হলে আপনি নিজে পোর্টালে এটা বাতিল করতে পারেন।',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'একটা ট্যাঙ্কার আগেই এতে লাগানো আছে, আর বাতিল করলে ট্যাঙ্কার থামবে কি না নিশ্চিত নয়',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'দয়া করে এখনই ডিপো বা সেলস অফিসারের সঙ্গে কথা বলুন; আমাদের টিমও দেখছে।',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'পোর্টালের বাতিলের কারণের তালিকায় এমন কিছু ছিল না যা আমরা আপনার হয়ে বেছে নিতে পারি',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'আমরা দেখে এখানে আপনাকে জানাব। দরকার হলে আপনি নিজেও পোর্টালে এটা বাতিল করতে পারেন।',
  "this order is no longer on the portal's list — it may already be gone":
    'এই অর্ডার আর পোর্টালের তালিকায় নেই — হয়তো আগেই সরে গেছে',
  "We'll check the portal and tell you here.": 'আমরা পোর্টাল দেখে এখানে আপনাকে জানাব।',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'চ্যাটে "SDMS password" লিখুন আর নতুন পাসওয়ার্ড দিন। এর মধ্যে আপনি নিজে পোর্টালে এটি বাতিল করতে পারেন।',
  'This order': 'এই অর্ডার',
  ' — as checked at {seen}': ' — {seen}-এ যেমন যাচাই করা হয়েছিল',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} পোর্টালে দেওয়া হয়নি{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} পোর্টালে পাঠানো হয়েছে কিন্তু তার উত্তর পড়া যায়নি ({what}) — অর্ডারের তালিকা যাচাই করা হচ্ছে; এর মধ্যে দয়া করে আবার অর্ডার দেবেন না',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} এখন পোর্টালে দেওয়া হচ্ছে ({what}) — উত্তর কয়েক মিনিটের মধ্যে এখানে আসবে',
  'shipment {ship}': 'শিপমেন্ট {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no}-এর ইনভয়েস কাটা হয়ে গেছে (ইনভয়েস {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} পোর্টালে বন্ধ হয়ে গেছে{status} — আমরা বাতিল করিনি ({what}){checked}',
  'The portal did not accept this order ({what}){n2}': 'পোর্টাল এই অর্ডার নেয়নি ({what}){n2}',
  '{no} is cancelled ({what})': '{no} বাতিল হয়েছে ({what})',
  'If needed, speak to the sales officer.': 'দরকার হলে সেলস অফিসারের সঙ্গে কথা বলুন।',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ডেলিভারি আজ, কিন্তু দুপুর 3টার যাচাই পর্যন্ত কোনো ট্যাঙ্কার দেওয়া হয়নি।',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'দরকার হলে ডিপো বা সেলস অফিসারের সঙ্গে কথা বলুন। ট্যাঙ্কার দেওয়া হলেই আমরা এখানে আপনাকে জানাব।',
  'Status on the portal: "{status}"': 'পোর্টালে স্ট্যাটাস: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'আর দরকার না থাকলে "cancel" লিখুন — আপনার "হ্যাঁ"-র পরেই শুধু এটা বাতিল হবে। দরকার থাকলে সেলস অফিসারের সঙ্গে কথা বলুন।',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} পোর্টালে বন্ধ হয়ে গেছে — আমরা বাতিল করিনি।',
  'The tanker told earlier will not come on this order.':
    'আগে যে ট্যাঙ্কারের কথা বলা হয়েছিল, সেটি এই অর্ডারে আসবে না।',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'এখনও জ্বালানি লাগলে নতুন অর্ডার চান, অথবা সেলস অফিসারের সঙ্গে কথা বলুন।',
  'The tanker on {orderLabel} has changed.': '{orderLabel}-এর ট্যাঙ্কার বদলে গেছে।',
  'Tanker number now: {tt}{n2}': 'এখনকার ট্যাঙ্কার নম্বর: {tt}{n2}',
  'Shipment: {ship}': 'শিপমেন্ট: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel}-এর ট্যাঙ্কার সম্পর্কে আরও তথ্য এসেছে।',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'লক্ষ্য করুন: পোর্টালে একই দিন ও একই জ্বালানির জন্য দুটি খোলা অর্ডার আছে — {orderLabel} আর অর্ডার {other}।',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'দুটোই চাইলে কিছু করতে হবে না। একটি ভুল হলে আমাদের জানান — আমরা নিজে থেকে কখনো কিছু বাতিল করি না।',
  "the portal's captcha is not getting through": 'পোর্টালের ক্যাপচা পার হচ্ছে না',
  'the portal has put the login on hold for a while': 'পোর্টাল কিছুক্ষণের জন্য লগইন আটকে রেখেছে',
  'someone is working on the portal with the same login': 'কেউ একই লগইনে পোর্টালে কাজ করছে',
  'the portal is not opening just now': 'পোর্টাল এখন খুলছে না',
  'Your fuel order is not placed yet — {en}.': 'আপনার জ্বালানি অর্ডার এখনও দেওয়া হয়নি — {en}।',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'আমরা {n1} পর্যন্ত চেষ্টা চালিয়ে যাব এবং এখানে আপনাকে জানাব। জরুরি হলে আপনি নিজে পোর্টালে অর্ডার দিতে পারেন — তারপর এখানে আমাদের জানান, যাতে একই অর্ডার দুবার না হয়।',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'পেট্রোল পাম্পের SDMS পাসওয়ার্ড কাজ করছে না, তাই পোর্টালে আপনার চলমান অর্ডারগুলো আমরা দেখতে পারছি না — এখন ট্যাঙ্কারের খবর আপনি পাবেন না।',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'আমাদের দিক থেকে এই পেট্রোল পাম্পের জ্বালানি অর্ডার যাচাই করা এখন বন্ধ আছে, তাই এখন ট্যাঙ্কারের খবর আপনি পাবেন না।',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'চ্যাটে "SDMS password" লিখুন আর নতুন পাসওয়ার্ড দিন; যাচাই নিজে থেকেই আবার শুরু হবে।',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ততক্ষণে আপনি নিজে পোর্টাল দেখতে পারেন, অথবা এখানে আমাদের বলুন।',
  'Checked the portal just now ({istClock}):': 'এইমাত্র পোর্টাল যাচাই করা হয়েছে ({istClock}):',
  'There is no open order.': 'কোনো খোলা অর্ডার নেই।',
  Opening: 'শুরুর স্টক',
  'DSR book — figures of {label}': 'DSR বই — {label}-এর হিসাব',
  Time: 'সময়',
  'Floor clean': 'মেঝে পরিষ্কার',
  'Soap / tissue': 'সাবান / টিস্যু',
  'Cleaned by': 'যিনি পরিষ্কার করেছেন',
  Signature: 'সই',
  'Toilet inspection sheet — {shortDate}': 'টয়লেট পরিদর্শন শিট — {shortDate}',
  Cleaned: 'পরিষ্কার হয়েছে',
  Sign: 'সই করুন',
  'Bathroom cleaning sheet — display on the door': 'বাথরুম পরিষ্কারের শিট — দরজায় টাঙিয়ে রাখুন',
  'Outlet phone': 'পেট্রোল পাম্পের ফোন',
  'Waiting for the DSR of {label}.': '{label}-এর DSR-এর অপেক্ষায় আছি।',
  'The DSR of {label} is being made again.': '{label}-এর DSR আবার তৈরি হচ্ছে।',
  'The DSR of {label} is being checked.': '{label}-এর DSR যাচাই হচ্ছে।',
  'The DSR of {label} has no figures yet.': '{label}-এর DSR-এ এখনও কোনো হিসাব নেই।',
  'Variation is outside the limit for {names} on {label}.':
    '{label}-এ {names}-এর ফারাক সীমার বাইরে।',
  'All products within the limit on {label}.': '{label}-এ সব প্রোডাক্ট সীমার মধ্যে আছে।',
  'Register page of {label} received.': '{label}-এর রেজিস্টারের পাতা পাওয়া গেছে।',
  'Waiting for the register page photo of {label}.':
    '{label}-এর রেজিস্টারের পাতার ছবির অপেক্ষায় আছি।',
  'DTO trade licence': 'DTO ট্রেড লাইসেন্স',
  'Weights & measures certificate': 'ওজন ও পরিমাপ সার্টিফিকেট',
  'PESO licence': 'PESO লাইসেন্স',
  'Your {en} expiry date is not filled in yet.': 'আপনার {en}-এর মেয়াদ শেষের তারিখ এখনও ভরা হয়নি।',
  'Your {en} expiry date could not be read.': 'আপনার {en}-এর মেয়াদ শেষের তারিখ পড়া যায়নি।',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'আপনার {en}-এর মেয়াদ {expiresOn} তারিখে শেষ হয়ে গেছে। নবীকরণ করুন।',
  'No mock drill has been filed yet.': 'এখনও কোনো মক ড্রিল জমা দেওয়া হয়নি।',
  'The last mock drill is too old. A new one is due.':
    'শেষ মক ড্রিল অনেক পুরোনো হয়ে গেছে। নতুন একটি করার সময় হয়ে গেছে।',
  'Mock drill filed on {istDateKey}.': 'মক ড্রিল {istDateKey} তারিখে জমা দেওয়া হয়েছে।',
  'The safety declaration of {label} is not filed yet.':
    '{label}-এর নিরাপত্তা ঘোষণা এখনও জমা দেওয়া হয়নি।',
  'Safety declaration of {label} filed.': '{label}-এর নিরাপত্তা ঘোষণা জমা দেওয়া হয়েছে।',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label}-এর নিরাপত্তা ঘোষণা জমা হয়নি। MDG দেখছে।',
  'MDG is checking this.': 'MDG এটা যাচাই করছে।',
  'Entries other than fuel and payments': 'জ্বালানি ও পেমেন্ট ছাড়া অন্য এন্ট্রি',
  'Nothing unusual': 'অস্বাভাবিক কিছু নেই',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'জ্বালানি, আপনার জমা আর আপনার কার্ড বিক্রি ছাড়া {p} আর কিছু আসেনি।',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'স্বাভাবিকের বাইরে কিছু নেই — শুধু জ্বালানি, আপনার জমা আর আপনার কার্ড বিক্রি।',
  'Entries other than fuel and your deposits': 'জ্বালানি আর আপনার জমা ছাড়া অন্য এন্ট্রি',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'আপনার অ্যাকাউন্টের শেষ {n} {n2}, যেগুলো জ্বালানি নয়, আপনার জমা নয় আর আপনার কার্ড বিক্রিও নয়।',
  '{n} of {m} · full list in the app': '{m}-এর মধ্যে {n} · পুরো তালিকা অ্যাপে',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    '{p} আপনার অ্যাকাউন্টের যে এন্ট্রিগুলো জ্বালানি নয়, আপনার জমা নয় আর আপনার কার্ড বিক্রিও নয় — মোট {all}টি।',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    '{all}-এর মধ্যে সবচেয়ে নতুন {shown}টি দেখানো হচ্ছে — নিচের মোট হিসাবে সব {all2}টি ধরা আছে',
  charged: 'কাটা হয়েছে',
  'paid to you': 'আপনাকে দেওয়া হয়েছে',
  'Charged, of these {n}': 'কাটা হয়েছে, এই {n}-এর মধ্যে',
  'Paid to you, of these {n}': 'আপনাকে দেওয়া হয়েছে, এই {n}-এর মধ্যে',
  'This is not your DOD deposit amount': 'এটা আপনার DOD জমার পরিমাণ নয়',
  'between {from} and {to}': '{from} থেকে {to}-এর মধ্যে',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'আপনার অ্যাকাউন্টে {n2} জ্বালানি, জমা আর কার্ড বিক্রি ছাড়া {n1}। দয়া করে রিপোর্টটি দেখুন।',
  'This code works for {MINUTES} minutes.': 'এই কোড {MINUTES} মিনিট কাজ করবে।',
  'Do not share this code with anyone.': 'এই কোড কাউকে বলবেন না।',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'আপনি কোড না চেয়ে থাকলে এই ই-মেল উপেক্ষা করুন। আপনার পাসওয়ার্ড যেমন আছে তেমনই থাকবে।',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ঠিক আছে, আমি নতুনটা জমা দিইনি। এখন {n1}: {en}।',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'সেই অভিযোগ আগে থেকেই আবার জমা হচ্ছে। উপরের সারাংশ দেখুন আর সেখানে হ্যাঁ বলুন।',
  'That question is closed now. Please look at the box above.':
    'সেই প্রশ্ন এখন বন্ধ হয়ে গেছে। দয়া করে উপরের বাক্সটা দেখুন।',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'আপনার হ্যাঁ অনেক দেরিতে এসেছে, তাই কিছু জমা দেওয়া হয়নি। এখনও চাইলে আমাকে আবার বলুন।',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 মিনিটে কোনো উত্তর আসেনি, তাই কিছু জমা দেওয়া হয়নি। এখনও চাইলে আমাকে আবার বলুন।',
  'XP petrol': 'XP পেট্রোল',
  'Dispenser {label}': 'ডিসপেনসার {label}',
  'Tank {no}': 'ট্যাঙ্ক {no}',
  'Card machine {s}': 'কার্ড মেশিন {s}',
  'Dispenser {en}': 'ডিসপেনসার {en}',
  Dispenser: 'ডিসপেনসার',
  Complaint: 'অভিযোগ',
  'Goes to': 'যাবে',
  'Which machine': 'কোন মেশিন',
  'E-mail to the card machine company': 'কার্ড মেশিন কোম্পানিকে ই-মেইল',
  'We sent it on {en}': 'আমরা এটা {en} তারিখে পাঠিয়েছি',
  'Sent by you on {en}': 'আপনি এটা {en} তারিখে পাঠিয়েছেন',
  'Nozzles not working': 'নজল কাজ করছে না',
  'Product dip': 'পণ্যের ডিপ',
  'Sales stopped': 'বিক্রি বন্ধ',
  Fuels: 'জ্বালানি',
  'Dispensers closed': 'ডিসপেনসার বন্ধ',
  'Nozzles closed': 'নজল বন্ধ',
  'You said': 'আপনি বলেছেন',
  'If there is a leak or fire risk right now, stop sales first.':
    'এখনই লিকেজ বা আগুন লাগার ঝুঁকি থাকলে আগে বিক্রি বন্ধ করুন।',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'এটা কি ঠিক আছে? আমি কি অভিযোগ জমা দেব? "হ্যাঁ" লিখুন বা বোতাম চাপুন।',
  'Complaint ready: {en}': 'অভিযোগ তৈরি: {en}',
  'Complaint filed again{n1}.': 'অভিযোগ আবার জমা হয়েছে{n1}।',
  'Complaint filed{n1}.': 'অভিযোগ জমা হয়েছে{n1}।',
  'I will tell you as soon as an engineer is on it.':
    'ইঞ্জিনিয়ার কাজ শুরু করলেই আমি আপনাকে জানাব।',
  'Complaint filed{n1}': 'অভিযোগ জমা হয়েছে{n1}',
  'This complaint is already filed{n1}{n2}.': 'এই অভিযোগ আগেই জমা হয়েছে{n1}{n2}।',
  'Now: {en}. I am following that one.': 'এখন: {en}। আমি ওইটাই অনুসরণ করছি।',
  'This complaint is already filed': 'এই অভিযোগ আগেই জমা হয়েছে',
  'The complaint could not be filed{n1}': 'অভিযোগ জমা দেওয়া যায়নি{n1}',
  'The complaint could not be filed': 'অভিযোগ জমা দেওয়া যায়নি',
  'Engineer {name}{n2} is on it.': 'ইঞ্জিনিয়ার {name}{n2} কাজ করছেন।',
  'An engineer is on it.': 'একজন ইঞ্জিনিয়ার কাজ করছেন।',
  'He is expected within {etaHours} hours.':
    'তিনি {etaHours} ঘণ্টার মধ্যে পৌঁছবেন বলে আশা করা হচ্ছে।',
  'An engineer is on it': 'একজন ইঞ্জিনিয়ার কাজ করছেন',
  'The engineer says "{en}" is fixed.': 'ইঞ্জিনিয়ার বলছেন "{en}" ঠিক হয়ে গেছে।',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'এখন কি কাজ করছে? এখনও কাজ না করলে "না, এখনও কাজ করছে না" চাপুন, আমি আবার খুলে দেব।',
  'Is it working now?': 'এখন কি কাজ করছে?',
  'A reminder: is "{en}" working now?': 'একটু মনে করিয়ে দিই: "{en}" এখন কি কাজ করছে?',
  'If there is no answer IndianOil may close it by itself.':
    'উত্তর না পেলে IndianOil নিজেই এটা বন্ধ করে দিতে পারে।',
  'Complaint{n1} has not moved': 'অভিযোগ{n1} এগোয়নি',
  'Complaint closed ({en})': 'অভিযোগ বন্ধ হয়েছে ({en})',
  'Complaint closed': 'অভিযোগ বন্ধ হয়েছে',
  'The complaint has been re-opened.': 'অভিযোগ আবার খোলা হয়েছে।',
  'The engineer will come again.': 'ইঞ্জিনিয়ার আবার আসবেন।',
  'Complaint re-opened': 'অভিযোগ আবার খোলা হয়েছে',
  'The vendor sent the complaint back{n1}': 'ভেন্ডর অভিযোগটা ফেরত পাঠিয়েছে{n1}',
  'Complaint sent back': 'অভিযোগ ফেরত পাঠানো হয়েছে',
  'IndianOil will do this work itself.': 'IndianOil নিজেই এই কাজ করবে।',
  'I will keep you posted.': 'আমি আপনাকে জানাতে থাকব।',
  "IndianOil's system closed this complaint.": 'IndianOil-এর সিস্টেম এই অভিযোগ বন্ধ করে দিয়েছে।',
  'Tell me if the problem is still there.': 'সমস্যা এখনও থাকলে আমাকে জানান।',
  'Complaint closed by the system': 'সিস্টেম অভিযোগ বন্ধ করেছে',
  'Done, we are taking it up now.': 'ঠিক আছে, আমরা এখন এটা হাতে নিচ্ছি।',
  'We already know about this one.': 'এটা আমরা আগেই জানি।',
  'That did not go through just now. Please try again in a little while.':
    'এইমাত্র এটা হয়নি। দয়া করে একটু পরে আবার চেষ্টা করুন।',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'আমি কার্ড মেশিন কোম্পানিকে ই-মেইলে একটা রিমাইন্ডার পাঠিয়েছি। আপনি কপিতে আছেন।',
  "I do not have the card machine company's address right now.":
    'কার্ড মেশিন কোম্পানির ঠিকানা এখন আমার কাছে নেই।',
  'I cannot send this e-mail right now. You can send it yourself.':
    'এই ই-মেল এখন আমি পাঠাতে পারছি না। আপনি নিজে পাঠাতে পারেন।',
  'Noted that you reminded the card machine company. I will keep following it.':
    'আপনি কার্ড মেশিন কোম্পানিকে রিমাইন্ড করেছেন, এটা লিখে রাখলাম। আমি এটা অনুসরণ করতে থাকব।',
  'Card machine': 'কার্ড মেশিন',
  Automation: 'অটোমেশন',
  'Other facility': 'অন্য সুবিধা',
  'Card (swipe) machine, paper roll, card money': 'কার্ড (সোয়াইপ) মেশিন, পেপার রোল, কার্ডের টাকা',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'অটোমেশন, BOS কম্পিউটার, ট্যাঙ্ক প্রোব (ATG), UPS, রাউটার',
  'Dispenser meter, nozzle, motor, display, hose': 'ডিসপেনসারের মিটার, নজল, মোটর, ডিসপ্লে, হোস',
  'Tank, pipeline, high mast, hoarding, lights': 'ট্যাঙ্ক, পাইপলাইন, হাই মাস্ট, হোর্ডিং, লাইট',
  'Card machine vendor': 'কার্ড মেশিন ভেন্ডর',
  'Automation vendor': 'অটোমেশন ভেন্ডর',
  'Dispenser company engineer': 'ডিসপেনসার কোম্পানির ইঞ্জিনিয়ার',
  'Card machine fault': 'কার্ড মেশিনের সমস্যা',
  'Paper roll': 'পেপার রোল',
  'Money, changes or help': 'টাকা, বদল বা সাহায্য',
  'Fleet card (XTRAPOWER)': 'ফ্লিট কার্ড (XTRAPOWER)',
  'Card machine not working': 'কার্ড মেশিন কাজ করছে না',
  'Card machine charger problem': 'কার্ড মেশিনের চার্জারের সমস্যা',
  'Card machine screen problem': 'কার্ড মেশিনের স্ক্রিনে সমস্যা',
  'Card machine buttons not working': 'কার্ড মেশিনের বোতাম কাজ করছে না',
  'Card machine broken': 'কার্ড মেশিন ভেঙে গেছে',
  'Card machine not getting network': 'কার্ড মেশিনে নেটওয়ার্ক আসছে না',
  'Cards not being accepted': 'কার্ড নেওয়া হচ্ছে না',
  'Card machine slip not printing': 'কার্ড মেশিনের স্লিপ ছাপা হচ্ছে না',
  'Card machine software problem': 'কার্ড মেশিনের সফটওয়্যারের সমস্যা',
  'Card machine locked': 'কার্ড মেশিন লক হয়ে গেছে',
  'Paper roll stuck or print faint': 'পেপার রোল আটকে গেছে বা ছাপা হালকা আসছে',
  'Card machine charger or accessories lost': 'কার্ড মেশিনের চার্জার বা অ্যাক্সেসরি হারিয়ে গেছে',
  'Card machine broken or stolen': 'কার্ড মেশিন ভেঙে গেছে বা চুরি হয়েছে',
  'Paper rolls needed': 'পেপার রোল লাগবে',
  'Card settlement problem': 'কার্ড নিষ্পত্তির সমস্যা',
  'Card money received does not match': 'কার্ডে পাওয়া টাকা মিলছে না',
  'A card sale is missing from the settlement': 'নিষ্পত্তিতে একটি কার্ডের বিক্রি বাদ পড়েছে',
  'Card money not received by the next day': 'কার্ডের টাকা পরের দিনের মধ্যে পাওয়া যায়নি',
  'Change the bank account for card settlement': 'কার্ড নিষ্পত্তির ব্যাংক অ্যাকাউন্ট বদলান',
  'Change the registered mobile number': 'নিবন্ধিত মোবাইল নম্বর বদলান',
  'Change the registered email': 'নিবন্ধিত ইমেল বদলান',
  'Change of ownership': 'মালিকানা বদল',
  'Training on the card machine': 'কার্ড মেশিনের প্রশিক্ষণ',
  'Help with the card machine': 'কার্ড মেশিনে সাহায্য',
  'XTRAPOWER card activation problem': 'XTRAPOWER কার্ড চালু করার সমস্যা',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER ব্যাচ নিষ্পত্তির সমস্যা',
  'XTRAPOWER transaction problem': 'XTRAPOWER লেনদেনের সমস্যা',
  'Other XTRAPOWER problem': 'XTRAPOWER-এর অন্য সমস্যা',
  'Dispenser stuck in auto mode': 'ডিসপেনসার অটো মোডে আটকে আছে',
  'FCC (automation main unit) not working': 'FCC (অটোমেশনের মূল ইউনিট) কাজ করছে না',
  'UPS battery backup problem': 'UPS ব্যাটারি ব্যাকআপের সমস্যা',
  'Both UPS down': 'দুটো UPS-ই বন্ধ',
  'UPS keeps restarting': 'UPS বারবার রিস্টার্ট হচ্ছে',
  'Price not updating on any dispenser': 'কোনো ডিসপেনসারে দাম আপডেট হচ্ছে না',
  'Price on all dispensers differs from automation': 'সব ডিসপেনসারের দাম অটোমেশনের থেকে আলাদা',
  'Dispenser not giving fuel in auto mode': 'অটো মোডে ডিসপেনসার জ্বালানি দিচ্ছে না',
  'Totaliser reading differs from automation': 'টোটালাইজারের রিডিং অটোমেশনের সঙ্গে মিলছে না',
  'Price not updating on a dispenser': 'একটি ডিসপেনসারে দাম আপডেট হচ্ছে না',
  'Dispenser price differs from automation': 'ডিসপেনসারের দাম অটোমেশনের থেকে আলাদা',
  'Probe not working on any tank': 'কোনো ট্যাঙ্কেই প্রোব কাজ করছে না',
  'Wrong readings on all tanks': 'সব ট্যাঙ্কের রিডিং ভুল',
  'Wrong tank reading': 'ট্যাঙ্কের রিডিং ভুল',
  'Tank probe not working': 'ট্যাঙ্কের প্রোব কাজ করছে না',
  'ATG works but readings do not reach the BOS computer':
    'ATG কাজ করছে কিন্তু রিডিং BOS কম্পিউটারে পৌঁছচ্ছে না',
  'ATG console screen is blank': 'ATG কনসোলের স্ক্রিন ফাঁকা',
  'ATG console not working': 'ATG কনসোল কাজ করছে না',
  'Automation software not opening': 'অটোমেশন সফটওয়্যার খুলছে না',
  'BOS computer not working': 'BOS কম্পিউটার কাজ করছে না',
  'FCC communication failure alarm in BOS': 'BOS-এ FCC যোগাযোগ ব্যর্থ হওয়ার অ্যালার্ম',
  'FCC keeps rebooting': 'FCC বারবার রিবুট হচ্ছে',
  'Monitor not working': 'মনিটর কাজ করছে না',
  'Cannot mark testing in automation': 'অটোমেশনে টেস্টিং চিহ্নিত করা যাচ্ছে না',
  'Internet dongle not working': 'ইন্টারনেট ডঙ্গল কাজ করছে না',
  'Router not working': 'রাউটার কাজ করছে না',
  'Totaliser readings on all dispensers differ from automation':
    'সব ডিসপেনসারের টোটালাইজারের রিডিং অটোমেশনের সঙ্গে মিলছে না',
  'Dispenser RFID tag reader with display not connecting':
    'ডিসপ্লে সহ ডিসপেনসার RFID ট্যাগ রিডার কানেক্ট হচ্ছে না',
  'Tanker delivery recorded wrongly': 'ট্যাঙ্কারের ডেলিভারি ভুল নথিভুক্ত হয়েছে',
  'Invoice not available for the TT receipt entry':
    'TT রসিদ এন্ট্রির জন্য ইনভয়েস পাওয়া যাচ্ছে না',
  'Hand-held tag reader not working': 'হ্যান্ড-হেল্ড ট্যাগ রিডার কাজ করছে না',
  'Nozzle tag reader not working': 'নজলের ট্যাগ রিডার কাজ করছে না',
  'Wrong date or time in BOS/FCC': 'BOS/FCC-তে তারিখ বা সময় ভুল',
  'Wrong master data in automation': 'অটোমেশনে মাস্টার ডেটা ভুল',
  'Dispenser totaliser mismatch': 'ডিসপেনসারের টোটালাইজার মিলছে না',
  'New tank not connected to automation': 'নতুন ট্যাঙ্ক অটোমেশনের সঙ্গে যুক্ত নয়',
  'Payment or loyalty not working from automation data':
    'অটোমেশনের তথ্য থেকে পেমেন্ট বা লয়্যালটি কাজ করছে না',
  'Keyboard not working': 'কিবোর্ড কাজ করছে না',
  'Mouse not working': 'মাউস কাজ করছে না',
  "Data not reaching IndianOil's server": 'IndianOil-এর সার্ভারে ডেটা পৌঁছচ্ছে না',
  'Thermal printer print not visible': 'থার্মাল প্রিন্টারের ছাপা দেখা যাচ্ছে না',
  'Printer display not working': 'প্রিন্টারের ডিসপ্লে কাজ করছে না',
  'Printer keypad not working': 'প্রিন্টারের কিপ্যাড কাজ করছে না',
  'Printer paper jammed': 'প্রিন্টারে কাগজ আটকে গেছে',
  'Printer keeps restarting': 'প্রিন্টার বারবার রিস্টার্ট হচ্ছে',
  'Thermal printer not working': 'থার্মাল প্রিন্টার কাজ করছে না',
  'One UPS down': 'একটা UPS বন্ধ',
  'All dispensers stuck in auto mode': 'সব ডিসপেনসার অটো মোডে আটকে আছে',
  Meter: 'মিটার',
  'Pump and motor': 'পাম্প ও মোটর',
  'Reading and display': 'রিডিং ও ডিসপ্লে',
  'Nozzle, hose, printer': 'নজল, হোস, প্রিন্টার',
  Vigilance: 'ভিজিল্যান্স',
  'Excess delivery': 'বেশি ডেলিভারি',
  'Short delivery': 'কম ডেলিভারি',
  'Slow delivery': 'ধীর ডেলিভারি',
  'Meter variation': 'মিটারের পার্থক্য',
  'Leak from the meter dome seal': 'মিটার ডোমের সিল থেকে লিক',
  'Leak at the meter inlet': 'মিটারের ইনলেটে লিক',
  'Re-calibration needed': 'আবার ক্যালিব্রেশন দরকার',
  'Meter O-ring swollen': 'মিটারের ও-রিং ফুলে গেছে',
  'Other meter problem': 'মিটারের অন্য সমস্যা',
  'Pump not drawing fuel': 'পাম্প জ্বালানি টানছে না',
  'Inlet filter clogged': 'ইনলেট ফিল্টার বন্ধ হয়ে গেছে',
  'Pump rotor jammed': 'পাম্পের রোটর আটকে গেছে',
  'Pump bush worn out': 'পাম্পের বুশ ক্ষয়ে গেছে',
  'Carbon blades worn out': 'কার্বন ব্লেডগুলো ক্ষয়ে গেছে',
  'Strange noise from the pump': 'পাম্প থেকে অদ্ভুত আওয়াজ',
  'Leak from the filter cover': 'ফিল্টারের ঢাকনা থেকে লিক',
  'Micro switch problem': 'মাইক্রো সুইচের সমস্যা',
  'Toggle switch problem': 'টগল সুইচের সমস্যা',
  '2T dosing pump problem': '2T ডোজিং পাম্পের সমস্যা',
  'Fuel overflowing through the vent': 'ভেন্ট দিয়ে জ্বালানি উপচে পড়ছে',
  'Water entered the motor': 'মোটরে জল ঢুকে গেছে',
  'Motor burnt': 'মোটর পুড়ে গেছে',
  'Motor overheating': 'মোটর বেশি গরম হচ্ছে',
  'Relay failure': 'রিলে বিকল',
  'MCB problem or tripping': 'MCB-র সমস্যা বা ট্রিপ করছে',
  'Other pump unit problem': 'পাম্প ইউনিটের অন্য সমস্যা',
  'Decimal point jumping on the display': 'ডিসপ্লেতে দশমিক বিন্দু লাফাচ্ছে',
  'Register display not working': 'রেজিস্টার ডিসপ্লে কাজ করছে না',
  'Register card failure': 'রেজিস্টার কার্ডের ব্যর্থতা',
  'Totaliser not working': 'টোটালাইজার কাজ করছে না',
  'Short circuit': 'শর্ট সার্কিট',
  'Motherboard failure': 'মাদারবোর্ড নষ্ট',
  'Other register problem': 'রেজিস্টারের অন্য সমস্যা',
  'Nozzle trigger hard to press': 'নজলের ট্রিগার চাপতে শক্ত লাগছে',
  'Auto nozzle problem': 'অটো নজলের সমস্যা',
  'Nozzle or spout leaking': 'নজল বা স্পাউট থেকে লিক করছে',
  'Spout damaged': 'স্পাউট ভেঙে গেছে',
  'Auto cut-off not working': 'অটো কাট-অফ কাজ করছে না',
  'Breakaway coupling problem': 'ব্রেকঅ্যাওয়ে কাপলিংয়ের সমস্যা',
  'Hose pipe damaged': 'হোস পাইপ ভেঙে গেছে',
  'Other nozzle or hose problem': 'নজল বা হোসের অন্য সমস্যা',
  'Dispenser printer not working': 'ডিসপেনসারের প্রিন্টার কাজ করছে না',
  'Print button not working': 'প্রিন্ট বোতাম কাজ করছে না',
  'Dispenser printer paper jammed': 'ডিসপেনসারের প্রিন্টারে কাগজ আটকে গেছে',
  'Print not visible on paper': 'কাগজে প্রিন্ট দেখা যাচ্ছে না',
  'Printout incomplete or wrong': 'প্রিন্টআউট অসম্পূর্ণ বা ভুল',
  'Pump inspection by vigilance or QRC': 'ভিজিল্যান্স বা QRC-র পাম্প পরিদর্শন',
  'Civil or electrical work for automation': 'অটোমেশনের জন্য সিভিল বা ইলেকট্রিক্যাল কাজ',
  'Dispenser electrical or pipeline': 'ডিসপেনসারের ইলেকট্রিক্যাল বা পাইপলাইন',
  'High mast': 'হাই মাস্ট',
  Hoarding: 'হোর্ডিং',
  'Monolith or unipole': 'মনোলিথ বা ইউনিপোল',
  Pipeline: 'পাইপলাইন',
  'Storage tank': 'স্টোরেজ ট্যাঙ্ক',
  'CNG maintenance work': 'CNG রক্ষণাবেক্ষণের কাজ',
  'Dispenser electrical fault': 'ডিসপেনসারের ইলেকট্রিক্যাল ত্রুটি',
  'Dispenser pipeline fault': 'ডিসপেনসারের পাইপলাইনের ত্রুটি',
  'Other dispenser problem': 'ডিসপেনসারের অন্য সমস্যা',
  'Electrical audit compliance': 'ইলেকট্রিক্যাল অডিটের নিয়ম পালন',
  'High mast panel damaged': 'হাই মাস্টের প্যানেল ভেঙে গেছে',
  'Other high mast problem': 'হাই মাস্টের অন্য সমস্যা',
  'Hoarding structure damaged': 'হোর্ডিংয়ের কাঠামো ভেঙে গেছে',
  'Hoarding lights faulty': 'হোর্ডিংয়ের লাইটে ত্রুটি',
  'Other hoarding problem': 'হোর্ডিংয়ের অন্য সমস্যা',
  'Monolith lights not working': 'মনোলিথের লাইট কাজ করছে না',
  'Monolith vinyl faded': 'মনোলিথের ভিনাইল ফ্যাকাশে হয়ে গেছে',
  'Monolith panels damaged': 'মনোলিথের প্যানেল ভেঙে গেছে',
  'Monolith granite pedestal damaged': 'মনোলিথের গ্রানাইট বেদি ভেঙে গেছে',
  'Other monolith problem': 'মনোলিথের অন্য সমস্যা',
  'Product pipeline leaking': 'প্রোডাক্ট পাইপলাইন থেকে লিক করছে',
  'Pipeline not drawing fuel': 'পাইপলাইন জ্বালানি টানছে না',
  'Check valve faulty': 'চেক ভালভে ত্রুটি',
  'Other pipeline problem': 'পাইপলাইনের অন্য সমস্যা',
  'Water entering the tank': 'ট্যাঙ্কে জল ঢুকছে',
  'Camlock coupling missing': 'ক্যামলক কাপলিং নেই',
  'Camlock coupling leaking': 'ক্যামলক কাপলিং থেকে লিক করছে',
  'Earthing or bonding faulty': 'আর্থিং বা বন্ডিংয়ে ত্রুটি',
  'Vent pipe choked': 'ভেন্ট পাইপ বন্ধ হয়ে গেছে',
  'Manhole chambers damaged': 'ম্যানহোল চেম্বার ভেঙে গেছে',
  'Other tank problem': 'ট্যাঙ্কের অন্য সমস্যা',
  'Another fuel': 'অন্য জ্বালানি',
  'Complaint filed': 'অভিযোগ জমা হয়েছে',
  'Engineer assigned': 'ইঞ্জিনিয়ার ঠিক করা হয়েছে',
  'Engineer says fixed': 'ইঞ্জিনিয়ার বলছেন ঠিক হয়ে গেছে',
  'I am asking a few things': 'আমি কয়েকটা জিনিস জিজ্ঞেস করছি',
  'Waiting for your yes': 'আপনার হ্যাঁ-এর অপেক্ষায় আছি',
  'Filing the complaint': 'অভিযোগ জমা দিচ্ছি',
  'Filed, waiting for an engineer': 'জমা হয়েছে, ইঞ্জিনিয়ারের অপেক্ষায়',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil অনুমোদন দিয়েছে, ইঞ্জিনিয়ারের অপেক্ষায়',
  'Engineer says it is fixed': 'ইঞ্জিনিয়ার বলছেন ঠিক হয়ে গেছে',
  'Sending your answer': 'আপনার উত্তর পাঠাচ্ছি',
  'Re-opened, the engineer will come again': 'আবার খোলা হয়েছে, ইঞ্জিনিয়ার আবার আসবেন',
  'Sent back by the vendor, our team is looking': 'ভেন্ডর ফেরত পাঠিয়েছে, আমাদের টিম দেখছে',
  'Closed by the system': 'সিস্টেম বন্ধ করে দিয়েছে',
  'You left it': 'আপনি এটা ছেড়ে দিয়েছেন',
  'Your yes ran out, not filed': 'আপনার হ্যাঁ-এর সময় শেষ হয়ে গেছে, জমা হয়নি',
  'Could not be filed, our team is looking': 'জমা দেওয়া যায়নি, আমাদের টিম দেখছে',
  'Checking whether it was filed': 'জমা হয়েছে কিনা যাচাই করছি',
  'Already filed': 'আগেই জমা হয়ে গেছে',
  'Checking where it stands': 'এখন কী অবস্থায় আছে যাচাই করছি',
  'Dispensers and automation': 'ডিসপেনসার ও অটোমেশন',
  'Tanks, probes and ATG': 'ট্যাঙ্ক, প্রোব ও ATG',
  'Computer, UPS, internet, printer': 'কম্পিউটার, UPS, ইন্টারনেট, প্রিন্টার',
  'Wrong data or readings': 'ভুল ডেটা বা রিডিং',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'টেস্ট রান: ফর্ম ভরে যাচাই করা হয়েছে, সব ঠিক আছে, কিন্তু এখনও IndianOil-কে পাঠানো হয়নি',
  'What is the problem with?': 'সমস্যাটা কিসের?',
  'Which card machine?': 'কোন কার্ড মেশিন?',
  'Which dispenser?': 'কোন ডিসপেনসার?',
  'Which tank?': 'কোন ট্যাঙ্ক?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ট্যাঙ্কে পণ্যের ডিপ কত? ডিপ রড দিয়ে মেপে আমাকে জানান (মিমি-তে)।',
  'And the water dip? (in mm, 0 if there is no water)': 'আর পানির ডিপ? (মিমি-তে, পানি না থাকলে 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ওই ডিসপেনসারে মোট কতগুলো নজল আছে? (সংখ্যাটা লিখুন)',
  'How many nozzles are not working?': 'কতগুলো নজল কাজ করছে না?',
  'Has this stopped sales?': 'এতে কি বিক্রি বন্ধ হয়ে গেছে?',
  'Which fuel is not being sold? (pick one or more)':
    'কোন জ্বালানি বিক্রি করা হচ্ছে না? (একটা বা একাধিক বেছে নিন)',
  'How many dispensers are closed?': 'কতগুলো ডিসপেনসার বন্ধ আছে?',
  'Send it for me': 'আমাদের হয়ে পাঠিয়ে দিন',
  'Your e-mail is copied in': 'আপনার ই-মেইল কপিতে রাখা হয়েছে',
  "I'll send it myself": 'আমি নিজেই পাঠাব',
  'I write the mail, you just send it': 'মেইলটা আমি লিখি, আপনি শুধু পাঠান',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'আমাদের ই-মেইল হয়তো চলে গেছে: মেইল সার্ভার সাড়া দেয়নি। আপনি কপিতে আছেন, তাই আগে আপনার ইনবক্স দেখুন। সেখানে না থাকলে নিজে পাঠান; আমরা আপনার জন্য লিখে দেব।',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'এখন আমরা ই-মেইল পাঠাতে পারিনি। আপনি নিজে পাঠাতে পারেন; আমরা আপনার জন্য লিখে দেব।',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil চায় এ বিষয়ে আগে কার্ড মেশিন কোম্পানিকে একটা ই-মেইল পাঠানো হোক। কীভাবে পাঠানো হবে?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'পুরো ই-মেইল নিচে আছে। পাঠানো হয়ে গেলে আমাদের জানান: আপনি কি পাঠিয়েছেন?',
  'Yes, sent today': 'হ্যাঁ, আজ পাঠিয়েছি',
  'Yes, on another day': 'হ্যাঁ, অন্য দিন পাঠিয়েছি',
  'Which day did you send it?': 'কোন দিন পাঠিয়েছিলেন?',
  Yesterday: 'গতকাল',
  'How many nozzles are closed in all?': 'মোট কতগুলো নজল বন্ধ আছে?',
  'What should change?': 'কী বদলাতে হবে?',
  'Add something': 'কিছু যোগ করুন',
  'What should I add? Write it here.': 'কী যোগ করব? এখানে লিখুন।',
  'What is still wrong?': 'এখনও কী ঠিক হয়নি?',
  'Same problem again': 'আবার একই সমস্যা',
  'Better, but not fully fixed': 'আগের চেয়ে ভালো, কিন্তু পুরো ঠিক হয়নি',
  'No engineer came': 'কোনো ইঞ্জিনিয়ার আসেননি',
  'File a new one anyway': 'তবুও নতুন একটা করুন',
  'Leave it': 'থাক',
  'Yes, reopen it': 'হ্যাঁ, আবার খুলুন',
  'I will file the same complaint again, with the same details':
    'একই তথ্য দিয়ে আমি একই অভিযোগ আবার করব',
  'IndianOil will be told it is not fixed': 'IndianOil-কে জানানো হবে যে সমস্যা ঠিক হয়নি',
  'No, leave it': 'না, থাক',
  'Remind the card-machine company': 'কার্ড মেশিন কোম্পানিকে মনে করিয়ে দিন',
  'Tell us': 'আমাদের জানান',
  "I'll wait": 'আমি অপেক্ষা করব',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'আমাদের রিমাইন্ডার ই-মেইল হয়তো চলে গেছে: মেইল সার্ভার সাড়া দেয়নি। আপনি কপিতে আছেন, তাই আগে আপনার ইনবক্স দেখুন। সেখানে না থাকলে নিজে পাঠান; আমরা আপনার জন্য লিখে দেব।',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'এখন আমরা রিমাইন্ডার ই-মেইল পাঠাতে পারিনি। আপনি নিজে পাঠাতে পারেন; আমরা আপনার জন্য লিখে দেব।',
  'How should the reminder e-mail to the card machine company be sent?':
    'কার্ড মেশিন কোম্পানিকে রিমাইন্ডার ই-মেইল কীভাবে পাঠানো হবে?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'রিমাইন্ডার ই-মেইল নিচে আছে। পাঠানো হয়ে গেলে আমাদের জানান: আপনি কি পাঠিয়েছেন?',
  'Yes, I sent it': 'হ্যাঁ, আমি পাঠিয়েছি',
  'Checking your machines…': 'আপনার মেশিনগুলো যাচাই করা হচ্ছে…',
  'What is wrong?': 'সমস্যা কী?',
  'Something else': 'অন্য কিছু',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'ইঞ্জিনিয়ার বলছেন {n1} ({en}){n3} ঠিক হয়ে গেছে, আর আপনি এখনও নিশ্চিত করেননি। এখনও কি কাজ করছে না?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'অভিযোগ{num} ({en}) {days} দিন ধরে এগোয়নি। IndianOil এখনও এটা দেখাচ্ছে: {en2}।',
  'Attach a photo of a cancelled cheque': 'বাতিল চেকের একটা ছবি জুড়ুন',
  'Attach a screenshot or photo of the missing transaction':
    'যে লেনদেনটা পাওয়া যাচ্ছে না তার একটা স্ক্রিনশট বা ছবি জুড়ুন',
  ' {eta} hours promised.': ' {eta} ঘণ্টার কথা দেওয়া হয়েছে।',
  'Engineer {name} is on it.{en}': 'ইঞ্জিনিয়ার {name} কাজটা দেখছেন।{en}',
  'Already filed, number {number}': 'আগেই করা হয়েছে, নম্বর {number}',
  'Not fixed, so it was filed again': 'ঠিক হয়নি, তাই আবার করা হয়েছে',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'মক ড্রিল রিপোর্টের জন্য নিচে বেছে নিন কোন জরুরি অবস্থার অনুশীলন করেছিলেন, আর 2টা ছবি পাঠান। বাকিটা আমরা পূরণ করব।',
  'Please send the mock drill report': 'দয়া করে মক ড্রিল রিপোর্ট পাঠান',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'মক ড্রিল রিপোর্টের জন্য 2টা ছবি পাঠান, বাকিটা আমরা পূরণ করব',
  'Please send the mock drill photos again. {reason}':
    'দয়া করে মক ড্রিলের ছবি আবার পাঠান। {reason}',
  'Please send the mock drill photos again': 'দয়া করে মক ড্রিলের ছবি আবার পাঠান',
  'The mock drill photos need to be sent again, please open the chat':
    'মক ড্রিলের ছবি আবার পাঠাতে হবে, দয়া করে চ্যাট খুলুন',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'আপনার মক ড্রিল রিপোর্ট আমরা পেয়েছি। ছবিগুলো যাচাই করছি, তারপর IndianOil পোর্টালে জমা দেব।',
  'We have your mock drill report': 'আপনার মক ড্রিল রিপোর্ট আমরা পেয়েছি',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'আমরা মক ড্রিল রিপোর্ট IndianOil পোর্টালে জমা দিয়েছি। এখন Field Officer-এর অনুমোদনের অপেক্ষায় আছি।',
  'We filed the mock drill report': 'আমরা মক ড্রিল রিপোর্ট জমা দিয়েছি',
  'We filed your mock drill report on the IndianOil portal':
    'আমরা আপনার মক ড্রিল রিপোর্ট IndianOil পোর্টালে জমা দিয়েছি',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'সুখবর: Kavach Shuruaat-এর ফি তুলে দেওয়া হয়েছে, আপনি আমাদের পরিষেবা ব্যবহার করতে পারেন। এটা অল্প সময়ের জন্য একটা বিশেষ সেল, তাই এখানে যত খুশি প্রশ্ন করুন। কিছু দিতে হবে না।',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'পেমেন্ট পাওয়া গেছে, ধন্যবাদ। আপনার Kavach Shuruaat প্ল্যান {day} পর্যন্ত চালু আছে। এখনই আপনার প্রথম প্রশ্ন করুন।',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat-এ স্বাগতম।\n\nপেট্রোল পাম্প খোলা নিয়ে যেকোনো প্রশ্ন এখানে করুন: জমি, দূরত্বের নিয়ম, লাইসেন্স, ডিলার নির্বাচন, নির্মাণ আর চালু করা। উত্তর আসে তেল কোম্পানি আর সরকারের অফিশিয়াল নিয়মের বই থেকে। এগুলো সাধারণ পরামর্শ, অনুমোদন নয়: তেল কোম্পানি, PESO আর হাইওয়ে কর্তৃপক্ষ সিদ্ধান্ত নেয়।\n\nএকটা বিশেষ সেল চলছে: অল্প সময়ের জন্য Kavach Shuruaat বিনামূল্যে। কিছু দিতে হবে না, এখনই প্রশ্ন করা শুরু করতে পারেন।',
  ' If it has not reached you, you can ask for it again from the app.':
    ' এটা আপনার কাছে না পৌঁছে থাকলে অ্যাপ থেকে আবার চাইতে পারেন।',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat-এ স্বাগতম।\n\nপেট্রোল পাম্প খোলা নিয়ে যেকোনো প্রশ্ন এখানে করুন: জমি, দূরত্বের নিয়ম, লাইসেন্স, ডিলার নির্বাচন, নির্মাণ আর চালু করা। উত্তর আসে তেল কোম্পানি আর সরকারের অফিশিয়াল নিয়মের বই থেকে। এগুলো সাধারণ পরামর্শ, অনুমোদন নয়: তেল কোম্পানি, PESO আর হাইওয়ে কর্তৃপক্ষ সিদ্ধান্ত নেয়।\n\nপ্ল্যানটি মাসিক, আর প্রথম পেমেন্ট হওয়ামাত্র এটা শুরু হয়। পেমেন্টের তথ্য আপনার WhatsApp আর SMS-এ পাঠানো হয়েছে।{en}',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'নতুন {en} পাসওয়ার্ডটি নিচের বক্সে লিখুন — এটা চ্যাটে কখনও দেখানো হয় না।',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} আপনার {en2} লগইনও (IndianOil-এর Business Login) ভরে দিন — একটা কাজের জন্য এটা আমাদের লাগবে।',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'আপনার পেট্রোল পাম্পের একটা কাজের জন্য আমাদের আপনার {en} লগইন (IndianOil-এর Business Login) লাগবে। নিচের বক্সে ভরে দিন — এটা চ্যাটে কখনও দেখানো হয় না। পাসওয়ার্ড মনে নেই? "পাসওয়ার্ড ভুলে গেছেন?" চাপুন — রেজিস্টার্ড মোবাইলে একটা OTP আসবে।',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'আপনার পুরনো {en} পাসওয়ার্ড আর কাজ করছে না — হয়তো বদলে গেছে। নতুনটা নিচের বক্সে লিখুন।',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'আপনার পরিষেবা চালাতে আমাদের আপনার {en} লগইন লাগবে। নিচের বক্সে ভরে দিন — এটা চ্যাটে কখনও দেখানো হয় না।',
  'Please add your {slash} login': 'দয়া করে আপনার {slash} লগইন যোগ করুন',
  'We need your {slash} login': 'আমাদের আপনার {slash} লগইন লাগবে',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'আপনার {name} লগইন পেয়েছি, ধন্যবাদ। যে কাজ চেয়েছিলাম তার জন্য এটা ব্যবহার করব।',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'আপনার {name} লগইন পেয়েছি, ধন্যবাদ। আপনার পরিষেবার কাজ করতে এটা ব্যবহার করব।',
  'We got your {name} login': 'আমরা আপনার {name} লগইন পেয়েছি',
  'We entered your {name} login for you.': 'আমরা আপনার {name} লগইন আপনার হয়ে ভরে দিয়েছি।',
  'We entered your {name} login': 'আমরা আপনার {name} লগইন ভরে দিয়েছি',
  'We tried your {name} login and it works.':
    'আমরা আপনার {name} লগইন দিয়ে চেষ্টা করেছি, আর সেটা কাজ করছে।',
  'Your {name} login works': 'আপনার {name} লগইন কাজ করছে',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil আপনার রেজিস্টার্ড মোবাইল বা ই-মেলে একটা নতুন {name} পাসওয়ার্ড পাঠিয়েছে। সেটা এলে লগইন বক্সে ভরে দিন।',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'আমরা IndianOil-এর কাছে একটা নতুন {name} পাসওয়ার্ড চেয়েছি। সেটা আপনার রেজিস্টার্ড মোবাইল বা ই-মেলে পৌঁছলে লগইন বক্সে ভরে দিন।',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'আমরা এখন আপনার {name} পাসওয়ার্ড রিসেট করতে পারিনি। দয়া করে কিছুক্ষণ পরে লগইন বক্স থেকে আবার চেষ্টা করুন।',
  'A new {name} password was sent': 'একটা নতুন {name} পাসওয়ার্ড পাঠানো হয়েছে',
  'We asked IndianOil for a new {name} password':
    'আমরা IndianOil-এর কাছে একটা নতুন {name} পাসওয়ার্ড চেয়েছি',
  '{name} password was not reset': '{name} পাসওয়ার্ড রিসেট হয়নি',
  'Stopped: {byName} saved the new password in the box instead.':
    'থেমে গেছে: {byName} নতুন পাসওয়ার্ডটা তার বদলে বক্সে সেভ করেছেন।',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'একটা মনে করিয়ে দেওয়া — আপনার শেষ পরিদর্শন রিপোর্ট আমরা এখনও পাইনি। এটা ছাড়া আপনার স্টক ভ্যারিয়েশন শিট তৈরি করা যাবে না, আর আপনার পরিষেবা শুরু হবে এর পরেই।\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'আপনার স্টক ভ্যারিয়েশন শিট তৈরি করতে আমাদের আপনার শেষ পরিদর্শন রিপোর্ট লাগবে — পাম্পের শেষ পরিদর্শনের পর HPCL অফিসার আপনাকে যে কাগজটা দিয়েছিলেন।\n{en}\n{en2}\nরিপোর্টটা আসার পরেই আপনার পরিষেবা শুরু হবে।',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'এখন থেকে {n1} ঘণ্টা পরে ({START_IN_MINUTES} মিনিট পরে শুরু)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'আধার নম্বরে 12টি সংখ্যা থাকে। দয়া করে পুরো নম্বরটি আবার লিখুন।',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 সংখ্যার মোবাইল নম্বর লিখুন, যেমন 9876543210।',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'জন্মতারিখ 15/08/1990 এভাবে লিখুন, অথবা ওপর থেকে বেছে নিন।',
  'Type the full e-mail, e.g. name@gmail.com.': 'পুরো ই-মেল লিখুন, যেমন name@gmail.com।',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'কাজের সময় যিনি উপস্থিত থাকবেন, তাঁর বয়স 18 বা তার বেশি হতে হবে। দয়া করে সঠিক জন্মতারিখ লিখুন।',
  'Work permit': 'ওয়ার্ক পারমিট',
  'Check the permit details': 'পারমিটের তথ্য যাচাই করুন',
  'Permit {number} issued': 'পারমিট {number} ইস্যু হয়েছে',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'ইঞ্জিনিয়ারের কোম্পানির ভেন্ডর কোড পাঠান (10 সংখ্যার নম্বর — ইঞ্জিনিয়ারের কাছে আছে)।',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS-এ ওই কোড দিয়ে কোনো কোম্পানি নেই। ইঞ্জিনিয়ারকে আবার জিজ্ঞাসা করে পাঠান।',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'ইঞ্জিনিয়ার কী কাজ করবেন? নিজের কথায় লিখুন — যেমন "ডিসপেনসার 2 মেরামত"।',
  'Which of these is the work?': 'এর মধ্যে কোনটা কাজ?',
  'Which complaint is this work for?': 'এই কাজ কোন অভিযোগের জন্য?',
  'Which engineer has come?': 'কোন ইঞ্জিনিয়ার এসেছেন?',
  'Who from the pump will be present during the work?':
    'কাজের সময় পেট্রোল পাম্প থেকে কে উপস্থিত থাকবেন?',
  'Is there a work order number? Type it, or tap "None".':
    'কোনো ওয়ার্ক অর্ডার নম্বর আছে? লিখুন, অথবা "নেই" চাপুন।',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'ইঞ্জিনিয়ারের অথরাইজেশন চিঠি আমরা তৈরি করে জমা দিই — আপনাকে কিছুতে সই করতে হবে না। এটা কোন লেটারহেডে হবে? (একবারই বেছে নেবেন)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'আপনার লেটারহেডের একটি ফাঁকা পাতার সোজা, পরিষ্কার একটি ছবি পাঠান (পুরো পাতা)।',
  'Type the full name of the person who will be present.':
    'যিনি উপস্থিত থাকবেন তাঁর পুরো নাম লিখুন।',
  'Their mobile number?': 'তাঁর মোবাইল নম্বর কত?',
  'Their date of birth?': 'তাঁর জন্ম তারিখ কবে?',
  'Male or female?': 'পুরুষ না মহিলা?',
  'Their e-mail?': 'তাঁর ই-মেইল কী?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'তাঁর আধার নম্বর (12 সংখ্যা)। এটি শুধু SDMS-এ তাঁকে যোগ করার জন্য ব্যবহার হবে।',
  "Is the engineer's work finished?": 'ইঞ্জিনিয়ারের কাজ কি শেষ হয়েছে?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'একবার আপনার লেটারহেডের ছবি পাঠান, তারপর প্রতিটি চিঠি তার উপরেই তৈরি হবে।',
  "{name}'s SDMS validity ended on {till}.": '{name}-এর SDMS-এর মেয়াদ {till} তারিখে শেষ হয়েছে।',
  'Show more names': 'আরও নাম দেখান',
  "Something else — I'll type it": 'অন্য কিছু — আমি লিখব',
  'Not for a complaint': 'কোনো অভিযোগের জন্য নয়',
  '{name} — extend by 1 year': '{name} — 1 বছর বাড়ান',
  'Someone else will be there': 'অন্য কেউ উপস্থিত থাকবেন',
  Male: 'পুরুষ',
  Female: 'মহিলা',
  "MDG's letterhead (with the pump's name and code)":
    'MDG-র লেটারহেড (পেট্রোল পাম্পের নাম ও কোড সহ)',
  "I'll send a photo of a blank letterhead sheet": 'আমি ফাঁকা লেটারহেডের পাতার ছবি পাঠাব',
  'Yes, work is done': 'হ্যাঁ, কাজ শেষ',
  'Needs more time': 'আরও সময় লাগবে',
  Company: 'কোম্পানি',
  Engineer: 'ইঞ্জিনিয়ার',
  Work: 'কাজ',
  'From the pump': 'পেট্রোল পাম্প থেকে',
  'Work order': 'ওয়ার্ক অর্ডার',
  'A few things are needed for the permit.': 'পারমিটের জন্য কয়েকটা জিনিস লাগবে।',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS-এ কোম্পানি আর তার ইঞ্জিনিয়ারদের খোঁজা হচ্ছে — এক-দুই মিনিট লাগবে।',
  'Issuing the permit on SDMS…': 'SDMS-এ পারমিট ইস্যু করা হচ্ছে…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'পারমিট {n} ইস্যু হয়ে গেছে — {till} পর্যন্ত বৈধ। PDF নিচে আছে, ইঞ্জিনিয়ারকে দেখান।',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'এটি একটি পরীক্ষা ছিল: ফর্ম ভরা ও যাচাই করা হয়েছে, কিন্তু SDMS-এ জমা দেওয়া হয়নি।',
  'The permit could not be issued. We are looking into it and will tell you.':
    'পারমিট ইস্যু করা যায়নি। আমরা দেখছি, আপনাকে জানাব।',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'পারমিট পাঠানো হয়েছিল, কিন্তু SDMS-এর উত্তর হারিয়ে গেছে। টিম যাচাই করবে — দুবার পাঠানো হবে না।',
  'Closing the permit on SDMS…': 'SDMS-এ পারমিট বন্ধ করা হচ্ছে…',
  'Permit {n} is closed.': 'পারমিট {n} বন্ধ হয়ে গেছে।',
  'Okay, no permit was issued.': 'ঠিক আছে, কোনো পারমিট ইস্যু করা হয়নি।',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'আপনার হ্যাঁ বলার পর 30 মিনিটের মধ্যে পারমিট ইস্যু করা যায়নি। এখনও দরকার হলে আবার অনুরোধ করুন।',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'পারমিট {n}-এর সময় শেষ হয়ে গেছে। কাজ হয়ে গেলে আমাদের জানান, আমরা বন্ধ করে দেব।',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS-এ পারমিট বন্ধ করা যায়নি। আমরা দেখছি — আপনি আবার "Yes, work is done" চাপতে পারেন।',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS কোম্পানির তথ্য দেয়নি। আমরা দেখছি — জরুরি হলে আপনি নিজে SDMS-এ পারমিট ইস্যু করুন।',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'এই কোম্পানির কোনো ইঞ্জিনিয়ার এখন SDMS-এ বৈধ নেই। কোম্পানিকে SDMS-এ তাদের ইঞ্জিনিয়ার যোগ করতে হবে — আমাদেরও জানানো হয়েছে।',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'এখানে আপনার প্রতিটি পরিষেবার জন্য একটি ছোট ভিডিও আছে, আর এই চ্যাটে জিজ্ঞাসা করার জন্য কিছু বাক্য আছে। একটি দেখলে ✓ পাবেন।',
  'Your videos': 'আপনার ভিডিও',
  Copy: 'কপি করুন',
  Copied: 'কপি হয়েছে',
  'Press and hold to copy': 'কপি করতে চেপে ধরে রাখুন',
  New: 'নতুন',
  Notice: 'বিজ্ঞপ্তি',
  Important: 'জরুরি',
  'From MDG': 'MDG থেকে',
  'This one is important. Please read it all.': 'এটা গুরুত্বপূর্ণ। দয়া করে পুরোটা পড়ুন।',
  'opens in the browser': 'ব্রাউজারে খোলে',
  'Watch the video': 'ভিডিও দেখুন',
  'Play the video: {title}': 'ভিডিও চালান: {title}',
  'For outlets with {name}': '{name} আছে এমন পেট্রোল পাম্পের জন্য',
  'Sent {when}': 'পাঠানো হয়েছে {when}',
  'MDG has something important. Please read it.': 'MDG-র একটি জরুরি কথা আছে। দয়া করে পড়ুন।',
  'A letter from MDG': 'MDG-র একটি চিঠি',
  'Not in this claim': 'এই দাবিতে নেই',
  Dispensers: 'ডিসপেনসার',
  'No reference shown by the portal.': 'পোর্টাল কোনো রেফারেন্স দেখায়নি।',
  Year: 'বছর',
  'We filed your calibration subsidy claim for {fy}.':
    'আমরা {fy}-এর জন্য আপনার ক্যালিব্রেশন ভর্তুকির দাবি দাখিল করেছি।',
  'In this claim': 'এই দাবিতে আছে',
  'Filed {fmtDay}': 'দাখিল হয়েছে {fmtDay}',
  'Already there': 'আগে থেকেই আছে',
  'Safety declaration': 'নিরাপত্তা ঘোষণা',
  'Washroom declaration': 'ওয়াশরুম ঘোষণা',
  'Last 14 days': 'শেষ 14 দিন',
  Filed: 'জমা হয়েছে',
  'No filing': 'জমা নেই',
  'This report': 'এই রিপোর্ট',
  'Outside photo': 'বাইরের ছবি',
  'Inside photo': 'ভেতরের ছবি',
  'Same photos as last time': 'আগের বারের মতোই ছবি',
  'The photos for this one are not kept here.': 'এটির ছবি এখানে রাখা নেই।',
  "This was already on IndianOil's portal. MDG did not file it.":
    'এটি আগে থেকেই IndianOil-এর পোর্টালে ছিল। MDG জমা দেয়নি।',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d}-এর নিরাপত্তা ঘোষণা IndianOil-এর পোর্টালে জমা হয়ে গেছে।',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d}-এর ওয়াশরুম ঘোষণা IndianOil-এর পোর্টালে জমা হয়ে গেছে।',
  'It was for {forDay}. It went in on {filed}.':
    'এটি {forDay}-এর জন্য ছিল। {filed} তারিখে জমা পড়েছে।',
  'Filed every day.': 'প্রতিদিন জমা হয়েছে।',
  'Filed every {days} days.': 'প্রতি {days} দিনে জমা হয়েছে।',
  'Filed {filed}. Next {next}.': '{filed} জমা হয়েছে। পরেরটি {next}।',
  'Filed {filed}.': '{filed} জমা হয়েছে।',
  'Already on the portal, {fmtDay}': 'পোর্টালে আগে থেকেই আছে, {fmtDay}',
  '{n} was already on the portal, {d}': '{n} পোর্টালে আগে থেকেই ছিল, {d}',
  '{n} filed, {d}': '{n} জমা হয়েছে, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'IndianOil-এর পোর্টালে MDG-এর টিম জমা দিয়েছে।',
  Date: 'তারিখ',
  'Saved, not confirmed': 'সংরক্ষিত হয়েছে, নিশ্চিত হয়নি',
  'Not done': 'করা হয়নি',
  'Audit {no}': 'অডিট {no}',
  'No audit is open right now.': 'এখন কোনো অডিট খোলা নেই।',
  'Audit checklist': 'অডিট চেকলিস্ট',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'আমরা IndianOil-এর পোর্টালে {fmtPoints} "হয়ে গেছে" বলে চিহ্নিত করেছি এবং জমা দিয়েছি।',
  'Nothing was open to do.': 'করার মতো কিছু খোলা ছিল না।',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'আমরা মাঝপথে থেমে গেছি। পয়েন্ট সংরক্ষিত আছে, কিন্তু জমা দেওয়া নিশ্চিত হয়নি। আমরা দেখছি।',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil-এর পোর্টাল লগইন নেয়নি, তাই কিছু জমা হয়নি। আমরা দেখছি।',
  'The audit did not go through. We are looking into it.': 'অডিট সম্পন্ন হয়নি। আমরা দেখছি।',
  'Still open on the portal: {fmtPoints}': 'পোর্টালে এখনও খোলা আছে: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ইলেকট্রিক্যাল অডিট জমা হয়েছে: {fmtPoints}',
  'Electrical audit: nothing was open': 'ইলেকট্রিক্যাল অডিট: কিছু খোলা ছিল না',
  'Electrical audit stopped part-way{n1}': 'ইলেকট্রিক্যাল অডিট মাঝপথে থেমে গেছে{n1}',
  'Electrical audit did not go through': 'ইলেকট্রিক্যাল অডিট সম্পন্ন হয়নি',
  'The audit stopped part-way': 'অডিট মাঝপথে থেমে গেছে',
  'The audit did not go through': 'অডিট সম্পন্ন হয়নি',
  'We are looking into it. You do not need to do anything yet.':
    'আমরা দেখছি। আপনাকে এখনই কিছু করতে হবে না।',
  'Order placed': 'অর্ডার দেওয়া হয়েছে',
  'Tanker assigned': 'ট্যাঙ্কার ঠিক করা হয়েছে',
  Loaded: 'লোড হয়েছে',
  Delivered: 'ডেলিভারি হয়েছে',
  Closed: 'বন্ধ হয়েছে',
  'Order journey': 'অর্ডারের যাত্রা',
  'Step {i} of 4': '4-এর মধ্যে ধাপ {i}',
  current: 'চলছে',
  done: 'হয়ে গেছে',
  'not yet': 'এখনও না',
  'This order did not go further': 'এই অর্ডার আর এগোয়নি',
  'Placing the order': 'অর্ডার দেওয়া হচ্ছে',
  'Tanker on the way': 'ট্যাঙ্কার পথে আছে',
  'Order closed': 'অর্ডার বন্ধ হয়েছে',
  'Order not taken': 'অর্ডার নেওয়া হয়নি',
  'Order cancelled': 'অর্ডার বাতিল হয়েছে',
  'Order not placed': 'অর্ডার দেওয়া হয়নি',
  '{n} orders': '{n}টি অর্ডার',
  '1 order': '1টি অর্ডার',
  'Tanker not assigned yet': 'ট্যাঙ্কার এখনও ঠিক হয়নি',
  'Earlier tanker': 'আগের ট্যাঙ্কার',
  'Delivery day': 'ডেলিভারির দিন',
  Shipment: 'শিপমেন্ট',
  'Order number': 'অর্ডার নম্বর',
  'MDG placed this for you': 'MDG আপনার হয়ে এটি অর্ডার করেছে',
  'Placed by you': 'আপনার দেওয়া',
  'Order source': 'অর্ডারের উৎস',
  'Seen on the portal just now.': 'এইমাত্র পোর্টালে দেখা গেছে।',
  'Total {kl}': 'মোট {kl}',
  'KL not shown': 'KL দেখানো হয়নি',
  'As of {when}': '{when} অনুযায়ী',
  Status: 'অবস্থা',
  'Not taken': 'নেওয়া হয়নি',
  'Not sure': 'নিশ্চিত নয়',
  'Not placed': 'অর্ডার দেওয়া হয়নি',
  Cancelled: 'বাতিল হয়েছে',
  Cancelling: 'বাতিল হচ্ছে',
  'Not run': 'চালানো হয়নি',
  'No tanker yet': 'এখনও ট্যাঙ্কার নেই',
  Lapsed: 'মেয়াদ পেরিয়ে গেছে',
  'Tanker changed': 'ট্যাঙ্কার বদলেছে',
  'Tanker details': 'ট্যাঙ্কারের তথ্য',
  'Maybe a repeat': 'হয়তো আবার দেওয়া হয়েছে',
  'Taking longer': 'বেশি সময় লাগছে',
  'Open orders': 'খোলা অর্ডার',
  'Not following': 'অনুসরণ করা হচ্ছে না',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'আপনার জ্বালানি অর্ডার IndianOil-এর পোর্টালে দেওয়া হয়েছে। ট্যাঙ্কার ঠিক হওয়া মাত্র আমরা এখানে জানাব।',
  'IndianOil did not take your fuel order.': 'IndianOil আপনার জ্বালানি অর্ডার নেয়নি।',
  'We could not confirm that the order went through. Please check the portal.':
    'অর্ডারটি হয়েছে কি না আমরা নিশ্চিত হতে পারিনি। দয়া করে পোর্টাল যাচাই করুন।',
  'Your fuel order was not placed.': 'আপনার জ্বালানি অর্ডার দেওয়া হয়নি।',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'আপনার ট্যাঙ্কার ঠিক হয়েছে: {tt}। ডেলিভারি {day}।',
  'Your tanker is assigned: {tt}.': 'আপনার ট্যাঙ্কার ঠিক হয়েছে: {tt}।',
  'Your tanker {tt} was assigned earlier.': 'আপনার ট্যাঙ্কার {tt} আগেই ঠিক হয়েছিল।',
  'Your tanker is assigned.': 'আপনার ট্যাঙ্কার ঠিক হয়েছে।',
  'Your fuel order is cancelled.': 'আপনার জ্বালানি অর্ডার বাতিল হয়েছে।',
  'Your fuel order is being cancelled.': 'আপনার জ্বালানি অর্ডার বাতিল হচ্ছে।',
  'The portal did not let us cancel. The order is still on.':
    'পোর্টাল আমাদের বাতিল করতে দেয়নি। অর্ডারটি এখনও চালু আছে।',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'অর্ডারটি বাতিল হয়েছে কি না আমরা নিশ্চিত হতে পারিনি। দয়া করে পোর্টাল যাচাই করুন।',
  'The order was not cancelled.': 'অর্ডারটি বাতিল হয়নি।',
  'The order had already run out of time.': 'অর্ডারের সময় আগেই পেরিয়ে গিয়েছিল।',
  'IndianOil has not run this order.': 'IndianOil এই অর্ডার চালায়নি।',
  'No tanker has been assigned to this order by the afternoon.':
    'বিকেল পর্যন্ত এই অর্ডারে কোনো ট্যাঙ্কার ঠিক করা হয়নি।',
  'The order ran out of time without IndianOil running it.':
    'IndianOil অর্ডারটি না চালানোয় অর্ডারের সময় শেষ হয়ে গেছে।',
  'This order is closed on the portal.': 'এই অর্ডার পোর্টালে বন্ধ হয়ে গেছে।',
  'Your tanker has changed. The new tanker is {tt}.':
    'আপনার ট্যাঙ্কার বদলেছে। নতুন ট্যাঙ্কার {tt}।',
  'Your tanker has changed.': 'আপনার ট্যাঙ্কার বদলেছে।',
  'Tanker details added: {tt}.': 'ট্যাঙ্কারের তথ্য যোগ হয়েছে: {tt}।',
  'Tanker details added.': 'ট্যাঙ্কারের তথ্য যোগ হয়েছে।',
  'This looks like the same order as {other}.': 'এটি {other}-এর মতো একই অর্ডার বলে মনে হচ্ছে।',
  'This looks like the same order as another one.':
    'এটি আরেকটি অর্ডারের মতো একই অর্ডার বলে মনে হচ্ছে।',
  'Placing your order is taking longer than usual.':
    'আপনার অর্ডার দিতে স্বাভাবিকের চেয়ে বেশি সময় লাগছে।',
  'We are not able to follow this order.': 'আমরা এই অর্ডারটি অনুসরণ করতে পারছি না।',
  'Your open fuel orders as of {when}.': '{when} অনুযায়ী আপনার খোলা জ্বালানি অর্ডার।',
  'You have no open fuel orders right now.': 'এখন আপনার কোনো খোলা জ্বালানি অর্ডার নেই।',
  'Next check {when}': 'পরের যাচাই {when}',
  'Short by {n}': '{n} ঘাটতি',
  'Your credit limit was not enough for this order.':
    'এই অর্ডারের জন্য আপনার ক্রেডিট সীমা যথেষ্ট ছিল না।',
  'Your credit position ({when})': 'আপনার ক্রেডিটের হিসাব ({when})',
  'To deposit {n}': '{n} জমা করতে হবে',
  'To deposit {n} by {day}': '{day}-এর মধ্যে {n} জমা করতে হবে',
  'Overdue {n}': 'মেয়াদ পার {n}',
  'IndianOil holds your advance {n}': 'IndianOil আপনার অগ্রিম {n} ধরে রেখেছে',
  'Your usual tanker size is {kl}.': 'আপনার সাধারণ ট্যাঙ্কারের আকার {kl}।',
  'We could not sign in to IndianOil, so the order was not placed.':
    'IndianOil-এ সাইন ইন করা যায়নি, তাই অর্ডার দেওয়া হয়নি।',
  'The order ran out of time.': 'অর্ডারের সময় পেরিয়ে গেছে।',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil-এর সাইট একটি যাচাই চেয়েছে। আমরা আবার চেষ্টা করব।',
  'We are waiting a little before trying again.': 'আবার চেষ্টা করার আগে আমরা একটু অপেক্ষা করছি।',
  "IndianOil's site is busy. We will try again.":
    'IndianOil-এর সাইটে ভিড় আছে। আমরা আবার চেষ্টা করব।',
  "We cannot reach IndianOil's site right now. We will try again.":
    'এখন IndianOil-এর সাইটে পৌঁছানো যাচ্ছে না। আমরা আবার চেষ্টা করব।',
  'We will keep trying until {when}.': '{when} পর্যন্ত আমরা চেষ্টা করতে থাকব।',
  'The fuel order service is paused, so we are not following this order.':
    'জ্বালানি অর্ডার সেবা বন্ধ আছে, তাই আমরা এই অর্ডারটি অনুসরণ করছি না।',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil লগইন কাজ করছে না, তাই এই অর্ডার অনুসরণ করা যাচ্ছে না।',
  'Fuel order not placed: short of funds': 'জ্বালানি অর্ডার দেওয়া হয়নি: টাকা কম পড়েছে',
  'IndianOil did not take your fuel order': 'IndianOil আপনার জ্বালানি অর্ডার নেয়নি',
  'See the reason in the report.': 'কারণ রিপোর্টে দেখুন।',
  'Fuel order was not placed': 'জ্বালানি অর্ডার দেওয়া হয়নি',
  'Not sure the order went through': 'অর্ডারটি হয়েছে কি না নিশ্চিত নয়',
  'Please check the portal.': 'দয়া করে পোর্টাল যাচাই করুন।',
  'New tanker {tt}.': 'নতুন ট্যাঙ্কার {tt}।',
  'We are watching the portal.': 'আমরা পোর্টালের দিকে নজর রাখছি।',
  'IndianOil has not run the order': 'IndianOil অর্ডারটি চালায়নি',
  'The order ran out of time': 'অর্ডারের সময় শেষ হয়ে গেছে',
  'This order may be a repeat': 'এই অর্ডারটি হয়তো আবার দেওয়া হয়েছে',
  'We cannot follow this order': 'আমরা এই অর্ডার অনুসরণ করতে পারছি না',
  'Order {no}': 'অর্ডার {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'আপনার অ্যাকাউন্টে {n}টা এন্ট্রি আছে যা জ্বালানিও নয়, আপনার জমাও নয়।',
  '1 entry on your account that is not fuel and not your deposit.':
    'আপনার অ্যাকাউন্টে 1টা এন্ট্রি আছে যা জ্বালানিও নয়, আপনার জমাও নয়।',
  Period: 'সময়কাল',
  '{a} to {b}': '{a} থেকে {b}',
  'on {a}': '{a} তারিখে',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    'মোট {total}টির মধ্যে সবচেয়ে নতুন {shown}টি দেখানো হচ্ছে। মোট হিসাব {total}টির সবকটির।',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    'মোট {total}টির মধ্যে সবচেয়ে নতুন {shown}টি দেখানো হচ্ছে। নিচের মোট হিসাব এই {shown}টির।',
  'What it was': 'এটি কী ছিল',
  Amount: 'পরিমাণ',
  Charged: 'চার্জ করা হয়েছে',
  'Paid to you': 'আপনাকে দেওয়া হয়েছে',
  'We are looking into it': 'আমরা দেখছি',
  'Charged (of these {n})': 'চার্জ করা হয়েছে (এর মধ্যে {n})',
  'Paid to you (of these {n})': 'আপনাকে দেওয়া হয়েছে (এর মধ্যে {n})',
  'Charged (all {n})': 'চার্জ করা হয়েছে (মোট {n})',
  'Paid to you (all {n})': 'আপনাকে দেওয়া হয়েছে (মোট {n})',
  'This is not your DOD deposit amount.': 'এটা আপনার DOD জমার পরিমাণ নয়।',
  '{n} other entries on your account': 'আপনার অ্যাকাউন্টে আরও {n}টি এন্ট্রি',
  '1 other entry on your account': 'আপনার অ্যাকাউন্টে আরও 1টি এন্ট্রি',
  '{c} charged, {r} paid to you': '{c} চার্জ করা হয়েছে, {r} আপনাকে দেওয়া হয়েছে',
  '{n} other entries: {money}': 'অন্য {n}টা এন্ট্রি: {money}',
  '1 other entry: {money}': 'আরও 1টি এন্ট্রি: {money}',
  'Outlet {code}': 'পেট্রোল পাম্প {code}',
  Fire: 'আগুন',
  'Fuel spill': 'জ্বালানি ছড়িয়ে পড়া',
  Leak: 'লিক',
  Electrical: 'বৈদ্যুতিক',
  Vehicle: 'গাড়ি',
  Injury: 'আঘাত',
  'Security threat': 'নিরাপত্তার হুমকি',
  'Natural disaster': 'প্রাকৃতিক দুর্যোগ',
  Explosion: 'বিস্ফোরণ',
  Siren: 'সাইরেন',
  'Chief controller': 'প্রধান কন্ট্রোলার',
  'Site controller': 'সাইট কন্ট্রোলার',
  'Fire team': 'ফায়ার টিম',
  'Medical team': 'মেডিকেল টিম',
  Security: 'নিরাপত্তা',
  'Mutual aid': 'পারস্পরিক সহায়তা',
  'Emergency team': 'জরুরি টিম',
  Others: 'অন্যান্য',
  'How fast each step started': 'প্রতিটি ধাপ কত তাড়াতাড়ি শুরু হয়েছে',
  Expected: 'প্রত্যাশিত',
  Actual: 'আসল',
  'Photo 1': 'ছবি 1',
  'Photo 2': 'ছবি 2',
  'Where it stands': 'এখন কোন অবস্থায়',
  Now: 'এখন',
  Next: 'পরে',
  'Step {n1}': 'ধাপ {n1}',
  'We are checking your photos. Then we file it.': 'আমরা আপনার ছবি যাচাই করছি। তারপর জমা দেব।',
  "We filed your mock drill report on IndianOil's portal.":
    'আমরা আপনার মক ড্রিল রিপোর্ট IndianOil-এর পোর্টালে জমা দিয়েছি।',
  "IndianOil's officer approves": 'IndianOil-এর অফিসার অনুমোদন করেন',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil-এর অফিসারের অপেক্ষায় ({day} অনুযায়ী)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil ফেরত পাঠিয়েছে। দয়া করে চ্যাটে ছবিগুলো আবার পাঠান।',
  "Filed {day}. The approval is IndianOil's.":
    '{day} জমা দেওয়া হয়েছে। অনুমোদন IndianOil-এর হাতে।',
  'Your report arrived': 'আপনার রিপোর্ট পৌঁছেছে',
  'We checked the photos': 'আমরা ছবিগুলো যাচাই করেছি',
  'Filed on the portal': 'পোর্টালে জমা হয়েছে',
  'People present {present}.{n2}': 'উপস্থিত মানুষ {present}।{n2}',
  'Level {level} drill': 'লেভেল {level} ড্রিল',
  'Mock drill received, checking the photos': 'মক ড্রিল পাওয়া গেছে, ছবি যাচাই চলছে',
  'Mock drill filed, {d}{len}': 'মক ড্রিল জমা হয়েছে, {d}{len}',
  'Send photos again': 'ছবি আবার পাঠান',
  'Road permit': 'রোড পারমিট',
  'Explosive licence': 'বিস্ফোরক লাইসেন্স',
  Insurance: 'বিমা',
  'Fitness certificate': 'ফিটনেস সার্টিফিকেট',
  'Pollution (PUC)': 'দূষণ (PUC)',
  'Date of manufacture': 'তৈরির তারিখ',
  'days left': 'দিন বাকি',
  'day left': 'দিন বাকি',
  'days ago': 'দিন আগে',
  'day ago': 'দিন আগে',
  'Ran out': 'মেয়াদ শেষ',
  'Last day': 'শেষ দিন',
  Papers: 'কাগজপত্র',
  'ran out {fmtDays} ago': '{fmtDays} আগে মেয়াদ শেষ হয়েছে',
  'ends today': 'আজ শেষ হচ্ছে',
  'No paper is running out.': 'কোনো কাগজের মেয়াদ শেষ হচ্ছে না।',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'কর্তৃপক্ষের কাছে নবায়ন করুন। আমাদের দৈনিক যাচাইয়ে আমরা নতুন তারিখ দেখে নেব। কিছু আপলোড করতে হবে না।',
  'Please send us the new paper. We will file it.':
    'দয়া করে আমাদের নতুন কাগজ পাঠান। আমরা জমা দেব।',
  'Renew it with the authority, then send us the new paper.':
    'কর্তৃপক্ষের কাছে নবায়ন করুন, তারপর আমাদের নতুন কাগজ পাঠান।',
  'Every paper on this list has run out.': 'এই তালিকার প্রতিটি কাগজের মেয়াদ শেষ হয়ে গেছে।',
  'and {more} more {n2}': 'আরও {more}টি {n2}',
  'Days counted from {fmtDay}': '{fmtDay} থেকে দিন গোনা',
  '+{more} more': '+আরও {more}টি',
  'Renew it with the authority. Nothing to upload.':
    'কর্তৃপক্ষের কাছে নবায়ন করুন। কিছু আপলোড করতে হবে না।',
  'Papers running out (as of {fmtDay})': 'মেয়াদ শেষ হচ্ছে এমন কাগজপত্র ({fmtDay} অনুযায়ী)',
  'total short {total}, claim short {claim}': 'মোট ঘাটতি {total}, ক্লেমের ঘাটতি {claim}',
  Pending: 'বাকি',
  'Carried forward': 'পরে টানা হয়েছে',
  confirmed: 'নিশ্চিত হয়েছে',
  'Daily target': 'দৈনিক লক্ষ্য',
  'Confirmation screenshots': 'নিশ্চিতকরণের স্ক্রিনশট',
  Confirmation: 'নিশ্চিতকরণ',
  Day: 'দিন',
  'Density register page': 'ঘনত্ব রেজিস্টারের পাতা',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'সেই দিনের ঘনত্ব রেজিস্টারের পাতার একটি সমতল ছবি, তারিখ ও প্রতিটি লাইন পরিষ্কার পড়া যায় এমন।',
  'Send this register page?': 'এই রেজিস্টারের পাতা পাঠাবেন?',
  'Fire NOC': 'ফায়ার NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ফায়ার NOC-র প্রতিটি পাতা, কত তারিখ পর্যন্ত বৈধ তা পরিষ্কার পড়া যায় এমন।',
  'Send your fire NOC?': 'আপনার ফায়ার NOC পাঠাবেন?',
  'A document MDG asked for': 'MDG যে কাগজ চেয়েছে',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG যে কাগজের নাম বলেছে, পুরোটা সমতলভাবে ভালো আলোয় ছবি তুলুন।',
  'Send this document?': 'এই কাগজটি পাঠাবেন?',
  'Explosive (PESO) licence': 'বিস্ফোরক (PESO) লাইসেন্স',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO লাইসেন্সের প্রতিটি পাতা, যেদিন পর্যন্ত চলবে সেই তারিখ স্পষ্ট পড়া যায় এমনভাবে।',
  'Send your explosive licence?': 'আপনার বিস্ফোরক লাইসেন্স পাঠাবেন?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'পুরো ট্রেড লাইসেন্স, যেদিন পর্যন্ত চলবে সেই তারিখ স্পষ্ট পড়া যায় এমনভাবে।',
  'Send your trade licence?': 'আপনার ট্রেড লাইসেন্স পাঠাবেন?',
  'Weights & Measures licence': 'ওজন ও পরিমাপ (W&M) লাইসেন্স',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'পুরো W&M লাইসেন্স, যেদিন পর্যন্ত বৈধ সেই তারিখ স্পষ্ট পড়া যায় এমনভাবে।',
  'Send your Weights & Measures licence?': 'আপনার ওজন ও পরিমাপ (W&M) লাইসেন্স পাঠাবেন?',
  'Signed calibration claim letter': 'সই করা ক্যালিব্রেশন দাবির চিঠি',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG যে চিঠি পাঠিয়েছে, মালিকের প্রিন্ট করা, সই করা ও সিলমোহর দেওয়া — পুরো পাতা, স্পষ্ট পড়া যায় এমনভাবে।',
  'Send the signed letter?': 'সই করা চিঠিটি পাঠাবেন?',
  'Happy Independence Day': 'স্বাধীনতা দিবসের শুভেচ্ছা',
  'Happy Republic Day': 'প্রজাতন্ত্র দিবসের শুভেচ্ছা',
  'Happy Diwali': 'দীপাবলির শুভেচ্ছা',
  'Happy Holi': 'হোলির শুভেচ্ছা',
  'Happy New Year': 'শুভ নতুন বছর',
  "Update today's DSR (before 10 am)": 'আজকের DSR আপডেট করুন (সকাল 10টার আগে)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'সকাল 10টার আগে গতকালের হিসাব DSR বইয়ে তুলুন। পুরো পাতার ছবি পাঠান।',
  'Update density book (before 10 am)': 'ঘনত্বের বই আপডেট করুন (সকাল 10টার আগে)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'আপনি প্রতি সকালে যে ঘনত্ব রেজিস্টারের পাতা পাঠান, আমরা সেখান থেকেই এটা পড়ি। আর কিছু পাঠাতে হবে না।',
  'Update stock board (by 10 am)': 'স্টক বোর্ড আপডেট করুন (সকাল 10টার মধ্যে)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'বোর্ডে সকালের স্টক লিখুন। ছবিতে পুরো বোর্ড আর আজকের তারিখ দেখা যেতে হবে।',
  'Fill toilet inspection sheet': 'শৌচালয় পরিদর্শনের শিট ভরুন',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'শিট প্রিন্ট করুন, প্রতিটি সময়ের ঘর ভরুন, সই করুন। সব সারি আর সই দেখা যায় এমন একটি ছবি পাঠান।',
  'Fill bathroom display sheet outside': 'বাইরে বাথরুমের প্রদর্শন শিট ভরুন',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'শিট প্রিন্ট করে বাথরুমের দরজায় লাগান এবং ভরুন। দরজা দেখা যায় এমন একটি ছবি পাঠান।',
  'Display PESO licence number': 'PESO লাইসেন্স নম্বর প্রদর্শন করুন',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO লাইসেন্স নম্বর এমন জায়গায় লাগাতে হবে যেখানে গ্রাহকরা দেখতে পান। ছবিতে নম্বরটি স্পষ্ট দেখা যেতে হবে।',
  'Display emergency number outside': 'বাইরে জরুরি নম্বর প্রদর্শন করুন',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'জরুরি নম্বরের পোস্টার প্রিন্ট করে বাইরে লাগান। দেওয়ালে লাগানো অবস্থার একটি ছবি পাঠান।',
  'Keep first-aid box stocked': 'প্রাথমিক চিকিৎসার বাক্স ভরা রাখুন',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'বাক্স খুলে ভেতরের সবকিছুর ছবি তুলুন। ওষুধের মেয়াদ থাকতে হবে।',
  'Keep complaint book ready': 'অভিযোগের বই তৈরি রাখুন',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'অভিযোগের বই কাউন্টারে থাকতে হবে। ছবিতে বইটি প্রথম পাতায় খোলা আর পেট্রোল পাম্পের নাম দেখা যেতে হবে।',
  'Keep stock variation within limit': 'স্টকের তারতম্য সীমার মধ্যে রাখুন',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'আমরা এটি দিনের DSR থেকে পড়ি। প্রতিটি পণ্যের তারতম্য অনুমোদিত সীমার মধ্যে থাকতে হবে।',
  'Keep DTO trade licence valid': 'DTO ট্রেড লাইসেন্সের মেয়াদ চালু রাখুন',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'আপনার পাম্পের কাগজপত্র থেকে আমরা মেয়াদ শেষের তারিখ পড়ি। এটি নবীকরণ করে রাখুন এবং তারিখ ভরে দিন।',
  'Keep weights & measures certificate valid': 'ওজন ও পরিমাপের সার্টিফিকেটের মেয়াদ চালু রাখুন',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'আপনার পাম্পের কাগজপত্র থেকে আমরা কত তারিখ পর্যন্ত বৈধ তা পড়ি। এটি নবীকরণ করে রাখুন এবং তারিখ ভরে দিন।',
  'Upload TDS certificate to IOCL portal': 'IOCL পোর্টালে TDS সার্টিফিকেট আপলোড করুন',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'IOCL পোর্টালে TDS সার্টিফিকেট আপলোড করুন। আপলোড হয়েছে এটা দেখায় এমন পোর্টালের পাতা পাঠান।',
  'File subsidy & claim in SDMS': 'SDMS-এ ভর্তুকি ও দাবি জমা দিন',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'SDMS-এ ভর্তুকি বা দাবি জমা দিলে, জমা হয়েছে এটা দেখায় এমন পাতা পাঠান।',
  'Service the air compressor': 'এয়ার কম্প্রেসরের সার্ভিস করান',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'সার্ভিস স্লিপের ছবি, অথবা সার্ভিসের স্টিকার সহ কম্প্রেসরের ছবি পাঠান। তারিখ পড়া যেতে হবে।',
  'Clean the underground tank chamber': 'মাটির নিচের ট্যাঙ্কের চেম্বার পরিষ্কার করুন',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ট্যাঙ্ক চেম্বারের ঢাকনা খুলে ভেতরের ছবি তুলুন। ভেতরটা পরিষ্কার ও শুকনো থাকতে হবে।',
  'Clean the water cooler area': 'ওয়াটার কুলারের জায়গা পরিষ্কার করুন',
  'Photograph the water cooler and the floor around it after cleaning.':
    'পরিষ্কার করার পর ওয়াটার কুলার আর তার চারপাশের মেঝের ছবি তুলুন।',
  'Clean the solar panels': 'সোলার প্যানেল পরিষ্কার করুন',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'পরিষ্কার করার পর সোলার প্যানেলের ছবি তুলুন। তাতে ধুলো বা পাখির মল থাকবে না।',
  'Display Servo neatly on island': 'আইল্যান্ডে Servo সুন্দরভাবে সাজান',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'আইল্যান্ডে Servo তেলগুলো সুন্দরভাবে সাজান। ছবিতে পুরো সাজানো অংশ দেখা যেতে হবে।',
  'Register equipment complaint': 'যন্ত্রের সমস্যার অভিযোগ নথিভুক্ত করুন',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'কোনো মেশিন, ডিসপেনসার বা পাইপলাইনে সমস্যা হলে, আপনি যে অভিযোগ নথিভুক্ত করেছেন তার ছবি পাঠান।',
  'Store product samples correctly': 'পণ্যের নমুনা ঠিকমতো রাখুন',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'পণ্যের নমুনা নেওয়ার পর, নমুনার বাক্স নিজের জায়গায় রাখা অবস্থার ছবি পাঠান।',
  'Do tanker decantation & paperwork': 'ট্যাঙ্কার খালি করা ও কাগজের কাজ করুন',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'প্রতিটি ট্যাঙ্কার খালি করার পর, সই করা ডেকান্টেশনের কাগজপত্রের ছবি পাঠান।',
  'Fill mock drill on web portal': 'ওয়েব পোর্টালে মক ড্রিল ভরুন',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'MDG আপনার হয়ে যে মক ড্রিল জমা দিয়েছে, আমরা সেখান থেকেই এটা পড়ি। কিছু পাঠাতে হবে না।',
  'Complete safety declaration in SDMS': 'SDMS-এ নিরাপত্তা ঘোষণা সম্পূর্ণ করুন',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'MDG প্রতিদিন যে নিরাপত্তা ঘোষণা জমা দেয়, আমরা সেখান থেকে এটি পড়ি। আপনার কিছু পাঠানোর নেই।',
  'Declare minimum wages in SDMS': 'SDMS-এ ন্যূনতম মজুরি ঘোষণা করুন',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS-এ ন্যূনতম মজুরির ঘোষণা পূরণ করুন। জমা দেওয়া হয়েছে এমন পেজটি পাঠান।',
  'Declare cleanliness in SDMS': 'SDMS-এ পরিচ্ছন্নতা ঘোষণা করুন',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS-এ পরিচ্ছন্নতার ঘোষণা পূরণ করুন। জমা দেওয়া হয়েছে এমন পেজটি পাঠান।',
  'Fill staff evaluation in SDMS': 'SDMS-এ কর্মচারী মূল্যায়ন ভরুন',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS-এ কর্মচারী মূল্যায়ন ভরুন। জমা হয়েছে এটা দেখায় এমন পাতা পাঠান।',
  'Keep RO matching PESO map': 'RO-কে PESO মানচিত্রের সঙ্গে মিলিয়ে রাখুন',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO-র অনুমোদিত মানচিত্র পেট্রোল পাম্পে রাখুন। মানচিত্রের ছবি পাঠান; এটি নকশার সঙ্গে মিলতে হবে।',
  'Renew NH/SH road NOC': 'NH/SH সড়কের NOC নবীকরণ করুন',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'বর্তমান সড়ক NOC-র ছবি বা PDF পাঠান। মেয়াদের তারিখ পড়া যেতে হবে।',
  'Keep hydrometer/thermometer calibrated': 'হাইড্রোমিটার/থার্মোমিটার ক্যালিব্রেট করা রাখুন',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'হাইড্রোমিটার ও থার্মোমিটারের ক্যালিব্রেশন সার্টিফিকেটের ছবি বা PDF পাঠান।',
  'Keep insurance renewed': 'বিমা নবীকরণ করা রাখুন',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'বর্তমান বিমার কাগজের ছবি বা PDF পাঠান। শেষের তারিখ পড়া যেতে হবে।',
  'Keep MDG copy at the RO': 'RO-তে MDG-র কপি রাখুন',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG-র কপি পেট্রোল পাম্পে রাখুন। ছবিতে কাউন্টারে বা ফাইলে কপিটি দেখা যেতে হবে।',
  'Number the earthing pits': 'আর্থিং পিটে নম্বর দিন',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'প্রতিটি আর্থিং পিটে রঙ দিয়ে নম্বর লেখা থাকবে। প্রতিটি পিটের ছবি তার নম্বর সহ পাঠান।',
  'Give all staff ID cards': 'সব কর্মচারীকে আইডি কার্ড দিন',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'প্রতিটি কর্মচারী আইডি কার্ড পরবেন। কার্ড দেখা যায় এমন একটি দলগত ছবি পাঠান।',
  'Keep staff photos on file': 'কর্মচারীদের ছবি ফাইলে রাখুন',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'প্রতিটি কর্মচারীর সাম্প্রতিক একটি ছবি ফাইলে রাখুন। ফাইলের পাতার ছবি পাঠান।',
  'File DAR in SDMS': 'SDMS-এ DAR জমা দিন',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS-এ বার্ষিক DAR জমা দিন। জমা হয়েছে এটা দেখায় এমন পাতা পাঠান।',
  'Display trade licence copy': 'ট্রেড লাইসেন্সের কপি প্রদর্শন করুন',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ট্রেড লাইসেন্সের একটি কপি প্রদর্শন করুন। ছবিতে দেওয়ালে লাগানো কপিটি পড়া যেতে হবে।',
  'Display GST certificate copy': 'GST সার্টিফিকেটের কপি প্রদর্শন করুন',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST সার্টিফিকেটের একটি কপি প্রদর্শন করুন। ছবিতে দেয়ালে টাঙানো কপিটি পড়ার মতো স্পষ্ট দেখা যেতে হবে।',
  'Display weights & measures copy': 'ওজন ও পরিমাপের কপি প্রদর্শন করুন',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'ওজন ও পরিমাপের সার্টিফিকেটের একটি কপি প্রদর্শন করুন। ছবিতে দেওয়ালে লাগানো কপিটি পড়া যেতে হবে।',
  'Make work permit in SDMS': 'SDMS-এ ওয়ার্ক পারমিট বানান',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'যেকোনো মেরামত বা খোঁড়ার কাজের আগে SDMS-এ ওয়ার্ক পারমিট বানান আর পারমিটের পেজটি পাঠান।',
  'Keep quality & quantity kit ready': 'গুণমান ও পরিমাণ যাচাইয়ের কিট তৈরি রাখুন',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 লিটারের মেজার, ফিল্টার পেপার আর ঘনত্ব কিট সাজিয়ে রাখুন। সবকিছু একসঙ্গে একটা ছবিতে তুলুন।',
  'Display safety signage': 'নিরাপত্তার সাইনেজ লাগান',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'নিরাপত্তার পোস্টার (ধূমপান নিষেধ, ইঞ্জিন বন্ধ করুন, মোবাইল নিষেধ) লাগানো আছে। ছবিতে ফোরকোর্টে সেগুলো দেখা যাচ্ছে।',
  'Keep crocodile clips & bucket ready': 'কুমিরের ক্লিপ আর বালতি তৈরি রাখুন',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'কুমিরের ক্লিপের তার আর অ্যালুমিনিয়ামের বালতি তৈরি রাখুন। দুটো একসঙ্গে একটা ছবিতে তুলুন।',
  'Keep tanker crocodile clips ready': 'ট্যাঙ্কারের কুমিরের ক্লিপ তৈরি রাখুন',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ট্যাঙ্কারের আর্থিং ক্লিপের তার আনলোডিং জায়গায় লাগানো আছে। ছবিতে সেগুলো দেখা যাচ্ছে।',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'পাম্পের অটোমেশন লিংক আবার চালু করান — এটা আপনার ভেন্ডর ঠিক করে দেবেন।',
  'Approve the pending OTP on the portal.': 'পোর্টালে বাকি থাকা OTP অনুমোদন করুন।',
  'Take this up with your Sales Officer — the block is set on their side.':
    'বিষয়টি আপনার Sales Officer-এর সঙ্গে তুলুন — ব্লকটি তাঁদের দিক থেকে দেওয়া হয়েছে।',
  'Check that every dispensing unit and tank is reporting again.':
    'প্রতিটি ডিসপেনসিং ইউনিট আর ট্যাঙ্ক আবার রিপোর্ট পাঠাচ্ছে কিনা যাচাই করুন।',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'ত্রৈমাসিক মক ড্রিল করুন আর পোর্টালে ঘোষণাপত্র জমা দিন।',
  'Close the electrical audit points and upload the proof.':
    'ইলেকট্রিক্যাল অডিটের পয়েন্টগুলো মিটিয়ে প্রমাণ আপলোড করুন।',
  'Put the outlet back on automation.': 'পেট্রোল পাম্পটিকে আবার অটোমেশনে ফিরিয়ে আনুন।',
  'Counts only if completed before 10 AM.': 'সকাল 10টার আগে সম্পূর্ণ হলে তবেই গণ্য হবে।',
  'per vehicle': 'প্রতি গাড়ি',
  'per ₹1000': 'প্রতি ₹1000-এ',
  'per guest': 'প্রতি অতিথি',
  'per customer': 'প্রতি গ্রাহক',
  'per transaction': 'প্রতি লেনদেন',
  'per item': 'প্রতি আইটেম',
  'per tank': 'প্রতি ট্যাঙ্ক',
  'per photo': 'প্রতি ছবি',
  'Clean the sales building and driveway': 'সেলস বিল্ডিং আর ড্রাইভওয়ে পরিষ্কার করুন',
  'Clean sales building & driveway': 'সেলস বিল্ডিং ও ড্রাইভওয়ে পরিষ্কার',
  'Clean the DU island': 'ডিসপেনসার আইল্যান্ড পরিষ্কার করুন',
  'Clean DU island': 'ডিসপেনসার আইল্যান্ড পরিষ্কার',
  'Maintain the air machine': 'এয়ার মেশিন ঠিকঠাক রাখুন',
  'Maintain air machine': 'এয়ার মেশিন রক্ষণাবেক্ষণ',
  'Give air service to a customer': 'গ্রাহককে হাওয়া দেওয়ার পরিষেবা দিন',
  'Give air to a vehicle': 'গাড়িতে হাওয়া দিন',
  'Clean the men’s and women’s toilets': 'পুরুষ ও মহিলাদের শৌচালয় পরিষ্কার করুন',
  'Clean the toilets': 'শৌচালয় পরিষ্কার করুন',
  'Clean underground tank chamber': 'মাটির নিচের ট্যাঙ্ক চেম্বার পরিষ্কার করুন',
  'Clean the water cooler outside and its surroundings':
    'বাইরের ওয়াটার কুলার আর তার আশপাশ পরিষ্কার করুন',
  'Clean water cooler (outside)': 'ওয়াটার কুলার (বাইরে) পরিষ্কার',
  'Clean the water cooler from inside': 'ওয়াটার কুলার ভেতর থেকে পরিষ্কার করুন',
  'Clean water cooler (inside)': 'ওয়াটার কুলার (ভেতরে) পরিষ্কার',
  'Clean solar panels': 'সোলার প্যানেল পরিষ্কার করুন',
  'Stay in proper uniform on the premises during duty hours':
    'ডিউটির সময় চত্বরে ঠিকঠাক ইউনিফর্মে থাকুন',
  'Proper uniform on duty': 'ডিউটিতে ঠিকঠাক ইউনিফর্ম',
  'Clean uniform, shoes, I-card and cap.': 'পরিষ্কার ইউনিফর্ম, জুতো, আই-কার্ড আর টুপি।',
  'Clean the electric panel': 'ইলেকট্রিক প্যানেল পরিষ্কার করুন',
  'Clean electric panel': 'ইলেকট্রিক প্যানেল পরিষ্কার',
  'Clean and maintain all automation-related equipment':
    'অটোমেশনের সঙ্গে জড়িত সব যন্ত্রপাতি পরিষ্কার করুন ও ঠিকঠাক রাখুন',
  'Clean & maintain automation equipment': 'অটোমেশনের যন্ত্রপাতি পরিষ্কার ও রক্ষণাবেক্ষণ',
  'Clean the inverter': 'ইনভার্টার পরিষ্কার করুন',
  'Clean inverter': 'ইনভার্টার পরিষ্কার',
  'Clean and maintain the DU': 'ডিসপেনসার পরিষ্কার করুন ও ঠিকঠাক রাখুন',
  'Clean & maintain DU': 'ডিসপেনসার পরিষ্কার ও রক্ষণাবেক্ষণ',
  'Maintain the green area — watering, weeding, trimming plants':
    'সবুজ এলাকা ঠিকঠাক রাখুন — জল দেওয়া, আগাছা তোলা, গাছ ছাঁটা',
  'Maintain green area': 'সবুজ এলাকার রক্ষণাবেক্ষণ',
  'Fix a technical problem in a tap, motor or flush': 'কল, মোটর বা ফ্লাশের কারিগরি সমস্যা সারান',
  'Fix tap / motor / flush issue': 'কল / মোটর / ফ্লাশের সমস্যা সারানো',
  'Any other cleaning-related work beyond the above': 'উপরেরগুলোর বাইরে পরিষ্কারের অন্য যেকোনো কাজ',
  'Other cleaning work': 'অন্যান্য পরিষ্কারের কাজ',
  'Check the seals of all DUs': 'সব ডিসপেনসারের সিল যাচাই করুন',
  'Check all DU seals': 'সব ডিসপেনসারের সিল যাচাই',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'ডিসপেনসারের সমস্যা/রক্ষণাবেক্ষণ সামলান — বৃষ্টি থেকে সুরক্ষা, নজল/হোস বদল, তেল চুঁইয়ে পড়া সারানো, ফিল্টার পরিষ্কার ইত্যাদি।',
  'DU upkeep (nozzle / hose / leak / filter)':
    'ডিসপেনসারের রক্ষণাবেক্ষণ (নজল / হোস / লিক / ফিল্টার)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle':
    'নজল থেকে ₹1000-এর HSD ও XTRA GREEN বিক্রি করুন',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN বিক্রি করুন',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'নজল থেকে ₹1000-এর MS ও XP-95 বিক্রি করুন',
  'Sell MS / XP-95': 'MS / XP-95 বিক্রি করুন',
  'Clean the generator inside and out and add diesel':
    'জেনারেটর ভেতরে-বাইরে পরিষ্কার করুন আর ডিজেল ভরুন',
  'Clean generator & add diesel': 'জেনারেটর পরিষ্কার ও ডিজেল ভরা',
  'With an entry in the generator log book.': 'জেনারেটর লগ বুকে এন্ট্রি সহ।',
  'Turn electric switches off and on daily': 'রোজ ইলেকট্রিক সুইচ বন্ধ ও চালু করুন',
  'Daily electric switch on/off': 'রোজ ইলেকট্রিক সুইচ বন্ধ/চালু',
  'Promptly, morning and evening.': 'সময়মতো, সকাল আর সন্ধ্যায়।',
  'Check and fill the battery water': 'ব্যাটারির জল যাচাই করুন ও ভরুন',
  'Check & fill battery water': 'ব্যাটারির জল যাচাই ও ভরা',
  'Do proper marshaling': 'ঠিকভাবে মার্শালিং করুন',
  'Proper marshaling': 'ঠিকঠাক মার্শালিং',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'গ্রাহকের গাড়িগুলোকে সঠিক নজলে পাঠান, যাতে তাদের অপেক্ষা করতে না হয়।',
  'Display Servo mobil on island': 'আইল্যান্ডে Servo mobil সাজিয়ে রাখা',
  'Remove Servo mobil from the island': 'আইল্যান্ড থেকে Servo mobil সরিয়ে নিন',
  'Welcome a guest properly': 'অতিথিকে ঠিকভাবে স্বাগত জানান',
  'Welcome a guest': 'অতিথিকে স্বাগত জানানো',
  'Inform the dealer and MDG Services in an emergency':
    'জরুরি অবস্থায় ডিলার আর MDG Services-কে জানান',
  'Report an emergency': 'জরুরি অবস্থার খবর দেওয়া',
  'Draw oil directly from the tanker lorry into the drum':
    'ট্যাঙ্কার লরি থেকে সরাসরি ড্রামে তেল নিন',
  'Tanker → drum oil transfer': 'ট্যাঙ্কার থেকে ড্রামে তেল ঢালা',
  'Accompany the freight oil with the tanker': 'ফ্রেট তেলের সঙ্গে ট্যাঙ্কারের সাথে থাকুন',
  'Accompany freight oil tanker': 'ফ্রেট তেলের ট্যাঙ্কারের সঙ্গে থাকা',
  'Add a customer to Extra Rewards': 'একজন গ্রাহককে Extra Rewards-এ যোগ করুন',
  'Do a transaction on Extra Power': 'Extra Power-এ একটি লেনদেন করুন',
  'Do a transaction on the swiping machine': 'সোয়াইপ মেশিনে একটি লেনদেন করুন',
  'Swiping-machine transaction': 'সোয়াইপ মেশিনের লেনদেন',
  'Sell Servo mobil (1 item)': 'Servo mobil বিক্রি করুন (1টি আইটেম)',
  'Sell Servo mobil': 'Servo মবিল বিক্রি করুন',
  'Per item — litres do not matter.': 'প্রতিটি জিনিস ধরে — লিটার ধর্তব্য নয়।',
  'Any other DU-related work beyond the above': 'উপরের কাজ ছাড়া DU-সংক্রান্ত অন্য যেকোনো কাজ',
  'Other DU work': 'অন্যান্য DU কাজ',
  'Fill the DSR book': 'DSR বই পূরণ করুন',
  'Fill DSR book': 'DSR বই পূরণ করুন',
  'Fill the density book': 'ঘনত্বের বই পূরণ করুন',
  'Fill density book': 'ঘনত্বের বই পূরণ করুন',
  'Fill the toilet inspection sheet': 'টয়লেট পরিদর্শন শিট পূরণ করুন',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'হিসাবের খাতা লিখুন (ক্রেডিট ও ডেবিট, লুব্রিকেন্ট, ডিজিটাল পেমেন্ট ইত্যাদি)',
  'Write account book': 'হিসাবের বই লিখুন',
  'Keep the stock board updated': 'স্টক বোর্ড আপ টু ডেট রাখুন',
  'Update stock board': 'স্টক বোর্ড আপডেট করুন',
  'Deposit cash in the bank': 'ব্যাংকে নগদ টাকা জমা দিন',
  'Deposit cash in bank': 'ব্যাংকে নগদ টাকা জমা দিন',
  'For the whole day.': 'সারা দিনের জন্য।',
  'Fill the sampling box (complete task)': 'স্যাম্পলিং বক্স পূরণ করুন (সম্পূর্ণ কাজ)',
  'Fill sampling box': 'স্যাম্পলিং বক্স পূরণ করুন',
  'Empty and refill the tanker lorry in Automation':
    'Automation-এ ট্যাঙ্কার লরি খালি করুন ও আবার ভরুন',
  'Automation: empty & refill tanker': 'Automation: ট্যাঙ্কার খালি ও আবার ভরা',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation-এ দাম না বদলালে সাহায্য করুন (ডিলার অনুমোদনের পর)',
  'Help with Automation price change': 'Automation-এ দাম বদলাতে সাহায্য',
  'Help with any problem in Automation (after dealer approval)':
    'Automation-এর যেকোনো সমস্যায় সাহায্য করুন (ডিলারের অনুমোদনের পর)',
  'Help with an Automation issue': 'Automation-এর সমস্যায় সাহায্য করুন',
  'Take a manual dip of the underground tank along with the water dip':
    'জলের ডিপের সঙ্গে মাটির নিচের ট্যাঙ্কের ম্যানুয়াল ডিপ নিন',
  'Manual dip + water dip of tank': 'ট্যাঙ্কের ম্যানুয়াল ডিপ + জলের ডিপ',
  '2 points for each tank.': 'প্রতিটি ট্যাঙ্কের জন্য 2 পয়েন্ট।',
  'Report an emergency (major)': 'জরুরি অবস্থা জানান (বড়)',
  'Do all the paperwork for the tanker lorry': 'ট্যাঙ্কার লরির সব কাগজপত্রের কাজ করুন',
  'Tanker paperwork': 'ট্যাঙ্কারের কাগজপত্র',
  'Take the density of the tanker lorry': 'ট্যাঙ্কার লরির ঘনত্ব নিন',
  'Take tanker density': 'ট্যাঙ্কারের ঘনত্ব নিন',
  'Any other office-related work beyond the above':
    'উপরের কাজ ছাড়া অফিস-সংক্রান্ত অন্য যেকোনো কাজ',
  'Other office work': 'অন্যান্য অফিসের কাজ',
  'Do the customer-attendant accounting (24-hour point)':
    'গ্রাহক-কর্মচারীর হিসাব করুন (24 ঘণ্টার পয়েন্ট)',
  'Customer-attendant accounting': 'গ্রাহক-কর্মচারীর হিসাব',
  'Shake out the tanker lorry when empty': 'খালি হলে ট্যাঙ্কার লরি ঝাঁকিয়ে নিন',
  'Shake out empty tanker': 'খালি ট্যাঙ্কার ঝাঁকিয়ে নিন',
  'Take the tanker lorry dip (checking water dip too)':
    'ট্যাঙ্কার লরির ডিপ নিন (জলের ডিপও যাচাই করুন)',
  'Take tanker dip (water + product)': 'ট্যাঙ্কারের ডিপ নিন (জল + পণ্য)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'ম্যানেজারকে দিয়ে জল ও পণ্যের ডিপ লিখিয়ে নিন এবং অফিসের রেকর্ড নিশ্চিত করুন।',
  'Do the safety check of the tanker lorry': 'ট্যাঙ্কার লরির সেফটি যাচাই করুন',
  'Tanker safety check': 'ট্যাঙ্কারের সেফটি যাচাই',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ট্যাঙ্কার লরি খালি করার সময় ক্রোকোডাইল ক্লিপ লাগান ও তুলে রাখুন',
  'Crocodile clip on/off (tanker)': 'ক্রোকোডাইল ক্লিপ লাগানো/খোলা (ট্যাঙ্কার)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ট্যাঙ্কার লরি খালি করার সময় ফেন্সিং চেন লাগান ও তুলে রাখুন',
  'Fencing chain on/off (tanker)': 'ফেন্সিং চেন লাগানো/খোলা (ট্যাঙ্কার)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ট্যাঙ্কার লরির ই-লক খুলতে সমস্যা হলে সাহায্য করুন',
  'Help open tanker e-lock': 'ট্যাঙ্কারের ই-লক খুলতে সাহায্য করুন',
  'Do any paint-related work inside the petrol pump': 'পেট্রোল পাম্পের ভেতরে রঙের যেকোনো কাজ করুন',
  'Paint work in the pump': 'পাম্পে রঙের কাজ',
  'Park vehicles properly inside the petrol pump': 'পেট্রোল পাম্পের ভেতরে গাড়ি ঠিকমতো পার্ক করান',
  'Park vehicles properly': 'গাড়ি ঠিকমতো পার্ক করান',
  'Do electric work': 'বিদ্যুতের কাজ করুন',
  'Electric work': 'বিদ্যুতের কাজ',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'সব ক্রেডিট গ্রাহককে তাদের ক্রেডিটের অবস্থা জানান (SMS, WhatsApp বা ফোনে)',
  'Inform credit customer of balance': 'ক্রেডিট গ্রাহককে ব্যালান্স জানান',
  'Add a new customer': 'নতুন গ্রাহক যোগ করুন',
  'Make the morning breakfast': 'সকালের জলখাবার বানান',
  'Make morning breakfast': 'সকালের জলখাবার বানান',
  'Help make the roti for breakfast': 'জলখাবারের রুটি বানাতে সাহায্য করুন',
  'Help make breakfast roti': 'জলখাবারের রুটি বানাতে সাহায্য করুন',
  'Make the afternoon meal (lunch)': 'দুপুরের খাবার (লাঞ্চ) বানান',
  'Make lunch': 'লাঞ্চ বানান',
  'Make the night meal (dinner)': 'রাতের খাবার (ডিনার) বানান',
  'Make dinner': 'ডিনার বানান',
  'Help make the roti at night': 'রাতে রুটি বানাতে সাহায্য করুন',
  'Help make dinner roti': 'ডিনারের রুটি বানাতে সাহায্য করুন',
  'Wash the kitchen utensils': 'রান্নাঘরের বাসনপত্র ধুয়ে দিন',
  'Wash kitchen utensils': 'রান্নাঘরের বাসন ধুয়ে দিন',
  'Wash the guest utensils': 'অতিথিদের বাসনপত্র ধুয়ে দিন',
  'Wash guest utensils': 'অতিথিদের বাসন ধুয়ে দিন',
  'Bring the kitchen supplies from the market': 'বাজার থেকে রান্নাঘরের জিনিসপত্র আনুন',
  'Bring kitchen supplies': 'রান্নাঘরের জিনিস আনুন',
  'Drive the vehicle to the refinery, bring the load and return':
    'গাড়ি চালিয়ে রিফাইনারিতে গিয়ে মাল এনে ফিরে আসুন',
  'Drive to refinery for load': 'মাল আনতে গাড়ি চালিয়ে রিফাইনারি যান',
  'Accompany the tanker to the refinery for the load and return':
    'মাল আনতে ট্যাঙ্কারের সঙ্গে রিফাইনারিতে গিয়ে ফিরে আসুন',
  'Accompany tanker for refinery load': 'রিফাইনারির মালের জন্য ট্যাঙ্কারের সঙ্গে যান',
  'Help when the vehicle breaks down': 'গাড়ি বিগড়ে গেলে সাহায্য করুন',
  'Help with a vehicle breakdown': 'গাড়ি বিগড়ে গেলে সাহায্য করুন',
  'Do some work on the vehicle to keep it from breaking down':
    'গাড়ি যাতে বিগড়ে না যায় সেজন্য গাড়িতে কিছু কাজ করুন',
  'Preventive work on the vehicle': 'গাড়ির আগাম রক্ষণাবেক্ষণের কাজ',
  'Sell oil at the petrol pump from the mobile dispenser':
    'পেট্রোল পাম্পে মোবাইল ডিসপেনসার থেকে তেল বিক্রি করুন',
  'Sell oil from mobile dispenser': 'মোবাইল ডিসপেনসার থেকে তেল বিক্রি করুন',
  'Help when the mobile dispenser has any kind of fault':
    'মোবাইল ডিসপেনসারে কোনো ধরনের গোলমাল হলে সাহায্য করুন',
  'Help with a mobile dispenser fault': 'মোবাইল ডিসপেনসারের গোলমালে সাহায্য করুন',
  'Load oil into the mobile dispenser': 'মোবাইল ডিসপেনসারে তেল ভরুন',
  'Load oil into mobile dispenser': 'মোবাইল ডিসপেনসারে তেল ভরুন',
  'Update the mobile dispenser accounts': 'মোবাইল ডিসপেনসারের হিসাব আপডেট করুন',
  'Update mobile dispenser accounts': 'মোবাইল ডিসপেনসারের হিসাব আপডেট করুন',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'মোবাইল ডিসপেনসারের টোটালাইজার রিডিং WhatsApp-এ শেয়ার করুন',
  'Share totalizer reading on WhatsApp': 'টোটালাইজার রিডিং WhatsApp-এ শেয়ার করুন',
  "Clean the mobile dispenser's filter": 'মোবাইল ডিসপেনসারের ফিল্টার পরিষ্কার করুন',
  'Clean mobile dispenser filter': 'মোবাইল ডিসপেনসারের ফিল্টার পরিষ্কার করুন',
  'Go to another place and deliver oil from the mobile dispenser':
    'অন্য জায়গায় গিয়ে মোবাইল ডিসপেনসার থেকে তেল ডেলিভারি দিন',
  'Deliver oil off-site by mobile dispenser': 'মোবাইল ডিসপেনসারে সাইটের বাইরে তেল ডেলিভারি',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'সীমার বাইরে ধনাত্মক তারতম্য হলে নমুনা নিয়ে ল্যাবে পরীক্ষা করা হয় এবং সব পণ্যের বিক্রি ও সরবরাহ সঙ্গে সঙ্গে বন্ধ করে দেওয়া হয়।',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'সীমার বাইরে ঋণাত্মক তারতম্য হলে নমুনা নিয়ে পরীক্ষা করা হয় এবং ডিলারের ব্যাখ্যা চাওয়া হয়; ব্যাখ্যা সন্তোষজনক না হলে সরবরাহ বন্ধ করা হয়।',
  'What do I need to do now?': 'আমাকে এখন কী করতে হবে?',
  'Where has my setup reached?': 'আমার সেটআপ কতদূর এগিয়েছে?',
  'When will my services start?': 'আমার সার্ভিস কবে শুরু হবে?',
  'When will I get my first report?': 'আমি প্রথম রিপোর্ট কবে পাব?',
  'Where do I enter my login?': 'আমার লগইন কোথায় দেব?',
  'Where do I fill in the bill name and address?': 'বিলের নাম আর ঠিকানা কোথায় পূরণ করব?',
  'What is the current stock?': 'এখন স্টক কত?',
  'Acknowledge my TT': 'আমার TT অ্যাকনলেজ করুন',
  'Create indent': 'ইন্ডেন্ট তৈরি করুন',
  'Which of my services are running?': 'আমার কোন কোন সার্ভিস চলছে?',
  'How far from a highway junction must a pump be?':
    'হাইওয়ে জংশন থেকে পেট্রোল পাম্প কত দূরে হতে হয়?',
  'How much land does a pump need?': 'একটি পেট্রোল পাম্পের জন্য কতটা জমি লাগে?',
  'Which licences are needed?': 'কোন কোন লাইসেন্স লাগে?',
  'How does dealer selection work?': 'ডিলার নির্বাচন কীভাবে হয়?',
  'What does it cost to build a pump?': 'একটি পেট্রোল পাম্প বানাতে কত খরচ হয়?',
  'What does PESO approve?': 'PESO কী অনুমোদন করে?',
  'Credit & DOD Monitoring': 'Credit & DOD পর্যবেক্ষণ',
  'Custom request': 'আলাদা অনুরোধ',
  'Daily Sales Report': 'দৈনিক বিক্রির রিপোর্ট',
  'Inspection Reports': 'পরিদর্শন রিপোর্ট',
  'IRAS shift data': 'IRAS শিফটের ডেটা',
  'BPCL day readings': 'BPCL-এর দিনের রিডিং',
  'HPCL day readings': 'HPCL-এর দিনের রিডিং',
  'HPCL account and orders': 'HPCL অ্যাকাউন্ট ও অর্ডার',
  'HPCL inspection reports': 'HPCL পরিদর্শন রিপোর্ট',
  'TT Density': 'TT ঘনত্ব',
  'Tanker documents': 'ট্যাঙ্কারের কাগজপত্র',
  'Water ingress testing': 'জল ঢোকার পরীক্ষা',
  'Calibration subsidy claim': 'ক্যালিব্রেশন ভর্তুকির দাবি',
  'DU OTP acknowledgement': 'DU OTP স্বীকৃতি',
  'Mock drill report': 'মক ড্রিল রিপোর্ট',
  'TT acknowledgement': 'TT অ্যাকনলেজমেন্ট',
  'Fuel orders': 'জ্বালানি অর্ডার',
  'Stock check': 'স্টক যাচাই',
  Complaints: 'অভিযোগ',
  'Work permits': 'ওয়ার্ক পারমিট',
  'Forgot SDMS password': 'SDMS পাসওয়ার্ড ভুলে গেছি',
  'Forgot old SDMS password': 'পুরনো SDMS পাসওয়ার্ড ভুলে গেছি',
  'Forgot IRAS password': 'IRAS পাসওয়ার্ড ভুলে গেছি',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'দিনের বিক্রি আর ট্যাঙ্কের স্টক, প্রতিদিন দুটি শিটে',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil-এর অ্যাকাউন্টে কত টাকা পৌঁছাতে হবে, আর কবের মধ্যে',
  'the tank water checks, kept up to date on time':
    'ট্যাঙ্কের জল পরীক্ষা, ঠিক সময়ে আপ টু ডেট রাখা',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'প্রতিটি নতুন ট্যাঙ্কারের ঘনত্ব, একটি রিপোর্ট হিসেবে যা আপনার চ্যাটে টিমের নোট থেকে খোলে',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'আপনার ট্যাঙ্কারের কাগজপত্র, যেমন রোড পারমিট, বিমা আর লাইসেন্স, এক জায়গায় রাখা, কোনোটির মেয়াদ শেষ হওয়ার আগে আপনার চ্যাটে সতর্কবার্তা সহ',
  'whether supply to the pump is open, and what to do if it stops':
    'পেট্রোল পাম্পে সরবরাহ চালু আছে কি না, আর বন্ধ হয়ে গেলে কী করতে হবে',
  "the pump's inspection reports, kept in one place":
    'পেট্রোল পাম্পের পরিদর্শন রিপোর্ট, এক জায়গায় রাখা',
  'when to order the next tanker, planned a few days ahead':
    'পরের ট্যাঙ্কার কখন অর্ডার করতে হবে, কয়েক দিন আগে থেকে ঠিক করা',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'সম্মতি দেওয়া দর্শকদের সন্তোষজনক Darpan উত্তর, নির্ধারিত পেট্রোল পাম্পের পেজে জমা দেওয়া',
  'the readings of every shift, which the daily sales report is built from':
    'প্রতিটি শিফটের রিডিং, যা থেকে দৈনিক বিক্রির রিপোর্ট তৈরি হয়',
  "the day's meter and tank readings, which the daily sales report is built from":
    'দিনের মিটার ও ট্যাঙ্কের রিডিং, যা থেকে দৈনিক বিক্রির রিপোর্ট তৈরি হয়',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'একটি HPCL পেট্রোল পাম্পের দিনের মিটার ও ট্যাঙ্কের রিডিং, যা থেকে দৈনিক বিক্রির রিপোর্ট তৈরি হয়',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'পেট্রোল পাম্প HPCL-কে কত দেনা, তার উপর HPCL কত সুদ নিয়েছে, HPCL কত পেমেন্ট পেয়েছে, আর প্রতিটি জ্বালানি অর্ডার এখন কোথায় আছে',
  "an HPCL pump's QA inspection reports, kept in one place":
    'একটি HPCL পেট্রোল পাম্পের QA পরিদর্শন রিপোর্ট, এক জায়গায় রাখা',
  'any other piece of work the owner asks MDG for': 'মালিক MDG-র কাছে যে অন্য কোনো কাজ চান',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'বছরের ক্যালিব্রেশন ভর্তুকি, মালিকের হয়ে IndianOil-এর কাছ থেকে দাবি করা',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil-এর DU OTP স্বীকৃতি খুঁজে বের করে মালিকের হয়ে দাখিল করা হয়েছে, যাতে সরবরাহ বন্ধ না হয়',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'জরুরি অবস্থার মক ড্রিল রিপোর্ট, মালিকের হয়ে IndianOil-এর পোর্টালে জমা দেওয়া, দুটি ছবি আর কোন ধরনের জরুরি অবস্থার অনুশীলন হয়েছে তা থেকে',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil-এর ডিলার ঘোষণাপত্র মালিকের জন্য হালনাগাদ রাখা হয়: দৈনিক নিরাপত্তা ঘোষণা, দুটি ছবি থেকে সাপ্তাহিক শৌচালয় পরিচ্ছন্নতার ঘোষণা, আর একবারের স্ট্যান্ডার্ড ফর্ম; একবারের Branded Fuels ফর্ম এখনও ফাঁকা থাকলে MDG টিমকে জানানো হয়',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'মালিকের হয়ে IndianOil-এর পোর্টালে জ্বালানি অর্ডার (ইন্ডেন্ট) দেওয়া, চ্যাটে পড়ে শোনানো অর্ডারে মালিক হ্যাঁ বলার পরে, প্রতিটি অর্ডারের খোঁজ রাখা, আর ট্যাঙ্কার ঠিক হওয়ার সঙ্গে সঙ্গে তার নম্বর ও রওনা হওয়ার সময়সহ মালিক ও ম্যানেজারকে চ্যাটে জানানো',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'প্রতিটি ট্যাঙ্কে এখন কত জ্বালানি আছে, মালিক বা ম্যানেজার চ্যাটে চাইলেই IRAS থেকে পড়ে নেওয়া, আর প্রতিটি ট্যাঙ্ক, তার লিটার ও রিডিংয়ের সময়সহ একটি রিপোর্ট হিসেবে দেখানো, যা চ্যাটে টিমের নোট থেকে খোলে',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil-এর ইলেকট্রিক্যাল অডিটের খোলা পয়েন্টগুলো মালিকের হয়ে পোর্টালে বন্ধ করা, মালিক বা ম্যানেজার চ্যাটে চাইলে: প্রতিটি পয়েন্টে নেওয়া পদক্ষেপ সহ "মানা হয়েছে" চিহ্ন দিয়ে সেভ ও জমা দেওয়া, আর কী জমা দেওয়া হল তা চ্যাটে জানানো',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'পেট্রোল পাম্পে কিছু ভেঙে গেছে, যেমন কার্ড মেশিন, অটোমেশন, ডিসপেনসার বা অন্য কোনো সুবিধা, আপনার নিজের কথায় চ্যাটে জানানো, আপনার হ্যাঁ বলার পরে IndianOil-এর পোর্টালে নথিভুক্ত করা, ধাপে ধাপে খোঁজ রাখা, আর আপনি আবার চলছে বললে বন্ধ করা',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'পাম্পে কাজ শুরুর আগে ইঞ্জিনিয়ারের যে ওয়ার্ক পারমিট লাগে, তা চ্যাট থেকে SDMS-এ করা হয়: কে এসেছেন আর কী কাজে বলুন, MDG IndianOil-এর ফর্ম পূরণ করে, আপনার লেটারহেডে অনুমোদনপত্র লেখে, আপনাকে পারমিটের PDF পাঠায়, আর কাজ শেষ বললে পারমিট বন্ধ করে দেয়',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil পুরনো পাসওয়ার্ডের মেয়াদ শেষ করে দিলে নতুন SDMS পাসওয়ার্ড, মালিকের ফোনের OTP দিয়ে বসানো',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'পুরনো SDMS লগইনের (IndianOil-এর Business Login) জন্য নতুন পাসওয়ার্ড, মালিকের ফোনের OTP দিয়ে বসানো',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'মালিক IRAS পাসওয়ার্ড ভুলে গেলে নতুন IRAS পাসওয়ার্ড, মালিকের ফোনের OTP দিয়ে বসানো',
  'We have your message': 'আমরা আপনার মেসেজ পেয়েছি',
  'We are looking at it': 'আমরা দেখছি',
  'update by {when}': 'আপডেট {when}-এর মধ্যে',
  'We will look at this from 9 am': 'আমরা সকাল 9টা থেকে এটা দেখব',
  'We are on it · update by {when}': 'আমরা কাজ করছি · আপডেট {when}-এর মধ্যে',
  'Taking a little longer than we said': 'আমাদের বলা সময়ের চেয়ে একটু বেশি লাগছে',
  'Done ✓': 'হয়ে গেছে ✓',
  "Send yesterday's DSR again": 'গতকালের DSR আবার পাঠান',
  'How much diesel did we sell today?': 'আজ আমরা কত ডিজেল বিক্রি করেছি?',
  'How much variation is there in diesel?': 'ডিজেলে কতটা তারতম্য আছে?',
  'How much due do I have to pay today?': 'আজ বাকির কত টাকা আমাকে দিতে হবে?',
  'How much DOD is left?': 'DOD আর কত আছে?',
  'How much of my credit limit is left?': 'আমার ক্রেডিট সীমার কতটা বাকি আছে?',
  'Place a load of 12 KL HSD': '12 KL HSD-র একটি লোড অর্ডার করুন',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'আগামীকালের জন্য 8 KL ডিজেল আর 4 KL পেট্রোল অর্ডার করুন',
  'Cancel this order': 'এই অর্ডার বাতিল করুন',
  'How much stock do I have?': 'আমার কাছে কত স্টক আছে?',
  'How much diesel is left in the tank?': 'ট্যাঙ্কে কত ডিজেল বাকি আছে?',
  'What does the load plan say?': 'লোড প্ল্যান কী বলছে?',
  'Show me the tanker plan for the next few days': 'আগামী কয়েক দিনের ট্যাঙ্কার প্ল্যান দেখান',
  'Is my supply open or stopped?': 'আমার সরবরাহ চালু আছে না বন্ধ?',
  'How many of today’s tank water checks are recorded?':
    'আজকের ট্যাঙ্কের জল পরীক্ষার কয়টি নথিভুক্ত হয়েছে?',
  'Washroom cleanliness': 'ওয়াশরুমের পরিচ্ছন্নতা',
  'MDG & Customer Service Standard': 'MDG ও কাস্টমার সার্ভিস স্ট্যান্ডার্ড',
  'Branded fuels': 'ব্র্যান্ডেড জ্বালানি',
  'Dealer commission paid': 'ডিলার কমিশন দেওয়া হয়েছে',
  'Licence fee (SSLF) recovered': 'লাইসেন্স ফি (SSLF) আদায় হয়েছে',
  'Xtra Power machine monthly rental': 'Xtra Power মেশিনের মাসিক ভাড়া',
  'K0 merchant consent charge': 'K0 মার্চেন্ট সম্মতি চার্জ',
  'Machinery lease / rental charge': 'যন্ত্রপাতি লিজ / ভাড়ার চার্জ',
  'Site modernisation EMI recovered': 'সাইট আধুনিকীকরণের EMI কাটা হয়েছে',
  'Corpus fund EMI recovered': 'কর্পাস ফান্ডের EMI কাটা হয়েছে',
  'Fleet card settlement reversed': 'ফ্লিট কার্ডের নিষ্পত্তি বাতিল করা হয়েছে',
  'Indian Oil': 'ইন্ডিয়ান অয়েল',
  'Bharat Petroleum': 'ভারত পেট্রোলিয়াম',
  'Hindustan Petroleum': 'হিন্দুস্তান পেট্রোলিয়াম',
  'SHORT {n}': 'কম {n}',
  SHORT: 'কম',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP স্বীকৃতি',
  'SUPPLY IS STOPPED': 'সরবরাহ বন্ধ আছে',
  'ACKNOWLEDGEMENT PENDING': 'স্বীকৃতি বাকি আছে',
  'RO SUPPLY STATUS': 'RO সরবরাহের অবস্থা',
  'PENDING WORK': 'বাকি কাজ',
  '{n1} NOT CLEAR': '{n1}টি পরিষ্কার নয়',
  'ALL CLEAR': 'সব ঠিক আছে',
  'STATUS UNCLEAR': 'অবস্থা স্পষ্ট নয়',
  'TANKER DENSITY': 'ট্যাঙ্কারের ঘনত্ব',
  'TANKER NUMBER': 'ট্যাঙ্কার নম্বর',
  INVOICE: 'ইনভয়েস',
  DENSITY: 'ঘনত্ব',
  'WATER INGRESS TESTING': 'জল ঢোকা পরীক্ষা',
  COMPLIANCE: 'নিয়ম পালন',
  'WINDOWS RECORDED': 'রেকর্ড হওয়া সময়সীমা',
  MISSED: 'বাদ পড়েছে',
  'OPERATING HOURS': 'কাজের সময়',
  'LAST CHECKED': 'শেষ যাচাই',
  'TIME SLOT': 'সময়ের ঘর',
  'WATER INGRESS': 'জল ঢোকা',
  'UPDATED ON': 'আপডেটের তারিখ',
  'SAFETY DECLARATION': 'নিরাপত্তা ঘোষণা',
  'WASHROOM CLEANLINESS': 'শৌচাগার পরিচ্ছন্নতা',
  'EMERGENCY NUMBERS': 'জরুরি নম্বর',
  'OTHER MOVEMENTS': 'অন্যান্য লেনদেন',
  'ON PORTAL': 'পোর্টালে আছে',
  FILED: 'জমা হয়েছে',
  'Add your manager': 'আপনার ম্যানেজার যোগ করুন',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'আপনার টিম অংশে নাম, মোবাইল নম্বর ও অস্থায়ী পাসওয়ার্ড দিয়ে আপনার ম্যানেজারকে যোগ করুন; প্রথম লগইনের সময় তিনি নিজের পাসওয়ার্ড বেছে নেবেন। একটি পেট্রোল পাম্পে একাধিক ম্যানেজার থাকতে পারেন।',
  'Adding your manager': 'আপনার ম্যানেজারকে যোগ করা হচ্ছে',
  'Name, mobile, temporary password': 'নাম, মোবাইল, অস্থায়ী পাসওয়ার্ড',
  'The manager signs in': 'ম্যানেজার সাইন ইন করেন',
  'Choosing a new password': 'নতুন পাসওয়ার্ড বেছে নেওয়া',
  'The manager chat': 'ম্যানেজারের চ্যাট',
  'More than one manager': 'একের বেশি ম্যানেজার',
  'Any question': 'যেকোনো প্রশ্ন',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'রোজকার অ্যাপের একটি ঘুরে দেখা: Today পেজ, তিনটি বোতাম, আমাদের টিমের সঙ্গে আপনার চ্যাট আর সেটআপ স্ট্রিপ, প্রশ্ন করা, ছবি পাঠান বোতাম, রিপোর্ট বোতাম, Reports বোতাম, Settings, আর পার্টনার যোগ করা।',
  Welcome: 'স্বাগতম',
  'The app opens on Today': 'অ্যাপ Today পেজে খোলে',
  'The three buttons at the bottom': 'নিচের তিনটি বোতাম',
  'Chat: straight to our team': 'চ্যাট: সোজা আমাদের টিমের কাছে',
  'The strip at the top and the setup video': 'ওপরের স্ট্রিপ আর সেটআপ ভিডিও',
  'Type or speak': 'লিখুন বা বলুন',
  'When you need a person, and where your question stands':
    'যখন একজন মানুষ লাগে, আর আপনার প্রশ্ন কোথায় আছে',
  'When MDG asks you for something': 'যখন MDG আপনার কাছে কিছু চায়',
  'The report button': 'রিপোর্ট বোতাম',
  'The Reports button and your pump today': 'Reports বোতাম আর আজ আপনার পাম্প',
  Settings: 'সেটিংস',
  'Add your partner as another owner': 'আপনার পার্টনারকে আরেকজন মালিক হিসেবে যোগ করুন',
  'Name, mobile and password, then send the invite':
    'নাম, মোবাইল ও পাসওয়ার্ড দিন, তারপর আমন্ত্রণ পাঠান',
  'In short': 'সংক্ষেপে',
  'Reports and chat basics': 'রিপোর্ট আর চ্যাটের প্রাথমিক কথা',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'রোজকার চ্যাটের প্রাথমিক কথা: রিপোর্ট বোতাম, শেয়ার, পুরোনো রিপোর্ট, আপনার পাঠানো ছবি, খোঁজা, ভয়েস নোট, ক্যাপশন সহ ছবি বা কাগজ, আর চ্যাটের নামের নিচের লাইন।',
  'The report button: opens in the app': 'রিপোর্ট বোতাম: অ্যাপের ভেতরেই খোলে',
  'Share and Close': 'শেয়ার আর বন্ধ',
  'Older reports: the Reports button': 'পুরোনো রিপোর্ট: Reports বোতাম',
  'Photos you sent: media, links and docs': 'আপনার পাঠানো ছবি: মিডিয়া, লিংক আর ডক',
  'Find by a word: Search': 'শব্দ দিয়ে খুঁজুন: সার্চ',
  'A voice note: hold the mic': 'ভয়েস নোট: মাইক চেপে ধরুন',
  'A voice note, hands-free: tap the mic once': 'ভয়েস নোট, হাত না লাগিয়ে: মাইক একবার চাপুন',
  'A photo or a paper, with a caption': 'ক্যাপশন সহ ছবি বা কাগজ',
  'Where your question stands: the line under the name':
    'আপনার প্রশ্ন কোথায় আছে: নামের নিচের লাইন',
  'If you get stuck, write in the chat': 'আটকে গেলে চ্যাটে লিখুন',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store থেকে ইনস্টল করুন, অ্যাপে আপনার পেট্রোল পাম্প রেজিস্টার করুন (নাম, মোবাইল, পাসওয়ার্ড, সাইটের ধরন, SAP কোড, শর্ত), অ্যাকাউন্ট সঙ্গে সঙ্গে না খুললে কী দেখবেন, লগইন করা, পাসওয়ার্ড ভুলে গেলে একটি কোড, আর নোটিফিকেশনের অনুমতি দেওয়া।',
  'Just three steps': 'মাত্র তিনটি ধাপ',
  'Install the app': 'অ্যাপ ইনস্টল করুন',
  'First time: register': 'প্রথমবার: রেজিস্টার করুন',
  'If the account does not open at once': 'অ্যাকাউন্ট সঙ্গে সঙ্গে না খুললে',
  'Already registered: sign in': 'আগে থেকে রেজিস্টার করা থাকলে: লগইন করুন',
  'Forgot your password?': 'পাসওয়ার্ড ভুলে গেছেন?',
  'Press Sign in': 'লগইন চাপুন',
  'Allow notifications': 'নোটিফিকেশন চালু করুন',
  'The app is running': 'অ্যাপ চালু হয়ে গেছে',
  'If you need help': 'সাহায্য লাগলে',
  'Send your last inspection report': 'আপনার শেষ পরিদর্শনের রিপোর্ট পাঠান',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL পেট্রোল পাম্প: লগইনের পর MDG চ্যাটে শেষ পরিদর্শনের রিপোর্ট চায়। কোন পাতা, ছবি বা PDF হিসেবে কীভাবে পাঠাবেন, ফেরত এলে কী করবেন, আর কেন এর পরেই শুধু সার্ভিস শুরু হয়',
  'After the HPCL login, MDG asks for the report': 'HPCL লগইনের পর MDG রিপোর্ট চায়',
  'The paper HPCL’s officer gave you': 'HPCL-এর অফিসার আপনাকে যে কাগজ দিয়েছেন',
  'The page with the date, time, meters and tanks': 'তারিখ, সময়, মিটার আর ট্যাঙ্ক সহ পাতাটি',
  'Send photo, or Choose file for a PDF': 'ছবি পাঠান, বা PDF-এর জন্য ফাইল বেছে নিন',
  'The whole page, a clear photo; + for more pages': 'পুরো পাতাটি, পরিষ্কার ছবি; আরও পাতার জন্য +',
  'Sent, MDG is checking': 'পাঠানো হয়েছে, MDG যাচাই করছে',
  'Not clear? Send it again, then Received': 'পরিষ্কার নয়? আবার পাঠান, তারপর পেয়েছি',
  'The services start only after the report': 'রিপোর্টের পরেই কেবল সার্ভিস শুরু হয়',
  'We remind you; ask anything in the chat': 'আমরা মনে করিয়ে দিই; চ্যাটে যা খুশি জিজ্ঞেস করুন',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG চ্যাটে Kavach কাজের ছবি চায়: ছবি পাঠান চাপুন, একটি পরিষ্কার ছবি তুলুন, MDG-র টিম তা যাচাই করে, আর কিছু বাদ থাকলে কারণ সহ ফেরত পাঠায়।',
  'MDG asks for the photo here': 'MDG ছবিটি এখানে চায়',
  'How to take a clear photo': 'পরিষ্কার ছবি কীভাবে তুলবেন',
  "MDG's team checks it": 'MDG-র টিম যাচাই করে',
  'If something is missing': 'কিছু বাদ থাকলে',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: পেট্রোল পাম্প খুলতে সাহায্য',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "পেট্রোল পাম্প করার পরিকল্পনা করছেন? অ্যাপ নেওয়া, 'আমি একটি পেট্রোল পাম্প খুলতে চাই' বেছে নেওয়া, ছোট ফর্ম, মাসে ₹199 + GST-এর প্ল্যান (পেমেন্টের তথ্য WhatsApp ও SMS-এ), চ্যাটে যেকোনো কিছু জিজ্ঞাসা করা, প্ল্যান পাতা, আর Dealer Kavach-এ চলে যাওয়া।",
  'Planning a petrol pump?': 'পেট্রোল পাম্প খোলার কথা ভাবছেন?',
  'Get the app': 'অ্যাপ নিন',
  'Choose on the first screen': 'প্রথম স্ক্রিনে বেছে নিন',
  'The short form': 'ছোট ফর্ম',
  'State, district and a few easy questions': 'রাজ্য, জেলা আর কয়েকটি সহজ প্রশ্ন',
  '₹199 + GST a month, details on WhatsApp and SMS':
    'মাসে ₹199 + GST, পেমেন্টের তথ্য আসে WhatsApp ও SMS-এ',
  'Get the payment details again': 'পেমেন্টের তথ্য আবার নিন',
  'Ask anything in the chat': 'চ্যাটে যা খুশি জিজ্ঞাসা করুন',
  'Answers based on the rule books': 'নিয়মের বইয়ের ভিত্তিতে উত্তর',
  'Hindi or English, any time': 'হিন্দি বা ইংরেজি, যখন খুশি',
  'Your plan page': 'আপনার প্ল্যান পাতা',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "পেট্রোল পাম্প করার পরিকল্পনা করছেন? 'আমি একটি পেট্রোল পাম্প খুলতে চাই' বেছে নেওয়া, ছোট ফর্ম, মাসে ₹199 + GST-এর প্ল্যান (পেমেন্টের তথ্য WhatsApp ও SMS-এ), চ্যাটে যেকোনো কিছু জিজ্ঞাসা করা, প্ল্যান পাতা, আর Dealer Kavach-এ চলে যাওয়া।",
  "The manager's first day": 'ম্যানেজারের প্রথম দিন',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'নতুন ম্যানেজারের জন্য: লগইন করুন (রেজিস্টার করবেন না), নিজের পাসওয়ার্ড, আজ পাতা, ম্যানেজার চ্যাট, রিপোর্ট বাটন, ছবি বা কাগজ পাঠানো, আর সেটিংস।',
  'Sign in (do not register)': 'লগইন করুন (রেজিস্টার করবেন না)',
  'Choose your own password': 'নিজের পাসওয়ার্ড বেছে নিন',
  'The Today page and the three buttons': 'Today পেজ আর তিনটি বোতাম',
  'Your one chat: the Manager chat': 'আপনার একটাই চ্যাট: ম্যানেজার চ্যাট',
  'When MDG asks for a photo or a paper': 'যখন MDG ছবি বা কাগজ চায়',
  'Settings: account, language, help videos': 'সেটিংস: অ্যাকাউন্ট, ভাষা, সহায়তা ভিডিও',
  'How to send MDG your papers and licences': 'MDG-কে কাগজপত্র আর লাইসেন্স কীভাবে পাঠাবেন',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG চ্যাটে কোনো কাগজ চায়: ছবি বা PDF পাঠান, আর কোনোটির মেয়াদ শেষ হওয়ার আগে MDG আপনাকে মনে করিয়ে দেয়',
  'MDG keeps your papers and licences': 'MDG আপনার কাগজপত্র আর লাইসেন্স রাখে',
  'We ask for a paper in the chat': 'আমরা চ্যাটে একটি কাগজ চাই',
  'Tap Send photo, take a clear photo': 'ছবি পাঠান চাপুন, একটি পরিষ্কার ছবি তুলুন',
  'Sent, then received': 'পাঠানো হয়েছে, তারপর পাওয়া গেছে',
  'Photo not clear? Send it again': 'ছবি পরিষ্কার নয়? আবার পাঠান',
  'We remind you before the date runs out': 'তারিখ শেষ হওয়ার আগে আমরা মনে করিয়ে দিই',
  'Any question, ask in chat': 'যেকোনো প্রশ্ন চ্যাটে জিজ্ঞাসা করুন',
  'Payments & receipts: your bills, receipts and GST invoices':
    'পেমেন্ট ও রসিদ: আপনার বিল, রসিদ ও GST ইনভয়েস',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'অ্যাপে আপনার বিল কোথায় আছে: সেটিংসে পেমেন্ট ও রসিদ (শুধু মালিকের জন্য), প্রতিটি বিল এখন কী অবস্থায় আছে, সম্পূর্ণ হয়ে যাওয়া বিলের রসিদ, আর তার GST ইনভয়েস খোলা ও ডাউনলোড করা।',
  'Settings → Payments & receipts (owner only)': 'সেটিংস → পেমেন্ট ও রসিদ (শুধু মালিকের জন্য)',
  'Your bills and where each one stands': 'আপনার বিল ও প্রতিটির অবস্থা',
  'Open a bill that is done: the receipt': 'সম্পূর্ণ হওয়া বিল খুলুন: রসিদ',
  'The GST invoice and Download': 'GST ইনভয়েস আর ডাউনলোড',
  'If the invoice says it is being prepared': "ইনভয়েসে 'তৈরি হচ্ছে' লেখা থাকলে",
  'Adding a warrior': 'যোদ্ধা যোগ করা',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'আপনার পাম্পে যাঁরা কাজ করেন (যোদ্ধারা), তাঁদের অ্যাপে যোগ করুন: একটি নাম লিখুন, ইচ্ছা হলে ফোন আর ভূমিকাও লিখুন, তারপর সেভ করুন',
  'Who the warriors are': 'যোদ্ধারা কারা',
  "Type the warrior's name": 'যোদ্ধার নাম লিখুন',
  'Phone and role (optional)': 'ফোন আর ভূমিকা (ইচ্ছামতো)',
  'Save the warrior': 'যোদ্ধাকে সেভ করুন',
  'The warrior is added': 'যোদ্ধা যোগ হয়ে গেছে',
  'Adding more warriors': 'আরও যোদ্ধা যোগ করা',
  'Giving staff points and submitting them': 'কর্মচারীদের পয়েন্ট দেওয়া আর জমা করা',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'যোদ্ধা ও পয়েন্ট অংশে কে কাজ করেছেন আর কী করেছেন তা বেছে নিন (প্রতিটি সারিতে পয়েন্ট দেওয়া আছে), তালিকায় যোগ করুন, তারপর কাগজের রেকর্ডের ছবি দিয়ে জমা দিন। জমা দিলে পয়েন্ট বোর্ডে যোগ হয়; জমা দেওয়া তালিকা অ্যাপে আর বদলানো যায় না।',
  'Give points: who did the work': 'পয়েন্ট দিন: কে কাজটা করেছেন',
  'Pick what they did, the points beside each': 'কী করেছেন বেছে নিন, পাশে পয়েন্ট দেওয়া আছে',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "যাঁরা কাজটা করেছেন সবাই, 'Other' কাজের বিবরণ, তালিকায় যোগ করুন",
  'Pending submission: the list waits': 'জমা বাকি: তালিকা অপেক্ষা করছে',
  'Final submit, with a photo of the paper record': 'চূড়ান্ত জমা, কাগজের রেকর্ডের ছবি সহ',
  'Points join the board once submitted': 'জমা হলে পয়েন্ট বোর্ডে যোগ হয়',
  'Why we need your login': 'আমাদের কেন আপনার লগইন লাগবে',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'বিলের ঠিকানা সেভ হতেই চ্যাটে যে লগইন বক্সটি আসে: দুটি পোর্টাল, SDMS ও IRAS-এর ইউজার আইডি ও পাসওয়ার্ড, আর সেটি কীভাবে নিরাপদে রাখা হয়।',
  'Both portal logins': 'দুই পোর্টালের লগইন',
  'What each portal holds': 'প্রতিটি পোর্টালে কী আছে',
  "MDG's team works for you": 'MDG টিম আপনার হয়ে কাজ করে',
  'Everything arrives in this chat': 'সব কিছু এই চ্যাটেই আসে',
  'Your password is kept safe': 'আপনার পাসওয়ার্ড নিরাপদে থাকে',
  'The login box': 'লগইন বক্স',
  'If you change the password': 'পাসওয়ার্ড বদলালে',
  'The portal login box for BPCL and HPCL pumps': 'BPCL ও HPCL পেট্রোল পাম্পের পোর্টাল লগইন বক্স',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'বিলের ঠিক পরে চ্যাটে যে বক্স আসে: BPCL পেট্রোল পাম্পের জন্য BPCL পোর্টাল ও BROMA/eConnect, HPCL পেট্রোল পাম্পের জন্য HPCL পোর্টাল; সেটি পূরণ করা, সেভ করা, আর পাসওয়ার্ড বদলালে কী করবেন।',
  'Right after the bill, the box arrives in the chat': 'বিলের ঠিক পরে চ্যাটে বক্স আসে',
  'Which portals: BPCL two, HPCL one': 'কোন পোর্টাল: BPCL দুটি, HPCL একটি',
  'Fill in the user ID and password, then Save': 'ইউজার আইডি ও পাসওয়ার্ড লিখুন, তারপর সেভ করুন',
  'Kept safe, never shown in the chat': 'নিরাপদে রাখা হয়, চ্যাটে কখনও দেখানো হয় না',
  'All logins in: the strip moves on': 'সব লগইন দেওয়া হলে: স্ট্রিপ এগিয়ে যায়',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL পাম্প: তারপর শেষ পরিদর্শন রিপোর্টের একটি ছবি',
  'Password changed? Press Change': 'পাসওয়ার্ড বদলেছেন? বদলান চাপুন',
  'Settings: profile, password, language and log out':
    'সেটিংস: প্রোফাইল, পাসওয়ার্ড, ভাষা ও লগ আউট',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'সেটিংসে কী কী আছে আর কীভাবে ব্যবহার করবেন: আপনার প্রোফাইল, পাসওয়ার্ড বদলানো, ভাষা বদলানো, নোটিফিকেশনের সারি (চালু, বন্ধ, এখনও চালু করা হয়নি), একাধিক পেট্রোল পাম্প থাকলে পাম্প বদলানো, আর লগ আউট করা।',
  'Open Settings and see your profile': 'সেটিংস খুলুন আর আপনার প্রোফাইল দেখুন',
  'Change your password: Account': 'পাসওয়ার্ড বদলান: অ্যাকাউন্ট',
  'Change the language': 'ভাষা বদলান',
  'The notifications row': 'নোটিফিকেশন সারি',
  'More than one pump: Switch pump': 'একাধিক পেট্রোল পাম্প: Switch pump',
  'Log out': 'লগ আউট',
  'Your setup, step by step': 'আপনার সেটআপ, ধাপে ধাপে',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'এই চ্যাটে সেটআপের পাঁচটি ধাপ: কোম্পানি, বিলের ঠিকানা, পেমেন্ট, লগইন, শুরু। বিলের ঠিকানা সেভ হলেই বিল আসে, আর পেমেন্টের জন্য কিছু আটকে থাকে না: লগইনের ধাপ সঙ্গে সঙ্গে খুলে যায়। আটকে গেছেন? আমাদের টিম ফোনে আপনার সঙ্গে ধাপটি পূরণ করে দেয়।',
  'You are registered': 'আপনি নিবন্ধিত',
  'The strip at the top': 'উপরের স্ট্রিপ',
  'Step 1: Company': 'ধাপ 1: কোম্পানি',
  'Step 2: Bill address': 'ধাপ 2: বিলের ঠিকানা',
  'Step 3: Payment': 'ধাপ 3: পেমেন্ট',
  'Step 4: Logins': 'ধাপ 4: লগইন',
  'Last step: Start': 'শেষ ধাপ: শুরু',
  'If a step waits or you get stuck': 'কোনো ধাপ আটকে থাকলে বা আপনি আটকে গেলে',
  'Credit & DOD: how much to deposit, and by when': 'ক্রেডিট ও DOD: কত জমা দেবেন, আর কবের মধ্যে',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'কত জমা দিতে হবে আর কবের মধ্যে: আজ পাতার বাকির টাইল, তারপর পরিমাণ, তারিখ, আর কত দিন আছে এবং ক্রেডিট লিমিটের রিং সহ রিপোর্ট।',
  'How much to deposit, and by when': 'কত জমা দেবেন, আর কবের মধ্যে',
  'The amount, the date, the days left': 'পরিমাণ, তারিখ, আর কত দিন আছে',
  'Your credit limit: used and left': 'আপনার ক্রেডিট লিমিট: ব্যবহার হয়েছে ও রয়েছে',
  'Nothing to work out': 'কিছু হিসাব করতে হবে না',
  'To start: your SDMS login': 'শুরু করতে: আপনার SDMS লগইন',
  'Ask it like this': 'এভাবে জিজ্ঞাসা করুন',
  'Daily Sales Report (DSR)': 'দৈনিক বিক্রির রিপোর্ট (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'দৈনিক বিক্রির রিপোর্ট (DSR): Today পেজের বিক্রির টাইল, অ্যাপে খোলা রিপোর্ট (বিক্রি, স্টক, প্রাপ্তি, রেজিস্টারের নিজের টেবিল), চ্যাটের রিপোর্ট বোতাম, আর চ্যাটে কী জিজ্ঞাসা করতে পারেন।',
  'The sales tile on Today': 'Today-র বিক্রির টাইল',
  'The report: sales, stock, received': 'রিপোর্ট: বিক্রি, স্টক, প্রাপ্তি',
  "The register's own table": 'রেজিস্টারের নিজের টেবিল',
  'The report button in the chat': 'চ্যাটের রিপোর্ট বোতাম',
  'The team does the rest': 'বাকি সব টিম করে দেয়',
  'Fuel orders from the chat': 'চ্যাট থেকে জ্বালানি অর্ডার',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'চ্যাটে ট্যাঙ্কার লোডের অর্ডার দিন আর বাতিল করুন: যা বাকি শুধু সেটুকুই আমরা জিজ্ঞাসা করি, পুরো অর্ডারটা আপনাকে লিখে শোনাই, আর আপনার হ্যাঁ ছাড়া কিছুই দিই না।',
  'Order in the chat': 'চ্যাটেই অর্ডার',
  'We ask only what is missing': 'যা নেই শুধু তাই জিজ্ঞাসা করি',
  'Your own tanker or a hired one': 'নিজের ট্যাঙ্কার বা ভাড়ার',
  'The whole order is written back to you': 'পুরো অর্ডার আপনাকে লিখে জানানো হয়',
  'Nothing is placed without your yes': 'আপনার হ্যাঁ ছাড়া কিছু অর্ডার হয় না',
  'After the yes': 'হ্যাঁ বলার পর',
  'When a load is already in': 'যখন লোড এসে গেছে',
  'The tanker number comes to the chat': 'ট্যাঙ্কারের নম্বর চ্যাটে আসে',
  'Cancelling, the same way': 'বাতিল করাও একই ভাবে',
  'If the order is refused': 'অর্ডার না নিলে',
  'Say it like this': 'এভাবে বলুন',
  'Load planner': 'লোড প্ল্যানার',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'পরের ট্যাঙ্কার কখন অর্ডার করবেন: আজ পাতা ও চ্যাটের বাটন থেকে পরের ট্যাঙ্কারের রিপোর্ট, আজ অর্ডার দিতে হবে কি না, কোন জ্বালানি আর প্রতিটি চেম্বারে কতটা যাবে, আগামী দিনগুলোর পরিকল্পনা, আর চ্যাটে জিজ্ঞাসা করা।',
  'When to order the next tanker': 'পরের ট্যাঙ্কার কখন অর্ডার করবেন',
  'It goes with the daily sales report': 'এটা দৈনিক বিক্রির রিপোর্টের সঙ্গে আসে',
  'Order today or not': 'আজ অর্ডার দেবেন কি না',
  'Which fuel in each compartment': 'প্রতিটি খোপে কোন জ্বালানি',
  'The plan for the coming days': 'আগামী দিনগুলোর পরিকল্পনা',
  'Order by it': 'এটা দেখে অর্ডার করুন',
  'Stock in your tanks': 'আপনার ট্যাঙ্কের স্টক',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'একটি নতুন সার্ভিস: আপনার ট্যাঙ্কে কত জ্বালানি আছে জিজ্ঞাসা করুন। চ্যাটে ট্যাঙ্ক স্টকের বোতাম, প্রতিটি ট্যাঙ্কের জ্বালানি ও জলের রিপোর্ট, রিডিংয়ের সময়, আর মালিক ও ম্যানেজার দুজনেই জিজ্ঞাসা করতে পারেন।',
  'New: stock in your tanks': 'নতুন: আপনার ট্যাঙ্কের স্টক',
  'Ask in your own words': 'নিজের কথায় জিজ্ঞাসা করুন',
  'Each tank, the water and the total': 'প্রতিটি ট্যাঙ্ক, জল আর মোট',
  'The time of the reading': 'রিডিংয়ের সময়',
  'Owners and the manager': 'মালিক ও ম্যানেজার',
  'RO supply status': 'RO সরবরাহের অবস্থা',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'আপনার পেট্রোল পাম্পে সরবরাহ চালু আছে কি না: Today-তে Needs a look কার্ড, অবস্থা ও গেট সহ রিপোর্ট, কী বাকি আর কী করতে হবে, যা ঠিক আছে তাতে টিক, আর চ্যাটে জিজ্ঞাসা করা।',
  'Is supply open or not': 'সরবরাহ চালু আছে কি না',
  'It goes with the tank water checks': 'এটা ট্যাঙ্কের জল যাচাইয়ের সঙ্গে আসে',
  'The report: the state at the top': 'রিপোর্ট: ওপরে অবস্থা',
  'What is pending and what to do': 'কী বাকি আর কী করতে হবে',
  'What is fine has a tick': 'যা ঠিক আছে তাতে টিক',
  'Tank water checks': 'ট্যাঙ্কের জল যাচাই',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ট্যাঙ্কে জল যাচাই: প্রতিটি যাচাইয়ের নিজের সময় আছে আর আমাদের টিম ঠিক সময়ে তা জমা দেয়; আজ পাতার জলের টাইল, পুরো দিনের রিপোর্ট (নথিভুক্ত হয়েছে বা বাদ গেছে), পোর্টালের লগইন, আর চ্যাটে জিজ্ঞাসা করা।',
  'Every check has its own time': 'প্রতিটি যাচাইয়ের নিজের সময়',
  'Our team files it on time': 'আমাদের টিম ঠিক সময়ে জমা দেয়',
  'The water tile on Today': 'Today-তে জলের টাইল',
  "The report: the day's record": 'রিপোর্ট: দিনের রেকর্ড',
  'What it needs: the SDMS login': 'কী লাগবে: SDMS লগইন',
  'Reading your stock variation sheet': 'আপনার স্টক ভেরিয়েশন শিট পড়া',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'দৈনিক রিপোর্টের সঙ্গে আসা স্টকের পার্থক্যের রিপোর্ট পড়া: কোন জ্বালানি কম বা ঠিক আছে, অনুমোদিত সীমার বার আর আপনি কোথায় আছেন, মাইনাস ও প্লাস, আর সীমার বাইরে গেলে কী করবেন।',
  'The stock difference report': 'স্টকের গরমিলের রিপোর্ট',
  'On top: which fuel, and the mark': 'ওপরে: কোন জ্বালানি আর চিহ্ন',
  'The bar: the permitted band and where you are': 'বার: অনুমোদিত সীমা আর আপনি কোথায় আছেন',
  'Minus is short, plus is over': 'মাইনাস মানে কম, প্লাস মানে বেশি',
  'What to do when it is outside the limit': 'সীমার বাইরে গেলে কী করবেন',
  'Tell the team in the chat': 'চ্যাটে টিমকে জানান',
  'Do not stay quiet': 'চুপ করে থাকবেন না',
  'What MDG does for your pump': 'MDG আপনার পেট্রোল পাম্পের জন্য কী করে',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG টিম পেট্রোল পাম্পের জন্য প্রতিদিন কী করে, এক নজরে: বিক্রির রিপোর্ট ও স্টকের পার্থক্য, ক্রেডিট ও DOD, জল যাচাই, ট্যাঙ্কার, সরবরাহ, কাগজপত্র ও লাইসেন্সের রিমাইন্ডার, Kavach যাচাই। সবই আজ পাতায়, রিপোর্ট বাটনে আর চ্যাটে।',
  "MDG's team does the daily work": 'MDG টিম দৈনিক কাজ করে',
  'Everything comes to you': 'সবকিছু আপনার কাছে আসে',
  'The sales report and the stock difference': 'বিক্রির রিপোর্ট আর স্টকের গরমিল',
  'Water checks, on time': 'জলের যাচাই, ঠিক সময়ে',
  'Tankers: the plan and the density': 'ট্যাঙ্কার: পরিকল্পনা আর ঘনত্ব',
  'Whether supply is open': 'সরবরাহ চালু আছে কি না',
  'Papers, licences and Kavach': 'কাগজপত্র, লাইসেন্স আর Kavach',
  'Ask anything': 'যা খুশি জিজ্ঞাসা করুন',
  "What's new in the app": 'অ্যাপে নতুন কী',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'অ্যাপ এখন Today-তে খোলে: আপনার কাজ, যা দেখা দরকার, আজ আপনার পেট্রোল পাম্প। চ্যাটে একটি রিপোর্ট বোতাম যা অ্যাপের ভেতরেই রিপোর্ট খোলে, Share আর Close, আর নিচে তিনটি ট্যাব: Today, Chats, Reports।',
  'Your work, one at a time': 'আপনার কাজ, একটি একটি করে',
  'Needs a look': 'যা দেখা দরকার',
  'Your pump today': 'আজ আপনার পেট্রোল পাম্প',
  'The sales report table': 'বিক্রির রিপোর্টের টেবিল',
  'The three tabs': 'তিনটি ট্যাব',
  'The letterhead for the letter of authorization': 'অনুমোদনপত্রের জন্য লেটারহেড',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'প্রতিটি ওয়ার্ক পারমিটের সঙ্গে যে অনুমোদনপত্র লাগে, MDG তা লিখে জমা দেয়; আপনাকে কিছুই সই করতে হয় না। প্রথমবার লেটারহেড বেছে নিন: আপনার নিজের ফাঁকা কাগজের ছবি, অথবা MDG-এর নিজেরটি। আপনি একবারই বেছে নেন।',
  'MDG writes the letter, you sign nothing': 'MDG চিঠি লেখে, আপনাকে কিছু সই করতে হয় না',
  'Choose the letterhead, once': 'একবার লেটারহেড বেছে নিন',
  'A photo of your own letterhead': 'আপনার নিজের লেটারহেডের ছবি',
  "MDG's letterhead": 'MDG-র লেটারহেড',
  'You choose only once': 'বেছে নিতে হয় শুধু একবার',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. চিঠিটি ডাউনলোড করে প্রিন্ট করুন।\n2. সই করুন আর আপনার স্ট্যাম্প লাগান।\n3. নিচের বোতাম চেপে সই করা চিঠির একটি ছবি বা স্ক্যান এখানে পাঠান।\nপ্রিন্টার নেই? এখানে উত্তর দিন, আমাদের টিম সাহায্য করবে।',
  'the last check before pressing Submit did not allow it':
    'জমা দেওয়ার আগের শেষ যাচাইয়ে এটি অনুমোদিত হয়নি',
  'This outlet is not active any more.': 'এই পেট্রোল পাম্প আর চালু নেই।',
  'This account is no longer active.': 'এই অ্যাকাউন্ট আর চালু নেই।',
  'That report just changed. Try again.': 'ওই রিপোর্ট এইমাত্র বদলে গেছে। আবার চেষ্টা করুন।',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'এখন পূরণ করার কিছু নেই: মাস বদলে গেছে আর মোট হিসাবে পুরো মাস ধরা আছে।',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: মাসের 1 তারিখ থেকে {days} তারিখ পর্যন্ত বিক্রি হওয়া লিটার 0 থেকে {max}-এর মধ্যে একটি সংখ্যায় দিন।',
  'The figure could not be saved to the DSR settings.': 'এই সংখ্যা DSR সেটিংসে সংরক্ষণ করা যায়নি।',
  'That DU has nothing pending any more.': 'ওই DU-র আর কিছু বাকি নেই।',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'এখন IndianOil-এ জমা দেওয়া হচ্ছে। এক মিনিট অপেক্ষা করুন।',
  'Press “Do it for me” first.': 'আগে “আমার হয়ে করে দিন” বোতামটি চাপুন।',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'এই পেট্রোল পাম্পের জন্য আমাদের কাছে এখনও ক্যালিব্রেশন সার্টিফিকেট নেই। সেটি আপলোড করুন, অথবা eMaaptaul থেকে নিয়ে আসুন।',
  'Something is still missing. Fill every step first.':
    'এখনও কিছু বাকি আছে। আগে প্রতিটি ধাপ পূরণ করুন।',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ইভেন্ট {id}-এর OTP-র তারিখ পোর্টাল থেকে পড়া যায়নি, তাই ক্যালিব্রেশনের তারিখ জানা নেই। MDG-র টিম এটা দেখবে।',
  'That file was not uploaded for this outlet. Upload it again.':
    'ওই ফাইল এই পেট্রোল পাম্পের জন্য আপলোড করা হয়নি। আবার আপলোড করুন।',
  'The upload did not arrive. Upload the file again.': 'আপলোড পৌঁছায়নি। ফাইলটি আবার আপলোড করুন।',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP acknowledgement সার্ভিস এই পেট্রোল পাম্পে যুক্ত নেই।',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'DU OTP acknowledgement সার্ভিস এই পেট্রোল পাম্পের জন্য থামানো আছে।',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ড্রিল শুধু আজ বা গতকালের জন্য নথিভুক্ত করা যায়। দিনটি আবার বেছে নিন।',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'আজকের ড্রিল নথিভুক্ত করতে এখনও বেশ সকাল। গতকাল বেছে নিন, অথবা সকাল 10টার পরে আবার চেষ্টা করুন।',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'ওই ছবি 5 MB-এর চেয়ে বড়, যা IndianOil-এর পোর্টাল নেয় না। ছোট ছবি পাঠান।',
  'That file is not a picture. Send a photo of the drill.':
    'ওই ফাইল কোনো ছবি নয়। ড্রিলের একটি ছবি পাঠান।',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ওই ফাইল JPEG, PNG বা WebP ছবি নয়। ড্রিলের একটি ছবি পাঠান।',
  'A mock drill report is already open for this outlet.':
    'এই পেট্রোল পাম্পের জন্য একটি মক ড্রিল রিপোর্ট আগে থেকেই খোলা আছে।',
  'There is no mock drill report open. Start one first.':
    'কোনো মক ড্রিল রিপোর্ট খোলা নেই। আগে একটি শুরু করুন।',
  'There is no mock drill report open.': 'কোনো মক ড্রিল রিপোর্ট খোলা নেই।',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'এখন IndianOil-এর পোর্টালে জমা হচ্ছে। এক মিনিট অপেক্ষা করুন।',
  'That report has already been sent. It cannot be changed now.':
    'ওই রিপোর্ট আগেই পাঠানো হয়ে গেছে। এখন আর বদলানো যাবে না।',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil-এ ফিল্ড অফিসারের অনুমোদনের অপেক্ষায় একটি মক ড্রিল রিপোর্ট আগে থেকেই আছে, তাই আরেকটি এখন জমা দেওয়া যাচ্ছে না। আমরা আবার যাচাই করছি; কয়েক মিনিট পরে চেষ্টা করুন।',
  'The mock drill service is not switched on for this outlet.':
    'এই পেট্রোল পাম্পে মক ড্রিল সেবা চালু করা নেই।',
  'The mock drill service is not attached to this outlet.':
    'এই পেট্রোল পাম্পে মক ড্রিল সেবা যুক্ত করা নেই।',
  'The mock drill service is paused for this outlet.':
    'এই পেট্রোল পাম্পের মক ড্রিল সেবা থামানো আছে।',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'এই পেট্রোল পাম্পের জন্য এখনও কোনো মক ড্রিল অনুমোদিত হয়নি। নতুন একটি শুরু করুন।',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'এই রিপোর্টে আগের ড্রিলটিই ব্যবহার হচ্ছে। অন্য জরুরি অবস্থা বেছে নিতে “নতুন ধরনের ড্রিল” বেছে নিন।',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'এই রিপোর্টে আগের ড্রিলের ছবিগুলোই ব্যবহার হচ্ছে। নতুন ছবি পাঠাতে “নতুন ধরনের ড্রিল” বেছে নিন।',
  'Pick which emergency you practised first.': 'আগে কোন জরুরি অবস্থার মহড়া দিয়েছেন তা বেছে নিন।',
  'Send both photos of the drill first ({n} are needed).':
    'আগে ড্রিলের দুটি ছবিই পাঠান ({n}টি দরকার)।',
  'Say which day you did the drill first (today or yesterday).':
    'আগে বলুন কোন দিন ড্রিল করেছেন (আজ বা গতকাল)।',
  'The scenario and both photos are needed first.': 'আগে পরিস্থিতি আর দুটি ছবিই দরকার।',
  'The approved drill is gone. Start a new one.': 'অনুমোদিত ড্রিলটি আর নেই। নতুন একটি শুরু করুন।',
  'There is no step before this one.': 'এর আগে কোনো ধাপ নেই।',
  'That work permit is not here': 'ওই ওয়ার্ক পারমিট এখানে নেই',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG এখন এই পেট্রোল পাম্পের জন্য ওয়ার্ক পারমিট ইস্যু করতে পারছে না (সার্ভিস থামানো আছে বা SDMS লগইন কাজ করছে না)। দয়া করে SDMS-এ নিজেই ইস্যু করুন, অথবা এই চ্যাটে MDG-র টিমকে বলুন।',
  'Finish the permit you are already filling in first.': 'আগে যে পারমিটটি ভরছেন সেটা শেষ করুন।',
  'No such file': 'এমন কোনো ফাইল নেই',
  'No such complaint': 'এমন কোনো অভিযোগ নেই',
  'This one is not yours to answer': 'এটির উত্তর দেওয়া আপনার কাজ নয়',
  'That is not one of the choices': 'এটি বিকল্পগুলোর মধ্যে নেই',
  'Tell me what is still wrong': 'আমাদের বলুন কী এখনও ঠিক হয়নি',
  'Pick one': 'একটি বেছে নিন',
  'That does not fit the question': 'এটি প্রশ্নের সঙ্গে মেলে না',
  'Pick one of the buttons': 'একটি বোতাম বেছে নিন',
  'That is not in the summary': 'এটি সারাংশে নেই',
  'It is not on the portal yet': 'এটি এখনও পোর্টালে নেই',
  'I could not read that day': 'ওই দিনটি আমি পড়তে পারিনি',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ফাঁকা রাখা যাবে না। একটি উত্তর বেছে নিন।',
  '"{name}" — pick a state from the list.': '"{name}" — তালিকা থেকে একটি রাজ্য বেছে নিন।',
  '"{name}" — pick one of the choices.': '"{name}" — বিকল্পগুলোর একটি বেছে নিন।',
  '"{name}" — write an answer.': '"{name}" — একটি উত্তর লিখুন।',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — দয়া করে {max}টি অক্ষর বা তার কম রাখুন।',
  '"{name}" — write a number.': '"{name}" — একটি সংখ্যা লিখুন।',
  '"{name}" — the number cannot be less than {min}.':
    '"{name}" — সংখ্যাটি {min}-এর কম হতে পারবে না।',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — সংখ্যাটি {max}-এর বেশি হতে পারবে না।',
  '"{name}" — answer yes or no.': '"{name}" — হ্যাঁ বা না বলুন।',
  '"{name}" — pick a real date.': '"{name}" — একটি সঠিক তারিখ বেছে নিন।',
  '"{name}" cannot be answered here.': '"{name}"-এর উত্তর এখানে দেওয়া যাবে না।',
  'One of these questions is not on the form any more. Please open the form again.':
    'এই প্রশ্নগুলোর একটি আর ফর্মে নেই। দয়া করে ফর্মটি আবার খুলুন।',
  '{0} tank gave no reading and is not counted':
    '{0}টি ট্যাঙ্ক কোনো রিডিং দেয়নি, গণনায় ধরা হয়নি',
  '{0} tanks gave no reading and are not counted':
    '{0}টি ট্যাঙ্ক কোনো রিডিং দেয়নি, গণনায় ধরা হয়নি',
  'Complaint filed, number {0}.': 'অভিযোগ নথিভুক্ত হয়েছে, নম্বর {0}।',
  'Complaint filed.': 'অভিযোগ নথিভুক্ত হয়েছে।',
  'Complaint filed again, new number {0}.': 'অভিযোগ আবার নথিভুক্ত হয়েছে, নতুন নম্বর {0}।',
  'Complaint filed again.': 'অভিযোগ আবার নথিভুক্ত হয়েছে।',
  'Complaint filed ({0})': 'অভিযোগ নথিভুক্ত হয়েছে ({0})',
  'Engineer {0} ({1}) is on it.': 'ইঞ্জিনিয়ার {0} ({1}) কাজ করছেন।',
  'Engineer {0} is on it.': 'ইঞ্জিনিয়ার {0} কাজ করছেন।',
  'He is expected within {0} hours.': '{0} ঘণ্টার মধ্যে তিনি পৌঁছাবেন বলে আশা করা হচ্ছে।',
  "Your Dealer's Kavach bill was due on {0}.":
    'আপনার Dealer Kavach-এর বিলের পেমেন্ট {0}-এর মধ্যে দেওয়ার কথা ছিল।',
  'Tanker number now: {0} (was {1})': 'ট্যাঙ্কার নম্বর এখন: {0} (আগে ছিল {1})',
  'Tanker number now: {0}': 'ট্যাঙ্কার নম্বর এখন: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ট্যাঙ্কার {0}-এর অ্যাকনলেজমেন্ট আমরা আপনার হয়ে ভরে দিয়েছি। গাড়ির অবস্থা {1} লেখা হয়েছে; আমরা গাড়িটি পরিদর্শন করিনি।',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ট্যাঙ্কার {0}-এর ({1}টি ইনভয়েস) অ্যাকনলেজমেন্ট আমরা আপনার হয়ে ভরে দিয়েছি। গাড়ির অবস্থা {2} লেখা হয়েছে; আমরা গাড়িটি পরিদর্শন করিনি।',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ট্যাঙ্কারের অ্যাকনলেজমেন্ট আমরা আপনার হয়ে ভরে দিয়েছি। গাড়ির অবস্থা {0} লেখা হয়েছে; আমরা গাড়িটি পরিদর্শন করিনি।',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ট্যাঙ্কারের ({0}টি ইনভয়েস) অ্যাকনলেজমেন্ট আমরা আপনার হয়ে ভরে দিয়েছি। গাড়ির অবস্থা {1} লেখা হয়েছে; আমরা গাড়িটি পরিদর্শন করিনি।',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'দয়া করে লক্ষ্য করুন: পোর্টালে ঘাটতি দেখাচ্ছে। আমরা কোনো ক্লেম জমা দিইনি; কিছু বদলাতে চাইলে দয়া করে আপনার IndianOil সেলস অফিসারের সঙ্গে কথা বলুন।',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil-এর পোর্টালে {0}টি DU OTP অ্যাকনলেজমেন্ট বাকি আছে:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil-এর পোর্টালে একটি DU OTP অ্যাকনলেজমেন্ট বাকি আছে:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, নজল {1} — {2}',
  'Tank {0}': 'ট্যাঙ্ক {0}',
  '{0} total ({1} tanks)': 'মোট {0} ({1}টি ট্যাঙ্ক)',
  'Read at {0}': '{0}-এ পড়া হয়েছে',
  '{0} of {1} windows recorded': '{1}টির মধ্যে {0}টি সময়ের তথ্য নথিভুক্ত হয়েছে',
  '{0} to {1}': '{0} থেকে {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}বাষ্পীভবন ও হ্যান্ডলিং বিক্রির উপর ({1} L)',
  'Stock at 6 AM, {0}': 'সকাল 6টার স্টক, {0}',
  'Tanker {0}': 'ট্যাঙ্কার {0}',
  'Order on {0}': '{0} তারিখে অর্ডার',
  'Unload on {0}': '{0} তারিখে আনলোড',
  'Orders for the next {0} days': 'আগামী {0} দিনের অর্ডার',
  'Deposit {0} before ordering': 'অর্ডার করার আগে {0} জমা করুন',
  'Credit covers this tanker ({0} available)': 'এই ট্যাঙ্কারের জন্য ক্রেডিট যথেষ্ট ({0} আছে)',
  '{0} of {1} · full list in the app': '{1}টির মধ্যে {0}টি · পুরো তালিকা অ্যাপে আছে',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1}টির মধ্যে সবচেয়ে নতুন {0}টি দেখানো হচ্ছে — নিচের মোট হিসাবে {1}টিই ধরা আছে',
  'Charged, of these {0}': 'চার্জ করা হয়েছে, এর মধ্যে {0}',
  'Paid to you, of these {0}': 'আপনাকে দেওয়া হয়েছে, এর মধ্যে {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    'পোর্টাল থেকে {0}টি অবস্থা পড়া যায়নি — দয়া করে সেগুলো সরাসরি যাচাই করুন।',
  'Short: {0} L': 'ঘাটতি: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: মোট ঘাটতি {1} L · ক্লেমের ঘাটতি {2} L',
  'and {0} more — see the app': 'আরও {0}টি আছে — অ্যাপে দেখুন',
  '{0} items': '{0}টি আইটেম',
  '{0} items pending': '{0}টি আইটেম বাকি',
  '{0} acknowledgements': '{0}টি অ্যাকনলেজমেন্ট',
  'Order {0} is cancelled on the portal.': 'পোর্টালে অর্ডার {0} বাতিল হয়েছে।',
  'Your order is cancelled on the portal.': 'পোর্টালে আপনার অর্ডার বাতিল হয়েছে।',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'অর্ডার {0}-এর জন্য বাতিল বোতাম চাপা হয়েছিল, কিন্তু পোর্টালের উত্তর পড়া যায়নি। আমরা অর্ডারের তালিকা দেখে আপনাকে জানাব।',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'আপনার অর্ডারের জন্য বাতিল বোতাম চাপা হয়েছিল, কিন্তু পোর্টালের উত্তর পড়া যায়নি। আমরা অর্ডারের তালিকা দেখে আপনাকে জানাব।',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'অর্ডার {0} বাতিল হয়নি — 30 মিনিটের মধ্যে পোর্টালে পৌঁছানো যায়নি।',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'আপনার অর্ডার বাতিল হয়নি — 30 মিনিটের মধ্যে পোর্টালে পৌঁছানো যায়নি।',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'অর্ডার {0} আর IndianOil-এর অর্ডারের তালিকায় নেই, তাই বাতিল করার মতো কিছু নেই। আমরা কিছু বদলাইনি।',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'আপনার অর্ডার আর IndianOil-এর অর্ডারের তালিকায় নেই, তাই বাতিল করার মতো কিছু নেই। আমরা কিছু বদলাইনি।',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'অর্ডার {0} বাতিল হয়নি — পোর্টাল বাতিল করার সুযোগ দেয়নি, অথবা বেছে নেওয়ার মতো কোনো কারণ দেখায়নি। কিছুই বদলায়নি।',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'আপনার অর্ডার বাতিল হয়নি — পোর্টাল বাতিল করার সুযোগ দেয়নি, অথবা বেছে নেওয়ার মতো কোনো কারণ দেখায়নি। কিছুই বদলায়নি।',
  'IndianOil has stopped your supply until it is submitted.':
    'জমা না দেওয়া পর্যন্ত IndianOil আপনার সাপ্লাই বন্ধ করে দিয়েছে।',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'এটি শীঘ্রই জমা দিতে হবে, নইলে IndianOil আপনার সরবরাহ বন্ধ করে দিতে পারে।',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'আমরা আপনার হয়ে এটি জমা দেব। নিচে “আমার হয়ে করে দিন” চাপুন আর যা চাওয়া হয়েছে তা পাঠান।',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'আমরা IndianOil-এ DU OTP অ্যাকনলেজমেন্ট জমা দিয়েছি:',
  'Settings, then Your team': 'সেটিংস, তারপর আপনার টিম',
  'When the pump opens: Dealer Kavach': 'পেট্রোল পাম্প খোলার সময়: Dealer Kavach',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: নজলের কর্মচারী যোগ করুন',
  'Add a nozzle man': 'নজলের কর্মচারী যোগ করুন',
  'Menu, then Staff': 'মেনু, তারপর কর্মচারী',
  'New person: name and role': 'নতুন ব্যক্তি: নাম ও ভূমিকা',
  'Signing in on the pump phone': 'পেট্রোল পাম্পের ফোনে সাইন ইন করা',
  'His own phone: send him the steps': 'তার নিজের ফোন: তাকে ধাপগুলো পাঠান',
  'On his phone: add it to the pump': 'তার ফোনে: পেট্রোল পাম্পে যোগ করুন',
  'Switch off one who leaves': 'যে চলে যাচ্ছে তাকে বন্ধ করুন',
  'After switching off': 'বন্ধ করার পরে',
  'His name on every fill': 'প্রতিটি ফিলে তার নাম',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: বিলের লেটারহেড, আর কটা পর্যন্ত একটি বিল চলে',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"পাম্পের বিবরণ"-এ দুটি লোগো, নামের নিচের লাইন আর বিলে ছাপা নম্বরগুলো যোগ করুন, অথবা ছাপা লেটারহেডের একটি ছবি দিন; "বিল বানান"-এ বেছে নিন কটা পর্যন্ত বিল চলবে।',
  'the bill’s letterhead, and till what time a bill runs':
    'বিলের লেটারহেড, আর কটা পর্যন্ত একটি বিল চলে',
  'The two logos': 'দুটি লোগো',
  'Name and numbers': 'নাম ও নম্বর',
  'Or a picture of the letterhead': 'অথবা লেটারহেডের ছবি',
  'Till what time': 'কটা পর্যন্ত',
  'The letterhead on the bill': 'বিলের লেটারহেড',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: প্রতিদিনের কাজ (ফিল, আলো, বিল, পেমেন্ট)',
  'the daily work (fills, lights, bills, payments)': 'প্রতিদিনের কাজ (ফিল, আলো, বিল, পেমেন্ট)',
  'At the nozzle': 'নজলে',
  'My fills today': 'আজ আমার ফিল',
  'The owner’s day': 'মালিকের দিন',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: সবুজ, লাল ও হলুদ কার্ড, আর ভুল ফিল ঠিক করা',
  'the green, red and amber card, and fixing a wrong fill':
    'সবুজ, লাল ও হলুদ কার্ড, আর ভুল ফিল ঠিক করা',
  'The green card': 'সবুজ কার্ড',
  'The red card': 'লাল কার্ড',
  'More than the credit left': 'ক্রেডিটে যা আছে তার চেয়ে বেশি',
  'A wrong fill': 'একটি ভুল ফিল',
  'Try again': 'আবার চেষ্টা করুন',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: নিজের ফোন দিয়ে পেট্রোল পাম্পে যোগ দিন (কোন বোতাম?)',
  'join a pump with your own phone (which button?)':
    'নিজের ফোন দিয়ে পেট্রোল পাম্পে যোগ দিন (কোন বোতাম?)',
  'The right button': 'সঠিক বোতাম',
  'The owner’s number': 'মালিকের নম্বর',
  'The code': 'কোড',
  'Tapped the wrong button?': 'ভুল বোতাম চেপেছেন?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: মালিক বানান, অথবা ম্যানেজারে নেমে আসুন',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump অ্যাপে একজন মালিক যে কাউকে মালিক বানাতে পারেন, অথবা একজন মালিককে ম্যানেজার বানাতে পারেন। প্রধান মালিক (যিনি পাম্প শুরু করেছেন) আগে অন্য মালিকের WhatsApp-এ কোড পাঠিয়ে সেই ভূমিকা তাঁর হাতে তুলে দেন, তারপর সরে দাঁড়াতে পারেন। ম্যানেজার আর নজল কর্মচারীরা এটা পারেন না।',
  'Make an owner, or step down': 'মালিক বানান, অথবা নেমে আসুন',
  'Menu, Staff, and Owner as the role': 'মেনু, কর্মচারী, আর ভূমিকা হিসেবে মালিক',
  'The app explains first, then Yes': 'অ্যাপ আগে বুঝিয়ে দেয়, তারপর হ্যাঁ',
  'Make another owner a manager': 'আরেকজন মালিককে ম্যানেজার বানান',
  'After he becomes a manager': 'সে ম্যানেজার হয়ে যাওয়ার পরে',
  'The primary owner hands over first': 'প্রধান মালিক আগে দায়িত্ব হস্তান্তর করেন',
  'Make another owner the primary': 'আরেকজন মালিককে প্রধান বানান',
  'Now your own name, then Manager': 'এবার আপনার নিজের নাম, তারপর ম্যানেজার',
  'Step down to manager yourself': 'নিজে ম্যানেজারে নেমে আসুন',
  'Only an owner decides': 'শুধু মালিকই ঠিক করেন',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: নতুন একজনকে ফোন দিন (মালিকের জন্য)',
  'give a new person a phone (for the owner)': 'নতুন একজনকে ফোন দিন (মালিকের জন্য)',
  'The Phones page': 'ফোনের পাতা',
  'Confirm your number first': 'আগে আপনার নম্বর নিশ্চিত করুন',
  'Send it to the new person': 'নতুন ব্যক্তিকে পাঠান',
  'Who gets the code': 'কে কোড পায়',
  'Switch a phone off': 'একটি ফোন বন্ধ করুন',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: কত বাকি, তা চাওয়া, বিল বানানো, পেমেন্ট লিখে রাখা',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"মোট বাকি" থেকে আজকের ক্রেডিট আর এই মাসের হিসাব দেখুন; ট্রান্সপোর্টারের পাতা থেকে WhatsApp-এ চান; "বিল বানান" দিয়ে নম্বর দেওয়া বিল বানিয়ে পাঠান; "টাকা পাওয়া গেছে" চেপে পাওয়া টাকা লিখে রাখুন।',
  'what is owed, asking for it, making a bill, recording a payment':
    'কত বাকি, তা চাওয়া, বিল বানানো, পেমেন্ট লিখে রাখা',
  'How much is owed': 'কত বাকি আছে',
  'Ask for the money': 'টাকা চান',
  'Make the bill': 'বিল বানান',
  'Money received': 'টাকা পাওয়া গেছে',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: পেট্রোল পাম্পের ব্যাংক অ্যাকাউন্ট (ব্যাংক আর শেষ চার সংখ্যা)',
  'the pump’s bank account (the bank and last four digits)':
    'পেট্রোল পাম্পের ব্যাংক অ্যাকাউন্ট (ব্যাংক আর শেষ চার সংখ্যা)',
  Why: 'কেন',
  'Pick the bank': 'ব্যাংক বেছে নিন',
  'The last four digits': 'শেষ চার সংখ্যা',
  Done: 'হয়ে গেছে',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: কার্ড মেশিন, যাতে কার্ডের টাকা ঠিক দিনে গোনা হয়',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'কার্ডের টাকা পরের দিন এক অঙ্কে ব্যাংকে পৌঁছায়; মেশিন যোগ করলে সেটি ঠিক দিনে গোনা হয়। মেশিনের নাম, মেশিনটি কার, কোন অ্যাকাউন্ট। Key যোগ করা Paytm বা PhonePe মেশিনে আর কিছু লাগে না; বাকিগুলোর জন্য রাতের স্লিপের একটি ছবি লাগে।',
  'the card machine, so card money counts on the right day':
    'কার্ড মেশিন, যাতে কার্ডের টাকা ঠিক দিনে গোনা হয়',
  'Three things': 'তিনটি জিনিস',
  'The night slip': 'রাতের স্লিপ',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: সকালের হিসাব (অনলাইনের টাকা আর ড্রয়ারের নগদ)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'সেটআপের পর প্রতি সকালে: গতকালের মোট অনলাইনের টাকা আর ড্রয়ারে যে নগদ থাকার কথা (জ্বালানি বিক্রি থেকে ক্রেডিট, ফ্লিট কার্ড আর অনলাইন বাদ দিয়ে)। টাকা আসার প্রতিটি পথ আলাদা করে দেখানো হয়; যে ব্যাংকের প্রতিদিনের লিংক নেই, সেই ব্যাংক গত মাসের স্টেটমেন্ট 7 তারিখের মধ্যে পাঠায়।',
  'the morning account (online money and drawer cash)':
    'সকালের হিসাব (অনলাইনের টাকা আর ড্রয়ারের নগদ)',
  'Setup finished': 'সেটআপ শেষ',
  'Yesterday’s online money': 'গতকালের অনলাইনের টাকা',
  'Cash in the drawer': 'ড্রয়ারে নগদ',
  'Where it came from': 'কোথা থেকে এসেছে',
  'Once a month': 'মাসে একবার',
  'Where to find it': 'কোথায় পাবেন',
  'Is it safe?': 'এটা কি নিরাপদ?',
  'What there is to do': 'কী করার আছে',
  Start: 'শুরু',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: প্রতিদিন সকালে নিজে নিজে ব্যাংক স্টেটমেন্ট',
  'the bank statement every morning, by itself': 'প্রতিদিন সকালে নিজে নিজে ব্যাংক স্টেটমেন্ট',
  'What it does': 'এটা কী করে',
  'Your bank’s way': 'আপনার ব্যাংকের নিয়ম',
  'The bank’s own page': 'ব্যাংকের নিজের পেজ',
  Approval: 'অনুমোদন',
  'Who it is for': 'এটা কার জন্য',
  'Where the key is': 'Key কোথায় আছে',
  'Enter it here': 'এখানে লিখুন',
  'The key is safe': 'Key নিরাপদ থাকে',
  'The check': 'যাচাই',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: কাউন্টারের ফোনে পেমেন্টের নোটিফিকেশন',
  'payment alerts on the counter phone': 'কাউন্টারের ফোনে পেমেন্টের নোটিফিকেশন',
  'Which phone': 'কোন ফোন',
  'Know this first': 'আগে এটা জেনে নিন',
  'What we read': 'আমরা কী পড়ি',
  'The phone’s settings': 'ফোনের সেটিংস',
  Battery: 'ব্যাটারি',
  'The one-rupee check': 'এক টাকার যাচাই',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: প্রাইমারি মালিক কে, আর অন্য কাউকে দায়িত্ব দেওয়া',
  'who the primary owner is, and handing it on':
    'প্রাইমারি মালিক কে, আর অন্য কাউকে দায়িত্ব দেওয়া',
  'Who the primary owner is': 'প্রাইমারি মালিক কে',
  'What does not change': 'যা বদলায় না',
  'Hand it to another owner': 'অন্য মালিকের হাতে দিন',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: সকালের রেট, আর সিগন্যাল না থাকলে',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'প্রতি সকালে আজকের রেট লিখুন (অথবা "গতকালের মতোই"); ফিলে টাকার অঙ্ক লিখুন, অ্যাপ নিজে লিটার হিসাব করে নেয়। অস্বাভাবিক রেট হলে সেটি নিয়ে জিজ্ঞেস করা হয়। সিগন্যাল না থাকলে ফিল ফোনেই থেকে যায় আর সিগন্যাল ফিরলে পাঠানো হয়।',
  'the morning rate, and when there is no signal': 'সকালের রেট, আর সিগন্যাল না থাকলে',
  'The morning rate': 'সকালের রেট',
  'Why the rate': 'রেট কেন',
  'No signal': 'সিগন্যাল নেই',
  'Signal is back': 'সিগন্যাল ফিরে এসেছে',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: আপনার পেট্রোল পাম্প শুরু করুন (প্রথম দিন)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'পেট্রোল পাম্প মালিকের প্রথম দিন: অ্যাপে আপনার পেট্রোল পাম্প শুরু করুন, WhatsApp কোড দিয়ে আপনার নম্বর নিশ্চিত করুন, তারপর জ্বালানি, পেট্রোল পাম্পের তথ্য, প্রথম ট্যাঙ্কার ট্রান্সপোর্টার, একজন নজল কর্মী আর পাম্পের ফোন বেছে নিন।',
  'start your pump (the first day)': 'আপনার পেট্রোল পাম্প শুরু করুন (প্রথম দিন)',
  'The first transporter': 'প্রথম ট্রান্সপোর্টার',
  'A nozzle man and phones': 'একজন নজল কর্মী আর ফোন',
  'A second pump’s link': 'দ্বিতীয় পেট্রোল পাম্পের লিংক',
  'Mobile and code': 'মোবাইল আর কোড',
  'You are in': 'আপনি ভেতরে ঢুকে গেছেন',
  'the pump’s link, the first time': 'পেট্রোল পাম্পের লিংক, প্রথমবার',
  'Open the link': 'লিংক খুলুন',
  'Confirm your mobile': 'আপনার মোবাইল নিশ্চিত করুন',
  'The pump’s terms': 'পাম্পের শর্ত',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: আপনার অ্যাকাউন্ট, বিল আর প্রত্যেকটি ফিল দেখুন',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'হোমে ক্রেডিটে যা আছে আর কত বাকি, তা দেখায়; "বিল"-এ পাম্পের বিল আর UPI-তে পেমেন্ট করার একটি বাটন আছে; "অ্যাকাউন্ট দেখুন" প্রতিটি ফিল তালিকায় দেখায়, আর একটি লাইনে জ্বালানি, লিটার, রেট, কখন আর কে ভরেছে তা দেখা যায়।',
  'read your account, the bill and every fill': 'আপনার অ্যাকাউন্ট, বিল আর প্রতিটি ভরা তথ্য পড়ুন',
  Home: 'হোম',
  'The bill': 'বিল',
  'The account': 'অ্যাকাউন্ট',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: আগে থেকে ট্রান্সপোর্টারের যা বাকি আছে তা লিখুন',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ট্রান্সপোর্টার যোগ করার সময় "আগে থেকে কি তার বাকি আছে?" প্রশ্নে হ্যাঁ বলুন আর কাগজের খাতা থেকে বাকির অঙ্কটা লিখুন; আগে যোগ করা ট্রান্সপোর্টারের জন্য তার পেজ → আরও → পুরনো বাকি যোগ করুন; শর্তে রাজি হওয়ার আগেই ট্রান্সপোর্টার অঙ্কটা দেখতে পান।',
  'enter what a transporter already owes from before':
    'আগে থেকে ট্রান্সপোর্টারের যা বাকি আছে তা লিখুন',
  'A new transporter': 'নতুন ট্রান্সপোর্টার',
  'Credit from before': 'আগের ধার',
  Added: 'যোগ হয়েছে',
  'A transporter added earlier': 'আগে যোগ করা ট্রান্সপোর্টার',
  'On the transporter’s phone': 'ট্রান্সপোর্টারের ফোনে',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ট্রান্সপোর্টারের মালিক সেটিংসে People খোলেন, একজন ম্যানেজার যোগ করেন আর WhatsApp-এ লিংক পাঠান (সে নিজের PIN বানায়), কাউকে বন্ধ করে দেন, আর Trucks-এ একসঙ্গে অনেক ট্রাকের নম্বর পেস্ট করেন।',
  'add a manager and trucks': 'ম্যানেজার আর ট্রাক যোগ করুন',
  People: 'লোকজন',
  'Name and role': 'নাম ও ভূমিকা',
  'Send the link': 'লিংক পাঠান',
  'Switching someone off': 'কাউকে বন্ধ করা',
  Trucks: 'ট্রাক',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: নিজে সাইন আপ করুন, পরে কোনো পেট্রোল পাম্প আপনাকে যোগ করবে',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'নিজের মোবাইল দিয়ে নিজেই সাইন আপ করুন: আপনার নম্বর, আপনার WhatsApp-এ আসা কোড, আপনার নাম আর PIN। কোনো পাম্প আপনার নম্বর যোগ করলে তার নাম অ্যাপে দেখা যায়: শর্ত পড়ুন আর "I agree" চাপুন।',
  'sign yourself up, a pump adds you later':
    'নিজে সাইন আপ করুন, পরে কোনো পেট্রোল পাম্প আপনাকে যোগ করবে',
  'Your mobile': 'আপনার মোবাইল',
  'Name and PIN': 'নাম ও PIN',
  'Waiting for a pump': 'পেট্রোল পাম্পের অপেক্ষায়',
  'A pump adds you': 'পেট্রোল পাম্প আপনাকে যোগ করে',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ট্রান্সপোর্টারের জন্য: পাম্পের লিংক থেকে প্রথমবার ঢোকা, প্রতিদিন সকালে অনুরোধ পাঠানো, "পাম্পে পৌঁছে গেছে" আর "ভরা হয়েছে", পাম্পের বিল ও অ্যাকাউন্ট, আর ট্রাক যোগ করা।',
  'a tour of the app': 'অ্যাপের পরিচিতি',
  'The first time': 'প্রথমবার',
  'The daily work': 'প্রতিদিনের কাজ',
  'Bills and the account': 'বিল ও অ্যাকাউন্ট',
  'Paying your bill: the autopay approval': 'আপনার বিল মেটানো: অটোপে-র অনুমোদন',
  'What the bill is for, and the link': 'বিলটা কীসের জন্য, আর লিংক',
  'Open the link, approve once': 'লিংক খুলুন, একবার অনুমোদন দিন',
  'The first month, then every month': 'প্রথম মাস, তারপর প্রতি মাসে',
  'The receipt and GST invoice in the app': 'অ্যাপে রসিদ আর GST ইনভয়েস',
  'Stop autopay any time': 'যেকোনো সময় অটোপে বন্ধ করুন',
  'No autopay: a one-time link': 'অটোপে ছাড়া: একবারের লিংক',
  'Any question, ask in the chat': 'কোনো প্রশ্ন থাকলে চ্যাটে জিজ্ঞেস করুন',
  'A zero is a reading': 'শূন্যও একটা রিডিং',
  'One dead tank gauge can wreck a whole month':
    'একটা বিকল ট্যাঙ্ক গেজ পুরো মাসটা নষ্ট করে দিতে পারে',
  'The nozzle sells': 'নজল বিক্রি করে',
  'sold from a tank that reported empty': 'ট্যাঙ্ক খালি দেখালেও সেখান থেকে বিক্রি হয়েছে',
  'False "extra stock" alerts': 'ভুয়া "বাড়তি স্টক" অ্যালার্ট',
  'Nozzle mapped right': 'নজল ঠিকমতো মেলানো আছে',
  'Dead meter, live nozzle': 'মিটার বন্ধ, নজল চালু',
  'A dead gauge shows up on day one': 'বন্ধ গেজ প্রথম দিনেই ধরা পড়ে',
  Recap: 'সংক্ষেপে',
  'What one litre costs': 'এক লিটারের দাম কত পড়ে',
  'Read missing fuel in rupees, not in litres': 'কম পড়া জ্বালানি লিটারে নয়, টাকায় পড়ুন',
  'The invoice total': 'ইনভয়েসের মোট অঙ্ক',
  'the landed cost of one litre': 'এক লিটারের পৌঁছানো খরচ',
  'One litre, two losses': 'এক লিটার, দুই ক্ষতি',
  'just one percent, in litres': 'মাত্র এক শতাংশ, লিটারে',
  'One percent is not small': 'এক শতাংশ মোটেও কম নয়',
  'Sales this month': 'এই মাসের বিক্রি',
  'The column that quietly counts the same fuel twice': 'যে কলাম চুপচাপ একই জ্বালানি দুবার গোনে',
  'the day the count starts again': 'যেদিন গোনা আবার শুরু হয়',
  'Starts at zero': 'শূন্য থেকে শুরু',
  'The gap: about 3,200 litres': 'ফারাক: প্রায় 3,200 লিটার',
  'The same fuel, counted twice': 'একই জ্বালানি, দুবার গোনা',
  "Tonight's check": 'আজ রাতের যাচাই',
  "Every day's total, reconciled": 'প্রতিদিনের মোট, মিলিয়ে দেখা',
  'Three books by 10 am': 'সকাল 10টার মধ্যে তিনটি খাতা',
  'The cheapest work on the whole board': 'পুরো বোর্ডের সবচেয়ে সস্তা কাজ',
  'By 10 am': 'সকাল 10টার মধ্যে',
  "o'clock, and all three are ready": 'টার মধ্যে তিনটিই তৈরি',
  'Dip and density': 'ডিপ ও ঘনত্ব',
  'Ten minutes daily': 'রোজ দশ মিনিট',
  'One pen, one sitting': 'একটা কলম, এক বসাতেই',
  "The day's list, on your phone": 'আজকের তালিকা, আপনার ফোনে',
  'Decant a tanker properly': 'ট্যাঙ্কার ঠিকমতো খালি করুন',
  'The clip, the chain, the dip, the sample, the papers': 'ক্লিপ, চেন, ডিপ, নমুনা, কাগজপত্র',
  'Decanting, done properly': 'ঠিকমতো খালি করা',
  'Dip and check': 'ডিপ নিন ও যাচাই করুন',
  'Before a single drop comes out': 'এক ফোঁটা বের হওয়ার আগেই',
  'The moment it is done, stow both back where they belong':
    'কাজ শেষ হলেই দুটোই আবার নিজের জায়গায় রেখে দিন',
  'Into the sample box': 'নমুনার বাক্সে',
  'Empty tanker, half a record': 'খালি ট্যাঙ্কার, অর্ধেক রেকর্ড',
  'Every tanker on record, without chasing anyone':
    'প্রতিটি ট্যাঙ্কারের রেকর্ড, কাউকে তাড়া না করেই',
  'Six declarations': 'ছয়টি ঘোষণা',
  'Each one on its own clock, and nobody sends a reminder':
    'প্রতিটি নিজের মতো আলাদা সময় ধরে চলে, আর কেউ রিমাইন্ডার পাঠায় না',
  'filings, on six separate clocks': 'ছয়টি আলাদা সময়সীমায় জমা দেওয়ার কাগজ',
  'Six filings, six clocks': 'ছয়টি জমা, ছয়টি সময়সীমা',
  'So watch the quarterly and yearly ones hardest':
    'তাই ত্রৈমাসিক আর বার্ষিকগুলোর দিকে সবচেয়ে বেশি নজর রাখুন',
  'A hole in the record': 'রেকর্ডে একটা ফাঁক',
  'The whole list, one sheet': 'পুরো তালিকা, এক শিটে',
  "Your outlet's own list, with your own dates on it":
    'আপনার পেট্রোল পাম্পের নিজের তালিকা, আপনার নিজের তারিখ সহ',
  'The density on the invoice': 'ইনভয়েসে লেখা ঘনত্ব',
  'Your proof that what you ordered is what arrived':
    'আপনি যা অর্ডার করেছিলেন তাই যে এসেছে, তার প্রমাণ',
  'Every product its own figure, every load its own':
    'প্রতিটি পণ্যের নিজের হিসাব, প্রতিটি লোডের নিজের',
  'degrees — one yardstick for all': 'ডিগ্রি — সবার জন্য একই মাপকাঠি',
  'The invoice figure': 'ইনভয়েসের অঙ্ক',
  'On one product line': 'একটি পণ্যের লাইনে',
  'Calibrated instruments': 'ক্যালিব্রেট করা যন্ত্রপাতি',
  'Written up afterwards': 'পরে লিখে রাখা',
  'The invoice figure and your reading, side by side': 'ইনভয়েসের অঙ্ক আর আপনার রিডিং, পাশাপাশি',
  'Let the tank settle': 'ট্যাঙ্কটাকে থিতু হতে দিন',
  'Why a dip taken straight after a decant lies to you':
    'খালি করার ঠিক পরে নেওয়া ডিপ কেন ভুল দেখায়',
  'A settled tank': 'থিতু হওয়া ট্যাঙ্ক',
  'over, in a single morning': 'এক সকালেই শেষ',
  'The arithmetic of one closed day': 'একটা বন্ধ হওয়া দিনের হিসাব',
  'Two false lines': 'দুটি ভুয়া লাইন',
  "Every day's arithmetic, on your phone": 'প্রতিদিনের হিসাব, আপনার ফোনে',
  'The three-day clock': 'তিন দিনের সময়সীমা',
  'Fuel taken on credit, and the day it must be paid back':
    'ধারে নেওয়া জ্বালানি, আর যেদিন তা শোধ করতে হবে',
  'Money in the account': 'অ্যাকাউন্টে টাকা',
  'days to deposit': 'টাকা জমার দিন',
  'These count as holidays': 'এগুলো ছুটি বলে ধরা হয়',
  'Credit taken': 'ধারে নেওয়া',
  'Nobody reminds you': 'কেউ মনে করিয়ে দেয় না',
  'On your phone daily: how much, and by when': 'রোজ আপনার ফোনে: কতটা, আর কবের মধ্যে',
  'Seals and the certificate': 'সিল আর সার্টিফিকেট',
  'Every quantity argument ends at these two pieces of paper':
    'পরিমাণ নিয়ে সব তর্ক এই দুটি কাগজে এসে থামে',
  'Both arguments stop right here': 'দুই তর্কই এখানে থেমে যায়',
  'points, for this one job': 'পয়েন্ট, শুধু এই একটি কাজের জন্য',
  'Three jobs, one piece of paper': 'তিনটি কাজ, একটি কাগজ',
  'Intact on every DU': 'প্রতিটি DU-তে অক্ষত',
  'You have it, but it is not shown': 'আপনার কাছে আছে, কিন্তু দেখানো হচ্ছে না',
  'The date, the seal check, and the proof': 'তারিখ, সিল যাচাই, আর প্রমাণ',
  'The electrical audit list': 'বৈদ্যুতিক অডিটের তালিকা',
  'Cheap work that sits on somebody else’s list': 'সস্তা কাজ, যা অন্য কারও তালিকায় পড়ে আছে',
  'From one working pump’s own sheet': 'একটি চালু পেট্রোল পাম্পের নিজের শিট থেকে',
  'Wipe the electrical panel': 'ইলেকট্রিক্যাল প্যানেল মুছুন',
  'To do it': 'এটা করতে',
  'condition that can stop supply': 'যে অবস্থা সরবরাহ বন্ধ করে দিতে পারে',
  'The proof was never kept': 'প্রমাণ কখনো রাখা হয়নি',
  'When it was done, by whom, and where the proof is':
    'কবে করা হয়েছিল, কে করেছিলেন, আর প্রমাণ কোথায় আছে',
  'The count starts again': 'গণনা আবার প্রথম থেকে শুরু হয়',
  'The day of an inspection, your old measuring period closes':
    'পরিদর্শনের দিন আপনার পুরোনো মাপার সময়কাল বন্ধ হয়ে যায়',
  'permissible on tank stock': 'ট্যাঙ্কের স্টকে অনুমোদিত',
  'From the old date': 'পুরোনো তারিখ থেকে',
  'The report’s day': 'রিপোর্টের দিন',
  'The date was never moved': 'তারিখ কখনো সরানো হয়নি',
  'New date, new dip, new readings — done for you':
    'নতুন তারিখ, নতুন ডিপ, নতুন রিডিং — আপনার হয়ে করে দেওয়া',
  'Invoice litres, dip litres': 'ইনভয়েসের লিটার, ডিপের লিটার',
  'Both numbers are right, and they never agree': 'দুটো সংখ্যাই ঠিক, আর কখনো মেলে না',
  'Invoice vs dip': 'ইনভয়েস বনাম ডিপ',
  'On the invoice': 'ইনভয়েসে',
  'the gap on that one load': 'সেই একটা লোডের ফারাক',
  'Pick one basis and keep it': 'একটা ভিত্তি বেছে নিন আর সেটাই ধরে রাখুন',
  'Invoice litres in the book': 'রেজিস্টারে ইনভয়েসের লিটার',
  'A shortage that was never there': 'যে কম পড়া কখনো ছিলই না',
  'Every load, one consistent basis': 'প্রতিটা লোডে একই ভিত্তি',
  'The lines that are not fuel': 'যে লাইনগুলো জ্বালানি নয়',
  'What quietly moves money on your oil-company account':
    'আপনার তেল কোম্পানির অ্যাকাউন্টে কী চুপচাপ টাকার নড়াচড়া ঘটায়',
  'What you assume': 'আপনি যা ধরে নেন',
  'kinds of line on one account': 'একটা অ্যাকাউন্টে কয়েক রকমের লাইন',
  'Not fuel, still on the account': 'জ্বালানি নয়, তবুও অ্যাকাউন্টে আছে',
  'One name, a hundred and fifty fold difference': 'একই নাম, দেড়শো গুণ ফারাক',
  'Mark the fuel bills': 'জ্বালানির বিলে চিহ্ন দিন',
  'You matched only two things': 'আপনি শুধু দুটো জিনিস মিলিয়েছেন',
  'Every line named, in your own language': 'প্রতিটা লাইনের নাম, আপনার নিজের ভাষায়',
  'The quarterly mock drill': 'ত্রৈমাসিক মক ড্রিল',
  'One drill, one declaration, and the indent opens':
    'একটা ড্রিল, একটা ঘোষণা, আর ইন্ডেন্ট খুলে যায়',
  'times a year': 'বছরে বার',
  'Run the drill': 'ড্রিল করুন',
  'Drill done, not filed': 'ড্রিল হয়ে গেছে, জমা দেওয়া হয়নি',
  'A drill usually means': 'ড্রিল বলতে সাধারণত বোঝায়',
  'The indent will not open': 'ইন্ডেন্ট খুলবে না',
  'On your phone, before the date arrives': 'আপনার ফোনে, তারিখ আসার আগেই',
  'Over and short': 'বেশি আর কম',
  'Which way your stock variation runs, and why it matters':
    'আপনার স্টক ভ্যারিয়েশন কোন দিকে যায়, আর কেন সেটা জরুরি',
  'variation is permitted': 'ভ্যারিয়েশন অনুমোদিত',
  'Stock over': 'স্টক বেশি',
  'When the stock is short': 'স্টক কম হলে',
  'Measure the tank': 'ট্যাঙ্ক মাপুন',
  'Found out far too late': 'জানা গেল অনেক দেরিতে',
  'Your daily variation, on your phone': 'আপনার ফোনে রোজকার ভ্যারিয়েশন',
  'Prove it with the slip': 'স্লিপ দিয়ে প্রমাণ করুন',
  'The rupee counter tells you whether the litre counter was read right':
    'টাকার কাউন্টার বলে দেয় লিটারের কাউন্টার ঠিকমতো পড়া হয়েছিল কি না',
  'Two numbers on the slip': 'স্লিপে দুটো সংখ্যা',
  'Today − yesterday': 'আজ − গতকাল',
  'Both are saying the same thing': 'দুটোই একই কথা বলছে',
  'One digit, misread': 'একটা অঙ্ক ভুল পড়া',
  'Keep these three in mind': 'এই তিনটে কথা মনে রাখুন',
  'And today can never read lower than yesterday':
    'আর আজকের রিডিং কখনো গতকালের চেয়ে কম হতে পারে না',
  'A wrong digit caught before it is written down': 'লেখার আগেই ধরা পড়া একটা ভুল অঙ্ক',
  'When your day closes': 'আপনার দিন যখন বন্ধ হয়',
  'A decision you make, not a detail that decides itself':
    'এটা আপনার নেওয়া সিদ্ধান্ত, নিজে থেকে ঠিক হয়ে যাওয়া খুঁটিনাটি নয়',
  'Shift closed first': 'আগে শিফট বন্ধ',
  'Shift closed': 'শিফট বন্ধ হয়েছে',
  'The signs to look for': 'যে লক্ষণগুলো দেখতে হবে',
  'Correcting it day by day': 'দিনে দিনে ঠিক করা',
  'Patched every day': 'রোজ জোড়াতালি দেওয়া',
  'The daily figures, and the reason one looks wrong': 'দৈনিক হিসাব, আর একটা কেন ভুল দেখায়',
  'A value for every job': 'প্রতিটা কাজের একটা মূল্য',
  'Staff rewards worked out, not guessed at': 'কর্মচারীর পুরস্কার হিসাব করে ঠিক করা, আন্দাজে নয়',
  'jobs, each written down by name': 'কাজ, প্রতিটার নাম লেখা',
  'Seven groups': 'সাতটা দল',
  'Job done': 'কাজ হয়ে গেছে',
  'What sets the value': 'মূল্য কীসে ঠিক হয়',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'তৃতীয় একটা উপায়: প্রতি গাড়ি, প্রতি ট্যাঙ্ক, বা প্রতি ₹1,000 বিক্রি ধরে',
  '“Other work” — which work?': '“অন্য কাজ” — কোন কাজ?',
  'The list, ready and yours to change': 'তালিকা তৈরি, বদলানো আপনার হাতে',
  'What the permissible stock variation is actually made of':
    'অনুমোদিত স্টক ভ্যারিয়েশন আসলে কী দিয়ে তৈরি',
  'The gap between them is the variation': 'দুটোর মধ্যে ফারাকটাই ভ্যারিয়েশন',
  'allowed on the stock in the tank': 'ট্যাঙ্কের স্টকের উপর অনুমোদিত',
  'When the second one applies': 'দ্বিতীয়টা কখন প্রযোজ্য',
  '4% of stock': 'স্টকের 4%',
  'The band is not the same both ways': 'দুই দিকে সীমাটা এক নয়',
  'Your daily variation, with the band already worked out':
    'আপনার রোজকার ভ্যারিয়েশন, সীমাটা আগেই হিসাব করে দেওয়া',
  'Seven conditions': 'সাতটা শর্ত',
  'The short list checked before your next load': 'আপনার পরের লোডের আগে যাচাই করা ছোট তালিকা',
  'conditions, before every load': 'শর্ত, প্রতিটা লোডের আগে',
  'The seven': 'সাতটা',
  'Either way, it starts with something you can do today':
    'যেটাই হোক, শুরু হয় এমন কিছু দিয়ে যা আপনি আজই করতে পারেন',
  'One condition open': 'একটা শর্ত খোলা আছে',
  'You find out once it is late': 'জানতে পারেন দেরি হয়ে যাওয়ার পর',
  'Which condition is open, in plain words': 'কোন শর্তটা খোলা আছে, সহজ কথায়',
  'Which day does the tanker belong to?': 'ট্যাঙ্কারটা কোন দিনের?',
  'A night delivery, a morning entry, and the day it counts on':
    'রাতের ডেলিভারি, সকালের এন্ট্রি, আর যে দিনে সেটা ধরা হয়',
  'Which day is the tanker?': 'ট্যাঙ্কারটা কোন দিনের?',
  'One tanker, two dates': 'একটা ট্যাঙ্কার, দুটো তারিখ',
  'Tanker emptied': 'ট্যাঙ্কার খালি হয়েছে',
  'days, for a single tanker': 'দিন, একটি ট্যাঙ্কারের জন্য',
  'Count it on the day it was emptied': 'যেদিন খালি হয়েছে সেদিনই গুনুন',
  'A different date each time': 'প্রতিবার আলাদা তারিখ',
  'Every delivery, the same rule every time': 'প্রতিটি ডেলিভারিতে, প্রতিবার একই নিয়ম',
  'The testing litres': 'পরীক্ষার লিটার',
  'Through the meter but never sold — and only if it goes back':
    'মিটারের ভেতর দিয়ে গেছে কিন্তু বিক্রি হয়নি, আর শুধু তখনই যদি তা ফেরত যায়',
  'Drawn into the measure': 'মাপার পাত্রে তোলা হয়েছে',
  'Put back': 'আবার ঢেলে দেওয়া হয়েছে',
  'Four columns in the register': 'রেজিস্টারে চারটি কলাম',
  'A shortage that was only test fuel': 'যে ঘাটতি শুধু পরীক্ষার জ্বালানি ছিল',
  'Test fuel, kept in its own column': 'পরীক্ষার জ্বালানি, নিজের আলাদা কলামে রাখা',
  'The wall before the books': 'খাতার আগে দেয়াল',
  'The papers that must hang, and the sheets that must be filled':
    'যে কাগজপত্র টাঙিয়ে রাখতে হবে, আর যে শিটগুলো ভরতে হবে',
  'What has to be on show': 'যা দেখানো থাকতে হবে',
  'papers that carry the most weight': 'সবচেয়ে গুরুত্বপূর্ণ কাগজপত্র',
  'The list names both, separately': 'তালিকায় দুটোর নাম আলাদা করে আছে',
  'The sheets and the housekeeping': 'শিট আর গুছিয়ে রাখার কাজ',
  'Fill the sheets': 'শিটগুলো ভরুন',
  'Nobody rings you': 'কেউ আপনাকে ফোন করবে না',
  'Every licence date, in one place': 'সব লাইসেন্সের তারিখ, এক জায়গায়',
  'The water dip': 'জলের মাপ',
  'The reading everyone takes and nobody reads': 'যে মাপ সবাই নেয় কিন্তু কেউ দেখে না',
  'Every tank, every day': 'প্রতিটি ট্যাঙ্ক, প্রতিদিন',
  'Paste on the rod': 'রডে পেস্ট লাগান',
  'The tank dip': 'ট্যাঙ্কের ডিপ',
  'You will not see it. It goes out anyway.': 'আপনি দেখতে পাবেন না। তবু এটা চলে যায়।',
  'What goes into the register': 'রেজিস্টারে যা লেখা হয়',
  "Every tank's water dip, every single day": 'প্রতিটি ট্যাঙ্কের জলের মাপ, প্রতিদিন',
  'The two-hour window': 'দুই ঘণ্টার সময়সীমা',
  'The water check, and why it cannot be filled in later':
    'জলের পরীক্ষা, আর কেন তা পরে ভরা যায় না',
  'windows of two hours each': 'দুই ঘণ্টার করে সময়সীমা',
  'What one window records': 'একটি সময়সীমায় যা লেখা হয়',
  'Water-finding paste': 'জল ধরার পেস্ট',
  'Inside the window': 'সময়সীমার ভেতরে',
  'There is no undo': 'ফিরিয়ে নেওয়ার উপায় নেই',
  'Every window, in its own time': 'প্রতিটি সময়সীমা, তার নিজের সময়ে',
  'A short video': 'একটি ছোট ভিডিও',
  'Open the app': 'অ্যাপ খুলুন',
  'a photo': 'একটি ছবি',
  'a video': 'একটি ভিডিও',
  'a voice note': 'একটি ভয়েস মেসেজ',
  'a document': 'একটি নথি',
  'Entry we do not know yet': 'যে এন্ট্রি আমরা এখনও চিনি না',
  'There is no DU OTP acknowledgement pending.': 'DU OTP-র কোনো স্বীকৃতি বাকি নেই।',
  'Clean the CCTV cameras': 'CCTV ক্যামেরা পরিষ্কার করুন',
  'Clean CCTV cameras': 'CCTV ক্যামেরা পরিষ্কার করুন',
  English: 'ইংরেজি',
  'Tanker assigned — order {0}.': 'ট্যাঙ্কার ঠিক করা হয়েছে — অর্ডার {0}।',
  'Tanker assigned — your order.': 'ট্যাঙ্কার ঠিক করা হয়েছে — আপনার অর্ডার।',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'একটি ট্যাঙ্কার ঠিক করা হয়েছিল — অর্ডার {0} (এই মাত্র পোর্টালে দেখা গেছে)।',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'একটি ট্যাঙ্কার ঠিক করা হয়েছিল — আপনার অর্ডার (এই মাত্র পোর্টালে দেখা গেছে)।',
  '{0} tanker': '{0}টি ট্যাঙ্কার',
  '{0} tankers': '{0}টি ট্যাঙ্কার',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en}-এর জন্য আপনার ক্যালিব্রেশন ভর্তুকির দাবিতে আপনার সই করা একটি চিঠি লাগবে। আমরা আপনার জন্য চিঠিটি বানিয়ে দিয়েছি, এই মেসেজের সঙ্গে সংযুক্ত আছে।',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'মনে করিয়ে দিচ্ছি, ক্যালিব্রেশনের দাবির ({en}) জন্য আপনার সই করা চিঠির অপেক্ষায় আমরা এখনও আছি।',
  'Your order': 'আপনার অর্ডার',
  '{0} thing left today': 'আজ {0}টি কাজ বাকি',
  '{0} things left today': 'আজ {0}টি কাজ বাকি',
  ' — {0} late': ' — {0} দেরি',
  'Valid till {expiresOn}.': 'এটি {expiresOn} পর্যন্ত বৈধ থাকবে।',
  'Short by: {rupees}': 'এই পরিমাণ ঘাটতি: {rupees}',
  'Filed, {fmtDay}': 'জমা দেওয়া হয়েছে, {fmtDay}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds}-এর মধ্যে (আশা করা হচ্ছে {fmtSeconds2})',
  'Started {start}': 'শুরু হয়েছে {start}',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} পোর্টালে আছে ({what}){status}; এখনও কোনো ট্যাঙ্কার নেই{checked}',
  'Next check: {nextWords}': 'পরের যাচাই: {nextWords}',
  'FY {financialYear}': 'অর্থবছর {financialYear}',
  'Before this: {fmtDay}': 'এর আগে: {fmtDay}',
  'All clear {fmtClock}': 'সব ঠিক আছে {fmtClock}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'ক্যালিব্রেশন ভর্তুকির দাবি {financialYear}: {fmtRs}',
  'Next: {nextDate}': 'পরের তারিখ: {nextDate}',
  'Welcome to Dealer Kavach': 'Dealer Kavach-এ স্বাগতম',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach অ্যাপে স্বাগতম',
  'Dealer Kavach: your code': 'Dealer Kavach: আপনার কোড',
  'Your Dealer Kavach code': 'আপনার Dealer Kavach কোড',
  'IndianOil will do it itself': 'IndianOil নিজেই এটা করবে',
  'IndianOil contractor': 'IndianOil ঠিকাদার',
  'XtraMile diesel': 'XtraMile ডিজেল',
  'IndianOil will do this itself': 'IndianOil নিজেই এটি করবে',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat-এর ফি তুলে দেওয়া হয়েছে',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat-এ আপনাকে স্বাগত জানাই',
  ' — IndianOil: "{reason}"': ' — IndianOil-এর কারণ: "{reason}"',
  "IndianOil's own words": 'IndianOil-এর নিজের কথা',
  'IndianOil portal': 'IndianOil পোর্টাল',
  'Read from the Indian Oil portal': 'Indian Oil পোর্টাল থেকে পড়া',
  'From the IndianOil invoice': 'IndianOil ইনভয়েস থেকে',
  'IndianOil invoice': 'IndianOil ইনভয়েস',
  'Indian Oil portal': 'Indian Oil পোর্টাল',
  'IndianOil\'s reason: "{reason}"': 'IndianOil-এর কারণ: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil-এর কারণ: "{notExecutedReason}"',
  'IndianOil says': 'IndianOil বলছে',
  'IndianOil reference {ref}': 'IndianOil রেফারেন্স {ref}',
  'IndianOil reference ': 'IndianOil রেফারেন্স ',
  'Darpan reports': 'Darpan রিপোর্ট',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services-এর চাওয়া মতো WhatsApp-এ ছবি পাঠান',
  'Send WhatsApp photo to MDG': 'MDG-কে WhatsApp-এ ছবি পাঠান',
  'Darpan feedback': 'Darpan ফিডব্যাক',
  'IndianOil declarations': 'IndianOil-এর ঘোষণাপত্র',
  'How Dealer Kavach works': 'Dealer Kavach কীভাবে কাজ করে',
  'Getting started with Dealer Kavach': 'Dealer Kavach দিয়ে শুরু করা',
  'Kavach photos': 'Kavach-এর ছবি',
  'What Kavach is': 'Kavach কী',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: পেট্রোল পাম্পের লিংক, প্রথমবার',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: ম্যানেজার আর ট্রাক যোগ করুন',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: অ্যাপের পরিচিতি',
  'With MDG Services': 'MDG Services-এর সঙ্গে',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump অ্যাপে মালিক একজন নজল কর্মচারীকে নাম আর 6 সংখ্যার PIN দিয়ে যোগ করেন; সে পাম্পের ফোনে লগইন করে, অথবা মালিকের WhatsApp-এ পাঠানো কোড দিয়ে তার নিজের ফোন যুক্ত হয়, আর সে চলে গেলে তাকে বন্ধ করে দেওয়া হয়।',
  'A 6-digit PIN, then Save': '6 সংখ্যার PIN, তারপর সেভ করুন',
  'The WhatsApp code, then his PIN': 'WhatsApp-এর কোড, তারপর তার PIN',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'নজল কর্মচারীর দিন: নাম আর PIN, ট্রাকের নম্বর, সবুজ কার্ড, টাকার অঙ্ক লেখা, একটি ছবি আর "শেষ"; লাল ও হলুদ কার্ড; "আজ আমার ফিল"; তারপর মালিকের দিন: মোট বাকি, বিল আর পাওয়া পেমেন্ট।',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'নজলে: সবুজ মানে ভরুন; লাল মানে আজ কোনো অনুরোধ নেই (ক্রেডিট নেই, নগদ চলবে); টাকার অঙ্ক ক্রেডিটে যা আছে তার চেয়ে বেশি হলে ম্যানেজারের PIN লাগে। ভুল ফিল দুই মিনিটের মধ্যে "ঠিক করুন" দিয়ে ঠিক করা যায়।',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: ভুল বা ভুলে যাওয়া PIN (পাম্প অ্যাপ)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'ভুল PIN দিলে কতবার চেষ্টা বাকি আছে তা দেখায়; পাঁচবার ভুল হলে পনেরো মিনিটের জন্য লক হয়ে যায়। মালিক "কর্মচারী" থেকে PIN বদলান, আপনি নিজের PIN মেনু থেকে বদলান, আর প্রধান মালিক লক হয়ে গেলে MDG-কে ফোন করুন।',
  'a wrong or forgotten PIN (Pump app)': 'ভুল বা ভুলে যাওয়া PIN (পাম্প অ্যাপ)',
  'A wrong PIN': 'ভুল PIN',
  'The owner changes the PIN': 'মালিক PIN বদলান',
  'Changing your own PIN': 'নিজের PIN বদলানো',
  'The primary owner’s PIN': 'প্রধান মালিকের PIN',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'যে পাম্প আগে থেকেই Khata Kavach-এ আছে তাতে যোগ দেওয়া: "এই ফোনটি একটি পাম্পে যোগ করুন" চাপুন, প্রধান মালিকের নম্বর লিখুন, কোড তাঁর WhatsApp-এ যাবে, তারপর আপনার নাম আর PIN দিন। আর ভুল বাটন চাপলে কী করবেন।',
  'Your name, your PIN': 'আপনার নাম, আপনার PIN',
  'Your PIN, then their mobile': 'আপনার PIN, তারপর তার মোবাইল',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'মালিকের জন্য: মেনুতে "ফোন" খুলুন, প্রথমবার আপনার নম্বর নিশ্চিত করুন, নতুন ব্যক্তিকে চারটি ধাপ WhatsApp-এ পাঠান, কোডটি শুধু তাকেই দিন। যুক্ত হওয়া ফোনে "PIN এখনও দেওয়া হয়নি" দেখায়, আর হারিয়ে যাওয়া ফোন বন্ধ করে দেওয়া যায়।',
  'His first PIN': 'তার প্রথম PIN',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'একটি নোটিফিকেশন জানায় পেমেন্ট হয়েছে; ব্যাংক নিশ্চিত করে যে টাকা অ্যাকাউন্টে পৌঁছেছে। পাম্পের অনলাইনের টাকা যে অ্যাকাউন্টে যায়, তার ব্যাংকটি বেছে নিন আর শুধু শেষ চারটি অঙ্ক লিখুন। কখনও পুরো অ্যাকাউন্ট নম্বর, পাসওয়ার্ড, PIN বা OTP লিখবেন না।',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'মেনুর "অনলাইন পেমেন্ট"-এ: প্রতি সকালে গতকালের অনলাইনের টাকা আর ড্রয়ারে যে নগদ থাকার কথা। অ্যাপ শুধু দেখে: কোনো বাটন টাকা পাঠায় না, আর আমরা কখনও ব্যাংকের পাসওয়ার্ড, PIN বা OTP চাই না। এটা একবারের সেটআপ; শুধু প্রথম ধাপটি দরকার।',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'আপনার ব্যাংক যুক্ত করা গেলে এটি দেখানো হয়: একবার অনুমোদন দিন, তারপর স্টেটমেন্ট প্রতি সকালে নিজে থেকে আসে। "ব্যাংক যুক্ত করুন", আপনার PIN, তারপর ব্যাংকের নিজের পাতায় লগইন আর OTP লিখুন। কিছু ব্যাংকে দুই-তিন দিন লাগে; আমরা শুধু পড়তে পারি।',
  'With a Paytm QR or soundbox at the pump, Paytm’s own list comes in even when the phone is off. MID and Merchant Key from Paytm for Business: Developer Settings, API Keys, Production; enter them, "Check and add", your PIN. The key only reads the list.':
    'পাম্পে Paytm QR বা সাউন্ডবক্স থাকলে, ফোন বন্ধ থাকলেও Paytm-এর নিজের তালিকা চলে আসে। Paytm for Business থেকে MID আর মার্চেন্ট কী: ডেভেলপার সেটিংস, API কী, প্রোডাকশন; সেগুলো লিখুন, "যাচাই করে যোগ করুন", আপনার PIN। এই কী শুধু তালিকা পড়ে।',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'যে অ্যান্ড্রয়েড ফোনে PhonePe, Paytm বা ব্যাংকের অ্যাপের টাকা-পাওয়ার নোটিফিকেশন আসে, সেখানে: "চালু করুন", আপনার PIN, ফোনের সেটিংসে Khata Kavach Pump চালু করা, ব্যাটারির কোনো বাধা না রাখা, আর এক টাকার যাচাই। শুধু টাকা-পাওয়ার নোটিফিকেশন পড়া হয়।',
  'Your PIN': 'আপনার PIN',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'যিনি পাম্প শুরু করেছেন তিনিই প্রধান মালিক; প্রতিটি নতুন ফোনের কোড তাঁর WhatsApp-এ যায়। অন্য মালিকরা তাঁকে বদলাতে বা বন্ধ করতে পারেন না। অন্য মালিককে এটি দিতে: আপনার PIN, তাঁর নম্বর আর তাঁর WhatsApp-এ আসা কোড।',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: নতুন ফোন, ভুলে যাওয়া PIN, বা আরও একটি পাম্পের লিংক',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'যাঁর নম্বর আগে থেকেই Khata Kavach-এ আছে তাঁর জন্য: "আপনার অ্যাকাউন্টে লগইন করুন", আপনার নম্বর আর WhatsApp-এর কোড, তারপর আপনার PIN। ভুলে গেলে "PIN ভুলে গেছেন?" একই কোড দিয়ে নতুন PIN বানিয়ে দেয়; আপনার অন্য ফোনগুলো লগ আউট হয়ে যায়।',
  'new phone, forgotten PIN, or a second pump’s link':
    'নতুন ফোন, ভুলে যাওয়া PIN, বা আরও একটি পাম্পের লিংক',
  'Forgot your PIN?': 'PIN ভুলে গেছেন?',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'পাম্প WhatsApp-এ একটি লিংক পাঠিয়েছে: সেটি খুলুন, আপনার নাম লিখুন, নিজের WhatsApp-এ আসা কোড দিয়ে আপনার মোবাইল নিশ্চিত করুন (নম্বরটি পাম্প লিখেছে, আপনি লিখবেন না), আপনার PIN বানান, আর পাম্পের শর্তে "আমি রাজি" চাপুন।',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'আমরা আপনার নতুন SDMS পাসওয়ার্ড সেভ করেছি। IndianOil-এর ওয়েবসাইট পরিবর্তনটা নিশ্চিত করেনি, তাই আপনার সার্ভিস পরের বার চলার সময় এটা যাচাই করা হবে।',
  'That OTP did not match. Type the latest OTP again.':
    'ওই OTP মেলেনি। সবচেয়ে নতুন OTP আবার লিখুন।',
  'the portal did not open in the 30 minutes after your "yes"':
    'আপনার "হ্যাঁ"-র পরের 30 মিনিটে পোর্টাল খোলেনি',
  'That answer did not work. Please try again.': 'ওই উত্তরটি কাজ করেনি। দয়া করে আবার চেষ্টা করুন।',
  'That day has not come yet': 'ওই দিন এখনও আসেনি',
  'The portal did not cancel order {0}.': 'পোর্টাল অর্ডার {0} বাতিল করেনি।',
  'The portal did not cancel your order.': 'পোর্টাল আপনার অর্ডারটি বাতিল করেনি।',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'আপনার {name} লগইন কাজ করেনি। দয়া করে ID আর পাসওয়ার্ড যাচাই করে আবার লিখুন।',
  'Your {name} login did not work': 'আপনার {name} লগইন কাজ করেনি',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ওই {name} ইউজার ID চিনতে পারেনি। লগইন বক্সে ID (আপনার ভেন্ডর SAP কোড) যাচাই করে আবার চেষ্টা করুন।',
  '{orderLabel} is not executed by IndianOil yet.': 'IndianOil এখনও {orderLabel} কার্যকর করেনি।',
  'Photo did not open': 'ছবি খোলেনি',
  'Last time the portal did not cancel it: "{earlier}"':
    'আগের বার পোর্টাল এটা বাতিল করেনি: "{earlier}"',
  'The portal did not cancel {no}.': 'পোর্টাল {no} বাতিল করেনি।',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ডেলিভারির তারিখ পেরিয়ে গেছে, আর পোর্টালে এখনও "ORDER NOT EXECUTED" লেখা আছে।',
  'The portal did not open just now{n1}.': 'পোর্টাল এইমাত্র খোলেনি{n1}।',
  'That photo did not work ({n1}). Please send it again.':
    'ছবিটি কাজ করেনি ({n1})। দয়া করে আবার পাঠান।',
  'Keep insulation mat in panel room': 'ইনসুলেশন ম্যাট প্যানেল রুমে রাখুন',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'IndianOil-এর পোর্টালে মালিকের হয়ে দিনের ট্যাঙ্কার রসিদ স্বীকার করা, গাড়ির অবস্থা চমৎকার লিখে এবং MDG পরিদর্শন করেনি জানিয়ে, আর পোর্টালের নিশ্চিতকরণ আপনাকে চ্যাটে জানানো এবং আপনার Today পেজে Done for you-এর নিচে তালিকায় রাখা',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ইনসুলেশন ম্যাট বৈদ্যুতিক প্যানেলের সামনে পাতা থাকে। ছবিতে ম্যাট আর প্যানেল দুটোই দেখা যায়।',
  '1 ITEM NOT CLEAR': '1টি আইটেম স্পষ্ট নয়',
  '{0} ITEMS NOT CLEAR': '{0}টি আইটেম স্পষ্ট নয়',
  'Two allowances, not one': 'একটা নয়, দুটো অনুমোদিত ঘাটতি',
  'The evaporation and handling allowance': 'বাষ্পীভবন আর হ্যান্ডলিংয়ের অনুমোদিত ঘাটতি',
  '{name} has {points} points for {month}.': '{month}-এর জন্য {name}-এর {points} পয়েন্ট আছে।',
  'The code from their WhatsApp': 'তাদের WhatsApp-এর কোড',
  '{kl} KL in all': 'মোট {kl} KL',
  '{streak} days in a row': 'টানা {streak} দিন',
  'Read from the IndianOil portal: {when}': 'IndianOil পোর্টাল থেকে পড়া হয়েছে: {when}',
  'Five wrong PINs': 'পাঁচবার ভুল PIN',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'বিলটা কীসের জন্য, একটা লিংক আর একটা অনুমোদন, তারপর প্রতি মাসে একই তারিখে; অ্যাপে রসিদ আর GST ইনভয়েস; যেকোনো সময় অটোপে বন্ধ করুন; আপনি খুশি না হলে প্রথম মাসের টাকা পুরোটা ফেরত আসে',
  'Not happy: the first month back in full': 'খুশি না হলে: প্রথম মাসের পুরো টাকা ফেরত',
  '{n} day': '{n} দিন',
  '{n} days': '{n} দিন',
  '{n} nozzle': '{n}টি নজল',
  '{n} nozzles': '{n}টি নজল',
  '{n} point': '{n}টি পয়েন্ট',
  '{n} points': '{n}টি পয়েন্ট',
  '{n} min': '{n} মিনিট',
  '{n} s': '{n} সেকেন্ড',
  'morning {time}': 'সকাল {time}',
  'afternoon {time}': 'দুপুর {time}',
  'evening {time}': 'সন্ধ্যা {time}',
  'night {time}': 'রাত {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles}-এর জন্য (প্রতিটি {each})',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'ভর্তুকির দাবি জমা হয়েছে {fmtRs}, {fmtNozzles}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'লোড প্ল্যান থেকে পরামর্শ ({planDay}){n2}: {linesText}',
  'How many KL of {en}?': '{en}-এর কত KL লাগবে?',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'দয়া করে ক্যালিব্রেশন ক্লেমের সই করা চিঠিটি ({en}) আবার পাঠান। {reason}\n{en2}',
  'Page from {portal}': '{portal} থেকে পাতা',
  'MDG guideline {GUIDELINE_REF}': 'MDG নির্দেশিকা {GUIDELINE_REF}',
  'That is: {fuels}': 'মানে: {fuels}',
  ', for {when}': ', {when}-এর জন্য',
  'The earlier order{n1}{n2}: {linesText}': 'আগের অর্ডার{n1}{n2}: {linesText}',
  'A full tanker': 'পুরো একটি ট্যাঙ্কার',
  'Half a tanker': 'আধা ট্যাঙ্কার',
  '{a} or {b}': '{a} বা {b}',
  '{klText} KL for which fuel — {n2}?': '{klText} KL কোন জ্বালানির জন্য — {n2}?',
  '{no} has a tanker{n2} ({what}){checked}': '{no}-এর জন্য ট্যাঙ্কার আছে{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'আপনার হ্যাঁ বলার আধ ঘণ্টা পর পর্যন্ত আমরা চেষ্টা চালিয়ে যাব এবং এখানে আপনাকে জানাব। জরুরি হলে আপনি নিজে পোর্টালে অর্ডার দিতে পারেন — তারপর এখানে আমাদের জানান, যাতে একই অর্ডার দুবার না হয়।',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'আপনার অ্যাকাউন্টের শেষ {0}টি এন্ট্রি, যেগুলো জ্বালানি নয়, আপনার জমা নয় আর আপনার কার্ড বিক্রিও নয়।',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'আপনার অ্যাকাউন্টের শেষ {0}টি এন্ট্রি, যেটি জ্বালানি নয়, আপনার জমা নয় আর আপনার কার্ড বিক্রিও নয়।',
  'Reference: {ref}.': 'রেফারেন্স: {ref}।',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG "{titleEn}"-এ এটা লক্ষ করেছে:\n{note}',
  'Order a tanker today': 'আজ একটি ট্যাঙ্কার অর্ডার করুন',
  'Order {0} tankers today': 'আজ {0}টি ট্যাঙ্কার অর্ডার করুন',
  '{fuels} is running out': '{fuels} ফুরিয়ে আসছে',
  '{fuels} are running out': '{fuels} ফুরিয়ে আসছে',
  '{a} and {b}': '{a} আর {b}',
  '{a}, {b} and {c}': '{a}, {b} আর {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} আর {d}',
  'the depot is closed on {days}': '{days} ডিপো বন্ধ',
  '{0} windows missed': 'সময়গুলোর মধ্যে {0}টি বাদ গেছে',
  '{0} window missed': '{0}টি সময় বাদ গেছে',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount}টি নজলের মধ্যে {nozzlesIncluded}টির জন্য (প্রতিটি {each})',
  '{fmtNum} rupees': '{fmtNum} টাকা',
  'People present {present}.': 'উপস্থিত মানুষ {present}।',
  'Head count short {short}.': 'মাথা গোনায় কম পড়েছে {short}।',
  'ends in {fmtDays}': '{fmtDays} পরে শেষ হচ্ছে',
  '{name} of {vehicleReg} {when}.': '{vehicleReg}-এর {name} {when}।',
  'Until {fmtDay}': '{fmtDay} পর্যন্ত',
  'and {more} more paper': 'আরও {more}টি কাগজ আছে',
  'and {more} more papers': 'আরও {more}টি কাগজ আছে',
  'and {moreCount} more': 'আরও {moreCount}টি আছে',
  'Tank Hisaab': 'ট্যাঙ্কের হিসাব',
  'See tank hisaab': 'ট্যাঙ্কের হিসাব দেখুন',
  'The fuel adds up': 'তেলের হিসাব মিলে গেছে',
  '{n} more than it should be': 'হিসাবের চেয়ে {n} বেশি',
  'On this much sale, a loss of up to {n} is normal.': 'এতটা বিক্রিতে {n} পর্যন্ত কমা স্বাভাবিক।',
  'Was in the tank': 'ট্যাঙ্কে ছিল',
  'Came by tanker': 'ট্যাঙ্কারে এসেছে',
  'Sold from the nozzles': 'নজল থেকে বিক্রি',
  'Should be left': 'এতটা থাকার কথা',
  'Was left': 'এতটা ছিল',
  'What is left in the tank matches the sum.': 'ট্যাঙ্কে যা আছে তা হিসাবের সঙ্গে মেলে।',
  'The tank has less fuel than it should.': 'ট্যাঙ্কে হিসাবের চেয়ে কম তেল আছে।',
  'The tank has more fuel than it should.': 'ট্যাঙ্কে হিসাবের চেয়ে বেশি তেল আছে।',
  'Net difference': 'মোট ফারাক',
  'Within normal loss (up to {n})': 'স্বাভাবিক কমার মধ্যে ({n} পর্যন্ত)',
  'Normal loss is up to {n}': '{n} পর্যন্ত কমা স্বাভাবিক',
  'This much extra is normal': 'এতটা বেশি থাকা স্বাভাবিক',
  'More than is normal': 'স্বাভাবিকের চেয়ে বেশি',
  'What was actually left?': 'আসলে কতটা ছিল?',
  'Should be left (calculated)': 'থাকার কথা (হিসাবে)',
  'Actually left (dip)': 'আসলে ছিল (ডিপ)',
  Difference: 'ফারাক',
  'Your tanks': 'আপনার ট্যাঙ্ক',
  'Adds up': 'হিসাব মিলেছে',
  Extra: 'বেশি',
  '{n} tankers': '{n}টি ট্যাঙ্কার',
  'Tankers and nozzles': 'ট্যাঙ্কার আর নজল',
  'How Tank Hisaab works': 'ট্যাঙ্কের হিসাব কীভাবে হয়',
  'From one low point of the tank to the next': 'ট্যাঙ্কে তেল কমা থেকে পরের বার কমা পর্যন্ত',
  'Was in the tank + tanker invoices − nozzle sales':
    'ট্যাঙ্কে ছিল + ট্যাঙ্কারের ইনভয়েস − নজলের বিক্রি',
  'That is what should be left': 'এতটাই থাকার কথা',
  'We match it with the dip and show the difference': 'ডিপের সঙ্গে মিলিয়ে ফারাক জানাই',
  'Fuel used to test the nozzles is not counted as sold.': 'নজল পরীক্ষার তেল বিক্রিতে ধরা হয়নি।',
  'Why it matters': 'এটা কেন জরুরি',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ট্যাঙ্কার 50 থেকে 100 লিটার কম এলে ভরা ট্যাঙ্কে বোঝা যায় না, আর এই কমতিই জমতে থাকে। আমরা রোজ IRAS থেকে পুরো হিসাব মেলাই, আপনাকে কিছু করতে হয় না।',
  'Choose other dates': 'অন্য তারিখ বাছুন',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ট্যাঙ্ক {tank}: এর গেজ IRAS-এ রিডিং দিচ্ছে না, তাই তেলের হিসাব মেলানো যাচ্ছে না।',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ট্যাঙ্ক {tank}: একটা ট্যাঙ্কারের ইনভয়েস IRAS-এ ভরা নেই। সেখানে ভরে আবার জিজ্ঞাসা করুন।',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ট্যাঙ্ক {tank}: IRAS-এ এর নতুন হিসাব নিজেদের মধ্যে মিলছে না, তাই আমরা পাঠাইনি।',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ট্যাঙ্ক {tank}: এর কিছু নতুন বিক্রি হয়তো এখনও IRAS-এ পৌঁছায়নি। কাল আবার জিজ্ঞাসা করুন।',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ট্যাঙ্ক {tank}: এখনও হিসাব হয়নি। ট্যাঙ্ক {litres} L-এর নিচে নামলে, ভরা হলে, আর আবার নিচে নামলে হিসাব হবে।',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'এটা সবচেয়ে নতুন হিসাব, এইমাত্র IRAS দেখে করা। ট্যাঙ্কে তেল আবার কমলে পরের হিসাব হবে।',
  'We checked IRAS just now. There is no result to send yet.':
    'আমরা এইমাত্র IRAS দেখলাম। পাঠানোর মতো কোনো হিসাব এখনও হয়নি।',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS-এ আপনার পাম্পে ট্যাঙ্ক {tank} দেখা যাচ্ছে না। ট্যাঙ্কের নম্বরটা একবার দেখে নিন।',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS এখন ঠিকমতো খুলছে না, তাই ট্যাঙ্কের হিসাব মেলাতে পারিনি। 10-15 মিনিট পরে আবার জিজ্ঞাসা করুন।',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS আপনার লগইন নেয়নি, তাই ট্যাঙ্কের হিসাব মেলাতে পারিনি। আমরা দেখে এখানেই জানাব।',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'আজ IRAS-এ আপনার ট্যাঙ্ক অনেকবার দেখা হয়েছে। কাল আবার জিজ্ঞাসা করুন।',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'আমরা এখনও IRAS থেকে আপনার পাম্পের গত এক মাস পড়ছি। এক ঘণ্টা পরে আবার জিজ্ঞাসা করুন।',
  'Tankers in between': 'মাঝে আসা ট্যাঙ্কার',
  'Sold from each nozzle': 'প্রতিটি নজলের বিক্রি',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'এই তেল হয় ট্যাঙ্কারে কম এসেছে, নয়তো তার পরে কমেছে। পরের ট্যাঙ্কার খালি করার আগে ও পরে ডিপ নিয়ে রাখুন।',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'কোনো নজল মিটারের চেয়ে কম তেল দিলে, বা ট্যাঙ্কারে তেল বেশি এলে এমন হয়। 5 লিটারের মাপ দিয়ে নজলগুলো পরীক্ষা করে নিন।',
  'Tank {t}: the fuel adds up': 'ট্যাঙ্ক {t}: হিসাব মিলে গেছে',
  'Tank {t}: {n} short': 'ট্যাঙ্ক {t}: {n} কম',
  'Tank {t}: {n} extra': 'ট্যাঙ্ক {t}: {n} বেশি',
  'This is more than the normal loss. Please look at the report.':
    'এটা স্বাভাবিক কমার চেয়ে বেশি। রিপোর্টটা দেখুন।',
  'Please get the nozzles checked. The report has the details.':
    'নজলগুলো পরীক্ষা করিয়ে নিন। রিপোর্টে সব লেখা আছে।',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ট্যাঙ্ক {tank} ({fuel})-এর হিসাব মিলিয়েছি। {litres} লিটার তেল কম আছে। রিপোর্টটা দেখুন।',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ট্যাঙ্ক {tank} ({fuel})-এর হিসাব মিলিয়েছি। হিসাবের চেয়ে {litres} লিটার তেল বেশি আছে। রিপোর্টটা দেখুন।',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ট্যাঙ্ক {tank} ({fuel})-এর হিসাব মিলিয়েছি। তেল পুরো আছে, কিছু কম নেই।',
  'Please check the date once more': 'দয়া করে তারিখটা আরেকবার যাচাই করুন',
  'Please check the fuel once more': 'দয়া করে জ্বালানিটা আরেকবার যাচাই করুন',
  'Please check the quantity once more': 'দয়া করে পরিমাণটা আরেকবার যাচাই করুন',
  'Please check the tanker once more': 'দয়া করে ট্যাঙ্কারটা আরেকবার যাচাই করুন',
  'Please check the split load once more': 'দয়া করে স্প্লিট লোডটা আরেকবার যাচাই করুন',
  'Please check the pump once more': 'দয়া করে পেট্রোল পাম্পটা আরেকবার যাচাই করুন',
  'Please check the order once more': 'দয়া করে অর্ডারটা আরেকবার যাচাই করুন',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'শেষ ক্রেডিট রিপোর্টে ({when}) {left} বাকি ছিল; এই অর্ডারের দাম কমপক্ষে {cost} — টাকা জমা থাকলে তবেই অর্ডারটা যাবে',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'শেষ ক্রেডিট রিপোর্টের ({when}) পর {used} মূল্যের অর্ডার দেওয়া হয়ে গেছে — এখন বাকি আছে প্রায় {left}; এই অর্ডারের দাম কমপক্ষে {cost} — টাকা জমা থাকলে তবেই অর্ডারটা যাবে',
  'Credit lifted — try again': 'ক্রেডিট চালু হয়েছে — আবার চেষ্টা করুন',
  'Money is in — try again': 'টাকা জমা হয়েছে — আবার চেষ্টা করুন',
  'The portal did not take the order — IndianOil is holding your credit.':
    'পোর্টাল অর্ডার নেয়নি — IndianOil আপনার ক্রেডিট আটকে রেখেছে।',
  'Get the review done with your sales officer, then try again.':
    'সেলস অফিসারের সঙ্গে রিভিউ করিয়ে নিন, তারপর আবার চেষ্টা করুন।',
};
