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
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'ਅਸੀਂ ਤੁਹਾਡੀ ਕ੍ਰੈਡਿਟ ਅਤੇ DOD ਰਿਪੋਰਟ ਹੁਣੇ ਨਹੀਂ ਬਣਾ ਸਕੇ। ਅਸੀਂ ਇਸ ਨੂੰ ਵੇਖ ਰਹੇ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ 10-15 ਮਿੰਟਾਂ ਬਾਅਦ ਦੁਬਾਰਾ ਪੁੱਛੋ।',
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
    'ਅਸੀਂ ਹੁਣੇ ਤੁਹਾਡਾ ਬਿੱਲ ਦੁਬਾਰਾ ਨਹੀਂ ਭੇਜ ਸਕੇ। ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਫਿਰ ਕਹੋ, ਜਾਂ ਉੱਪਰ ਬਿੱਲ ਵਾਲੀ ਪੱਟੀ ਉੱਤੇ "Send again" ਦਬਾਓ।',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ਬਿੱਲ ਦੁਬਾਰਾ ਲੈਣ ਲਈ, ਉੱਪਰ ਬਿੱਲ ਵਾਲੀ ਪੱਟੀ ਉੱਤੇ "Send again" ਦਬਾਓ।',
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
    'ਤੁਸੀਂ ਕਿਹੜਾ ਪਾਸਵਰਡ ਬਦਲਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਹੇਠਾਂ ਚੁਣੋ — ਫਿਰ ਉੱਥੇ ਨਵਾਂ ਪਾਸਵਰਡ ਲਿਖੋ, ਜਾਂ "Forgot password?" ਦਬਾਓ।',
  'Which password to change': 'ਕਿਹੜਾ ਪਾਸਵਰਡ ਬਦਲਣਾ ਹੈ',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'ਕੀ ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਵੀ ਹੈ? ਜੇ ਹਾਂ, ਤਾਂ ਸਾਨੂੰ ਤੁਹਾਡਾ IndianOil Partners ਲੌਗਇਨ ਵੀ ਚਾਹੀਦਾ ਹੈ। ਹੇਠਾਂ ਹਾਂ ਜਾਂ ਨਹੀਂ ਦਬਾਓ।',
  'Do you also own a tanker?': 'ਕੀ ਤੁਹਾਡਾ ਆਪਣਾ ਟੈਂਕਰ ਵੀ ਹੈ?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ਰੀਸੈੱਟ ਵਿਚਾਲੇ ਹੀ ਰੁਕ ਗਿਆ। ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ Forgot password ਦੁਬਾਰਾ ਦਬਾਓ।',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil ਨੇ ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਮਿਆਦ ਪੁੱਗਿਆ ਕਰ ਦਿੱਤਾ ਹੈ (ਇਹ ਹਰ ਕੁਝ ਮਹੀਨਿਆਂ ਬਾਅਦ ਨਵਾਂ ਪਾਸਵਰਡ ਮੰਗਦਾ ਹੈ)। ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾ ਲਿਆ ਹੈ, ਤਾਂ ਉਹ ਹੇਠਾਂ ਲਿਖੋ। ਜੇ ਨਹੀਂ, ਤਾਂ "Forgot password?" ਦਬਾਓ — SDMS ਵਿੱਚ ਰਜਿਸਟਰ ਮੋਬਾਈਲ ਉੱਤੇ ਇੱਕ OTP ਆਵੇਗਾ; OTP ਅਤੇ ਆਪਣਾ ਨਵਾਂ ਪਾਸਵਰਡ ਇੱਥੇ ਲਿਖੋ, ਬਾਕੀ ਅਸੀਂ ਕਰ ਲਵਾਂਗੇ।',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'ਤੁਹਾਡਾ SDMS ਪਾਸਵਰਡ ਹੁਣ ਨਹੀਂ ਚੱਲ ਰਿਹਾ — ਹੋ ਸਕਦਾ ਹੈ ਇਹ ਬਦਲਿਆ ਗਿਆ ਹੋਵੇ। ਨਵਾਂ ਪਾਸਵਰਡ ਹੇਠਾਂ ਲਿਖੋ, ਜਾਂ OTP ਨਾਲ ਨਵਾਂ ਬਣਾਉਣ ਲਈ "Forgot password?" ਦਬਾਓ।',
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
};
