/**
 * Words overlay for 'pa': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'ਇਸ ਤਾਰੀਖ਼ ਤੱਕ ਮਾਨਯੋਗ',
  "We've told the owners; the order is placed only after an owner says yes.":
    'ਅਸੀਂ ਮਾਲਕਾਂ ਨੂੰ ਦੱਸ ਦਿੱਤਾ ਹੈ; ਆਰਡਰ ਸਿਰਫ਼ ਮਾਲਕ ਦੇ ਹਾਂ ਕਹਿਣ ਤੋਂ ਬਾਅਦ ਹੀ ਲਗਾਇਆ ਜਾਵੇਗਾ।',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'ਮਾਲਕਾਂ ਨੂੰ ਪਹਿਲਾਂ ਹੀ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ; ਆਰਡਰ ਸਿਰਫ਼ ਮਾਲਕ ਦੇ ਹਾਂ ਕਹਿਣ ਤੋਂ ਬਾਅਦ ਹੀ ਲਗਾਇਆ ਜਾਵੇਗਾ।',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'ਤੁਹਾਡਾ ਇੱਕ ਆਰਡਰ ਹੁਣੇ ਤੁਹਾਡੀ "ਹਾਂ" ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ — ਇਹ ਉਸ ਵਿੱਚ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ। ਪਹਿਲਾਂ ਉਹ ਪੂਰਾ ਕਰੋ; ਜੇ ਤੁਸੀਂ ਮੈਨੇਜਰ ਦਾ ਆਰਡਰ ਵੀ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਬਾਲਣ, KL ਅਤੇ ਦਿਨ ਲਿਖੋ।',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'ਤੁਹਾਡਾ ਇੱਕ ਆਰਡਰ ਪਹਿਲਾਂ ਹੀ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ — ਇਹ ਉਸ ਵਿੱਚ ਨਹੀਂ ਜੋੜਿਆ ਗਿਆ। ਇਸ ਨੂੰ ਉਸ ਆਰਡਰ ਵਿੱਚ ਜੋੜਨ ਲਈ ਬਾਲਣ ਅਤੇ KL ਲਿਖੋ; ਵੱਖਰੇ ਆਰਡਰ ਲਈ ਇਹ ਦੱਸੋ।',
  'To order it, write the fuel, the KL and the day.': 'ਆਰਡਰ ਕਰਨ ਲਈ ਬਾਲਣ, KL ਅਤੇ ਦਿਨ ਲਿਖੋ।',
  "We'll check this and reply right here.": 'ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'ਅਸੀਂ ਇਸ ਵੇਲੇ ਥੋੜ੍ਹੇ ਰੁੱਝੇ ਹੋਏ ਹਾਂ। ਤੁਸੀਂ ਜੋ ਵੀ ਪੁੱਛਿਆ ਹੈ ਉਹ ਸਾਡੇ ਤੱਕ ਪਹੁੰਚ ਗਿਆ ਹੈ — ਅਸੀਂ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ — ਰਿਪੋਰਟ, ਘਣਤਾ, ਸਟਾਫ਼ ਦੇ ਪੁਆਇੰਟ, ਜਾਂ ਕੋਈ ਕਾਗਜ਼?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'ਅਸੀਂ {date} ਦੀ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਰਿਪੋਰਟ ਭੇਜ ਦਿੱਤੀ ਹੈ। ਸਾਡੇ ਮੈਸੇਜ ਦਾ ਬਟਨ ਇਸ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} ਦੀ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ। ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਸੀਂ ਇਹ ਇੱਥੇ ਭੇਜਾਂਗੇ।',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} ਦੀ ਰਿਪੋਰਟ ਹਾਲੇ ਤਿਆਰ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} ਦੀ ਰਿਪੋਰਟ ਠੀਕ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ। ਠੀਕ ਹੋਣ ਸਾਰ ਅਸੀਂ ਠੀਕ ਕੀਤੀ ਹੋਈ ਰਿਪੋਰਟ ਇੱਥੇ ਭੇਜਾਂਗੇ।',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} ਦੀ ਰਿਪੋਰਟ ਹਾਲੇ ਤਿਆਰ ਨਹੀਂ ਹੈ। ਸਾਡੇ ਕੋਲ ਸਭ ਤੋਂ ਨਵੀਂ ਰਿਪੋਰਟ {have} ਦੀ ਹੈ, ਅਤੇ ਉਹ ਅਸੀਂ ਪਹਿਲਾਂ ਹੀ ਭੇਜ ਦਿੱਤੀ ਹੈ — ਸਾਡੇ ਮੈਸੇਜ ਦਾ ਬਟਨ ਉਸ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ।',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} ਦੀ ਰਿਪੋਰਟ ਹਾਲੇ ਤਿਆਰ ਨਹੀਂ ਹੈ। ਸਾਡੇ ਕੋਲ ਸਭ ਤੋਂ ਤਾਜ਼ਾ ਰਿਪੋਰਟ {have} ਦੀ ਹੈ, ਅਤੇ ਅਸੀਂ ਉਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ।',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} ਦੀ ਰਿਪੋਰਟ ਹਾਲੇ ਤਿਆਰ ਨਹੀਂ ਹੈ। ਸਾਡੇ ਕੋਲ ਸਭ ਤੋਂ ਤਾਜ਼ਾ ਰਿਪੋਰਟ {have} ਦੀ ਹੈ, ਅਤੇ ਉਹ ਠੀਕ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
  'Sending the report for {date} again.': '{date} ਦੀ ਰਿਪੋਰਟ ਦੁਬਾਰਾ ਭੇਜ ਰਹੇ ਹਾਂ।',
  'The density register page for {date} has reached us.':
    '{date} ਦੇ ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਸਾਡੇ ਤੱਕ ਪਹੁੰਚ ਗਿਆ ਹੈ।',
  "The density register page for {date} hasn't reached us.":
    '{date} ਦੇ ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਸਾਡੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ।',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} ਦੇ ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਸਾਡੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ। ਉਸ ਦਿਨ ਦੇ ਪੰਨੇ ਦੀ ਫੋਟੋ ਇੱਥੇ ਹੀ ਭੇਜੋ।',
  'The most recent density register page we have is for {date}.':
    'ਸਾਡੇ ਕੋਲ ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਸਭ ਤੋਂ ਤਾਜ਼ਾ ਪੰਨਾ {date} ਦਾ ਹੈ।',
  'No density register page has reached us yet.':
    'ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਕੋਈ ਵੀ ਪੰਨਾ ਹਾਲੇ ਤੱਕ ਸਾਡੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ।',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} ਲਈ ਸਾਡੇ ਕੋਲ ਅਜੇ ਕੁਝ ਦਰਜ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ।',
  'Your outlet’s {field}: {value}': 'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ {field}: {value} — {expiry} ਤੱਕ ਮਾਨਯੋਗ।',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ {field}: {value} — ਇਹ {expiry} ਨੂੰ ਖ਼ਤਮ ਹੋ ਗਿਆ।',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'ਤੁਹਾਡਾ {field} ਹਾਲੇ ਸਾਡੇ ਰਿਕਾਰਡ ਵਿੱਚ ਨਹੀਂ ਹੈ। ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਜੋੜ ਦੇਵਾਂਗੇ।',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'ਇਹ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਜਾਣਕਾਰੀ ਸਾਡੇ ਰਿਕਾਰਡ ਵਿੱਚ ਹੈ: {items}। ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਨੂੰ ਕਿਹੜੀ ਚਾਹੀਦੀ ਹੈ।',
  'No outlet details are recorded with us yet.':
    'ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਕੋਈ ਜਾਣਕਾਰੀ ਹਾਲੇ ਸਾਡੇ ਕੋਲ ਦਰਜ ਨਹੀਂ ਹੈ।',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'ਇਹ ਹਾਲੇ ਬਾਕੀ ਹਨ: {items}। ਪੂਰੀ ਸੂਚੀ, ਅਤੇ ਫੋਟੋਆਂ ਕਿੱਥੇ ਭੇਜਣੀਆਂ ਹਨ, ਇਹ ਹੇਠਾਂ Kavach ਬਟਨ ਦੇ ਹੇਠ ਹੈ।',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਪਾਸੇ ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ ਹੈ। MDG ਅਜੇ ਜੋ ਜਾਂਚ ਰਿਹਾ ਹੈ, ਉਹ ਹੇਠਾਂ Kavach ਬਟਨ ਦੇ ਹੇਠ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ।',
  'The team has {points} points for {month}.': '{month} ਲਈ ਟੀਮ ਦੇ {points} ਪੁਆਇੰਟ ਹਨ।',
  '{name} is marked on leave for {date}.': '{name} {date} ਲਈ ਛੁੱਟੀ ਉੱਤੇ ਦਰਜ ਹੈ।',
  '{name} is not marked on leave for {date}.': '{name} {date} ਲਈ ਛੁੱਟੀ ਉੱਤੇ ਦਰਜ ਨਹੀਂ ਹੈ।',
  'Points were last submitted for {date} — {points} points.':
    'ਪੁਆਇੰਟ ਆਖ਼ਰੀ ਵਾਰ {date} ਲਈ ਜਮ੍ਹਾਂ ਕੀਤੇ ਗਏ ਸਨ — {points} ਪੁਆਇੰਟ।',
  'No points have been submitted yet.': 'ਹਾਲੇ ਤੱਕ ਕੋਈ ਪੁਆਇੰਟ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕੀਤੇ ਗਏ।',
  'These services are running for your outlet: {services}':
    'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਇਹ ਸੇਵਾਵਾਂ ਚੱਲ ਰਹੀਆਂ ਹਨ: {services}',
  'No services are running for your outlet at the moment.':
    'ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਕੋਈ ਸੇਵਾ ਨਹੀਂ ਚੱਲ ਰਹੀ।',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਨਹੀਂ ਚੱਲ ਰਹੀ। ਜਿਹੜੀਆਂ ਚੱਲ ਰਹੀਆਂ ਹਨ ਉਹ ਇਹ ਹਨ: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਨਹੀਂ ਚੱਲ ਰਹੀ, ਅਤੇ ਇਸ ਲਈ ਕੋਈ ਹੋਰ ਸੇਵਾ ਵੀ ਨਹੀਂ ਚੱਲ ਰਹੀ।',
  'The last work logged was on {date} — {service}.':
    'ਆਖ਼ਰੀ ਦਰਜ ਕੀਤਾ ਕੰਮ {date} ਨੂੰ ਸੀ — {service}।',
  'No work has been logged yet.': 'ਹਾਲੇ ਤੱਕ ਕੋਈ ਕੰਮ ਦਰਜ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।',
  'We need these papers from you: {items}': 'ਸਾਨੂੰ ਤੁਹਾਡੇ ਤੋਂ ਇਹ ਕਾਗਜ਼ਾਤ ਚਾਹੀਦੇ ਹਨ: {items}',
  'No papers are outstanding right now.': 'ਇਸ ਵੇਲੇ ਕੋਈ ਕਾਗਜ਼ਾਤ ਬਕਾਇਆ ਨਹੀਂ ਹਨ।',
  'These papers of yours are on our file: {items}':
    'ਤੁਹਾਡੇ ਇਹ ਕਾਗਜ਼ਾਤ ਸਾਡੇ ਰਿਕਾਰਡ ਵਿੱਚ ਹਨ: {items}',
  'None of your papers are on our file yet.':
    'ਤੁਹਾਡੇ ਕੋਈ ਵੀ ਕਾਗਜ਼ਾਤ ਹਾਲੇ ਸਾਡੇ ਰਿਕਾਰਡ ਵਿੱਚ ਨਹੀਂ ਹਨ।',
  'These papers are running out: {items}': 'ਇਹ ਕਾਗਜ਼ਾਤ ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ ਹਨ: {items}',
  'Your {paper} — it expired on {expiry}.': 'ਤੁਹਾਡਾ {paper} — ਇਹ {expiry} ਨੂੰ ਖ਼ਤਮ ਹੋ ਗਿਆ।',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'ਤੁਹਾਡਾ {paper} ਸਾਡੇ ਰਿਕਾਰਡ ਵਿੱਚ ਹੈ। ਇਸ ਦੇ ਸਾਹਮਣੇ ਮਾਨਯੋਗਤਾ ਦੀ ਕੋਈ ਤਾਰੀਖ਼ ਦਰਜ ਨਹੀਂ ਹੈ।',
  'Sending your {paper}.': 'ਤੁਹਾਡਾ {paper} ਭੇਜ ਰਹੇ ਹਾਂ।',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'ਤੁਹਾਡਾ {paper} ਭੇਜ ਰਹੇ ਹਾਂ। ਇਹ ਹੁਣ ਮਿਆਦ ਵਿੱਚ ਨਹੀਂ ਹੈ — {validity}।',
  "We'll check the rest and reply right here.":
    'ਅਸੀਂ ਬਾਕੀ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਤੋਂ ਕੁਝ ਵੀ ਉਡੀਕਿਆ ਨਹੀਂ ਜਾ ਰਿਹਾ — ਜੋ ਬਾਕੀ ਹੈ ਉਹ ਸਾਡੇ ਪਾਸੇ ਹੈ।',
  'We need these from you: {items}': 'ਸਾਨੂੰ ਤੁਹਾਡੇ ਤੋਂ ਇਹ ਚਾਹੀਦਾ ਹੈ: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'ਤੁਹਾਡੇ ਪਾਸੇ ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ ਹੈ। ਇਹ ਸਾਡੇ ਕੋਲ ਹਨ ਅਤੇ ਅਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ: {items}',
  "You're welcome. Anything else, just say so here.":
    'ਕੋਈ ਗੱਲ ਨਹੀਂ। ਹੋਰ ਕੁਝ ਵੀ ਚਾਹੀਦਾ ਹੋਵੇ ਤਾਂ ਇੱਥੇ ਹੀ ਦੱਸੋ।',
  'All good here, thank you! What would you like to check about your outlet?':
    'ਇੱਥੇ ਸਭ ਠੀਕ ਹੈ, ਧੰਨਵਾਦ! ਤੁਸੀਂ ਆਪਣੇ ਪੈਟਰੋਲ ਪੰਪ ਬਾਰੇ ਕੀ ਜਾਂਚਣਾ ਚਾਹੋਗੇ?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ਇਹ ਅੰਕੜਾ ਅਸੀਂ ਚੈਟ ਉੱਤੇ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "Right — we'll take this up and reply right here.":
    'ਠੀਕ ਹੈ — ਅਸੀਂ ਇਹ ਵੇਖਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "Got what you sent. We'll take a look and reply right here.":
    'ਤੁਹਾਡਾ ਭੇਜਿਆ ਮਿਲ ਗਿਆ। ਅਸੀਂ ਵੇਖਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ਅਸੀਂ ਇਹ ਵੌਇਸ ਨੋਟ ਸਮਝ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਰਿਕਾਰਡ ਕਰੋ, ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ।',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'ਇਹ ਵੌਇਸ ਨੋਟ ਸਾਡੇ ਲਈ ਬਹੁਤ ਲੰਮਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਛੋਟਾ ਭੇਜੋ, ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ।',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ਅਸੀਂ ਇਹ ਵੌਇਸ ਨੋਟ ਸਮਝ ਨਹੀਂ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖਾਂਗੇ — ਜਾਂ ਤੁਸੀਂ ਇਸ ਨੂੰ ਇੱਥੇ ਲਿਖ ਸਕਦੇ ਹੋ।',
  "This one needs a proper look from us — we'll reply right here.":
    'ਇਸ ਨੂੰ ਸਾਡੇ ਵੱਲੋਂ ਧਿਆਨ ਨਾਲ ਵੇਖਣ ਦੀ ਲੋੜ ਹੈ — ਅਸੀਂ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'ਇਸ ਦਾ ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਪੱਕਾ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹਾਂ — ਅਸੀਂ ਜਾਂਚ ਕਰਕੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  'We will see this in the morning and reply right here.':
    'ਅਸੀਂ ਇਹ ਸਵੇਰੇ ਵੇਖਾਂਗੇ ਅਤੇ ਇੱਥੇ ਹੀ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ਅਸੀਂ ਇਹ ਸਮਝ ਨਹੀਂ ਸਕੇ, ਇਸ ਲਈ ਤੁਹਾਡੇ ਮੈਸੇਜ ਵੇਖ ਰਹੇ ਹਾਂ। ਅਸੀਂ ਇੱਥੇ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'ਅਸੀਂ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਆਪਣੇ ਪੰਪ ਦਾ ਰਿਕਾਰਡ ਵੇਖ ਸਕਦੇ ਹਾਂ। ਜੇ ਇਹ ਕਿਸੇ ਹੋਰ ਪੈਟਰੋਲ ਪੰਪ ਬਾਰੇ ਹੈ, ਤਾਂ ਸਾਨੂੰ ਇੱਥੇ ਹੀ ਦੱਸੋ।',
  "Tell us the name and we'll check it for you.":
    'ਸਾਨੂੰ ਨਾਮ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਜਾਂਚ ਕਰ ਦੇਵਾਂਗੇ।',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} ਦੇ ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਮਿਲ ਗਿਆ ਹੈ ਅਤੇ ਰਿਕਾਰਡ ਵਿੱਚ ਹੈ। ਅਸੀਂ ਵੇਖਾਂਗੇ।',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ਫੋਟੋ ਮਿਲ ਗਈ। ਕਈ ਚੀਜ਼ਾਂ ਉਡੀਕ ਵਿੱਚ ਹਨ — {items} — ਇਸ ਲਈ ਅਸੀਂ ਪੱਕਾ ਨਹੀਂ ਕਹਿ ਸਕਦੇ ਕਿ ਇਹ ਕਿਸ ਲਈ ਹੈ। ਜਿਸ ਲਈ ਹੈ, ਉਸ ਲਈ ਸਾਡੇ ਮੈਸੇਜ ਉੱਤੇ “ਫੋਟੋ ਭੇਜੋ” ਦਬਾਓ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੀ ਵੇਖਾਂਗੇ।',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ਫੋਟੋ ਮਿਲ ਗਈ, ਸਾਡੇ ਕੋਲ ਹੈ। ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਪਾਸੇ ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ ਹੈ, ਪਰ ਅਸੀਂ ਫਿਰ ਵੀ ਇਸ ਨੂੰ ਵੇਖਾਂਗੇ।',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ਫੋਟੋ ਮਿਲ ਗਈ, ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖਾਂਗੇ। ਪਰ ਤੁਹਾਡਾ ਆਰਡਰ ਹਾਲੇ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ — ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਸਾਡੇ ਸਵਾਲ ਦਾ ਜਵਾਬ ਇੱਥੇ ਦਿਓ।',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ਫੋਟੋ ਮਿਲ ਗਈ, ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖਾਂਗੇ। ਪਰ ਤੁਹਾਡਾ ਆਰਡਰ ਹਾਲੇ ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ — ਹੇਠਾਂ ਸਾਡੇ ਸਵਾਲ ਦਾ ਆਪਣਾ ਜਵਾਬ ਚੁਣੋ, ਜਾਂ ਇੱਥੇ ਲਿਖੋ।',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ਫੋਟੋ ਮਿਲ ਗਈ, ਸਾਡੇ ਕੋਲ ਹੈ, ਪਰ ਅਸੀਂ ਇਸ ਨੂੰ ਉਸ ਦਿਨ ਦੇ ਰਜਿਸਟਰ ਵਿੱਚ ਨਹੀਂ ਜੋੜ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਠੀਕ ਕਰ ਲਵਾਂਗੇ।',
  'Autopay has ended': 'Autopay ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ',
  'We will refund your first month. Our team will call you about it.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦਾ ਰਿਫੰਡ ਕਰਾਂਗੇ। ਸਾਡੀ ਟੀਮ ਇਸ ਬਾਰੇ ਤੁਹਾਨੂੰ ਫ਼ੋਨ ਕਰੇਗੀ।',
  'Refund done': 'ਰਿਫੰਡ ਹੋ ਗਿਆ',
  'Payment date moved': 'ਭੁਗਤਾਨ ਦੀ ਤਾਰੀਖ਼ ਬਦਲੀ ਗਈ',
  'Payment received': 'ਭੁਗਤਾਨ ਮਿਲ ਗਿਆ',
  'Got it, thank you. Anything else you wanted to ask?': 'ਸਮਝ ਗਏ, ਧੰਨਵਾਦ। ਹੋਰ ਕੁਝ ਪੁੱਛਣਾ ਸੀ?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'ਹੋ ਗਿਆ — MDG ਟੀਮ ਵਿੱਚੋਂ ਕੋਈ ਤੁਹਾਨੂੰ ਫ਼ੋਨ ਕਰੇਗਾ। ਅਸੀਂ ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ ਕੰਮ ਕਰਦੇ ਹਾਂ।',
  'We have finished this.': 'ਅਸੀਂ ਇਹ ਪੂਰਾ ਕਰ ਲਿਆ ਹੈ।',
  'New message': 'ਨਵਾਂ ਮੈਸੇਜ',
  'You have a new message': 'ਤੁਹਾਡਾ ਇੱਕ ਨਵਾਂ ਮੈਸੇਜ ਆਇਆ ਹੈ',
  '🎤 Voice message': '🎤 ਵੌਇਸ ਮੈਸੇਜ',
  '📷 Photo': '📷 ਫੋਟੋ',
  '🎬 Video': '🎬 ਵੀਡੀਓ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'ਮਾਫ਼ ਕਰਨਾ, ਇਸ ਵਿੱਚ ਥੋੜ੍ਹਾ ਹੋਰ ਸਮਾਂ ਲੱਗ ਰਿਹਾ ਹੈ। ਅਸੀਂ ਇਸ ਉੱਤੇ ਕੰਮ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਜਲਦੀ ਹੀ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'Tap “Send photo” below.': 'ਹੇਠਾਂ “ਫੋਟੋ ਭੇਜੋ” ਦਬਾਓ।',
  'Tap “Send photo” below, or choose a file.': 'ਹੇਠਾਂ “ਫੋਟੋ ਭੇਜੋ” ਦਬਾਓ, ਜਾਂ ਕੋਈ ਫ਼ਾਈਲ ਚੁਣੋ।',
  'We could not open that file. Please send a photo or PDF.':
    'ਅਸੀਂ ਇਹ ਫ਼ਾਈਲ ਖੋਲ੍ਹ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਫੋਟੋ ਜਾਂ PDF ਭੇਜੋ।',
  'We could not open that file. Please send a photo.':
    'ਅਸੀਂ ਇਹ ਫ਼ਾਈਲ ਖੋਲ੍ਹ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਫੋਟੋ ਭੇਜੋ।',
  'We already have one for this and are checking it.':
    'ਸਾਡੇ ਕੋਲ ਇਸ ਲਈ ਪਹਿਲਾਂ ਹੀ ਇੱਕ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ।',
  'We could not record this photo. We will look at it.':
    'ਅਸੀਂ ਇਹ ਫੋਟੋ ਦਰਜ ਨਹੀਂ ਕਰ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖਾਂਗੇ।',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। ਅਸੀਂ ਇਸ ਦੀ ਇੱਕ ਵਾਰ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਜਲਦੀ ਹੀ ਇੱਥੇ ਭੇਜਾਂਗੇ।',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'ਅਸੀਂ ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਰਿਪੋਰਟ ਹੁਣੇ ਨਹੀਂ ਬਣਾ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ।',
  'The IndianOil portal shows no dues for you.':
    'IndianOil ਪੋਰਟਲ ਵਿੱਚ ਤੁਹਾਡਾ ਕੋਈ ਬਕਾਇਆ ਨਹੀਂ ਦਿਸ ਰਿਹਾ।',
  "This month's earlier sales": 'ਇਸ ਮਹੀਨੇ ਦੀ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'ਮਹੀਨਾ ਬਦਲ ਗਿਆ ਹੈ — ਹੁਣ ਕੁੱਲ ਵਿੱਚ ਪੂਰਾ ਮਹੀਨਾ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਇੱਥੇ ਭਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ।',
  'Yes, this is right': 'ਹਾਂ, ਇਹ ਠੀਕ ਹੈ',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'ਇਸ ਮਹੀਨੇ ਦੇ ਕੁੱਲ ਵਿੱਚ ਸਾਡੀ ਪਹਿਲੀ ਰਿਪੋਰਟ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਦਿਨ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਆਪਣੇ ਰਜਿਸਟਰ ਤੋਂ ਉਹ ਅੰਕੜਾ ਭਰੋ।',
  "Fill in this month's earlier sales": 'ਇਸ ਮਹੀਨੇ ਦੀ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ ਭਰੋ',
  'The report you asked for.': 'ਤੁਹਾਡੀ ਮੰਗੀ ਹੋਈ ਰਿਪੋਰਟ।',
  'Fuel purchase invoice': 'ਫਿਊਲ ਖ਼ਰੀਦ ਦਾ ਇਨਵੌਇਸ',
  'Deposit from the dealer': 'ਡੀਲਰ ਵੱਲੋਂ ਜਮ੍ਹਾਂ ਰਕਮ',
  'Fleet card sales settled': 'ਫਲੀਟ ਕਾਰਡ ਦੀ ਵਿਕਰੀ ਦਾ ਨਿਪਟਾਰਾ ਹੋ ਗਿਆ',
  'Commission paid to the dealer': 'ਡੀਲਰ ਨੂੰ ਦਿੱਤਾ ਗਿਆ ਕਮਿਸ਼ਨ',
  'Interest charged on the outstanding': 'ਬਕਾਇਆ ਉੱਤੇ ਲਗਾਇਆ ਗਿਆ ਵਿਆਜ',
  'Charge on the account': 'ਖਾਤੇ ਉੱਤੇ ਚਾਰਜ',
  'Loan / EMI recovery': 'ਕਰਜ਼ਾ / EMI ਦੀ ਵਸੂਲੀ',
  'Entry posted on the wrong side': 'ਐਂਟਰੀ ਗ਼ਲਤ ਪਾਸੇ ਪਾਈ ਗਈ',
  'Unrecognised ledger entry': 'ਅਣਪਛਾਤੀ ਖਾਤਾ-ਬਹੀ ਐਂਟਰੀ',
  'Outstanding does not match the portal': 'ਬਕਾਇਆ ਪੋਰਟਲ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ',
  Diesel: 'ਡੀਜ਼ਲ',
  Petrol: 'ਪੈਟਰੋਲ',
  'Pump details': 'ਪੰਪ ਦੀ ਜਾਣਕਾਰੀ',
  'A few things about your pump. Fill them once; you can change them later.':
    'ਤੁਹਾਡੇ ਪੰਪ ਬਾਰੇ ਕੁਝ ਗੱਲਾਂ। ਇਹ ਇੱਕ ਵਾਰ ਭਰੋ; ਬਾਅਦ ਵਿੱਚ ਬਦਲ ਸਕਦੇ ਹੋ।',
  "Please fill in your pump's details — it takes a minute.":
    'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਪੰਪ ਦੀ ਜਾਣਕਾਰੀ ਭਰੋ — ਇੱਕ ਮਿੰਟ ਲੱਗਦਾ ਹੈ।',
  'Fill in your pump details': 'ਆਪਣੇ ਪੰਪ ਦੀ ਜਾਣਕਾਰੀ ਭਰੋ',
  'Which state is your petrol pump in?': 'ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਕਿਸ ਰਾਜ ਵਿੱਚ ਹੈ?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'ਬੈਂਕ ਦੀਆਂ ਛੁੱਟੀਆਂ ਹਰ ਰਾਜ ਵਿੱਚ ਵੱਖਰੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। ਇਸ ਨਾਲ ਤੁਹਾਡੀਆਂ ਉਧਾਰ ਦੀਆਂ ਅੰਤਿਮ ਤਾਰੀਖ਼ਾਂ ਸਹੀ ਰਹਿੰਦੀਆਂ ਹਨ।',
  email: 'ਈ-ਮੇਲ',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'ਅਸੀਂ ਹੁਣੇ ਤੁਹਾਡਾ ਬਿੱਲ ਦੁਬਾਰਾ ਨਹੀਂ ਭੇਜ ਸਕੇ। ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਫਿਰ ਕਹੋ, ਜਾਂ ਉੱਪਰ ਬਿੱਲ ਵਾਲੀ ਪੱਟੀ ਉੱਤੇ "ਦੁਬਾਰਾ ਭੇਜੋ" ਦਬਾਓ।',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ਬਿੱਲ ਦੁਬਾਰਾ ਲੈਣ ਲਈ, ਉੱਪਰ ਬਿੱਲ ਵਾਲੀ ਪੱਟੀ ਉੱਤੇ "ਦੁਬਾਰਾ ਭੇਜੋ" ਦਬਾਓ।',
  'Complete payment': 'ਭੁਗਤਾਨ ਪੂਰਾ ਕਰੋ',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ! ਇਹ MDG ਦੀ ਟੀਮ ਨਾਲ ਤੁਹਾਡੀ ਸਿੱਧੀ ਚੈਟ ਹੈ — ਇੱਥੇ ਕੁਝ ਵੀ ਪੁੱਛੋ। ਹੇਠਾਂ ਐਪ ਕਿਵੇਂ ਕੰਮ ਕਰਦੀ ਹੈ, ਇਸ ਬਾਰੇ ਇੱਕ ਛੋਟੀ ਵੀਡੀਓ ਹੈ। ਇਸ ਵਿੱਚ ਇਹ ਵੀ ਦਿਖਾਇਆ ਗਿਆ ਹੈ ਕਿ ਆਪਣੇ ਸਾਂਝੇਦਾਰ ਨੂੰ ਦੂਜੇ ਮਾਲਕ ਵਜੋਂ ਕਿਵੇਂ ਜੋੜਨਾ ਹੈ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਦੋਵੇਂ ਉਹ ਭਰ ਸਕੋ ਜੋ ਅਸੀਂ ਪੁੱਛਦੇ ਹਾਂ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ, ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਕਿਸ ਕੰਪਨੀ ਨਾਲ ਹੈ।',
  'First step: pick your company below.': 'ਪਹਿਲਾ ਕਦਮ: ਹੇਠਾਂ ਆਪਣੀ ਕੰਪਨੀ ਚੁਣੋ।',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'ਬਿੱਲ ਕਿਸ ਨਾਮ ਅਤੇ ਪਤੇ ਉੱਤੇ ਬਣਾਇਆ ਜਾਵੇ? ਚਾਹੋ ਤਾਂ GST ਨੰਬਰ ਪਾ ਦਿਓ, ਜਾਂ ਛੱਡ ਦਿਓ।',
  'Your bill has been sent.': 'ਤੁਹਾਡਾ ਬਿੱਲ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'We have received your payment, thank you!': 'ਸਾਨੂੰ ਤੁਹਾਡਾ ਭੁਗਤਾਨ ਮਿਲ ਗਿਆ ਹੈ, ਧੰਨਵਾਦ!',
  'Thank you! We are now getting your services ready to start.':
    'ਧੰਨਵਾਦ! ਅਸੀਂ ਹੁਣ ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਤਿਆਰ ਕਰ ਰਹੇ ਹਾਂ।',
  'We helped you get started in the app.': 'ਅਸੀਂ ਐਪ ਵਿੱਚ ਤੁਹਾਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕੀਤੀ।',
  "We chose your pump's company for you.": 'ਅਸੀਂ ਤੁਹਾਡੇ ਪੰਪ ਦੀ ਕੰਪਨੀ ਤੁਹਾਡੇ ਲਈ ਚੁਣ ਲਈ।',
  'We filled in your bill details for you.': 'ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਤੁਹਾਡੇ ਬਿੱਲ ਦੀ ਜਾਣਕਾਰੀ ਭਰ ਦਿੱਤੀ ਹੈ।',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਸ਼ੁਰੂ ਹੋ ਗਈਆਂ ਹਨ। ਪਹਿਲੇ ਦਿਨਾਂ ਵਿੱਚ ਸਾਡੀ ਟੀਮ ਹਰ ਚੀਜ਼ ਉੱਤੇ ਨੇੜਿਓਂ ਨਜ਼ਰ ਰੱਖੇਗੀ।',
  "Your pump's company": 'ਤੁਹਾਡੇ ਪੰਪ ਦੀ ਕੰਪਨੀ',
  'Bill name and address': 'ਬਿੱਲ ਦਾ ਨਾਮ ਅਤੇ ਪਤਾ',
  'Your bill': 'ਤੁਹਾਡਾ ਬਿੱਲ',
  'Getting your services ready': 'ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਤਿਆਰ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ',
  'We helped you get started': 'ਅਸੀਂ ਤੁਹਾਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕੀਤੀ',
  'We chose your company': 'ਅਸੀਂ ਤੁਹਾਡੀ ਕੰਪਨੀ ਚੁਣ ਦਿੱਤੀ',
  'We filled in your bill details': 'ਅਸੀਂ ਤੁਹਾਡੇ ਬਿੱਲ ਦੀ ਜਾਣਕਾਰੀ ਭਰ ਦਿੱਤੀ',
  'Your services have started': 'ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਸ਼ੁਰੂ ਹੋ ਗਈਆਂ ਹਨ',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਕਿਸ ਕੰਪਨੀ ਨਾਲ ਹੈ। ਇਸ ਚੈਟ ਵਿੱਚ ਕੰਪਨੀ ਵਾਲਾ ਕਾਰਡ ਖੋਲ੍ਹੋ ਅਤੇ ਉਸ ਨੂੰ ਚੁਣੋ। ਕੋਈ ਵੀ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਇੱਥੇ ਪੁੱਛੋ।',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'ਤੁਹਾਡੇ ਬਿੱਲ ਦਾ ਨਾਮ ਅਤੇ ਪਤਾ ਅਜੇ ਬਾਕੀ ਹਨ। ਇਸ ਚੈਟ ਵਿੱਚ ਬਿੱਲ ਵਾਲਾ ਕਾਰਡ ਖੋਲ੍ਹੋ ਅਤੇ ਉਹ ਭਰ ਦਿਓ। ਕੋਈ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਇੱਥੇ ਪੁੱਛੋ।',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'ਤੁਹਾਡੇ ਪੋਰਟਲ ਲੌਗਇਨ ਅਜੇ ਬਾਕੀ ਹਨ। ਇਸ ਚੈਟ ਵਿੱਚ ਲੌਗਇਨ ਵਾਲਾ ਡੱਬਾ ਖੋਲ੍ਹੋ ਅਤੇ ਉਹ ਪਾ ਦਿਓ। ਕੋਈ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਇੱਥੇ ਪੁੱਛੋ।',
  'Add your portal logins': 'ਆਪਣੇ ਪੋਰਟਲ ਲੌਗਇਨ ਪਾਓ',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'ਤੁਸੀਂ ਕਿਹੜਾ ਪਾਸਵਰਡ ਬਦਲਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਹੇਠਾਂ ਚੁਣੋ — ਫਿਰ ਉੱਥੇ ਨਵਾਂ ਪਾਸਵਰਡ ਲਿਖੋ, ਜਾਂ "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?" ਦਬਾਓ।',
  'Which password to change': 'ਕਿਹੜਾ ਪਾਸਵਰਡ ਬਦਲਣਾ ਹੈ',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'ਕੀ ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਵੀ ਹੈ? ਜੇ ਹਾਂ, ਤਾਂ ਸਾਨੂੰ ਤੁਹਾਡਾ IndianOil Partners ਲੌਗਇਨ ਵੀ ਚਾਹੀਦਾ ਹੈ। ਹੇਠਾਂ ਹਾਂ ਜਾਂ ਨਹੀਂ ਦਬਾਓ।',
  'Do you also own a tanker?': 'ਕੀ ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਵੀ ਹੈ?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ਰੀਸੈੱਟ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਿਆ। ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil ਨੇ ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਮਿਆਦ ਪੁੱਗਿਆ ਕਰ ਦਿੱਤਾ ਹੈ (ਇਹ ਹਰ ਕੁਝ ਮਹੀਨਿਆਂ ਬਾਅਦ ਨਵਾਂ ਪਾਸਵਰਡ ਮੰਗਦਾ ਹੈ)। ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾ ਲਿਆ ਹੈ, ਤਾਂ ਉਹ ਹੇਠਾਂ ਲਿਖੋ। ਜੇ ਨਹੀਂ, ਤਾਂ "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?" ਦਬਾਓ — SDMS ਵਿੱਚ ਰਜਿਸਟਰ ਮੋਬਾਈਲ ਉੱਤੇ ਇੱਕ OTP ਆਵੇਗਾ; OTP ਅਤੇ ਆਪਣਾ ਨਵਾਂ ਪਾਸਵਰਡ ਇੱਥੇ ਲਿਖੋ, ਬਾਕੀ ਅਸੀਂ ਕਰ ਲਵਾਂਗੇ।',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਹੁਣ ਨਹੀਂ ਚੱਲ ਰਿਹਾ — ਹੋ ਸਕਦਾ ਹੈ ਇਹ ਬਦਲਿਆ ਗਿਆ ਹੋਵੇ। ਨਵਾਂ ਪਾਸਵਰਡ ਹੇਠਾਂ ਲਿਖੋ, ਜਾਂ OTP ਨਾਲ ਨਵਾਂ ਬਣਾਉਣ ਲਈ "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?" ਦਬਾਓ।',
  'Your SDMS password has expired': 'ਤੁਹਾਡੇ SDMS ਪਾਸਵਰਡ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ ਹੈ',
  'Your SDMS password is not working': 'ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Your SDMS password has expired, we need a new one':
    'ਤੁਹਾਡੇ SDMS ਪਾਸਵਰਡ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ ਹੈ, ਸਾਨੂੰ ਨਵਾਂ ਪਾਸਵਰਡ ਚਾਹੀਦਾ ਹੈ',
  'Your SDMS password is not working, we need a new one':
    'ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ, ਸਾਨੂੰ ਨਵਾਂ ਪਾਸਵਰਡ ਚਾਹੀਦਾ ਹੈ',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'ਤੁਹਾਡਾ ਨਵਾਂ IRAS ਪਾਸਵਰਡ IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਲੱਗ ਗਿਆ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਸੰਭਾਲ ਲਿਆ ਹੈ। ਤੁਹਾਡੀਆਂ ਰਿਪੋਰਟਾਂ ਥੋੜ੍ਹੀ ਦੇਰ ਵਿੱਚ ਫਿਰ ਆਉਣੀਆਂ ਸ਼ੁਰੂ ਹੋ ਜਾਣਗੀਆਂ।',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ IRAS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ ਹੈ। IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਬਦਲਾਅ ਦੀ ਸਾਫ਼ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕੀਤੀ — ਅਗਲੀ ਵਾਰ ਜਦੋਂ ਤੁਹਾਡੀਆਂ ਰਿਪੋਰਟਾਂ ਚੱਲਣਗੀਆਂ ਤਾਂ ਇਸ ਦੀ ਜਾਂਚ ਹੋਵੇਗੀ, ਅਤੇ ਜੇ ਇਹ ਨਾ ਚੱਲਿਆ, ਤਾਂ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'ਤੁਹਾਡਾ ਨਵਾਂ Old SDMS ਪਾਸਵਰਡ IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਲੱਗ ਗਿਆ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਸੰਭਾਲ ਲਿਆ ਹੈ।',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ Old SDMS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ ਹੈ। IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਬਦਲਾਅ ਦੀ ਸਾਫ਼ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕੀਤੀ — ਜੇ ਇਹ ਨਾ ਚੱਲੇ, ਤਾਂ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'ਤੁਹਾਡਾ ਨਵਾਂ SDMS ਪਾਸਵਰਡ IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਲੱਗ ਗਿਆ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਸੰਭਾਲ ਲਿਆ ਹੈ। ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਥੋੜ੍ਹੀ ਦੇਰ ਵਿੱਚ ਫਿਰ ਚੱਲਣਗੀਆਂ।',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ SDMS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ ਹੈ। IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਬਦਲਾਅ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕੀਤੀ, ਇਸ ਲਈ ਅਗਲੀ ਵਾਰ ਜਦੋਂ ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਚੱਲਣਗੀਆਂ ਤਾਂ ਇਸ ਦੀ ਜਾਂਚ ਹੋਵੇਗੀ।',
  'We saved your new IRAS password': 'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ IRAS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ',
  'We saved your new Old SDMS password': 'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ Old SDMS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ',
  'We saved your new SDMS password': 'ਅਸੀਂ ਤੁਹਾਡਾ ਨਵਾਂ SDMS ਪਾਸਵਰਡ ਸੰਭਾਲ ਲਿਆ',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਰੀਸੈੱਟ ਲਈ ਇਹ user ID ਨਹੀਂ ਮੰਨੀ। ਡੱਬੇ ਵਿੱਚ ਆਪਣੀ IRAS user ID ਲਿਖੋ, ਫਿਰ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil ਕੋਲ ਇਸ IRAS ਲੌਗਇਨ ਲਈ ਕੋਈ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ OTP ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ। ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨੂੰ ਇਹ ਜੋੜਨ ਲਈ ਕਹੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਸਾਨੂੰ ਵੀ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil ਕੋਲ ਇਸ ਲੌਗਇਨ ਲਈ ਕੋਈ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ OTP ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ। ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨੂੰ ਇਹ ਜੋੜਨ ਲਈ ਕਹੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਸਾਨੂੰ ਵੀ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'ਇਸ OTP ਦਾ ਸਮਾਂ ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ। ਨਵਾਂ OTP ਲੈਣ ਲਈ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ OTP ਵਾਲਾ ਫਾਰਮ ਬੰਦ ਕਰ ਦਿੱਤਾ। ਨਵਾਂ OTP ਲੈਣ ਲਈ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'Stopped: the new password was saved in the box instead.':
    'ਰੁਕ ਗਿਆ: ਨਵਾਂ ਪਾਸਵਰਡ ਇਸ ਦੀ ਥਾਂ ਡੱਬੇ ਵਿੱਚ ਸੰਭਾਲ ਲਿਆ ਗਿਆ ਸੀ।',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil ਕੋਲ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਦੇ SDMS ਲੌਗਇਨ ਲਈ ਕੋਈ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ OTP ਨਹੀਂ ਭੇਜਿਆ ਜਾ ਸਕਿਆ। ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨੂੰ ਇਹ ਜੋੜਨ ਲਈ ਕਹੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਸਾਨੂੰ ਵੀ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਦਾ SAP ਕੋਡ ਰੀਸੈੱਟ ਲਈ ਨਹੀਂ ਮੰਨਿਆ। ਸਾਨੂੰ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਸੁਲਝਾ ਲਵਾਂਗੇ।',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਹੁਣੇ ਠੀਕ ਜਵਾਬ ਨਹੀਂ ਦਿੱਤਾ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'The reset could not start just now. Please try again in a minute.':
    'ਰੀਸੈੱਟ ਹੁਣੇ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਮਿੰਟ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'Last inspection report (HPCL)': 'ਆਖ਼ਰੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ਰਿਪੋਰਟ ਦੇ ਉਸ ਪੰਨੇ ਦੀ ਸਾਫ਼ ਫੋਟੋ ਭੇਜੋ ਜਿਸ ਉੱਤੇ ਨਿਰੀਖਣ ਦੀ ਤਾਰੀਖ਼, ਸਮਾਂ, ਅਤੇ ਮੀਟਰ ਤੇ ਟੈਂਕ ਦੀਆਂ ਰੀਡਿੰਗਾਂ ਹਨ। ਜੇ ਕਈ ਪੰਨੇ ਹਨ ਤਾਂ ਹਰ ਇੱਕ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'A reminder: please send a photo of your last inspection report.':
    'ਯਾਦ ਕਰਵਾਉਣਾ ਹੈ: ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਆਖ਼ਰੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Please send a photo of your last inspection report.':
    'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਆਖ਼ਰੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ਹੁਣੇ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਖੁੱਲ੍ਹ ਰਿਹਾ, ਇਸ ਲਈ ਅਸੀਂ ਤੁਹਾਡਾ ਸਟਾਕ ਨਹੀਂ ਵੇਖ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ 10-15 ਮਿੰਟਾਂ ਬਾਅਦ ਦੁਬਾਰਾ ਪੁੱਛੋ।',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS ਨੇ ਤੁਹਾਡਾ ਲੌਗਇਨ ਨਹੀਂ ਮੰਨਿਆ, ਇਸ ਲਈ ਅਸੀਂ ਤੁਹਾਡਾ ਸਟਾਕ ਨਹੀਂ ਵੇਖ ਸਕੇ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'IRAS ਕੋਲ ਪਿਛਲੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਤੁਹਾਡੇ ਟੈਂਕਾਂ ਦੀ ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ ਹੈ। ਲੱਗਦਾ ਹੈ ਪੰਪ ਦਾ ਆਟੋਮੇਸ਼ਨ (FCC) IRAS ਨੂੰ ਡੇਟਾ ਨਹੀਂ ਭੇਜ ਰਿਹਾ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ।',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ਅਸੀਂ ਅੱਜ ਪੋਰਟਲ ਉੱਤੇ ਤੁਹਾਡਾ ਸਟਾਕ ਕਈ ਵਾਰ ਜਾਂਚ ਚੁੱਕੇ ਹਾਂ, ਇਸ ਲਈ ਅੱਜ ਦੁਬਾਰਾ ਜਾਂਚ ਨਹੀਂ ਕਰ ਸਕਦੇ। ਕਿਰਪਾ ਕਰਕੇ ਭਲਕੇ ਦੁਬਾਰਾ ਪੁੱਛੋ।',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'ਇਹ ਤੁਹਾਡੇ ਟੈਂਕਾਂ ਦਾ ਸਟਾਕ ਹੈ, ਜਿਵੇਂ IRAS ਨੇ {t} ਵੇਲੇ ਦਿਖਾਇਆ ਸੀ:',
  Tank: 'ਟੈਂਕ',
  water: 'ਪਾਣੀ',
  'no reading': 'ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ',
  total: 'ਕੁੱਲ',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ, ਇਹ IRAS ਕੋਲ ਆਖ਼ਰੀ ਰੀਡਿੰਗ ਹੈ। ਉਸ ਤੋਂ ਬਾਅਦ ਕੋਈ ਨਵੀਂ ਨਹੀਂ ਆਈ।',
  'Send the mock drill report': 'ਮੌਕ ਡਰਿੱਲ ਦੀ ਰਿਪੋਰਟ ਭੇਜੋ',
  'Send 2 washroom photos': 'ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਭੇਜੋ',
  'Enter your eMaaptaul login': 'ਆਪਣਾ eMaaptaul ਲੌਗਇਨ ਪਾਓ',
  'Confirm your fuel order': 'ਆਪਣੇ ਫਿਊਲ ਆਰਡਰ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
  'Reply “yes” in the chat': 'ਚੈਟ ਵਿੱਚ “ਹਾਂ” ਲਿਖੋ',
  'MDG needs a photo from you': 'MDG ਨੂੰ ਤੁਹਾਡੀ ਇੱਕ ਫੋਟੋ ਚਾਹੀਦੀ ਹੈ',
  'Sign the letter and send it back': 'ਚਿੱਠੀ ਉੱਤੇ ਦਸਤਖ਼ਤ ਕਰੋ ਅਤੇ ਵਾਪਸ ਭੇਜੋ',
  'Choose your oil company': 'ਆਪਣੀ ਤੇਲ ਕੰਪਨੀ ਚੁਣੋ',
  'Fill in your billing details': 'ਆਪਣੇ ਬਿੱਲ ਦੀ ਜਾਣਕਾਰੀ ਭਰੋ',
  'See your bill': 'ਆਪਣਾ ਬਿੱਲ ਵੇਖੋ',
  'Give your portal logins': 'ਆਪਣੇ ਪੋਰਟਲ ਲੌਗਇਨ ਦਿਓ',
  'One step of your setup is waiting for you': 'ਤੁਹਾਡੇ ਸੈੱਟਅੱਪ ਦਾ ਇੱਕ ਕਦਮ ਤੁਹਾਡੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹੈ',
  Invoice: 'ਇਨਵੌਇਸ',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'ਅਸੀਂ IndianOil ਪੋਰਟਲ ਉੱਤੇ ਚਲਾਨ (TT Acknowledgement) ਹੁਣੇ ਨਹੀਂ ਭਰ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — ਅਸੀਂ ਚਲਾਨ (TT Acknowledgement) ਭਰ ਦਿੱਤਾ ਹੈ, ਵਾਹਨ ਦੀ ਹਾਲਤ ਸ਼ਾਨਦਾਰ (Excellent) ਭਰੀ ਗਈ ਹੈ। ਹਰ ਟੈਂਕਰ ਦੀ ਰਸੀਦ ਇੱਥੇ ਚੈਟ ਵਿੱਚ ਆ ਰਹੀ ਹੈ।',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ਅਸੀਂ ਇਹ ਚਲਾਨ ਹਾਲੇ ਨਹੀਂ ਭਰ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'ਅਸੀਂ ਬਾਕੀ ਚਲਾਨ ਹਾਲੇ ਨਹੀਂ ਭਰ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  "Invoice {n} was not in the portal's list.": 'ਇਨਵੌਇਸ {n} ਪੋਰਟਲ ਦੀ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਸੀ।',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'ਤੁਹਾਡੇ ਦੱਸੇ ਹੋਏ ਚਲਾਨ ਪਹਿਲਾਂ ਹੀ ਭਰੇ ਜਾ ਚੁੱਕੇ ਸਨ। ਭਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਬਚਿਆ।',
  'No unfilled challan was found on the portal.': 'ਪੋਰਟਲ ਉੱਤੇ ਕੋਈ ਨਾ-ਭਰਿਆ ਚਲਾਨ ਨਹੀਂ ਮਿਲਿਆ।',
  'STOCK VARIATION': 'ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ',
  'Stock check — what to do': 'ਸਟਾਕ ਦੀ ਜਾਂਚ — ਕੀ ਕਰਨਾ ਹੈ',
  'DAILY SALES REPORT': 'ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਰਿਪੋਰਟ',
  'Yesterday and today': 'ਬੀਤੇ ਕੱਲ੍ਹ ਅਤੇ ਅੱਜ ਦਾ ਹਿਸਾਬ',
  'CURRENT DATE AND TIME': 'ਤਾਰੀਖ਼ ਅਤੇ ਸਮਾਂ',
  'BUSINESS DATE': 'ਰਿਪੋਰਟ ਦੀ ਤਾਰੀਖ਼',
  'The evaporation allowance applies to a shortage only':
    'ਭਾਫ਼ ਬਣਨ ਦੀ ਗੁੰਜਾਇਸ਼ ਸਿਰਫ਼ ਕਮੀ ’ਤੇ ਲਾਗੂ ਹੁੰਦੀ ਹੈ',
  'Stock is fine': 'ਸਟਾਕ ਠੀਕ ਹੈ',
  'WITHIN PERMISSIBLE LIMIT': 'ਮਨਜ਼ੂਰ ਹੱਦ ਦੇ ਅੰਦਰ',
  'Stock is short beyond the limit': 'ਸਟਾਕ ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਵੱਧ ਘੱਟ ਹੈ',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਵੱਧ ਕਮੀ',
  'Stock is over beyond the limit': 'ਸਟਾਕ ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਵੱਧ ਹੈ',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਵੱਧ ਵਾਧਾ',
  'EXPLANATION WILL BE CALLED FOR': 'ਸਪੱਸ਼ਟੀਕਰਨ ਮੰਗਿਆ ਜਾਵੇਗਾ',
  'SALES CAN BE STOPPED IMMEDIATELY': 'ਵਿਕਰੀ ਤੁਰੰਤ ਰੋਕੀ ਜਾ ਸਕਦੀ ਹੈ',
  'WHAT TO DO': 'ਕੀ ਕਰੋ',
  VARIATION: 'ਵੇਰੀਏਸ਼ਨ',
  'Difference between stock and sales': 'ਸਟਾਕ ਅਤੇ ਵਿਕਰੀ ਦਾ ਫ਼ਰਕ',
  'PERMISSIBLE VARIATION': 'ਮਨਜ਼ੂਰ ਵੇਰੀਏਸ਼ਨ',
  'The allowed band': 'ਮਨਜ਼ੂਰ ਹੱਦ',
  'VARIATION NOT WITHIN LIMIT': 'ਵੇਰੀਏਸ਼ਨ ਹੱਦ ਵਿੱਚ ਨਹੀਂ',
  'How far outside the band': 'ਹੱਦ ਤੋਂ ਕਿੰਨਾ ਬਾਹਰ',
  TODAY: 'ਅੱਜ',
  '— today’s sales close on tomorrow’s reading': '— ਅੱਜ ਦੀ ਵਿਕਰੀ ਭਲਕੇ ਦੀ ਰੀਡਿੰਗ ਨਾਲ ਤੈਅ ਹੋਵੇਗੀ',
  'receipt entered by hand': 'ਰਸੀਦ ਹੱਥ ਨਾਲ ਭਰੀ ਗਈ',
  'no receipt on the portal; read from the rise in the tank dip':
    'ਪੋਰਟਲ ’ਤੇ ਰਸੀਦ ਨਹੀਂ ਸੀ; ਟੈਂਕ ਦੀ ਡਿਪ ਵਧਣ ਤੋਂ ਪਤਾ ਲੱਗੀ',
  'a row with one dip predates per-tank readings':
    'ਇੱਕ ਡਿਪ ਵਾਲੀ ਲਾਈਨ ਟੈਂਕ ਮੁਤਾਬਕ ਰੀਡਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਹੈ',
  DATE: 'ਤਾਰੀਖ਼',
  DIP: 'ਡਿਪ',
  'WATER<br/>DIP': 'ਪਾਣੀ<br/>ਡਿਪ',
  STOCK: 'ਸਟਾਕ',
  'OPENING<br/>STOCK': 'ਸ਼ੁਰੂਆਤੀ<br/>ਸਟਾਕ',
  RECEIPT: 'ਆਮਦ',
  'TOTAL<br/>STOCK': 'ਕੁੱਲ<br/>ਸਟਾਕ',
  'OPENING METRE READING': 'ਸ਼ੁਰੂ ਦੀ ਮੀਟਰ ਰੀਡਿੰਗ',
  TESTING: 'ਟੈਸਟਿੰਗ',
  SALES: 'ਵਿਕਰੀ',
  'CUMULATIVE<br/>SALES': 'ਕੁੱਲ<br/>ਵਿਕਰੀ',
  'this month': 'ਇਸ ਮਹੀਨੇ',
  REMARKS: 'ਟਿੱਪਣੀ',
  'PRODUCT : {1}': 'ਉਤਪਾਦ : {1}',
  '{0} of tank stock ({1} L)': 'ਟੈਂਕ ਸਟਾਕ ਦਾ {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'ਵਿਕਰੀ ’ਤੇ ਭਾਫ਼ ਬਣਨ ਅਤੇ ਹੈਂਡਲਿੰਗ ਦਾ {0} ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'ਗਾਈਡਲਾਈਨ {0} — ਟੈਂਕ ਸਟਾਕ ਦਾ {1} ਅਤੇ ਵਿਕਰੀ ’ਤੇ ਭਾਫ਼ ਬਣਨ/ਹੈਂਡਲਿੰਗ ਦੀ ਗੁੰਜਾਇਸ਼',
  'MDG GUIDELINE {0}': 'MDG ਗਾਈਡਲਾਈਨ {0}',
  'No action needed — stock is within the allowed limit':
    'ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ — ਸਟਾਕ ਮਨਜ਼ੂਰ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ',
  'Top up ≈ {1} L from the DU into the underground tank': 'DU ਤੋਂ ਧਰਤੀ ਹੇਠਲੇ ਟੈਂਕ ਵਿੱਚ ≈ {1} L ਪਾਓ',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'ਅਗਲੀ ਡੀਕੈਂਟ ਤੋਂ ਪਹਿਲਾਂ ≈ {1} L ਦਾ ਹਿਸਾਬ ਦਿਓ (ਟੈਸਟਿੰਗ / ਕੱਢਿਆ ਤੇਲ ਦਿਖਾਓ)',
  'Total receipt from {0}': '{0} ਤੋਂ ਕੁੱਲ ਆਮਦ',
  'Total test from {0}': '{0} ਤੋਂ ਕੁੱਲ ਟੈਸਟ',
  'SOLD {0}': 'ਵਿਕਿਆ {0}',
  SOLD: 'ਵਿਕਿਆ',
  'STOCK IN TANKS NOW': 'ਹੁਣ ਟੈਂਕਾਂ ਵਿੱਚ ਸਟਾਕ',
  'STOCK IN TANK NOW': 'ਹੁਣ ਟੈਂਕ ਵਿੱਚ ਸਟਾਕ',
  'RECEIVED {0}': 'ਪ੍ਰਾਪਤ {0}',
  RECEIVED: 'ਪ੍ਰਾਪਤ',
  '+ sales before {0}': '+ {0} ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ਇਸ ਮਹੀਨੇ ਦਾ ਕੁੱਲ {0} ਤੋਂ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ; ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ ਇਸ ਵਿੱਚ ਨਹੀਂ ਹੈ। ਚੈਟ ਵਿੱਚ ਆਪਣਾ ਅੰਕੜਾ ਭੇਜੋ ਅਤੇ ਪੂਰਾ ਕੁੱਲ ਦਿਖਾਈ ਦੇਵੇਗਾ।',
  'CREDIT & DOD MONITORING': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਨਿਗਰਾਨੀ',
  'Your daily credit statement': 'ਤੁਹਾਡਾ ਰੋਜ਼ਾਨਾ ਕ੍ਰੈਡਿਟ ਸਟੇਟਮੈਂਟ',
  'ADVANCE WITH INDIAN OIL': 'Indian Oil ਕੋਲ ਐਡਵਾਂਸ ਜਮ੍ਹਾਂ ਰਕਮ',
  'Your money held in your Indian Oil account': 'ਤੁਹਾਡੇ Indian Oil ਖਾਤੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਤੁਹਾਡੀ ਰਕਮ',
  'NOTHING DUE': 'ਕੁਝ ਬਕਾਇਆ ਨਹੀਂ',
  'Your account is settled — nothing to deposit': 'ਤੁਹਾਡਾ ਹਿਸਾਬ ਚੁਕਤਾ ਹੈ — ਕੁਝ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕਰਨਾ',
  'PAST DEADLINE': 'ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  'The amount whose deposit date has passed': 'ਉਹ ਰਕਮ ਜਿਸ ਦੀ ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ',
  'OVERDUE AMOUNT': 'ਮਿਆਦ ਲੰਘੀ ਬਕਾਇਆ ਰਕਮ',
  'DUE AMOUNT': 'ਬਕਾਇਆ ਰਕਮ',
  'To deposit in your Indian Oil account': 'ਤੁਹਾਡੇ Indian Oil ਖਾਤੇ ਵਿੱਚ ਜਮ੍ਹਾਂ ਕਰਨ ਲਈ',
  'DUE AMOUNT below is only part of this':
    'ਹੇਠਾਂ ਦਿੱਤੀ ਜਮ੍ਹਾਂ ਕਰਨ ਵਾਲੀ ਰਕਮ ਇਸ ਦਾ ਸਿਰਫ਼ ਇੱਕ ਹਿੱਸਾ ਹੈ',
  'DUE DATE': 'ਭੁਗਤਾਨ ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼',
  'DEADLINE WAS': 'ਅੰਤਿਮ ਤਾਰੀਖ਼ ਸੀ',
  None: 'ਕੁਝ ਨਹੀਂ',
  'Nothing to pay': 'ਕੋਈ ਬਕਾਇਆ ਨਹੀਂ',
  'Last date to deposit': 'ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ਕ੍ਰੈਡਿਟ ਬੰਦ — ਰਿਵਿਊ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ਕ੍ਰੈਡਿਟ ਬੰਦ ਹੈ — ਹਰ ਖਰੀਦ ਦਾ ਭੁਗਤਾਨ ਪਹਿਲਾਂ ਕਰਨਾ ਪਵੇਗਾ (cash & carry)।',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'ਲਿਮਟ ਦਾ ਰਿਵਿਊ ਕਰਾਉਣ ਅਤੇ ਖਾਤਾ ਦੁਬਾਰਾ ਚਾਲੂ ਕਰਾਉਣ ਲਈ ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
  'YOUR LIMIT': 'ਤੁਹਾਡੀ ਲਿਮਟ',
  'CURRENT LIMIT': 'ਮੌਜੂਦਾ ਲਿਮਟ',
  'The limit set for you': 'ਤੁਹਾਡੇ ਲਈ ਤੈਅ ਕੀਤੀ ਲਿਮਟ',
  'AVAILED LIMIT': 'ਵਰਤੀ ਗਈ ਲਿਮਟ',
  'Used so far': 'ਹੁਣ ਤੱਕ ਵਰਤੀ ਰਕਮ',
  'AVAILABLE LIMIT': 'ਬਚੀ ਹੋਈ ਲਿਮਟ',
  'Still free to use': 'ਵਰਤਣ ਲਈ ਬਚੀ ਰਕਮ',
  'This remaining amount cannot be used while the review is lapsed':
    'ਜਦੋਂ ਰਿਵਿਊ ਦੀ ਤਾਰੀਖ਼ ਲੰਘੀ ਹੋਵੇ, ਇਹ ਬਚੀ ਹੋਈ ਰਕਮ ਵਰਤੀ ਨਹੀਂ ਜਾ ਸਕਦੀ',
  'FORM OF LIMIT': 'ਲਿਮਟ ਦੀ ਕਿਸਮ',
  'One of these three — yours is highlighted': 'ਇਨ੍ਹਾਂ ਤਿੰਨਾਂ ਵਿੱਚੋਂ ਇੱਕ — ਤੁਹਾਡਾ ਚੁਣਿਆ ਹੋਇਆ ਹੈ',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'ਰਿਵਿਊ ਨਵਾਂ ਹੋਣ ਤੱਕ ਇਹ ਲਿਮਟ ਬੰਦ ਹੈ — ਹੁਣ ਲਈ ਹਰ ਖਰੀਦ cash & carry ਹੈ',
  'DATA PREPARED AT': 'ਹਿਸਾਬ ਦਾ ਸਮਾਂ',
  'Figures up to this time · later purchases and payments are not in it':
    'ਇਸ ਸਮੇਂ ਤੱਕ ਦੇ ਅੰਕੜੇ · ਇਸ ਤੋਂ ਬਾਅਦ ਦੀ ਖਰੀਦ ਅਤੇ ਭੁਗਤਾਨ ਇਸ ਵਿੱਚ ਨਹੀਂ ਹਨ',
  '{0} day ago': '{0} ਦਿਨ ਪਹਿਲਾਂ',
  '{0} days ago': '{0} ਦਿਨ ਪਹਿਲਾਂ',
  '{0}% used': '{0}% ਵਰਤਿਆ',
  '{0}% left': '{0}% ਬਾਕੀ',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'ਅੰਤਿਮ ਤਾਰੀਖ਼ {0} ਦਿਨ ਪਹਿਲਾਂ ਲੰਘ ਗਈ ਸੀ — ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਅਜੇ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'ਅੰਤਿਮ ਤਾਰੀਖ਼ {0} ਦਿਨ ਪਹਿਲਾਂ ਲੰਘ ਗਈ ਸੀ — ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਅਜੇ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'ਅੰਤਿਮ ਤਾਰੀਖ਼ ਘੱਟੋ-ਘੱਟ {0} ਦਿਨ ਪਹਿਲਾਂ ਲੰਘ ਗਈ ਸੀ — ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਅਜੇ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'ਅੰਤਿਮ ਤਾਰੀਖ਼ ਘੱਟੋ-ਘੱਟ {0} ਦਿਨ ਪਹਿਲਾਂ ਲੰਘ ਗਈ ਸੀ — ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਅਜੇ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ',
  'Overdue by {0} day — deposit now': '{0} ਦਿਨ ਦੀ ਦੇਰੀ — ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Overdue by {0} days — deposit now': '{0} ਦਿਨ ਦੀ ਦੇਰੀ — ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Overdue by at least {0} day — deposit now': 'ਘੱਟੋ-ਘੱਟ {0} ਦਿਨ ਦੀ ਦੇਰੀ — ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Overdue by at least {0} days — deposit now': 'ਘੱਟੋ-ਘੱਟ {0} ਦਿਨ ਦੀ ਦੇਰੀ — ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Overdue by {0} day': '{0} ਦਿਨ ਦੀ ਦੇਰੀ',
  'Overdue by {0} days': '{0} ਦਿਨ ਦੀ ਦੇਰੀ',
  'Due today': 'ਅੱਜ ਅੰਤਿਮ ਤਾਰੀਖ਼ ਹੈ',
  'Due tomorrow': 'ਭਲਕੇ ਅੰਤਿਮ ਤਾਰੀਖ਼ ਹੈ',
  '{0} days left': '{0} ਦਿਨ ਬਾਕੀ',
  'simple English': 'ਸਰਲ ਅੰਗਰੇਜ਼ੀ',
  'We have our own tanker': 'ਸਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਹੈ',
  'Hired tanker': 'ਕਿਰਾਏ ਦਾ ਟੈਂਕਰ',
  'Our own tanker': 'ਸਾਡਾ ਆਪਣਾ ਟੈਂਕਰ',
  Yes: 'ਹਾਂ',
  No: 'ਨਹੀਂ',
  'Yes, one more': 'ਹਾਂ, ਇੱਕ ਹੋਰ',
  'No, that is enough': 'ਨਹੀਂ, ਬਸ ਇੰਨਾ ਹੀ',
  'One more': 'ਇੱਕ ਹੋਰ',
  'Cancel one, place new': 'ਇੱਕ ਰੱਦ ਕਰੋ, ਨਵਾਂ ਦਿਓ',
  'That is enough': 'ਬਸ ਇੰਨਾ ਹੀ',
  'Sorry, I did not quite get that. Please pick one below:':
    'ਅਫ਼ਸੋਸ ਹੈ, ਮੈਂ ਠੀਕ ਤਰ੍ਹਾਂ ਸਮਝ ਨਹੀਂ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'ਇਹ ਆਰਡਰ ਦੇਣ ਲਈ "ਹਾਂ" ਲਿਖੋ। ਉਸ ਤੋਂ ਬਾਅਦ ਪੂਰਾ ਆਰਡਰ ਇੱਕ ਵਾਰ ਫਿਰ ਦਿਖਾਇਆ ਜਾਵੇਗਾ।',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'ਇਹ ਆਰਡਰ ਦੇਣ ਲਈ "ਹਾਂ" ਲਿਖੋ — ਅਤੇ ਦਿਨ ਦੱਸੋ। ਉਸ ਤੋਂ ਬਾਅਦ ਪੂਰਾ ਆਰਡਰ ਇੱਕ ਵਾਰ ਫਿਰ ਦਿਖਾਇਆ ਜਾਵੇਗਾ।',
  'Order no.': 'ਆਰਡਰ ਨੰ.',
  'Delivery date': 'ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼',
  'Cancel this order — please check:': 'ਇਹ ਆਰਡਰ ਰੱਦ ਹੋਣ ਵਾਲਾ ਹੈ — ਕਿਰਪਾ ਕਰਕੇ ਜਾਂਚੋ:',
  'Last time the portal did not cancel it: "{earlier}"':
    'ਪਿਛਲੀ ਵਾਰ ਪੋਰਟਲ ਨੇ ਇਸ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕੀਤਾ: "{earlier}"',
  'Once cancelled it cannot be undone.': 'ਇੱਕ ਵਾਰ ਰੱਦ ਹੋ ਗਿਆ ਤਾਂ ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ।',
  'Reply "yes" to cancel it': 'ਰੱਦ ਕਰਨ ਲਈ "ਹਾਂ" ਲਿਖੋ',
  '{length} orders went on the portal{n2}': "{length} ਆਰਡਰ ਪੋਰਟਲ 'ਤੇ ਗਏ{n2}",
  'Orders already there are subtracted from this: {n1}':
    'ਪਹਿਲਾਂ ਦਿੱਤੇ ਆਰਡਰਾਂ ਦੀ ਮਾਤਰਾ ਇਸ ਵਿੱਚੋਂ ਘਟਾ ਦਿੱਤੀ ਗਈ ਹੈ: {n1}',
  'The earlier order{n1}{n2}: {linesText}': 'ਪਹਿਲਾਂ ਵਾਲਾ ਆਰਡਰ{n1}{n2}: {linesText}',
  'The portal said: "{how}"': 'ਪੋਰਟਲ ਨੇ ਕਿਹਾ: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ ਪਿਛਲੀ ਵਾਰ ਫ਼ੰਡ ਘੱਟ ਸਨ — ਇਹ ਤਾਂ ਹੀ ਪਾਸ ਹੋਵੇਗਾ ਜੇ ਪੈਸੇ ਮੌਜੂਦ ਹੋਣ',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'ਤੁਸੀਂ ਕੁਝ ਦੇਰ ਪਹਿਲਾਂ {was} ਮੰਗਿਆ ਸੀ। ਕੀ ਇਹ ਇਸ ਆਰਡਰ ਵਿੱਚ ਵੀ ਰਹੇ? "ਹਾਂ" ਲਿਖੋ, ਜਾਂ ਦੱਸੋ ਕਿ ਕੀ ਹਟਾਉਣਾ ਹੈ।',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ਠੀਕ ਹੈ — ਅਸੀਂ ਹੁਣ ਤੁਹਾਡਾ ਆਰਡਰ IndianOil ਦੇ ਪੋਰਟਲ \'ਤੇ ਦੇ ਰਹੇ ਹਾਂ। ਪੋਰਟਲ ਜੋ ਕਹੇਗਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ। ਇਸ ਨੂੰ ਰੋਕਣ ਲਈ ਹੁਣੇ "ਰੋਕੋ" ਲਿਖੋ।',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    "ਹੋ ਗਿਆ — ਆਰਡਰ ਰੋਕ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਇਹ ਪੋਰਟਲ 'ਤੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ। ਕਿਰਪਾ ਕਰਕੇ ਬਦਲਿਆ ਹੋਇਆ ਆਰਡਰ ਇੱਕ ਵਾਰ ਫਿਰ ਪੂਰਾ ਦੱਸੋ।",
  'Done — the order is stopped. It will not be placed on the portal.':
    "ਹੋ ਗਿਆ — ਆਰਡਰ ਰੋਕ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਇਹ ਪੋਰਟਲ 'ਤੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
  'Done — the cancel is stopped. The order stays as it was.':
    'ਹੋ ਗਿਆ — ਰੱਦ ਕਰਨਾ ਰੋਕ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਆਰਡਰ ਪਹਿਲਾਂ ਵਾਂਗ ਹੀ ਰਹੇਗਾ।',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    "ਰੱਦ ਕਰਨ ਦੀ ਬੇਨਤੀ ਪੋਰਟਲ 'ਤੇ ਜਾ ਚੁੱਕੀ ਹੈ ਅਤੇ ਹੁਣ ਰੋਕੀ ਨਹੀਂ ਜਾ ਸਕਦੀ। ਪੋਰਟਲ ਦਾ ਜਵਾਬ ਇੱਥੇ ਆਵੇਗਾ।",
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ਆਰਡਰ {sapOrderNo} ਪੋਰਟਲ \'ਤੇ ਜਾ ਚੁੱਕਾ ਹੈ ਅਤੇ ਰੋਕਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਇਸ ਨੂੰ ਰੱਦ ਕਰਨ ਲਈ "ਰੱਦ ਕਰੋ" ਲਿਖੋ।',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    "ਆਰਡਰ ਹੁਣੇ ਪੋਰਟਲ 'ਤੇ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ ਅਤੇ ਰੋਕਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਜਦੋਂ ਇਸ ਦਾ ਜਵਾਬ ਆਵੇਗਾ, ਤਾਂ ਰੱਦ ਕਰਨ ਦਾ ਵਿਕਲਪ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗਾ।",
  'Fine — the order was not placed.': 'ਠੀਕ ਹੈ — ਆਰਡਰ ਦਿੱਤਾ ਨਹੀਂ ਗਿਆ।',
  'No order is being placed right now, so there is nothing to stop.':
    'ਹੁਣ ਕੋਈ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਰਿਹਾ, ਇਸ ਲਈ ਰੋਕਣ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ।',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    "ਠੀਕ ਹੈ — ਅਸੀਂ ਹੁਣ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਆਰਡਰ ਰੱਦ ਕਰ ਰਹੇ ਹਾਂ। ਪੋਰਟਲ ਜੋ ਕਹੇਗਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।",
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'ਉਸ ਦੀ ਥਾਂ ਨਵੇਂ ਆਰਡਰ ਲਈ ਬਾਲਣ, KL ਅਤੇ ਦਿਨ ਲਿਖੋ — ਨਵਾਂ ਆਰਡਰ ਪੁਰਾਣਾ ਆਰਡਰ {sapOrderNo} ਰੱਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਹੀ ਦਿੱਤਾ ਜਾਵੇਗਾ।',
  'Which fuel and how many KL — {n1}?': 'ਕਿਹੜਾ ਬਾਲਣ ਅਤੇ ਕਿੰਨੇ KL — {n1}?',
  'Which fuel — {n1}?': 'ਕਿਹੜਾ ਬਾਲਣ — {n1}?',
  'How many KL?': 'ਕਿੰਨੇ KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'ਕਿਹੜੇ ਦਿਨ ਡਿਲੀਵਰੀ ਚਾਹੀਦੀ ਹੈ? ਕਿਰਪਾ ਕਰਕੇ ਇਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ: {days}।',
  '{dateWords} cannot be ordered on the portal right now. ':
    "{dateWords} ਦਾ ਆਰਡਰ ਪੋਰਟਲ 'ਤੇ ਇਸ ਵੇਲੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।",
  'Do you have your own tanker, or does the load come on a hired one?':
    "ਕੀ ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਹੈ, ਜਾਂ ਲੋਡ ਕਿਰਾਏ ਦੇ ਟੈਂਕਰ 'ਤੇ ਆਵੇਗਾ?",
  'Should this load come on your own tanker or a hired one?':
    "ਇਹ ਲੋਡ ਤੁਹਾਡੇ ਆਪਣੇ ਟੈਂਕਰ 'ਤੇ ਆਵੇ ਜਾਂ ਕਿਰਾਏ ਦੇ ਟੈਂਕਰ 'ਤੇ?",
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'ਤੁਹਾਡਾ ਪਿਛਲਾ ਆਰਡਰ ਪੋਰਟਲ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ ਅਤੇ ਉਸ ਦਾ ਜਵਾਬ ਹਾਲੇ ਜਾਂਚਿਆ ਜਾ ਰਿਹਾ ਹੈ। ਜਦੋਂ ਤੱਕ ਇਹ ਸਾਫ਼ ਨਹੀਂ ਹੁੰਦਾ, ਨਵਾਂ ਆਰਡਰ ਨਹੀਂ ਲਿਆ ਜਾ ਸਕਦਾ — ਉਹੀ ਲੋਡ ਦੋ ਵਾਰ ਲੱਗ ਸਕਦਾ ਹੈ। ਜਿਵੇਂ ਹੀ ਇਹ ਤੈਅ ਹੋਵੇਗਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸ ਦੇਵਾਂਗੇ।',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ਆਰਡਰ ਰੱਦ ਕਰਨ ਲਈ "ਹਾਂ" ਲਿਖੋ। ਨਹੀਂ ਤਾਂ "ਨਹੀਂ" ਲਿਖੋ।',
  'To place the order, reply "yes". If anything should change, say what.':
    'ਆਰਡਰ ਦੇਣ ਲਈ "ਹਾਂ" ਲਿਖੋ। ਜੇ ਕੁਝ ਬਦਲਣਾ ਹੈ ਤਾਂ ਦੱਸੋ ਕੀ।',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'ਇਸ ਨੂੰ ਇੱਕ ਹੋਰ ਲੋਡ ਵਜੋਂ ਦੇਣ ਲਈ "ਹਾਂ, ਇੱਕ ਹੋਰ" ਲਿਖੋ। ਨਹੀਂ ਤਾਂ "ਨਹੀਂ" ਲਿਖੋ।',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}ਇਹ ਉਸ ਦੇ ਉੱਪਰ ਇੱਕ ਹੋਰ ਲੋਡ ਹੋਵੇਗਾ — ਇਸ ਨੂੰ ਦੇਣ ਲਈ "ਹਾਂ, ਇੱਕ ਹੋਰ" ਲਿਖੋ।',
  Order: 'ਆਰਡਰ',
  '{desc} is still open.': '{desc} ਹਾਲੇ ਖੁੱਲ੍ਹਾ ਹੈ।',
  'Order {no} is already there.': 'ਆਰਡਰ {no} ਪਹਿਲਾਂ ਤੋਂ ਹੈ।',
  'An order for this fuel is already there.': 'ਇਸ ਬਾਲਣ ਦਾ ਇੱਕ ਆਰਡਰ ਪਹਿਲਾਂ ਤੋਂ ਹੈ।',
  'These orders are still open:': 'ਇਹ ਆਰਡਰ ਹਾਲੇ ਖੁੱਲ੍ਹੇ ਹਨ:',
  'Do you still want one more load?': 'ਕੀ ਤੁਹਾਨੂੰ ਹਾਲੇ ਵੀ ਇੱਕ ਹੋਰ ਲੋਡ ਚਾਹੀਦਾ ਹੈ?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'ਕੀ ਤੁਸੀਂ ਨਵਾਂ ਲੋਡ ਵੀ ਚਾਹੁੰਦੇ ਹੋ (ਇੱਕ ਹੋਰ), ਇੱਕ ਦੀ ਥਾਂ (ਪੁਰਾਣਾ ਰੱਦ ਕਰੋ ਅਤੇ ਨਵਾਂ ਦਿਓ), ਜਾਂ ਬੱਸ ਇੰਨਾ ਹੀ ਕਾਫ਼ੀ ਹੈ?',
  'Which order should be cancelled? Reply with its number:':
    'ਕਿਹੜਾ ਆਰਡਰ ਰੱਦ ਕਰਨਾ ਹੈ? ਉਸ ਦੇ ਨੰਬਰ ਨਾਲ ਜਵਾਬ ਦਿਓ:',
  'Number {n1}': 'ਨੰਬਰ {n1}',
  'to do': 'ਕਰਨ ਵਾਲੇ ਕੰਮ',
  'outstanding and late': 'ਬਕਾਇਆ ਅਤੇ ਦੇਰੀ ਨਾਲ',
  'MDG asked for it again': 'MDG ਨੇ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਮੰਗਿਆ',
  'MDG is checking it': 'MDG ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ਆਰਡਰ ਸਿਰਫ਼ ਮਾਲਕਾਂ ਦੀ ਚੈਟ ਤੋਂ ਹੀ ਦਿੱਤੇ ਜਾ ਸਕਦੇ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਕਿਸੇ ਮਾਲਕ ਨੂੰ ਕਹੋ ਕਿ ਉਹ ਉੱਥੇ ਲਿਖੇ।',
  'The manager asked for an order: "{quote}"': 'ਮੈਨੇਜਰ ਨੇ ਆਰਡਰ ਮੰਗਿਆ: "{quote}"',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} ਲਈ ਕੁੱਲ {expected} ਜਾਂਚਾਂ ਵਿੱਚੋਂ {recorded} ਜਾਂਚਾਂ ਦਰਜ ਹੋ ਚੁੱਕੀਆਂ ਹਨ। {window} ਵਾਲੀ ਇਸ ਵੇਲੇ ਖੁੱਲ੍ਹੀ ਹੈ।',
  '{name} has {points} points for {month}.': '{name} ਕੋਲ {month} ਮਹੀਨੇ ਲਈ ਕੁੱਲ {points} ਪੁਆਇੰਟ ਹਨ।',
  'Your {paper} — valid till {expiry}.': 'ਤੁਹਾਡਾ {paper} — ਇਸ ਦੀ ਮਿਆਦ {expiry} ਤੱਕ ਹੈ।',
  and: 'ਅਤੇ',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    "ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਹਾਲੇ ਚਾਲੂ ਨਹੀਂ ਹੋਇਆ। ਇਹ ਭੁਗਤਾਨ ਹੁੰਦੇ ਹੀ ਸ਼ੁਰੂ ਹੋ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਉਦੋਂ ਤੱਕ ਇੱਥੇ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਮਿਲਦੇ। ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS 'ਤੇ ਭੇਜ ਦਿੱਤੀ ਗਈ ਸੀ।",
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ਜੇ ਤੁਹਾਨੂੰ ਉਹ ਨਾ ਮਿਲਣ, ਤਾਂ ਐਪ ਵਿੱਚ "ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਭੇਜੋ" ਦਬਾਓ।',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    "ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਇਸ ਵੇਲੇ ਚਾਲੂ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ {where} 'ਤੇ ਭੇਜ ਦਿੱਤੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਭੁਗਤਾਨ ਪੂਰਾ ਕਰੋ: ਜਿਵੇਂ ਹੀ ਇਹ ਹੋ ਜਾਵੇਗਾ, ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਇੱਥੇ ਸ਼ੁਰੂ ਹੋ ਜਾਣਗੇ।",
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਇਸ ਵੇਲੇ ਚਾਲੂ ਨਹੀਂ ਹੈ। ਅਫ਼ਸੋਸ ਹੈ, ਅਸੀਂ ਹੁਣੇ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਭੇਜ ਸਕੇ।',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ, ਐਪ ਵਿੱਚ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਭੇਜਣ ਵਾਲਾ ਬਟਨ ਦਬਾਓ।',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਫ਼ਿਲਹਾਲ ਰੋਕਿਆ ਹੋਇਆ ਹੈ ਕਿਉਂਕਿ ਭੁਗਤਾਨ ਨਹੀਂ ਆਇਆ।',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' ਜਦੋਂ ਵੀ ਤੁਸੀਂ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨਾ ਚਾਹੋ, ਇੱਥੇ ਕੁਝ ਵੀ ਲਿਖੋ ਜਾਂ ਐਪ ਵਿੱਚ "ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਲਓ" ਦਬਾਓ, ਤਾਂ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS \'ਤੇ ਆ ਜਾਵੇਗੀ।',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਐਪ ਵਿੱਚ "ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਲਓ" ਦਬਾਓ, ਤਾਂ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS \'ਤੇ ਆ ਜਾਵੇਗੀ।',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ, ਇਸ ਲਈ ਫ਼ਿਲਹਾਲ ਇੱਥੇ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਮਿਲਣਗੇ।',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਐਪ ਵਿੱਚ "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ" ਦਬਾਓ, ਤਾਂ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS \'ਤੇ ਆ ਜਾਵੇਗੀ।',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ ਚੱਲ ਨਹੀਂ ਰਿਹਾ, ਇਸ ਲਈ ਫ਼ਿਲਹਾਲ ਇੱਥੇ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਮਿਲਣਗੇ।',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ਇਸ ਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਐਪ ਵਿੱਚ "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ" ਦਬਾਓ, ਤਾਂ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS \'ਤੇ ਆ ਜਾਵੇਗੀ।',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'ਤੁਸੀਂ ਅੱਜ ਦੇ ਸਾਰੇ {limit} ਸਵਾਲ ਪੁੱਛ ਲਏ ਹਨ। ਤੁਸੀਂ ਭਲਕੇ ਤੋਂ ਦੁਬਾਰਾ ਪੁੱਛ ਸਕਦੇ ਹੋ।',
  "I can't read photos or files. Please type your question.":
    'ਮੈਂ ਫੋਟੋਆਂ ਜਾਂ ਫ਼ਾਈਲਾਂ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦਾ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ।',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'ਮੈਂ ਵੌਇਸ ਨੋਟ ਨੂੰ ਸਮਝ ਨਹੀਂ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਸਵਾਲ ਲਿਖੋ ਜਾਂ ਦੁਬਾਰਾ ਰਿਕਾਰਡ ਕਰੋ।',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'ਮੈਂ ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਅਤੇ ਚਲਾਉਣ ਬਾਰੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿੰਦਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ।',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'ਅਫ਼ਸੋਸ ਹੈ, ਮੈਂ ਹੁਣੇ ਜਵਾਬ ਤਿਆਰ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਪੁੱਛੋ।',
  '1 day ago': '1 ਦਿਨ ਪਹਿਲਾਂ',
  '{d} days ago': '{d} ਦਿਨ ਪਹਿਲਾਂ',
  '{p}% used': '{p}% ਵਰਤੀ ਗਈ',
  '{p}% left': '{p}% ਬਾਕੀ',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{when} ਨੂੰ Autopay ਰਾਹੀਂ {amount} ਕੱਟੇ ਜਾਣਗੇ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'ਪਹਿਲੇ ਮਹੀਨੇ ਲਈ {now} ਕੱਟੇ ਗਏ। {from} ਤੋਂ {amount}, ਫਿਰ ਹਰ ਮਹੀਨੇ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} ਹਰ ਮਹੀਨੇ ਆਪਣੇ-ਆਪ ਕੱਟੇ ਜਾਣਗੇ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'ਹੁਣ ਆਪਣੇ-ਆਪ ਕੋਈ ਹੋਰ ਰਕਮ ਨਹੀਂ ਕੱਟੀ ਜਾਵੇਗੀ। Dealer Kavach {till} ਤੱਕ ਕੰਮ ਕਰੇਗਾ।',
  'Nothing more will be taken automatically.': 'ਹੁਣ ਆਪਣੇ-ਆਪ ਕੋਈ ਹੋਰ ਰਕਮ ਨਹੀਂ ਕੱਟੀ ਜਾਵੇਗੀ।',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} ਦਾ Autopay ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਪੈਸੇ ਜਾਂਚੋ। ਅਗਲੇ ਕੁਝ ਦਿਨਾਂ ਵਿੱਚ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕੀਤਾ ਜਾਵੇਗਾ।',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'Autopay ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ। ਅਸੀਂ ਤੁਹਾਨੂੰ ਇਸ ਮਹੀਨੇ ਦੇ ਭੁਗਤਾਨ ਬਾਰੇ ਮੈਸੇਜ ਭੇਜਿਆ ਹੈ।',
  'Autopay has ended.': 'Autopay ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ।',
  'Your first month of {amount} has been refunded.':
    'ਤੁਹਾਡੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ {amount} ਦਾ ਰਿਫੰਡ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'Your payment date for {title} is now {shortDay}.':
    'ਤੁਹਾਡੀ {title} ਲਈ ਭੁਗਤਾਨ ਦੀ ਤਾਰੀਖ਼ ਹੁਣ {shortDay} ਹੈ।',
  'We received {amount} for {title}. Thank you.': 'ਸਾਨੂੰ {title} ਲਈ {amount} ਮਿਲੇ ਹਨ। ਧੰਨਵਾਦ।',
  'This is done: {named}.': 'ਇਹ ਹੋ ਗਿਆ ਹੈ: {named}।',
  '📷 {n} photos': '📷 {n} ਫੋਟੋਆਂ',
  '🎤 {n} voice messages': '🎤 {n} ਵੌਇਸ ਮੈਸੇਜ',
  '📎 {n} attachments': '📎 {n} ਅਟੈਚਮੈਂਟ',
  'The reset could not start: {reason}': 'ਰੀਸੈੱਟ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ: {reason}',
  "MDG read today's register page.": 'MDG ਨੇ ਅੱਜ ਦੇ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਪੜ੍ਹ ਲਿਆ ਹੈ।',
  "Not done yet: today's DSR has not come in.": 'ਹਾਲੇ ਨਹੀਂ ਹੋਇਆ: ਅੱਜ ਦੀ DSR ਨਹੀਂ ਆਈ।',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'ਅਸੀਂ ਇਸ ਨੂੰ ਹੁਣੇ ਸ਼ੁਰੂ ਨਹੀਂ ਕਰ ਸਕੇ ਅਤੇ ਇਸ ਦੀ ਜਾਂਚ ਕਰਾਂਗੇ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸੋ।',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'ਕੋਡ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ ਹੈ। ਨਵਾਂ ਕੋਡ ਲੈਣ ਲਈ Send OTP ਦਬਾਓ।',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    "ਇਹ ਮੋਬਾਈਲ ਨੰਬਰ ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਵਾਲੀ ਵੈੱਬਸਾਈਟ 'ਤੇ ਰਜਿਸਟਰ ਨਹੀਂ ਹੈ। ਨੰਬਰ ਜਾਂਚੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  'The website did not accept that code. Please try again.':
    'ਵੈੱਬਸਾਈਟ ਨੇ ਉਹ ਕੋਡ ਨਹੀਂ ਮੰਨਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The website did not send a code. Please try again in a few minutes.':
    'ਵੈੱਬਸਾਈਟ ਨੇ ਕੋਈ ਕੋਡ ਨਹੀਂ ਭੇਜਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The website has locked this login. We will help you open it.':
    'ਵੈੱਬਸਾਈਟ ਨੇ ਇਹ ਲੌਗਇਨ ਲਾਕ ਕਰ ਦਿੱਤਾ ਹੈ। ਅਸੀਂ ਇਸ ਨੂੰ ਖੋਲ੍ਹਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰਾਂਗੇ।',
  'The password could not be reset this time. Please try again, or tell us here.':
    'ਪਾਸਵਰਡ ਇਸ ਵਾਰ ਰੀਸੈੱਟ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸੋ।',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. ਚਿੱਠੀ ਡਾਊਨਲੋਡ ਕਰੋ ਅਤੇ ਪ੍ਰਿੰਟ ਕਰੋ।\n2. ਇਸ ਉੱਤੇ ਦਸਤਖ਼ਤ ਕਰੋ ਅਤੇ ਆਪਣੀ ਮੋਹਰ ਲਗਾਓ।\n3. ਹੇਠਾਂ ਦਿੱਤੇ ਬਟਨ ਨਾਲ ਦਸਤਖ਼ਤ ਕੀਤੀ ਚਿੱਠੀ ਦੀ ਫੋਟੋ ਜਾਂ ਸਕੈਨ ਇੱਥੇ ਭੇਜੋ।\nਪ੍ਰਿੰਟਰ ਨਹੀਂ ਹੈ? ਇੱਥੇ ਜਵਾਬ ਦਿਓ ਅਤੇ ਸਾਡੀ ਟੀਮ ਮਦਦ ਕਰੇਗੀ।',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en} ਲਈ ਤੁਹਾਡੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦੇ ਦਾਅਵੇ ਵਾਸਤੇ ਤੁਹਾਡੇ ਦਸਤਖ਼ਤ ਵਾਲੀ ਚਿੱਠੀ ਚਾਹੀਦੀ ਹੈ। ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਚਿੱਠੀ ਬਣਾ ਦਿੱਤੀ ਹੈ — ਇਹ ਇਸ ਮੈਸੇਜ ਨਾਲ ਲੱਗੀ ਹੋਈ ਹੈ।\n{en2}',
  'Please sign the calibration claim letter ({en}) and send it back':
    'ਕਿਰਪਾ ਕਰਕੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ਦੀ ਚਿੱਠੀ ({en}) ਉੱਤੇ ਦਸਤਖ਼ਤ ਕਰਕੇ ਵਾਪਸ ਭੇਜੋ',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ਦੀ ਚਿੱਠੀ ({en}) ਪ੍ਰਿੰਟ ਕਰੋ, ਦਸਤਖ਼ਤ ਕਰੋ ਅਤੇ ਵਾਪਸ ਭੇਜੋ।',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਾਂ — ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ({en}) ਲਈ ਤੁਹਾਡੀ ਦਸਤਖ਼ਤ ਕੀਤੀ ਚਿੱਠੀ ਦੀ ਅਸੀਂ ਹਾਲੇ ਵੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ।\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'ਕਿਰਪਾ ਕਰਕੇ ਦਸਤਖ਼ਤ ਕੀਤੀ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ਦੀ ਚਿੱਠੀ ({en}) ਦੁਬਾਰਾ ਭੇਜੋ। {reason}\n{en2}',
  'Still waiting for the signed calibration claim letter ({en}).':
    'ਦਸਤਖ਼ਤ ਕੀਤੀ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ਦੀ ਚਿੱਠੀ ({en}) ਦੀ ਹਾਲੇ ਵੀ ਉਡੀਕ ਹੈ।',
  'Signed letter: {reason}': 'ਦਸਤਖ਼ਤ ਕੀਤੀ ਚਿੱਠੀ: {reason}',
  'Calibration certificate ({en})': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫ਼ਿਕੇਟ ({en})',
  'Calibration fee receipt ({en})': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਫ਼ੀਸ ਦੀ ਰਸੀਦ ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦਫ਼ਤਰ ਵੱਲੋਂ ਮਿਲਿਆ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫ਼ਿਕੇਟ (ਸਰਟੀਫ਼ਿਕੇਟ ਆਫ਼ ਵੈਰੀਫ਼ਿਕੇਸ਼ਨ)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'ਤੁਹਾਡੇ ਵੱਲੋਂ ਭਰੀ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਫ਼ੀਸ ਦੀ ਰਸੀਦ (ਟਰੈਜ਼ਰੀ ਰਸੀਦ)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਾਂ — ਤੁਹਾਡੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦੇ ਦਾਅਵੇ ({en}) ਲਈ ਅਸੀਂ ਹਾਲੇ ਵੀ {en2} ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ।',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'ਤੁਹਾਡੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦੇ ਦਾਅਵੇ ({en}) ਲਈ ਸਾਨੂੰ {en2} ਚਾਹੀਦਾ ਹੈ।',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul ਤੋਂ PDF ਡਾਊਨਲੋਡ ਕਰੋ, ਫਿਰ ਹੇਠਾਂ “ਫ਼ਾਈਲ ਚੁਣੋ” ਦਬਾਓ ਅਤੇ ਉਹ PDF ਚੁਣੋ। ਕਾਗਜ਼ ਦੀ ਫੋਟੋ ਨਹੀਂ ਵਰਤੀ ਜਾ ਸਕਦੀ।',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'ਤੁਹਾਡੇ ਸਾਲਾਨਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦੇ ਦਾਅਵੇ ਲਈ, ਤੁਹਾਡਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫ਼ਿਕੇਟ ਅਤੇ ਫ਼ੀਸ ਦੀ ਰਸੀਦ ਡਾਊਨਲੋਡ ਕਰਨ ਲਈ ਸਾਨੂੰ ਤੁਹਾਡੇ eMaaptaul (ਬਿਹਾਰ ਵਜ਼ਨ ਅਤੇ ਮਾਪ) ਦਾ ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ। ਹੇਠਾਂ ਭਰੋ।\nਪਾਸਵਰਡ ਭੁੱਲ ਗਏ? “Forgot password” ਦਬਾਓ ਅਤੇ ਅਸੀਂ ਤੁਹਾਡੇ ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਉੱਤੇ ਆਉਣ ਵਾਲੇ OTP ਨਾਲ ਇਸ ਨੂੰ ਰੀਸੈੱਟ ਕਰ ਦੇਵਾਂਗੇ।',
  'We need your eMaaptaul login': 'ਸਾਨੂੰ ਤੁਹਾਡਾ eMaaptaul ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ',
  'We need your eMaaptaul login for the calibration claim':
    'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ਲਈ ਸਾਨੂੰ ਤੁਹਾਡਾ eMaaptaul ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    'ਅਸੀਂ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ {en} ਲਈ ਤੁਹਾਡਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦਾ ਦਾਅਵਾ ਸਬਮਿਟ ਕਰ ਦਿੱਤਾ ਹੈ: {nozzleCount} ਨੋਜ਼ਲ, {total}।{n4}',
  'We submitted your calibration claim, {total}':
    'ਅਸੀਂ ਤੁਹਾਡਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵਾ ਸਬਮਿਟ ਕਰ ਦਿੱਤਾ, {total}',
  'Opening the weights and measures site…': 'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦੀ ਸਾਈਟ ਖੋਲ੍ਹ ਰਹੇ ਹਾਂ…',
  'Checking the OTP…': 'OTP ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ…',
  'That OTP did not match. Type the latest OTP again.':
    'ਉਹ OTP ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ। ਤਾਜ਼ਾ OTP ਦੁਬਾਰਾ ਲਿਖੋ।',
  'Type the OTP and the letters you see in the picture.': 'OTP ਅਤੇ ਤਸਵੀਰ ਵਿੱਚ ਦਿਸਦੇ ਅੱਖਰ ਲਿਖੋ।',
  'Several logins use this mobile. Pick the one for your pump.':
    'ਇਸ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਕਈ ਲੌਗਇਨ ਜੁੜੇ ਹਨ। ਆਪਣੇ ਪੈਟਰੋਲ ਪੰਪ ਵਾਲਾ ਚੁਣੋ।',
  'Setting the new password…': 'ਨਵਾਂ ਪਾਸਵਰਡ ਸੈੱਟ ਕਰ ਰਹੇ ਹਾਂ…',
  'Done. Your login is saved and we will take it from here.':
    'ਹੋ ਗਿਆ। ਤੁਹਾਡਾ ਲੌਗਇਨ ਸੇਵ ਹੋ ਗਿਆ ਹੈ ਅਤੇ ਅੱਗੇ ਅਸੀਂ ਸੰਭਾਲ ਲਵਾਂਗੇ।',
  'The reset did not work. Please try again in a few minutes.':
    'ਰੀਸੈੱਟ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The OTP timed out. Send a new one.': 'OTP ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ। ਨਵਾਂ ਭੇਜੋ।',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} ਉੱਤੇ OTP ਭੇਜਿਆ ਗਿਆ ਹੈ। ਇਸ ਨੂੰ 2 ਮਿੰਟ ਦੇ ਅੰਦਰ ਇੱਥੇ ਲਿਖੋ।',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'ਤੁਹਾਡੇ ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਉੱਤੇ OTP ਭੇਜਿਆ ਗਿਆ ਹੈ। ਇਸ ਨੂੰ 2 ਮਿੰਟ ਦੇ ਅੰਦਰ ਇੱਥੇ ਲਿਖੋ।',
  'We need this from you: {w}.': 'ਸਾਨੂੰ ਤੁਹਾਡੇ ਤੋਂ ਇਹ ਚਾਹੀਦਾ ਹੈ: {w}।',
  'Reminder — we are still waiting for: {w}.':
    'ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਾਂ — ਅਸੀਂ ਹਾਲੇ ਵੀ ਇਸ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ: {w}।',
  'Please send this again: {w}.': 'ਕਿਰਪਾ ਕਰਕੇ ਇਹ ਦੁਬਾਰਾ ਭੇਜੋ: {w}।',
  '{en}: {left}. Please send the new one.': '{en}: {left}। ਕਿਰਪਾ ਕਰਕੇ ਨਵਾਂ ਭੇਜੋ।',
  'We have received {what}, thank you.': 'ਸਾਨੂੰ {what} ਮਿਲ ਗਿਆ ਹੈ, ਧੰਨਵਾਦ।',
  'Please send {what} again. {reason}': 'ਕਿਰਪਾ ਕਰਕੇ {what} ਦੁਬਾਰਾ ਭੇਜੋ। {reason}',
  'We already have {en}’s page.': 'ਸਾਡੇ ਕੋਲ {en} ਦਾ ਪੰਨਾ ਪਹਿਲਾਂ ਹੀ ਹੈ।',
  'Credit and DOD{n1}, position as of {asOfDate}.': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD{n1}, {asOfDate} ਦੀ ਸਥਿਤੀ।',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD{n1}, {asOfDate} ਨੂੰ IndianOil ਪੋਰਟਲ ਉੱਤੇ ਜਿਵੇਂ ਦਿਸ ਰਿਹਾ ਸੀ।',
  'Credit and DOD update{n1}.': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਅੱਪਡੇਟ{n1}।',
  ', locked': ', ਲਾਕ ਹੈ',
  locked: 'ਲਾਕ',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'ਤੁਹਾਡੀ {cur} ਦੀ ਹੱਦ ਵਿੱਚੋਂ {av} ਵਰਤੀ ਗਈ ਹੈ ਅਤੇ {free} ਉਪਲਬਧ ਹੈ{form}।',
  'This is the position on that past date, not today.':
    'ਇਹ ਉਸ ਪੁਰਾਣੀ ਤਾਰੀਖ਼ ਦੀ ਸਥਿਤੀ ਹੈ, ਅੱਜ ਦੀ ਨਹੀਂ।',
  'A payment made in the last day or two may not appear here yet.':
    'ਪਿਛਲੇ ਇੱਕ-ਦੋ ਦਿਨ ਵਿੱਚ ਕੀਤਾ ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਇੱਥੇ ਹਾਲੇ ਨਾ ਦਿਸੇ।',
  'The deposit date has passed: {amt} was due on {since}.':
    'ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ: {amt} ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼ {since} ਸੀ।',
  'If you have already deposited, the portal can take a day or two to show it.':
    'ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤਾ ਹੈ, ਤਾਂ ਪੋਰਟਲ ਨੂੰ ਦਿਖਾਉਣ ਵਿੱਚ ਇੱਕ-ਦੋ ਦਿਨ ਲੱਗ ਸਕਦੇ ਹਨ।',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} ਬਕਾਇਆ ਹੈ ਅਤੇ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ। ਅੰਤਿਮ ਤਾਰੀਖ਼ {since} ਸੀ ({days} ਪਹਿਲਾਂ)।',
  'Please deposit immediately.': 'ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਜਮ੍ਹਾਂ ਕਰੋ।',
  'This covers {n} missed deadlines.': 'ਇਸ ਵਿੱਚ {n} ਖੁੰਝੀਆਂ ਅੰਤਿਮ ਤਾਰੀਖ਼ਾਂ ਸ਼ਾਮਲ ਹਨ।',
  'by approx. {d}': 'ਲਗਭਗ {d} ਤੱਕ',
  'by {d}': '{d} ਤੱਕ',
  '{amt} is due, {by}.': '{amt} ਬਕਾਇਆ ਹੈ, {by}।',
  'No dues.': 'ਕੋਈ ਬਕਾਇਆ ਨਹੀਂ।',
  'Your credit is locked, the review date {on} has passed.':
    'ਤੁਹਾਡਾ ਕ੍ਰੈਡਿਟ ਲਾਕ ਹੈ, ਰਿਵਿਊ ਦੀ ਤਾਰੀਖ਼ {on} ਲੰਘ ਚੁੱਕੀ ਹੈ।',
  'Purchases must now be paid for upfront (cash & carry).':
    'ਹੁਣ ਖ਼ਰੀਦ ਦਾ ਭੁਗਤਾਨ ਪਹਿਲਾਂ ਕਰਨਾ ਹੋਵੇਗਾ (ਕੈਸ਼ ਐਂਡ ਕੈਰੀ)।',
  'Contact your sales officer to get the account reopened.':
    'ਖਾਤਾ ਦੁਬਾਰਾ ਖੁੱਲ੍ਹਵਾਉਣ ਲਈ ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
  ' (position on {en})': ' ({en} ਦੀ ਸਥਿਤੀ)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼ {en} ਸੀ। ਪਹਿਲਾਂ ਹੀ ਭੁਗਤਾਨ ਕਰ ਦਿੱਤਾ? ਪੋਰਟਲ ਨੂੰ 1–2 ਦਿਨ ਲੱਗ ਸਕਦੇ ਹਨ।',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil ਪੋਰਟਲ ਮੁਤਾਬਕ {amt} ਬਕਾਇਆ ਹੈ ਅਤੇ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ, ਅੰਤਿਮ ਤਾਰੀਖ਼ {en} ਸੀ। ਕਿਰਪਾ ਕਰਕੇ ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ।',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'ਤੁਹਾਡਾ ਕ੍ਰੈਡਿਟ ਲਾਕ ਹੈ, ਰਿਵਿਊ ਦੀ ਤਾਰੀਖ਼ {en} ਲੰਘ ਚੁੱਕੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil ਪੋਰਟਲ ਮੁਤਾਬਕ {amt} ਲਗਭਗ {en} ਤੱਕ ਬਕਾਇਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਉਦੋਂ ਤੱਕ ਜਮ੍ਹਾਂ ਕਰੋ।',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil ਪੋਰਟਲ ਮੁਤਾਬਕ {amt} {en} ਤੱਕ ਬਕਾਇਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਉਦੋਂ ਤੱਕ ਜਮ੍ਹਾਂ ਕਰੋ।',
  'Indian Oil portal': 'ਇੰਡੀਅਨ ਆਇਲ ਪੋਰਟਲ',
  'The safety declaration is filed': 'ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਹੋ ਗਈ ਹੈ',
  "Today's safety declaration is filed": 'ਅੱਜ ਦੀ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਹੋ ਗਈ ਹੈ',
  "This week's washroom declaration is filed": 'ਇਸ ਹਫ਼ਤੇ ਦੀ ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਹੋ ਗਈ ਹੈ',
  'The washroom declaration is filed': 'ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਹੋ ਗਈ ਹੈ',
  'Filed every day': 'ਹਰ ਰੋਜ਼ ਦਾਖ਼ਲ ਹੁੰਦੀ ਹੈ',
  'Filed every {everyDays} days': 'ਹਰ {everyDays} ਦਿਨ ਬਾਅਦ ਦਾਖ਼ਲ ਹੁੰਦੀ ਹੈ',
  'Next: tomorrow': 'ਅਗਲੀ: ਭਲਕੇ',
  Outside: 'ਬਾਹਰ',
  Inside: 'ਅੰਦਰ',
  "Filed by MDG's team on IndianOil's portal for you":
    'ਤੁਹਾਡੇ ਲਈ MDG ਟੀਮ ਵੱਲੋਂ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਕੀਤੀ ਗਈ',
  'Photo not available': 'ਫੋਟੋ ਮੌਜੂਦ ਨਹੀਂ',
  'We filed the safety declaration.': 'ਅਸੀਂ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤੀ।',
  "We filed today's safety declaration.": 'ਅਸੀਂ ਅੱਜ ਦੀ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤੀ।',
  "We filed this week's washroom declaration.":
    'ਅਸੀਂ ਇਸ ਹਫ਼ਤੇ ਦੀ ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤੀ।',
  'We filed the washroom declaration.': 'ਅਸੀਂ ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤੀ।',
  "The washroom declaration is already on IndianOil's portal.":
    'ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਪਹਿਲਾਂ ਹੀ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਹੈ।',
  'We filed your washroom declaration': 'ਅਸੀਂ ਤੁਹਾਡੀ ਵਾਸ਼ਰੂਮ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤੀ',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'ਅਸੀਂ ਹਾਲੇ ਵੀ ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ, ਇੱਕ ਬਾਹਰੋਂ ਅਤੇ ਇੱਕ ਅੰਦਰੋਂ। ਇਹ ਹੇਠਾਂ ਭੇਜੋ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਦਾਖ਼ਲ ਕਰ ਦੇਵਾਂਗੇ।',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'IndianOil ਨੂੰ ਇਸ ਹਫ਼ਤੇ ਸਫ਼ਾਈ ਦੀ ਡਿਕਲੇਰੇਸ਼ਨ ਲਈ ਤੁਹਾਡੇ ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਇੱਕ ਬਾਹਰੋਂ ਅਤੇ ਇੱਕ ਅੰਦਰੋਂ। ਇਹ ਹੇਠਾਂ ਭੇਜੋ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਦਾਖ਼ਲ ਕਰ ਦੇਵਾਂਗੇ।',
  'Please send the 2 washroom photos': 'ਕਿਰਪਾ ਕਰਕੇ ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਭੇਜੋ',
  'We need 2 washroom photos': 'ਸਾਨੂੰ ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਚਾਹੀਦੀਆਂ ਹਨ',
  'We are still waiting for the 2 washroom photos':
    'ਅਸੀਂ ਹਾਲੇ ਵੀ ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ',
  'Send 2 washroom photos and we will file the rest':
    'ਵਾਸ਼ਰੂਮ ਦੀਆਂ 2 ਫੋਟੋਆਂ ਭੇਜੋ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਦਾਖ਼ਲ ਕਰ ਦੇਵਾਂਗੇ',
  'That photo was not uploaded for this outlet. Send it again.':
    'ਉਹ ਫੋਟੋ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਅੱਪਲੋਡ ਨਹੀਂ ਹੋਈ। ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਭੇਜੋ।',
  'The photo did not arrive. Send it again.': 'ਫੋਟੋ ਨਹੀਂ ਪਹੁੰਚੀ। ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਭੇਜੋ।',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'ਉਹ ਫੋਟੋ 500 KB ਤੋਂ ਵੱਡੀ ਹੈ, ਜੋ IndianOil ਦਾ ਪੇਜ ਨਹੀਂ ਲੈਂਦਾ। ਛੋਟੀ ਫੋਟੋ ਭੇਜੋ, ਜਾਂ ਕੈਮਰੇ ਨਾਲ ਦੁਬਾਰਾ ਖਿੱਚੋ।',
  'That file is not a picture. Send a photo of the washroom.':
    'ਉਹ ਫ਼ਾਈਲ ਤਸਵੀਰ ਨਹੀਂ ਹੈ। ਵਾਸ਼ਰੂਮ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ਉਹ ਫ਼ਾਈਲ JPEG ਤਸਵੀਰ ਨਹੀਂ ਹੈ, ਅਤੇ IndianOil ਦਾ ਪੇਜ ਸਿਰਫ਼ JPEG ਲੈਂਦਾ ਹੈ। ਕੈਮਰੇ ਨਾਲ ਵਾਸ਼ਰੂਮ ਦੀ ਫੋਟੋ ਖਿੱਚ ਕੇ ਭੇਜੋ।',
  'We are not waiting for washroom photos from this outlet right now.':
    'ਅਸੀਂ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਤੋਂ ਵਾਸ਼ਰੂਮ ਦੀਆਂ ਫੋਟੋਆਂ ਦੀ ਹੁਣ ਉਡੀਕ ਨਹੀਂ ਕਰ ਰਹੇ।',
  'The photos have already been sent. We are filing the declaration.':
    'ਫੋਟੋਆਂ ਪਹਿਲਾਂ ਹੀ ਭੇਜੀਆਂ ਜਾ ਚੁੱਕੀਆਂ ਹਨ। ਅਸੀਂ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'ਅਸੀਂ ਪਿਛਲੀ ਡਿਕਲੇਰੇਸ਼ਨ ਦਾਖ਼ਲ ਨਹੀਂ ਕਰ ਸਕੇ ਅਤੇ ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ। ਹਾਲੇ ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  'Send both photos first, one from outside and one from inside the washroom.':
    'ਪਹਿਲਾਂ ਦੋਵੇਂ ਫੋਟੋਆਂ ਭੇਜੋ, ਇੱਕ ਵਾਸ਼ਰੂਮ ਦੇ ਬਾਹਰੋਂ ਅਤੇ ਇੱਕ ਅੰਦਰੋਂ।',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'ਕਿਰਪਾ ਕਰਕੇ ਪੱਕਾ ਕਰੋ ਕਿ ਫੋਟੋਆਂ ਅੱਜ ਤੁਹਾਡੇ ਆਪਣੇ ਵਾਸ਼ਰੂਮ ਦੀਆਂ ਖਿੱਚੀਆਂ ਗਈਆਂ ਹਨ, ਫਿਰ ਇਹ ਭੇਜੋ।',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'ਇੱਕ ਫੋਟੋ ਪਹਿਲਾਂ ਦੇ ਕਿਸੇ ਦਿਨ ਦੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਦੋਵੇਂ ਫੋਟੋਆਂ ਅੱਜ ਦੁਬਾਰਾ ਖਿੱਚੋ, ਜਾਂ “ਇਹੀ ਫੋਟੋਆਂ ਵਰਤੋ” ਦਬਾਓ।',
  'There are no photos from last time to use. Please send new photos.':
    'ਵਰਤਣ ਲਈ ਪਿਛਲੀ ਵਾਰ ਦੀਆਂ ਕੋਈ ਫੋਟੋਆਂ ਨਹੀਂ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਨਵੀਆਂ ਫੋਟੋਆਂ ਭੇਜੋ।',
  'The photos from last time are gone. Please send new photos.':
    'ਪਿਛਲੀ ਵਾਰ ਦੀਆਂ ਫੋਟੋਆਂ ਹੁਣ ਨਹੀਂ ਰਹੀਆਂ। ਕਿਰਪਾ ਕਰਕੇ ਨਵੀਆਂ ਫੋਟੋਆਂ ਭੇਜੋ।',
  'The declarations service is not switched on for this outlet.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਡਿਕਲੇਰੇਸ਼ਨ ਸੇਵਾ ਚਾਲੂ ਨਹੀਂ ਹੈ।',
  'That just changed. Try again.': 'ਇਹ ਹੁਣੇ ਬਦਲ ਗਿਆ ਹੈ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'ਅਸੀਂ ਇਸ ਨੂੰ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਨਹੀਂ ਕਰ ਸਕੇ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'We need a document. Please send: {en}.': 'ਸਾਨੂੰ ਇੱਕ ਕਾਗਜ਼ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਭੇਜੋ: {en}।',
  'Still waiting for: {en}.': 'ਹਾਲੇ ਇਸ ਦੀ ਉਡੀਕ ਹੈ: {en}।',
  '{en} has been checked by our team. Thank you.': '{en} ਦੀ ਸਾਡੀ ਟੀਮ ਨੇ ਜਾਂਚ ਕਰ ਲਈ ਹੈ। ਧੰਨਵਾਦ।',
  'We have received: {en}.': 'ਸਾਨੂੰ ਮਿਲ ਗਿਆ ਹੈ: {en}।',
  'Please send {en} again.': 'ਕਿਰਪਾ ਕਰਕੇ {en} ਦੁਬਾਰਾ ਭੇਜੋ।',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}। ਕਿਰਪਾ ਕਰਕੇ ਨਵਾਂ ਭੇਜੋ।',
  'We have sent the document you asked for in your chat.':
    'ਤੁਹਾਡੇ ਮੰਗੇ ਹੋਏ ਕਾਗਜ਼ਾਤ ਅਸੀਂ ਤੁਹਾਡੀ ਚੈਟ ਵਿੱਚ ਭੇਜ ਦਿੱਤੇ ਹਨ।',
  'PRODUCT : {en}': 'ਪ੍ਰੋਡਕਟ : {en}',
  '{rate} of tank stock ({l} L)': 'ਟੈਂਕ ਸਟਾਕ ਦਾ {rate} ({l} ਲੀਟਰ)',
  '{rate}evaporation & handling on sales ({l} L)':
    '{rate}ਵਿਕਰੀ ਉੱਤੇ ਭਾਫ਼ ਬਣਨ ਅਤੇ ਹੈਂਡਲਿੰਗ ({l} ਲੀਟਰ)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'ਗਾਈਡਲਾਈਨ {ref} — ਟੈਂਕ ਸਟਾਕ ਦਾ {rate} ਅਤੇ ਵਿਕਰੀ ਉੱਤੇ ਭਾਫ਼ ਬਣਨ/ਹੈਂਡਲਿੰਗ ਦੀ ਗੁੰਜਾਇਸ਼',
  'MDG GUIDELINE {ref}': 'MDG ਗਾਈਡਲਾਈਨ {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU ਤੋਂ ਜ਼ਮੀਨਦੋਜ਼ ਟੈਂਕ ਵਿੱਚ ≈ {off} ਲੀਟਰ ਪਾਓ',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'ਅਗਲੇ ਡਿਕੈਂਟ ਤੋਂ ਪਹਿਲਾਂ ≈ {off} ਲੀਟਰ ਦਾ ਹਿਸਾਬ ਦਿਖਾਓ (ਟੈਸਟਿੰਗ / ਕੱਢਿਆ ਤੇਲ ਵਿਖਾਓ)',
  'Total receipt from {d}': '{d} ਤੋਂ ਕੁੱਲ ਪ੍ਰਾਪਤੀ',
  'Total test from {d}': '{d} ਤੋਂ ਕੁੱਲ ਟੈਸਟ',
  '+ sales before {d}': '+ {d} ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ਇਸ ਮਹੀਨੇ ਦਾ ਕੁੱਲ {d} ਤੋਂ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ; ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਵਿਕਰੀ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ। ਚੈਟ ਵਿੱਚ ਆਪਣਾ ਅੰਕੜਾ ਭੇਜੋ ਅਤੇ ਪੂਰਾ ਕੁੱਲ ਵਿਖਾਈ ਦੇਵੇਗਾ।',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'ਸਟਾਕ ਅਤੇ ਵਿਕਰੀ ਦਾ ਵੇਰੀਏਸ਼ਨ ਮਨਜ਼ੂਰ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ। ਹੋਰ ਵਧੀਆ ਨਤੀਜੇ ਲਈ ਵੇਰੀਏਸ਼ਨ ਨੂੰ ਮਾਈਨਸ ਵਾਲੇ ਪਾਸੇ ਰੱਖਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'ਸਟਾਕ ਅਤੇ ਵਿਕਰੀ ਦਾ ਵੇਰੀਏਸ਼ਨ ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਘੱਟ ਹੈ। ਸਟਾਕ ਠੀਕ ਕਰਨ ਲਈ ਡਿਸਪੈਂਸਿੰਗ ਯੂਨਿਟ ਵਿੱਚੋਂ ਬਾਲਣ ਕੱਢ ਕੇ ਜ਼ਮੀਨਦੋਜ਼ ਟੈਂਕ ਵਿੱਚ ਵਾਪਸ ਪਾਓ।',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'ਸਟਾਕ ਅਤੇ ਵਿਕਰੀ ਦਾ ਵੇਰੀਏਸ਼ਨ ਮਨਜ਼ੂਰ ਹੱਦ ਤੋਂ ਵੱਧ ਹੈ। ਸਟਾਕ ਠੀਕ ਕਰਨ ਲਈ D.S.R. ਰਜਿਸਟਰ ਵਿੱਚ ਟੈਸਟਿੰਗ ਦਰਜ ਕਰੋ, ਜਾਂ ਅਗਲੀ ਵਾਰ ਟੈਂਕਰ ਦਾ ਬਾਲਣ ਟੈਂਕ ਵਿੱਚ ਉਤਾਰਨ ਤੋਂ ਪਹਿਲਾਂ ਵਾਧੂ ਬਾਲਣ ਇੱਕ ਵੱਖਰੇ ਡਰੰਮ ਵਿੱਚ ਕੱਢ ਲਓ।',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'ਸਾਡੀ DSR {en} ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ 1 ਤਾਰੀਖ਼ ਤੋਂ {en2} ਤੱਕ ਦੀ ਵਿਕਰੀ ਮਹੀਨੇ ਦੇ ਕੁੱਲ ਵਿੱਚ ਨਹੀਂ ਹੈ। ਆਪਣੇ ਰਜਿਸਟਰ ਤੋਂ {en3} ਤੱਕ ਇਸ ਮਹੀਨੇ ਦੀ ਕੁੱਲ ਵਿਕਰੀ (ਲੀਟਰਾਂ ਵਿੱਚ) ਭਰੋ, ਅਤੇ ਰਿਪੋਰਟ ਪੂਰਾ ਮਹੀਨਾ ਵਿਖਾਏਗੀ।',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L ਤੁਹਾਡੀ {en} ਤੱਕ ਦੀ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਲਈ ਬਹੁਤ ਜ਼ਿਆਦਾ ਲੱਗਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਾਰ ਆਪਣਾ ਰਜਿਸਟਰ ਵੇਖੋ।',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L ਤੁਹਾਡੀ {en} ਤੱਕ ਦੀ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਲਈ ਬਹੁਤ ਘੱਟ ਲੱਗਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਾਰ ਆਪਣਾ ਰਜਿਸਟਰ ਵੇਖੋ।',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'ਅਸੀਂ {en} ਦੀ DSR ਠੀਕ ਕਰ ਦਿੱਤੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਹੀ ਵਰਤੋ, ਪਹਿਲੀ ਕਾਪੀ ਨਹੀਂ।',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} ਦੀ DSR ਤਿਆਰ ਹੈ। ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ ਹੱਦ ਦੇ ਅੰਦਰ ਹੈ।',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} ਦੀ DSR ਤਿਆਰ ਹੈ। ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ ਹੱਦ ਤੋਂ ਵੱਧ ਹੈ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਨਾਲ ਵੇਖੋ।',
  'Here are the daily sales for {en}.': '{en} ਦੀ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਇਹ ਹੈ।',
  'DU OTP acknowledgement pending': 'DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'IndianOil ਨੇ ਤੁਹਾਡੀ ਸਪਲਾਈ ਰੋਕ ਦਿੱਤੀ ਹੈ ਕਿਉਂਕਿ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ। ਇਹ ਰੋਕ ਉਦੋਂ ਤੱਕ ਰਹੇਗੀ ਜਦੋਂ ਤੱਕ ਇਹ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕਰਵਾਈ ਜਾਂਦੀ।',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    "IndianOil ਪੋਰਟਲ 'ਤੇ ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ। ਬਹੁਤ ਦੇਰ ਤੱਕ ਬਾਕੀ ਰਹੇ ਤਾਂ IndianOil ਤੁਹਾਡੀ ਸਪਲਾਈ ਰੋਕ ਸਕਦੀ ਹੈ।",
  PENDING: 'ਬਾਕੀ',
  '1 acknowledgement': '1 ਐਕਨਾਲੇਜਮੈਂਟ',
  '{n} acknowledgements': '{n} ਐਕਨਾਲੇਜਮੈਂਟਾਂ',
  Nozzle: 'ਨੋਜ਼ਲ',
  'OTP date': 'OTP ਦੀ ਤਾਰੀਖ਼',
  'and {n} more — see the app': 'ਅਤੇ {n} ਹੋਰ — ਐਪ ਵੇਖੋ',
  'What is pending': 'ਕੀ ਬਾਕੀ ਹੈ',
  'What MDG needs from you': 'MDG ਨੂੰ ਤੁਹਾਡੇ ਤੋਂ ਕੀ ਚਾਹੀਦਾ ਹੈ',
  'Why the DU was opened': 'DU ਕਿਉਂ ਖੋਲ੍ਹਿਆ ਗਿਆ ਸੀ',
  'DU service report': 'DU ਸਰਵਿਸ ਰਿਪੋਰਟ',
  'Any other paper (if any)': 'ਕੋਈ ਹੋਰ ਕਾਗਜ਼ (ਜੇ ਹੋਵੇ)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF ਜਾਂ ਫੋਟੋ ਠੀਕ ਹੈ। ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦੀ ਤਾਰੀਖ਼ MDG ਭਰ ਦੇਵੇਗੀ।',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    "ਹੇਠਾਂ “ਮੇਰੇ ਲਈ ਕਰ ਦਿਓ” ਦਬਾਓ — MDG ਟੀਮ ਤੁਹਾਡੇ ਲਈ ਇਸ ਨੂੰ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਜਮ੍ਹਾਂ ਕਰ ਦੇਵੇਗੀ।",
  'Read from the IndianOil portal': 'IndianOil ਪੋਰਟਲ ਤੋਂ ਪੜ੍ਹਿਆ ਗਿਆ',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ ਅਤੇ IndianOil ਨੇ ਤੁਹਾਡੀ ਸਪਲਾਈ ਰੋਕ ਦਿੱਤੀ ਹੈ। ਹੇਠਾਂ “ਮੇਰੇ ਲਈ ਕਰ ਦਿਓ” ਦਬਾਓ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਕਰ ਦੇਵਾਂਗੇ।',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ। ਹੇਠਾਂ “ਮੇਰੇ ਲਈ ਕਰ ਦਿਓ” ਦਬਾਓ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਕਰ ਦੇਵਾਂਗੇ।',
  'A DU OTP acknowledgement is pending': 'ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ ਅਤੇ ਸਪਲਾਈ ਬੰਦ ਹੈ। ਅਸੀਂ ਇਸ ਨੂੰ ਤੁਹਾਡੇ ਲਈ ਸਬਮਿਟ ਕਰ ਸਕਦੇ ਹਾਂ।',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ ਹੈ। ਅਸੀਂ ਇਸ ਨੂੰ ਤੁਹਾਡੇ ਲਈ ਸਬਮਿਟ ਕਰ ਸਕਦੇ ਹਾਂ।',
  'We submitted the DU OTP acknowledgement': 'ਅਸੀਂ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਸਬਮਿਟ ਕਰ ਦਿੱਤੀ',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'ਅਸੀਂ ਤੁਹਾਡੀ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ IndianOil ਨੂੰ ਸਬਮਿਟ ਕਰ ਦਿੱਤੀ',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਇਸ ਵੇਲੇ ਬਿਜਲੀ ਆਡਿਟ ਦਾ ਕੋਈ ਖੁੱਲ੍ਹਾ ਪੁਆਇੰਟ ਨਹੀਂ ਦਿਸ ਰਿਹਾ, ਇਸ ਲਈ ਸਬਮਿਟ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਸੀ।',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS ਪੋਰਟਲ ਨੇ ਤੁਹਾਡਾ ਲੌਗਇਨ ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤਾ, ਇਸ ਲਈ ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਨਹੀਂ ਹੋ ਸਕੀ। ਪੋਰਟਲ ਉੱਤੇ ਕੁਝ ਵੀ ਸਬਮਿਟ ਨਹੀਂ ਕੀਤਾ ਗਿਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਹੁਣੇ ਨਹੀਂ ਹੋ ਸਕੀ। ਪੋਰਟਲ ਉੱਤੇ ਕੁਝ ਵੀ ਸਬਮਿਟ ਨਹੀਂ ਕੀਤਾ ਗਿਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਈ: ਕੁਝ ਪੁਆਇੰਟ ਸੇਵ ਹੋ ਗਏ, ਪਰ ਸਬਮਿਟ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ। ਅਸੀਂ ਪੋਰਟਲ ਵੇਖ ਕੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਉੱਤੇ ਇਸ ਵੇਲੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਪੁੱਛੋ।',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਅੱਜ ਪਹਿਲਾਂ ਹੀ ਕਈ ਵਾਰ ਚਲਾਈ ਜਾ ਚੁੱਕੀ ਹੈ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਇੱਥੇ ਜਵਾਬ ਦੇਵਾਂਗੇ।',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ਬਿਜਲੀ ਆਡਿਟ ਕੰਪਲਾਇੰਸ ਸਬਮਿਟ ਹੋ ਗਈ ਹੈ। IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ {what} ਦੇ {n} ਪੁਆਇੰਟ "ਹਾਂ" (ਪਾਲਣਾ ਹੋਈ) ਵਜੋਂ ਮਾਰਕ ਕੀਤੇ ਗਏ, ਕੀਤੀ ਗਈ ਕਾਰਵਾਈ "ਹੋ ਗਿਆ" ਲਿਖੀ ਗਈ, ਅਤੇ ਸੇਵ ਤੇ ਸਬਮਿਟ ਕੀਤੇ ਗਏ।',
  'audit no.': 'ਆਡਿਟ ਨੰ.',
  'The portal still shows some points as open. We will check and tell you here.':
    'ਪੋਰਟਲ ਉੱਤੇ ਹਾਲੇ ਵੀ ਕੁਝ ਪੁਆਇੰਟ ਖੁੱਲ੍ਹੇ ਦਿਸ ਰਹੇ ਹਨ। ਅਸੀਂ ਜਾਂਚ ਕੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'Page from {portal}': '{portal} ਤੋਂ ਆਇਆ ਪੇਜ',
  Page: 'ਪੇਜ',
  'New fuel order': 'ਨਵਾਂ ਬਾਲਣ ਆਰਡਰ',
  'How much?': 'ਕਿੰਨਾ?',
  'For which day?': 'ਕਿਹੜੇ ਦਿਨ ਲਈ?',
  'Does the pump own a tanker?': 'ਕੀ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਆਪਣਾ ਟੈਂਕਰ ਹੈ?',
  'Which tanker?': 'ਕਿਹੜਾ ਟੈਂਕਰ?',
  'An order for this day is already there': 'ਇਸ ਦਿਨ ਲਈ ਆਰਡਰ ਪਹਿਲਾਂ ਹੀ ਮੌਜੂਦ ਹੈ',
  'Place order': 'ਆਰਡਰ ਦਿਓ',
  'Not now': 'ਹੁਣੇ ਨਹੀਂ',
  'Start a new order': 'ਨਵਾਂ ਆਰਡਰ ਸ਼ੁਰੂ ਕਰੋ',
  'Talk to MDG': 'MDG ਨਾਲ ਗੱਲ ਕਰੋ',
  'I want to talk to the MDG team about the fuel order.':
    'ਮੈਨੂੰ ਬਾਲਣ ਦੇ ਆਰਡਰ ਬਾਰੇ MDG ਟੀਮ ਨਾਲ ਗੱਲ ਕਰਨੀ ਹੈ।',
  'Stop it': 'ਰੋਕੋ',
  'Placing the order on the portal…': "ਪੋਰਟਲ 'ਤੇ ਆਰਡਰ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ…",
  'It takes two or three minutes. The answer comes in this card.':
    'ਇਸ ਵਿੱਚ ਦੋ ਤੋਂ ਤਿੰਨ ਮਿੰਟ ਲੱਗਦੇ ਹਨ। ਜਵਾਬ ਇਸੇ ਕਾਰਡ ਵਿੱਚ ਆਵੇਗਾ।',
  'We will tell you here as soon as a tanker is assigned.':
    'ਜਿਵੇਂ ਹੀ ਟੈਂਕਰ ਅਲਾਟ ਹੋਵੇਗਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸ ਦੇਵਾਂਗੇ।',
  'This order was not placed.': 'ਇਹ ਆਰਡਰ ਦਿੱਤਾ ਨਹੀਂ ਗਿਆ।',
  'This order did not go through. The new one is below.':
    'ਇਹ ਆਰਡਰ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਨਵਾਂ ਆਰਡਰ ਹੇਠਾਂ ਹੈ।',
  'This order was left unfinished.': 'ਇਹ ਆਰਡਰ ਅਧੂਰਾ ਛੱਡ ਦਿੱਤਾ ਗਿਆ।',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'ਇਸ ਬਾਲਣ ਦਾ ਇੱਕ ਆਰਡਰ ਹੁਣੇ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ। ਉਸ ਦਾ ਜਵਾਬ ਆਉਣ ਤੋਂ ਬਾਅਦ ਨਵਾਂ ਆਰਡਰ ਦਿਓ।',
  'Order number {no}': 'ਆਰਡਰ ਨੰਬਰ {no}',
  'Your tanker: {ch} KL': 'ਤੁਹਾਡਾ ਟੈਂਕਰ: {ch} KL',
  '₹{v} lakh': '₹{v} ਲੱਖ',
  'This order was not found.': 'ਇਹ ਆਰਡਰ ਨਹੀਂ ਮਿਲਿਆ।',
  'The portal did not take the order — the account is {en} short.':
    'ਪੋਰਟਲ ਨੇ ਆਰਡਰ ਨਹੀਂ ਲਿਆ — ਖਾਤੇ ਵਿੱਚ {en} ਦੀ ਕਮੀ ਹੈ।',
  'Deposit the money, then try again.': 'ਪੈਸੇ ਜਮ੍ਹਾਂ ਕਰੋ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The portal did not take the order — the account is short of money.':
    'ਪੋਰਟਲ ਨੇ ਆਰਡਰ ਨਹੀਂ ਲਿਆ — ਖਾਤੇ ਵਿੱਚ ਪੈਸੇ ਘੱਟ ਹਨ।',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'ਪੋਰਟਲ ਨੇ ਆਰਡਰ ਨਹੀਂ ਲਿਆ — ਡਿਪੂ ਦਾ ਟੈਂਕਰ {kl} KL ਤੋਂ ਵੱਡਾ ਹੈ।',
  'Increase the total and try again.': 'ਕੁੱਲ ਮਾਤਰਾ ਵਧਾਓ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The portal did not take the order. Nothing was ordered.':
    'ਪੋਰਟਲ ਨੇ ਆਰਡਰ ਨਹੀਂ ਲਿਆ। ਕੁਝ ਵੀ ਆਰਡਰ ਨਹੀਂ ਹੋਇਆ।',
  'Our team is looking into it.': 'ਸਾਡੀ ਟੀਮ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੀ ਹੈ।',
  'The portal said: "{said}"': 'ਪੋਰਟਲ ਨੇ ਕਿਹਾ: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ਅਸੀਂ ਇਹ ਨਹੀਂ ਦੱਸ ਸਕੇ ਕਿ ਆਰਡਰ ਗਿਆ ਜਾਂ ਨਹੀਂ — ਸਾਡੀ ਟੀਮ ਪੋਰਟਲ ਜਾਂਚ ਰਹੀ ਹੈ।',
  'The portal did not open in time, so the order was not placed.':
    'ਪੋਰਟਲ ਸਮੇਂ ਸਿਰ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ, ਇਸ ਲਈ ਆਰਡਰ ਦਿੱਤਾ ਨਹੀਂ ਗਿਆ।',
  'Only an owner can place an order.': 'ਸਿਰਫ਼ ਮਾਲਕ ਹੀ ਆਰਡਰ ਦੇ ਸਕਦਾ ਹੈ।',
  'This order can no longer be changed.': 'ਇਹ ਆਰਡਰ ਹੁਣ ਬਦਲਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।',
  'That day can no longer be ordered. Pick another day.':
    'ਉਸ ਦਿਨ ਲਈ ਹੁਣ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ। ਕੋਈ ਹੋਰ ਦਿਨ ਚੁਣੋ।',
  'The portal does not offer this fuel for this pump.':
    'ਪੋਰਟਲ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਇਹ ਬਾਲਣ ਨਹੀਂ ਦਿੰਦਾ।',
  'One order cannot carry more than 100 KL.': 'ਇੱਕ ਆਰਡਰ ਵਿੱਚ 100 KL ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
  'The depot does not take a load this small. Increase it.':
    'ਡਿਪੂ ਇੰਨਾ ਛੋਟਾ ਲੋਡ ਨਹੀਂ ਲੈਂਦਾ। ਇਸ ਨੂੰ ਵਧਾਓ।',
  'That amount cannot be ordered: 1 to 100 KL.': 'ਇੰਨੀ ਮਾਤਰਾ ਦਾ ਆਰਡਰ ਨਹੀਂ ਹੋ ਸਕਦਾ: 1 ਤੋਂ 100 KL।',
  'That answer was not understood.': 'ਉਹ ਜਵਾਬ ਸਮਝ ਨਹੀਂ ਆਇਆ।',
  'It can no longer be stopped.': 'ਇਸ ਨੂੰ ਹੁਣ ਰੋਕਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।',
  'The order has gone to the portal; it can no longer be stopped.':
    "ਆਰਡਰ ਪੋਰਟਲ 'ਤੇ ਜਾ ਚੁੱਕਾ ਹੈ; ਇਸ ਨੂੰ ਹੁਣ ਰੋਕਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।",
  'That button was not understood.': 'ਉਹ ਬਟਨ ਸਮਝ ਨਹੀਂ ਆਇਆ।',
  'This order has already moved on.': 'ਇਹ ਆਰਡਰ ਪਹਿਲਾਂ ਹੀ ਅੱਗੇ ਵਧ ਚੁੱਕਾ ਹੈ।',
  'The order has changed. Please check the card again.':
    'ਆਰਡਰ ਬਦਲ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕਾਰਡ ਦੁਬਾਰਾ ਜਾਂਚੋ।',
  'First tell us: is this one more load?': 'ਪਹਿਲਾਂ ਸਾਨੂੰ ਦੱਸੋ: ਕੀ ਇਹ ਇੱਕ ਹੋਰ ਲੋਡ ਹੈ?',
  'The order is not complete or has changed. Please check the card.':
    'ਆਰਡਰ ਪੂਰਾ ਨਹੀਂ ਹੈ ਜਾਂ ਬਦਲ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕਾਰਡ ਜਾਂਚੋ।',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'ਇਸ ਬਾਲਣ ਦਾ ਆਰਡਰ ਹੁਣ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ। ਇਹ ਵਾਲਾ ਉਸ ਦਾ ਜਵਾਬ ਆਉਣ ਤੋਂ ਬਾਅਦ ਦਿਓ।',
  'The last order’s answer is still coming. We will tell you here.':
    'ਪਿਛਲੇ ਆਰਡਰ ਦਾ ਜਵਾਬ ਹਾਲੇ ਆ ਰਿਹਾ ਹੈ। ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ, ਇਸ ਲਈ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ। "SDMS login" ਲਿਖੋ।',
  'A new order for this day has appeared. Please check the card again.':
    'ਇਸ ਦਿਨ ਲਈ ਨਵਾਂ ਆਰਡਰ ਆ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕਾਰਡ ਦੁਬਾਰਾ ਜਾਂਚੋ।',
  'Placing orders through us is off right now. Please talk to our team.':
    'ਸਾਡੇ ਰਾਹੀਂ ਆਰਡਰ ਦੇਣਾ ਇਸ ਵੇਲੇ ਬੰਦ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਾਡੀ ਟੀਮ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'This order is too old. Start a new one.': 'ਇਹ ਆਰਡਰ ਬਹੁਤ ਪੁਰਾਣਾ ਹੋ ਗਿਆ ਹੈ। ਨਵਾਂ ਸ਼ੁਰੂ ਕਰੋ।',
  'The order could not be placed just now. Please talk to our team.':
    'ਆਰਡਰ ਹੁਣੇ ਦਿੱਤਾ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਸਾਡੀ ਟੀਮ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'This order is still open.': 'ਇਹ ਆਰਡਰ ਹਾਲੇ ਖੁੱਲ੍ਹਾ ਹੈ।',
  'This order’s chat was not found.': 'ਇਸ ਆਰਡਰ ਦੀ ਚੈਟ ਨਹੀਂ ਮਿਲੀ।',
  'New fuel order — choose in the card below and tap "Place order".':
    'ਨਵਾਂ ਬਾਲਣ ਆਰਡਰ — ਹੇਠਾਂ ਕਾਰਡ ਵਿੱਚ ਚੁਣੋ ਅਤੇ "ਆਰਡਰ ਦਿਓ" ਦਬਾਓ।',
  'The same order is ready again — check it once and tap "Place order".':
    'ਉਹੀ ਆਰਡਰ ਫਿਰ ਤਿਆਰ ਹੈ — ਇੱਕ ਵਾਰ ਜਾਂਚੋ ਅਤੇ "ਆਰਡਰ ਦਿਓ" ਦਬਾਓ।',
  'The card could not be made just now. Please try again shortly.':
    'ਕਾਰਡ ਹੁਣੇ ਬਣ ਨਹੀਂ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'Fuel order — please check:': 'ਬਾਲਣ ਆਰਡਰ — ਕਿਰਪਾ ਕਰਕੇ ਜਾਂਚੋ:',
  'Fuel order — pump {code} — please check:': 'ਬਾਲਣ ਆਰਡਰ — ਪੈਟਰੋਲ ਪੰਪ {code} — ਕਿਰਪਾ ਕਰਕੇ ਜਾਂਚੋ:',
  'your own tanker': 'ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ',
  'a hired tanker (IndianOil assigns one)': 'ਕਿਰਾਏ ਦਾ ਟੈਂਕਰ (IndianOil ਵੱਲੋਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ)',
  'Split load: yes': 'ਵੰਡਿਆ ਹੋਇਆ ਲੋਡ: ਹਾਂ',
  Total: 'ਕੁੱਲ',
  'Reply "yes" to place it': 'ਆਰਡਰ ਦੇਣ ਲਈ "ਹਾਂ" ਲਿਖੋ',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ਇਹ ਆਰਡਰ ਉੱਪਰ ਵਾਲੇ ਆਰਡਰ ਤੋਂ ਇਲਾਵਾ ਇੱਕ ਹੋਰ ਲੋਡ ਹੈ। ਇਸ ਨੂੰ ਦੇਣ ਲਈ "ਹਾਂ, ਇੱਕ ਹੋਰ" ਲਿਖੋ',
  today: 'ਅੱਜ',
  tomorrow: 'ਭਲਕੇ',
  'day after tomorrow': 'ਪਰਸੋਂ',
  'It is placed only after the old order {no} is cancelled':
    'ਇਹ ਆਰਡਰ ਪੁਰਾਣਾ ਆਰਡਰ {no} ਰੱਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਹੀ ਦਿੱਤਾ ਜਾਵੇਗਾ',
  'Another order for that day': 'ਉਸ ਦਿਨ ਦਾ ਇੱਕ ਹੋਰ ਆਰਡਰ',
  'An order for a day nearby': 'ਨੇੜੇ ਦੇ ਦਿਨ ਦਾ ਆਰਡਰ',
  'Being cancelled': 'ਰੱਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
  'being placed now': 'ਹੁਣ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ',
  'order {no}': 'ਆਰਡਰ {no}',
  'your order': 'ਤੁਹਾਡਾ ਆਰਡਰ',
  "The portal's order list was last read at {at}; it is read again before placing":
    'ਪੋਰਟਲ ਦੀ ਆਰਡਰ ਸੂਚੀ ਆਖ਼ਰੀ ਵਾਰ {at} ਨੂੰ ਪੜ੍ਹੀ ਗਈ ਸੀ; ਆਰਡਰ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਦੁਬਾਰਾ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ',
  "The portal's order list has not been read yet; it is read before placing":
    'ਪੋਰਟਲ ਦੀ ਆਰਡਰ ਸੂਚੀ ਹਾਲੇ ਪੜ੍ਹੀ ਨਹੀਂ ਗਈ; ਆਰਡਰ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ',
  'Understood from a voice note — please check the figures':
    'ਵੌਇਸ ਨੋਟ ਤੋਂ ਸਮਝਿਆ ਗਿਆ — ਕਿਰਪਾ ਕਰਕੇ ਅੰਕੜੇ ਜਾਂਚੋ',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil ਫ਼ੰਡ ਜਾਂਚਦਾ ਹੈ; ਜੇ ਉਹ ਘੱਟ ਹੋਣ ਤਾਂ ਆਰਡਰ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ',
  'Please check the {en} once more': 'ਕਿਰਪਾ ਕਰਕੇ {en} ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  date: 'ਤਾਰੀਖ਼',
  fuel: 'ਬਾਲਣ',
  quantity: 'ਮਾਤਰਾ',
  tanker: 'ਟੈਂਕਰ',
  'split load': 'ਵੰਡਿਆ ਲੋਡ',
  pump: 'ਪੈਟਰੋਲ ਪੰਪ',
  order: 'ਆਰਡਰ',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ਸਾਰੇ ਟੈਂਕਾਂ ਦੀ ਕੁੱਲ ਸਮਰੱਥਾ ({k2} KL) ਤੋਂ ਵੱਧ ਹੈ',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: ਉਸ ਦਿਨ ਲਗਭਗ {k} KL ਲਈ ਥਾਂ ਹੋਵੇਗੀ ({asOf} ਦੇ ਲੋਡ ਪਲਾਨ ਮੁਤਾਬਕ); ਆਰਡਰ {k2} KL ਦਾ ਹੈ',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL ਪਿਛਲੇ 2 ਮਹੀਨਿਆਂ ਦੇ ਸਭ ਤੋਂ ਵੱਡੇ ਆਰਡਰ ({k2} KL) ਤੋਂ ਕਾਫ਼ੀ ਵੱਧ ਹੈ',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'ਕੁੱਲ {k} KL ਤੁਹਾਡੇ ਆਮ ਟੈਂਕਰ ({k2} KL) ਤੋਂ ਘੱਟ ਹੈ — ਪਲਾਂਟ ਇਸ ਨੂੰ ਨਾਂਹ ਕਰ ਸਕਦਾ ਹੈ',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'ਤੁਹਾਡੇ ਟੈਂਕਰ ਦੇ ਚੈਂਬਰ ({ch} KL) ਪੂਰੇ ਨਹੀਂ ਭਰਨਗੇ — ਕਿਰਪਾ ਕਰਕੇ ਮਾਤਰਾ ਜਾਂਚੋ',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} ਨੂੰ ਡਿਪੂ ਬੰਦ ਹੈ — ਲੋਡ ਅਗਲੇ ਖੁੱਲ੍ਹੇ ਦਿਨ ਰਵਾਨਾ ਹੋ ਸਕਦਾ ਹੈ',
  'The portal has been failing since {at} — placing it may take longer':
    'ਪੋਰਟਲ {at} ਤੋਂ ਠੀਕ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ — ਆਰਡਰ ਦੇਣ ਵਿੱਚ ਜ਼ਿਆਦਾ ਸਮਾਂ ਲੱਗ ਸਕਦਾ ਹੈ',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} ਨੂੰ IndianOil ਨੇ ਸਪਲਾਈ ਬੰਦ ਦਿਖਾਈ{said} — ਜੇ ਹਾਲੇ ਵੀ ਬੰਦ ਹੈ, ਤਾਂ ਆਰਡਰ ਨੂੰ ਮਨ੍ਹਾ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'ਪਿਛਲਾ ਆਰਡਰ ਫ਼ੰਡ ਘੱਟ ਹੋਣ ਕਰਕੇ ਮਨ੍ਹਾ ਕਰ ਦਿੱਤਾ ਗਿਆ ਸੀ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਕੋਈ ਕ੍ਰੈਡਿਟ ਰਿਪੋਰਟ ਨਹੀਂ ਆਈ — ਇਹ ਤਾਂ ਹੀ ਪਾਸ ਹੋਵੇਗਾ ਜੇ ਪੈਸੇ ਮੌਜੂਦ ਹੋਣਗੇ',
  'The portal said: "{text}"': 'ਪੋਰਟਲ ਨੇ ਕਿਹਾ: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    "ਇੱਕ ਟੈਂਕਰ ਲਗਾਇਆ ਜਾ ਚੁੱਕਾ ਸੀ — {no} (ਹੁਣੇ ਪੋਰਟਲ 'ਤੇ ਵੇਖਿਆ)।",
  'Tanker assigned — {no}.': 'ਟੈਂਕਰ ਲਗਾਇਆ ਗਿਆ — {no}।',
  'Tanker number: *{tt}*': 'ਟੈਂਕਰ ਨੰਬਰ: *{tt}*',
  'Tanker assigned: {tt}': 'ਟੈਂਕਰ ਲਗਾਇਆ ਗਿਆ: {tt}',
  'Tanker was assigned': 'ਟੈਂਕਰ ਲਗਾਇਆ ਗਿਆ ਸੀ',
  Delivery: 'ਡਿਲੀਵਰੀ',
  'It was tanker {oldTt} before.': 'ਪਹਿਲਾਂ ਇਹ ਟੈਂਕਰ {oldTt} ਸੀ।',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    "ਇਹ ਆਰਡਰ ਪਹਿਲਾਂ ਹੀ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਹੈ ({no}), ਇਸ ਲਈ ਦੁਬਾਰਾ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।",
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    "ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਹੋ ਗਿਆ ਹੈ — ਇਹ ਆਰਡਰ ਸੂਚੀ ਵਿੱਚ ਹੈ ({no})।",
  "Your fuel order is placed on IndianOil's portal{n1}.":
    "ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਦੇ ਦਿੱਤਾ ਗਿਆ ਹੈ{n1}।",
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'ਤੁਸੀਂ ਇਸ ਨੂੰ ਰੋਕਣ ਲਈ ਕਿਹਾ ਸੀ, ਪਰ ਇਹ ਪਹਿਲਾਂ ਹੀ ਦਿੱਤਾ ਜਾ ਚੁੱਕਾ ਸੀ। ਇਸ ਨੂੰ ਰੱਦ ਕਰਨ ਲਈ "ਰੱਦ" ਲਿਖੋ — ਇਹ ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ ਹੀ ਰੱਦ ਹੁੰਦਾ ਹੈ।',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil ਦੇ ਪੋਰਟਲ ਨੇ ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਮੰਨਿਆ। ਕੁਝ ਵੀ ਆਰਡਰ ਨਹੀਂ ਹੋਇਆ।',
  'available limit {v}': 'ਉਪਲਬਧ ਲਿਮਿਟ {v}',
  'due {v}{n2}': 'ਬਕਾਇਆ {v}{n2}',
  'overdue {v}': 'ਮਿਆਦ ਲੰਘ ਚੁੱਕਾ ਬਕਾਇਆ {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    "ਤੁਹਾਡਾ ਖਾਤਾ Cash & Carry 'ਤੇ ਹੈ — ਕੋਈ ਕ੍ਰੈਡਿਟ ਨਹੀਂ ਹੈ; ਆਰਡਰ ਤੋਂ ਪਹਿਲਾਂ ਪੈਸੇ ਜਮ੍ਹਾਂ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।",
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ ਦੀ ਸਮੀਖਿਆ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ — IndianOil ਲਿਮਿਟ ਰੋਕ ਸਕਦੀ ਹੈ; ਕਿਰਪਾ ਕਰਕੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'ਉਹ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰੋ, ਫਿਰ ਆਰਡਰ ਲਈ ਦੁਬਾਰਾ ਕਹੋ — ਇਹ ਤੁਹਾਨੂੰ ਪੜ੍ਹ ਕੇ ਸੁਣਾਇਆ ਜਾਵੇਗਾ ਅਤੇ ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ ਦਿੱਤਾ ਜਾਵੇਗਾ।',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'ਪਲਾਂਟ ਦਾ ਸਭ ਤੋਂ ਛੋਟਾ ਟੈਂਕਰ ਇਸ ਆਰਡਰ ਤੋਂ ਵੱਡਾ ਹੈ — ਕੁੱਲ {total} KL ਬਹੁਤ ਘੱਟ ਹੈ।{n2} ਅਤੇ ਦੁਬਾਰਾ ਆਰਡਰ ਕਰੋ।',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'ਸਾਡੀ ਟੀਮ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੀ ਹੈ; ਲੋੜ ਪਵੇ ਤਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਪੋਰਟਲ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ, ਪਰ ਪੋਰਟਲ ਦਾ ਜਵਾਬ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਅਸੀਂ ਪੋਰਟਲ ਦੀ ਆਰਡਰ ਸੂਚੀ ਜਾਂਚ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'Until then, please do not place the same order on the portal yourself.':
    "ਉਦੋਂ ਤੱਕ, ਕਿਰਪਾ ਕਰਕੇ ਉਹੀ ਆਰਡਰ ਆਪ ਪੋਰਟਲ 'ਤੇ ਨਾ ਦਿਓ।",
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ 30 ਮਿੰਟਾਂ ਦੇ ਅੰਦਰ ਇਹ ਪੋਰਟਲ \'ਤੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਿਆ',
  'placing orders is switched off just now': 'ਆਰਡਰ ਦੇਣਾ ਹੁਣੇ ਬੰਦ ਕੀਤਾ ਹੋਇਆ ਹੈ',
  "the portal's form did not match your order, so Submit was not pressed":
    'ਪੋਰਟਲ ਦਾ ਫ਼ਾਰਮ ਤੁਹਾਡੇ ਆਰਡਰ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ ਸੀ, ਇਸ ਲਈ Submit ਨਹੀਂ ਦਬਾਇਆ ਗਿਆ',
  'the portal does not offer that fuel for your outlet':
    'ਪੋਰਟਲ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਉਹ ਬਾਲਣ ਨਹੀਂ ਦਿੰਦਾ',
  'the portal did not accept the delivery date': 'ਪੋਰਟਲ ਨੇ ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼ ਨਹੀਂ ਮੰਨੀ',
  'the portal did not accept the quantity': 'ਪੋਰਟਲ ਨੇ ਮਾਤਰਾ ਨਹੀਂ ਮੰਨੀ',
  "the portal's order screen did not look the way it should":
    'ਪੋਰਟਲ ਦੀ ਆਰਡਰ ਸਕ੍ਰੀਨ ਉਸ ਤਰ੍ਹਾਂ ਦੀ ਨਹੀਂ ਸੀ ਜਿਵੇਂ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ',
  'the portal was too slow': 'ਪੋਰਟਲ ਬਹੁਤ ਹੌਲੀ ਸੀ',
  'the last check before pressing Submit did not allow it':
    'Submit ਦਬਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਆਖ਼ਰੀ ਜਾਂਚ ਨੇ ਇਸ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਦਿੱਤੀ',
  "IndianOil refused the pump's SDMS password": 'IndianOil ਨੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ SDMS ਪਾਸਵਰਡ ਨਹੀਂ ਮੰਨਿਆ',
  "we do not have the pump's SDMS login": 'ਸਾਡੇ ਕੋਲ ਪੈਟਰੋਲ ਪੰਪ ਦਾ SDMS ਲੌਗਇਨ ਨਹੀਂ ਹੈ',
  'fuel ordering is paused for this pump on our side':
    "ਸਾਡੇ ਵੱਲੋਂ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਬਾਲਣ ਦਾ ਆਰਡਰ ਆਰਜ਼ੀ ਤੌਰ 'ਤੇ ਰੋਕਿਆ ਹੋਇਆ ਹੈ",
  'placing orders through us is not switched on for this pump yet':
    'ਸਾਡੇ ਰਾਹੀਂ ਆਰਡਰ ਦੇਣਾ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਹਾਲੇ ਚਾਲੂ ਨਹੀਂ ਕੀਤਾ ਗਿਆ',
  'ordering through us is not set up for this pump':
    'ਸਾਡੇ ਰਾਹੀਂ ਆਰਡਰ ਦੇਣਾ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਸੈੱਟ ਨਹੀਂ ਕੀਤਾ ਗਿਆ',
  'we have paused placing orders for now': "ਅਸੀਂ ਹੁਣ ਲਈ ਆਰਡਰ ਦੇਣਾ ਆਰਜ਼ੀ ਤੌਰ 'ਤੇ ਰੋਕ ਦਿੱਤਾ ਹੈ",
  'the portal did not open in the 30 minutes after your "yes"':
    'ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ 30 ਮਿੰਟਾਂ ਵਿੱਚ ਪੋਰਟਲ ਖੁੱਲ੍ਹਿਆ ਨਹੀਂ',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ 30 ਮਿੰਟਾਂ ਵਿੱਚ ਪੋਰਟਲ ਦਾ ਕੈਪਚਾ ਪਾਸ ਨਹੀਂ ਹੋ ਸਕਿਆ',
  'the portal had this login on hold for a while':
    'ਪੋਰਟਲ ਨੇ ਇਸ ਲੌਗਇਨ ਨੂੰ ਕੁਝ ਸਮੇਂ ਲਈ ਰੋਕਿਆ ਹੋਇਆ ਸੀ',
  'someone was working on the portal with the same login':
    "ਕੋਈ ਹੋਰ ਉਸੇ ਲੌਗਇਨ ਨਾਲ ਪੋਰਟਲ 'ਤੇ ਕੰਮ ਕਰ ਰਿਹਾ ਸੀ",
  'the delivery date passed before it could be placed':
    'ਆਰਡਰ ਦਿੱਤੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'ਪੋਰਟਲ ਦੀ ਆਰਡਰ ਸੂਚੀ ਉਸ ਤਾਰੀਖ਼ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚੀ, ਇਸ ਲਈ ਦੁਬਾਰਾ ਆਰਡਰ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਰੱਦ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ',
  'after your "yes", another order of the same kind appeared on the portal':
    'ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ ਪੋਰਟਲ \'ਤੇ ਉਸੇ ਕਿਸਮ ਦਾ ਇੱਕ ਹੋਰ ਆਰਡਰ ਆ ਗਿਆ',
  'the old order was not cancelled, so the new one was not placed':
    'ਪੁਰਾਣਾ ਆਰਡਰ ਰੱਦ ਨਹੀਂ ਹੋਇਆ, ਇਸ ਲਈ ਨਵਾਂ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'ਅਸੀਂ ਪੱਕਾ ਨਹੀਂ ਕਰ ਸਕੇ ਕਿ ਪੁਰਾਣਾ ਆਰਡਰ ਰੱਦ ਹੋਇਆ ਹੈ, ਇਸ ਲਈ ਨਵਾਂ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  'you asked to stop it': 'ਤੁਸੀਂ ਇਸ ਨੂੰ ਰੋਕਣ ਲਈ ਕਿਹਾ ਸੀ',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    "ਇਹ ਬਾਲਣ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ 'ਤੇ ਕੰਟਰੈਕਟ 'ਤੇ ਹੈ; ਅਸੀਂ ਕੰਟਰੈਕਟ ਵਾਲੇ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਦਿੰਦੇ",
  'our team checked the portal: this order was not placed':
    'ਸਾਡੀ ਟੀਮ ਨੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕੀਤੀ: ਇਹ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'ਤੁਹਾਡਾ ਪਿਛਲਾ ਆਰਡਰ ਪੋਰਟਲ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ ਅਤੇ ਉਸ ਦਾ ਜਵਾਬ ਹਾਲੇ ਜਾਂਚਿਆ ਜਾ ਰਿਹਾ ਹੈ; ਤਾਂ ਜੋ ਉਹੀ ਆਰਡਰ ਦੋ ਵਾਰ ਨਾ ਲੱਗੇ, ਇਹ ਨਹੀਂ ਭੇਜਿਆ ਗਿਆ। ਸਾਡੀ ਟੀਮ ਜਾਂਚ ਕਰੇਗੀ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸੇਗੀ',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'ਨਵਾਂ ਪਾਸਵਰਡ ਚੈਟ ਵਿੱਚ SDMS ਪਾਸਵਰਡ ਵਾਲੇ ਡੱਬੇ ਵਿੱਚ ਪਾਓ ("SDMS password" ਲਿਖੋ), ਫਿਰ ਆਰਡਰ ਲਈ ਦੁਬਾਰਾ ਕਹੋ। ਇਸ ਦੌਰਾਨ ਤੁਸੀਂ ਇਹ ਆਪ ਪੋਰਟਲ \'ਤੇ ਦੇ ਸਕਦੇ ਹੋ।',
  'You can place it on the portal yourself, or tell us here.':
    "ਤੁਸੀਂ ਇਹ ਆਪ ਪੋਰਟਲ 'ਤੇ ਦੇ ਸਕਦੇ ਹੋ, ਜਾਂ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸ ਸਕਦੇ ਹੋ।",
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    "ਜੇ ਜ਼ਰੂਰੀ ਹੈ ਤਾਂ ਆਪ ਪੋਰਟਲ 'ਤੇ ਦੇ ਦਿਓ; ਨਹੀਂ ਤਾਂ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਕਹੋ।",
  'If you want one more load, ask again — the order already there will be shown first.':
    'ਜੇ ਤੁਹਾਨੂੰ ਇੱਕ ਹੋਰ ਲੋਡ ਚਾਹੀਦਾ ਹੈ ਤਾਂ ਦੁਬਾਰਾ ਕਹੋ — ਪਹਿਲਾਂ ਤੋਂ ਮੌਜੂਦ ਆਰਡਰ ਪਹਿਲਾਂ ਵਿਖਾਇਆ ਜਾਵੇਗਾ।',
  'Ask again if you still need it.': 'ਜੇ ਹਾਲੇ ਵੀ ਲੋੜ ਹੈ ਤਾਂ ਦੁਬਾਰਾ ਕਹੋ।',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ{n1}। ਕੁਝ ਵੀ ਆਰਡਰ ਨਹੀਂ ਹੋਇਆ।',
  'Already on the portal: {n1}': "ਪੋਰਟਲ 'ਤੇ ਪਹਿਲਾਂ ਹੀ ਹੈ: {n1}",
  '{No} is cancelled on the portal.': "{No} ਪੋਰਟਲ 'ਤੇ ਰੱਦ ਹੋ ਗਿਆ ਹੈ।",
  'The portal did not cancel {no}.': 'ਪੋਰਟਲ ਨੇ {no} ਰੱਦ ਨਹੀਂ ਕੀਤਾ।',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} ਲਈ ਰੱਦ ਦਾ ਬਟਨ ਦਬਾਇਆ ਗਿਆ ਸੀ, ਪਰ ਪੋਰਟਲ ਦਾ ਜਵਾਬ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਅਸੀਂ ਆਰਡਰ ਸੂਚੀ ਜਾਂਚ ਕੇ ਤੁਹਾਨੂੰ ਦੱਸਾਂਗੇ।',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} ਰੱਦ ਨਹੀਂ ਹੋਇਆ — 30 ਮਿੰਟਾਂ ਦੇ ਅੰਦਰ ਪੋਰਟਲ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਹੋ ਸਕੀ।',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} ਹੁਣ IndianOil ਦੀ ਆਰਡਰ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਰੱਦ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਬਚਿਆ। ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'ਪੋਰਟਲ ਕਿਸੇ ਨਾ ਪੂਰੇ ਹੋਏ ਆਰਡਰ ਨੂੰ ਰੱਦ ਜਾਂ ਵਾਪਸ ਲਏ ਜਾਣ ਤੋਂ ਬਾਅਦ ਸੂਚੀ ਵਿੱਚੋਂ ਹਟਾ ਦਿੰਦਾ ਹੈ — ਇਹ ਉਸ ਨੂੰ "ਰੱਦ ਕੀਤਾ ਗਿਆ" ਨਹੀਂ ਵਿਖਾਉਂਦਾ। ਜੇ ਤੁਹਾਨੂੰ ਉਸ ਦਿਨ ਲਈ ਹਾਲੇ ਵੀ ਬਾਲਣ ਚਾਹੀਦਾ ਹੈ ਤਾਂ ਨਵੇਂ ਆਰਡਰ ਲਈ ਕਹੋ।',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} ਰੱਦ ਨਹੀਂ ਹੋਇਆ — {en}। ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} ਰੱਦ ਨਹੀਂ ਹੋਇਆ — ਪੋਰਟਲ ਨੇ ਇਸ ਨੂੰ ਰੱਦ ਕਰਨ ਦੀ ਪੇਸ਼ਕਸ਼ ਨਹੀਂ ਕੀਤੀ, ਜਾਂ ਕੋਈ ਅਜਿਹਾ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ ਜੋ ਅਸੀਂ ਚੁਣ ਸਕਦੇ। ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  'If needed, you can cancel it on the portal yourself.':
    "ਲੋੜ ਪਵੇ ਤਾਂ ਤੁਸੀਂ ਇਸ ਨੂੰ ਆਪ ਪੋਰਟਲ 'ਤੇ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।",
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    "ਇਸ 'ਤੇ ਟੈਂਕਰ ਪਹਿਲਾਂ ਹੀ ਲੱਗਾ ਹੋਇਆ ਹੈ, ਅਤੇ ਪੱਕਾ ਨਹੀਂ ਕਿ ਰੱਦ ਕਰਨ ਨਾਲ ਟੈਂਕਰ ਰੁਕ ਜਾਵੇਗਾ",
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਿਪੂ ਜਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ; ਸਾਡੀ ਟੀਮ ਵੀ ਵੇਖ ਰਹੀ ਹੈ।',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'ਪੋਰਟਲ ਦੀ ਰੱਦ ਕਰਨ ਦੇ ਕਾਰਨਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਕੋਈ ਵੀ ਅਜਿਹਾ ਨਹੀਂ ਸੀ ਜੋ ਅਸੀਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਚੁਣ ਸਕਦੇ',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    "ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ। ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ ਇਸ ਨੂੰ ਆਪ ਵੀ ਪੋਰਟਲ 'ਤੇ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।",
  "this order is no longer on the portal's list — it may already be gone":
    'ਇਹ ਆਰਡਰ ਹੁਣ ਪੋਰਟਲ ਦੀ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ — ਹੋ ਸਕਦਾ ਹੈ ਇਹ ਪਹਿਲਾਂ ਹੀ ਹਟ ਗਿਆ ਹੋਵੇ',
  "We'll check the portal and tell you here.": 'ਅਸੀਂ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'ਚੈਟ ਵਿੱਚ "SDMS password" ਲਿਖੋ ਅਤੇ ਨਵਾਂ ਪਾਸਵਰਡ ਪਾਓ। ਇਸ ਦੌਰਾਨ ਤੁਸੀਂ ਇਸ ਨੂੰ ਆਪ ਪੋਰਟਲ \'ਤੇ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।',
  'This order': 'ਇਹ ਆਰਡਰ',
  ' — as checked at {seen}': ' — {seen} ਦੀ ਜਾਂਚ ਮੁਤਾਬਕ',
  '{no} was NOT placed on the portal{n2} ({what})': "{no} ਪੋਰਟਲ 'ਤੇ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ{n2} ({what})",
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} ਪੋਰਟਲ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ ਪਰ ਉਸ ਦਾ ਜਵਾਬ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ ({what}) — ਆਰਡਰ ਸੂਚੀ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ; ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਦੌਰਾਨ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਨਾ ਦਿਓ',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    "{no} ਹੁਣ ਪੋਰਟਲ 'ਤੇ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ ({what}) — ਜਵਾਬ ਕੁਝ ਮਿੰਟਾਂ ਵਿੱਚ ਇੱਥੇ ਆਵੇਗਾ",
  'shipment {ship}': 'ਸ਼ਿਪਮੈਂਟ {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} ਦਾ ਇਨਵੌਇਸ ਬਣ ਗਿਆ ਹੈ (ਇਨਵੌਇਸ {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    "{no} ਪੋਰਟਲ 'ਤੇ ਬੰਦ ਹੈ{status} — ਅਸੀਂ ਇਸ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕੀਤਾ ({what}){checked}",
  'The portal did not accept this order ({what}){n2}': 'ਪੋਰਟਲ ਨੇ ਇਹ ਆਰਡਰ ਨਹੀਂ ਮੰਨਿਆ ({what}){n2}',
  '{no} is cancelled ({what})': '{no} ਰੱਦ ਹੋ ਗਿਆ ਹੈ ({what})',
  'If needed, speak to the sales officer.': 'ਲੋੜ ਪਵੇ ਤਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ਡਿਲੀਵਰੀ ਅੱਜ ਹੈ, ਪਰ ਦੁਪਹਿਰ 3 ਵਜੇ ਦੀ ਜਾਂਚ ਤੱਕ ਕੋਈ ਟੈਂਕਰ ਨਹੀਂ ਲੱਗਾ।',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'ਲੋੜ ਪਵੇ ਤਾਂ ਡਿਪੂ ਜਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ। ਜਿਵੇਂ ਹੀ ਟੈਂਕਰ ਲੱਗੇਗਾ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸ ਦੇਵਾਂਗੇ।',
  'Status on the portal: "{status}"': 'ਪੋਰਟਲ \'ਤੇ ਸਥਿਤੀ: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'ਜੇ ਤੁਹਾਨੂੰ ਹੁਣ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ ਤਾਂ "ਰੱਦ" ਲਿਖੋ — ਇਹ ਤੁਹਾਡੇ "ਹਾਂ" ਤੋਂ ਬਾਅਦ ਹੀ ਰੱਦ ਹੁੰਦਾ ਹੈ। ਜੇ ਲੋੜ ਹੈ ਤਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    "{orderLabel} ਪੋਰਟਲ 'ਤੇ ਬੰਦ ਕੀਤਾ ਗਿਆ ਸੀ — ਅਸੀਂ ਇਸ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕੀਤਾ।",
  'The tanker told earlier will not come on this order.':
    "ਪਹਿਲਾਂ ਦੱਸਿਆ ਗਿਆ ਟੈਂਕਰ ਇਸ ਆਰਡਰ 'ਤੇ ਨਹੀਂ ਆਵੇਗਾ।",
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'ਜੇ ਤੁਹਾਨੂੰ ਹਾਲੇ ਵੀ ਬਾਲਣ ਚਾਹੀਦਾ ਹੈ ਤਾਂ ਨਵੇਂ ਆਰਡਰ ਲਈ ਕਹੋ, ਜਾਂ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'The tanker on {orderLabel} has changed.': '{orderLabel} ਦਾ ਟੈਂਕਰ ਬਦਲ ਗਿਆ ਹੈ।',
  'Tanker number now: {tt}{n2}': 'ਹੁਣ ਟੈਂਕਰ ਨੰਬਰ: {tt}{n2}',
  'Shipment: {ship}': 'ਸ਼ਿਪਮੈਂਟ: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} ਦੇ ਟੈਂਕਰ ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ ਆ ਗਈ ਹੈ।',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    "ਧਿਆਨ ਦਿਓ: ਪੋਰਟਲ 'ਤੇ ਇੱਕੋ ਦਿਨ ਅਤੇ ਇੱਕੋ ਬਾਲਣ ਲਈ ਦੋ ਖੁੱਲ੍ਹੇ ਆਰਡਰ ਹਨ — {orderLabel} ਅਤੇ ਆਰਡਰ {other}।",
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'ਜੇ ਤੁਹਾਨੂੰ ਦੋਵੇਂ ਚਾਹੀਦੇ ਹਨ ਤਾਂ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ। ਜੇ ਇੱਕ ਗ਼ਲਤੀ ਨਾਲ ਹੋਇਆ ਹੈ ਤਾਂ ਸਾਨੂੰ ਦੱਸੋ — ਅਸੀਂ ਆਪਣੇ ਆਪ ਕਦੇ ਕੁਝ ਰੱਦ ਨਹੀਂ ਕਰਦੇ।',
  "the portal's captcha is not getting through": 'ਪੋਰਟਲ ਦਾ ਕੈਪਚਾ ਪਾਸ ਨਹੀਂ ਹੋ ਰਿਹਾ',
  'the portal has put the login on hold for a while':
    'ਪੋਰਟਲ ਨੇ ਲੌਗਇਨ ਨੂੰ ਕੁਝ ਸਮੇਂ ਲਈ ਰੋਕਿਆ ਹੋਇਆ ਹੈ',
  'someone is working on the portal with the same login':
    "ਕੋਈ ਹੋਰ ਉਸੇ ਲੌਗਇਨ ਨਾਲ ਪੋਰਟਲ 'ਤੇ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ",
  'the portal is not opening just now': 'ਪੋਰਟਲ ਹੁਣੇ ਖੁੱਲ੍ਹ ਨਹੀਂ ਰਿਹਾ',
  'Your fuel order is not placed yet — {en}.': 'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਹਾਲੇ ਦਿੱਤਾ ਨਹੀਂ ਗਿਆ — {en}।',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    "ਅਸੀਂ {n1} ਤੱਕ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਰਹਾਂਗੇ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ। ਜੇ ਜ਼ਰੂਰੀ ਹੈ ਤਾਂ ਤੁਸੀਂ ਆਪ ਪੋਰਟਲ 'ਤੇ ਦੇ ਸਕਦੇ ਹੋ — ਫਿਰ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸੋ, ਤਾਂ ਜੋ ਇਹ ਦੋ ਵਾਰ ਨਾ ਲੱਗੇ।",
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    "ਪੈਟਰੋਲ ਪੰਪ ਦਾ SDMS ਪਾਸਵਰਡ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ, ਇਸ ਲਈ ਅਸੀਂ ਪੋਰਟਲ 'ਤੇ ਤੁਹਾਡੇ ਖੁੱਲ੍ਹੇ ਆਰਡਰ ਨਹੀਂ ਵੇਖ ਸਕਦੇ — ਹੁਣ ਲਈ ਤੁਹਾਨੂੰ ਟੈਂਕਰਾਂ ਬਾਰੇ ਪਤਾ ਨਹੀਂ ਲੱਗੇਗਾ।",
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    "ਸਾਡੇ ਵੱਲੋਂ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਬਾਲਣ ਦੇ ਆਰਡਰਾਂ ਦੀ ਜਾਂਚ ਆਰਜ਼ੀ ਤੌਰ 'ਤੇ ਰੋਕੀ ਹੋਈ ਹੈ, ਇਸ ਲਈ ਹੁਣ ਲਈ ਤੁਹਾਨੂੰ ਟੈਂਕਰਾਂ ਬਾਰੇ ਪਤਾ ਨਹੀਂ ਲੱਗੇਗਾ।",
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'ਚੈਟ ਵਿੱਚ "SDMS password" ਲਿਖੋ ਅਤੇ ਨਵਾਂ ਪਾਸਵਰਡ ਪਾਓ; ਜਾਂਚ ਆਪਣੇ ਆਪ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗੀ।',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ਇਸ ਦੌਰਾਨ ਤੁਸੀਂ ਆਪ ਪੋਰਟਲ ਵੇਖ ਸਕਦੇ ਹੋ, ਜਾਂ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸ ਸਕਦੇ ਹੋ।',
  'The portal did not open just now{n1}.': 'ਪੋਰਟਲ ਹੁਣੇ ਖੁੱਲ੍ਹਿਆ ਨਹੀਂ{n1}।',
  'Checked the portal just now ({istClock}):': 'ਹੁਣੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕੀਤੀ ({istClock}):',
  'There is no open order.': 'ਕੋਈ ਖੁੱਲ੍ਹਾ ਆਰਡਰ ਨਹੀਂ ਹੈ।',
  'Diesel (HSD)': 'ਡੀਜ਼ਲ (HSD)',
  'Petrol (MS)': 'ਪੈਟਰੋਲ (MS)',
  'The photo is not clear': 'ਫੋਟੋ ਸਾਫ਼ ਨਹੀਂ ਹੈ',
  'It is the wrong page': 'ਇਹ ਗ਼ਲਤ ਪੰਨਾ ਹੈ',
  "The numbers don't match": 'ਅੰਕੜੇ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ',
  'It is not updated for today': 'ਇਹ ਅੱਜ ਲਈ ਅੱਪਡੇਟ ਨਹੀਂ ਕੀਤਾ ਗਿਆ',
  'Kavach: please send again': 'Kavach: ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਭੇਜੋ',
  'Kavach: a note from MDG': 'Kavach: MDG ਵੱਲੋਂ ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਨੋਟ',
  Opening: 'ਓਪਨਿੰਗ',
  'DSR book — figures of {label}': 'DSR ਰਜਿਸਟਰ — {label} ਦੇ ਅੰਕੜੇ',
  Time: 'ਸਮਾਂ',
  'Floor clean': 'ਫ਼ਰਸ਼ ਸਾਫ਼',
  'Soap / tissue': 'ਸਾਬਣ / ਟਿਸ਼ੂ',
  'Cleaned by': 'ਸਫ਼ਾਈ ਕਰਨ ਵਾਲਾ',
  Signature: 'ਦਸਤਖ਼ਤ',
  'Toilet inspection sheet — {shortDate}': 'ਟਾਇਲਟ ਨਿਰੀਖਣ ਸ਼ੀਟ — {shortDate}',
  Cleaned: 'ਸਾਫ਼ ਕੀਤਾ',
  Sign: 'ਸਾਈਨ',
  'Bathroom cleaning sheet — display on the door': 'ਬਾਥਰੂਮ ਸਫ਼ਾਈ ਸ਼ੀਟ — ਦਰਵਾਜ਼ੇ ਉੱਤੇ ਲਗਾਓ',
  'Outlet phone': 'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਫ਼ੋਨ',
  'Waiting for the DSR of {label}.': '{label} ਦੀ DSR ਦੀ ਉਡੀਕ ਹੈ।',
  'The DSR of {label} is being made again.': '{label} ਦੀ DSR ਦੁਬਾਰਾ ਬਣਾਈ ਜਾ ਰਹੀ ਹੈ।',
  'The DSR of {label} is being checked.': '{label} ਦੀ DSR ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
  'The DSR of {label} has no figures yet.': '{label} ਦੀ DSR ਵਿੱਚ ਹਾਲੇ ਕੋਈ ਅੰਕੜਾ ਨਹੀਂ ਹੈ।',
  'Variation is outside the limit for {names} on {label}.':
    '{label} ਨੂੰ {names} ਲਈ ਵੇਰੀਏਸ਼ਨ ਹੱਦ ਤੋਂ ਬਾਹਰ ਹੈ।',
  'All products within the limit on {label}.': '{label} ਨੂੰ ਸਾਰੇ ਪ੍ਰੋਡਕਟ ਹੱਦ ਦੇ ਅੰਦਰ ਹਨ।',
  'Register page of {label} received.': '{label} ਦਾ ਰਜਿਸਟਰ ਪੰਨਾ ਮਿਲ ਗਿਆ।',
  'Waiting for the register page photo of {label}.': '{label} ਦੇ ਰਜਿਸਟਰ ਪੰਨੇ ਦੀ ਫੋਟੋ ਦੀ ਉਡੀਕ ਹੈ।',
  'Weights & measures certificate': 'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ',
  'PESO licence': 'PESO ਲਾਇਸੈਂਸ',
  'Your {en} expiry date is not filled in yet.':
    'ਤੁਹਾਡੀ {en} ਦੀ ਮਿਆਦ ਪੁੱਗਣ ਦੀ ਤਾਰੀਖ਼ ਅਜੇ ਭਰੀ ਨਹੀਂ ਗਈ।',
  'Your {en} expiry date could not be read.':
    'ਤੁਹਾਡੀ {en} ਦੀ ਮਿਆਦ ਪੁੱਗਣ ਦੀ ਤਾਰੀਖ਼ ਪੜ੍ਹੀ ਨਹੀਂ ਜਾ ਸਕੀ।',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'ਤੁਹਾਡੀ {en} ਦੀ ਮਿਆਦ {expiresOn} ਨੂੰ ਪੁੱਗ ਗਈ। ਇਸ ਨੂੰ ਨਵਾਂ ਕਰਵਾਓ।',
  'Valid till {expiresOn}.': 'ਇਸ ਦੀ ਮਿਆਦ {expiresOn} ਤੱਕ ਹੈ।',
  'No mock drill has been filed yet.': 'ਮੌਕ ਡ੍ਰਿਲ ਹਾਲੇ ਤੱਕ ਫ਼ਾਈਲ ਨਹੀਂ ਕੀਤੀ ਗਈ।',
  'The last mock drill is too old. A new one is due.':
    'ਪਿਛਲੀ ਮੌਕ ਡ੍ਰਿਲ ਬਹੁਤ ਪੁਰਾਣੀ ਹੋ ਗਈ ਹੈ। ਨਵੀਂ ਕਰਨੀ ਬਣਦੀ ਹੈ।',
  'Mock drill filed on {istDateKey}.': 'ਮੌਕ ਡ੍ਰਿਲ {istDateKey} ਨੂੰ ਫ਼ਾਈਲ ਕੀਤੀ ਗਈ।',
  'The safety declaration of {label} is not filed yet.':
    '{label} ਦੀ ਸੇਫ਼ਟੀ ਡਿਕਲੇਰੇਸ਼ਨ ਹਾਲੇ ਫ਼ਾਈਲ ਨਹੀਂ ਕੀਤੀ ਗਈ।',
  'Safety declaration of {label} filed.': '{label} ਦੀ ਸੇਫ਼ਟੀ ਡਿਕਲੇਰੇਸ਼ਨ ਫ਼ਾਈਲ ਹੋ ਗਈ।',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} ਦੀ ਸੇਫ਼ਟੀ ਡਿਕਲੇਰੇਸ਼ਨ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ। MDG ਇਸ ਨੂੰ ਵੇਖ ਰਹੀ ਹੈ।',
  'MDG is checking this.': 'MDG ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਰਹੀ ਹੈ।',
  'Entries other than fuel and payments': 'ਬਾਲਣ ਅਤੇ ਭੁਗਤਾਨਾਂ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਐਂਟਰੀਆਂ',
  'Nothing unusual': 'ਕੁਝ ਵੀ ਅਸਧਾਰਨ ਨਹੀਂ',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ਬਾਲਣ, ਤੁਹਾਡੀਆਂ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਅਤੇ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ ਤੋਂ ਬਾਹਰ ਕੁਝ ਨਹੀਂ ਆਇਆ {p}।',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'ਆਮ ਤੋਂ ਬਾਹਰ ਕੁਝ ਨਹੀਂ — ਸਿਰਫ਼ ਬਾਲਣ, ਤੁਹਾਡੀਆਂ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਅਤੇ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ।',
  'Entries other than fuel and your deposits':
    'ਬਾਲਣ ਅਤੇ ਤੁਹਾਡੀਆਂ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਐਂਟਰੀਆਂ',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਦੀਆਂ ਆਖ਼ਰੀ {n} {n2} ਜੋ ਨਾ ਬਾਲਣ ਸਨ, ਨਾ ਤੁਹਾਡੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ।',
  '{n} of {m} · full list in the app': '{m} ਵਿੱਚੋਂ {n} · ਪੂਰੀ ਸੂਚੀ ਐਪ ਵਿੱਚ',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਦੀਆਂ ਐਂਟਰੀਆਂ {p} ਜੋ ਨਾ ਬਾਲਣ ਸਨ, ਨਾ ਤੁਹਾਡੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ — ਕੁੱਲ {all}।',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    'ਕੁੱਲ {all} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਤਾਜ਼ਾ {shown} ਵਿਖਾਈਆਂ ਗਈਆਂ ਹਨ — ਹੇਠਾਂ ਦੇ ਕੁੱਲ ਸਾਰੀਆਂ {all2} ਨੂੰ ਗਿਣਦੇ ਹਨ',
  charged: 'ਚਾਰਜ ਕੀਤੇ ਗਏ',
  'paid to you': 'ਤੁਹਾਨੂੰ ਦਿੱਤੇ ਗਏ',
  'Charged, of these {n}': 'ਚਾਰਜ ਕੀਤੇ, ਇਹਨਾਂ {n} ਵਿੱਚੋਂ',
  'Paid to you, of these {n}': 'ਤੁਹਾਨੂੰ ਦਿੱਤੇ, ਇਹਨਾਂ {n} ਵਿੱਚੋਂ',
  'This is not your DOD deposit amount': 'ਇਹ ਤੁਹਾਡੀ DOD ਜਮ੍ਹਾਂ ਰਕਮ ਨਹੀਂ ਹੈ',
  'on {from}': '{from} ਵਾਲੇ ਦਿਨ',
  'between {from} and {to}': '{from} ਅਤੇ {to} ਦੇ ਵਿਚਕਾਰ',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ {n2}ਬਾਲਣ, ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਅਤੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ ਤੋਂ ਇਲਾਵਾ {n1}। ਕਿਰਪਾ ਕਰਕੇ ਰਿਪੋਰਟ ਵੇਖੋ।',
  'Next tanker': 'ਅਗਲਾ ਟੈਂਕਰ',
  'Stock at 6 AM, {d}': '{d} ਨੂੰ ਸਵੇਰੇ 6 ਵਜੇ ਦਾ ਸਟਾਕ',
  'Tanker {n}': 'ਟੈਂਕਰ {n}',
  'At the low-stock line': "ਘੱਟ-ਸਟਾਕ ਦੀ ਲਕੀਰ 'ਤੇ",
  'Runs out': 'ਖ਼ਤਮ ਹੋ ਜਾਵੇਗਾ',
  days: 'ਦਿਨ',
  'Loads at depot': "ਡਿਪੂ 'ਤੇ ਲੋਡ ਹੁੰਦਾ ਹੈ",
  Unloads: 'ਅਨਲੋਡ ਹੁੰਦਾ ਹੈ',
  about: 'ਲਗਭਗ',
  'Order on {d}': '{d} ਨੂੰ ਆਰਡਰ ਕਰੋ',
  'Unload on {d}': '{d} ਨੂੰ ਅਨਲੋਡ',
  'Orders for the next {n} days': 'ਅਗਲੇ {n} ਦਿਨਾਂ ਲਈ ਆਰਡਰ',
  '{n} tanker{n2}': '{n} ਟੈਂਕਰ{n2}',
  'On the way: about {l} {n2}, billed {d}': 'ਰਾਹ ਵਿੱਚ: ਲਗਭਗ {l} {n2}, {d} ਨੂੰ ਬਿੱਲ ਕੀਤਾ ਗਿਆ',
  'On the way: {l} {n2}, invoiced {d}': 'ਰਾਹ ਵਿੱਚ: {l} {n2}, {d} ਨੂੰ ਇਨਵੌਇਸ ਹੋਇਆ',
  'Deposit {r} before ordering': 'ਆਰਡਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ {r} ਜਮ੍ਹਾਂ ਕਰੋ',
  'Credit covers this tanker ({r} available)': 'ਇਸ ਟੈਂਕਰ ਲਈ ਕ੍ਰੈਡਿਟ ਕਾਫ਼ੀ ਹੈ ({r} ਉਪਲਬਧ)',
  'Daily sale = average of recent normal days.': 'ਰੋਜ਼ ਦੀ ਵਿਕਰੀ = ਹਾਲੀਆ ਆਮ ਦਿਨਾਂ ਦੀ ਔਸਤ।',
  'No order needed today — next order on {shortDate}':
    'ਅੱਜ ਆਰਡਰ ਦੀ ਲੋੜ ਨਹੀਂ — ਅਗਲਾ ਆਰਡਰ {shortDate} ਨੂੰ',
  'No order needed in the next {horizonDays} days':
    'ਅਗਲੇ {horizonDays} ਦਿਨਾਂ ਵਿੱਚ ਆਰਡਰ ਦੀ ਲੋੜ ਨਹੀਂ',
  'Your tanker plan is ready. {headlineSentences}':
    'ਤੁਹਾਡੇ ਟੈਂਕਰ ਦਾ ਪਲਾਨ ਬਣ ਕੇ ਤਿਆਰ ਹੋ ਗਿਆ ਹੈ। {headlineSentences}',
  'This code works for {MINUTES} minutes.': 'ਇਹ ਕੋਡ {MINUTES} ਮਿੰਟ ਲਈ ਚੱਲੇਗਾ।',
  'Do not share this code with anyone.': 'ਇਹ ਕੋਡ ਕਿਸੇ ਨਾਲ ਸਾਂਝਾ ਨਾ ਕਰੋ।',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'ਜੇ ਤੁਸੀਂ ਕੋਡ ਨਹੀਂ ਮੰਗਿਆ ਸੀ, ਤਾਂ ਇਸ ਈ-ਮੇਲ ਵੱਲ ਧਿਆਨ ਨਾ ਦਿਓ। ਤੁਹਾਡਾ ਪਾਸਵਰਡ ਜਿਉਂ ਦਾ ਤਿਉਂ ਰਹੇਗਾ।',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ਠੀਕ ਹੈ, ਮੈਂ ਨਵੀਂ ਦਰਜ ਨਹੀਂ ਕੀਤੀ। ਹੁਣ {n1}: {en}।',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ਉਹ ਸ਼ਿਕਾਇਤ ਪਹਿਲਾਂ ਹੀ ਦੁਬਾਰਾ ਦਰਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ। ਉੱਪਰ ਦਾ ਸਾਰ ਵੇਖੋ ਅਤੇ ਉੱਥੇ ਹੀ ਹਾਂ ਕਹੋ।',
  'That question is closed now. Please look at the box above.':
    'ਉਹ ਸਵਾਲ ਹੁਣ ਬੰਦ ਹੋ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਦਾ ਬਾਕਸ ਵੇਖੋ।',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'ਤੁਹਾਡੀ ਹਾਂ ਬਹੁਤ ਦੇਰ ਨਾਲ ਆਈ, ਇਸ ਲਈ ਕੁਝ ਵੀ ਦਰਜ ਨਹੀਂ ਕੀਤਾ ਗਿਆ। ਜੇ ਤੁਸੀਂ ਹਾਲੇ ਵੀ ਚਾਹੁੰਦੇ ਹੋ ਤਾਂ ਮੈਨੂੰ ਦੁਬਾਰਾ ਦੱਸੋ।',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 ਮਿੰਟਾਂ ਵਿੱਚ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਆਇਆ, ਇਸ ਲਈ ਕੁਝ ਵੀ ਦਰਜ ਨਹੀਂ ਕੀਤਾ ਗਿਆ। ਜੇ ਤੁਸੀਂ ਹਾਲੇ ਵੀ ਚਾਹੁੰਦੇ ਹੋ ਤਾਂ ਮੈਨੂੰ ਦੁਬਾਰਾ ਦੱਸੋ।',
  'XP petrol': 'XP ਪੈਟਰੋਲ',
  'Dispenser {label}': 'ਡਿਸਪੈਂਸਰ {label}',
  'Tank {no}': 'ਟੈਂਕ {no}',
  'Card machine {s}': 'ਕਾਰਡ ਮਸ਼ੀਨ {s}',
  'Dispenser {en}': 'ਡਿਸਪੈਂਸਰ {en}',
  Dispenser: 'ਡਿਸਪੈਂਸਰ',
  Complaint: 'ਸ਼ਿਕਾਇਤ',
  'Goes to': 'ਇਸ ਨੂੰ ਭੇਜੀ ਜਾਂਦੀ ਹੈ',
  'Which machine': 'ਕਿਹੜੀ ਮਸ਼ੀਨ',
  'E-mail to the card machine company': 'ਕਾਰਡ ਮਸ਼ੀਨ ਕੰਪਨੀ ਨੂੰ ਈ-ਮੇਲ',
  'We sent it on {en}': 'ਅਸੀਂ ਇਹ {en} ਦੇ ਦਿਨ ਭੇਜਿਆ',
  'Sent by you on {en}': 'ਤੁਹਾਡੇ ਵੱਲੋਂ {en} ਦੇ ਦਿਨ ਭੇਜਿਆ ਗਿਆ',
  'Nozzles not working': 'ਨੋਜ਼ਲ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੇ',
  'Product dip': 'ਪ੍ਰੋਡਕਟ ਡਿੱਪ',
  'Sales stopped': 'ਵਿਕਰੀ ਬੰਦ',
  Fuels: 'ਬਾਲਣ',
  'Dispensers closed': 'ਡਿਸਪੈਂਸਰ ਬੰਦ',
  'Nozzles closed': 'ਨੋਜ਼ਲ ਬੰਦ',
  'You said': 'ਤੁਸੀਂ ਕਿਹਾ',
  'If there is a leak or fire risk right now, stop sales first.':
    'ਜੇ ਹੁਣੇ ਲੀਕ ਜਾਂ ਅੱਗ ਦਾ ਖ਼ਤਰਾ ਹੈ ਤਾਂ ਪਹਿਲਾਂ ਵਿਕਰੀ ਬੰਦ ਕਰੋ।',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'ਕੀ ਇਹ ਠੀਕ ਹੈ? ਕੀ ਮੈਂ ਇਸ ਨੂੰ ਦਰਜ ਕਰਾਂ? "ਹਾਂ" ਲਿਖੋ ਜਾਂ ਬਟਨ ਦਬਾਓ।',
  'Complaint ready: {en}': 'ਸ਼ਿਕਾਇਤ ਤਿਆਰ ਹੈ: {en}',
  'Complaint filed again{n1}.': 'ਸ਼ਿਕਾਇਤ ਦੁਬਾਰਾ ਦਰਜ ਕੀਤੀ ਗਈ{n1}।',
  'Complaint filed{n1}.': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਗਈ{n1}।',
  'I will tell you as soon as an engineer is on it.':
    "ਇੰਜੀਨੀਅਰ ਦੇ ਇਸ 'ਤੇ ਲੱਗਦੇ ਹੀ ਤੁਹਾਨੂੰ ਦੱਸ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
  'Complaint filed{n1}': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਗਈ{n1}',
  'This complaint is already filed{n1}{n2}.': 'ਇਹ ਸ਼ਿਕਾਇਤ ਪਹਿਲਾਂ ਹੀ ਦਰਜ ਹੈ{n1}{n2}।',
  'Now: {en}. I am following that one.': "ਹੁਣ: {en}। ਉਸ ਸ਼ਿਕਾਇਤ 'ਤੇ ਨਜ਼ਰ ਰੱਖੀ ਜਾ ਰਹੀ ਹੈ।",
  'This complaint is already filed': 'ਇਹ ਸ਼ਿਕਾਇਤ ਪਹਿਲਾਂ ਹੀ ਦਰਜ ਹੈ',
  'The complaint could not be filed{n1}': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਨਹੀਂ ਹੋ ਸਕੀ{n1}',
  'The complaint could not be filed': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਨਹੀਂ ਹੋ ਸਕੀ',
  'Engineer {name}{n2} is on it.': "ਇੰਜੀਨੀਅਰ {name}{n2} ਇਸ 'ਤੇ ਲੱਗਾ ਹੋਇਆ ਹੈ।",
  'An engineer is on it.': "ਇੱਕ ਇੰਜੀਨੀਅਰ ਇਸ 'ਤੇ ਲੱਗਾ ਹੋਇਆ ਹੈ।",
  'He is expected within {etaHours} hours.': 'ਉਸ ਦੇ {etaHours} ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ ਪਹੁੰਚਣ ਦੀ ਉਮੀਦ ਹੈ।',
  'An engineer is on it': "ਇੱਕ ਇੰਜੀਨੀਅਰ ਇਸ 'ਤੇ ਲੱਗਾ ਹੋਇਆ ਹੈ",
  'The engineer says "{en}" is fixed.': 'ਇੰਜੀਨੀਅਰ ਦਾ ਕਹਿਣਾ ਹੈ ਕਿ "{en}" ਠੀਕ ਹੋ ਗਿਆ ਹੈ।',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'ਕੀ ਇਹ ਹੁਣ ਚੱਲ ਰਿਹਾ ਹੈ? ਜੇ ਇਹ ਹਾਲੇ ਵੀ ਨਹੀਂ ਚੱਲ ਰਿਹਾ ਤਾਂ "ਨਹੀਂ, ਹਾਲੇ ਵੀ ਨਹੀਂ ਚੱਲ ਰਿਹਾ" ਦਬਾਓ, ਅਸੀਂ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਖੋਲ੍ਹ ਦੇਵਾਂਗੇ।',
  'Is it working now?': 'ਕੀ ਇਹ ਹੁਣ ਚੱਲ ਰਿਹਾ ਹੈ?',
  'A reminder: is "{en}" working now?': 'ਯਾਦ ਦਿਵਾਉਣ ਲਈ: ਕੀ "{en}" ਹੁਣ ਚੱਲ ਰਿਹਾ ਹੈ?',
  'If there is no answer IndianOil may close it by itself.':
    'ਜੇ ਕੋਈ ਜਵਾਬ ਨਾ ਆਇਆ ਤਾਂ IndianOil ਇਸ ਨੂੰ ਆਪਣੇ ਆਪ ਬੰਦ ਕਰ ਸਕਦੀ ਹੈ।',
  'Complaint{n1} has not moved': 'ਸ਼ਿਕਾਇਤ{n1} ਅੱਗੇ ਨਹੀਂ ਵਧੀ',
  'Complaint closed ({en})': 'ਸ਼ਿਕਾਇਤ ਬੰਦ ਹੋ ਗਈ ({en})',
  'Complaint closed': 'ਸ਼ਿਕਾਇਤ ਬੰਦ ਹੋ ਗਈ',
  'The complaint has been re-opened.': 'ਸ਼ਿਕਾਇਤ ਦੁਬਾਰਾ ਖੋਲ੍ਹ ਦਿੱਤੀ ਗਈ ਹੈ।',
  'The engineer will come again.': 'ਇੰਜੀਨੀਅਰ ਦੁਬਾਰਾ ਆਵੇਗਾ।',
  'Complaint re-opened': 'ਸ਼ਿਕਾਇਤ ਦੁਬਾਰਾ ਖੋਲ੍ਹੀ ਗਈ',
  'The vendor sent the complaint back{n1}': 'ਵੈਂਡਰ ਨੇ ਸ਼ਿਕਾਇਤ ਵਾਪਸ ਭੇਜ ਦਿੱਤੀ{n1}',
  'Complaint sent back': 'ਸ਼ਿਕਾਇਤ ਵਾਪਸ ਭੇਜੀ ਗਈ',
  'IndianOil will do this work itself.': 'IndianOil ਇਹ ਕੰਮ ਆਪ ਕਰੇਗੀ।',
  'I will keep you posted.': 'ਅਸੀਂ ਤੁਹਾਨੂੰ ਜਾਣਕਾਰੀ ਦਿੰਦੇ ਰਹਾਂਗੇ।',
  "IndianOil's system closed this complaint.": 'IndianOil ਦੇ ਸਿਸਟਮ ਨੇ ਇਹ ਸ਼ਿਕਾਇਤ ਬੰਦ ਕਰ ਦਿੱਤੀ।',
  'Tell me if the problem is still there.': 'ਜੇ ਸਮੱਸਿਆ ਹਾਲੇ ਵੀ ਹੈ ਤਾਂ ਸਾਨੂੰ ਦੱਸੋ।',
  'Complaint closed by the system': 'ਸ਼ਿਕਾਇਤ ਸਿਸਟਮ ਵੱਲੋਂ ਬੰਦ ਕੀਤੀ ਗਈ',
  'Done, we are taking it up now.': 'ਹੋ ਗਿਆ, ਅਸੀਂ ਹੁਣ ਇਸ ਨੂੰ ਹੱਥ ਵਿੱਚ ਲੈ ਰਹੇ ਹਾਂ।',
  'We already know about this one.': 'ਸਾਨੂੰ ਇਸ ਬਾਰੇ ਪਹਿਲਾਂ ਹੀ ਪਤਾ ਹੈ।',
  'That did not go through just now. Please try again in a little while.':
    'ਉਹ ਹੁਣੇ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'ਮੈਂ ਕਾਰਡ ਮਸ਼ੀਨ ਕੰਪਨੀ ਨੂੰ ਯਾਦ-ਦਹਾਨੀ ਦੀ ਈ-ਮੇਲ ਭੇਜ ਦਿੱਤੀ ਹੈ। ਤੁਸੀਂ ਕਾਪੀ ਵਿੱਚ ਹੋ।',
  "I do not have the card machine company's address right now.":
    'ਇਸ ਵੇਲੇ ਮੇਰੇ ਕੋਲ ਕਾਰਡ ਮਸ਼ੀਨ ਕੰਪਨੀ ਦਾ ਪਤਾ ਨਹੀਂ ਹੈ।',
  'I cannot send this e-mail right now. You can send it yourself.':
    'ਮੈਂ ਇਹ ਈ-ਮੇਲ ਹੁਣ ਨਹੀਂ ਭੇਜ ਸਕਦਾ। ਤੁਸੀਂ ਇਹ ਆਪ ਭੇਜ ਸਕਦੇ ਹੋ।',
  'Noted that you reminded the card machine company. I will keep following it.':
    'ਨੋਟ ਕਰ ਲਿਆ ਕਿ ਤੁਸੀਂ ਕਾਰਡ ਮਸ਼ੀਨ ਕੰਪਨੀ ਨੂੰ ਯਾਦ ਕਰਵਾਇਆ ਹੈ। ਮੈਂ ਇਸ ਦੇ ਪਿੱਛੇ ਲੱਗਿਆ ਰਹਾਂਗਾ।',
  'Card machine': 'ਕਾਰਡ ਮਸ਼ੀਨ',
  Automation: 'ਆਟੋਮੇਸ਼ਨ',
  'Other facility': 'ਹੋਰ ਸਹੂਲਤ',
  'Card (swipe) machine, paper roll, card money': 'ਕਾਰਡ (ਸਵਾਈਪ) ਮਸ਼ੀਨ, ਪੇਪਰ ਰੋਲ, ਕਾਰਡ ਦੀ ਰਕਮ',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ਆਟੋਮੇਸ਼ਨ, BOS ਕੰਪਿਊਟਰ, ਟੈਂਕ ਪ੍ਰੋਬ (ATG), UPS, ਰਾਊਟਰ',
  'Dispenser meter, nozzle, motor, display, hose': 'ਡਿਸਪੈਂਸਰ ਮੀਟਰ, ਨੋਜ਼ਲ, ਮੋਟਰ, ਡਿਸਪਲੇ, ਹੋਜ਼',
  'Tank, pipeline, high mast, hoarding, lights': 'ਟੈਂਕ, ਪਾਈਪਲਾਈਨ, ਹਾਈ ਮਾਸਟ, ਹੋਰਡਿੰਗ, ਲਾਈਟਾਂ',
  'Card machine vendor': 'ਕਾਰਡ ਮਸ਼ੀਨ ਵੈਂਡਰ',
  'Automation vendor': 'ਆਟੋਮੇਸ਼ਨ ਵੈਂਡਰ',
  'Dispenser company engineer': 'ਡਿਸਪੈਂਸਰ ਕੰਪਨੀ ਦਾ ਇੰਜੀਨੀਅਰ',
  'Card machine fault': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੀ ਖ਼ਰਾਬੀ',
  'Paper roll': 'ਪੇਪਰ ਰੋਲ',
  'Money, changes or help': 'ਰਕਮ, ਬਦਲਾਅ ਜਾਂ ਮਦਦ',
  'Fleet card (XTRAPOWER)': 'ਫਲੀਟ ਕਾਰਡ (XTRAPOWER)',
  'Card machine not working': 'ਕਾਰਡ ਮਸ਼ੀਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ',
  'Card machine charger problem': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੇ ਚਾਰਜਰ ਦੀ ਸਮੱਸਿਆ',
  'Card machine screen problem': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੀ ਸਕਰੀਨ ਦੀ ਸਮੱਸਿਆ',
  'Card machine buttons not working': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੇ ਬਟਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੇ',
  'Card machine broken': 'ਕਾਰਡ ਮਸ਼ੀਨ ਟੁੱਟ ਗਈ ਹੈ',
  'Card machine not getting network': 'ਕਾਰਡ ਮਸ਼ੀਨ ਨੂੰ ਨੈੱਟਵਰਕ ਨਹੀਂ ਮਿਲ ਰਿਹਾ',
  'Cards not being accepted': 'ਕਾਰਡ ਸਵੀਕਾਰ ਨਹੀਂ ਹੋ ਰਹੇ',
  'Card machine slip not printing': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੀ ਪਰਚੀ ਨਹੀਂ ਛਪ ਰਹੀ',
  'Card machine software problem': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੇ ਸਾਫ਼ਟਵੇਅਰ ਦੀ ਸਮੱਸਿਆ',
  'Card machine locked': 'ਕਾਰਡ ਮਸ਼ੀਨ ਲੌਕ ਹੋ ਗਈ ਹੈ',
  'Paper roll stuck or print faint': 'ਪੇਪਰ ਰੋਲ ਫਸ ਗਿਆ ਹੈ ਜਾਂ ਛਪਾਈ ਧੁੰਦਲੀ ਹੈ',
  'Card machine charger or accessories lost': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦਾ ਚਾਰਜਰ ਜਾਂ ਹੋਰ ਸਮਾਨ ਗੁਆਚ ਗਿਆ ਹੈ',
  'Card machine broken or stolen': 'ਕਾਰਡ ਮਸ਼ੀਨ ਟੁੱਟ ਗਈ ਹੈ ਜਾਂ ਚੋਰੀ ਹੋ ਗਈ ਹੈ',
  'Paper rolls needed': 'ਪੇਪਰ ਰੋਲ ਚਾਹੀਦੇ ਹਨ',
  'Card settlement problem': 'ਕਾਰਡ ਸੈਟਲਮੈਂਟ ਦੀ ਸਮੱਸਿਆ',
  'Card money received does not match': 'ਕਾਰਡ ਰਾਹੀਂ ਮਿਲੀ ਰਕਮ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ',
  'A card sale is missing from the settlement': 'ਸੈਟਲਮੈਂਟ ਵਿੱਚ ਇੱਕ ਕਾਰਡ ਦੀ ਵਿਕਰੀ ਘੱਟ ਹੈ',
  'Card money not received by the next day': 'ਕਾਰਡ ਦੀ ਰਕਮ ਅਗਲੇ ਦਿਨ ਤੱਕ ਨਹੀਂ ਮਿਲੀ',
  'Change the bank account for card settlement': 'ਕਾਰਡ ਸੈਟਲਮੈਂਟ ਲਈ ਬੈਂਕ ਖਾਤਾ ਬਦਲੋ',
  'Change the registered mobile number': 'ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਨੰਬਰ ਬਦਲੋ',
  'Change the registered email': 'ਰਜਿਸਟਰਡ ਈ-ਮੇਲ ਬਦਲੋ',
  'Change of ownership': 'ਮਾਲਕੀ ਦੀ ਤਬਦੀਲੀ',
  'Training on the card machine': 'ਕਾਰਡ ਮਸ਼ੀਨ ਦੀ ਸਿਖਲਾਈ',
  'Help with the card machine': 'ਕਾਰਡ ਮਸ਼ੀਨ ਬਾਰੇ ਮਦਦ',
  'XTRAPOWER card activation problem': 'XTRAPOWER ਕਾਰਡ ਐਕਟੀਵੇਸ਼ਨ ਦੀ ਸਮੱਸਿਆ',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER ਬੈਚ ਸੈਟਲਮੈਂਟ ਦੀ ਸਮੱਸਿਆ',
  'XTRAPOWER transaction problem': 'XTRAPOWER ਲੈਣ-ਦੇਣ ਦੀ ਸਮੱਸਿਆ',
  'Other XTRAPOWER problem': 'XTRAPOWER ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Dispenser stuck in auto mode': 'ਡਿਸਪੈਂਸਰ ਆਟੋ ਮੋਡ ਵਿੱਚ ਅਟਕਿਆ ਹੋਇਆ ਹੈ',
  'FCC (automation main unit) not working': 'FCC (ਆਟੋਮੇਸ਼ਨ ਦੀ ਮੁੱਖ ਯੂਨਿਟ) ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ',
  'UPS battery backup problem': 'UPS ਬੈਟਰੀ ਬੈਕਅੱਪ ਦੀ ਸਮੱਸਿਆ',
  'Both UPS down': 'ਦੋਵੇਂ UPS ਬੰਦ ਹਨ',
  'UPS keeps restarting': 'UPS ਵਾਰ-ਵਾਰ ਰੀਸਟਾਰਟ ਹੋ ਰਿਹਾ ਹੈ',
  'Price not updating on any dispenser': 'ਕਿਸੇ ਵੀ ਡਿਸਪੈਂਸਰ ਉੱਤੇ ਕੀਮਤ ਅੱਪਡੇਟ ਨਹੀਂ ਹੋ ਰਹੀ',
  'Price on all dispensers differs from automation':
    'ਸਾਰੇ ਡਿਸਪੈਂਸਰਾਂ ਉੱਤੇ ਕੀਮਤ ਆਟੋਮੇਸ਼ਨ ਨਾਲੋਂ ਵੱਖਰੀ ਹੈ',
  'Dispenser not giving fuel in auto mode': 'ਆਟੋ ਮੋਡ ਵਿੱਚ ਡਿਸਪੈਂਸਰ ਬਾਲਣ ਨਹੀਂ ਦੇ ਰਿਹਾ',
  'Totaliser reading differs from automation': 'ਟੋਟਲਾਈਜ਼ਰ ਰੀਡਿੰਗ ਆਟੋਮੇਸ਼ਨ ਨਾਲੋਂ ਵੱਖਰੀ ਹੈ',
  'Price not updating on a dispenser': 'ਇੱਕ ਡਿਸਪੈਂਸਰ ਉੱਤੇ ਕੀਮਤ ਅੱਪਡੇਟ ਨਹੀਂ ਹੋ ਰਹੀ',
  'Dispenser price differs from automation': 'ਡਿਸਪੈਂਸਰ ਦੀ ਕੀਮਤ ਆਟੋਮੇਸ਼ਨ ਨਾਲੋਂ ਵੱਖਰੀ ਹੈ',
  'Probe not working on any tank': 'ਕਿਸੇ ਵੀ ਟੈਂਕ ਵਿੱਚ ਪ੍ਰੋਬ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Wrong readings on all tanks': 'ਸਾਰੇ ਟੈਂਕਾਂ ਦੀਆਂ ਰੀਡਿੰਗਾਂ ਗ਼ਲਤ ਹਨ',
  'Wrong tank reading': 'ਟੈਂਕ ਦੀ ਰੀਡਿੰਗ ਗ਼ਲਤ ਹੈ',
  'Tank probe not working': 'ਟੈਂਕ ਪ੍ਰੋਬ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'ATG works but readings do not reach the BOS computer':
    'ATG ਚੱਲ ਰਿਹਾ ਹੈ ਪਰ ਰੀਡਿੰਗਾਂ BOS ਕੰਪਿਊਟਰ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਰਹੀਆਂ',
  'ATG console screen is blank': 'ATG ਕੰਸੋਲ ਦੀ ਸਕਰੀਨ ਖ਼ਾਲੀ ਹੈ',
  'ATG console not working': 'ATG ਕੰਸੋਲ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Automation software not opening': 'ਆਟੋਮੇਸ਼ਨ ਸਾਫ਼ਟਵੇਅਰ ਨਹੀਂ ਖੁੱਲ੍ਹ ਰਿਹਾ',
  'BOS computer not working': 'BOS ਕੰਪਿਊਟਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'FCC communication failure alarm in BOS': 'BOS ਵਿੱਚ FCC ਸੰਪਰਕ ਫੇਲ੍ਹ ਹੋਣ ਦਾ ਅਲਾਰਮ',
  'FCC keeps rebooting': 'FCC ਵਾਰ-ਵਾਰ ਰੀਬੂਟ ਹੋ ਰਿਹਾ ਹੈ',
  'Monitor not working': 'ਮਾਨੀਟਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Cannot mark testing in automation': 'ਆਟੋਮੇਸ਼ਨ ਵਿੱਚ ਟੈਸਟਿੰਗ ਦਾ ਨਿਸ਼ਾਨ ਨਹੀਂ ਲੱਗ ਰਿਹਾ',
  'Internet dongle not working': 'ਇੰਟਰਨੈੱਟ ਡੌਂਗਲ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Router not working': 'ਰਾਊਟਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Totaliser readings on all dispensers differ from automation':
    'ਸਾਰੇ ਡਿਸਪੈਂਸਰਾਂ ਦੀਆਂ ਟੋਟਲਾਈਜ਼ਰ ਰੀਡਿੰਗਾਂ ਆਟੋਮੇਸ਼ਨ ਨਾਲੋਂ ਵੱਖਰੀਆਂ ਹਨ',
  'Dispenser RFID tag reader with display not connecting':
    'ਡਿਸਪਲੇ ਵਾਲਾ ਡਿਸਪੈਂਸਰ RFID ਟੈਗ ਰੀਡਰ ਜੁੜ ਨਹੀਂ ਰਿਹਾ',
  'Tanker delivery recorded wrongly': 'ਟੈਂਕਰ ਡਿਲੀਵਰੀ ਗ਼ਲਤ ਦਰਜ ਹੋਈ ਹੈ',
  'Invoice not available for the TT receipt entry': 'TT ਰਸੀਦ ਦੀ ਐਂਟਰੀ ਲਈ ਇਨਵੌਇਸ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
  'Hand-held tag reader not working': 'ਹੱਥ ਵਾਲਾ ਟੈਗ ਰੀਡਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Nozzle tag reader not working': 'ਨੋਜ਼ਲ ਟੈਗ ਰੀਡਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Wrong date or time in BOS/FCC': 'BOS/FCC ਵਿੱਚ ਤਾਰੀਖ਼ ਜਾਂ ਸਮਾਂ ਗ਼ਲਤ ਹੈ',
  'Wrong master data in automation': 'ਆਟੋਮੇਸ਼ਨ ਵਿੱਚ ਮਾਸਟਰ ਡੇਟਾ ਗ਼ਲਤ ਹੈ',
  'Dispenser totaliser mismatch': 'ਡਿਸਪੈਂਸਰ ਟੋਟਲਾਈਜ਼ਰ ਦਾ ਮੇਲ ਨਹੀਂ ਖਾ ਰਿਹਾ',
  'New tank not connected to automation': 'ਨਵਾਂ ਟੈਂਕ ਆਟੋਮੇਸ਼ਨ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੈ',
  'Payment or loyalty not working from automation data':
    'ਆਟੋਮੇਸ਼ਨ ਦੇ ਡੇਟਾ ਤੋਂ ਭੁਗਤਾਨ ਜਾਂ ਲੌਇਲਟੀ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ',
  'Keyboard not working': 'ਕੀਬੋਰਡ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Mouse not working': 'ਮਾਊਸ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  "Data not reaching IndianOil's server": 'ਡੇਟਾ IndianOil ਦੇ ਸਰਵਰ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਰਿਹਾ',
  'Thermal printer print not visible': 'ਥਰਮਲ ਪ੍ਰਿੰਟਰ ਦੀ ਛਪਾਈ ਦਿਖਾਈ ਨਹੀਂ ਦਿੰਦੀ',
  'Printer display not working': 'ਪ੍ਰਿੰਟਰ ਦੀ ਡਿਸਪਲੇ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ',
  'Printer keypad not working': 'ਪ੍ਰਿੰਟਰ ਦਾ ਕੀਪੈਡ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Printer paper jammed': 'ਪ੍ਰਿੰਟਰ ਵਿੱਚ ਕਾਗਜ਼ ਫਸ ਗਿਆ ਹੈ',
  'Printer keeps restarting': 'ਪ੍ਰਿੰਟਰ ਵਾਰ-ਵਾਰ ਰੀਸਟਾਰਟ ਹੋ ਰਿਹਾ ਹੈ',
  'Thermal printer not working': 'ਥਰਮਲ ਪ੍ਰਿੰਟਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'One UPS down': 'ਇੱਕ UPS ਬੰਦ ਹੈ',
  'All dispensers stuck in auto mode': 'ਸਾਰੇ ਡਿਸਪੈਂਸਰ ਆਟੋ ਮੋਡ ਵਿੱਚ ਅਟਕੇ ਹੋਏ ਹਨ',
  Meter: 'ਮੀਟਰ',
  'Pump and motor': 'ਪੰਪ ਅਤੇ ਮੋਟਰ',
  'Reading and display': 'ਰੀਡਿੰਗ ਅਤੇ ਡਿਸਪਲੇ',
  'Nozzle, hose, printer': 'ਨੋਜ਼ਲ, ਹੋਜ਼, ਪ੍ਰਿੰਟਰ',
  Vigilance: 'ਵਿਜੀਲੈਂਸ',
  'Excess delivery': 'ਵੱਧ ਡਿਲੀਵਰੀ',
  'Short delivery': 'ਘੱਟ ਡਿਲੀਵਰੀ',
  'Slow delivery': 'ਹੌਲੀ ਡਿਲੀਵਰੀ',
  'Meter variation': 'ਮੀਟਰ ਵਿੱਚ ਫ਼ਰਕ',
  'Leak from the meter dome seal': 'ਮੀਟਰ ਦੇ ਡੋਮ ਸੀਲ ਤੋਂ ਲੀਕ',
  'Leak at the meter inlet': 'ਮੀਟਰ ਦੇ ਇਨਲੈੱਟ ਉੱਤੇ ਲੀਕ',
  'Re-calibration needed': 'ਦੁਬਾਰਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦੀ ਲੋੜ ਹੈ',
  'Meter O-ring swollen': 'ਮੀਟਰ ਦੀ O-ਰਿੰਗ ਫੁੱਲ ਗਈ ਹੈ',
  'Other meter problem': 'ਮੀਟਰ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Pump not drawing fuel': 'ਪੰਪ ਬਾਲਣ ਨਹੀਂ ਖਿੱਚ ਰਿਹਾ',
  'Inlet filter clogged': 'ਇਨਲੈੱਟ ਫਿਲਟਰ ਬੰਦ ਹੋ ਗਿਆ ਹੈ',
  'Pump rotor jammed': 'ਪੰਪ ਦਾ ਰੋਟਰ ਜਾਮ ਹੋ ਗਿਆ ਹੈ',
  'Pump bush worn out': 'ਪੰਪ ਦੀ ਬੁਸ਼ ਘਿਸ ਗਈ ਹੈ',
  'Carbon blades worn out': 'ਕਾਰਬਨ ਬਲੇਡ ਘਿਸ ਗਏ ਹਨ',
  'Strange noise from the pump': 'ਪੰਪ ਵਿੱਚੋਂ ਅਜੀਬ ਆਵਾਜ਼ ਆ ਰਹੀ ਹੈ',
  'Leak from the filter cover': 'ਫਿਲਟਰ ਦੇ ਢੱਕਣ ਤੋਂ ਲੀਕ',
  'Micro switch problem': 'ਮਾਈਕ੍ਰੋ ਸਵਿੱਚ ਦੀ ਸਮੱਸਿਆ',
  'Toggle switch problem': 'ਟੌਗਲ ਸਵਿੱਚ ਦੀ ਸਮੱਸਿਆ',
  '2T dosing pump problem': '2T ਡੋਜ਼ਿੰਗ ਪੰਪ ਦੀ ਸਮੱਸਿਆ',
  'Fuel overflowing through the vent': 'ਵੈਂਟ ਰਾਹੀਂ ਬਾਲਣ ਉੱਛਲ ਰਿਹਾ ਹੈ',
  'Water entered the motor': 'ਮੋਟਰ ਵਿੱਚ ਪਾਣੀ ਵੜ ਗਿਆ ਹੈ',
  'Motor burnt': 'ਮੋਟਰ ਸੜ ਗਈ ਹੈ',
  'Motor overheating': 'ਮੋਟਰ ਬਹੁਤ ਗਰਮ ਹੋ ਰਹੀ ਹੈ',
  'Relay failure': 'ਰੀਲੇ ਫੇਲ੍ਹ ਹੋ ਗਿਆ ਹੈ',
  'MCB problem or tripping': 'MCB ਦੀ ਸਮੱਸਿਆ ਜਾਂ ਟ੍ਰਿੱਪ ਹੋਣਾ',
  'Other pump unit problem': 'ਪੰਪ ਯੂਨਿਟ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Decimal point jumping on the display': 'ਡਿਸਪਲੇ ਉੱਤੇ ਦਸ਼ਮਲਵ ਬਿੰਦੀ ਉੱਛਲ ਰਹੀ ਹੈ',
  'Register display not working': 'ਰਜਿਸਟਰ ਡਿਸਪਲੇ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ',
  'Register card failure': 'ਰਜਿਸਟਰ ਕਾਰਡ ਫੇਲ੍ਹ ਹੋ ਗਿਆ ਹੈ',
  'Totaliser not working': 'ਟੋਟਲਾਈਜ਼ਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Short circuit': 'ਸ਼ਾਰਟ ਸਰਕਟ',
  'Motherboard failure': 'ਮਦਰਬੋਰਡ ਫੇਲ੍ਹ ਹੋ ਗਿਆ ਹੈ',
  'Other register problem': 'ਰਜਿਸਟਰ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Nozzle trigger hard to press': 'ਨੋਜ਼ਲ ਦਾ ਟ੍ਰਿੱਗਰ ਦਬਾਉਣਾ ਔਖਾ ਹੈ',
  'Auto nozzle problem': 'ਆਟੋ ਨੋਜ਼ਲ ਦੀ ਸਮੱਸਿਆ',
  'Nozzle or spout leaking': 'ਨੋਜ਼ਲ ਜਾਂ ਟੂਟੀ ਤੋਂ ਲੀਕ',
  'Spout damaged': 'ਟੂਟੀ ਟੁੱਟ ਗਈ ਹੈ',
  'Auto cut-off not working': 'ਆਟੋ ਕੱਟ-ਆਫ਼ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Breakaway coupling problem': 'ਬ੍ਰੇਕਅਵੇ ਕਪਲਿੰਗ ਦੀ ਸਮੱਸਿਆ',
  'Hose pipe damaged': 'ਹੋਜ਼ ਪਾਈਪ ਟੁੱਟ ਗਈ ਹੈ',
  'Other nozzle or hose problem': 'ਨੋਜ਼ਲ ਜਾਂ ਹੋਜ਼ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Dispenser printer not working': 'ਡਿਸਪੈਂਸਰ ਦਾ ਪ੍ਰਿੰਟਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Print button not working': 'ਪ੍ਰਿੰਟ ਬਟਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Dispenser printer paper jammed': 'ਡਿਸਪੈਂਸਰ ਦੇ ਪ੍ਰਿੰਟਰ ਵਿੱਚ ਕਾਗਜ਼ ਫਸ ਗਿਆ ਹੈ',
  'Print not visible on paper': 'ਕਾਗਜ਼ ਉੱਤੇ ਛਪਾਈ ਦਿਖਾਈ ਨਹੀਂ ਦਿੰਦੀ',
  'Printout incomplete or wrong': 'ਪ੍ਰਿੰਟਆਊਟ ਅਧੂਰਾ ਜਾਂ ਗ਼ਲਤ ਹੈ',
  'Pump inspection by vigilance or QRC': 'ਵਿਜੀਲੈਂਸ ਜਾਂ QRC ਵੱਲੋਂ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਨਿਰੀਖਣ',
  'Civil or electrical work for automation': 'ਆਟੋਮੇਸ਼ਨ ਲਈ ਸਿਵਲ ਜਾਂ ਬਿਜਲੀ ਦਾ ਕੰਮ',
  'Dispenser electrical or pipeline': 'ਡਿਸਪੈਂਸਰ ਦੀ ਬਿਜਲੀ ਜਾਂ ਪਾਈਪਲਾਈਨ',
  'High mast': 'ਹਾਈ ਮਾਸਟ',
  Hoarding: 'ਹੋਰਡਿੰਗ',
  'Monolith or unipole': 'ਮੋਨੋਲਿਥ ਜਾਂ ਯੂਨੀਪੋਲ',
  Pipeline: 'ਪਾਈਪਲਾਈਨ',
  'Storage tank': 'ਸਟੋਰੇਜ ਟੈਂਕ',
  'CNG maintenance work': 'CNG ਦੀ ਮੁਰੰਮਤ ਦਾ ਕੰਮ',
  'Dispenser electrical fault': 'ਡਿਸਪੈਂਸਰ ਦੀ ਬਿਜਲੀ ਦੀ ਖ਼ਰਾਬੀ',
  'Dispenser pipeline fault': 'ਡਿਸਪੈਂਸਰ ਦੀ ਪਾਈਪਲਾਈਨ ਦੀ ਖ਼ਰਾਬੀ',
  'Other dispenser problem': 'ਡਿਸਪੈਂਸਰ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'High mast panel damaged': 'ਹਾਈ ਮਾਸਟ ਦਾ ਪੈਨਲ ਟੁੱਟ ਗਿਆ ਹੈ',
  'Other high mast problem': 'ਹਾਈ ਮਾਸਟ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Hoarding structure damaged': 'ਹੋਰਡਿੰਗ ਦਾ ਢਾਂਚਾ ਟੁੱਟ ਗਿਆ ਹੈ',
  'Hoarding lights faulty': 'ਹੋਰਡਿੰਗ ਦੀਆਂ ਲਾਈਟਾਂ ਖ਼ਰਾਬ ਹਨ',
  'Other hoarding problem': 'ਹੋਰਡਿੰਗ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Monolith lights not working': 'ਮੋਨੋਲਿਥ ਦੀਆਂ ਲਾਈਟਾਂ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀਆਂ',
  'Monolith vinyl faded': 'ਮੋਨੋਲਿਥ ਦਾ ਵਿਨਾਇਲ ਫਿੱਕਾ ਪੈ ਗਿਆ ਹੈ',
  'Monolith panels damaged': 'ਮੋਨੋਲਿਥ ਦੇ ਪੈਨਲ ਟੁੱਟ ਗਏ ਹਨ',
  'Monolith granite pedestal damaged': 'ਮੋਨੋਲਿਥ ਦਾ ਗ੍ਰੇਨਾਈਟ ਚਬੂਤਰਾ ਟੁੱਟ ਗਿਆ ਹੈ',
  'Other monolith problem': 'ਮੋਨੋਲਿਥ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Product pipeline leaking': 'ਪ੍ਰੋਡਕਟ ਪਾਈਪਲਾਈਨ ਲੀਕ ਕਰ ਰਹੀ ਹੈ',
  'Pipeline not drawing fuel': 'ਪਾਈਪਲਾਈਨ ਬਾਲਣ ਨਹੀਂ ਖਿੱਚ ਰਹੀ',
  'Check valve faulty': 'ਚੈੱਕ ਵਾਲਵ ਖ਼ਰਾਬ ਹੈ',
  'Other pipeline problem': 'ਪਾਈਪਲਾਈਨ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Water entering the tank': 'ਟੈਂਕ ਵਿੱਚ ਪਾਣੀ ਵੜ ਰਿਹਾ ਹੈ',
  'Camlock coupling missing': 'ਕੈਮਲੌਕ ਕਪਲਿੰਗ ਗੁੰਮ ਹੈ',
  'Camlock coupling leaking': 'ਕੈਮਲੌਕ ਕਪਲਿੰਗ ਲੀਕ ਕਰ ਰਹੀ ਹੈ',
  'Earthing or bonding faulty': 'ਅਰਥਿੰਗ ਜਾਂ ਬੌਂਡਿੰਗ ਖ਼ਰਾਬ ਹੈ',
  'Vent pipe choked': 'ਵੈਂਟ ਪਾਈਪ ਬੰਦ ਹੋ ਗਈ ਹੈ',
  'Manhole chambers damaged': 'ਮੈਨਹੋਲ ਚੈਂਬਰ ਟੁੱਟ ਗਏ ਹਨ',
  'Other tank problem': 'ਟੈਂਕ ਦੀ ਹੋਰ ਸਮੱਸਿਆ',
  'Another fuel': 'ਹੋਰ ਬਾਲਣ',
  'Complaint filed': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਹੋ ਗਈ',
  'Engineer assigned': 'ਇੰਜੀਨੀਅਰ ਲਗਾ ਦਿੱਤਾ ਗਿਆ',
  'Engineer says fixed': 'ਇੰਜੀਨੀਅਰ ਕਹਿੰਦਾ ਹੈ ਠੀਕ ਹੋ ਗਿਆ',
  'I am asking a few things': 'ਮੈਂ ਕੁਝ ਗੱਲਾਂ ਪੁੱਛ ਰਿਹਾ ਹਾਂ',
  'Waiting for your yes': 'ਤੁਹਾਡੀ ਹਾਂ ਦੀ ਉਡੀਕ ਹੈ',
  'Filing the complaint': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰ ਰਹੇ ਹਾਂ',
  'Filed, waiting for an engineer': 'ਦਰਜ ਹੋ ਗਈ, ਇੰਜੀਨੀਅਰ ਦੀ ਉਡੀਕ ਹੈ',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil ਨੇ ਮਨਜ਼ੂਰ ਕਰ ਦਿੱਤੀ, ਇੰਜੀਨੀਅਰ ਦੀ ਉਡੀਕ ਹੈ',
  'Engineer says it is fixed': 'ਇੰਜੀਨੀਅਰ ਕਹਿੰਦਾ ਹੈ ਕਿ ਠੀਕ ਹੋ ਗਿਆ ਹੈ',
  'Sending your answer': 'ਤੁਹਾਡਾ ਜਵਾਬ ਭੇਜ ਰਹੇ ਹਾਂ',
  'Re-opened, the engineer will come again': 'ਦੁਬਾਰਾ ਖੋਲ੍ਹੀ ਗਈ, ਇੰਜੀਨੀਅਰ ਫਿਰ ਆਵੇਗਾ',
  'Sent back by the vendor, our team is looking': 'ਵੈਂਡਰ ਨੇ ਵਾਪਸ ਭੇਜ ਦਿੱਤੀ, ਸਾਡੀ ਟੀਮ ਵੇਖ ਰਹੀ ਹੈ',
  'Closed by the system': 'ਸਿਸਟਮ ਨੇ ਬੰਦ ਕਰ ਦਿੱਤੀ',
  'You left it': 'ਤੁਸੀਂ ਇਸ ਨੂੰ ਛੱਡ ਦਿੱਤਾ',
  'Your yes ran out, not filed': 'ਤੁਹਾਡੀ ਹਾਂ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ, ਦਰਜ ਨਹੀਂ ਹੋਈ',
  'Could not be filed, our team is looking': 'ਦਰਜ ਨਹੀਂ ਹੋ ਸਕੀ, ਸਾਡੀ ਟੀਮ ਵੇਖ ਰਹੀ ਹੈ',
  'Checking whether it was filed': 'ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ ਕਿ ਦਰਜ ਹੋਈ ਜਾਂ ਨਹੀਂ',
  'Already filed': 'ਪਹਿਲਾਂ ਹੀ ਦਰਜ ਹੈ',
  'Checking where it stands': 'ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ ਕਿ ਹੁਣ ਕਿੱਥੇ ਪਹੁੰਚੀ ਹੈ',
  'Dispensers and automation': 'ਡਿਸਪੈਂਸਰ ਅਤੇ ਆਟੋਮੇਸ਼ਨ',
  'Tanks, probes and ATG': 'ਟੈਂਕ, ਪ੍ਰੋਬ ਅਤੇ ATG',
  'Computer, UPS, internet, printer': 'ਕੰਪਿਊਟਰ, UPS, ਇੰਟਰਨੈੱਟ, ਪ੍ਰਿੰਟਰ',
  'Wrong data or readings': 'ਗ਼ਲਤ ਡੇਟਾ ਜਾਂ ਰੀਡਿੰਗਾਂ',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ਟੈਸਟ ਰਨ: ਫਾਰਮ ਭਰਿਆ ਅਤੇ ਜਾਂਚਿਆ ਗਿਆ, ਸਭ ਠੀਕ ਹੈ, ਪਰ ਹਾਲੇ IndianOil ਨੂੰ ਭੇਜਿਆ ਨਹੀਂ ਗਿਆ',
  'What is the problem with?': 'ਸਮੱਸਿਆ ਕਿਸ ਬਾਰੇ ਹੈ?',
  'Which card machine?': 'ਕਿਹੜੀ ਕਾਰਡ ਮਸ਼ੀਨ?',
  'Which dispenser?': 'ਕਿਹੜਾ ਡਿਸਪੈਂਸਰ?',
  'Which tank?': 'ਕਿਹੜਾ ਟੈਂਕ?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ਟੈਂਕ ਵਿੱਚ ਪ੍ਰੋਡਕਟ ਦੀ ਡਿੱਪ ਕਿੰਨੀ ਹੈ? ਡਿੱਪ ਰਾਡ ਨਾਲ ਮਾਪ ਕੇ ਦੱਸੋ (mm ਵਿੱਚ)।',
  'And the water dip? (in mm, 0 if there is no water)':
    'ਅਤੇ ਪਾਣੀ ਦੀ ਡਿੱਪ? (mm ਵਿੱਚ, ਪਾਣੀ ਨਾ ਹੋਵੇ ਤਾਂ 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ਉਸ ਡਿਸਪੈਂਸਰ ਵਿੱਚ ਕੁੱਲ ਕਿੰਨੇ ਨੋਜ਼ਲ ਹਨ? (ਗਿਣਤੀ ਲਿਖੋ)',
  'How many nozzles are not working?': 'ਕਿੰਨੇ ਨੋਜ਼ਲ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੇ?',
  'Has this stopped sales?': 'ਕੀ ਇਸ ਨਾਲ ਵਿਕਰੀ ਰੁਕ ਗਈ ਹੈ?',
  'Which fuel is not being sold? (pick one or more)':
    'ਕਿਹੜਾ ਬਾਲਣ ਨਹੀਂ ਵਿਕ ਰਿਹਾ? (ਇੱਕ ਜਾਂ ਵੱਧ ਚੁਣੋ)',
  'How many dispensers are closed?': 'ਕਿੰਨੇ ਡਿਸਪੈਂਸਰ ਬੰਦ ਹਨ?',
  'Send it for me': 'ਮੇਰੇ ਲਈ ਭੇਜੋ',
  'Your e-mail is copied in': 'ਤੁਹਾਡੀ ਈ-ਮੇਲ ਕਾਪੀ ਵਿੱਚ ਹੈ',
  "I'll send it myself": 'ਮੈਂ ਆਪ ਹੀ ਭੇਜ ਦਿਆਂ',
  'I write the mail, you just send it': 'ਮੇਲ ਮੈਂ ਲਿਖਾਂ, ਤੁਸੀਂ ਸਿਰਫ਼ ਭੇਜੋ',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ਸਾਡੀ ਈ-ਮੇਲ ਸ਼ਾਇਦ ਪਹਿਲਾਂ ਹੀ ਜਾ ਚੁੱਕੀ ਹੋਵੇ: ਮੇਲ ਸਰਵਰ ਨੇ ਜਵਾਬ ਨਹੀਂ ਦਿੱਤਾ। ਤੁਸੀਂ ਕਾਪੀ ਵਿੱਚ ਹੋ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਆਪਣਾ ਇਨਬਾਕਸ ਵੇਖੋ। ਉੱਥੇ ਨਾ ਹੋਵੇ ਤਾਂ ਆਪ ਭੇਜੋ; ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਲਿਖ ਦੇਵਾਂਗੇ।',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ਅਸੀਂ ਹੁਣੇ ਈ-ਮੇਲ ਨਹੀਂ ਭੇਜ ਸਕੇ। ਤੁਸੀਂ ਆਪ ਭੇਜ ਸਕਦੇ ਹੋ; ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਲਿਖ ਦੇਵਾਂਗੇ।',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਇਸ ਬਾਰੇ ਪਹਿਲਾਂ ਕਾਰਡ ਮਸ਼ੀਨ ਵਾਲੀ ਕੰਪਨੀ ਨੂੰ ਈ-ਮੇਲ ਜਾਵੇ। ਇਹ ਕਿਵੇਂ ਭੇਜੀ ਜਾਵੇ?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ਪੂਰੀ ਈ-ਮੇਲ ਹੇਠਾਂ ਹੈ। ਭੇਜਣ ਤੋਂ ਬਾਅਦ ਸਾਨੂੰ ਦੱਸੋ: ਕੀ ਤੁਸੀਂ ਭੇਜ ਦਿੱਤੀ?',
  'Yes, sent today': 'ਹਾਂ, ਅੱਜ ਭੇਜੀ',
  'Yes, on another day': 'ਹਾਂ, ਕਿਸੇ ਹੋਰ ਦਿਨ',
  'Which day did you send it?': 'ਤੁਸੀਂ ਕਿਸ ਦਿਨ ਭੇਜੀ?',
  Yesterday: 'ਬੀਤੇ ਕੱਲ੍ਹ',
  'How many nozzles are closed in all?': 'ਕੁੱਲ ਕਿੰਨੇ ਨੋਜ਼ਲ ਬੰਦ ਹਨ?',
  'What should change?': 'ਕੀ ਬਦਲਣਾ ਚਾਹੀਦਾ ਹੈ?',
  'Add something': 'ਕੁਝ ਜੋੜੋ',
  'What should I add? Write it here.': 'ਅਸੀਂ ਕੀ ਜੋੜੀਏ? ਇੱਥੇ ਲਿਖੋ।',
  'What is still wrong?': 'ਅਜੇ ਵੀ ਕੀ ਗ਼ਲਤ ਹੈ?',
  'Same problem again': 'ਉਹੀ ਸਮੱਸਿਆ ਫਿਰ',
  'Better, but not fully fixed': 'ਪਹਿਲਾਂ ਨਾਲੋਂ ਠੀਕ, ਪਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਠੀਕ ਨਹੀਂ ਹੋਈ',
  'No engineer came': 'ਕੋਈ ਇੰਜੀਨੀਅਰ ਨਹੀਂ ਆਇਆ',
  'File a new one anyway': 'ਫਿਰ ਵੀ ਨਵੀਂ ਦਰਜ ਕਰੋ',
  'Leave it': 'ਰਹਿਣ ਦਿਓ',
  'Yes, reopen it': 'ਹਾਂ, ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ',
  'I will file the same complaint again, with the same details':
    'ਅਸੀਂ ਉਹੀ ਸ਼ਿਕਾਇਤ ਉਹੀ ਵੇਰਵਿਆਂ ਨਾਲ ਦੁਬਾਰਾ ਦਰਜ ਕਰਾਂਗੇ',
  'IndianOil will be told it is not fixed': 'IndianOil ਨੂੰ ਦੱਸਿਆ ਜਾਵੇਗਾ ਕਿ ਇਹ ਠੀਕ ਨਹੀਂ ਹੋਈ',
  'No, leave it': 'ਨਹੀਂ, ਰਹਿਣ ਦਿਓ',
  'Remind the card-machine company': 'ਕਾਰਡ ਮਸ਼ੀਨ ਵਾਲੀ ਕੰਪਨੀ ਨੂੰ ਯਾਦ ਕਰਾਓ',
  'Tell us': 'ਸਾਨੂੰ ਦੱਸੋ',
  "I'll wait": 'ਮੈਂ ਉਡੀਕ ਕਰਾਂਗਾ',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ਸਾਡੀ ਯਾਦ ਦਿਵਾਉਣ ਵਾਲੀ ਈ-ਮੇਲ ਸ਼ਾਇਦ ਪਹਿਲਾਂ ਹੀ ਜਾ ਚੁੱਕੀ ਹੋਵੇ: ਮੇਲ ਸਰਵਰ ਨੇ ਜਵਾਬ ਨਹੀਂ ਦਿੱਤਾ। ਤੁਸੀਂ ਕਾਪੀ ਵਿੱਚ ਹੋ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਆਪਣਾ ਇਨਬਾਕਸ ਵੇਖੋ। ਉੱਥੇ ਨਾ ਹੋਵੇ ਤਾਂ ਆਪ ਭੇਜੋ; ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਲਿਖ ਦੇਵਾਂਗੇ।',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ਅਸੀਂ ਹੁਣੇ ਯਾਦ ਦਿਵਾਉਣ ਵਾਲੀ ਈ-ਮੇਲ ਨਹੀਂ ਭੇਜ ਸਕੇ। ਤੁਸੀਂ ਆਪ ਭੇਜ ਸਕਦੇ ਹੋ; ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਲਿਖ ਦੇਵਾਂਗੇ।',
  'How should the reminder e-mail to the card machine company be sent?':
    'ਕਾਰਡ ਮਸ਼ੀਨ ਵਾਲੀ ਕੰਪਨੀ ਨੂੰ ਯਾਦ ਦਿਵਾਉਣ ਵਾਲੀ ਈ-ਮੇਲ ਕਿਵੇਂ ਭੇਜੀ ਜਾਵੇ?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ਯਾਦ ਦਿਵਾਉਣ ਵਾਲੀ ਈ-ਮੇਲ ਹੇਠਾਂ ਹੈ। ਭੇਜਣ ਤੋਂ ਬਾਅਦ ਸਾਨੂੰ ਦੱਸੋ: ਕੀ ਤੁਸੀਂ ਭੇਜ ਦਿੱਤੀ?',
  'Yes, I sent it': 'ਹਾਂ, ਮੈਂ ਭੇਜ ਦਿੱਤੀ',
  'Checking your machines…': 'ਤੁਹਾਡੀਆਂ ਮਸ਼ੀਨਾਂ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ…',
  'What is wrong?': 'ਕੀ ਗ਼ਲਤ ਹੈ?',
  'Something else': 'ਕੁਝ ਹੋਰ',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'ਇੰਜੀਨੀਅਰ ਕਹਿੰਦਾ ਹੈ ਕਿ {n1} ({en}){n3} ਠੀਕ ਹੋ ਗਿਆ ਹੈ, ਅਤੇ ਤੁਸੀਂ ਅਜੇ ਇਸ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕੀਤੀ। ਕੀ ਇਹ ਅਜੇ ਵੀ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'ਸ਼ਿਕਾਇਤ{num} ({en}) {days} ਦਿਨਾਂ ਤੋਂ ਅੱਗੇ ਨਹੀਂ ਵਧੀ। IndianOil ਹਾਲੇ ਵੀ ਇਸ ਨੂੰ ਇਹ ਦਿਖਾ ਰਿਹਾ ਹੈ: {en2}।',
  'Attach a photo of a cancelled cheque': 'ਰੱਦ ਕੀਤੇ ਚੈੱਕ ਦੀ ਫੋਟੋ ਲਗਾਓ',
  'Attach a screenshot or photo of the missing transaction':
    'ਨਾ ਮਿਲ ਰਹੇ ਲੈਣ-ਦੇਣ ਦਾ ਸਕ੍ਰੀਨਸ਼ਾਟ ਜਾਂ ਫੋਟੋ ਲਗਾਓ',
  ' {eta} hours promised.': ' {eta} ਘੰਟਿਆਂ ਦਾ ਵਾਅਦਾ ਕੀਤਾ ਗਿਆ ਹੈ।',
  'Engineer {name} is on it.{en}': 'ਇੰਜੀਨੀਅਰ {name} ਇਸ ਉੱਤੇ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ।{en}',
  'Already filed, number {number}': 'ਪਹਿਲਾਂ ਹੀ ਦਰਜ ਹੈ, ਨੰਬਰ {number}',
  'Not fixed, so it was filed again': 'ਠੀਕ ਨਹੀਂ ਹੋਇਆ, ਇਸ ਲਈ ਦੁਬਾਰਾ ਦਰਜ ਕੀਤਾ ਗਿਆ',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਲਈ, ਹੇਠਾਂ ਚੁਣੋ ਕਿ ਤੁਸੀਂ ਕਿਹੜੀ ਐਮਰਜੈਂਸੀ ਦਾ ਅਭਿਆਸ ਕੀਤਾ ਅਤੇ 2 ਫੋਟੋਆਂ ਭੇਜੋ। ਬਾਕੀ ਅਸੀਂ ਭਰ ਦੇਵਾਂਗੇ।',
  'Please send the mock drill report': 'ਕਿਰਪਾ ਕਰਕੇ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਭੇਜੋ',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਲਈ 2 ਫੋਟੋਆਂ ਭੇਜੋ ਅਤੇ ਬਾਕੀ ਅਸੀਂ ਭਰ ਦੇਵਾਂਗੇ',
  'Please send the mock drill photos again. {reason}':
    'ਕਿਰਪਾ ਕਰਕੇ ਮੌਕ ਡ੍ਰਿਲ ਦੀਆਂ ਫੋਟੋਆਂ ਦੁਬਾਰਾ ਭੇਜੋ। {reason}',
  'Please send the mock drill photos again': 'ਕਿਰਪਾ ਕਰਕੇ ਮੌਕ ਡ੍ਰਿਲ ਦੀਆਂ ਫੋਟੋਆਂ ਦੁਬਾਰਾ ਭੇਜੋ',
  'The mock drill photos need to be sent again, please open the chat':
    'ਮੌਕ ਡ੍ਰਿਲ ਦੀਆਂ ਫੋਟੋਆਂ ਦੁਬਾਰਾ ਭੇਜਣ ਦੀ ਲੋੜ ਹੈ, ਕਿਰਪਾ ਕਰਕੇ ਚੈਟ ਖੋਲ੍ਹੋ',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    "ਸਾਨੂੰ ਤੁਹਾਡੀ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਮਿਲ ਗਈ ਹੈ। ਅਸੀਂ ਫੋਟੋਆਂ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ ਇਸ ਨੂੰ IndianOil ਪੋਰਟਲ 'ਤੇ ਜਮ੍ਹਾਂ ਕਰਾਂਗੇ।",
  'We have your mock drill report': 'ਸਾਨੂੰ ਤੁਹਾਡੀ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਮਿਲ ਗਈ ਹੈ',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    "ਅਸੀਂ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ IndianOil ਪੋਰਟਲ 'ਤੇ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤੀ ਹੈ। ਹੁਣ ਅਸੀਂ ਫ਼ੀਲਡ ਅਫ਼ਸਰ ਦੀ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ।",
  'We filed the mock drill report': 'ਅਸੀਂ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤੀ',
  'We filed your mock drill report on the IndianOil portal':
    "ਅਸੀਂ ਤੁਹਾਡੀ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ IndianOil ਪੋਰਟਲ 'ਤੇ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤੀ",
  'We have sent your bill again. Please check {places}.':
    'ਅਸੀਂ ਤੁਹਾਡਾ ਬਿੱਲ ਦੁਬਾਰਾ ਭੇਜ ਦਿੱਤਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ {places} ਵੇਖੋ।',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'ਤੁਹਾਡੇ Dealer Kavach ਦੇ ਬਿੱਲ ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼ {en} ਸੀ।{en2}',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'ਖ਼ੁਸ਼ਖ਼ਬਰੀ: Kavach Shuruaat ਦੀ ਫ਼ੀਸ ਹਟਾ ਦਿੱਤੀ ਗਈ ਹੈ, ਅਤੇ ਤੁਸੀਂ ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ ਵਰਤ ਸਕਦੇ ਹੋ। ਇਹ ਥੋੜ੍ਹੇ ਸਮੇਂ ਲਈ ਇੱਕ ਖ਼ਾਸ ਸੇਲ ਹੈ, ਇਸ ਲਈ ਇੱਥੇ ਜਿੰਨੇ ਮਰਜ਼ੀ ਸਵਾਲ ਪੁੱਛੋ। ਕੁਝ ਵੀ ਭੁਗਤਾਨ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'ਭੁਗਤਾਨ ਮਿਲ ਗਿਆ, ਧੰਨਵਾਦ। ਤੁਹਾਡਾ Kavach Shuruaat ਪਲਾਨ {day} ਤੱਕ ਚਾਲੂ ਹੈ। ਹੁਣ ਆਪਣਾ ਪਹਿਲਾ ਸਵਾਲ ਪੁੱਛੋ।',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ।\n\nਇੱਥੇ ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ: ਜ਼ਮੀਨ, ਦੂਰੀ ਦੇ ਨਿਯਮ, ਲਾਇਸੈਂਸ, ਡੀਲਰ ਦੀ ਚੋਣ, ਇਮਾਰਤ ਅਤੇ ਚਾਲੂ ਕਰਨਾ। ਜਵਾਬ ਤੇਲ ਕੰਪਨੀਆਂ ਅਤੇ ਸਰਕਾਰ ਦੀਆਂ ਸਰਕਾਰੀ ਨਿਯਮ-ਪੁਸਤਕਾਂ ਤੋਂ ਆਉਂਦੇ ਹਨ। ਇਹ ਆਮ ਸੇਧ ਹੈ, ਮਨਜ਼ੂਰੀ ਨਹੀਂ: ਤੇਲ ਕੰਪਨੀ, PESO ਅਤੇ ਹਾਈਵੇ ਅਥਾਰਟੀ ਫ਼ੈਸਲਾ ਕਰਦੇ ਹਨ।\n\nਇੱਕ ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ ਚੱਲ ਰਹੀ ਹੈ: Kavach Shuruaat ਕੁਝ ਸਮੇਂ ਲਈ ਮੁਫ਼ਤ ਹੈ। ਕੁਝ ਵੀ ਭੁਗਤਾਨ ਨਹੀਂ ਕਰਨਾ, ਅਤੇ ਤੁਸੀਂ ਹੁਣੇ ਪੁੱਛਣਾ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ।',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ਜੇ ਇਹ ਤੁਹਾਡੇ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ, ਤਾਂ ਤੁਸੀਂ ਐਪ ਤੋਂ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਮੰਗ ਸਕਦੇ ਹੋ।',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ।\n\nਇੱਥੇ ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ: ਜ਼ਮੀਨ, ਦੂਰੀ ਦੇ ਨਿਯਮ, ਲਾਇਸੈਂਸ, ਡੀਲਰ ਦੀ ਚੋਣ, ਇਮਾਰਤ ਅਤੇ ਚਾਲੂ ਕਰਨਾ। ਜਵਾਬ ਤੇਲ ਕੰਪਨੀਆਂ ਅਤੇ ਸਰਕਾਰ ਦੀਆਂ ਸਰਕਾਰੀ ਨਿਯਮ-ਪੁਸਤਕਾਂ ਤੋਂ ਆਉਂਦੇ ਹਨ। ਇਹ ਆਮ ਸੇਧ ਹੈ, ਮਨਜ਼ੂਰੀ ਨਹੀਂ: ਤੇਲ ਕੰਪਨੀ, PESO ਅਤੇ ਹਾਈਵੇ ਅਥਾਰਟੀ ਫ਼ੈਸਲਾ ਕਰਦੇ ਹਨ।\n\nਪਲਾਨ ਮਹੀਨਾਵਾਰ ਹੈ, ਅਤੇ ਇਹ ਪਹਿਲਾ ਭੁਗਤਾਨ ਹੁੰਦੇ ਹੀ ਸ਼ੁਰੂ ਹੋ ਜਾਂਦਾ ਹੈ। ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਤੁਹਾਡੇ WhatsApp ਅਤੇ SMS ਉੱਤੇ ਭੇਜ ਦਿੱਤੀ ਗਈ ਹੈ।{en}',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'ਨਵਾਂ {en} ਪਾਸਵਰਡ ਹੇਠਾਂ ਡੱਬੇ ਵਿੱਚ ਲਿਖੋ — ਇਹ ਚੈਟ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ।',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} ਆਪਣਾ {en2} ਲੌਗਇਨ (IndianOil ਦਾ ਬਿਜ਼ਨਸ ਲੌਗਇਨ) ਵੀ ਭਰੋ — ਸਾਨੂੰ ਇੱਕ ਕੰਮ ਲਈ ਇਸ ਦੀ ਲੋੜ ਹੈ।',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਇੱਕ ਕੰਮ ਲਈ ਸਾਨੂੰ ਤੁਹਾਡਾ {en} ਲੌਗਇਨ (IndianOil ਦਾ ਬਿਜ਼ਨਸ ਲੌਗਇਨ) ਚਾਹੀਦਾ ਹੈ। ਇਸ ਨੂੰ ਹੇਠਾਂ ਡੱਬੇ ਵਿੱਚ ਭਰੋ — ਇਹ ਚੈਟ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ। ਪਾਸਵਰਡ ਯਾਦ ਨਹੀਂ? "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?" ਦਬਾਓ — ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਉੱਤੇ OTP ਆਵੇਗਾ।',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'ਤੁਹਾਡਾ ਪੁਰਾਣਾ {en} ਪਾਸਵਰਡ ਹੁਣ ਕੰਮ ਨਹੀਂ ਕਰਦਾ — ਸ਼ਾਇਦ ਇਹ ਬਦਲ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਨਵਾਂ ਹੇਠਾਂ ਡੱਬੇ ਵਿੱਚ ਭਰੋ।',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਚਲਾਉਣ ਲਈ ਸਾਨੂੰ ਤੁਹਾਡਾ {en} ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਨੂੰ ਹੇਠਾਂ ਡੱਬੇ ਵਿੱਚ ਭਰੋ — ਇਹ ਚੈਟ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ।',
  'Please add your {slash} login': 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ {slash} ਲੌਗਇਨ ਜੋੜੋ',
  'We need your {slash} login': 'ਸਾਨੂੰ ਤੁਹਾਡਾ {slash} ਲੌਗਇਨ ਚਾਹੀਦਾ ਹੈ',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'ਸਾਨੂੰ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਮਿਲ ਗਿਆ, ਧੰਨਵਾਦ। ਮੰਗੇ ਹੋਏ ਕੰਮ ਲਈ ਅਸੀਂ ਇਸ ਨੂੰ ਵਰਤਾਂਗੇ।',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'ਸਾਨੂੰ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਮਿਲ ਗਿਆ, ਧੰਨਵਾਦ। ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਦਾ ਕੰਮ ਕਰਨ ਲਈ ਅਸੀਂ ਇਸ ਨੂੰ ਵਰਤਾਂਗੇ।',
  'We got your {name} login': 'ਸਾਨੂੰ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਮਿਲ ਗਿਆ',
  'We entered your {name} login for you.': 'ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਭਰ ਦਿੱਤਾ ਹੈ।',
  'We entered your {name} login': 'ਅਸੀਂ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਭਰ ਦਿੱਤਾ',
  'We tried your {name} login and it works.':
    'ਅਸੀਂ ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਅਜ਼ਮਾਇਆ ਅਤੇ ਇਹ ਚੱਲ ਰਿਹਾ ਹੈ।',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕੀਤਾ। ਕਿਰਪਾ ਕਰਕੇ ਆਈਡੀ ਅਤੇ ਪਾਸਵਰਡ ਜਾਂਚ ਕੇ ਦੁਬਾਰਾ ਭਰੋ।',
  'Your {name} login works': 'ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਕੰਮ ਕਰਦਾ ਹੈ',
  'Your {name} login did not work': 'ਤੁਹਾਡਾ {name} ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕੀਤਾ',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil ਨੇ ਤੁਹਾਡੇ ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਜਾਂ ਈਮੇਲ ਉੱਤੇ ਨਵਾਂ {name} ਪਾਸਵਰਡ ਭੇਜਿਆ ਹੈ। ਜਦੋਂ ਆ ਜਾਵੇ, ਇਸ ਨੂੰ ਲੌਗਇਨ ਬਾਕਸ ਵਿੱਚ ਭਰੋ।',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'ਅਸੀਂ IndianOil ਤੋਂ ਨਵਾਂ {name} ਪਾਸਵਰਡ ਮੰਗਿਆ ਹੈ। ਜੇ ਇਹ ਤੁਹਾਡੇ ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਜਾਂ ਈਮੇਲ ਉੱਤੇ ਪਹੁੰਚ ਜਾਵੇ, ਤਾਂ ਇਸ ਨੂੰ ਲੌਗਇਨ ਬਾਕਸ ਵਿੱਚ ਭਰੋ।',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ਨੇ ਉਹ {name} ਯੂਜ਼ਰ ਆਈਡੀ ਨਹੀਂ ਪਛਾਣੀ। ਲੌਗਇਨ ਬਾਕਸ ਵਿੱਚ ਆਈਡੀ (ਤੁਹਾਡਾ ਵੈਂਡਰ SAP ਕੋਡ) ਜਾਂਚੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'ਅਸੀਂ ਹੁਣੇ ਤੁਹਾਡਾ {name} ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਨਹੀਂ ਕਰ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਲੌਗਇਨ ਬਾਕਸ ਤੋਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'A new {name} password was sent': 'ਨਵਾਂ {name} ਪਾਸਵਰਡ ਭੇਜਿਆ ਗਿਆ',
  'We asked IndianOil for a new {name} password': 'ਅਸੀਂ IndianOil ਤੋਂ ਨਵਾਂ {name} ਪਾਸਵਰਡ ਮੰਗਿਆ',
  '{name} password was not reset': '{name} ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਨਹੀਂ ਹੋਇਆ',
  'Can your outlet lift fuel': 'ਕੀ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਬਾਲਣ ਚੁੱਕ ਸਕਦਾ ਹੈ',
  '1 item': '1 ਚੀਜ਼',
  '{n} items': '{n} ਚੀਜ਼ਾਂ',
  'Fuel lifting is stopped': 'ਬਾਲਣ ਚੁੱਕਣਾ ਬੰਦ ਹੈ',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਇਸ ਸਮੇਂ Indian Oil ਤੋਂ ਬਾਲਣ ਨਹੀਂ ਚੁੱਕ ਸਕਦਾ। ਇਹ ਰੋਕ ਉਦੋਂ ਤੱਕ ਰਹੇਗੀ ਜਦੋਂ ਤੱਕ ਹੇਠਾਂ ਦਾ ਕੰਮ ਪੂਰਾ ਨਹੀਂ ਹੁੰਦਾ।',
  '{n1} pending': '{n1} ਬਾਕੀ',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇੱਕ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਬਾਲਣ ਖਰੀਦ ਰੋਕ ਸਕਦਾ ਹੈ। ਸਪਲਾਈ ਅੱਜ ਚੱਲ ਰਹੀ ਹੈ — ਜਦੋਂ ਤੱਕ ਚੱਲ ਰਹੀ ਹੈ, ਇਹਨਾਂ ਨੂੰ ਸਾਫ਼ ਕਰ ਲਵੋ।',
  'Nothing pending': 'ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'ਇਸ ਸਮੇਂ ਕੁਝ ਵੀ ਤੁਹਾਡੀ ਸਪਲਾਈ ਨੂੰ ਨਹੀਂ ਰੋਕ ਰਿਹਾ, ਅਤੇ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਬਾਲਣ ਚੁੱਕ ਸਕਦਾ ਹੈ।',
  'Status unclear': 'ਸਥਿਤੀ ਸਾਫ਼ ਨਹੀਂ',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'ਪੋਰਟਲ ਨੇ ਅਜਿਹੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਜਵਾਬ ਦਿੱਤਾ ਜੋ ਅਸੀਂ ਪੜ੍ਹ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਆਪ ਵੇਖੋ।',
  Unknown: 'ਅਣਜਾਣ',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇੱਕ ਸ਼ਰਤ ਪੂਰੀ ਨਾ ਹੋਵੇ ਤਾਂ ਵੀ Indian Oil ਲਈ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਬਾਲਣ ਖਰੀਦ ਰੋਕਣ ਲਈ ਕਾਫ਼ੀ ਹੈ।',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} ਸ਼ਰਤ(ਾਂ) ਪੋਰਟਲ ਤੋਂ ਪੜ੍ਹੀਆਂ ਨਹੀਂ ਜਾ ਸਕੀਆਂ — ਕਿਰਪਾ ਕਰਕੇ ਉਹਨਾਂ ਨੂੰ ਸਿੱਧਾ ਵੇਖੋ।',
  'Already clear': 'ਪਹਿਲਾਂ ਹੀ ਸਾਫ਼',
  'Read from the Indian Oil portal': 'Indian Oil ਪੋਰਟਲ ਤੋਂ ਪੜ੍ਹਿਆ ਗਿਆ',
  'Supply status not stated on the portal': "ਪੋਰਟਲ 'ਤੇ ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ ਦੱਸੀ ਨਹੀਂ ਗਈ",
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਇਸ ਵੇਲੇ ਬਾਲਣ ਨਹੀਂ ਚੁੱਕ ਸਕਦਾ। ਸਪਲਾਈ ਰਿਪੋਰਟ ਵਿੱਚ ਕੰਮ ਅਜੇ ਬਾਕੀ ਦਿਸ ਰਿਹਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਹ ਪੂਰਾ ਕਰਵਾਓ ਤਾਂ ਜੋ ਬਾਲਣ ਦੁਬਾਰਾ ਚੁੱਕਿਆ ਜਾ ਸਕੇ।',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    '{n1} ਤੁਹਾਡੀ ਸਪਲਾਈ ਵਿੱਚ {n2} ਅਜੇ ਸਾਫ਼ ਨਹੀਂ ਹਨ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਇੱਕ ਤੁਹਾਡਾ ਬਾਲਣ ਰੋਕ ਸਕਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਪਲਾਈ ਰਿਪੋਰਟ ਵੇਖੋ।',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'ਤੁਹਾਡੀ ਸਪਲਾਈ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। ਇਸ ਵੇਲੇ ਤੁਹਾਡੀ ਸਪਲਾਈ ਨੂੰ ਕੁਝ ਵੀ ਨਹੀਂ ਰੋਕ ਰਿਹਾ।',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'ਸਾਨੂੰ ਪੋਰਟਲ ਤੋਂ ਸਾਫ਼ ਜਵਾਬ ਨਹੀਂ ਮਿਲ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਸਪਲਾਈ ਰਿਪੋਰਟ ਵੇਖੋ ਅਤੇ ਪੋਰਟਲ ਆਪ ਵੀ ਜਾਂਚੋ।',
  'Stopped: {byName} saved the new password in the box instead.':
    'ਰੁਕ ਗਿਆ: {byName} ਨੇ ਨਵਾਂ ਪਾਸਵਰਡ ਇਸ ਦੀ ਥਾਂ ਡੱਬੇ ਵਿੱਚ ਸੇਵ ਕਰ ਦਿੱਤਾ।',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil ਦੀ ਵੈੱਬਸਾਈਟ ਨੇ ਰੀਸੈੱਟ ਲਈ ਉਹ ਯੂਜ਼ਰ ਆਈਡੀ ਨਹੀਂ ਮੰਨੀ। ਬਾਕਸ ਵਿੱਚ ਆਪਣੀ ਪੁਰਾਣੀ SDMS ਯੂਜ਼ਰ ਆਈਡੀ ਲਿਖੋ, ਫਿਰ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'ਯਾਦ ਦਿਵਾਉਣ ਲਈ — ਸਾਨੂੰ ਤੁਹਾਡੀ ਆਖ਼ਰੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਹਾਲੇ ਨਹੀਂ ਮਿਲੀ। ਇਸ ਦੇ ਬਿਨਾਂ ਤੁਹਾਡੀ ਸਟਾਕ ਵੈਰੀਏਸ਼ਨ ਸ਼ੀਟ ਨਹੀਂ ਬਣ ਸਕਦੀ, ਅਤੇ ਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'ਤੁਹਾਡੀ ਸਟਾਕ ਵੈਰੀਏਸ਼ਨ ਸ਼ੀਟ ਬਣਾਉਣ ਲਈ ਸਾਨੂੰ ਤੁਹਾਡੀ ਆਖ਼ਰੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਚਾਹੀਦੀ ਹੈ — ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਪਿਛਲੇ ਨਿਰੀਖਣ ਤੋਂ ਬਾਅਦ HPCL ਦੇ ਅਫ਼ਸਰ ਨੇ ਤੁਹਾਨੂੰ ਜੋ ਕਾਗਜ਼ ਦਿੱਤਾ ਸੀ।\n{en}\n{en2}\nਤੁਹਾਡੀਆਂ ਸੇਵਾਵਾਂ ਰਿਪੋਰਟ ਆਉਣ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੋਣਗੀਆਂ।',
  'IRAS reading': 'IRAS ਰੀਡਿੰਗ',
  Outlet: 'ਪੈਟਰੋਲ ਪੰਪ',
  'Tank {n}': 'ਟੈਂਕ {n}',
  "This tank's gauge is not sending readings to IRAS":
    'ਇਸ ਟੈਂਕ ਦਾ ਗੇਜ IRAS ਨੂੰ ਰੀਡਿੰਗ ਨਹੀਂ ਭੇਜ ਰਿਹਾ',
  '{f} total ({n} tanks)': 'ਕੁੱਲ {f} ({n} ਟੈਂਕ)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ਟੈਂਕ{n2} ਨੇ ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ ਦਿੱਤੀ ਅਤੇ {n3} ਗਿਣੇ ਨਹੀਂ ਗਏ',
  'Read at {t}': "{t} 'ਤੇ ਪੜ੍ਹਿਆ ਗਿਆ",
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ: IRAS ਦੀ ਆਖ਼ਰੀ ਰੀਡਿੰਗ {w} ਦੀ ਹੈ। ਉਸ ਤੋਂ ਬਾਅਦ ਪੰਪ ਦੇ ਆਟੋਮੇਸ਼ਨ ਤੋਂ ਕੋਈ ਨਵੀਂ ਰੀਡਿੰਗ ਨਹੀਂ ਆਈ, ਇਸ ਲਈ ਹੁਣ ਦਾ ਸਟਾਕ ਵੱਖਰਾ ਹੋ ਸਕਦਾ ਹੈ।',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'ਸਟਾਕ = ਟੈਂਕ ਵਿੱਚ ਬਾਲਣ, ਹੇਠਲੇ ਪਾਣੀ ਤੋਂ ਬਿਨਾਂ। IRAS ਹਰ 30 ਮਿੰਟ ਬਾਅਦ ਟੈਂਕ ਪੜ੍ਹਦਾ ਹੈ।',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    "IndianOil IRAS ਪੋਰਟਲ ਤੋਂ · ਤੁਹਾਡੀ ਬੇਨਤੀ 'ਤੇ MDG ਵੱਲੋਂ ਲਿਆਂਦਾ ਗਿਆ",
  'Tanker paper expired': 'ਟੈਂਕਰ ਦੇ ਕਾਗਜ਼ਾਤ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ',
  'Tanker papers running out': 'ਟੈਂਕਰ ਦੇ ਕਾਗਜ਼ਾਤ ਮੁੱਕਣ ਵਾਲੇ ਹਨ',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਜਲਦੀ ਨਵਾਂ ਕਰਵਾਓ। IndianOil Partners ਉੱਤੇ ਨਵੀਂ ਤਾਰੀਖ਼ ਆਉਣ ਤੋਂ ਅਗਲੇ ਦਿਨ ਅਸੀਂ ਉਸ ਨੂੰ ਵੇਖ ਲੈਂਦੇ ਹਾਂ।',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'ਕਿਰਪਾ ਕਰਕੇ ਸਮੇਂ ਸਿਰ ਨਵਾਂ ਕਰਵਾਓ। IndianOil Partners ਉੱਤੇ ਨਵੀਂ ਤਾਰੀਖ਼ ਆਉਣ ਤੋਂ ਅਗਲੇ ਦਿਨ ਅਸੀਂ ਉਸ ਨੂੰ ਵੇਖ ਲੈਂਦੇ ਹਾਂ।',
  'A DU OTP acknowledgement is waiting': 'ਇੱਕ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ ਉਡੀਕ ਵਿੱਚ ਹੈ',
  'Your {names} login is not working': 'ਤੁਹਾਡਾ {names} ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ',
  'Enter your {names} login': 'ਆਪਣਾ {names} ਲੌਗਇਨ ਭਰੋ',
  'Tanker receipt acknowledged': 'ਟੈਂਕਰ ਦੀ ਰਸੀਦ ਦੀ ਐਕਨਾਲੇਜਮੈਂਟ ਹੋ ਗਈ',
  'On the IndianOil portal, on your behalf': "IndianOil ਪੋਰਟਲ 'ਤੇ, ਤੁਹਾਡੇ ਵੱਲੋਂ",
  'Vehicle condition entered': 'ਗੱਡੀ ਦੀ ਹਾਲਤ ਦਰਜ ਕੀਤੀ ਗਈ',
  Acknowledged: 'ਐਕਨਾਲੇਜਮੈਂਟ ਹੋ ਗਈ',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ: ਪੋਰਟਲ ਵਿੱਚ ਘਾਟ ਵਿਖਾਈ ਦੇ ਰਹੀ ਹੈ। ਇਸ ਬਾਰੇ ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG ਟੀਮ ਨੇ ਇਹ ਐਕਨਾਲੇਜਮੈਂਟ ਤੁਹਾਡੇ ਵੱਲੋਂ ਦਰਜ ਕੀਤੀ ਹੈ।',
  'As confirmed by the IndianOil portal': 'IndianOil ਪੋਰਟਲ ਵੱਲੋਂ ਪੁਸ਼ਟੀ ਕੀਤੇ ਅਨੁਸਾਰ',
  'See the shortage details on the portal': "ਘਾਟ ਦਾ ਵੇਰਵਾ ਪੋਰਟਲ 'ਤੇ ਵੇਖੋ",
  'Short: {l} L': 'ਘਾਟ: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: ਕੁੱਲ ਘਾਟ {t} L · ਕਲੇਮ ਲਈ ਘਾਟ {c} L',
  '• Invoice {named}: acknowledged': '• ਇਨਵੌਇਸ {named}: ਐਕਨਾਲਿਜਮੈਂਟ ਹੋ ਗਈ',
  'Write this density in your register.': 'ਇਹ ਘਣਤਾ ਆਪਣੇ ਰਜਿਸਟਰ ਵਿੱਚ ਲਿਖੋ।',
  'From the IndianOil invoice': 'ਇੰਡੀਅਨ ਆਇਲ ਦੇ ਇਨਵੌਇਸ ਤੋਂ',
  'We have the density for tanker {truck}.': 'ਸਾਡੇ ਕੋਲ ਟੈਂਕਰ {truck} ਦੀ ਘਣਤਾ ਹੈ।',
  'We have the density for the new tanker.': 'ਸਾਡੇ ਕੋਲ ਨਵੇਂ ਟੈਂਕਰ ਦੀ ਘਣਤਾ ਹੈ।',
  'Daily check for water in the tanks': 'ਟੈਂਕਾਂ ਵਿੱਚ ਪਾਣੀ ਦੀ ਰੋਜ਼ਾਨਾ ਜਾਂਚ',
  '{r} of {t} windows recorded': '{t} ਵਿੱਚੋਂ {r} ਵਿੰਡੋ ਦਰਜ ਹੋਈਆਂ',
  'FOR THE DAY': 'ਦਿਨ ਲਈ',
  'Nothing missed so far': 'ਹੁਣ ਤੱਕ ਕੁਝ ਵੀ ਨਹੀਂ ਖੁੰਝਿਆ',
  'Nothing missed': 'ਕੁਝ ਵੀ ਨਹੀਂ ਖੁੰਝਿਆ',
  'Not stated': 'ਦੱਸਿਆ ਨਹੀਂ',
  'Round the clock': 'ਸਾਰਾ ਦਿਨ-ਰਾਤ',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} ਬਿਨਾਂ ਦਰਜ ਹੋਏ ਬੰਦ ਹੋ ਗਈਆਂ: {labels}। ਵਿੰਡੋ ਸਿਰਫ਼ ਉਦੋਂ ਭਰੀ ਜਾ ਸਕਦੀ ਹੈ ਜਦੋਂ ਘੜੀ ਉਸ ਦੇ ਅੰਦਰ ਹੋਵੇ, ਇਸ ਲਈ ਇਹ ਦੁਬਾਰਾ ਨਹੀਂ ਭਰੀਆਂ ਜਾ ਸਕਦੀਆਂ।',
  'Every window that has closed was recorded.': 'ਜਿੰਨੀਆਂ ਵਿੰਡੋ ਬੰਦ ਹੋ ਚੁੱਕੀਆਂ ਹਨ, ਸਭ ਦਰਜ ਹੋਈਆਂ।',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'ਇਹ ਦਿਨ ਹਾਲੇ ਚੱਲ ਰਿਹਾ ਹੈ — {enWindows} ਹਾਲੇ ਬੰਦ ਹੋਣੀਆਂ ਬਾਕੀ ਹਨ, ਇਸ ਲਈ ਉੱਪਰ ਦਾ ਅੰਕੜਾ ਅੰਤਿਮ ਨਹੀਂ ਹੈ।',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'ਆਖ਼ਰੀ ਕੋਸ਼ਿਸ਼ ਪੂਰੀ ਨਹੀਂ ਹੋਈ ({reason}), ਇਸ ਲਈ ਹੇਠਾਂ ਦਾ ਗ੍ਰਿਡ ਆਖ਼ਰੀ ਸਫਲ ਪੜ੍ਹਾਈ ਮੁਤਾਬਕ ਹੈ।',
  STATUS: 'ਸਥਿਤੀ',
  Recorded: 'ਦਰਜ ਹੋਇਆ',
  'Still open': 'ਹਾਲੇ ਖੁੱਲ੍ਹੀ',
  'None found': 'ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} ਦੀ ਪਾਣੀ ਜਾਂਚ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। {totalSlots} ਵਿੱਚੋਂ {recordedSlots} ਸਲਾਟ ਦਰਜ ਹੋਏ ਅਤੇ ਬਾਕੀ ਖੁੰਝ ਗਏ। ਕਿਰਪਾ ਕਰਕੇ ਰਿਪੋਰਟ ਖੋਲ੍ਹ ਕੇ ਵੇਖੋ ਕਿ ਕਿਹੜੇ।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} ਦੀ ਪਾਣੀ ਜਾਂਚ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। ਹੁਣ ਤੱਕ {totalSlots} ਵਿੱਚੋਂ {recordedSlots} ਸਲਾਟ ਦਰਜ ਹੋਏ ਹਨ।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} ਦੀ ਪਾਣੀ ਜਾਂਚ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ। {totalSlots} ਵਿੱਚੋਂ {recordedSlots} ਸਲਾਟ ਦਰਜ ਹੋਏ ਹਨ।',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'ਹੁਣ ਤੋਂ {n1} ਘੰਟੇ ਬਾਅਦ (ਇਹ {START_IN_MINUTES} ਮਿੰਟਾਂ ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਵੇਗਾ)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'ਆਧਾਰ ਨੰਬਰ ਵਿੱਚ 12 ਅੰਕ ਹੁੰਦੇ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਪੂਰਾ ਨੰਬਰ ਦੁਬਾਰਾ ਲਿਖੋ।',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ, ਜਿਵੇਂ 9876543210।',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'ਜਨਮ ਤਾਰੀਖ਼ 15/08/1990 ਵਾਂਗ ਲਿਖੋ, ਜਾਂ ਉੱਪਰੋਂ ਚੁਣੋ।',
  'Type the full e-mail, e.g. name@gmail.com.': 'ਪੂਰੀ ਈ-ਮੇਲ ਲਿਖੋ, ਜਿਵੇਂ ਕਿ name@gmail.com।',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'ਕੰਮ ਦੌਰਾਨ ਮੌਜੂਦ ਵਿਅਕਤੀ 18 ਸਾਲ ਜਾਂ ਇਸ ਤੋਂ ਵੱਡਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਜਨਮ ਤਾਰੀਖ਼ ਲਿਖੋ।',
  'That photo did not work ({n1}). Please send it again.':
    'ਉਹ ਫੋਟੋ ਨਹੀਂ ਚੱਲੀ ({n1})। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਭੇਜੋ।',
  'Work permit': 'ਵਰਕ ਪਰਮਿਟ',
  'Check the permit details': 'ਪਰਮਿਟ ਦੀ ਜਾਣਕਾਰੀ ਜਾਂਚੋ',
  'Permit {number} issued': 'ਪਰਮਿਟ {number} ਜਾਰੀ ਹੋ ਗਿਆ',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'ਇੰਜੀਨੀਅਰ ਦੀ ਕੰਪਨੀ ਦਾ ਵੈਂਡਰ ਕੋਡ ਭੇਜੋ (10 ਅੰਕਾਂ ਦਾ ਨੰਬਰ — ਇਹ ਇੰਜੀਨੀਅਰ ਕੋਲ ਹੁੰਦਾ ਹੈ)।',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS ਵਿੱਚ ਉਸ ਕੋਡ ਵਾਲੀ ਕੋਈ ਕੰਪਨੀ ਨਹੀਂ ਹੈ। ਇੰਜੀਨੀਅਰ ਤੋਂ ਦੁਬਾਰਾ ਪੁੱਛੋ ਅਤੇ ਭੇਜੋ।',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'ਇੰਜੀਨੀਅਰ ਕੀ ਕੰਮ ਕਰੇਗਾ? ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖੋ — ਜਿਵੇਂ "ਡਿਸਪੈਂਸਰ 2 ਦੀ ਮੁਰੰਮਤ"।',
  'Which of these is the work?': 'ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕੰਮ ਹੈ?',
  'Which complaint is this work for?': 'ਇਹ ਕੰਮ ਕਿਹੜੀ ਸ਼ਿਕਾਇਤ ਲਈ ਹੈ?',
  'Which engineer has come?': 'ਕਿਹੜਾ ਇੰਜੀਨੀਅਰ ਆਇਆ ਹੈ?',
  'Who from the pump will be present during the work?':
    'ਕੰਮ ਦੌਰਾਨ ਪੈਟਰੋਲ ਪੰਪ ਵੱਲੋਂ ਕੌਣ ਮੌਜੂਦ ਰਹੇਗਾ?',
  'Is there a work order number? Type it, or tap "None".':
    'ਕੀ ਵਰਕ ਆਰਡਰ ਨੰਬਰ ਹੈ? ਇਸ ਨੂੰ ਲਿਖੋ, ਜਾਂ "ਕੋਈ ਨਹੀਂ" ਦਬਾਓ।',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'ਇੰਜੀਨੀਅਰ ਦਾ ਅਥਾਰਟੀ ਪੱਤਰ ਅਸੀਂ ਬਣਾ ਕੇ ਜਮ੍ਹਾਂ ਕਰਦੇ ਹਾਂ — ਤੁਹਾਨੂੰ ਕਿਸੇ ਚੀਜ਼ ਉੱਤੇ ਦਸਤਖ਼ਤ ਨਹੀਂ ਕਰਨੇ। ਇਹ ਕਿਸ ਲੈਟਰਹੈੱਡ ਉੱਤੇ ਬਣੇ? (ਤੁਸੀਂ ਇੱਕ ਵਾਰ ਚੁਣਦੇ ਹੋ)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'ਆਪਣੇ ਲੈਟਰਹੈੱਡ ਦੇ ਇੱਕ ਖ਼ਾਲੀ ਕਾਗਜ਼ ਦੀ ਸਿੱਧੀ, ਸਾਫ਼ ਫੋਟੋ ਭੇਜੋ (ਪੂਰਾ ਪੰਨਾ)।',
  'Type the full name of the person who will be present.':
    'ਮੌਜੂਦ ਰਹਿਣ ਵਾਲੇ ਵਿਅਕਤੀ ਦਾ ਪੂਰਾ ਨਾਮ ਲਿਖੋ।',
  'Their mobile number?': 'ਉਨ੍ਹਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ?',
  'Their date of birth?': 'ਉਨ੍ਹਾਂ ਦੀ ਜਨਮ ਤਾਰੀਖ਼?',
  'Male or female?': 'ਪੁਰਸ਼ ਜਾਂ ਔਰਤ?',
  'Their e-mail?': 'ਉਨ੍ਹਾਂ ਦੀ ਈਮੇਲ?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'ਉਨ੍ਹਾਂ ਦਾ ਆਧਾਰ ਨੰਬਰ (12 ਅੰਕ)। ਇਹ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਨੂੰ SDMS ਉੱਤੇ ਜੋੜਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।',
  "Is the engineer's work finished?": 'ਕੀ ਇੰਜੀਨੀਅਰ ਦਾ ਕੰਮ ਪੂਰਾ ਹੋ ਗਿਆ ਹੈ?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'ਆਪਣੇ ਲੈਟਰਹੈੱਡ ਦੀ ਫੋਟੋ ਇੱਕ ਵਾਰ ਭੇਜੋ ਅਤੇ ਹਰ ਪੱਤਰ ਉਸੇ ਉੱਤੇ ਬਣਾਇਆ ਜਾਵੇਗਾ।',
  "{name}'s SDMS validity ended on {till}.": '{name} ਦੀ SDMS ਦੀ ਮਿਆਦ {till} ਨੂੰ ਖ਼ਤਮ ਹੋ ਗਈ।',
  'Show more names': 'ਹੋਰ ਨਾਮ ਵੇਖੋ',
  "Something else — I'll type it": 'ਕੁਝ ਹੋਰ — ਮੈਂ ਲਿਖਾਂਗਾ',
  'Not for a complaint': 'ਸ਼ਿਕਾਇਤ ਲਈ ਨਹੀਂ',
  '{name} — extend by 1 year': '{name} — 1 ਸਾਲ ਵਧਾਓ',
  'Someone else will be there': 'ਕੋਈ ਹੋਰ ਮੌਜੂਦ ਹੋਵੇਗਾ',
  Male: 'ਪੁਰਸ਼',
  Female: 'ਔਰਤ',
  "MDG's letterhead (with the pump's name and code)":
    'MDG ਦਾ ਲੈਟਰਹੈੱਡ (ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਨਾਮ ਅਤੇ ਕੋਡ ਨਾਲ)',
  "I'll send a photo of a blank letterhead sheet": 'ਮੈਂ ਖ਼ਾਲੀ ਲੈਟਰਹੈੱਡ ਕਾਗਜ਼ ਦੀ ਫੋਟੋ ਭੇਜਾਂਗਾ',
  'Yes, work is done': 'ਹਾਂ, ਕੰਮ ਹੋ ਗਿਆ',
  'Needs more time': 'ਹੋਰ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ',
  Company: 'ਕੰਪਨੀ',
  Engineer: 'ਇੰਜੀਨੀਅਰ',
  Work: 'ਕੰਮ',
  'From the pump': 'ਪੈਟਰੋਲ ਪੰਪ ਵੱਲੋਂ',
  'Work order': 'ਵਰਕ ਆਰਡਰ',
  'A few things are needed for the permit.': 'ਪਰਮਿਟ ਲਈ ਕੁਝ ਚੀਜ਼ਾਂ ਚਾਹੀਦੀਆਂ ਹਨ।',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS ਉੱਤੇ ਕੰਪਨੀ ਅਤੇ ਇਸ ਦੇ ਇੰਜੀਨੀਅਰ ਵੇਖ ਰਹੇ ਹਾਂ — ਇੱਕ-ਦੋ ਮਿੰਟ ਲੱਗਣਗੇ।',
  'If all is right, tap "Issue permit".': 'ਜੇ ਸਭ ਕੁਝ ਠੀਕ ਹੈ, ਤਾਂ "ਪਰਮਿਟ ਜਾਰੀ ਕਰੋ" ਦਬਾਓ।',
  'Issuing the permit on SDMS…': 'SDMS ਉੱਤੇ ਪਰਮਿਟ ਜਾਰੀ ਕਰ ਰਹੇ ਹਾਂ…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'ਪਰਮਿਟ {n} ਜਾਰੀ ਹੋ ਗਿਆ ਹੈ — {till} ਤੱਕ ਚੱਲੇਗਾ। PDF ਹੇਠਾਂ ਹੈ; ਇਹ ਇੰਜੀਨੀਅਰ ਨੂੰ ਵਿਖਾਓ।',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'ਇਹ ਇੱਕ ਟੈਸਟ ਸੀ: ਫਾਰਮ ਭਰਿਆ ਅਤੇ ਜਾਂਚਿਆ ਗਿਆ, ਪਰ SDMS ਉੱਤੇ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।',
  'The permit could not be issued. We are looking into it and will tell you.':
    'ਪਰਮਿਟ ਜਾਰੀ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ ਅਤੇ ਤੁਹਾਨੂੰ ਦੱਸਾਂਗੇ।',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'ਪਰਮਿਟ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਸੀ ਪਰ SDMS ਦਾ ਜਵਾਬ ਗੁਆਚ ਗਿਆ। ਟੀਮ ਜਾਂਚ ਕਰੇਗੀ — ਇਹ ਦੋ ਵਾਰ ਨਹੀਂ ਭੇਜਿਆ ਜਾਵੇਗਾ।',
  'Closing the permit on SDMS…': 'SDMS ਉੱਤੇ ਪਰਮਿਟ ਬੰਦ ਕਰ ਰਹੇ ਹਾਂ…',
  'Permit {n} is closed.': 'ਪਰਮਿਟ {n} ਬੰਦ ਹੋ ਗਿਆ ਹੈ।',
  'Okay, no permit was issued.': 'ਠੀਕ ਹੈ, ਕੋਈ ਪਰਮਿਟ ਜਾਰੀ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'ਤੁਹਾਡੇ ਹਾਂ ਕਹਿਣ ਦੇ 30 ਮਿੰਟਾਂ ਦੇ ਅੰਦਰ ਪਰਮਿਟ ਜਾਰੀ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਜੇ ਹਾਲੇ ਵੀ ਲੋੜ ਹੈ ਤਾਂ ਦੁਬਾਰਾ ਮੰਗੋ।',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'ਪਰਮਿਟ {n} ਦਾ ਸਮਾਂ ਖ਼ਤਮ ਹੋ ਗਿਆ ਹੈ। ਕੰਮ ਪੂਰਾ ਹੋਣ ਉੱਤੇ ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਬੰਦ ਕਰ ਦੇਵਾਂਗੇ।',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS ਉੱਤੇ ਪਰਮਿਟ ਬੰਦ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ — ਤੁਸੀਂ "ਹਾਂ, ਕੰਮ ਹੋ ਗਿਆ" ਦੁਬਾਰਾ ਦਬਾ ਸਕਦੇ ਹੋ।',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS ਨੇ ਕੰਪਨੀ ਦੀ ਜਾਣਕਾਰੀ ਨਹੀਂ ਦਿੱਤੀ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ — ਜੇ ਜ਼ਰੂਰੀ ਹੈ, ਤਾਂ ਪਰਮਿਟ SDMS ਉੱਤੇ ਆਪ ਜਾਰੀ ਕਰੋ।',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'ਇਸ ਕੰਪਨੀ ਦਾ ਕੋਈ ਵੀ ਇੰਜੀਨੀਅਰ ਇਸ ਵੇਲੇ SDMS ਉੱਤੇ ਮਿਆਦ ਵਿੱਚ ਨਹੀਂ ਹੈ। ਕੰਪਨੀ ਨੂੰ ਆਪਣਾ ਇੰਜੀਨੀਅਰ SDMS ਉੱਤੇ ਜੋੜਨਾ ਪਵੇਗਾ — ਸਾਨੂੰ ਵੀ ਦੱਸਿਆ ਗਿਆ ਹੈ।',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'ਇਹ ਤੁਹਾਡੀ ਹਰ ਸੇਵਾ ਲਈ ਇੱਕ ਛੋਟੀ ਵੀਡੀਓ ਹੈ, ਅਤੇ ਉਹ ਵਾਕ ਜੋ ਤੁਸੀਂ ਇਸ ਚੈਟ ਵਿੱਚ ਪੁੱਛਣ ਲਈ ਵਰਤ ਸਕਦੇ ਹੋ। ਇੱਕ ਵੇਖੋ ਤਾਂ ਤੁਹਾਨੂੰ ✓ ਮਿਲੇਗਾ।',
  'Your videos': 'ਤੁਹਾਡੀਆਂ ਵੀਡੀਓ',
  point: 'ਪੁਆਇੰਟ',
  diesel: 'ਡੀਜ਼ਲ',
  petrol: 'ਪੈਟਰੋਲ',
  "Filed by MDG's team on IndianOil's portal for you.":
    "MDG ਟੀਮ ਨੇ ਤੁਹਾਡੇ ਲਈ IndianOil ਦੇ ਪੋਰਟਲ 'ਤੇ ਜਮ੍ਹਾਂ ਕੀਤਾ।",
  'Photo is not shown here': 'ਫੋਟੋ ਇੱਥੇ ਨਹੀਂ ਵਿਖਾਈ ਗਈ',
  'Photo did not open': 'ਫੋਟੋ ਖੁੱਲ੍ਹੀ ਨਹੀਂ',
  'Open full screen': "ਪੂਰੀ ਸਕ੍ਰੀਨ 'ਤੇ ਖੋਲ੍ਹੋ",
  Copy: 'ਕਾਪੀ ਕਰੋ',
  Copied: 'ਕਾਪੀ ਹੋ ਗਿਆ',
  'Press and hold to copy': 'ਕਾਪੀ ਕਰਨ ਲਈ ਦਬਾ ਕੇ ਰੱਖੋ',
  New: 'ਨਵਾਂ',
  Notice: 'ਸੂਚਨਾ',
  Important: 'ਜ਼ਰੂਰੀ',
  'From MDG': 'MDG ਵੱਲੋਂ',
  'This one is important. Please read it all.': 'ਇਹ ਜ਼ਰੂਰੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਪੂਰਾ ਪੜ੍ਹੋ।',
  'opens in the browser': 'ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਖੁੱਲ੍ਹਦਾ ਹੈ',
  'Watch the video': 'ਵੀਡੀਓ ਵੇਖੋ',
  'Play the video: {title}': 'ਵੀਡੀਓ ਚਲਾਓ: {title}',
  'For outlets with {name}': '{name} ਵਾਲੇ ਪੈਟਰੋਲ ਪੰਪਾਂ ਲਈ',
  'Sent {when}': '{when} ਭੇਜਿਆ ਗਿਆ',
  'MDG has something important. Please read it.': 'MDG ਕੋਲ ਕੁਝ ਜ਼ਰੂਰੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਪੜ੍ਹੋ।',
  'A letter from MDG': 'MDG ਵੱਲੋਂ ਇੱਕ ਚਿੱਠੀ',
  'Not in this claim': 'ਇਸ ਕਲੇਮ ਵਿੱਚ ਨਹੀਂ',
  Dispensers: 'ਡਿਸਪੈਂਸਰ',
  'No reference shown by the portal.': 'ਪੋਰਟਲ ਵੱਲੋਂ ਕੋਈ ਹਵਾਲਾ ਨੰਬਰ ਨਹੀਂ ਦਿਖਾਇਆ ਗਿਆ।',
  Year: 'ਸਾਲ',
  'We filed your calibration subsidy claim for {fy}.':
    'ਅਸੀਂ {fy} ਲਈ ਤੁਹਾਡਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦਾ ਦਾਅਵਾ ਦਾਖ਼ਲ ਕੀਤਾ ਹੈ।',
  'In this claim': 'ਇਸ ਦਾਅਵੇ ਵਿੱਚ',
  'Deposit by {day}': '{day} ਤੱਕ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Amount to deposit': 'ਜਮ੍ਹਾਂ ਕਰਨ ਵਾਲੀ ਰਕਮ',
  'Deposit today': 'ਅੱਜ ਜਮ੍ਹਾਂ ਕਰੋ',
  Overdue: 'ਮਿਆਦ ਲੰਘ ਗਈ',
  'Deadline passed': 'ਅੰਤਿਮ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  'IndianOil holds your advance': 'IndianOil ਕੋਲ ਤੁਹਾਡੀ ਅਗਾਊਂ ਰਕਮ ਹੈ',
  'Nothing due': 'ਕੁਝ ਵੀ ਬਕਾਇਆ ਨਹੀਂ',
  'No dues': 'ਕੋਈ ਬਕਾਇਆ ਨਹੀਂ',
  'Nothing is due on your IndianOil account.': 'ਤੁਹਾਡੇ IndianOil ਖਾਤੇ ਵਿੱਚ ਕੁਝ ਵੀ ਬਕਾਇਆ ਨਹੀਂ ਹੈ।',
  'Due soon': 'ਜਲਦੀ ਦੇਣਾ ਹੈ',
  'To deposit': 'ਜਮ੍ਹਾਂ ਕਰਨਾ ਹੈ',
  Advance: 'ਅਗਾਊਂ ਰਕਮ',
  Settled: 'ਨਿਪਟਾਰਾ ਹੋ ਗਿਆ',
  'Deadline was {day}': 'ਅੰਤਿਮ ਤਾਰੀਖ਼ {day} ਸੀ',
  'Deadline was about {day}': 'ਅੰਤਿਮ ਤਾਰੀਖ਼ ਲਗਭਗ {day} ਸੀ',
  '{d} overdue': 'ਮਿਆਦ ਲੰਘੀ ਨੂੰ {d}',
  'At least {d} overdue': 'ਮਿਆਦ ਲੰਘੀ ਨੂੰ ਘੱਟੋ-ਘੱਟ {d}',
  'Covers {n} missed deadlines': 'ਇਸ ਵਿੱਚ {n} ਖੁੰਝੀਆਂ ਅੰਤਿਮ ਤਾਰੀਖ਼ਾਂ ਸ਼ਾਮਲ ਹਨ',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'ਇਸ ਵਿੱਚੋਂ: {n} ਸਭ ਤੋਂ ਪੁਰਾਣਾ ਬਕਾਇਆ ਹੈ, ਬਾਕੀ ਦੀ ਮਿਆਦ ਵੀ ਲੰਘ ਚੁੱਕੀ ਹੈ।',
  'Your payment may not be posted yet.': 'ਹੋ ਸਕਦਾ ਹੈ ਤੁਹਾਡਾ ਭੁਗਤਾਨ ਹਾਲੇ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ।',
  'by about {day}': 'ਲਗਭਗ {day} ਤੱਕ',
  'last day today': 'ਅੱਜ ਆਖ਼ਰੀ ਦਿਨ',
  'last day tomorrow': 'ਭਲਕੇ ਆਖ਼ਰੀ ਦਿਨ',
  '{d} left': '{d} ਬਾਕੀ',
  'Position as of {day}, not today.': '{day} ਦੀ ਸਥਿਤੀ, ਅੱਜ ਦੀ ਨਹੀਂ।',
  'Credit is locked': 'ਕ੍ਰੈਡਿਟ ਲੌਕ ਹੈ',
  'Pay for each purchase before loading. Call your sales officer.':
    'ਹਰ ਖ਼ਰੀਦ ਦਾ ਭੁਗਤਾਨ ਲੋਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਰੋ। ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨੂੰ ਫ਼ੋਨ ਕਰੋ।',
  'The review date, {day}, passed {d} ago.': 'ਰਿਵਿਊ ਦੀ ਤਾਰੀਖ਼, {day}, {d} ਪਹਿਲਾਂ ਲੰਘ ਚੁੱਕੀ ਹੈ।',
  Locked: 'ਲੌਕ',
  'This remaining amount cannot be used': 'ਇਹ ਬਚੀ ਹੋਈ ਰਕਮ ਵਰਤੀ ਨਹੀਂ ਜਾ ਸਕਦੀ',
  used: 'ਵਰਤਿਆ',
  'Used {p} percent of the limit': 'ਲਿਮਿਟ ਦਾ {p} ਪ੍ਰਤੀਸ਼ਤ ਵਰਤਿਆ',
  'Credit is locked, the limit cannot be used': 'ਕ੍ਰੈਡਿਟ ਲੌਕ ਹੈ, ਲਿਮਿਟ ਵਰਤੀ ਨਹੀਂ ਜਾ ਸਕਦੀ',
  'Used {n}': 'ਵਰਤਿਆ {n}',
  'Left {n}': 'ਬਾਕੀ {n}',
  'The limit is nearly full': 'ਲਿਮਿਟ ਲਗਭਗ ਪੂਰੀ ਹੋ ਗਈ ਹੈ',
  Limit: 'ਲਿਮਿਟ',
  Used: 'ਵਰਤਿਆ',
  Left: 'ਬਾਕੀ',
  'Form of limit': 'ਲਿਮਿਟ ਦੀ ਕਿਸਮ',
  'Open purchases': 'ਖੁੱਲ੍ਹੀਆਂ ਖ਼ਰੀਦਾਂ',
  'Bought {day}': '{day} ਨੂੰ ਖ਼ਰੀਦਿਆ',
  'deposit by {day}': '{day} ਤੱਕ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Credit review on {day} ({d})': 'ਕ੍ਰੈਡਿਟ ਰਿਵਿਊ {day} ਨੂੰ ({d})',
  'Credit review is today': 'ਕ੍ਰੈਡਿਟ ਰਿਵਿਊ ਅੱਜ ਹੈ',
  'More details: exact amounts': 'ਹੋਰ ਵੇਰਵੇ: ਸਹੀ ਰਕਮਾਂ',
  'Figures are up to {when}.': 'ਅੰਕੜੇ {when} ਤੱਕ ਦੇ ਹਨ।',
  'Later purchases and payments are not in it.':
    'ਇਸ ਤੋਂ ਬਾਅਦ ਦੀਆਂ ਖ਼ਰੀਦਾਂ ਅਤੇ ਭੁਗਤਾਨ ਇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ।',
  'Deposit it with IndianOil now.': 'ਇਹ IndianOil ਕੋਲ ਹੁਣੇ ਜਮ੍ਹਾਂ ਕਰੋ।',
  ' Credit is also locked.': ' ਕ੍ਰੈਡਿਟ ਵੀ ਲੌਕ ਹੈ।',
  'The deposit deadline passed': 'ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  '{n} to deposit by {day}': '{day} ਤੱਕ {n} ਜਮ੍ਹਾਂ ਕਰਨੇ ਹਨ',
  '{n} to deposit': '{n} ਜਮ੍ਹਾਂ ਕਰਨੇ ਹਨ',
  '{n} to deposit today': 'ਅੱਜ {n} ਜਮ੍ਹਾਂ ਕਰਨੇ ਹਨ',
  '{n} overdue': '{n} ਦੀ ਮਿਆਦ ਲੰਘ ਚੁੱਕੀ ਹੈ',
  '{n}: deadline passed': '{n}: ਅੰਤਿਮ ਤਾਰੀਖ਼ ਲੰਘ ਗਈ',
  'Payment may not be posted': 'ਭੁਗਤਾਨ ਸ਼ਾਇਦ ਦਰਜ ਨਾ ਹੋਇਆ ਹੋਵੇ',
  'IndianOil holds it for you': 'IndianOil ਕੋਲ ਇਹ ਤੁਹਾਡੇ ਲਈ ਹੈ',
  'Limit left {n}': 'ਲਿਮਿਟ ਬਾਕੀ {n}',
  'Credit locked': 'ਕ੍ਰੈਡਿਟ ਲੌਕ',
  'As of {day}': '{day} ਦੀ ਸਥਿਤੀ',
  'Position as of {when}': '{when} ਦੀ ਸਥਿਤੀ',
  'Already there': 'ਪਹਿਲਾਂ ਤੋਂ ਮੌਜੂਦ',
  'Safety declaration': 'ਸੁਰੱਖਿਆ ਘੋਸ਼ਣਾ',
  'Washroom declaration': 'ਵਾਸ਼ਰੂਮ ਘੋਸ਼ਣਾ',
  'Last 14 days': 'ਪਿਛਲੇ 14 ਦਿਨ',
  Filed: 'ਦਾਖ਼ਲ ਕੀਤਾ',
  'No filing': 'ਦਾਖ਼ਲ ਨਹੀਂ ਕੀਤਾ',
  'This report': 'ਇਹ ਰਿਪੋਰਟ',
  'Outside photo': 'ਬਾਹਰ ਦੀ ਫੋਟੋ',
  'Inside photo': 'ਅੰਦਰ ਦੀ ਫੋਟੋ',
  'Same photos as last time': 'ਪਿਛਲੀ ਵਾਰ ਵਾਲੀਆਂ ਹੀ ਫੋਟੋਆਂ',
  'The photos for this one are not kept here.': 'ਇਸ ਦੀਆਂ ਫੋਟੋਆਂ ਇੱਥੇ ਨਹੀਂ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ।',
  "This was already on IndianOil's portal. MDG did not file it.":
    'ਇਹ ਪਹਿਲਾਂ ਹੀ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਸੀ। MDG ਨੇ ਇਹ ਦਾਖ਼ਲ ਨਹੀਂ ਕੀਤਾ।',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} ਦੀ ਸੁਰੱਖਿਆ ਘੋਸ਼ਣਾ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਹੈ।',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} ਦੀ ਵਾਸ਼ਰੂਮ ਘੋਸ਼ਣਾ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਹੈ।',
  'It was for {forDay}. It went in on {filed}.': 'ਇਹ {forDay} ਲਈ ਸੀ। ਇਹ {filed} ਨੂੰ ਦਾਖ਼ਲ ਹੋਇਆ।',
  'Filed every day.': 'ਹਰ ਰੋਜ਼ ਦਾਖ਼ਲ ਕੀਤਾ।',
  'Filed every {days} days.': 'ਹਰ {days} ਦਿਨਾਂ ਬਾਅਦ ਦਾਖ਼ਲ ਕੀਤਾ।',
  'Filed {filed}.': 'ਦਾਖ਼ਲ ਕੀਤਾ {filed}।',
  'Already on the portal, {fmtDay}': 'ਪੋਰਟਲ ਉੱਤੇ ਪਹਿਲਾਂ ਹੀ, {fmtDay}',
  '{streak} days in a row': 'ਲਗਾਤਾਰ {streak} ਦਿਨ',
  'Before this: {fmtDay}': 'ਇਸ ਤੋਂ ਪਹਿਲਾਂ: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} ਪੋਰਟਲ ਉੱਤੇ ਪਹਿਲਾਂ ਹੀ ਸੀ, {d}',
  '{n} filed, {d}': '{n} ਦਾਖ਼ਲ ਕੀਤੇ, {d}',
  "Filed by MDG's team on IndianOil's portal.":
    'MDG ਦੀ ਟੀਮ ਵੱਲੋਂ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਕੀਤਾ ਗਿਆ।',
  Sold: 'ਵਿਕਿਆ',
  'Stock this morning': 'ਅੱਜ ਸਵੇਰ ਦਾ ਸਟਾਕ',
  Received: 'ਪ੍ਰਾਪਤ ਹੋਇਆ',
  'Not worked out yet': 'ਹਾਲੇ ਹਿਸਾਬ ਨਹੀਂ ਲਗਾਇਆ ਗਿਆ',
  'Not enough weeks to compare yet': 'ਤੁਲਨਾ ਲਈ ਹਾਲੇ ਹਫ਼ਤੇ ਕਾਫ਼ੀ ਨਹੀਂ ਹਨ',
  'from the portal record': 'ਪੋਰਟਲ ਦੇ ਰਿਕਾਰਡ ਤੋਂ',
  'entered by hand': 'ਹੱਥੀਂ ਭਰਿਆ ਗਿਆ',
  'worked out from the tank dip': 'ਟੈਂਕ ਡਿਪ ਤੋਂ ਹਿਸਾਬ ਲਗਾਇਆ ਗਿਆ',
  'by hand': 'ਹੱਥੀਂ',
  'from dip': 'ਡਿਪ ਤੋਂ',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ਇਹ ਸੁਧਾਰੀ ਹੋਈ ਕਾਪੀ ਹੈ। ਪਹਿਲੀ ਕਾਪੀ ਦੀ ਥਾਂ ਇਹ ਵਰਤੋ।',
  'Jump to a fuel': 'ਕਿਸੇ ਬਾਲਣ ਉੱਤੇ ਜਾਓ',
  'Scroll sideways to see all columns': 'ਸਾਰੇ ਕਾਲਮ ਵੇਖਣ ਲਈ ਪਾਸੇ ਵੱਲ ਸਕ੍ਰੋਲ ਕਰੋ',
  Date: 'ਤਾਰੀਖ਼',
  Dip: 'ਡਿਪ',
  Water: 'ਪਾਣੀ',
  'Opening stock': 'ਸ਼ੁਰੂਆਤੀ ਸਟਾਕ',
  'Total stock': 'ਕੁੱਲ ਸਟਾਕ',
  Testing: 'ਟੈਸਟਿੰਗ',
  Sales: 'ਵਿਕਰੀ',
  'This month': 'ਇਹ ਮਹੀਨਾ',
  Remarks: 'ਟਿੱਪਣੀਆਂ',
  'Report day': 'ਰਿਪੋਰਟ ਦਾ ਦਿਨ',
  'Open day': 'ਖੁੱਲ੍ਹਾ ਦਿਨ',
  'New month': 'ਨਵਾਂ ਮਹੀਨਾ',
  'Sales for the open day are worked out on the next reading.':
    'ਖੁੱਲ੍ਹੇ ਦਿਨ ਦੀ ਵਿਕਰੀ ਦਾ ਹਿਸਾਬ ਅਗਲੀ ਰੀਡਿੰਗ ਉੱਤੇ ਲਗਾਇਆ ਜਾਂਦਾ ਹੈ।',
  'More details': 'ਹੋਰ ਵੇਰਵੇ',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'ਪ੍ਰਾਪਤ ਹੋਇਆ: "ਹੱਥੀਂ" ਦਾ ਮਤਲਬ ਹੈ ਕਿਸੇ ਨੇ ਇਹ ਟਾਈਪ ਕੀਤਾ ਹੈ। "ਡਿਪ ਤੋਂ" ਦਾ ਮਤਲਬ ਹੈ ਅਸੀਂ ਟੈਂਕ ਡਿਪ ਤੋਂ ਹਿਸਾਬ ਲਗਾਇਆ ਹੈ। ਬਾਕੀ ਸਭ ਕੁਝ ਪੋਰਟਲ ਦੇ ਰਿਕਾਰਡ ਤੋਂ ਹੈ।',
  'T4 means tank 4.': 'T4 ਦਾ ਮਤਲਬ ਹੈ ਟੈਂਕ 4।',
  'Remarks are shown as they were typed.':
    'ਟਿੱਪਣੀਆਂ ਉਸੇ ਤਰ੍ਹਾਂ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ ਜਿਵੇਂ ਟਾਈਪ ਕੀਤੀਆਂ ਗਈਆਂ ਸਨ।',
  'Retired nozzles (meter stopped)': 'ਬੰਦ ਕੀਤੀਆਂ ਨੋਜ਼ਲਾਂ (ਮੀਟਰ ਰੁਕ ਗਿਆ)',
  'as of': 'ਅਨੁਸਾਰ',
  'Water dip': 'ਪਾਣੀ ਦਾ ਡਿਪ',
  Stock: 'ਸਟਾਕ',
  Receipt: 'ਰਸੀਦ',
  'Opening meter reading': 'ਸ਼ੁਰੂ ਦੀ ਮੀਟਰ ਰੀਡਿੰਗ',
  'Cumulative sales': 'ਕੁੱਲ ਜੋੜੀ ਵਿਕਰੀ',
  Today: 'ਅੱਜ',
  'XP95 petrol': 'XP95 ਪੈਟਰੋਲ',
  'XG diesel': 'XG ਡੀਜ਼ਲ',
  Short: 'ਘੱਟ',
  Over: 'ਵੱਧ',
  'Within limit': 'ਹੱਦ ਦੇ ਅੰਦਰ',
  'Not counted yet': 'ਹਾਲੇ ਗਿਣਿਆ ਨਹੀਂ ਗਿਆ',
  'Counting starts after the inspection': 'ਗਿਣਤੀ ਨਿਰੀਖਣ ਤੋਂ ਬਾਅਦ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'ਇਹ ਦਿਨ ਪਹਿਲੇ ਨਿਰੀਖਣ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਹੈ, ਇਸ ਲਈ ਪਰਖਣ ਲਈ ਕੋਈ ਸਟਾਕ ਵੈਰੀਏਸ਼ਨ ਨਹੀਂ ਹੈ। ਅੰਕੜੇ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਲਈ ਹਨ।',
  'You may be asked to explain': 'ਤੁਹਾਨੂੰ ਸਫ਼ਾਈ ਦੇਣ ਲਈ ਕਿਹਾ ਜਾ ਸਕਦਾ ਹੈ',
  'Sales can be stopped': 'ਵਿਕਰੀ ਬੰਦ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ',
  Variation: 'ਵੈਰੀਏਸ਼ਨ',
  'Permissible variation': 'ਮਨਜ਼ੂਰ ਵੈਰੀਏਸ਼ਨ',
  'Beyond the limit': 'ਹੱਦ ਤੋਂ ਬਾਹਰ',
  'The evaporation allowance counts only when stock is short.':
    'ਭਾਫ਼ ਬਣ ਕੇ ਉੱਡਣ ਦੀ ਗੁੰਜਾਇਸ਼ ਸਿਰਫ਼ ਉਦੋਂ ਗਿਣੀ ਜਾਂਦੀ ਹੈ ਜਦੋਂ ਸਟਾਕ ਘੱਟ ਹੋਵੇ।',
  'What to do': 'ਕੀ ਕਰਨਾ ਹੈ',
  'How we worked this out': 'ਅਸੀਂ ਇਹ ਹਿਸਾਬ ਕਿਵੇਂ ਲਗਾਇਆ',
  'Meter sales': 'ਮੀਟਰ ਦੀ ਵਿਕਰੀ',
  'Sales after testing': 'ਟੈਸਟਿੰਗ ਤੋਂ ਬਾਅਦ ਦੀ ਵਿਕਰੀ',
  'Total stock (book)': 'ਕੁੱਲ ਸਟਾਕ (ਕਿਤਾਬ ਅਨੁਸਾਰ)',
  'Stock by dip': 'ਡਿਪ ਅਨੁਸਾਰ ਸਟਾਕ',
  'Sales by dip': 'ਡਿਪ ਅਨੁਸਾਰ ਵਿਕਰੀ',
  'This is a corrected copy.': 'ਇਹ ਸੁਧਾਰੀ ਹੋਈ ਕਾਪੀ ਹੈ।',
  'Daily sales sheet': 'ਰੋਜ਼ ਦੀ ਵਿਕਰੀ ਸ਼ੀਟ',
  'E-calibration': 'ਈ-ਕੈਲੀਬ੍ਰੇਸ਼ਨ',
  'Pulsar repair': 'ਪਲਸਰ ਦੀ ਮੁਰੰਮਤ',
  'Part replaced': 'ਪੁਰਜ਼ਾ ਬਦਲਿਆ ਗਿਆ',
  'Other reason': 'ਹੋਰ ਕਾਰਨ',
  'Supply is stopped': 'ਸਪਲਾਈ ਬੰਦ ਹੈ',
  'Supply may stop if this waits': 'ਜੇ ਇਹ ਰੁਕਿਆ ਰਿਹਾ ਤਾਂ ਸਪਲਾਈ ਬੰਦ ਹੋ ਸਕਦੀ ਹੈ',
  'We are checking the supply': 'ਅਸੀਂ ਸਪਲਾਈ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ',
  Submitted: 'ਸਬਮਿਟ ਕੀਤਾ ਗਿਆ',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ਇੱਕ ਡਿਸਪੈਂਸਰ ਖੋਲ੍ਹਿਆ ਗਿਆ ਜਾਂ ਦੁਬਾਰਾ ਜਾਂਚਿਆ ਗਿਆ। IndianOil ਤੁਹਾਡੇ ਤੋਂ ਇੱਕ ਕਾਗਜ਼ ਮੰਗਦਾ ਹੈ।',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'ਅਸੀਂ ਇਹ IndianOil ਨੂੰ ਸਬਮਿਟ ਕੀਤਾ{n1}। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  '1 dispenser': '1 ਡਿਸਪੈਂਸਰ',
  '{n} dispensers': '{n} ਡਿਸਪੈਂਸਰ',
  'Serial {s}': 'ਸੀਰੀਅਲ {s}',
  Nozzles: 'ਨੋਜ਼ਲਾਂ',
  'Nozzle {n}': 'ਨੋਜ਼ਲ {n}',
  'Date: {d}': 'ਤਾਰੀਖ਼: {d}',
  'On the portal': "ਪੋਰਟਲ 'ਤੇ",
  'and 1 more dispenser': 'ਅਤੇ 1 ਹੋਰ ਡਿਸਪੈਂਸਰ',
  'and {n} more dispensers': 'ਅਤੇ {n} ਹੋਰ ਡਿਸਪੈਂਸਰ',
  '1 more entry is in the chat': '1 ਹੋਰ ਐਂਟਰੀ ਚੈਟ ਵਿੱਚ ਹੈ',
  '{n} more entries are in the chat': '{n} ਹੋਰ ਐਂਟਰੀਆਂ ਚੈਟ ਵਿੱਚ ਹਨ',
  'What we need from you': 'ਸਾਨੂੰ ਤੁਹਾਡੇ ਤੋਂ ਕੀ ਚਾਹੀਦਾ ਹੈ',
  'Why it was opened': 'ਇਹ ਕਿਉਂ ਖੋਲ੍ਹਿਆ ਗਿਆ',
  'Calibration certificate': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ',
  'Service report': 'ਸਰਵਿਸ ਰਿਪੋਰਟ',
  'A short remark': 'ਇੱਕ ਛੋਟੀ ਟਿੱਪਣੀ',
  'A PDF or a photo is fine.': 'PDF ਜਾਂ ਫੋਟੋ ਚੱਲੇਗੀ।',
  'Papers sent': 'ਕਾਗਜ਼ਾਤ ਭੇਜ ਦਿੱਤੇ',
  Sent: 'ਭੇਜ ਦਿੱਤਾ',
  'Not sent': 'ਨਹੀਂ ਭੇਜਿਆ',
  'Another paper': 'ਇੱਕ ਹੋਰ ਕਾਗਜ਼',
  Reason: 'ਕਾਰਨ',
  'VC number: {n}': 'VC ਨੰਬਰ: {n}',
  'Calibration date: {d}': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦੀ ਤਾਰੀਖ਼: {d}',
  'Read from the portal {when}': 'ਪੋਰਟਲ ਤੋਂ {when} ਪੜ੍ਹਿਆ ਗਿਆ',
  'Submitted {when}': '{when} ਸਬਮਿਟ ਕੀਤਾ ਗਿਆ',
  'This message has no list of dispensers.': 'ਇਸ ਮੈਸੇਜ ਵਿੱਚ ਡਿਸਪੈਂਸਰਾਂ ਦੀ ਸੂਚੀ ਨਹੀਂ ਹੈ।',
  'Supply is stopped: {n} {n2} a paper': 'ਸਪਲਾਈ ਬੰਦ ਹੈ: {n} {n2} ਇੱਕ ਕਾਗਜ਼',
  '{n} {n2} a paper from you': '{n} {n2} ਤੁਹਾਡੇ ਤੋਂ ਇੱਕ ਕਾਗਜ਼',
  'DU OTP filed: {n} {n2}': 'DU OTP ਦਾਖ਼ਲ ਕੀਤਾ: {n} {n2}',
  'A dispenser paper is needed': 'ਡਿਸਪੈਂਸਰ ਦਾ ਕਾਗਜ਼ ਚਾਹੀਦਾ ਹੈ',
  'DU OTP filed': 'DU OTP ਜਮ੍ਹਾਂ ਕੀਤਾ ਗਿਆ',
  'Open the DU OTP work': 'DU OTP ਦਾ ਕੰਮ ਖੋਲ੍ਹੋ',
  'Saved, not confirmed': 'ਸੇਵ ਹੋਇਆ, ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ',
  'Not done': 'ਨਹੀਂ ਹੋਇਆ',
  'Audit {no}': 'ਆਡਿਟ {no}',
  'No audit is open right now.': 'ਇਸ ਵੇਲੇ ਕੋਈ ਆਡਿਟ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।',
  'Audit checklist': 'ਆਡਿਟ ਚੈੱਕਲਿਸਟ',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'ਅਸੀਂ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ {fmtPoints} ਨੂੰ ਪੂਰਾ ਕਰ ਦਿੱਤਾ ਹੈ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰ ਦਿੱਤਾ ਹੈ।',
  'Nothing was open to do.': 'ਕਰਨ ਲਈ ਕੁਝ ਵੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਸੀ।',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'ਅਸੀਂ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਏ। ਪੁਆਇੰਟ ਸੇਵ ਹੋ ਗਏ ਹਨ ਪਰ ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil ਦੇ ਪੋਰਟਲ ਨੇ ਲੌਗਇਨ ਨਹੀਂ ਮੰਨਿਆ, ਇਸ ਲਈ ਕੁਝ ਵੀ ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੋਇਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'The audit did not go through. We are looking into it.':
    'ਆਡਿਟ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'Still open on the portal: {fmtPoints}': 'ਪੋਰਟਲ ਉੱਤੇ ਹਾਲੇ ਵੀ ਖੁੱਲ੍ਹਾ: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ ਜਮ੍ਹਾਂ ਕੀਤਾ ਗਿਆ: {fmtPoints}',
  'Electrical audit: nothing was open': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ: ਕੁਝ ਵੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਸੀ',
  'Electrical audit stopped part-way{n1}': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਿਆ{n1}',
  'Electrical audit did not go through': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ',
  'The audit stopped part-way': 'ਆਡਿਟ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਿਆ',
  'The audit did not go through': 'ਆਡਿਟ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ',
  'We are looking into it. You do not need to do anything yet.':
    'ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ। ਤੁਹਾਨੂੰ ਹਾਲੇ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।',
  'Order placed': 'ਆਰਡਰ ਦਿੱਤਾ ਗਿਆ',
  'Tanker assigned': 'ਟੈਂਕਰ ਤੈਅ ਹੋ ਗਿਆ',
  Loaded: 'ਲੋਡ ਹੋ ਗਿਆ',
  Delivered: 'ਡਿਲੀਵਰ ਹੋ ਗਿਆ',
  Closed: 'ਬੰਦ',
  'Order journey': 'ਆਰਡਰ ਦਾ ਸਫ਼ਰ',
  'Step {i} of 4': '4 ਵਿੱਚੋਂ ਕਦਮ {i}',
  current: 'ਚੱਲ ਰਿਹਾ',
  done: 'ਹੋ ਗਿਆ',
  'not yet': 'ਹਾਲੇ ਨਹੀਂ',
  'This order did not go further': 'ਇਹ ਆਰਡਰ ਅੱਗੇ ਨਹੀਂ ਵਧਿਆ',
  'Placing the order': 'ਆਰਡਰ ਦਿੱਤਾ ਜਾ ਰਿਹਾ ਹੈ',
  'Tanker on the way': 'ਟੈਂਕਰ ਰਸਤੇ ਵਿੱਚ',
  'Order closed': 'ਆਰਡਰ ਬੰਦ',
  'Order not taken': 'ਆਰਡਰ ਨਹੀਂ ਲਿਆ ਗਿਆ',
  'Order cancelled': 'ਆਰਡਰ ਰੱਦ ਕੀਤਾ ਗਿਆ',
  'Order not placed': 'ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  '{n} orders': '{n} ਆਰਡਰ',
  '1 order': '1 ਆਰਡਰ',
  'Tanker number': 'ਟੈਂਕਰ ਨੰਬਰ',
  'Tanker not assigned yet': 'ਟੈਂਕਰ ਹਾਲੇ ਤੈਅ ਨਹੀਂ ਹੋਇਆ',
  'Earlier tanker': 'ਪਹਿਲਾਂ ਵਾਲਾ ਟੈਂਕਰ',
  'Delivery day': 'ਡਿਲੀਵਰੀ ਦਾ ਦਿਨ',
  Shipment: 'ਖੇਪ',
  'Order number': 'ਆਰਡਰ ਨੰਬਰ',
  'MDG placed this for you': 'ਇਹ ਆਰਡਰ MDG ਨੇ ਤੁਹਾਡੇ ਲਈ ਦਿੱਤਾ',
  'Placed by you': 'ਤੁਹਾਡੇ ਵੱਲੋਂ ਦਿੱਤਾ ਗਿਆ',
  'Order source': 'ਆਰਡਰ ਦਾ ਸਰੋਤ',
  'Seen on the portal just now.': 'ਹੁਣੇ ਪੋਰਟਲ ਉੱਤੇ ਵੇਖਿਆ ਗਿਆ।',
  'Total {kl}': 'ਕੁੱਲ {kl}',
  'KL not shown': 'KL ਨਹੀਂ ਦਿਸ ਰਿਹਾ',
  'As of {when}': '{when} ਮੁਤਾਬਕ',
  Status: 'ਸਥਿਤੀ',
  'Not taken': 'ਨਹੀਂ ਲਿਆ ਗਿਆ',
  'Not sure': 'ਪੱਕਾ ਨਹੀਂ',
  'Not placed': 'ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  Cancelled: 'ਰੱਦ ਕੀਤਾ ਗਿਆ',
  Cancelling: 'ਰੱਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
  'Not run': 'ਚਲਾਇਆ ਨਹੀਂ ਗਿਆ',
  'No tanker yet': 'ਹਾਲੇ ਕੋਈ ਟੈਂਕਰ ਨਹੀਂ',
  Lapsed: 'ਮਿਆਦ ਪੁੱਗ ਗਈ',
  'Tanker changed': 'ਟੈਂਕਰ ਬਦਲਿਆ ਗਿਆ',
  'Tanker details': 'ਟੈਂਕਰ ਦੀ ਜਾਣਕਾਰੀ',
  'Maybe a repeat': 'ਸ਼ਾਇਦ ਦੁਬਾਰਾ ਹੈ',
  'Taking longer': 'ਵੱਧ ਸਮਾਂ ਲੱਗ ਰਿਹਾ',
  'Open orders': 'ਖੁੱਲ੍ਹੇ ਆਰਡਰ',
  'Not following': 'ਨਜ਼ਰ ਨਹੀਂ ਰੱਖ ਰਹੇ',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦੇ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਟੈਂਕਰ ਤੈਅ ਹੁੰਦੇ ਹੀ ਅਸੀਂ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ।',
  'IndianOil did not take your fuel order.': 'IndianOil ਨੇ ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਲਿਆ।',
  'We could not confirm that the order went through. Please check the portal.':
    'ਅਸੀਂ ਇਸ ਗੱਲ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰ ਸਕੇ ਕਿ ਆਰਡਰ ਲੱਗ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਵੇਖੋ।',
  'Your fuel order was not placed.': 'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'ਤੁਹਾਡਾ ਟੈਂਕਰ ਤੈਅ ਹੋ ਗਿਆ ਹੈ: {tt}। ਡਿਲੀਵਰੀ {day}।',
  'Your tanker is assigned: {tt}.': 'ਤੁਹਾਡਾ ਟੈਂਕਰ ਤੈਅ ਹੋ ਗਿਆ ਹੈ: {tt}।',
  'Your tanker {tt} was assigned earlier.': 'ਤੁਹਾਡਾ ਟੈਂਕਰ {tt} ਪਹਿਲਾਂ ਹੀ ਤੈਅ ਹੋ ਗਿਆ ਸੀ।',
  'Your tanker is assigned.': 'ਤੁਹਾਡਾ ਟੈਂਕਰ ਤੈਅ ਹੋ ਗਿਆ ਹੈ।',
  'Your fuel order is cancelled.': 'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਰੱਦ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'Your fuel order is being cancelled.': 'ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਰੱਦ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ।',
  'The portal did not let us cancel. The order is still on.':
    'ਪੋਰਟਲ ਨੇ ਸਾਨੂੰ ਰੱਦ ਨਹੀਂ ਕਰਨ ਦਿੱਤਾ। ਆਰਡਰ ਹਾਲੇ ਵੀ ਚੱਲ ਰਿਹਾ ਹੈ।',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ਅਸੀਂ ਇਸ ਗੱਲ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰ ਸਕੇ ਕਿ ਆਰਡਰ ਰੱਦ ਹੋ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਵੇਖੋ।',
  'The order was not cancelled.': 'ਆਰਡਰ ਰੱਦ ਨਹੀਂ ਹੋਇਆ।',
  'The order had already run out of time.': 'ਆਰਡਰ ਦਾ ਸਮਾਂ ਪਹਿਲਾਂ ਹੀ ਲੰਘ ਚੁੱਕਾ ਸੀ।',
  'IndianOil has not run this order.': 'IndianOil ਨੇ ਇਹ ਆਰਡਰ ਚਲਾਇਆ ਨਹੀਂ ਹੈ।',
  'No tanker has been assigned to this order by the afternoon.':
    'ਦੁਪਹਿਰ ਤੱਕ ਇਸ ਆਰਡਰ ਲਈ ਕੋਈ ਟੈਂਕਰ ਤੈਅ ਨਹੀਂ ਹੋਇਆ।',
  'The order ran out of time without IndianOil running it.':
    'ਆਰਡਰ ਦਾ ਸਮਾਂ ਲੰਘ ਗਿਆ ਅਤੇ IndianOil ਨੇ ਇਸ ਨੂੰ ਚਲਾਇਆ ਨਹੀਂ।',
  'This order is closed on the portal.': 'ਇਹ ਆਰਡਰ ਪੋਰਟਲ ਉੱਤੇ ਬੰਦ ਹੈ।',
  'Your tanker has changed. The new tanker is {tt}.':
    'ਤੁਹਾਡਾ ਟੈਂਕਰ ਬਦਲ ਗਿਆ ਹੈ। ਨਵਾਂ ਟੈਂਕਰ {tt} ਹੈ।',
  'Your tanker has changed.': 'ਤੁਹਾਡਾ ਟੈਂਕਰ ਬਦਲ ਗਿਆ ਹੈ।',
  'Tanker details added: {tt}.': 'ਟੈਂਕਰ ਦੀ ਜਾਣਕਾਰੀ ਜੋੜੀ ਗਈ: {tt}।',
  'Tanker details added.': 'ਟੈਂਕਰ ਦੀ ਜਾਣਕਾਰੀ ਜੋੜੀ ਗਈ।',
  'This looks like the same order as {other}.': 'ਇਹ {other} ਵਾਲਾ ਹੀ ਆਰਡਰ ਲੱਗਦਾ ਹੈ।',
  'This looks like the same order as another one.': 'ਇਹ ਕਿਸੇ ਹੋਰ ਆਰਡਰ ਵਾਲਾ ਹੀ ਆਰਡਰ ਲੱਗਦਾ ਹੈ।',
  'Placing your order is taking longer than usual.':
    'ਤੁਹਾਡਾ ਆਰਡਰ ਦੇਣ ਵਿੱਚ ਆਮ ਨਾਲੋਂ ਵੱਧ ਸਮਾਂ ਲੱਗ ਰਿਹਾ ਹੈ।',
  'We are not able to follow this order.': 'ਅਸੀਂ ਇਸ ਆਰਡਰ ਉੱਤੇ ਨਜ਼ਰ ਨਹੀਂ ਰੱਖ ਸਕਦੇ।',
  'Your open fuel orders as of {when}.': '{when} ਮੁਤਾਬਕ ਤੁਹਾਡੇ ਖੁੱਲ੍ਹੇ ਬਾਲਣ ਦੇ ਆਰਡਰ।',
  'You have no open fuel orders right now.': 'ਇਸ ਵੇਲੇ ਤੁਹਾਡਾ ਕੋਈ ਬਾਲਣ ਦਾ ਆਰਡਰ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।',
  'Next check {when}': 'ਅਗਲੀ ਜਾਂਚ {when}',
  'Short by {n}': '{n} ਦੀ ਕਮੀ',
  'Your credit limit was not enough for this order.':
    'ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ ਇਸ ਆਰਡਰ ਲਈ ਕਾਫ਼ੀ ਨਹੀਂ ਸੀ।',
  'Your credit position ({when})': 'ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਸਥਿਤੀ ({when})',
  'To deposit {n}': 'ਜਮ੍ਹਾਂ ਕਰਨ ਲਈ {n}',
  'To deposit {n} by {day}': '{day} ਤੱਕ ਜਮ੍ਹਾਂ ਕਰਨ ਲਈ {n}',
  'Overdue {n}': 'ਮਿਆਦ ਲੰਘ ਚੁੱਕਾ ਬਕਾਇਆ {n}',
  'IndianOil holds your advance {n}': 'IndianOil ਕੋਲ ਤੁਹਾਡੀ ਅਗਾਊਂ ਰਕਮ {n} ਹੈ',
  'Your usual tanker size is {kl}.': 'ਤੁਹਾਡੇ ਟੈਂਕਰ ਦਾ ਆਮ ਆਕਾਰ {kl} ਹੈ।',
  'We could not sign in to IndianOil, so the order was not placed.':
    'ਅਸੀਂ IndianOil ਵਿੱਚ ਲੌਗਇਨ ਨਹੀਂ ਕਰ ਸਕੇ, ਇਸ ਲਈ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ।',
  'The order ran out of time.': 'ਆਰਡਰ ਦਾ ਸਮਾਂ ਲੰਘ ਗਿਆ।',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil ਦੀ ਸਾਈਟ ਨੇ ਜਾਂਚ ਮੰਗੀ। ਅਸੀਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।',
  'We are waiting a little before trying again.':
    'ਅਸੀਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਥੋੜ੍ਹਾ ਇੰਤਜ਼ਾਰ ਕਰ ਰਹੇ ਹਾਂ।',
  "IndianOil's site is busy. We will try again.":
    'IndianOil ਦੀ ਸਾਈਟ ਉੱਤੇ ਭੀੜ ਹੈ। ਅਸੀਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।',
  "We cannot reach IndianOil's site right now. We will try again.":
    'ਅਸੀਂ ਇਸ ਵੇਲੇ IndianOil ਦੀ ਸਾਈਟ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਸਕਦੇ। ਅਸੀਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।',
  'We will keep trying until {when}.': 'ਅਸੀਂ {when} ਤੱਕ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਰਹਾਂਗੇ।',
  'The fuel order service is paused, so we are not following this order.':
    'ਬਾਲਣ ਆਰਡਰ ਦੀ ਸੇਵਾ ਅਸਥਾਈ ਤੌਰ ਉੱਤੇ ਰੁਕੀ ਹੋਈ ਹੈ, ਇਸ ਲਈ ਅਸੀਂ ਇਸ ਆਰਡਰ ਉੱਤੇ ਨਜ਼ਰ ਨਹੀਂ ਰੱਖ ਰਹੇ।',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil ਦਾ ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ, ਇਸ ਲਈ ਅਸੀਂ ਇਸ ਆਰਡਰ ਉੱਤੇ ਨਜ਼ਰ ਨਹੀਂ ਰੱਖ ਸਕਦੇ।',
  'Fuel order not placed: short of funds': 'ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ: ਰਕਮ ਘੱਟ ਸੀ',
  'IndianOil did not take your fuel order': 'IndianOil ਨੇ ਤੁਹਾਡਾ ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਲਿਆ',
  'See the reason in the report.': 'ਕਾਰਨ ਰਿਪੋਰਟ ਵਿੱਚ ਵੇਖੋ।',
  'Fuel order was not placed': 'ਬਾਲਣ ਦਾ ਆਰਡਰ ਨਹੀਂ ਦਿੱਤਾ ਗਿਆ',
  'Not sure the order went through': 'ਪੱਕਾ ਨਹੀਂ ਕਿ ਆਰਡਰ ਲੱਗਿਆ ਜਾਂ ਨਹੀਂ',
  'Please check the portal.': 'ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਵੇਖੋ।',
  'New tanker {tt}.': 'ਨਵਾਂ ਟੈਂਕਰ {tt}।',
  'We are watching the portal.': 'ਅਸੀਂ ਪੋਰਟਲ ਉੱਤੇ ਨਜ਼ਰ ਰੱਖ ਰਹੇ ਹਾਂ।',
  'IndianOil has not run the order': 'IndianOil ਨੇ ਆਰਡਰ ਚਲਾਇਆ ਨਹੀਂ',
  'The order ran out of time': 'ਆਰਡਰ ਦਾ ਸਮਾਂ ਲੰਘ ਗਿਆ',
  'This order may be a repeat': 'ਹੋ ਸਕਦਾ ਹੈ ਇਹ ਆਰਡਰ ਦੁਹਰਾਇਆ ਗਿਆ ਹੋਵੇ',
  'We cannot follow this order': 'ਅਸੀਂ ਇਸ ਆਰਡਰ ਉੱਤੇ ਨਜ਼ਰ ਨਹੀਂ ਰੱਖ ਸਕਦੇ',
  'Order {no}': 'ਆਰਡਰ {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ {n} ਐਂਟਰੀਆਂ ਹਨ ਜੋ ਨਾ ਬਾਲਣ ਦੀਆਂ ਹਨ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੀਆਂ ਜਮ੍ਹਾਂ ਰਕਮਾਂ ਦੀਆਂ।',
  '1 entry on your account that is not fuel and not your deposit.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ 1 ਐਂਟਰੀ ਹੈ ਜੋ ਨਾ ਬਾਲਣ ਦੀ ਹੈ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੀ ਜਮ੍ਹਾਂ ਰਕਮ ਦੀ।',
  Period: 'ਸਮਾਂ ਮਿਆਦ',
  '{a} to {b}': '{a} ਤੋਂ ਲੈ ਕੇ {b} ਤੱਕ',
  'on {a}': '{a} ਨੂੰ',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਨਵੀਆਂ {shown} ਵਿਖਾਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ। ਕੁੱਲ ਜੋੜ ਸਾਰੀਆਂ {total} ਦਾ ਹੈ।',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਨਵੀਆਂ {shown} ਵਿਖਾਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ। ਹੇਠਾਂ ਦਿੱਤੇ ਕੁੱਲ ਜੋੜ ਇਨ੍ਹਾਂ {shown} ਦੇ ਹਨ।',
  'What it was': 'ਇਹ ਕੀ ਸੀ',
  Amount: 'ਰਕਮ',
  Charged: 'ਵਸੂਲੇ ਗਏ',
  'Paid to you': 'ਤੁਹਾਨੂੰ ਅਦਾ ਕੀਤੇ ਗਏ',
  'Entry we do not know yet': 'ਐਂਟਰੀ ਜਿਸ ਬਾਰੇ ਸਾਨੂੰ ਹਾਲੇ ਪਤਾ ਨਹੀਂ',
  'We are looking into it': 'ਅਸੀਂ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ',
  'Charged (of these {n})': 'ਵਸੂਲੇ ਗਏ (ਇਨ੍ਹਾਂ {n} ਵਿੱਚੋਂ)',
  'Paid to you (of these {n})': 'ਤੁਹਾਨੂੰ ਅਦਾ ਕੀਤੇ ਗਏ (ਇਨ੍ਹਾਂ {n} ਵਿੱਚੋਂ)',
  'Charged (all {n})': 'ਵਸੂਲੇ ਗਏ (ਸਾਰੇ {n})',
  'Paid to you (all {n})': 'ਤੁਹਾਨੂੰ ਅਦਾ ਕੀਤੇ ਗਏ (ਸਾਰੇ {n})',
  'This is not your DOD deposit amount.': 'ਇਹ ਤੁਹਾਡੀ DOD ਜਮ੍ਹਾਂ ਰਕਮ ਨਹੀਂ ਹੈ।',
  '{n} other entries on your account': 'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ {n} ਹੋਰ ਐਂਟਰੀਆਂ',
  '1 other entry on your account': 'ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ 1 ਹੋਰ ਐਂਟਰੀ',
  '{c} charged, {r} paid to you': '{c} ਵਸੂਲੇ ਗਏ, {r} ਤੁਹਾਨੂੰ ਅਦਾ ਕੀਤੇ ਗਏ',
  '{n} other entries: {money}': '{n} ਹੋਰ ਐਂਟਰੀਆਂ: {money}',
  '1 other entry: {money}': '1 ਹੋਰ ਐਂਟਰੀ: {money}',
  'Outlet {code}': 'ਪੈਟਰੋਲ ਪੰਪ {code}',
  'Order now': 'ਹੁਣੇ ਆਰਡਰ ਕਰੋ',
  'Order today': 'ਅੱਜ ਆਰਡਰ ਕਰੋ',
  'No order today': 'ਅੱਜ ਕੋਈ ਆਰਡਰ ਨਹੀਂ',
  'Order a tanker now.': 'ਹੁਣੇ ਟੈਂਕਰ ਦਾ ਆਰਡਰ ਕਰੋ।',
  'Order a tanker today.': 'ਅੱਜ ਟੈਂਕਰ ਦਾ ਆਰਡਰ ਕਰੋ।',
  'No order needed today.': 'ਅੱਜ ਆਰਡਰ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।',
  'What to order': 'ਕੀ ਆਰਡਰ ਕਰਨਾ ਹੈ',
  'Stock and days left': 'ਸਟਾਕ ਅਤੇ ਬਾਕੀ ਦਿਨ',
  Fuel: 'ਬਾਲਣ',
  'Days left': 'ਬਾਕੀ ਦਿਨ',
  'not enough days of sales yet': 'ਵਿਕਰੀ ਦੇ ਹਾਲੇ ਲੋੜੀਂਦੇ ਦਿਨ ਨਹੀਂ ਹੋਏ',
  'At the minimum': 'ਘੱਟੋ-ਘੱਟ ਪੱਧਰ ਉੱਤੇ',
  'Next 4 days': 'ਅਗਲੇ 4 ਦਿਨ',
  'No order': 'ਆਰਡਰ ਨਹੀਂ',
  'Depot closed': 'ਡਿਪੂ ਬੰਦ',
  'Copy all order lines': 'ਸਾਰੀਆਂ ਆਰਡਰ ਲਾਈਨਾਂ ਕਾਪੀ ਕਰੋ',
  'On the way': 'ਰਸਤੇ ਵਿੱਚ',
  Empty: 'ਖਾਲੀ',
  'Not a full tanker': 'ਪੂਰਾ ਟੈਂਕਰ ਨਹੀਂ',
  'No tanker is planned yet.': 'ਹਾਲੇ ਕਿਸੇ ਟੈਂਕਰ ਦੀ ਯੋਜਨਾ ਨਹੀਂ ਹੈ।',
  'Credit is enough': 'ਕ੍ਰੈਡਿਟ ਕਾਫ਼ੀ ਹੈ',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"ਲਗਭਗ" ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਟੈਂਕ ਦਾ ਆਕਾਰ ਜਾਂ ਇਨਵੌਇਸ ਦੇ ਲੀਟਰ ਅੰਦਾਜ਼ੇ ਨਾਲ ਹਨ। ਯੋਜਨਾ ਸਵੇਰ ਦੀ ਰੀਡਿੰਗ ਤੋਂ ਬਣਾਈ ਜਾਂਦੀ ਹੈ।',
  Chamber: 'ਚੈਂਬਰ',
  Litres: 'ਲੀਟਰ',
  Fire: 'ਅੱਗ',
  'Fuel spill': 'ਬਾਲਣ ਦਾ ਡੁੱਲ੍ਹਣਾ',
  Leak: 'ਲੀਕੇਜ',
  Electrical: 'ਬਿਜਲੀ ਸਬੰਧੀ',
  Vehicle: 'ਵਾਹਨ',
  Injury: 'ਸੱਟ',
  'Security threat': 'ਸੁਰੱਖਿਆ ਖ਼ਤਰਾ',
  'Natural disaster': 'ਕੁਦਰਤੀ ਆਫ਼ਤ',
  Explosion: 'ਧਮਾਕਾ',
  Siren: 'ਸਾਇਰਨ',
  'Chief controller': 'ਚੀਫ਼ ਕੰਟਰੋਲਰ',
  'Site controller': 'ਸਾਈਟ ਕੰਟਰੋਲਰ',
  'Fire team': 'ਫਾਇਰ ਟੀਮ',
  'Medical team': 'ਮੈਡੀਕਲ ਟੀਮ',
  Security: 'ਸੁਰੱਖਿਆ',
  'Mutual aid': 'ਆਪਸੀ ਮਦਦ',
  'Emergency team': 'ਐਮਰਜੈਂਸੀ ਟੀਮ',
  Others: 'ਹੋਰ',
  'How fast each step started': 'ਹਰ ਕਦਮ ਕਿੰਨੀ ਜਲਦੀ ਸ਼ੁਰੂ ਹੋਇਆ',
  Expected: 'ਉਮੀਦ',
  Actual: 'ਅਸਲ',
  'Photo 1': 'ਫੋਟੋ 1',
  'Photo 2': 'ਫੋਟੋ 2',
  'Where it stands': 'ਹੁਣ ਕੀ ਸਥਿਤੀ ਹੈ',
  Now: 'ਹੁਣ',
  Next: 'ਅਗਲਾ',
  'Step {n1}': 'ਕਦਮ {n1}',
  'We are checking your photos. Then we file it.':
    'ਅਸੀਂ ਤੁਹਾਡੀਆਂ ਫੋਟੋਆਂ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ। ਫਿਰ ਅਸੀਂ ਇਸ ਨੂੰ ਫਾਈਲ ਕਰਾਂਗੇ।',
  "We filed your mock drill report on IndianOil's portal.":
    'ਅਸੀਂ ਤੁਹਾਡੀ ਮੌਕ ਡ੍ਰਿੱਲ ਦੀ ਰਿਪੋਰਟ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਫਾਈਲ ਕਰ ਦਿੱਤੀ ਹੈ।',
  "IndianOil's officer approves": 'IndianOil ਦਾ ਅਧਿਕਾਰੀ ਮਨਜ਼ੂਰੀ ਦਿੰਦਾ ਹੈ',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil ਦੇ ਅਧਿਕਾਰੀ ਦੀ ਉਡੀਕ ਹੈ ({day} ਦੀ ਸਥਿਤੀ ਅਨੁਸਾਰ)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil ਨੇ ਇਸ ਨੂੰ ਵਾਪਸ ਭੇਜ ਦਿੱਤਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਫੋਟੋਆਂ ਚੈਟ ਵਿੱਚ ਦੁਬਾਰਾ ਭੇਜੋ।',
  "Filed {day}. The approval is IndianOil's.": '{day} ਨੂੰ ਫਾਈਲ ਕੀਤੀ ਗਈ। ਮਨਜ਼ੂਰੀ IndianOil ਦੀ ਹੈ।',
  'Your report arrived': 'ਤੁਹਾਡੀ ਰਿਪੋਰਟ ਪਹੁੰਚ ਗਈ',
  'We checked the photos': 'ਅਸੀਂ ਫੋਟੋਆਂ ਦੀ ਜਾਂਚ ਕੀਤੀ',
  'Filed on the portal': 'ਪੋਰਟਲ ਉੱਤੇ ਫਾਈਲ ਕੀਤੀ ਗਈ',
  'Started {start}': 'ਸ਼ੁਰੂ ਹੋਇਆ {start}',
  'Level {level} drill': 'ਪੱਧਰ {level} ਦੀ ਡ੍ਰਿੱਲ',
  'Mock drill received, checking the photos': 'ਮੌਕ ਡ੍ਰਿੱਲ ਮਿਲ ਗਈ, ਫੋਟੋਆਂ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ',
  'Mock drill filed, {d}{len}': 'ਮੌਕ ਡ੍ਰਿੱਲ ਫਾਈਲ ਹੋ ਗਈ, {d}{len}',
  'Send photos again': 'ਫੋਟੋਆਂ ਦੁਬਾਰਾ ਭੇਜੋ',
  'Road permit': 'ਰੋਡ ਪਰਮਿਟ',
  'Explosive licence': 'ਵਿਸਫੋਟਕ ਲਾਇਸੈਂਸ',
  Insurance: 'ਬੀਮਾ',
  'Fitness certificate': 'ਫਿਟਨੈਸ ਸਰਟੀਫਿਕੇਟ',
  'Pollution (PUC)': 'ਪ੍ਰਦੂਸ਼ਣ (PUC)',
  'Date of manufacture': 'ਬਣਨ ਦੀ ਤਾਰੀਖ਼',
  'days left': 'ਦਿਨ ਬਾਕੀ',
  'day left': 'ਦਿਨ ਬਾਕੀ',
  'days ago': 'ਦਿਨ ਪਹਿਲਾਂ',
  'day ago': 'ਦਿਨ ਪਹਿਲਾਂ',
  'Ran out': 'ਮਿਆਦ ਪੁੱਗ ਗਈ',
  'Last day': 'ਆਖ਼ਰੀ ਦਿਨ',
  Papers: 'ਕਾਗਜ਼ਾਤ',
  'ran out {fmtDays} ago': '{fmtDays} ਪਹਿਲਾਂ ਮਿਆਦ ਪੁੱਗ ਗਈ',
  'ends today': 'ਅੱਜ ਖ਼ਤਮ ਹੋ ਰਹੀ ਹੈ',
  'ends in {fmtDays}': '{fmtDays} ਵਿੱਚ ਖ਼ਤਮ ਹੋਵੇਗੀ',
  'No paper is running out.': 'ਕੋਈ ਕਾਗਜ਼ ਖ਼ਤਮ ਹੋਣ ਵਾਲਾ ਨਹੀਂ ਹੈ।',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'ਅਥਾਰਟੀ ਤੋਂ ਰੀਨਿਊ ਕਰਵਾਓ। ਨਵੀਂ ਤਾਰੀਖ਼ ਸਾਨੂੰ ਸਾਡੀ ਰੋਜ਼ਾਨਾ ਜਾਂਚ ਵਿੱਚ ਦਿਸ ਜਾਵੇਗੀ। ਕੁਝ ਵੀ ਅੱਪਲੋਡ ਨਹੀਂ ਕਰਨਾ।',
  'Please send us the new paper. We will file it.':
    'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਨਵਾਂ ਕਾਗਜ਼ ਭੇਜੋ। ਅਸੀਂ ਇਸ ਨੂੰ ਫਾਈਲ ਕਰ ਦੇਵਾਂਗੇ।',
  'Renew it with the authority, then send us the new paper.':
    'ਇਸ ਨੂੰ ਅਥਾਰਟੀ ਤੋਂ ਰੀਨਿਊ ਕਰਵਾਓ, ਫਿਰ ਸਾਨੂੰ ਨਵਾਂ ਕਾਗਜ਼ ਭੇਜੋ।',
  'Every paper on this list has run out.': 'ਇਸ ਸੂਚੀ ਦੇ ਹਰ ਕਾਗਜ਼ ਦੀ ਮਿਆਦ ਪੁੱਗ ਗਈ ਹੈ।',
  'and {more} more {n2}': 'ਅਤੇ {more} ਹੋਰ {n2}',
  'Days counted from {fmtDay}': 'ਦਿਨ {fmtDay} ਤੋਂ ਗਿਣੇ ਗਏ',
  'Renew it with the authority. Nothing to upload.':
    'ਇਸ ਨੂੰ ਅਥਾਰਟੀ ਤੋਂ ਰੀਨਿਊ ਕਰਵਾਓ। ਕੁਝ ਵੀ ਅੱਪਲੋਡ ਨਹੀਂ ਕਰਨਾ।',
  'Papers running out (as of {fmtDay})': 'ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ ਕਾਗਜ਼ਾਤ ({fmtDay} ਦੀ ਸਥਿਤੀ ਅਨੁਸਾਰ)',
  You: 'ਤੁਸੀਂ',
  'Your vendor': 'ਤੁਹਾਡਾ ਵੈਂਡਰ',
  'Your sales officer': 'ਤੁਹਾਡਾ ਸੇਲਜ਼ ਅਫ਼ਸਰ',
  'Automation data has not reached the portal': 'ਆਟੋਮੇਸ਼ਨ ਦਾ ਡਾਟਾ ਪੋਰਟਲ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਿਆ',
  'Automation data is reaching the portal': 'ਆਟੋਮੇਸ਼ਨ ਦਾ ਡਾਟਾ ਪੋਰਟਲ ਤੱਕ ਪਹੁੰਚ ਰਿਹਾ ਹੈ',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਆਟੋਮੇਸ਼ਨ ਲਿੰਕ ਦੁਬਾਰਾ ਚਾਲੂ ਕਰਵਾਓ। ਇਹ ਤੁਹਾਡਾ ਵੈਂਡਰ ਠੀਕ ਕਰਦਾ ਹੈ।',
  'An OTP approval is waiting': 'ਇੱਕ OTP ਮਨਜ਼ੂਰੀ ਉਡੀਕ ਵਿੱਚ ਹੈ',
  'No OTP pending': 'ਕੋਈ OTP ਬਾਕੀ ਨਹੀਂ',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ਡਿਸਪੈਂਸਰ ਲਈ DU OTP ਕਰੋ। ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਇਹ ਕਰ ਸਕਦੇ ਹਾਂ।',
  'A block is set in SDMS-DAR': 'SDMS-DAR ਵਿੱਚ ਰੋਕ ਲੱਗੀ ਹੋਈ ਹੈ',
  'No block in SDMS-DAR': 'SDMS-DAR ਵਿੱਚ ਕੋਈ ਰੋਕ ਨਹੀਂ',
  'Talk to your sales officer. The block is set on their side.':
    'ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ। ਰੋਕ ਉਨ੍ਹਾਂ ਦੇ ਪਾਸਿਓਂ ਲੱਗੀ ਹੈ।',
  'No machine or tank data for 24 hours': '24 ਘੰਟੇ ਤੋਂ ਮਸ਼ੀਨ ਜਾਂ ਟੈਂਕ ਦਾ ਕੋਈ ਡਾਟਾ ਨਹੀਂ',
  'Machine and tank data is reaching the portal': 'ਮਸ਼ੀਨ ਅਤੇ ਟੈਂਕ ਦਾ ਡਾਟਾ ਪੋਰਟਲ ਤੱਕ ਪਹੁੰਚ ਰਿਹਾ ਹੈ',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'ਜਾਂਚ ਕਰੋ ਕਿ ਹਰ ਡਿਸਪੈਂਸਰ ਅਤੇ ਟੈਂਕ ਦੁਬਾਰਾ ਡਾਟਾ ਭੇਜ ਰਿਹਾ ਹੈ। ਆਪਣੇ ਵੈਂਡਰ ਨੂੰ ਪੁੱਛੋ।',
  'The quarterly mock drill has not been done': 'ਤਿਮਾਹੀ ਮੌਕ ਡ੍ਰਿੱਲ ਨਹੀਂ ਕੀਤੀ ਗਈ',
  'The quarterly mock drill is done': 'ਤਿਮਾਹੀ ਮੌਕ ਡ੍ਰਿੱਲ ਹੋ ਗਈ ਹੈ',
  'Do the mock drill and file the declaration on the portal.':
    'ਮੌਕ ਡ੍ਰਿੱਲ ਕਰੋ ਅਤੇ ਪੋਰਟਲ ਉੱਤੇ ਡਿਕਲੇਰੇਸ਼ਨ ਫਾਈਲ ਕਰੋ।',
  'Open the mock drill work': 'ਮੌਕ ਡ੍ਰਿੱਲ ਦਾ ਕੰਮ ਖੋਲ੍ਹੋ',
  'Electrical audit points are still open': 'ਬਿਜਲੀ ਆਡਿਟ ਦੇ ਨੁਕਤੇ ਹਾਲੇ ਖੁੱਲ੍ਹੇ ਹਨ',
  'Electrical audit points are closed': 'ਬਿਜਲੀ ਆਡਿਟ ਦੇ ਨੁਕਤੇ ਬੰਦ ਹੋ ਗਏ ਹਨ',
  'Close the audit points and send the proof. We will file it.':
    'ਆਡਿਟ ਦੇ ਨੁਕਤੇ ਬੰਦ ਕਰੋ ਅਤੇ ਸਬੂਤ ਭੇਜੋ। ਅਸੀਂ ਇਸ ਨੂੰ ਫਾਈਲ ਕਰ ਦੇਵਾਂਗੇ।',
  'Ask MDG to file it': 'MDG ਨੂੰ ਫਾਈਲ ਕਰਨ ਲਈ ਕਹੋ',
  'The pump is not on automation': 'ਪੈਟਰੋਲ ਪੰਪ ਆਟੋਮੇਸ਼ਨ ਉੱਤੇ ਨਹੀਂ ਹੈ',
  'The pump is on automation': 'ਪੈਟਰੋਲ ਪੰਪ ਆਟੋਮੇਸ਼ਨ ਉੱਤੇ ਹੈ',
  'Put the pump back on automation. Ask your vendor.':
    'ਪੈਟਰੋਲ ਪੰਪ ਨੂੰ ਦੁਬਾਰਾ ਆਟੋਮੇਸ਼ਨ ਉੱਤੇ ਲਗਵਾਓ। ਆਪਣੇ ਵੈਂਡਰ ਨੂੰ ਪੁੱਛੋ।',
  'Your fuel lifting is stopped.': 'ਤੁਹਾਡਾ ਬਾਲਣ ਚੁੱਕਣਾ ਰੋਕ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
  'The stop stays until the work below is done.': 'ਹੇਠਾਂ ਦਿੱਤਾ ਕੰਮ ਪੂਰਾ ਹੋਣ ਤੱਕ ਇਹ ਰੋਕ ਰਹੇਗੀ।',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'ਹੇਠਾਂ ਕੁਝ ਨਹੀਂ ਲਿਖਿਆ, ਪਰ IndianOil ਹਾਲੇ ਵੀ ਰੋਕ ਦਿਖਾ ਰਿਹਾ ਹੈ। ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} ਬਾਕੀ ਹਨ। ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਇੱਕ ਨਾਲ ਵੀ ਤੁਹਾਡਾ ਬਾਲਣ ਰੁਕ ਸਕਦਾ ਹੈ।',
  'All clear. Your pump can lift fuel.': 'ਸਭ ਠੀਕ ਹੈ। ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ ਬਾਲਣ ਚੁੱਕ ਸਕਦਾ ਹੈ।',
  'We could not read the supply status. Please check the portal.':
    'ਅਸੀਂ ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ।',
  'Work pending': 'ਕੰਮ ਬਾਕੀ',
  'All clear': 'ਸਭ ਕੁਝ ਸਾਫ਼',
  'Could not read': 'ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਵੀ ਅਧੂਰਾ ਰਹਿ ਜਾਵੇ ਤਾਂ IndianOil ਲਈ ਤੁਹਾਡਾ ਬਾਲਣ ਰੋਕਣ ਵਾਸਤੇ ਕਾਫ਼ੀ ਹੈ।',
  'Every condition': 'ਹਰ ਸ਼ਰਤ',
  'Who fixes it: {who}': 'ਕੌਣ ਠੀਕ ਕਰੇਗਾ: {who}',
  'On the portal: {term}': 'ਪੋਰਟਲ ਉੱਤੇ: {term}',
  "The portal's own words": 'ਪੋਰਟਲ ਦੇ ਆਪਣੇ ਸ਼ਬਦ',
  'We could not read this one. Please check the portal.':
    'ਅਸੀਂ ਇਸ ਨੂੰ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ।',
  Fine: 'ਠੀਕ ਹੈ',
  'Part of the list could not be read.': 'ਸੂਚੀ ਦਾ ਇੱਕ ਹਿੱਸਾ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ।',
  'We could not read {n} {n2}. Please check the portal.':
    'ਅਸੀਂ {n} {n2} ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ।',
  'The last check could not finish. This list is from the last good check{n1}.':
    'ਪਿਛਲੀ ਜਾਂਚ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ। ਇਹ ਸੂਚੀ ਆਖ਼ਰੀ ਠੀਕ ਜਾਂਚ{n1} ਦੀ ਹੈ।',
  'Checked {when}': 'ਜਾਂਚ ਕੀਤੀ {when}',
  'Fuel lifting stopped': 'ਬਾਲਣ ਚੁੱਕਣਾ ਰੁਕਿਆ',
  '1 item pending': '1 ਚੀਜ਼ ਬਾਕੀ',
  '{n} items pending': '{n} ਚੀਜ਼ਾਂ ਬਾਕੀ',
  Unclear: 'ਸਾਫ਼ ਨਹੀਂ',
  'Supply has stopped': 'ਸਪਲਾਈ ਰੁਕ ਗਈ ਹੈ',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ਨੇ ਬਾਲਣ ਚੁੱਕਣਾ ਰੋਕ ਦਿੱਤਾ ਹੈ। ਇਹ ਹੈ ਕਿ ਕੀ ਕਰਨਾ ਹੈ।',
  '1 supply item is pending': 'ਸਪਲਾਈ ਦੀ 1 ਚੀਜ਼ ਬਾਕੀ ਹੈ',
  '{n} supply items are pending': 'ਸਪਲਾਈ ਦੀਆਂ {n} ਚੀਜ਼ਾਂ ਬਾਕੀ ਹਨ',
  'Any one can stop your fuel. Take a look.': 'ਇੱਕ ਨਾਲ ਵੀ ਤੁਹਾਡਾ ਬਾਲਣ ਰੁਕ ਸਕਦਾ ਹੈ। ਇੱਕ ਨਜ਼ਰ ਮਾਰੋ।',
  'Supply status is unclear': 'ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ ਸਾਫ਼ ਨਹੀਂ ਹੈ',
  'Please check the IndianOil portal yourself.': 'ਕਿਰਪਾ ਕਰਕੇ IndianOil ਦੇ ਪੋਰਟਲ ਦੀ ਆਪ ਜਾਂਚ ਕਰੋ।',
  Reading: 'ਰੀਡਿੰਗ',
  'Reading time not known': 'ਰੀਡਿੰਗ ਦਾ ਸਮਾਂ ਪਤਾ ਨਹੀਂ',
  'This reading is old. Stock now may be different.':
    'ਇਹ ਰੀਡਿੰਗ ਪੁਰਾਣੀ ਹੈ। ਹੁਣ ਦਾ ਸਟਾਕ ਵੱਖਰਾ ਹੋ ਸਕਦਾ ਹੈ।',
  'Stock reading is old': 'ਸਟਾਕ ਦੀ ਰੀਡਿੰਗ ਪੁਰਾਣੀ ਹੈ',
  'No reading': 'ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ',
  "This tank's gauge is not sending a reading": 'ਇਸ ਟੈਂਕ ਦਾ ਗੇਜ ਰੀਡਿੰਗ ਨਹੀਂ ਭੇਜ ਰਿਹਾ',
  'Size not known': 'ਆਕਾਰ ਪਤਾ ਨਹੀਂ',
  'Size is an estimate': 'ਆਕਾਰ ਅੰਦਾਜ਼ਾ ਹੈ',
  Low: 'ਘੱਟ',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'ਸਟਾਕ ਦਾ ਮਤਲਬ ਹੈ ਪਾਣੀ ਤੋਂ ਬਿਨਾਂ ਬਾਲਣ। IndianOil ਦਾ ਟੈਂਕ ਗੇਜ ਹਰ 30 ਮਿੰਟ ਬਾਅਦ ਰੀਡਿੰਗ ਲੈਂਦਾ ਹੈ। ਤੁਹਾਡੇ ਪੁੱਛਣ ਉੱਤੇ ਅਸੀਂ ਇਹ ਰੀਡਿੰਗ ਲਿਆਂਦੀ ਹੈ।',
  'Ask again': 'ਦੁਬਾਰਾ ਪੁੱਛੋ',
  'How much stock is there now?': 'ਹੁਣ ਕਿੰਨਾ ਸਟਾਕ ਹੈ?',
  'Asked. The new reading will come in your chat.':
    'ਪੁੱਛ ਲਿਆ ਹੈ। ਨਵੀਂ ਰੀਡਿੰਗ ਤੁਹਾਡੀ ਚੈਟ ਵਿੱਚ ਆਵੇਗੀ।',
  'Newest reading possible at {clock}': 'ਸਭ ਤੋਂ ਨਵੀਂ ਰੀਡਿੰਗ {clock} ਉੱਤੇ ਮਿਲ ਸਕਦੀ ਹੈ',
  'Tanker {v} has come. Write the density below in your register.':
    'ਟੈਂਕਰ {v} ਆ ਗਿਆ ਹੈ। ਹੇਠਾਂ ਦਿੱਤੀ ਘਣਤਾ ਆਪਣੇ ਰਜਿਸਟਰ ਵਿੱਚ ਲਿਖੋ।',
  'A tanker has come. Write the density below in your register.':
    'ਇੱਕ ਟੈਂਕਰ ਆ ਗਿਆ ਹੈ। ਹੇਠਾਂ ਦਿੱਤੀ ਘਣਤਾ ਆਪਣੇ ਰਜਿਸਟਰ ਵਿੱਚ ਲਿਖੋ।',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ਅਸੀਂ ਇਸ ਇਨਵੌਇਸ ਉੱਤੇ ਘਣਤਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ IndianOil ਦਾ ਇਨਵੌਇਸ ਵੇਖੋ।',
  'Tanker number is not on the invoice': 'ਟੈਂਕਰ ਦਾ ਨੰਬਰ ਇਨਵੌਇਸ ਉੱਤੇ ਨਹੀਂ ਹੈ',
  'Write this in your register': 'ਇਹ ਆਪਣੇ ਰਜਿਸਟਰ ਵਿੱਚ ਲਿਖੋ',
  Density: 'ਘਣਤਾ',
  Quantity: 'ਮਾਤਰਾ',
  'Copy all': 'ਸਭ ਕਾਪੀ ਕਰੋ',
  'Copy density': 'ਘਣਤਾ ਕਾਪੀ ਕਰੋ',
  'Could not copy. Press and hold the number to copy it.':
    'ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਾਪੀ ਕਰਨ ਲਈ ਨੰਬਰ ਨੂੰ ਦਬਾ ਕੇ ਰੱਖੋ।',
  'IndianOil invoice': 'ਇੰਡੀਅਨ ਆਇਲ ਇਨਵੌਇਸ',
  'Invoice number': 'ਇਨਵੌਇਸ ਨੰਬਰ',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ਦੇ ਇਨਵੌਇਸ ਤੋਂ। ਅਸੀਂ ਇੱਥੇ ਕੁਝ ਵੀ ਜਾਂਚਦੇ ਨਹੀਂ।',
  '{n} more lines on the invoice': 'ਇਨਵੌਇਸ ਉੱਤੇ {n} ਹੋਰ ਲਾਈਨਾਂ',
  '1 more line on the invoice': 'ਇਨਵੌਇਸ ਉੱਤੇ 1 ਹੋਰ ਲਾਈਨ',
  'Tanker number not recorded': 'ਟੈਂਕਰ ਦਾ ਨੰਬਰ ਦਰਜ ਨਹੀਂ ਹੈ',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਇਸ ਟੈਂਕਰ ਨੂੰ ਮਿਲਿਆ ਹੋਇਆ ਦਰਜ ਕਰ ਦਿੱਤਾ ਹੈ।',
  'The portal shows {n} short.': 'ਪੋਰਟਲ ਵਿੱਚ {n} ਘੱਟ ਦਿਖ ਰਿਹਾ ਹੈ।',
  'The portal shows this tanker came short.': 'ਪੋਰਟਲ ਦੇ ਮੁਤਾਬਕ ਇਹ ਟੈਂਕਰ ਘੱਟ ਆਇਆ ਹੈ।',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ਅਸੀਂ ਇਸ ਟੈਂਕਰ ਨੂੰ ਮਿਲਿਆ ਹੋਇਆ ਦਰਜ ਕੀਤਾ ਹੈ। ਅਸੀਂ ਪੋਰਟਲ ਦਾ ਘਾਟੇ ਦਾ ਅੰਕੜਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ, ਇਸ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ।',
  Entered: 'ਦਰਜ ਕੀਤਾ',
  'Condition entered': 'ਹਾਲਤ ਦਰਜ ਕੀਤੀ',
  'No shortage': 'ਕੋਈ ਘਾਟ ਨਹੀਂ',
  'Short {n}': 'ਘੱਟ {n}',
  'See the portal': 'ਪੋਰਟਲ ਵੇਖੋ',
  "We could not read the portal's shortage figure. Check the portal.":
    'ਅਸੀਂ ਪੋਰਟਲ ਦਾ ਘਾਟੇ ਦਾ ਅੰਕੜਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ।',
  'Speak to your IndianOil sales officer': 'ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ',
  "Received: the tanker is marked as received on IndianOil's portal":
    'ਮਿਲ ਗਿਆ: IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਟੈਂਕਰ ਮਿਲਿਆ ਹੋਇਆ ਦਰਜ ਹੈ',
  'Short: the portal shows litres short': 'ਘੱਟ: ਪੋਰਟਲ ਲੀਟਰ ਘੱਟ ਦਿਖਾ ਰਿਹਾ ਹੈ',
  "MDG's team entered this for you.": 'MDG ਦੀ ਟੀਮ ਨੇ ਇਹ ਤੁਹਾਡੇ ਲਈ ਦਰਜ ਕੀਤਾ ਹੈ।',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG ਨੇ ਗੱਡੀ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ ਅਤੇ ਕੋਈ ਕਲੇਮ ਜਮ੍ਹਾਂ ਨਹੀਂ ਕੀਤਾ।',
  'For any change, speak to your IndianOil sales officer.':
    'ਕਿਸੇ ਵੀ ਬਦਲਾਅ ਲਈ ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'Tanker came short by {n}': 'ਟੈਂਕਰ {n} ਘੱਟ ਆਇਆ',
  'Tanker came short': 'ਟੈਂਕਰ ਘੱਟ ਆਇਆ',
  'Speak to your IndianOil sales officer.': 'ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  'Tanker receipt: check the shortage on the portal':
    'ਟੈਂਕਰ ਦੀ ਪ੍ਰਾਪਤੀ: ਪੋਰਟਲ ਉੱਤੇ ਘਾਟੇ ਦੀ ਜਾਂਚ ਕਰੋ',
  'We could not read the shortage figure. We are looking too.':
    'ਅਸੀਂ ਘਾਟੇ ਦਾ ਅੰਕੜਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕੇ। ਅਸੀਂ ਵੀ ਇਸ ਦੀ ਜਾਂਚ-ਪੜਤਾਲ ਕਰ ਰਹੇ ਹਾਂ।',
  'Tanker {v}: received, no shortage': 'ਟੈਂਕਰ {v}: ਮਿਲ ਗਿਆ, ਕੋਈ ਘਾਟਾ ਨਹੀਂ',
  'Tanker {v}: {n} short': 'ਟੈਂਕਰ {v}: {n} ਘੱਟ',
  'Tanker {v}: check the portal for shortage': 'ਟੈਂਕਰ {v}: ਘਾਟੇ ਲਈ ਪੋਰਟਲ ਦੀ ਜਾਂਚ ਕਰੋ',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ਟੈਂਕਰ ਦੀ ਪ੍ਰਾਪਤੀ (IndianOil ਪੋਰਟਲ ਉੱਤੇ ਐਕਨੌਲੇਜਮੈਂਟ ਹੋ ਚੁੱਕੀ)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG ਦੀ ਟੀਮ ਨੇ ਇਹ ਡੀਲਰ ਦੇ ਕਹਿਣ ਉੱਤੇ ਦਰਜ ਕੀਤਾ ਹੈ। MDG ਨੇ ਵਾਹਨ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ ਅਤੇ ਕੋਈ ਕਲੇਮ ਫਾਈਲ ਨਹੀਂ ਕੀਤਾ।',
  Missed: 'ਖੁੰਝਿਆ',
  Open: 'ਖੁੱਲ੍ਹਾ',
  'All {n} water checks are done.': 'ਸਾਰੀਆਂ {n} ਪਾਣੀ ਦੀਆਂ ਜਾਂਚਾਂ ਹੋ ਗਈਆਂ ਹਨ।',
  'Water was checked in {done} of {total} windows.':
    '{total} ਵਿੱਚੋਂ {done} ਵਿੰਡੋ ਵਿੱਚ ਪਾਣੀ ਦੀ ਜਾਂਚ ਹੋਈ।',
  'So far {done} of {total}. The day is not over.':
    'ਹੁਣ ਤੱਕ {total} ਵਿੱਚੋਂ {done}। ਦਿਨ ਹਾਲੇ ਖ਼ਤਮ ਨਹੀਂ ਹੋਇਆ।',
  'The list of checks for this day is empty.': 'ਇਸ ਦਿਨ ਦੀਆਂ ਜਾਂਚਾਂ ਦੀ ਸੂਚੀ ਖਾਲੀ ਹੈ।',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 ਵਿੰਡੋ ਦਰਜ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬੰਦ ਹੋ ਗਈ। ਵਿੰਡੋ ਸਿਰਫ਼ ਆਪਣੇ ਸਮੇਂ ਵਿੱਚ ਹੀ ਦਰਜ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਹੁਣ ਇਹ ਨਹੀਂ ਹੋ ਸਕਦੀ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਵੇਖ ਰਹੇ ਹਾਂ ਕਿ ਅਜਿਹਾ ਕਿਉਂ ਹੋਇਆ।',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} ਵਿੰਡੋਆਂ ਦਰਜ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬੰਦ ਹੋ ਗਈਆਂ। ਵਿੰਡੋ ਸਿਰਫ਼ ਆਪਣੇ ਸਮੇਂ ਵਿੱਚ ਹੀ ਦਰਜ ਹੋ ਸਕਦੀ ਹੈ, ਇਸ ਲਈ ਹੁਣ ਇਹ ਨਹੀਂ ਹੋ ਸਕਦੀਆਂ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਵੇਖ ਰਹੇ ਹਾਂ ਕਿ ਅਜਿਹਾ ਕਿਉਂ ਹੋਇਆ।',
  'This is not final. It can change until the day ends.':
    'ਇਹ ਅੰਤਿਮ ਨਹੀਂ ਹੈ। ਦਿਨ ਖ਼ਤਮ ਹੋਣ ਤੱਕ ਇਹ ਬਦਲ ਸਕਦਾ ਹੈ।',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} ਤੁਹਾਡੇ ਆਪਣੇ ਸਟਾਫ਼ ਨੇ ਦਰਜ ਕੀਤੇ, ਬਾਕੀ ਸਾਡੀ ਸਰਵਿਸ ਨੇ।',
  'Last checked {when}': 'ਆਖ਼ਰੀ ਜਾਂਚ {when}',
  'Pump hours {from} to {to}': 'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਸਮਾਂ {from} ਤੋਂ {to} ਤੱਕ',
  'Pump open round the clock': 'ਪੈਟਰੋਲ ਪੰਪ ਚੌਵੀ ਘੰਟੇ ਖੁੱਲ੍ਹਾ ਹੈ',
  'Pump hours are not on the portal': 'ਪੋਰਟਲ ਉੱਤੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਸਮਾਂ ਨਹੀਂ ਹੈ',
  'Time windows of the day': 'ਦਿਨ ਦੀਆਂ ਸਮਾਂ ਵਿੰਡੋਆਂ',
  'so far': 'ਹੁਣ ਤੱਕ',
  'done, {n} missed': 'ਹੋ ਗਈਆਂ, {n} ਛੁੱਟ ਗਈਆਂ',
  '1 water check was missed': 'ਪਾਣੀ ਦੀ 1 ਜਾਂਚ ਛੁੱਟ ਗਈ',
  '{n} water checks were missed': 'ਪਾਣੀ ਦੀਆਂ {n} ਜਾਂਚਾਂ ਛੁੱਟ ਗਈਆਂ',
  'It cannot be recorded now. You do not need to do anything.':
    'ਇਹ ਹੁਣ ਦਰਜ ਨਹੀਂ ਹੋ ਸਕਦੀ। ਤੁਹਾਨੂੰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।',
  'Check windows': 'ਜਾਂਚ ਵਿੰਡੋਆਂ',
  '1 missed': '1 ਛੁੱਟ ਗਈ',
  '{n} missed': '{n} ਛੁੱਟ ਗਈਆਂ',
  'Daily sales (DSR)': 'ਰੋਜ਼ ਦੀ ਵਿਕਰੀ (DSR)',
  'See sales report': 'ਵਿਕਰੀ ਰਿਪੋਰਟ ਵੇਖੋ',
  'Stock variation': 'ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ',
  'See stock variation': 'ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ ਵੇਖੋ',
  'Tank stock': 'ਟੈਂਕ ਸਟਾਕ',
  'See tank stock': 'ਟੈਂਕ ਸਟਾਕ ਵੇਖੋ',
  'Next tanker plan': 'ਅਗਲੇ ਟੈਂਕਰ ਦੀ ਯੋਜਨਾ',
  'See next tanker plan': 'ਅਗਲੇ ਟੈਂਕਰ ਦੀ ਯੋਜਨਾ ਵੇਖੋ',
  'Tanker density': 'ਟੈਂਕਰ ਦੀ ਘਣਤਾ',
  'See tanker density': 'ਟੈਂਕਰ ਦੀ ਘਣਤਾ ਵੇਖੋ',
  'Tanker receipt': 'ਟੈਂਕਰ ਦੀ ਰਸੀਦ',
  'See tanker receipt': 'ਟੈਂਕਰ ਦੀ ਰਸੀਦ ਵੇਖੋ',
  'Fuel order': 'ਬਾਲਣ ਦਾ ਆਰਡਰ',
  'See fuel order': 'ਬਾਲਣ ਦਾ ਆਰਡਰ ਵੇਖੋ',
  'Credit & DOD': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD',
  'See Credit & DOD': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਵੇਖੋ',
  'Other ledger entries': 'ਹੋਰ ਖਾਤੇ ਦੀਆਂ ਐਂਟਰੀਆਂ',
  'See other ledger entries': 'ਹੋਰ ਖਾਤੇ ਦੀਆਂ ਐਂਟਰੀਆਂ ਵੇਖੋ',
  'Calibration subsidy': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ',
  'See calibration subsidy': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਵੇਖੋ',
  'Water checks': 'ਪਾਣੀ ਦੀ ਜਾਂਚ',
  'See water checks': 'ਪਾਣੀ ਦੀ ਜਾਂਚ ਵੇਖੋ',
  'Supply status': 'ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ',
  'See supply status': 'ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ ਵੇਖੋ',
  'See DU OTP': 'DU OTP ਦਾ ਕੰਮ ਵੇਖੋ',
  'Declaration filed': 'ਡਿਕਲੇਰੇਸ਼ਨ ਜਮ੍ਹਾਂ ਕੀਤੀ ਗਈ',
  'See declaration filed': 'ਜਮ੍ਹਾਂ ਕੀਤੀ ਡਿਕਲੇਰੇਸ਼ਨ ਵੇਖੋ',
  'Mock drill': 'ਮੌਕ ਡਰਿੱਲ',
  'See mock drill': 'ਮੌਕ ਡਰਿੱਲ ਵੇਖੋ',
  'Electrical audit': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ',
  'See electrical audit': 'ਬਿਜਲੀ ਦਾ ਆਡਿਟ ਵੇਖੋ',
  'Papers running out': 'ਕਾਗਜ਼ਾਤ ਮੁੱਕਣ ਵਾਲੇ ਹਨ',
  'See papers running out': 'ਮੁੱਕਣ ਵਾਲੇ ਕਾਗਜ਼ਾਤ ਵੇਖੋ',
  'News from MDG': 'MDG ਵੱਲੋਂ ਖ਼ਬਰਾਂ',
  'Open news from MDG': 'MDG ਵੱਲੋਂ ਖ਼ਬਰਾਂ ਖੋਲ੍ਹੋ',
  'Sales & stock': 'ਵਿਕਰੀ ਅਤੇ ਸਟਾਕ',
  Tanker: 'ਟੈਂਕਰ',
  Money: 'ਪੈਸੇ',
  'Water & supply': 'ਪਾਣੀ ਅਤੇ ਸਪਲਾਈ',
  'Papers & filings': 'ਕਾਗਜ਼ਾਤ ਅਤੇ ਫ਼ਾਈਲਿੰਗ',
  All: 'ਸਾਰੇ',
  Problem: 'ਸਮੱਸਿਆ',
  'We are on it': 'ਅਸੀਂ ਇਸ ਉੱਤੇ ਕੰਮ ਕਰ ਰਹੇ ਹਾਂ',
  'All fine': 'ਸਭ ਠੀਕ ਹੈ',
  Info: 'ਜਾਣਕਾਰੀ',
  Pending: 'ਬਕਾਇਆ',
  'Carried forward': 'ਅੱਗੇ ਲਿਜਾਇਆ ਗਿਆ',
  confirmed: 'ਪੁਸ਼ਟੀ ਹੋ ਗਈ',
  'Daily target': 'ਰੋਜ਼ ਦਾ ਟੀਚਾ',
  'Confirmation screenshots': 'ਪੁਸ਼ਟੀ ਦੇ ਸਕ੍ਰੀਨਸ਼ਾਟ',
  Confirmation: 'ਪੁਸ਼ਟੀ',
  Day: 'ਦਿਨ',
  'SAFETY DECLARATION': 'ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ',
  'WASHROOM CLEANLINESS': 'ਵਾਸ਼ਰੂਮ ਦੀ ਸਫ਼ਾਈ',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP ਐਕਨਾਲੇਜਮੈਂਟ',
  'SUPPLY IS STOPPED': 'ਸਪਲਾਈ ਬੰਦ ਹੈ',
  'ACKNOWLEDGEMENT PENDING': 'ਐਕਨਾਲੇਜਮੈਂਟ ਬਾਕੀ',
  'EMERGENCY NUMBERS': 'ਐਮਰਜੈਂਸੀ ਨੰਬਰ',
  'OTHER MOVEMENTS': 'ਹੋਰ ਲੈਣ-ਦੇਣ',
  'RO SUPPLY STATUS': 'RO ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ',
  'PENDING WORK': 'ਬਾਕੀ ਕੰਮ',
  '{n1} NOT CLEAR': '{n1} ਸਾਫ਼ ਨਹੀਂ',
  'ALL CLEAR': 'ਸਭ ਕੁਝ ਸਾਫ਼',
  'STATUS UNCLEAR': 'ਸਥਿਤੀ ਸਾਫ਼ ਨਹੀਂ',
  'TANKER DENSITY': 'ਟੈਂਕਰ ਦੀ ਘਣਤਾ',
  'TANKER NUMBER': 'ਟੈਂਕਰ ਨੰਬਰ',
  INVOICE: 'ਇਨਵੌਇਸ',
  DENSITY: 'ਘਣਤਾ',
  'WATER INGRESS TESTING': 'ਪਾਣੀ ਅੰਦਰ ਆਉਣ ਦੀ ਜਾਂਚ',
  COMPLIANCE: 'ਪਾਲਣਾ',
  'WINDOWS RECORDED': 'ਦਰਜ ਹੋਈਆਂ ਵਿੰਡੋ',
  MISSED: 'ਖੁੰਝੀਆਂ',
  'OPERATING HOURS': 'ਕੰਮ ਦੇ ਘੰਟੇ',
  'LAST CHECKED': 'ਆਖ਼ਰੀ ਜਾਂਚ',
  'TIME SLOT': 'ਸਮੇਂ ਦੀ ਵਿੰਡੋ',
  'WATER INGRESS': 'ਪਾਣੀ ਅੰਦਰ ਆਉਣਾ',
  'UPDATED ON': 'ਅੱਪਡੇਟ ਦੀ ਤਾਰੀਖ਼',
  'ON PORTAL': 'ਪੋਰਟਲ ਉੱਤੇ',
  'SHORT {n}': 'ਘੱਟ {n}',
  SHORT: 'ਘੱਟ',
  FILED: 'ਦਾਖ਼ਲ',
  'Add your manager': 'ਆਪਣਾ ਮੈਨੇਜਰ ਜੋੜੋ',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'Your team ਹੇਠ ਆਪਣੇ ਮੈਨੇਜਰ ਨੂੰ ਨਾਮ, ਮੋਬਾਈਲ ਨੰਬਰ ਅਤੇ ਆਰਜ਼ੀ ਪਾਸਵਰਡ ਨਾਲ ਜੋੜੋ; ਉਹ ਪਹਿਲੀ ਵਾਰ ਸਾਈਨ ਇਨ ਕਰਨ ਵੇਲੇ ਆਪਣਾ ਪਾਸਵਰਡ ਆਪ ਚੁਣਦੇ ਹਨ। ਇੱਕ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਇੱਕ ਤੋਂ ਵੱਧ ਮੈਨੇਜਰ ਹੋ ਸਕਦੇ ਹਨ।',
  'Adding your manager': 'ਤੁਹਾਡਾ ਮੈਨੇਜਰ ਜੋੜ ਰਹੇ ਹਾਂ',
  'Settings, then Your team': 'ਸੈਟਿੰਗਜ਼, ਫਿਰ ਤੁਹਾਡੀ ਟੀਮ',
  'Name, mobile, temporary password': 'ਨਾਮ, ਮੋਬਾਈਲ, ਆਰਜ਼ੀ ਪਾਸਵਰਡ',
  'The manager signs in': 'ਮੈਨੇਜਰ ਸਾਈਨ ਇਨ ਕਰਦਾ ਹੈ',
  'Choosing a new password': 'ਨਵਾਂ ਪਾਸਵਰਡ ਚੁਣਨਾ',
  'The manager chat': 'ਮੈਨੇਜਰ ਦੀ ਚੈਟ',
  'More than one manager': 'ਇੱਕ ਤੋਂ ਵੱਧ ਮੈਨੇਜਰ',
  'Any question': 'ਕੋਈ ਵੀ ਸਵਾਲ',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'ਰੋਜ਼ਾਨਾ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਐਪ ਦੀ ਝਲਕ: Today ਪੰਨਾ, ਤਿੰਨ ਬਟਨ, ਸਾਡੀ ਟੀਮ ਨਾਲ ਤੁਹਾਡੀ ਚੈਟ ਅਤੇ ਸੈੱਟਅੱਪ ਪੱਟੀ, ਸਵਾਲ ਪੁੱਛਣਾ, ਫੋਟੋ ਭੇਜੋ ਬਟਨ, ਰਿਪੋਰਟ ਬਟਨ, ਰਿਪੋਰਟਾਂ ਬਟਨ, ਸੈਟਿੰਗਜ਼ ਅਤੇ ਸਾਥੀ ਨੂੰ ਜੋੜਨਾ।',
  Welcome: 'ਜੀ ਆਇਆਂ ਨੂੰ',
  'The app opens on Today': 'ਐਪ Today ਪੰਨੇ ਉੱਤੇ ਖੁੱਲ੍ਹਦੀ ਹੈ',
  'The three buttons at the bottom': 'ਹੇਠਾਂ ਦੇ ਤਿੰਨ ਬਟਨ',
  'Chat: straight to our team': 'ਚੈਟ: ਸਿੱਧੀ ਸਾਡੀ ਟੀਮ ਨਾਲ',
  'The strip at the top and the setup video': 'ਉੱਪਰ ਦੀ ਪੱਟੀ ਅਤੇ ਸੈੱਟਅੱਪ ਵੀਡੀਓ',
  'Type or speak': 'ਲਿਖੋ ਜਾਂ ਬੋਲੋ',
  'When you need a person, and where your question stands':
    'ਜਦੋਂ ਤੁਹਾਨੂੰ ਕਿਸੇ ਬੰਦੇ ਦੀ ਲੋੜ ਹੋਵੇ, ਅਤੇ ਤੁਹਾਡਾ ਸਵਾਲ ਕਿੱਥੇ ਪਹੁੰਚਿਆ ਹੈ',
  'When MDG asks you for something': 'ਜਦੋਂ MDG ਤੁਹਾਡੇ ਤੋਂ ਕੁਝ ਮੰਗਦੀ ਹੈ',
  'The report button': 'ਰਿਪੋਰਟ ਬਟਨ',
  'The Reports button and your pump today': 'ਰਿਪੋਰਟਾਂ ਬਟਨ ਅਤੇ ਅੱਜ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ',
  Settings: 'ਸੈਟਿੰਗਜ਼',
  'Add your partner as another owner': 'ਆਪਣੇ ਸਾਥੀ ਨੂੰ ਦੂਜੇ ਮਾਲਕ ਵਜੋਂ ਜੋੜੋ',
  'Name, mobile and password, then send the invite': 'ਨਾਮ, ਮੋਬਾਈਲ ਅਤੇ ਪਾਸਵਰਡ, ਫਿਰ ਸੱਦਾ ਭੇਜੋ',
  'In short': 'ਸੰਖੇਪ ਵਿੱਚ',
  'Reports and chat basics': 'ਰਿਪੋਰਟਾਂ ਅਤੇ ਚੈਟ ਦੀਆਂ ਮੁੱਢਲੀਆਂ ਗੱਲਾਂ',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'ਰੋਜ਼ਾਨਾ ਚੈਟ ਦੀਆਂ ਮੁੱਢਲੀਆਂ ਗੱਲਾਂ: ਰਿਪੋਰਟ ਬਟਨ, ਸ਼ੇਅਰ, ਪੁਰਾਣੀਆਂ ਰਿਪੋਰਟਾਂ, ਤੁਹਾਡੀਆਂ ਭੇਜੀਆਂ ਫੋਟੋਆਂ, ਖੋਜ, ਵੌਇਸ ਨੋਟ, ਕੈਪਸ਼ਨ ਵਾਲੀ ਫੋਟੋ ਜਾਂ ਕਾਗਜ਼, ਅਤੇ ਚੈਟ ਦੇ ਨਾਮ ਹੇਠਲੀ ਲਾਈਨ।',
  'The report button: opens in the app': 'ਰਿਪੋਰਟ ਬਟਨ: ਐਪ ਵਿੱਚ ਹੀ ਖੁੱਲ੍ਹਦੀ ਹੈ',
  'Share and Close': 'ਸ਼ੇਅਰ ਅਤੇ ਬੰਦ ਕਰੋ',
  'Older reports: the Reports button': 'ਪੁਰਾਣੀਆਂ ਰਿਪੋਰਟਾਂ: ਰਿਪੋਰਟਾਂ ਬਟਨ',
  'Photos you sent: media, links and docs': 'ਤੁਹਾਡੀਆਂ ਭੇਜੀਆਂ ਫੋਟੋਆਂ: ਮੀਡੀਆ, ਲਿੰਕ ਅਤੇ ਦਸਤਾਵੇਜ਼',
  'Find by a word: Search': 'ਕਿਸੇ ਸ਼ਬਦ ਨਾਲ ਲੱਭੋ: ਖੋਜ',
  'A voice note: hold the mic': 'ਵੌਇਸ ਨੋਟ: ਮਾਈਕ ਦਬਾ ਕੇ ਰੱਖੋ',
  'A voice note, hands-free: tap the mic once': 'ਵੌਇਸ ਨੋਟ, ਹੱਥ ਲਾਏ ਬਿਨਾਂ: ਮਾਈਕ ਇੱਕ ਵਾਰ ਦਬਾਓ',
  'A photo or a paper, with a caption': 'ਫੋਟੋ ਜਾਂ ਕਾਗਜ਼, ਕੈਪਸ਼ਨ ਸਮੇਤ',
  'Where your question stands: the line under the name':
    'ਤੁਹਾਡਾ ਸਵਾਲ ਕਿੱਥੇ ਪਹੁੰਚਿਆ ਹੈ: ਨਾਮ ਹੇਠਲੀ ਲਾਈਨ',
  'If you get stuck, write in the chat': 'ਜੇ ਅਟਕ ਜਾਓ, ਤਾਂ ਚੈਟ ਵਿੱਚ ਲਿਖੋ',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store ਤੋਂ ਇੰਸਟਾਲ ਕਰੋ, ਐਪ ਵਿੱਚ ਆਪਣਾ ਪੈਟਰੋਲ ਪੰਪ ਰਜਿਸਟਰ ਕਰੋ (ਨਾਮ, ਮੋਬਾਈਲ, ਪਾਸਵਰਡ, ਸਾਈਟ ਦੀ ਕਿਸਮ, SAP ਕੋਡ, ਸ਼ਰਤਾਂ), ਜੇ ਖਾਤਾ ਇੱਕਦਮ ਨਾ ਖੁੱਲ੍ਹੇ ਤਾਂ ਕੀ ਦਿਸੇਗਾ, ਸਾਈਨ ਇਨ ਕਰਨਾ, ਪਾਸਵਰਡ ਭੁੱਲ ਜਾਓ ਤਾਂ ਕੋਡ, ਅਤੇ ਸੂਚਨਾਵਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦੇਣਾ।',
  'Just three steps': 'ਬੱਸ ਤਿੰਨ ਕਦਮ',
  'Install the app': 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
  'First time: register': 'ਪਹਿਲੀ ਵਾਰ: ਰਜਿਸਟਰ ਕਰੋ',
  'If the account does not open at once': 'ਜੇ ਅਕਾਊਂਟ ਇਕਦਮ ਨਾ ਖੁੱਲ੍ਹੇ',
  'Already registered: sign in': 'ਪਹਿਲਾਂ ਹੀ ਰਜਿਸਟਰ ਹੋ: ਸਾਈਨ ਇਨ ਕਰੋ',
  'Allow notifications': 'ਸੂਚਨਾਵਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ',
  'The app is running': 'ਐਪ ਚੱਲ ਰਹੀ ਹੈ',
  'If you need help': 'ਜੇ ਤੁਹਾਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ',
  'Send your last inspection report': 'ਆਪਣੀ ਪਿਛਲੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਭੇਜੋ',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL ਪੈਟਰੋਲ ਪੰਪ: ਲੌਗਇਨ ਤੋਂ ਬਾਅਦ MDG ਚੈਟ ਵਿੱਚ ਪਿਛਲੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਮੰਗਦੀ ਹੈ। ਕਿਹੜਾ ਪੰਨਾ ਹੈ, ਇਸ ਨੂੰ ਫੋਟੋਆਂ ਜਾਂ PDF ਵਜੋਂ ਕਿਵੇਂ ਭੇਜਣਾ ਹੈ, ਜੇ ਇਹ ਮੁੜ ਆ ਜਾਵੇ ਤਾਂ ਕੀ ਕਰਨਾ ਹੈ, ਅਤੇ ਸੇਵਾਵਾਂ ਇਸ ਤੋਂ ਬਾਅਦ ਹੀ ਕਿਉਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ',
  'After the HPCL login, MDG asks for the report': 'HPCL ਲੌਗਇਨ ਤੋਂ ਬਾਅਦ MDG ਰਿਪੋਰਟ ਮੰਗਦੀ ਹੈ',
  'The paper HPCL’s officer gave you': 'HPCL ਦੇ ਅਫ਼ਸਰ ਵੱਲੋਂ ਦਿੱਤਾ ਕਾਗਜ਼',
  'The page with the date, time, meters and tanks': 'ਤਾਰੀਖ਼, ਸਮੇਂ, ਮੀਟਰਾਂ ਅਤੇ ਟੈਂਕਾਂ ਵਾਲਾ ਪੰਨਾ',
  'Send photo, or Choose file for a PDF': 'ਫੋਟੋ ਭੇਜੋ, ਜਾਂ PDF ਲਈ ਫ਼ਾਈਲ ਚੁਣੋ',
  'The whole page, a clear photo; + for more pages': 'ਪੂਰਾ ਪੰਨਾ, ਸਾਫ਼ ਫੋਟੋ; ਹੋਰ ਪੰਨਿਆਂ ਲਈ +',
  'Sent, MDG is checking': 'ਭੇਜ ਦਿੱਤਾ, MDG ਜਾਂਚ ਰਹੀ ਹੈ',
  'Not clear? Send it again, then Received': 'ਸਾਫ਼ ਨਹੀਂ ਹੈ? ਦੁਬਾਰਾ ਭੇਜੋ, ਫਿਰ ਮਿਲ ਗਿਆ',
  'The services start only after the report': 'ਸੇਵਾਵਾਂ ਰਿਪੋਰਟ ਤੋਂ ਬਾਅਦ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ',
  'We remind you; ask anything in the chat': 'ਅਸੀਂ ਯਾਦ ਕਰਵਾਉਂਦੇ ਹਾਂ; ਚੈਟ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛੋ',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'MDG ਚੈਟ ਵਿੱਚ Kavach ਕੰਮ ਦੀ ਫੋਟੋ ਮੰਗਦੀ ਹੈ: ਫੋਟੋ ਭੇਜੋ ਦਬਾਓ, ਸਾਫ਼ ਤਸਵੀਰ ਖਿੱਚੋ, MDG ਦੀ ਟੀਮ ਇਸ ਨੂੰ ਜਾਂਚਦੀ ਹੈ ਅਤੇ ਜੇ ਕੁਝ ਘੱਟ ਹੋਵੇ ਤਾਂ ਕਾਰਨ ਸਮੇਤ ਵਾਪਸ ਭੇਜਦੀ ਹੈ।',
  'MDG asks for the photo here': 'MDG ਫੋਟੋ ਇੱਥੇ ਮੰਗਦੀ ਹੈ',
  'How to take a clear photo': 'ਸਾਫ਼ ਫੋਟੋ ਕਿਵੇਂ ਖਿੱਚਣੀ ਹੈ',
  "MDG's team checks it": 'MDG ਦੀ ਟੀਮ ਜਾਂਚਦੀ ਹੈ',
  'If something is missing': 'ਜੇ ਕੁਝ ਘੱਟ ਹੋਵੇ',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: ਨਵਾਂ ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਵਿੱਚ ਮਦਦ',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ? ਐਪ ਲੈਣਾ, 'I want to open a petrol pump' ਚੁਣਨਾ, ਛੋਟਾ ਫਾਰਮ, ₹199 + GST ਮਹੀਨਾਵਾਰ ਪਲਾਨ (ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ WhatsApp ਅਤੇ SMS ਉੱਤੇ), ਚੈਟ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛਣਾ, ਪਲਾਨ ਦਾ ਪੰਨਾ, ਅਤੇ Dealer Kavach ਵਿੱਚ ਜਾਣਾ।",
  'Planning a petrol pump?': 'ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋ?',
  'Get the app': 'ਐਪ ਲਓ',
  'Choose on the first screen': 'ਪਹਿਲੀ ਸਕਰੀਨ ਉੱਤੇ ਚੁਣੋ',
  'The short form': 'ਛੋਟਾ ਫ਼ਾਰਮ',
  'State, district and a few easy questions': 'ਰਾਜ, ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਕੁਝ ਸੌਖੇ ਸਵਾਲ',
  '₹199 + GST a month, details on WhatsApp and SMS':
    '₹199 + GST ਮਹੀਨਾ, ਜਾਣਕਾਰੀ WhatsApp ਅਤੇ SMS ਉੱਤੇ',
  'Get the payment details again': 'ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦੁਬਾਰਾ ਲਓ',
  'Ask anything in the chat': 'ਚੈਟ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛੋ',
  'Answers based on the rule books': 'ਜਵਾਬ ਨਿਯਮ-ਕਿਤਾਬਾਂ ਦੇ ਆਧਾਰ ’ਤੇ',
  'Hindi or English, any time': 'ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ, ਕਿਸੇ ਵੀ ਸਮੇਂ',
  'Your plan page': 'ਤੁਹਾਡੇ ਪਲਾਨ ਦਾ ਪੰਨਾ',
  'When the pump opens: Dealer Kavach': 'ਜਦੋਂ ਪੈਟਰੋਲ ਪੰਪ ਖੁੱਲ੍ਹਦਾ ਹੈ: Dealer Kavach',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ਪੈਟਰੋਲ ਪੰਪ ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ? 'I want to open a petrol pump' ਚੁਣਨਾ, ਛੋਟਾ ਫਾਰਮ, ₹199 + GST ਮਹੀਨਾਵਾਰ ਪਲਾਨ (ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ WhatsApp ਅਤੇ SMS ਉੱਤੇ), ਚੈਟ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛਣਾ, ਪਲਾਨ ਦਾ ਪੰਨਾ, ਅਤੇ Dealer Kavach ਵਿੱਚ ਜਾਣਾ।",
  "The manager's first day": 'ਮੈਨੇਜਰ ਦਾ ਪਹਿਲਾ ਦਿਨ',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'ਨਵੇਂ ਮੈਨੇਜਰ ਲਈ: ਸਾਈਨ ਇਨ ਕਰੋ (ਰਜਿਸਟਰ ਨਾ ਕਰੋ), ਆਪਣਾ ਪਾਸਵਰਡ, Today ਪੰਨਾ, ਮੈਨੇਜਰ ਚੈਟ, ਰਿਪੋਰਟ ਵਾਲਾ ਬਟਨ, ਫੋਟੋ ਜਾਂ ਕਾਗਜ਼ ਭੇਜਣਾ, ਅਤੇ Settings।',
  'Sign in (do not register)': 'ਸਾਈਨ ਇਨ ਕਰੋ (ਰਜਿਸਟਰ ਨਾ ਕਰੋ)',
  'Choose your own password': 'ਆਪਣਾ ਪਾਸਵਰਡ ਚੁਣੋ',
  'The Today page and the three buttons': 'Today ਪੰਨਾ ਅਤੇ ਤਿੰਨ ਬਟਨ',
  'Your one chat: the Manager chat': 'ਤੁਹਾਡੀ ਇੱਕ ਚੈਟ: ਮੈਨੇਜਰ ਚੈਟ',
  'When MDG asks for a photo or a paper': 'ਜਦੋਂ MDG ਫੋਟੋ ਜਾਂ ਕਾਗਜ਼ ਮੰਗਦੀ ਹੈ',
  'Settings: account, language, help videos': 'ਸੈਟਿੰਗਾਂ: ਖਾਤਾ, ਭਾਸ਼ਾ, ਮਦਦ ਵੀਡੀਓ',
  'How to send MDG your papers and licences': 'MDG ਨੂੰ ਆਪਣੇ ਕਾਗਜ਼ਾਤ ਅਤੇ ਲਾਇਸੈਂਸ ਕਿਵੇਂ ਭੇਜੋ',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG ਚੈਟ ਵਿੱਚ ਕਾਗਜ਼ ਮੰਗਦੀ ਹੈ: ਫੋਟੋ ਜਾਂ PDF ਭੇਜੋ, ਅਤੇ ਕਿਸੇ ਕਾਗਜ਼ ਦੇ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ MDG ਤੁਹਾਨੂੰ ਯਾਦ ਕਰਾਉਂਦੀ ਹੈ',
  'MDG keeps your papers and licences': 'MDG ਤੁਹਾਡੇ ਕਾਗਜ਼ਾਤ ਅਤੇ ਲਾਇਸੈਂਸ ਸੰਭਾਲ ਕੇ ਰੱਖਦੀ ਹੈ',
  'We ask for a paper in the chat': 'ਅਸੀਂ ਚੈਟ ਵਿੱਚ ਕਾਗਜ਼ ਮੰਗਦੇ ਹਾਂ',
  'Tap Send photo, take a clear photo': 'Send photo ਦਬਾਓ, ਸਾਫ਼ ਫੋਟੋ ਖਿੱਚੋ',
  'Sent, then received': 'ਭੇਜਿਆ, ਫਿਰ ਮਿਲ ਗਿਆ',
  'Photo not clear? Send it again': 'ਫੋਟੋ ਸਾਫ਼ ਨਹੀਂ ਹੈ? ਦੁਬਾਰਾ ਭੇਜੋ',
  'We remind you before the date runs out': 'ਤਾਰੀਖ਼ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਯਾਦ ਕਰਾਉਂਦੇ ਹਾਂ',
  'Any question, ask in chat': 'ਕੋਈ ਵੀ ਸਵਾਲ ਹੋਵੇ, ਚੈਟ ਵਿੱਚ ਪੁੱਛੋ',
  'Payments & receipts: your bills, receipts and GST invoices':
    'ਭੁਗਤਾਨ ਅਤੇ ਰਸੀਦਾਂ: ਤੁਹਾਡੇ ਬਿੱਲ, ਰਸੀਦਾਂ ਅਤੇ GST ਇਨਵੌਇਸ',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ਤੁਹਾਡੇ ਬਿੱਲ ਐਪ ਵਿੱਚ ਕਿੱਥੇ ਹਨ: Settings ਵਿੱਚ ਭੁਗਤਾਨ ਅਤੇ ਰਸੀਦਾਂ (ਸਿਰਫ਼ ਮਾਲਕ ਲਈ), ਹਰ ਬਿੱਲ ਕਿੱਥੇ ਤੱਕ ਪਹੁੰਚਿਆ ਹੈ, ਪੂਰੇ ਹੋਏ ਬਿੱਲ ਦੀ ਰਸੀਦ, ਅਤੇ ਉਸ ਦਾ GST ਇਨਵੌਇਸ ਖੋਲ੍ਹਣਾ ਤੇ ਡਾਊਨਲੋਡ ਕਰਨਾ।',
  'Your bills and where each one stands': 'ਤੁਹਾਡੇ ਬਿੱਲ ਅਤੇ ਹਰ ਇੱਕ ਦੀ ਸਥਿਤੀ',
  'Open a bill that is done: the receipt': 'ਪੂਰਾ ਹੋਇਆ ਬਿੱਲ ਖੋਲ੍ਹੋ: ਰਸੀਦ',
  'If the invoice says it is being prepared': 'ਜੇ ਇਨਵੌਇਸ ਕਹੇ ਕਿ ਇਹ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ',
  'Adding a warrior': 'ਵਾਰੀਅਰ ਜੋੜਨਾ',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'ਆਪਣੇ ਪੈਟਰੋਲ ਪੰਪ ’ਤੇ ਕੰਮ ਕਰਨ ਵਾਲਿਆਂ (ਵਾਰੀਅਰਾਂ) ਨੂੰ ਐਪ ਵਿੱਚ ਜੋੜੋ: ਨਾਮ ਲਿਖੋ, ਚਾਹੋ ਤਾਂ ਫ਼ੋਨ ਅਤੇ ਭੂਮਿਕਾ ਲਿਖੋ, ਫਿਰ ਸੇਵ ਕਰੋ',
  'Who the warriors are': 'ਵਾਰੀਅਰ ਕੌਣ ਹਨ',
  "Type the warrior's name": 'ਵਾਰੀਅਰ ਦਾ ਨਾਮ ਲਿਖੋ',
  'Phone and role (optional)': 'ਫ਼ੋਨ ਅਤੇ ਭੂਮਿਕਾ (ਜ਼ਰੂਰੀ ਨਹੀਂ)',
  'Save the warrior': 'ਵਾਰੀਅਰ ਨੂੰ ਸੇਵ ਕਰੋ',
  'The warrior is added': 'ਵਾਰੀਅਰ ਜੋੜ ਦਿੱਤਾ ਗਿਆ ਹੈ',
  'Adding more warriors': 'ਹੋਰ ਵਾਰੀਅਰ ਜੋੜਨਾ',
  'Giving staff points and submitting them': 'ਸਟਾਫ਼ ਨੂੰ ਪੁਆਇੰਟ ਦੇਣਾ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰਨਾ',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'Warriors & points ਵਿੱਚ: ਚੁਣੋ ਕਿ ਕੰਮ ਕਿਸ ਨੇ ਕੀਤਾ ਅਤੇ ਕੀ ਕੀਤਾ (ਪੁਆਇੰਟ ਹਰ ਕਤਾਰ ਵਿੱਚ ਹਨ), ਉਸ ਨੂੰ ਸੂਚੀ ਵਿੱਚ ਜੋੜੋ, ਫਿਰ ਕਾਗਜ਼ ਦੇ ਰਿਕਾਰਡ ਦੀ ਫੋਟੋ ਨਾਲ ਜਮ੍ਹਾਂ ਕਰੋ। ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਬਾਅਦ ਪੁਆਇੰਟ ਬੋਰਡ ਵਿੱਚ ਜੁੜ ਜਾਂਦੇ ਹਨ; ਜਮ੍ਹਾਂ ਕੀਤੀ ਸੂਚੀ ਐਪ ਵਿੱਚ ਬਦਲੀ ਨਹੀਂ ਜਾ ਸਕਦੀ।',
  'Give points: who did the work': 'ਪੁਆਇੰਟ ਦਿਓ: ਕਿਸ ਨੇ ਕੰਮ ਕੀਤਾ',
  'Pick what they did, the points beside each': 'ਚੁਣੋ ਕਿ ਉਨ੍ਹਾਂ ਨੇ ਕੀ ਕੀਤਾ, ਹਰ ਇੱਕ ਦੇ ਨਾਲ ਪੁਆਇੰਟ',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "ਜਿਸ ਨੇ ਵੀ ਕੀਤਾ, 'Other' ਕੰਮ ਦਾ ਵੇਰਵਾ, ਸੂਚੀ ਵਿੱਚ ਜੋੜੋ",
  'Pending submission: the list waits': 'ਜਮ੍ਹਾਂ ਹੋਣਾ ਬਾਕੀ: ਸੂਚੀ ਉਡੀਕ ਕਰਦੀ ਹੈ',
  'Final submit, with a photo of the paper record': 'ਆਖ਼ਰੀ ਜਮ੍ਹਾਂ, ਕਾਗਜ਼ੀ ਰਿਕਾਰਡ ਦੀ ਫੋਟੋ ਨਾਲ',
  'Points join the board once submitted': 'ਜਮ੍ਹਾਂ ਹੁੰਦੇ ਹੀ ਪੁਆਇੰਟ ਬੋਰਡ ਵਿੱਚ ਜੁੜ ਜਾਂਦੇ ਹਨ',
  'Why we need your login': 'ਸਾਨੂੰ ਤੁਹਾਡਾ ਲੌਗਇਨ ਕਿਉਂ ਚਾਹੀਦਾ ਹੈ',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'ਬਿੱਲ ਦਾ ਪਤਾ ਸੇਵ ਹੁੰਦਿਆਂ ਹੀ ਚੈਟ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਲੌਗਇਨ ਬਾਕਸ: ਦੋਵਾਂ ਪੋਰਟਲਾਂ, SDMS ਅਤੇ IRAS, ਦੀ ਯੂਜ਼ਰ ID ਅਤੇ ਪਾਸਵਰਡ, ਅਤੇ ਇਹ ਕਿਵੇਂ ਸੁਰੱਖਿਅਤ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।',
  'Both portal logins': 'ਦੋਵੇਂ ਪੋਰਟਲ ਲੌਗਇਨ',
  'What each portal holds': 'ਹਰ ਪੋਰਟਲ ਵਿੱਚ ਕੀ ਹੈ',
  "MDG's team works for you": 'MDG ਦੀ ਟੀਮ ਤੁਹਾਡੇ ਲਈ ਕੰਮ ਕਰਦੀ ਹੈ',
  'Everything arrives in this chat': 'ਸਭ ਕੁਝ ਇਸ ਚੈਟ ਵਿੱਚ ਆਉਂਦਾ ਹੈ',
  'Your password is kept safe': 'ਤੁਹਾਡਾ ਪਾਸਵਰਡ ਸੁਰੱਖਿਅਤ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ',
  'The login box': 'ਲੌਗਇਨ ਬਾਕਸ',
  'If you change the password': 'ਜੇ ਤੁਸੀਂ ਪਾਸਵਰਡ ਬਦਲੋ',
  'The portal login box for BPCL and HPCL pumps': 'BPCL ਅਤੇ HPCL ਪੈਟਰੋਲ ਪੰਪਾਂ ਲਈ ਪੋਰਟਲ ਲੌਗਇਨ ਬਾਕਸ',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'ਬਿੱਲ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਚੈਟ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਬਾਕਸ: BPCL ਪੈਟਰੋਲ ਪੰਪ ਲਈ BPCL ਪੋਰਟਲ ਅਤੇ BROMA/eConnect, HPCL ਪੈਟਰੋਲ ਪੰਪ ਲਈ HPCL ਪੋਰਟਲ; ਇਸ ਨੂੰ ਭਰਨਾ, ਸੇਵ ਕਰਨਾ, ਅਤੇ ਪਾਸਵਰਡ ਬਦਲਣ ਉੱਤੇ ਕੀ ਕਰਨਾ ਹੈ।',
  'Right after the bill, the box arrives in the chat': 'ਬਿੱਲ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਬਾਕਸ ਚੈਟ ਵਿੱਚ ਆਉਂਦਾ ਹੈ',
  'Which portals: BPCL two, HPCL one': 'ਕਿਹੜੇ ਪੋਰਟਲ: BPCL ਦੇ ਦੋ, HPCL ਦਾ ਇੱਕ',
  'Fill in the user ID and password, then Save': 'ਯੂਜ਼ਰ ID ਅਤੇ ਪਾਸਵਰਡ ਭਰੋ, ਫਿਰ Save ਦਬਾਓ',
  'Kept safe, never shown in the chat': 'ਸੁਰੱਖਿਅਤ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ, ਚੈਟ ਵਿੱਚ ਕਦੇ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ',
  'All logins in: the strip moves on': 'ਸਾਰੇ ਲੌਗਇਨ ਭਰੇ ਗਏ: ਪੱਟੀ ਅੱਗੇ ਵਧਦੀ ਹੈ',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL ਪੈਟਰੋਲ ਪੰਪ: ਫਿਰ ਪਿਛਲੀ ਨਿਰੀਖਣ ਰਿਪੋਰਟ ਦੀ ਫੋਟੋ',
  'Password changed? Press Change': 'ਪਾਸਵਰਡ ਬਦਲਿਆ? Change ਦਬਾਓ',
  'Settings: profile, password, language and log out':
    'Settings: ਪ੍ਰੋਫਾਈਲ, ਪਾਸਵਰਡ, ਭਾਸ਼ਾ ਅਤੇ ਲੌਗ ਆਊਟ',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'Settings ਵਿੱਚ ਕੀ ਹੈ ਅਤੇ ਇਸ ਨੂੰ ਕਿਵੇਂ ਵਰਤਣਾ ਹੈ: ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ, ਪਾਸਵਰਡ ਬਦਲਣਾ, ਭਾਸ਼ਾ ਬਦਲਣੀ, ਸੂਚਨਾਵਾਂ ਵਾਲੀ ਕਤਾਰ (ਚਾਲੂ, ਬੰਦ, ਹਾਲੇ ਚਾਲੂ ਨਹੀਂ ਕੀਤੀ), ਇੱਕ ਤੋਂ ਵੱਧ ਪੈਟਰੋਲ ਪੰਪ ਹੋਣ ਤਾਂ ਪੰਪ ਬਦਲਣਾ, ਅਤੇ ਲੌਗ ਆਊਟ ਕਰਨਾ।',
  'Open Settings and see your profile': 'ਸੈਟਿੰਗਾਂ ਖੋਲ੍ਹੋ ਅਤੇ ਆਪਣੀ ਪ੍ਰੋਫ਼ਾਈਲ ਵੇਖੋ',
  'Change your password: Account': 'ਆਪਣਾ ਪਾਸਵਰਡ ਬਦਲੋ: Account',
  'Change the language': 'ਭਾਸ਼ਾ ਬਦਲੋ',
  'The notifications row': 'ਸੂਚਨਾ ਵਾਲੀ ਕਤਾਰ',
  'More than one pump: Switch pump': 'ਇੱਕ ਤੋਂ ਵੱਧ ਪੈਟਰੋਲ ਪੰਪ: Switch pump',
  'Log out': 'ਲੌਗ ਆਊਟ',
  'Your setup, step by step': 'ਤੁਹਾਡਾ ਸੈੱਟਅੱਪ, ਕਦਮ-ਦਰ-ਕਦਮ',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'ਇਸ ਚੈਟ ਵਿੱਚ ਸੈੱਟਅੱਪ ਦੇ ਪੰਜ ਕਦਮ: ਕੰਪਨੀ, ਬਿੱਲ ਦਾ ਪਤਾ, ਭੁਗਤਾਨ, ਲੌਗਇਨ, ਸ਼ੁਰੂਆਤ। ਬਿੱਲ ਦਾ ਪਤਾ ਸੇਵ ਹੁੰਦਿਆਂ ਹੀ ਬਿੱਲ ਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਕੁਝ ਵੀ ਭੁਗਤਾਨ ਦੀ ਉਡੀਕ ਨਹੀਂ ਕਰਦਾ: ਲੌਗਇਨ ਵਾਲਾ ਕਦਮ ਇੱਕਦਮ ਖੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ। ਅਟਕ ਗਏ? ਟੀਮ ਫ਼ੋਨ ਉੱਤੇ ਤੁਹਾਡੇ ਨਾਲ ਮਿਲ ਕੇ ਕਦਮ ਭਰ ਦਿੰਦੀ ਹੈ।',
  'You are registered': 'ਤੁਸੀਂ ਰਜਿਸਟਰ ਹੋ ਗਏ ਹੋ',
  'The strip at the top': 'ਉੱਪਰ ਦੀ ਪੱਟੀ',
  'Step 1: Company': 'ਕਦਮ 1: ਕੰਪਨੀ',
  'Step 2: Bill address': 'ਕਦਮ 2: ਬਿੱਲ ਦਾ ਪਤਾ',
  'Step 3: Payment': 'ਕਦਮ 3: ਭੁਗਤਾਨ',
  'Step 4: Logins': 'ਕਦਮ 4: ਲੌਗਇਨ',
  'Last step: Start': 'ਆਖ਼ਰੀ ਕਦਮ: ਸ਼ੁਰੂ',
  'If a step waits or you get stuck': 'ਜੇ ਕੋਈ ਕਦਮ ਰੁਕਿਆ ਹੋਵੇ ਜਾਂ ਤੁਸੀਂ ਅਟਕ ਜਾਓ',
  'Credit & DOD: how much to deposit, and by when':
    'Credit & DOD: ਕਿੰਨੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਨੀ ਹੈ, ਅਤੇ ਕਦੋਂ ਤੱਕ',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'ਜਮ੍ਹਾਂ ਕਰਨ ਵਾਲੀ ਰਕਮ ਅਤੇ ਕਦੋਂ ਤੱਕ: Today ਉੱਤੇ ਬਕਾਏ ਵਾਲੀ ਟਾਈਲ, ਫਿਰ ਰਿਪੋਰਟ ਜਿਸ ਵਿੱਚ ਰਕਮ, ਤਾਰੀਖ਼, ਬਾਕੀ ਦਿਨ ਅਤੇ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ ਦਾ ਗੋਲਾ ਹੈ।',
  'How much to deposit, and by when': 'ਕਿੰਨੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਨੀ ਹੈ, ਅਤੇ ਕਦੋਂ ਤੱਕ',
  'The amount, the date, the days left': 'ਰਕਮ, ਤਾਰੀਖ਼, ਬਾਕੀ ਦਿਨ',
  'Your credit limit: used and left': 'ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ: ਵਰਤੀ ਅਤੇ ਬਾਕੀ',
  'Nothing to work out': 'ਕੁਝ ਹਿਸਾਬ ਨਹੀਂ ਲਾਉਣਾ',
  'To start: your SDMS login': 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ: ਤੁਹਾਡਾ SDMS ਲੌਗਇਨ',
  'Ask it like this': 'ਇਸ ਤਰ੍ਹਾਂ ਪੁੱਛੋ',
  'Daily Sales Report (DSR)': 'ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਰਿਪੋਰਟ (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਰਿਪੋਰਟ (DSR): Today ’ਤੇ ਵਿਕਰੀ ਵਾਲਾ ਟਾਇਲ, ਐਪ ਵਿੱਚ ਖੁੱਲ੍ਹਣ ਵਾਲੀ ਰਿਪੋਰਟ (ਵਿਕਰੀ, ਸਟਾਕ, ਪ੍ਰਾਪਤੀਆਂ, ਰਜਿਸਟਰ ਦੀ ਆਪਣੀ ਸਾਰਣੀ), ਚੈਟ ਵਿੱਚ ਰਿਪੋਰਟ ਦਾ ਬਟਨ, ਅਤੇ ਤੁਸੀਂ ਚੈਟ ਵਿੱਚ ਕੀ ਪੁੱਛ ਸਕਦੇ ਹੋ।',
  'The sales tile on Today': 'Today ’ਤੇ ਵਿਕਰੀ ਵਾਲਾ ਟਾਇਲ',
  'The report: sales, stock, received': 'ਰਿਪੋਰਟ: ਵਿਕਰੀ, ਸਟਾਕ, ਪ੍ਰਾਪਤ ਹੋਇਆ',
  "The register's own table": 'ਰਜਿਸਟਰ ਦੀ ਆਪਣੀ ਸਾਰਣੀ',
  'The report button in the chat': 'ਚੈਟ ਵਿੱਚ ਰਿਪੋਰਟ ਦਾ ਬਟਨ',
  'The team does the rest': 'ਬਾਕੀ ਸਭ ਟੀਮ ਕਰਦੀ ਹੈ',
  'Fuel orders from the chat': 'ਚੈਟ ਤੋਂ ਬਾਲਣ ਦੇ ਆਰਡਰ',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'ਚੈਟ ਵਿੱਚ ਟੈਂਕਰ ਲੋਡ ਦਾ ਆਰਡਰ ਕਰੋ ਅਤੇ ਰੱਦ ਕਰੋ: ਅਸੀਂ ਸਿਰਫ਼ ਉਹੀ ਪੁੱਛਦੇ ਹਾਂ ਜੋ ਘੱਟ ਹੈ, ਪੂਰਾ ਆਰਡਰ ਤੁਹਾਨੂੰ ਲਿਖ ਕੇ ਵਾਪਸ ਦੱਸਦੇ ਹਾਂ, ਅਤੇ ਤੁਹਾਡੀ ਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਕੁਝ ਵੀ ਨਹੀਂ ਕਰਦੇ।',
  'Order in the chat': 'ਚੈਟ ਵਿੱਚ ਆਰਡਰ',
  'We ask only what is missing': 'ਅਸੀਂ ਸਿਰਫ਼ ਉਹੀ ਪੁੱਛਦੇ ਹਾਂ ਜੋ ਘੱਟ ਹੈ',
  'Your own tanker or a hired one': 'ਆਪਣਾ ਟੈਂਕਰ ਜਾਂ ਕਿਰਾਏ ਦਾ',
  'The whole order is written back to you': 'ਪੂਰਾ ਆਰਡਰ ਤੁਹਾਨੂੰ ਲਿਖ ਕੇ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ',
  'Nothing is placed without your yes': 'ਤੁਹਾਡੀ ਹਾਂ ਤੋਂ ਬਿਨਾਂ ਕੁਝ ਨਹੀਂ ਲਗਾਇਆ ਜਾਂਦਾ',
  'After the yes': 'ਹਾਂ ਤੋਂ ਬਾਅਦ',
  'When a load is already in': 'ਜਦੋਂ ਲੋਡ ਪਹਿਲਾਂ ਹੀ ਆ ਚੁੱਕਾ ਹੋਵੇ',
  'The tanker number comes to the chat': 'ਟੈਂਕਰ ਦਾ ਨੰਬਰ ਚੈਟ ਵਿੱਚ ਆ ਜਾਂਦਾ ਹੈ',
  'Cancelling, the same way': 'ਰੱਦ ਕਰਨਾ, ਇਸੇ ਤਰ੍ਹਾਂ',
  'If the order is refused': 'ਜੇ ਆਰਡਰ ਤੋਂ ਇਨਕਾਰ ਹੋ ਜਾਵੇ',
  'Say it like this': 'ਇਸ ਤਰ੍ਹਾਂ ਕਹੋ',
  'Load planner': 'ਲੋਡ ਪਲੈਨਰ',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'ਅਗਲਾ ਟੈਂਕਰ ਕਦੋਂ ਮੰਗਵਾਉਣਾ ਹੈ: Today ਤੋਂ ਅਤੇ ਚੈਟ ਦੇ ਬਟਨ ਤੋਂ ਅਗਲੇ ਟੈਂਕਰ ਦੀ ਰਿਪੋਰਟ, ਅੱਜ ਆਰਡਰ ਕਰਨਾ ਹੈ ਜਾਂ ਨਹੀਂ, ਕਿਹੜਾ ਬਾਲਣ ਅਤੇ ਹਰ ਖ਼ਾਨੇ ਵਿੱਚ ਕਿੰਨਾ ਪੈਂਦਾ ਹੈ, ਆਉਣ ਵਾਲੇ ਦਿਨਾਂ ਦੀ ਯੋਜਨਾ, ਅਤੇ ਚੈਟ ਵਿੱਚ ਪੁੱਛਣਾ।',
  'When to order the next tanker': 'ਅਗਲਾ ਟੈਂਕਰ ਕਦੋਂ ਮੰਗਵਾਉਣਾ ਹੈ',
  'It goes with the daily sales report': 'ਇਹ ਰੋਜ਼ ਦੀ ਵਿਕਰੀ ਰਿਪੋਰਟ ਨਾਲ ਆਉਂਦਾ ਹੈ',
  'The Next tanker button in the chat': 'ਚੈਟ ਵਿੱਚ ਅਗਲਾ ਟੈਂਕਰ ਬਟਨ',
  'Order today or not': 'ਅੱਜ ਆਰਡਰ ਕਰਨਾ ਹੈ ਜਾਂ ਨਹੀਂ',
  'Which fuel in each compartment': 'ਹਰ ਖਾਨੇ ਵਿੱਚ ਕਿਹੜਾ ਬਾਲਣ',
  'The plan for the coming days': 'ਆਉਣ ਵਾਲੇ ਦਿਨਾਂ ਦੀ ਯੋਜਨਾ',
  'Order by it': 'ਇਸੇ ਹਿਸਾਬ ਨਾਲ ਆਰਡਰ ਕਰੋ',
  'Stock in your tanks': 'ਤੁਹਾਡੇ ਟੈਂਕਾਂ ਵਿੱਚ ਸਟਾਕ',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'ਨਵੀਂ ਸੇਵਾ: ਪੁੱਛੋ ਕਿ ਤੁਹਾਡੇ ਟੈਂਕਾਂ ਵਿੱਚ ਕਿੰਨਾ ਬਾਲਣ ਹੈ। ਚੈਟ ਵਿੱਚ ਟੈਂਕ ਸਟਾਕ ਬਟਨ, ਹਰ ਟੈਂਕ ਦੇ ਬਾਲਣ ਅਤੇ ਪਾਣੀ ਵਾਲੀ ਰਿਪੋਰਟ, ਰੀਡਿੰਗ ਦਾ ਸਮਾਂ, ਅਤੇ ਮਾਲਕ ਤੇ ਮੈਨੇਜਰ ਦੋਵੇਂ ਪੁੱਛ ਸਕਦੇ ਹਨ।',
  'New: stock in your tanks': 'ਨਵਾਂ: ਤੁਹਾਡੇ ਟੈਂਕਾਂ ਵਿੱਚ ਸਟਾਕ',
  'Ask in your own words': 'ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਪੁੱਛੋ',
  'Each tank, the water and the total': 'ਹਰ ਟੈਂਕ, ਪਾਣੀ ਅਤੇ ਕੁੱਲ',
  'The time of the reading': 'ਰੀਡਿੰਗ ਦਾ ਸਮਾਂ',
  'Owners and the manager': 'ਮਾਲਕ ਅਤੇ ਮੈਨੇਜਰ',
  'RO supply status': 'RO ਸਪਲਾਈ ਦੀ ਸਥਿਤੀ',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'ਕੀ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਸਪਲਾਈ ਚਾਲੂ ਹੈ: Today ਉੱਤੇ ਧਿਆਨ ਮੰਗਦਾ ਕਾਰਡ, ਸਥਿਤੀ ਅਤੇ ਗੇਟ ਵਾਲੀ ਰਿਪੋਰਟ, ਕੀ ਬਾਕੀ ਹੈ ਅਤੇ ਕੀ ਕਰਨਾ ਹੈ, ਜੋ ਠੀਕ ਹੈ ਉਸ ਉੱਤੇ ਟਿਕ, ਅਤੇ ਚੈਟ ਵਿੱਚ ਪੁੱਛਣਾ।',
  'Is supply open or not': 'ਸਪਲਾਈ ਚਾਲੂ ਹੈ ਜਾਂ ਨਹੀਂ',
  'It goes with the tank water checks': 'ਇਹ ਟੈਂਕ ਦੇ ਪਾਣੀ ਦੀ ਜਾਂਚ ਨਾਲ ਆਉਂਦਾ ਹੈ',
  'The report: the state at the top': 'ਰਿਪੋਰਟ: ਸਿਖਰ ਉੱਤੇ ਸਥਿਤੀ',
  'What is pending and what to do': 'ਕੀ ਬਾਕੀ ਹੈ ਅਤੇ ਕੀ ਕਰਨਾ ਹੈ',
  'What is fine has a tick': 'ਜੋ ਠੀਕ ਹੈ ਉਸ ਉੱਤੇ ਟਿਕ ਹੁੰਦਾ ਹੈ',
  'Tank water checks': 'ਟੈਂਕ ਦੇ ਪਾਣੀ ਦੀ ਜਾਂਚ',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ਟੈਂਕ ਵਿੱਚ ਪਾਣੀ ਦੀ ਜਾਂਚ: ਹਰ ਜਾਂਚ ਦਾ ਆਪਣਾ ਸਮਾਂ ਹੈ ਅਤੇ ਸਾਡੀ ਟੀਮ ਇਸ ਨੂੰ ਸਮੇਂ ਸਿਰ ਦਰਜ ਕਰਦੀ ਹੈ; Today ਉੱਤੇ ਪਾਣੀ ਵਾਲੀ ਟਾਈਲ, ਪੂਰੇ ਦਿਨ ਦੀ ਰਿਪੋਰਟ (ਦਰਜ ਹੋਈ ਜਾਂ ਛੁੱਟ ਗਈ), ਪੋਰਟਲ ਲੌਗਇਨ, ਅਤੇ ਚੈਟ ਵਿੱਚ ਪੁੱਛਣਾ।',
  'Every check has its own time': 'ਹਰ ਜਾਂਚ ਦਾ ਆਪਣਾ ਸਮਾਂ ਹੈ',
  'Our team files it on time': 'ਸਾਡੀ ਟੀਮ ਇਸ ਨੂੰ ਸਮੇਂ ਸਿਰ ਦਾਖ਼ਲ ਕਰਦੀ ਹੈ',
  'The water tile on Today': 'Today ਉੱਤੇ ਪਾਣੀ ਦੀ ਟਾਈਲ',
  "The report: the day's record": 'ਰਿਪੋਰਟ: ਦਿਨ ਦਾ ਰਿਕਾਰਡ',
  'What it needs: the SDMS login': 'ਇਸ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ: SDMS ਲੌਗਇਨ',
  'Reading your stock variation sheet': 'ਆਪਣੀ ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ ਸ਼ੀਟ ਪੜ੍ਹਨਾ',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'ਰੋਜ਼ਾਨਾ ਰਿਪੋਰਟ ਨਾਲ ਆਉਣ ਵਾਲੀ ਸਟਾਕ ਦੇ ਫ਼ਰਕ ਦੀ ਰਿਪੋਰਟ ਪੜ੍ਹਨਾ: ਕਿਹੜਾ ਬਾਲਣ ਘੱਟ ਹੈ ਜਾਂ ਠੀਕ ਹੈ, ਮਨਜ਼ੂਰ ਹੱਦ ਵਾਲੀ ਪੱਟੀ ਅਤੇ ਤੁਸੀਂ ਕਿੱਥੇ ਹੋ, ਮਾਈਨਸ ਅਤੇ ਪਲੱਸ, ਅਤੇ ਹੱਦ ਤੋਂ ਬਾਹਰ ਹੋਣ ਉੱਤੇ ਕੀ ਕਰਨਾ ਹੈ।',
  'The stock difference report': 'ਸਟਾਕ ਦੇ ਫ਼ਰਕ ਦੀ ਰਿਪੋਰਟ',
  'On top: which fuel, and the mark': 'ਸਿਖਰ ਉੱਤੇ: ਕਿਹੜਾ ਬਾਲਣ, ਅਤੇ ਨਿਸ਼ਾਨ',
  'The bar: the permitted band and where you are': 'ਪੱਟੀ: ਮਨਜ਼ੂਰ ਹੱਦ ਅਤੇ ਤੁਸੀਂ ਕਿੱਥੇ ਹੋ',
  'Minus is short, plus is over': 'ਮਾਇਨਸ ਘੱਟ ਹੈ, ਪਲੱਸ ਵੱਧ ਹੈ',
  'What to do when it is outside the limit': 'ਹੱਦ ਤੋਂ ਬਾਹਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਨਾ ਹੈ',
  'Tell the team in the chat': 'ਚੈਟ ਵਿੱਚ ਟੀਮ ਨੂੰ ਦੱਸੋ',
  'Do not stay quiet': 'ਚੁੱਪ ਨਾ ਰਹੋ',
  'What MDG does for your pump': 'MDG ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਕੀ ਕਰਦਾ ਹੈ',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG ਦੀ ਟੀਮ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਹਰ ਰੋਜ਼ ਕੀ ਕਰਦੀ ਹੈ, ਇੱਕ ਨਜ਼ਰ ਵਿੱਚ: ਵਿਕਰੀ ਦੀ ਰਿਪੋਰਟ ਅਤੇ ਸਟਾਕ ਦਾ ਫ਼ਰਕ, ਕ੍ਰੈਡਿਟ ਅਤੇ DOD, ਪਾਣੀ ਦੀ ਜਾਂਚ, ਟੈਂਕਰ, ਸਪਲਾਈ, ਕਾਗਜ਼ ਅਤੇ ਲਾਇਸੈਂਸ ਦੀਆਂ ਯਾਦ-ਦਹਾਨੀਆਂ, Kavach ਜਾਂਚਾਂ। ਸਭ ਕੁਝ Today, ਰਿਪੋਰਟ ਵਾਲੇ ਬਟਨ ਅਤੇ ਚੈਟ ਉੱਤੇ।',
  "MDG's team does the daily work": 'MDG ਦੀ ਟੀਮ ਰੋਜ਼ ਦਾ ਕੰਮ ਕਰਦੀ ਹੈ',
  'Everything comes to you': 'ਸਭ ਕੁਝ ਤੁਹਾਡੇ ਕੋਲ ਆਉਂਦਾ ਹੈ',
  'The sales report and the stock difference': 'ਵਿਕਰੀ ਰਿਪੋਰਟ ਅਤੇ ਸਟਾਕ ਦਾ ਫ਼ਰਕ',
  'Water checks, on time': 'ਪਾਣੀ ਦੀ ਜਾਂਚ, ਸਮੇਂ ਸਿਰ',
  'Tankers: the plan and the density': 'ਟੈਂਕਰ: ਯੋਜਨਾ ਅਤੇ ਘਣਤਾ',
  'Whether supply is open': 'ਸਪਲਾਈ ਚਾਲੂ ਹੈ ਜਾਂ ਨਹੀਂ',
  'Papers, licences and Kavach': 'ਕਾਗਜ਼ਾਤ, ਲਾਇਸੰਸ ਅਤੇ Kavach',
  'Ask anything': 'ਕੁਝ ਵੀ ਪੁੱਛੋ',
  "What's new in the app": 'ਐਪ ਵਿੱਚ ਨਵਾਂ ਕੀ ਹੈ',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ਐਪ ਹੁਣ Today ਉੱਤੇ ਖੁੱਲ੍ਹਦੀ ਹੈ: ਤੁਹਾਡਾ ਕੰਮ, ਧਿਆਨ ਮੰਗਦੀਆਂ ਗੱਲਾਂ, ਅੱਜ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ। ਚੈਟ ਵਿੱਚ ਰਿਪੋਰਟ ਬਟਨ ਜੋ ਰਿਪੋਰਟ ਨੂੰ ਐਪ ਦੇ ਅੰਦਰ ਖੋਲ੍ਹਦਾ ਹੈ, Share ਅਤੇ Close, ਅਤੇ ਹੇਠਾਂ ਤਿੰਨ ਟੈਬ: Today, Chats, Reports।',
  'Your work, one at a time': 'ਤੁਹਾਡਾ ਕੰਮ, ਇੱਕ-ਇੱਕ ਕਰਕੇ',
  'Needs a look': 'ਧਿਆਨ ਮੰਗਦਾ ਹੈ',
  'Your pump today': 'ਅੱਜ ਤੁਹਾਡਾ ਪੈਟਰੋਲ ਪੰਪ',
  'The sales report table': 'ਵਿਕਰੀ ਰਿਪੋਰਟ ਦੀ ਸਾਰਣੀ',
  'The three tabs': 'ਤਿੰਨ ਟੈਬ',
  'The letterhead for the letter of authorization': 'ਅਧਿਕਾਰ ਪੱਤਰ ਲਈ ਲੈਟਰਹੈੱਡ',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'MDG ਹਰ ਕੰਮ ਦੀ ਇਜਾਜ਼ਤ ਨਾਲ ਆਉਣ ਵਾਲੀ ਅਧਿਕਾਰ ਚਿੱਠੀ ਆਪ ਲਿਖਦੀ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰਦੀ ਹੈ; ਤੁਸੀਂ ਕੁਝ ਵੀ ਦਸਤਖ਼ਤ ਨਹੀਂ ਕਰਨਾ। ਪਹਿਲੀ ਵਾਰ ਲੈਟਰਹੈੱਡ ਚੁਣੋ: ਆਪਣੀ ਖਾਲੀ ਸ਼ੀਟ ਦੀ ਫੋਟੋ, ਜਾਂ MDG ਦਾ ਆਪਣਾ। ਤੁਸੀਂ ਇੱਕ ਵਾਰ ਹੀ ਚੁਣਦੇ ਹੋ।',
  'MDG writes the letter, you sign nothing': 'MDG ਪੱਤਰ ਲਿਖਦਾ ਹੈ, ਤੁਸੀਂ ਕੁਝ ਦਸਤਖ਼ਤ ਨਹੀਂ ਕਰਦੇ',
  'Choose the letterhead, once': 'ਇੱਕ ਵਾਰ ਲੈਟਰਹੈੱਡ ਚੁਣੋ',
  'A photo of your own letterhead': 'ਤੁਹਾਡੇ ਆਪਣੇ ਲੈਟਰਹੈੱਡ ਦੀ ਫੋਟੋ',
  "MDG's letterhead": 'MDG ਦਾ ਲੈਟਰਹੈੱਡ',
  'You choose only once': 'ਤੁਸੀਂ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਚੁਣਦੇ ਹੋ',
  'Autopay did not go through': 'Autopay ਪੂਰਾ ਨਹੀਂ ਹੋਇਆ',
  'This outlet is not active any more.': 'ਇਹ ਪੈਟਰੋਲ ਪੰਪ ਹੁਣ ਚਾਲੂ ਨਹੀਂ ਹੈ।',
  'This account is no longer active.': 'ਇਹ ਖਾਤਾ ਹੁਣ ਚਾਲੂ ਨਹੀਂ ਹੈ।',
  'That report just changed. Try again.': 'ਉਹ ਰਿਪੋਰਟ ਹੁਣੇ ਬਦਲ ਗਈ ਹੈ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'ਹੁਣ ਭਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ: ਮਹੀਨਾ ਬਦਲ ਗਿਆ ਹੈ ਅਤੇ ਕੁੱਲ ਵਿੱਚ ਪੂਰਾ ਮਹੀਨਾ ਆ ਜਾਂਦਾ ਹੈ।',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1 ਤਾਰੀਖ਼ ਤੋਂ {days} ਤਾਰੀਖ਼ ਤੱਕ ਵਿਕੇ ਲੀਟਰ ਦੱਸੋ, 0 ਤੋਂ {max} ਤੱਕ ਦੇ ਨੰਬਰ ਵਜੋਂ।',
  'The figure could not be saved to the DSR settings.':
    'ਇਹ ਅੰਕੜਾ DSR ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ।',
  'That DU has nothing pending any more.': 'ਉਸ DU ਦਾ ਹੁਣ ਕੁਝ ਵੀ ਬਾਕੀ ਨਹੀਂ ਹੈ।',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'ਇਹ ਹੁਣੇ IndianOil ਨੂੰ ਜਮ੍ਹਾਂ ਕਰਵਾਇਆ ਜਾ ਰਿਹਾ ਹੈ। ਇੱਕ ਮਿੰਟ ਉਡੀਕ ਕਰੋ।',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ ਸਾਡੇ ਕੋਲ ਅਜੇ ਨਹੀਂ ਹੈ। ਇਸ ਨੂੰ ਅੱਪਲੋਡ ਕਰੋ, ਜਾਂ eMaaptaul ਤੋਂ ਲਿਆਓ।',
  'Something is still missing. Fill every step first.': 'ਕੁਝ ਅਜੇ ਵੀ ਬਾਕੀ ਹੈ। ਪਹਿਲਾਂ ਹਰ ਕਦਮ ਭਰੋ।',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ਪੋਰਟਲ ਤੋਂ ਇਵੈਂਟ {id} ਦੀ OTP ਤਾਰੀਖ਼ ਪੜ੍ਹੀ ਨਹੀਂ ਜਾ ਸਕੀ, ਇਸ ਲਈ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦੀ ਤਾਰੀਖ਼ ਪਤਾ ਨਹੀਂ ਹੈ। MDG ਦੀ ਟੀਮ ਇਸ ਨੂੰ ਵੇਖੇਗੀ।',
  'That file was not uploaded for this outlet. Upload it again.':
    'ਉਹ ਫ਼ਾਈਲ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਅੱਪਲੋਡ ਨਹੀਂ ਹੋਈ ਸੀ। ਇਸ ਨੂੰ ਦੁਬਾਰਾ ਅੱਪਲੋਡ ਕਰੋ।',
  'The upload did not arrive. Upload the file again.':
    'ਅੱਪਲੋਡ ਪਹੁੰਚਿਆ ਨਹੀਂ। ਫ਼ਾਈਲ ਦੁਬਾਰਾ ਅੱਪਲੋਡ ਕਰੋ।',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP acknowledgement ਸੇਵਾ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਨਾਲ ਜੁੜੀ ਹੋਈ ਨਹੀਂ ਹੈ।',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ DU OTP acknowledgement ਸੇਵਾ ਫ਼ਿਲਹਾਲ ਰੋਕੀ ਹੋਈ ਹੈ।',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ਡ੍ਰਿਲ ਸਿਰਫ਼ ਅੱਜ ਜਾਂ ਬੀਤੇ ਕੱਲ੍ਹ ਲਈ ਦਰਜ ਹੋ ਸਕਦੀ ਹੈ। ਦਿਨ ਦੁਬਾਰਾ ਚੁਣੋ।',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'ਅੱਜ ਲਈ ਡ੍ਰਿਲ ਦਰਜ ਕਰਨ ਵਿੱਚ ਹਾਲੇ ਬਹੁਤ ਜਲਦੀ ਹੈ। ਬੀਤੇ ਕੱਲ੍ਹ ਚੁਣੋ, ਜਾਂ ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'ਉਹ ਫੋਟੋ 5 MB ਤੋਂ ਵੱਡੀ ਹੈ, ਜੋ IndianOil ਦਾ ਪੇਜ ਨਹੀਂ ਲੈਂਦਾ। ਛੋਟੀ ਫੋਟੋ ਭੇਜੋ।',
  'That file is not a picture. Send a photo of the drill.':
    'ਉਹ ਫ਼ਾਈਲ ਤਸਵੀਰ ਨਹੀਂ ਹੈ। ਡ੍ਰਿਲ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ਉਹ ਫ਼ਾਈਲ JPEG, PNG ਜਾਂ WebP ਤਸਵੀਰ ਨਹੀਂ ਹੈ। ਡ੍ਰਿਲ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'A mock drill report is already open for this outlet.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਮੌਕ ਡ੍ਰਿਲ ਦੀ ਰਿਪੋਰਟ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹੀ ਹੈ।',
  'There is no mock drill report open. Start one first.':
    'ਕੋਈ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਖੁੱਲ੍ਹੀ ਨਹੀਂ ਹੈ। ਪਹਿਲਾਂ ਇੱਕ ਸ਼ੁਰੂ ਕਰੋ।',
  'There is no mock drill report open.': 'ਕੋਈ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਖੁੱਲ੍ਹੀ ਨਹੀਂ ਹੈ।',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'ਇਹ ਹੁਣੇ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਖ਼ਲ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ। ਇੱਕ ਮਿੰਟ ਉਡੀਕ ਕਰੋ।',
  'That report has already been sent. It cannot be changed now.':
    'ਉਹ ਰਿਪੋਰਟ ਪਹਿਲਾਂ ਹੀ ਭੇਜੀ ਜਾ ਚੁੱਕੀ ਹੈ। ਹੁਣ ਇਸ ਨੂੰ ਬਦਲਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ।',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil ਕੋਲ Field Officer ਦੀ ਮਨਜ਼ੂਰੀ ਲਈ ਇੱਕ ਮੌਕ ਡ੍ਰਿਲ ਰਿਪੋਰਟ ਪਹਿਲਾਂ ਹੀ ਉਡੀਕ ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਹਾਲੇ ਦੂਜੀ ਦਰਜ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ। ਅਸੀਂ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ; ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'The mock drill service is not switched on for this outlet.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਮੌਕ ਡ੍ਰਿਲ ਸੇਵਾ ਚਾਲੂ ਨਹੀਂ ਹੈ।',
  'The mock drill service is not attached to this outlet.':
    'ਮੌਕ ਡ੍ਰਿਲ ਸੇਵਾ ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਨਾਲ ਜੁੜੀ ਨਹੀਂ ਹੈ।',
  'The mock drill service is paused for this outlet.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਮੌਕ ਡ੍ਰਿਲ ਸੇਵਾ ਕੁਝ ਸਮੇਂ ਲਈ ਰੋਕੀ ਹੋਈ ਹੈ।',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'ਇਸ ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਹਾਲੇ ਤੱਕ ਕੋਈ ਮੌਕ ਡ੍ਰਿਲ ਮਨਜ਼ੂਰ ਨਹੀਂ ਹੋਈ। ਨਵੀਂ ਸ਼ੁਰੂ ਕਰੋ।',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'ਇਹ ਰਿਪੋਰਟ ਪਿਛਲੀ ਡ੍ਰਿਲ ਨੂੰ ਹੀ ਵਰਤਦੀ ਹੈ। ਕੋਈ ਹੋਰ ਐਮਰਜੈਂਸੀ ਚੁਣਨ ਲਈ “ਨਵੀਂ ਕਿਸਮ ਦੀ ਡ੍ਰਿਲ” ਚੁਣੋ।',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'ਇਹ ਰਿਪੋਰਟ ਪਿਛਲੀ ਡ੍ਰਿਲ ਦੀਆਂ ਫੋਟੋਆਂ ਹੀ ਵਰਤਦੀ ਹੈ। ਨਵੀਆਂ ਭੇਜਣ ਲਈ “ਨਵੀਂ ਕਿਸਮ ਦੀ ਡ੍ਰਿਲ” ਚੁਣੋ।',
  'Pick which emergency you practised first.': 'ਪਹਿਲਾਂ ਚੁਣੋ ਕਿ ਤੁਸੀਂ ਕਿਹੜੀ ਐਮਰਜੈਂਸੀ ਦਾ ਅਭਿਆਸ ਕੀਤਾ।',
  'Send both photos of the drill first ({n} are needed).':
    'ਪਹਿਲਾਂ ਡ੍ਰਿਲ ਦੀਆਂ ਦੋਵੇਂ ਫੋਟੋਆਂ ਭੇਜੋ ({n} ਚਾਹੀਦੀਆਂ ਹਨ)।',
  'Say which day you did the drill first (today or yesterday).':
    'ਪਹਿਲਾਂ ਦੱਸੋ ਕਿ ਡ੍ਰਿਲ ਕਿਸ ਦਿਨ ਕੀਤੀ ਸੀ (ਅੱਜ ਜਾਂ ਬੀਤੇ ਕੱਲ੍ਹ)।',
  'The scenario and both photos are needed first.': 'ਪਹਿਲਾਂ ਹਾਲਾਤ ਅਤੇ ਦੋਵੇਂ ਫੋਟੋਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।',
  'The approved drill is gone. Start a new one.': 'ਮਨਜ਼ੂਰ ਹੋਈ ਡ੍ਰਿਲ ਹੁਣ ਨਹੀਂ ਰਹੀ। ਨਵੀਂ ਸ਼ੁਰੂ ਕਰੋ।',
  'There is no step before this one.': 'ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਕਦਮ ਨਹੀਂ ਹੈ।',
  'That work permit is not here': 'ਉਹ ਵਰਕ ਪਰਮਿਟ ਇੱਥੇ ਨਹੀਂ ਹੈ',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG ਇਸ ਪੰਪ ਲਈ ਇਸ ਵੇਲੇ ਵਰਕ ਪਰਮਿਟ ਜਾਰੀ ਨਹੀਂ ਕਰ ਸਕਦਾ (ਸੇਵਾ ਰੋਕੀ ਹੋਈ ਹੈ ਜਾਂ SDMS ਲੌਗਇਨ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ)। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਆਪ SDMS ਵਿੱਚ ਜਾਰੀ ਕਰੋ, ਜਾਂ ਇਸ ਚੈਟ ਵਿੱਚ MDG ਦੀ ਟੀਮ ਨੂੰ ਪੁੱਛੋ।',
  'Finish the permit you are already filling in first.':
    'ਪਹਿਲਾਂ ਉਹ ਪਰਮਿਟ ਪੂਰਾ ਕਰੋ ਜੋ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਭਰ ਰਹੇ ਹੋ।',
  'That answer did not work. Please try again.':
    'ਉਹ ਜਵਾਬ ਕੰਮ ਨਹੀਂ ਆਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  'No such file': 'ਇਹ ਫ਼ਾਈਲ ਨਹੀਂ ਮਿਲੀ',
  'No such complaint': 'ਇਹ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਮਿਲੀ',
  'This one is not yours to answer': 'ਇਸ ਦਾ ਜਵਾਬ ਦੇਣਾ ਤੁਹਾਡੇ ਵੱਲੋਂ ਨਹੀਂ ਹੈ',
  'That is not one of the choices': 'ਇਹ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਨਹੀਂ ਹੈ',
  'Tell me what is still wrong': 'ਦੱਸੋ ਕਿ ਹੁਣ ਵੀ ਕੀ ਗ਼ਲਤ ਹੈ',
  'Pick one': 'ਇੱਕ ਚੁਣੋ',
  'That does not fit the question': 'ਇਹ ਸਵਾਲ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ',
  'Pick one of the buttons': 'ਬਟਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ',
  'That is not in the summary': 'ਇਹ ਸਾਰ ਵਿੱਚ ਨਹੀਂ ਹੈ',
  'It is not on the portal yet': 'ਇਹ ਹਾਲੇ ਪੋਰਟਲ ਉੱਤੇ ਨਹੀਂ ਹੈ',
  'I could not read that day': 'ਮੈਂ ਉਹ ਦਿਨ ਪੜ੍ਹ ਨਹੀਂ ਸਕਿਆ',
  'That day has not come yet': 'ਉਹ ਦਿਨ ਹਾਲੇ ਆਇਆ ਨਹੀਂ ਹੈ',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ਖਾਲੀ ਨਹੀਂ ਛੱਡਿਆ ਜਾ ਸਕਦਾ। ਕੋਈ ਜਵਾਬ ਚੁਣੋ।',
  '"{name}" — pick a state from the list.': '"{name}" — ਸੂਚੀ ਵਿੱਚੋਂ ਇੱਕ ਰਾਜ ਚੁਣੋ।',
  '"{name}" — pick one of the choices.': '"{name}" — ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਇੱਕ ਚੁਣੋ।',
  '"{name}" — write an answer.': '"{name}" — ਜਵਾਬ ਲਿਖੋ।',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ {max} ਅੱਖਰਾਂ ਜਾਂ ਇਸ ਤੋਂ ਘੱਟ ਰੱਖੋ।',
  '"{name}" — write a number.': '"{name}" — ਨੰਬਰ ਲਿਖੋ।',
  '"{name}" — the number cannot be less than {min}.': '"{name}" — ਨੰਬਰ {min} ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
  '"{name}" — the number cannot be more than {max}.': '"{name}" — ਨੰਬਰ {max} ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦਾ।',
  '"{name}" — answer yes or no.': '"{name}" — ਹਾਂ ਜਾਂ ਨਹੀਂ ਵਿੱਚ ਜਵਾਬ ਦਿਓ।',
  '"{name}" — pick a real date.': '"{name}" — ਕੋਈ ਅਸਲੀ ਤਾਰੀਖ਼ ਚੁਣੋ।',
  '"{name}" cannot be answered here.': '"{name}" ਦਾ ਜਵਾਬ ਇੱਥੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।',
  'One of these questions is not on the form any more. Please open the form again.':
    'ਇਹਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਸਵਾਲ ਹੁਣ ਫਾਰਮ ਵਿੱਚ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਫਾਰਮ ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ।',
  'DTO trade licence': 'DTO ਵਪਾਰਕ ਲਾਇਸੰਸ',
  'Electrical audit compliance': 'ਬਿਜਲੀ ਆਡਿਟ ਦੀ ਪਾਲਣਾ',
  'Density register page': 'ਘਣਤਾ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'ਉਸ ਦਿਨ ਦੇ ਘਣਤਾ ਰਜਿਸਟਰ ਦੇ ਪੰਨੇ ਦੀ ਇੱਕ ਸਿੱਧੀ ਫੋਟੋ, ਜਿਸ ਵਿੱਚ ਤਾਰੀਖ਼ ਅਤੇ ਹਰ ਲਾਈਨ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Send this register page?': 'ਇਹ ਰਜਿਸਟਰ ਦਾ ਪੰਨਾ ਭੇਜਣਾ ਹੈ?',
  'Fire NOC': 'ਫਾਇਰ NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ਫਾਇਰ NOC ਦਾ ਹਰ ਪੰਨਾ, ਜਿਸ ਵਿੱਚ ਇਸ ਦੀ ਮਿਆਦ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਸਾਫ਼ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Send your fire NOC?': 'ਆਪਣਾ ਫਾਇਰ NOC ਭੇਜਣਾ ਹੈ?',
  'A document MDG asked for': 'MDG ਵੱਲੋਂ ਮੰਗਿਆ ਗਿਆ ਇੱਕ ਕਾਗਜ਼',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG ਨੇ ਜਿਸ ਕਾਗਜ਼ ਦਾ ਨਾਮ ਦੱਸਿਆ ਹੈ, ਉਸ ਦੀ ਪੂਰੀ ਫੋਟੋ ਸਿੱਧੀ ਅਤੇ ਚੰਗੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਖਿੱਚੋ।',
  'Send this document?': 'ਇਹ ਕਾਗਜ਼ ਭੇਜਣਾ ਹੈ?',
  'Explosive (PESO) licence': 'ਵਿਸਫੋਟਕ (PESO) ਲਾਇਸੰਸ',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO ਲਾਇਸੰਸ ਦਾ ਹਰ ਪੰਨਾ, ਜਿਸ ਵਿੱਚ ਇਹ ਜਿਸ ਤਾਰੀਖ਼ ਤੱਕ ਚੱਲਦਾ ਹੈ, ਉਹ ਸਾਫ਼ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Send your explosive licence?': 'ਆਪਣਾ ਵਿਸਫੋਟਕ ਲਾਇਸੰਸ ਭੇਜਣਾ ਹੈ?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'ਪੂਰਾ ਵਪਾਰਕ ਲਾਇਸੰਸ, ਜਿਸ ਵਿੱਚ ਇਹ ਜਿਸ ਤਾਰੀਖ਼ ਤੱਕ ਚੱਲਦਾ ਹੈ, ਉਹ ਸਾਫ਼ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Send your trade licence?': 'ਆਪਣਾ ਵਪਾਰਕ ਲਾਇਸੰਸ ਭੇਜਣਾ ਹੈ?',
  'Weights & Measures licence': 'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦਾ ਲਾਇਸੰਸ',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'ਪੂਰਾ W&M ਲਾਇਸੰਸ, ਜਿਸ ਵਿੱਚ ਇਸ ਦੀ ਮਿਆਦ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਸਾਫ਼ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Send your Weights & Measures licence?': 'ਆਪਣਾ ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦਾ ਲਾਇਸੰਸ ਭੇਜਣਾ ਹੈ?',
  'Signed calibration claim letter': 'ਦਸਤਖ਼ਤ ਕੀਤਾ ਹੋਇਆ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵਾ ਪੱਤਰ',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG ਵੱਲੋਂ ਭੇਜਿਆ ਗਿਆ ਪੱਤਰ, ਜਿਸ ਨੂੰ ਮਾਲਕ ਨੇ ਪ੍ਰਿੰਟ ਕਰਕੇ ਦਸਤਖ਼ਤ ਅਤੇ ਮੋਹਰ ਲਗਾਈ ਹੋਵੇ, ਪੂਰਾ ਪੰਨਾ ਸਾਫ਼ ਪੜ੍ਹਿਆ ਜਾ ਸਕੇ।',
  'Send the signed letter?': 'ਦਸਤਖ਼ਤ ਕੀਤਾ ਹੋਇਆ ਪੱਤਰ ਭੇਜਣਾ ਹੈ?',
  'Happy Independence Day': 'ਆਜ਼ਾਦੀ ਦਿਵਸ ਮੁਬਾਰਕ',
  'Happy Republic Day': 'ਗਣਤੰਤਰ ਦਿਵਸ ਮੁਬਾਰਕ',
  'Happy Diwali': 'ਦੀਵਾਲੀ ਮੁਬਾਰਕ',
  'Happy Holi': 'ਹੋਲੀ ਮੁਬਾਰਕ',
  'Happy New Year': 'ਨਵਾਂ ਸਾਲ ਮੁਬਾਰਕ',
  "Update today's DSR (before 10 am)": 'ਅੱਜ ਦੀ DSR ਅੱਪਡੇਟ ਕਰੋ (ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਬੀਤੇ ਕੱਲ੍ਹ ਦੇ ਅੰਕੜੇ DSR ਬੁੱਕ ਵਿੱਚ ਉਤਾਰੋ। ਪੂਰੇ ਪੰਨੇ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Update density book (before 10 am)': 'ਘਣਤਾ ਬੁੱਕ ਅੱਪਡੇਟ ਕਰੋ (ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'ਅਸੀਂ ਇਹ ਉਸ ਘਣਤਾ ਰਜਿਸਟਰ ਦੇ ਪੰਨੇ ਤੋਂ ਪੜ੍ਹਦੇ ਹਾਂ ਜੋ ਤੁਸੀਂ ਹਰ ਸਵੇਰ ਭੇਜਦੇ ਹੋ। ਹੋਰ ਕੁਝ ਭੇਜਣ ਦੀ ਲੋੜ ਨਹੀਂ।',
  'Update stock board (by 10 am)': 'ਸਟਾਕ ਬੋਰਡ ਅੱਪਡੇਟ ਕਰੋ (ਸਵੇਰੇ 10 ਵਜੇ ਤੱਕ)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'ਬੋਰਡ ਉੱਤੇ ਸਵੇਰ ਦਾ ਸਟਾਕ ਲਿਖੋ। ਫੋਟੋ ਵਿੱਚ ਪੂਰਾ ਬੋਰਡ ਅਤੇ ਅੱਜ ਦੀ ਤਾਰੀਖ਼ ਦਿਖਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Fill toilet inspection sheet': 'ਪਖਾਨੇ ਦੀ ਨਿਰੀਖਣ ਸ਼ੀਟ ਭਰੋ',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'ਸ਼ੀਟ ਪ੍ਰਿੰਟ ਕਰੋ, ਹਰ ਸਮੇਂ ਦਾ ਖਾਨਾ ਭਰੋ ਅਤੇ ਦਸਤਖ਼ਤ ਕਰੋ। ਸਾਰੀਆਂ ਕਤਾਰਾਂ ਅਤੇ ਦਸਤਖ਼ਤ ਦਿਖਾਉਂਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Fill bathroom display sheet outside': 'ਬਾਹਰ ਬਾਥਰੂਮ ਡਿਸਪਲੇ ਸ਼ੀਟ ਭਰੋ',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'ਸ਼ੀਟ ਪ੍ਰਿੰਟ ਕਰੋ, ਬਾਥਰੂਮ ਦੇ ਦਰਵਾਜ਼ੇ ਉੱਤੇ ਲਗਾਓ ਅਤੇ ਭਰੋ। ਦਰਵਾਜ਼ੇ ਸਮੇਤ ਫੋਟੋ ਭੇਜੋ।',
  'Display PESO licence number': 'PESO ਲਾਇਸੰਸ ਨੰਬਰ ਲਗਾਓ',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO ਲਾਇਸੰਸ ਨੰਬਰ ਉੱਥੇ ਲੱਗਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਜਿੱਥੇ ਗਾਹਕ ਵੇਖ ਸਕਣ। ਫੋਟੋ ਵਿੱਚ ਨੰਬਰ ਸਾਫ਼ ਦਿਖਣਾ ਚਾਹੀਦਾ ਹੈ।',
  'Display emergency number outside': 'ਬਾਹਰ ਐਮਰਜੈਂਸੀ ਨੰਬਰ ਲਗਾਓ',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'ਐਮਰਜੈਂਸੀ ਨੰਬਰਾਂ ਦਾ ਪੋਸਟਰ ਪ੍ਰਿੰਟ ਕਰੋ ਅਤੇ ਬਾਹਰ ਲਗਾਓ। ਕੰਧ ਉੱਤੇ ਲੱਗੇ ਪੋਸਟਰ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Keep first-aid box stocked': 'ਫਸਟ-ਏਡ ਬਾਕਸ ਭਰਿਆ ਰੱਖੋ',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'ਬਾਕਸ ਖੋਲ੍ਹੋ ਅਤੇ ਅੰਦਰ ਦੀ ਹਰ ਚੀਜ਼ ਦੀ ਫੋਟੋ ਖਿੱਚੋ। ਦਵਾਈਆਂ ਮਿਆਦ ਦੇ ਅੰਦਰ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।',
  'Keep complaint book ready': 'ਸ਼ਿਕਾਇਤ ਬੁੱਕ ਤਿਆਰ ਰੱਖੋ',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'ਸ਼ਿਕਾਇਤ ਬੁੱਕ ਕਾਊਂਟਰ ਉੱਤੇ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਫੋਟੋ ਵਿੱਚ ਬੁੱਕ ਪਹਿਲੇ ਪੰਨੇ ਉੱਤੇ ਖੁੱਲ੍ਹੀ ਹੋਵੇ ਅਤੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਨਾਮ ਦਿਖੇ।',
  'Keep stock variation within limit': 'ਸਟਾਕ ਵੇਰੀਏਸ਼ਨ ਹੱਦ ਦੇ ਅੰਦਰ ਰੱਖੋ',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'ਅਸੀਂ ਇਹ ਦਿਨ ਦੀ DSR ਤੋਂ ਪੜ੍ਹਦੇ ਹਾਂ। ਹਰ ਪ੍ਰੋਡਕਟ ਇਜਾਜ਼ਤ ਵਾਲੀ ਵੇਰੀਏਸ਼ਨ ਦੇ ਅੰਦਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
  'Keep DTO trade licence valid': 'DTO ਵਪਾਰਕ ਲਾਇਸੰਸ ਚਾਲੂ ਰੱਖੋ',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਕਾਗਜ਼ਾਤ ਤੋਂ ਮਿਆਦ ਪੁੱਗਣ ਦੀ ਤਾਰੀਖ਼ ਪੜ੍ਹਦੇ ਹਾਂ। ਇਸ ਨੂੰ ਨਵਿਆ ਕੇ ਰੱਖੋ ਅਤੇ ਤਾਰੀਖ਼ ਭਰੀ ਰੱਖੋ।',
  'Keep weights & measures certificate valid': 'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦਾ ਸਰਟੀਫਿਕੇਟ ਚਾਲੂ ਰੱਖੋ',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਕਾਗਜ਼ਾਤ ਤੋਂ ਮਿਆਦ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਪੜ੍ਹਦੇ ਹਾਂ। ਇਸ ਨੂੰ ਨਵਿਆ ਕੇ ਰੱਖੋ ਅਤੇ ਤਾਰੀਖ਼ ਭਰੀ ਰੱਖੋ।',
  'Upload TDS certificate to IOCL portal': 'TDS ਸਰਟੀਫਿਕੇਟ IOCL ਪੋਰਟਲ ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS ਸਰਟੀਫਿਕੇਟ IOCL ਪੋਰਟਲ ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ। ਪੋਰਟਲ ਦਾ ਉਹ ਪੰਨਾ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਖੇ ਕਿ ਇਹ ਅੱਪਲੋਡ ਹੋ ਗਿਆ ਹੈ।',
  'File subsidy & claim in SDMS': 'SDMS ਵਿੱਚ ਸਬਸਿਡੀ ਅਤੇ ਦਾਅਵਾ ਦਾਖ਼ਲ ਕਰੋ',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'ਜਦੋਂ ਤੁਸੀਂ SDMS ਵਿੱਚ ਸਬਸਿਡੀ ਜਾਂ ਦਾਅਵਾ ਦਾਖ਼ਲ ਕਰੋ, ਤਾਂ ਉਹ ਪੰਨਾ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਖੇ ਕਿ ਇਹ ਦਾਖ਼ਲ ਹੋ ਗਿਆ ਹੈ।',
  'Service the air compressor': 'ਏਅਰ ਕੰਪ੍ਰੈਸਰ ਦੀ ਸਰਵਿਸ ਕਰਵਾਓ',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'ਸਰਵਿਸ ਦੀ ਪਰਚੀ ਦੀ ਫੋਟੋ ਭੇਜੋ, ਜਾਂ ਸਰਵਿਸ ਸਟਿੱਕਰ ਵਾਲੇ ਕੰਪ੍ਰੈਸਰ ਦੀ ਫੋਟੋ ਭੇਜੋ। ਤਾਰੀਖ਼ ਪੜ੍ਹੀ ਜਾ ਸਕੇ।',
  'Clean the underground tank chamber': 'ਜ਼ਮੀਨਦੋਜ਼ ਟੈਂਕ ਦਾ ਚੈਂਬਰ ਸਾਫ਼ ਕਰੋ',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ਟੈਂਕ ਚੈਂਬਰ ਦਾ ਢੱਕਣ ਖੋਲ੍ਹੋ ਅਤੇ ਅੰਦਰ ਦੀ ਫੋਟੋ ਖਿੱਚੋ। ਇਹ ਸਾਫ਼ ਅਤੇ ਸੁੱਕਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
  'Clean the water cooler area': 'ਪਾਣੀ ਠੰਢਾ ਕਰਨ ਵਾਲੇ ਕੂਲਰ ਦੀ ਜਗ੍ਹਾ ਸਾਫ਼ ਕਰੋ',
  'Photograph the water cooler and the floor around it after cleaning.':
    'ਸਫ਼ਾਈ ਤੋਂ ਬਾਅਦ ਵਾਟਰ ਕੂਲਰ ਅਤੇ ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਫ਼ਰਸ਼ ਦੀ ਫੋਟੋ ਖਿੱਚੋ।',
  'Clean the solar panels': 'ਸੋਲਰ ਪੈਨਲ ਸਾਫ਼ ਕਰੋ',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'ਸਫ਼ਾਈ ਤੋਂ ਬਾਅਦ ਸੋਲਰ ਪੈਨਲਾਂ ਦੀ ਫੋਟੋ ਖਿੱਚੋ। ਉਨ੍ਹਾਂ ਉੱਤੇ ਧੂੜ ਜਾਂ ਪੰਛੀਆਂ ਦੀ ਬਿੱਠ ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ।',
  'Display Servo neatly on island': 'ਆਈਲੈਂਡ ਉੱਤੇ Servo ਸਲੀਕੇ ਨਾਲ ਸਜਾਓ',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'Servo ਤੇਲ ਆਈਲੈਂਡ ਉੱਤੇ ਸਲੀਕੇ ਨਾਲ ਲਗਾਓ। ਫੋਟੋ ਵਿੱਚ ਪੂਰਾ ਡਿਸਪਲੇ ਦਿਖੇ।',
  'Register equipment complaint': 'ਉਪਕਰਨ ਦੀ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'ਜਦੋਂ ਕਿਸੇ ਮਸ਼ੀਨ, ਡਿਸਪੈਂਸਰ ਜਾਂ ਪਾਈਪਲਾਈਨ ਵਿੱਚ ਸਮੱਸਿਆ ਹੋਵੇ, ਤਾਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਦਰਜ ਕੀਤੀ ਸ਼ਿਕਾਇਤ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Store product samples correctly': 'ਉਤਪਾਦ ਦੇ ਨਮੂਨੇ ਸਹੀ ਢੰਗ ਨਾਲ ਰੱਖੋ',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'ਉਤਪਾਦ ਦਾ ਨਮੂਨਾ ਲੈਣ ਤੋਂ ਬਾਅਦ, ਨਮੂਨੇ ਦੇ ਡੱਬੇ ਦੀ ਫੋਟੋ ਭੇਜੋ ਜੋ ਆਪਣੀ ਜਗ੍ਹਾ ਉੱਤੇ ਰੱਖਿਆ ਹੋਵੇ।',
  'Do tanker decantation & paperwork': 'ਟੈਂਕਰ ਖਾਲੀ ਕਰਨ ਦਾ ਕੰਮ ਅਤੇ ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ ਕਰੋ',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ਹਰ ਟੈਂਕਰ ਖਾਲੀ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਦਸਤਖ਼ਤ ਕੀਤੇ ਹੋਏ ਡੀਕੈਂਟੇਸ਼ਨ ਕਾਗਜ਼ਾਂ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'Fill mock drill on web portal': 'ਵੈੱਬ ਪੋਰਟਲ ਉੱਤੇ ਮੌਕ ਡ੍ਰਿਲ ਭਰੋ',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'ਅਸੀਂ ਇਹ ਉਸ ਮੌਕ ਡ੍ਰਿਲ ਤੋਂ ਪੜ੍ਹਦੇ ਹਾਂ ਜੋ MDG ਨੇ ਤੁਹਾਡੇ ਲਈ ਦਾਖ਼ਲ ਕੀਤੀ ਹੈ। ਭੇਜਣ ਲਈ ਕੁਝ ਨਹੀਂ।',
  'Complete safety declaration in SDMS': 'SDMS ਵਿੱਚ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਪੂਰੀ ਕਰੋ',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'ਅਸੀਂ ਇਹ ਉਸ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ ਤੋਂ ਪੜ੍ਹਦੇ ਹਾਂ ਜੋ MDG ਹਰ ਰੋਜ਼ ਜਮ੍ਹਾਂ ਕਰਦਾ ਹੈ। ਭੇਜਣ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ।',
  'Declare minimum wages in SDMS': 'SDMS ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਉਜਰਤ ਦੀ ਘੋਸ਼ਣਾ ਕਰੋ',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS ਵਿੱਚ ਘੱਟੋ-ਘੱਟ ਮਜ਼ਦੂਰੀ ਦੀ ਡਿਕਲੇਰੇਸ਼ਨ ਭਰੋ। ਉਹ ਪੇਜ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਸੇ ਕਿ ਇਹ ਜਮ੍ਹਾਂ ਹੋ ਗਈ ਹੈ।',
  'Declare cleanliness in SDMS': 'SDMS ਵਿੱਚ ਸਫ਼ਾਈ ਦੀ ਘੋਸ਼ਣਾ ਕਰੋ',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS ਵਿੱਚ ਸਫ਼ਾਈ ਦੀ ਡਿਕਲੇਰੇਸ਼ਨ ਭਰੋ। ਉਹ ਪੇਜ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਸੇ ਕਿ ਇਹ ਜਮ੍ਹਾਂ ਹੋ ਗਈ ਹੈ।',
  'Fill staff evaluation in SDMS': 'SDMS ਵਿੱਚ ਸਟਾਫ਼ ਦਾ ਮੁਲਾਂਕਣ ਭਰੋ',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS ਵਿੱਚ ਸਟਾਫ਼ ਮੁਲਾਂਕਣ ਭਰੋ। ਉਹ ਪੰਨਾ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਸਦਾ ਹੈ ਕਿ ਇਹ ਜਮ੍ਹਾਂ ਹੋ ਗਿਆ ਹੈ।',
  'Keep RO matching PESO map': 'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਨਕਸ਼ਾ PESO ਦੇ ਨਕਸ਼ੇ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਰੱਖੋ',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO ਤੋਂ ਮਨਜ਼ੂਰ ਹੋਇਆ ਨਕਸ਼ਾ ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਰੱਖੋ। ਨਕਸ਼ੇ ਦੀ ਫੋਟੋ ਭੇਜੋ; ਇਹ ਲੇਆਊਟ ਨਾਲ ਮੇਲ ਖਾਣਾ ਚਾਹੀਦਾ ਹੈ।',
  'Renew NH/SH road NOC': 'NH/SH ਸੜਕ NOC ਦਾ ਨਵੀਨੀਕਰਨ ਕਰਵਾਓ',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'ਮੌਜੂਦਾ ਸੜਕ NOC ਦੀ ਫੋਟੋ ਜਾਂ PDF ਭੇਜੋ। ਮਿਆਦ ਦੀ ਤਾਰੀਖ਼ ਪੜ੍ਹੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Keep hydrometer/thermometer calibrated': 'ਹਾਈਡ੍ਰੋਮੀਟਰ/ਥਰਮਾਮੀਟਰ ਦੀ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਕਰਵਾ ਕੇ ਰੱਖੋ',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'ਹਾਈਡ੍ਰੋਮੀਟਰ ਅਤੇ ਥਰਮਾਮੀਟਰ ਦੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਰਟੀਫਿਕੇਟ ਦੀ ਫੋਟੋ ਜਾਂ PDF ਭੇਜੋ।',
  'Keep insurance renewed': 'ਬੀਮਾ ਨਵਾਂ ਕਰਵਾ ਕੇ ਰੱਖੋ',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'ਮੌਜੂਦਾ ਬੀਮੇ ਦੇ ਕਾਗਜ਼ ਦੀ ਫੋਟੋ ਜਾਂ PDF ਭੇਜੋ। ਖ਼ਤਮ ਹੋਣ ਦੀ ਤਾਰੀਖ਼ ਪੜ੍ਹੀ ਜਾਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Keep MDG copy at the RO': 'MDG ਦੀ ਕਾਪੀ ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਰੱਖੋ',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG ਦੀ ਕਾਪੀ ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਰੱਖੋ। ਫੋਟੋ ਵਿੱਚ ਕਾਊਂਟਰ ਜਾਂ ਫ਼ਾਈਲ ਉੱਤੇ ਕਾਪੀ ਦਿਸਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Number the earthing pits': 'ਅਰਥਿੰਗ ਪਿਟਾਂ ਉੱਤੇ ਨੰਬਰ ਲਗਾਓ',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ਹਰ ਅਰਥਿੰਗ ਪਿਟ ਉੱਤੇ ਪੇਂਟ ਨਾਲ ਨੰਬਰ ਲਿਖਿਆ ਹੋਇਆ ਹੈ। ਹਰ ਪਿਟ ਦੀ ਉਸ ਦੇ ਨੰਬਰ ਸਮੇਤ ਫੋਟੋ ਭੇਜੋ।',
  'Give all staff ID cards': 'ਸਾਰੇ ਸਟਾਫ਼ ਨੂੰ ID ਕਾਰਡ ਦਿਓ',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'ਹਰ ਸਟਾਫ਼ ਮੈਂਬਰ ID ਕਾਰਡ ਪਾ ਕੇ ਰੱਖਦਾ ਹੈ। ਸਾਰਿਆਂ ਦੀ ਗਰੁੱਪ ਫੋਟੋ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਕਾਰਡ ਦਿਖਾਈ ਦੇਣ।',
  'Keep staff photos on file': 'ਸਟਾਫ਼ ਦੀਆਂ ਫੋਟੋਆਂ ਫ਼ਾਈਲ ਵਿੱਚ ਰੱਖੋ',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'ਹਰ ਸਟਾਫ਼ ਮੈਂਬਰ ਦੀ ਨਵੀਂ ਫੋਟੋ ਫ਼ਾਈਲ ਵਿੱਚ ਰੱਖੋ। ਫ਼ਾਈਲ ਦੇ ਪੰਨੇ ਦੀ ਫੋਟੋ ਭੇਜੋ।',
  'File DAR in SDMS': 'SDMS ਵਿੱਚ DAR ਭਰੋ',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS ਵਿੱਚ ਸਾਲਾਨਾ DAR ਭਰੋ। ਉਹ ਪੰਨਾ ਭੇਜੋ ਜਿਸ ਵਿੱਚ ਦਿਸਦਾ ਹੈ ਕਿ ਇਹ ਜਮ੍ਹਾਂ ਹੋ ਗਿਆ ਹੈ।',
  'Display trade licence copy': 'ਵਪਾਰਕ ਲਾਇਸੈਂਸ ਦੀ ਕਾਪੀ ਲਗਾਓ',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ਵਪਾਰਕ ਲਾਇਸੈਂਸ ਦੀ ਕਾਪੀ ਲਗਾਓ। ਫੋਟੋ ਵਿੱਚ ਕੰਧ ਉੱਤੇ ਲੱਗੀ ਕਾਪੀ ਪੜ੍ਹਨ ਯੋਗ ਦਿਸਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Display GST certificate copy': 'GST ਸਰਟੀਫ਼ਿਕੇਟ ਦੀ ਕਾਪੀ ਲਗਾਓ',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST ਸਰਟੀਫ਼ਿਕੇਟ ਦੀ ਇੱਕ ਕਾਪੀ ਲਗਾਓ। ਫੋਟੋ ਵਿੱਚ ਕੰਧ ਉੱਤੇ ਲੱਗੀ ਕਾਪੀ ਪੜ੍ਹਨ ਯੋਗ ਦਿਸਦੀ ਹੈ।',
  'Display weights & measures copy': 'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦੇ ਸਰਟੀਫਿਕੇਟ ਦੀ ਕਾਪੀ ਲਗਾਓ',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'ਵਜ਼ਨ ਅਤੇ ਮਾਪ ਦੇ ਸਰਟੀਫਿਕੇਟ ਦੀ ਕਾਪੀ ਲਗਾਓ। ਫੋਟੋ ਵਿੱਚ ਕੰਧ ਉੱਤੇ ਲੱਗੀ ਕਾਪੀ ਪੜ੍ਹਨ ਯੋਗ ਦਿਸਣੀ ਚਾਹੀਦੀ ਹੈ।',
  'Make work permit in SDMS': 'SDMS ਵਿੱਚ ਵਰਕ ਪਰਮਿਟ ਬਣਾਓ',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'ਕੋਈ ਵੀ ਮੁਰੰਮਤ ਜਾਂ ਖੁਦਾਈ ਦਾ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ SDMS ਵਿੱਚ ਵਰਕ ਪਰਮਿਟ ਬਣਾਓ ਅਤੇ ਪਰਮਿਟ ਦਾ ਪੇਜ ਭੇਜੋ।',
  'Keep quality & quantity kit ready': 'ਗੁਣਵੱਤਾ ਅਤੇ ਮਾਤਰਾ ਦੀ ਕਿੱਟ ਤਿਆਰ ਰੱਖੋ',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 ਲੀਟਰ ਦਾ ਮਾਪ, ਫ਼ਿਲਟਰ ਪੇਪਰ ਅਤੇ ਘਣਤਾ ਕਿੱਟ ਵਿਛਾ ਕੇ ਰੱਖੋ। ਸਭ ਕੁਝ ਇੱਕੋ ਫੋਟੋ ਵਿੱਚ ਹੋਵੇ।',
  'Display safety signage': 'ਸੁਰੱਖਿਆ ਦੇ ਸਾਈਨ ਲਗਾਓ',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'ਸੁਰੱਖਿਆ ਦੇ ਪੋਸਟਰ (ਸਿਗਰਟ ਪੀਣੀ ਮਨ੍ਹਾ ਹੈ, ਇੰਜਣ ਬੰਦ ਕਰੋ, ਮੋਬਾਈਲ ਦੀ ਵਰਤੋਂ ਮਨ੍ਹਾ ਹੈ) ਲੱਗੇ ਹੋਏ ਹਨ। ਫੋਟੋ ਵਿੱਚ ਉਹ ਫੋਰਕੋਰਟ ਉੱਤੇ ਦਿਸਣੇ ਚਾਹੀਦੇ ਹਨ।',
  'Keep crocodile clips & bucket ready': 'ਮਗਰਮੱਛ ਕਲਿੱਪ ਅਤੇ ਬਾਲਟੀ ਤਿਆਰ ਰੱਖੋ',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'ਮਗਰਮੱਛ ਕਲਿੱਪ ਵਾਲੀਆਂ ਤਾਰਾਂ ਅਤੇ ਐਲੂਮੀਨੀਅਮ ਦੀ ਬਾਲਟੀ ਤਿਆਰ ਰੱਖੋ। ਦੋਵੇਂ ਇੱਕੋ ਫੋਟੋ ਵਿੱਚ ਹੋਣ।',
  'Keep tanker crocodile clips ready': 'ਟੈਂਕਰ ਦੇ ਮਗਰਮੱਛ ਕਲਿੱਪ ਤਿਆਰ ਰੱਖੋ',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ਟੈਂਕਰ ਦੀ ਅਰਥਿੰਗ ਕਲਿੱਪ ਵਾਲੀਆਂ ਤਾਰਾਂ ਖ਼ਾਲੀ ਕਰਨ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਲੱਗੀਆਂ ਹੋਈਆਂ ਹਨ। ਫੋਟੋ ਵਿੱਚ ਉਹ ਦਿਸਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਆਟੋਮੇਸ਼ਨ ਲਿੰਕ ਦੁਬਾਰਾ ਚਾਲੂ ਕਰਵਾਓ — ਇਹ ਤੁਹਾਡਾ ਵੈਂਡਰ ਠੀਕ ਕਰਦਾ ਹੈ।',
  'Approve the pending OTP on the portal.': 'ਪੋਰਟਲ ਉੱਤੇ ਪੈਂਡਿੰਗ OTP ਮਨਜ਼ੂਰ ਕਰੋ।',
  'Take this up with your Sales Officer — the block is set on their side.':
    'ਇਹ ਗੱਲ ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਕੋਲ ਚੁੱਕੋ — ਰੋਕ ਉਨ੍ਹਾਂ ਦੇ ਪਾਸੇ ਤੋਂ ਲੱਗੀ ਹੈ।',
  'Check that every dispensing unit and tank is reporting again.':
    'ਜਾਂਚ ਕਰੋ ਕਿ ਹਰ ਡਿਸਪੈਂਸਿੰਗ ਯੂਨਿਟ ਅਤੇ ਟੈਂਕ ਦੁਬਾਰਾ ਰਿਪੋਰਟ ਕਰ ਰਿਹਾ ਹੈ।',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'ਤਿਮਾਹੀ ਮੌਕ ਡ੍ਰਿਲ ਕਰੋ ਅਤੇ ਪੋਰਟਲ ਉੱਤੇ ਡਿਕਲੇਰੇਸ਼ਨ ਜਮ੍ਹਾਂ ਕਰੋ।',
  'Close the electrical audit points and upload the proof.':
    'ਬਿਜਲੀ ਆਡਿਟ ਦੇ ਨੁਕਤੇ ਪੂਰੇ ਕਰੋ ਅਤੇ ਸਬੂਤ ਅੱਪਲੋਡ ਕਰੋ।',
  'Put the outlet back on automation.': 'ਪੈਟਰੋਲ ਪੰਪ ਨੂੰ ਦੁਬਾਰਾ ਆਟੋਮੇਸ਼ਨ ਉੱਤੇ ਲਿਆਓ।',
  'Counts only if completed before 10 AM.':
    'ਸਿਰਫ਼ ਤਾਂ ਗਿਣਿਆ ਜਾਵੇਗਾ ਜੇ ਸਵੇਰੇ 10 ਵਜੇ ਤੋਂ ਪਹਿਲਾਂ ਪੂਰਾ ਹੋਇਆ ਹੋਵੇ।',
  'per vehicle': 'ਪ੍ਰਤੀ ਗੱਡੀ',
  'per ₹1000': 'ਪ੍ਰਤੀ ₹1000',
  'per guest': 'ਪ੍ਰਤੀ ਮਹਿਮਾਨ',
  'per customer': 'ਪ੍ਰਤੀ ਗਾਹਕ',
  'per transaction': 'ਪ੍ਰਤੀ ਲੈਣ-ਦੇਣ',
  'per item': 'ਪ੍ਰਤੀ ਚੀਜ਼',
  'per tank': 'ਪ੍ਰਤੀ ਟੈਂਕ',
  'per photo': 'ਪ੍ਰਤੀ ਫੋਟੋ',
  'Clean the sales building and driveway': 'ਸੇਲਜ਼ ਬਿਲਡਿੰਗ ਅਤੇ ਡਰਾਈਵਵੇਅ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean sales building & driveway': 'ਸੇਲਜ਼ ਬਿਲਡਿੰਗ ਅਤੇ ਡਰਾਈਵਵੇਅ ਦੀ ਸਫ਼ਾਈ',
  'Clean the DU island': 'DU ਆਈਲੈਂਡ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean DU island': 'DU ਆਈਲੈਂਡ ਦੀ ਸਫ਼ਾਈ',
  'Maintain the air machine': 'ਏਅਰ ਮਸ਼ੀਨ ਦੀ ਸੰਭਾਲ ਕਰੋ',
  'Maintain air machine': 'ਏਅਰ ਮਸ਼ੀਨ ਦੀ ਸੰਭਾਲ',
  'Give air service to a customer': 'ਗਾਹਕ ਨੂੰ ਹਵਾ ਦੀ ਸੇਵਾ ਦਿਓ',
  'Give air to a vehicle': 'ਗੱਡੀ ਵਿੱਚ ਹਵਾ ਭਰੋ',
  'Clean the men’s and women’s toilets': 'ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਦੇ ਟਾਇਲਟਾਂ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean the toilets': 'ਟਾਇਲਟਾਂ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean underground tank chamber': 'ਅੰਡਰਗਰਾਊਂਡ ਟੈਂਕ ਚੈਂਬਰ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean the water cooler outside and its surroundings':
    'ਬਾਹਰ ਲੱਗੇ ਵਾਟਰ ਕੂਲਰ ਅਤੇ ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean water cooler (outside)': 'ਵਾਟਰ ਕੂਲਰ (ਬਾਹਰੋਂ) ਦੀ ਸਫ਼ਾਈ',
  'Clean the water cooler from inside': 'ਵਾਟਰ ਕੂਲਰ ਦੀ ਅੰਦਰੋਂ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean water cooler (inside)': 'ਵਾਟਰ ਕੂਲਰ (ਅੰਦਰੋਂ) ਦੀ ਸਫ਼ਾਈ',
  'Clean solar panels': 'ਸੋਲਰ ਪੈਨਲਾਂ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Stay in proper uniform on the premises during duty hours':
    'ਡਿਊਟੀ ਦੇ ਸਮੇਂ ਦੌਰਾਨ ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਠੀਕ ਵਰਦੀ ਵਿੱਚ ਰਹੋ',
  'Proper uniform on duty': 'ਡਿਊਟੀ ਉੱਤੇ ਠੀਕ ਵਰਦੀ',
  'Clean uniform, shoes, I-card and cap.': 'ਸਾਫ਼ ਵਰਦੀ, ਜੁੱਤੇ, ID ਕਾਰਡ ਅਤੇ ਟੋਪੀ।',
  'Clean the CCTV cameras': 'CCTV ਕੈਮਰਿਆਂ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean CCTV cameras': 'CCTV ਕੈਮਰਿਆਂ ਦੀ ਸਫ਼ਾਈ',
  'Clean the electric panel': 'ਬਿਜਲੀ ਦੇ ਪੈਨਲ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean electric panel': 'ਬਿਜਲੀ ਦੇ ਪੈਨਲ ਦੀ ਸਫ਼ਾਈ',
  'Clean and maintain all automation-related equipment':
    'ਆਟੋਮੇਸ਼ਨ ਨਾਲ ਜੁੜੇ ਸਾਰੇ ਸਾਮਾਨ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਸੰਭਾਲ ਕਰੋ',
  'Clean & maintain automation equipment': 'ਆਟੋਮੇਸ਼ਨ ਸਾਮਾਨ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਸੰਭਾਲ',
  'Clean the inverter': 'ਇਨਵਰਟਰ ਦੀ ਸਫ਼ਾਈ ਕਰੋ',
  'Clean inverter': 'ਇਨਵਰਟਰ ਦੀ ਸਫ਼ਾਈ',
  'Clean and maintain the DU': 'DU ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਸੰਭਾਲ ਕਰੋ',
  'Clean & maintain DU': 'DU ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਸੰਭਾਲ',
  'Maintain the green area — watering, weeding, trimming plants':
    'ਹਰਿਆਲੀ ਵਾਲੀ ਥਾਂ ਦੀ ਸੰਭਾਲ ਕਰੋ — ਪਾਣੀ ਦੇਣਾ, ਗੋਡੀ ਕਰਨੀ, ਬੂਟਿਆਂ ਦੀ ਕਾਂਟ-ਛਾਂਟ',
  'Maintain green area': 'ਹਰਿਆਲੀ ਵਾਲੀ ਥਾਂ ਦੀ ਸੰਭਾਲ',
  'Fix a technical problem in a tap, motor or flush':
    'ਟੂਟੀ, ਮੋਟਰ ਜਾਂ ਫਲੱਸ਼ ਦੀ ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਠੀਕ ਕਰੋ',
  'Fix tap / motor / flush issue': 'ਟੂਟੀ / ਮੋਟਰ / ਫਲੱਸ਼ ਦੀ ਸਮੱਸਿਆ ਠੀਕ ਕਰੋ',
  'Any other cleaning-related work beyond the above':
    'ਉੱਪਰ ਦੱਸੇ ਕੰਮਾਂ ਤੋਂ ਇਲਾਵਾ ਸਫ਼ਾਈ ਨਾਲ ਜੁੜਿਆ ਕੋਈ ਹੋਰ ਕੰਮ',
  'Other cleaning work': 'ਸਫ਼ਾਈ ਦਾ ਹੋਰ ਕੰਮ',
  'Check the seals of all DUs': 'ਸਾਰੇ DU ਦੀਆਂ ਸੀਲਾਂ ਦੀ ਜਾਂਚ ਕਰੋ',
  'Check all DU seals': 'ਸਾਰੇ DU ਦੀਆਂ ਸੀਲਾਂ ਦੀ ਜਾਂਚ ਕਰੋ',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਅਤੇ ਸੰਭਾਲ ਦਾ ਕੰਮ ਵੇਖੋ — ਮੀਂਹ ਤੋਂ ਬਚਾਅ, ਨੋਜ਼ਲ/ਪਾਈਪ ਬਦਲਣਾ, ਤੇਲ ਦੇ ਲੀਕ ਠੀਕ ਕਰਨੇ, ਫਿਲਟਰ ਸਾਫ਼ ਕਰਨੇ ਆਦਿ।',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU ਦੀ ਸੰਭਾਲ (ਨੋਜ਼ਲ / ਪਾਈਪ / ਲੀਕ / ਫਿਲਟਰ)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'ਨੋਜ਼ਲ ਤੋਂ ₹1000 ਦਾ HSD ਅਤੇ XTRA GREEN ਵੇਚੋ',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN ਵੇਚੋ',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'ਨੋਜ਼ਲ ਤੋਂ ₹1000 ਦਾ MS ਅਤੇ XP-95 ਵੇਚੋ',
  'Clean the generator inside and out and add diesel':
    'ਜਨਰੇਟਰ ਨੂੰ ਅੰਦਰੋਂ ਬਾਹਰੋਂ ਸਾਫ਼ ਕਰੋ ਅਤੇ ਡੀਜ਼ਲ ਪਾਓ',
  'Clean generator & add diesel': 'ਜਨਰੇਟਰ ਸਾਫ਼ ਕਰੋ ਅਤੇ ਡੀਜ਼ਲ ਪਾਓ',
  'With an entry in the generator log book.': 'ਜਨਰੇਟਰ ਦੀ ਲੌਗ ਬੁੱਕ ਵਿੱਚ ਐਂਟਰੀ ਸਮੇਤ।',
  'Turn electric switches off and on daily': 'ਬਿਜਲੀ ਦੇ ਸਵਿੱਚ ਰੋਜ਼ ਬੰਦ ਅਤੇ ਚਾਲੂ ਕਰੋ',
  'Daily electric switch on/off': 'ਰੋਜ਼ਾਨਾ ਬਿਜਲੀ ਦੇ ਸਵਿੱਚ ਬੰਦ/ਚਾਲੂ ਕਰੋ',
  'Promptly, morning and evening.': 'ਸਮੇਂ ਸਿਰ, ਸਵੇਰੇ ਅਤੇ ਸ਼ਾਮ।',
  'Check and fill the battery water': 'ਬੈਟਰੀ ਦਾ ਪਾਣੀ ਵੇਖੋ ਅਤੇ ਭਰੋ',
  'Check & fill battery water': 'ਬੈਟਰੀ ਦਾ ਪਾਣੀ ਵੇਖੋ ਅਤੇ ਭਰੋ',
  'Do proper marshaling': 'ਗੱਡੀਆਂ ਨੂੰ ਸਹੀ ਢੰਗ ਨਾਲ ਖੜ੍ਹਾ ਕਰਵਾਓ (ਮਾਰਸ਼ਲਿੰਗ)',
  'Proper marshaling': 'ਸਹੀ ਮਾਰਸ਼ਲਿੰਗ',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'ਗਾਹਕਾਂ ਦੀਆਂ ਗੱਡੀਆਂ ਨੂੰ ਸਹੀ ਨੋਜ਼ਲ ਵੱਲ ਭੇਜੋ ਤਾਂ ਜੋ ਉਨ੍ਹਾਂ ਨੂੰ ਉਡੀਕ ਨਾ ਕਰਨੀ ਪਵੇ।',
  'Welcome a guest properly': 'ਮਹਿਮਾਨ ਦਾ ਠੀਕ ਢੰਗ ਨਾਲ ਸਵਾਗਤ ਕਰੋ',
  'Welcome a guest': 'ਮਹਿਮਾਨ ਦਾ ਸਵਾਗਤ ਕਰੋ',
  'Inform the dealer and MDG Services in an emergency':
    'ਐਮਰਜੈਂਸੀ ਵਿੱਚ ਡੀਲਰ ਅਤੇ MDG Services ਨੂੰ ਦੱਸੋ',
  'Report an emergency': 'ਐਮਰਜੈਂਸੀ ਦੱਸੋ',
  'Draw oil directly from the tanker lorry into the drum':
    'ਟੈਂਕਰ ਲਾਰੀ ਤੋਂ ਤੇਲ ਸਿੱਧਾ ਡਰੰਮ ਵਿੱਚ ਕੱਢੋ',
  'Tanker → drum oil transfer': 'ਟੈਂਕਰ → ਡਰੰਮ ਤੇਲ ਟ੍ਰਾਂਸਫਰ',
  'Accompany the freight oil with the tanker': 'ਮਾਲ-ਭਾੜੇ ਵਾਲੇ ਤੇਲ ਦੇ ਟੈਂਕਰ ਦੇ ਨਾਲ ਜਾਓ',
  'Accompany freight oil tanker': 'ਮਾਲ-ਭਾੜੇ ਵਾਲੇ ਤੇਲ ਦੇ ਟੈਂਕਰ ਦੇ ਨਾਲ ਜਾਓ',
  'Do a transaction on the swiping machine': 'ਸਵਾਈਪ ਮਸ਼ੀਨ ਉੱਤੇ ਲੈਣ-ਦੇਣ ਕਰੋ',
  'Swiping-machine transaction': 'ਸਵਾਈਪ ਮਸ਼ੀਨ ਦਾ ਲੈਣ-ਦੇਣ',
  'Per item — litres do not matter.': 'ਪ੍ਰਤੀ ਆਈਟਮ — ਲੀਟਰ ਨਾਲ ਕੋਈ ਫ਼ਰਕ ਨਹੀਂ ਪੈਂਦਾ।',
  'Any other DU-related work beyond the above':
    'ਉੱਪਰ ਦੱਸੇ ਕੰਮਾਂ ਤੋਂ ਇਲਾਵਾ DU ਨਾਲ ਜੁੜਿਆ ਕੋਈ ਹੋਰ ਕੰਮ',
  'Other DU work': 'DU ਦਾ ਹੋਰ ਕੰਮ',
  'Fill the DSR book': 'DSR ਬੁੱਕ ਭਰੋ',
  'Fill DSR book': 'DSR ਬੁੱਕ ਭਰੋ',
  'Fill the density book': 'ਘਣਤਾ ਵਾਲੀ ਬੁੱਕ ਭਰੋ',
  'Fill density book': 'ਘਣਤਾ ਬੁੱਕ ਭਰੋ',
  'Fill the toilet inspection sheet': 'ਟਾਇਲਟ ਨਿਰੀਖਣ ਸ਼ੀਟ ਭਰੋ',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'ਖਾਤਾ ਬਹੀ ਲਿਖੋ (ਕ੍ਰੈਡਿਟ ਅਤੇ ਡੈਬਿਟ, ਲੁਬਰੀਕੈਂਟ, ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਆਦਿ)',
  'Write account book': 'ਖਾਤਾ ਬੁੱਕ ਲਿਖੋ',
  'Keep the stock board updated': 'ਸਟਾਕ ਬੋਰਡ ਨੂੰ ਅੱਪਡੇਟ ਰੱਖੋ',
  'Update stock board': 'ਸਟਾਕ ਬੋਰਡ ਅੱਪਡੇਟ ਕਰੋ',
  'Deposit cash in the bank': 'ਬੈਂਕ ਵਿੱਚ ਕੈਸ਼ ਜਮ੍ਹਾਂ ਕਰੋ',
  'Deposit cash in bank': 'ਬੈਂਕ ਵਿੱਚ ਕੈਸ਼ ਜਮ੍ਹਾਂ ਕਰੋ',
  'For the whole day.': 'ਪੂਰੇ ਦਿਨ ਲਈ।',
  'Fill the sampling box (complete task)': 'ਸੈਂਪਲਿੰਗ ਬਾਕਸ ਭਰੋ (ਪੂਰਾ ਕੰਮ)',
  'Fill sampling box': 'ਸੈਂਪਲਿੰਗ ਬਾਕਸ ਭਰੋ',
  'Empty and refill the tanker lorry in Automation':
    'Automation ਵਿੱਚ ਟੈਂਕਰ ਲਾਰੀ ਖਾਲੀ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਭਰੋ',
  'Automation: empty & refill tanker': 'Automation: ਟੈਂਕਰ ਖਾਲੀ ਕਰੋ ਅਤੇ ਭਰੋ',
  'Help when the price does not change in Automation (after dealer approval)':
    'ਜਦੋਂ ਆਟੋਮੇਸ਼ਨ ਵਿੱਚ ਕੀਮਤ ਨਾ ਬਦਲੇ ਤਾਂ ਮਦਦ ਕਰੋ (ਡੀਲਰ ਦੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ)',
  'Help with Automation price change': 'ਆਟੋਮੇਸ਼ਨ ਦੀ ਕੀਮਤ ਬਦਲਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Help with any problem in Automation (after dealer approval)':
    'Automation ਦੀ ਕਿਸੇ ਵੀ ਸਮੱਸਿਆ ਵਿੱਚ ਮਦਦ ਕਰੋ (ਡੀਲਰ ਦੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ)',
  'Help with an Automation issue': 'Automation ਦੀ ਸਮੱਸਿਆ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Take a manual dip of the underground tank along with the water dip':
    'ਪਾਣੀ ਦੀ ਡਿੱਪ ਦੇ ਨਾਲ ਜ਼ਮੀਨਦੋਜ਼ ਟੈਂਕ ਦੀ ਹੱਥ ਨਾਲ ਡਿੱਪ ਲਓ',
  'Manual dip + water dip of tank': 'ਟੈਂਕ ਦੀ ਹੱਥ ਨਾਲ ਡਿੱਪ + ਪਾਣੀ ਦੀ ਡਿੱਪ',
  '2 points for each tank.': 'ਹਰ ਟੈਂਕ ਲਈ 2 ਪੁਆਇੰਟ।',
  'Report an emergency (major)': 'ਐਮਰਜੈਂਸੀ ਦੱਸੋ (ਵੱਡੀ)',
  'Do all the paperwork for the tanker lorry': 'ਟੈਂਕਰ ਲਾਰੀ ਦਾ ਸਾਰਾ ਕਾਗਜ਼ੀ ਕੰਮ ਕਰੋ',
  'Tanker paperwork': 'ਟੈਂਕਰ ਦੇ ਕਾਗਜ਼ਾਤ',
  'Take the density of the tanker lorry': 'ਟੈਂਕਰ ਲਾਰੀ ਦੀ ਘਣਤਾ ਲਓ',
  'Take tanker density': 'ਟੈਂਕਰ ਦੀ ਘਣਤਾ ਲਓ',
  'Any other office-related work beyond the above':
    'ਉੱਪਰ ਦੱਸੇ ਕੰਮਾਂ ਤੋਂ ਇਲਾਵਾ ਦਫ਼ਤਰ ਨਾਲ ਜੁੜਿਆ ਕੋਈ ਹੋਰ ਕੰਮ',
  'Other office work': 'ਦਫ਼ਤਰ ਦਾ ਹੋਰ ਕੰਮ',
  'Do the customer-attendant accounting (24-hour point)':
    'ਗਾਹਕ-ਅਟੈਂਡੈਂਟ ਦਾ ਹਿਸਾਬ ਕਰੋ (24 ਘੰਟੇ ਦਾ ਪੁਆਇੰਟ)',
  'Customer-attendant accounting': 'ਗਾਹਕ-ਅਟੈਂਡੈਂਟ ਦਾ ਹਿਸਾਬ',
  'Shake out the tanker lorry when empty': "ਖਾਲੀ ਹੋਣ 'ਤੇ ਟੈਂਕਰ ਲਾਰੀ ਨੂੰ ਝਾੜੋ",
  'Shake out empty tanker': 'ਖਾਲੀ ਟੈਂਕਰ ਝਾੜੋ',
  'Take the tanker lorry dip (checking water dip too)':
    'ਟੈਂਕਰ ਲਾਰੀ ਦੀ ਡਿੱਪ ਲਓ (ਪਾਣੀ ਦੀ ਡਿੱਪ ਵੀ ਜਾਂਚੋ)',
  'Take tanker dip (water + product)': 'ਟੈਂਕਰ ਡਿੱਪ ਲਓ (ਪਾਣੀ + ਤੇਲ)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'ਮੈਨੇਜਰ ਤੋਂ ਪਾਣੀ ਅਤੇ ਤੇਲ ਦੀ ਡਿੱਪ ਦਰਜ ਕਰਵਾਓ ਅਤੇ ਦਫ਼ਤਰ ਦਾ ਰਿਕਾਰਡ ਪੱਕਾ ਕਰੋ।',
  'Do the safety check of the tanker lorry': 'ਟੈਂਕਰ ਲਾਰੀ ਦੀ ਸੁਰੱਖਿਆ ਜਾਂਚ ਕਰੋ',
  'Tanker safety check': 'ਟੈਂਕਰ ਸੁਰੱਖਿਆ ਜਾਂਚ',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ਟੈਂਕਰ ਲਾਰੀ ਖਾਲੀ ਕਰਦੇ ਸਮੇਂ ਕਰੋਕੋਡਾਈਲ ਕਲਿੱਪ ਲਾਓ ਅਤੇ ਸਾਂਭ ਕੇ ਰੱਖੋ',
  'Crocodile clip on/off (tanker)': 'ਕਰੋਕੋਡਾਈਲ ਕਲਿੱਪ ਲਾਉਣਾ/ਹਟਾਉਣਾ (ਟੈਂਕਰ)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ਟੈਂਕਰ ਲਾਰੀ ਖਾਲੀ ਕਰਦੇ ਸਮੇਂ ਫੈਂਸਿੰਗ ਚੇਨ ਲਾਓ ਅਤੇ ਸਾਂਭ ਕੇ ਰੱਖੋ',
  'Fencing chain on/off (tanker)': 'ਫੈਂਸਿੰਗ ਚੇਨ ਲਾਉਣਾ/ਹਟਾਉਣਾ (ਟੈਂਕਰ)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    "ਟੈਂਕਰ ਲਾਰੀ ਦਾ ਈ-ਲਾਕ ਖੋਲ੍ਹਣ ਵਿੱਚ ਸਮੱਸਿਆ ਹੋਣ 'ਤੇ ਮਦਦ ਕਰੋ",
  'Help open tanker e-lock': 'ਟੈਂਕਰ ਦਾ ਈ-ਲਾਕ ਖੋਲ੍ਹਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Do any paint-related work inside the petrol pump':
    'ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਅੰਦਰ ਪੇਂਟ ਨਾਲ ਜੁੜਿਆ ਕੋਈ ਵੀ ਕੰਮ ਕਰੋ',
  'Paint work in the pump': 'ਪੰਪ ਵਿੱਚ ਪੇਂਟ ਦਾ ਕੰਮ',
  'Park vehicles properly inside the petrol pump':
    'ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਅੰਦਰ ਗੱਡੀਆਂ ਠੀਕ ਤਰ੍ਹਾਂ ਖੜ੍ਹੀਆਂ ਕਰੋ',
  'Park vehicles properly': 'ਗੱਡੀਆਂ ਠੀਕ ਤਰ੍ਹਾਂ ਖੜ੍ਹੀਆਂ ਕਰੋ',
  'Do electric work': 'ਬਿਜਲੀ ਦਾ ਕੰਮ ਕਰੋ',
  'Electric work': 'ਬਿਜਲੀ ਦਾ ਕੰਮ',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'ਸਾਰੇ ਕ੍ਰੈਡਿਟ ਗਾਹਕਾਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਕ੍ਰੈਡਿਟ ਦੀ ਸਥਿਤੀ ਦੱਸੋ (SMS, WhatsApp ਜਾਂ ਫ਼ੋਨ ਰਾਹੀਂ)',
  'Inform credit customer of balance': 'ਕ੍ਰੈਡਿਟ ਗਾਹਕ ਨੂੰ ਉਸ ਦੇ ਬੈਲੈਂਸ ਬਾਰੇ ਦੱਸੋ',
  'Add a new customer': 'ਨਵਾਂ ਗਾਹਕ ਜੋੜੋ',
  'Make the morning breakfast': 'ਸਵੇਰ ਦਾ ਨਾਸ਼ਤਾ ਬਣਾਓ',
  'Make morning breakfast': 'ਸਵੇਰ ਦਾ ਨਾਸ਼ਤਾ ਬਣਾਓ',
  'Help make the roti for breakfast': 'ਨਾਸ਼ਤੇ ਲਈ ਰੋਟੀਆਂ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Help make breakfast roti': 'ਨਾਸ਼ਤੇ ਦੀਆਂ ਰੋਟੀਆਂ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Make the afternoon meal (lunch)': 'ਦੁਪਹਿਰ ਦਾ ਖਾਣਾ (ਲੰਚ) ਬਣਾਓ',
  'Make lunch': 'ਲੰਚ ਬਣਾਓ',
  'Make the night meal (dinner)': 'ਰਾਤ ਦਾ ਖਾਣਾ (ਡਿਨਰ) ਬਣਾਓ',
  'Make dinner': 'ਡਿਨਰ ਬਣਾਓ',
  'Help make the roti at night': 'ਰਾਤ ਨੂੰ ਰੋਟੀਆਂ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Help make dinner roti': 'ਡਿਨਰ ਦੀਆਂ ਰੋਟੀਆਂ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Wash the kitchen utensils': 'ਰਸੋਈ ਦੇ ਭਾਂਡੇ ਧੋਵੋ',
  'Wash kitchen utensils': 'ਰਸੋਈ ਦੇ ਭਾਂਡੇ ਧੋਵੋ',
  'Wash the guest utensils': 'ਮਹਿਮਾਨਾਂ ਦੇ ਭਾਂਡੇ ਧੋਵੋ',
  'Wash guest utensils': 'ਮਹਿਮਾਨਾਂ ਦੇ ਭਾਂਡੇ ਧੋਵੋ',
  'Bring the kitchen supplies from the market': 'ਬਾਜ਼ਾਰ ਤੋਂ ਰਸੋਈ ਦਾ ਸਾਮਾਨ ਲਿਆਓ',
  'Bring kitchen supplies': 'ਰਸੋਈ ਦਾ ਸਾਮਾਨ ਲਿਆਓ',
  'Drive the vehicle to the refinery, bring the load and return':
    'ਗੱਡੀ ਰਿਫ਼ਾਈਨਰੀ ਲੈ ਜਾਓ, ਮਾਲ ਲਿਆਓ ਅਤੇ ਵਾਪਸ ਆਓ',
  'Drive to refinery for load': 'ਮਾਲ ਲਈ ਰਿਫ਼ਾਈਨਰੀ ਤੱਕ ਗੱਡੀ ਚਲਾਓ',
  'Accompany the tanker to the refinery for the load and return':
    'ਮਾਲ ਲਈ ਟੈਂਕਰ ਦੇ ਨਾਲ ਰਿਫ਼ਾਈਨਰੀ ਜਾਓ ਅਤੇ ਵਾਪਸ ਆਓ',
  'Accompany tanker for refinery load': 'ਰਿਫ਼ਾਈਨਰੀ ਦੇ ਮਾਲ ਲਈ ਟੈਂਕਰ ਦੇ ਨਾਲ ਜਾਓ',
  'Help when the vehicle breaks down': "ਗੱਡੀ ਖਰਾਬ ਹੋਣ 'ਤੇ ਮਦਦ ਕਰੋ",
  'Help with a vehicle breakdown': 'ਗੱਡੀ ਦੀ ਖਰਾਬੀ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Do some work on the vehicle to keep it from breaking down':
    'ਗੱਡੀ ਨੂੰ ਖਰਾਬ ਹੋਣ ਤੋਂ ਬਚਾਉਣ ਲਈ ਕੁਝ ਕੰਮ ਕਰੋ',
  'Preventive work on the vehicle': 'ਗੱਡੀ ਦਾ ਬਚਾਅ ਵਾਲਾ ਕੰਮ',
  'Sell oil at the petrol pump from the mobile dispenser':
    "ਪੈਟਰੋਲ ਪੰਪ 'ਤੇ ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਤੋਂ ਤੇਲ ਵੇਚੋ",
  'Sell oil from mobile dispenser': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਤੋਂ ਤੇਲ ਵੇਚੋ',
  'Help when the mobile dispenser has any kind of fault':
    "ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਵਿੱਚ ਕਿਸੇ ਵੀ ਤਰ੍ਹਾਂ ਦੀ ਖਰਾਬੀ ਹੋਣ 'ਤੇ ਮਦਦ ਕਰੋ",
  'Help with a mobile dispenser fault': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦੀ ਖਰਾਬੀ ਵਿੱਚ ਮਦਦ ਕਰੋ',
  'Load oil into the mobile dispenser': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਵਿੱਚ ਤੇਲ ਭਰੋ',
  'Load oil into mobile dispenser': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਵਿੱਚ ਤੇਲ ਭਰੋ',
  'Update the mobile dispenser accounts': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦਾ ਹਿਸਾਬ ਅੱਪਡੇਟ ਕਰੋ',
  'Update mobile dispenser accounts': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦਾ ਹਿਸਾਬ ਅੱਪਡੇਟ ਕਰੋ',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    "ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦੀ ਟੋਟਲਾਈਜ਼ਰ ਰੀਡਿੰਗ WhatsApp 'ਤੇ ਸਾਂਝੀ ਕਰੋ",
  'Share totalizer reading on WhatsApp': "ਟੋਟਲਾਈਜ਼ਰ ਰੀਡਿੰਗ WhatsApp 'ਤੇ ਸਾਂਝੀ ਕਰੋ",
  "Clean the mobile dispenser's filter": 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦਾ ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ',
  'Clean mobile dispenser filter': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਦਾ ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ',
  'Go to another place and deliver oil from the mobile dispenser':
    'ਕਿਸੇ ਹੋਰ ਥਾਂ ਜਾ ਕੇ ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਤੋਂ ਤੇਲ ਪਹੁੰਚਾਓ',
  'Deliver oil off-site by mobile dispenser': 'ਮੋਬਾਈਲ ਡਿਸਪੈਂਸਰ ਨਾਲ ਪੰਪ ਤੋਂ ਬਾਹਰ ਤੇਲ ਪਹੁੰਚਾਓ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'ਹੱਦ ਤੋਂ ਵੱਧ ਪਾਜ਼ੀਟਿਵ ਵੇਰੀਏਸ਼ਨ: ਲੈਬ ਵਿੱਚ ਟੈਸਟ ਲਈ ਸੈਂਪਲ ਲਏ ਜਾਂਦੇ ਹਨ ਅਤੇ ਸਾਰੇ ਪ੍ਰੋਡਕਟਾਂ ਦੀ ਵਿਕਰੀ ਅਤੇ ਸਪਲਾਈ ਤੁਰੰਤ ਰੋਕ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'ਹੱਦ ਤੋਂ ਵੱਧ ਨੈਗੇਟਿਵ ਵੇਰੀਏਸ਼ਨ: ਟੈਸਟ ਲਈ ਸੈਂਪਲ ਲਏ ਜਾਂਦੇ ਹਨ ਅਤੇ ਡੀਲਰ ਤੋਂ ਸਪੱਸ਼ਟੀਕਰਨ ਮੰਗਿਆ ਜਾਂਦਾ ਹੈ; ਜੇ ਉਹ ਤਸੱਲੀਬਖ਼ਸ਼ ਨਾ ਪਾਇਆ ਜਾਵੇ ਤਾਂ ਸਪਲਾਈ ਰੋਕ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।',
  English: 'ਅੰਗਰੇਜ਼ੀ',
  'What do I need to do now?': 'ਹੁਣ ਮੈਨੂੰ ਕੀ ਕਰਨਾ ਹੈ?',
  'Where has my setup reached?': 'ਮੇਰਾ ਸੈੱਟਅੱਪ ਕਿੱਥੋਂ ਤੱਕ ਪਹੁੰਚਿਆ ਹੈ?',
  'When will my services start?': 'ਮੇਰੀਆਂ ਸੇਵਾਵਾਂ ਕਦੋਂ ਸ਼ੁਰੂ ਹੋਣਗੀਆਂ?',
  'When will I get my first report?': 'ਮੈਨੂੰ ਮੇਰੀ ਪਹਿਲੀ ਰਿਪੋਰਟ ਕਦੋਂ ਮਿਲੇਗੀ?',
  'Where do I enter my login?': 'ਮੈਂ ਆਪਣਾ ਲੌਗਇਨ ਕਿੱਥੇ ਭਰਾਂ?',
  'Where do I fill in the bill name and address?': 'ਮੈਂ ਬਿੱਲ ਦਾ ਨਾਮ ਅਤੇ ਪਤਾ ਕਿੱਥੇ ਭਰਾਂ?',
  'What is the current stock?': 'ਮੌਜੂਦਾ ਸਟਾਕ ਕਿੰਨਾ ਹੈ?',
  'Create indent': 'ਇੰਡੈਂਟ ਬਣਾਓ',
  'Which of my services are running?': 'ਮੇਰੀਆਂ ਕਿਹੜੀਆਂ ਸੇਵਾਵਾਂ ਚੱਲ ਰਹੀਆਂ ਹਨ?',
  'How far from a highway junction must a pump be?':
    'ਹਾਈਵੇ ਦੇ ਚੌਰਾਹੇ ਤੋਂ ਪੈਟਰੋਲ ਪੰਪ ਕਿੰਨੀ ਦੂਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?',
  'How much land does a pump need?': 'ਪੈਟਰੋਲ ਪੰਪ ਲਈ ਕਿੰਨੀ ਜ਼ਮੀਨ ਚਾਹੀਦੀ ਹੈ?',
  'Which licences are needed?': 'ਕਿਹੜੇ ਲਾਇਸੰਸ ਚਾਹੀਦੇ ਹਨ?',
  'How does dealer selection work?': 'ਡੀਲਰ ਦੀ ਚੋਣ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?',
  'What does it cost to build a pump?': 'ਪੈਟਰੋਲ ਪੰਪ ਬਣਾਉਣ ਵਿੱਚ ਕਿੰਨਾ ਖ਼ਰਚਾ ਆਉਂਦਾ ਹੈ?',
  'What does PESO approve?': 'PESO ਕਿਸ ਚੀਜ਼ ਨੂੰ ਮਨਜ਼ੂਰੀ ਦਿੰਦਾ ਹੈ?',
  'Credit & DOD Monitoring': 'ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਨਿਗਰਾਨੀ',
  'Custom request': 'ਆਪਣੀ ਮੰਗ',
  'Daily Sales Report': 'ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਦੀ ਰਿਪੋਰਟ',
  'Inspection Reports': 'ਨਿਰੀਖਣ ਦੀਆਂ ਰਿਪੋਰਟਾਂ',
  'IRAS shift data': 'IRAS ਦਾ ਸ਼ਿਫ਼ਟ ਡੇਟਾ',
  'BPCL day readings': 'BPCL ਦੇ ਦਿਨ ਦੀਆਂ ਰੀਡਿੰਗਾਂ',
  'HPCL day readings': 'HPCL ਦੇ ਦਿਨ ਦੀਆਂ ਰੀਡਿੰਗਾਂ',
  'HPCL account and orders': 'HPCL ਦਾ ਖਾਤਾ ਅਤੇ ਆਰਡਰ',
  'HPCL inspection reports': 'HPCL ਦੀਆਂ ਨਿਰੀਖਣ ਰਿਪੋਰਟਾਂ',
  'TT Density': 'TT ਘਣਤਾ',
  'Tanker documents': 'ਟੈਂਕਰ ਦੇ ਕਾਗਜ਼ਾਤ',
  'Water ingress testing': 'ਪਾਣੀ ਦੀ ਘੁਸਪੈਠ ਦੀ ਜਾਂਚ',
  'Calibration subsidy claim': 'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦਾ ਦਾਅਵਾ',
  'DU OTP acknowledgement': 'DU OTP ਐਕਨਾਲੇਜਮੈਂਟ',
  'Mock drill report': 'ਮੌਕ ਡ੍ਰਿੱਲ ਦੀ ਰਿਪੋਰਟ',
  'Fuel orders': 'ਫ਼ਿਊਲ ਆਰਡਰ',
  'Stock check': 'ਸਟਾਕ ਦੀ ਜਾਂਚ',
  Complaints: 'ਸ਼ਿਕਾਇਤਾਂ',
  'Work permits': 'ਵਰਕ ਪਰਮਿਟ',
  'Forgot SDMS password': 'SDMS ਪਾਸਵਰਡ ਭੁੱਲ ਗਿਆ',
  'Forgot old SDMS password': 'ਪੁਰਾਣਾ SDMS ਪਾਸਵਰਡ ਭੁੱਲ ਗਿਆ',
  'Forgot IRAS password': 'IRAS ਪਾਸਵਰਡ ਭੁੱਲ ਗਿਆ',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'ਦਿਨ ਦੀ ਵਿਕਰੀ ਅਤੇ ਟੈਂਕਾਂ ਵਿੱਚ ਸਟਾਕ, ਹਰ ਰੋਜ਼ ਦੋ ਸ਼ੀਟਾਂ ਵਿੱਚ',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil ਦੇ ਖਾਤੇ ਵਿੱਚ ਕਿੰਨੀ ਰਕਮ ਪਹੁੰਚਣੀ ਹੈ, ਅਤੇ ਕਦੋਂ ਤੱਕ',
  'the tank water checks, kept up to date on time':
    'ਟੈਂਕ ਵਿੱਚ ਪਾਣੀ ਦੀ ਜਾਂਚ, ਸਮੇਂ ਸਿਰ ਪੂਰੀ ਰੱਖੀ ਹੋਈ',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ਹਰ ਨਵੇਂ ਟੈਂਕਰ ਦੀ ਘਣਤਾ, ਇੱਕ ਰਿਪੋਰਟ ਦੇ ਰੂਪ ਵਿੱਚ ਜੋ ਤੁਹਾਡੀ ਚੈਟ ਵਿੱਚ ਟੀਮ ਦੇ ਨੋਟ ਤੋਂ ਖੁੱਲ੍ਹਦੀ ਹੈ',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'ਤੁਹਾਡੇ ਟੈਂਕਰ ਦੇ ਕਾਗਜ਼ਾਤ, ਜਿਵੇਂ ਰੋਡ ਪਰਮਿਟ, ਇੰਸ਼ੋਰੈਂਸ ਅਤੇ ਲਾਇਸੈਂਸ, ਇੱਕ ਥਾਂ ਸਾਂਭ ਕੇ ਰੱਖੇ ਹੋਏ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਦੇ ਵੀ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੀ ਚੈਟ ਵਿੱਚ ਚੇਤਾਵਨੀ',
  'whether supply to the pump is open, and what to do if it stops':
    'ਪੈਟਰੋਲ ਪੰਪ ਨੂੰ ਸਪਲਾਈ ਚਾਲੂ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਜੇ ਰੁਕ ਜਾਵੇ ਤਾਂ ਕੀ ਕਰਨਾ ਹੈ',
  "the pump's inspection reports, kept in one place":
    'ਪੈਟਰੋਲ ਪੰਪ ਦੀਆਂ ਨਿਰੀਖਣ ਰਿਪੋਰਟਾਂ, ਇੱਕ ਥਾਂ ਸੰਭਾਲੀਆਂ ਹੋਈਆਂ',
  'when to order the next tanker, planned a few days ahead':
    'ਅਗਲਾ ਟੈਂਕਰ ਕਦੋਂ ਮੰਗਵਾਉਣਾ ਹੈ, ਕੁਝ ਦਿਨ ਪਹਿਲਾਂ ਤੋਂ ਯੋਜਨਾ ਬਣਾ ਕੇ',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'ਸਹਿਮਤੀ ਦੇਣ ਵਾਲੇ ਵਿਜ਼ਟਰਾਂ ਦੇ ਤਸੱਲੀਬਖ਼ਸ਼ Darpan ਜਵਾਬ, ਜੋ ਜੋੜੇ ਹੋਏ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਪੇਜ ਉੱਤੇ ਜਮ੍ਹਾਂ ਕੀਤੇ ਜਾਂਦੇ ਹਨ',
  'the readings of every shift, which the daily sales report is built from':
    'ਹਰ ਸ਼ਿਫ਼ਟ ਦੀਆਂ ਰੀਡਿੰਗਾਂ, ਜਿਨ੍ਹਾਂ ਤੋਂ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਦੀ ਰਿਪੋਰਟ ਬਣਦੀ ਹੈ',
  "the day's meter and tank readings, which the daily sales report is built from":
    'ਦਿਨ ਦੀਆਂ ਮੀਟਰ ਅਤੇ ਟੈਂਕ ਦੀਆਂ ਰੀਡਿੰਗਾਂ, ਜਿਨ੍ਹਾਂ ਤੋਂ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਦੀ ਰਿਪੋਰਟ ਬਣਦੀ ਹੈ',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL ਦੇ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਦਿਨ ਦੀਆਂ ਮੀਟਰ ਅਤੇ ਟੈਂਕ ਦੀਆਂ ਰੀਡਿੰਗਾਂ, ਜਿਨ੍ਹਾਂ ਤੋਂ ਰੋਜ਼ਾਨਾ ਵਿਕਰੀ ਦੀ ਰਿਪੋਰਟ ਬਣਦੀ ਹੈ',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'ਪੈਟਰੋਲ ਪੰਪ ਨੇ HPCL ਨੂੰ ਕਿੰਨਾ ਦੇਣਾ ਹੈ, ਉਸ ਉੱਤੇ HPCL ਨੇ ਕਿੰਨਾ ਵਿਆਜ ਲਾਇਆ, HPCL ਨੂੰ ਕਿਹੜੇ ਭੁਗਤਾਨ ਮਿਲੇ, ਅਤੇ ਹਰ ਫ਼ਿਊਲ ਆਰਡਰ ਕਿਸ ਪੜਾਅ ਉੱਤੇ ਹੈ',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL ਦੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀਆਂ QA ਨਿਰੀਖਣ ਰਿਪੋਰਟਾਂ, ਇੱਕ ਥਾਂ ਸੰਭਾਲੀਆਂ ਹੋਈਆਂ',
  'any other piece of work the owner asks MDG for': 'ਮਾਲਕ ਵੱਲੋਂ MDG ਤੋਂ ਮੰਗਿਆ ਹੋਇਆ ਕੋਈ ਵੀ ਹੋਰ ਕੰਮ',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'ਸਾਲਾਨਾ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ, ਮਾਲਕ ਲਈ IndianOil ਤੋਂ ਮੰਗੀ ਹੋਈ',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil ਦੇ DU OTP ਐਕਨਾਲੇਜਮੈਂਟ, ਜੋ ਮਾਲਕ ਲਈ ਲੱਭ ਕੇ ਜਮ੍ਹਾਂ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਤਾਂ ਜੋ ਸਪਲਾਈ ਰੋਕੀ ਨਾ ਜਾਵੇ',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'ਐਮਰਜੈਂਸੀ ਮੌਕ ਡ੍ਰਿੱਲ ਦੀ ਰਿਪੋਰਟ, ਦੋ ਫੋਟੋਆਂ ਅਤੇ ਅਭਿਆਸ ਕੀਤੀ ਗਈ ਐਮਰਜੈਂਸੀ ਦੀ ਕਿਸਮ ਤੋਂ, ਮਾਲਕ ਲਈ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਾਇਰ ਕੀਤੀ ਹੋਈ',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'ਮਾਲਕ ਲਈ IndianOil ਦੀਆਂ ਡੀਲਰ ਡਿਕਲੇਰੇਸ਼ਨਾਂ ਅੱਪਡੇਟ ਰੱਖੀਆਂ ਜਾਂਦੀਆਂ ਹਨ: ਰੋਜ਼ ਦੀ ਸੁਰੱਖਿਆ ਡਿਕਲੇਰੇਸ਼ਨ, ਦੋ ਫੋਟੋਆਂ ਤੋਂ ਭਰੀ ਜਾਣ ਵਾਲੀ ਹਫ਼ਤੇ ਦੀ ਵਾਸ਼ਰੂਮ ਸਫ਼ਾਈ ਦੀ ਡਿਕਲੇਰੇਸ਼ਨ, ਅਤੇ ਇੱਕ ਵਾਰ ਦਾ ਸਟੈਂਡਰਡ ਫ਼ਾਰਮ; ਜੇ ਇੱਕ ਵਾਰ ਵਾਲਾ Branded Fuels ਫ਼ਾਰਮ ਹਾਲੇ ਵੀ ਖ਼ਾਲੀ ਹੈ ਤਾਂ MDG ਟੀਮ ਨੂੰ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'ਦਿਨ ਦੀਆਂ ਟੈਂਕਰ ਦੀਆਂ acknowledgement, ਮਾਲਕ ਲਈ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਕੀਤੀਆਂ ਹੋਈਆਂ, ਵਾਹਨ ਦੀ ਹਾਲਤ "ਸ਼ਾਨਦਾਰ" ਭਰੀ ਹੋਈ ਅਤੇ MDG ਵੱਲੋਂ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ ਗਿਆ, ਅਤੇ ਪੋਰਟਲ ਦੀ ਪੁਸ਼ਟੀ ਤੁਹਾਨੂੰ ਚੈਟ ਵਿੱਚ ਦੱਸੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਤੁਹਾਡੇ Today ਪੰਨੇ ਉੱਤੇ "ਤੁਹਾਡੇ ਲਈ ਕੀਤਾ" ਹੇਠ ਦਿਖਾਈ ਜਾਂਦੀ ਹੈ',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'ਮਾਲਕ ਦੇ ਹਾਂ ਕਹਿਣ ਤੋਂ ਬਾਅਦ, ਚੈਟ ਵਿੱਚ ਪੜ੍ਹ ਕੇ ਸੁਣਾਏ ਗਏ ਆਰਡਰ ਮੁਤਾਬਕ, ਮਾਲਕ ਲਈ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਲਾਏ ਗਏ ਫ਼ਿਊਲ ਆਰਡਰ (ਇੰਡੈਂਟ), ਹਰ ਆਰਡਰ ਦੀ ਨਿਗਰਾਨੀ, ਅਤੇ ਜਿਸ ਪਲ ਟੈਂਕਰ ਅਲਾਟ ਹੋਵੇ, ਮਾਲਕਾਂ ਅਤੇ ਮੈਨੇਜਰ ਨੂੰ ਚੈਟ ਵਿੱਚ ਉਸ ਦਾ ਨੰਬਰ ਅਤੇ ਰਵਾਨਗੀ ਦਾ ਸਮਾਂ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'ਹਰ ਟੈਂਕ ਵਿੱਚ ਇਸ ਵੇਲੇ ਕਿੰਨਾ ਬਾਲਣ ਹੈ, ਜਦੋਂ ਵੀ ਮਾਲਕ ਜਾਂ ਮੈਨੇਜਰ ਚੈਟ ਵਿੱਚ ਪੁੱਛੇ ਤਾਂ IRAS ਤੋਂ ਪੜ੍ਹਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਇੱਕ ਰਿਪੋਰਟ ਵਜੋਂ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ ਜਿਸ ਵਿੱਚ ਹਰ ਟੈਂਕ, ਉਸ ਦੇ ਲੀਟਰ ਅਤੇ ਰੀਡਿੰਗ ਦਾ ਸਮਾਂ ਹੁੰਦਾ ਹੈ, ਜੋ ਚੈਟ ਵਿੱਚ ਟੀਮ ਦੇ ਨੋਟ ਤੋਂ ਖੁੱਲ੍ਹਦੀ ਹੈ',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil ਦੇ ਬਿਜਲੀ ਆਡਿਟ ਦੇ ਖੁੱਲ੍ਹੇ ਨੁਕਤੇ, ਜਦੋਂ ਮਾਲਕ ਜਾਂ ਮੈਨੇਜਰ ਚੈਟ ਵਿੱਚ ਕਹੇ ਤਾਂ ਮਾਲਕ ਲਈ ਪੋਰਟਲ ਉੱਤੇ ਬੰਦ ਕੀਤੇ ਜਾਂਦੇ ਹਨ: ਹਰ ਨੁਕਤਾ ਪਾਲਣਾ ਕੀਤੀ ਹੋਈ ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ, ਕੀਤੀ ਕਾਰਵਾਈ ਹੋ ਚੁੱਕੀ ਵਜੋਂ ਭਰੀ, ਸੁਰੱਖਿਅਤ ਕੀਤਾ ਅਤੇ ਜਮ੍ਹਾਂ ਕੀਤਾ, ਅਤੇ ਜੋ ਦਾਇਰ ਕੀਤਾ ਗਿਆ ਉਹ ਚੈਟ ਵਿੱਚ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਕੁਝ ਟੁੱਟ ਗਿਆ ਹੋਵੇ, ਜਿਵੇਂ ਕਾਰਡ ਮਸ਼ੀਨ, ਆਟੋਮੇਸ਼ਨ, ਡਿਸਪੈਂਸਰ ਜਾਂ ਕੋਈ ਹੋਰ ਸਹੂਲਤ, ਤਾਂ ਉਹ ਤੁਹਾਡੇ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਚੈਟ ਵਿੱਚ ਦੱਸੀ ਜਾਂਦੀ ਹੈ, ਤੁਹਾਡੇ ਹਾਂ ਕਹਿਣ ਤੋਂ ਬਾਅਦ IndianOil ਦੇ ਪੋਰਟਲ ਉੱਤੇ ਦਰਜ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਕਦਮ-ਦਰ-ਕਦਮ ਪਿੱਛਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਜਦੋਂ ਤੁਸੀਂ ਕਹੋ ਕਿ ਇਹ ਫਿਰ ਚੱਲ ਪਿਆ ਹੈ ਤਾਂ ਬੰਦ ਕੀਤੀ ਜਾਂਦੀ ਹੈ',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'ਵਰਕ ਪਰਮਿਟ, ਜੋ ਇੰਜੀਨੀਅਰ ਨੂੰ ਪੈਟਰੋਲ ਪੰਪ ਉੱਤੇ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਚਾਹੀਦਾ ਹੁੰਦਾ ਹੈ, SDMS ਉੱਤੇ ਚੈਟ ਤੋਂ ਜਾਰੀ ਕੀਤਾ ਜਾਂਦਾ ਹੈ: ਤੁਸੀਂ ਦੱਸੋ ਕੌਣ ਆਇਆ ਅਤੇ ਕਿਸ ਕੰਮ ਲਈ, MDG IndianOil ਦਾ ਫ਼ਾਰਮ ਭਰਦਾ ਹੈ, ਤੁਹਾਡੇ ਲੈਟਰਹੈੱਡ ਉੱਤੇ ਆਥੋਰਾਈਜ਼ੇਸ਼ਨ ਲੈਟਰ ਲਿਖਦਾ ਹੈ, ਤੁਹਾਨੂੰ ਪਰਮਿਟ ਦੀ PDF ਭੇਜਦਾ ਹੈ, ਅਤੇ ਜਦੋਂ ਤੁਸੀਂ ਕੰਮ ਪੂਰਾ ਹੋਣ ਦੀ ਗੱਲ ਕਹਿੰਦੇ ਹੋ ਤਾਂ ਇਸ ਨੂੰ ਬੰਦ ਕਰਦਾ ਹੈ',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'ਨਵਾਂ SDMS ਪਾਸਵਰਡ ਜਦੋਂ IndianOil ਪੁਰਾਣੇ ਪਾਸਵਰਡ ਦੀ ਮਿਆਦ ਖ਼ਤਮ ਕਰ ਦਿੰਦਾ ਹੈ, ਜੋ ਮਾਲਕ ਦੇ ਫ਼ੋਨ ਉੱਤੇ ਆਏ OTP ਨਾਲ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'ਪੁਰਾਣੇ SDMS ਲੌਗਇਨ (IndianOil ਦਾ Business Login) ਲਈ ਨਵਾਂ ਪਾਸਵਰਡ, ਜੋ ਮਾਲਕ ਦੇ ਫ਼ੋਨ ਉੱਤੇ ਆਏ OTP ਨਾਲ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'ਨਵਾਂ IRAS ਪਾਸਵਰਡ ਜਦੋਂ ਮਾਲਕ ਪੁਰਾਣਾ ਭੁੱਲ ਗਿਆ ਹੋਵੇ, ਜੋ ਮਾਲਕ ਦੇ ਫ਼ੋਨ ਉੱਤੇ ਆਏ OTP ਨਾਲ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ',
  'We have your message': 'ਸਾਨੂੰ ਤੁਹਾਡਾ ਮੈਸੇਜ ਮਿਲ ਗਿਆ ਹੈ',
  'We are looking at it': 'ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ',
  'update by {when}': '{when} ਤੱਕ ਖ਼ਬਰ ਦੇਵਾਂਗੇ',
  'We will look at this from 9 am': 'ਅਸੀਂ ਇਸ ਨੂੰ ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਵੇਖਾਂਗੇ',
  'We are on it · update by {when}': 'ਅਸੀਂ ਇਸ ਉੱਤੇ ਲੱਗੇ ਹੋਏ ਹਾਂ · {when} ਤੱਕ ਖ਼ਬਰ ਦੇਵਾਂਗੇ',
  'Taking a little longer than we said': 'ਦੱਸੇ ਸਮੇਂ ਨਾਲੋਂ ਥੋੜ੍ਹਾ ਵੱਧ ਸਮਾਂ ਲੱਗ ਰਿਹਾ ਹੈ',
  'Done ✓': 'ਹੋ ਗਿਆ ✓',
  "Send yesterday's DSR again": 'ਬੀਤੇ ਕੱਲ੍ਹ ਦੀ DSR ਦੁਬਾਰਾ ਭੇਜੋ',
  'How much diesel did we sell today?': 'ਅੱਜ ਅਸੀਂ ਕਿੰਨਾ ਡੀਜ਼ਲ ਵੇਚਿਆ?',
  'How much variation is there in diesel?': 'ਡੀਜ਼ਲ ਵਿੱਚ ਕਿੰਨੀ ਵੇਰੀਏਸ਼ਨ ਹੈ?',
  'How much due do I have to pay today?': 'ਅੱਜ ਮੈਨੂੰ ਕਿੰਨਾ ਬਕਾਇਆ ਦੇਣਾ ਹੈ?',
  'How much DOD is left?': 'DOD ਕਿੰਨਾ ਬਚਿਆ ਹੈ?',
  'How much of my credit limit is left?': 'ਮੇਰੀ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ ਵਿੱਚੋਂ ਕਿੰਨੀ ਬਾਕੀ ਹੈ?',
  'Place a load of 12 KL HSD': '12 KL HSD ਦਾ ਲੋਡ ਆਰਡਰ ਕਰੋ',
  'Order 8 KL diesel and 4 KL petrol for tomorrow': 'ਭਲਕੇ ਲਈ 8 KL ਡੀਜ਼ਲ ਅਤੇ 4 KL ਪੈਟਰੋਲ ਆਰਡਰ ਕਰੋ',
  'Cancel this order': 'ਇਹ ਆਰਡਰ ਰੱਦ ਕਰੋ',
  'How much stock do I have?': 'ਮੇਰੇ ਕੋਲ ਕਿੰਨਾ ਸਟਾਕ ਹੈ?',
  'How much diesel is left in the tank?': 'ਟੈਂਕ ਵਿੱਚ ਕਿੰਨਾ ਡੀਜ਼ਲ ਬਚਿਆ ਹੈ?',
  'What does the load plan say?': 'ਲੋਡ ਪਲਾਨ ਕੀ ਕਹਿੰਦਾ ਹੈ?',
  'Show me the tanker plan for the next few days': 'ਮੈਨੂੰ ਅਗਲੇ ਕੁਝ ਦਿਨਾਂ ਦਾ ਟੈਂਕਰ ਪਲਾਨ ਵਿਖਾਓ',
  'Is my supply open or stopped?': 'ਮੇਰੀ ਸਪਲਾਈ ਚਾਲੂ ਹੈ ਜਾਂ ਰੁਕੀ ਹੋਈ ਹੈ?',
  'How many of today’s tank water checks are recorded?':
    'ਅੱਜ ਦੀਆਂ ਟੈਂਕ ਵਿੱਚ ਪਾਣੀ ਦੀਆਂ ਕਿੰਨੀਆਂ ਜਾਂਚਾਂ ਦਰਜ ਹੋਈਆਂ ਹਨ?',
  'Washroom cleanliness': 'ਵਾਸ਼ਰੂਮ ਦੀ ਸਫ਼ਾਈ',
  'MDG & Customer Service Standard': 'MDG ਅਤੇ ਗਾਹਕ ਸੇਵਾ ਦਾ ਮਿਆਰ',
  'Branded fuels': 'ਬ੍ਰਾਂਡਿਡ ਬਾਲਣ',
  'Dealer commission paid': 'ਡੀਲਰ ਕਮਿਸ਼ਨ ਦਾ ਭੁਗਤਾਨ ਹੋਇਆ',
  'Licence fee (SSLF) recovered': 'ਲਾਇਸੈਂਸ ਫ਼ੀਸ (SSLF) ਵਸੂਲ ਕੀਤੀ ਗਈ',
  'Xtra Power machine monthly rental': 'Xtra Power ਮਸ਼ੀਨ ਦਾ ਮਹੀਨਾਵਾਰ ਕਿਰਾਇਆ',
  'K0 merchant consent charge': 'K0 ਮਰਚੈਂਟ ਸਹਿਮਤੀ ਦਾ ਚਾਰਜ',
  'Machinery lease / rental charge': 'ਮਸ਼ੀਨਰੀ ਲੀਜ਼ / ਕਿਰਾਏ ਦਾ ਚਾਰਜ',
  'Site modernisation EMI recovered': 'ਸਾਈਟ ਆਧੁਨਿਕੀਕਰਨ ਦੀ EMI ਵਸੂਲ ਕੀਤੀ ਗਈ',
  'Corpus fund EMI recovered': 'ਕਾਰਪਸ ਫੰਡ ਦੀ EMI ਵਸੂਲ ਕੀਤੀ ਗਈ',
  'Fleet card settlement reversed': 'ਫਲੀਟ ਕਾਰਡ ਦਾ ਨਿਪਟਾਰਾ ਉਲਟਾਇਆ ਗਿਆ',
  'Indian Oil': 'ਇੰਡੀਅਨ ਆਇਲ',
  'Bharat Petroleum': 'ਭਾਰਤ ਪੈਟਰੋਲੀਅਮ',
  'Hindustan Petroleum': 'ਹਿੰਦੁਸਤਾਨ ਪੈਟਰੋਲੀਅਮ',
  '{0} tank gave no reading and is not counted':
    '{0} ਟੈਂਕ ਦੀ ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ ਮਿਲੀ ਅਤੇ ਇਹ ਗਿਣਿਆ ਨਹੀਂ ਗਿਆ',
  '{0} tanks gave no reading and are not counted':
    '{0} ਟੈਂਕਾਂ ਦੀ ਕੋਈ ਰੀਡਿੰਗ ਨਹੀਂ ਮਿਲੀ ਅਤੇ ਇਹ ਗਿਣੇ ਨਹੀਂ ਗਏ',
  'Complaint filed, number {0}.': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਗਈ, ਨੰਬਰ {0}।',
  'Complaint filed.': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਗਈ।',
  'Complaint filed again, new number {0}.': 'ਸ਼ਿਕਾਇਤ ਦੁਬਾਰਾ ਦਰਜ ਕੀਤੀ ਗਈ, ਨਵਾਂ ਨੰਬਰ {0}।',
  'Complaint filed again.': 'ਸ਼ਿਕਾਇਤ ਦੁਬਾਰਾ ਦਰਜ ਕੀਤੀ ਗਈ।',
  'Complaint filed ({0})': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਗਈ ({0})',
  'Engineer {0} ({1}) is on it.': 'ਇੰਜੀਨੀਅਰ {0} ({1}) ਇਸ ਉੱਤੇ ਕੰਮ ਕਰ ਰਹੇ ਹਨ।',
  'Engineer {0} is on it.': 'ਇੰਜੀਨੀਅਰ {0} ਇਸ ਉੱਤੇ ਕੰਮ ਕਰ ਰਹੇ ਹਨ।',
  'He is expected within {0} hours.': 'ਉਨ੍ਹਾਂ ਦੇ {0} ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ ਪਹੁੰਚਣ ਦੀ ਉਮੀਦ ਹੈ।',
  "Your Dealer's Kavach bill was due on {0}.": 'ਤੁਹਾਡੇ Dealer Kavach ਬਿੱਲ ਦੀ ਅੰਤਿਮ ਤਾਰੀਖ਼ {0} ਸੀ।',
  'Tanker number now: {0} (was {1})': 'ਟੈਂਕਰ ਨੰਬਰ ਹੁਣ: {0} (ਪਹਿਲਾਂ {1} ਸੀ)',
  'Tanker number now: {0}': 'ਟੈਂਕਰ ਨੰਬਰ ਹੁਣ: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਟੈਂਕਰ {0} ਦੀ ਐਕਨੌਲੇਜਮੈਂਟ ਦਰਜ ਕਰ ਦਿੱਤੀ ਹੈ। ਗੱਡੀ ਦੀ ਹਾਲਤ {1} ਦਰਜ ਕੀਤੀ ਗਈ ਹੈ; ਅਸੀਂ ਗੱਡੀ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ।',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਟੈਂਕਰ {0} ({1} ਇਨਵੌਇਸ) ਦੀ ਐਕਨੌਲੇਜਮੈਂਟ ਦਰਜ ਕਰ ਦਿੱਤੀ ਹੈ। ਗੱਡੀ ਦੀ ਹਾਲਤ {2} ਦਰਜ ਕੀਤੀ ਗਈ ਹੈ; ਅਸੀਂ ਗੱਡੀ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ।',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਟੈਂਕਰ ਦੀ ਐਕਨੌਲੇਜਮੈਂਟ ਦਰਜ ਕਰ ਦਿੱਤੀ ਹੈ। ਗੱਡੀ ਦੀ ਹਾਲਤ {0} ਦਰਜ ਕੀਤੀ ਗਈ ਹੈ; ਅਸੀਂ ਗੱਡੀ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ।',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ਅਸੀਂ ਤੁਹਾਡੇ ਵੱਲੋਂ ਟੈਂਕਰ ({0} ਇਨਵੌਇਸ) ਦੀ ਐਕਨੌਲੇਜਮੈਂਟ ਦਰਜ ਕਰ ਦਿੱਤੀ ਹੈ। ਗੱਡੀ ਦੀ ਹਾਲਤ {1} ਦਰਜ ਕੀਤੀ ਗਈ ਹੈ; ਅਸੀਂ ਗੱਡੀ ਦਾ ਨਿਰੀਖਣ ਨਹੀਂ ਕੀਤਾ।',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ: ਪੋਰਟਲ ਵਿੱਚ ਘਾਟ ਵਿਖਾਈ ਦੇ ਰਹੀ ਹੈ। ਅਸੀਂ ਕੋਈ ਕਲੇਮ ਦਾਇਰ ਨਹੀਂ ਕੀਤਾ; ਕਿਸੇ ਤਬਦੀਲੀ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ IndianOil ਸੇਲਜ਼ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ।',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil ਦੇ ਪੋਰਟਲ ਵਿੱਚ {0} DU OTP ਐਕਨੌਲੇਜਮੈਂਟਾਂ ਬਾਕੀ ਹਨ:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'ਇੱਕ DU OTP ਐਕਨੌਲੇਜਮੈਂਟ IndianOil ਦੇ ਪੋਰਟਲ ਵਿੱਚ ਬਾਕੀ ਹੈ:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, ਨੋਜ਼ਲ {1} — {2}',
  'Tank {0}': 'ਟੈਂਕ {0}',
  '{0} total ({1} tanks)': 'ਕੁੱਲ {0} ({1} ਟੈਂਕ)',
  'Read at {0}': '{0} ਵਜੇ ਪੜ੍ਹਿਆ ਗਿਆ',
  '{0} of {1} windows recorded': '{1} ਵਿੱਚੋਂ {0} ਵਿੰਡੋ ਦਰਜ ਹੋਈਆਂ',
  '{0} to {1}': '{0} ਤੋਂ {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}ਵਿਕਰੀ ਉੱਤੇ ਵਾਸ਼ਪੀਕਰਨ ਅਤੇ ਸੰਭਾਲ ({1} L)',
  'Stock at 6 AM, {0}': 'ਸਵੇਰੇ 6 ਵਜੇ ਦਾ ਸਟਾਕ, {0}',
  'Tanker {0}': 'ਟੈਂਕਰ {0}',
  'Order on {0}': '{0} ਨੂੰ ਆਰਡਰ',
  'Unload on {0}': '{0} ਨੂੰ ਖਾਲੀ ਕਰਨਾ',
  'Orders for the next {0} days': 'ਅਗਲੇ {0} ਦਿਨਾਂ ਦੇ ਆਰਡਰ',
  'Deposit {0} before ordering': 'ਆਰਡਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ {0} ਜਮ੍ਹਾਂ ਕਰੋ',
  'Credit covers this tanker ({0} available)': 'ਕ੍ਰੈਡਿਟ ਇਸ ਟੈਂਕਰ ਲਈ ਕਾਫ਼ੀ ਹੈ ({0} ਉਪਲਬਧ)',
  '{0} of {1} · full list in the app': '{1} ਵਿੱਚੋਂ {0} · ਪੂਰੀ ਸੂਚੀ ਐਪ ਵਿੱਚ',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਨਵੇਂ {0} ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ — ਹੇਠਾਂ ਦਿੱਤੇ ਕੁੱਲ ਸਾਰੇ {1} ਨੂੰ ਸ਼ਾਮਲ ਕਰਦੇ ਹਨ',
  'Charged, of these {0}': 'ਚਾਰਜ ਕੀਤੇ ਗਏ, ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ {0}',
  'Paid to you, of these {0}': 'ਤੁਹਾਨੂੰ ਦਿੱਤੇ ਗਏ, ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} ਹਾਲਤ ਪੋਰਟਲ ਤੋਂ ਪੜ੍ਹੀ ਨਹੀਂ ਜਾ ਸਕੀ — ਕਿਰਪਾ ਕਰਕੇ ਉਨ੍ਹਾਂ ਦੀ ਸਿੱਧੀ ਜਾਂਚ ਕਰੋ।',
  'Short: {0} L': 'ਘਾਟ: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: ਕੁੱਲ ਘਾਟ {1} L · ਕਲੇਮ ਲਈ ਘਾਟ {2} L',
  'and {0} more — see the app': 'ਅਤੇ {0} ਹੋਰ — ਐਪ ਵਿੱਚ ਵੇਖੋ',
  '{0} items': '{0} ਚੀਜ਼ਾਂ',
  '{0} items pending': '{0} ਚੀਜ਼ਾਂ ਬਾਕੀ ਹਨ',
  '{0} acknowledgements': '{0} ਐਕਨੌਲੇਜਮੈਂਟਾਂ',
  'Order {0} is cancelled on the portal.': 'ਆਰਡਰ {0} ਪੋਰਟਲ ਵਿੱਚ ਰੱਦ ਹੋ ਗਿਆ ਹੈ।',
  'Your order is cancelled on the portal.': 'ਤੁਹਾਡਾ ਆਰਡਰ ਪੋਰਟਲ ਵਿੱਚ ਰੱਦ ਹੋ ਗਿਆ ਹੈ।',
  'The portal did not cancel order {0}.': 'ਪੋਰਟਲ ਨੇ ਆਰਡਰ {0} ਰੱਦ ਨਹੀਂ ਕੀਤਾ।',
  'The portal did not cancel your order.': 'ਪੋਰਟਲ ਨੇ ਤੁਹਾਡਾ ਆਰਡਰ ਰੱਦ ਨਹੀਂ ਕੀਤਾ।',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ਆਰਡਰ {0} ਲਈ ਰੱਦ ਕਰੋ ਦਬਾਇਆ ਗਿਆ ਸੀ, ਪਰ ਪੋਰਟਲ ਦਾ ਜਵਾਬ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਅਸੀਂ ਆਰਡਰ ਦੀ ਸੂਚੀ ਜਾਂਚ ਕੇ ਤੁਹਾਨੂੰ ਦੱਸਾਂਗੇ।',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'ਤੁਹਾਡੇ ਆਰਡਰ ਲਈ ਰੱਦ ਕਰੋ ਦਬਾਇਆ ਗਿਆ ਸੀ, ਪਰ ਪੋਰਟਲ ਦਾ ਜਵਾਬ ਪੜ੍ਹਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ। ਅਸੀਂ ਆਰਡਰ ਦੀ ਸੂਚੀ ਜਾਂਚ ਕੇ ਤੁਹਾਨੂੰ ਦੱਸਾਂਗੇ।',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ਆਰਡਰ {0} ਰੱਦ ਨਹੀਂ ਹੋਇਆ — 30 ਮਿੰਟਾਂ ਦੇ ਅੰਦਰ ਪੋਰਟਲ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ।',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'ਤੁਹਾਡਾ ਆਰਡਰ ਰੱਦ ਨਹੀਂ ਹੋਇਆ — 30 ਮਿੰਟਾਂ ਦੇ ਅੰਦਰ ਪੋਰਟਲ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ।',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ਆਰਡਰ {0} ਹੁਣ IndianOil ਦੀ ਆਰਡਰ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਰੱਦ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਬਚਿਆ। ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ਤੁਹਾਡਾ ਆਰਡਰ ਹੁਣ IndianOil ਦੀ ਆਰਡਰ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਰੱਦ ਕਰਨ ਲਈ ਕੁਝ ਨਹੀਂ ਬਚਿਆ। ਅਸੀਂ ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ਆਰਡਰ {0} ਰੱਦ ਨਹੀਂ ਹੋਇਆ — ਪੋਰਟਲ ਨੇ ਇਸ ਨੂੰ ਰੱਦ ਕਰਨ ਦੀ ਚੋਣ ਨਹੀਂ ਦਿੱਤੀ, ਜਾਂ ਸਾਡੇ ਚੁਣਨ ਲਈ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ। ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ਤੁਹਾਡਾ ਆਰਡਰ ਰੱਦ ਨਹੀਂ ਹੋਇਆ — ਪੋਰਟਲ ਨੇ ਇਸ ਨੂੰ ਰੱਦ ਕਰਨ ਦੀ ਚੋਣ ਨਹੀਂ ਦਿੱਤੀ, ਜਾਂ ਸਾਡੇ ਚੁਣਨ ਲਈ ਕੋਈ ਕਾਰਨ ਨਹੀਂ ਦਿੱਤਾ। ਕੁਝ ਨਹੀਂ ਬਦਲਿਆ।',
  'IndianOil has stopped your supply until it is submitted.':
    'IndianOil ਨੇ ਇਹ ਸਬਮਿਟ ਹੋਣ ਤੱਕ ਤੁਹਾਡੀ ਸਪਲਾਈ ਰੋਕ ਦਿੱਤੀ ਹੈ।',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'ਇਹ ਜਲਦੀ ਜਮ੍ਹਾਂ ਕਰਨਾ ਪਵੇਗਾ, ਨਹੀਂ ਤਾਂ IndianOil ਤੁਹਾਡੀ ਸਪਲਾਈ ਰੋਕ ਸਕਦੀ ਹੈ।',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'ਅਸੀਂ ਇਹ ਤੁਹਾਡੇ ਲਈ ਜਮ੍ਹਾਂ ਕਰ ਦੇਵਾਂਗੇ। ਹੇਠਾਂ “ਮੇਰੇ ਲਈ ਕਰ ਦਿਓ” ਦਬਾਓ ਅਤੇ ਜੋ ਮੰਗਿਆ ਜਾਵੇ ਉਹ ਭੇਜੋ।',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'ਅਸੀਂ DU OTP ਐਕਨੌਲੇਜਮੈਂਟ IndianOil ਨੂੰ ਜਮ੍ਹਾਂ ਕਰਵਾ ਦਿੱਤੀ ਹੈ:',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    "Khata Kavach Pump ਐਪ ਵਿੱਚ ਮਾਲਕ ਨੋਜ਼ਲ ਮੈਨ ਨੂੰ ਨਾਮ ਅਤੇ 6 ਅੰਕਾਂ ਦੇ PIN ਨਾਲ ਜੋੜਦਾ ਹੈ; ਉਹ ਪੰਪ ਦੇ ਫ਼ੋਨ 'ਤੇ ਸਾਈਨ ਇਨ ਕਰਦਾ ਹੈ, ਜਾਂ ਮਾਲਕ ਦੇ WhatsApp 'ਤੇ ਭੇਜੇ ਕੋਡ ਨਾਲ ਉਸ ਦਾ ਆਪਣਾ ਫ਼ੋਨ ਜੁੜਦਾ ਹੈ, ਅਤੇ ਜਦੋਂ ਉਹ ਕੰਮ ਛੱਡਦਾ ਹੈ ਤਾਂ ਉਸ ਨੂੰ ਬੰਦ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।",
  'Add a nozzle man': 'ਨੋਜ਼ਲ ਮੈਨ ਜੋੜੋ',
  'Menu, then Staff': 'ਮੀਨੂ, ਫਿਰ ਸਟਾਫ਼',
  'New person: name and role': 'ਨਵਾਂ ਬੰਦਾ: ਨਾਮ ਅਤੇ ਭੂਮਿਕਾ',
  'A 6-digit PIN, then Save': '6 ਅੰਕਾਂ ਦਾ PIN, ਫਿਰ Save',
  'Signing in on the pump phone': 'ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਫ਼ੋਨ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰਨਾ',
  'His own phone: send him the steps': 'ਉਸ ਦਾ ਆਪਣਾ ਫ਼ੋਨ: ਉਸ ਨੂੰ ਸਟੈੱਪ ਭੇਜੋ',
  'On his phone: add it to the pump': 'ਉਸ ਦੇ ਫ਼ੋਨ ਵਿੱਚ: ਇਸ ਨੂੰ ਪੈਟਰੋਲ ਪੰਪ ਨਾਲ ਜੋੜੋ',
  'The WhatsApp code, then his PIN': 'WhatsApp ਦਾ ਕੋਡ, ਫਿਰ ਉਸ ਦਾ PIN',
  'Switch off one who leaves': 'ਛੱਡ ਕੇ ਜਾਣ ਵਾਲੇ ਨੂੰ ਬੰਦ ਕਰੋ',
  'After switching off': 'ਬੰਦ ਕਰਨ ਤੋਂ ਬਾਅਦ',
  'His name on every fill': 'ਹਰ ਫ਼ਿਲ ਉੱਤੇ ਉਸ ਦਾ ਨਾਮ',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: ਬਿੱਲ ਦਾ ਲੈਟਰਹੈੱਡ, ਅਤੇ ਬਿੱਲ ਕਿੰਨੇ ਵਜੇ ਤੱਕ ਚੱਲਦਾ ਹੈ',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"Pump details" ਵਿੱਚ ਦੋਵੇਂ ਲੋਗੋ, ਨਾਮ ਹੇਠਲੀ ਲਾਈਨ ਅਤੇ ਬਿੱਲਾਂ \'ਤੇ ਛਪਣ ਵਾਲੇ ਨੰਬਰ ਪਾਓ, ਜਾਂ ਛਪੇ ਹੋਏ ਲੈਟਰਹੈੱਡ ਦੀ ਫੋਟੋ ਪਾਓ; "Make a bill" ਵਿੱਚ ਚੁਣੋ ਕਿ ਬਿੱਲ ਕਿੰਨੇ ਵਜੇ ਤੱਕ ਚੱਲੇ।',
  'the bill’s letterhead, and till what time a bill runs':
    'ਬਿੱਲ ਦਾ ਲੈਟਰਹੈੱਡ, ਅਤੇ ਬਿੱਲ ਕਿੰਨੇ ਵਜੇ ਤੱਕ ਚੱਲਦਾ ਹੈ',
  'The two logos': 'ਦੋ ਲੋਗੋ',
  'Name and numbers': 'ਨਾਮ ਅਤੇ ਨੰਬਰ',
  'Or a picture of the letterhead': 'ਜਾਂ ਲੈਟਰਹੈੱਡ ਦੀ ਫੋਟੋ',
  'Till what time': 'ਕਿੰਨੇ ਵਜੇ ਤੱਕ',
  'The letterhead on the bill': "ਬਿੱਲ 'ਤੇ ਲੈਟਰਹੈੱਡ",
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: ਰੋਜ਼ ਦਾ ਕੰਮ (ਫਿਲ, ਲਾਈਟਾਂ, ਬਿੱਲ, ਭੁਗਤਾਨ)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'ਨੋਜ਼ਲ ਮੈਨ ਦਾ ਦਿਨ: ਨਾਮ ਅਤੇ PIN, ਟਰੱਕ ਨੰਬਰ, ਹਰਾ ਕਾਰਡ, ਰੁਪਏ ਲਿਖਣੇ, ਫੋਟੋ ਅਤੇ Done; ਲਾਲ ਅਤੇ ਪੀਲੇ ਕਾਰਡ; "My fills today"; ਫਿਰ ਮਾਲਕ ਦਾ ਦਿਨ: ਕੁੱਲ ਬਕਾਇਆ, ਬਿੱਲ ਅਤੇ ਮਿਲੇ ਭੁਗਤਾਨ।',
  'the daily work (fills, lights, bills, payments)': 'ਰੋਜ਼ ਦਾ ਕੰਮ (ਫਿਲ, ਲਾਈਟਾਂ, ਬਿੱਲ, ਭੁਗਤਾਨ)',
  'At the nozzle': 'ਨੋਜ਼ਲ ਉੱਤੇ',
  'My fills today': 'ਅੱਜ ਦੇ ਮੇਰੇ ਫ਼ਿਲ',
  'The owner’s day': 'ਮਾਲਕ ਦਾ ਦਿਨ',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: ਹਰਾ, ਲਾਲ ਅਤੇ ਪੀਲਾ ਕਾਰਡ, ਅਤੇ ਗ਼ਲਤ ਫ਼ਿਲ ਨੂੰ ਠੀਕ ਕਰਨਾ',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'ਨੋਜ਼ਲ \'ਤੇ: ਹਰੇ ਦਾ ਮਤਲਬ ਹੈ ਫਿਲ ਕਰੋ; ਲਾਲ ਦਾ ਮਤਲਬ ਹੈ ਅੱਜ ਕੋਈ ਬੇਨਤੀ ਨਹੀਂ (ਉਧਾਰ ਨਹੀਂ, ਨਕਦ ਠੀਕ ਹੈ); ਜੇ ਰੁਪਏ ਬਾਕੀ ਬਚੇ ਉਧਾਰ ਤੋਂ ਵੱਧ ਹੋ ਜਾਣ ਤਾਂ ਮੈਨੇਜਰ ਦਾ PIN ਚਾਹੀਦਾ ਹੈ। ਗ਼ਲਤ ਫਿਲ ਨੂੰ ਦੋ ਮਿੰਟ ਦੇ ਅੰਦਰ "Fix" ਨਾਲ ਠੀਕ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
  'the green, red and amber card, and fixing a wrong fill':
    'ਹਰਾ, ਲਾਲ ਅਤੇ ਪੀਲਾ ਕਾਰਡ, ਅਤੇ ਗ਼ਲਤ ਫ਼ਿਲ ਨੂੰ ਠੀਕ ਕਰਨਾ',
  'The green card': 'ਹਰਾ ਕਾਰਡ',
  'The red card': 'ਲਾਲ ਕਾਰਡ',
  'More than the credit left': 'ਬਾਕੀ ਬਚੇ ਉਧਾਰ ਤੋਂ ਵੱਧ',
  'A wrong fill': 'ਗ਼ਲਤ ਫ਼ਿਲ',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    "ਗ਼ਲਤ PIN ਪਾਉਣ 'ਤੇ ਦਿਖਦਾ ਹੈ ਕਿ ਕਿੰਨੀਆਂ ਕੋਸ਼ਿਸ਼ਾਂ ਬਾਕੀ ਹਨ; ਪੰਜ ਗ਼ਲਤ ਕੋਸ਼ਿਸ਼ਾਂ ਨਾਲ ਪੰਦਰਾਂ ਮਿੰਟ ਲਈ ਲੌਕ ਹੋ ਜਾਂਦਾ ਹੈ। ਮਾਲਕ PIN Staff ਤੋਂ ਬਦਲਦਾ ਹੈ, ਤੁਸੀਂ ਆਪਣਾ PIN Menu ਤੋਂ ਬਦਲੋ, ਅਤੇ ਜੇ ਮੁੱਖ ਮਾਲਕ ਲੌਕ ਹੋ ਜਾਵੇ ਤਾਂ MDG ਨੂੰ ਫ਼ੋਨ ਕਰੋ।",
  'a wrong or forgotten PIN (Pump app)': 'ਗ਼ਲਤ ਜਾਂ ਭੁੱਲਿਆ ਹੋਇਆ PIN (Pump ਐਪ)',
  'A wrong PIN': 'ਗ਼ਲਤ PIN',
  'The owner changes the PIN': 'ਮਾਲਕ PIN ਬਦਲਦਾ ਹੈ',
  'Try again': 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  'Changing your own PIN': 'ਆਪਣਾ PIN ਬਦਲਣਾ',
  'The primary owner’s PIN': 'ਮੁੱਖ ਮਾਲਕ ਦਾ PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: ਆਪਣੇ ਫ਼ੋਨ ਨਾਲ ਪੈਟਰੋਲ ਪੰਪ ਨਾਲ ਜੁੜੋ (ਕਿਹੜਾ ਬਟਨ?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ਜੋ ਪੈਟਰੋਲ ਪੰਪ ਪਹਿਲਾਂ ਹੀ Khata Kavach \'ਤੇ ਹੈ, ਉਸ ਨਾਲ ਜੁੜਨ ਲਈ: "Add this phone to a pump" ਦਬਾਓ, ਮੁੱਖ ਮਾਲਕ ਦਾ ਨੰਬਰ ਲਿਖੋ, ਕੋਡ ਉਸ ਦੇ WhatsApp \'ਤੇ ਜਾਂਦਾ ਹੈ, ਫਿਰ ਆਪਣਾ ਨਾਮ ਅਤੇ PIN ਲਿਖੋ। ਅਤੇ ਜੇ ਤੁਸੀਂ ਗ਼ਲਤ ਬਟਨ ਦਬਾ ਦਿੱਤਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਨਾ ਹੈ।',
  'join a pump with your own phone (which button?)':
    'ਆਪਣੇ ਫ਼ੋਨ ਨਾਲ ਪੈਟਰੋਲ ਪੰਪ ਨਾਲ ਜੁੜੋ (ਕਿਹੜਾ ਬਟਨ?)',
  'The right button': 'ਸਹੀ ਬਟਨ',
  'The owner’s number': 'ਮਾਲਕ ਦਾ ਨੰਬਰ',
  'The code': 'ਕੋਡ',
  'Your name, your PIN': 'ਤੁਹਾਡਾ ਨਾਮ, ਤੁਹਾਡਾ PIN',
  'Tapped the wrong button?': 'ਗ਼ਲਤ ਬਟਨ ਦਬਾ ਦਿੱਤਾ?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: ਮਾਲਕ ਬਣਾਓ, ਜਾਂ ਮੈਨੇਜਰ ਬਣ ਜਾਓ',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    "Khata Kavach Pump ਐਪ ਵਿੱਚ ਇੱਕ ਮਾਲਕ ਕਿਸੇ ਨੂੰ ਵੀ ਮਾਲਕ ਬਣਾ ਸਕਦਾ ਹੈ, ਜਾਂ ਕਿਸੇ ਮਾਲਕ ਨੂੰ ਮੈਨੇਜਰ ਬਣਾ ਸਕਦਾ ਹੈ। ਮੁੱਖ ਮਾਲਕ (ਜਿਸ ਨੇ ਪੈਟਰੋਲ ਪੰਪ ਸ਼ੁਰੂ ਕੀਤਾ) ਪਹਿਲਾਂ ਇਹ ਭੂਮਿਕਾ ਦੂਜੇ ਮਾਲਕ ਦੇ WhatsApp 'ਤੇ ਕੋਡ ਭੇਜ ਕੇ ਸੌਂਪਦਾ ਹੈ, ਫਿਰ ਪਿੱਛੇ ਹਟ ਸਕਦਾ ਹੈ। ਮੈਨੇਜਰ ਅਤੇ ਨੋਜ਼ਲ ਮੈਨ ਇਹ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
  'Make an owner, or step down': 'ਮਾਲਕ ਬਣਾਓ, ਜਾਂ ਮੈਨੇਜਰ ਬਣ ਜਾਓ',
  'Menu, Staff, and Owner as the role': 'ਮੀਨੂ, ਸਟਾਫ਼, ਅਤੇ ਭੂਮਿਕਾ ਵਜੋਂ ਮਾਲਕ',
  'The app explains first, then Yes': 'ਐਪ ਪਹਿਲਾਂ ਸਮਝਾਉਂਦੀ ਹੈ, ਫਿਰ ਹਾਂ',
  'Make another owner a manager': 'ਕਿਸੇ ਹੋਰ ਮਾਲਕ ਨੂੰ ਮੈਨੇਜਰ ਬਣਾਓ',
  'After he becomes a manager': 'ਉਸ ਦੇ ਮੈਨੇਜਰ ਬਣਨ ਤੋਂ ਬਾਅਦ',
  'The primary owner hands over first': 'ਪਹਿਲਾਂ ਮੁੱਖ ਮਾਲਕ ਕੰਮ ਸੌਂਪਦਾ ਹੈ',
  'Make another owner the primary': 'ਕਿਸੇ ਹੋਰ ਮਾਲਕ ਨੂੰ ਮੁੱਖ ਮਾਲਕ ਬਣਾਓ',
  'Your PIN, then their mobile': 'ਤੁਹਾਡਾ PIN, ਫਿਰ ਉਨ੍ਹਾਂ ਦਾ ਮੋਬਾਈਲ',
  'The code from their WhatsApp': 'ਉਨ੍ਹਾਂ ਦੇ WhatsApp ਤੋਂ ਆਇਆ ਕੋਡ',
  'Now your own name, then Manager': 'ਹੁਣ ਆਪਣਾ ਨਾਮ, ਫਿਰ ਮੈਨੇਜਰ',
  'Step down to manager yourself': 'ਆਪ ਮੈਨੇਜਰ ਬਣ ਜਾਓ',
  'Only an owner decides': 'ਸਿਰਫ਼ ਮਾਲਕ ਫ਼ੈਸਲਾ ਕਰਦਾ ਹੈ',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: ਨਵੇਂ ਬੰਦੇ ਨੂੰ ਫ਼ੋਨ ਦਿਓ (ਮਾਲਕ ਲਈ)',
  'give a new person a phone (for the owner)': 'ਨਵੇਂ ਬੰਦੇ ਨੂੰ ਫ਼ੋਨ ਦਿਓ (ਮਾਲਕ ਲਈ)',
  'The Phones page': 'ਫ਼ੋਨ ਵਾਲਾ ਪੰਨਾ',
  'Confirm your number first': 'ਪਹਿਲਾਂ ਆਪਣਾ ਨੰਬਰ ਪੱਕਾ ਕਰੋ',
  'Send it to the new person': 'ਨਵੇਂ ਬੰਦੇ ਨੂੰ ਭੇਜੋ',
  'Who gets the code': 'ਕੋਡ ਕਿਸ ਨੂੰ ਮਿਲਦਾ ਹੈ',
  'His first PIN': 'ਉਸ ਦਾ ਪਹਿਲਾ PIN',
  'Switch a phone off': 'ਫ਼ੋਨ ਬੰਦ ਕਰੋ',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ, ਉਸ ਨੂੰ ਮੰਗਣਾ, ਬਿੱਲ ਬਣਾਉਣਾ, ਭੁਗਤਾਨ ਦਰਜ ਕਰਨਾ',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"Total owed" ਤੋਂ ਅੱਜ ਦਾ ਉਧਾਰ ਅਤੇ ਮਹੀਨਾ ਵੇਖੋ; ਟਰਾਂਸਪੋਰਟਰ ਦੇ ਪੇਜ ਤੋਂ WhatsApp \'ਤੇ ਮੰਗੋ; "Make bill" ਨਾਲ ਨੰਬਰ ਵਾਲਾ ਬਿੱਲ ਬਣਾਓ ਅਤੇ ਭੇਜੋ; "Money received" ਨਾਲ ਮਿਲੀ ਰਕਮ ਦਰਜ ਕਰੋ।',
  'what is owed, asking for it, making a bill, recording a payment':
    'ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ, ਉਸ ਨੂੰ ਮੰਗਣਾ, ਬਿੱਲ ਬਣਾਉਣਾ, ਭੁਗਤਾਨ ਦਰਜ ਕਰਨਾ',
  'How much is owed': 'ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ',
  'Ask for the money': 'ਪੈਸੇ ਮੰਗੋ',
  'Make the bill': 'ਬਿੱਲ ਬਣਾਓ',
  'Money received': 'ਮਿਲੀ ਰਕਮ',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਬੈਂਕ ਖਾਤਾ (ਬੈਂਕ ਅਤੇ ਆਖ਼ਰੀ ਚਾਰ ਅੰਕ)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'ਸੂਚਨਾ ਦੱਸਦੀ ਹੈ ਕਿ ਭੁਗਤਾਨ ਕੀਤਾ ਗਿਆ ਹੈ; ਬੈਂਕ ਪੱਕਾ ਕਰਦਾ ਹੈ ਕਿ ਪੈਸੇ ਖਾਤੇ ਵਿੱਚ ਪਹੁੰਚ ਗਏ ਹਨ। ਉਸ ਖਾਤੇ ਦਾ ਬੈਂਕ ਚੁਣੋ ਜਿਸ ਵਿੱਚ ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਆਨਲਾਈਨ ਪੈਸੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਸਿਰਫ਼ ਉਸ ਦੇ ਆਖ਼ਰੀ ਚਾਰ ਅੰਕ ਲਿਖੋ। ਪੂਰਾ ਖਾਤਾ ਨੰਬਰ, ਪਾਸਵਰਡ, PIN ਜਾਂ OTP ਕਦੇ ਨਾ ਲਿਖੋ।',
  'the pump’s bank account (the bank and last four digits)':
    'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਬੈਂਕ ਖਾਤਾ (ਬੈਂਕ ਅਤੇ ਆਖ਼ਰੀ ਚਾਰ ਅੰਕ)',
  Why: 'ਕਿਉਂ',
  'Pick the bank': 'ਬੈਂਕ ਚੁਣੋ',
  'The last four digits': 'ਆਖ਼ਰੀ ਚਾਰ ਅੰਕ',
  Done: 'ਹੋ ਗਿਆ',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: ਕਾਰਡ ਮਸ਼ੀਨ, ਤਾਂ ਜੋ ਕਾਰਡ ਦੇ ਪੈਸੇ ਸਹੀ ਦਿਨ ਗਿਣੇ ਜਾਣ',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'ਕਾਰਡ ਦੇ ਪੈਸੇ ਅਗਲੇ ਦਿਨ ਇੱਕੋ ਰਕਮ ਵਜੋਂ ਬੈਂਕ ਵਿੱਚ ਪਹੁੰਚਦੇ ਹਨ; ਮਸ਼ੀਨ ਜੋੜਨ ਨਾਲ ਉਹ ਸਹੀ ਦਿਨ ਗਿਣੇ ਜਾਂਦੇ ਹਨ। ਮਸ਼ੀਨ ਦਾ ਨਾਮ, ਮਸ਼ੀਨ ਕਿਸ ਦੀ ਹੈ, ਕਿਹੜਾ ਖਾਤਾ। Paytm ਜਾਂ PhonePe ਦੀ ਮਸ਼ੀਨ, ਜਿਸ ਦੀ key ਜੋੜੀ ਹੋਵੇ, ਨੂੰ ਹੋਰ ਕੁਝ ਨਹੀਂ ਚਾਹੀਦਾ; ਬਾਕੀਆਂ ਲਈ ਰਾਤ ਦੀ ਸਲਿੱਪ ਦੀ ਫੋਟੋ ਚਾਹੀਦੀ ਹੈ।',
  'the card machine, so card money counts on the right day':
    'ਕਾਰਡ ਮਸ਼ੀਨ, ਤਾਂ ਜੋ ਕਾਰਡ ਦੇ ਪੈਸੇ ਸਹੀ ਦਿਨ ਗਿਣੇ ਜਾਣ',
  'Three things': 'ਤਿੰਨ ਚੀਜ਼ਾਂ',
  'The night slip': 'ਰਾਤ ਦੀ ਪਰਚੀ',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: ਸਵੇਰ ਦਾ ਹਿਸਾਬ (ਆਨਲਾਈਨ ਪੈਸੇ ਅਤੇ ਗੱਲੇ ਦਾ ਨਕਦ)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'ਸੈੱਟਅੱਪ ਤੋਂ ਬਾਅਦ, ਹਰ ਸਵੇਰ: ਬੀਤੇ ਕੱਲ੍ਹ ਦੇ ਕੁੱਲ ਆਨਲਾਈਨ ਪੈਸੇ ਅਤੇ ਗੱਲੇ ਵਿੱਚ ਹੋਣ ਵਾਲਾ ਨਕਦ (ਬਾਲਣ ਦੀ ਵਿਕਰੀ ਵਿੱਚੋਂ ਉਧਾਰ, ਫਲੀਟ ਕਾਰਡ ਅਤੇ ਆਨਲਾਈਨ ਘਟਾ ਕੇ)। ਪੈਸੇ ਆਉਣ ਦਾ ਹਰ ਤਰੀਕਾ ਵੱਖਰਾ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ; ਜਿਸ ਬੈਂਕ ਦਾ ਰੋਜ਼ ਦਾ ਲਿੰਕ ਨਹੀਂ ਹੈ, ਉਹ ਪਿਛਲੇ ਮਹੀਨੇ ਦਾ ਸਟੇਟਮੈਂਟ 7 ਤਾਰੀਖ਼ ਤੱਕ ਭੇਜਦਾ ਹੈ।',
  'the morning account (online money and drawer cash)':
    'ਸਵੇਰ ਦਾ ਹਿਸਾਬ (ਆਨਲਾਈਨ ਪੈਸੇ ਅਤੇ ਗੱਲੇ ਦਾ ਨਕਦ)',
  'Setup finished': 'ਸੈੱਟਅੱਪ ਪੂਰਾ ਹੋ ਗਿਆ',
  'Yesterday’s online money': 'ਬੀਤੇ ਕੱਲ੍ਹ ਦੇ ਆਨਲਾਈਨ ਪੈਸੇ',
  'Cash in the drawer': 'ਦਰਾਜ਼ ਵਿੱਚ ਨਕਦ',
  'Where it came from': 'ਇਹ ਕਿੱਥੋਂ ਆਇਆ',
  'Once a month': 'ਮਹੀਨੇ ਵਿੱਚ ਇੱਕ ਵਾਰ',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'Menu ਵਿੱਚ Online payments: ਹਰ ਸਵੇਰ, ਬੀਤੇ ਕੱਲ੍ਹ ਦੇ ਆਨਲਾਈਨ ਪੈਸੇ ਅਤੇ ਗੱਲੇ ਵਿੱਚ ਹੋਣ ਵਾਲਾ ਨਕਦ। ਐਪ ਸਿਰਫ਼ ਵੇਖਦੀ ਹੈ: ਕੋਈ ਬਟਨ ਪੈਸੇ ਨਹੀਂ ਭੇਜਦਾ, ਅਤੇ ਅਸੀਂ ਬੈਂਕ ਦਾ ਪਾਸਵਰਡ, PIN ਜਾਂ OTP ਕਦੇ ਨਹੀਂ ਮੰਗਦੇ। ਇੱਕ ਵਾਰ ਦਾ ਸੈੱਟਅੱਪ; ਸਿਰਫ਼ ਪਹਿਲਾ ਕਦਮ ਚਾਹੀਦਾ ਹੈ।',
  'Where to find it': 'ਇਹ ਕਿੱਥੇ ਮਿਲੇਗਾ',
  'Is it safe?': 'ਕੀ ਇਹ ਸੁਰੱਖਿਅਤ ਹੈ?',
  'What there is to do': 'ਕੀ ਕਰਨਾ ਹੈ',
  Start: 'ਸ਼ੁਰੂ ਕਰੋ',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ਹਰ ਸਵੇਰ ਬੈਂਕ ਸਟੇਟਮੈਂਟ, ਆਪਣੇ ਆਪ',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'ਉਦੋਂ ਦਿਖਦਾ ਹੈ ਜਦੋਂ ਤੁਹਾਡਾ ਬੈਂਕ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੋਵੇ: ਇੱਕ ਵਾਰ ਮਨਜ਼ੂਰੀ ਦਿਓ ਅਤੇ ਸਟੇਟਮੈਂਟ ਹਰ ਸਵੇਰ ਆਪਣੇ-ਆਪ ਆ ਜਾਂਦੀ ਹੈ। "Link bank", ਤੁਹਾਡਾ PIN, ਫਿਰ ਤੁਸੀਂ ਬੈਂਕ ਦੇ ਆਪਣੇ ਪੇਜ \'ਤੇ ਲੌਗਇਨ ਅਤੇ OTP ਲਿਖੋ। ਕੁਝ ਬੈਂਕ ਦੋ ਜਾਂ ਤਿੰਨ ਦਿਨ ਲੈਂਦੇ ਹਨ; ਅਸੀਂ ਸਿਰਫ਼ ਪੜ੍ਹ ਸਕਦੇ ਹਾਂ।',
  'the bank statement every morning, by itself': 'ਬੈਂਕ ਸਟੇਟਮੈਂਟ ਹਰ ਸਵੇਰ, ਆਪਣੇ-ਆਪ',
  'What it does': 'ਇਹ ਕੀ ਕਰਦਾ ਹੈ',
  'Your bank’s way': 'ਤੁਹਾਡੇ ਬੈਂਕ ਦਾ ਤਰੀਕਾ',
  'The bank’s own page': 'ਬੈਂਕ ਦਾ ਆਪਣਾ ਪੇਜ',
  Approval: 'ਮਨਜ਼ੂਰੀ',
  'Who it is for': 'ਇਹ ਕਿਨ੍ਹਾਂ ਲੋਕਾਂ ਲਈ ਹੈ',
  'Where the key is': 'Key ਕਿੱਥੇ ਹੈ',
  'Enter it here': 'ਇਸ ਨੂੰ ਇੱਥੇ ਭਰੋ',
  'The key is safe': 'Key ਸੁਰੱਖਿਅਤ ਹੈ',
  'The check': 'ਜਾਂਚ',
  'Khata Kavach Pump: payment alerts on the counter phone':
    "Khata Kavach Pump: ਕਾਊਂਟਰ ਵਾਲੇ ਫ਼ੋਨ 'ਤੇ ਭੁਗਤਾਨ ਦੀਆਂ ਸੂਚਨਾਵਾਂ",
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'ਉਸ Android ਫ਼ੋਨ \'ਤੇ ਜਿੱਥੇ PhonePe, Paytm ਜਾਂ ਬੈਂਕ ਦੀ ਐਪ ਦੀਆਂ ਪੈਸੇ ਮਿਲਣ ਦੀਆਂ ਸੂਚਨਾਵਾਂ ਆਉਂਦੀਆਂ ਹਨ: "Switch on", ਤੁਹਾਡਾ PIN, ਫ਼ੋਨ ਦੀਆਂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ Khata Kavach Pump ਚਾਲੂ ਕਰੋ, ਬੈਟਰੀ ਦੀ ਕੋਈ ਪਾਬੰਦੀ ਨਹੀਂ, ਅਤੇ ਇੱਕ ਰੁਪਏ ਦੀ ਜਾਂਚ। ਸਿਰਫ਼ ਪੈਸੇ ਮਿਲਣ ਦੀਆਂ ਸੂਚਨਾਵਾਂ ਪੜ੍ਹੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।',
  'payment alerts on the counter phone': "ਕਾਊਂਟਰ ਵਾਲੇ ਫ਼ੋਨ 'ਤੇ ਭੁਗਤਾਨ ਦੀਆਂ ਸੂਚਨਾਵਾਂ",
  'Which phone': 'ਕਿਹੜਾ ਫ਼ੋਨ',
  'Know this first': 'ਪਹਿਲਾਂ ਇਹ ਜਾਣ ਲਓ',
  'What we read': 'ਅਸੀਂ ਕੀ ਪੜ੍ਹਦੇ ਹਾਂ',
  'Your PIN': 'ਤੁਹਾਡਾ PIN',
  'The phone’s settings': 'ਫ਼ੋਨ ਦੀਆਂ ਸੈਟਿੰਗਾਂ',
  Battery: 'ਬੈਟਰੀ',
  'The one-rupee check': 'ਇੱਕ ਰੁਪਏ ਦੀ ਜਾਂਚ',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: ਮੁੱਖ ਮਾਲਕ ਕੌਣ ਹੈ, ਅਤੇ ਇਹ ਅੱਗੇ ਕਿਸੇ ਹੋਰ ਨੂੰ ਕਿਵੇਂ ਦੇਣਾ ਹੈ',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    "ਜਿਸ ਨੇ ਪੈਟਰੋਲ ਪੰਪ ਸ਼ੁਰੂ ਕੀਤਾ ਉਹ ਮੁੱਖ ਮਾਲਕ ਹੈ; ਹਰ ਨਵੇਂ ਫ਼ੋਨ ਦਾ ਕੋਡ ਉਸ ਦੇ WhatsApp 'ਤੇ ਜਾਂਦਾ ਹੈ। ਬਾਕੀ ਮਾਲਕ ਉਸ ਨੂੰ ਬਦਲ ਜਾਂ ਬੰਦ ਨਹੀਂ ਕਰ ਸਕਦੇ। ਕਿਸੇ ਹੋਰ ਮਾਲਕ ਨੂੰ ਸੌਂਪਣ ਲਈ: ਤੁਹਾਡਾ PIN, ਉਸ ਦਾ ਨੰਬਰ ਅਤੇ ਉਸ ਦੇ WhatsApp 'ਤੇ ਆਇਆ ਕੋਡ।",
  'who the primary owner is, and handing it on':
    'ਮੁੱਖ ਮਾਲਕ ਕੌਣ ਹੈ, ਅਤੇ ਇਹ ਅੱਗੇ ਕਿਸੇ ਹੋਰ ਨੂੰ ਕਿਵੇਂ ਦੇਣਾ ਹੈ',
  'Who the primary owner is': 'ਮੁੱਖ ਮਾਲਕ ਕੌਣ ਹੈ',
  'What does not change': 'ਜੋ ਨਹੀਂ ਬਦਲਦਾ',
  'Hand it to another owner': 'ਕਿਸੇ ਹੋਰ ਮਾਲਕ ਨੂੰ ਦਿਓ',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: ਸਵੇਰ ਦਾ ਰੇਟ, ਅਤੇ ਜਦੋਂ ਸਿਗਨਲ ਨਾ ਹੋਵੇ',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'ਹਰ ਸਵੇਰ ਅੱਜ ਦੇ ਰੇਟ ਲਿਖੋ (ਜਾਂ "same as yesterday"); ਫਿਲ ਵਿੱਚ ਰੁਪਏ ਲਿਖੋ ਅਤੇ ਐਪ ਲੀਟਰ ਆਪ ਕੱਢ ਲੈਂਦੀ ਹੈ। ਅਜੀਬ ਰੇਟ ਬਾਰੇ ਪੁੱਛਿਆ ਜਾਂਦਾ ਹੈ। ਸਿਗਨਲ ਨਾ ਹੋਵੇ ਤਾਂ ਫਿਲ ਫ਼ੋਨ \'ਤੇ ਹੀ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਸਿਗਨਲ ਵਾਪਸ ਆਉਣ \'ਤੇ ਚਲਾ ਜਾਂਦਾ ਹੈ।',
  'the morning rate, and when there is no signal': 'ਸਵੇਰ ਦਾ ਰੇਟ, ਅਤੇ ਜਦੋਂ ਸਿਗਨਲ ਨਾ ਹੋਵੇ',
  'The morning rate': 'ਸਵੇਰ ਦਾ ਰੇਟ',
  'Why the rate': 'ਰੇਟ ਕਿਉਂ',
  'No signal': 'ਸਿਗਨਲ ਨਹੀਂ',
  'Signal is back': 'ਸਿਗਨਲ ਵਾਪਸ ਆ ਗਿਆ',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: ਆਪਣਾ ਪੈਟਰੋਲ ਪੰਪ ਸ਼ੁਰੂ ਕਰੋ (ਪਹਿਲਾ ਦਿਨ)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'ਪੈਟਰੋਲ ਪੰਪ ਮਾਲਕ ਦਾ ਪਹਿਲਾ ਦਿਨ: ਐਪ ਵਿੱਚ ਆਪਣਾ ਪੈਟਰੋਲ ਪੰਪ ਸ਼ੁਰੂ ਕਰੋ, WhatsApp ਕੋਡ ਨਾਲ ਆਪਣਾ ਨੰਬਰ ਪੱਕਾ ਕਰੋ, ਬਾਲਣ ਚੁਣੋ, ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਜਾਣਕਾਰੀ, ਪਹਿਲਾ ਟਰਾਂਸਪੋਰਟਰ, ਇੱਕ ਨੋਜ਼ਲ ਵਾਲਾ ਅਤੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਫ਼ੋਨ ਭਰੋ।',
  'start your pump (the first day)': 'ਆਪਣਾ ਪੈਟਰੋਲ ਪੰਪ ਸ਼ੁਰੂ ਕਰੋ (ਪਹਿਲਾ ਦਿਨ)',
  'The first transporter': 'ਪਹਿਲਾ ਟਰਾਂਸਪੋਰਟਰ',
  'A nozzle man and phones': 'ਇੱਕ ਨੋਜ਼ਲ ਵਾਲਾ ਅਤੇ ਫ਼ੋਨ',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: ਨਵਾਂ ਫ਼ੋਨ, ਭੁੱਲਿਆ ਹੋਇਆ PIN, ਜਾਂ ਦੂਜੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਲਿੰਕ',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'ਉਸ ਵਿਅਕਤੀ ਲਈ ਜਿਸ ਦਾ ਨੰਬਰ ਪਹਿਲਾਂ ਹੀ Khata Kavach \'ਤੇ ਹੈ: "Sign in to your account", ਤੁਹਾਡਾ ਨੰਬਰ ਅਤੇ WhatsApp ਦਾ ਕੋਡ, ਫਿਰ ਤੁਹਾਡਾ PIN। ਜੇ ਤੁਸੀਂ ਉਸ ਨੂੰ ਭੁੱਲ ਗਏ ਹੋ ਤਾਂ "Forgot your PIN?" ਉਸੇ ਕੋਡ ਨਾਲ ਨਵਾਂ PIN ਬਣਾ ਦਿੰਦਾ ਹੈ; ਤੁਹਾਡੇ ਬਾਕੀ ਫ਼ੋਨ ਸਾਈਨ ਆਊਟ ਹੋ ਜਾਂਦੇ ਹਨ।',
  'new phone, forgotten PIN, or a second pump’s link':
    'ਨਵਾਂ ਫ਼ੋਨ, ਭੁੱਲਿਆ ਹੋਇਆ PIN, ਜਾਂ ਦੂਜੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਲਿੰਕ',
  'A second pump’s link': 'ਦੂਜੇ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਲਿੰਕ',
  'Mobile and code': 'ਮੋਬਾਈਲ ਅਤੇ ਕੋਡ',
  'You are in': 'ਤੁਸੀਂ ਅੰਦਰ ਆ ਗਏ ਹੋ',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    "ਪੈਟਰੋਲ ਪੰਪ ਨੇ WhatsApp 'ਤੇ ਇੱਕ ਲਿੰਕ ਭੇਜਿਆ: ਉਸ ਨੂੰ ਖੋਲ੍ਹੋ, ਆਪਣਾ ਨਾਮ ਲਿਖੋ, ਆਪਣੇ WhatsApp 'ਤੇ ਆਏ ਕੋਡ ਨਾਲ ਆਪਣਾ ਮੋਬਾਈਲ ਪੱਕਾ ਕਰੋ (ਨੰਬਰ ਪੈਟਰੋਲ ਪੰਪ ਨੇ ਲਿਖਿਆ ਸੀ, ਤੁਸੀਂ ਨਹੀਂ), ਆਪਣਾ PIN ਬਣਾਓ, ਅਤੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀਆਂ ਸ਼ਰਤਾਂ 'ਤੇ \"I agree\" ਦਬਾਓ।",
  'the pump’s link, the first time': 'ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਲਿੰਕ, ਪਹਿਲੀ ਵਾਰ',
  'Open the link': 'ਲਿੰਕ ਖੋਲ੍ਹੋ',
  'Confirm your mobile': 'ਆਪਣਾ ਮੋਬਾਈਲ ਪੱਕਾ ਕਰੋ',
  'The pump’s terms': 'ਪੈਟਰੋਲ ਪੰਪ ਦੀਆਂ ਸ਼ਰਤਾਂ',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'ਹੋਮ ਵਿੱਚ ਬਾਕੀ ਕ੍ਰੈਡਿਟ ਅਤੇ ਬਕਾਇਆ ਦਿਖਦਾ ਹੈ; "Bills" ਵਿੱਚ ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਬਿੱਲ ਅਤੇ UPI ਨਾਲ ਭੁਗਤਾਨ ਦਾ ਬਟਨ ਹੈ; "See account" ਵਿੱਚ ਹਰ ਵਾਰ ਦੀ ਫਿਲਿੰਗ ਦੀ ਸੂਚੀ ਹੈ, ਅਤੇ ਹਰ ਲਾਈਨ ਵਿੱਚ ਬਾਲਣ, ਲੀਟਰ, ਰੇਟ, ਸਮਾਂ ਅਤੇ ਫਿਲਿੰਗ ਕਰਨ ਵਾਲੇ ਦਾ ਨਾਮ ਦਿਖਦਾ ਹੈ।',
  'read your account, the bill and every fill': 'ਆਪਣਾ ਖਾਤਾ, ਬਿੱਲ ਅਤੇ ਹਰ ਫਿਲਿੰਗ ਪੜ੍ਹੋ',
  Home: 'ਹੋਮ',
  'The bill': 'ਬਿੱਲ',
  'The account': 'ਖਾਤਾ',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ਟਰਾਂਸਪੋਰਟਰ ਦਾ ਪਹਿਲਾਂ ਤੋਂ ਬਕਾਇਆ ਭਰੋ',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ਟ੍ਰਾਂਸਪੋਰਟਰ ਨੂੰ ਜੋੜਦੇ ਸਮੇਂ "Does he owe from before?" ਦਾ ਜਵਾਬ ਹਾਂ ਵਿੱਚ ਦਿਓ ਅਤੇ ਕਾਗਜ਼ ਵਾਲੀ ਕਿਤਾਬ ਵਿੱਚੋਂ ਬਕਾਇਆ ਲਿਖੋ; ਪਹਿਲਾਂ ਜੋੜੇ ਗਏ ਟ੍ਰਾਂਸਪੋਰਟਰ ਲਈ ਉਸ ਦਾ ਪੰਨਾ → More → Add the old balance; ਟ੍ਰਾਂਸਪੋਰਟਰ ਸ਼ਰਤਾਂ ਮੰਨਣ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਰਕਮ ਵੇਖ ਲੈਂਦਾ ਹੈ।',
  'enter what a transporter already owes from before': 'ਟਰਾਂਸਪੋਰਟਰ ਦਾ ਪਹਿਲਾਂ ਤੋਂ ਬਕਾਇਆ ਭਰੋ',
  'A new transporter': 'ਨਵਾਂ ਟਰਾਂਸਪੋਰਟਰ',
  'Credit from before': 'ਪਹਿਲਾਂ ਦਾ ਕ੍ਰੈਡਿਟ',
  Added: 'ਜੋੜ ਦਿੱਤਾ ਗਿਆ',
  'A transporter added earlier': 'ਪਹਿਲਾਂ ਜੋੜਿਆ ਹੋਇਆ ਟਰਾਂਸਪੋਰਟਰ',
  'On the transporter’s phone': 'ਟਰਾਂਸਪੋਰਟਰ ਦੇ ਫ਼ੋਨ ਉੱਤੇ',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ਟ੍ਰਾਂਸਪੋਰਟਰ ਦਾ ਮਾਲਕ Settings ਵਿੱਚ People ਖੋਲ੍ਹਦਾ ਹੈ, ਮੈਨੇਜਰ ਜੋੜਦਾ ਹੈ ਅਤੇ WhatsApp ਉੱਤੇ ਲਿੰਕ ਭੇਜਦਾ ਹੈ (ਉਹ ਆਪਣਾ PIN ਆਪ ਬਣਾਉਂਦਾ ਹੈ), ਕਿਸੇ ਨੂੰ ਬੰਦ ਕਰਦਾ ਹੈ, ਅਤੇ Trucks ਵਿੱਚ ਇੱਕੋ ਵਾਰ ਕਈ ਟਰੱਕ ਨੰਬਰ ਪੇਸਟ ਕਰਦਾ ਹੈ।',
  'add a manager and trucks': 'ਮੈਨੇਜਰ ਅਤੇ ਟਰੱਕ ਜੋੜੋ',
  People: 'ਲੋਕ',
  'Name and role': 'ਨਾਮ ਅਤੇ ਭੂਮਿਕਾ',
  'Send the link': 'ਲਿੰਕ ਭੇਜੋ',
  'Switching someone off': 'ਕਿਸੇ ਨੂੰ ਬੰਦ ਕਰਨਾ',
  Trucks: 'ਟਰੱਕ',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: ਆਪਣੇ-ਆਪ ਸਾਈਨ ਅੱਪ ਕਰੋ, ਪੈਟਰੋਲ ਪੰਪ ਤੁਹਾਨੂੰ ਬਾਅਦ ਵਿੱਚ ਜੋੜਦਾ ਹੈ',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'ਆਪਣੇ ਮੋਬਾਈਲ ਨਾਲ ਆਪ ਸਾਈਨ ਅੱਪ ਕਰੋ: ਆਪਣਾ ਨੰਬਰ, ਆਪਣੇ WhatsApp ਉੱਤੇ ਆਇਆ ਕੋਡ, ਆਪਣਾ ਨਾਮ ਅਤੇ PIN। ਜਦੋਂ ਕੋਈ ਪੈਟਰੋਲ ਪੰਪ ਤੁਹਾਡਾ ਨੰਬਰ ਜੋੜਦਾ ਹੈ ਤਾਂ ਐਪ ਵਿੱਚ ਉਸ ਦਾ ਨਾਮ ਦਿਖਦਾ ਹੈ: ਸ਼ਰਤਾਂ ਪੜ੍ਹੋ ਅਤੇ "I agree" ਦਬਾਓ।',
  'sign yourself up, a pump adds you later':
    'ਆਪਣੇ-ਆਪ ਸਾਈਨ ਅੱਪ ਕਰੋ, ਪੈਟਰੋਲ ਪੰਪ ਤੁਹਾਨੂੰ ਬਾਅਦ ਵਿੱਚ ਜੋੜਦਾ ਹੈ',
  'Your mobile': 'ਤੁਹਾਡਾ ਮੋਬਾਈਲ',
  'Name and PIN': 'ਨਾਮ ਅਤੇ PIN',
  'Waiting for a pump': 'ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਉਡੀਕ',
  'A pump adds you': 'ਪੈਟਰੋਲ ਪੰਪ ਤੁਹਾਨੂੰ ਜੋੜਦਾ ਹੈ',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ਟ੍ਰਾਂਸਪੋਰਟਰ ਲਈ: ਪੈਟਰੋਲ ਪੰਪ ਦੇ ਲਿੰਕ ਤੋਂ ਪਹਿਲੀ ਵਾਰ ਅੰਦਰ ਆਉਣਾ, ਹਰ ਸਵੇਰ ਬੇਨਤੀਆਂ ਭੇਜਣਾ, "reached the pump" ਅਤੇ "filled", ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਬਿੱਲ ਅਤੇ ਖਾਤਾ, ਅਤੇ ਟਰੱਕ ਜੋੜਨਾ।',
  'a tour of the app': 'ਐਪ ਦੀ ਸੈਰ',
  'The first time': 'ਪਹਿਲੀ ਵਾਰ',
  'The daily work': 'ਰੋਜ਼ ਦਾ ਕੰਮ',
  'Bills and the account': 'ਬਿੱਲ ਅਤੇ ਖਾਤਾ',
  'Paying your bill: the autopay approval': 'ਆਪਣੇ ਬਿੱਲ ਦਾ ਭੁਗਤਾਨ: Autopay ਦੀ ਮਨਜ਼ੂਰੀ',
  'What the bill is for, and the link': 'ਬਿੱਲ ਕਿਸ ਲਈ ਹੈ, ਅਤੇ ਲਿੰਕ',
  'Open the link, approve once': 'ਲਿੰਕ ਖੋਲ੍ਹੋ, ਇੱਕ ਵਾਰ ਮਨਜ਼ੂਰੀ ਦਿਓ',
  'The first month, then every month': 'ਪਹਿਲਾ ਮਹੀਨਾ, ਫਿਰ ਹਰ ਮਹੀਨਾ',
  'The receipt and GST invoice in the app': 'ਰਸੀਦ ਅਤੇ GST ਇਨਵੌਇਸ ਐਪ ਵਿੱਚ',
  'Stop autopay any time': 'Autopay ਕਦੇ ਵੀ ਬੰਦ ਕਰੋ',
  'No autopay: a one-time link': 'Autopay ਨਹੀਂ: ਇੱਕ ਵਾਰ ਦਾ ਲਿੰਕ',
  'Any question, ask in the chat': 'ਕੋਈ ਵੀ ਸਵਾਲ ਹੋਵੇ, ਚੈਟ ਵਿੱਚ ਪੁੱਛੋ',
  'Settings → Payments & receipts (owner only)': 'Settings → ਭੁਗਤਾਨ ਅਤੇ ਰਸੀਦਾਂ (ਸਿਰਫ਼ ਮਾਲਕ ਲਈ)',
  'A zero is a reading': 'ਜ਼ੀਰੋ ਵੀ ਇੱਕ ਰੀਡਿੰਗ ਹੈ',
  'One dead tank gauge can wreck a whole month': 'ਇੱਕ ਖ਼ਰਾਬ ਟੈਂਕ ਗੇਜ ਪੂਰੇ ਮਹੀਨੇ ਨੂੰ ਵਿਗਾੜ ਸਕਦਾ ਹੈ',
  'The nozzle sells': 'ਨੋਜ਼ਲ ਵਿਕਰੀ ਕਰਦੀ ਹੈ',
  'sold from a tank that reported empty': 'ਉਸ ਟੈਂਕ ਤੋਂ ਵਿਕਰੀ ਹੋਈ ਜਿਸ ਨੇ ਖ਼ਾਲੀ ਦੱਸਿਆ ਸੀ',
  'False "extra stock" alerts': 'ਝੂਠੇ "ਵਾਧੂ ਸਟਾਕ" ਅਲਰਟ',
  'Nozzle mapped right': 'ਨੋਜ਼ਲ ਸਹੀ ਜੋੜੀ ਗਈ',
  'Dead meter, live nozzle': 'ਮੀਟਰ ਬੰਦ, ਨੋਜ਼ਲ ਚਾਲੂ',
  'A dead gauge shows up on day one': 'ਖ਼ਰਾਬ ਗੇਜ ਪਹਿਲੇ ਹੀ ਦਿਨ ਫੜਿਆ ਜਾਂਦਾ ਹੈ',
  Recap: 'ਸਾਰ',
  'What one litre costs': 'ਇੱਕ ਲੀਟਰ ਦੀ ਕੀਮਤ ਕਿੰਨੀ ਪੈਂਦੀ ਹੈ',
  'Read missing fuel in rupees, not in litres':
    'ਘਟੇ ਹੋਏ ਬਾਲਣ ਨੂੰ ਲੀਟਰਾਂ ਵਿੱਚ ਨਹੀਂ, ਰੁਪਇਆਂ ਵਿੱਚ ਪੜ੍ਹੋ',
  'The invoice total': 'ਇਨਵੌਇਸ ਦਾ ਕੁੱਲ',
  'the landed cost of one litre': 'ਇੱਕ ਲੀਟਰ ਦੀ ਪਹੁੰਚ ਲਾਗਤ',
  'One litre, two losses': 'ਇੱਕ ਲੀਟਰ, ਦੋ ਨੁਕਸਾਨ',
  'just one percent, in litres': 'ਸਿਰਫ਼ ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ, ਲੀਟਰਾਂ ਵਿੱਚ',
  'One percent is not small': 'ਇੱਕ ਪ੍ਰਤੀਸ਼ਤ ਛੋਟਾ ਨਹੀਂ ਹੁੰਦਾ',
  'Sales this month': 'ਇਸ ਮਹੀਨੇ ਦੀ ਵਿਕਰੀ',
  'The column that quietly counts the same fuel twice':
    'ਉਹ ਕਾਲਮ ਜੋ ਚੁੱਪਚਾਪ ਇੱਕੋ ਬਾਲਣ ਨੂੰ ਦੋ ਵਾਰ ਗਿਣਦਾ ਹੈ',
  'the day the count starts again': 'ਜਿਸ ਦਿਨ ਗਿਣਤੀ ਫਿਰ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ',
  'Starts at zero': 'ਜ਼ੀਰੋ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ',
  'The gap: about 3,200 litres': 'ਫ਼ਰਕ: ਲਗਭਗ 3,200 ਲੀਟਰ',
  'The same fuel, counted twice': 'ਉਹੀ ਬਾਲਣ, ਦੋ ਵਾਰ ਗਿਣਿਆ ਗਿਆ',
  "Tonight's check": 'ਅੱਜ ਰਾਤ ਦੀ ਜਾਂਚ',
  "Every day's total, reconciled": 'ਹਰ ਦਿਨ ਦਾ ਕੁੱਲ, ਮਿਲਾਇਆ ਹੋਇਆ',
  'Three books by 10 am': 'ਸਵੇਰੇ 10 ਵਜੇ ਤੱਕ ਤਿੰਨ ਕਿਤਾਬਾਂ',
  'The cheapest work on the whole board': 'ਪੂਰੇ ਬੋਰਡ ਦਾ ਸਭ ਤੋਂ ਸਸਤਾ ਕੰਮ',
  'By 10 am': 'ਸਵੇਰੇ 10 ਵਜੇ ਤੱਕ',
  "o'clock, and all three are ready": 'ਵਜੇ, ਅਤੇ ਤਿੰਨੋਂ ਤਿਆਰ ਹਨ',
  'Dip and density': 'ਡਿੱਪ ਅਤੇ ਘਣਤਾ',
  'Ten minutes daily': 'ਰੋਜ਼ ਦਸ ਮਿੰਟ',
  'One pen, one sitting': 'ਇੱਕ ਪੈੱਨ, ਇੱਕ ਬੈਠਕ',
  "The day's list, on your phone": 'ਦਿਨ ਦੀ ਸੂਚੀ, ਤੁਹਾਡੇ ਫ਼ੋਨ ਵਿੱਚ',
  'Decant a tanker properly': 'ਟੈਂਕਰ ਸਹੀ ਤਰੀਕੇ ਨਾਲ ਖਾਲੀ ਕਰੋ',
  'The clip, the chain, the dip, the sample, the papers': 'ਕਲਿੱਪ, ਚੇਨ, ਡਿੱਪ, ਸੈਂਪਲ, ਕਾਗਜ਼ਾਤ',
  'Decanting, done properly': 'ਡਿਕੈਂਟਿੰਗ, ਸਹੀ ਤਰੀਕੇ ਨਾਲ',
  'Dip and check': 'ਡਿੱਪ ਅਤੇ ਜਾਂਚ',
  'Before a single drop comes out': 'ਇੱਕ ਬੂੰਦ ਵੀ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ',
  'The moment it is done, stow both back where they belong':
    'ਕੰਮ ਪੂਰਾ ਹੁੰਦੇ ਹੀ ਦੋਵੇਂ ਆਪਣੀ ਥਾਂ ਉੱਤੇ ਵਾਪਸ ਰੱਖ ਦਿਓ',
  'Into the sample box': 'ਸੈਂਪਲ ਬਾਕਸ ਵਿੱਚ',
  'Empty tanker, half a record': 'ਖਾਲੀ ਟੈਂਕਰ, ਅੱਧਾ ਰਿਕਾਰਡ',
  'Every tanker on record, without chasing anyone': 'ਹਰ ਟੈਂਕਰ ਦਾ ਰਿਕਾਰਡ, ਕਿਸੇ ਦੇ ਪਿੱਛੇ ਪਏ ਬਿਨਾਂ',
  'Six declarations': 'ਛੇ ਘੋਸ਼ਣਾਵਾਂ',
  'Each one on its own clock, and nobody sends a reminder':
    'ਹਰ ਇੱਕ ਦੀ ਆਪਣੀ ਘੜੀ, ਅਤੇ ਕੋਈ ਯਾਦ ਨਹੀਂ ਕਰਵਾਉਂਦਾ',
  'filings, on six separate clocks': 'ਫਾਈਲਿੰਗਾਂ, ਛੇ ਵੱਖ-ਵੱਖ ਘੜੀਆਂ ਉੱਤੇ',
  'Six filings, six clocks': 'ਛੇ ਫਾਈਲਿੰਗਾਂ, ਛੇ ਘੜੀਆਂ',
  'So watch the quarterly and yearly ones hardest':
    'ਇਸ ਲਈ ਤਿਮਾਹੀ ਅਤੇ ਸਾਲਾਨਾ ਵਾਲੀਆਂ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਨਜ਼ਰ ਰੱਖੋ',
  'A hole in the record': 'ਰਿਕਾਰਡ ਵਿੱਚ ਖਾਲੀ ਥਾਂ',
  'The whole list, one sheet': 'ਪੂਰੀ ਸੂਚੀ, ਇੱਕ ਸ਼ੀਟ ਵਿੱਚ',
  "Your outlet's own list, with your own dates on it":
    'ਤੁਹਾਡੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਆਪਣੀ ਸੂਚੀ, ਤੁਹਾਡੀਆਂ ਆਪਣੀਆਂ ਤਾਰੀਖ਼ਾਂ ਨਾਲ',
  'The density on the invoice': 'ਇਨਵੌਇਸ ਉੱਤੇ ਘਣਤਾ',
  'Your proof that what you ordered is what arrived':
    'ਤੁਹਾਡਾ ਸਬੂਤ ਕਿ ਜੋ ਤੁਸੀਂ ਆਰਡਰ ਕੀਤਾ ਸੀ ਉਹੀ ਆਇਆ ਹੈ',
  'Every product its own figure, every load its own': 'ਹਰ ਉਤਪਾਦ ਦਾ ਆਪਣਾ ਅੰਕੜਾ, ਹਰ ਲੋਡ ਦਾ ਆਪਣਾ',
  'degrees — one yardstick for all': 'ਡਿਗਰੀ — ਸਭ ਲਈ ਇੱਕੋ ਪੈਮਾਨਾ',
  'The invoice figure': 'ਇਨਵੌਇਸ ਦਾ ਅੰਕੜਾ',
  'On one product line': 'ਇੱਕ ਉਤਪਾਦ ਦੀ ਲਾਈਨ ਉੱਤੇ',
  'Calibrated instruments': 'ਕੈਲੀਬ੍ਰੇਟ ਕੀਤੇ ਯੰਤਰ',
  'Written up afterwards': 'ਬਾਅਦ ਵਿੱਚ ਲਿਖਿਆ ਗਿਆ',
  'The invoice figure and your reading, side by side': 'ਇਨਵੌਇਸ ਦਾ ਅੰਕੜਾ ਅਤੇ ਤੁਹਾਡੀ ਰੀਡਿੰਗ, ਨਾਲ-ਨਾਲ',
  'Let the tank settle': 'ਟੈਂਕ ਨੂੰ ਟਿਕਣ ਦਿਓ',
  'Why a dip taken straight after a decant lies to you':
    'ਡਿਕੈਂਟ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਲਈ ਗਈ ਡਿੱਪ ਝੂਠ ਕਿਉਂ ਬੋਲਦੀ ਹੈ',
  'A settled tank': 'ਟਿਕਿਆ ਹੋਇਆ ਟੈਂਕ',
  'over, in a single morning': 'ਵੱਧ, ਇੱਕ ਹੀ ਸਵੇਰ ਵਿੱਚ',
  '+2,500 L': '+2,500 ਲੀਟਰ',
  'The arithmetic of one closed day': 'ਇੱਕ ਬੰਦ ਹੋਏ ਦਿਨ ਦਾ ਹਿਸਾਬ',
  'Two false lines': 'ਦੋ ਝੂਠੀਆਂ ਲਾਈਨਾਂ',
  "Every day's arithmetic, on your phone": 'ਹਰ ਦਿਨ ਦਾ ਹਿਸਾਬ, ਤੁਹਾਡੇ ਫ਼ੋਨ ਵਿੱਚ',
  'The three-day clock': 'ਤਿੰਨ ਦਿਨ ਦੀ ਘੜੀ',
  'Fuel taken on credit, and the day it must be paid back':
    "ਉਧਾਰ 'ਤੇ ਲਿਆ ਬਾਲਣ, ਅਤੇ ਉਹ ਦਿਨ ਜਦੋਂ ਇਹ ਉਧਾਰ ਚੁਕਾਉਣਾ ਹੈ",
  'Money in the account': 'ਖਾਤੇ ਵਿੱਚ ਪੈਸੇ',
  'days to deposit': 'ਜਮ੍ਹਾਂ ਕਰਨ ਦੇ ਦਿਨ',
  'These count as holidays': 'ਇਹ ਛੁੱਟੀਆਂ ਗਿਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ',
  'Credit taken': 'ਲਿਆ ਗਿਆ ਕ੍ਰੈਡਿਟ',
  'Nobody reminds you': 'ਕੋਈ ਤੁਹਾਨੂੰ ਯਾਦ ਨਹੀਂ ਕਰਵਾਉਂਦਾ',
  'On your phone daily: how much, and by when': 'ਰੋਜ਼ ਤੁਹਾਡੇ ਫ਼ੋਨ ਉੱਤੇ: ਕਿੰਨਾ, ਅਤੇ ਕਦੋਂ ਤੱਕ',
  'Seals and the certificate': 'ਸੀਲਾਂ ਅਤੇ ਸਰਟੀਫਿਕੇਟ',
  'Every quantity argument ends at these two pieces of paper':
    'ਮਾਤਰਾ ਬਾਰੇ ਹਰ ਬਹਿਸ ਇਨ੍ਹਾਂ ਦੋ ਕਾਗਜ਼ਾਂ ਉੱਤੇ ਮੁੱਕਦੀ ਹੈ',
  'Both arguments stop right here': 'ਦੋਵੇਂ ਬਹਿਸਾਂ ਇੱਥੇ ਹੀ ਰੁਕ ਜਾਂਦੀਆਂ ਹਨ',
  'points, for this one job': 'ਪੁਆਇੰਟ, ਇਸ ਇੱਕ ਕੰਮ ਲਈ',
  'Three jobs, one piece of paper': 'ਤਿੰਨ ਕੰਮ, ਇੱਕ ਕਾਗਜ਼',
  'Intact on every DU': 'ਹਰ DU ਉੱਤੇ ਸਹੀ-ਸਲਾਮਤ',
  'You have it, but it is not shown': 'ਤੁਹਾਡੇ ਕੋਲ ਹੈ, ਪਰ ਦਿਖਾਇਆ ਨਹੀਂ ਜਾ ਰਿਹਾ',
  'The date, the seal check, and the proof': 'ਤਾਰੀਖ਼, ਸੀਲ ਦੀ ਜਾਂਚ, ਅਤੇ ਸਬੂਤ',
  'The electrical audit list': 'ਬਿਜਲੀ ਆਡਿਟ ਦੀ ਸੂਚੀ',
  'Cheap work that sits on somebody else’s list': 'ਸਸਤਾ ਕੰਮ ਜੋ ਕਿਸੇ ਹੋਰ ਦੀ ਸੂਚੀ ਵਿੱਚ ਪਿਆ ਹੈ',
  'From one working pump’s own sheet': 'ਇੱਕ ਚੱਲਦੇ ਪੈਟਰੋਲ ਪੰਪ ਦੀ ਆਪਣੀ ਸ਼ੀਟ ਤੋਂ',
  'Wipe the electrical panel': 'ਬਿਜਲੀ ਦਾ ਪੈਨਲ ਪੂੰਝੋ',
  'To do it': 'ਇਹ ਕਰਨ ਲਈ',
  'condition that can stop supply': 'ਉਹ ਸ਼ਰਤ ਜੋ ਸਪਲਾਈ ਰੋਕ ਸਕਦੀ ਹੈ',
  'The proof was never kept': 'ਸਬੂਤ ਕਦੇ ਸੰਭਾਲਿਆ ਹੀ ਨਹੀਂ ਗਿਆ',
  'When it was done, by whom, and where the proof is':
    'ਇਹ ਕਦੋਂ ਹੋਇਆ, ਕਿਸ ਨੇ ਕੀਤਾ, ਅਤੇ ਸਬੂਤ ਕਿੱਥੇ ਹੈ',
  'The count starts again': 'ਗਿਣਤੀ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ',
  'The day of an inspection, your old measuring period closes':
    'ਨਿਰੀਖਣ ਵਾਲੇ ਦਿਨ ਤੁਹਾਡੀ ਪੁਰਾਣੀ ਮਾਪ ਮਿਆਦ ਬੰਦ ਹੋ ਜਾਂਦੀ ਹੈ',
  'permissible on tank stock': 'ਟੈਂਕ ਸਟਾਕ ਉੱਤੇ ਮਨਜ਼ੂਰ ਹੱਦ',
  'From the old date': 'ਪੁਰਾਣੀ ਤਾਰੀਖ਼ ਤੋਂ',
  'The report’s day': 'ਰਿਪੋਰਟ ਦਾ ਦਿਨ',
  'The date was never moved': 'ਤਾਰੀਖ਼ ਕਦੇ ਅੱਗੇ ਨਹੀਂ ਕੀਤੀ ਗਈ',
  'New date, new dip, new readings — done for you':
    'ਨਵੀਂ ਤਾਰੀਖ਼, ਨਵੀਂ ਡਿੱਪ, ਨਵੀਆਂ ਰੀਡਿੰਗਾਂ — ਤੁਹਾਡੇ ਲਈ ਕਰ ਦਿੱਤਾ ਗਿਆ',
  'Invoice litres, dip litres': 'ਇਨਵੌਇਸ ਦੇ ਲੀਟਰ, ਡਿੱਪ ਦੇ ਲੀਟਰ',
  'Both numbers are right, and they never agree':
    'ਦੋਵੇਂ ਅੰਕੜੇ ਸਹੀ ਹਨ, ਅਤੇ ਫਿਰ ਵੀ ਕਦੇ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ',
  'Invoice vs dip': 'ਇਨਵੌਇਸ ਬਨਾਮ ਡਿੱਪ',
  'On the invoice': 'ਇਨਵੌਇਸ ਉੱਤੇ',
  'the gap on that one load': 'ਉਸ ਇੱਕ ਲੋਡ ਦਾ ਫ਼ਰਕ',
  'Pick one basis and keep it': 'ਇੱਕ ਆਧਾਰ ਚੁਣੋ ਅਤੇ ਉਸੇ ਉੱਤੇ ਟਿਕੇ ਰਹੋ',
  'Invoice litres in the book': 'ਰਜਿਸਟਰ ਵਿੱਚ ਇਨਵੌਇਸ ਦੇ ਲੀਟਰ',
  'A shortage that was never there': 'ਇੱਕ ਘਾਟਾ ਜੋ ਕਦੇ ਸੀ ਹੀ ਨਹੀਂ',
  'Every load, one consistent basis': 'ਹਰ ਲੋਡ, ਇੱਕੋ ਜਿਹਾ ਆਧਾਰ',
  'The lines that are not fuel': 'ਉਹ ਲਾਈਨਾਂ ਜੋ ਬਾਲਣ ਨਹੀਂ ਹਨ',
  'What quietly moves money on your oil-company account':
    'ਤੁਹਾਡੇ ਤੇਲ ਕੰਪਨੀ ਦੇ ਖਾਤੇ ਵਿੱਚ ਚੁੱਪ-ਚੁਪੀਤੇ ਪੈਸੇ ਕੀ ਹਿਲਾਉਂਦਾ ਹੈ',
  'What you assume': 'ਜੋ ਤੁਸੀਂ ਮੰਨ ਲੈਂਦੇ ਹੋ',
  'kinds of line on one account': 'ਇੱਕ ਖਾਤੇ ਉੱਤੇ ਕਿਸਮਾਂ ਦੀਆਂ ਲਾਈਨਾਂ',
  'Not fuel, still on the account': 'ਬਾਲਣ ਨਹੀਂ, ਫਿਰ ਵੀ ਖਾਤੇ ਉੱਤੇ',
  'One name, a hundred and fifty fold difference': 'ਇੱਕ ਨਾਮ, ਡੇਢ ਸੌ ਗੁਣਾ ਫ਼ਰਕ',
  'Mark the fuel bills': 'ਬਾਲਣ ਦੇ ਬਿੱਲਾਂ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਓ',
  'You matched only two things': 'ਤੁਸੀਂ ਸਿਰਫ਼ ਦੋ ਚੀਜ਼ਾਂ ਮਿਲਾਈਆਂ',
  'Every line named, in your own language': 'ਹਰ ਲਾਈਨ ਦਾ ਨਾਮ, ਤੁਹਾਡੀ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ',
  'The quarterly mock drill': 'ਤਿਮਾਹੀ ਮੌਕ ਡ੍ਰਿਲ',
  'One drill, one declaration, and the indent opens':
    'ਇੱਕ ਡ੍ਰਿਲ, ਇੱਕ ਘੋਸ਼ਣਾ, ਅਤੇ ਇੰਡੈਂਟ ਖੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ',
  'times a year': 'ਸਾਲ ਵਿੱਚ ਵਾਰ',
  'Run the drill': 'ਡ੍ਰਿਲ ਕਰੋ',
  'Drill done, not filed': 'ਡ੍ਰਿਲ ਹੋ ਗਈ, ਫ਼ਾਈਲ ਨਹੀਂ ਹੋਈ',
  'A drill usually means': 'ਡ੍ਰਿਲ ਦਾ ਆਮ ਤੌਰ ਉੱਤੇ ਮਤਲਬ ਹੁੰਦਾ ਹੈ',
  'The indent will not open': 'ਇੰਡੈਂਟ ਨਹੀਂ ਖੁੱਲ੍ਹੇਗਾ',
  'On your phone, before the date arrives': 'ਤੁਹਾਡੇ ਫ਼ੋਨ ਉੱਤੇ, ਤਾਰੀਖ਼ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ',
  'Over and short': 'ਵੱਧ ਅਤੇ ਘੱਟ',
  'Which way your stock variation runs, and why it matters':
    'ਤੁਹਾਡੇ ਸਟਾਕ ਦਾ ਫ਼ਰਕ ਕਿਸ ਪਾਸੇ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਕਿਉਂ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ',
  'variation is permitted': 'ਫ਼ਰਕ ਦੀ ਇਜਾਜ਼ਤ ਹੈ',
  'Stock over': 'ਸਟਾਕ ਵੱਧ',
  'When the stock is short': 'ਜਦੋਂ ਸਟਾਕ ਘੱਟ ਹੋਵੇ',
  'Measure the tank': 'ਟੈਂਕ ਨੂੰ ਮਾਪੋ',
  'Found out far too late': 'ਬਹੁਤ ਦੇਰ ਨਾਲ ਪਤਾ ਲੱਗਾ',
  'Your daily variation, on your phone': 'ਤੁਹਾਡਾ ਰੋਜ਼ ਦਾ ਫ਼ਰਕ, ਤੁਹਾਡੇ ਫ਼ੋਨ ਉੱਤੇ',
  'Prove it with the slip': 'ਸਲਿੱਪ ਨਾਲ ਸਾਬਤ ਕਰੋ',
  'The rupee counter tells you whether the litre counter was read right':
    'ਰੁਪਇਆਂ ਵਾਲਾ ਕਾਊਂਟਰ ਦੱਸਦਾ ਹੈ ਕਿ ਲੀਟਰਾਂ ਵਾਲਾ ਕਾਊਂਟਰ ਸਹੀ ਪੜ੍ਹਿਆ ਗਿਆ ਸੀ ਜਾਂ ਨਹੀਂ',
  'Two numbers on the slip': 'ਸਲਿੱਪ ਉੱਤੇ ਦੋ ਨੰਬਰ',
  'Today − yesterday': 'ਅੱਜ − ਬੀਤੇ ਕੱਲ੍ਹ',
  'Both are saying the same thing': 'ਦੋਵੇਂ ਇੱਕੋ ਗੱਲ ਕਹਿ ਰਹੇ ਹਨ',
  'One digit, misread': 'ਇੱਕ ਅੰਕ, ਗ਼ਲਤ ਪੜ੍ਹਿਆ ਗਿਆ',
  'Keep these three in mind': 'ਇਹ ਤਿੰਨ ਗੱਲਾਂ ਯਾਦ ਰੱਖੋ',
  'And today can never read lower than yesterday':
    'ਅਤੇ ਅੱਜ ਦੀ ਰੀਡਿੰਗ ਕਦੇ ਵੀ ਬੀਤੇ ਕੱਲ੍ਹ ਤੋਂ ਘੱਟ ਨਹੀਂ ਹੋ ਸਕਦੀ',
  'A wrong digit caught before it is written down': 'ਗ਼ਲਤ ਅੰਕ ਲਿਖੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਫੜਿਆ ਗਿਆ',
  'When your day closes': 'ਜਦੋਂ ਤੁਹਾਡਾ ਦਿਨ ਬੰਦ ਹੁੰਦਾ ਹੈ',
  'A decision you make, not a detail that decides itself':
    'ਇੱਕ ਫ਼ੈਸਲਾ ਜੋ ਤੁਸੀਂ ਕਰਦੇ ਹੋ, ਨਾ ਕਿ ਕੋਈ ਗੱਲ ਜੋ ਆਪਣੇ ਆਪ ਤੈਅ ਹੋ ਜਾਂਦੀ ਹੈ',
  'Shift closed first': 'ਸ਼ਿਫ਼ਟ ਪਹਿਲਾਂ ਬੰਦ ਕੀਤੀ',
  'Shift closed': 'ਸ਼ਿਫ਼ਟ ਬੰਦ ਹੋ ਗਈ',
  'The signs to look for': 'ਦੇਖਣ ਵਾਲੇ ਸੰਕੇਤ',
  'Correcting it day by day': 'ਇਸ ਨੂੰ ਦਿਨ-ਬ-ਦਿਨ ਠੀਕ ਕਰਨਾ',
  'Patched every day': 'ਹਰ ਰੋਜ਼ ਜੋੜ-ਤੋੜ ਕੇ ਠੀਕ ਕੀਤਾ',
  'The daily figures, and the reason one looks wrong': 'ਰੋਜ਼ ਦੇ ਅੰਕੜੇ, ਅਤੇ ਇੱਕ ਗ਼ਲਤ ਕਿਉਂ ਲੱਗਦਾ ਹੈ',
  'A value for every job': 'ਹਰ ਕੰਮ ਦਾ ਇੱਕ ਮੁੱਲ',
  'Staff rewards worked out, not guessed at': 'ਸਟਾਫ਼ ਦੇ ਇਨਾਮ ਹਿਸਾਬ ਨਾਲ ਕੱਢੇ ਗਏ, ਅੰਦਾਜ਼ੇ ਨਾਲ ਨਹੀਂ',
  'jobs, each written down by name': 'ਕੰਮ, ਹਰ ਇੱਕ ਨਾਮ ਲੈ ਕੇ ਲਿਖਿਆ ਹੋਇਆ',
  'Seven groups': 'ਸੱਤ ਸਮੂਹ',
  'Job done': 'ਕੰਮ ਹੋ ਗਿਆ',
  'What sets the value': 'ਮੁੱਲ ਕਿਸ ਤੋਂ ਤੈਅ ਹੁੰਦਾ ਹੈ',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'ਤੀਜਾ ਤਰੀਕਾ: ਪ੍ਰਤੀ ਗੱਡੀ, ਪ੍ਰਤੀ ਟੈਂਕ, ਜਾਂ ਹਰ ₹1,000 ਦੀ ਵਿਕਰੀ ਉੱਤੇ',
  '“Other work” — which work?': '“ਹੋਰ ਕੰਮ” — ਕਿਹੜਾ ਕੰਮ?',
  'The list, ready and yours to change': 'ਸੂਚੀ ਤਿਆਰ ਹੈ, ਤੁਹਾਡੀ ਹੈ ਅਤੇ ਤੁਸੀਂ ਬਦਲ ਸਕਦੇ ਹੋ',
  'Two allowances, not one': 'ਦੋ ਭੱਤੇ, ਇੱਕ ਨਹੀਂ',
  'What the permissible stock variation is actually made of':
    'ਇਜਾਜ਼ਤ ਵਾਲਾ ਸਟਾਕ ਦਾ ਫ਼ਰਕ ਅਸਲ ਵਿੱਚ ਕਿਸ ਤੋਂ ਬਣਿਆ ਹੈ',
  'The gap between them is the variation': 'ਦੋਵਾਂ ਵਿਚਲਾ ਅੰਤਰ ਹੀ ਫ਼ਰਕ ਹੈ',
  'allowed on the stock in the tank': 'ਟੈਂਕ ਵਿਚਲੇ ਸਟਾਕ ਉੱਤੇ ਮਨਜ਼ੂਰ ਹੱਦ',
  'The evaporation and handling allowance': 'ਵਾਸ਼ਪੀਕਰਨ ਅਤੇ ਹੈਂਡਲਿੰਗ ਦਾ ਭੱਤਾ',
  'When the second one applies': 'ਦੂਜਾ ਕਦੋਂ ਲਾਗੂ ਹੁੰਦਾ ਹੈ',
  '4% of stock': 'ਸਟਾਕ ਦਾ 4%',
  'The band is not the same both ways': 'ਦੋਵੇਂ ਪਾਸੇ ਹੱਦ ਇੱਕੋ ਜਿਹੀ ਨਹੀਂ ਹੁੰਦੀ',
  'Your daily variation, with the band already worked out':
    'ਤੁਹਾਡਾ ਰੋਜ਼ ਦਾ ਫ਼ਰਕ, ਹੱਦ ਪਹਿਲਾਂ ਹੀ ਕੱਢੀ ਹੋਈ',
  'Seven conditions': 'ਸੱਤ ਸ਼ਰਤਾਂ',
  'The short list checked before your next load':
    'ਤੁਹਾਡੇ ਅਗਲੇ ਲੋਡ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੀ ਜਾਣ ਵਾਲੀ ਛੋਟੀ ਸੂਚੀ',
  'conditions, before every load': 'ਹਰ ਲੋਡ ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਸ਼ਰਤਾਂ',
  'The seven': 'ਇਹ ਸੱਤ',
  'Either way, it starts with something you can do today':
    'ਜੋ ਵੀ ਹੋਵੇ, ਸ਼ੁਰੂਆਤ ਉਸ ਚੀਜ਼ ਨਾਲ ਹੁੰਦੀ ਹੈ ਜੋ ਤੁਸੀਂ ਅੱਜ ਕਰ ਸਕਦੇ ਹੋ',
  'One condition open': 'ਇੱਕ ਸ਼ਰਤ ਅਧੂਰੀ ਹੈ',
  'You find out once it is late': 'ਤੁਹਾਨੂੰ ਉਦੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਜਦੋਂ ਦੇਰ ਹੋ ਚੁੱਕੀ ਹੁੰਦੀ ਹੈ',
  'Which condition is open, in plain words': 'ਕਿਹੜੀ ਸ਼ਰਤ ਅਧੂਰੀ ਹੈ, ਸਾਦੇ ਸ਼ਬਦਾਂ ਵਿੱਚ',
  'Which day does the tanker belong to?': 'ਟੈਂਕਰ ਕਿਸ ਦਿਨ ਦਾ ਗਿਣਿਆ ਜਾਵੇ?',
  'A night delivery, a morning entry, and the day it counts on':
    'ਰਾਤ ਦੀ ਡਿਲੀਵਰੀ, ਸਵੇਰ ਦੀ ਐਂਟਰੀ, ਅਤੇ ਉਹ ਦਿਨ ਜਿਸ ਉੱਤੇ ਇਹ ਗਿਣੀ ਜਾਂਦੀ ਹੈ',
  'Which day is the tanker?': 'ਟੈਂਕਰ ਕਿਸ ਦਿਨ ਦਾ ਹੈ?',
  'One tanker, two dates': 'ਇੱਕ ਟੈਂਕਰ, ਦੋ ਤਾਰੀਖ਼ਾਂ',
  'Tanker emptied': 'ਟੈਂਕਰ ਖ਼ਾਲੀ ਕਰ ਦਿੱਤਾ ਗਿਆ',
  'days, for a single tanker': 'ਦਿਨ, ਇੱਕ ਟੈਂਕਰ ਲਈ',
  'Count it on the day it was emptied': 'ਇਸ ਨੂੰ ਉਸੇ ਦਿਨ ਗਿਣੋ ਜਿਸ ਦਿਨ ਇਹ ਖ਼ਾਲੀ ਕੀਤਾ ਗਿਆ',
  'A different date each time': 'ਹਰ ਵਾਰ ਵੱਖਰੀ ਤਾਰੀਖ਼',
  'Every delivery, the same rule every time': 'ਹਰ ਡਿਲੀਵਰੀ ਲਈ, ਹਰ ਵਾਰ ਇੱਕੋ ਨਿਯਮ',
  'The testing litres': 'ਟੈਸਟਿੰਗ ਦੇ ਲੀਟਰ',
  'Through the meter but never sold — and only if it goes back':
    'ਮੀਟਰ ਵਿੱਚੋਂ ਲੰਘਿਆ ਪਰ ਵਿਕਿਆ ਨਹੀਂ, ਅਤੇ ਸਿਰਫ਼ ਤਾਂ ਜੇ ਇਹ ਵਾਪਸ ਚਲਾ ਜਾਵੇ',
  'Drawn into the measure': 'ਮਾਪ ਵਿੱਚ ਕੱਢਿਆ ਗਿਆ',
  'Put back': 'ਵਾਪਸ ਪਾਇਆ ਗਿਆ',
  'Four columns in the register': 'ਰਜਿਸਟਰ ਵਿੱਚ ਚਾਰ ਕਾਲਮ',
  'A shortage that was only test fuel': 'ਘਾਟਾ ਜੋ ਸਿਰਫ਼ ਟੈਸਟ ਵਾਲਾ ਬਾਲਣ ਸੀ',
  'Test fuel, kept in its own column': 'ਟੈਸਟ ਵਾਲਾ ਬਾਲਣ, ਆਪਣੇ ਵੱਖਰੇ ਕਾਲਮ ਵਿੱਚ',
  'The wall before the books': 'ਕਿਤਾਬਾਂ ਤੋਂ ਪਹਿਲਾਂ ਕੰਧ',
  'The papers that must hang, and the sheets that must be filled':
    'ਉਹ ਕਾਗਜ਼ਾਤ ਜੋ ਲਟਕਣੇ ਚਾਹੀਦੇ ਹਨ, ਅਤੇ ਉਹ ਸ਼ੀਟਾਂ ਜੋ ਭਰਨੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ',
  'What has to be on show': 'ਕੀ ਵਿਖਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ',
  'papers that carry the most weight': 'ਸਭ ਤੋਂ ਵੱਧ ਵਜ਼ਨ ਵਾਲੇ ਕਾਗਜ਼ਾਤ',
  'The list names both, separately': 'ਸੂਚੀ ਵਿੱਚ ਦੋਵੇਂ ਵੱਖਰੇ-ਵੱਖਰੇ ਲਿਖੇ ਹਨ',
  'The sheets and the housekeeping': 'ਸ਼ੀਟਾਂ ਅਤੇ ਸਾਫ਼-ਸਫ਼ਾਈ',
  'Fill the sheets': 'ਸ਼ੀਟਾਂ ਭਰੋ',
  'Nobody rings you': 'ਤੁਹਾਨੂੰ ਕੋਈ ਫ਼ੋਨ ਨਹੀਂ ਕਰਦਾ',
  'Every licence date, in one place': 'ਹਰ ਲਾਇਸੈਂਸ ਦੀ ਤਾਰੀਖ਼, ਇੱਕ ਥਾਂ',
  'The water dip': 'ਪਾਣੀ ਦੀ ਡਿੱਪ',
  'The reading everyone takes and nobody reads': 'ਉਹ ਰੀਡਿੰਗ ਜੋ ਹਰ ਕੋਈ ਲੈਂਦਾ ਹੈ ਅਤੇ ਕੋਈ ਪੜ੍ਹਦਾ ਨਹੀਂ',
  'Every tank, every day': 'ਹਰ ਟੈਂਕ, ਹਰ ਦਿਨ',
  'Paste on the rod': 'ਰਾਡ ਉੱਤੇ ਪੇਸਟ ਲਗਾਓ',
  'The tank dip': 'ਟੈਂਕ ਦੀ ਡਿੱਪ',
  'You will not see it. It goes out anyway.': 'ਤੁਹਾਨੂੰ ਇਹ ਨਹੀਂ ਦਿਖੇਗਾ। ਫਿਰ ਵੀ ਇਹ ਚਲਾ ਜਾਂਦਾ ਹੈ।',
  'What goes into the register': 'ਰਜਿਸਟਰ ਵਿੱਚ ਕੀ ਜਾਂਦਾ ਹੈ',
  "Every tank's water dip, every single day": 'ਹਰ ਟੈਂਕ ਦੀ ਪਾਣੀ ਦੀ ਡਿੱਪ, ਹਰ ਇੱਕ ਦਿਨ',
  'The two-hour window': 'ਦੋ ਘੰਟੇ ਦੀ ਵਿੰਡੋ',
  'The water check, and why it cannot be filled in later':
    'ਪਾਣੀ ਦੀ ਜਾਂਚ, ਅਤੇ ਇਹ ਬਾਅਦ ਵਿੱਚ ਕਿਉਂ ਨਹੀਂ ਭਰੀ ਜਾ ਸਕਦੀ',
  'windows of two hours each': 'ਦੋ-ਦੋ ਘੰਟੇ ਦੀਆਂ ਵਿੰਡੋਆਂ',
  'What one window records': 'ਇੱਕ ਵਿੰਡੋ ਵਿੱਚ ਕੀ ਦਰਜ ਹੁੰਦਾ ਹੈ',
  'Water-finding paste': 'ਪਾਣੀ ਲੱਭਣ ਵਾਲਾ ਪੇਸਟ',
  'Inside the window': 'ਵਿੰਡੋ ਦੇ ਅੰਦਰ',
  'There is no undo': 'ਇਸ ਨੂੰ ਵਾਪਸ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ',
  'Every window, in its own time': 'ਹਰ ਵਿੰਡੋ, ਆਪਣੇ ਸਮੇਂ ਵਿੱਚ',
  'A short video': 'ਇੱਕ ਛੋਟੀ ਵੀਡੀਓ',
  'Open the app': 'ਐਪ ਖੋਲ੍ਹੋ',
  'a photo': 'ਇੱਕ ਫੋਟੋ',
  'a video': 'ਇੱਕ ਵੀਡੀਓ',
  'a voice note': 'ਇੱਕ ਵੌਇਸ ਨੋਟ',
  'a document': 'ਇੱਕ ਦਸਤਾਵੇਜ਼',
  'Display Servo mobil on island': 'ਆਈਲੈਂਡ ਉੱਤੇ Servo mobil ਦਾ ਡਿਸਪਲੇ ਲਗਾਓ',
  'Store Servo mobil at night': 'ਰਾਤ ਨੂੰ Servo mobil ਸਟੋਰ ਕਰਕੇ ਰੱਖੋ',
  'Do a transaction on Extra Power': 'Extra Power ਉੱਤੇ ਇੱਕ ਲੈਣ-ਦੇਣ ਕਰੋ',
  'Acknowledge my TT': 'ਮੇਰੀ TT ਦੀ ਪ੍ਰਾਪਤੀ-ਪੁਸ਼ਟੀ ਕਰੋ',
  'TT acknowledgement': 'TT ਦੀ ਪ੍ਰਾਪਤੀ-ਪੁਸ਼ਟੀ',
  'Tanker assigned — order {0}.': 'ਟੈਂਕਰ ਲੱਗ ਗਿਆ — ਆਰਡਰ {0}।',
  'Tanker assigned — your order.': 'ਟੈਂਕਰ ਲੱਗ ਗਿਆ — ਤੁਹਾਡਾ ਆਰਡਰ।',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ਇੱਕ ਟੈਂਕਰ ਲਾਇਆ ਗਿਆ ਸੀ — ਆਰਡਰ {0} (ਹੁਣੇ ਪੋਰਟਲ ਉੱਤੇ ਵੇਖਿਆ)।',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ਇੱਕ ਟੈਂਕਰ ਲਾਇਆ ਗਿਆ ਸੀ — ਤੁਹਾਡਾ ਆਰਡਰ (ਹੁਣੇ ਪੋਰਟਲ ਉੱਤੇ ਵੇਖਿਆ)।',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} ਲਈ ਤੁਹਾਡੇ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦੇ ਦਾਅਵੇ ਨੂੰ ਤੁਹਾਡੇ ਵੱਲੋਂ ਦਸਤਖ਼ਤ ਕੀਤੀ ਹੋਈ ਚਿੱਠੀ ਦੀ ਲੋੜ ਹੈ। ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਚਿੱਠੀ ਬਣਾ ਦਿੱਤੀ ਹੈ — ਇਹ ਇਸ ਮੈਸੇਜ ਨਾਲ ਜੁੜੀ ਹੋਈ ਹੈ।',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'ਯਾਦ-ਦਹਾਨੀ — ਅਸੀਂ ਹਾਲੇ ਵੀ ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਦਾਅਵੇ ({en}) ਲਈ ਤੁਹਾਡੀ ਦਸਤਖ਼ਤ ਕੀਤੀ ਹੋਈ ਚਿੱਠੀ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹਾਂ।',
  '{0} tanker': '{0} ਟੈਂਕਰ',
  '{0} tankers': '{0} ਟੈਂਕਰ',
  'Your order': 'ਤੁਹਾਡਾ ਆਰਡਰ',
  '{0} thing left today': 'ਅੱਜ {0} ਕੰਮ ਬਾਕੀ',
  '{0} things left today': 'ਅੱਜ {0} ਕੰਮ ਬਾਕੀ',
  ' — {0} late': ' — {0} ਦੇਰੀ ਨਾਲ',
  'Delivery asked for: {dateWords}': 'ਮੰਗੀ ਗਈ ਡਿਲੀਵਰੀ ਦਾ ਸਮਾਂ: {dateWords}',
  'Short by: {rupees}': 'ਘਾਟ: {rupees}',
  'Next check: {nextWords}': 'ਅਗਲੀ ਜਾਂਚ: {nextWords}',
  'FY {financialYear}': 'ਵਿੱਤੀ ਸਾਲ FY {financialYear}',
  'Filed {filed}. Next {next}.': 'ਦਾਖ਼ਲ ਕੀਤਾ {filed}। ਅਗਲਾ {next}।',
  'Filed, {fmtDay}': 'ਦਾਖ਼ਲ ਕੀਤਾ, {fmtDay}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} ਵਿੱਚ (ਉਮੀਦ ਹੈ {fmtSeconds2})',
  'All clear {fmtClock}': 'ਸਭ ਕੁਝ ਠੀਕ ਹੈ {fmtClock}',
  '+{more} more': '+{more} ਹੋਰ',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'ਕੈਲੀਬ੍ਰੇਸ਼ਨ ਸਬਸਿਡੀ ਦਾ ਦਾਅਵਾ {financialYear}: {fmtRs}',
  'Filed {fmtDay}': 'ਦਾਖ਼ਲ ਕੀਤਾ {fmtDay}',
  'Next: {nextDate}': 'ਅਗਲਾ: {nextDate}',
  '…and {hidden} more.': '…ਅਤੇ {hidden} ਹੋਰ।',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} ਪੋਰਟਲ ਉੱਤੇ ਹੈ ({what}){status}; ਹਾਲੇ ਕੋਈ ਟੈਂਕਰ ਨਹੀਂ ਹੈ{checked}',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ਨੂੰ IndianOil ਨੇ ਹਾਲੇ ਪੂਰਾ ਨਹੀਂ ਕੀਤਾ ਹੈ।',
  'Welcome to Dealer Kavach': 'Dealer Kavach ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ਐਪ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ',
  'IndianOil portal': 'IndianOil ਪੋਰਟਲ',
  'IndianOil\'s reason: "{reason}"': 'IndianOil ਦਾ ਕਾਰਨ: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil ਦਾ ਕਾਰਨ: "{notExecutedReason}"',
  ' — IndianOil: "{reason}"': ' — IndianOil ਵੱਲੋਂ: "{reason}"',
  'Dealer Kavach: your code': 'Dealer Kavach: ਤੁਹਾਡਾ ਕੋਡ',
  'Your Dealer Kavach code': 'ਤੁਹਾਡਾ Dealer Kavach ਕੋਡ',
  'IndianOil will do it itself': 'IndianOil ਆਪ ਹੀ ਕਰੇਗਾ',
  'IndianOil contractor': 'IndianOil ਠੇਕੇਦਾਰ',
  'XtraMile diesel': 'XtraMile ਡੀਜ਼ਲ',
  'IndianOil will do this itself': 'IndianOil ਇਹ ਆਪ ਹੀ ਕਰੇਗਾ',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat ਦੀ ਫ਼ੀਸ ਹਟਾ ਦਿੱਤੀ ਗਈ ਹੈ',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ',
  'IndianOil says': 'IndianOil ਕਹਿੰਦਾ ਹੈ',
  'From the IndianOil portal, via MDG.': 'IndianOil ਪੋਰਟਲ ਤੋਂ, MDG ਰਾਹੀਂ।',
  "IndianOil's own words": 'IndianOil ਦੇ ਆਪਣੇ ਸ਼ਬਦ',
  'From the IndianOil invoice.': 'IndianOil ਦੇ ਇਨਵੌਇਸ ਤੋਂ।',
  'Darpan reports': 'Darpan ਰਿਪੋਰਟਾਂ',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services ਦੇ ਕਹਿਣ ਮੁਤਾਬਕ WhatsApp ਫੋਟੋਆਂ ਭੇਜੋ',
  'Send WhatsApp photo to MDG': 'MDG ਨੂੰ WhatsApp ਫੋਟੋ ਭੇਜੋ',
  'Darpan feedback': 'Darpan ਫੀਡਬੈਕ',
  'IndianOil declarations': 'IndianOil ਦੀਆਂ ਡਿਕਲੇਰੇਸ਼ਨਾਂ',
  'How Dealer Kavach works': 'Dealer Kavach ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
  'Getting started with Dealer Kavach': 'Dealer Kavach ਸ਼ੁਰੂ ਕਰਨਾ',
  'Kavach photos': 'Kavach ਦੀਆਂ ਫੋਟੋਆਂ',
  'What Kavach is': 'Kavach ਕੀ ਹੈ',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: ਨੋਜ਼ਲ ਮੈਨ ਜੋੜੋ',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: ਗ਼ਲਤ ਜਾਂ ਭੁੱਲਿਆ ਹੋਇਆ PIN (Pump ਐਪ)',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: ਪੈਟਰੋਲ ਪੰਪ ਦਾ ਲਿੰਕ, ਪਹਿਲੀ ਵਾਰ',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: ਆਪਣਾ ਖਾਤਾ, ਬਿੱਲ ਅਤੇ ਹਰ ਫਿਲ ਵੇਖੋ',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: ਮੈਨੇਜਰ ਅਤੇ ਟਰੱਕ ਜੋੜੋ',
  'With MDG Services': 'MDG Services ਦੇ ਨਾਲ',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ, ਅਤੇ ਪੋਰਟਲ ਹਾਲੇ ਵੀ "ORDER NOT EXECUTED" ਕਹਿ ਰਿਹਾ ਹੈ।',
  'Keep insulation mat in panel room': 'ਇਨਸੂਲੇਸ਼ਨ ਮੈਟ ਪੈਨਲ ਰੂਮ ਵਿੱਚ ਰੱਖੋ',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'ਮਾਲਕ ਲਈ: Menu ਵਿੱਚ Phones ਖੋਲ੍ਹੋ, ਪਹਿਲੀ ਵਾਰ ਆਪਣਾ ਨੰਬਰ ਪੱਕਾ ਕਰੋ, ਨਵੇਂ ਵਿਅਕਤੀ ਨੂੰ WhatsApp \'ਤੇ ਚਾਰ ਕਦਮ ਭੇਜੋ, ਕੋਡ ਸਿਰਫ਼ ਉਸੇ ਨੂੰ ਦਿਓ। ਜੁੜੇ ਹੋਏ ਫ਼ੋਨ \'ਤੇ "PIN not entered yet" ਦਿਖਦਾ ਹੈ, ਅਤੇ ਗੁਆਚਿਆ ਫ਼ੋਨ ਬੰਦ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ਇਨਸੂਲੇਸ਼ਨ ਮੈਟ ਇਲੈਕਟ੍ਰੀਕਲ ਪੈਨਲ ਦੇ ਸਾਹਮਣੇ ਪਿਆ ਹੈ। ਫੋਟੋ ਵਿੱਚ ਮੈਟ ਅਤੇ ਪੈਨਲ ਦਿਸਦੇ ਹਨ।',
  'HIGH SPEED DIESEL': 'ਹਾਈ ਸਪੀਡ ਡੀਜ਼ਲ',
  'MOTOR SPIRIT': 'ਮੋਟਰ ਸਪਿਰਿਟ',
  '1 ITEM NOT CLEAR': '1 ਆਈਟਮ ਸਾਫ਼ ਨਹੀਂ ਹੈ',
  '{0} ITEMS NOT CLEAR': '{0} ਆਈਟਮਾਂ ਸਾਫ਼ ਨਹੀਂ ਹਨ',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} ਲਈ {expected} ਵਿੱਚੋਂ {recorded} ਜਾਂਚ ਦਰਜ ਹਨ।',
  '{kl} KL in all': 'ਕੁੱਲ {kl} KL',
  'IndianOil reference ': 'IndianOil ਦਾ ਹਵਾਲਾ ਨੰਬਰ',
  'by {day}': '{day} ਤੱਕ',
  'IndianOil holds {n} for you': 'IndianOil ਕੋਲ ਤੁਹਾਡੇ {n} ਹਨ',
  'Read from the IndianOil portal: {when}': 'IndianOil ਦੇ ਪੋਰਟਲ ਤੋਂ ਪੜ੍ਹਿਆ ਗਿਆ: {when}',
  'total short {total}, claim short {claim}': 'ਕੁੱਲ ਘਾਟ {total}, ਕਲੇਮ ਘਾਟ {claim}',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ਐਪ ਦੀ ਝਲਕ',
  'Five wrong PINs': 'ਪੰਜ ਗ਼ਲਤ PIN',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'ਬਿੱਲ ਕਿਸ ਲਈ ਹੈ, ਇੱਕ ਲਿੰਕ ਅਤੇ ਇੱਕ ਮਨਜ਼ੂਰੀ, ਫਿਰ ਹਰ ਮਹੀਨੇ ਉਸੇ ਤਾਰੀਖ਼ ਨੂੰ; ਰਸੀਦ ਅਤੇ GST ਇਨਵੌਇਸ ਐਪ ਵਿੱਚ; Autopay ਕਦੇ ਵੀ ਬੰਦ ਕਰੋ; ਜੇ ਤੁਸੀਂ ਸੰਤੁਸ਼ਟ ਨਹੀਂ ਹੋ ਤਾਂ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੂਰੇ ਪੈਸੇ ਵਾਪਸ ਮਿਲਦੇ ਹਨ',
  'Not happy: the first month back in full': 'ਸੰਤੁਸ਼ਟ ਨਹੀਂ: ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੂਰੇ ਪੈਸੇ ਵਾਪਸ',
  '{n} day': '{n} ਦਿਨ',
  '{n} days': '{n} ਦਿਨ',
  '{n} nozzle': '{n} ਨੋਜ਼ਲ',
  '{n} nozzles': '{n} ਨੋਜ਼ਲ',
  '{n} point': '{n} ਪੁਆਇੰਟ',
  '{n} points': '{n} ਪੁਆਇੰਟ',
  '{n} min': '{n} ਮਿੰਟ',
  '{n} s': '{n} ਸਕਿੰਟ',
  'morning {time}': 'ਸਵੇਰ {time}',
  'afternoon {time}': 'ਦੁਪਹਿਰ {time}',
  'evening {time}': 'ਸ਼ਾਮ {time}',
  'night {time}': 'ਰਾਤ {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} ਲਈ (ਹਰੇਕ {each})',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}':
    'ਸਬਸਿਡੀ ਦਾ ਦਾਅਵਾ ਦਾਖ਼ਲ ਕੀਤਾ ਗਿਆ {fmtRs}, {fmtNozzles}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'ਲੋਡ ਪਲਾਨ ਤੋਂ ਸੁਝਾਅ ({planDay}){n2}: {linesText}',
  'How many KL of {en}?': '{en} ਦੇ ਕਿੰਨੇ KL?',
  'MDG guideline {GUIDELINE_REF}': 'MDG ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ {GUIDELINE_REF}',
  'IndianOil reference {ref}': 'IndianOil ਦਾ ਹਵਾਲਾ ਨੰਬਰ {ref}',
  'That is: {fuels}': 'ਮਤਲਬ: {fuels}',
  ', for {when}': ', {when} ਲਈ',
  'A full tanker': 'ਪੂਰਾ ਟੈਂਕਰ',
  'Half a tanker': 'ਅੱਧਾ ਟੈਂਕਰ',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (ਤੁਹਾਡੇ ਆਮ {klText} KL ਦੇ ਟੈਂਕਰ ਮੁਤਾਬਕ)',
  '{a} or {b}': '{a} ਜਾਂ {b}',
  '{klText} KL for which fuel — {n2}?': '{klText} KL ਕਿਹੜੇ ਬਾਲਣ ਲਈ — {n2}?',
  '{no} has a tanker{n2} ({what}){checked}': '{no} ਕੋਲ ਇੱਕ ਟੈਂਕਰ ਹੈ{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    "ਅਸੀਂ ਤੁਹਾਡੀ ਹਾਂ ਤੋਂ ਅੱਧੇ ਘੰਟੇ ਬਾਅਦ ਤੱਕ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਰਹਾਂਗੇ ਅਤੇ ਤੁਹਾਨੂੰ ਇੱਥੇ ਦੱਸਾਂਗੇ। ਜੇ ਜ਼ਰੂਰੀ ਹੈ ਤਾਂ ਤੁਸੀਂ ਆਪ ਪੋਰਟਲ 'ਤੇ ਦੇ ਸਕਦੇ ਹੋ — ਫਿਰ ਸਾਨੂੰ ਇੱਥੇ ਦੱਸੋ, ਤਾਂ ਜੋ ਇਹ ਦੋ ਵਾਰ ਨਾ ਲੱਗੇ।",
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਦੀਆਂ ਆਖ਼ਰੀ {0} ਐਂਟਰੀਆਂ ਜੋ ਨਾ ਬਾਲਣ ਸਨ, ਨਾ ਤੁਹਾਡੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ।',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'ਤੁਹਾਡੇ ਖਾਤੇ ਦੀ ਆਖ਼ਰੀ {0} ਐਂਟਰੀ ਜੋ ਨਾ ਬਾਲਣ ਸੀ, ਨਾ ਤੁਹਾਡੀ ਜਮ੍ਹਾਂ ਰਕਮ ਅਤੇ ਨਾ ਹੀ ਤੁਹਾਡੇ ਕਾਰਡ ਦੀ ਵਿਕਰੀ।',
  'Reference: {ref}.': 'ਹਵਾਲਾ ਨੰਬਰ: {ref}।',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG ਨੇ "{titleEn}" ਉੱਤੇ ਇਹ ਵੇਖਿਆ:\n{note}',
  'Order a tanker today': 'ਅੱਜ ਟੈਂਕਰ ਦਾ ਆਰਡਰ ਕਰੋ',
  'Order {0} tankers today': 'ਅੱਜ {0} ਟੈਂਕਰਾਂ ਦਾ ਆਰਡਰ ਕਰੋ',
  '{fuels} is running out': '{fuels} ਮੁੱਕਣ ਵਾਲਾ ਹੈ',
  '{fuels} are running out': '{fuels} ਮੁੱਕਣ ਵਾਲੇ ਹਨ',
  '{a} and {b}': '{a} ਅਤੇ {b}',
  '{a}, {b} and {c}': '{a}, {b} ਅਤੇ {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} ਅਤੇ {d}',
  'the depot is closed on {days}': '{days} ਨੂੰ ਡਿਪੂ ਬੰਦ ਹੈ',
  '{0} windows missed': '{0} ਵਿੰਡੋ ਛੁੱਟ ਗਈਆਂ',
  '{0} window missed': '{0} ਵਿੰਡੋ ਛੁੱਟ ਗਈ',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} ਵਿੱਚੋਂ {nozzlesIncluded} ਨੋਜ਼ਲ ਲਈ (ਹਰੇਕ {each})',
  '{fmtNum} rupees': '{fmtNum} ਰੁਪਏ',
  'People present {present}.': 'ਹਾਜ਼ਰ ਲੋਕ {present}।',
  'Head count short {short}.': 'ਗਿਣਤੀ ਵਿੱਚ {short} ਦੀ ਕਮੀ ਰਹੀ।',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} ਦਾ {name} {when}।',
  'Until {fmtDay}': '{fmtDay} ਤੱਕ',
  'and {more} more paper': 'ਅਤੇ {more} ਹੋਰ ਕਾਗਜ਼',
  'and {more} more papers': 'ਅਤੇ {more} ਹੋਰ ਕਾਗਜ਼ਾਤ',
  'and {moreCount} more': 'ਅਤੇ {moreCount} ਹੋਰ',
  'Tank Hisaab': 'ਟੈਂਕ ਦਾ ਹਿਸਾਬ',
  'See tank hisaab': 'ਟੈਂਕ ਦਾ ਹਿਸਾਬ ਦੇਖੋ',
  'The fuel adds up': 'ਤੇਲ ਦਾ ਹਿਸਾਬ ਪੂਰਾ ਹੈ',
  '{n} more than it should be': 'ਹਿਸਾਬ ਤੋਂ {n} ਵੱਧ',
  'On this much sale, a loss of up to {n} is normal.': "ਇੰਨੀ ਵਿਕਰੀ 'ਤੇ {n} ਤੱਕ ਦੀ ਘਾਟ ਆਮ ਗੱਲ ਹੈ।",
  'Was in the tank': 'ਟੈਂਕ ਵਿੱਚ ਸੀ',
  'Came by tanker': 'ਟੈਂਕਰ ਤੋਂ ਆਇਆ',
  'Sold from the nozzles': 'ਨੋਜ਼ਲ ਤੋਂ ਵਿਕਿਆ',
  'Should be left': 'ਇੰਨਾ ਬਚਣਾ ਚਾਹੀਦਾ ਸੀ',
  'Was left': 'ਇੰਨਾ ਬਚਿਆ',
  'What is left in the tank matches the sum.': 'ਟੈਂਕ ਵਿੱਚ ਬਚਿਆ ਤੇਲ ਹਿਸਾਬ ਨਾਲ ਮਿਲਦਾ ਹੈ।',
  'The tank has less fuel than it should.': 'ਟੈਂਕ ਵਿੱਚ ਹਿਸਾਬ ਤੋਂ ਘੱਟ ਤੇਲ ਹੈ।',
  'The tank has more fuel than it should.': 'ਟੈਂਕ ਵਿੱਚ ਹਿਸਾਬ ਤੋਂ ਵੱਧ ਤੇਲ ਹੈ।',
  'Net difference': 'ਕੁੱਲ ਫ਼ਰਕ',
  'Within normal loss (up to {n})': 'ਆਮ ਘਾਟ ਦੇ ਅੰਦਰ ({n} ਤੱਕ)',
  'Normal loss is up to {n}': '{n} ਤੱਕ ਦੀ ਘਾਟ ਆਮ ਗੱਲ ਹੈ',
  'This much extra is normal': 'ਇੰਨਾ ਵੱਧ ਹੋਣਾ ਆਮ ਗੱਲ ਹੈ',
  'More than is normal': 'ਆਮ ਤੋਂ ਵੱਧ ਹੈ',
  'What was actually left?': 'ਅਸਲ ਵਿੱਚ ਕਿੰਨਾ ਬਚਿਆ?',
  'Should be left (calculated)': 'ਬਚਣਾ ਚਾਹੀਦਾ ਸੀ (ਹਿਸਾਬ ਨਾਲ)',
  'Actually left (dip)': 'ਅਸਲ ਵਿੱਚ ਬਚਿਆ (ਡਿਪ)',
  Difference: 'ਫ਼ਰਕ',
  'Your tanks': 'ਤੁਹਾਡੇ ਟੈਂਕ',
  'Adds up': 'ਹਿਸਾਬ ਪੂਰਾ',
  Extra: 'ਵੱਧ',
  '{n} tankers': '{n} ਟੈਂਕਰ',
  'Tankers and nozzles': 'ਟੈਂਕਰ ਅਤੇ ਨੋਜ਼ਲ',
  'How Tank Hisaab works': 'ਟੈਂਕ ਦਾ ਹਿਸਾਬ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ',
  'From one low point of the tank to the next': 'ਟੈਂਕ ਵਿੱਚ ਤੇਲ ਘਟਣ ਤੋਂ ਅਗਲੀ ਵਾਰ ਘਟਣ ਤੱਕ',
  'Was in the tank + tanker invoices − nozzle sales':
    'ਟੈਂਕ ਵਿੱਚ ਸੀ + ਟੈਂਕਰ ਦਾ ਇਨਵੌਇਸ − ਨੋਜ਼ਲ ਦੀ ਵਿਕਰੀ',
  'That is what should be left': 'ਇੰਨਾ ਤੇਲ ਬਚਣਾ ਚਾਹੀਦਾ ਸੀ',
  'We match it with the dip and show the difference': 'ਡਿਪ ਨਾਲ ਮਿਲਾ ਕੇ ਫ਼ਰਕ ਦੱਸਦੇ ਹਾਂ',
  'Fuel used to test the nozzles is not counted as sold.':
    'ਨੋਜ਼ਲ ਟੈਸਟਿੰਗ ਦਾ ਤੇਲ ਵਿਕਰੀ ਵਿੱਚ ਨਹੀਂ ਗਿਣਿਆ।',
  'Why it matters': 'ਇਹ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ਟੈਂਕਰ 50 ਤੋਂ 100 ਲੀਟਰ ਘੱਟ ਆਵੇ ਤਾਂ ਭਰੇ ਟੈਂਕ ਵਿੱਚ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ, ਅਤੇ ਇਹੀ ਘਾਟ ਜੁੜਦੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਰੋਜ਼ IRAS ਤੋਂ ਪੂਰਾ ਹਿਸਾਬ ਮਿਲਾਉਂਦੇ ਹਾਂ, ਤੁਹਾਨੂੰ ਕੁਝ ਨਹੀਂ ਕਰਨਾ।',
  'Choose other dates': 'ਹੋਰ ਤਾਰੀਖ਼ ਚੁਣੋ',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ਟੈਂਕ {tank}: ਇਸਦੀ ਗੇਜ IRAS ਵਿੱਚ ਰੀਡਿੰਗ ਨਹੀਂ ਦੇ ਰਹੀ, ਇਸ ਲਈ ਤੇਲ ਦਾ ਹਿਸਾਬ ਨਹੀਂ ਮਿਲ ਸਕਦਾ।',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ਟੈਂਕ {tank}: ਇੱਕ ਟੈਂਕਰ ਦਾ ਇਨਵੌਇਸ IRAS ਵਿੱਚ ਨਹੀਂ ਭਰਿਆ। ਉੱਥੇ ਭਰ ਕੇ ਫਿਰ ਪੁੱਛ ਲਓ।',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ਟੈਂਕ {tank}: IRAS ਵਿੱਚ ਇਸਦੇ ਨਵੇਂ ਅੰਕੜੇ ਆਪਸ ਵਿੱਚ ਨਹੀਂ ਮਿਲ ਰਹੇ, ਇਸ ਲਈ ਅਸੀਂ ਨਹੀਂ ਭੇਜੇ।',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ਟੈਂਕ {tank}: ਇਸਦੀ ਕੁਝ ਤਾਜ਼ਾ ਵਿਕਰੀ ਸ਼ਾਇਦ ਹਾਲੇ IRAS ਵਿੱਚ ਨਹੀਂ ਪਹੁੰਚੀ। ਕੱਲ੍ਹ ਫਿਰ ਪੁੱਛ ਲਓ।',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ਟੈਂਕ {tank}: ਹਾਲੇ ਹਿਸਾਬ ਨਹੀਂ ਬਣਿਆ। ਟੈਂਕ {litres} L ਤੋਂ ਹੇਠਾਂ ਜਾਵੇ, ਭਰੇ ਅਤੇ ਫਿਰ ਹੇਠਾਂ ਜਾਵੇ, ਤਾਂ ਬਣੇਗਾ।',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    "ਇਹ ਸਭ ਤੋਂ ਨਵਾਂ ਹਿਸਾਬ ਹੈ, ਹੁਣੇ IRAS ਦੇਖ ਕੇ ਬਣਾਇਆ ਹੈ। ਟੈਂਕ ਫਿਰ ਖਾਲੀ ਹੋਣ 'ਤੇ ਇਸਦਾ ਅਗਲਾ ਹਿਸਾਬ ਬਣੇਗਾ।",
  'We checked IRAS just now. There is no result to send yet.':
    'ਅਸੀਂ ਹੁਣੇ IRAS ਵਿੱਚ ਦੇਖਿਆ। ਭੇਜਣ ਵਾਲਾ ਕੋਈ ਹਿਸਾਬ ਹਾਲੇ ਨਹੀਂ ਬਣਿਆ।',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    "IRAS ਵਿੱਚ ਤੁਹਾਡੇ ਪੰਪ 'ਤੇ ਟੈਂਕ {tank} ਨਹੀਂ ਦਿਸ ਰਿਹਾ। ਟੈਂਕ ਦਾ ਨੰਬਰ ਇੱਕ ਵਾਰ ਦੇਖ ਲਓ।",
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ਹੁਣ ਠੀਕ ਤਰ੍ਹਾਂ ਨਹੀਂ ਖੁੱਲ੍ਹ ਰਿਹਾ, ਇਸ ਲਈ ਟੈਂਕ ਦਾ ਹਿਸਾਬ ਨਹੀਂ ਮਿਲਾ ਸਕੇ। 10-15 ਮਿੰਟ ਬਾਅਦ ਫਿਰ ਪੁੱਛ ਲਓ।',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS ਨੇ ਤੁਹਾਡਾ ਲੌਗਇਨ ਨਹੀਂ ਮੰਨਿਆ, ਇਸ ਲਈ ਟੈਂਕ ਦਾ ਹਿਸਾਬ ਨਹੀਂ ਮਿਲਾ ਸਕੇ। ਅਸੀਂ ਦੇਖ ਕੇ ਇੱਥੇ ਹੀ ਦੱਸਦੇ ਹਾਂ।',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    "ਅੱਜ IRAS 'ਤੇ ਤੁਹਾਡੇ ਟੈਂਕ ਬਹੁਤ ਵਾਰ ਦੇਖ ਚੁੱਕੇ ਹਾਂ। ਕੱਲ੍ਹ ਫਿਰ ਪੁੱਛ ਲਓ।",
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'ਅਸੀਂ ਹਾਲੇ IRAS ਤੋਂ ਤੁਹਾਡੇ ਪੰਪ ਦਾ ਪਿਛਲਾ ਮਹੀਨਾ ਪੜ੍ਹ ਰਹੇ ਹਾਂ। ਇੱਕ ਘੰਟੇ ਬਾਅਦ ਫਿਰ ਪੁੱਛ ਲਓ।',
  'Tankers in between': 'ਵਿਚਕਾਰ ਆਏ ਟੈਂਕਰ',
  'Sold from each nozzle': 'ਹਰ ਨੋਜ਼ਲ ਦੀ ਵਿਕਰੀ',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'ਇਹ ਤੇਲ ਜਾਂ ਤਾਂ ਟੈਂਕਰ ਵਿੱਚ ਘੱਟ ਆਇਆ, ਜਾਂ ਉਸ ਤੋਂ ਬਾਅਦ ਘਟਿਆ। ਅਗਲਾ ਟੈਂਕਰ ਖਾਲੀ ਕਰਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਡਿੱਪ ਜ਼ਰੂਰ ਲਓ।',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ਇਹ ਉਦੋਂ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਕੋਈ ਨੋਜ਼ਲ ਮੀਟਰ ਤੋਂ ਘੱਟ ਤੇਲ ਦੇ ਰਹੀ ਹੋਵੇ, ਜਾਂ ਟੈਂਕਰ ਵਿੱਚ ਤੇਲ ਵੱਧ ਆਇਆ ਹੋਵੇ। ਨੋਜ਼ਲ ਨੂੰ 5 ਲੀਟਰ ਦੇ ਮਾਪ ਨਾਲ ਜਾਂਚ ਲਓ।',
  'Tank {t}: the fuel adds up': 'ਟੈਂਕ {t}: ਹਿਸਾਬ ਪੂਰਾ ਹੈ',
  'Tank {t}: {n} short': 'ਟੈਂਕ {t}: {n} ਘੱਟ',
  'Tank {t}: {n} extra': 'ਟੈਂਕ {t}: {n} ਵੱਧ',
  'This is more than the normal loss. Please look at the report.':
    'ਇਹ ਆਮ ਘਾਟ ਤੋਂ ਵੱਧ ਹੈ। ਰਿਪੋਰਟ ਦੇਖ ਲਓ।',
  'Please get the nozzles checked. The report has the details.':
    'ਨੋਜ਼ਲ ਦੀ ਜਾਂਚ ਕਰਵਾ ਲਓ। ਰਿਪੋਰਟ ਵਿੱਚ ਪੂਰੀ ਜਾਣਕਾਰੀ ਹੈ।',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ਟੈਂਕ {tank} ({fuel}) ਦਾ ਹਿਸਾਬ ਮਿਲਾ ਲਿਆ ਹੈ। {litres} ਲੀਟਰ ਤੇਲ ਘੱਟ ਨਿਕਲਿਆ ਹੈ। ਰਿਪੋਰਟ ਦੇਖ ਲਓ।',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ਟੈਂਕ {tank} ({fuel}) ਦਾ ਹਿਸਾਬ ਮਿਲਾ ਲਿਆ ਹੈ। ਹਿਸਾਬ ਤੋਂ {litres} ਲੀਟਰ ਤੇਲ ਵੱਧ ਹੈ। ਰਿਪੋਰਟ ਦੇਖ ਲਓ।',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ਟੈਂਕ {tank} ({fuel}) ਦਾ ਹਿਸਾਬ ਮਿਲਾ ਲਿਆ ਹੈ। ਤੇਲ ਪੂਰਾ ਹੈ, ਕੋਈ ਘਾਟ ਨਹੀਂ ਹੈ।',
  'Please check the date once more': 'ਕਿਰਪਾ ਕਰਕੇ ਤਾਰੀਖ਼ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the fuel once more': 'ਕਿਰਪਾ ਕਰਕੇ ਤੇਲ ਦੀ ਕਿਸਮ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the quantity once more': 'ਕਿਰਪਾ ਕਰਕੇ ਮਾਤਰਾ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the tanker once more': 'ਕਿਰਪਾ ਕਰਕੇ ਟੈਂਕਰ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the split load once more': 'ਕਿਰਪਾ ਕਰਕੇ ਵੰਡਿਆ ਹੋਇਆ ਲੋਡ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the pump once more': 'ਕਿਰਪਾ ਕਰਕੇ ਪੈਟਰੋਲ ਪੰਪ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'Please check the order once more': 'ਕਿਰਪਾ ਕਰਕੇ ਆਰਡਰ ਇੱਕ ਵਾਰ ਹੋਰ ਜਾਂਚੋ',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'ਪਿਛਲੀ ਕ੍ਰੈਡਿਟ ਰਿਪੋਰਟ ({when}) ਵਿੱਚ {left} ਬਚੇ ਸਨ; ਇਹ ਆਰਡਰ ਘੱਟੋ-ਘੱਟ {cost} ਦਾ ਹੈ — ਇਹ ਤਾਂ ਹੀ ਪਾਸ ਹੋਵੇਗਾ ਜੇ ਪੈਸੇ ਮੌਜੂਦ ਹੋਣਗੇ',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'ਪਿਛਲੀ ਕ੍ਰੈਡਿਟ ਰਿਪੋਰਟ ({when}) ਤੋਂ ਬਾਅਦ {used} ਦੇ ਆਰਡਰ ਦਿੱਤੇ ਜਾ ਚੁੱਕੇ ਹਨ — ਹੁਣ ਲਗਭਗ {left} ਬਚੇ ਹਨ; ਇਹ ਆਰਡਰ ਘੱਟੋ-ਘੱਟ {cost} ਦਾ ਹੈ — ਇਹ ਤਾਂ ਹੀ ਪਾਸ ਹੋਵੇਗਾ ਜੇ ਪੈਸੇ ਮੌਜੂਦ ਹੋਣਗੇ',
  'Credit lifted — try again': 'ਕ੍ਰੈਡਿਟ ਖੁੱਲ੍ਹ ਗਿਆ ਹੈ — ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  'Money is in — try again': 'ਪੈਸੇ ਜਮ੍ਹਾਂ ਹੋ ਗਏ ਹਨ — ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  'The portal did not take the order — IndianOil is holding your credit.':
    'ਪੋਰਟਲ ਨੇ ਆਰਡਰ ਨਹੀਂ ਲਿਆ — IndianOil ਨੇ ਤੁਹਾਡਾ ਕ੍ਰੈਡਿਟ ਰੋਕਿਆ ਹੋਇਆ ਹੈ।',
  'Get the review done with your sales officer, then try again.':
    'ਆਪਣੇ ਸੇਲਜ਼ ਅਫ਼ਸਰ ਤੋਂ ਰਿਵਿਊ ਕਰਾਓ, ਫਿਰ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
};
