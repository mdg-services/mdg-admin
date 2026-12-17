/**
 * Words overlay for 'kn': exact English text -> the text written for that language (ADR 0062). Tier 1 only (the daily server texts).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'valid till': 'ಮಾನ್ಯತೆ ಇರುವ ದಿನಾಂಕ',
  "We've told the owners; the order is placed only after an owner says yes.":
    'ನಾವು ಮಾಲೀಕರಿಗೆ ತಿಳಿಸಿದ್ದೇವೆ; ಮಾಲೀಕರು ಹೌದು ಎಂದ ನಂತರವೇ ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತದೆ.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'ಮಾಲೀಕರಿಗೆ ಈಗಾಗಲೇ ತಿಳಿಸಲಾಗಿದೆ; ಮಾಲೀಕರು ಹೌದು ಎಂದ ನಂತರವೇ ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತದೆ.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'ನಿಮ್ಮ ಒಂದು ಆರ್ಡರ್ ಈಗ ನಿಮ್ಮ "ಹೌದು" ಗಾಗಿ ಕಾಯುತ್ತಿದೆ — ಇದನ್ನು ಅದಕ್ಕೆ ಸೇರಿಸಿಲ್ಲ. ಮೊದಲು ಅದನ್ನು ಮುಗಿಸಿ; ಮ್ಯಾನೇಜರ್ ಆರ್ಡರ್ ಕೂಡ ಬೇಕಿದ್ದರೆ, ಅದರ ನಂತರ ಇಂಧನ, KL ಮತ್ತು ದಿನವನ್ನು ಬರೆಯಿರಿ.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'ನಿಮ್ಮ ಒಂದು ಆರ್ಡರ್ ಈಗಾಗಲೇ ತಯಾರಾಗುತ್ತಿದೆ — ಇದನ್ನು ಅದಕ್ಕೆ ಸೇರಿಸಿಲ್ಲ. ಆ ಆರ್ಡರ್‌ಗೆ ಸೇರಿಸಲು ಇಂಧನ ಮತ್ತು KL ಬರೆಯಿರಿ; ಬೇರೆ ಆರ್ಡರ್ ಬೇಕಿದ್ದರೆ ಹಾಗೆ ಹೇಳಿ.',
  'To order it, write the fuel, the KL and the day.':
    'ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಲು ಇಂಧನ, KL ಮತ್ತು ದಿನವನ್ನು ಬರೆಯಿರಿ.',
  "We'll check this and reply right here.": 'ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'ನಾವು ಈಗ ಸ್ವಲ್ಪ ಬ್ಯುಸಿ ಇದ್ದೇವೆ. ನೀವು ಕೇಳಿದ್ದೆಲ್ಲವೂ ನಮಗೆ ತಲುಪಿದೆ — ನಾವು ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'ನಮಸ್ಕಾರ! ನಿಮಗೆ ಏನು ಬೇಕು — ರಿಪೋರ್ಟ್, ಸಾಂದ್ರತೆ, ಸಿಬ್ಬಂದಿ ಪಾಯಿಂಟ್‌ಗಳು ಅಥವಾ ದಾಖಲೆ?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    '{date} ರ ಡೈಲಿ ಸೇಲ್ಸ್ ರಿಪೋರ್ಟ್ ಅನ್ನು ನಾವು ಕಳುಹಿಸಿದ್ದೇವೆ. ನಮ್ಮ ಸಂದೇಶದಲ್ಲಿರುವ ಬಟನ್ ಅದನ್ನು ತೆರೆಯುತ್ತದೆ.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} ರ ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ, ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ಅದು ಮುಗಿದ ಮೇಲೆ ಇಲ್ಲೇ ಕಳುಹಿಸುತ್ತೇವೆ.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} ರ ರಿಪೋರ್ಟ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} ರ ರಿಪೋರ್ಟ್ ಅನ್ನು ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ. ಅದು ಮುಗಿದ ತಕ್ಷಣ ಸರಿಪಡಿಸಿದ ರಿಪೋರ್ಟ್ ಅನ್ನು ಇಲ್ಲೇ ಕಳುಹಿಸುತ್ತೇವೆ.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} ರ ರಿಪೋರ್ಟ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ನಮ್ಮ ಬಳಿ ಇರುವ ಹೊಸ ರಿಪೋರ್ಟ್ {have} ರದ್ದು, ಅದನ್ನು ನಾವು ಈಗಾಗಲೇ ಕಳುಹಿಸಿದ್ದೇವೆ — ನಮ್ಮ ಸಂದೇಶದಲ್ಲಿರುವ ಬಟನ್ ಅದನ್ನು ತೆರೆಯುತ್ತದೆ.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} ರ ರಿಪೋರ್ಟ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ನಮ್ಮ ಬಳಿ ಇರುವ ಇತ್ತೀಚಿನ ರಿಪೋರ್ಟ್ {have} ರದ್ದು, ಅದನ್ನು ನಾವು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} ರ ರಿಪೋರ್ಟ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ನಮ್ಮ ಬಳಿ ಇರುವ ಇತ್ತೀಚಿನ ರಿಪೋರ್ಟ್ {have} ರದ್ದು, ಮತ್ತು ಅದನ್ನು ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ.',
  'Sending the report for {date} again.': '{date} ರ ರಿಪೋರ್ಟ್ ಅನ್ನು ಮತ್ತೆ ಕಳುಹಿಸುತ್ತಿದ್ದೇವೆ.',
  'The density register page for {date} has reached us.':
    '{date} ರ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ ನಮಗೆ ತಲುಪಿದೆ.',
  "The density register page for {date} hasn't reached us.":
    '{date} ರ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ ನಮಗೆ ತಲುಪಿಲ್ಲ.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} ರ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ ನಮಗೆ ತಲುಪಿಲ್ಲ. ಆ ದಿನದ ಪುಟದ ಫೋಟೋವನ್ನು ಇಲ್ಲೇ ಕಳುಹಿಸಿ.',
  'The most recent density register page we have is for {date}.':
    'ನಮ್ಮ ಬಳಿ ಇರುವ ಇತ್ತೀಚಿನ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ {date} ರದ್ದು.',
  'No density register page has reached us yet.':
    'ಯಾವುದೇ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ ಇನ್ನೂ ನಮಗೆ ತಲುಪಿಲ್ಲ.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} ರಂದು {expected} ಪರಿಶೀಲನೆಗಳಲ್ಲಿ {recorded} ದಾಖಲಾಗಿವೆ. {window} ರ ಪರಿಶೀಲನೆ ಈಗ ತೆರೆದಿದೆ.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} ಕ್ಕೆ ನಮ್ಮ ಬಳಿ ಇನ್ನೂ ಏನೂ ದಾಖಲಾಗಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'Your outlet’s {field}: {value}': 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ {field}: {value} — {expiry} ರವರೆಗೆ ಮಾನ್ಯ.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ {field}: {value} — ಅದು {expiry} ರಂದು ಮುಗಿದಿದೆ.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'ನಿಮ್ಮ {field} ಇನ್ನೂ ನಮ್ಮ ಬಳಿ ಇಲ್ಲ. ನಮಗೆ ತಿಳಿಸಿ, ನಾವು ಸೇರಿಸುತ್ತೇವೆ.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ವಿವರಗಳು ನಮ್ಮ ಬಳಿ ಇವೆ: {items}. ನಿಮಗೆ ಯಾವುದು ಬೇಕು ಎಂದು ತಿಳಿಸಿ.',
  'No outlet details are recorded with us yet.': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ವಿವರಗಳು ಇನ್ನೂ ನಮ್ಮ ಬಳಿ ದಾಖಲಾಗಿಲ್ಲ.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'ಇವು ಇನ್ನೂ ಬಾಕಿ ಇವೆ: {items}. ಪೂರ್ಣ ಪಟ್ಟಿ ಮತ್ತು ಫೋಟೋಗಳನ್ನು ಎಲ್ಲಿಗೆ ಕಳುಹಿಸಬೇಕು ಎಂಬುದು ಕೆಳಗಿರುವ Kavach ಬಟನ್ ಅಡಿಯಲ್ಲಿದೆ.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ಈಗ ನಿಮ್ಮ ಕಡೆಯಿಂದ ಏನೂ ಬಾಕಿ ಇಲ್ಲ. MDG ಇನ್ನೂ ಪರಿಶೀಲಿಸುತ್ತಿರುವುದು ಕೆಳಗಿರುವ Kavach ಬಟನ್ ಅಡಿಯಲ್ಲಿ ಕಾಣುತ್ತದೆ.',
  '{name} is marked on leave for {date}.': '{date} ಕ್ಕೆ {name} ಅವರನ್ನು ರಜೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.',
  '{name} is not marked on leave for {date}.': '{date} ಕ್ಕೆ {name} ಅವರನ್ನು ರಜೆ ಎಂದು ಗುರುತಿಸಿಲ್ಲ.',
  'Points were last submitted for {date} — {points} points.':
    'ಕೊನೆಯ ಬಾರಿ ಪಾಯಿಂಟ್‌ಗಳನ್ನು {date} ಕ್ಕೆ ಸಲ್ಲಿಸಲಾಗಿದೆ — {points} ಪಾಯಿಂಟ್‌ಗಳು.',
  'No points have been submitted yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ.',
  'These services are running for your outlet: {services}':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಈ ಸೇವೆಗಳು ನಡೆಯುತ್ತಿವೆ: {services}',
  'No services are running for your outlet at the moment.':
    'ಸದ್ಯಕ್ಕೆ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಯಾವುದೇ ಸೇವೆ ನಡೆಯುತ್ತಿಲ್ಲ.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ನಡೆಯುತ್ತಿಲ್ಲ. ನಡೆಯುತ್ತಿರುವವು ಇವು: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ನಡೆಯುತ್ತಿಲ್ಲ, ಮತ್ತು ಬೇರೆ ಯಾವುದೇ ಸೇವೆಯೂ ನಡೆಯುತ್ತಿಲ್ಲ.',
  'The last work logged was on {date} — {service}.':
    'ಕೊನೆಯ ಕೆಲಸ {date} ರಂದು ದಾಖಲಾಗಿದೆ — {service}.',
  'No work has been logged yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಕೆಲಸ ದಾಖಲಾಗಿಲ್ಲ.',
  'We need these papers from you: {items}': 'ನಮಗೆ ನಿಮ್ಮಿಂದ ಈ ದಾಖಲೆಗಳು ಬೇಕು: {items}',
  'No papers are outstanding right now.': 'ಈಗ ಯಾವುದೇ ದಾಖಲೆ ಬಾಕಿ ಇಲ್ಲ.',
  'These papers of yours are on our file: {items}': 'ನಿಮ್ಮ ಈ ದಾಖಲೆಗಳು ನಮ್ಮ ಬಳಿ ಇವೆ: {items}',
  'None of your papers are on our file yet.': 'ನಿಮ್ಮ ಯಾವ ದಾಖಲೆಯೂ ಇನ್ನೂ ನಮ್ಮ ಬಳಿ ಇಲ್ಲ.',
  'These papers are running out: {items}': 'ಈ ದಾಖಲೆಗಳ ಅವಧಿ ಮುಗಿಯುತ್ತಾ ಬರುತ್ತಿದೆ: {items}',
  'Your {paper} — it expired on {expiry}.': 'ನಿಮ್ಮ {paper} — ಅದು {expiry} ರಂದು ಮುಗಿದಿದೆ.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'ನಿಮ್ಮ {paper} ನಮ್ಮ ಬಳಿ ಇದೆ. ಅದಕ್ಕೆ ಯಾವುದೇ ಮಾನ್ಯತೆಯ ದಿನಾಂಕ ದಾಖಲಾಗಿಲ್ಲ.',
  'Sending your {paper}.': 'ನಿಮ್ಮ {paper} ಕಳುಹಿಸುತ್ತಿದ್ದೇವೆ.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'ನಿಮ್ಮ {paper} ಕಳುಹಿಸುತ್ತಿದ್ದೇವೆ. ಅದು ಈಗ ಮಾನ್ಯತೆಯಲ್ಲಿ ಇಲ್ಲ — {validity}.',
  "We'll check the rest and reply right here.": 'ನಾವು ಉಳಿದದ್ದನ್ನು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ಈಗ ನಿಮ್ಮಿಂದ ಯಾವುದೂ ಬಾಕಿ ಇಲ್ಲ — ಉಳಿದಿರುವುದು ನಮ್ಮ ಕಡೆ.',
  'We need these from you: {items}': 'ನಮಗೆ ನಿಮ್ಮಿಂದ ಇವು ಬೇಕು: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'ನಿಮ್ಮ ಕಡೆಯಿಂದ ಏನೂ ಬಾಕಿ ಇಲ್ಲ. ಇವು ನಮ್ಮ ಬಳಿ ಇವೆ ಮತ್ತು ನಾವು ಅವನ್ನು ನೋಡುತ್ತಿದ್ದೇವೆ: {items}',
  "You're welcome. Anything else, just say so here.": 'ಪರವಾಗಿಲ್ಲ. ಇನ್ನೇನಾದರೂ ಬೇಕಿದ್ದರೆ ಇಲ್ಲೇ ಹೇಳಿ.',
  'All good here, thank you! What would you like to check about your outlet?':
    'ಇಲ್ಲಿ ಎಲ್ಲವೂ ಚೆನ್ನಾಗಿದೆ, ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಬಗ್ಗೆ ಏನನ್ನು ಪರಿಶೀಲಿಸಬೇಕು?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ಆ ಅಂಕಿ ಅಂಶವನ್ನು ನಾವು ಚಾಟ್ ಮೂಲಕ ನೀಡಲಾಗುವುದಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "Right — we'll take this up and reply right here.":
    'ಸರಿ — ನಾವು ಇದನ್ನು ಕೈಗೆತ್ತಿಕೊಂಡು ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "Got what you sent. We'll take a look and reply right here.":
    'ನೀವು ಕಳುಹಿಸಿದ್ದು ನಮಗೆ ಸಿಕ್ಕಿದೆ. ನಾವು ನೋಡಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ಈ ವಾಯ್ಸ್ ನೋಟ್ ನಮಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ರೆಕಾರ್ಡ್ ಮಾಡಿ, ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲೇ ಟೈಪ್ ಮಾಡಿ.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'ಈ ವಾಯ್ಸ್ ನೋಟ್ ನಮಗೆ ತುಂಬಾ ಉದ್ದವಾಗಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕದನ್ನು ಕಳುಹಿಸಿ, ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲೇ ಟೈಪ್ ಮಾಡಿ.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ಈ ವಾಯ್ಸ್ ನೋಟ್ ನಮಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ನಾವು ಪರಿಶೀಲಿಸುತ್ತೇವೆ — ಅಥವಾ ನೀವು ಇಲ್ಲೇ ಟೈಪ್ ಮಾಡಬಹುದು.',
  "This one needs a proper look from us — we'll reply right here.":
    'ಇದನ್ನು ನಾವು ಸರಿಯಾಗಿ ನೋಡಬೇಕು — ನಾವು ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'ಇದಕ್ಕೆ ಉತ್ತರಿಸುವ ಮೊದಲು ನಮಗೆ ಖಚಿತವಾಗಬೇಕು — ನಾವು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  'We will see this in the morning and reply right here.':
    'ನಾವು ಇದನ್ನು ಬೆಳಿಗ್ಗೆ ನೋಡಿ ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ಇದು ನಮಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು ನೋಡುತ್ತಿದ್ದೇವೆ. ನಾವು ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'ನಾವು ನಿಮ್ಮ ಸ್ವಂತ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ದಾಖಲೆಗಳನ್ನು ಮಾತ್ರ ನೋಡಬಹುದು. ಇದು ಬೇರೆ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಬಗ್ಗೆ ಆಗಿದ್ದರೆ, ಇಲ್ಲೇ ನಮಗೆ ತಿಳಿಸಿ.',
  "Tell us the name and we'll check it for you.": 'ಹೆಸರನ್ನು ಹೇಳಿ, ನಾವು ನಿಮಗಾಗಿ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} ರ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ ಸಿಕ್ಕಿದೆ ಮತ್ತು ಅದು ದಾಖಲೆಯಲ್ಲಿದೆ. ನಾವು ನೋಡುತ್ತೇವೆ.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ಫೋಟೋ ಸಿಕ್ಕಿದೆ. ಹಲವು ವಿಷಯಗಳು ಬಾಕಿ ಇವೆ — {items} — ಆದ್ದರಿಂದ ಇದು ಯಾವುದಕ್ಕೆ ಎಂದು ನಮಗೆ ಖಚಿತವಿಲ್ಲ. ಯಾವುದಕ್ಕೆ ಎಂದು ತಿಳಿಸಲು ನಮ್ಮ ಸಂದೇಶದಲ್ಲಿರುವ “ಫೋಟೋ ಕಳುಹಿಸಿ” ಒತ್ತಿ. ನಾವು ಇದನ್ನೂ ನೋಡುತ್ತೇವೆ.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ಫೋಟೋ ಸಿಕ್ಕಿದೆ, ನಮ್ಮ ಬಳಿ ಇದೆ. ಈಗ ನಿಮ್ಮ ಕಡೆಯಿಂದ ಏನೂ ಬಾಕಿ ಇಲ್ಲ, ಆದರೂ ನಾವು ಇದನ್ನು ನೋಡುತ್ತೇವೆ.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ಫೋಟೋ ಸಿಕ್ಕಿದೆ, ನಾವು ನೋಡುತ್ತೇವೆ. ಆದರೆ ನಿಮ್ಮ ಆರ್ಡರ್ ಇನ್ನೂ ಪೂರ್ಣವಾಗಿಲ್ಲ — ದಯವಿಟ್ಟು ಮೇಲಿನ ನಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಇಲ್ಲೇ ಉತ್ತರಿಸಿ.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ಫೋಟೋ ಸಿಕ್ಕಿದೆ, ನಾವು ನೋಡುತ್ತೇವೆ. ಆದರೆ ನಿಮ್ಮ ಆರ್ಡರ್ ಇನ್ನೂ ಪೂರ್ಣವಾಗಿಲ್ಲ — ಕೆಳಗಿನ ನಮ್ಮ ಪ್ರಶ್ನೆಗೆ ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಇಲ್ಲೇ ಟೈಪ್ ಮಾಡಿ.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ಫೋಟೋ ಸಿಕ್ಕಿದೆ, ನಮ್ಮ ಬಳಿ ಇದೆ, ಆದರೆ ಆ ದಿನದ ರಿಜಿಸ್ಟರ್‌ಗೆ ಅದನ್ನು ಸೇರಿಸಲು ಆಗಲಿಲ್ಲ. ನಾವು ಅದನ್ನು ಸರಿಪಡಿಸುತ್ತೇವೆ.',
  Autopay: 'ಆಟೋಪೇ',
  'Autopay is on': 'ಆಟೋಪೇ ಆನ್ ಆಗಿದೆ',
  'Autopay stopped': 'ಆಟೋಪೇ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  'Autopay did not go through': 'ಆಟೋಪೇ ಆಗಲಿಲ್ಲ',
  'Autopay has ended': 'ಆಟೋಪೇ ಮುಗಿದಿದೆ',
  'We will refund your first month. Our team will call you about it.':
    'ನಾವು ನಿಮ್ಮ ಮೊದಲ ತಿಂಗಳ ಹಣವನ್ನು ಮರುಪಾವತಿ ಮಾಡುತ್ತೇವೆ. ನಮ್ಮ ತಂಡ ಈ ಬಗ್ಗೆ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.',
  'Refund done': 'ಮರುಪಾವತಿ ಆಗಿದೆ',
  'Payment date moved': 'ಪಾವತಿ ದಿನಾಂಕ ಬದಲಾಗಿದೆ',
  'Payment received': 'ಪಾವತಿ ಬಂದಿದೆ',
  'Got it, thank you. Anything else you wanted to ask?': 'ಸರಿ, ಧನ್ಯವಾದಗಳು. ಇನ್ನೇನಾದರೂ ಕೇಳಬೇಕೇ?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'ಆಯ್ತು — MDG ತಂಡದವರು ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ. ನಾವು ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 9 ರವರೆಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ.',
  'We have finished this.': 'ನಾವು ಇದನ್ನು ಮುಗಿಸಿದ್ದೇವೆ.',
  'New message': 'ಹೊಸ ಸಂದೇಶ',
  'You have a new message': 'ನಿಮಗೆ ಹೊಸ ಸಂದೇಶ ಬಂದಿದೆ',
  '🎤 Voice message': '🎤 ಧ್ವನಿ ಸಂದೇಶ',
  '📷 Photo': '📷 ಫೋಟೋ',
  '🎬 Video': '🎬 ವಿಡಿಯೋ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'ಕ್ಷಮಿಸಿ, ಇದಕ್ಕೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯುತ್ತಿದೆ. ನಾವು ಇದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೇವೆ, ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'Tap “Send photo” below.': 'ಕೆಳಗಿನ “ಫೋಟೋ ಕಳುಹಿಸಿ” ಅನ್ನು ಒತ್ತಿ.',
  'Tap “Send photo” below, or choose a file.':
    'ಕೆಳಗಿನ “ಫೋಟೋ ಕಳುಹಿಸಿ” ಅನ್ನು ಒತ್ತಿ, ಅಥವಾ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
  'We could not open that file. Please send a photo or PDF.':
    'ಆ ಫೈಲ್ ಅನ್ನು ನಮಗೆ ತೆರೆಯಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋಟೋ ಅಥವಾ PDF ಕಳುಹಿಸಿ.',
  'We could not open that file. Please send a photo.':
    'ಆ ಫೈಲ್ ಅನ್ನು ನಮಗೆ ತೆರೆಯಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'We already have one for this and are checking it.':
    'ಇದಕ್ಕೆ ಈಗಾಗಲೇ ನಮ್ಮ ಬಳಿ ಒಂದಿದೆ, ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'We could not record this photo. We will look at it.':
    'ಈ ಫೋಟೋವನ್ನು ನಮಗೆ ದಾಖಲಿಸಲು ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ನೋಡುತ್ತೇವೆ.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. ನಾವು ಒಮ್ಮೆ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಕಳುಹಿಸುತ್ತೇವೆ.',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ರಿಪೋರ್ಟ್ ಅನ್ನು ಈಗ ತಯಾರಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil ಪೋರ್ಟಲ್ ನಿಮಗೆ ಯಾವುದೇ ಬಾಕಿ ತೋರಿಸುತ್ತಿಲ್ಲ.',
  "This month's earlier sales": 'ಈ ತಿಂಗಳ ಹಿಂದಿನ ಮಾರಾಟ',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'ತಿಂಗಳು ಬದಲಾಗಿದೆ — ಈಗ ಒಟ್ಟು ಮೊತ್ತವು ಇಡೀ ತಿಂಗಳನ್ನು ಒಳಗೊಂಡಿದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ತುಂಬಲು ಏನೂ ಇಲ್ಲ.',
  'Yes, this is right': 'ಹೌದು, ಇದು ಸರಿಯಾಗಿದೆ',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'ಈ ತಿಂಗಳ ಒಟ್ಟು ಮೊತ್ತದಲ್ಲಿ ನಮ್ಮ ಮೊದಲ ರಿಪೋರ್ಟ್‌ಗಿಂತ ಮೊದಲಿನ ದಿನಗಳು ಸೇರಿಲ್ಲ. ದಯವಿಟ್ಟು ಆ ಮೊತ್ತವನ್ನು ಕೆಳಗೆ ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಿಂದ ತುಂಬಿ.',
  "Fill in this month's earlier sales": 'ಈ ತಿಂಗಳ ಹಿಂದಿನ ಮಾರಾಟವನ್ನು ತುಂಬಿ',
  'The report you asked for.': 'ನೀವು ಕೇಳಿದ ರಿಪೋರ್ಟ್.',
  'Fuel purchase invoice': 'ಇಂಧನ ಖರೀದಿ ಇನ್ವಾಯ್ಸ್',
  'Deposit from the dealer': 'ಡೀಲರ್‌ನಿಂದ ಜಮಾ',
  'Fleet card sales settled': 'ಫ್ಲೀಟ್ ಕಾರ್ಡ್ ಮಾರಾಟ ಇತ್ಯರ್ಥವಾಗಿದೆ',
  'Commission paid to the dealer': 'ಡೀಲರ್‌ಗೆ ಪಾವತಿಸಿದ ಕಮಿಷನ್',
  'Interest charged on the outstanding': 'ಬಾಕಿ ಮೊತ್ತದ ಮೇಲೆ ವಿಧಿಸಿದ ಬಡ್ಡಿ',
  'Charge on the account': 'ಖಾತೆಗೆ ವಿಧಿಸಿದ ಶುಲ್ಕ',
  'Loan / EMI recovery': 'ಸಾಲ / EMI ವಸೂಲಿ',
  'Entry posted on the wrong side': 'ತಪ್ಪು ಕಡೆ ದಾಖಲಾದ ಎಂಟ್ರಿ',
  'Unrecognised ledger entry': 'ಗುರುತಿಸಲಾಗದ ಲೆಡ್ಜರ್ ಎಂಟ್ರಿ',
  'Outstanding does not match the portal': 'ಬಾಕಿ ಮೊತ್ತ ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
  Diesel: 'ಡೀಸೆಲ್',
  Petrol: 'ಪೆಟ್ರೋಲ್',
  'Pump details': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ವಿವರಗಳು',
  'A few things about your pump. Fill them once; you can change them later.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಬಗ್ಗೆ ಕೆಲವು ವಿಷಯಗಳು. ಒಮ್ಮೆ ತುಂಬಿ; ನಂತರ ಬದಲಾಯಿಸಬಹುದು.',
  "Please fill in your pump's details — it takes a minute.":
    'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ವಿವರಗಳನ್ನು ತುಂಬಿ — ಒಂದು ನಿಮಿಷ ಸಾಕು.',
  'Fill in your pump details': 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ವಿವರಗಳನ್ನು ತುಂಬಿ',
  'Which state is your petrol pump in?': 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಯಾವ ರಾಜ್ಯದಲ್ಲಿದೆ?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'ಬ್ಯಾಂಕ್ ರಜೆಗಳು ರಾಜ್ಯದಿಂದ ರಾಜ್ಯಕ್ಕೆ ಬೇರೆ ಬೇರೆ ಇರುತ್ತವೆ. ಇದರಿಂದ ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಬಾಕಿ ದಿನಾಂಕಗಳು ಸರಿಯಾಗಿರುತ್ತವೆ.',
  email: 'ಇಮೇಲ್',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'ನಿಮ್ಮ ಬಿಲ್ ಅನ್ನು ಈಗ ಮತ್ತೆ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಕೇಳಿ, ಅಥವಾ ಮೇಲಿರುವ ಬಿಲ್ ಪಟ್ಟಿಯಲ್ಲಿ "ಮತ್ತೆ ಕಳುಹಿಸಿ" ಒತ್ತಿ.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ಬಿಲ್ ಮತ್ತೆ ಪಡೆಯಲು, ಮೇಲಿರುವ ಬಿಲ್ ಪಟ್ಟಿಯಲ್ಲಿ "ಮತ್ತೆ ಕಳುಹಿಸಿ" ಒತ್ತಿ.',
  'Complete payment': 'ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach ಗೆ ಸ್ವಾಗತ! ಇದು MDG ತಂಡದೊಂದಿಗೆ ನಿಮ್ಮ ನೇರ ಚಾಟ್ — ಏನು ಬೇಕಾದರೂ ಇಲ್ಲಿ ಕೇಳಿ. ಆ್ಯಪ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂಬುದರ ಬಗ್ಗೆ ಕೆಳಗೆ ಒಂದು ಚಿಕ್ಕ ವಿಡಿಯೋ ಇದೆ. ನಿಮ್ಮ ಪಾರ್ಟ್ನರ್ ಅನ್ನು ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರನ್ನಾಗಿ ಹೇಗೆ ಸೇರಿಸಬೇಕು ಎಂಬುದನ್ನೂ ಅದು ತೋರಿಸುತ್ತದೆ, ಆಗ ನಾವು ಕೇಳುವುದನ್ನು ನೀವಿಬ್ಬರಲ್ಲಿ ಯಾರಾದರೂ ತುಂಬಬಹುದು. ಶುರುಮಾಡಲು, ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಯಾವ ಕಂಪನಿಯದು ಎಂದು ನಮಗೆ ತಿಳಿಸಿ.',
  'First step: pick your company below.': 'ಮೊದಲ ಹಂತ: ಕೆಳಗೆ ನಿಮ್ಮ ಕಂಪನಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'ಬಿಲ್ ಯಾವ ಹೆಸರು ಮತ್ತು ವಿಳಾಸದಲ್ಲಿ ಮಾಡಬೇಕು? ಬೇಕಿದ್ದರೆ GST ಸಂಖ್ಯೆ ಸೇರಿಸಿ, ಇಲ್ಲದಿದ್ದರೆ ಬಿಡಿ.',
  'Your bill has been sent.': 'ನಿಮ್ಮ ಬಿಲ್ ಕಳುಹಿಸಲಾಗಿದೆ.',
  'We have received your payment, thank you!': 'ನಿಮ್ಮ ಪಾವತಿ ನಮಗೆ ಬಂದಿದೆ, ಧನ್ಯವಾದಗಳು!',
  'Thank you! We are now getting your services ready to start.':
    'ಧನ್ಯವಾದಗಳು! ಈಗ ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ಆರಂಭಕ್ಕೆ ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ.',
  'We helped you get started in the app.': 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಶುರುಮಾಡಲು ನಾವು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಿದ್ದೇವೆ.',
  "We chose your pump's company for you.": 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಕಂಪನಿಯನ್ನು ನಾವೇ ಆಯ್ಕೆಮಾಡಿದ್ದೇವೆ.',
  'We filled in your bill details for you.': 'ನಿಮ್ಮ ಬಿಲ್ ವಿವರಗಳನ್ನು ನಾವೇ ತುಂಬಿದ್ದೇವೆ.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'ನಿಮ್ಮ ಸೇವೆಗಳು ಆರಂಭವಾಗಿವೆ. ಮೊದಲ ದಿನಗಳಲ್ಲಿ ನಮ್ಮ ತಂಡ ಎಲ್ಲದರ ಮೇಲೆ ಹತ್ತಿರದಿಂದ ಗಮನವಿಡುತ್ತದೆ.',
  "Your pump's company": 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಕಂಪನಿ',
  'Bill name and address': 'ಬಿಲ್‌ನ ಹೆಸರು ಮತ್ತು ವಿಳಾಸ',
  'Your bill': 'ನಿಮ್ಮ ಬಿಲ್',
  'Getting your services ready': 'ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ',
  'We helped you get started': 'ನಾವು ನಿಮಗೆ ಶುರುಮಾಡಲು ಸಹಾಯ ಮಾಡಿದ್ದೇವೆ',
  'We chose your company': 'ನಾವು ನಿಮ್ಮ ಕಂಪನಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿದ್ದೇವೆ',
  'We filled in your bill details': 'ನಿಮ್ಮ ಬಿಲ್ ವಿವರಗಳನ್ನು ನಾವು ತುಂಬಿದ್ದೇವೆ',
  'Your services have started': 'ನಿಮ್ಮ ಸೇವೆಗಳು ಆರಂಭವಾಗಿವೆ',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಯಾವ ಕಂಪನಿಯದು ಎಂದು ತಿಳಿಸಿ. ಈ ಚಾಟ್‌ನಲ್ಲಿ ಕಂಪನಿ ಕಾರ್ಡ್ ತೆರೆದು ಅದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಇಲ್ಲಿ ಕೇಳಿ.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'ನಿಮ್ಮ ಬಿಲ್‌ನ ಹೆಸರು ಮತ್ತು ವಿಳಾಸ ಇನ್ನೂ ಬಾಕಿ ಇದೆ. ಈ ಚಾಟ್‌ನಲ್ಲಿರುವ ಬಿಲ್ ಕಾರ್ಡ್ ತೆರೆದು ತುಂಬಿ. ಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಇಲ್ಲೇ ಕೇಳಿ.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಲಾಗಿನ್‌ಗಳು ಇನ್ನೂ ಬಾಕಿ ಇವೆ. ಈ ಚಾಟ್‌ನಲ್ಲಿರುವ ಲಾಗಿನ್ ಬಾಕ್ಸ್ ತೆರೆದು ಸೇರಿಸಿ. ಏನಾದರೂ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಇಲ್ಲೇ ಕೇಳಿ.',
  'Add your portal logins': 'ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಲಾಗಿನ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'ಯಾವ ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಬೇಕು? ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ — ನಂತರ ಅಲ್ಲಿ ಹೊಸದನ್ನು ಟೈಪ್ ಮಾಡಿ, ಅಥವಾ "ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?" ಒತ್ತಿ.',
  'Which password to change': 'ಯಾವ ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಬೇಕು',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'ನಿಮ್ಮ ಬಳಿ ಟ್ಯಾಂಕರ್ ಕೂಡ ಇದೆಯೇ? ಇದ್ದರೆ, ನಮಗೆ ನಿಮ್ಮ IndianOil Partners ಲಾಗಿನ್ ಕೂಡ ಬೇಕು. ಕೆಳಗೆ ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
  'Do you also own a tanker?': 'ನಿಮ್ಮ ಬಳಿ ಟ್ಯಾಂಕರ್ ಕೂಡ ಇದೆಯೇ?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ರೀಸೆಟ್ ಅರ್ಧಕ್ಕೇ ನಿಂತುಹೋಯಿತು. ಮತ್ತೆ ಮೊದಲಿನಿಂದ ಶುರು ಮಾಡಲು Forgot password ಒತ್ತಿ.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಇನ್ನು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ — ಅದು ಬದಲಾಗಿರಬಹುದು. ಹೊಸದನ್ನು ಕೆಳಗೆ ಬರೆಯಿರಿ, ಅಥವಾ OTP ಮೂಲಕ ಹೊಸದನ್ನು ಹೊಂದಿಸಲು "ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?" ಒತ್ತಿ.',
  'Your SDMS password has expired': 'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಅವಧಿ ಮುಗಿದಿದೆ',
  'Your SDMS password is not working': 'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Your SDMS password has expired, we need a new one':
    'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಅವಧಿ ಮುಗಿದಿದೆ, ನಮಗೆ ಹೊಸದು ಬೇಕು',
  'Your SDMS password is not working, we need a new one':
    'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ, ನಮಗೆ ಹೊಸದು ಬೇಕು',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'ನಿಮ್ಮ ಹೊಸ IRAS ಪಾಸ್ವರ್ಡ್ IndianOil ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲಾಗಿದೆ ಮತ್ತು ನಾವು ಅದನ್ನು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ. ನಿಮ್ಮ ರಿಪೋರ್ಟ್‌ಗಳು ಸ್ವಲ್ಪ ಹೊತ್ತಿನಲ್ಲೇ ಮತ್ತೆ ಬರಲು ಶುರುವಾಗುತ್ತವೆ.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'ನಿಮ್ಮ ಹೊಸ IRAS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ. ಬದಲಾವಣೆಯನ್ನು IndianOil ವೆಬ್‌ಸೈಟ್ ಸ್ಪಷ್ಟವಾಗಿ ಖಚಿತಪಡಿಸಲಿಲ್ಲ — ಮುಂದಿನ ಬಾರಿ ನಿಮ್ಮ ರಿಪೋರ್ಟ್‌ಗಳು ಬರುವಾಗ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ, ಅದು ಕೆಲಸ ಮಾಡದಿದ್ದರೆ Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'ನಿಮ್ಮ ಹೊಸ Old SDMS ಪಾಸ್ವರ್ಡ್ IndianOil ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲಾಗಿದೆ ಮತ್ತು ನಾವು ಅದನ್ನು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'ನಿಮ್ಮ ಹೊಸ Old SDMS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ. ಬದಲಾವಣೆಯನ್ನು IndianOil ವೆಬ್‌ಸೈಟ್ ಸ್ಪಷ್ಟವಾಗಿ ಖಚಿತಪಡಿಸಲಿಲ್ಲ — ಅದು ಕೆಲಸ ಮಾಡದಿದ್ದರೆ Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'ನಿಮ್ಮ ಹೊಸ SDMS ಪಾಸ್ವರ್ಡ್ IndianOil ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲಾಗಿದೆ ಮತ್ತು ನಾವು ಅದನ್ನು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ. ನಿಮ್ಮ ಸೇವೆಗಳು ಸ್ವಲ್ಪ ಹೊತ್ತಿನಲ್ಲೇ ಮತ್ತೆ ನಡೆಯುತ್ತವೆ.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'ನಿಮ್ಮ ಹೊಸ SDMS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿಕೊಂಡಿದ್ದೇವೆ. ಬದಲಾವಣೆಯನ್ನು IndianOil ವೆಬ್‌ಸೈಟ್ ಖಚಿತಪಡಿಸಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಮುಂದಿನ ಬಾರಿ ನಿಮ್ಮ ಸೇವೆಗಳು ನಡೆಯುವಾಗ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
  'We saved your new IRAS password': 'ನಿಮ್ಮ ಹೊಸ IRAS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿದ್ದೇವೆ',
  'We saved your new Old SDMS password': 'ನಿಮ್ಮ ಹೊಸ Old SDMS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿದ್ದೇವೆ',
  'We saved your new SDMS password': 'ನಿಮ್ಮ ಹೊಸ SDMS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ನಾವು ಉಳಿಸಿದ್ದೇವೆ',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil ವೆಬ್‌ಸೈಟ್ ರೀಸೆಟ್‌ಗೆ ಆ ಯೂಸರ್ ಐಡಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಿಲ್ಲ. ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ IRAS ಯೂಸರ್ ಐಡಿ ಟೈಪ್ ಮಾಡಿ, ನಂತರ Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ಈ IRAS ಲಾಗಿನ್‌ಗೆ IndianOil ನಲ್ಲಿ ಯಾವುದೇ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ದಾಖಲಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ OTP ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಅದನ್ನು ಸೇರಿಸಲು ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಆಫೀಸರ್‌ಗೆ ಹೇಳಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ನಮಗೂ ತಿಳಿಸಲಾಗಿದೆ.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil ವೆಬ್‌ಸೈಟ್ ರೀಸೆಟ್‌ಗೆ ಆ ಯೂಸರ್ ಐಡಿಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಿಲ್ಲ. ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ Old SDMS ಯೂಸರ್ ಐಡಿ ಟೈಪ್ ಮಾಡಿ, ನಂತರ Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'ಈ ಲಾಗಿನ್‌ಗೆ IndianOil ನಲ್ಲಿ ಯಾವುದೇ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ದಾಖಲಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ OTP ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಅದನ್ನು ಸೇರಿಸಲು ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಆಫೀಸರ್‌ಗೆ ಹೇಳಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ನಮಗೂ ತಿಳಿಸಲಾಗಿದೆ.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'ಈ OTP ಯ ಸಮಯ ಮುಗಿದಿದೆ. ಹೊಸದನ್ನು ಪಡೆಯಲು Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil ವೆಬ್‌ಸೈಟ್ OTP ಫಾರ್ಮ್ ಅನ್ನು ಮುಚ್ಚಿತು. ಹೊಸ OTP ಪಡೆಯಲು Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  'Stopped: the new password was saved in the box instead.':
    'ನಿಲ್ಲಿಸಲಾಗಿದೆ: ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಬದಲಿಗೆ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ SDMS ಲಾಗಿನ್‌ಗೆ IndianOil ನಲ್ಲಿ ಯಾವುದೇ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ದಾಖಲಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ OTP ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಅದನ್ನು ಸೇರಿಸಲು ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಆಫೀಸರ್‌ಗೆ ಹೇಳಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ನಮಗೂ ತಿಳಿಸಲಾಗಿದೆ.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil ವೆಬ್‌ಸೈಟ್ ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ SAP ಕೋಡ್ ಅನ್ನು ರೀಸೆಟ್‌ಗೆ ಒಪ್ಪಲಿಲ್ಲ. ನಮಗೆ ತಿಳಿಸಲಾಗಿದೆ, ನಾವು ಇದನ್ನು ಸರಿಪಡಿಸುತ್ತೇವೆ.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil ವೆಬ್‌ಸೈಟ್ ಈಗ ಸರಿಯಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ Forgot password ಮತ್ತೆ ಒತ್ತಿ.',
  'The reset could not start just now. Please try again in a minute.':
    'ರೀಸೆಟ್ ಈಗ ಶುರುವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಒಂದು ನಿಮಿಷದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'Last inspection report (HPCL)': 'ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್ (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ತಪಾಸಣೆಯ ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಮೀಟರ್ ಹಾಗೂ ಟ್ಯಾಂಕ್ ರೀಡಿಂಗ್‌ಗಳಿರುವ ರಿಪೋರ್ಟ್ ಪುಟದ ಸ್ಪಷ್ಟ ಫೋಟೋ ಕಳುಹಿಸಿ. ಹಲವು ಪುಟಗಳಿದ್ದರೆ, ಪ್ರತಿಯೊಂದರ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'A reminder: please send a photo of your last inspection report.':
    'ನೆನಪಿಸುತ್ತಿದ್ದೇವೆ: ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Please send a photo of your last inspection report.':
    'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ಈಗ ಸರಿಯಾಗಿ ತೆರೆಯುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಸ್ಟಾಕ್ ನೋಡಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ದಯವಿಟ್ಟು 10-15 ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS ನಿಮ್ಮ ಲಾಗಿನ್ ಅನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಸ್ಟಾಕ್ ನೋಡಲು ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'ಕಳೆದ 24 ಗಂಟೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳ ಯಾವುದೇ ರೀಡಿಂಗ್ IRAS ನಲ್ಲಿ ಇಲ್ಲ. ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಆಟೋಮೇಶನ್ (FCC) IRAS ಗೆ ಡೇಟಾ ಕಳುಹಿಸುತ್ತಿಲ್ಲ ಎಂದು ತೋರುತ್ತದೆ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ಇಂದು ನಾವು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸ್ಟಾಕ್ ಅನ್ನು ಈಗಾಗಲೇ ಹಲವು ಬಾರಿ ಪರಿಶೀಲಿಸಿದ್ದೇವೆ, ಆದ್ದರಿಂದ ಇಂದು ಮತ್ತೆ ಪರಿಶೀಲಿಸಲು ಆಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಾಳೆ ಮತ್ತೆ ಕೇಳಿ.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    '{t} ಕ್ಕೆ IRAS ತೋರಿಸಿದಂತೆ ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿರುವ ಸ್ಟಾಕ್ ಇದು:',
  Tank: 'ಟ್ಯಾಂಕ್',
  water: 'ನೀರು',
  'no reading': 'ರೀಡಿಂಗ್ ಇಲ್ಲ',
  total: 'ಒಟ್ಟು',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಇದು IRAS ನಲ್ಲಿರುವ ಕೊನೆಯ ರೀಡಿಂಗ್. ಅದರ ನಂತರ ಹೊಸ ರೀಡಿಂಗ್ ಬಂದಿಲ್ಲ.',
  'A DU OTP acknowledgement is waiting': 'DU OTP ಅಕ್ನಾಲೆಜ್‌ಮೆಂಟ್ ಕಾಯುತ್ತಿದೆ',
  'Send the mock drill report': 'ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಕಳುಹಿಸಿ',
  'Send 2 washroom photos': '2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋ ಕಳುಹಿಸಿ',
  'Confirm your fuel order': 'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ದೃಢಪಡಿಸಿ',
  'Reply “yes” in the chat': 'ಚಾಟ್‌ನಲ್ಲಿ “ಹೌದು” ಎಂದು ಉತ್ತರಿಸಿ',
  'MDG needs a photo from you': 'MDG ಗೆ ನಿಮ್ಮಿಂದ ಒಂದು ಫೋಟೋ ಬೇಕು',
  'Sign the letter and send it back': 'ಪತ್ರಕ್ಕೆ ಸಹಿ ಮಾಡಿ ಹಿಂದೆ ಕಳುಹಿಸಿ',
  'Choose your oil company': 'ನಿಮ್ಮ ಆಯಿಲ್ ಕಂಪನಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  'Fill in your billing details': 'ನಿಮ್ಮ ಬಿಲ್ಲಿಂಗ್ ವಿವರಗಳನ್ನು ತುಂಬಿ',
  'See your bill': 'ನಿಮ್ಮ ಬಿಲ್ ನೋಡಿ',
  'Give your portal logins': 'ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಲಾಗಿನ್‌ಗಳನ್ನು ಕೊಡಿ',
  'One step of your setup is waiting for you': 'ನಿಮ್ಮ ಸೆಟಪ್‌ನ ಒಂದು ಹಂತ ನಿಮಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  Invoice: 'ಇನ್ವಾಯ್ಸ್',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಚಲನ್ (TT Acknowledgement) ಅನ್ನು ನಮಗೆ ಈಗ ತುಂಬಲು ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — ನಾವು ಚಲನ್ (TT Acknowledgement) ಅನ್ನು ತುಂಬಿದ್ದೇವೆ, ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು ಅತ್ಯುತ್ತಮ ಎಂದು ನಮೂದಿಸಿದ್ದೇವೆ. ಪ್ರತಿ ಟ್ಯಾಂಕರ್‌ನ ರಸೀದಿ ಈ ಚಾಟ್‌ಗೆ ಬರುತ್ತಿದೆ.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ಈ ಚಲನ್ ಅನ್ನು ನಮಗೆ ಇನ್ನೂ ತುಂಬಲು ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'ಉಳಿದ ಚಲನ್‌ಗಳನ್ನು ನಮಗೆ ಇನ್ನೂ ತುಂಬಲು ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  "Invoice {n} was not in the portal's list.": 'ಇನ್ವಾಯ್ಸ್ {n} ಪೋರ್ಟಲ್‌ನ ಪಟ್ಟಿಯಲ್ಲಿ ಇರಲಿಲ್ಲ.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'ನೀವು ಕೇಳಿದ ಚಲನ್‌ಗಳನ್ನು ಈಗಾಗಲೇ ತುಂಬಲಾಗಿದೆ. ತುಂಬಲು ಏನೂ ಉಳಿದಿಲ್ಲ.',
  'No unfilled challan was found on the portal.': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ತುಂಬದ ಯಾವುದೇ ಚಲನ್ ಕಂಡುಬಂದಿಲ್ಲ.',
  'STOCK VARIATION': 'ಸ್ಟಾಕ್ ವೇರಿಯೇಶನ್',
  'Stock check — what to do': 'ಸ್ಟಾಕ್ ಪರಿಶೀಲನೆ — ಏನು ಮಾಡಬೇಕು',
  'DAILY SALES REPORT': 'ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್',
  'Yesterday and today': 'ನಿನ್ನೆ ಮತ್ತು ಇಂದಿನ ಲೆಕ್ಕ',
  'CURRENT DATE AND TIME': 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ',
  'BUSINESS DATE': 'ರಿಪೋರ್ಟ್ ದಿನಾಂಕ',
  'The evaporation allowance applies to a shortage only':
    'ಆವಿಯಾಗುವಿಕೆ ಭತ್ಯೆ ಕೊರತೆಗೆ ಮಾತ್ರ ಅನ್ವಯವಾಗುತ್ತದೆ',
  'Stock is fine': 'ಸ್ಟಾಕ್ ಸರಿಯಾಗಿದೆ',
  'WITHIN PERMISSIBLE LIMIT': 'ಅನುಮತಿಸಿದ ಮಿತಿಯೊಳಗೆ',
  'Stock is short beyond the limit': 'ಸ್ಟಾಕ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು ಕಡಿಮೆ ಇದೆ',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'ಅನುಮತಿಸಿದ ಮಿತಿ ಮೀರಿದ ಕೊರತೆ',
  'Stock is over beyond the limit': 'ಸ್ಟಾಕ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು ಜಾಸ್ತಿ ಇದೆ',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'ಅನುಮತಿಸಿದ ಮಿತಿ ಮೀರಿದ ಹೆಚ್ಚುವರಿ',
  'EXPLANATION WILL BE CALLED FOR': 'ವಿವರಣೆ ಕೇಳಲಾಗುವುದು',
  'SALES CAN BE STOPPED IMMEDIATELY': 'ಮಾರಾಟವನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಬಹುದು',
  'WHAT TO DO': 'ಏನು ಮಾಡಬೇಕು',
  VARIATION: 'ವೇರಿಯೇಶನ್',
  'Difference between stock and sales': 'ಸ್ಟಾಕ್ ಮತ್ತು ಮಾರಾಟದ ವ್ಯತ್ಯಾಸ',
  'PERMISSIBLE VARIATION': 'ಅನುಮತಿಸಿದ ವೇರಿಯೇಶನ್',
  'The allowed band': 'ಅನುಮತಿಸಿದ ಮಿತಿ',
  'VARIATION NOT WITHIN LIMIT': 'ವೇರಿಯೇಶನ್ ಮಿತಿಯೊಳಗೆ ಇಲ್ಲ',
  'How far outside the band': 'ಮಿತಿಯಿಂದ ಎಷ್ಟು ಹೊರಗಿದೆ',
  TODAY: 'ಇಂದು',
  '— today’s sales close on tomorrow’s reading':
    '— ಇಂದಿನ ಮಾರಾಟ ನಾಳೆಯ ರೀಡಿಂಗ್‌ನಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ',
  'receipt entered by hand': 'ರಸೀದಿ ಕೈಯಿಂದ ತುಂಬಲಾಗಿದೆ',
  'no receipt on the portal; read from the rise in the tank dip':
    'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರಸೀದಿ ಇರಲಿಲ್ಲ; ಟ್ಯಾಂಕ್ ಡಿಪ್ ಏರಿದ್ದನ್ನು ನೋಡಿ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ',
  'a row with one dip predates per-tank readings':
    'ಒಂದೇ ಡಿಪ್ ಇರುವ ಸಾಲು ಟ್ಯಾಂಕ್‌ವಾರು ರೀಡಿಂಗ್‌ಗಿಂತ ಹಿಂದಿನದು',
  DATE: 'ದಿನಾಂಕ',
  DIP: 'ಡಿಪ್',
  'WATER<br/>DIP': 'ನೀರು<br/>ಡಿಪ್',
  STOCK: 'ಸ್ಟಾಕ್',
  'OPENING<br/>STOCK': 'ಆರಂಭಿಕ<br/>ಸ್ಟಾಕ್',
  RECEIPT: 'ಆವಕ',
  'TOTAL<br/>STOCK': 'ಒಟ್ಟು<br/>ಸ್ಟಾಕ್',
  'OPENING METRE READING': 'ಆರಂಭದ ಮೀಟರ್ ರೀಡಿಂಗ್',
  TESTING: 'ಟೆಸ್ಟಿಂಗ್',
  SALES: 'ಮಾರಾಟ',
  'CUMULATIVE<br/>SALES': 'ಇದುವರೆಗಿನ<br/>ಮಾರಾಟ',
  'this month': 'ಈ ತಿಂಗಳು',
  REMARKS: 'ಟಿಪ್ಪಣಿ',
  'PRODUCT : {1}': 'ಉತ್ಪನ್ನ : {1}',
  '{0} of tank stock ({1} L)': 'ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್‌ನ {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)':
    'ಮಾರಾಟದ ಮೇಲೆ ಆವಿಯಾಗುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ {0} ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'ಮಾರ್ಗಸೂಚಿ {0} — ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್‌ನ {1} ಜೊತೆಗೆ ಮಾರಾಟದ ಮೇಲಿನ ಆವಿಯಾಗುವಿಕೆ/ನಿರ್ವಹಣೆ ಭತ್ಯೆ',
  'MDG GUIDELINE {0}': 'MDG ಮಾರ್ಗಸೂಚಿ {0}',
  'No action needed — stock is within the allowed limit':
    'ಏನೂ ಮಾಡಬೇಕಿಲ್ಲ — ಸ್ಟಾಕ್ ಅನುಮತಿಸಿದ ಮಿತಿಯೊಳಗೆ ಇದೆ',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU ನಿಂದ ಅಂಡರ್‌ಗ್ರೌಂಡ್ ಟ್ಯಾಂಕ್‌ಗೆ ≈ {1} L ತುಂಬಿಸಿ',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'ಮುಂದಿನ ಡಿಕ್ಯಾಂಟ್ ಮೊದಲು ≈ {1} L ಗೆ ಲೆಕ್ಕ ಒಪ್ಪಿಸಿ (ಟೆಸ್ಟಿಂಗ್ / ಡ್ರಾ ಆಫ್ ತೋರಿಸಿ)',
  'Total receipt from {0}': '{0} ನಿಂದ ಒಟ್ಟು ಆವಕ',
  'Total test from {0}': '{0} ರಿಂದ ಒಟ್ಟು ಟೆಸ್ಟ್',
  'SOLD {0}': 'ಮಾರಾಟ {0}',
  SOLD: 'ಮಾರಾಟ',
  'STOCK IN TANKS NOW': 'ಈಗ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿರುವ ಸ್ಟಾಕ್',
  'STOCK IN TANK NOW': 'ಈಗ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿರುವ ಸ್ಟಾಕ್',
  'RECEIVED {0}': 'ಬಂದದ್ದು {0}',
  RECEIVED: 'ಬಂದದ್ದು',
  '+ sales before {0}': '+ {0} ಮೊದಲಿನ ಮಾರಾಟ',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ಈ ತಿಂಗಳ ಒಟ್ಟು {0} ರಿಂದ ಲೆಕ್ಕವಾಗುತ್ತದೆ; ಅದಕ್ಕಿಂತ ಮೊದಲಿನ ಮಾರಾಟ ಇದರಲ್ಲಿ ಇಲ್ಲ. ನಿಮ್ಮ ಸ್ವಂತ ಅಂಕಿಯನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ, ಆಗ ಪೂರ್ಣ ಒಟ್ಟು ತೋರಿಸುತ್ತದೆ.',
  'CREDIT & DOD MONITORING': 'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ನಿಗಾ',
  'Your daily credit statement': 'ನಿಮ್ಮ ದಿನದ ಕ್ರೆಡಿಟ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್',
  'ADVANCE WITH INDIAN OIL': 'ಇಂಡಿಯನ್ ಆಯಿಲ್‌ನಲ್ಲಿರುವ ಮುಂಗಡ',
  'Your money held in your Indian Oil account': 'ನಿಮ್ಮ Indian Oil ಖಾತೆಯಲ್ಲಿರುವ ನಿಮ್ಮ ಹಣ',
  'NOTHING DUE': 'ಯಾವುದೇ ಬಾಕಿ ಇಲ್ಲ',
  'Your account is settled — nothing to deposit': 'ನಿಮ್ಮ ಖಾತೆ ಚುಕ್ತಾ ಆಗಿದೆ — ಜಮಾ ಮಾಡಬೇಕಿಲ್ಲ',
  'PAST DEADLINE': 'ಕೊನೆಯ ದಿನಾಂಕ ಮೀರಿದೆ',
  'The amount whose deposit date has passed': 'ಜಮಾ ಮಾಡುವ ದಿನಾಂಕ ಕಳೆದಿರುವ ಮೊತ್ತ',
  'OVERDUE AMOUNT': 'ಅವಧಿ ಮೀರಿದ ಬಾಕಿ',
  'DUE AMOUNT': 'ಬಾಕಿ ಮೊತ್ತ',
  'To deposit in your Indian Oil account': 'ನಿಮ್ಮ Indian Oil ಖಾತೆಗೆ ಜಮಾ ಮಾಡಬೇಕಾದದ್ದು',
  'DUE AMOUNT below is only part of this': 'ಕೆಳಗಿನ ಬಾಕಿ ಮೊತ್ತ ಇದರ ಒಂದು ಭಾಗ ಮಾತ್ರ',
  'DUE DATE': 'ಪಾವತಿ ಬಾಕಿ ದಿನಾಂಕ',
  'DEADLINE WAS': 'ಕೊನೆಯ ದಿನಾಂಕ ಇತ್ತು',
  None: 'ಏನೂ ಇಲ್ಲ',
  'Nothing to pay': 'ಪಾವತಿಸಲು ಬಾಕಿ ಇಲ್ಲ',
  'Last date to deposit': 'ಜಮಾ ಮಾಡಲು ಕೊನೆಯ ದಿನಾಂಕ',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ — ರಿವ್ಯೂ ದಿನಾಂಕ ಕಳೆದಿದೆ',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'ಕ್ರೆಡಿಟ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ — ಪ್ರತಿ ಖರೀದಿಯನ್ನೂ ಮುಂಚಿತವಾಗಿ ಪಾವತಿಸಬೇಕು (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'ಮಿತಿ ರಿವ್ಯೂ ಮಾಡಿಸಿ ಖಾತೆ ಮತ್ತೆ ಆರಂಭಿಸಲು ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಅವರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  'YOUR LIMIT': 'ನಿಮ್ಮ ಮಿತಿ',
  'CURRENT LIMIT': 'ಈಗಿನ ಮಿತಿ',
  'The limit set for you': 'ನಿಮಗೆ ನಿಗದಿ ಮಾಡಿದ ಮಿತಿ',
  'AVAILED LIMIT': 'ಬಳಸಿದ ಮಿತಿ',
  'Used so far': 'ಇಲ್ಲಿಯವರೆಗೆ ಬಳಸಿದ್ದು',
  'AVAILABLE LIMIT': 'ಉಳಿದಿರುವ ಮಿತಿ',
  'Still free to use': 'ಬಳಸಲು ಉಳಿದಿರುವುದು',
  'This remaining amount cannot be used while the review is lapsed':
    'ರಿವ್ಯೂ ಅವಧಿ ಮುಗಿದಿರುವಾಗ ಈ ಉಳಿದ ಮೊತ್ತವನ್ನು ಬಳಸಲಾಗುವುದಿಲ್ಲ',
  'FORM OF LIMIT': 'ಮಿತಿಯ ರೂಪ',
  'One of these three — yours is highlighted': 'ಈ ಮೂರರಲ್ಲಿ ಒಂದು — ನಿಮ್ಮದು ಹೈಲೈಟ್ ಆಗಿದೆ',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'ರಿವ್ಯೂ ನವೀಕರಣ ಆಗುವವರೆಗೆ ಈ ಮಿತಿ ಸ್ಥಗಿತವಾಗಿದೆ — ಸದ್ಯಕ್ಕೆ ಪ್ರತಿ ಖರೀದಿ cash & carry',
  'DATA PREPARED AT': 'ಲೆಕ್ಕ ತಯಾರಾದ ಸಮಯ',
  'Figures up to this time · later purchases and payments are not in it':
    'ಈ ಸಮಯದವರೆಗಿನ ಅಂಕಿಗಳು · ನಂತರದ ಖರೀದಿ ಮತ್ತು ಪಾವತಿಗಳು ಇದರಲ್ಲಿ ಇಲ್ಲ',
  '{0} day ago': '{0} ದಿನದ ಹಿಂದೆ',
  '{0} days ago': '{0} ದಿನಗಳ ಹಿಂದೆ',
  '{0}% used': '{0}% ಬಳಕೆ',
  '{0}% left': '{0}% ಉಳಿದಿದೆ',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'ಗಡುವು ಮುಗಿದು {0} ದಿನ ಆಗಿದೆ — ಪಾವತಿ ಇನ್ನೂ ಕಾಣಿಸುತ್ತಾ ಇಲ್ಲ ಇರಬಹುದು',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'ಗಡುವು ಮುಗಿದು {0} ದಿನಗಳಾಗಿವೆ — ಪಾವತಿ ಇನ್ನೂ ಕಾಣಿಸುತ್ತಾ ಇಲ್ಲ ಇರಬಹುದು',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'ಗಡುವು ಮುಗಿದು ಕನಿಷ್ಠ {0} ದಿನ ಆಗಿದೆ — ಪಾವತಿ ಇನ್ನೂ ಕಾಣಿಸುತ್ತಾ ಇಲ್ಲ ಇರಬಹುದು',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'ಗಡುವು ಮುಗಿದು ಕನಿಷ್ಠ {0} ದಿನಗಳಾಗಿವೆ — ಪಾವತಿ ಇನ್ನೂ ಕಾಣಿಸುತ್ತಾ ಇಲ್ಲ ಇರಬಹುದು',
  'Overdue by {0} day — deposit now': '{0} ದಿನ ತಡವಾಗಿದೆ — ಈಗ ಜಮಾ ಮಾಡಿ',
  'Overdue by {0} days — deposit now': '{0} ದಿನಗಳು ತಡವಾಗಿದೆ — ಈಗ ಜಮಾ ಮಾಡಿ',
  'Overdue by at least {0} day — deposit now': 'ಕನಿಷ್ಠ {0} ದಿನ ತಡವಾಗಿದೆ — ಈಗ ಜಮಾ ಮಾಡಿ',
  'Overdue by at least {0} days — deposit now': 'ಕನಿಷ್ಠ {0} ದಿನಗಳು ತಡವಾಗಿದೆ — ಈಗ ಜಮಾ ಮಾಡಿ',
  'Overdue by {0} day': '{0} ದಿನ ತಡವಾಗಿದೆ',
  'Overdue by {0} days': '{0} ದಿನಗಳು ತಡವಾಗಿದೆ',
  'Due today': 'ಇಂದು ಕೊನೆಯ ದಿನ',
  'Due tomorrow': 'ನಾಳೆ ಕೊನೆಯ ದಿನ',
  '{0} days left': '{0} ದಿನಗಳು ಬಾಕಿ ಇವೆ',
  'simple English': 'ಸರಳ ಇಂಗ್ಲಿಷ್',
  'We have our own tanker': 'ನಮ್ಮದೇ ಟ್ಯಾಂಕರ್ ಇದೆ',
  'Hired tanker': 'ಬಾಡಿಗೆ ಟ್ಯಾಂಕರ್',
  'Our own tanker': 'ನಮ್ಮದೇ ಟ್ಯಾಂಕರ್',
  Yes: 'ಹೌದು',
  No: 'ಇಲ್ಲ',
  'Yes, one more': 'ಹೌದು, ಇನ್ನೊಂದು',
  'No, that is enough': 'ಇಲ್ಲ, ಇಷ್ಟು ಸಾಕು',
  'One more': 'ಇನ್ನೊಂದು',
  'Cancel one, place new': 'ಒಂದನ್ನು ರದ್ದು ಮಾಡಿ, ಹೊಸದನ್ನು ಮಾಡಿ',
  'That is enough': 'ಇಷ್ಟು ಸಾಕು',
  'Sorry, I did not quite get that. Please pick one below:':
    'ಕ್ಷಮಿಸಿ, ನನಗೆ ಅದು ಸರಿಯಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ. ಅದರ ನಂತರ ಪೂರ್ತಿ ಆರ್ಡರ್ ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ತೋರಿಸಲಾಗುತ್ತದೆ.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ — ಮತ್ತು ದಿನವನ್ನು ಹೇಳಿ. ಅದರ ನಂತರ ಪೂರ್ತಿ ಆರ್ಡರ್ ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ತೋರಿಸಲಾಗುತ್ತದೆ.',
  'Order no.': 'ಆರ್ಡರ್ ನಂ.',
  'Delivery date': 'ಡೆಲಿವರಿ ದಿನಾಂಕ',
  'Cancel this order — please check:': 'ಈ ಆರ್ಡರ್ ರದ್ದಾಗಲಿದೆ — ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ:',
  'Last time the portal did not cancel it: "{earlier}"':
    'ಹಿಂದಿನ ಬಾರಿ ಪೋರ್ಟಲ್ ಅದನ್ನು ರದ್ದು ಮಾಡಲಿಲ್ಲ: "{earlier}"',
  'Once cancelled it cannot be undone.': 'ರದ್ದಾದ ಮೇಲೆ ಅದನ್ನು ಮತ್ತೆ ಹಿಂದಕ್ಕೆ ಪಡೆಯಲು ಆಗುವುದಿಲ್ಲ.',
  'Reply "yes" to cancel it': 'ಇದನ್ನು ರದ್ದು ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ',
  '{length} orders went on the portal{n2}': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {length} ಆರ್ಡರ್‌ಗಳನ್ನು ಮಾಡಲಾಯಿತು{n2}',
  'Orders already there are subtracted from this: {n1}':
    'ಈಗಾಗಲೇ ನೀಡಿರುವ ಆರ್ಡರ್‌ಗಳ ಪ್ರಮಾಣವನ್ನು ಇದರಿಂದ ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ: {n1}',
  'The portal said: "{how}"': 'ಪೋರ್ಟಲ್ ಹೇಳಿದ್ದು: "{how}"',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ ಹಿಂದಿನ ಬಾರಿ ಹಣ ಕಡಿಮೆ ಇತ್ತು — ಹಣ ಇದ್ದರೆ ಮಾತ್ರ ಆರ್ಡರ್ ಆಗುತ್ತದೆ',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'ನೀವು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ಹಿಂದೆ {was} ಕೇಳಿದ್ದಿರಿ. ಅದು ಈ ಆರ್ಡರ್‌ನಲ್ಲಿಯೂ ಇರಬೇಕೇ? "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ, ಅಥವಾ ಏನು ಬಿಡಬೇಕು ಎಂದು ಹೇಳಿ.',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ಸರಿ — ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು ಈಗ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಡುತ್ತಿದ್ದೇವೆ. ಪೋರ್ಟಲ್ ಏನು ಹೇಳುತ್ತದೆ ಎಂದು ನಾವು ನಿಮಗೆ ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ. ಇದನ್ನು ನಿಲ್ಲಿಸಲು ಈಗಲೇ "ನಿಲ್ಲಿಸಿ" ಎಂದು ಬರೆಯಿರಿ.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'ಆಯಿತು — ಆರ್ಡರ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಡಲಾಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬದಲಾದ ಆರ್ಡರ್ ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'ಆಯಿತು — ಆರ್ಡರ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಡಲಾಗುವುದಿಲ್ಲ.',
  'Done — the cancel is stopped. The order stays as it was.':
    'ಆಯಿತು — ರದ್ದು ಮಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಆರ್ಡರ್ ಮೊದಲಿನಂತೆಯೇ ಇರುತ್ತದೆ.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'ರದ್ದು ಮಾಡುವುದು ಈಗಾಗಲೇ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿದೆ, ಈಗ ಅದನ್ನು ನಿಲ್ಲಿಸಲು ಆಗುವುದಿಲ್ಲ. ಪೋರ್ಟಲ್‌ನ ಉತ್ತರ ಇಲ್ಲಿ ಬರುತ್ತದೆ.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ಆರ್ಡರ್ {sapOrderNo} ಈಗಾಗಲೇ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿದೆ, ಅದನ್ನು ನಿಲ್ಲಿಸಲು ಆಗುವುದಿಲ್ಲ. ರದ್ದು ಮಾಡಲು "ರದ್ದು ಮಾಡಿ" ಎಂದು ಬರೆಯಿರಿ.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ಆರ್ಡರ್ ಈಗ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆಗುತ್ತಿದೆ, ಅದನ್ನು ನಿಲ್ಲಿಸಲು ಆಗುವುದಿಲ್ಲ. ಅದರ ಉತ್ತರ ಬಂದಾಗ, ರದ್ದು ಮಾಡುವ ಆಯ್ಕೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
  'Fine — the order was not placed.': 'ಸರಿ — ಆರ್ಡರ್ ಮಾಡಲಾಗಿಲ್ಲ.',
  'No order is being placed right now, so there is nothing to stop.':
    'ಈಗ ಯಾವುದೇ ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿಲ್ಲ, ಹಾಗಾಗಿ ನಿಲ್ಲಿಸಲು ಏನೂ ಇಲ್ಲ.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ಸರಿ — ಈಗ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದು ಮಾಡುತ್ತಿದ್ದೇವೆ. ಪೋರ್ಟಲ್ ಏನು ಹೇಳುತ್ತದೆ ಎಂದು ನಾವು ನಿಮಗೆ ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'ಅದರ ಬದಲಿಗೆ ಹೊಸ ಆರ್ಡರ್‌ಗೆ ಇಂಧನ, KL ಮತ್ತು ದಿನವನ್ನು ಬರೆಯಿರಿ — ಆರ್ಡರ್ {sapOrderNo} ರದ್ದಾದ ನಂತರ ಮಾತ್ರ ಹೊಸ ಆರ್ಡರ್ ಅನ್ನು ಮಾಡಲಾಗುತ್ತದೆ.',
  'Which fuel and how many KL — {n1}?': 'ಯಾವ ಇಂಧನ ಮತ್ತು ಎಷ್ಟು KL — {n1}?',
  'Which fuel — {n1}?': 'ಯಾವ ಇಂಧನ — {n1}?',
  'How many KL?': 'ಎಷ್ಟು KL?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'ಯಾವ ದಿನ ಡೆಲಿವರಿ ಆಗಬೇಕು? ದಯವಿಟ್ಟು ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} ಗೆ ಈಗ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ.',
  'Do you have your own tanker, or does the load come on a hired one?':
    'ನಿಮ್ಮದೇ ಟ್ಯಾಂಕರ್ ಇದೆಯೇ, ಅಥವಾ ಲೋಡ್ ಬಾಡಿಗೆ ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿ ಬರುತ್ತದೆಯೇ?',
  'Should this load come on your own tanker or a hired one?':
    'ಈ ಲೋಡ್ ನಿಮ್ಮದೇ ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿ ಬರಬೇಕೇ ಅಥವಾ ಬಾಡಿಗೆ ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿಯೇ?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'ನಿಮ್ಮ ಹಿಂದಿನ ಆರ್ಡರ್ ಪೋರ್ಟಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ ಮತ್ತು ಅದರ ಉತ್ತರವನ್ನು ಇನ್ನೂ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ. ಅದು ಸ್ಪಷ್ಟವಾಗುವವರೆಗೆ ಹೊಸ ಆರ್ಡರ್ ತೆಗೆದುಕೊಳ್ಳಲು ಆಗುವುದಿಲ್ಲ — ಅದೇ ಲೋಡ್ ಎರಡು ಬಾರಿ ಹೋಗಬಹುದು. ಅದು ಇತ್ಯರ್ಥವಾದ ತಕ್ಷಣ ನಾವು ನಿಮಗೆ ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ಆರ್ಡರ್ ರದ್ದು ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ. ಬೇಡವಾದರೆ "ಇಲ್ಲ" ಎಂದು ಉತ್ತರಿಸಿ.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ಆರ್ಡರ್ ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ. ಏನಾದರೂ ಬದಲಾಯಿಸಬೇಕಾದರೆ, ಏನೆಂದು ಹೇಳಿ.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'ಇದನ್ನು ಇನ್ನೊಂದು ಲೋಡ್ ಆಗಿ ಮಾಡಲು "ಹೌದು, ಇನ್ನೊಂದು" ಎಂದು ಉತ್ತರಿಸಿ. ಬೇಡವಾದರೆ "ಇಲ್ಲ" ಎಂದು ಉತ್ತರಿಸಿ.',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}ಇದು ಅದರ ಜೊತೆಗೆ ಇನ್ನೊಂದು ಲೋಡ್ ಆಗುತ್ತದೆ — ಇದನ್ನು ಮಾಡಲು "ಹೌದು, ಇನ್ನೊಂದು" ಎಂದು ಉತ್ತರಿಸಿ.',
  Order: 'ಆರ್ಡರ್',
  '{desc} is still open.': '{desc} ಇನ್ನೂ ತೆರೆದಿದೆ.',
  'Order {no} is already there.': 'ಆರ್ಡರ್ {no} ಈಗಾಗಲೇ ಇದೆ.',
  'An order for this fuel is already there.': 'ಈ ಇಂಧನದ ಒಂದು ಆರ್ಡರ್ ಈಗಾಗಲೇ ಇದೆ.',
  'These orders are still open:': 'ಈ ಆರ್ಡರ್‌ಗಳು ಇನ್ನೂ ತೆರೆದಿವೆ:',
  'Do you still want one more load?': 'ನಿಮಗೆ ಇನ್ನೂ ಇನ್ನೊಂದು ಲೋಡ್ ಬೇಕೇ?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'ನಿಮಗೆ ಹೊಸ ಲೋಡ್ ಕೂಡ ಬೇಕೇ (ಇನ್ನೊಂದು), ಒಂದರ ಬದಲಿಗೆ (ಹಳೆಯದನ್ನು ರದ್ದು ಮಾಡಿ ಹೊಸದನ್ನು ಮಾಡಿ), ಅಥವಾ ಇಷ್ಟು ಸಾಕೇ?',
  'Which order should be cancelled? Reply with its number:':
    'ಯಾವ ಆರ್ಡರ್ ರದ್ದು ಮಾಡಬೇಕು? ಅದರ ನಂಬರ್ ಜೊತೆ ಉತ್ತರಿಸಿ:',
  'Number {n1}': 'ನಂಬರ್ {n1}',
  'to do': 'ಮಾಡಬೇಕಾದದ್ದು',
  'outstanding and late': 'ಬಾಕಿ ಇರುವುದು ಮತ್ತು ತಡವಾಗಿರುವುದು',
  'MDG asked for it again': 'MDG ಅದನ್ನು ಮತ್ತೆ ಕೇಳಿದೆ',
  'MDG is checking it': 'MDG ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ಆರ್ಡರ್ ಅನ್ನು ಮಾಲೀಕರ ಚಾಟ್‌ನಿಂದ ಮಾತ್ರ ಮಾಡಬಹುದು. ದಯವಿಟ್ಟು ಮಾಲೀಕರಿಗೆ ಅಲ್ಲಿ ಬರೆಯಲು ಹೇಳಿ.',
  'The manager asked for an order: "{quote}"': 'ಮ್ಯಾನೇಜರ್ ಆರ್ಡರ್ ಕೇಳಿದ್ದಾರೆ: "{quote}"',
  'That is: {fuels}': 'ಅಂದರೆ ಇವು: {fuels}',
  'The team has {points} points for {month}.':
    'ತಂಡಕ್ಕೆ {month} ರಲ್ಲಿ {points} ಪಾಯಿಂಟ್‌ಗಳು ಸಿಕ್ಕಿವೆ.',
  '{name} has {points} points for {month}.':
    '{name} ಅವರಿಗೆ {month} ರಲ್ಲಿ {points} ಪಾಯಿಂಟ್‌ಗಳು ಸಿಕ್ಕಿವೆ.',
  and: 'ಮತ್ತು',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ಇನ್ನೂ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ಪಾವತಿ ಆದ ತಕ್ಷಣ ಅದು ಶುರುವಾಗುತ್ತದೆ, ಅಲ್ಲಿಯವರೆಗೆ ಇಲ್ಲಿ ಉತ್ತರಗಳು ಸಿಗುವುದಿಲ್ಲ. ಪಾವತಿ ವಿವರಗಳನ್ನು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ಈಗ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ಪಾವತಿ ವಿವರಗಳನ್ನು ನಿಮ್ಮ {where} ಗೆ ಕಳುಹಿಸಿದ್ದೇವೆ. ದಯವಿಟ್ಟು ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ: ಅದು ಆದ ತಕ್ಷಣ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು ಇಲ್ಲಿಂದ ಶುರುವಾಗುತ್ತವೆ.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ಈಗ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ಕ್ಷಮಿಸಿ, ಪಾವತಿ ವಿವರಗಳನ್ನು ಈಗ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ, ಪಾವತಿ ವಿವರಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸುವ ಆ್ಯಪ್‌ನಲ್ಲಿರುವ ಬಟನ್ ಒತ್ತಿ.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' ಮತ್ತೆ ಶುರು ಮಾಡಬೇಕೆನಿಸಿದಾಗ, ಇಲ್ಲಿ ಏನಾದರೂ ಬರೆಯಿರಿ ಅಥವಾ ಆ್ಯಪ್‌ನಲ್ಲಿ "ಪಾವತಿ ವಿವರಗಳನ್ನು ಮತ್ತೆ ಪಡೆಯಿರಿ" ಒತ್ತಿ, ಪಾವತಿ ವಿವರಗಳು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಮತ್ತೆ ಬರುತ್ತವೆ.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ಮತ್ತೆ ಶುರು ಮಾಡಲು, ಆ್ಯಪ್‌ನಲ್ಲಿ "ಪಾವತಿ ವಿವರಗಳನ್ನು ಮತ್ತೆ ಪಡೆಯಿರಿ" ಒತ್ತಿ, ಪಾವತಿ ವಿವರಗಳು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಬರುತ್ತವೆ.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ಮುಗಿದಿದೆ, ಹಾಗಾಗಿ ಸದ್ಯಕ್ಕೆ ಇಲ್ಲಿ ಉತ್ತರಗಳು ಸಿಗುವುದಿಲ್ಲ.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ಅದನ್ನು ಮತ್ತೆ ಶುರು ಮಾಡಲು, ಆ್ಯಪ್‌ನಲ್ಲಿ "ಮತ್ತೆ ಶುರು ಮಾಡಿ" ಒತ್ತಿ, ಪಾವತಿ ವಿವರಗಳು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಬರುತ್ತವೆ.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ನಡೆಯುತ್ತಿಲ್ಲ, ಹಾಗಾಗಿ ಸದ್ಯಕ್ಕೆ ಇಲ್ಲಿ ಉತ್ತರಗಳು ಸಿಗುವುದಿಲ್ಲ.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ಅದನ್ನು ಶುರು ಮಾಡಲು, ಆ್ಯಪ್‌ನಲ್ಲಿ "ಮತ್ತೆ ಶುರು ಮಾಡಿ" ಒತ್ತಿ, ಪಾವತಿ ವಿವರಗಳು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಬರುತ್ತವೆ.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'ಇಂದಿನ {limit} ಪ್ರಶ್ನೆಗಳನ್ನೂ ನೀವು ಕೇಳಿದ್ದೀರಿ. ನಾಳೆಯಿಂದ ಮತ್ತೆ ಕೇಳಬಹುದು.',
  "I can't read photos or files. Please type your question.":
    'ನನಗೆ ಫೋಟೋ ಅಥವಾ ಫೈಲ್‌ಗಳನ್ನು ಓದಲು ಆಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'ವಾಯ್ಸ್ ನೋಟ್ ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ ಅಥವಾ ಮತ್ತೆ ರೆಕಾರ್ಡ್ ಮಾಡಿ.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡುವ ಮತ್ತು ನಡೆಸುವ ಬಗ್ಗೆ ನಾನು ಉತ್ತರಿಸುತ್ತೇನೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'ಕ್ಷಮಿಸಿ, ಉತ್ತರವನ್ನು ಈಗ ಸಿದ್ಧಪಡಿಸಲು ನನಗೆ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  '1 day ago': '1 ದಿನದ ಹಿಂದೆ',
  '{d} days ago': '{d} ದಿನಗಳ ಹಿಂದೆ',
  '{p}% used': '{p}% ಬಳಸಲಾಗಿದೆ',
  '{p}% left': '{p}% ಉಳಿದಿದೆ',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{amount} ಅನ್ನು {when} ರಂದು ಆಟೋಪೇ ಮೂಲಕ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ. ನೀವು ಏನೂ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'ಮೊದಲ ತಿಂಗಳಿಗೆ {now} ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ. {from} ರಿಂದ {amount}, ನಂತರ ಪ್ರತಿ ತಿಂಗಳು. ನೀವು ಏನೂ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
  '{amount} will be taken each month by itself. Nothing to do.':
    'ಪ್ರತಿ ತಿಂಗಳು {amount} ತನ್ನಿಂತಾನೇ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ. ನೀವು ಏನೂ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'ಇನ್ನು ಮುಂದೆ ಏನನ್ನೂ ತಾನಾಗಿ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. Dealer Kavach {till} ವರೆಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
  'Nothing more will be taken automatically.': 'ಇನ್ನು ಮುಂದೆ ಏನನ್ನೂ ತಾನಾಗಿ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} ಆಟೋಪೇ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ. ಮುಂದಿನ ಕೆಲವು ದಿನಗಳಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲಾಗುತ್ತದೆ.',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'ಆಟೋಪೇ ಮುಗಿದಿದೆ. ಈ ತಿಂಗಳ ಪಾವತಿಯ ಬಗ್ಗೆ ನಿಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿದ್ದೇವೆ.',
  'Autopay has ended.': 'ಆಟೋಪೇ ಮುಗಿದಿದೆ.',
  'Your first month of {amount} has been refunded.':
    'ನಿಮ್ಮ ಮೊದಲ ತಿಂಗಳ {amount} ಅನ್ನು ಮರುಪಾವತಿ ಮಾಡಲಾಗಿದೆ.',
  'Your payment date for {title} is now {shortDay}.':
    '{title} ಗಾಗಿ ನಿಮ್ಮ ಪಾವತಿ ದಿನಾಂಕ ಈಗ {shortDay}.',
  'We received {amount} for {title}. Thank you.':
    '{title} ಗಾಗಿ ನಾವು {amount} ಪಡೆದಿದ್ದೇವೆ. ಧನ್ಯವಾದಗಳು.',
  'This is done: {named}.': 'ಇದು ಆಗಿದೆ: {named}.',
  '📷 {n} photos': '📷 {n} ಫೋಟೋಗಳು',
  '🎤 {n} voice messages': '🎤 {n} ವಾಯ್ಸ್ ಸಂದೇಶಗಳು',
  '📎 {n} attachments': '📎 {n} ಲಗತ್ತುಗಳು',
  'The reset could not start: {reason}': 'ರೀಸೆಟ್ ಶುರುವಾಗಲಿಲ್ಲ: {reason}',
  "MDG read today's register page.": 'MDG ಇಂದಿನ ರಿಜಿಸ್ಟರ್ ಪುಟವನ್ನು ಓದಿದೆ.',
  "Not done yet: today's DSR has not come in.": 'ಇನ್ನೂ ಆಗಿಲ್ಲ: ಇಂದಿನ DSR ಬಂದಿಲ್ಲ.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'ಇದನ್ನು ಈಗ ಶುರು ಮಾಡಲು ಆಗಲಿಲ್ಲ, ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಇಲ್ಲಿ ನಮಗೆ ತಿಳಿಸಿ.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'ಕೋಡ್‌ನ ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸದನ್ನು ಪಡೆಯಲು Send OTP ಒತ್ತಿ.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'ಈ ಮೊಬೈಲ್ ನಂಬರ್ ತೂಕ ಮತ್ತು ಅಳತೆಗಳ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೋಂದಣಿ ಆಗಿಲ್ಲ. ನಂಬರ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The website did not accept that code. Please try again.':
    'ವೆಬ್‌ಸೈಟ್ ಆ ಕೋಡ್ ಅನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The website did not send a code. Please try again in a few minutes.':
    'ವೆಬ್‌ಸೈಟ್ ಕೋಡ್ ಕಳುಹಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The website has locked this login. We will help you open it.':
    'ವೆಬ್‌ಸೈಟ್ ಈ ಲಾಗಿನ್ ಅನ್ನು ಲಾಕ್ ಮಾಡಿದೆ. ಅದನ್ನು ತೆರೆಯಲು ನಾವು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'ಈ ಬಾರಿ ಪಾಸ್ವರ್ಡ್ ರೀಸೆಟ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಇಲ್ಲಿ ನಮಗೆ ತಿಳಿಸಿ.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. ಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪ್ರಿಂಟ್ ತೆಗೆಯಿರಿ.\n2. ಅದಕ್ಕೆ ಸಹಿ ಹಾಕಿ ನಿಮ್ಮ ಸೀಲ್ ಹಾಕಿ.\n3. ಸಹಿ ಮಾಡಿದ ಪತ್ರದ ಫೋಟೋ ಅಥವಾ ಸ್ಕ್ಯಾನ್ ಅನ್ನು ಕೆಳಗಿನ ಬಟನ್ ಬಳಸಿ ಇಲ್ಲಿ ಕಳುಹಿಸಿ.\nಪ್ರಿಂಟರ್ ಇಲ್ಲವೇ? ಇಲ್ಲಿ ಉತ್ತರಿಸಿ, ನಮ್ಮ ತಂಡ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.\n{en2}':
    '{en} ಗಾಗಿ ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್‌ಗೆ ನೀವು ಸಹಿ ಮಾಡಿದ ಪತ್ರ ಬೇಕು. ಪತ್ರವನ್ನು ನಾವು ನಿಮಗಾಗಿ ಮಾಡಿದ್ದೇವೆ — ಅದು ಈ ಸಂದೇಶದಲ್ಲಿ ಲಗತ್ತಿಸಲಾಗಿದೆ.\n{en2}',
  'Please sign the calibration claim letter ({en}) and send it back':
    'ದಯವಿಟ್ಟು ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್ ಪತ್ರಕ್ಕೆ ({en}) ಸಹಿ ಮಾಡಿ ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸಿ',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್ ಪತ್ರವನ್ನು ({en}) ಪ್ರಿಂಟ್ ತೆಗೆದು, ಸಹಿ ಮಾಡಿ ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸಿ.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).\n{en2}':
    'ಜ್ಞಾಪನೆ — ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್‌ಗಾಗಿ ({en}) ನಿಮ್ಮ ಸಹಿ ಮಾಡಿದ ಪತ್ರಕ್ಕಾಗಿ ನಾವು ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ.\n{en2}',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'ಸಹಿ ಮಾಡಿದ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್ ಪತ್ರವನ್ನು ({en}) ದಯವಿಟ್ಟು ಮತ್ತೆ ಕಳುಹಿಸಿ. {reason}\n{en2}',
  'Still waiting for the signed calibration claim letter ({en}).':
    'ಸಹಿ ಮಾಡಿದ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್ ಪತ್ರಕ್ಕಾಗಿ ({en}) ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  'Signed letter: {reason}': 'ಸಹಿ ಮಾಡಿದ ಪತ್ರ: {reason}',
  'Calibration certificate ({en})': 'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಪ್ರಮಾಣಪತ್ರ ({en})',
  'Calibration fee receipt ({en})': 'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಶುಲ್ಕದ ರಸೀದಿ ({en})',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'ತೂಕ ಮತ್ತು ಅಳತೆ ಕಚೇರಿಯ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಪ್ರಮಾಣಪತ್ರ (ಪರಿಶೀಲನಾ ಪ್ರಮಾಣಪತ್ರ)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'ನೀವು ಪಾವತಿಸಿದ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಶುಲ್ಕದ ರಸೀದಿ (ಖಜಾನೆ ರಸೀದಿ)',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'ಜ್ಞಾಪನೆ — ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್‌ಗಾಗಿ ({en}) ನಾವು ಇನ್ನೂ {en2} ಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್‌ಗಾಗಿ ({en}) ನಮಗೆ {en2} ಬೇಕು.',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul ನಿಂದ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ನಂತರ ಕೆಳಗಿನ “ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ” ಒತ್ತಿ ಆ PDF ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ. ದಾಖಲೆಯ ಫೋಟೋ ಬಳಸಲು ಆಗುವುದಿಲ್ಲ.',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'ನಿಮ್ಮ ವಾರ್ಷಿಕ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್‌ಗಾಗಿ, ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಶುಲ್ಕದ ರಸೀದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ನಮಗೆ ನಿಮ್ಮ eMaaptaul (ಬಿಹಾರ ತೂಕ ಮತ್ತು ಅಳತೆ) ಲಾಗಿನ್ ಬೇಕು. ಕೆಳಗೆ ತುಂಬಿ.\nಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ? “Forgot password” ಒತ್ತಿ, ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ ಬರುವ OTP ಮೂಲಕ ನಾವು ರೀಸೆಟ್ ಮಾಡುತ್ತೇವೆ.',
  'We need your eMaaptaul login': 'ನಮಗೆ ನಿಮ್ಮ eMaaptaul ಲಾಗಿನ್ ಬೇಕು',
  'We need your eMaaptaul login for the calibration claim':
    'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್‌ಗಾಗಿ ನಮಗೆ ನಿಮ್ಮ eMaaptaul ಲಾಗಿನ್ ಬೇಕು',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    '{en} ಗಾಗಿ ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದ್ದೇವೆ: {nozzleCount} ನಾಜಲ್‌ಗಳು, {total}.{n4}',
  'We submitted your calibration claim, {total}':
    'ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಕ್ಲೈಮ್ ಅನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ, {total}',
  'Opening the weights and measures site…': 'ತೂಕ ಮತ್ತು ಅಳತೆ ಸೈಟ್ ತೆರೆಯುತ್ತಿದ್ದೇವೆ…',
  'Checking the OTP…': 'OTP ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ…',
  'That OTP did not match. Type the latest OTP again.':
    'ಆ OTP ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ಇತ್ತೀಚಿನ OTP ಯನ್ನು ಮತ್ತೆ ಟೈಪ್ ಮಾಡಿ.',
  'Type the OTP and the letters you see in the picture.':
    'OTP ಮತ್ತು ಚಿತ್ರದಲ್ಲಿ ಕಾಣುವ ಅಕ್ಷರಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ.',
  'Several logins use this mobile. Pick the one for your pump.':
    'ಈ ಮೊಬೈಲ್ ಅನ್ನು ಹಲವು ಲಾಗಿನ್‌ಗಳು ಬಳಸುತ್ತವೆ. ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  'Setting the new password…': 'ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಹೊಂದಿಸುತ್ತಿದ್ದೇವೆ…',
  'Done. Your login is saved and we will take it from here.':
    'ಆಯಿತು. ನಿಮ್ಮ ಲಾಗಿನ್ ಉಳಿಸಲಾಗಿದೆ, ಇನ್ನು ನಾವು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ.',
  'The reset did not work. Please try again in a few minutes.':
    'ರೀಸೆಟ್ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The OTP timed out. Send a new one.': 'OTP ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸದನ್ನು ಕಳುಹಿಸಿ.',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} ಗೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ. 2 ನಿಮಿಷಗಳೊಳಗೆ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ. 2 ನಿಮಿಷಗಳೊಳಗೆ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.',
  'We need this from you: {w}.': 'ನಿಮ್ಮಿಂದ ನಮಗೆ ಇದು ಬೇಕು: {w}.',
  'Reminder — we are still waiting for: {w}.': 'ಜ್ಞಾಪನೆ — ನಾವು ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ: {w}.',
  'Please send this again: {w}.': 'ದಯವಿಟ್ಟು ಇದನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. ದಯವಿಟ್ಟು ಹೊಸದನ್ನು ಕಳುಹಿಸಿ.',
  'We have received {what}, thank you.': '{what} ನಮಗೆ ಬಂದಿದೆ, ಧನ್ಯವಾದಗಳು.',
  'Please send {what} again. {reason}': 'ದಯವಿಟ್ಟು {what} ಅನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ. {reason}',
  'We already have {en}’s page.': '{en} ರ ಪುಟ ನಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಇದೆ.',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD{n1}, {asOfDate} ರಂತೆ ಸ್ಥಿತಿ.',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD{n1}, {asOfDate} ರಂದು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇದ್ದಂತೆ.',
  'Credit and DOD update{n1}.': 'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ಅಪ್‌ಡೇಟ್{n1}.',
  ', locked': ', ಲಾಕ್ ಆಗಿದೆ',
  locked: 'ಲಾಕ್ ಆಗಿದೆ',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'ನಿಮ್ಮ {cur} ಮಿತಿಯಲ್ಲಿ {av} ಬಳಕೆಯಾಗಿದೆ ಮತ್ತು {free} ಲಭ್ಯವಿದೆ{form}.',
  'This is the position on that past date, not today.':
    'ಇದು ಆ ಹಿಂದಿನ ದಿನಾಂಕದ ಸ್ಥಿತಿ, ಇಂದಿನದು ಅಲ್ಲ.',
  'The deposit date has passed: {amt} was due on {since}.':
    'ಜಮಾ ಮಾಡುವ ದಿನಾಂಕ ಮೀರಿದೆ: {amt} ಅನ್ನು {since} ರಂದು ಜಮಾ ಮಾಡಬೇಕಿತ್ತು.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'ನೀವು ಈಗಾಗಲೇ ಜಮಾ ಮಾಡಿದ್ದರೆ, ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅದು ಕಾಣಿಸಲು ಒಂದೆರಡು ದಿನ ಬೇಕಾಗಬಹುದು.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} ಗಡುವು ಮೀರಿ ಬಾಕಿ ಇದೆ. ಕೊನೆಯ ದಿನಾಂಕ {since} ಆಗಿತ್ತು ({days} ಹಿಂದೆ).',
  'Please deposit immediately.': 'ದಯವಿಟ್ಟು ತಕ್ಷಣ ಜಮಾ ಮಾಡಿ.',
  'This covers {n} missed deadlines.': 'ಇದು ತಪ್ಪಿದ {n} ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
  'by approx. {d}': 'ಸುಮಾರು {d} ರೊಳಗೆ',
  'by {d}': '{d} ರೊಳಗೆ',
  'No dues.': 'ಬಾಕಿ ಇಲ್ಲ.',
  'Your credit is locked, the review date {on} has passed.':
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ, ಪರಿಶೀಲನೆಯ ದಿನಾಂಕ {on} ಮೀರಿದೆ.',
  'Purchases must now be paid for upfront (cash & carry).':
    'ಇನ್ನು ಮುಂದೆ ಖರೀದಿಗೆ ಮುಂಗಡವಾಗಿ ಹಣ ಪಾವತಿಸಬೇಕು (ಕ್ಯಾಶ್ ಆ್ಯಂಡ್ ಕ್ಯಾರಿ).',
  'Contact your sales officer to get the account reopened.':
    'ಖಾತೆಯನ್ನು ಮತ್ತೆ ತೆರೆಯಲು ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಅವರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  ' (position on {en})': ' ({en} ರಂತೆ ಸ್ಥಿತಿ)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} ಅನ್ನು {en} ರೊಳಗೆ ಪಾವತಿಸಬೇಕಿತ್ತು. ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದೀರಾ? ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಾಣಿಸಲು 1–2 ದಿನ ಬೇಕಾಗಬಹುದು.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {amt} ಗಡುವು ಮೀರಿ ಬಾಕಿ ಇದೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ, ಕೊನೆಯ ದಿನಾಂಕ {en} ಆಗಿತ್ತು. ದಯವಿಟ್ಟು ಈಗಲೇ ಜಮಾ ಮಾಡಿ.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ, ಪರಿಶೀಲನೆಯ ದಿನಾಂಕ {en} ಮೀರಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಅವರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {amt} ಸುಮಾರು {en} ರೊಳಗೆ ಬಾಕಿ ಇದೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಅಷ್ಟರೊಳಗೆ ಜಮಾ ಮಾಡಿ.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {amt} {en} ರೊಳಗೆ ಬಾಕಿ ಇದೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಅಷ್ಟರೊಳಗೆ ಜಮಾ ಮಾಡಿ.',
  'The safety declaration is filed': 'ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ',
  "Today's safety declaration is filed": 'ಇಂದಿನ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ',
  "This week's washroom declaration is filed": 'ಈ ವಾರದ ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'The washroom declaration is filed': 'ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Filed every day': 'ಪ್ರತಿದಿನ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ',
  'Filed every {everyDays} days': 'ಪ್ರತಿ {everyDays} ದಿನಗಳಿಗೊಮ್ಮೆ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ',
  'Next: tomorrow': 'ಮುಂದಿನದು: ನಾಳೆ',
  Outside: 'ಹೊರಗೆ',
  Inside: 'ಒಳಗೆ',
  "Filed by MDG's team on IndianOil's portal for you":
    'MDG ತಂಡ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮಗಾಗಿ ಸಲ್ಲಿಸಿದೆ',
  'Photo not available': 'ಫೋಟೋ ಲಭ್ಯವಿಲ್ಲ',
  'We filed the safety declaration.': 'ನಾವು ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  "We filed today's safety declaration.": 'ನಾವು ಇಂದಿನ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  "We filed this week's washroom declaration.": 'ನಾವು ಈ ವಾರದ ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  'We filed the washroom declaration.': 'ನಾವು ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  "The washroom declaration is already on IndianOil's portal.":
    'ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆ ಈಗಾಗಲೇ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇದೆ.',
  'We filed your washroom declaration': 'ನಾವು ನಿಮ್ಮ ವಾಷ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'ಸ್ವಚ್ಛತಾ ಘೋಷಣೆಗಾಗಿ IndianOil ಗೆ ಈ ವಾರ ನಿಮ್ಮ ವಾಶ್‌ರೂಮ್‌ನ 2 ಫೋಟೋಗಳು ಬೇಕು, ಹೊರಗಿನಿಂದ ಒಂದು ಮತ್ತು ಒಳಗಿನಿಂದ ಒಂದು. ಕೆಳಗೆ ಕಳುಹಿಸಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  'Please send the 2 washroom photos': 'ದಯವಿಟ್ಟು 2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ',
  'We need 2 washroom photos': 'ನಮಗೆ 2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳು ಬೇಕು',
  'We are still waiting for the 2 washroom photos':
    '2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳಿಗಾಗಿ ನಾವು ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ',
  'Send 2 washroom photos and we will file the rest':
    '2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಸಲ್ಲಿಸುತ್ತೇವೆ',
  'That photo was not uploaded for this outlet. Send it again.':
    'ಆ ಫೋಟೋ ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ. ಮತ್ತೆ ಕಳುಹಿಸಿ.',
  'The photo did not arrive. Send it again.': 'ಫೋಟೋ ಬರಲಿಲ್ಲ. ಮತ್ತೆ ಕಳುಹಿಸಿ.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'ಆ ಫೋಟೋ 500 KB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ, IndianOil ನ ಪುಟ ಅದನ್ನು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ. ಚಿಕ್ಕದನ್ನು ಕಳುಹಿಸಿ, ಅಥವಾ ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಮತ್ತೆ ತೆಗೆಯಿರಿ.',
  'That file is not a picture. Send a photo of the washroom.':
    'ಆ ಫೈಲ್ ಚಿತ್ರವಲ್ಲ. ವಾಶ್‌ರೂಮ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ಆ ಫೈಲ್ JPEG ಚಿತ್ರವಲ್ಲ, ಮತ್ತು IndianOil ನ ಪುಟ JPEG ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ. ಕ್ಯಾಮೆರಾದಲ್ಲಿ ವಾಶ್‌ರೂಮ್‌ನ ಫೋಟೋ ತೆಗೆದು ಕಳುಹಿಸಿ.',
  'We are not waiting for washroom photos from this outlet right now.':
    'ಈಗ ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಿಂದ ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳಿಗಾಗಿ ನಾವು ಕಾಯುತ್ತಿಲ್ಲ.',
  'The photos have already been sent. We are filing the declaration.':
    'ಫೋಟೋಗಳನ್ನು ಈಗಾಗಲೇ ಕಳುಹಿಸಲಾಗಿದೆ. ನಾವು ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'ಕೊನೆಯ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ, ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ಸದ್ಯಕ್ಕೆ ನಿಮ್ಮಿಂದ ಏನೂ ಬೇಕಿಲ್ಲ.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'ಮೊದಲು ಎರಡೂ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ, ವಾಶ್‌ರೂಮ್‌ನ ಹೊರಗಿನಿಂದ ಒಂದು ಮತ್ತು ಒಳಗಿನಿಂದ ಒಂದು.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'ಫೋಟೋಗಳನ್ನು ಇಂದು ನಿಮ್ಮದೇ ವಾಶ್‌ರೂಮ್‌ನಿಂದ ತೆಗೆದಿರುವುದು ಎಂದು ದಯವಿಟ್ಟು ಖಚಿತಪಡಿಸಿ, ನಂತರ ಕಳುಹಿಸಿ.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'ಒಂದು ಫೋಟೋ ಹಿಂದಿನ ದಿನದ್ದು. ದಯವಿಟ್ಟು ಇಂದು ಎರಡೂ ಫೋಟೋಗಳನ್ನು ಮತ್ತೆ ತೆಗೆಯಿರಿ, ಅಥವಾ “ಅದೇ ಫೋಟೋಗಳನ್ನು ಬಳಸಿ” ಒತ್ತಿ.',
  'There are no photos from last time to use. Please send new photos.':
    'ಬಳಸಲು ಕಳೆದ ಬಾರಿಯ ಫೋಟೋಗಳಿಲ್ಲ. ದಯವಿಟ್ಟು ಹೊಸ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ.',
  'The photos from last time are gone. Please send new photos.':
    'ಕಳೆದ ಬಾರಿಯ ಫೋಟೋಗಳು ಹೋಗಿವೆ. ದಯವಿಟ್ಟು ಹೊಸ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ.',
  'The declarations service is not switched on for this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಘೋಷಣೆಗಳ ಸೇವೆ ಆನ್ ಆಗಿಲ್ಲ.',
  'That just changed. Try again.': 'ಅದು ಈಗಷ್ಟೇ ಬದಲಾಯಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅದನ್ನು ಸಲ್ಲಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'We need a document. Please send: {en}.': 'ನಮಗೆ ಒಂದು ದಾಖಲೆ ಬೇಕು. ದಯವಿಟ್ಟು ಕಳುಹಿಸಿ: {en}.',
  'Still waiting for: {en}.': 'ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} ಅನ್ನು ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸಿದೆ. ಧನ್ಯವಾದಗಳು.',
  'We have received: {en}.': 'ನಮಗೆ ಬಂದಿದೆ: {en}.',
  'Please send {en} again.': 'ದಯವಿಟ್ಟು {en} ಅನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. ದಯವಿಟ್ಟು ಹೊಸದನ್ನು ಕಳುಹಿಸಿ.',
  'We have sent the document you asked for in your chat.':
    'ನೀವು ಕೇಳಿದ ದಾಖಲೆಯನ್ನು ನಿಮ್ಮ ಚಾಟ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದ್ದೇವೆ.',
  'PRODUCT : {en}': 'ಉತ್ಪನ್ನ : {en}',
  '{rate} of tank stock ({l} L)': 'ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್‌ನ {rate} ({l} L)',
  '{rate}evaporation & handling on sales ({l} L)':
    '{rate}ಮಾರಾಟದ ಮೇಲಿನ ಆವಿಯಾಗುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ ({l} L)',
  'Guideline {ref} — {rate} of tank stock plus the evaporation/handling allowance on sales':
    'ಮಾರ್ಗಸೂಚಿ {ref} — ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್‌ನ {rate} ಜೊತೆಗೆ ಮಾರಾಟದ ಮೇಲಿನ ಆವಿಯಾಗುವಿಕೆ/ನಿರ್ವಹಣೆ ಭತ್ಯೆ',
  'MDG GUIDELINE {ref}': 'MDG ಮಾರ್ಗಸೂಚಿ {ref}',
  'Top up ≈ {off} L from the DU into the underground tank':
    'DU ನಿಂದ ಭೂಗತ ಟ್ಯಾಂಕ್‌ಗೆ ಸುಮಾರು {off} L ಟಾಪ್ ಅಪ್ ಮಾಡಿ',
  'Account for ≈ {off} L (show testing / draw off) before the next decant':
    'ಮುಂದಿನ ಡೀಕಂಟ್ ಮೊದಲು ಸುಮಾರು {off} L ಲೆಕ್ಕ ತೋರಿಸಿ (ಟೆಸ್ಟಿಂಗ್ ತೋರಿಸಿ / ಹೊರತೆಗೆಯಿರಿ)',
  'Total receipt from {d}': '{d} ರಿಂದ ಒಟ್ಟು ರಸೀದಿ',
  'Total test from {d}': '{d} ರಿಂದ ಒಟ್ಟು ಟೆಸ್ಟ್',
  '+ sales before {d}': '+ {d} ಮೊದಲಿನ ಮಾರಾಟ',
  "This month's total counts from {d}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'ಈ ತಿಂಗಳ ಒಟ್ಟು {d} ರಿಂದ ಲೆಕ್ಕವಾಗುತ್ತದೆ; ಅದಕ್ಕಿಂತ ಮೊದಲಿನ ಮಾರಾಟ ಇದರಲ್ಲಿ ಇಲ್ಲ. ನಿಮ್ಮ ಸ್ವಂತ ಅಂಕಿಯನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ, ಆಗ ಪೂರ್ತಿ ಒಟ್ಟು ತೋರಿಸುತ್ತದೆ.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'ಸ್ಟಾಕ್ ಮತ್ತು ಮಾರಾಟದ ವ್ಯತ್ಯಾಸ ಅನುಮತಿಸಿದ ಮಿತಿಯೊಳಗೆ ಇದೆ. ಇನ್ನೂ ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕಾಗಿ, ವ್ಯತ್ಯಾಸ ಮೈನಸ್ ಕಡೆಗೆ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'ಸ್ಟಾಕ್ ಮತ್ತು ಮಾರಾಟದ ವ್ಯತ್ಯಾಸ ಅನುಮತಿಸಿದ ಮಿತಿಗಿಂತ ಕಡಿಮೆ ಇದೆ. ಸ್ಟಾಕ್ ಸರಿಪಡಿಸಲು ಡಿಸ್ಪೆನ್ಸರ್‌ನಿಂದ ಇಂಧನವನ್ನು ತೆಗೆದು ಭೂಗತ ಟ್ಯಾಂಕ್‌ಗೆ ಮರಳಿ ಹಾಕಿ.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'ಸ್ಟಾಕ್ ಮತ್ತು ಮಾರಾಟದ ವ್ಯತ್ಯಾಸ ಅನುಮತಿಸಿದ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು ಇದೆ. ಸ್ಟಾಕ್ ಸರಿಪಡಿಸಲು D.S.R. ಪುಸ್ತಕದಲ್ಲಿ ಟೆಸ್ಟಿಂಗ್ ದಾಖಲಿಸಿ, ಅಥವಾ ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಇಳಿಸುವ ಮೊದಲು ಹೆಚ್ಚುವರಿ ಇಂಧನವನ್ನು ಬೇರೆ ಡ್ರಮ್‌ಗೆ ತೆಗೆದಿಡಿ.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'ನಮ್ಮ DSR {en} ರಂದು ಶುರುವಾಗುತ್ತದೆ, ಹಾಗಾಗಿ 1ನೇ ತಾರೀಖಿನಿಂದ {en2} ವರೆಗಿನ ಮಾರಾಟ ತಿಂಗಳ ಒಟ್ಟಿನಲ್ಲಿ ಇಲ್ಲ. ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಿಂದ {en3} ವರೆಗಿನ ಈ ತಿಂಗಳ ಒಟ್ಟು ಮಾರಾಟವನ್ನು (ಲೀಟರ್‌ಗಳಲ್ಲಿ) ತುಂಬಿ, ರಿಪೋರ್ಟ್ ಪೂರ್ತಿ ತಿಂಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} ಲೀಟರ್ ನಿಮ್ಮ {en} ವರೆಗಿನ ಪ್ರತಿದಿನದ ಮಾರಾಟಕ್ಕೆ ಹೋಲಿಸಿದರೆ ತುಂಬಾ ಹೆಚ್ಚು ಅನಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್ ಅನ್ನು ಒಮ್ಮೆ ಪರಿಶೀಲಿಸಿ.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} ಲೀಟರ್ ನಿಮ್ಮ {en} ವರೆಗಿನ ಪ್ರತಿದಿನದ ಮಾರಾಟಕ್ಕೆ ಹೋಲಿಸಿದರೆ ತುಂಬಾ ಕಡಿಮೆ ಅನಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್ ಅನ್ನು ಒಮ್ಮೆ ಪರಿಶೀಲಿಸಿ.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    '{en} ರ DSR ಅನ್ನು ನಾವು ಸರಿಪಡಿಸಿದ್ದೇವೆ. ದಯವಿಟ್ಟು ಇದನ್ನೇ ಬಳಸಿ, ಹಿಂದಿನ ಪ್ರತಿಯನ್ನು ಬಳಸಬೇಡಿ.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} ರ DSR ಸಿದ್ಧವಾಗಿದೆ. ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ಮಿತಿಯೊಳಗೆ ಇದೆ.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} ರ DSR ಸಿದ್ಧವಾಗಿದೆ. ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ಮಿತಿಯನ್ನು ಮೀರಿದೆ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ.',
  'Here are the daily sales for {en}.': '{en} ರ ದಿನದ ಮಾರಾಟ ಇಲ್ಲಿದೆ.',
  'DU OTP acknowledgement pending': 'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇರುವುದರಿಂದ IndianOil ನಿಮ್ಮ ಪೂರೈಕೆಯನ್ನು ನಿಲ್ಲಿಸಿದೆ. ಅದನ್ನು ಸಲ್ಲಿಸುವವರೆಗೆ ಈ ತಡೆ ಇರುತ್ತದೆ.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ. ತುಂಬಾ ಹೊತ್ತು ಹಾಗೇ ಬಿಟ್ಟರೆ IndianOil ನಿಮ್ಮ ಪೂರೈಕೆಯನ್ನು ನಿಲ್ಲಿಸಬಹುದು.',
  PENDING: 'ಬಾಕಿ',
  '1 acknowledgement': '1 ಸ್ವೀಕೃತಿ',
  '{n} acknowledgements': '{n} ಸ್ವೀಕೃತಿಗಳು',
  Nozzle: 'ನಾಜಲ್',
  'OTP date': 'OTP ದಿನಾಂಕ',
  'and {n} more — see the app': 'ಮತ್ತು {n} ಇನ್ನೂ ಇವೆ — ಆ್ಯಪ್‌ನಲ್ಲಿ ನೋಡಿ',
  'What is pending': 'ಬಾಕಿ ಇರುವುದು ಏನು',
  'What MDG needs from you': 'MDG ಗೆ ನಿಮ್ಮಿಂದ ಬೇಕಾದದ್ದು',
  'Why the DU was opened': 'DU ಅನ್ನು ಏಕೆ ತೆರೆಯಲಾಯಿತು',
  'DU service report': 'DU ಸರ್ವಿಸ್ ರಿಪೋರ್ಟ್',
  'Any other paper (if any)': 'ಬೇರೆ ಯಾವುದೇ ದಾಖಲೆ (ಇದ್ದರೆ)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF ಅಥವಾ ಫೋಟೋ ಸಾಕು. ಕ್ಯಾಲಿಬ್ರೇಶನ್ ದಿನಾಂಕವನ್ನು MDG ತುಂಬುತ್ತದೆ.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'ಕೆಳಗೆ “ನನ್ನ ಬದಲು ನೀವು ಮಾಡಿ” ಒತ್ತಿ — MDG ತಂಡ ನಿಮಗಾಗಿ ಅದನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸುತ್ತದೆ.',
  'Read from the IndianOil portal': 'IndianOil ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಲಾಗಿದೆ',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ ಮತ್ತು IndianOil ನಿಮ್ಮ ಸರಬರಾಜನ್ನು ನಿಲ್ಲಿಸಿದೆ. ಕೆಳಗಿನ “ನನ್ನ ಬದಲು ನೀವು ಮಾಡಿ” ಒತ್ತಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಮಾಡುತ್ತೇವೆ.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ. ಕೆಳಗಿನ “ನನ್ನ ಬದಲು ನೀವು ಮಾಡಿ” ಒತ್ತಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಮಾಡುತ್ತೇವೆ.',
  'A DU OTP acknowledgement is pending': 'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ ಮತ್ತು ಸರಬರಾಜು ನಿಂತಿದೆ. ನಾವು ಅದನ್ನು ನಿಮಗಾಗಿ ಸಲ್ಲಿಸಬಹುದು.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ. ನಾವು ಅದನ್ನು ನಿಮಗಾಗಿ ಸಲ್ಲಿಸಬಹುದು.',
  'We submitted the DU OTP acknowledgement': 'DU OTP ಸ್ವೀಕೃತಿಯನ್ನು ಸಲ್ಲಿಸಿದ್ದೇವೆ',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'ನಿಮ್ಮ DU OTP ಸ್ವೀಕೃತಿಯನ್ನು IndianOil ಗೆ ಸಲ್ಲಿಸಿದ್ದೇವೆ',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಈಗ ಯಾವುದೇ ತೆರೆದ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಪಾಯಿಂಟ್ ಕಾಣಿಸುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಸಲ್ಲಿಸಲು ಏನೂ ಇರಲಿಲ್ಲ.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS ಪೋರ್ಟಲ್ ನಿಮ್ಮ ಲಾಗಿನ್ ಒಪ್ಪಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಏನನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ ಮತ್ತು ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಈಗ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಏನನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ ಮತ್ತು ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಅರ್ಧಕ್ಕೇ ನಿಂತುಹೋಯಿತು: ಕೆಲವು ಪಾಯಿಂಟ್‌ಗಳು ಸೇವ್ ಆಗಿವೆ, ಆದರೆ ಸಲ್ಲಿಕೆ ಖಚಿತವಾಗಿಲ್ಲ. ನಾವು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಮೇಲೆ ಈಗ ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಇಂದು ಈಗಾಗಲೇ ಹಲವು ಬಾರಿ ನಡೆದಿದೆ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ ಮತ್ತು ಇಲ್ಲೇ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಕಂಪ್ಲೈಯನ್ಸ್ ಸಲ್ಲಿಸಲಾಗಿದೆ. IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {what} ನ {n} ಪಾಯಿಂಟ್(ಗಳನ್ನು) "ಹೌದು" (ಅನುಸರಿಸಲಾಗಿದೆ) ಎಂದು, ಕೈಗೊಂಡ ಕ್ರಮ "Done" ಎಂದು ಗುರುತಿಸಿ, ಸೇವ್ ಮಾಡಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'audit no.': 'ಆಡಿಟ್ ನಂ.',
  'The portal still shows some points as open. We will check and tell you here.':
    'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇನ್ನೂ ಕೆಲವು ಪಾಯಿಂಟ್‌ಗಳು ತೆರೆದಿರುವಂತೆ ತೋರಿಸುತ್ತಿದೆ. ನಾವು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  Page: 'ಪುಟ',
  'New fuel order': 'ಹೊಸ ಇಂಧನ ಆರ್ಡರ್',
  'How much?': 'ಎಷ್ಟು?',
  'For which day?': 'ಯಾವ ದಿನಕ್ಕೆ?',
  'Does the pump own a tanker?': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಸ್ವಂತ ಟ್ಯಾಂಕರ್ ಇದೆಯೇ?',
  'Which tanker?': 'ಯಾವ ಟ್ಯಾಂಕರ್?',
  'An order for this day is already there': 'ಈ ದಿನಕ್ಕೆ ಈಗಾಗಲೇ ಒಂದು ಆರ್ಡರ್ ಇದೆ',
  'Place order': 'ಆರ್ಡರ್ ಮಾಡಿ',
  'Not now': 'ಈಗ ಬೇಡ',
  'Start a new order': 'ಹೊಸ ಆರ್ಡರ್ ಶುರು ಮಾಡಿ',
  'Talk to MDG': 'MDG ಜೊತೆ ಮಾತನಾಡಿ',
  'I want to talk to the MDG team about the fuel order.':
    'ಇಂಧನ ಆರ್ಡರ್ ಬಗ್ಗೆ ನಾನು MDG ತಂಡದ ಜೊತೆ ಮಾತನಾಡಬೇಕು.',
  'Stop it': 'ಇದನ್ನು ನಿಲ್ಲಿಸಿ',
  'Placing the order on the portal…': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
  'It takes two or three minutes. The answer comes in this card.':
    'ಇದಕ್ಕೆ ಎರಡು ಅಥವಾ ಮೂರು ನಿಮಿಷ ಬೇಕು. ಉತ್ತರ ಈ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ.',
  'We will tell you here as soon as a tanker is assigned.':
    'ಟ್ಯಾಂಕರ್ ಹಂಚಿಕೆ ಆದ ತಕ್ಷಣ ನಾವು ನಿಮಗೆ ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.',
  'This order was not placed.': 'ಈ ಆರ್ಡರ್ ಮಾಡಲಾಗಿಲ್ಲ.',
  'This order did not go through. The new one is below.': 'ಈ ಆರ್ಡರ್ ಆಗಲಿಲ್ಲ. ಹೊಸದು ಕೆಳಗಿದೆ.',
  'This order was left unfinished.': 'ಈ ಆರ್ಡರ್ ಅರ್ಧಕ್ಕೇ ಉಳಿದಿದೆ.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'ಈ ಇಂಧನದ ಆರ್ಡರ್ ಈಗಲೇ ಮಾಡಲಾಗುತ್ತಿದೆ. ಅದರ ಉತ್ತರ ಬಂದ ನಂತರ ಹೊಸದನ್ನು ಮಾಡಿ.',
  'Order number {no}': 'ಆರ್ಡರ್ ನಂಬರ್ {no}',
  'Your tanker: {ch} KL': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್: {ch} KL',
  '₹{v} lakh': '₹{v} ಲಕ್ಷ',
  'This order was not found.': 'ಈ ಆರ್ಡರ್ ಸಿಗಲಿಲ್ಲ.',
  'The portal did not take the order — the account is {en} short.':
    'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಿಲ್ಲ — ಖಾತೆಯಲ್ಲಿ {en} ಕೊರತೆ ಇದೆ.',
  'Deposit the money, then try again.': 'ಹಣ ಜಮಾ ಮಾಡಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The portal did not take the order — the account is short of money.':
    'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಿಲ್ಲ — ಖಾತೆಯಲ್ಲಿ ಹಣ ಕಡಿಮೆ ಇದೆ.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಿಲ್ಲ — ಡಿಪೋದ ಟ್ಯಾಂಕರ್ {kl} KL ಗಿಂತ ದೊಡ್ಡದಿದೆ.',
  'Increase the total and try again.': 'ಒಟ್ಟು ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'The portal did not take the order. Nothing was ordered.':
    'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಿಲ್ಲ. ಏನನ್ನೂ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.',
  'Our team is looking into it.': 'ನಮ್ಮ ತಂಡ ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ.',
  'The portal said: "{said}"': 'ಪೋರ್ಟಲ್ ಹೇಳಿದ್ದು: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ಆರ್ಡರ್ ಆಯಿತೇ ಇಲ್ಲವೇ ಎಂದು ನಮಗೆ ತಿಳಿಯಲಿಲ್ಲ — ನಮ್ಮ ತಂಡ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸುತ್ತಿದೆ.',
  'The portal did not open in time, so the order was not placed.':
    'ಪೋರ್ಟಲ್ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ತೆರೆಯಲಿಲ್ಲ, ಹಾಗಾಗಿ ಆರ್ಡರ್ ಮಾಡಲಾಗಿಲ್ಲ.',
  'Only an owner can place an order.': 'ಮಾಲೀಕರು ಮಾತ್ರ ಆರ್ಡರ್ ಮಾಡಬಹುದು.',
  'This order can no longer be changed.': 'ಈ ಆರ್ಡರ್ ಅನ್ನು ಇನ್ನು ಬದಲಾಯಿಸಲು ಆಗುವುದಿಲ್ಲ.',
  'That day can no longer be ordered. Pick another day.':
    'ಆ ದಿನಕ್ಕೆ ಇನ್ನು ಆರ್ಡರ್ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ. ಬೇರೆ ದಿನ ಆಯ್ಕೆಮಾಡಿ.',
  'The portal does not offer this fuel for this pump.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಈ ಇಂಧನವನ್ನು ಪೋರ್ಟಲ್ ನೀಡುವುದಿಲ್ಲ.',
  'One order cannot carry more than 100 KL.':
    'ಒಂದು ಆರ್ಡರ್‌ನಲ್ಲಿ 100 KL ಗಿಂತ ಹೆಚ್ಚು ಇರಲು ಆಗುವುದಿಲ್ಲ.',
  'The depot does not take a load this small. Increase it.':
    'ಇಷ್ಟು ಚಿಕ್ಕ ಲೋಡ್ ಅನ್ನು ಡಿಪೋ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ. ಹೆಚ್ಚಿಸಿ.',
  'That amount cannot be ordered: 1 to 100 KL.':
    'ಆ ಪ್ರಮಾಣಕ್ಕೆ ಆರ್ಡರ್ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ: 1 ರಿಂದ 100 KL.',
  'That answer was not understood.': 'ಆ ಉತ್ತರ ಅರ್ಥವಾಗಲಿಲ್ಲ.',
  'It can no longer be stopped.': 'ಇದನ್ನು ಇನ್ನು ನಿಲ್ಲಿಸಲು ಆಗುವುದಿಲ್ಲ.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ಆರ್ಡರ್ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿದೆ; ಇದನ್ನು ಇನ್ನು ನಿಲ್ಲಿಸಲು ಆಗುವುದಿಲ್ಲ.',
  'That button was not understood.': 'ಆ ಬಟನ್ ಅರ್ಥವಾಗಲಿಲ್ಲ.',
  'This order has already moved on.': 'ಈ ಆರ್ಡರ್ ಈಗಾಗಲೇ ಮುಂದಿನ ಹಂತಕ್ಕೆ ಹೋಗಿದೆ.',
  'The order has changed. Please check the card again.':
    'ಆರ್ಡರ್ ಬದಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕಾರ್ಡ್ ಅನ್ನು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.',
  'First tell us: is this one more load?': 'ಮೊದಲು ನಮಗೆ ಹೇಳಿ: ಇದು ಇನ್ನೊಂದು ಲೋಡ್ ಆಗಿದೆಯೇ?',
  'The order is not complete or has changed. Please check the card.':
    'ಆರ್ಡರ್ ಪೂರ್ಣವಾಗಿಲ್ಲ ಅಥವಾ ಬದಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕಾರ್ಡ್ ಪರಿಶೀಲಿಸಿ.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'ಈ ಇಂಧನದ ಆರ್ಡರ್ ಈಗ ಮಾಡಲಾಗುತ್ತಿದೆ. ಇದನ್ನು ಅದರ ಉತ್ತರದ ನಂತರ ಮಾಡಿ.',
  'The last order’s answer is still coming. We will tell you here.':
    'ಹಿಂದಿನ ಆರ್ಡರ್‌ನ ಉತ್ತರ ಇನ್ನೂ ಬರುತ್ತಿದೆ. ನಾವು ನಿಮಗೆ ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ, ಹಾಗಾಗಿ ಆರ್ಡರ್ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ. "SDMS login" ಎಂದು ಬರೆಯಿರಿ.',
  'A new order for this day has appeared. Please check the card again.':
    'ಈ ದಿನಕ್ಕೆ ಹೊಸ ಆರ್ಡರ್ ಬಂದಿದೆ. ದಯವಿಟ್ಟು ಕಾರ್ಡ್ ಅನ್ನು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.',
  'Placing orders through us is off right now. Please talk to our team.':
    'ನಮ್ಮ ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡುವುದು ಈಗ ಬಂದ್ ಆಗಿದೆ. ದಯವಿಟ್ಟು ನಮ್ಮ ತಂಡದ ಜೊತೆ ಮಾತನಾಡಿ.',
  'This order is too old. Start a new one.': 'ಈ ಆರ್ಡರ್ ತುಂಬಾ ಹಳೆಯದು. ಹೊಸದನ್ನು ಶುರು ಮಾಡಿ.',
  'The order could not be placed just now. Please talk to our team.':
    'ಆರ್ಡರ್ ಅನ್ನು ಈಗ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಮ್ಮ ತಂಡದ ಜೊತೆ ಮಾತನಾಡಿ.',
  'This order is still open.': 'ಈ ಆರ್ಡರ್ ಇನ್ನೂ ತೆರೆದಿದೆ.',
  'This order’s chat was not found.': 'ಈ ಆರ್ಡರ್‌ನ ಚಾಟ್ ಸಿಗಲಿಲ್ಲ.',
  'New fuel order — choose in the card below and tap "Place order".':
    'ಹೊಸ ಇಂಧನ ಆರ್ಡರ್ — ಕೆಳಗಿನ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು "ಆರ್ಡರ್ ಮಾಡಿ" ಒತ್ತಿ.',
  'The same order is ready again — check it once and tap "Place order".':
    'ಅದೇ ಆರ್ಡರ್ ಮತ್ತೆ ಸಿದ್ಧವಾಗಿದೆ — ಒಮ್ಮೆ ಪರಿಶೀಲಿಸಿ ಮತ್ತು "ಆರ್ಡರ್ ಮಾಡಿ" ಒತ್ತಿ.',
  'The card could not be made just now. Please try again shortly.':
    'ಕಾರ್ಡ್ ಅನ್ನು ಈಗ ತಯಾರಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'Fuel order — please check:': 'ಇಂಧನ ಆರ್ಡರ್ — ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ:',
  'Fuel order — pump {code} — please check:':
    'ಇಂಧನ ಆರ್ಡರ್ — ಪೆಟ್ರೋಲ್ ಬಂಕ್ {code} — ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ:',
  'your own tanker': 'ನಿಮ್ಮದೇ ಟ್ಯಾಂಕರ್',
  'a hired tanker (IndianOil assigns one)': 'ಬಾಡಿಗೆ ಟ್ಯಾಂಕರ್ (IndianOil ಒಂದನ್ನು ಕೊಡುತ್ತದೆ)',
  'Split load: yes': 'ಲೋಡ್ ವಿಭಜನೆ: ಹೌದು',
  Total: 'ಒಟ್ಟು',
  'Reply "yes" to place it': 'ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಲು "ಹೌದು" ಎಂದು ಉತ್ತರಿಸಿ',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ಇದು ಮೇಲಿನ ಆರ್ಡರ್ ಅಲ್ಲದೆ ಇನ್ನೊಂದು ಹೆಚ್ಚುವರಿ ಲೋಡ್ ಆಗಿದೆ. ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಲು "ಹೌದು, ಇನ್ನೊಂದು" ಎಂದು ಉತ್ತರಿಸಿ',
  today: 'ಇಂದು',
  tomorrow: 'ನಾಳೆ',
  'day after tomorrow': 'ನಾಡಿದ್ದು',
  'It is placed only after the old order {no} is cancelled':
    'ಹಳೆಯ ಆರ್ಡರ್ {no} ರದ್ದಾದ ನಂತರ ಮಾತ್ರ ಇದು ಆರ್ಡರ್ ಆಗುತ್ತದೆ',
  'Another order for that day': 'ಅದೇ ದಿನಕ್ಕೆ ಇನ್ನೊಂದು ಆರ್ಡರ್',
  'An order for a day nearby': 'ಹತ್ತಿರದ ದಿನಕ್ಕೆ ಒಂದು ಆರ್ಡರ್',
  'Being cancelled': 'ರದ್ದು ಮಾಡಲಾಗುತ್ತಿದೆ',
  'being placed now': 'ಈಗ ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
  'order {no}': 'ಆರ್ಡರ್ {no}',
  'your order': 'ನಿಮ್ಮ ಆರ್ಡರ್',
  "The portal's order list was last read at {at}; it is read again before placing":
    'ಪೋರ್ಟಲ್‌ನ ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಕೊನೆಯದಾಗಿ {at} ಕ್ಕೆ ಓದಲಾಗಿತ್ತು; ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ಮತ್ತೆ ಓದಲಾಗುತ್ತದೆ',
  "The portal's order list has not been read yet; it is read before placing":
    'ಪೋರ್ಟಲ್‌ನ ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಇನ್ನೂ ಓದಿಲ್ಲ; ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ಓದಲಾಗುತ್ತದೆ',
  'Understood from a voice note — please check the figures':
    'ವಾಯ್ಸ್ ನೋಟ್‌ನಿಂದ ಅರ್ಥಮಾಡಿಕೊಂಡದ್ದು — ದಯವಿಟ್ಟು ಅಂಕಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil ಹಣ ಪರಿಶೀಲಿಸುತ್ತದೆ; ಕಡಿಮೆ ಇದ್ದರೆ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ',
  'Please check the {en} once more': 'ದಯವಿಟ್ಟು {en} ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  date: 'ದಿನಾಂಕ',
  fuel: 'ಇಂಧನ',
  quantity: 'ಪ್ರಮಾಣ',
  tanker: 'ಟ್ಯಾಂಕರ್',
  'split load': 'ಲೋಡ್ ಭಾಗ ಮಾಡುವುದು',
  pump: 'ಪೆಟ್ರೋಲ್ ಬಂಕ್',
  order: 'ಆರ್ಡರ್',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ಎಲ್ಲಾ ಟ್ಯಾಂಕ್‌ಗಳು ಹಿಡಿಯುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ({k2} KL)',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: ಆ ದಿನ ಸುಮಾರು {k} KL ಗೆ ಜಾಗ ಇರುತ್ತದೆ ({asOf} ಲೋಡ್ ಪ್ಲಾನ್ ಪ್ರಕಾರ); ಆರ್ಡರ್ {k2} KL ಇದೆ',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL ಕಳೆದ 2 ತಿಂಗಳ ಅತಿ ದೊಡ್ಡ ಆರ್ಡರ್‌ಗಿಂತ ತುಂಬಾ ಹೆಚ್ಚು ({k2} KL)',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'ಒಟ್ಟು {k} KL ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಟ್ಯಾಂಕರ್‌ಗಿಂತ ಕಡಿಮೆ ({k2} KL) — ಪ್ಲಾಂಟ್ ಇದನ್ನು ನಿರಾಕರಿಸಬಹುದು',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್‌ನ ಚೇಂಬರ್‌ಗಳು ({ch} KL) ಪೂರ್ತಿ ತುಂಬುವುದಿಲ್ಲ — ದಯವಿಟ್ಟು ಪ್ರಮಾಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} ದಿನ ಡಿಪೋ ಮುಚ್ಚಿದೆ — ಲೋಡ್ ಮುಂದಿನ ತೆರೆದ ದಿನ ಹೊರಡಬಹುದು',
  'The portal has been failing since {at} — placing it may take longer':
    '{at} ರಿಂದ ಪೋರ್ಟಲ್ ವಿಫಲವಾಗುತ್ತಿದೆ — ಆರ್ಡರ್ ಮಾಡಲು ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯಬಹುದು',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} ಕ್ಕೆ IndianOil ಪೂರೈಕೆ ಬಂದ್ ಆಗಿದೆ ಎಂದು ತೋರಿಸಿತ್ತು{said} — ಈಗಲೂ ಹಾಗೆಯೇ ಇದ್ದರೆ ಆರ್ಡರ್ ನಿರಾಕರಿಸಲಾಗುತ್ತದೆ',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'ಹಿಂದಿನ ಆರ್ಡರ್ ಹಣ ಕಡಿಮೆ ಇದ್ದುದರಿಂದ ನಿರಾಕರಿಸಲಾಯಿತು, ಅದರ ನಂತರ ಕ್ರೆಡಿಟ್ ರಿಪೋರ್ಟ್ ಬಂದಿಲ್ಲ — ಹಣ ಇದ್ದರೆ ಮಾತ್ರ ಈ ಆರ್ಡರ್ ಆಗುತ್ತದೆ',
  'The portal said: "{text}"': 'ಪೋರ್ಟಲ್ ಹೇಳಿದ್ದು: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'ಒಂದು ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿತ್ತು — {no} (ಈಗಷ್ಟೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಂಡಿದೆ).',
  'Tanker assigned — {no}.': 'ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ — {no}.',
  'Tanker number: *{tt}*': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ: *{tt}*',
  'Tanker assigned: {tt}': 'ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ: {tt}',
  'Tanker was assigned': 'ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ',
  Delivery: 'ಡೆಲಿವರಿ',
  'It was tanker {oldTt} before.': 'ಮೊದಲು ಅದು ಟ್ಯಾಂಕರ್ {oldTt} ಆಗಿತ್ತು.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'ಈ ಆರ್ಡರ್ ಈಗಾಗಲೇ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇದೆ ({no}), ಆದ್ದರಿಂದ ಮತ್ತೆ ಹಾಕಿಲ್ಲ.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆಗಿದೆ — ಅದು ಆರ್ಡರ್ ಪಟ್ಟಿಯಲ್ಲಿದೆ ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಲಾಗಿದೆ{n1}.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'ನೀವು ಅದನ್ನು ನಿಲ್ಲಿಸಲು ಕೇಳಿದ್ದಿರಿ, ಆದರೆ ಅದು ಈಗಾಗಲೇ ಹಾಕಲಾಗಿತ್ತು. ಅದನ್ನು ರದ್ದುಮಾಡಲು "ರದ್ದು" ಎಂದು ಬರೆಯಿರಿ — ನೀವು "ಹೌದು" ಎಂದ ನಂತರವೇ ಅದು ರದ್ದಾಗುತ್ತದೆ.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil ಪೋರ್ಟಲ್ ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ. ಏನೂ ಆರ್ಡರ್ ಆಗಿಲ್ಲ.',
  'available limit {v}': 'ಲಭ್ಯ ಮಿತಿ {v}',
  'due {v}{n2}': 'ಬಾಕಿ {v}{n2}',
  'overdue {v}': 'ಮೀರಿದ ಬಾಕಿ {v}',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'ನಿಮ್ಮ ಖಾತೆ Cash & Carry ನಲ್ಲಿ ಇದೆ — ಕ್ರೆಡಿಟ್ ಇಲ್ಲ; ಆರ್ಡರ್‌ಗೆ ಮೊದಲೇ ಹಣ ಜಮಾ ಆಗಿರಬೇಕು.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮಿತಿಯ ಪರಿಶೀಲನಾ ದಿನಾಂಕ ಮುಗಿದಿದೆ — IndianOil ಮಿತಿಯನ್ನು ತಡೆಹಿಡಿದಿರಬಹುದು; ದಯವಿಟ್ಟು ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'ಆ ಮೊತ್ತವನ್ನು ಜಮಾ ಮಾಡಿ, ನಂತರ ಮತ್ತೆ ಆರ್ಡರ್ ಕೇಳಿ — ಅದನ್ನು ನಿಮಗೆ ಓದಿ ಹೇಳಲಾಗುತ್ತದೆ ಮತ್ತು ನೀವು "ಹೌದು" ಎಂದ ನಂತರ ಹಾಕಲಾಗುತ್ತದೆ.',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'ಪ್ಲಾಂಟ್‌ನ ಅತಿ ಚಿಕ್ಕ ಟ್ಯಾಂಕರ್ ಈ ಆರ್ಡರ್‌ಗಿಂತ ದೊಡ್ಡದು — ಒಟ್ಟು {total} KL ತೀರಾ ಕಡಿಮೆ.{n2} ಮತ್ತೆ ಆರ್ಡರ್ ಮಾಡಿ.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'ನಮ್ಮ ತಂಡ ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ; ಬೇಕಿದ್ದರೆ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ಪೋರ್ಟಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ, ಆದರೆ ಪೋರ್ಟಲ್‌ನ ಉತ್ತರವನ್ನು ಓದಲಾಗಲಿಲ್ಲ. ನಾವು ಪೋರ್ಟಲ್‌ನ ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ ಮತ್ತು ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'Until then, please do not place the same order on the portal yourself.':
    'ಅಲ್ಲಿಯವರೆಗೆ, ದಯವಿಟ್ಟು ಅದೇ ಆರ್ಡರ್ ಅನ್ನು ನೀವೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಬೇಡಿ.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'ನೀವು "ಹೌದು" ಎಂದ 30 ನಿಮಿಷಗಳೊಳಗೆ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಲಾಗಲಿಲ್ಲ',
  'placing orders is switched off just now': 'ಆರ್ಡರ್ ಹಾಕುವುದನ್ನು ಈಗ ಆಫ್ ಮಾಡಲಾಗಿದೆ',
  "the portal's form did not match your order, so Submit was not pressed":
    'ಪೋರ್ಟಲ್‌ನ ಫಾರ್ಮ್ ನಿಮ್ಮ ಆರ್ಡರ್‌ಗೆ ಹೊಂದಲಿಲ್ಲ, ಆದ್ದರಿಂದ Submit ಒತ್ತಲಿಲ್ಲ',
  'the portal does not offer that fuel for your outlet':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಆ ಇಂಧನವನ್ನು ಪೋರ್ಟಲ್ ನೀಡುವುದಿಲ್ಲ',
  'the portal did not accept the delivery date': 'ಪೋರ್ಟಲ್ ಡೆಲಿವರಿ ದಿನಾಂಕವನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ',
  'the portal did not accept the quantity': 'ಪೋರ್ಟಲ್ ಪ್ರಮಾಣವನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ',
  "the portal's order screen did not look the way it should":
    'ಪೋರ್ಟಲ್‌ನ ಆರ್ಡರ್ ಸ್ಕ್ರೀನ್ ಇರಬೇಕಾದ ರೀತಿಯಲ್ಲಿ ಕಾಣಲಿಲ್ಲ',
  'the portal was too slow': 'ಪೋರ್ಟಲ್ ತುಂಬಾ ನಿಧಾನವಾಗಿತ್ತು',
  'the last check before pressing Submit did not allow it':
    'Submit ಒತ್ತುವ ಮೊದಲಿನ ಕೊನೆಯ ಪರಿಶೀಲನೆ ಅದಕ್ಕೆ ಅನುಮತಿಸಲಿಲ್ಲ',
  "IndianOil refused the pump's SDMS password":
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ SDMS ಪಾಸ್ವರ್ಡ್ ಅನ್ನು IndianOil ತಿರಸ್ಕರಿಸಿತು',
  "we do not have the pump's SDMS login": 'ನಮ್ಮ ಬಳಿ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ SDMS ಲಾಗಿನ್ ಇಲ್ಲ',
  'fuel ordering is paused for this pump on our side':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಇಂಧನ ಆರ್ಡರ್ ಮಾಡುವುದನ್ನು ನಮ್ಮ ಕಡೆಯಿಂದ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  'placing orders through us is not switched on for this pump yet':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ನಮ್ಮ ಮೂಲಕ ಆರ್ಡರ್ ಹಾಕುವುದನ್ನು ಇನ್ನೂ ಆನ್ ಮಾಡಿಲ್ಲ',
  'ordering through us is not set up for this pump':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ನಮ್ಮ ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡುವುದನ್ನು ಸೆಟ್ ಮಾಡಿಲ್ಲ',
  'we have paused placing orders for now':
    'ಆರ್ಡರ್ ಹಾಕುವುದನ್ನು ನಾವು ಸದ್ಯಕ್ಕೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಿದ್ದೇವೆ',
  'the portal did not open in the 30 minutes after your "yes"':
    'ನೀವು "ಹೌದು" ಎಂದ 30 ನಿಮಿಷಗಳಲ್ಲಿ ಪೋರ್ಟಲ್ ತೆರೆಯಲಿಲ್ಲ',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'ನೀವು "ಹೌದು" ಎಂದ 30 ನಿಮಿಷಗಳಲ್ಲಿ ಪೋರ್ಟಲ್‌ನ ಕ್ಯಾಪ್ಚಾ ದಾಟಲು ಆಗಲಿಲ್ಲ',
  'the portal had this login on hold for a while':
    'ಪೋರ್ಟಲ್ ಈ ಲಾಗಿನ್ ಅನ್ನು ಸ್ವಲ್ಪ ಸಮಯ ತಡೆಹಿಡಿದಿತ್ತು',
  'someone was working on the portal with the same login':
    'ಅದೇ ಲಾಗಿನ್‌ನಿಂದ ಯಾರೋ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದರು',
  'the delivery date passed before it could be placed':
    'ಆರ್ಡರ್ ಹಾಕುವ ಮೊದಲೇ ಡೆಲಿವರಿ ದಿನಾಂಕ ಮುಗಿದುಹೋಯಿತು',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'ಪೋರ್ಟಲ್‌ನ ಆರ್ಡರ್ ಪಟ್ಟಿ ಆ ದಿನಾಂಕದವರೆಗೆ ತಲುಪಲಿಲ್ಲ, ಆದ್ದರಿಂದ ನಕಲು ಆರ್ಡರ್ ಇಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಆಗಲಿಲ್ಲ',
  'after your "yes", another order of the same kind appeared on the portal':
    'ನೀವು "ಹೌದು" ಎಂದ ನಂತರ, ಅದೇ ರೀತಿಯ ಇನ್ನೊಂದು ಆರ್ಡರ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಾಣಿಸಿಕೊಂಡಿತು',
  'the old order was not cancelled, so the new one was not placed':
    'ಹಳೆಯ ಆರ್ಡರ್ ರದ್ದಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಹೊಸದನ್ನು ಹಾಕಲಿಲ್ಲ',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'ಹಳೆಯ ಆರ್ಡರ್ ರದ್ದಾಗಿದೆ ಎಂದು ನಮಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಆಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಹೊಸದನ್ನು ಹಾಕಲಿಲ್ಲ',
  'you asked to stop it': 'ನೀವು ಅದನ್ನು ನಿಲ್ಲಿಸಲು ಕೇಳಿದ್ದಿರಿ',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'ಈ ಇಂಧನ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಕಾಂಟ್ರಾಕ್ಟ್‌ನಲ್ಲಿದೆ; ನಾವು ಕಾಂಟ್ರಾಕ್ಟ್ ಇಂಧನಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡುವುದಿಲ್ಲ',
  'our team checked the portal: this order was not placed':
    'ನಮ್ಮ ತಂಡ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿದೆ: ಈ ಆರ್ಡರ್ ಹಾಕಿಲ್ಲ',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'ನಿಮ್ಮ ಹಿಂದಿನ ಆರ್ಡರ್ ಅನ್ನು ಪೋರ್ಟಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ ಮತ್ತು ಅದರ ಉತ್ತರವನ್ನು ಇನ್ನೂ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ; ಅದೇ ಆರ್ಡರ್ ಎರಡು ಬಾರಿ ಹಾಕದಿರಲು, ಇದನ್ನು ಕಳುಹಿಸಿಲ್ಲ. ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತದೆ',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ಚಾಟ್‌ನ SDMS ಪಾಸ್ವರ್ಡ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಹಾಕಿ ("SDMS password" ಎಂದು ಬರೆಯಿರಿ), ನಂತರ ಮತ್ತೆ ಆರ್ಡರ್ ಕೇಳಿ. ಅಷ್ಟರಲ್ಲಿ ನೀವೇ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಬಹುದು.',
  'You can place it on the portal yourself, or tell us here.':
    'ನೀವೇ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಬಹುದು, ಅಥವಾ ಇಲ್ಲೇ ನಮಗೆ ತಿಳಿಸಿ.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'ತುರ್ತು ಇದ್ದರೆ, ನೀವೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಿ; ಇಲ್ಲದಿದ್ದರೆ ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'ಇನ್ನೊಂದು ಲೋಡ್ ಬೇಕಿದ್ದರೆ, ಮತ್ತೆ ಕೇಳಿ — ಈಗಾಗಲೇ ಇರುವ ಆರ್ಡರ್ ಅನ್ನು ಮೊದಲು ತೋರಿಸಲಾಗುತ್ತದೆ.',
  'Ask again if you still need it.': 'ಇನ್ನೂ ಬೇಕಿದ್ದರೆ ಮತ್ತೆ ಕೇಳಿ.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಹಾಕಲಾಗಿಲ್ಲ{n1}. ಏನೂ ಆರ್ಡರ್ ಆಗಿಲ್ಲ.',
  'Already on the portal: {n1}': 'ಈಗಾಗಲೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿದೆ: {n1}',
  '{No} is cancelled on the portal.': '{No} ಅನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಲಾಗಿದೆ.',
  'The portal did not cancel {no}.': 'ಪೋರ್ಟಲ್ {no} ಅನ್ನು ರದ್ದುಮಾಡಲಿಲ್ಲ.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} ಗೆ ರದ್ದು ಒತ್ತಲಾಯಿತು, ಆದರೆ ಪೋರ್ಟಲ್‌ನ ಉತ್ತರವನ್ನು ಓದಲಾಗಲಿಲ್ಲ. ನಾವು ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} ರದ್ದಾಗಲಿಲ್ಲ — 30 ನಿಮಿಷಗಳೊಳಗೆ ಪೋರ್ಟಲ್ ತಲುಪಲು ಆಗಲಿಲ್ಲ.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} ಈಗ IndianOil ಆರ್ಡರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ರದ್ದುಮಾಡಲು ಏನೂ ಉಳಿದಿಲ್ಲ. ನಾವು ಏನನ್ನೂ ಬದಲಾಯಿಸಿಲ್ಲ.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'ರದ್ದುಮಾಡಿದ ಅಥವಾ ಹಿಂಪಡೆದ, ಇನ್ನೂ ನಡೆಯದ ಆರ್ಡರ್ ಅನ್ನು ಪೋರ್ಟಲ್ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕುತ್ತದೆ — ಅದನ್ನು "ರದ್ದಾಗಿದೆ" ಎಂದು ತೋರಿಸುವುದಿಲ್ಲ. ಆ ದಿನಕ್ಕೆ ನಿಮಗೆ ಇನ್ನೂ ಇಂಧನ ಬೇಕಿದ್ದರೆ, ಹೊಸ ಆರ್ಡರ್ ಕೇಳಿ.',
  '{No} was not cancelled — {en}. Nothing changed.': '{No} ರದ್ದಾಗಲಿಲ್ಲ — {en}. ಏನೂ ಬದಲಾಗಿಲ್ಲ.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} ರದ್ದಾಗಲಿಲ್ಲ — ಪೋರ್ಟಲ್ ಅದನ್ನು ರದ್ದುಮಾಡಲು ಅವಕಾಶ ನೀಡಲಿಲ್ಲ, ಅಥವಾ ನಾವು ಆರಿಸಬಹುದಾದ ಯಾವುದೇ ಕಾರಣವನ್ನು ನೀಡಲಿಲ್ಲ. ಏನೂ ಬದಲಾಗಿಲ್ಲ.',
  'If needed, you can cancel it on the portal yourself.':
    'ಬೇಕಿದ್ದರೆ, ನೀವೇ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಬಹುದು.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'ಈಗಾಗಲೇ ಒಂದು ಟ್ಯಾಂಕರ್ ಅದರ ಮೇಲೆ ಇದೆ, ಮತ್ತು ರದ್ದುಮಾಡಿದರೆ ಟ್ಯಾಂಕರ್ ನಿಲ್ಲುತ್ತದೆ ಎಂಬುದು ಖಚಿತವಿಲ್ಲ',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'ದಯವಿಟ್ಟು ತಕ್ಷಣ ಡಿಪೋ ಅಥವಾ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ; ನಮ್ಮ ತಂಡವೂ ನೋಡುತ್ತಿದೆ.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'ಪೋರ್ಟಲ್‌ನ ರದ್ದತಿ ಕಾರಣಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ನಿಮ್ಮ ಪರವಾಗಿ ನಾವು ಆರಿಸಬಹುದಾದ ಯಾವುದೂ ಇರಲಿಲ್ಲ',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ. ಬೇಕಿದ್ದರೆ, ನೀವೇ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಬಹುದು.',
  "this order is no longer on the portal's list — it may already be gone":
    'ಈ ಆರ್ಡರ್ ಈಗ ಪೋರ್ಟಲ್‌ನ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ — ಅದು ಈಗಾಗಲೇ ಹೋಗಿರಬಹುದು',
  "We'll check the portal and tell you here.": 'ನಾವು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'ಚಾಟ್‌ನಲ್ಲಿ "SDMS password" ಎಂದು ಬರೆದು ಹೊಸದನ್ನು ಹಾಕಿ. ಅಷ್ಟರಲ್ಲಿ ನೀವೇ ಅದನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಬಹುದು.',
  'This order': 'ಈ ಆರ್ಡರ್',
  ' — as checked at {seen}': ' — {seen} ರಂತೆ ಪರಿಶೀಲಿಸಿದ್ದು',
  '{no} was NOT placed on the portal{n2} ({what})':
    '{no} ಅನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಲಾಗಿಲ್ಲ{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} ಅನ್ನು ಪೋರ್ಟಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ ಆದರೆ ಅದರ ಉತ್ತರವನ್ನು ಓದಲಾಗಲಿಲ್ಲ ({what}) — ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ; ಅಷ್ಟರಲ್ಲಿ ದಯವಿಟ್ಟು ಅದನ್ನು ಮತ್ತೆ ಹಾಕಬೇಡಿ',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} ಅನ್ನು ಈಗ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಲಾಗುತ್ತಿದೆ ({what}) — ಉತ್ತರ ಕೆಲವು ನಿಮಿಷಗಳಲ್ಲಿ ಇಲ್ಲಿಗೆ ಬರುತ್ತದೆ',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇದೆ ({what}){status}; ಇನ್ನೂ ಟ್ಯಾಂಕರ್ ಇಲ್ಲ{checked}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} ಗೆ ಇನ್ವಾಯ್ಸ್ ಆಗಿದೆ (ಇನ್ವಾಯ್ಸ್ {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮುಚ್ಚಲಾಗಿದೆ{status} — ನಾವು ಅದನ್ನು ರದ್ದುಮಾಡಿಲ್ಲ ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'ಪೋರ್ಟಲ್ ಈ ಆರ್ಡರ್ ಅನ್ನು ಸ್ವೀಕರಿಸಲಿಲ್ಲ ({what}){n2}',
  'If needed, speak to the sales officer.': 'ಬೇಕಿದ್ದರೆ, ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ಡೆಲಿವರಿ ಇಂದು, ಆದರೆ ಮಧ್ಯಾಹ್ನ 3 ಗಂಟೆಯ ಪರಿಶೀಲನೆಯವರೆಗೂ ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಲಿಲ್ಲ.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'ಬೇಕಿದ್ದರೆ, ಡಿಪೋ ಅಥವಾ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ. ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾದ ತಕ್ಷಣ ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'Status on the portal: "{status}"': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ: "{status}"',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'ಇನ್ನು ಬೇಕಾಗಿಲ್ಲದಿದ್ದರೆ, "ರದ್ದು" ಎಂದು ಬರೆಯಿರಿ — ನೀವು "ಹೌದು" ಎಂದ ನಂತರವೇ ಅದು ರದ್ದಾಗುತ್ತದೆ. ಬೇಕಿದ್ದರೆ, ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} ಅನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮುಚ್ಚಲಾಗಿದೆ — ನಾವು ಅದನ್ನು ರದ್ದುಮಾಡಿಲ್ಲ.',
  'The tanker told earlier will not come on this order.':
    'ಮೊದಲು ತಿಳಿಸಿದ ಟ್ಯಾಂಕರ್ ಈ ಆರ್ಡರ್‌ಗೆ ಬರುವುದಿಲ್ಲ.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'ಇನ್ನೂ ಇಂಧನ ಬೇಕಿದ್ದರೆ, ಹೊಸ ಆರ್ಡರ್ ಕೇಳಿ, ಅಥವಾ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  'The tanker on {orderLabel} has changed.': '{orderLabel} ನ ಟ್ಯಾಂಕರ್ ಬದಲಾಗಿದೆ.',
  'Tanker number now: {tt}{n2}': 'ಈಗಿನ ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ: {tt}{n2}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} ನ ಟ್ಯಾಂಕರ್ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ವಿವರಗಳು ಬಂದಿವೆ.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'ಗಮನಿಸಿ: ಒಂದೇ ದಿನ ಮತ್ತು ಒಂದೇ ಇಂಧನಕ್ಕೆ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಎರಡು ತೆರೆದ ಆರ್ಡರ್‌ಗಳಿವೆ — {orderLabel} ಮತ್ತು ಆರ್ಡರ್ {other}.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'ನಿಮಗೆ ಎರಡೂ ಬೇಕಿದ್ದರೆ, ಏನೂ ಮಾಡಬೇಕಿಲ್ಲ. ಒಂದು ತಪ್ಪಾಗಿದ್ದರೆ, ನಮಗೆ ತಿಳಿಸಿ — ನಾವು ಯಾವುದನ್ನೂ ನಮ್ಮಷ್ಟಕ್ಕೆ ರದ್ದುಮಾಡುವುದಿಲ್ಲ.',
  "the portal's captcha is not getting through": 'ಪೋರ್ಟಲ್‌ನ ಕ್ಯಾಪ್ಚಾ ದಾಟುತ್ತಿಲ್ಲ',
  'the portal has put the login on hold for a while': 'ಪೋರ್ಟಲ್ ಲಾಗಿನ್ ಅನ್ನು ಸ್ವಲ್ಪ ಸಮಯ ತಡೆಹಿಡಿದಿದೆ',
  'someone is working on the portal with the same login':
    'ಅದೇ ಲಾಗಿನ್‌ನಿಂದ ಯಾರೋ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ',
  'the portal is not opening just now': 'ಪೋರ್ಟಲ್ ಈಗ ತೆರೆಯುತ್ತಿಲ್ಲ',
  'Your fuel order is not placed yet — {en}.': 'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಇನ್ನೂ ಹಾಕಲಾಗಿಲ್ಲ — {en}.',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    '{n1} ವರೆಗೆ ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತಲೇ ಇರುತ್ತೇವೆ ಮತ್ತು ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ. ತುರ್ತು ಇದ್ದರೆ, ನೀವೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಬಹುದು — ನಂತರ ಇಲ್ಲೇ ನಮಗೆ ತಿಳಿಸಿ, ಆಗ ಅದನ್ನು ಎರಡು ಬಾರಿ ಹಾಕುವುದಿಲ್ಲ.',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ SDMS ಪಾಸ್ವರ್ಡ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ತೆರೆದ ಆರ್ಡರ್‌ಗಳನ್ನು ನಮಗೆ ನೋಡಲು ಆಗುತ್ತಿಲ್ಲ — ಸದ್ಯಕ್ಕೆ ಟ್ಯಾಂಕರ್‌ಗಳ ಬಗ್ಗೆ ನಿಮಗೆ ತಿಳಿಯುವುದಿಲ್ಲ.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಇಂಧನ ಆರ್ಡರ್‌ಗಳ ಪರಿಶೀಲನೆಯನ್ನು ನಮ್ಮ ಕಡೆಯಿಂದ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಸದ್ಯಕ್ಕೆ ಟ್ಯಾಂಕರ್‌ಗಳ ಬಗ್ಗೆ ನಿಮಗೆ ತಿಳಿಯುವುದಿಲ್ಲ.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'ಚಾಟ್‌ನಲ್ಲಿ "SDMS password" ಎಂದು ಬರೆದು ಹೊಸದನ್ನು ಹಾಕಿ; ಪರಿಶೀಲನೆಗಳು ತಾನಾಗಿಯೇ ಮತ್ತೆ ಶುರುವಾಗುತ್ತವೆ.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ಅಷ್ಟರಲ್ಲಿ ನೀವೇ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಬಹುದು, ಅಥವಾ ಇಲ್ಲೇ ನಮಗೆ ತಿಳಿಸಿ.',
  'The portal did not open just now{n1}.': 'ಪೋರ್ಟಲ್ ಈಗ ತೆರೆಯಲಿಲ್ಲ{n1}.',
  'Checked the portal just now ({istClock}):': 'ಈಗಷ್ಟೇ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿದೆವು ({istClock}):',
  'There is no open order.': 'ಯಾವುದೇ ತೆರೆದ ಆರ್ಡರ್ ಇಲ್ಲ.',
  'Diesel (HSD)': 'ಡೀಸೆಲ್ (HSD)',
  'Petrol (MS)': 'ಪೆಟ್ರೋಲ್ (MS)',
  'The photo is not clear': 'ಫೋಟೋ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ',
  'It is the wrong page': 'ಇದು ತಪ್ಪು ಪುಟ',
  "The numbers don't match": 'ಸಂಖ್ಯೆಗಳು ಹೊಂದುತ್ತಿಲ್ಲ',
  'It is not updated for today': 'ಇದು ಇಂದಿಗೆ ಅಪ್‌ಡೇಟ್ ಆಗಿಲ್ಲ',
  'Kavach: please send again': 'Kavach: ದಯವಿಟ್ಟು ಮತ್ತೆ ಕಳುಹಿಸಿ',
  'Kavach: a note from MDG': 'Kavach: MDG ಯಿಂದ ಒಂದು ಟಿಪ್ಪಣಿ',
  Opening: 'ಆರಂಭಿಕ',
  'DSR book — figures of {label}': 'DSR ರಿಜಿಸ್ಟರ್ — {label} ರ ಅಂಕಿಅಂಶಗಳು',
  Time: 'ಸಮಯ',
  'Floor clean': 'ನೆಲ ಸ್ವಚ್ಛ',
  'Soap / tissue': 'ಸೋಪ್ / ಟಿಶ್ಯೂ',
  'Cleaned by': 'ಸ್ವಚ್ಛಗೊಳಿಸಿದವರು',
  Signature: 'ಸಹಿ',
  'Toilet inspection sheet — {shortDate}': 'ಶೌಚಾಲಯ ತಪಾಸಣೆ ಹಾಳೆ — {shortDate}',
  Cleaned: 'ಸ್ವಚ್ಛಗೊಳಿಸಲಾಗಿದೆ',
  Sign: 'ಸಹಿ',
  'Bathroom cleaning sheet — display on the door': 'ಸ್ನಾನಗೃಹ ಸ್ವಚ್ಛತೆ ಹಾಳೆ — ಬಾಗಿಲ ಮೇಲೆ ಪ್ರದರ್ಶಿಸಿ',
  'Outlet phone': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಫೋನ್',
  'Waiting for the DSR of {label}.': '{label} ರ DSR ಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  'The DSR of {label} is being made again.': '{label} ರ DSR ಅನ್ನು ಮತ್ತೆ ತಯಾರಿಸಲಾಗುತ್ತಿದೆ.',
  'The DSR of {label} is being checked.': '{label} ರ DSR ಅನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
  'The DSR of {label} has no figures yet.': '{label} ರ DSR ನಲ್ಲಿ ಇನ್ನೂ ಅಂಕಿಅಂಶಗಳಿಲ್ಲ.',
  'Variation is outside the limit for {names} on {label}.':
    '{label} ರಂದು {names} ಗೆ ವ್ಯತ್ಯಾಸ ಮಿತಿಯ ಹೊರಗಿದೆ.',
  'All products within the limit on {label}.': '{label} ರಂದು ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಮಿತಿಯೊಳಗಿವೆ.',
  'Register page of {label} received.': '{label} ರ ರಿಜಿಸ್ಟರ್ ಪುಟ ಬಂದಿದೆ.',
  'Waiting for the register page photo of {label}.':
    '{label} ರ ರಿಜಿಸ್ಟರ್ ಪುಟದ ಫೋಟೋಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  'Weights & measures certificate': 'ತೂಕ ಮತ್ತು ಅಳತೆ ಪ್ರಮಾಣಪತ್ರ',
  'PESO licence': 'PESO ಪರವಾನಗಿ',
  'Your {en} expiry date is not filled in yet.':
    'ನಿಮ್ಮ {en} ಅವಧಿ ಮುಗಿಯುವ ದಿನಾಂಕವನ್ನು ಇನ್ನೂ ತುಂಬಿಲ್ಲ.',
  'Your {en} expiry date could not be read.': 'ನಿಮ್ಮ {en} ಅವಧಿ ಮುಗಿಯುವ ದಿನಾಂಕವನ್ನು ಓದಲು ಆಗಲಿಲ್ಲ.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'ನಿಮ್ಮ {en} {expiresOn} ರಂದು ಅವಧಿ ಮುಗಿದಿದೆ. ನವೀಕರಿಸಿ.',
  'Valid till {expiresOn}.': '{expiresOn} ವರೆಗೆ ಮಾನ್ಯವಾಗಿದೆ.',
  'No mock drill has been filed yet.': 'ಇನ್ನೂ ಯಾವ ಮಾಕ್ ಡ್ರಿಲ್ ಅನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ.',
  'The last mock drill is too old. A new one is due.':
    'ಕೊನೆಯ ಮಾಕ್ ಡ್ರಿಲ್ ತುಂಬಾ ಹಳೆಯದು. ಹೊಸದು ಬಾಕಿ ಇದೆ.',
  'Mock drill filed on {istDateKey}.': 'ಮಾಕ್ ಡ್ರಿಲ್ ಅನ್ನು {istDateKey} ರಂದು ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'The safety declaration of {label} is not filed yet.':
    '{label} ರ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಇನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ.',
  'Safety declaration of {label} filed.': '{label} ರ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} ರ ಸುರಕ್ಷತಾ ಘೋಷಣೆ ಆಗಲಿಲ್ಲ. MDG ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ.',
  'MDG is checking this.': 'MDG ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ.',
  'Entries other than fuel and payments': 'ಇಂಧನ ಮತ್ತು ಪಾವತಿಗಳ ಹೊರತಾದ ನಮೂದುಗಳು',
  'Nothing unusual': 'ಅಸಾಮಾನ್ಯವಾದುದು ಏನೂ ಇಲ್ಲ',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'ಇಂಧನ, ನಿಮ್ಮ ಜಮಾಗಳು ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ {p} ಹೊರತಾಗಿ ಏನೂ ಬಂದಿಲ್ಲ.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೊರತಾದುದು ಏನೂ ಇಲ್ಲ — ಇಂಧನ, ನಿಮ್ಮ ಜಮಾಗಳು ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ ಮಾತ್ರ.',
  'Entries other than fuel and your deposits': 'ಇಂಧನ ಮತ್ತು ನಿಮ್ಮ ಜಮಾಗಳ ಹೊರತಾದ ನಮೂದುಗಳು',
  '{n} of {m} · full list in the app': '{m} ರಲ್ಲಿ {n} · ಪೂರ್ತಿ ಪಟ್ಟಿ ಆ್ಯಪ್‌ನಲ್ಲಿ',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    '{all} ರಲ್ಲಿ ಇತ್ತೀಚಿನ {shown} ತೋರಿಸಲಾಗಿದೆ — ಕೆಳಗಿನ ಒಟ್ಟು ಮೊತ್ತಗಳು ಎಲ್ಲ {all2} ಅನ್ನು ಒಳಗೊಂಡಿವೆ',
  charged: 'ವಿಧಿಸಲಾಗಿದೆ',
  'paid to you': 'ನಿಮಗೆ ಪಾವತಿಸಲಾಗಿದೆ',
  'Charged, of these {n}': 'ವಿಧಿಸಿದ್ದು, ಇವುಗಳಲ್ಲಿ {n}',
  'Paid to you, of these {n}': 'ನಿಮಗೆ ಪಾವತಿಸಿದ್ದು, ಇವುಗಳಲ್ಲಿ {n}',
  'This is not your DOD deposit amount': 'ಇದು ನಿಮ್ಮ DOD ಜಮಾ ಮೊತ್ತ ಅಲ್ಲ',
  'between {from} and {to}': '{from} ಮತ್ತು {to} ನಡುವೆ',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ {n2}ಇಂಧನ, ಜಮಾ ಮತ್ತು ಕಾರ್ಡ್ ಮಾರಾಟ ಹೊರತಾಗಿ {n1} ಇವೆ. ದಯವಿಟ್ಟು ರಿಪೋರ್ಟ್ ನೋಡಿ.',
  'Next tanker': 'ಮುಂದಿನ ಟ್ಯಾಂಕರ್',
  'Stock at 6 AM, {d}': '{d} ರಂದು ಬೆಳಿಗ್ಗೆ 6 ಗಂಟೆಯ ಸ್ಟಾಕ್',
  'Tanker {n}': 'ಟ್ಯಾಂಕರ್ {n}',
  'At the low-stock line': 'ಕಡಿಮೆ-ಸ್ಟಾಕ್ ರೇಖೆಯಲ್ಲಿ',
  'Runs out': 'ಖಾಲಿಯಾಗುತ್ತದೆ',
  days: 'ದಿನಗಳು',
  'Loads at depot': 'ಡಿಪೋದಲ್ಲಿ ಲೋಡ್ ಆಗುತ್ತದೆ',
  Unloads: 'ಅನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ',
  about: 'ಸುಮಾರು',
  'Order on {d}': '{d} ರಂದು ಆರ್ಡರ್ ಮಾಡಿ',
  'Unload on {d}': '{d} ರಂದು ಅನ್‌ಲೋಡ್',
  'Orders for the next {n} days': 'ಮುಂದಿನ {n} ದಿನಗಳ ಆರ್ಡರ್‌ಗಳು',
  '{n} tanker{n2}': '{n} ಟ್ಯಾಂಕರ್{n2}',
  'On the way: about {l} {n2}, billed {d}': 'ದಾರಿಯಲ್ಲಿದೆ: ಸುಮಾರು {l} {n2}, {d} ರಂದು ಬಿಲ್ ಮಾಡಲಾಗಿದೆ',
  'On the way: {l} {n2}, invoiced {d}': 'ದಾರಿಯಲ್ಲಿದೆ: {l} {n2}, {d} ರಂದು ಇನ್ವಾಯ್ಸ್ ಮಾಡಲಾಗಿದೆ',
  'Deposit {r} before ordering': 'ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು {r} ಜಮಾ ಮಾಡಿ',
  'Credit covers this tanker ({r} available)': 'ಕ್ರೆಡಿಟ್ ಈ ಟ್ಯಾಂಕರ್‌ಗೆ ಸಾಕಾಗುತ್ತದೆ ({r} ಲಭ್ಯ)',
  'Daily sale = average of recent normal days.': 'ದೈನಂದಿನ ಮಾರಾಟ = ಇತ್ತೀಚಿನ ಸಾಮಾನ್ಯ ದಿನಗಳ ಸರಾಸರಿ.',
  'No order needed today — next order on {shortDate}':
    'ಇಂದು ಆರ್ಡರ್ ಬೇಕಿಲ್ಲ — ಮುಂದಿನ ಆರ್ಡರ್ {shortDate} ರಂದು',
  'No order needed in the next {horizonDays} days': 'ಮುಂದಿನ {horizonDays} ದಿನಗಳಲ್ಲಿ ಆರ್ಡರ್ ಬೇಕಿಲ್ಲ',
  'This code works for {MINUTES} minutes.': 'ಈ ಕೋಡ್ {MINUTES} ನಿಮಿಷ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
  'Do not share this code with anyone.': 'ಈ ಕೋಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ಸರಿ, ನಾನು ಹೊಸದನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ. ಈಗ {n1}: {en}.',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ಆ ದೂರನ್ನು ಈಗಾಗಲೇ ಮತ್ತೆ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ. ಮೇಲಿನ ಸಾರಾಂಶ ನೋಡಿ, ಅಲ್ಲಿ ಹೌದು ಎಂದು ಹೇಳಿ.',
  'That question is closed now. Please look at the box above.':
    'ಆ ಪ್ರಶ್ನೆ ಈಗ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಬಾಕ್ಸ್ ನೋಡಿ.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'ನಿಮ್ಮ ಹೌದು ತುಂಬಾ ತಡವಾಗಿ ಬಂತು, ಹಾಗಾಗಿ ಏನನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ. ಇನ್ನೂ ಬೇಕಾದರೆ ಮತ್ತೆ ಹೇಳಿ.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 ನಿಮಿಷದಲ್ಲಿ ಉತ್ತರ ಬರಲಿಲ್ಲ, ಹಾಗಾಗಿ ಏನನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ. ಇನ್ನೂ ಬೇಕಾದರೆ ಮತ್ತೆ ಹೇಳಿ.',
  'XP petrol': 'XP ಪೆಟ್ರೋಲ್',
  'Dispenser {label}': 'ಡಿಸ್ಪೆನ್ಸರ್ {label}',
  'Tank {no}': 'ಟ್ಯಾಂಕ್ {no}',
  'Card machine {s}': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ {s}',
  'Dispenser {en}': 'ಡಿಸ್ಪೆನ್ಸರ್ {en}',
  Dispenser: 'ಡಿಸ್ಪೆನ್ಸರ್',
  Complaint: 'ದೂರು',
  'Goes to': 'ಇಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ',
  'Which machine': 'ಯಾವ ಮೆಷಿನ್',
  'E-mail to the card machine company': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ಇ-ಮೇಲ್',
  'We sent it on {en}': 'ನಾವು ಇದನ್ನು {en} ರಂದು ಕಳುಹಿಸಿದ್ದೇವೆ',
  'Sent by you on {en}': 'ನೀವು {en} ರಂದು ಕಳುಹಿಸಿದ್ದು',
  'Nozzles not working': 'ನಾಜಲ್‌ಗಳು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Product dip': 'ಪ್ರಾಡಕ್ಟ್ ಡಿಪ್',
  'Sales stopped': 'ಮಾರಾಟ ನಿಂತಿದೆ',
  Fuels: 'ಇಂಧನಗಳು',
  'Dispensers closed': 'ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು ಬಂದ್ ಆಗಿವೆ',
  'Nozzles closed': 'ನಾಜಲ್‌ಗಳು ಬಂದ್ ಆಗಿವೆ',
  'You said': 'ನೀವು ಹೇಳಿದ್ದು',
  'If there is a leak or fire risk right now, stop sales first.':
    'ಈಗ ಸೋರಿಕೆ ಅಥವಾ ಬೆಂಕಿಯ ಅಪಾಯ ಇದ್ದರೆ, ಮೊದಲು ಮಾರಾಟ ನಿಲ್ಲಿಸಿ.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'ಇದು ಸರಿಯೇ? ನಾನು ಇದನ್ನು ದಾಖಲಿಸಲೇ? "ಹೌದು" ಎಂದು ಬರೆಯಿರಿ ಅಥವಾ ಬಟನ್ ಒತ್ತಿ.',
  'Complaint ready: {en}': 'ದೂರು ಸಿದ್ಧವಾಗಿದೆ: {en}',
  'Complaint filed again{n1}.': 'ದೂರನ್ನು ಮತ್ತೆ ದಾಖಲಿಸಲಾಗಿದೆ{n1}.',
  'Complaint filed{n1}.': 'ದೂರನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ{n1}.',
  'I will tell you as soon as an engineer is on it.':
    'ಎಂಜಿನಿಯರ್ ಇದರ ಮೇಲೆ ಕೆಲಸ ಶುರುಮಾಡಿದ ತಕ್ಷಣ ನಾನು ನಿಮಗೆ ತಿಳಿಸುತ್ತೇನೆ.',
  'Complaint filed{n1}': 'ದೂರನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ{n1}',
  'This complaint is already filed{n1}{n2}.': 'ಈ ದೂರನ್ನು ಈಗಾಗಲೇ ದಾಖಲಿಸಲಾಗಿದೆ{n1}{n2}.',
  'Now: {en}. I am following that one.': 'ಈಗ: {en}. ನಾನು ಅದನ್ನು ಗಮನಿಸುತ್ತಿದ್ದೇನೆ.',
  'This complaint is already filed': 'ಈ ದೂರನ್ನು ಈಗಾಗಲೇ ದಾಖಲಿಸಲಾಗಿದೆ',
  'The complaint could not be filed{n1}': 'ದೂರನ್ನು ದಾಖಲಿಸಲು ಆಗಲಿಲ್ಲ{n1}',
  'The complaint could not be filed': 'ದೂರನ್ನು ದಾಖಲಿಸಲು ಆಗಲಿಲ್ಲ',
  'Engineer {name}{n2} is on it.': 'ಎಂಜಿನಿಯರ್ {name}{n2} ಇದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ.',
  'An engineer is on it.': 'ಎಂಜಿನಿಯರ್ ಇದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ.',
  'He is expected within {etaHours} hours.': 'ಅವರು {etaHours} ಗಂಟೆಗಳೊಳಗೆ ಬರುವ ನಿರೀಕ್ಷೆ ಇದೆ.',
  'An engineer is on it': 'ಎಂಜಿನಿಯರ್ ಇದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ',
  'The engineer says "{en}" is fixed.': '"{en}" ಸರಿಪಡಿಸಲಾಗಿದೆ ಎಂದು ಎಂಜಿನಿಯರ್ ಹೇಳುತ್ತಾರೆ.',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ? ಇನ್ನೂ ಕೆಲಸ ಮಾಡದಿದ್ದರೆ, "ಇಲ್ಲ, ಇನ್ನೂ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ" ಒತ್ತಿ, ನಾನು ಅದನ್ನು ಮತ್ತೆ ತೆರೆಯುತ್ತೇನೆ.',
  'Is it working now?': 'ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ?',
  'A reminder: is "{en}" working now?': 'ನೆನಪೋಲೆ: "{en}" ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ?',
  'If there is no answer IndianOil may close it by itself.':
    'ಉತ್ತರ ಬರದಿದ್ದರೆ IndianOil ತಾನಾಗಿಯೇ ಅದನ್ನು ಮುಚ್ಚಬಹುದು.',
  'Complaint{n1} has not moved': 'ದೂರು{n1} ಮುಂದೆ ಸಾಗಿಲ್ಲ',
  'Complaint closed ({en})': 'ದೂರನ್ನು ಮುಚ್ಚಲಾಗಿದೆ ({en})',
  'Complaint closed': 'ದೂರನ್ನು ಮುಚ್ಚಲಾಗಿದೆ',
  'The complaint has been re-opened.': 'ದೂರನ್ನು ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ.',
  'The engineer will come again.': 'ಎಂಜಿನಿಯರ್ ಮತ್ತೆ ಬರುತ್ತಾರೆ.',
  'Complaint re-opened': 'ದೂರನ್ನು ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ',
  'The vendor sent the complaint back{n1}': 'ವೆಂಡರ್ ದೂರನ್ನು ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸಿದ್ದಾರೆ{n1}',
  'Complaint sent back': 'ದೂರನ್ನು ಹಿಂದಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ',
  'IndianOil will do this work itself.': 'ಈ ಕೆಲಸವನ್ನು IndianOil ತಾನೇ ಮಾಡುತ್ತದೆ.',
  'I will keep you posted.': 'ನಾನು ನಿಮಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತಿರುತ್ತೇನೆ.',
  "IndianOil's system closed this complaint.": 'IndianOil ನ ಸಿಸ್ಟಮ್ ಈ ದೂರನ್ನು ಮುಚ್ಚಿದೆ.',
  'Tell me if the problem is still there.': 'ಸಮಸ್ಯೆ ಇನ್ನೂ ಇದ್ದರೆ ನನಗೆ ತಿಳಿಸಿ.',
  'Complaint closed by the system': 'ಸಿಸ್ಟಮ್ ದೂರನ್ನು ಮುಚ್ಚಿದೆ',
  'Done, we are taking it up now.': 'ಆಯಿತು, ನಾವು ಈಗ ಇದನ್ನು ಕೈಗೆತ್ತಿಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ.',
  'We already know about this one.': 'ಇದರ ಬಗ್ಗೆ ನಮಗೆ ಈಗಾಗಲೇ ಗೊತ್ತಿದೆ.',
  'That did not go through just now. Please try again in a little while.':
    'ಅದು ಈಗ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ನಾನು ನೆನಪೋಲೆ ಇಮೇಲ್ ಕಳುಹಿಸಿದ್ದೇನೆ. ನಿಮ್ಮನ್ನು ಕಾಪಿಯಲ್ಲಿ ಇಟ್ಟಿದ್ದೇನೆ.',
  "I do not have the card machine company's address right now.":
    'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಯ ವಿಳಾಸ ನನ್ನ ಬಳಿ ಈಗ ಇಲ್ಲ.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'ಈ ಇಮೇಲ್ ಅನ್ನು ಈಗ ಕಳುಹಿಸಲು ನನಗೆ ಆಗುತ್ತಿಲ್ಲ. ನೀವೇ ಕಳುಹಿಸಬಹುದು.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'ನೀವು ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ನೆನಪಿಸಿದ್ದನ್ನು ದಾಖಲಿಸಿಕೊಂಡಿದ್ದೇನೆ. ನಾನು ಇದನ್ನು ಅನುಸರಿಸುತ್ತಿರುತ್ತೇನೆ.',
  'Card machine': 'ಕಾರ್ಡ್ ಮೆಷಿನ್',
  Automation: 'ಆಟೋಮೇಷನ್',
  'Other facility': 'ಇತರ ಸೌಲಭ್ಯ',
  'Card (swipe) machine, paper roll, card money': 'ಕಾರ್ಡ್ (ಸ್ವೈಪ್) ಮೆಷಿನ್, ಪೇಪರ್ ರೋಲ್, ಕಾರ್ಡ್ ಹಣ',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ಆಟೋಮೇಷನ್, BOS ಕಂಪ್ಯೂಟರ್, ಟ್ಯಾಂಕ್ ಪ್ರೋಬ್ (ATG), UPS, ರೂಟರ್',
  'Dispenser meter, nozzle, motor, display, hose':
    'ಡಿಸ್ಪೆನ್ಸರ್ ಮೀಟರ್, ನಾಜಲ್, ಮೋಟಾರ್, ಡಿಸ್ಪ್ಲೇ, ಹೋಸ್',
  'Tank, pipeline, high mast, hoarding, lights':
    'ಟ್ಯಾಂಕ್, ಪೈಪ್‌ಲೈನ್, ಹೈ ಮಾಸ್ಟ್, ಹೋರ್ಡಿಂಗ್, ಲೈಟ್‌ಗಳು',
  'Card machine vendor': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ವೆಂಡರ್',
  'Automation vendor': 'ಆಟೋಮೇಷನ್ ವೆಂಡರ್',
  'Dispenser company engineer': 'ಡಿಸ್ಪೆನ್ಸರ್ ಕಂಪನಿಯ ಎಂಜಿನಿಯರ್',
  'Card machine fault': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ದೋಷ',
  'Paper roll': 'ಪೇಪರ್ ರೋಲ್',
  'Money, changes or help': 'ಹಣ, ಬದಲಾವಣೆಗಳು ಅಥವಾ ಸಹಾಯ',
  'Fleet card (XTRAPOWER)': 'ಫ್ಲೀಟ್ ಕಾರ್ಡ್ (XTRAPOWER)',
  'Card machine not working': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Card machine charger problem': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಚಾರ್ಜರ್ ಸಮಸ್ಯೆ',
  'Card machine screen problem': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಸ್ಕ್ರೀನ್ ಸಮಸ್ಯೆ',
  'Card machine buttons not working': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಬಟನ್‌ಗಳು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Card machine broken': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಒಡೆದುಹೋಗಿದೆ',
  'Card machine not getting network': 'ಕಾರ್ಡ್ ಮೆಷಿನ್‌ಗೆ ನೆಟ್‌ವರ್ಕ್ ಸಿಗುತ್ತಿಲ್ಲ',
  'Cards not being accepted': 'ಕಾರ್ಡ್‌ಗಳನ್ನು ಸ್ವೀಕರಿಸುತ್ತಿಲ್ಲ',
  'Card machine slip not printing': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಸ್ಲಿಪ್ ಪ್ರಿಂಟ್ ಆಗುತ್ತಿಲ್ಲ',
  'Card machine software problem': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಸಾಫ್ಟ್‌ವೇರ್ ಸಮಸ್ಯೆ',
  'Card machine locked': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಲಾಕ್ ಆಗಿದೆ',
  'Paper roll stuck or print faint': 'ಪೇಪರ್ ರೋಲ್ ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದೆ ಅಥವಾ ಪ್ರಿಂಟ್ ಮಸುಕಾಗಿದೆ',
  'Card machine charger or accessories lost': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಚಾರ್ಜರ್ ಅಥವಾ ಪರಿಕರಗಳು ಕಳೆದುಹೋಗಿವೆ',
  'Card machine broken or stolen': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಒಡೆದುಹೋಗಿದೆ ಅಥವಾ ಕಳ್ಳತನವಾಗಿದೆ',
  'Paper rolls needed': 'ಪೇಪರ್ ರೋಲ್‌ಗಳು ಬೇಕು',
  'Card settlement problem': 'ಕಾರ್ಡ್ ಇತ್ಯರ್ಥ ಸಮಸ್ಯೆ',
  'Card money received does not match': 'ಬಂದ ಕಾರ್ಡ್ ಹಣ ಹೊಂದುತ್ತಿಲ್ಲ',
  'A card sale is missing from the settlement': 'ಇತ್ಯರ್ಥದಲ್ಲಿ ಒಂದು ಕಾರ್ಡ್ ಮಾರಾಟ ಕಾಣೆಯಾಗಿದೆ',
  'Card money not received by the next day': 'ಮರುದಿನದವರೆಗೂ ಕಾರ್ಡ್ ಹಣ ಬಂದಿಲ್ಲ',
  'Change the bank account for card settlement': 'ಕಾರ್ಡ್ ಇತ್ಯರ್ಥಕ್ಕೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ಬದಲಾಯಿಸಿ',
  'Change the registered mobile number': 'ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬದಲಾಯಿಸಿ',
  'Change the registered email': 'ನೋಂದಾಯಿತ ಇಮೇಲ್ ಬದಲಾಯಿಸಿ',
  'Change of ownership': 'ಮಾಲೀಕತ್ವ ಬದಲಾವಣೆ',
  'Training on the card machine': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಬಗ್ಗೆ ತರಬೇತಿ',
  'Help with the card machine': 'ಕಾರ್ಡ್ ಮೆಷಿನ್‌ಗೆ ಸಹಾಯ',
  'XTRAPOWER card activation problem': 'XTRAPOWER ಕಾರ್ಡ್ ಆಕ್ಟಿವೇಶನ್ ಸಮಸ್ಯೆ',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER ಬ್ಯಾಚ್ ಇತ್ಯರ್ಥ ಸಮಸ್ಯೆ',
  'XTRAPOWER transaction problem': 'XTRAPOWER ವಹಿವಾಟು ಸಮಸ್ಯೆ',
  'Other XTRAPOWER problem': 'ಇತರ XTRAPOWER ಸಮಸ್ಯೆ',
  'Dispenser stuck in auto mode': 'ಡಿಸ್ಪೆನ್ಸರ್ ಆಟೋ ಮೋಡ್‌ನಲ್ಲಿ ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದೆ',
  'FCC (automation main unit) not working': 'FCC (ಆಟೋಮೇಷನ್ ಮುಖ್ಯ ಯೂನಿಟ್) ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'UPS battery backup problem': 'UPS ಬ್ಯಾಟರಿ ಬ್ಯಾಕಪ್ ಸಮಸ್ಯೆ',
  'Both UPS down': 'ಎರಡೂ UPS ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'UPS keeps restarting': 'UPS ಮತ್ತೆ ಮತ್ತೆ ರೀಸ್ಟಾರ್ಟ್ ಆಗುತ್ತಿದೆ',
  'Price not updating on any dispenser': 'ಯಾವ ಡಿಸ್ಪೆನ್ಸರ್‌ನಲ್ಲೂ ಬೆಲೆ ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತಿಲ್ಲ',
  'Price on all dispensers differs from automation':
    'ಎಲ್ಲಾ ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳ ಬೆಲೆ ಆಟೋಮೇಷನ್‌ನ ಬೆಲೆಗಿಂತ ಬೇರೆಯಾಗಿದೆ',
  'Dispenser not giving fuel in auto mode': 'ಆಟೋ ಮೋಡ್‌ನಲ್ಲಿ ಡಿಸ್ಪೆನ್ಸರ್ ಇಂಧನ ಕೊಡುತ್ತಿಲ್ಲ',
  'Totaliser reading differs from automation': 'ಟೋಟಲೈಸರ್ ರೀಡಿಂಗ್ ಆಟೋಮೇಷನ್‌ಗಿಂತ ಬೇರೆಯಾಗಿದೆ',
  'Price not updating on a dispenser': 'ಒಂದು ಡಿಸ್ಪೆನ್ಸರ್‌ನಲ್ಲಿ ಬೆಲೆ ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತಿಲ್ಲ',
  'Dispenser price differs from automation': 'ಡಿಸ್ಪೆನ್ಸರ್ ಬೆಲೆ ಆಟೋಮೇಷನ್‌ನ ಬೆಲೆಗಿಂತ ಬೇರೆಯಾಗಿದೆ',
  'Probe not working on any tank': 'ಯಾವ ಟ್ಯಾಂಕ್‌ನಲ್ಲೂ ಪ್ರೋಬ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Wrong readings on all tanks': 'ಎಲ್ಲಾ ಟ್ಯಾಂಕ್‌ಗಳ ರೀಡಿಂಗ್ ತಪ್ಪಾಗಿದೆ',
  'Wrong tank reading': 'ಟ್ಯಾಂಕ್ ರೀಡಿಂಗ್ ತಪ್ಪಾಗಿದೆ',
  'Tank probe not working': 'ಟ್ಯಾಂಕ್ ಪ್ರೋಬ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'ATG works but readings do not reach the BOS computer':
    'ATG ಕೆಲಸ ಮಾಡುತ್ತಿದೆ ಆದರೆ ರೀಡಿಂಗ್‌ಗಳು BOS ಕಂಪ್ಯೂಟರ್‌ಗೆ ತಲುಪುತ್ತಿಲ್ಲ',
  'ATG console screen is blank': 'ATG ಕನ್ಸೋಲ್ ಸ್ಕ್ರೀನ್ ಖಾಲಿಯಾಗಿದೆ',
  'ATG console not working': 'ATG ಕನ್ಸೋಲ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Automation software not opening': 'ಆಟೋಮೇಷನ್ ಸಾಫ್ಟ್‌ವೇರ್ ತೆರೆಯುತ್ತಿಲ್ಲ',
  'BOS computer not working': 'BOS ಕಂಪ್ಯೂಟರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'FCC communication failure alarm in BOS': 'BOS ನಲ್ಲಿ FCC ಸಂವಹನ ವೈಫಲ್ಯದ ಅಲಾರಂ',
  'FCC keeps rebooting': 'FCC ಮತ್ತೆ ಮತ್ತೆ ರೀಬೂಟ್ ಆಗುತ್ತಿದೆ',
  'Monitor not working': 'ಮಾನಿಟರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Cannot mark testing in automation': 'ಆಟೋಮೇಷನ್‌ನಲ್ಲಿ ಟೆಸ್ಟಿಂಗ್ ಮಾರ್ಕ್ ಮಾಡಲು ಆಗುತ್ತಿಲ್ಲ',
  'Internet dongle not working': 'ಇಂಟರ್ನೆಟ್ ಡಾಂಗಲ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Router not working': 'ರೂಟರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Totaliser readings on all dispensers differ from automation':
    'ಎಲ್ಲಾ ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳ ಟೋಟಲೈಸರ್ ರೀಡಿಂಗ್‌ಗಳು ಆಟೋಮೇಷನ್‌ಗಿಂತ ಬೇರೆಯಾಗಿವೆ',
  'Dispenser RFID tag reader with display not connecting':
    'ಡಿಸ್ಪ್ಲೇ ಇರುವ ಡಿಸ್ಪೆನ್ಸರ್ RFID ಟ್ಯಾಗ್ ರೀಡರ್ ಕನೆಕ್ಟ್ ಆಗುತ್ತಿಲ್ಲ',
  'Tanker delivery recorded wrongly': 'ಟ್ಯಾಂಕರ್ ಡೆಲಿವರಿಯನ್ನು ತಪ್ಪಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ',
  'Invoice not available for the TT receipt entry': 'TT ರಸೀತಿ ಎಂಟ್ರಿಗೆ ಇನ್ವಾಯ್ಸ್ ಸಿಗುತ್ತಿಲ್ಲ',
  'Hand-held tag reader not working': 'ಹ್ಯಾಂಡ್‌ಹೆಲ್ಡ್ ಟ್ಯಾಗ್ ರೀಡರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Nozzle tag reader not working': 'ನಾಜಲ್ ಟ್ಯಾಗ್ ರೀಡರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Wrong date or time in BOS/FCC': 'BOS/FCC ಯಲ್ಲಿ ದಿನಾಂಕ ಅಥವಾ ಸಮಯ ತಪ್ಪಾಗಿದೆ',
  'Wrong master data in automation': 'ಆಟೋಮೇಷನ್‌ನಲ್ಲಿ ಮಾಸ್ಟರ್ ಡೇಟಾ ತಪ್ಪಾಗಿದೆ',
  'Dispenser totaliser mismatch': 'ಡಿಸ್ಪೆನ್ಸರ್ ಟೋಟಲೈಸರ್ ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ',
  'New tank not connected to automation': 'ಹೊಸ ಟ್ಯಾಂಕ್ ಆಟೋಮೇಷನ್‌ಗೆ ಕನೆಕ್ಟ್ ಆಗಿಲ್ಲ',
  'Payment or loyalty not working from automation data':
    'ಆಟೋಮೇಷನ್ ಡೇಟಾದಿಂದ ಪಾವತಿ ಅಥವಾ ಲಾಯಲ್ಟಿ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Keyboard not working': 'ಕೀಬೋರ್ಡ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Mouse not working': 'ಮೌಸ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  "Data not reaching IndianOil's server": 'ಡೇಟಾ IndianOil ಸರ್ವರ್‌ಗೆ ತಲುಪುತ್ತಿಲ್ಲ',
  'Thermal printer print not visible': 'ಥರ್ಮಲ್ ಪ್ರಿಂಟರ್‌ನ ಪ್ರಿಂಟ್ ಕಾಣಿಸುತ್ತಿಲ್ಲ',
  'Printer display not working': 'ಪ್ರಿಂಟರ್ ಡಿಸ್ಪ್ಲೇ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Printer keypad not working': 'ಪ್ರಿಂಟರ್ ಕೀಪ್ಯಾಡ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Printer paper jammed': 'ಪ್ರಿಂಟರ್‌ನಲ್ಲಿ ಪೇಪರ್ ಜ್ಯಾಮ್ ಆಗಿದೆ',
  'Printer keeps restarting': 'ಪ್ರಿಂಟರ್ ಮತ್ತೆ ಮತ್ತೆ ರೀಸ್ಟಾರ್ಟ್ ಆಗುತ್ತಿದೆ',
  'Thermal printer not working': 'ಥರ್ಮಲ್ ಪ್ರಿಂಟರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'One UPS down': 'ಒಂದು UPS ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'All dispensers stuck in auto mode': 'ಎಲ್ಲಾ ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು ಆಟೋ ಮೋಡ್‌ನಲ್ಲಿ ಸಿಲುಕಿಕೊಂಡಿವೆ',
  Meter: 'ಮೀಟರ್',
  'Pump and motor': 'ಪಂಪ್ ಮತ್ತು ಮೋಟಾರ್',
  'Reading and display': 'ರೀಡಿಂಗ್ ಮತ್ತು ಡಿಸ್ಪ್ಲೇ',
  'Nozzle, hose, printer': 'ನಾಜಲ್, ಹೋಸ್, ಪ್ರಿಂಟರ್',
  Vigilance: 'ವಿಜಿಲೆನ್ಸ್',
  'Excess delivery': 'ಹೆಚ್ಚು ಡೆಲಿವರಿ',
  'Short delivery': 'ಕಡಿಮೆ ಡೆಲಿವರಿ',
  'Slow delivery': 'ನಿಧಾನ ಡೆಲಿವರಿ',
  'Meter variation': 'ಮೀಟರ್ ವ್ಯತ್ಯಾಸ',
  'Leak from the meter dome seal': 'ಮೀಟರ್ ಡೋಮ್ ಸೀಲ್‌ನಿಂದ ಸೋರಿಕೆ',
  'Leak at the meter inlet': 'ಮೀಟರ್ ಇನ್‌ಲೆಟ್‌ನಲ್ಲಿ ಸೋರಿಕೆ',
  'Re-calibration needed': 'ಮರು-ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಬೇಕು',
  'Meter O-ring swollen': 'ಮೀಟರ್ ಓ-ರಿಂಗ್ ಊದಿಕೊಂಡಿದೆ',
  'Other meter problem': 'ಬೇರೆ ಮೀಟರ್ ಸಮಸ್ಯೆ',
  'Pump not drawing fuel': 'ಪಂಪ್ ಇಂಧನ ಎಳೆಯುತ್ತಿಲ್ಲ',
  'Inlet filter clogged': 'ಇನ್‌ಲೆಟ್ ಫಿಲ್ಟರ್ ಕಟ್ಟಿಕೊಂಡಿದೆ',
  'Pump rotor jammed': 'ಪಂಪ್ ರೋಟರ್ ಜ್ಯಾಮ್ ಆಗಿದೆ',
  'Pump bush worn out': 'ಪಂಪ್ ಬುಷ್ ಸವೆದಿದೆ',
  'Carbon blades worn out': 'ಕಾರ್ಬನ್ ಬ್ಲೇಡ್‌ಗಳು ಸವೆದಿವೆ',
  'Strange noise from the pump': 'ಪಂಪ್‌ನಿಂದ ವಿಚಿತ್ರ ಶಬ್ದ ಬರುತ್ತಿದೆ',
  'Leak from the filter cover': 'ಫಿಲ್ಟರ್ ಕವರ್‌ನಿಂದ ಸೋರಿಕೆ',
  'Micro switch problem': 'ಮೈಕ್ರೋ ಸ್ವಿಚ್ ಸಮಸ್ಯೆ',
  'Toggle switch problem': 'ಟಾಗಲ್ ಸ್ವಿಚ್ ಸಮಸ್ಯೆ',
  '2T dosing pump problem': '2T ಡೋಸಿಂಗ್ ಪಂಪ್ ಸಮಸ್ಯೆ',
  'Fuel overflowing through the vent': 'ವೆಂಟ್ ಮೂಲಕ ಇಂಧನ ಉಕ್ಕಿ ಹರಿಯುತ್ತಿದೆ',
  'Water entered the motor': 'ಮೋಟಾರ್‌ಗೆ ನೀರು ಹೋಗಿದೆ',
  'Motor burnt': 'ಮೋಟಾರ್ ಸುಟ್ಟುಹೋಗಿದೆ',
  'Motor overheating': 'ಮೋಟಾರ್ ಅತಿಯಾಗಿ ಬಿಸಿಯಾಗುತ್ತಿದೆ',
  'Relay failure': 'ರಿಲೇ ವೈಫಲ್ಯ',
  'MCB problem or tripping': 'MCB ಸಮಸ್ಯೆ ಅಥವಾ ಟ್ರಿಪ್ ಆಗುತ್ತಿದೆ',
  'Other pump unit problem': 'ಬೇರೆ ಪಂಪ್ ಯೂನಿಟ್ ಸಮಸ್ಯೆ',
  'Decimal point jumping on the display': 'ಡಿಸ್ಪ್ಲೇಯಲ್ಲಿ ದಶಮಾಂಶ ಚುಕ್ಕೆ ಜಿಗಿಯುತ್ತಿದೆ',
  'Register display not working': 'ರಿಜಿಸ್ಟರ್ ಡಿಸ್ಪ್ಲೇ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Register card failure': 'ರಿಜಿಸ್ಟರ್ ಕಾರ್ಡ್ ವೈಫಲ್ಯ',
  'Totaliser not working': 'ಟೋಟಲೈಸರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Short circuit': 'ಶಾರ್ಟ್ ಸರ್ಕ್ಯೂಟ್',
  'Motherboard failure': 'ಮದರ್‌ಬೋರ್ಡ್ ವೈಫಲ್ಯ',
  'Other register problem': 'ಬೇರೆ ರಿಜಿಸ್ಟರ್ ಸಮಸ್ಯೆ',
  'Nozzle trigger hard to press': 'ನಾಜಲ್ ಟ್ರಿಗರ್ ಒತ್ತಲು ಕಷ್ಟವಾಗುತ್ತಿದೆ',
  'Auto nozzle problem': 'ಆಟೋ ನಾಜಲ್ ಸಮಸ್ಯೆ',
  'Nozzle or spout leaking': 'ನಾಜಲ್ ಅಥವಾ ಸ್ಪೌಟ್‌ನಿಂದ ಸೋರಿಕೆ',
  'Spout damaged': 'ಸ್ಪೌಟ್ ಹಾಳಾಗಿದೆ',
  'Auto cut-off not working': 'ಆಟೋ ಕಟ್-ಆಫ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Breakaway coupling problem': 'ಬ್ರೇಕ್‌ಅವೇ ಕಪ್ಲಿಂಗ್ ಸಮಸ್ಯೆ',
  'Hose pipe damaged': 'ಹೋಸ್ ಪೈಪ್ ಹಾಳಾಗಿದೆ',
  'Other nozzle or hose problem': 'ಬೇರೆ ನಾಜಲ್ ಅಥವಾ ಹೋಸ್ ಸಮಸ್ಯೆ',
  'Dispenser printer not working': 'ಡಿಸ್ಪೆನ್ಸರ್ ಪ್ರಿಂಟರ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Print button not working': 'ಪ್ರಿಂಟ್ ಬಟನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Dispenser printer paper jammed': 'ಡಿಸ್ಪೆನ್ಸರ್ ಪ್ರಿಂಟರ್‌ನಲ್ಲಿ ಪೇಪರ್ ಜ್ಯಾಮ್ ಆಗಿದೆ',
  'Print not visible on paper': 'ಪೇಪರ್ ಮೇಲೆ ಪ್ರಿಂಟ್ ಕಾಣಿಸುತ್ತಿಲ್ಲ',
  'Printout incomplete or wrong': 'ಪ್ರಿಂಟ್‌ಔಟ್ ಅಪೂರ್ಣ ಅಥವಾ ತಪ್ಪಾಗಿದೆ',
  'Pump inspection by vigilance or QRC': 'ವಿಜಿಲೆನ್ಸ್ ಅಥವಾ QRC ಯಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ತಪಾಸಣೆ',
  'Civil or electrical work for automation': 'ಆಟೋಮೇಷನ್‌ಗಾಗಿ ಸಿವಿಲ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಕೆಲಸ',
  'Dispenser electrical or pipeline': 'ಡಿಸ್ಪೆನ್ಸರ್ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಅಥವಾ ಪೈಪ್‌ಲೈನ್',
  'High mast': 'ಹೈ ಮಾಸ್ಟ್',
  Hoarding: 'ಹೋರ್ಡಿಂಗ್',
  'Monolith or unipole': 'ಮೊನೊಲಿತ್ ಅಥವಾ ಯೂನಿಪೋಲ್',
  Pipeline: 'ಪೈಪ್‌ಲೈನ್',
  'Storage tank': 'ಸ್ಟೋರೇಜ್ ಟ್ಯಾಂಕ್',
  'CNG maintenance work': 'CNG ನಿರ್ವಹಣಾ ಕೆಲಸ',
  'Dispenser electrical fault': 'ಡಿಸ್ಪೆನ್ಸರ್ ಎಲೆಕ್ಟ್ರಿಕಲ್ ದೋಷ',
  'Dispenser pipeline fault': 'ಡಿಸ್ಪೆನ್ಸರ್ ಪೈಪ್‌ಲೈನ್ ದೋಷ',
  'Other dispenser problem': 'ಬೇರೆ ಡಿಸ್ಪೆನ್ಸರ್ ಸಮಸ್ಯೆ',
  'High mast panel damaged': 'ಹೈ ಮಾಸ್ಟ್ ಪ್ಯಾನಲ್ ಹಾಳಾಗಿದೆ',
  'Other high mast problem': 'ಬೇರೆ ಹೈ ಮಾಸ್ಟ್ ಸಮಸ್ಯೆ',
  'Hoarding structure damaged': 'ಹೋರ್ಡಿಂಗ್ ರಚನೆ ಹಾಳಾಗಿದೆ',
  'Hoarding lights faulty': 'ಹೋರ್ಡಿಂಗ್ ಲೈಟ್‌ಗಳು ದೋಷಪೂರಿತವಾಗಿವೆ',
  'Other hoarding problem': 'ಬೇರೆ ಹೋರ್ಡಿಂಗ್ ಸಮಸ್ಯೆ',
  'Monolith lights not working': 'ಮೊನೊಲಿತ್ ಲೈಟ್‌ಗಳು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Monolith vinyl faded': 'ಮೊನೊಲಿತ್ ವಿನೈಲ್ ಮಸುಕಾಗಿದೆ',
  'Monolith panels damaged': 'ಮೊನೊಲಿತ್ ಪ್ಯಾನಲ್‌ಗಳು ಹಾಳಾಗಿವೆ',
  'Monolith granite pedestal damaged': 'ಮೊನೊಲಿತ್ ಗ್ರಾನೈಟ್ ಪೀಠ ಹಾಳಾಗಿದೆ',
  'Other monolith problem': 'ಬೇರೆ ಮೊನೊಲಿತ್ ಸಮಸ್ಯೆ',
  'Product pipeline leaking': 'ಪ್ರಾಡಕ್ಟ್ ಪೈಪ್‌ಲೈನ್ ಸೋರುತ್ತಿದೆ',
  'Pipeline not drawing fuel': 'ಪೈಪ್‌ಲೈನ್ ಇಂಧನ ಎಳೆಯುತ್ತಿಲ್ಲ',
  'Check valve faulty': 'ಚೆಕ್ ವಾಲ್ವ್ ದೋಷಪೂರಿತವಾಗಿದೆ',
  'Other pipeline problem': 'ಬೇರೆ ಪೈಪ್‌ಲೈನ್ ಸಮಸ್ಯೆ',
  'Water entering the tank': 'ಟ್ಯಾಂಕ್‌ಗೆ ನೀರು ಬರುತ್ತಿದೆ',
  'Camlock coupling missing': 'ಕ್ಯಾಮ್‌ಲಾಕ್ ಕಪ್ಲಿಂಗ್ ಕಾಣೆಯಾಗಿದೆ',
  'Camlock coupling leaking': 'ಕ್ಯಾಮ್‌ಲಾಕ್ ಕಪ್ಲಿಂಗ್ ಸೋರುತ್ತಿದೆ',
  'Earthing or bonding faulty': 'ಅರ್ಥಿಂಗ್ ಅಥವಾ ಬಾಂಡಿಂಗ್ ದೋಷಪೂರಿತವಾಗಿದೆ',
  'Vent pipe choked': 'ವೆಂಟ್ ಪೈಪ್ ಕಟ್ಟಿಕೊಂಡಿದೆ',
  'Manhole chambers damaged': 'ಮ್ಯಾನ್‌ಹೋಲ್ ಚೇಂಬರ್‌ಗಳು ಹಾಳಾಗಿವೆ',
  'Other tank problem': 'ಬೇರೆ ಟ್ಯಾಂಕ್ ಸಮಸ್ಯೆ',
  'Another fuel': 'ಬೇರೆ ಇಂಧನ',
  'Complaint filed': 'ದೂರು ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Engineer assigned': 'ಇಂಜಿನಿಯರ್ ನೇಮಕವಾಗಿದೆ',
  'Engineer says fixed': 'ಇಂಜಿನಿಯರ್ ಸರಿಯಾಗಿದೆ ಎನ್ನುತ್ತಾರೆ',
  'I am asking a few things': 'ನಾನು ಕೆಲವು ವಿಷಯಗಳನ್ನು ಕೇಳುತ್ತಿದ್ದೇನೆ',
  'Waiting for your yes': 'ನಿಮ್ಮ ಹೌದು ಎಂಬುದಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ',
  'Filing the complaint': 'ದೂರು ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ',
  'Filed, waiting for an engineer': 'ಸಲ್ಲಿಸಲಾಗಿದೆ, ಇಂಜಿನಿಯರ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  'IndianOil approved it, waiting for an engineer': 'IndianOil ಒಪ್ಪಿದೆ, ಇಂಜಿನಿಯರ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  'Engineer says it is fixed': 'ಇದು ಸರಿಯಾಗಿದೆ ಎಂದು ಇಂಜಿನಿಯರ್ ಹೇಳುತ್ತಾರೆ',
  'Sending your answer': 'ನಿಮ್ಮ ಉತ್ತರ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ',
  'Re-opened, the engineer will come again': 'ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ, ಇಂಜಿನಿಯರ್ ಮತ್ತೆ ಬರುತ್ತಾರೆ',
  'Sent back by the vendor, our team is looking': 'ವೆಂಡರ್ ವಾಪಸ್ ಕಳುಹಿಸಿದ್ದಾರೆ, ನಮ್ಮ ತಂಡ ನೋಡುತ್ತಿದೆ',
  'IndianOil will do this itself': 'IndianOil ಇದನ್ನು ತಾನೇ ಮಾಡುತ್ತದೆ',
  'Closed by the system': 'ಸಿಸ್ಟಮ್‌ನಿಂದ ಮುಚ್ಚಲಾಗಿದೆ',
  'You left it': 'ನೀವು ಬಿಟ್ಟುಬಿಟ್ಟಿರಿ',
  'Your yes ran out, not filed': 'ನಿಮ್ಮ ಹೌದು ಅವಧಿ ಮುಗಿಯಿತು, ಸಲ್ಲಿಸಿಲ್ಲ',
  'Could not be filed, our team is looking': 'ಸಲ್ಲಿಸಲು ಆಗಲಿಲ್ಲ, ನಮ್ಮ ತಂಡ ನೋಡುತ್ತಿದೆ',
  'Checking whether it was filed': 'ಸಲ್ಲಿಸಲಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ',
  'Already filed': 'ಈಗಾಗಲೇ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Checking where it stands': 'ಈಗ ಯಾವ ಹಂತದಲ್ಲಿದೆ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ',
  'Dispensers and automation': 'ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು ಮತ್ತು ಆಟೋಮೇಷನ್',
  'Tanks, probes and ATG': 'ಟ್ಯಾಂಕ್‌ಗಳು, ಪ್ರೋಬ್‌ಗಳು ಮತ್ತು ATG',
  'Computer, UPS, internet, printer': 'ಕಂಪ್ಯೂಟರ್, UPS, ಇಂಟರ್ನೆಟ್, ಪ್ರಿಂಟರ್',
  'Wrong data or readings': 'ತಪ್ಪು ಡೇಟಾ ಅಥವಾ ರೀಡಿಂಗ್‌ಗಳು',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ಟೆಸ್ಟ್ ರನ್: ಫಾರ್ಮ್ ತುಂಬಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ, ಎಲ್ಲವೂ ಸರಿಯಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ IndianOil ಗೆ ಕಳುಹಿಸಿಲ್ಲ',
  'What is the problem with?': 'ಸಮಸ್ಯೆ ಯಾವುದರ ಬಗ್ಗೆ?',
  'Which card machine?': 'ಯಾವ ಕಾರ್ಡ್ ಮೆಷಿನ್?',
  'Which dispenser?': 'ಯಾವ ಡಿಸ್ಪೆನ್ಸರ್?',
  'Which tank?': 'ಯಾವ ಟ್ಯಾಂಕ್?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಪ್ರಾಡಕ್ಟ್ ಡಿಪ್ ಎಷ್ಟಿದೆ? ಡಿಪ್ ರಾಡ್‌ನಿಂದ ಅಳೆದು ನನಗೆ ಹೇಳಿ (mm ನಲ್ಲಿ).',
  'And the water dip? (in mm, 0 if there is no water)':
    'ಮತ್ತು ವಾಟರ್ ಡಿಪ್? (mm ನಲ್ಲಿ, ನೀರು ಇಲ್ಲದಿದ್ದರೆ 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ಆ ಡಿಸ್ಪೆನ್ಸರ್‌ನಲ್ಲಿ ಒಟ್ಟು ಎಷ್ಟು ನಾಜಲ್‌ಗಳಿವೆ? (ಸಂಖ್ಯೆ ಬರೆಯಿರಿ)',
  'How many nozzles are not working?': 'ಎಷ್ಟು ನಾಜಲ್‌ಗಳು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ?',
  'Has this stopped sales?': 'ಇದರಿಂದ ಮಾರಾಟ ನಿಂತುಹೋಗಿದೆಯೇ?',
  'Which fuel is not being sold? (pick one or more)':
    'ಯಾವ ಇಂಧನ ಮಾರಾಟವಾಗುತ್ತಿಲ್ಲ? (ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಆಯ್ಕೆಮಾಡಿ)',
  'How many dispensers are closed?': 'ಎಷ್ಟು ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು ಮುಚ್ಚಿವೆ?',
  'Send it for me': 'ನನ್ನ ಪರವಾಗಿ ಕಳುಹಿಸಿ',
  'Your e-mail is copied in': 'ನಿಮ್ಮ ಇ-ಮೇಲ್ ಕಾಪಿಯಲ್ಲಿದೆ',
  "I'll send it myself": 'ನಾನೇ ಕಳುಹಿಸುತ್ತೇನೆ',
  'I write the mail, you just send it': 'ಮೇಲ್ ನಾನು ಬರೆಯುತ್ತೇನೆ, ನೀವು ಕಳುಹಿಸಿದರೆ ಸಾಕು',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ನಮ್ಮ ಇ-ಮೇಲ್ ಈಗಾಗಲೇ ಹೋಗಿರಬಹುದು: ಮೇಲ್ ಸರ್ವರ್ ಉತ್ತರಿಸಲಿಲ್ಲ. ನೀವು ಕಾಪಿಯಲ್ಲಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ಮೊದಲು ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ನೋಡಿ. ಅದು ಅಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ ನೀವೇ ಕಳುಹಿಸಿ; ನಾನು ನಿಮಗಾಗಿ ಬರೆದುಕೊಡುತ್ತೇನೆ.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ಈಗ ಇ-ಮೇಲ್ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ನೀವೇ ಕಳುಹಿಸಬಹುದು; ನಾನು ನಿಮಗಾಗಿ ಬರೆದುಕೊಡುತ್ತೇನೆ.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'ಈ ಬಗ್ಗೆ ಮೊದಲು ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ಇ-ಮೇಲ್ ಹೋಗಬೇಕೆಂದು IndianOil ಕೇಳುತ್ತದೆ. ಅದನ್ನು ಹೇಗೆ ಕಳುಹಿಸಬೇಕು?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ಪೂರ್ಣ ಇ-ಮೇಲ್ ಕೆಳಗಿದೆ. ನೀವು ಕಳುಹಿಸಿದ ಮೇಲೆ ನನಗೆ ಹೇಳಿ: ಕಳುಹಿಸಿದ್ದೀರಾ?',
  'Yes, sent today': 'ಹೌದು, ಇಂದು ಕಳುಹಿಸಿದೆ',
  'Yes, on another day': 'ಹೌದು, ಬೇರೆ ದಿನ ಕಳುಹಿಸಿದೆ',
  'Which day did you send it?': 'ಯಾವ ದಿನ ಕಳುಹಿಸಿದಿರಿ?',
  Yesterday: 'ನಿನ್ನೆ',
  'How many nozzles are closed in all?': 'ಒಟ್ಟು ಎಷ್ಟು ನಾಜಲ್‌ಗಳು ಮುಚ್ಚಿವೆ?',
  'What should change?': 'ಏನು ಬದಲಾಗಬೇಕು?',
  'Add something': 'ಏನಾದರೂ ಸೇರಿಸಿ',
  'What should I add? Write it here.': 'ನಾನು ಏನು ಸೇರಿಸಲಿ? ಇಲ್ಲಿ ಬರೆಯಿರಿ.',
  'What is still wrong?': 'ಇನ್ನೂ ಏನು ತಪ್ಪಾಗಿದೆ?',
  'Same problem again': 'ಅದೇ ಸಮಸ್ಯೆ ಮತ್ತೆ',
  'Better, but not fully fixed': 'ಸುಧಾರಿಸಿದೆ, ಆದರೆ ಪೂರ್ತಿ ಸರಿಯಾಗಿಲ್ಲ',
  'No engineer came': 'ಇಂಜಿನಿಯರ್ ಬರಲಿಲ್ಲ',
  'File a new one anyway': 'ಆದರೂ ಹೊಸದನ್ನು ಸಲ್ಲಿಸಿ',
  'Leave it': 'ಬಿಟ್ಟುಬಿಡಿ',
  'Yes, reopen it': 'ಹೌದು, ಮತ್ತೆ ತೆರೆಯಿರಿ',
  'I will file the same complaint again, with the same details':
    'ಅದೇ ವಿವರಗಳೊಂದಿಗೆ ಅದೇ ದೂರನ್ನು ನಾನು ಮತ್ತೆ ಸಲ್ಲಿಸುತ್ತೇನೆ',
  'IndianOil will be told it is not fixed': 'ಇದು ಸರಿಯಾಗಿಲ್ಲ ಎಂದು IndianOil ಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ',
  'No, leave it': 'ಇಲ್ಲ, ಬಿಟ್ಟುಬಿಡಿ',
  'Remind the card-machine company': 'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ನೆನಪಿಸಿ',
  'Tell us': 'ನಮಗೆ ಹೇಳಿ',
  "I'll wait": 'ನಾನು ಕಾಯುತ್ತೇನೆ',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ನಮ್ಮ ರಿಮೈಂಡರ್ ಇ-ಮೇಲ್ ಈಗಾಗಲೇ ಹೋಗಿರಬಹುದು: ಮೇಲ್ ಸರ್ವರ್ ಉತ್ತರಿಸಲಿಲ್ಲ. ನೀವು ಕಾಪಿಯಲ್ಲಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ಮೊದಲು ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ನೋಡಿ. ಅದು ಅಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ ನೀವೇ ಕಳುಹಿಸಿ; ನಾನು ನಿಮಗಾಗಿ ಬರೆದುಕೊಡುತ್ತೇನೆ.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ಈಗ ರಿಮೈಂಡರ್ ಇ-ಮೇಲ್ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ನೀವೇ ಕಳುಹಿಸಬಹುದು; ನಾನು ನಿಮಗಾಗಿ ಬರೆದುಕೊಡುತ್ತೇನೆ.',
  'How should the reminder e-mail to the card machine company be sent?':
    'ಕಾರ್ಡ್ ಮೆಷಿನ್ ಕಂಪನಿಗೆ ರಿಮೈಂಡರ್ ಇ-ಮೇಲ್ ಹೇಗೆ ಕಳುಹಿಸಬೇಕು?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ರಿಮೈಂಡರ್ ಇ-ಮೇಲ್ ಕೆಳಗಿದೆ. ನೀವು ಕಳುಹಿಸಿದ ಮೇಲೆ ನನಗೆ ಹೇಳಿ: ಕಳುಹಿಸಿದ್ದೀರಾ?',
  'Yes, I sent it': 'ಹೌದು, ನಾನು ಕಳುಹಿಸಿದೆ',
  'Checking your machines…': 'ನಿಮ್ಮ ಮೆಷಿನ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ…',
  'What is wrong?': 'ಏನು ತಪ್ಪಾಗಿದೆ?',
  'Something else': 'ಬೇರೆ ಏನೋ',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'ಇಂಜಿನಿಯರ್ ಹೇಳುತ್ತಾರೆ {n1} ({en}){n3} ಸರಿಯಾಗಿದೆ ಎಂದು, ಮತ್ತು ನೀವು ಇನ್ನೂ ಖಚಿತಪಡಿಸಿಲ್ಲ. ಇನ್ನೂ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲವೇ?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'ದೂರು{num} ({en}) {days} ದಿನಗಳಿಂದ ಮುಂದೆ ಹೋಗಿಲ್ಲ. IndianOil ನಲ್ಲಿ ಇದು ಇನ್ನೂ ಹೀಗೆ ತೋರಿಸುತ್ತಿದೆ: {en2}.',
  'Attach a photo of a cancelled cheque': 'ರದ್ದುಗೊಳಿಸಿದ ಚೆಕ್‌ನ ಫೋಟೋ ಲಗತ್ತಿಸಿ',
  'Attach a screenshot or photo of the missing transaction':
    'ಕಾಣೆಯಾದ ವಹಿವಾಟಿನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಥವಾ ಫೋಟೋ ಲಗತ್ತಿಸಿ',
  'Engineer {name} is on it.{en}': 'ಎಂಜಿನಿಯರ್ {name} ಅವರು ಇದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ.{en}',
  'Already filed, number {number}': 'ಈಗಾಗಲೇ ಸಲ್ಲಿಸಲಾಗಿದೆ, ಸಂಖ್ಯೆ {number}',
  'Not fixed, so it was filed again': 'ಸರಿಯಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಮತ್ತೆ ಸಲ್ಲಿಸಲಾಯಿತು',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್‌ಗಾಗಿ, ನೀವು ಯಾವ ತುರ್ತು ಸ್ಥಿತಿಯ ಅಭ್ಯಾಸ ಮಾಡಿದ್ದೀರಿ ಎಂದು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು 2 ಫೋಟೋ ಕಳುಹಿಸಿ. ಉಳಿದದ್ದನ್ನು ನಾವು ತುಂಬುತ್ತೇವೆ.',
  'Please send the mock drill report': 'ದಯವಿಟ್ಟು ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಕಳುಹಿಸಿ',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್‌ಗಾಗಿ 2 ಫೋಟೋ ಕಳುಹಿಸಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ತುಂಬುತ್ತೇವೆ',
  'Please send the mock drill photos again. {reason}':
    'ದಯವಿಟ್ಟು ಮಾಕ್ ಡ್ರಿಲ್ ಫೋಟೋಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ. {reason}',
  'Please send the mock drill photos again': 'ದಯವಿಟ್ಟು ಮಾಕ್ ಡ್ರಿಲ್ ಫೋಟೋಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ',
  'The mock drill photos need to be sent again, please open the chat':
    'ಮಾಕ್ ಡ್ರಿಲ್ ಫೋಟೋಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಬೇಕು, ದಯವಿಟ್ಟು ಚಾಟ್ ತೆರೆಯಿರಿ',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'ನಿಮ್ಮ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ನಮಗೆ ಬಂದಿದೆ. ನಾವು ಫೋಟೋಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ನಂತರ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  'We have your mock drill report': 'ನಿಮ್ಮ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ನಮಗೆ ಬಂದಿದೆ',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'ನಾವು ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದ್ದೇವೆ. ಈಗ ಫೀಲ್ಡ್ ಆಫೀಸರ್ ಅವರ ಅನುಮೋದನೆಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  'We filed the mock drill report': 'ನಾವು ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಸಲ್ಲಿಸಿದ್ದೇವೆ',
  'We filed your mock drill report on the IndianOil portal':
    'ನಾವು ನಿಮ್ಮ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದ್ದೇವೆ',
  'We have sent your bill again. Please check {places}.':
    'ನಿಮ್ಮ ಬಿಲ್ ಅನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿದ್ದೇವೆ. ದಯವಿಟ್ಟು {places} ನೋಡಿ.',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'ನಿಮ್ಮ Dealer Kavach ಬಿಲ್‌ನ ಕೊನೆಯ ದಿನಾಂಕ {en} ಆಗಿತ್ತು.{en2}',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'ಒಳ್ಳೆಯ ಸುದ್ದಿ: Kavach Shuruaat ನ ಶುಲ್ಕ ತೆಗೆದುಹಾಕಲಾಗಿದೆ, ನೀವು ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಬಳಸಬಹುದು. ಇದು ಸೀಮಿತ ಸಮಯಕ್ಕೆ ವಿಶೇಷ ಸೇಲ್ ಆಗಿದೆ, ಹಾಗಾಗಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಇಲ್ಲಿ ಬೇಕಾದಷ್ಟು ಕೇಳಿ. ಪಾವತಿಸಬೇಕಾದದ್ದು ಏನೂ ಇಲ್ಲ.',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'ಪಾವತಿ ಬಂದಿದೆ, ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ {day} ವರೆಗೆ ಸಕ್ರಿಯವಾಗಿದೆ. ಈಗ ನಿಮ್ಮ ಮೊದಲ ಪ್ರಶ್ನೆ ಕೇಳಿ.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat ಗೆ ಸ್ವಾಗತ.\n\nಪೆಟ್ರೋಲ್ ಬಂಕ್ ತೆರೆಯುವ ಬಗ್ಗೆ ಇಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ: ಜಮೀನು, ದೂರದ ನಿಯಮಗಳು, ಪರವಾನಗಿಗಳು, ಡೀಲರ್ ಆಯ್ಕೆ, ಕಟ್ಟಡ ಮತ್ತು ಚಾಲನೆ. ಉತ್ತರಗಳು ತೈಲ ಕಂಪನಿಗಳು ಮತ್ತು ಸರ್ಕಾರದ ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ಬರುತ್ತವೆ. ಇವು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ, ಅನುಮೋದನೆ ಅಲ್ಲ: ತೈಲ ಕಂಪನಿ, PESO ಮತ್ತು ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ನಿರ್ಧರಿಸುತ್ತವೆ.\n\nವಿಶೇಷ ಮಾರಾಟ ನಡೆಯುತ್ತಿದೆ: Kavach Shuruaat ಸೀಮಿತ ಸಮಯಕ್ಕೆ ಉಚಿತ. ಪಾವತಿಸುವುದು ಏನೂ ಇಲ್ಲ, ನೀವು ಈಗಲೇ ಕೇಳಲು ಶುರು ಮಾಡಬಹುದು.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat ಗೆ ಸ್ವಾಗತ.\n\nಪೆಟ್ರೋಲ್ ಬಂಕ್ ತೆರೆಯುವ ಬಗ್ಗೆ ಇಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ: ಜಮೀನು, ದೂರದ ನಿಯಮಗಳು, ಪರವಾನಗಿಗಳು, ಡೀಲರ್ ಆಯ್ಕೆ, ಕಟ್ಟಡ ಮತ್ತು ಚಾಲನೆ. ಉತ್ತರಗಳು ತೈಲ ಕಂಪನಿಗಳು ಮತ್ತು ಸರ್ಕಾರದ ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ಬರುತ್ತವೆ. ಇವು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ, ಅನುಮೋದನೆ ಅಲ್ಲ: ತೈಲ ಕಂಪನಿ, PESO ಮತ್ತು ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ನಿರ್ಧರಿಸುತ್ತವೆ.\n\nಯೋಜನೆ ಮಾಸಿಕ, ಮೊದಲ ಪಾವತಿ ಆದ ಕೂಡಲೇ ಅದು ಶುರುವಾಗುತ್ತದೆ. ಪಾವತಿ ವಿವರಗಳನ್ನು ನಿಮ್ಮ WhatsApp ಮತ್ತು SMS ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.{en}',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಹೊಸ {en} ಪಾಸ್ವರ್ಡ್ ನಮೂದಿಸಿ — ಅದನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ತೋರಿಸುವುದಿಲ್ಲ.',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} ಅದರ ಜೊತೆಗೆ ನಿಮ್ಮ {en2} ಲಾಗಿನ್ ಅನ್ನೂ ತುಂಬಿ (IndianOil ನ ಬಿಸಿನೆಸ್ ಲಾಗಿನ್) — ಒಂದು ಕೆಲಸಕ್ಕಾಗಿ ಅದು ನಮಗೆ ಬೇಕು.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಒಂದು ಕೆಲಸಕ್ಕಾಗಿ ನಮಗೆ ನಿಮ್ಮ {en} ಲಾಗಿನ್ (IndianOil ನ ಬಿಸಿನೆಸ್ ಲಾಗಿನ್) ಬೇಕು. ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ತುಂಬಿ — ಅದನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ತೋರಿಸುವುದಿಲ್ಲ. ಪಾಸ್ವರ್ಡ್ ನೆನಪಿಲ್ಲವೇ? "ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?" ಒತ್ತಿ — ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ OTP ಬರುತ್ತದೆ.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'ನಿಮ್ಮ ಹಳೆಯ {en} ಪಾಸ್ವರ್ಡ್ ಈಗ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ — ಅದನ್ನು ಬದಲಾಯಿಸಿರಬಹುದು. ಹೊಸದನ್ನು ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ನಡೆಸಲು ನಮಗೆ ನಿಮ್ಮ {en} ಲಾಗಿನ್ ಬೇಕು. ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ತುಂಬಿ — ಅದನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ತೋರಿಸುವುದಿಲ್ಲ.',
  'Please add your {slash} login': 'ದಯವಿಟ್ಟು ನಿಮ್ಮ {slash} ಲಾಗಿನ್ ಸೇರಿಸಿ',
  'We need your {slash} login': 'ನಮಗೆ ನಿಮ್ಮ {slash} ಲಾಗಿನ್ ಬೇಕು',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಸಿಕ್ಕಿದೆ, ಧನ್ಯವಾದಗಳು. ನಾವು ಕೇಳಿದ ಕೆಲಸಕ್ಕೆ ಅದನ್ನು ಬಳಸುತ್ತೇವೆ.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಸಿಕ್ಕಿದೆ, ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಸೇವೆಗಳ ಕೆಲಸ ಮಾಡಲು ಅದನ್ನು ಬಳಸುತ್ತೇವೆ.',
  'We got your {name} login': 'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ನಮಗೆ ಸಿಕ್ಕಿದೆ',
  'We entered your {name} login for you.': 'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಅನ್ನು ನಾವು ನಿಮಗಾಗಿ ನಮೂದಿಸಿದ್ದೇವೆ.',
  'We entered your {name} login': 'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಅನ್ನು ನಾವು ನಮೂದಿಸಿದ್ದೇವೆ',
  'We tried your {name} login and it works.':
    'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಅನ್ನು ನಾವು ಪ್ರಯತ್ನಿಸಿದ್ದೇವೆ, ಅದು ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಐಡಿ ಮತ್ತು ಪಾಸ್ವರ್ಡ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ನಮೂದಿಸಿ.',
  'Your {name} login works': 'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ',
  'Your {name} login did not work': 'ನಿಮ್ಮ {name} ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್‌ಗೆ ಹೊಸ {name} ಪಾಸ್ವರ್ಡ್ ಕಳುಹಿಸಿದೆ. ಅದು ಬಂದಾಗ ಲಾಗಿನ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'ನಾವು IndianOil ಅನ್ನು ಹೊಸ {name} ಪಾಸ್ವರ್ಡ್‌ಗಾಗಿ ಕೇಳಿದ್ದೇವೆ. ಅದು ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಅಥವಾ ಇಮೇಲ್‌ಗೆ ಬಂದರೆ, ಲಾಗಿನ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ನಮೂದಿಸಿ.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ಆ {name} ಯೂಸರ್ ಐಡಿಯನ್ನು ಗುರುತಿಸಲಿಲ್ಲ. ಲಾಗಿನ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಐಡಿ (ನಿಮ್ಮ ವೆಂಡರ್ SAP ಕೋಡ್) ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'ನಿಮ್ಮ {name} ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ಈಗ ರೀಸೆಟ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಲಾಗಿನ್ ಬಾಕ್ಸ್‌ನಿಂದ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'A new {name} password was sent': 'ಹೊಸ {name} ಪಾಸ್ವರ್ಡ್ ಕಳುಹಿಸಲಾಗಿದೆ',
  'We asked IndianOil for a new {name} password':
    'ನಾವು IndianOil ಅನ್ನು ಹೊಸ {name} ಪಾಸ್ವರ್ಡ್‌ಗಾಗಿ ಕೇಳಿದ್ದೇವೆ',
  '{name} password was not reset': '{name} ಪಾಸ್ವರ್ಡ್ ರೀಸೆಟ್ ಆಗಿಲ್ಲ',
  'Can your outlet lift fuel': 'ನಿಮ್ಮ ಬಂಕ್ ಇಂಧನ ತೆಗೆದುಕೊಳ್ಳಬಹುದೇ',
  '1 item': '1 ಅಂಶ',
  '{n} items': '{n} ಅಂಶಗಳು',
  'Fuel lifting is stopped': 'ಇಂಧನ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'ನಿಮ್ಮ ಬಂಕ್ ಈಗ Indian Oil ನಿಂದ ಇಂಧನ ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ. ಕೆಳಗಿನ ಕೆಲಸ ಮುಗಿಯುವವರೆಗೆ ಈ ತಡೆ ಇರುತ್ತದೆ.',
  '{n1} pending': '{n1} ಬಾಕಿ',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'ಇವುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಒಂದು ನಿಮ್ಮ ಬಂಕ್‌ನ ಇಂಧನ ಖರೀದಿಯನ್ನು ನಿಲ್ಲಿಸಬಹುದು. ಇಂದು ಪೂರೈಕೆ ನಡೆಯುತ್ತಿದೆ — ಅದು ನಡೆಯುತ್ತಿರುವಾಗಲೇ ಇವನ್ನು ಸರಿಪಡಿಸಿ.',
  'Nothing pending': 'ಬಾಕಿ ಏನೂ ಇಲ್ಲ',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'ಈ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಪೂರೈಕೆಯನ್ನು ಯಾವುದೂ ತಡೆಹಿಡಿಯುತ್ತಿಲ್ಲ, ನಿಮ್ಮ ಬಂಕ್ ಇಂಧನ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.',
  'Status unclear': 'ಸ್ಥಿತಿ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ',
  Unknown: 'ಗೊತ್ತಿಲ್ಲ',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'ಈ ಷರತ್ತುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಒಂದನ್ನು ಪೂರೈಸದಿದ್ದರೆ ಸಾಕು, IndianOil ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಇಂಧನ ಖರೀದಿಯನ್ನು ನಿಲ್ಲಿಸಬಹುದು.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    'ಪೋರ್ಟಲ್‌ನಿಂದ {n} ಷರತ್ತು(ಗಳನ್ನು) ಓದಲಾಗಲಿಲ್ಲ — ದಯವಿಟ್ಟು ಅವುಗಳನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
  'Already clear': 'ಈಗಾಗಲೇ ಕ್ಲಿಯರ್ ಆಗಿದೆ',
  'Read from the Indian Oil portal': 'IndianOil ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಲಾಗಿದೆ',
  'Supply status not stated on the portal': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪೂರೈಕೆ ಸ್ಥಿತಿ ತಿಳಿಸಿಲ್ಲ',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಈಗ ಇಂಧನ ಎತ್ತಲು ಸಾಧ್ಯವಿಲ್ಲ. ಸರಬರಾಜು ರಿಪೋರ್ಟ್‌ನಲ್ಲಿ ಕೆಲಸ ಇನ್ನೂ ಬಾಕಿ ಇದೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ. ಮತ್ತೆ ಇಂಧನ ಎತ್ತಲು ದಯವಿಟ್ಟು ಅದನ್ನು ಮಾಡಿಸಿ.',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'ನಿಮ್ಮ ಸರಬರಾಜಿನಲ್ಲಿ {n1} {n2} ಇನ್ನೂ ಸರಿಯಾಗಿಲ್ಲ, ಅವುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಒಂದು ನಿಮ್ಮ ಇಂಧನವನ್ನು ನಿಲ್ಲಿಸಬಹುದು. ದಯವಿಟ್ಟು ಸರಬರಾಜು ರಿಪೋರ್ಟ್ ನೋಡಿ.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'ನಿಮ್ಮ ಸರಬರಾಜು ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. ಸದ್ಯಕ್ಕೆ ನಿಮ್ಮ ಸರಬರಾಜಿಗೆ ಯಾವುದೂ ಅಡ್ಡಿಯಾಗಿಲ್ಲ.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'ಪೋರ್ಟಲ್‌ನಿಂದ ನಮಗೆ ಸ್ಪಷ್ಟ ಉತ್ತರ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸರಬರಾಜು ರಿಪೋರ್ಟ್ ನೋಡಿ, ಮತ್ತು ನೀವೂ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'Stopped: {byName} saved the new password in the box instead.':
    'ನಿಲ್ಲಿಸಲಾಗಿದೆ: {byName} ಅವರು ಬದಲಿಗೆ ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಉಳಿಸಿದ್ದಾರೆ.',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'ನೆನಪಿಗಾಗಿ — ನಿಮ್ಮ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್ ನಮಗೆ ಇನ್ನೂ ಬಂದಿಲ್ಲ. ಅದಿಲ್ಲದೆ ನಿಮ್ಮ ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ಶೀಟ್ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ, ಮತ್ತು ನಿಮ್ಮ ಸೇವೆಗಳು ಅದರ ನಂತರವೇ ಶುರುವಾಗುತ್ತವೆ.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'ನಿಮ್ಮ ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ಶೀಟ್ ಮಾಡಲು ನಮಗೆ ನಿಮ್ಮ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್ ಬೇಕು — ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಕೊನೆಯ ತಪಾಸಣೆಯ ನಂತರ HPCL ಅಧಿಕಾರಿ ನಿಮಗೆ ಕೊಟ್ಟ ಕಾಗದ.\n{en}\n{en2}\nರಿಪೋರ್ಟ್ ಬಂದ ನಂತರವೇ ನಿಮ್ಮ ಸೇವೆಗಳು ಶುರುವಾಗುತ್ತವೆ.',
  'IRAS reading': 'IRAS ರೀಡಿಂಗ್',
  Outlet: 'ಪೆಟ್ರೋಲ್ ಬಂಕ್',
  'Tank {n}': 'ಟ್ಯಾಂಕ್ {n}',
  "This tank's gauge is not sending readings to IRAS":
    'ಈ ಟ್ಯಾಂಕ್‌ನ ಗೇಜ್ IRAS ಗೆ ರೀಡಿಂಗ್ ಕಳುಹಿಸುತ್ತಿಲ್ಲ',
  '{f} total ({n} tanks)': 'ಒಟ್ಟು {f} ({n} ಟ್ಯಾಂಕ್‌ಗಳು)',
  '{n} tank{n2} gave no reading and {n3} not counted':
    '{n} ಟ್ಯಾಂಕ್{n2} ರೀಡಿಂಗ್ ಕೊಟ್ಟಿಲ್ಲ ಮತ್ತು {n3} ಲೆಕ್ಕಕ್ಕೆ ಸೇರಿಲ್ಲ',
  'Read at {t}': '{t} ಕ್ಕೆ ಓದಲಾಗಿದೆ',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'ಗಮನಿಸಿ: IRAS ನ ಕೊನೆಯ ರೀಡಿಂಗ್ {w} ಸಮಯದ್ದು. ಅಂದಿನಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಆಟೋಮೇಶನ್‌ನಿಂದ ಅದಕ್ಕಿಂತ ಹೊಸ ರೀಡಿಂಗ್ ಬಂದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈಗಿನ ಸ್ಟಾಕ್ ಬೇರೆ ಇರಬಹುದು.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'ಸ್ಟಾಕ್ = ಟ್ಯಾಂಕ್‌ನಲ್ಲಿರುವ ಇಂಧನ, ಅದರ ಕೆಳಗಿನ ನೀರು ಹೊರತುಪಡಿಸಿ. IRAS ಪ್ರತಿ 30 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಟ್ಯಾಂಕ್‌ಗಳನ್ನು ಓದುತ್ತದೆ.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS ಪೋರ್ಟಲ್‌ನಿಂದ · ನಿಮ್ಮ ಕೋರಿಕೆಯ ಮೇರೆಗೆ MDG ತಂದದ್ದು',
  'Tanker paper expired': 'ಟ್ಯಾಂಕರ್ ದಾಖಲೆಗಳ ಅವಧಿ ಮುಗಿದಿದೆ',
  'Tanker papers running out': 'ಟ್ಯಾಂಕರ್ ದಾಖಲೆಗಳ ಅವಧಿ ಮುಗಿಯುತ್ತಾ ಬಂದಿದೆ',
  '…and {hidden} more.': '…ಮತ್ತು ಇನ್ನೂ {hidden} ಇವೆ.',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'ದಯವಿಟ್ಟು ಇದನ್ನು ಬೇಗ ರಿನ್ಯೂ ಮಾಡಿಸಿ. IndianOil Partners ನಲ್ಲಿ ಹೊಸ ದಿನಾಂಕ ಬಂದ ಮೇಲೆ, ಮರುದಿನ ನಮಗೆ ಕಾಣಿಸುತ್ತದೆ.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'ದಯವಿಟ್ಟು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ರಿನ್ಯೂ ಮಾಡಿಸಿ. IndianOil Partners ನಲ್ಲಿ ಹೊಸ ದಿನಾಂಕ ಬಂದ ಮೇಲೆ, ಮರುದಿನ ನಮಗೆ ಕಾಣಿಸುತ್ತದೆ.',
  'Enter your eMaaptaul login': 'ನಿಮ್ಮ eMaaptaul ಲಾಗಿನ್ ನಮೂದಿಸಿ',
  'Your {names} login is not working': 'ನಿಮ್ಮ {names} ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
  'Enter your {names} login': 'ನಿಮ್ಮ {names} ಲಾಗಿನ್ ನಮೂದಿಸಿ',
  'Tanker receipt acknowledged': 'ಟ್ಯಾಂಕರ್ ರಸೀದಿ ಸ್ವೀಕೃತಿ ಆಗಿದೆ',
  'On the IndianOil portal, on your behalf': 'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ, ನಿಮ್ಮ ಪರವಾಗಿ',
  'Vehicle condition entered': 'ವಾಹನದ ಸ್ಥಿತಿ ನಮೂದಿಸಲಾಗಿದೆ',
  Acknowledged: 'ಸ್ವೀಕೃತಿ ಆಗಿದೆ',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'ದಯವಿಟ್ಟು ಗಮನಿಸಿ: ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೊರತೆ ತೋರಿಸುತ್ತಿದೆ. ಈ ಬಗ್ಗೆ ನಿಮ್ಮ IndianOil ಮಾರಾಟ ಅಧಿಕಾರಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG ತಂಡ ಈ ಸ್ವೀಕೃತಿಯನ್ನು ನಿಮ್ಮ ಪರವಾಗಿ ನಮೂದಿಸಿದೆ.',
  'As confirmed by the IndianOil portal': 'IndianOil ಪೋರ್ಟಲ್ ದೃಢಪಡಿಸಿದಂತೆ',
  'See the shortage details on the portal': 'ಕೊರತೆಯ ವಿವರಗಳನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಡಿ',
  'Short: {l} L': 'ಕೊರತೆ: {l} ಲೀಟರ್',
  '{p}: total short {t} L · claim short {c} L':
    '{p}: ಒಟ್ಟು ಕೊರತೆ {t} ಲೀಟರ್ · ಕ್ಲೇಮ್ ಕೊರತೆ {c} ಲೀಟರ್',
  '• Invoice {named}: acknowledged': '• ಇನ್ವಾಯ್ಸ್ {named}: ಸ್ವೀಕೃತಿ ಆಗಿದೆ',
  'Write this density in your register.': 'ಈ ಸಾಂದ್ರತೆಯನ್ನು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ.',
  'We have the density for tanker {truck}.': 'ಟ್ಯಾಂಕರ್ {truck} ನ ಸಾಂದ್ರತೆ ನಮ್ಮ ಬಳಿ ಇದೆ.',
  'We have the density for the new tanker.': 'ಹೊಸ ಟ್ಯಾಂಕರ್‌ನ ಸಾಂದ್ರತೆ ನಮ್ಮ ಬಳಿ ಇದೆ.',
  'Daily check for water in the tanks': 'ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ನೀರಿಗಾಗಿ ದೈನಂದಿನ ಪರಿಶೀಲನೆ',
  '{r} of {t} windows recorded': '{t} ವಿಂಡೋಗಳಲ್ಲಿ {r} ದಾಖಲಾಗಿದೆ',
  'FOR THE DAY': 'ದಿನಕ್ಕೆ',
  'Nothing missed so far': 'ಇದುವರೆಗೆ ಯಾವುದೂ ತಪ್ಪಿಲ್ಲ',
  'Nothing missed': 'ಯಾವುದೂ ತಪ್ಪಿಲ್ಲ',
  'Not stated': 'ತಿಳಿಸಿಲ್ಲ',
  '{from} to {to}': '{from} ರಿಂದ {to} ರವರೆಗೆ',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    'ದಾಖಲಾಗದೆ {enWindows} ಮುಚ್ಚಿಹೋಗಿವೆ: {labels}. ವಿಂಡೋದ ಸಮಯ ಇರುವಾಗ ಮಾತ್ರ ಅದನ್ನು ತುಂಬಬಹುದು, ಆದ್ದರಿಂದ ಇವುಗಳನ್ನು ಮರಳಿ ಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  'Every window that has closed was recorded.': 'ಮುಚ್ಚಿರುವ ಪ್ರತಿ ವಿಂಡೋವೂ ದಾಖಲಾಗಿದೆ.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'ಈ ದಿನ ಇನ್ನೂ ನಡೆಯುತ್ತಿದೆ — {enWindows} ಇನ್ನೂ ಮುಚ್ಚಬೇಕಿದೆ, ಆದ್ದರಿಂದ ಮೇಲಿನ ಅಂಕಿ ಅಂತಿಮವಲ್ಲ.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'ಕೊನೆಯ ಪ್ರಯತ್ನ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ ({reason}), ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಪಟ್ಟಿ ಕೊನೆಯ ಯಶಸ್ವಿ ಓದಿನ ಸಮಯದ್ದು.',
  STATUS: 'ಸ್ಥಿತಿ',
  Recorded: 'ದಾಖಲಾಗಿದೆ',
  'Still open': 'ಇನ್ನೂ ತೆರೆದಿದೆ',
  'None found': 'ಯಾವುದೂ ಸಿಕ್ಕಿಲ್ಲ',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} ರ ನೀರಿನ ಪರಿಶೀಲನೆ ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. {totalSlots} ರಲ್ಲಿ {recordedSlots} ಅವಧಿಗಳು ದಾಖಲಾಗಿವೆ, ಉಳಿದವು ತಪ್ಪಿಹೋಗಿವೆ. ಯಾವುದು ಎಂದು ನೋಡಲು ದಯವಿಟ್ಟು ರಿಪೋರ್ಟ್ ತೆರೆಯಿರಿ.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} ರ ನೀರಿನ ಪರಿಶೀಲನೆ ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. ಇಲ್ಲಿಯವರೆಗೆ {totalSlots} ರಲ್ಲಿ {recordedSlots} ಅವಧಿಗಳು ದಾಖಲಾಗಿವೆ.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} ರ ನೀರಿನ ಪರಿಶೀಲನೆ ರಿಪೋರ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ. {totalSlots} ರಲ್ಲಿ {recordedSlots} ಅವಧಿಗಳು ದಾಖಲಾಗಿವೆ.',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'ಈಗಿನಿಂದ {n1} ಗಂಟೆಗಳ ನಂತರ ({START_IN_MINUTES} ನಿಮಿಷಗಳಲ್ಲಿ ಶುರುವಾಗುತ್ತದೆ)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'ಆಧಾರ್ ಸಂಖ್ಯೆಯಲ್ಲಿ 12 ಅಂಕೆಗಳಿರುತ್ತವೆ. ದಯವಿಟ್ಟು ಪೂರ್ತಿ ಸಂಖ್ಯೆಯನ್ನು ಮತ್ತೆ ಬರೆಯಿರಿ.',
  'Type a 10-digit mobile number, e.g. 9876543210.':
    '10 ಅಂಕೆಗಳ ಮೊಬೈಲ್ ನಂಬರ್ ಬರೆಯಿರಿ, ಉದಾ. 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'ಜನ್ಮ ದಿನಾಂಕವನ್ನು 15/08/1990 ಹಾಗೆ ಬರೆಯಿರಿ, ಅಥವಾ ಮೇಲೆ ಆಯ್ಕೆಮಾಡಿ.',
  'Type the full e-mail, e.g. name@gmail.com.': 'ಪೂರ್ತಿ ಇ-ಮೇಲ್ ಬರೆಯಿರಿ, ಉದಾ. name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'ಕೆಲಸದ ಸಮಯದಲ್ಲಿ ಹಾಜರಿರುವ ವ್ಯಕ್ತಿಗೆ 18 ವರ್ಷ ಅಥವಾ ಹೆಚ್ಚು ವಯಸ್ಸಾಗಿರಬೇಕು. ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕ ಬರೆಯಿರಿ.',
  'That photo did not work ({n1}). Please send it again.':
    'ಆ ಫೋಟೋ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ ({n1}). ದಯವಿಟ್ಟು ಮತ್ತೆ ಕಳುಹಿಸಿ.',
  'Work permit': 'ವರ್ಕ್ ಪರ್ಮಿಟ್',
  'Check the permit details': 'ಪರ್ಮಿಟ್ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  'Permit {number} issued': 'ಪರ್ಮಿಟ್ {number} ನೀಡಲಾಗಿದೆ',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'ಎಂಜಿನಿಯರ್‌ನ ಕಂಪನಿಯ ವೆಂಡರ್ ಕೋಡ್ ಕಳುಹಿಸಿ (10 ಅಂಕೆಗಳ ಸಂಖ್ಯೆ — ಎಂಜಿನಿಯರ್ ಬಳಿ ಇರುತ್ತದೆ).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS ನಲ್ಲಿ ಆ ಕೋಡ್‌ನ ಯಾವುದೇ ಕಂಪನಿ ಇಲ್ಲ. ಎಂಜಿನಿಯರ್ ಅವರನ್ನು ಮತ್ತೆ ಕೇಳಿ ಕಳುಹಿಸಿ.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'ಎಂಜಿನಿಯರ್ ಏನು ಮಾಡುತ್ತಾರೆ? ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಬರೆಯಿರಿ — ಉದಾ. "ಡಿಸ್ಪೆನ್ಸರ್ 2 ರಿಪೇರಿ".',
  'Which of these is the work?': 'ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಕೆಲಸ?',
  'Which complaint is this work for?': 'ಈ ಕೆಲಸ ಯಾವ ದೂರಿಗಾಗಿ?',
  'Which engineer has come?': 'ಯಾವ ಎಂಜಿನಿಯರ್ ಬಂದಿದ್ದಾರೆ?',
  'Who from the pump will be present during the work?':
    'ಕೆಲಸದ ಸಮಯದಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಿಂದ ಯಾರು ಹಾಜರಿರುತ್ತಾರೆ?',
  'Is there a work order number? Type it, or tap "None".':
    'ವರ್ಕ್ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ಇದೆಯೇ? ಟೈಪ್ ಮಾಡಿ, ಅಥವಾ "ಯಾವುದೂ ಇಲ್ಲ" ಒತ್ತಿ.',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'ಎಂಜಿನಿಯರ್‌ನ ಅಧಿಕೃತ ಪತ್ರವನ್ನು ನಾವೇ ಮಾಡಿ ಸಲ್ಲಿಸುತ್ತೇವೆ — ನೀವು ಯಾವುದಕ್ಕೂ ಸಹಿ ಮಾಡಬೇಕಿಲ್ಲ. ಅದು ಯಾವ ಲೆಟರ್‌ಹೆಡ್‌ನಲ್ಲಿ ಇರಬೇಕು? (ನೀವು ಒಮ್ಮೆ ಮಾತ್ರ ಆಯ್ಕೆಮಾಡಿ)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'ನಿಮ್ಮ ಲೆಟರ್‌ಹೆಡ್‌ನ ಒಂದು ಖಾಲಿ ಹಾಳೆಯ (ಪೂರ್ಣ ಪುಟ) ನೇರವಾದ, ಸ್ಪಷ್ಟ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Type the full name of the person who will be present.':
    'ಹಾಜರಿರುವ ವ್ಯಕ್ತಿಯ ಪೂರ್ಣ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ.',
  'Their mobile number?': 'ಅವರ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ?',
  'Their date of birth?': 'ಅವರ ಹುಟ್ಟಿದ ದಿನಾಂಕ?',
  'Male or female?': 'ಪುರುಷ ಅಥವಾ ಮಹಿಳೆ?',
  'Their e-mail?': 'ಅವರ ಇಮೇಲ್?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'ಅವರ ಆಧಾರ್ ಸಂಖ್ಯೆ (12 ಅಂಕೆಗಳು). ಇದನ್ನು SDMS ನಲ್ಲಿ ಅವರನ್ನು ಸೇರಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.',
  "Is the engineer's work finished?": 'ಎಂಜಿನಿಯರ್‌ನ ಕೆಲಸ ಮುಗಿದಿದೆಯೇ?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'ನಿಮ್ಮ ಲೆಟರ್‌ಹೆಡ್‌ನ ಫೋಟೋವನ್ನು ಒಮ್ಮೆ ಕಳುಹಿಸಿ, ಪ್ರತಿ ಪತ್ರವನ್ನೂ ಅದರ ಮೇಲೆ ಮಾಡಲಾಗುತ್ತದೆ.',
  "{name}'s SDMS validity ended on {till}.": '{name} ಅವರ SDMS ಮಾನ್ಯತೆ {till} ರಂದು ಮುಗಿದಿದೆ.',
  'Show more names': 'ಇನ್ನಷ್ಟು ಹೆಸರುಗಳನ್ನು ತೋರಿಸಿ',
  "Something else — I'll type it": 'ಬೇರೆ ಏನಾದರೂ — ನಾನು ಟೈಪ್ ಮಾಡುತ್ತೇನೆ',
  'Not for a complaint': 'ದೂರಿಗಾಗಿ ಅಲ್ಲ',
  '{name} — extend by 1 year': '{name} — 1 ವರ್ಷ ವಿಸ್ತರಿಸಿ',
  'Someone else will be there': 'ಬೇರೆಯವರು ಹಾಜರಿರುತ್ತಾರೆ',
  Male: 'ಪುರುಷ',
  Female: 'ಮಹಿಳೆ',
  "MDG's letterhead (with the pump's name and code)":
    'MDG ಯ ಲೆಟರ್‌ಹೆಡ್ (ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಹೆಸರು ಮತ್ತು ಕೋಡ್ ಜೊತೆ)',
  "I'll send a photo of a blank letterhead sheet":
    'ಖಾಲಿ ಲೆಟರ್‌ಹೆಡ್ ಹಾಳೆಯ ಫೋಟೋವನ್ನು ನಾನು ಕಳುಹಿಸುತ್ತೇನೆ',
  'Yes, work is done': 'ಹೌದು, ಕೆಲಸ ಮುಗಿದಿದೆ',
  'Needs more time': 'ಇನ್ನೂ ಸಮಯ ಬೇಕು',
  Company: 'ಕಂಪನಿ',
  Engineer: 'ಎಂಜಿನಿಯರ್',
  Work: 'ಕೆಲಸ',
  'From the pump': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಿಂದ',
  'Work order': 'ವರ್ಕ್ ಆರ್ಡರ್',
  'A few things are needed for the permit.': 'ಪರ್ಮಿಟ್‌ಗೆ ಕೆಲವು ವಿಷಯಗಳು ಬೇಕು.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS ನಲ್ಲಿ ಕಂಪನಿ ಮತ್ತು ಅದರ ಎಂಜಿನಿಯರ್‌ಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ — ಒಂದೆರಡು ನಿಮಿಷ.',
  'If all is right, tap "Issue permit".': 'ಎಲ್ಲವೂ ಸರಿಯಿದ್ದರೆ, "ಪರ್ಮಿಟ್ ನೀಡಿ" ಒತ್ತಿ.',
  'Issuing the permit on SDMS…': 'SDMS ನಲ್ಲಿ ಪರ್ಮಿಟ್ ನೀಡುತ್ತಿದ್ದೇವೆ…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'ಪರ್ಮಿಟ್ {n} ನೀಡಲಾಗಿದೆ — {till} ವರೆಗೆ ಮಾನ್ಯ. PDF ಕೆಳಗಿದೆ; ಅದನ್ನು ಎಂಜಿನಿಯರ್‌ಗೆ ತೋರಿಸಿ.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'ಇದು ಪರೀಕ್ಷೆಯಾಗಿತ್ತು: ಫಾರ್ಮ್ ತುಂಬಿ ಪರಿಶೀಲಿಸಲಾಯಿತು, ಆದರೆ SDMS ನಲ್ಲಿ ಸಲ್ಲಿಸಲಿಲ್ಲ.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'ಪರ್ಮಿಟ್ ನೀಡಲು ಆಗಲಿಲ್ಲ. ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ, ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'ಪರ್ಮಿಟ್ ಕಳುಹಿಸಲಾಯಿತು ಆದರೆ SDMS ನ ಉತ್ತರ ಕಳೆದುಹೋಯಿತು. ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ — ಅದನ್ನು ಎರಡು ಬಾರಿ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
  'Closing the permit on SDMS…': 'SDMS ನಲ್ಲಿ ಪರ್ಮಿಟ್ ಮುಚ್ಚುತ್ತಿದ್ದೇವೆ…',
  'Permit {n} is closed.': 'ಪರ್ಮಿಟ್ {n} ಮುಚ್ಚಲಾಗಿದೆ.',
  'Okay, no permit was issued.': 'ಸರಿ, ಯಾವುದೇ ಪರ್ಮಿಟ್ ನೀಡಲಾಗಿಲ್ಲ.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'ನೀವು ಹೌದು ಎಂದ 30 ನಿಮಿಷಗಳೊಳಗೆ ಪರ್ಮಿಟ್ ನೀಡಲು ಆಗಲಿಲ್ಲ. ಇನ್ನೂ ಬೇಕಿದ್ದರೆ ಮತ್ತೆ ಕೇಳಿ.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'ಪರ್ಮಿಟ್ {n} ರ ಸಮಯ ಮುಗಿದಿದೆ. ಕೆಲಸ ಮುಗಿದಾಗ ನಮಗೆ ತಿಳಿಸಿ, ನಾವು ಅದನ್ನು ಮುಚ್ಚುತ್ತೇವೆ.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS ನಲ್ಲಿ ಪರ್ಮಿಟ್ ಮುಚ್ಚಲು ಆಗಲಿಲ್ಲ. ನಾವು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ — ನೀವು ಮತ್ತೆ "Yes, work is done" ಒತ್ತಬಹುದು.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS ಕಂಪನಿಯ ವಿವರಗಳನ್ನು ನೀಡಲಿಲ್ಲ. ನಾವು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ — ತುರ್ತು ಇದ್ದರೆ ನೀವೇ SDMS ನಲ್ಲಿ ಪರ್ಮಿಟ್ ನೀಡಿ.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'ಈ ಕಂಪನಿಯ ಯಾವುದೇ ಎಂಜಿನಿಯರ್ ಈಗ SDMS ನಲ್ಲಿ ಮಾನ್ಯವಾಗಿಲ್ಲ. ಕಂಪನಿಯು SDMS ನಲ್ಲಿ ತನ್ನ ಎಂಜಿನಿಯರ್ ಅನ್ನು ಸೇರಿಸಬೇಕು — ನಮಗೂ ಹೇಳಲಾಗಿದೆ.',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'ನಿಮ್ಮ ಪ್ರತಿ ಸೇವೆಗೆ ಒಂದು ಚಿಕ್ಕ ವೀಡಿಯೊ ಇಲ್ಲಿದೆ, ಜೊತೆಗೆ ಈ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಲು ಬಳಸಬಹುದಾದ ವಾಕ್ಯಗಳೂ ಇವೆ. ಒಂದನ್ನು ನೋಡಿ, ✓ ಸಿಗುತ್ತದೆ.',
  'Your videos': 'ನಿಮ್ಮ ವೀಡಿಯೊಗಳು',
  point: 'ಪಾಯಿಂಟ್',
  diesel: 'ಡೀಸೆಲ್',
  petrol: 'ಪೆಟ್ರೋಲ್',
  "Filed by MDG's team on IndianOil's portal for you.":
    'MDG ತಂಡ ನಿಮ್ಮ ಪರವಾಗಿ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದೆ.',
  'Photo is not shown here': 'ಫೋಟೋ ಇಲ್ಲಿ ತೋರಿಸುತ್ತಿಲ್ಲ',
  'Photo did not open': 'ಫೋಟೋ ತೆರೆಯಲಿಲ್ಲ',
  'Open full screen': 'ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೆರೆಯಿರಿ',
  Copy: 'ನಕಲಿಸಿ',
  Copied: 'ನಕಲಿಸಲಾಗಿದೆ',
  'Press and hold to copy': 'ನಕಲಿಸಲು ಒತ್ತಿ ಹಿಡಿಯಿರಿ',
  New: 'ಹೊಸದು',
  Notice: 'ಸೂಚನೆ',
  Important: 'ಮುಖ್ಯ',
  'From MDG': 'MDG ಯಿಂದ',
  'This one is important. Please read it all.': 'ಇದು ಮುಖ್ಯವಾದದ್ದು. ದಯವಿಟ್ಟು ಪೂರ್ತಿ ಓದಿ.',
  'opens in the browser': 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ',
  'Watch the video': 'ವಿಡಿಯೋ ನೋಡಿ',
  'Play the video: {title}': 'ವಿಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ: {title}',
  'For outlets with {name}': '{name} ಇರುವ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗಳಿಗೆ',
  'Sent {when}': '{when} ಕಳುಹಿಸಲಾಗಿದೆ',
  'MDG has something important. Please read it.': 'MDG ಯಿಂದ ಒಂದು ಮುಖ್ಯ ವಿಷಯ ಇದೆ. ದಯವಿಟ್ಟು ಓದಿ.',
  'A letter from MDG': 'MDG ಯಿಂದ ಒಂದು ಪತ್ರ',
  'Not in this claim': 'ಈ ಕ್ಲೇಮ್‌ನಲ್ಲಿ ಇಲ್ಲ',
  Dispensers: 'ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು',
  'No reference shown by the portal.': 'ಪೋರ್ಟಲ್ ಯಾವುದೇ ರೆಫರೆನ್ಸ್ ತೋರಿಸಿಲ್ಲ.',
  Year: 'ವರ್ಷ',
  'We filed your calibration subsidy claim for {fy}.':
    '{fy} ಗಾಗಿ ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೇಮ್ ಅನ್ನು ನಾವು ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  'In this claim': 'ಈ ಕ್ಲೇಮ್‌ನಲ್ಲಿ',
  'Filed {fmtDay}': '{fmtDay} ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Deposit by {day}': 'ಜಮಾ ಮಾಡುವ ಕೊನೆಯ ದಿನ: {day}',
  'Amount to deposit': 'ಜಮಾ ಮಾಡಬೇಕಾದ ಮೊತ್ತ',
  'Deposit today': 'ಇಂದೇ ಜಮಾ ಮಾಡಿ',
  Overdue: 'ಗಡುವು ಮೀರಿದೆ',
  'Deadline passed': 'ಗಡುವು ಮುಗಿದಿದೆ',
  'IndianOil holds your advance': 'IndianOil ನಲ್ಲಿ ನಿಮ್ಮ ಮುಂಗಡ ಹಣ ಇದೆ',
  'Nothing due': 'ಬಾಕಿ ಏನೂ ಇಲ್ಲ',
  'No dues': 'ಬಾಕಿ ಇಲ್ಲ',
  'Nothing is due on your IndianOil account.': 'ನಿಮ್ಮ IndianOil ಖಾತೆಯಲ್ಲಿ ಯಾವುದೇ ಬಾಕಿ ಇಲ್ಲ.',
  'Due soon': 'ಶೀಘ್ರದಲ್ಲೇ ಪಾವತಿಸಬೇಕು',
  'To deposit': 'ಜಮಾ ಮಾಡಬೇಕು',
  Advance: 'ಮುಂಗಡ',
  Settled: 'ಇತ್ಯರ್ಥವಾಗಿದೆ',
  'Deadline was {day}': 'ಗಡುವು {day} ಆಗಿತ್ತು',
  'Deadline was about {day}': 'ಗಡುವು ಸುಮಾರು {day} ಆಗಿತ್ತು',
  '{d} overdue': 'ಗಡುವು ಮೀರಿ {d} ಆಗಿದೆ',
  'At least {d} overdue': 'ಗಡುವು ಮೀರಿ ಕನಿಷ್ಠ {d} ಆಗಿದೆ',
  'Covers {n} missed deadlines': '{n} ತಪ್ಪಿದ ಗಡುವುಗಳನ್ನು ಒಳಗೊಂಡಿದೆ',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'ಇದರಲ್ಲಿ {n} ಅತ್ಯಂತ ಹಳೆಯ ಬಾಕಿ, ಉಳಿದದ್ದೂ ಗಡುವು ಮೀರಿದೆ.',
  'by {day}': 'ಕೊನೆಯ ದಿನ {day}',
  'by about {day}': 'ಕೊನೆಯ ದಿನ ಸುಮಾರು {day}',
  'last day today': 'ಇಂದು ಕೊನೆಯ ದಿನ',
  'last day tomorrow': 'ನಾಳೆ ಕೊನೆಯ ದಿನ',
  '{d} left': '{d} ಉಳಿದಿದೆ',
  'Credit is locked': 'ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ',
  'Pay for each purchase before loading. Call your sales officer.':
    'ಲೋಡ್ ಮಾಡುವ ಮೊದಲು ಪ್ರತಿ ಖರೀದಿಗೂ ಪಾವತಿ ಮಾಡಿ. ನಿಮ್ಮ ಮಾರಾಟ ಅಧಿಕಾರಿಗೆ ಕರೆ ಮಾಡಿ.',
  'The review date, {day}, passed {d} ago.': 'ಪರಿಶೀಲನೆಯ ದಿನಾಂಕ {day} {d} ಹಿಂದೆ ಕಳೆದುಹೋಗಿದೆ.',
  Locked: 'ಲಾಕ್ ಆಗಿದೆ',
  'This remaining amount cannot be used': 'ಉಳಿದಿರುವ ಈ ಮೊತ್ತವನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  used: 'ಬಳಕೆಯಾಗಿದೆ',
  'Used {p} percent of the limit': 'ಮಿತಿಯ {p} ಶೇಕಡಾ ಬಳಕೆಯಾಗಿದೆ',
  'Credit is locked, the limit cannot be used': 'ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ, ಮಿತಿಯನ್ನು ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'Used {n}': '{n} ಬಳಕೆಯಾಗಿದೆ',
  'Left {n}': '{n} ಉಳಿದಿದೆ',
  'The limit is nearly full': 'ಮಿತಿ ಬಹುತೇಕ ತುಂಬಿದೆ',
  Limit: 'ಮಿತಿ',
  Used: 'ಬಳಕೆ',
  Left: 'ಉಳಿದದ್ದು',
  'Form of limit': 'ಮಿತಿಯ ರೂಪ',
  'Open purchases': 'ಬಾಕಿ ಇರುವ ಖರೀದಿಗಳು',
  'Bought {day}': '{day} ಖರೀದಿಸಿದ್ದು',
  'deposit by {day}': 'ಜಮಾ ಮಾಡುವ ಕೊನೆಯ ದಿನ {day}',
  'Credit review on {day} ({d})': '{day} ರಂದು ಕ್ರೆಡಿಟ್ ಪರಿಶೀಲನೆ ({d})',
  'Credit review is today': 'ಇಂದು ಕ್ರೆಡಿಟ್ ಪರಿಶೀಲನೆ ಇದೆ',
  'More details: exact amounts': 'ಹೆಚ್ಚಿನ ವಿವರಗಳು: ನಿಖರವಾದ ಮೊತ್ತಗಳು',
  'Figures are up to {when}.': 'ಅಂಕಿಗಳು {when} ವರೆಗಿನವು.',
  'Later purchases and payments are not in it.': 'ಆ ನಂತರದ ಖರೀದಿಗಳು ಮತ್ತು ಪಾವತಿಗಳು ಇದರಲ್ಲಿ ಇಲ್ಲ.',
  'Deposit it with IndianOil now.': 'ಇದನ್ನು ಈಗಲೇ IndianOil ಗೆ ಜಮಾ ಮಾಡಿ.',
  ' Credit is also locked.': ' ಕ್ರೆಡಿಟ್ ಕೂಡ ಲಾಕ್ ಆಗಿದೆ.',
  'The deposit deadline passed': 'ಜಮಾ ಮಾಡುವ ಗಡುವು ಮುಗಿದಿದೆ',
  '{n} to deposit by {day}': 'ಜಮಾ ಮಾಡಬೇಕಾದದ್ದು {n}, ಕೊನೆಯ ದಿನ {day}',
  '{n} to deposit': 'ಜಮಾ ಮಾಡಬೇಕಾದದ್ದು {n}',
  '{n} to deposit today': 'ಇಂದು ಜಮಾ ಮಾಡಬೇಕಾದದ್ದು {n}',
  '{n} overdue': 'ಗಡುವು ಮೀರಿದ್ದು {n}',
  '{n}: deadline passed': '{n}: ಗಡುವು ಮುಗಿದಿದೆ',
  'IndianOil holds it for you': 'IndianOil ನಲ್ಲಿ ನಿಮಗಾಗಿ ಇದೆ',
  'Limit left {n}': 'ಮಿತಿ ಉಳಿದಿದೆ {n}',
  'Credit locked': 'ಕ್ರೆಡಿಟ್ ಲಾಕ್ ಆಗಿದೆ',
  'Position as of {when}': '{when} ರಂತೆ ಸ್ಥಿತಿ',
  'From the IndianOil portal, via MDG.': 'IndianOil ಪೋರ್ಟಲ್‌ನಿಂದ, MDG ಮೂಲಕ.',
  'Already there': 'ಈಗಾಗಲೇ ಇದೆ',
  'Safety declaration': 'ಸುರಕ್ಷತಾ ಘೋಷಣೆ',
  'Washroom declaration': 'ವಾಶ್‌ರೂಮ್ ಘೋಷಣೆ',
  'Last 14 days': 'ಕಳೆದ 14 ದಿನಗಳು',
  Filed: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'No filing': 'ಸಲ್ಲಿಕೆ ಇಲ್ಲ',
  'This report': 'ಈ ರಿಪೋರ್ಟ್',
  'Outside photo': 'ಹೊರಗಿನ ಫೋಟೋ',
  'Inside photo': 'ಒಳಗಿನ ಫೋಟೋ',
  'Same photos as last time': 'ಕಳೆದ ಬಾರಿಯ ಅದೇ ಫೋಟೋಗಳು',
  'The photos for this one are not kept here.': 'ಇದರ ಫೋಟೋಗಳನ್ನು ಇಲ್ಲಿ ಇಟ್ಟಿಲ್ಲ.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'ಇದು ಈಗಾಗಲೇ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇತ್ತು. MDG ಇದನ್ನು ಸಲ್ಲಿಸಿಲ್ಲ.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} ರ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} ರ ವಾಶ್‌ರೂಮ್ ಘೋಷಣೆಯನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'It was for {forDay}. It went in on {filed}.':
    'ಇದು {forDay} ಕ್ಕೆ ಸಂಬಂಧಿಸಿದ್ದು. {filed} ರಂದು ಸಲ್ಲಿಕೆಯಾಯಿತು.',
  'Filed every day.': 'ಪ್ರತಿದಿನ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'Filed every {days} days.': 'ಪ್ರತಿ {days} ದಿನಕ್ಕೊಮ್ಮೆ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
  'Filed {filed}. Next {next}.': 'ಸಲ್ಲಿಸಿದ್ದು {filed}. ಮುಂದಿನದು {next}.',
  'Filed {filed}.': 'ಸಲ್ಲಿಸಿದ್ದು {filed}.',
  'Already on the portal, {fmtDay}': 'ಈಗಾಗಲೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿದೆ, {fmtDay}',
  'Filed, {fmtDay}': 'ಸಲ್ಲಿಸಲಾಗಿದೆ, {fmtDay}',
  'Before this: {fmtDay}': 'ಇದಕ್ಕೂ ಮೊದಲು: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} ಈಗಾಗಲೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿತ್ತು, {d}',
  '{n} filed, {d}': '{n} ಸಲ್ಲಿಸಲಾಗಿದೆ, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'MDG ತಂಡ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದೆ.',
  Sold: 'ಮಾರಾಟವಾಗಿದ್ದು',
  'Stock this morning': 'ಇಂದು ಬೆಳಿಗ್ಗೆಯ ಸ್ಟಾಕ್',
  Received: 'ಬಂದಿದ್ದು',
  'Not worked out yet': 'ಇನ್ನೂ ಲೆಕ್ಕ ಹಾಕಿಲ್ಲ',
  'Not enough weeks to compare yet': 'ಹೋಲಿಸಲು ಇನ್ನೂ ಸಾಕಷ್ಟು ವಾರಗಳಿಲ್ಲ',
  'from the portal record': 'ಪೋರ್ಟಲ್ ದಾಖಲೆಯಿಂದ',
  'entered by hand': 'ಕೈಯಿಂದ ನಮೂದಿಸಿದ್ದು',
  'worked out from the tank dip': 'ಟ್ಯಾಂಕ್ ಡಿಪ್‌ನಿಂದ ಲೆಕ್ಕ ಹಾಕಿದ್ದು',
  'by hand': 'ಕೈಯಿಂದ',
  'from dip': 'ಡಿಪ್‌ನಿಂದ',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ಇದು ತಿದ್ದಿದ ಪ್ರತಿ. ಹಿಂದಿನ ಪ್ರತಿಯ ಬದಲಿಗೆ ಇದನ್ನು ಬಳಸಿ.',
  'Jump to a fuel': 'ಒಂದು ಇಂಧನಕ್ಕೆ ಹೋಗಿ',
  'Scroll sideways to see all columns': 'ಎಲ್ಲಾ ಕಾಲಂಗಳನ್ನು ನೋಡಲು ಪಕ್ಕಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
  Date: 'ದಿನಾಂಕ',
  Dip: 'ಡಿಪ್',
  Water: 'ನೀರು',
  'Opening stock': 'ಆರಂಭಿಕ ಸ್ಟಾಕ್',
  'Total stock': 'ಒಟ್ಟು ಸ್ಟಾಕ್',
  Testing: 'ಟೆಸ್ಟಿಂಗ್',
  Sales: 'ಮಾರಾಟ',
  'This month': 'ಈ ತಿಂಗಳು',
  Remarks: 'ಟಿಪ್ಪಣಿಗಳು',
  'Report day': 'ರಿಪೋರ್ಟ್ ದಿನ',
  'Open day': 'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ದಿನ',
  'New month': 'ಹೊಸ ತಿಂಗಳು',
  'Sales for the open day are worked out on the next reading.':
    'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ದಿನದ ಮಾರಾಟವನ್ನು ಮುಂದಿನ ರೀಡಿಂಗ್‌ನಲ್ಲಿ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ.',
  'More details': 'ಹೆಚ್ಚಿನ ವಿವರಗಳು',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'ಬಂದಿದ್ದು: "ಕೈಯಿಂದ" ಎಂದರೆ ಯಾರೋ ಟೈಪ್ ಮಾಡಿ ಹಾಕಿದ್ದು. "ಡಿಪ್‌ನಿಂದ" ಎಂದರೆ ನಾವು ಟ್ಯಾಂಕ್ ಡಿಪ್‌ನಿಂದ ಲೆಕ್ಕ ಹಾಕಿದ್ದು. ಉಳಿದದ್ದೆಲ್ಲ ಪೋರ್ಟಲ್ ದಾಖಲೆಯಿಂದ.',
  'T4 means tank 4.': 'T4 ಎಂದರೆ ಟ್ಯಾಂಕ್ 4.',
  'Remarks are shown as they were typed.': 'ಟಿಪ್ಪಣಿಗಳನ್ನು ಟೈಪ್ ಮಾಡಿದಂತೆಯೇ ತೋರಿಸಲಾಗುತ್ತದೆ.',
  'Retired nozzles (meter stopped)': 'ಬಳಕೆ ನಿಲ್ಲಿಸಿದ ನಾಜಲ್‌ಗಳು (ಮೀಟರ್ ನಿಂತಿದೆ)',
  'as of': 'ರಂತೆ',
  'Water dip': 'ನೀರಿನ ಡಿಪ್',
  Stock: 'ಸ್ಟಾಕ್',
  Receipt: 'ರಸೀದಿ',
  'Opening meter reading': 'ಆರಂಭಿಕ ಮೀಟರ್ ರೀಡಿಂಗ್',
  'Cumulative sales': 'ಸಂಚಿತ ಮಾರಾಟ',
  Today: 'ಇಂದು',
  'XP95 petrol': 'XP95 ಪೆಟ್ರೋಲ್',
  'XG diesel': 'XG ಡೀಸೆಲ್',
  Short: 'ಕೊರತೆ',
  Over: 'ಹೆಚ್ಚು',
  'Within limit': 'ಮಿತಿಯೊಳಗೆ',
  'Not counted yet': 'ಇನ್ನೂ ಎಣಿಸಿಲ್ಲ',
  'Counting starts after the inspection': 'ತಪಾಸಣೆಯ ನಂತರ ಎಣಿಕೆ ಶುರುವಾಗುತ್ತದೆ',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'ಈ ದಿನ ಮೊದಲ ತಪಾಸಣೆಗಿಂತ ಮೊದಲಿನದು, ಹಾಗಾಗಿ ನಿರ್ಣಯಿಸಲು ಸ್ಟಾಕ್ ವೇರಿಯೇಷನ್ ಇಲ್ಲ. ಈ ಅಂಕಿಅಂಶಗಳು ಮಾಹಿತಿಗಾಗಿ.',
  'You may be asked to explain': 'ನಿಮ್ಮಿಂದ ವಿವರಣೆ ಕೇಳಬಹುದು',
  'Sales can be stopped': 'ಮಾರಾಟವನ್ನು ನಿಲ್ಲಿಸಬಹುದು',
  Variation: 'ವೇರಿಯೇಷನ್',
  'Permissible variation': 'ಅನುಮತಿಸಿದ ವೇರಿಯೇಷನ್',
  'Beyond the limit': 'ಮಿತಿ ಮೀರಿದೆ',
  'The evaporation allowance counts only when stock is short.':
    'ಆವಿಯಾಗುವಿಕೆಯ ಭತ್ಯೆ ಸ್ಟಾಕ್ ಕಡಿಮೆ ಇದ್ದಾಗ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.',
  'What to do': 'ಏನು ಮಾಡಬೇಕು',
  'How we worked this out': 'ಇದನ್ನು ನಾವು ಹೇಗೆ ಲೆಕ್ಕ ಹಾಕಿದ್ದೇವೆ',
  'Meter sales': 'ಮೀಟರ್ ಮಾರಾಟ',
  'Sales after testing': 'ಪರೀಕ್ಷೆಯ ನಂತರದ ಮಾರಾಟ',
  'Total stock (book)': 'ಒಟ್ಟು ಸ್ಟಾಕ್ (ಪುಸ್ತಕದ ಪ್ರಕಾರ)',
  'Stock by dip': 'ಡಿಪ್ ಪ್ರಕಾರ ಸ್ಟಾಕ್',
  'Sales by dip': 'ಡಿಪ್ ಪ್ರಕಾರ ಮಾರಾಟ',
  'This is a corrected copy.': 'ಇದು ತಿದ್ದಿದ ಪ್ರತಿ.',
  'Daily sales sheet': 'ದಿನದ ಮಾರಾಟ ಶೀಟ್',
  'E-calibration': 'ಇ-ಕ್ಯಾಲಿಬ್ರೇಷನ್',
  'Pulsar repair': 'ಪಲ್ಸರ್ ರಿಪೇರಿ',
  'Part replaced': 'ಭಾಗ ಬದಲಾಯಿಸಲಾಗಿದೆ',
  'Other reason': 'ಬೇರೆ ಕಾರಣ',
  'Supply is stopped': 'ಪೂರೈಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  'Supply may stop if this waits': 'ಇದನ್ನು ತಡ ಮಾಡಿದರೆ ಪೂರೈಕೆ ನಿಲ್ಲಬಹುದು',
  'We are checking the supply': 'ನಾವು ಪೂರೈಕೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ',
  Submitted: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ಡಿಸ್ಪೆನ್ಸರ್ ಅನ್ನು ತೆರೆಯಲಾಗಿದೆ ಅಥವಾ ಮತ್ತೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. IndianOil ಗೆ ನಿಮ್ಮಿಂದ ಒಂದು ದಾಖಲೆ ಬೇಕು.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'ನಾವು ಇದನ್ನು IndianOil{n1} ಗೆ ಸಲ್ಲಿಸಿದ್ದೇವೆ. ನೀವು ಏನೂ ಮಾಡಬೇಕಿಲ್ಲ.',
  '1 dispenser': '1 ಡಿಸ್ಪೆನ್ಸರ್',
  '{n} dispensers': '{n} ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು',
  'Serial {s}': 'ಸೀರಿಯಲ್ {s}',
  Nozzles: 'ನಾಜಲ್‌ಗಳು',
  'Nozzle {n}': 'ನಾಜಲ್ {n}',
  'Date: {d}': 'ದಿನಾಂಕ: {d}',
  'On the portal': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ',
  'and 1 more dispenser': 'ಮತ್ತು ಇನ್ನೂ 1 ಡಿಸ್ಪೆನ್ಸರ್',
  'and {n} more dispensers': 'ಮತ್ತು ಇನ್ನೂ {n} ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳು',
  '1 more entry is in the chat': 'ಇನ್ನೂ 1 ಎಂಟ್ರಿ ಚಾಟ್‌ನಲ್ಲಿದೆ',
  '{n} more entries are in the chat': 'ಇನ್ನೂ {n} ಎಂಟ್ರಿಗಳು ಚಾಟ್‌ನಲ್ಲಿವೆ',
  'What we need from you': 'ನಿಮ್ಮಿಂದ ನಮಗೆ ಬೇಕಾದದ್ದು',
  'Why it was opened': 'ಇದನ್ನು ಏಕೆ ತೆರೆಯಲಾಯಿತು',
  'Calibration certificate': 'ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಪ್ರಮಾಣಪತ್ರ',
  'Service report': 'ಸರ್ವಿಸ್ ರಿಪೋರ್ಟ್',
  'A short remark': 'ಒಂದು ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ',
  'A PDF or a photo is fine.': 'PDF ಅಥವಾ ಫೋಟೋ ಸಾಕು.',
  'Papers sent': 'ದಾಖಲೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ',
  Sent: 'ಕಳುಹಿಸಲಾಗಿದೆ',
  'Not sent': 'ಕಳುಹಿಸಿಲ್ಲ',
  'Another paper': 'ಇನ್ನೊಂದು ದಾಖಲೆ',
  Reason: 'ಕಾರಣ',
  'VC number: {n}': 'VC ಸಂಖ್ಯೆ: {n}',
  'Calibration date: {d}': 'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ದಿನಾಂಕ: {d}',
  'Read from the portal {when}': 'ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಿದ್ದು {when}',
  'Submitted {when}': 'ಸಲ್ಲಿಸಿದ್ದು {when}',
  'This message has no list of dispensers.': 'ಈ ಸಂದೇಶದಲ್ಲಿ ಡಿಸ್ಪೆನ್ಸರ್‌ಗಳ ಪಟ್ಟಿ ಇಲ್ಲ.',
  'Supply is stopped: {n} {n2} a paper': 'ಪೂರೈಕೆ ನಿಂತಿದೆ: {n} {n2} ಒಂದು ದಾಖಲೆ',
  '{n} {n2} a paper from you': '{n} {n2} ನಿಮ್ಮಿಂದ ಒಂದು ದಾಖಲೆ',
  'DU OTP filed: {n} {n2}': 'DU OTP ಸಲ್ಲಿಸಲಾಗಿದೆ: {n} {n2}',
  'A dispenser paper is needed': 'ಡಿಸ್ಪೆನ್ಸರ್ ದಾಖಲೆ ಬೇಕು',
  'DU OTP filed': 'DU OTP ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Open the DU OTP work': 'DU OTP ಕೆಲಸವನ್ನು ತೆರೆಯಿರಿ',
  'Saved, not confirmed': 'ಉಳಿಸಲಾಗಿದೆ, ಖಚಿತವಾಗಿಲ್ಲ',
  'Not done': 'ಆಗಿಲ್ಲ',
  'Audit {no}': 'ಆಡಿಟ್ {no}',
  'No audit is open right now.': 'ಈಗ ಯಾವ ಆಡಿಟ್ ಕೂಡ ತೆರೆದಿಲ್ಲ.',
  'Audit checklist': 'ಆಡಿಟ್ ಚೆಕ್‌ಲಿಸ್ಟ್',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {fmtPoints} ಅನ್ನು ಮುಗಿದದ್ದು ಎಂದು ಗುರುತಿಸಿ ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  'Nothing was open to do.': 'ಮಾಡಲು ಯಾವುದೂ ತೆರೆದಿರಲಿಲ್ಲ.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'ನಾವು ಅರ್ಧದಲ್ಲೇ ನಿಲ್ಲಿಸಿದ್ದೇವೆ. ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ ಆದರೆ ಸಲ್ಲಿಕೆ ಖಚಿತವಾಗಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil ಪೋರ್ಟಲ್ ಲಾಗಿನ್ ಅನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲಿಲ್ಲ, ಹಾಗಾಗಿ ಏನನ್ನೂ ಸಲ್ಲಿಸಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'The audit did not go through. We are looking into it.':
    'ಆಡಿಟ್ ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'Still open on the portal: {fmtPoints}': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇನ್ನೂ ತೆರೆದಿದೆ: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಸಲ್ಲಿಸಲಾಗಿದೆ: {fmtPoints}',
  'Electrical audit: nothing was open': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್: ಯಾವುದೂ ತೆರೆದಿರಲಿಲ್ಲ',
  'Electrical audit stopped part-way{n1}': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಅರ್ಧದಲ್ಲೇ ನಿಂತಿದೆ{n1}',
  'Electrical audit did not go through': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಆಗಲಿಲ್ಲ',
  'The audit stopped part-way': 'ಆಡಿಟ್ ಅರ್ಧದಲ್ಲೇ ನಿಂತಿದೆ',
  'The audit did not go through': 'ಆಡಿಟ್ ಆಗಲಿಲ್ಲ',
  'We are looking into it. You do not need to do anything yet.':
    'ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ನೀವು ಇನ್ನೂ ಏನೂ ಮಾಡಬೇಕಿಲ್ಲ.',
  'Order placed': 'ಆರ್ಡರ್ ಮಾಡಲಾಗಿದೆ',
  'Tanker assigned': 'ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ',
  Loaded: 'ಲೋಡ್ ಆಗಿದೆ',
  Delivered: 'ಡೆಲಿವರಿ ಆಗಿದೆ',
  Closed: 'ಮುಚ್ಚಲಾಗಿದೆ',
  'Order journey': 'ಆರ್ಡರ್ ಪ್ರಯಾಣ',
  'Step {i} of 4': '4 ರಲ್ಲಿ {i}ನೇ ಹಂತ',
  current: 'ಈಗಿನದು',
  done: 'ಆಗಿದೆ',
  'not yet': 'ಇನ್ನೂ ಆಗಿಲ್ಲ',
  'This order did not go further': 'ಈ ಆರ್ಡರ್ ಮುಂದೆ ಹೋಗಲಿಲ್ಲ',
  'Placing the order': 'ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ',
  'Tanker on the way': 'ಟ್ಯಾಂಕರ್ ದಾರಿಯಲ್ಲಿದೆ',
  'Order closed': 'ಆರ್ಡರ್ ಮುಚ್ಚಲಾಗಿದೆ',
  'Order not taken': 'ಆರ್ಡರ್ ತೆಗೆದುಕೊಂಡಿಲ್ಲ',
  'Order cancelled': 'ಆರ್ಡರ್ ರದ್ದಾಗಿದೆ',
  'Order not placed': 'ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ',
  '{n} orders': '{n} ಆರ್ಡರ್‌ಗಳು',
  '1 order': '1 ಆರ್ಡರ್',
  'Tanker number': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ',
  'Tanker not assigned yet': 'ಟ್ಯಾಂಕರ್ ಇನ್ನೂ ನಿಗದಿಯಾಗಿಲ್ಲ',
  'Earlier tanker': 'ಹಿಂದಿನ ಟ್ಯಾಂಕರ್',
  'Delivery day': 'ಡೆಲಿವರಿ ದಿನ',
  Shipment: 'ಶಿಪ್‌ಮೆಂಟ್',
  'Order number': 'ಆರ್ಡರ್ ಸಂಖ್ಯೆ',
  'MDG placed this for you': 'MDG ನಿಮಗಾಗಿ ಇದನ್ನು ಆರ್ಡರ್ ಮಾಡಿದೆ',
  'Placed by you': 'ನೀವೇ ಆರ್ಡರ್ ಮಾಡಿದ್ದು',
  'Order source': 'ಆರ್ಡರ್ ಮೂಲ',
  'Seen on the portal just now.': 'ಈಗಷ್ಟೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಂಡಿದೆ.',
  'Total {kl}': 'ಒಟ್ಟು {kl}',
  'KL not shown': 'KL ತೋರಿಸಿಲ್ಲ',
  Status: 'ಸ್ಥಿತಿ',
  'Not taken': 'ತೆಗೆದುಕೊಂಡಿಲ್ಲ',
  'Not sure': 'ಖಚಿತವಿಲ್ಲ',
  'Not placed': 'ಮಾಡಿಲ್ಲ',
  Cancelled: 'ರದ್ದಾಗಿದೆ',
  Cancelling: 'ರದ್ದು ಮಾಡಲಾಗುತ್ತಿದೆ',
  'Not run': 'ನಡೆಸಿಲ್ಲ',
  'No tanker yet': 'ಇನ್ನೂ ಟ್ಯಾಂಕರ್ ಇಲ್ಲ',
  Lapsed: 'ಅವಧಿ ಮುಗಿದಿದೆ',
  'Tanker changed': 'ಟ್ಯಾಂಕರ್ ಬದಲಾಗಿದೆ',
  'Tanker details': 'ಟ್ಯಾಂಕರ್ ವಿವರಗಳು',
  'Maybe a repeat': 'ಮತ್ತೆ ಮಾಡಿದ್ದು ಆಗಿರಬಹುದು',
  'Taking longer': 'ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯುತ್ತಿದೆ',
  'Open orders': 'ತೆರೆದಿರುವ ಆರ್ಡರ್‌ಗಳು',
  'Not following': 'ಗಮನಿಸುತ್ತಿಲ್ಲ',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಡಲಾಗಿದೆ. ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾದ ತಕ್ಷಣ ನಾವು ಇಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ.',
  'IndianOil did not take your fuel order.': 'IndianOil ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಿಲ್ಲ.',
  'We could not confirm that the order went through. Please check the portal.':
    'ಆರ್ಡರ್ ಆಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'Your fuel order was not placed.': 'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಮಾಡಲಾಗಿಲ್ಲ.',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ: {tt}. ಡೆಲಿವರಿ {day}.',
  'Your tanker is assigned: {tt}.': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ {tt} ಅನ್ನು ಮೊದಲೇ ನಿಗದಿ ಮಾಡಲಾಗಿತ್ತು.',
  'Your tanker is assigned.': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ.',
  'Your fuel order is cancelled.': 'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ರದ್ದಾಗಿದೆ.',
  'Your fuel order is being cancelled.': 'ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದು ಮಾಡಲಾಗುತ್ತಿದೆ.',
  'The portal did not let us cancel. The order is still on.':
    'ಪೋರ್ಟಲ್ ನಮಗೆ ರದ್ದು ಮಾಡಲು ಬಿಡಲಿಲ್ಲ. ಆರ್ಡರ್ ಇನ್ನೂ ಇದೆ.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ಆರ್ಡರ್ ರದ್ದಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'The order was not cancelled.': 'ಆರ್ಡರ್ ರದ್ದಾಗಿಲ್ಲ.',
  'The order had already run out of time.': 'ಆರ್ಡರ್‌ನ ಸಮಯ ಆಗಲೇ ಮುಗಿದುಹೋಗಿತ್ತು.',
  'IndianOil has not run this order.': 'IndianOil ಈ ಆರ್ಡರ್ ಅನ್ನು ನಡೆಸಿಲ್ಲ.',
  'No tanker has been assigned to this order by the afternoon.':
    'ಮಧ್ಯಾಹ್ನದ ವೇಳೆಗೆ ಈ ಆರ್ಡರ್‌ಗೆ ಯಾವ ಟ್ಯಾಂಕರ್ ಕೂಡ ನಿಗದಿಯಾಗಿಲ್ಲ.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil ನಡೆಸದೆ ಆರ್ಡರ್‌ನ ಸಮಯ ಮುಗಿದುಹೋಯಿತು.',
  'This order is closed on the portal.': 'ಈ ಆರ್ಡರ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮುಚ್ಚಲಾಗಿದೆ.',
  'Your tanker has changed. The new tanker is {tt}.': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ಬದಲಾಗಿದೆ. ಹೊಸ ಟ್ಯಾಂಕರ್ {tt}.',
  'Your tanker has changed.': 'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ಬದಲಾಗಿದೆ.',
  'Tanker details added: {tt}.': 'ಟ್ಯಾಂಕರ್ ವಿವರಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ: {tt}.',
  'Tanker details added.': 'ಟ್ಯಾಂಕರ್ ವಿವರಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
  'This looks like the same order as {other}.': 'ಇದು {other} ರಂತೆಯೇ ಇರುವ ಆರ್ಡರ್ ಎಂದು ಕಾಣುತ್ತದೆ.',
  'This looks like the same order as another one.':
    'ಇದು ಇನ್ನೊಂದು ಆರ್ಡರ್‌ನಂತೆಯೇ ಇದೆ ಎಂದು ಕಾಣುತ್ತದೆ.',
  'Placing your order is taking longer than usual.':
    'ನಿಮ್ಮ ಆರ್ಡರ್ ಮಾಡಲು ಎಂದಿಗಿಂತ ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯುತ್ತಿದೆ.',
  'We are not able to follow this order.': 'ಈ ಆರ್ಡರ್ ಅನ್ನು ಗಮನಿಸಲು ನಮಗೆ ಆಗುತ್ತಿಲ್ಲ.',
  'Your open fuel orders as of {when}.': '{when} ರಂತೆ ನಿಮ್ಮ ತೆರೆದಿರುವ ಇಂಧನ ಆರ್ಡರ್‌ಗಳು.',
  'You have no open fuel orders right now.': 'ಈಗ ನಿಮ್ಮ ಯಾವ ಇಂಧನ ಆರ್ಡರ್ ಕೂಡ ತೆರೆದಿಲ್ಲ.',
  'Next check {when}': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ {when}',
  'Short by {n}': '{n} ಕಡಿಮೆ ಇದೆ',
  'Your credit limit was not enough for this order.': 'ಈ ಆರ್ಡರ್‌ಗೆ ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮಿತಿ ಸಾಕಾಗಲಿಲ್ಲ.',
  'Your credit position ({when})': 'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಸ್ಥಿತಿ ({when})',
  'To deposit {n}': 'ಜಮಾ ಮಾಡಬೇಕಾದ ಮೊತ್ತ {n}',
  'To deposit {n} by {day}': '{day} ರ ವೇಳೆಗೆ ಜಮಾ ಮಾಡಬೇಕಾದ ಮೊತ್ತ {n}',
  'Overdue {n}': 'ಗಡುವು ಮೀರಿದ ಬಾಕಿ {n}',
  'IndianOil holds your advance {n}': 'IndianOil ನಿಮ್ಮ ಅಡ್ವಾನ್ಸ್ {n} ಅನ್ನು ಇಟ್ಟುಕೊಂಡಿದೆ',
  'Your usual tanker size is {kl}.': 'ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಟ್ಯಾಂಕರ್ ಗಾತ್ರ {kl}.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'IndianOil ಗೆ ಲಾಗಿನ್ ಆಗಲು ನಮಗೆ ಆಗಲಿಲ್ಲ, ಹಾಗಾಗಿ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ.',
  'The order ran out of time.': 'ಆರ್ಡರ್‌ನ ಸಮಯ ಮುಗಿದುಹೋಯಿತು.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil ಸೈಟ್ ಒಂದು ಪರಿಶೀಲನೆ ಕೇಳಿತು. ನಾವು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.',
  'We are waiting a little before trying again.':
    'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುವ ಮೊದಲು ನಾವು ಸ್ವಲ್ಪ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil ಸೈಟ್ ಬ್ಯುಸಿ ಇದೆ. ನಾವು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'ಈಗ IndianOil ಸೈಟ್ ತಲುಪಲು ನಮಗೆ ಆಗುತ್ತಿಲ್ಲ. ನಾವು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ.',
  'We will keep trying until {when}.': '{when} ವರೆಗೆ ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತಲೇ ಇರುತ್ತೇವೆ.',
  'The fuel order service is paused, so we are not following this order.':
    'ಇಂಧನ ಆರ್ಡರ್ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಂತಿದೆ, ಹಾಗಾಗಿ ನಾವು ಈ ಆರ್ಡರ್ ಅನ್ನು ಗಮನಿಸುತ್ತಿಲ್ಲ.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ, ಹಾಗಾಗಿ ಈ ಆರ್ಡರ್ ಅನ್ನು ನಾವು ಗಮನಿಸಲು ಆಗುತ್ತಿಲ್ಲ.',
  'Fuel order not placed: short of funds': 'ಇಂಧನ ಆರ್ಡರ್ ಮಾಡಿಲ್ಲ: ಹಣ ಸಾಕಾಗಿಲ್ಲ',
  'IndianOil did not take your fuel order': 'IndianOil ನಿಮ್ಮ ಇಂಧನ ಆರ್ಡರ್ ಅನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಿಲ್ಲ',
  'See the reason in the report.': 'ಕಾರಣವನ್ನು ರಿಪೋರ್ಟ್‌ನಲ್ಲಿ ನೋಡಿ.',
  'Fuel order was not placed': 'ಇಂಧನ ಆರ್ಡರ್ ಮಾಡಲಾಗಿಲ್ಲ',
  'Not sure the order went through': 'ಆರ್ಡರ್ ಆಗಿದೆಯೋ ಇಲ್ಲವೋ ಖಚಿತವಿಲ್ಲ',
  'Please check the portal.': 'ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'New tanker {tt}.': 'ಹೊಸ ಟ್ಯಾಂಕರ್ {tt}.',
  'We are watching the portal.': 'ನಾವು ಪೋರ್ಟಲ್ ಅನ್ನು ಗಮನಿಸುತ್ತಿದ್ದೇವೆ.',
  'IndianOil has not run the order': 'IndianOil ಆರ್ಡರ್ ಅನ್ನು ನಡೆಸಿಲ್ಲ',
  'The order ran out of time': 'ಆರ್ಡರ್‌ನ ಸಮಯ ಮುಗಿದುಹೋಯಿತು',
  'This order may be a repeat': 'ಈ ಆರ್ಡರ್ ಮತ್ತೆ ಮಾಡಿದ್ದು ಆಗಿರಬಹುದು',
  'We cannot follow this order': 'ನಾವು ಈ ಆರ್ಡರ್ ಅನ್ನು ಗಮನಿಸಲು ಆಗುತ್ತಿಲ್ಲ',
  'Order {no}': 'ಆರ್ಡರ್ {no}',
  Period: 'ಅವಧಿ',
  '{a} to {b}': '{a} ರಿಂದ {b}',
  'on {a}': '{a} ರಂದು',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    '{total} ರಲ್ಲಿ ಹೊಸ {shown} ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಒಟ್ಟು ಮೊತ್ತಗಳು ಎಲ್ಲಾ {total} ಅನ್ನು ಒಳಗೊಂಡಿವೆ.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    '{total} ರಲ್ಲಿ ಹೊಸ {shown} ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಕೆಳಗಿನ ಒಟ್ಟು ಮೊತ್ತಗಳು ಈ {shown} ಎಂಟ್ರಿಗಳಿಗೆ ಮಾತ್ರ.',
  'What it was': 'ಅದು ಏನಾಗಿತ್ತು',
  Amount: 'ಮೊತ್ತ',
  Charged: 'ವಿಧಿಸಿದ್ದು',
  'Paid to you': 'ನಿಮಗೆ ಪಾವತಿಸಿದ್ದು',
  'We are looking into it': 'ನಾವು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ',
  'Charged (of these {n})': 'ವಿಧಿಸಿದ್ದು (ಈ {n} ರಲ್ಲಿ)',
  'Paid to you (of these {n})': 'ನಿಮಗೆ ಪಾವತಿಸಿದ್ದು (ಈ {n} ರಲ್ಲಿ)',
  'Charged (all {n})': 'ವಿಧಿಸಿದ್ದು (ಎಲ್ಲಾ {n})',
  'Paid to you (all {n})': 'ನಿಮಗೆ ಪಾವತಿಸಿದ್ದು (ಎಲ್ಲಾ {n})',
  'This is not your DOD deposit amount.': 'ಇದು ನಿಮ್ಮ DOD ಜಮಾ ಮೊತ್ತ ಅಲ್ಲ.',
  '{n} other entries on your account': 'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಇತರ {n} ನಮೂದುಗಳು',
  '1 other entry on your account': 'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಇನ್ನೂ 1 ನಮೂದು',
  '{c} charged, {r} paid to you': '{c} ವಿಧಿಸಲಾಗಿದೆ, ನಿಮಗೆ {r} ಪಾವತಿಸಲಾಗಿದೆ',
  '{n} other entries: {money}': 'ಇತರ {n} ನಮೂದುಗಳು: {money}',
  '1 other entry: {money}': 'ಇನ್ನೂ 1 ನಮೂದು: {money}',
  'Outlet {code}': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ {code}',
  'Order now': 'ಈಗ ಆರ್ಡರ್ ಮಾಡಿ',
  'Order today': 'ಇಂದು ಆರ್ಡರ್ ಮಾಡಿ',
  'No order today': 'ಇಂದು ಆರ್ಡರ್ ಇಲ್ಲ',
  'Order a tanker now.': 'ಈಗ ಟ್ಯಾಂಕರ್ ಆರ್ಡರ್ ಮಾಡಿ.',
  'Order a tanker today.': 'ಇಂದು ಟ್ಯಾಂಕರ್ ಆರ್ಡರ್ ಮಾಡಿ.',
  'No order needed today.': 'ಇಂದು ಆರ್ಡರ್ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
  'What to order': 'ಏನು ಆರ್ಡರ್ ಮಾಡಬೇಕು',
  'Stock and days left': 'ಸ್ಟಾಕ್ ಮತ್ತು ಉಳಿದ ದಿನಗಳು',
  Fuel: 'ಇಂಧನ',
  'Days left': 'ಉಳಿದ ದಿನಗಳು',
  'not enough days of sales yet': 'ಇನ್ನೂ ಸಾಕಷ್ಟು ದಿನಗಳ ಮಾರಾಟ ಆಗಿಲ್ಲ',
  'At the minimum': 'ಕನಿಷ್ಠ ಮಟ್ಟದಲ್ಲಿ',
  'Next 4 days': 'ಮುಂದಿನ 4 ದಿನಗಳು',
  'No order': 'ಆರ್ಡರ್ ಇಲ್ಲ',
  'Depot closed': 'ಡಿಪೋ ಮುಚ್ಚಿದೆ',
  'Copy all order lines': 'ಎಲ್ಲಾ ಆರ್ಡರ್ ಸಾಲುಗಳನ್ನು ನಕಲಿಸಿ',
  'On the way': 'ದಾರಿಯಲ್ಲಿದೆ',
  Empty: 'ಖಾಲಿ',
  'Not a full tanker': 'ಪೂರ್ಣ ಟ್ಯಾಂಕರ್ ಅಲ್ಲ',
  'No tanker is planned yet.': 'ಇನ್ನೂ ಯಾವ ಟ್ಯಾಂಕರ್ ಯೋಜನೆಯೂ ಇಲ್ಲ.',
  'Credit is enough': 'ಕ್ರೆಡಿಟ್ ಸಾಕಷ್ಟಿದೆ',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"ಸುಮಾರು" ಎಂದರೆ ಟ್ಯಾಂಕ್ ಗಾತ್ರ ಅಥವಾ ಇನ್ವಾಯ್ಸ್‌ನ ಲೀಟರ್‌ಗಳು ಅಂದಾಜು ಎಂದು. ಯೋಜನೆಯನ್ನು ಬೆಳಗಿನ ರೀಡಿಂಗ್‌ನಿಂದ ಮಾಡಲಾಗಿದೆ.',
  Chamber: 'ಚೇಂಬರ್',
  Litres: 'ಲೀಟರ್',
  Fire: 'ಬೆಂಕಿ',
  'Fuel spill': 'ಇಂಧನ ಚೆಲ್ಲಿದೆ',
  Leak: 'ಸೋರಿಕೆ',
  Electrical: 'ವಿದ್ಯುತ್',
  Vehicle: 'ವಾಹನ',
  Injury: 'ಗಾಯ',
  'Security threat': 'ಭದ್ರತಾ ಬೆದರಿಕೆ',
  'Natural disaster': 'ಪ್ರಾಕೃತಿಕ ವಿಪತ್ತು',
  Explosion: 'ಸ್ಫೋಟ',
  Siren: 'ಸೈರನ್',
  'Chief controller': 'ಮುಖ್ಯ ನಿಯಂತ್ರಕ',
  'Site controller': 'ಸೈಟ್ ನಿಯಂತ್ರಕ',
  'Fire team': 'ಅಗ್ನಿಶಾಮಕ ತಂಡ',
  'Medical team': 'ವೈದ್ಯಕೀಯ ತಂಡ',
  Security: 'ಭದ್ರತೆ',
  'Mutual aid': 'ಪರಸ್ಪರ ಸಹಾಯ',
  'Emergency team': 'ತುರ್ತು ತಂಡ',
  Others: 'ಇತರೆ',
  'How fast each step started': 'ಪ್ರತಿ ಹಂತ ಎಷ್ಟು ಬೇಗ ಶುರುವಾಯಿತು',
  Expected: 'ನಿರೀಕ್ಷಿತ',
  Actual: 'ನಿಜವಾದ',
  'Photo 1': 'ಫೋಟೋ 1',
  'Photo 2': 'ಫೋಟೋ 2',
  'Where it stands': 'ಈಗಿನ ಸ್ಥಿತಿ',
  Now: 'ಈಗ',
  Next: 'ಮುಂದೆ',
  'Step {n1}': 'ಹಂತ {n1}',
  'We are checking your photos. Then we file it.':
    'ನಾವು ನಿಮ್ಮ ಫೋಟೋಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ನಂತರ ಅದನ್ನು ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  "We filed your mock drill report on IndianOil's portal.":
    'ನಾವು ನಿಮ್ಮ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿದ್ದೇವೆ.',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} ಸಮಯದಲ್ಲಿ (ನಿರೀಕ್ಷಿತ ಸಮಯ {fmtSeconds2})',
  "IndianOil's officer approves": 'IndianOil ಅಧಿಕಾರಿ ಅನುಮೋದಿಸುತ್ತಾರೆ',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil ಅಧಿಕಾರಿಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ ({day} ರಂತೆ)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil ಅದನ್ನು ವಾಪಸ್ ಕಳುಹಿಸಿದೆ. ದಯವಿಟ್ಟು ಫೋಟೋಗಳನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ಮತ್ತೆ ಕಳುಹಿಸಿ.',
  "Filed {day}. The approval is IndianOil's.":
    '{day} ರಂದು ಸಲ್ಲಿಸಲಾಗಿದೆ. ಅನುಮೋದನೆ IndianOil ಕೈಯಲ್ಲಿದೆ.',
  'Your report arrived': 'ನಿಮ್ಮ ರಿಪೋರ್ಟ್ ಬಂದಿದೆ',
  'We checked the photos': 'ನಾವು ಫೋಟೋಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೇವೆ',
  'Filed on the portal': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Started {start}': 'ಶುರುವಾಗಿದ್ದು {start}',
  'All clear {fmtClock}': 'ಎಲ್ಲಾ ಸುರಕ್ಷಿತ {fmtClock}',
  'People present {present}.{n2}': 'ಹಾಜರಿದ್ದ ಜನರು {present}.{n2}',
  'Level {level} drill': 'ಮಟ್ಟ {level} ಡ್ರಿಲ್',
  'Mock drill received, checking the photos': 'ಮಾಕ್ ಡ್ರಿಲ್ ಬಂದಿದೆ, ಫೋಟೋಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ',
  'Mock drill filed, {d}{len}': 'ಮಾಕ್ ಡ್ರಿಲ್ ಸಲ್ಲಿಸಲಾಗಿದೆ, {d}{len}',
  'Send photos again': 'ಫೋಟೋಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ',
  'Road permit': 'ರಸ್ತೆ ಪರ್ಮಿಟ್',
  'Explosive licence': 'ಸ್ಫೋಟಕ ಪರವಾನಗಿ',
  Insurance: 'ವಿಮೆ',
  'Fitness certificate': 'ಫಿಟ್‌ನೆಸ್ ಪ್ರಮಾಣಪತ್ರ',
  'Pollution (PUC)': 'ಮಾಲಿನ್ಯ (PUC)',
  'Date of manufacture': 'ತಯಾರಿಕೆ ದಿನಾಂಕ',
  'days left': 'ದಿನಗಳು ಉಳಿದಿವೆ',
  'day left': 'ದಿನ ಉಳಿದಿದೆ',
  'days ago': 'ದಿನಗಳ ಹಿಂದೆ',
  'day ago': 'ದಿನದ ಹಿಂದೆ',
  'Ran out': 'ಮುಗಿದಿದೆ',
  'Last day': 'ಕೊನೆಯ ದಿನ',
  Papers: 'ದಾಖಲೆಗಳು',
  'ends today': 'ಇಂದು ಮುಗಿಯುತ್ತದೆ',
  'ends in {fmtDays}': '{fmtDays} ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ',
  'No paper is running out.': 'ಯಾವ ದಾಖಲೆಯೂ ಮುಗಿಯುತ್ತಿಲ್ಲ.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ನವೀಕರಿಸಿ. ನಮ್ಮ ದೈನಂದಿನ ಓದಿನಲ್ಲಿ ಹೊಸ ದಿನಾಂಕ ನಮಗೆ ಕಾಣುತ್ತದೆ. ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಏನೂ ಇಲ್ಲ.',
  'Please send us the new paper. We will file it.':
    'ದಯವಿಟ್ಟು ಹೊಸ ದಾಖಲೆಯನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ. ನಾವು ಅದನ್ನು ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  'Renew it with the authority, then send us the new paper.':
    'ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ನವೀಕರಿಸಿ, ನಂತರ ಹೊಸ ದಾಖಲೆಯನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ.',
  'Every paper on this list has run out.': 'ಈ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳು ಮುಗಿದಿವೆ.',
  'and {more} more {n2}': 'ಮತ್ತು {more} ಇನ್ನೂ {n2}',
  'Days counted from {fmtDay}': '{fmtDay} ರಿಂದ ದಿನಗಳನ್ನು ಎಣಿಸಲಾಗಿದೆ',
  'Renew it with the authority. Nothing to upload.':
    'ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ನವೀಕರಿಸಿ. ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಏನೂ ಇಲ್ಲ.',
  'Papers running out (as of {fmtDay})': 'ಮುಗಿಯುತ್ತಿರುವ ದಾಖಲೆಗಳು ({fmtDay} ರಂತೆ)',
  You: 'ನೀವು',
  'Your vendor': 'ನಿಮ್ಮ ವೆಂಡರ್',
  'Your sales officer': 'ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್',
  'Automation data has not reached the portal': 'ಆಟೊಮೇಷನ್ ಡೇಟಾ ಪೋರ್ಟಲ್‌ಗೆ ತಲುಪಿಲ್ಲ',
  'Automation data is reaching the portal': 'ಆಟೊಮೇಷನ್ ಡೇಟಾ ಪೋರ್ಟಲ್‌ಗೆ ತಲುಪುತ್ತಿದೆ',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಆಟೊಮೇಷನ್ ಲಿಂಕ್ ಮತ್ತೆ ಕೆಲಸ ಮಾಡುವಂತೆ ಮಾಡಿ. ಇದನ್ನು ನಿಮ್ಮ ವೆಂಡರ್ ಸರಿಪಡಿಸುತ್ತಾರೆ.',
  'An OTP approval is waiting': 'OTP ಅನುಮೋದನೆ ಕಾಯುತ್ತಿದೆ',
  'No OTP pending': 'ಯಾವ OTP ಯೂ ಬಾಕಿ ಇಲ್ಲ',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ಡಿಸ್ಪೆನ್ಸರ್‌ಗೆ DU OTP ಮಾಡಿ. ನಾವು ನಿಮಗಾಗಿ ಮಾಡಬಹುದು.',
  'A block is set in SDMS-DAR': 'SDMS-DAR ನಲ್ಲಿ ಬ್ಲಾಕ್ ಹಾಕಲಾಗಿದೆ',
  'No block in SDMS-DAR': 'SDMS-DAR ನಲ್ಲಿ ಬ್ಲಾಕ್ ಇಲ್ಲ',
  'Talk to your sales officer. The block is set on their side.':
    'ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ. ಬ್ಲಾಕ್ ಅವರ ಕಡೆಯಿಂದ ಹಾಕಲಾಗಿದೆ.',
  'No machine or tank data for 24 hours': '24 ಗಂಟೆಗಳಿಂದ ಯಂತ್ರ ಅಥವಾ ಟ್ಯಾಂಕ್ ಡೇಟಾ ಇಲ್ಲ',
  'Machine and tank data is reaching the portal': 'ಯಂತ್ರ ಮತ್ತು ಟ್ಯಾಂಕ್ ಡೇಟಾ ಪೋರ್ಟಲ್‌ಗೆ ತಲುಪುತ್ತಿದೆ',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'ಪ್ರತಿ ಡಿಸ್ಪೆನ್ಸರ್ ಮತ್ತು ಟ್ಯಾಂಕ್ ಮತ್ತೆ ಡೇಟಾ ಕಳುಹಿಸುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ. ನಿಮ್ಮ ವೆಂಡರ್‌ರನ್ನು ಕೇಳಿ.',
  'The quarterly mock drill has not been done': 'ತ್ರೈಮಾಸಿಕ ಮಾಕ್ ಡ್ರಿಲ್ ಮಾಡಿಲ್ಲ',
  'The quarterly mock drill is done': 'ತ್ರೈಮಾಸಿಕ ಮಾಕ್ ಡ್ರಿಲ್ ಆಗಿದೆ',
  'Do the mock drill and file the declaration on the portal.':
    'ಮಾಕ್ ಡ್ರಿಲ್ ಮಾಡಿ ಮತ್ತು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿ.',
  'Open the mock drill work': 'ಮಾಕ್ ಡ್ರಿಲ್ ಕೆಲಸವನ್ನು ತೆರೆಯಿರಿ',
  'Electrical audit points are still open': 'ವಿದ್ಯುತ್ ಆಡಿಟ್ ಅಂಶಗಳು ಇನ್ನೂ ತೆರೆದಿವೆ',
  'Electrical audit points are closed': 'ವಿದ್ಯುತ್ ಆಡಿಟ್ ಅಂಶಗಳನ್ನು ಮುಚ್ಚಲಾಗಿದೆ',
  'Close the audit points and send the proof. We will file it.':
    'ಆಡಿಟ್ ಅಂಶಗಳನ್ನು ಮುಚ್ಚಿ ಮತ್ತು ಪುರಾವೆ ಕಳುಹಿಸಿ. ನಾವು ಅದನ್ನು ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  'Ask MDG to file it': 'ಅದನ್ನು ಸಲ್ಲಿಸಲು MDG ಗೆ ಹೇಳಿ',
  'The pump is not on automation': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಆಟೊಮೇಷನ್‌ನಲ್ಲಿ ಇಲ್ಲ',
  'The pump is on automation': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಆಟೊಮೇಷನ್‌ನಲ್ಲಿ ಇದೆ',
  'Put the pump back on automation. Ask your vendor.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಅನ್ನು ಮತ್ತೆ ಆಟೊಮೇಷನ್‌ಗೆ ಹಾಕಿ. ನಿಮ್ಮ ವೆಂಡರ್‌ರನ್ನು ಕೇಳಿ.',
  'Your fuel lifting is stopped.': 'ನಿಮ್ಮ ಇಂಧನ ಎತ್ತುವಿಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
  'The stop stays until the work below is done.':
    'ಕೆಳಗಿನ ಕೆಲಸ ಮುಗಿಯುವವರೆಗೆ ನಿಲ್ಲಿಸುವಿಕೆ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'ಕೆಳಗೆ ಏನೂ ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ, ಆದರೆ IndianOil ಇನ್ನೂ ನಿಲ್ಲಿಸಿರುವುದನ್ನು ತೋರಿಸುತ್ತಿದೆ. ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} ಬಾಕಿ ಇವೆ. ಯಾವುದಾದರೂ ಒಂದು ನಿಮ್ಮ ಇಂಧನವನ್ನು ನಿಲ್ಲಿಸಬಹುದು.',
  'All clear. Your pump can lift fuel.': 'ಎಲ್ಲಾ ಸರಿಯಿದೆ. ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಇಂಧನ ಎತ್ತಬಹುದು.',
  'We could not read the supply status. Please check the portal.':
    'ಸರಬರಾಜು ಸ್ಥಿತಿಯನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'Work pending': 'ಕೆಲಸ ಬಾಕಿ',
  'All clear': 'ಎಲ್ಲವೂ ಕ್ಲಿಯರ್',
  'Could not read': 'ಓದಲಾಗಲಿಲ್ಲ',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'ಇವುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಒಂದನ್ನು ಮಾಡದೆ ಬಿಟ್ಟರೂ IndianOil ನಿಮ್ಮ ಇಂಧನವನ್ನು ನಿಲ್ಲಿಸಲು ಸಾಕು.',
  'Every condition': 'ಎಲ್ಲಾ ಷರತ್ತುಗಳು',
  'Who fixes it: {who}': 'ಯಾರು ಸರಿಪಡಿಸುತ್ತಾರೆ: {who}',
  'On the portal: {term}': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ: {term}',
  "The portal's own words": 'ಪೋರ್ಟಲ್‌ನ ಸ್ವಂತ ಪದಗಳು',
  'We could not read this one. Please check the portal.':
    'ಇದನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  Fine: 'ಸರಿಯಿದೆ',
  'Part of the list could not be read.': 'ಪಟ್ಟಿಯ ಒಂದು ಭಾಗವನ್ನು ಓದಲಾಗಲಿಲ್ಲ.',
  'We could not read {n} {n2}. Please check the portal.':
    'ನಮಗೆ {n} {n2} ಓದಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'ಕೊನೆಯ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ಈ ಪಟ್ಟಿ ಕೊನೆಯ ಸರಿಯಾದ ಪರಿಶೀಲನೆಯದು{n1}.',
  'Checked {when}': 'ಪರಿಶೀಲಿಸಿದ್ದು {when}',
  'Fuel lifting stopped': 'ಇಂಧನ ಎತ್ತುವಿಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  '1 item pending': '1 ಅಂಶ ಬಾಕಿ',
  '{n} items pending': '{n} ಅಂಶಗಳು ಬಾಕಿ',
  Unclear: 'ಸ್ಪಷ್ಟವಿಲ್ಲ',
  'Supply has stopped': 'ಸರಬರಾಜು ನಿಂತಿದೆ',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ಇಂಧನ ಎತ್ತುವಿಕೆಯನ್ನು ನಿಲ್ಲಿಸಿದೆ. ಏನು ಮಾಡಬೇಕು ಎಂಬುದು ಇಲ್ಲಿದೆ.',
  '1 supply item is pending': '1 ಸರಬರಾಜು ಅಂಶ ಬಾಕಿ ಇದೆ',
  '{n} supply items are pending': '{n} ಸರಬರಾಜು ಅಂಶಗಳು ಬಾಕಿ ಇವೆ',
  'Any one can stop your fuel. Take a look.':
    'ಯಾವುದಾದರೂ ಒಂದು ನಿಮ್ಮ ಇಂಧನವನ್ನು ನಿಲ್ಲಿಸಬಹುದು. ಒಮ್ಮೆ ನೋಡಿ.',
  'Supply status is unclear': 'ಸರಬರಾಜು ಸ್ಥಿತಿ ಸ್ಪಷ್ಟವಿಲ್ಲ',
  'Please check the IndianOil portal yourself.': 'ದಯವಿಟ್ಟು IndianOil ಪೋರ್ಟಲ್ ಅನ್ನು ನೀವೇ ಪರಿಶೀಲಿಸಿ.',
  Reading: 'ರೀಡಿಂಗ್',
  'Reading time not known': 'ರೀಡಿಂಗ್ ಸಮಯ ತಿಳಿದಿಲ್ಲ',
  'This reading is old. Stock now may be different.': 'ಈ ರೀಡಿಂಗ್ ಹಳೆಯದು. ಈಗಿನ ಸ್ಟಾಕ್ ಬೇರೆ ಇರಬಹುದು.',
  'Stock reading is old': 'ಸ್ಟಾಕ್ ರೀಡಿಂಗ್ ಹಳೆಯದು',
  'No reading': 'ರೀಡಿಂಗ್ ಇಲ್ಲ',
  "This tank's gauge is not sending a reading": 'ಈ ಟ್ಯಾಂಕ್‌ನ ಗೇಜ್ ರೀಡಿಂಗ್ ಕಳುಹಿಸುತ್ತಿಲ್ಲ',
  'Size not known': 'ಗಾತ್ರ ತಿಳಿದಿಲ್ಲ',
  'Size is an estimate': 'ಗಾತ್ರ ಅಂದಾಜು',
  Low: 'ಕಡಿಮೆ',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'ಸ್ಟಾಕ್ ಎಂದರೆ ನೀರು ಇಲ್ಲದ ಇಂಧನ. IndianOil ಟ್ಯಾಂಕ್ ಗೇಜ್ ಪ್ರತಿ 30 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಓದುತ್ತದೆ. ನೀವು ಕೇಳಿದಾಗ ನಾವು ಈ ರೀಡಿಂಗ್ ತೆಗೆದುಕೊಂಡೆವು.',
  'Ask again': 'ಮತ್ತೆ ಕೇಳಿ',
  'How much stock is there now?': 'ಈಗ ಎಷ್ಟು ಸ್ಟಾಕ್ ಇದೆ?',
  'Asked. The new reading will come in your chat.':
    'ಕೇಳಲಾಗಿದೆ. ಹೊಸ ರೀಡಿಂಗ್ ನಿಮ್ಮ ಚಾಟ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ.',
  'Newest reading possible at {clock}': 'ಹೊಸ ರೀಡಿಂಗ್ {clock} ಕ್ಕೆ ಸಿಗಬಹುದು',
  'Tanker {v} has come. Write the density below in your register.':
    'ಟ್ಯಾಂಕರ್ {v} ಬಂದಿದೆ. ಕೆಳಗಿನ ಸಾಂದ್ರತೆಯನ್ನು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ.',
  'A tanker has come. Write the density below in your register.':
    'ಒಂದು ಟ್ಯಾಂಕರ್ ಬಂದಿದೆ. ಕೆಳಗಿನ ಸಾಂದ್ರತೆಯನ್ನು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ಈ ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿ ಸಾಂದ್ರತೆಯನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು IndianOil ಇನ್ವಾಯ್ಸ್ ನೋಡಿ.',
  'Tanker number is not on the invoice': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿ ಇಲ್ಲ',
  'Write this in your register': 'ಇದನ್ನು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ',
  Density: 'ಸಾಂದ್ರತೆ',
  Quantity: 'ಪ್ರಮಾಣ',
  'Copy all': 'ಎಲ್ಲವನ್ನೂ ನಕಲಿಸಿ',
  'Copy density': 'ಸಾಂದ್ರತೆ ನಕಲಿಸಿ',
  'Could not copy. Press and hold the number to copy it.':
    'ನಕಲಿಸಲಾಗಲಿಲ್ಲ. ನಕಲಿಸಲು ಸಂಖ್ಯೆಯನ್ನು ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
  'Invoice number': 'ಇನ್ವಾಯ್ಸ್ ಸಂಖ್ಯೆ',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ಇನ್ವಾಯ್ಸ್‌ನಿಂದ. ನಾವು ಇಲ್ಲಿ ಏನನ್ನೂ ಪರಿಶೀಲಿಸುವುದಿಲ್ಲ.',
  '{n} more lines on the invoice': 'ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿ ಇನ್ನೂ {n} ಸಾಲುಗಳು',
  '1 more line on the invoice': 'ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿ ಇನ್ನೂ 1 ಸಾಲು',
  'Tanker number not recorded': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ ದಾಖಲಿಸಿಲ್ಲ',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ನಿಮಗಾಗಿ ನಾವು ಈ ಟ್ಯಾಂಕರ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ವೀಕರಿಸಿದೆ ಎಂದು ಗುರುತಿಸಿದ್ದೇವೆ.',
  'The portal shows {n} short.': 'ಪೋರ್ಟಲ್ {n} ಕಡಿಮೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ.',
  'The portal shows this tanker came short.': 'ಈ ಟ್ಯಾಂಕರ್ ಕಡಿಮೆ ಬಂದಿದೆ ಎಂದು ಪೋರ್ಟಲ್ ತೋರಿಸುತ್ತಿದೆ.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ನಾವು ಈ ಟ್ಯಾಂಕರ್ ಅನ್ನು ಸ್ವೀಕರಿಸಿದೆ ಎಂದು ಗುರುತಿಸಿದ್ದೇವೆ. ಪೋರ್ಟಲ್‌ನ ಕೊರತೆಯ ಅಂಕಿಯನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  Entered: 'ನಮೂದಿಸಲಾಗಿದೆ',
  'Condition entered': 'ಸ್ಥಿತಿ ನಮೂದಿಸಲಾಗಿದೆ',
  'No shortage': 'ಕೊರತೆ ಇಲ್ಲ',
  'Short {n}': 'ಕೊರತೆ {n}',
  'See the portal': 'ಪೋರ್ಟಲ್ ನೋಡಿ',
  "We could not read the portal's shortage figure. Check the portal.":
    'ಪೋರ್ಟಲ್‌ನ ಕೊರತೆಯ ಅಂಕಿಯನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ. ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
  'total short {total}, claim short {claim}': 'ಒಟ್ಟು ಕೊರತೆ {total}, ಕ್ಲೇಮ್ ಕೊರತೆ {claim}',
  'Speak to your IndianOil sales officer': 'ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ',
  "Received: the tanker is marked as received on IndianOil's portal":
    'ಸ್ವೀಕರಿಸಲಾಗಿದೆ: ಟ್ಯಾಂಕರ್ ಅನ್ನು IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ವೀಕರಿಸಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ',
  'Short: the portal shows litres short': 'ಕೊರತೆ: ಪೋರ್ಟಲ್ ಲೀಟರ್ ಕಡಿಮೆ ಎಂದು ತೋರಿಸುತ್ತಿದೆ',
  "MDG's team entered this for you.": 'MDG ತಂಡ ಇದನ್ನು ನಿಮಗಾಗಿ ನಮೂದಿಸಿದೆ.',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ ಮತ್ತು ಯಾವುದೇ ಕ್ಲೇಮ್ ಸಲ್ಲಿಸಿಲ್ಲ.',
  'For any change, speak to your IndianOil sales officer.':
    'ಯಾವುದೇ ಬದಲಾವಣೆಗೆ ನಿಮ್ಮ IndianOil ಮಾರಾಟ ಅಧಿಕಾರಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ.',
  'Tanker came short by {n}': 'ಟ್ಯಾಂಕರ್ {n} ಕಡಿಮೆ ಬಂದಿದೆ',
  'Tanker came short': 'ಟ್ಯಾಂಕರ್ ಕಡಿಮೆ ಬಂದಿದೆ',
  'Speak to your IndianOil sales officer.': 'ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಜೊತೆ ಮಾತನಾಡಿ.',
  'Tanker receipt: check the shortage on the portal':
    'ಟ್ಯಾಂಕರ್ ಸ್ವೀಕೃತಿ: ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೊರತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
  'We could not read the shortage figure. We are looking too.':
    'ಕೊರತೆಯ ಅಂಕಿಯನ್ನು ನಮಗೆ ಓದಲಾಗಲಿಲ್ಲ. ನಾವೂ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
  'Tanker {v}: received, no shortage': 'ಟ್ಯಾಂಕರ್ {v}: ಸ್ವೀಕರಿಸಲಾಗಿದೆ, ಕೊರತೆ ಇಲ್ಲ',
  'Tanker {v}: {n} short': 'ಟ್ಯಾಂಕರ್ {v}: {n} ಕಡಿಮೆ',
  'Tanker {v}: check the portal for shortage': 'ಟ್ಯಾಂಕರ್ {v}: ಕೊರತೆಗಾಗಿ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ಟ್ಯಾಂಕರ್ ಸ್ವೀಕೃತಿ (IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅಂಗೀಕರಿಸಲಾಗಿದೆ)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG ತಂಡ ಇದನ್ನು ಡೀಲರ್ ಹೇಳಿದಂತೆ ನಮೂದಿಸಿದೆ. MDG ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ ಮತ್ತು ಯಾವುದೇ ಕ್ಲೇಮ್ ಸಲ್ಲಿಸಿಲ್ಲ.',
  Missed: 'ತಪ್ಪಿದೆ',
  Open: 'ತೆರೆಯಿರಿ',
  'All {n} water checks are done.': 'ಎಲ್ಲಾ {n} ನೀರಿನ ಪರಿಶೀಲನೆಗಳು ಆಗಿವೆ.',
  'Water was checked in {done} of {total} windows.':
    '{total} ವಿಂಡೋಗಳಲ್ಲಿ {done} ರಲ್ಲಿ ನೀರನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.',
  'So far {done} of {total}. The day is not over.':
    'ಇಲ್ಲಿಯವರೆಗೆ {total} ರಲ್ಲಿ {done}. ದಿನ ಇನ್ನೂ ಮುಗಿದಿಲ್ಲ.',
  'The list of checks for this day is empty.': 'ಈ ದಿನದ ಪರಿಶೀಲನೆಗಳ ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 ವಿಂಡೋ ದಾಖಲಿಸುವ ಮೊದಲೇ ಮುಚ್ಚಿಹೋಯಿತು. ವಿಂಡೋವನ್ನು ಅದರ ಸಮಯದಲ್ಲಿ ಮಾತ್ರ ದಾಖಲಿಸಬಹುದು, ಆದ್ದರಿಂದ ಈಗ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀವು ಏನೂ ಮಾಡಬೇಕಾಗಿಲ್ಲ. ಏಕೆ ಹೀಗಾಯಿತು ಎಂದು ನಾವು ನೋಡುತ್ತಿದ್ದೇವೆ.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} ವಿಂಡೋಗಳು ದಾಖಲಿಸುವ ಮೊದಲೇ ಮುಚ್ಚಿಹೋದವು. ವಿಂಡೋವನ್ನು ಅದರ ಸಮಯದಲ್ಲಿ ಮಾತ್ರ ದಾಖಲಿಸಬಹುದು, ಆದ್ದರಿಂದ ಈಗ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀವು ಏನೂ ಮಾಡಬೇಕಾಗಿಲ್ಲ. ಏಕೆ ಹೀಗಾಯಿತು ಎಂದು ನಾವು ನೋಡುತ್ತಿದ್ದೇವೆ.',
  'This is not final. It can change until the day ends.':
    'ಇದು ಅಂತಿಮವಲ್ಲ. ದಿನ ಮುಗಿಯುವವರೆಗೆ ಬದಲಾಗಬಹುದು.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} ನಿಮ್ಮ ಸ್ವಂತ ಸಿಬ್ಬಂದಿ ದಾಖಲಿಸಿದ್ದಾರೆ, ಉಳಿದವುಗಳನ್ನು ನಮ್ಮ ಸೇವೆ ದಾಖಲಿಸಿದೆ.',
  'Last checked {when}': 'ಕೊನೆಯ ಪರಿಶೀಲನೆ {when}',
  'Pump hours {from} to {to}': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಸಮಯ {from} ರಿಂದ {to} ವರೆಗೆ',
  'Pump open round the clock': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ದಿನವಿಡೀ ತೆರೆದಿರುತ್ತದೆ',
  'Pump hours are not on the portal': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಸಮಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇಲ್ಲ',
  'Time windows of the day': 'ದಿನದ ಸಮಯದ ವಿಂಡೋಗಳು',
  'so far': 'ಇಲ್ಲಿಯವರೆಗೆ',
  'done, {n} missed': 'ಆಗಿದೆ, {n} ತಪ್ಪಿದೆ',
  '1 water check was missed': '1 ನೀರಿನ ಪರಿಶೀಲನೆ ತಪ್ಪಿಹೋಗಿದೆ',
  '{n} water checks were missed': '{n} ನೀರಿನ ಪರಿಶೀಲನೆಗಳು ತಪ್ಪಿಹೋಗಿವೆ',
  'It cannot be recorded now. You do not need to do anything.':
    'ಈಗ ದಾಖಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನೀವು ಏನೂ ಮಾಡಬೇಕಾಗಿಲ್ಲ.',
  'Check windows': 'ಪರಿಶೀಲನೆ ವಿಂಡೋಗಳು',
  '1 missed': '1 ತಪ್ಪಿದೆ',
  '{n} missed': '{n} ತಪ್ಪಿದೆ',
  'Daily sales (DSR)': 'ದಿನದ ಮಾರಾಟ (DSR)',
  'See sales report': 'ಮಾರಾಟ ರಿಪೋರ್ಟ್ ನೋಡಿ',
  'Stock variation': 'ಸ್ಟಾಕ್ ವೇರಿಯೇಷನ್',
  'See stock variation': 'ಸ್ಟಾಕ್ ವೇರಿಯೇಷನ್ ನೋಡಿ',
  'Tank stock': 'ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್',
  'See tank stock': 'ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್ ನೋಡಿ',
  'Next tanker plan': 'ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಪ್ಲಾನ್',
  'See next tanker plan': 'ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಪ್ಲಾನ್ ನೋಡಿ',
  'Tanker density': 'ಟ್ಯಾಂಕರ್ ಸಾಂದ್ರತೆ',
  'See tanker density': 'ಟ್ಯಾಂಕರ್ ಸಾಂದ್ರತೆ ನೋಡಿ',
  'Tanker receipt': 'ಟ್ಯಾಂಕರ್ ರಸೀದಿ',
  'See tanker receipt': 'ಟ್ಯಾಂಕರ್ ರಸೀದಿ ನೋಡಿ',
  'Fuel order': 'ಇಂಧನ ಆರ್ಡರ್',
  'See fuel order': 'ಇಂಧನ ಆರ್ಡರ್ ನೋಡಿ',
  'Credit & DOD': 'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD',
  'See Credit & DOD': 'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ನೋಡಿ',
  'Other ledger entries': 'ಇತರ ಲೆಡ್ಜರ್ ಎಂಟ್ರಿಗಳು',
  'See other ledger entries': 'ಇತರ ಲೆಡ್ಜರ್ ಎಂಟ್ರಿಗಳನ್ನು ನೋಡಿ',
  'Calibration subsidy': 'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ',
  'See calibration subsidy': 'ಕ್ಯಾಲಿಬ್ರೇಷನ್ ಸಬ್ಸಿಡಿ ನೋಡಿ',
  'Water checks': 'ನೀರಿನ ಪರಿಶೀಲನೆಗಳು',
  'See water checks': 'ನೀರಿನ ಪರಿಶೀಲನೆಗಳನ್ನು ನೋಡಿ',
  'Supply status': 'ಪೂರೈಕೆ ಸ್ಥಿತಿ',
  'See supply status': 'ಪೂರೈಕೆ ಸ್ಥಿತಿ ನೋಡಿ',
  'See DU OTP': 'DU OTP ನೋಡಿ',
  'Declaration filed': 'ಘೋಷಣೆ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'See declaration filed': 'ಸಲ್ಲಿಸಿದ ಘೋಷಣೆ ನೋಡಿ',
  'Mock drill': 'ಮಾಕ್ ಡ್ರಿಲ್',
  'See mock drill': 'ಮಾಕ್ ಡ್ರಿಲ್ ನೋಡಿ',
  'Electrical audit': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್',
  'See electrical audit': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ನೋಡಿ',
  'Papers running out': 'ಮುಗಿಯುತ್ತಿರುವ ದಾಖಲೆಗಳು',
  'See papers running out': 'ಮುಗಿಯುತ್ತಿರುವ ದಾಖಲೆಗಳನ್ನು ನೋಡಿ',
  'News from MDG': 'MDG ಯಿಂದ ಸುದ್ದಿ',
  'Open news from MDG': 'MDG ಯ ಸುದ್ದಿ ತೆರೆಯಿರಿ',
  'Sales & stock': 'ಮಾರಾಟ ಮತ್ತು ಸ್ಟಾಕ್',
  Tanker: 'ಟ್ಯಾಂಕರ್',
  Money: 'ಹಣ',
  'Water & supply': 'ನೀರು ಮತ್ತು ಪೂರೈಕೆ',
  'Papers & filings': 'ದಾಖಲೆಗಳು ಮತ್ತು ಸಲ್ಲಿಕೆಗಳು',
  All: 'ಎಲ್ಲಾ',
  Problem: 'ಸಮಸ್ಯೆ',
  'We are on it': 'ನಾವು ಅದರ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೇವೆ',
  'All fine': 'ಎಲ್ಲಾ ಸರಿಯಿದೆ',
  Info: 'ಮಾಹಿತಿ',
  Pending: 'ಬಾಕಿ ಇದೆ',
  'Carried forward': 'ಮುಂದಕ್ಕೆ ಒಯ್ಯಲಾಗಿದೆ',
  confirmed: 'ದೃಢಪಟ್ಟಿದೆ',
  'Daily target': 'ದೈನಂದಿನ ಗುರಿ',
  'Confirmation screenshots': 'ದೃಢೀಕರಣ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು',
  Confirmation: 'ದೃಢೀಕರಣ',
  'Darpan reports': 'Darpan ರಿಪೋರ್ಟ್‌ಗಳು',
  Day: 'ದಿನ',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'ಹೊರಗಿನಿಂದ ಒಂದು ಮತ್ತು ಒಳಗಿನಿಂದ ಒಂದು, ಒಟ್ಟು 2 ವಾಶ್‌ರೂಮ್ ಫೋಟೋಗಳಿಗಾಗಿ ನಾವು ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ. ಕೆಳಗೆ ಕಳುಹಿಸಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಸಲ್ಲಿಸುತ್ತೇವೆ.',
  'Round the clock': 'ಹಗಲು ರಾತ್ರಿ',
  'SAFETY DECLARATION': 'ಸುರಕ್ಷತಾ ಘೋಷಣೆ',
  'WASHROOM CLEANLINESS': 'ವಾಷ್‌ರೂಮ್ ಸ್ವಚ್ಛತೆ',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP ಸ್ವೀಕೃತಿ',
  'SUPPLY IS STOPPED': 'ಪೂರೈಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ',
  'ACKNOWLEDGEMENT PENDING': 'ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ',
  'EMERGENCY NUMBERS': 'ತುರ್ತು ಸಂಖ್ಯೆಗಳು',
  'OTHER MOVEMENTS': 'ಇತರ ವಹಿವಾಟುಗಳು',
  'RO SUPPLY STATUS': 'RO ಪೂರೈಕೆ ಸ್ಥಿತಿ',
  'PENDING WORK': 'ಬಾಕಿ ಕೆಲಸ',
  '{n1} NOT CLEAR': '{n1} ಸರಿಯಾಗಿಲ್ಲ',
  'ALL CLEAR': 'ಎಲ್ಲವೂ ಸರಿಯಾಗಿದೆ',
  'STATUS UNCLEAR': 'ಸ್ಥಿತಿ ಸ್ಪಷ್ಟವಿಲ್ಲ',
  'TANKER DENSITY': 'ಟ್ಯಾಂಕರ್ ಸಾಂದ್ರತೆ',
  'TANKER NUMBER': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ',
  INVOICE: 'ಇನ್ವಾಯ್ಸ್',
  DENSITY: 'ಸಾಂದ್ರತೆ',
  'WATER INGRESS TESTING': 'ನೀರು ಸೇರುವಿಕೆ ಪರೀಕ್ಷೆ',
  COMPLIANCE: 'ಅನುಸರಣೆ',
  'WINDOWS RECORDED': 'ದಾಖಲಾದ ವಿಂಡೋಗಳು',
  MISSED: 'ತಪ್ಪಿದ್ದು',
  'OPERATING HOURS': 'ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಸಮಯ',
  'LAST CHECKED': 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
  'TIME SLOT': 'ಸಮಯದ ಅವಧಿ',
  'WATER INGRESS': 'ನೀರು ಸೇರುವಿಕೆ',
  'UPDATED ON': 'ನವೀಕರಿಸಿದ್ದು',
  'ON PORTAL': 'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ',
  'SHORT {n}': 'ಕೊರತೆ {n}',
  SHORT: 'ಕೊರತೆ',
  FILED: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Add your manager': 'ನಿಮ್ಮ ಮ್ಯಾನೇಜರ್ ಅನ್ನು ಸೇರಿಸಿ',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'ನಿಮ್ಮ ತಂಡ ಅಡಿಯಲ್ಲಿ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ತಾತ್ಕಾಲಿಕ ಪಾಸ್ವರ್ಡ್ ಕೊಟ್ಟು ನಿಮ್ಮ ಮ್ಯಾನೇಜರ್ ಅವರನ್ನು ಸೇರಿಸಿ; ಮೊದಲ ಬಾರಿ ಸೈನ್ ಇನ್ ಮಾಡುವಾಗ ಅವರು ತಮ್ಮದೇ ಪಾಸ್ವರ್ಡ್ ಆರಿಸಿಕೊಳ್ಳುತ್ತಾರೆ. ಒಂದು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಒಬ್ಬರಿಗಿಂತ ಹೆಚ್ಚು ಮ್ಯಾನೇಜರ್‌ಗಳು ಇರಬಹುದು.',
  'Adding your manager': 'ನಿಮ್ಮ ಮ್ಯಾನೇಜರ್ ಅನ್ನು ಸೇರಿಸುವುದು',
  'Settings, then Your team': 'ಸೆಟ್ಟಿಂಗ್ಸ್, ನಂತರ ನಿಮ್ಮ ತಂಡ',
  'Name, mobile, temporary password': 'ಹೆಸರು, ಮೊಬೈಲ್, ತಾತ್ಕಾಲಿಕ ಪಾಸ್ವರ್ಡ್',
  'The manager signs in': 'ಮ್ಯಾನೇಜರ್ ಲಾಗಿನ್ ಆಗುತ್ತಾರೆ',
  'Choosing a new password': 'ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಆರಿಸುವುದು',
  'The manager chat': 'ಮ್ಯಾನೇಜರ್ ಚಾಟ್',
  'More than one manager': 'ಒಬ್ಬರಿಗಿಂತ ಹೆಚ್ಚು ಮ್ಯಾನೇಜರ್',
  'Any question': 'ಯಾವುದೇ ಪ್ರಶ್ನೆ',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'ದೈನಂದಿನ ಆ್ಯಪ್‌ನ ಪರಿಚಯ: ಇಂದಿನ ಪುಟ, ಮೂರು ಬಟನ್‌ಗಳು, ನಮ್ಮ ತಂಡದ ಜೊತೆ ನಿಮ್ಮ ಚಾಟ್ ಮತ್ತು ಸೆಟಪ್ ಪಟ್ಟಿ, ಪ್ರಶ್ನೆ ಕೇಳುವುದು, ಫೋಟೋ ಕಳುಹಿಸುವ ಬಟನ್, ರಿಪೋರ್ಟ್ ಬಟನ್, ರಿಪೋರ್ಟ್‌ಗಳ ಬಟನ್, ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಪಾಲುದಾರರನ್ನು ಸೇರಿಸುವುದು.',
  Welcome: 'ಸ್ವಾಗತ',
  'The app opens on Today': 'ಆ್ಯಪ್ ಇಂದಿನ ಪುಟದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ',
  'The three buttons at the bottom': 'ಕೆಳಗಿನ ಮೂರು ಬಟನ್‌ಗಳು',
  'Chat: straight to our team': 'ಚಾಟ್: ನೇರವಾಗಿ ನಮ್ಮ ತಂಡಕ್ಕೆ',
  'The strip at the top and the setup video': 'ಮೇಲಿನ ಪಟ್ಟಿ ಮತ್ತು ಸೆಟಪ್ ವೀಡಿಯೊ',
  'Type or speak': 'ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ',
  'When you need a person, and where your question stands':
    'ನಿಮಗೆ ಒಬ್ಬ ವ್ಯಕ್ತಿ ಬೇಕಾದಾಗ, ಮತ್ತು ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಯಾವ ಹಂತದಲ್ಲಿದೆ',
  'When MDG asks you for something': 'MDG ನಿಮ್ಮಲ್ಲಿ ಏನಾದರೂ ಕೇಳಿದಾಗ',
  'The report button': 'ರಿಪೋರ್ಟ್ ಬಟನ್',
  'The Reports button and your pump today': 'ರಿಪೋರ್ಟ್‌ಗಳ ಬಟನ್ ಮತ್ತು ಇಂದಿನ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್',
  Settings: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
  'Add your partner as another owner': 'ನಿಮ್ಮ ಪಾಲುದಾರರನ್ನು ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರಾಗಿ ಸೇರಿಸಿ',
  'Name, mobile and password, then send the invite':
    'ಹೆಸರು, ಮೊಬೈಲ್ ಮತ್ತು ಪಾಸ್ವರ್ಡ್, ನಂತರ ಆಹ್ವಾನ ಕಳುಹಿಸಿ',
  'In short': 'ಸಂಕ್ಷಿಪ್ತವಾಗಿ',
  'Reports and chat basics': 'ರಿಪೋರ್ಟ್ ಮತ್ತು ಚಾಟ್ ಮೂಲಗಳು',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'ದೈನಂದಿನ ಚಾಟ್ ಮೂಲಗಳು: ರಿಪೋರ್ಟ್ ಬಟನ್, ಶೇರ್, ಹಳೆಯ ರಿಪೋರ್ಟ್‌ಗಳು, ನೀವು ಕಳುಹಿಸಿದ ಫೋಟೋಗಳು, ಹುಡುಕಾಟ, ಧ್ವನಿ ಸಂದೇಶಗಳು, ಕ್ಯಾಪ್ಷನ್‌ನೊಂದಿಗೆ ಫೋಟೋ ಅಥವಾ ದಾಖಲೆ, ಮತ್ತು ಚಾಟ್ ಹೆಸರಿನ ಕೆಳಗಿನ ಸಾಲು.',
  'The report button: opens in the app': 'ರಿಪೋರ್ಟ್ ಬಟನ್: ಆ್ಯಪ್‌ನಲ್ಲೇ ತೆರೆಯುತ್ತದೆ',
  'Share and Close': 'ಶೇರ್ ಮತ್ತು ಕ್ಲೋಸ್',
  'Older reports: the Reports button': 'ಹಳೆಯ ರಿಪೋರ್ಟ್‌ಗಳು: ರಿಪೋರ್ಟ್‌ಗಳ ಬಟನ್',
  'Photos you sent: media, links and docs':
    'ನೀವು ಕಳುಹಿಸಿದ ಫೋಟೋಗಳು: ಮೀಡಿಯಾ, ಲಿಂಕ್‌ಗಳು ಮತ್ತು ದಾಖಲೆಗಳು',
  'Find by a word: Search': 'ಪದದಿಂದ ಹುಡುಕಿ: ಹುಡುಕಾಟ',
  'A voice note: hold the mic': 'ಧ್ವನಿ ಸಂದೇಶ: ಮೈಕ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ',
  'A voice note, hands-free: tap the mic once': 'ಕೈ ಬಿಟ್ಟು ಧ್ವನಿ ಸಂದೇಶ: ಮೈಕ್ ಒಮ್ಮೆ ಒತ್ತಿ',
  'A photo or a paper, with a caption': 'ಕ್ಯಾಪ್ಷನ್‌ನೊಂದಿಗೆ ಫೋಟೋ ಅಥವಾ ದಾಖಲೆ',
  'Where your question stands: the line under the name':
    'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಯಾವ ಹಂತದಲ್ಲಿದೆ: ಹೆಸರಿನ ಕೆಳಗಿನ ಸಾಲು',
  'If you get stuck, write in the chat': 'ತೊಂದರೆಯಾದರೆ ಚಾಟ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ',
  'Just three steps': 'ಕೇವಲ ಮೂರು ಹಂತಗಳು',
  'Install the app': 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
  'First time: register': 'ಮೊದಲ ಬಾರಿ: ನೋಂದಣಿ ಮಾಡಿ',
  'Already registered: sign in': 'ಈಗಾಗಲೇ ನೋಂದಣಿ ಆಗಿದೆ: ಸೈನ್ ಇನ್ ಮಾಡಿ',
  'Forgot your password?': 'ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?',
  'Press Sign in': 'ಸೈನ್ ಇನ್ ಒತ್ತಿ',
  'Allow notifications': 'ಅಧಿಸೂಚನೆಗಳನ್ನು ಅನುಮತಿಸಿ',
  'The app is running': 'ಆ್ಯಪ್ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ',
  'If you need help': 'ಸಹಾಯ ಬೇಕಾದರೆ',
  'Send your last inspection report': 'ನಿಮ್ಮ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್ ಕಳುಹಿಸಿ',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗಳು: ಲಾಗಿನ್ ನಂತರ MDG ಚಾಟ್‌ನಲ್ಲಿ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್ ಕೇಳುತ್ತದೆ. ಯಾವ ಪುಟ, ಅದನ್ನು ಫೋಟೋಗಳಾಗಿ ಅಥವಾ PDF ಆಗಿ ಹೇಗೆ ಕಳುಹಿಸುವುದು, ಅದು ಹಿಂತಿರುಗಿ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು, ಮತ್ತು ಸೇವೆಗಳು ಅದರ ನಂತರವೇ ಏಕೆ ಶುರುವಾಗುತ್ತವೆ',
  'After the HPCL login, MDG asks for the report': 'HPCL ಲಾಗಿನ್ ನಂತರ MDG ರಿಪೋರ್ಟ್ ಕೇಳುತ್ತದೆ',
  'The paper HPCL’s officer gave you': 'HPCL ಅಧಿಕಾರಿ ನಿಮಗೆ ಕೊಟ್ಟ ದಾಖಲೆ',
  'The page with the date, time, meters and tanks':
    'ದಿನಾಂಕ, ಸಮಯ, ಮೀಟರ್‌ಗಳು ಮತ್ತು ಟ್ಯಾಂಕ್‌ಗಳಿರುವ ಪುಟ',
  'Send photo, or Choose file for a PDF': 'ಫೋಟೋ ಕಳುಹಿಸಿ, ಅಥವಾ PDF ಗಾಗಿ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
  'The whole page, a clear photo; + for more pages': 'ಇಡೀ ಪುಟ, ಸ್ಪಷ್ಟ ಫೋಟೋ; ಹೆಚ್ಚಿನ ಪುಟಗಳಿಗೆ +',
  'Sent, MDG is checking': 'ಕಳುಹಿಸಲಾಗಿದೆ, MDG ಪರಿಶೀಲಿಸುತ್ತಿದೆ',
  'The services start only after the report': 'ಸೇವೆಗಳು ರಿಪೋರ್ಟ್ ನಂತರವೇ ಶುರುವಾಗುತ್ತವೆ',
  'We remind you; ask anything in the chat': 'ನಾವು ನೆನಪಿಸುತ್ತೇವೆ; ಏನು ಬೇಕಾದರೂ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಿ',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'ಚಾಟ್‌ನಲ್ಲಿ MDG Kavach ಕೆಲಸದ ಫೋಟೋ ಕೇಳುತ್ತದೆ: ಫೋಟೋ ಕಳುಹಿಸಿ ಒತ್ತಿ, ಸ್ಪಷ್ಟವಾದ ಚಿತ್ರ ತೆಗೆಯಿರಿ, MDG ತಂಡ ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ಏನಾದರೂ ಕಾಣೆಯಾಗಿದ್ದರೆ ಕಾರಣದೊಂದಿಗೆ ಅದನ್ನು ವಾಪಸ್ ಕಳುಹಿಸುತ್ತದೆ.',
  'MDG asks for the photo here': 'MDG ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಕೇಳುತ್ತದೆ',
  'How to take a clear photo': 'ಸ್ಪಷ್ಟ ಫೋಟೋ ಹೇಗೆ ತೆಗೆಯಬೇಕು',
  "MDG's team checks it": 'MDG ತಂಡ ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ',
  'If something is missing': 'ಏನಾದರೂ ಕಾಣೆಯಾಗಿದ್ದರೆ',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡುವ ಯೋಚನೆ ಇದೆಯೇ? ಆ್ಯಪ್ ಪಡೆಯುವುದು, 'ನಾನು ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಲು ಬಯಸುತ್ತೇನೆ' ಆಯ್ಕೆ ಮಾಡುವುದು, ಚಿಕ್ಕ ಫಾರ್ಮ್, ತಿಂಗಳಿಗೆ ₹199 + GST ಪ್ಲಾನ್ (ಪಾವತಿ ವಿವರಗಳು WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ), ಚಾಟ್‌ನಲ್ಲಿ ಏನು ಬೇಕಾದರೂ ಕೇಳುವುದು, ಪ್ಲಾನ್ ಪುಟ, ಮತ್ತು Dealer Kavach ಗೆ ಬದಲಾಗುವುದು.",
  'Planning a petrol pump?': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡುವ ಯೋಚನೆ ಇದೆಯೇ?',
  'Get the app': 'ಆ್ಯಪ್ ಪಡೆಯಿರಿ',
  'Choose on the first screen': 'ಮೊದಲ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿ',
  'The short form': 'ಚಿಕ್ಕ ಫಾರ್ಮ್',
  'State, district and a few easy questions': 'ರಾಜ್ಯ, ಜಿಲ್ಲೆ ಮತ್ತು ಕೆಲವು ಸುಲಭ ಪ್ರಶ್ನೆಗಳು',
  '₹199 + GST a month, details on WhatsApp and SMS':
    'ತಿಂಗಳಿಗೆ ₹199 + GST, ವಿವರಗಳು WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ',
  'Get the payment details again': 'ಪಾವತಿ ವಿವರಗಳನ್ನು ಮತ್ತೆ ಪಡೆಯಿರಿ',
  'Ask anything in the chat': 'ಚಾಟ್‌ನಲ್ಲಿ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ',
  'Answers based on the rule books': 'ನಿಯಮ ಪುಸ್ತಕಗಳ ಆಧಾರದ ಉತ್ತರಗಳು',
  'Hindi or English, any time': 'ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್, ಯಾವಾಗ ಬೇಕಾದರೂ',
  'Your plan page': 'ನಿಮ್ಮ ಪ್ಲಾನ್ ಪುಟ',
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡುವ ಯೋಚನೆ ಇದೆಯೇ? 'ನಾನು ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಲು ಬಯಸುತ್ತೇನೆ' ಆಯ್ಕೆ ಮಾಡುವುದು, ಚಿಕ್ಕ ಫಾರ್ಮ್, ತಿಂಗಳಿಗೆ ₹199 + GST ಪ್ಲಾನ್ (ಪಾವತಿ ವಿವರಗಳು WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ), ಚಾಟ್‌ನಲ್ಲಿ ಏನು ಬೇಕಾದರೂ ಕೇಳುವುದು, ಪ್ಲಾನ್ ಪುಟ, ಮತ್ತು Dealer Kavach ಗೆ ಬದಲಾಗುವುದು.",
  "The manager's first day": 'ಮ್ಯಾನೇಜರ್‌ನ ಮೊದಲ ದಿನ',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'ಹೊಸ ಮ್ಯಾನೇಜರ್‌ಗಾಗಿ: ಸೈನ್ ಇನ್ ಮಾಡಿ (ನೋಂದಣಿ ಮಾಡಬೇಡಿ), ನಿಮ್ಮದೇ ಪಾಸ್ವರ್ಡ್, ಇಂದು ಪುಟ, ಮ್ಯಾನೇಜರ್ ಚಾಟ್, ರಿಪೋರ್ಟ್ ಬಟನ್, ಫೋಟೋ ಅಥವಾ ದಾಖಲೆ ಕಳುಹಿಸುವುದು, ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್.',
  'Sign in (do not register)': 'ಸೈನ್ ಇನ್ ಮಾಡಿ (ನೋಂದಣಿ ಮಾಡಬೇಡಿ)',
  'Choose your own password': 'ನಿಮ್ಮದೇ ಪಾಸ್ವರ್ಡ್ ಆರಿಸಿ',
  'The Today page and the three buttons': 'ಇಂದು ಪುಟ ಮತ್ತು ಮೂರು ಬಟನ್‌ಗಳು',
  'Your one chat: the Manager chat': 'ನಿಮ್ಮ ಒಂದೇ ಚಾಟ್: ಮ್ಯಾನೇಜರ್ ಚಾಟ್',
  'When MDG asks for a photo or a paper': 'MDG ಫೋಟೋ ಅಥವಾ ದಾಖಲೆ ಕೇಳಿದಾಗ',
  'Settings: account, language, help videos': 'ಸೆಟ್ಟಿಂಗ್ಸ್: ಖಾತೆ, ಭಾಷೆ, ಸಹಾಯ ವಿಡಿಯೋಗಳು',
  'How to send MDG your papers and licences':
    'MDG ಗೆ ನಿಮ್ಮ ದಾಖಲೆಗಳು ಮತ್ತು ಪರವಾನಗಿಗಳನ್ನು ಕಳುಹಿಸುವುದು ಹೇಗೆ',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG ಚಾಟ್‌ನಲ್ಲಿ ದಾಖಲೆ ಕೇಳಿದಾಗ ಫೋಟೋ ಅಥವಾ PDF ಕಳುಹಿಸಿ; ಯಾವುದಾದರೂ ದಾಖಲೆಯ ಅವಧಿ ಮುಗಿಯುವ ಮೊದಲು MDG ನಿಮಗೆ ನೆನಪಿಸುತ್ತದೆ',
  'MDG keeps your papers and licences': 'MDG ನಿಮ್ಮ ದಾಖಲೆಗಳು ಮತ್ತು ಪರವಾನಗಿಗಳನ್ನು ಜೋಪಾನವಾಗಿ ಇಡುತ್ತದೆ',
  'We ask for a paper in the chat': 'ನಾವು ಚಾಟ್‌ನಲ್ಲಿ ದಾಖಲೆ ಕೇಳುತ್ತೇವೆ',
  'Tap Send photo, take a clear photo': 'ಫೋಟೋ ಕಳುಹಿಸಿ ಒತ್ತಿ, ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ',
  'Sent, then received': 'ಕಳುಹಿಸಲಾಗಿದೆ, ನಂತರ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
  'We remind you before the date runs out': 'ದಿನಾಂಕ ಮುಗಿಯುವ ಮೊದಲು ನಾವು ನಿಮಗೆ ನೆನಪಿಸುತ್ತೇವೆ',
  'Any question, ask in chat': 'ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಿ',
  'Payments & receipts: your bills, receipts and GST invoices':
    'ಪಾವತಿಗಳು ಮತ್ತು ರಸೀದಿಗಳು: ನಿಮ್ಮ ಬಿಲ್‌ಗಳು, ರಸೀದಿಗಳು ಮತ್ತು GST ಇನ್ವಾಯ್ಸ್‌ಗಳು',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ನಿಮ್ಮ ಬಿಲ್‌ಗಳು ಆ್ಯಪ್‌ನಲ್ಲಿ ಎಲ್ಲಿವೆ: ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಪಾವತಿಗಳು ಮತ್ತು ರಸೀದಿಗಳು (ಮಾಲೀಕರಿಗೆ ಮಾತ್ರ), ಪ್ರತಿ ಬಿಲ್ ಯಾವ ಹಂತದಲ್ಲಿದೆ, ಮುಗಿದ ಬಿಲ್‌ನ ರಸೀದಿ, ಮತ್ತು ಅದರ GST ಇನ್ವಾಯ್ಸ್ ತೆರೆಯುವುದು ಹಾಗೂ ಡೌನ್‌ಲೋಡ್ ಮಾಡುವುದು.',
  'Settings → Payments & receipts (owner only)':
    'ಸೆಟ್ಟಿಂಗ್ಸ್ → ಪಾವತಿ ಮತ್ತು ರಸೀದಿಗಳು (ಮಾಲೀಕರಿಗೆ ಮಾತ್ರ)',
  'Your bills and where each one stands': 'ನಿಮ್ಮ ಬಿಲ್‌ಗಳು ಮತ್ತು ಪ್ರತಿಯೊಂದು ಯಾವ ಹಂತದಲ್ಲಿದೆ',
  'Open a bill that is done: the receipt': 'ಮುಗಿದ ಬಿಲ್ ತೆರೆಯಿರಿ: ರಸೀದಿ',
  'The GST invoice and Download': 'GST ಇನ್ವಾಯ್ಸ್ ಮತ್ತು ಡೌನ್‌ಲೋಡ್',
  'If the invoice says it is being prepared': 'ಇನ್ವಾಯ್ಸ್ ತಯಾರಾಗುತ್ತಿದೆ ಎಂದು ಹೇಳಿದರೆ',
  'Adding a warrior': 'ವಾರಿಯರ್ ಸೇರಿಸುವುದು',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುವವರನ್ನು (ವಾರಿಯರ್‌ಗಳು) ಆ್ಯಪ್‌ಗೆ ಸೇರಿಸಿ: ಹೆಸರು ಬರೆಯಿರಿ, ಬೇಕಾದರೆ ಫೋನ್ ಮತ್ತು ಪಾತ್ರ ಬರೆಯಿರಿ, ನಂತರ ಉಳಿಸಿ',
  'Who the warriors are': 'ವಾರಿಯರ್‌ಗಳು ಯಾರು',
  'Open Warriors & points': 'ವಾರಿಯರ್ಸ್ ಮತ್ತು ಪಾಯಿಂಟ್ಸ್ ತೆರೆಯಿರಿ',
  'Tap Add warrior': 'ವಾರಿಯರ್ ಸೇರಿಸಿ ಒತ್ತಿ',
  "Type the warrior's name": 'ವಾರಿಯರ್‌ನ ಹೆಸರು ಬರೆಯಿರಿ',
  'Phone and role (optional)': 'ಫೋನ್ ಮತ್ತು ಪಾತ್ರ (ಬೇಕಾದರೆ)',
  'Save the warrior': 'ವಾರಿಯರ್ ಅನ್ನು ಉಳಿಸಿ',
  'The warrior is added': 'ವಾರಿಯರ್ ಸೇರಿಸಲಾಗಿದೆ',
  'Adding more warriors': 'ಇನ್ನಷ್ಟು ವಾರಿಯರ್‌ಗಳನ್ನು ಸೇರಿಸುವುದು',
  'Giving staff points and submitting them': 'ಸಿಬ್ಬಂದಿಗೆ ಪಾಯಿಂಟ್ಸ್ ನೀಡುವುದು ಮತ್ತು ಸಲ್ಲಿಸುವುದು',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'ವಾರಿಯರ್ಸ್ ಮತ್ತು ಪಾಯಿಂಟ್ಸ್‌ನಲ್ಲಿ: ಕೆಲಸ ಯಾರು ಮಾಡಿದರು ಮತ್ತು ಏನು ಮಾಡಿದರು ಎಂದು ಆಯ್ಕೆಮಾಡಿ (ಪ್ರತಿ ಸಾಲಿನಲ್ಲೂ ಪಾಯಿಂಟ್ಸ್ ಇರುತ್ತವೆ), ಅದನ್ನು ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ, ನಂತರ ಕಾಗದದ ದಾಖಲೆಯ ಫೋಟೋದೊಂದಿಗೆ ಸಲ್ಲಿಸಿ. ಸಲ್ಲಿಸಿದ ಮೇಲೆ ಪಾಯಿಂಟ್ಸ್ ಬೋರ್ಡ್‌ಗೆ ಸೇರುತ್ತವೆ; ಸಲ್ಲಿಸಿದ ಪಟ್ಟಿಯನ್ನು ಆ್ಯಪ್‌ನಲ್ಲಿ ಬದಲಾಯಿಸಲು ಆಗುವುದಿಲ್ಲ.',
  'Open Warriors & points in Settings': 'ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ವಾರಿಯರ್ಸ್ ಮತ್ತು ಪಾಯಿಂಟ್ಸ್ ತೆರೆಯಿರಿ',
  'Give points: who did the work': 'ಪಾಯಿಂಟ್ಸ್ ನೀಡಿ: ಯಾರು ಕೆಲಸ ಮಾಡಿದರು',
  'Pick what they did, the points beside each':
    'ಅವರು ಮಾಡಿದ ಕೆಲಸ ಆಯ್ಕೆಮಾಡಿ, ಪ್ರತಿಯೊಂದರ ಪಕ್ಕದಲ್ಲಿ ಪಾಯಿಂಟ್ಸ್ ಇವೆ',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "ಕೆಲಸ ಮಾಡಿದ ಎಲ್ಲರೂ, 'ಇತರೆ' ಕೆಲಸಕ್ಕೆ ವಿವರಣೆ, ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ",
  'Pending submission: the list waits': 'ಸಲ್ಲಿಕೆ ಬಾಕಿ: ಪಟ್ಟಿ ಕಾಯುತ್ತಿದೆ',
  'Final submit, with a photo of the paper record': 'ಅಂತಿಮ ಸಲ್ಲಿಕೆ, ಕಾಗದದ ದಾಖಲೆಯ ಫೋಟೋ ಸಹಿತ',
  'Points join the board once submitted': 'ಸಲ್ಲಿಸಿದ ಮೇಲೆ ಪಾಯಿಂಟ್ಸ್ ಬೋರ್ಡ್‌ಗೆ ಸೇರುತ್ತವೆ',
  'Why we need your login': 'ನಿಮ್ಮ ಲಾಗಿನ್ ನಮಗೆ ಏಕೆ ಬೇಕು',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'ಬಿಲ್ ವಿಳಾಸ ಸೇವ್ ಆದ ತಕ್ಷಣ ಚಾಟ್‌ನಲ್ಲಿ ಬರುವ ಲಾಗಿನ್ ಬಾಕ್ಸ್: SDMS ಮತ್ತು IRAS ಎರಡೂ ಪೋರ್ಟಲ್‌ಗಳ ಯೂಸರ್ ಐಡಿ ಮತ್ತು ಪಾಸ್ವರ್ಡ್, ಮತ್ತು ಅದನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ಇಡಲಾಗುತ್ತದೆ.',
  'Both portal logins': 'ಎರಡೂ ಪೋರ್ಟಲ್ ಲಾಗಿನ್‌ಗಳು',
  'What each portal holds': 'ಪ್ರತಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಏನಿದೆ',
  "MDG's team works for you": 'MDG ತಂಡ ನಿಮಗಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
  'Everything arrives in this chat': 'ಎಲ್ಲವೂ ಈ ಚಾಟ್‌ಗೆ ಬರುತ್ತದೆ',
  'Your password is kept safe': 'ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ',
  'The login box': 'ಲಾಗಿನ್ ಬಾಕ್ಸ್',
  'If you change the password': 'ನೀವು ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಿದರೆ',
  'The portal login box for BPCL and HPCL pumps':
    'BPCL ಮತ್ತು HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗಳ ಪೋರ್ಟಲ್ ಲಾಗಿನ್ ಬಾಕ್ಸ್',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'ಬಿಲ್ ಬಂದ ತಕ್ಷಣ ಚಾಟ್‌ನಲ್ಲಿ ಬರುವ ಬಾಕ್ಸ್: BPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ BPCL ಪೋರ್ಟಲ್ ಮತ್ತು BROMA/eConnect, HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ HPCL ಪೋರ್ಟಲ್; ಅದನ್ನು ತುಂಬುವುದು, ಸೇವ್ ಮಾಡುವುದು, ಮತ್ತು ಪಾಸ್ವರ್ಡ್ ಬದಲಾದಾಗ ಏನು ಮಾಡಬೇಕು.',
  'Right after the bill, the box arrives in the chat': 'ಬಿಲ್ ಬಂದ ತಕ್ಷಣ, ಬಾಕ್ಸ್ ಚಾಟ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ',
  'Which portals: BPCL two, HPCL one': 'ಯಾವ ಪೋರ್ಟಲ್‌ಗಳು: BPCL ಎರಡು, HPCL ಒಂದು',
  'Fill in the user ID and password, then Save': 'ಯೂಸರ್ ಐಡಿ ಮತ್ತು ಪಾಸ್ವರ್ಡ್ ತುಂಬಿ, ನಂತರ ಸೇವ್ ಮಾಡಿ',
  'Kept safe, never shown in the chat': 'ಸುರಕ್ಷಿತವಾಗಿ ಇಡಲಾಗುತ್ತದೆ, ಚಾಟ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ತೋರಿಸುವುದಿಲ್ಲ',
  'All logins in: the strip moves on': 'ಎಲ್ಲಾ ಲಾಗಿನ್‌ಗಳು ಬಂದವು: ಪಟ್ಟಿ ಮುಂದೆ ಹೋಗುತ್ತದೆ',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್: ನಂತರ ಕೊನೆಯ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ನ ಫೋಟೋ',
  'Password changed? Press Change': 'ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿತೇ? ಬದಲಾಯಿಸಿ ಒತ್ತಿ',
  'Settings: profile, password, language and log out':
    'ಸೆಟ್ಟಿಂಗ್ಸ್: ಪ್ರೊಫೈಲ್, ಪಾಸ್ವರ್ಡ್, ಭಾಷೆ ಮತ್ತು ಲಾಗ್ ಔಟ್',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಏನಿದೆ ಮತ್ತು ಅದನ್ನು ಹೇಗೆ ಬಳಸುವುದು: ನಿಮ್ಮ ಪ್ರೊಫೈಲ್, ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸುವುದು, ಭಾಷೆ ಬದಲಾಯಿಸುವುದು, ಅಧಿಸೂಚನೆಗಳ ಸಾಲು (ಆನ್, ಆಫ್, ಇನ್ನೂ ಆನ್ ಮಾಡಿಲ್ಲ), ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಇದ್ದರೆ ಬಂಕ್ ಬದಲಾಯಿಸುವುದು, ಮತ್ತು ಲಾಗ್ ಔಟ್ ಮಾಡುವುದು.',
  'Open Settings and see your profile': 'ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆದು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ನೋಡಿ',
  'Change your password: Account': 'ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಿ: ಖಾತೆ',
  'Change the language': 'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
  'The notifications row': 'ಅಧಿಸೂಚನೆ ಸಾಲು',
  'More than one pump: Switch pump': 'ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಪೆಟ್ರೋಲ್ ಬಂಕ್: ಬಂಕ್ ಬದಲಾಯಿಸಿ',
  'Log out': 'ಲಾಗ್ ಔಟ್',
  'Your setup, step by step': 'ನಿಮ್ಮ ಸೆಟಪ್, ಹಂತ ಹಂತವಾಗಿ',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'ಈ ಚಾಟ್‌ನಲ್ಲಿರುವ ಐದು ಸೆಟಪ್ ಹಂತಗಳು: ಕಂಪನಿ, ಬಿಲ್ ವಿಳಾಸ, ಪಾವತಿ, ಲಾಗಿನ್‌ಗಳು, ಶುರು. ಬಿಲ್ ವಿಳಾಸ ಸೇವ್ ಆದ ಮೇಲೆ ಬಿಲ್ ಬರುತ್ತದೆ, ಮತ್ತು ಪಾವತಿಗಾಗಿ ಯಾವುದೂ ಕಾಯುವುದಿಲ್ಲ: ಲಾಗಿನ್ ಹಂತ ತಕ್ಷಣ ತೆರೆಯುತ್ತದೆ. ಮುಂದೆ ಹೋಗಲು ಆಗುತ್ತಿಲ್ಲವೇ? ನಮ್ಮ ತಂಡ ಫೋನ್‌ನಲ್ಲಿ ನಿಮ್ಮೊಂದಿಗೆ ಒಂದು ಹಂತವನ್ನು ತುಂಬುತ್ತದೆ.',
  'You are registered': 'ನೀವು ನೋಂದಣಿ ಆಗಿದ್ದೀರಿ',
  'The strip at the top': 'ಮೇಲಿನ ಪಟ್ಟಿ',
  'Step 1: Company': 'ಹಂತ 1: ಕಂಪನಿ',
  'Step 2: Bill address': 'ಹಂತ 2: ಬಿಲ್ ವಿಳಾಸ',
  'Step 3: Payment': 'ಹಂತ 3: ಪಾವತಿ',
  'Step 4: Logins': 'ಹಂತ 4: ಲಾಗಿನ್‌ಗಳು',
  'Last step: Start': 'ಕೊನೆಯ ಹಂತ: ಶುರು ಮಾಡಿ',
  'If a step waits or you get stuck': 'ಯಾವುದಾದರೂ ಹಂತ ಕಾಯುತ್ತಿದ್ದರೆ ಅಥವಾ ನೀವು ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡರೆ',
  'Credit & DOD: how much to deposit, and by when':
    'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD: ಎಷ್ಟು ಜಮಾ ಮಾಡಬೇಕು, ಮತ್ತು ಯಾವ ದಿನದೊಳಗೆ',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'ಜಮಾ ಮಾಡಬೇಕಾದ ಮೊತ್ತ ಮತ್ತು ಯಾವ ದಿನದೊಳಗೆ: ಇಂದು ಪುಟದಲ್ಲಿರುವ ಬಾಕಿ ಟೈಲ್, ನಂತರ ಮೊತ್ತ, ದಿನಾಂಕ, ಉಳಿದ ದಿನಗಳು ಮತ್ತು ಕ್ರೆಡಿಟ್ ಮಿತಿ ರಿಂಗ್ ಇರುವ ರಿಪೋರ್ಟ್.',
  'How much to deposit, and by when': 'ಎಷ್ಟು ಜಮಾ ಮಾಡಬೇಕು, ಮತ್ತು ಯಾವ ದಿನದೊಳಗೆ',
  'The amount, the date, the days left': 'ಮೊತ್ತ, ದಿನಾಂಕ, ಉಳಿದ ದಿನಗಳು',
  'Your credit limit: used and left': 'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮಿತಿ: ಬಳಸಿದ್ದು ಮತ್ತು ಉಳಿದಿದ್ದು',
  'Nothing to work out': 'ನೀವು ಲೆಕ್ಕ ಮಾಡುವ ಅಗತ್ಯವಿಲ್ಲ',
  'To start: your SDMS login': 'ಶುರು ಮಾಡಲು: ನಿಮ್ಮ SDMS ಲಾಗಿನ್',
  'Ask it like this': 'ಹೀಗೆ ಕೇಳಿ',
  'Daily Sales Report (DSR)': 'ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್ (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್ (DSR): ಇಂದು ಪುಟದ ಮಾರಾಟ ಟೈಲ್, ಆ್ಯಪ್‌ನಲ್ಲಿ ತೆರೆಯುವ ರಿಪೋರ್ಟ್ (ಮಾರಾಟ, ಸ್ಟಾಕ್, ಸ್ವೀಕೃತಿ, ರಿಜಿಸ್ಟರ್‌ನ ಸ್ವಂತ ಟೇಬಲ್), ಚಾಟ್‌ನಲ್ಲಿರುವ ರಿಪೋರ್ಟ್ ಬಟನ್, ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ನೀವು ಏನು ಕೇಳಬಹುದು.',
  'The sales tile on Today': 'ಇಂದು ಪುಟದ ಮಾರಾಟ ಟೈಲ್',
  'The report: sales, stock, received': 'ರಿಪೋರ್ಟ್: ಮಾರಾಟ, ಸ್ಟಾಕ್, ಸ್ವೀಕೃತಿ',
  "The register's own table": 'ರಿಜಿಸ್ಟರ್‌ನ ಸ್ವಂತ ಟೇಬಲ್',
  'The report button in the chat': 'ಚಾಟ್‌ನಲ್ಲಿರುವ ರಿಪೋರ್ಟ್ ಬಟನ್',
  'The team does the rest': 'ಉಳಿದದ್ದನ್ನು ತಂಡ ಮಾಡುತ್ತದೆ',
  'Fuel orders from the chat': 'ಚಾಟ್‌ನಿಂದ ಇಂಧನ ಆರ್ಡರ್‌ಗಳು',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'ಚಾಟ್‌ನಲ್ಲಿ ಟ್ಯಾಂಕರ್ ಲೋಡ್ ಆರ್ಡರ್ ಮಾಡಿ ಮತ್ತು ರದ್ದುಮಾಡಿ: ಯಾವುದು ಕಡಿಮೆ ಇದೆಯೋ ಅದನ್ನು ಮಾತ್ರ ಕೇಳುತ್ತೇವೆ, ಪೂರ್ತಿ ಆರ್ಡರ್ ಅನ್ನು ನಿಮಗೆ ಮತ್ತೆ ಬರೆದು ತೋರಿಸುತ್ತೇವೆ, ಮತ್ತು ನಿಮ್ಮ ಹೌದು ಬರುವ ಮೊದಲು ಏನನ್ನೂ ಇಡುವುದಿಲ್ಲ.',
  'Order in the chat': 'ಚಾಟ್‌ನಲ್ಲಿ ಆರ್ಡರ್',
  'We ask only what is missing': 'ಕೊರತೆ ಇರುವುದನ್ನು ಮಾತ್ರ ಕೇಳುತ್ತೇವೆ',
  'Your own tanker or a hired one': 'ನಿಮ್ಮದೇ ಟ್ಯಾಂಕರ್ ಅಥವಾ ಬಾಡಿಗೆಯದು',
  'The whole order is written back to you': 'ಪೂರ್ಣ ಆರ್ಡರ್ ನಿಮಗೆ ಮತ್ತೆ ಬರೆದು ತೋರಿಸಲಾಗುತ್ತದೆ',
  'Nothing is placed without your yes': 'ನಿಮ್ಮ ಹೌದು ಇಲ್ಲದೆ ಏನನ್ನೂ ಆರ್ಡರ್ ಮಾಡುವುದಿಲ್ಲ',
  'After the yes': 'ಹೌದು ಎಂದ ನಂತರ',
  'When a load is already in': 'ಲೋಡ್ ಈಗಾಗಲೇ ಬಂದಿದ್ದರೆ',
  'The tanker number comes to the chat': 'ಟ್ಯಾಂಕರ್ ನಂಬರ್ ಚಾಟ್‌ಗೆ ಬರುತ್ತದೆ',
  'Cancelling, the same way': 'ರದ್ದು ಮಾಡುವುದೂ ಹೀಗೆಯೇ',
  'If the order is refused': 'ಆರ್ಡರ್ ತಿರಸ್ಕೃತವಾದರೆ',
  'Say it like this': 'ಹೀಗೆ ಹೇಳಿ',
  'Load planner': 'ಲೋಡ್ ಪ್ಲಾನರ್',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಯಾವಾಗ ಆರ್ಡರ್ ಮಾಡಬೇಕು: ಇಂದು ಪುಟದಿಂದ ಮತ್ತು ಚಾಟ್ ಬಟನ್‌ನಿಂದ ಸಿಗುವ ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ರಿಪೋರ್ಟ್, ಇಂದೇ ಆರ್ಡರ್ ಮಾಡಬೇಕೇ, ಯಾವ ಇಂಧನ ಮತ್ತು ಪ್ರತಿ ಕಂಪಾರ್ಟ್‌ಮೆಂಟ್‌ನಲ್ಲಿ ಎಷ್ಟು ಹೋಗುತ್ತದೆ, ಮುಂದಿನ ದಿನಗಳ ಪ್ಲಾನ್, ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳುವುದು.',
  'When to order the next tanker': 'ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಯಾವಾಗ ಆರ್ಡರ್ ಮಾಡಬೇಕು',
  'It goes with the daily sales report': 'ಇದು ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್‌ನೊಂದಿಗೆ ಬರುತ್ತದೆ',
  'The Next tanker button in the chat': 'ಚಾಟ್‌ನಲ್ಲಿರುವ ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಬಟನ್',
  'Which fuel in each compartment': 'ಪ್ರತಿ ಕಂಪಾರ್ಟ್‌ಮೆಂಟ್‌ನಲ್ಲಿ ಯಾವ ಇಂಧನ',
  'The plan for the coming days': 'ಮುಂದಿನ ದಿನಗಳ ಪ್ಲಾನ್',
  'Order by it': 'ಇದರ ಪ್ರಕಾರವೇ ಆರ್ಡರ್ ಮಾಡಿ',
  'Stock in your tanks': 'ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿನ ಸ್ಟಾಕ್',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'ಹೊಸ ಸೇವೆ: ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ಎಷ್ಟು ಇಂಧನ ಇದೆ ಎಂದು ಕೇಳಿ. ಚಾಟ್‌ನಲ್ಲಿ ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್ ಬಟನ್, ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ನ ಇಂಧನ ಮತ್ತು ನೀರಿನ ರಿಪೋರ್ಟ್, ರೀಡಿಂಗ್ ತೆಗೆದ ಸಮಯ, ಮತ್ತು ಮಾಲೀಕ ಹಾಗೂ ಮ್ಯಾನೇಜರ್ ಇಬ್ಬರೂ ಕೇಳಬಹುದು.',
  'New: stock in your tanks': 'ಹೊಸದು: ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿನ ಸ್ಟಾಕ್',
  'Ask in your own words': 'ನಿಮ್ಮದೇ ಮಾತಿನಲ್ಲಿ ಕೇಳಿ',
  'Each tank, the water and the total': 'ಪ್ರತಿ ಟ್ಯಾಂಕ್, ನೀರು ಮತ್ತು ಒಟ್ಟು',
  'The time of the reading': 'ರೀಡಿಂಗ್ ಸಮಯ',
  'Owners and the manager': 'ಮಾಲೀಕರು ಮತ್ತು ಮ್ಯಾನೇಜರ್',
  'RO supply status': 'RO ಸರಬರಾಜು ಸ್ಥಿತಿ',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಸರಬರಾಜು ತೆರೆದಿದೆಯೇ: Today ನಲ್ಲಿ ಪರಿಶೀಲನೆ ಬೇಕು ಕಾರ್ಡ್, ಸ್ಥಿತಿ ಮತ್ತು ಗೇಟ್ ಇರುವ ರಿಪೋರ್ಟ್, ಬಾಕಿ ಇರುವುದು ಮತ್ತು ಮಾಡಬೇಕಾದ್ದು, ಸರಿ ಇರುವುದಕ್ಕೆ ಟಿಕ್, ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳುವುದು.',
  'It goes with the tank water checks': 'ಇದು ಟ್ಯಾಂಕ್ ನೀರಿನ ಪರಿಶೀಲನೆಗಳೊಂದಿಗೆ ಬರುತ್ತದೆ',
  'The report: the state at the top': 'ರಿಪೋರ್ಟ್: ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸ್ಥಿತಿ',
  'What is pending and what to do': 'ಬಾಕಿ ಇರುವುದು ಮತ್ತು ಮಾಡಬೇಕಾದ್ದು',
  'What is fine has a tick': 'ಸರಿ ಇರುವುದಕ್ಕೆ ಟಿಕ್ ಇರುತ್ತದೆ',
  'Tank water checks': 'ಟ್ಯಾಂಕ್ ನೀರಿನ ಪರಿಶೀಲನೆಗಳು',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'ಟ್ಯಾಂಕ್ ನೀರಿನ ಪರಿಶೀಲನೆ: ಪ್ರತಿ ಪರಿಶೀಲನೆಗೂ ತನ್ನದೇ ಸಮಯ ಇದೆ ಮತ್ತು ನಮ್ಮ ತಂಡ ಅದನ್ನು ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಸಲ್ಲಿಸುತ್ತದೆ; ಇಂದು ಪುಟದಲ್ಲಿರುವ ನೀರಿನ ಟೈಲ್, ಇಡೀ ದಿನದ ರಿಪೋರ್ಟ್ (ದಾಖಲಾಗಿದ್ದು ಅಥವಾ ತಪ್ಪಿದ್ದು), ಪೋರ್ಟಲ್ ಲಾಗಿನ್, ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳುವುದು.',
  'Every check has its own time': 'ಪ್ರತಿ ಪರಿಶೀಲನೆಗೂ ತನ್ನದೇ ಸಮಯ ಇದೆ',
  'Our team files it on time': 'ನಮ್ಮ ತಂಡ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಸಲ್ಲಿಸುತ್ತದೆ',
  'The water tile on Today': 'Today ನಲ್ಲಿ ನೀರಿನ ಟೈಲ್',
  "The report: the day's record": 'ರಿಪೋರ್ಟ್: ದಿನದ ದಾಖಲೆ',
  'What it needs: the SDMS login': 'ಇದಕ್ಕೆ ಬೇಕಾಗಿರುವುದು: SDMS ಲಾಗಿನ್',
  'Reading your stock variation sheet': 'ನಿಮ್ಮ ಸ್ಟಾಕ್ ವೇರಿಯೇಶನ್ ಶೀಟ್ ಓದುವುದು',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'ದಿನದ ರಿಪೋರ್ಟ್‌ನ ಜೊತೆ ಬರುವ ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ರಿಪೋರ್ಟ್ ಓದುವುದು: ಯಾವ ಇಂಧನ ಕಡಿಮೆ ಇದೆ ಅಥವಾ ಸರಿ ಇದೆ, ಅನುಮತಿ ಇರುವ ಮಿತಿಯ ಪಟ್ಟಿ ಮತ್ತು ನೀವು ಎಲ್ಲಿದ್ದೀರಿ, ಮೈನಸ್ ಮತ್ತು ಪ್ಲಸ್, ಮತ್ತು ಮಿತಿಯ ಹೊರಗೆ ಇದ್ದಾಗ ಏನು ಮಾಡಬೇಕು.',
  'The stock difference report': 'ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ ರಿಪೋರ್ಟ್',
  'On top: which fuel, and the mark': 'ಮೇಲ್ಭಾಗದಲ್ಲಿ: ಯಾವ ಇಂಧನ, ಮತ್ತು ಗುರುತು',
  'The bar: the permitted band and where you are': 'ಪಟ್ಟಿ: ಅನುಮತಿ ಇರುವ ಮಿತಿ ಮತ್ತು ನೀವು ಎಲ್ಲಿದ್ದೀರಿ',
  'Minus is short, plus is over': 'ಮೈನಸ್ ಎಂದರೆ ಕಡಿಮೆ, ಪ್ಲಸ್ ಎಂದರೆ ಹೆಚ್ಚು',
  'What to do when it is outside the limit': 'ಮಿತಿಯ ಹೊರಗೆ ಇದ್ದಾಗ ಏನು ಮಾಡಬೇಕು',
  'Tell the team in the chat': 'ಚಾಟ್‌ನಲ್ಲಿ ತಂಡಕ್ಕೆ ತಿಳಿಸಿ',
  'Do not stay quiet': 'ಸುಮ್ಮನೆ ಇರಬೇಡಿ',
  'What MDG does for your pump': 'MDG ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಏನು ಮಾಡುತ್ತದೆ',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG ತಂಡ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗಾಗಿ ಪ್ರತಿದಿನ ಮಾಡುವ ಕೆಲಸ, ಒಂದೇ ನೋಟದಲ್ಲಿ: ಮಾರಾಟ ರಿಪೋರ್ಟ್ ಮತ್ತು ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ, ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD, ನೀರಿನ ಪರಿಶೀಲನೆ, ಟ್ಯಾಂಕರ್‌ಗಳು, ಪೂರೈಕೆ, ದಾಖಲೆಗಳು ಮತ್ತು ಲೈಸೆನ್ಸ್ ರಿಮೈಂಡರ್‌ಗಳು, Kavach ಪರಿಶೀಲನೆಗಳು. ಎಲ್ಲವೂ ಇಂದು ಪುಟ, ರಿಪೋರ್ಟ್‌ಗಳ ಬಟನ್ ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ಇರುತ್ತದೆ.',
  "MDG's team does the daily work": 'MDG ತಂಡ ದೈನಂದಿನ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
  'Everything comes to you': 'ಎಲ್ಲವೂ ನಿಮಗೆ ಬರುತ್ತದೆ',
  'The sales report and the stock difference': 'ಮಾರಾಟ ರಿಪೋರ್ಟ್ ಮತ್ತು ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸ',
  'Water checks, on time': 'ನೀರಿನ ಪರಿಶೀಲನೆ, ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ',
  'Tankers: the plan and the density': 'ಟ್ಯಾಂಕರ್‌ಗಳು: ಪ್ಲಾನ್ ಮತ್ತು ಸಾಂದ್ರತೆ',
  'Whether supply is open': 'ಸರಬರಾಜು ತೆರೆದಿದೆಯೇ',
  'Papers, licences and Kavach': 'ದಾಖಲೆಗಳು, ಪರವಾನಗಿಗಳು ಮತ್ತು Kavach',
  'Ask anything': 'ಏನು ಬೇಕಾದರೂ ಕೇಳಿ',
  "What's new in the app": 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಹೊಸದೇನಿದೆ',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ಆ್ಯಪ್ ಈಗ Today ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ: ನಿಮ್ಮ ಕೆಲಸ, ಪರಿಶೀಲನೆ ಬೇಕಾದವು, ಇಂದಿನ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್. ರಿಪೋರ್ಟ್ ಅನ್ನು ಆ್ಯಪ್ ಒಳಗೇ ತೆರೆಯುವ ರಿಪೋರ್ಟ್ ಬಟನ್ ಚಾಟ್‌ನಲ್ಲಿ, Share ಮತ್ತು Close, ಮತ್ತು ಕೆಳಗಿನ ಮೂರು ಟ್ಯಾಬ್‌ಗಳು: Today, Chats, Reports.',
  'Your work, one at a time': 'ನಿಮ್ಮ ಕೆಲಸ, ಒಂದೊಂದಾಗಿ',
  'Needs a look': 'ಪರಿಶೀಲನೆ ಬೇಕು',
  'Your pump today': 'ಇಂದಿನ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್',
  'The sales report table': 'ಮಾರಾಟ ರಿಪೋರ್ಟ್ ಟೇಬಲ್',
  'The three tabs': 'ಮೂರು ಟ್ಯಾಬ್‌ಗಳು',
  'The letterhead for the letter of authorization': 'ಅಧಿಕಾರ ಪತ್ರದ ಲೆಟರ್‌ಹೆಡ್',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'ಪ್ರತಿ ವರ್ಕ್ ಪರ್ಮಿಟ್‌ನ ಜೊತೆ ಬರುವ ಅಧಿಕಾರ ಪತ್ರವನ್ನು MDG ಬರೆದು ಸಲ್ಲಿಸುತ್ತದೆ; ನೀವು ಯಾವುದಕ್ಕೂ ಸಹಿ ಹಾಕುವುದಿಲ್ಲ. ಮೊದಲ ಬಾರಿ ಲೆಟರ್‌ಹೆಡ್ ಆರಿಸಿ: ನಿಮ್ಮದೇ ಖಾಲಿ ಹಾಳೆಯ ಫೋಟೋ, ಅಥವಾ MDG ಯ ಸ್ವಂತ ಲೆಟರ್‌ಹೆಡ್. ನೀವು ಒಂದೇ ಬಾರಿ ಆರಿಸುತ್ತೀರಿ.',
  'MDG writes the letter, you sign nothing': 'MDG ಪತ್ರ ಬರೆಯುತ್ತದೆ, ನೀವು ಏನನ್ನೂ ಸಹಿ ಮಾಡುವುದಿಲ್ಲ',
  'Choose the letterhead, once': 'ಲೆಟರ್‌ಹೆಡ್ ಆರಿಸಿ, ಒಮ್ಮೆ ಮಾತ್ರ',
  'A photo of your own letterhead': 'ನಿಮ್ಮದೇ ಲೆಟರ್‌ಹೆಡ್‌ನ ಫೋಟೋ',
  "MDG's letterhead": 'MDG ಯ ಲೆಟರ್‌ಹೆಡ್',
  'You choose only once': 'ನೀವು ಒಮ್ಮೆ ಮಾತ್ರ ಆರಿಸುತ್ತೀರಿ',
  'The fee for Kavach Shuruaat has been removed':
    'Kavach Shuruaat ಗಾಗಿ ಇದ್ದ ಶುಲ್ಕವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  'This outlet is not active any more.': 'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಈಗ ಸಕ್ರಿಯವಾಗಿಲ್ಲ.',
  'This account is no longer active.': 'ಈ ಖಾತೆ ಇನ್ನು ಸಕ್ರಿಯವಾಗಿಲ್ಲ.',
  'That report just changed. Try again.': 'ಆ ರಿಪೋರ್ಟ್ ಈಗಷ್ಟೇ ಬದಲಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'ಈಗ ತುಂಬಲು ಏನೂ ಇಲ್ಲ: ತಿಂಗಳು ಬದಲಾಗಿದೆ ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತ ಇಡೀ ತಿಂಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1ನೇ ತಾರೀಖಿನಿಂದ {days}ನೇ ತಾರೀಖಿನವರೆಗೆ ಮಾರಾಟವಾದ ಲೀಟರ್‌ಗಳನ್ನು 0 ರಿಂದ {max} ರೊಳಗಿನ ಸಂಖ್ಯೆಯಾಗಿ ಕೊಡಿ.',
  'The figure could not be saved to the DSR settings.':
    'ಈ ಅಂಕಿಯನ್ನು DSR ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲು ಆಗಲಿಲ್ಲ.',
  'That DU has nothing pending any more.': 'ಆ DU ಗೆ ಇನ್ನು ಯಾವುದೂ ಬಾಕಿ ಇಲ್ಲ.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'ಅದನ್ನು ಈಗ IndianOil ಗೆ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ. ಒಂದು ನಿಮಿಷ ಕಾಯಿರಿ.',
  'There is no DU OTP acknowledgement pending.': 'DU OTP ಸ್ವೀಕೃತಿ ಯಾವುದೂ ಬಾಕಿ ಇಲ್ಲ.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ನಮ್ಮ ಬಳಿ ಇನ್ನೂ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಪ್ರಮಾಣಪತ್ರ ಇಲ್ಲ. ಅದನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ eMaaptaul ನಿಂದ ತೆಗೆದುಕೊಳ್ಳಿ.',
  'Something is still missing. Fill every step first.':
    'ಇನ್ನೂ ಏನೋ ಬಾಕಿ ಇದೆ. ಮೊದಲು ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ತುಂಬಿ.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'ಈವೆಂಟ್ {id} ರ OTP ದಿನಾಂಕವನ್ನು ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಲು ಆಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ದಿನಾಂಕ ಗೊತ್ತಿಲ್ಲ. MDG ತಂಡ ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
  'That file was not uploaded for this outlet. Upload it again.':
    'ಆ ಫೈಲ್ ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ. ಮತ್ತೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  'The upload did not arrive. Upload the file again.':
    'ಅಪ್‌ಲೋಡ್ ತಲುಪಲಿಲ್ಲ. ಫೈಲ್ ಅನ್ನು ಮತ್ತೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ DU OTP ಸ್ವೀಕೃತಿ ಸೇವೆ ಜೋಡಿಸಿಲ್ಲ.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ DU OTP ಸ್ವೀಕೃತಿ ಸೇವೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ಡ್ರಿಲ್ ಅನ್ನು ಇಂದು ಅಥವಾ ನಿನ್ನೆಗೆ ಮಾತ್ರ ದಾಖಲಿಸಬಹುದು. ದಿನವನ್ನು ಮತ್ತೆ ಆಯ್ಕೆಮಾಡಿ.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'ಇಂದಿನ ಡ್ರಿಲ್ ಅನ್ನು ದಾಖಲಿಸಲು ಇನ್ನೂ ಬೇಗ. ನಿನ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಬೆಳಗ್ಗೆ 10 ಗಂಟೆಯ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'ಆ ಫೋಟೋ 5 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ, IndianOil ನ ಪೇಜ್ ಅದನ್ನು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ. ಚಿಕ್ಕದನ್ನು ಕಳುಹಿಸಿ.',
  'That file is not a picture. Send a photo of the drill.':
    'ಆ ಫೈಲ್ ಚಿತ್ರ ಅಲ್ಲ. ಡ್ರಿಲ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ಆ ಫೈಲ್ JPEG, PNG ಅಥವಾ WebP ಚಿತ್ರ ಅಲ್ಲ. ಡ್ರಿಲ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'A mock drill report is already open for this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಈಗಾಗಲೇ ತೆರೆದಿದೆ.',
  'There is no mock drill report open. Start one first.':
    'ಯಾವುದೇ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ತೆರೆದಿಲ್ಲ. ಮೊದಲು ಒಂದನ್ನು ಶುರು ಮಾಡಿ.',
  'There is no mock drill report open.': 'ಯಾವುದೇ ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ತೆರೆದಿಲ್ಲ.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'ಅದನ್ನು ಈಗ IndianOil ನ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ. ಒಂದು ನಿಮಿಷ ಕಾಯಿರಿ.',
  'That report has already been sent. It cannot be changed now.':
    'ಆ ರಿಪೋರ್ಟ್ ಈಗಾಗಲೇ ಕಳುಹಿಸಲಾಗಿದೆ. ಅದನ್ನು ಈಗ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil ನಲ್ಲಿ ಫೀಲ್ಡ್ ಆಫೀಸರ್ ಅವರ ಅನುಮೋದನೆಗಾಗಿ ಒಂದು ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್ ಈಗಾಗಲೇ ಕಾಯುತ್ತಿದೆ, ಆದ್ದರಿಂದ ಇನ್ನೊಂದನ್ನು ಈಗ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನಾವು ಮತ್ತೆ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ; ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
  'The mock drill service is not switched on for this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಮಾಕ್ ಡ್ರಿಲ್ ಸೇವೆ ಆನ್ ಆಗಿಲ್ಲ.',
  'The mock drill service is not attached to this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಮಾಕ್ ಡ್ರಿಲ್ ಸೇವೆ ಜೋಡಿಸಿಲ್ಲ.',
  'The mock drill service is paused for this outlet.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಮಾಕ್ ಡ್ರಿಲ್ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಇನ್ನೂ ಯಾವುದೇ ಮಾಕ್ ಡ್ರಿಲ್ ಅನುಮೋದನೆ ಆಗಿಲ್ಲ. ಹೊಸದನ್ನು ಶುರು ಮಾಡಿ.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'ಈ ರಿಪೋರ್ಟ್ ಕೊನೆಯ ಡ್ರಿಲ್ ಅನ್ನೇ ಮತ್ತೆ ಬಳಸುತ್ತದೆ. ಬೇರೆ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಆರಿಸಲು “ಹೊಸ ರೀತಿಯ ಡ್ರಿಲ್” ಆಯ್ಕೆಮಾಡಿ.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'ಈ ರಿಪೋರ್ಟ್ ಕೊನೆಯ ಡ್ರಿಲ್‌ನ ಫೋಟೋಗಳನ್ನೇ ಮತ್ತೆ ಬಳಸುತ್ತದೆ. ಹೊಸವನ್ನು ಕಳುಹಿಸಲು “ಹೊಸ ರೀತಿಯ ಡ್ರಿಲ್” ಆಯ್ಕೆಮಾಡಿ.',
  'Pick which emergency you practised first.':
    'ಮೊದಲು ನೀವು ಯಾವ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಅಭ್ಯಾಸ ಮಾಡಿದ್ದೀರಿ ಎಂದು ಆರಿಸಿ.',
  'Send both photos of the drill first ({n} are needed).':
    'ಮೊದಲು ಡ್ರಿಲ್‌ನ ಎರಡೂ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ ({n} ಬೇಕು).',
  'Say which day you did the drill first (today or yesterday).':
    'ಮೊದಲು ಯಾವ ದಿನ ಡ್ರಿಲ್ ಮಾಡಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ (ಇಂದು ಅಥವಾ ನಿನ್ನೆ).',
  'The scenario and both photos are needed first.': 'ಮೊದಲು ಸನ್ನಿವೇಶ ಮತ್ತು ಎರಡೂ ಫೋಟೋಗಳು ಬೇಕು.',
  'The approved drill is gone. Start a new one.':
    'ಅನುಮೋದನೆ ಆದ ಡ್ರಿಲ್ ಇಲ್ಲವಾಗಿದೆ. ಹೊಸದನ್ನು ಶುರು ಮಾಡಿ.',
  'There is no step before this one.': 'ಇದಕ್ಕಿಂತ ಮೊದಲಿನ ಹಂತ ಇಲ್ಲ.',
  'That work permit is not here': 'ಆ ವರ್ಕ್ ಪರ್ಮಿಟ್ ಇಲ್ಲಿ ಇಲ್ಲ',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG ಈಗ ಈ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ವರ್ಕ್ ಪರ್ಮಿಟ್‌ಗಳನ್ನು ನೀಡಲು ಸಾಧ್ಯವಿಲ್ಲ (ಸೇವೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ ಅಥವಾ SDMS ಲಾಗಿನ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ). ದಯವಿಟ್ಟು SDMS ನಲ್ಲಿ ನೀವೇ ನೀಡಿ, ಅಥವಾ ಈ ಚಾಟ್‌ನಲ್ಲಿ MDG ತಂಡವನ್ನು ಕೇಳಿ.',
  'Finish the permit you are already filling in first.':
    'ಮೊದಲು ನೀವು ಈಗಾಗಲೇ ತುಂಬುತ್ತಿರುವ ಪರ್ಮಿಟ್ ಅನ್ನು ಮುಗಿಸಿ.',
  'That answer did not work. Please try again.':
    'ಆ ಉತ್ತರ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  'No such file': 'ಅಂತಹ ಫೈಲ್ ಇಲ್ಲ',
  'No such complaint': 'ಅಂತಹ ದೂರು ಇಲ್ಲ',
  'Tell me what is still wrong': 'ಇನ್ನೂ ಏನು ತಪ್ಪಾಗಿದೆ ಎಂದು ನನಗೆ ಹೇಳಿ',
  'Pick one': 'ಒಂದನ್ನು ಆರಿಸಿ',
  'That does not fit the question': 'ಅದು ಪ್ರಶ್ನೆಗೆ ಹೊಂದುವುದಿಲ್ಲ',
  'Pick one of the buttons': 'ಬಟನ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ',
  'That is not in the summary': 'ಅದು ಸಾರಾಂಶದಲ್ಲಿ ಇಲ್ಲ',
  'It is not on the portal yet': 'ಅದು ಇನ್ನೂ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇಲ್ಲ',
  'I could not read that day': 'ಆ ದಿನವನ್ನು ನನಗೆ ಓದಲು ಆಗಲಿಲ್ಲ',
  'That day has not come yet': 'ಆ ದಿನ ಇನ್ನೂ ಬಂದಿಲ್ಲ',
  '"{name}" cannot be left empty. Pick an answer.':
    '"{name}" ಅನ್ನು ಖಾಲಿ ಬಿಡುವಂತಿಲ್ಲ. ಒಂದು ಉತ್ತರ ಆಯ್ಕೆಮಾಡಿ.',
  '"{name}" — pick a state from the list.': '"{name}" — ಪಟ್ಟಿಯಿಂದ ಒಂದು ರಾಜ್ಯವನ್ನು ಆರಿಸಿ.',
  '"{name}" — pick one of the choices.': '"{name}" — ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ.',
  '"{name}" — write an answer.': '"{name}" — ಒಂದು ಉತ್ತರ ಬರೆಯಿರಿ.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — ದಯವಿಟ್ಟು {max} ಅಕ್ಷರಗಳು ಅಥವಾ ಕಡಿಮೆ ಇರಲಿ.',
  '"{name}" — write a number.': '"{name}" — ಒಂದು ಸಂಖ್ಯೆ ಬರೆಯಿರಿ.',
  '"{name}" — the number cannot be less than {min}.': '"{name}" — ಸಂಖ್ಯೆ {min} ಗಿಂತ ಕಡಿಮೆ ಇರಬಾರದು.',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — ಸಂಖ್ಯೆ {max} ಗಿಂತ ಹೆಚ್ಚು ಇರಬಾರದು.',
  '"{name}" — answer yes or no.': '"{name}" — ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಉತ್ತರಿಸಿ.',
  '"{name}" — pick a real date.': '"{name}" — ಸರಿಯಾದ ದಿನಾಂಕ ಆರಿಸಿ.',
  '"{name}" cannot be answered here.': '"{name}" ಗೆ ಇಲ್ಲಿ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  'One of these questions is not on the form any more. Please open the form again.':
    'ಈ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದು ಇನ್ನು ಫಾರ್ಮ್‌ನಲ್ಲಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಫಾರ್ಮ್ ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ.',
  'DTO trade licence': 'DTO ವ್ಯಾಪಾರ ಪರವಾನಗಿ',
  'Electrical audit compliance': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಅನುಸರಣೆ',
  'Density register page': 'ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟ',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'ಆ ದಿನದ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟದ ಒಂದು ಸಮತಟ್ಟಾದ ಫೋಟೋ, ದಿನಾಂಕ ಮತ್ತು ಪ್ರತಿ ಸಾಲು ಓದಲು ಸ್ಪಷ್ಟವಾಗಿರಬೇಕು.',
  'Send this register page?': 'ಈ ರಿಜಿಸ್ಟರ್ ಪುಟವನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'Fire NOC': 'ಫೈರ್ NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'ಫೈರ್ NOC ಯ ಪ್ರತಿ ಪುಟ, ಅದು ಯಾವ ದಿನಾಂಕದವರೆಗೆ ಮಾನ್ಯವಾಗಿದೆ ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಸಿಗುವಂತಿರಬೇಕು.',
  'Send your fire NOC?': 'ನಿಮ್ಮ ಫೈರ್ NOC ಕಳುಹಿಸಬೇಕೇ?',
  'A document MDG asked for': 'MDG ಕೇಳಿದ ಒಂದು ದಾಖಲೆ',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG ಹೆಸರಿಸಿದ ಪೂರ್ತಿ ಕಾಗದವನ್ನು ಸಮತಟ್ಟಾಗಿ, ಒಳ್ಳೆಯ ಬೆಳಕಿನಲ್ಲಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
  'Send this document?': 'ಈ ದಾಖಲೆಯನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'Explosive (PESO) licence': 'ಸ್ಫೋಟಕ (PESO) ಪರವಾನಗಿ',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO ಪರವಾನಗಿಯ ಪ್ರತಿ ಪುಟ, ಅದು ಯಾವ ದಿನಾಂಕದವರೆಗೆ ಇದೆ ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಸಿಗುವಂತಿರಬೇಕು.',
  'Send your explosive licence?': 'ನಿಮ್ಮ ಸ್ಫೋಟಕ ಪರವಾನಗಿಯನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'ಪೂರ್ತಿ ವ್ಯಾಪಾರ ಪರವಾನಗಿ, ಅದು ಯಾವ ದಿನಾಂಕದವರೆಗೆ ಇದೆ ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಸಿಗುವಂತಿರಬೇಕು.',
  'Send your trade licence?': 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಪರವಾನಗಿಯನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'Weights & Measures licence': 'ತೂಕ ಮತ್ತು ಅಳತೆ ಪರವಾನಗಿ',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'ಪೂರ್ತಿ W&M ಪರವಾನಗಿ, ಅದು ಯಾವ ದಿನಾಂಕದವರೆಗೆ ಮಾನ್ಯವಾಗಿದೆ ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಸಿಗುವಂತಿರಬೇಕು.',
  'Send your Weights & Measures licence?': 'ನಿಮ್ಮ ತೂಕ ಮತ್ತು ಅಳತೆ ಪರವಾನಗಿಯನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'Signed calibration claim letter': 'ಸಹಿ ಮಾಡಿದ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಕ್ಲೈಮ್ ಪತ್ರ',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG ಕಳುಹಿಸಿದ ಪತ್ರ, ಮಾಲೀಕರು ಪ್ರಿಂಟ್ ಮಾಡಿ, ಸಹಿ ಹಾಕಿ, ಸೀಲ್ ಹಾಕಿದ್ದು, ಪೂರ್ತಿ ಪುಟ ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಸಿಗುವಂತಿರಬೇಕು.',
  'Send the signed letter?': 'ಸಹಿ ಮಾಡಿದ ಪತ್ರವನ್ನು ಕಳುಹಿಸಬೇಕೇ?',
  'Happy Independence Day': 'ಸ್ವಾತಂತ್ರ್ಯ ದಿನದ ಶುಭಾಶಯಗಳು',
  'Happy Republic Day': 'ಗಣರಾಜ್ಯ ದಿನದ ಶುಭಾಶಯಗಳು',
  'Happy Diwali': 'ದೀಪಾವಳಿಯ ಶುಭಾಶಯಗಳು',
  'Happy Holi': 'ಹೋಳಿಯ ಶುಭಾಶಯಗಳು',
  'Happy New Year': 'ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು',
  "Update today's DSR (before 10 am)": 'ಇಂದಿನ DSR ಅಪ್‌ಡೇಟ್ ಮಾಡಿ (ಬೆಳಿಗ್ಗೆ 10 ರ ಮೊದಲು)',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'ಬೆಳಿಗ್ಗೆ 10 ರ ಮೊದಲು ನಿನ್ನೆಯ ಅಂಕಿಅಂಶಗಳನ್ನು DSR ಪುಸ್ತಕಕ್ಕೆ ಬರೆಯಿರಿ. ಪೂರ್ತಿ ಪುಟದ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Update density book (before 10 am)': 'ಸಾಂದ್ರತೆ ಪುಸ್ತಕ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ (ಬೆಳಿಗ್ಗೆ 10 ರ ಮೊದಲು)',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'ನೀವು ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಕಳುಹಿಸುವ ಸಾಂದ್ರತೆ ರಿಜಿಸ್ಟರ್ ಪುಟದಿಂದ ನಾವು ಇದನ್ನು ಓದುತ್ತೇವೆ. ಬೇರೇನೂ ಕಳುಹಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.',
  'Update stock board (by 10 am)': 'ಸ್ಟಾಕ್ ಬೋರ್ಡ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ (ಬೆಳಿಗ್ಗೆ 10 ರೊಳಗೆ)',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'ಬೆಳಗಿನ ಸ್ಟಾಕ್ ಅನ್ನು ಬೋರ್ಡ್ ಮೇಲೆ ಬರೆಯಿರಿ. ಫೋಟೋದಲ್ಲಿ ಪೂರ್ತಿ ಬೋರ್ಡ್ ಮತ್ತು ಇಂದಿನ ದಿನಾಂಕ ಕಾಣಬೇಕು.',
  'Fill toilet inspection sheet': 'ಶೌಚಾಲಯ ತಪಾಸಣೆ ಶೀಟ್ ತುಂಬಿ',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'ಶೀಟ್ ಪ್ರಿಂಟ್ ಮಾಡಿ, ಪ್ರತಿ ಸಮಯದ ಸ್ಲಾಟ್ ತುಂಬಿ, ಸಹಿ ಹಾಕಿ. ಎಲ್ಲ ಸಾಲುಗಳು ಮತ್ತು ಸಹಿ ಕಾಣುವ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Fill bathroom display sheet outside': 'ಹೊರಗೆ ಬಾತ್‌ರೂಮ್ ಡಿಸ್‌ಪ್ಲೇ ಶೀಟ್ ತುಂಬಿ',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'ಶೀಟ್ ಪ್ರಿಂಟ್ ಮಾಡಿ, ಬಾತ್‌ರೂಮ್ ಬಾಗಿಲಿಗೆ ಹಚ್ಚಿ ತುಂಬಿ. ಬಾಗಿಲು ಕಾಣುವ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Display PESO licence number': 'PESO ಪರವಾನಗಿ ಸಂಖ್ಯೆ ಪ್ರದರ್ಶಿಸಿ',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO ಪರವಾನಗಿ ಸಂಖ್ಯೆಯನ್ನು ಗ್ರಾಹಕರಿಗೆ ಕಾಣುವ ಜಾಗದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಬೇಕು. ಫೋಟೋದಲ್ಲಿ ಸಂಖ್ಯೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಬೇಕು.',
  'Display emergency number outside': 'ಹೊರಗೆ ತುರ್ತು ಸಂಖ್ಯೆ ಪ್ರದರ್ಶಿಸಿ',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'ತುರ್ತು ಸಂಖ್ಯೆಗಳ ಪೋಸ್ಟರ್ ಪ್ರಿಂಟ್ ಮಾಡಿ ಹೊರಗೆ ಹಚ್ಚಿ. ಗೋಡೆಯ ಮೇಲೆ ಹಚ್ಚಿರುವ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Keep first-aid box stocked': 'ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಸಾಮಗ್ರಿ ತುಂಬಿರಲಿ',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'ಪೆಟ್ಟಿಗೆ ತೆರೆದು ಒಳಗಿರುವ ಎಲ್ಲವನ್ನೂ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಔಷಧಿಗಳು ಅವಧಿ ಮುಗಿಯದಿರಬೇಕು.',
  'Keep complaint book ready': 'ದೂರು ಪುಸ್ತಕ ಸಿದ್ಧವಾಗಿಡಿ',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'ದೂರು ಪುಸ್ತಕ ಕೌಂಟರ್‌ನಲ್ಲಿ ಇರಬೇಕು. ಫೋಟೋದಲ್ಲಿ ಪುಸ್ತಕ ಮೊದಲ ಪುಟದಲ್ಲಿ ತೆರೆದಿದ್ದು, ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಹೆಸರು ಕಾಣಬೇಕು.',
  'Keep stock variation within limit': 'ಸ್ಟಾಕ್ ವ್ಯತ್ಯಾಸವನ್ನು ಮಿತಿಯೊಳಗೆ ಇಡಿ',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'ಇದನ್ನು ನಾವು ಆ ದಿನದ DSR ನಿಂದ ಓದುತ್ತೇವೆ. ಪ್ರತಿ ಉತ್ಪನ್ನವೂ ಅನುಮತಿಸಿದ ವ್ಯತ್ಯಾಸದ ಮಿತಿಯೊಳಗೆ ಇರಬೇಕು.',
  'Keep DTO trade licence valid': 'DTO ವ್ಯಾಪಾರ ಪರವಾನಗಿಯನ್ನು ಮಾನ್ಯವಾಗಿಡಿ',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'ಅವಧಿ ಮುಗಿಯುವ ದಿನಾಂಕವನ್ನು ನಾವು ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ದಾಖಲೆಗಳಿಂದ ಓದುತ್ತೇವೆ. ಅದನ್ನು ನವೀಕರಿಸಿ ಮತ್ತು ದಿನಾಂಕವನ್ನು ತುಂಬಿಡಿ.',
  'Keep weights & measures certificate valid': 'ತೂಕ ಮತ್ತು ಅಳತೆ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಮಾನ್ಯವಾಗಿಡಿ',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'ಮಾನ್ಯವಾಗಿರುವ ಕೊನೆಯ ದಿನಾಂಕವನ್ನು ನಾವು ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ದಾಖಲೆಗಳಿಂದ ಓದುತ್ತೇವೆ. ಅದನ್ನು ನವೀಕರಿಸಿ ಮತ್ತು ದಿನಾಂಕವನ್ನು ತುಂಬಿಡಿ.',
  'Upload TDS certificate to IOCL portal': 'TDS ಪ್ರಮಾಣಪತ್ರವನ್ನು IOCL ಪೋರ್ಟಲ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS ಪ್ರಮಾಣಪತ್ರವನ್ನು IOCL ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ ಎಂದು ತೋರಿಸುವ ಪೋರ್ಟಲ್ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'File subsidy & claim in SDMS': 'SDMS ನಲ್ಲಿ ಸಬ್ಸಿಡಿ ಮತ್ತು ಕ್ಲೈಮ್ ಸಲ್ಲಿಸಿ',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'ನೀವು SDMS ನಲ್ಲಿ ಸಬ್ಸಿಡಿ ಅಥವಾ ಕ್ಲೈಮ್ ಸಲ್ಲಿಸಿದಾಗ, ಅದು ಸಲ್ಲಿಕೆಯಾಗಿದೆ ಎಂದು ತೋರಿಸುವ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Service the air compressor': 'ಏರ್ ಕಂಪ್ರೆಸರ್ ಸರ್ವೀಸ್ ಮಾಡಿಸಿ',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'ಸರ್ವೀಸ್ ಸ್ಲಿಪ್‌ನ ಫೋಟೋ ಅಥವಾ ಸರ್ವೀಸ್ ಸ್ಟಿಕ್ಕರ್ ಇರುವ ಕಂಪ್ರೆಸರ್‌ನ ಫೋಟೋ ಕಳುಹಿಸಿ. ದಿನಾಂಕ ಓದಲು ಸಿಗಬೇಕು.',
  'Clean the underground tank chamber': 'ಭೂಗತ ಟ್ಯಾಂಕ್ ಚೇಂಬರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'ಟ್ಯಾಂಕ್ ಚೇಂಬರ್ ಮುಚ್ಚಳ ತೆರೆದು ಒಳಗಿನ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಅದು ಸ್ವಚ್ಛವಾಗಿಯೂ ಒಣಗಿಯೂ ಇರಬೇಕು.',
  'Clean the water cooler area': 'ವಾಟರ್ ಕೂಲರ್ ಜಾಗವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Photograph the water cooler and the floor around it after cleaning.':
    'ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ವಾಟರ್ ಕೂಲರ್ ಮತ್ತು ಅದರ ಸುತ್ತಲಿನ ನೆಲದ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
  'Clean the solar panels': 'ಸೋಲಾರ್ ಪ್ಯಾನಲ್‌ಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ಸೋಲಾರ್ ಪ್ಯಾನಲ್‌ಗಳ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಅವುಗಳ ಮೇಲೆ ಧೂಳು ಅಥವಾ ಹಕ್ಕಿ ಹಿಕ್ಕೆ ಇರಬಾರದು.',
  'Display Servo neatly on island': 'ದ್ವೀಪದ ಮೇಲೆ Servo ಅನ್ನು ಚೆನ್ನಾಗಿ ಜೋಡಿಸಿ',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'ದ್ವೀಪದ ಮೇಲೆ Servo ಆಯಿಲ್‌ಗಳನ್ನು ಚೆನ್ನಾಗಿ ಜೋಡಿಸಿ. ಫೋಟೋದಲ್ಲಿ ಪೂರ್ತಿ ಡಿಸ್‌ಪ್ಲೇ ಕಾಣಬೇಕು.',
  'Register equipment complaint': 'ಉಪಕರಣದ ದೂರು ದಾಖಲಿಸಿ',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'ಯಂತ್ರ, ಡಿಸ್ಪೆನ್ಸರ್ ಅಥವಾ ಪೈಪ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಮಸ್ಯೆ ಇದ್ದಾಗ, ನೀವು ದಾಖಲಿಸಿದ ದೂರಿನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Store product samples correctly': 'ಉತ್ಪನ್ನದ ಮಾದರಿಗಳನ್ನು ಸರಿಯಾಗಿ ಇಡಿ',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'ಉತ್ಪನ್ನದ ಮಾದರಿ ತೆಗೆದ ನಂತರ, ಮಾದರಿ ಪೆಟ್ಟಿಗೆಯನ್ನು ಅದರ ಜಾಗದಲ್ಲಿ ಇಟ್ಟಿರುವ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Do tanker decantation & paperwork': 'ಟ್ಯಾಂಕರ್ ಖಾಲಿ ಮಾಡಿ ದಾಖಲೆ ಕೆಲಸ ಮಾಡಿ',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'ಪ್ರತಿ ಟ್ಯಾಂಕರ್ ಖಾಲಿ ಮಾಡಿದ ನಂತರ, ಸಹಿ ಮಾಡಿದ ಡಿಕಾಂಟೇಶನ್ ದಾಖಲೆಗಳ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Fill mock drill on web portal': 'ವೆಬ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾಕ್ ಡ್ರಿಲ್ ತುಂಬಿ',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'MDG ನಿಮಗಾಗಿ ಸಲ್ಲಿಸಿದ ಮಾಕ್ ಡ್ರಿಲ್‌ನಿಂದ ನಾವು ಇದನ್ನು ಓದುತ್ತೇವೆ. ಕಳುಹಿಸಲು ಏನೂ ಇಲ್ಲ.',
  'Complete safety declaration in SDMS': 'SDMS ನಲ್ಲಿ ಸುರಕ್ಷತಾ ಘೋಷಣೆ ಪೂರ್ಣಗೊಳಿಸಿ',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'MDG ಪ್ರತಿದಿನ ಸಲ್ಲಿಸುವ ಸುರಕ್ಷತಾ ಘೋಷಣೆಯಿಂದ ನಾವು ಇದನ್ನು ಓದುತ್ತೇವೆ. ನೀವು ಏನನ್ನೂ ಕಳುಹಿಸಬೇಕಿಲ್ಲ.',
  'Declare minimum wages in SDMS': 'SDMS ನಲ್ಲಿ ಕನಿಷ್ಠ ವೇತನ ಘೋಷಿಸಿ',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS ನಲ್ಲಿ ಕನಿಷ್ಠ ವೇತನ ಘೋಷಣೆಯನ್ನು ತುಂಬಿ. ಅದು ಸಲ್ಲಿಕೆಯಾಗಿದೆ ಎಂದು ತೋರಿಸುವ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Declare cleanliness in SDMS': 'SDMS ನಲ್ಲಿ ಸ್ವಚ್ಛತೆ ಘೋಷಿಸಿ',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS ನಲ್ಲಿ ಸ್ವಚ್ಛತಾ ಘೋಷಣೆಯನ್ನು ತುಂಬಿ. ಅದು ಸಲ್ಲಿಕೆಯಾಗಿದೆ ಎಂದು ತೋರಿಸುವ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Fill staff evaluation in SDMS': 'SDMS ನಲ್ಲಿ ಸಿಬ್ಬಂದಿ ಮೌಲ್ಯಮಾಪನ ತುಂಬಿ',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS ನಲ್ಲಿ ಸಿಬ್ಬಂದಿ ಮೌಲ್ಯಮಾಪನವನ್ನು ತುಂಬಿ. ಅದನ್ನು ಸಲ್ಲಿಸಿರುವುದು ತೋರಿಸುವ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Keep RO matching PESO map': 'RO ಅನ್ನು PESO ನಕ್ಷೆಗೆ ಹೊಂದುವಂತೆ ಇರಿಸಿ',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO ಅನುಮೋದಿತ ನಕ್ಷೆಯನ್ನು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಇರಿಸಿ. ನಕ್ಷೆಯ ಫೋಟೋ ಕಳುಹಿಸಿ; ಅದು ಲೇಔಟ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗಬೇಕು.',
  'Renew NH/SH road NOC': 'NH/SH ರಸ್ತೆ NOC ನವೀಕರಿಸಿ',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'ಈಗಿನ ರಸ್ತೆ NOC ಯ ಫೋಟೋ ಅಥವಾ PDF ಕಳುಹಿಸಿ. ಮಾನ್ಯತೆಯ ದಿನಾಂಕ ಓದಲು ಸಾಧ್ಯವಾಗಬೇಕು.',
  'Keep hydrometer/thermometer calibrated': 'ಹೈಡ್ರೋಮೀಟರ್/ಥರ್ಮಾಮೀಟರ್ ಕ್ಯಾಲಿಬ್ರೇಟ್ ಮಾಡಿಸಿ ಇರಿಸಿ',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'ಹೈಡ್ರೋಮೀಟರ್ ಮತ್ತು ಥರ್ಮಾಮೀಟರ್‌ನ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಪ್ರಮಾಣಪತ್ರದ ಫೋಟೋ ಅಥವಾ PDF ಕಳುಹಿಸಿ.',
  'Keep insurance renewed': 'ವಿಮೆಯನ್ನು ನವೀಕರಿಸಿ ಇರಿಸಿ',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'ಈಗಿನ ವಿಮೆ ದಾಖಲೆಯ ಫೋಟೋ ಅಥವಾ PDF ಕಳುಹಿಸಿ. ಕೊನೆಯ ದಿನಾಂಕ ಓದಲು ಸಾಧ್ಯವಾಗಬೇಕು.',
  'Keep MDG copy at the RO': 'MDG ಪ್ರತಿಯನ್ನು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಇರಿಸಿ',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG ಪ್ರತಿಯನ್ನು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಇರಿಸಿ. ಕೌಂಟರ್ ಮೇಲೆ ಅಥವಾ ಫೈಲ್‌ನಲ್ಲಿ ಪ್ರತಿ ಇರುವುದನ್ನು ಫೋಟೋ ತೋರಿಸಬೇಕು.',
  'Number the earthing pits': 'ಅರ್ಥಿಂಗ್ ಪಿಟ್‌ಗಳಿಗೆ ಸಂಖ್ಯೆ ಹಾಕಿ',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'ಪ್ರತಿ ಅರ್ಥಿಂಗ್ ಪಿಟ್‌ಗೂ ಬಣ್ಣದಲ್ಲಿ ಬರೆದ ಸಂಖ್ಯೆ ಇರಬೇಕು. ಪ್ರತಿ ಪಿಟ್‌ನ ಫೋಟೋವನ್ನು ಅದರ ಸಂಖ್ಯೆ ಕಾಣುವಂತೆ ಕಳುಹಿಸಿ.',
  'Give all staff ID cards': 'ಎಲ್ಲಾ ಸಿಬ್ಬಂದಿಗೆ ಐಡಿ ಕಾರ್ಡ್ ಕೊಡಿ',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'ಪ್ರತಿ ಸಿಬ್ಬಂದಿ ಐಡಿ ಕಾರ್ಡ್ ಧರಿಸಿರಬೇಕು. ಕಾರ್ಡ್‌ಗಳು ಕಾಣುವಂತೆ ಗುಂಪಿನ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Keep staff photos on file': 'ಸಿಬ್ಬಂದಿಯ ಫೋಟೋಗಳನ್ನು ಫೈಲ್‌ನಲ್ಲಿ ಇರಿಸಿ',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'ಪ್ರತಿ ಸಿಬ್ಬಂದಿಯ ಇತ್ತೀಚಿನ ಫೋಟೋವನ್ನು ಫೈಲ್‌ನಲ್ಲಿ ಇರಿಸಿ. ಫೈಲ್ ಪುಟದ ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'File DAR in SDMS': 'SDMS ನಲ್ಲಿ DAR ಸಲ್ಲಿಸಿ',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS ನಲ್ಲಿ ವಾರ್ಷಿಕ DAR ಸಲ್ಲಿಸಿ. ಅದನ್ನು ಸಲ್ಲಿಸಿರುವುದು ತೋರಿಸುವ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Display trade licence copy': 'ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್ ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ಟ್ರೇಡ್ ಲೈಸೆನ್ಸ್‌ನ ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ. ಗೋಡೆಯ ಮೇಲೆ ಪ್ರತಿ ಓದಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಇರುವುದನ್ನು ಫೋಟೋ ತೋರಿಸಬೇಕು.',
  'Display GST certificate copy': 'GST ಪ್ರಮಾಣಪತ್ರದ ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST ಪ್ರಮಾಣಪತ್ರದ ಒಂದು ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ. ಫೋಟೋದಲ್ಲಿ ಗೋಡೆಯ ಮೇಲಿರುವ ಪ್ರತಿ ಸ್ಪಷ್ಟವಾಗಿ ಓದಲು ಬರುವಂತೆ ಕಾಣಬೇಕು.',
  'Display weights & measures copy': 'ತೂಕ ಮತ್ತು ಅಳತೆ ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'ತೂಕ ಮತ್ತು ಅಳತೆ ಪ್ರಮಾಣಪತ್ರದ ಪ್ರತಿಯನ್ನು ಪ್ರದರ್ಶಿಸಿ. ಗೋಡೆಯ ಮೇಲೆ ಅದು ಓದಲು ಸಾಧ್ಯವಾಗುವಂತೆ ಇರುವುದನ್ನು ಫೋಟೋ ತೋರಿಸಬೇಕು.',
  'Make work permit in SDMS': 'SDMS ನಲ್ಲಿ ವರ್ಕ್ ಪರ್ಮಿಟ್ ಮಾಡಿ',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'ಯಾವುದೇ ರಿಪೇರಿ ಅಥವಾ ಅಗೆಯುವ ಕೆಲಸದ ಮೊದಲು SDMS ನಲ್ಲಿ ವರ್ಕ್ ಪರ್ಮಿಟ್ ಮಾಡಿ ಮತ್ತು ಪರ್ಮಿಟ್ ಪುಟವನ್ನು ಕಳುಹಿಸಿ.',
  'Keep quality & quantity kit ready': 'ಗುಣಮಟ್ಟ ಮತ್ತು ಪ್ರಮಾಣ ಕಿಟ್ ಸಿದ್ಧವಾಗಿಡಿ',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 ಲೀಟರ್ ಅಳತೆ ಪಾತ್ರೆ, ಫಿಲ್ಟರ್ ಪೇಪರ್ ಮತ್ತು ಸಾಂದ್ರತೆ ಕಿಟ್ ಅನ್ನು ಹರಡಿಡಿ. ಎಲ್ಲವೂ ಇರುವ ಒಂದು ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Display safety signage': 'ಸುರಕ್ಷತಾ ಸೂಚನಾ ಫಲಕಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿ',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'ಸುರಕ್ಷತಾ ಪೋಸ್ಟರ್‌ಗಳು (ಧೂಮಪಾನ ನಿಷೇಧ, ಎಂಜಿನ್ ಆಫ್ ಮಾಡಿ, ಮೊಬೈಲ್ ಬೇಡ) ಹಾಕಿರಬೇಕು. ಫೋರ್‌ಕೋರ್ಟ್‌ನಲ್ಲಿ ಅವು ಇರುವುದನ್ನು ಫೋಟೋ ತೋರಿಸಬೇಕು.',
  'Keep crocodile clips & bucket ready': 'ಮೊಸಳೆ ಕ್ಲಿಪ್‌ಗಳು ಮತ್ತು ಬಕೆಟ್ ಸಿದ್ಧವಾಗಿಡಿ',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'ಮೊಸಳೆ ಕ್ಲಿಪ್ ವೈರ್‌ಗಳು ಮತ್ತು ಅಲ್ಯೂಮಿನಿಯಂ ಬಕೆಟ್ ಸಿದ್ಧವಾಗಿಡಿ. ಎರಡೂ ಇರುವ ಒಂದು ಫೋಟೋ ಕಳುಹಿಸಿ.',
  'Keep tanker crocodile clips ready': 'ಟ್ಯಾಂಕರ್ ಮೊಸಳೆ ಕ್ಲಿಪ್‌ಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'ಟ್ಯಾಂಕರ್ ಅರ್ಥಿಂಗ್ ಕ್ಲಿಪ್ ವೈರ್‌ಗಳು ಅನ್‌ಲೋಡಿಂಗ್ ಸ್ಥಳದಲ್ಲಿ ಇವೆ. ಫೋಟೋದಲ್ಲಿ ಅವು ಕಾಣಬೇಕು.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಆಟೊಮೇಶನ್ ಲಿಂಕ್ ಅನ್ನು ಮತ್ತೆ ಕೆಲಸ ಮಾಡುವಂತೆ ಮಾಡಿ — ಇದನ್ನು ನಿಮ್ಮ ವೆಂಡರ್ ಸರಿಪಡಿಸುತ್ತಾರೆ.',
  'Approve the pending OTP on the portal.': 'ಬಾಕಿ ಇರುವ OTP ಯನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅನುಮೋದಿಸಿ.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'ಇದನ್ನು ನಿಮ್ಮ Sales Officer ಜೊತೆ ಮಾತನಾಡಿ ಬಗೆಹರಿಸಿಕೊಳ್ಳಿ — ಈ ತಡೆ ಅವರ ಕಡೆಯಿಂದ ಹಾಕಲಾಗಿದೆ.',
  'Check that every dispensing unit and tank is reporting again.':
    'ಪ್ರತಿ ಡಿಸ್ಪೆನ್ಸಿಂಗ್ ಯೂನಿಟ್ ಮತ್ತು ಟ್ಯಾಂಕ್ ಮತ್ತೆ ವರದಿ ಮಾಡುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'ತ್ರೈಮಾಸಿಕ ಮಾಕ್ ಡ್ರಿಲ್ ನಡೆಸಿ ಮತ್ತು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸಿ.',
  'Close the electrical audit points and upload the proof.':
    'ವಿದ್ಯುತ್ ಆಡಿಟ್ ಅಂಶಗಳನ್ನು ಮುಗಿಸಿ ಮತ್ತು ಅದರ ಪುರಾವೆಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  'Put the outlet back on automation.': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಅನ್ನು ಮತ್ತೆ ಆಟೊಮೇಶನ್‌ಗೆ ಸೇರಿಸಿ.',
  'Counts only if completed before 10 AM.':
    'ಬೆಳಿಗ್ಗೆ 10 ಗಂಟೆಗಿಂತ ಮೊದಲು ಪೂರ್ಣಗೊಳಿಸಿದರೆ ಮಾತ್ರ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ.',
  'per vehicle': 'ಪ್ರತಿ ವಾಹನಕ್ಕೆ',
  'per ₹1000': 'ಪ್ರತಿ ₹1000 ಕ್ಕೆ',
  'per guest': 'ಪ್ರತಿ ಅತಿಥಿಗೆ',
  'per customer': 'ಪ್ರತಿ ಗ್ರಾಹಕರಿಗೆ',
  'per transaction': 'ಪ್ರತಿ ವಹಿವಾಟಿಗೆ',
  'per item': 'ಪ್ರತಿ ವಸ್ತುವಿಗೆ',
  'per tank': 'ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ಗೆ',
  'per photo': 'ಪ್ರತಿ ಫೋಟೋಗೆ',
  'Clean the sales building and driveway': 'ಸೇಲ್ಸ್ ಕಟ್ಟಡ ಮತ್ತು ಡ್ರೈವ್‌ವೇ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean sales building & driveway': 'ಸೇಲ್ಸ್ ಕಟ್ಟಡ ಮತ್ತು ಡ್ರೈವ್‌ವೇ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean the DU island': 'DU ಐಲ್ಯಾಂಡ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean DU island': 'DU ಐಲ್ಯಾಂಡ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Maintain the air machine': 'ಏರ್ ಮೆಷಿನ್ ಅನ್ನು ನಿರ್ವಹಿಸಿ',
  'Maintain air machine': 'ಏರ್ ಮೆಷಿನ್ ನಿರ್ವಹಿಸಿ',
  'Give air service to a customer': 'ಗ್ರಾಹಕರಿಗೆ ಗಾಳಿ ಸೇವೆ ಕೊಡಿ',
  'Give air to a vehicle': 'ವಾಹನಕ್ಕೆ ಗಾಳಿ ತುಂಬಿಸಿ ಕೊಡಿ',
  'Clean the men’s and women’s toilets': 'ಪುರುಷರ ಮತ್ತು ಮಹಿಳೆಯರ ಶೌಚಾಲಯಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean the toilets': 'ಶೌಚಾಲಯಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean underground tank chamber': 'ಭೂಗತ ಟ್ಯಾಂಕ್ ಚೇಂಬರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean the water cooler outside and its surroundings':
    'ಹೊರಗಿನ ವಾಟರ್ ಕೂಲರ್ ಮತ್ತು ಅದರ ಸುತ್ತಮುತ್ತಲನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean water cooler (outside)': 'ವಾಟರ್ ಕೂಲರ್ (ಹೊರಗೆ) ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean the water cooler from inside': 'ವಾಟರ್ ಕೂಲರ್ ಅನ್ನು ಒಳಗಿನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean water cooler (inside)': 'ವಾಟರ್ ಕೂಲರ್ (ಒಳಗೆ) ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean solar panels': 'ಸೋಲಾರ್ ಪ್ಯಾನಲ್‌ಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Stay in proper uniform on the premises during duty hours':
    'ಡ್ಯೂಟಿ ಸಮಯದಲ್ಲಿ ಆವರಣದಲ್ಲಿ ಸರಿಯಾದ ಸಮವಸ್ತ್ರದಲ್ಲಿರಿ',
  'Proper uniform on duty': 'ಡ್ಯೂಟಿಯಲ್ಲಿ ಸರಿಯಾದ ಸಮವಸ್ತ್ರ',
  'Clean uniform, shoes, I-card and cap.': 'ಸ್ವಚ್ಛವಾದ ಸಮವಸ್ತ್ರ, ಶೂ, ಐಡಿ ಕಾರ್ಡ್ ಮತ್ತು ಟೋಪಿ.',
  'Clean the CCTV cameras': 'CCTV ಕ್ಯಾಮೆರಾಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean CCTV cameras': 'CCTV ಕ್ಯಾಮೆರಾ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean the electric panel': 'ವಿದ್ಯುತ್ ಪ್ಯಾನಲ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean electric panel': 'ವಿದ್ಯುತ್ ಪ್ಯಾನಲ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean and maintain all automation-related equipment':
    'ಆಟೊಮೇಶನ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲಾ ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',
  'Clean & maintain automation equipment': 'ಆಟೊಮೇಶನ್ ಉಪಕರಣ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',
  'Clean the inverter': 'ಇನ್ವರ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean inverter': 'ಇನ್ವರ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean and maintain the DU': 'DU ಅನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',
  'Clean & maintain DU': 'DU ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',
  'Maintain the green area — watering, weeding, trimming plants':
    'ಹಸಿರು ಜಾಗವನ್ನು ನಿರ್ವಹಿಸಿ — ನೀರು ಹಾಕುವುದು, ಕಳೆ ತೆಗೆಯುವುದು, ಗಿಡಗಳನ್ನು ಕತ್ತರಿಸುವುದು',
  'Maintain green area': 'ಹಸಿರು ಜಾಗ ನಿರ್ವಹಣೆ',
  'Fix a technical problem in a tap, motor or flush':
    'ನಲ್ಲಿ, ಮೋಟಾರ್ ಅಥವಾ ಫ್ಲಶ್‌ನ ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ',
  'Fix tap / motor / flush issue': 'ನಲ್ಲಿ / ಮೋಟಾರ್ / ಫ್ಲಶ್ ಸಮಸ್ಯೆ ಸರಿಪಡಿಸಿ',
  'Any other cleaning-related work beyond the above':
    'ಮೇಲಿನವುಗಳ ಹೊರತಾದ ಸ್ವಚ್ಛತೆಗೆ ಸಂಬಂಧಿಸಿದ ಬೇರೆ ಯಾವುದೇ ಕೆಲಸ',
  'Other cleaning work': 'ಬೇರೆ ಸ್ವಚ್ಛತೆ ಕೆಲಸ',
  'Check the seals of all DUs': 'ಎಲ್ಲಾ DU ಗಳ ಸೀಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  'Check all DU seals': 'ಎಲ್ಲಾ DU ಸೀಲ್ ಪರಿಶೀಲಿಸಿ',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU ಸಮಸ್ಯೆಗಳು/ನಿರ್ವಹಣೆ ನೋಡಿಕೊಳ್ಳಿ — ಮಳೆಯಿಂದ ರಕ್ಷಣೆ, ನಾಜಲ್/ಹೋಸ್ ಬದಲಾಯಿಸುವುದು, ಆಯಿಲ್ ಸೋರಿಕೆ ಸರಿಪಡಿಸುವುದು, ಫಿಲ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸುವುದು, ಇತ್ಯಾದಿ.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU ನಿರ್ವಹಣೆ (ನಾಜಲ್ / ಹೋಸ್ / ಸೋರಿಕೆ / ಫಿಲ್ಟರ್)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle':
    'ನಾಜಲ್‌ನಿಂದ ₹1000 ರ HSD ಮತ್ತು XTRA GREEN ಮಾರಾಟ ಮಾಡಿ',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN ಮಾರಾಟ ಮಾಡಿ',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'ನಾಜಲ್‌ನಿಂದ ₹1000 ರ MS ಮತ್ತು XP-95 ಮಾರಾಟ ಮಾಡಿ',
  'Sell MS / XP-95': 'MS / XP-95 ಮಾರಾಟ ಮಾಡಿ',
  'Clean the generator inside and out and add diesel':
    'ಜನರೇಟರ್ ಒಳಗೆ ಮತ್ತು ಹೊರಗೆ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ಡೀಸೆಲ್ ತುಂಬಿಸಿ',
  'Clean generator & add diesel': 'ಜನರೇಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮತ್ತು ಡೀಸೆಲ್ ತುಂಬಿಸಿ',
  'With an entry in the generator log book.': 'ಜನರೇಟರ್ ಲಾಗ್ ಬುಕ್‌ನಲ್ಲಿ ಬರೆದು.',
  'Turn electric switches off and on daily': 'ವಿದ್ಯುತ್ ಸ್ವಿಚ್‌ಗಳನ್ನು ಪ್ರತಿದಿನ ಆಫ್ ಮತ್ತು ಆನ್ ಮಾಡಿ',
  'Daily electric switch on/off': 'ದಿನವೂ ವಿದ್ಯುತ್ ಸ್ವಿಚ್ ಆಫ್/ಆನ್',
  'Promptly, morning and evening.': 'ತಪ್ಪದೆ, ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ.',
  'Check and fill the battery water': 'ಬ್ಯಾಟರಿ ನೀರನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ತುಂಬಿಸಿ',
  'Check & fill battery water': 'ಬ್ಯಾಟರಿ ನೀರು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ತುಂಬಿಸಿ',
  'Do proper marshaling': 'ಸರಿಯಾಗಿ ಮಾರ್ಷಲಿಂಗ್ ಮಾಡಿ',
  'Proper marshaling': 'ಸರಿಯಾದ ಮಾರ್ಷಲಿಂಗ್',
  'Place Servo mobil on the island': 'Servo mobil ಅನ್ನು ಐಲ್ಯಾಂಡ್ ಮೇಲೆ ಇಡಿ',
  'Display Servo mobil on island': 'ಐಲ್ಯಾಂಡ್ ಮೇಲೆ Servo mobil ಪ್ರದರ್ಶಿಸಿ',
  'Remove Servo mobil from the island': 'Servo mobil ಅನ್ನು ಐಲ್ಯಾಂಡ್‌ನಿಂದ ತೆಗೆಯಿರಿ',
  'Store Servo mobil at night': 'ರಾತ್ರಿ Servo mobil ಅನ್ನು ಒಳಗೆ ಇಡಿ',
  'Welcome a guest properly': 'ಅತಿಥಿಯನ್ನು ಸರಿಯಾಗಿ ಸ್ವಾಗತಿಸಿ',
  'Welcome a guest': 'ಅತಿಥಿಯನ್ನು ಸ್ವಾಗತಿಸಿ',
  'Inform the dealer and MDG Services in an emergency':
    'ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಡೀಲರ್ ಮತ್ತು MDG Services ಗೆ ತಿಳಿಸಿ',
  'Report an emergency': 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ವರದಿ ಮಾಡಿ',
  'Draw oil directly from the tanker lorry into the drum':
    'ಟ್ಯಾಂಕರ್ ಲಾರಿಯಿಂದ ನೇರವಾಗಿ ಡ್ರಮ್‌ಗೆ ಆಯಿಲ್ ತೆಗೆಯಿರಿ',
  'Tanker → drum oil transfer': 'ಟ್ಯಾಂಕರ್ → ಡ್ರಮ್ ಆಯಿಲ್ ವರ್ಗಾವಣೆ',
  'Accompany the freight oil with the tanker': 'ಫ್ರೈಟ್ ಆಯಿಲ್ ಜೊತೆಗೆ ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿ ಹೋಗಿ',
  'Accompany freight oil tanker': 'ಫ್ರೈಟ್ ಆಯಿಲ್ ಟ್ಯಾಂಕರ್ ಜೊತೆ ಹೋಗಿ',
  'Do a transaction on Extra Power': 'Extra Power ನಲ್ಲಿ ವ್ಯವಹಾರ ಮಾಡಿ',
  'Do a transaction on the swiping machine': 'ಸ್ವೈಪಿಂಗ್ ಮಷಿನ್‌ನಲ್ಲಿ ವ್ಯವಹಾರ ಮಾಡಿ',
  'Swiping-machine transaction': 'ಸ್ವೈಪಿಂಗ್ ಮಷಿನ್ ವ್ಯವಹಾರ',
  'Per item — litres do not matter.': 'ಒಂದೊಂದು ವಸ್ತುವಿಗೆ ಲೆಕ್ಕ; ಲೀಟರ್ ಮುಖ್ಯವಲ್ಲ.',
  'Any other DU-related work beyond the above': 'ಮೇಲಿನವುಗಳ ಹೊರತಾದ DU ಗೆ ಸಂಬಂಧಿಸಿದ ಬೇರೆ ಯಾವುದೇ ಕೆಲಸ',
  'Other DU work': 'ಬೇರೆ DU ಕೆಲಸ',
  'Fill the DSR book': 'DSR ಪುಸ್ತಕ ತುಂಬಿ',
  'Fill DSR book': 'DSR ಪುಸ್ತಕ ತುಂಬಿ',
  'Fill the density book': 'ಸಾಂದ್ರತೆ ಪುಸ್ತಕ ತುಂಬಿ',
  'Fill density book': 'ಸಾಂದ್ರತೆ ಪುಸ್ತಕ ತುಂಬಿ',
  'Fill the toilet inspection sheet': 'ಶೌಚಾಲಯ ತಪಾಸಣೆ ಶೀಟ್ ತುಂಬಿ',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'ಖಾತೆ ಪುಸ್ತಕ ಬರೆಯಿರಿ (ಕ್ರೆಡಿಟ್ ಮತ್ತು ಡೆಬಿಟ್, ಲೂಬ್ರಿಕಂಟ್, ಡಿಜಿಟಲ್ ಪಾವತಿ, ಇತ್ಯಾದಿ)',
  'Write account book': 'ಖಾತೆ ಪುಸ್ತಕ ಬರೆಯಿರಿ',
  'Keep the stock board updated': 'ಸ್ಟಾಕ್ ಬೋರ್ಡ್ ಅನ್ನು ಹೊಸದಾಗಿ ಇಡಿ',
  'Update stock board': 'ಸ್ಟಾಕ್ ಬೋರ್ಡ್ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ',
  'Deposit cash in the bank': 'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ನಗದು ಜಮಾ ಮಾಡಿ',
  'Deposit cash in bank': 'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ನಗದು ಜಮಾ',
  'For the whole day.': 'ಇಡೀ ದಿನಕ್ಕೆ.',
  'Fill the sampling box (complete task)': 'ಸ್ಯಾಂಪ್ಲಿಂಗ್ ಬಾಕ್ಸ್ ತುಂಬಿ (ಪೂರ್ಣ ಕೆಲಸ)',
  'Fill sampling box': 'ಸ್ಯಾಂಪ್ಲಿಂಗ್ ಬಾಕ್ಸ್ ತುಂಬಿ',
  'Empty and refill the tanker lorry in Automation':
    'Automation ನಲ್ಲಿ ಟ್ಯಾಂಕರ್ ಲಾರಿಯನ್ನು ಖಾಲಿ ಮಾಡಿ ಮತ್ತೆ ತುಂಬಿಸಿ',
  'Automation: empty & refill tanker': 'Automation: ಟ್ಯಾಂಕರ್ ಖಾಲಿ ಮಾಡಿ ಮತ್ತೆ ತುಂಬಿಸಿ',
  'Help with Automation price change': 'Automation ಬೆಲೆ ಬದಲಾವಣೆಗೆ ಸಹಾಯ',
  'Help with any problem in Automation (after dealer approval)':
    'Automation ನ ಯಾವುದೇ ಸಮಸ್ಯೆಗೆ ಸಹಾಯ ಮಾಡಿ (ಡೀಲರ್ ಅನುಮತಿಯ ನಂತರ)',
  'Help with an Automation issue': 'Automation ಸಮಸ್ಯೆಗೆ ಸಹಾಯ ಮಾಡಿ',
  'Take a manual dip of the underground tank along with the water dip':
    'ನೀರಿನ ಡಿಪ್ ಜೊತೆಗೆ ಭೂಗತ ಟ್ಯಾಂಕ್‌ನ ಮ್ಯಾನುಯಲ್ ಡಿಪ್ ತೆಗೆದುಕೊಳ್ಳಿ',
  'Manual dip + water dip of tank': 'ಟ್ಯಾಂಕ್‌ನ ಮ್ಯಾನುಯಲ್ ಡಿಪ್ + ನೀರಿನ ಡಿಪ್',
  '2 points for each tank.': 'ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ಗೆ 2 ಪಾಯಿಂಟ್.',
  'Report an emergency (major)': 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ವರದಿ ಮಾಡಿ (ದೊಡ್ಡದು)',
  'Do all the paperwork for the tanker lorry': 'ಟ್ಯಾಂಕರ್ ಲಾರಿಯ ಎಲ್ಲಾ ದಾಖಲೆಗಳ ಕೆಲಸ ಮಾಡಿ',
  'Tanker paperwork': 'ಟ್ಯಾಂಕರ್ ದಾಖಲೆಗಳು',
  'Take the density of the tanker lorry': 'ಟ್ಯಾಂಕರ್ ಲಾರಿಯ ಸಾಂದ್ರತೆ ತೆಗೆದುಕೊಳ್ಳಿ',
  'Take tanker density': 'ಟ್ಯಾಂಕರ್ ಸಾಂದ್ರತೆ ತೆಗೆದುಕೊಳ್ಳಿ',
  'Any other office-related work beyond the above':
    'ಮೇಲಿನವುಗಳ ಹೊರತಾದ ಆಫೀಸ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಬೇರೆ ಯಾವುದೇ ಕೆಲಸ',
  'Other office work': 'ಬೇರೆ ಆಫೀಸ್ ಕೆಲಸ',
  'Do the customer-attendant accounting (24-hour point)':
    'ಗ್ರಾಹಕ-ಸಹಾಯಕ ಲೆಕ್ಕಪತ್ರ ಮಾಡಿ (24 ಗಂಟೆಯ ಹಂತ)',
  'Customer-attendant accounting': 'ಗ್ರಾಹಕ-ಸಹಾಯಕ ಲೆಕ್ಕಪತ್ರ',
  'Shake out the tanker lorry when empty': 'ಖಾಲಿಯಾದ ಟ್ಯಾಂಕರ್ ಲಾರಿಯನ್ನು ಕೊಡವಿ',
  'Shake out empty tanker': 'ಖಾಲಿ ಟ್ಯಾಂಕರ್ ಕೊಡವಿ',
  'Take the tanker lorry dip (checking water dip too)':
    'ಟ್ಯಾಂಕರ್ ಲಾರಿಯ ಡಿಪ್ ತೆಗೆಯಿರಿ (ನೀರಿನ ಡಿಪ್ ಕೂಡ ಪರಿಶೀಲಿಸಿ)',
  'Take tanker dip (water + product)': 'ಟ್ಯಾಂಕರ್ ಡಿಪ್ ತೆಗೆಯಿರಿ (ನೀರು + ಪ್ರಾಡಕ್ಟ್)',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'ನೀರು ಮತ್ತು ಪ್ರಾಡಕ್ಟ್ ಡಿಪ್ ಅನ್ನು ಮ್ಯಾನೇಜರ್ ಅವರಿಂದ ದಾಖಲಿಸಿ ಮತ್ತು ಆಫೀಸ್ ದಾಖಲೆ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
  'Do the safety check of the tanker lorry': 'ಟ್ಯಾಂಕರ್ ಲಾರಿಯ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ಮಾಡಿ',
  'Tanker safety check': 'ಟ್ಯಾಂಕರ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'ಟ್ಯಾಂಕರ್ ಲಾರಿ ಖಾಲಿ ಮಾಡುವಾಗ ಮೊಸಳೆ ಕ್ಲಿಪ್ ಅನ್ನು ಹಚ್ಚಿ ಮತ್ತು ತೆಗೆದು ಇಡಿ',
  'Crocodile clip on/off (tanker)': 'ಮೊಸಳೆ ಕ್ಲಿಪ್ ಹಚ್ಚಿ/ತೆಗೆಯಿರಿ (ಟ್ಯಾಂಕರ್)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'ಟ್ಯಾಂಕರ್ ಲಾರಿ ಖಾಲಿ ಮಾಡುವಾಗ ಫೆನ್ಸಿಂಗ್ ಚೈನ್ ಅನ್ನು ಹಚ್ಚಿ ಮತ್ತು ತೆಗೆದು ಇಡಿ',
  'Fencing chain on/off (tanker)': 'ಫೆನ್ಸಿಂಗ್ ಚೈನ್ ಹಚ್ಚಿ/ತೆಗೆಯಿರಿ (ಟ್ಯಾಂಕರ್)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'ಟ್ಯಾಂಕರ್ ಲಾರಿಯ ಇ-ಲಾಕ್ ತೆರೆಯಲು ಸಮಸ್ಯೆ ಇದ್ದಾಗ ಸಹಾಯ ಮಾಡಿ',
  'Help open tanker e-lock': 'ಟ್ಯಾಂಕರ್ ಇ-ಲಾಕ್ ತೆರೆಯಲು ಸಹಾಯ',
  'Do any paint-related work inside the petrol pump': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಒಳಗೆ ಪೇಂಟ್ ಸಂಬಂಧಿತ ಕೆಲಸ ಮಾಡಿ',
  'Paint work in the pump': 'ಬಂಕ್‌ನಲ್ಲಿ ಪೇಂಟ್ ಕೆಲಸ',
  'Park vehicles properly inside the petrol pump': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಒಳಗೆ ವಾಹನಗಳನ್ನು ಸರಿಯಾಗಿ ನಿಲ್ಲಿಸಿ',
  'Park vehicles properly': 'ವಾಹನಗಳನ್ನು ಸರಿಯಾಗಿ ನಿಲ್ಲಿಸಿ',
  'Do electric work': 'ಎಲೆಕ್ಟ್ರಿಕ್ ಕೆಲಸ ಮಾಡಿ',
  'Electric work': 'ಎಲೆಕ್ಟ್ರಿಕ್ ಕೆಲಸ',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'ಎಲ್ಲಾ ಕ್ರೆಡಿಟ್ ಗ್ರಾಹಕರಿಗೆ ಅವರ ಕ್ರೆಡಿಟ್ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಸಿ (SMS, WhatsApp ಅಥವಾ ಕರೆ ಮೂಲಕ)',
  'Inform credit customer of balance': 'ಕ್ರೆಡಿಟ್ ಗ್ರಾಹಕರಿಗೆ ಅವರ ಬ್ಯಾಲೆನ್ಸ್ ತಿಳಿಸಿ',
  'Add a new customer': 'ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಸೇರಿಸಿ',
  'Make the morning breakfast': 'ಬೆಳಗಿನ ಉಪಾಹಾರ ಮಾಡಿ',
  'Make morning breakfast': 'ಬೆಳಗಿನ ಉಪಾಹಾರ ಮಾಡಿ',
  'Help make the roti for breakfast': 'ಉಪಾಹಾರಕ್ಕೆ ರೊಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ',
  'Help make breakfast roti': 'ಉಪಾಹಾರದ ರೊಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ',
  'Make the afternoon meal (lunch)': 'ಮಧ್ಯಾಹ್ನದ ಊಟ ಮಾಡಿ',
  'Make lunch': 'ಮಧ್ಯಾಹ್ನದ ಊಟ ಮಾಡಿ',
  'Make the night meal (dinner)': 'ರಾತ್ರಿಯ ಊಟ ಮಾಡಿ',
  'Make dinner': 'ರಾತ್ರಿ ಊಟ ಮಾಡಿ',
  'Help make the roti at night': 'ರಾತ್ರಿ ರೊಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ',
  'Help make dinner roti': 'ರಾತ್ರಿ ಊಟದ ರೊಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ',
  'Wash the kitchen utensils': 'ಅಡುಗೆಮನೆಯ ಪಾತ್ರೆಗಳನ್ನು ತೊಳೆಯಿರಿ',
  'Wash kitchen utensils': 'ಅಡುಗೆಮನೆ ಪಾತ್ರೆ ತೊಳೆಯಿರಿ',
  'Wash the guest utensils': 'ಅತಿಥಿಗಳ ಪಾತ್ರೆಗಳನ್ನು ತೊಳೆಯಿರಿ',
  'Wash guest utensils': 'ಅತಿಥಿ ಪಾತ್ರೆ ತೊಳೆಯಿರಿ',
  'Bring the kitchen supplies from the market': 'ಅಡುಗೆಮನೆಗೆ ಬೇಕಾದ ಸಾಮಾನುಗಳನ್ನು ಮಾರ್ಕೆಟ್‌ನಿಂದ ತನ್ನಿ',
  'Bring kitchen supplies': 'ಅಡುಗೆಮನೆ ಸಾಮಾನು ತನ್ನಿ',
  'Drive the vehicle to the refinery, bring the load and return':
    'ವಾಹನವನ್ನು ರಿಫೈನರಿಗೆ ಓಡಿಸಿ, ಲೋಡ್ ತಂದು ಹಿಂತಿರುಗಿ',
  'Drive to refinery for load': 'ಲೋಡ್‌ಗಾಗಿ ರಿಫೈನರಿಗೆ ಓಡಿಸಿ',
  'Accompany the tanker to the refinery for the load and return':
    'ಲೋಡ್‌ಗಾಗಿ ಟ್ಯಾಂಕರ್ ಜೊತೆ ರಿಫೈನರಿಗೆ ಹೋಗಿ ಹಿಂತಿರುಗಿ',
  'Accompany tanker for refinery load': 'ರಿಫೈನರಿ ಲೋಡ್‌ಗಾಗಿ ಟ್ಯಾಂಕರ್ ಜೊತೆ ಹೋಗಿ',
  'Help when the vehicle breaks down': 'ವಾಹನ ಕೆಟ್ಟು ಹೋದಾಗ ಸಹಾಯ ಮಾಡಿ',
  'Help with a vehicle breakdown': 'ವಾಹನ ಕೆಟ್ಟಾಗ ಸಹಾಯ ಮಾಡಿ',
  'Do some work on the vehicle to keep it from breaking down':
    'ವಾಹನ ಕೆಡದಂತೆ ತಡೆಯಲು ಅದರ ಮೇಲೆ ಸ್ವಲ್ಪ ಕೆಲಸ ಮಾಡಿ',
  'Preventive work on the vehicle': 'ವಾಹನದ ತಡೆಗಟ್ಟುವ ಕೆಲಸ',
  'Sell oil at the petrol pump from the mobile dispenser':
    'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಆಯಿಲ್ ಮಾರಿ',
  'Sell oil from mobile dispenser': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನಿಂದ ಆಯಿಲ್ ಮಾರಿ',
  'Help when the mobile dispenser has any kind of fault':
    'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನಲ್ಲಿ ಯಾವುದೇ ರೀತಿಯ ದೋಷ ಇದ್ದಾಗ ಸಹಾಯ ಮಾಡಿ',
  'Help with a mobile dispenser fault': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್ ದೋಷಕ್ಕೆ ಸಹಾಯ ಮಾಡಿ',
  'Load oil into the mobile dispenser': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ಗೆ ಆಯಿಲ್ ತುಂಬಿಸಿ',
  'Load oil into mobile dispenser': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ಗೆ ಆಯಿಲ್ ತುಂಬಿಸಿ',
  'Update the mobile dispenser accounts': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನ ಲೆಕ್ಕಪತ್ರ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ',
  'Update mobile dispenser accounts': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್ ಲೆಕ್ಕಪತ್ರ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನ ಟೋಟಲೈಸರ್ ರೀಡಿಂಗ್ ಅನ್ನು WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
  'Share totalizer reading on WhatsApp': 'ಟೋಟಲೈಸರ್ ರೀಡಿಂಗ್ ಅನ್ನು WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
  "Clean the mobile dispenser's filter": 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನ ಫಿಲ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Clean mobile dispenser filter': 'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್ ಫಿಲ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
  'Go to another place and deliver oil from the mobile dispenser':
    'ಬೇರೆ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನಿಂದ ಆಯಿಲ್ ಡೆಲಿವರಿ ಮಾಡಿ',
  'Deliver oil off-site by mobile dispenser':
    'ಮೊಬೈಲ್ ಡಿಸ್ಪೆನ್ಸರ್‌ನಿಂದ ಬಂಕ್ ಹೊರಗೆ ಆಯಿಲ್ ಡೆಲಿವರಿ ಮಾಡಿ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'ಮಿತಿಯನ್ನು ಮೀರಿದ ಧನಾತ್ಮಕ ವ್ಯತ್ಯಾಸ: ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆಗಾಗಿ ಮಾದರಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳ ಮಾರಾಟ ಮತ್ತು ಪೂರೈಕೆಯನ್ನು ತಕ್ಷಣ ಸ್ಥಗಿತಗೊಳಿಸಲಾಗುತ್ತದೆ.',
  English: 'ಇಂಗ್ಲಿಷ್',
  'What do I need to do now?': 'ನಾನು ಈಗ ಏನು ಮಾಡಬೇಕು?',
  'Where has my setup reached?': 'ನನ್ನ ಸೆಟಪ್ ಎಲ್ಲಿಗೆ ತಲುಪಿದೆ?',
  'When will my services start?': 'ನನ್ನ ಸೇವೆಗಳು ಯಾವಾಗ ಶುರುವಾಗುತ್ತವೆ?',
  'When will I get my first report?': 'ನನಗೆ ಮೊದಲ ರಿಪೋರ್ಟ್ ಯಾವಾಗ ಸಿಗುತ್ತದೆ?',
  'Where do I enter my login?': 'ನನ್ನ ಲಾಗಿನ್ ಅನ್ನು ಎಲ್ಲಿ ನಮೂದಿಸಬೇಕು?',
  'Where do I fill in the bill name and address?': 'ಬಿಲ್‌ನ ಹೆಸರು ಮತ್ತು ವಿಳಾಸವನ್ನು ಎಲ್ಲಿ ತುಂಬಬೇಕು?',
  'What is the current stock?': 'ಈಗಿನ ಸ್ಟಾಕ್ ಎಷ್ಟಿದೆ?',
  'Acknowledge my TT': 'ನನ್ನ TT ಅನ್ನು ಅಂಗೀಕರಿಸಿ',
  'Create indent': 'ಇಂಡೆಂಟ್ ರಚಿಸಿ',
  'Which of my services are running?': 'ನನ್ನ ಯಾವ ಸೇವೆಗಳು ನಡೆಯುತ್ತಿವೆ?',
  'How far from a highway junction must a pump be?':
    'ಹೆದ್ದಾರಿ ಜಂಕ್ಷನ್‌ನಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಎಷ್ಟು ದೂರದಲ್ಲಿ ಇರಬೇಕು?',
  'How much land does a pump need?': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಎಷ್ಟು ಜಾಗ ಬೇಕು?',
  'Which licences are needed?': 'ಯಾವ ಪರವಾನಗಿಗಳು ಬೇಕು?',
  'How does dealer selection work?': 'ಡೀಲರ್ ಆಯ್ಕೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ?',
  'What does it cost to build a pump?': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಕಟ್ಟಲು ಎಷ್ಟು ಖರ್ಚಾಗುತ್ತದೆ?',
  'What does PESO approve?': 'PESO ಯಾವುದಕ್ಕೆ ಅನುಮೋದನೆ ನೀಡುತ್ತದೆ?',
  'Credit & DOD Monitoring': 'ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ಮೇಲ್ವಿಚಾರಣೆ',
  'Custom request': 'ವಿಶೇಷ ವಿನಂತಿ',
  'Daily Sales Report': 'ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್',
  'Inspection Reports': 'ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ಗಳು',
  'IRAS shift data': 'IRAS ಶಿಫ್ಟ್ ಡೇಟಾ',
  'BPCL day readings': 'BPCL ದಿನದ ರೀಡಿಂಗ್‌ಗಳು',
  'HPCL day readings': 'HPCL ದಿನದ ರೀಡಿಂಗ್‌ಗಳು',
  'HPCL account and orders': 'HPCL ಖಾತೆ ಮತ್ತು ಆರ್ಡರ್‌ಗಳು',
  'HPCL inspection reports': 'HPCL ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ಗಳು',
  'TT Density': 'TT ಸಾಂದ್ರತೆ',
  'Tanker documents': 'ಟ್ಯಾಂಕರ್ ದಾಖಲೆಗಳು',
  'Water ingress testing': 'ನೀರು ನುಗ್ಗುವಿಕೆ ಪರೀಕ್ಷೆ',
  'Darpan feedback': 'Darpan ಪ್ರತಿಕ್ರಿಯೆ',
  'Calibration subsidy claim': 'ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೇಮ್',
  'DU OTP acknowledgement': 'DU OTP ಸ್ವೀಕೃತಿ',
  'Mock drill report': 'ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್',
  'TT acknowledgement': 'TT ಸ್ವೀಕೃತಿ',
  'Fuel orders': 'ಇಂಧನ ಆರ್ಡರ್‌ಗಳು',
  'Stock check': 'ಸ್ಟಾಕ್ ಪರಿಶೀಲನೆ',
  Complaints: 'ದೂರುಗಳು',
  'Work permits': 'ವರ್ಕ್ ಪರ್ಮಿಟ್‌ಗಳು',
  'Forgot SDMS password': 'SDMS ಪಾಸ್ವರ್ಡ್ ಮರೆತಿದ್ದೇನೆ',
  'Forgot old SDMS password': 'ಹಳೆಯ SDMS ಪಾಸ್ವರ್ಡ್ ಮರೆತಿದ್ದೇನೆ',
  'Forgot IRAS password': 'IRAS ಪಾಸ್ವರ್ಡ್ ಮರೆತಿದ್ದೇನೆ',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'ದಿನದ ಮಾರಾಟ ಮತ್ತು ಟ್ಯಾಂಕ್‌ಗಳಲ್ಲಿರುವ ಸ್ಟಾಕ್, ಪ್ರತಿದಿನ ಎರಡು ಶೀಟ್‌ಗಳಲ್ಲಿ',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil ಖಾತೆಗೆ ಎಷ್ಟು ಹಣ ತಲುಪಬೇಕು, ಮತ್ತು ಯಾವ ದಿನಾಂಕದೊಳಗೆ',
  'the tank water checks, kept up to date on time':
    'ಟ್ಯಾಂಕ್ ನೀರಿನ ಪರೀಕ್ಷೆಗಳನ್ನು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ನವೀಕರಿಸಿ ಇಡುವುದು',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'ಪ್ರತಿ ಹೊಸ ಟ್ಯಾಂಕರ್‌ನ ಸಾಂದ್ರತೆ, ನಿಮ್ಮ ಚಾಟ್‌ನಲ್ಲಿ ತಂಡದ ಸಂದೇಶದಿಂದ ತೆರೆಯುವ ರಿಪೋರ್ಟ್ ಆಗಿ',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್‌ನ ರೋಡ್ ಪರ್ಮಿಟ್, ವಿಮೆ ಮತ್ತು ಲೈಸೆನ್ಸ್‌ಗಳಂತಹ ದಾಖಲೆಗಳು ಒಂದೇ ಕಡೆ ಇರುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಮುಗಿಯುವ ಮೊದಲು ನಿಮ್ಮ ಚಾಟ್‌ನಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಬರುತ್ತದೆ',
  'whether supply to the pump is open, and what to do if it stops':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಪೂರೈಕೆ ತೆರೆದಿದೆಯೇ, ಮತ್ತು ನಿಂತರೆ ಏನು ಮಾಡಬೇಕು',
  "the pump's inspection reports, kept in one place":
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ಗಳು, ಒಂದೇ ಕಡೆ ಇಟ್ಟಿರುವುದು',
  'when to order the next tanker, planned a few days ahead':
    'ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಯಾವಾಗ ಆರ್ಡರ್ ಮಾಡಬೇಕು, ಕೆಲವು ದಿನ ಮೊದಲೇ ಯೋಜಿಸಿ',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'ಒಪ್ಪಿಗೆ ನೀಡಿದ ಸಂದರ್ಶಕರ ತೃಪ್ತಿಕರ Darpan ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಸಂಬಂಧಿತ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಪುಟಕ್ಕೆ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ',
  'the readings of every shift, which the daily sales report is built from':
    'ಪ್ರತಿ ಶಿಫ್ಟ್‌ನ ರೀಡಿಂಗ್‌ಗಳು, ಇವುಗಳಿಂದ ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್ ತಯಾರಾಗುತ್ತದೆ',
  "the day's meter and tank readings, which the daily sales report is built from":
    'ದಿನದ ಮೀಟರ್ ಮತ್ತು ಟ್ಯಾಂಕ್ ರೀಡಿಂಗ್‌ಗಳು, ಇವುಗಳಿಂದ ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್ ತಯಾರಾಗುತ್ತದೆ',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ದಿನದ ಮೀಟರ್ ಮತ್ತು ಟ್ಯಾಂಕ್ ರೀಡಿಂಗ್‌ಗಳು, ಇವುಗಳಿಂದ ದೈನಂದಿನ ಮಾರಾಟ ರಿಪೋರ್ಟ್ ತಯಾರಾಗುತ್ತದೆ',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ HPCL ಗೆ ಕೊಡಬೇಕಾದ ಬಾಕಿ, ಅದರ ಮೇಲೆ HPCL ವಿಧಿಸಿದ ಬಡ್ಡಿ, HPCL ಗೆ ಬಂದ ಪಾವತಿಗಳು ಮತ್ತು ಪ್ರತಿ ಇಂಧನ ಆರ್ಡರ್ ಯಾವ ಹಂತದಲ್ಲಿದೆ ಎಂಬುದು',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ QA ತಪಾಸಣೆ ರಿಪೋರ್ಟ್‌ಗಳು, ಒಂದೇ ಕಡೆ ಇಟ್ಟಿರುವುದು',
  'any other piece of work the owner asks MDG for': 'ಮಾಲೀಕ MDG ಯನ್ನು ಕೇಳುವ ಯಾವುದೇ ಇತರ ಕೆಲಸ',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'ವಾರ್ಷಿಕ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಬ್ಸಿಡಿ, ಮಾಲೀಕರ ಪರವಾಗಿ IndianOil ನಿಂದ ಕ್ಲೇಮ್ ಮಾಡುವುದು',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil ನ DU OTP ಸ್ವೀಕೃತಿಗಳನ್ನು ಮಾಲೀಕರಿಗಾಗಿ ಗುರುತಿಸಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ, ಇದರಿಂದ ಪೂರೈಕೆ ನಿಲ್ಲುವುದಿಲ್ಲ',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'ತುರ್ತು ಮಾಕ್ ಡ್ರಿಲ್ ರಿಪೋರ್ಟ್, ಎರಡು ಫೋಟೋಗಳು ಮತ್ತು ಅಭ್ಯಾಸ ಮಾಡಿದ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಬಗೆಯಿಂದ, ಮಾಲೀಕರ ಪರವಾಗಿ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'ಮಾಲೀಕರಿಗಾಗಿ IndianOil ನ ಡೀಲರ್ ಘೋಷಣೆಗಳನ್ನು ನವೀಕರಿಸಿ ಇಡಲಾಗುತ್ತದೆ: ದೈನಂದಿನ ಸುರಕ್ಷತಾ ಘೋಷಣೆ, ಎರಡು ಫೋಟೋಗಳಿಂದ ಸಾಪ್ತಾಹಿಕ ವಾಶ್‌ರೂಮ್ ಸ್ವಚ್ಛತಾ ಘೋಷಣೆ ಮತ್ತು ಒಮ್ಮೆ ಮಾತ್ರ ತುಂಬುವ ಪ್ರಮಾಣಿತ ಫಾರ್ಮ್; ಒಮ್ಮೆ ಮಾತ್ರ ತುಂಬುವ Branded Fuels ಫಾರ್ಮ್ ಇನ್ನೂ ಖಾಲಿಯಿದ್ದರೆ MDG ತಂಡಕ್ಕೆ ತಿಳಿಸಲಾಗುತ್ತದೆ',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'ದಿನದ ಟ್ಯಾಂಕರ್ ರಸೀದಿಗಳನ್ನು ಮಾಲೀಕರ ಪರವಾಗಿ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ವೀಕೃತಿ ಮಾಡಲಾಗುತ್ತದೆ, ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು ಅತ್ಯುತ್ತಮ ಎಂದು ತುಂಬಲಾಗುತ್ತದೆ ಮತ್ತು MDG ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ, ಪೋರ್ಟಲ್‌ನ ದೃಢೀಕರಣವನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ನಿಮಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ Today ಪುಟದಲ್ಲಿ Done for you ಅಡಿ ಪಟ್ಟಿ ಮಾಡಲಾಗುತ್ತದೆ',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'ಇಂಧನ ಆರ್ಡರ್‌ಗಳು (ಇಂಡೆಂಟ್‌ಗಳು), ಚಾಟ್‌ನಲ್ಲಿ ಓದಿ ಹೇಳಿದ ಆರ್ಡರ್‌ಗೆ ಮಾಲೀಕ ಹೌದು ಎಂದ ಮೇಲೆ ಮಾಲೀಕರ ಪರವಾಗಿ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇಡಲಾಗುತ್ತದೆ, ಪ್ರತಿ ಆರ್ಡರ್ ಅನ್ನು ಗಮನಿಸಲಾಗುತ್ತದೆ, ಮತ್ತು ಟ್ಯಾಂಕರ್ ನಿಯೋಜನೆಯಾದ ಕ್ಷಣವೇ ಅದರ ಸಂಖ್ಯೆ ಮತ್ತು ಸಾಗಣೆ ಸಮಯದೊಂದಿಗೆ ಮಾಲೀಕರಿಗೆ ಮತ್ತು ಮ್ಯಾನೇಜರ್‌ಗೆ ಚಾಟ್‌ನಲ್ಲಿ ತಿಳಿಸಲಾಗುತ್ತದೆ',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಈಗ ಇರುವ ಇಂಧನ, ಮಾಲೀಕ ಅಥವಾ ಮ್ಯಾನೇಜರ್ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಿದಾಗಲೆಲ್ಲ IRAS ನಿಂದ ಓದಿ, ಪ್ರತಿ ಟ್ಯಾಂಕ್, ಅದರ ಲೀಟರ್ ಮತ್ತು ರೀಡಿಂಗ್ ಸಮಯದೊಂದಿಗೆ ರಿಪೋರ್ಟ್ ಆಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ, ಅದು ಚಾಟ್‌ನಲ್ಲಿ ತಂಡದ ಸಂದೇಶದಿಂದ ತೆರೆಯುತ್ತದೆ',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil ನ ವಿದ್ಯುತ್ ಆಡಿಟ್‌ನ ಬಾಕಿ ಅಂಶಗಳನ್ನು, ಮಾಲೀಕ ಅಥವಾ ಮ್ಯಾನೇಜರ್ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಿದಾಗ ಮಾಲೀಕರ ಪರವಾಗಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮುಚ್ಚಲಾಗುತ್ತದೆ: ಪ್ರತಿ ಅಂಶವನ್ನು ಪಾಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ, ಕೈಗೊಂಡ ಕ್ರಮವನ್ನು ಮಾಡಲಾಗಿದೆ ಎಂದು ಹಾಕಿ, ಉಳಿಸಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ, ಮತ್ತು ಏನನ್ನು ಸಲ್ಲಿಸಲಾಯಿತು ಎಂಬುದನ್ನು ಚಾಟ್‌ನಲ್ಲಿ ತಿಳಿಸಲಾಗುತ್ತದೆ',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಏನಾದರೂ ಕೆಟ್ಟಿದೆ, ಕಾರ್ಡ್ ಮೆಷಿನ್, ಆಟೋಮೇಷನ್, ಡಿಸ್ಪೆನ್ಸರ್ ಅಥವಾ ಬೇರೆ ಸೌಲಭ್ಯ, ಅದನ್ನು ನಿಮ್ಮದೇ ಮಾತುಗಳಲ್ಲಿ ಚಾಟ್‌ನಲ್ಲಿ ತಿಳಿಸಿ, ನೀವು ಹೌದು ಎಂದ ಮೇಲೆ IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದಾಖಲಿಸಲಾಗುತ್ತದೆ, ಹಂತ ಹಂತವಾಗಿ ಗಮನಿಸಲಾಗುತ್ತದೆ, ಮತ್ತು ಅದು ಮತ್ತೆ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ ಎಂದು ನೀವು ಹೇಳಿದಾಗ ಮುಚ್ಚಲಾಗುತ್ತದೆ',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'ಎಂಜಿನಿಯರ್ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನಲ್ಲಿ ಕೆಲಸ ಶುರು ಮಾಡುವ ಮೊದಲು ಬೇಕಾದ ವರ್ಕ್ ಪರ್ಮಿಟ್, ಚಾಟ್‌ನಿಂದಲೇ SDMS ನಲ್ಲಿ ಪಡೆಯಬಹುದು: ಯಾರು ಬಂದಿದ್ದಾರೆ ಮತ್ತು ಯಾವುದಕ್ಕಾಗಿ ಎಂದು ಹೇಳಿ, MDG IndianOil ನ ಫಾರ್ಮ್ ತುಂಬುತ್ತದೆ, ನಿಮ್ಮ ಲೆಟರ್‌ಹೆಡ್‌ನಲ್ಲಿ ಅಧಿಕಾರ ಪತ್ರ ಬರೆಯುತ್ತದೆ, ಪರ್ಮಿಟ್ PDF ಕಳುಹಿಸುತ್ತದೆ ಮತ್ತು ಕೆಲಸ ಮುಗಿದಿದೆ ಎಂದು ನೀವು ಹೇಳಿದಾಗ ಅದನ್ನು ಮುಚ್ಚುತ್ತದೆ',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil ಹಳೆಯ ಪಾಸ್ವರ್ಡ್‌ನ ಅವಧಿ ಮುಗಿಸಿದಾಗ ಹೊಸ SDMS ಪಾಸ್ವರ್ಡ್, ಮಾಲೀಕರ ಫೋನ್‌ಗೆ ಬರುವ OTP ಯಿಂದ ಹೊಂದಿಸಲಾಗುತ್ತದೆ',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'ಹಳೆಯ SDMS ಲಾಗಿನ್‌ಗೆ (IndianOil ನ Business Login) ಹೊಸ ಪಾಸ್ವರ್ಡ್, ಮಾಲೀಕರ ಫೋನ್‌ಗೆ ಬರುವ OTP ಯಿಂದ ಹೊಂದಿಸಲಾಗುತ್ತದೆ',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'ಮಾಲೀಕರು IRAS ಪಾಸ್ವರ್ಡ್ ಮರೆತಾಗ ಹೊಸ ಪಾಸ್ವರ್ಡ್, ಮಾಲೀಕರ ಫೋನ್‌ಗೆ ಬರುವ OTP ಯಿಂದ ಹೊಂದಿಸಲಾಗುತ್ತದೆ',
  'We have your message': 'ನಿಮ್ಮ ಸಂದೇಶ ನಮಗೆ ಬಂದಿದೆ',
  'We are looking at it': 'ನಾವು ಇದನ್ನು ನೋಡುತ್ತಿದ್ದೇವೆ',
  'update by {when}': '{when} ಒಳಗೆ ಮಾಹಿತಿ',
  'We will look at this from 9 am': 'ನಾವು ಬೆಳಿಗ್ಗೆ 9 ಗಂಟೆಯಿಂದ ಇದನ್ನು ನೋಡುತ್ತೇವೆ',
  'We are on it · update by {when}': 'ನಾವು ಇದರ ಮೇಲೆ ಇದ್ದೇವೆ · {when} ಒಳಗೆ ಮಾಹಿತಿ',
  'Taking a little longer than we said': 'ನಾವು ಹೇಳಿದ್ದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸಮಯ ಆಗುತ್ತಿದೆ',
  'Done ✓': 'ಆಯಿತು ✓',
  "Send yesterday's DSR again": 'ನಿನ್ನೆಯ DSR ಅನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ',
  'How much diesel did we sell today?': 'ಇಂದು ನಾವು ಎಷ್ಟು ಡೀಸೆಲ್ ಮಾರಾಟ ಮಾಡಿದ್ದೇವೆ?',
  'How much variation is there in diesel?': 'ಡೀಸೆಲ್‌ನಲ್ಲಿ ಎಷ್ಟು ವ್ಯತ್ಯಾಸ ಇದೆ?',
  'How much due do I have to pay today?': 'ಇಂದು ನಾನು ಎಷ್ಟು ಬಾಕಿ ಪಾವತಿಸಬೇಕು?',
  'How much DOD is left?': 'DOD ಎಷ್ಟು ಉಳಿದಿದೆ?',
  'How much of my credit limit is left?': 'ನನ್ನ ಕ್ರೆಡಿಟ್ ಮಿತಿಯಲ್ಲಿ ಎಷ್ಟು ಉಳಿದಿದೆ?',
  'Place a load of 12 KL HSD': '12 KL HSD ಲೋಡ್ ಆರ್ಡರ್ ಮಾಡಿ',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'ನಾಳೆಗೆ 8 KL ಡೀಸೆಲ್ ಮತ್ತು 4 KL ಪೆಟ್ರೋಲ್ ಆರ್ಡರ್ ಮಾಡಿ',
  'Cancel this order': 'ಈ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದುಮಾಡಿ',
  'How much stock do I have?': 'ನನ್ನ ಬಳಿ ಎಷ್ಟು ಸ್ಟಾಕ್ ಇದೆ?',
  'How much diesel is left in the tank?': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಎಷ್ಟು ಡೀಸೆಲ್ ಉಳಿದಿದೆ?',
  'What does the load plan say?': 'ಲೋಡ್ ಪ್ಲಾನ್ ಏನು ಹೇಳುತ್ತದೆ?',
  'Show me the tanker plan for the next few days': 'ಮುಂದಿನ ಕೆಲವು ದಿನಗಳ ಟ್ಯಾಂಕರ್ ಪ್ಲಾನ್ ತೋರಿಸಿ',
  'Is my supply open or stopped?': 'ನನ್ನ ಪೂರೈಕೆ ತೆರೆದಿದೆಯೇ ಅಥವಾ ನಿಂತಿದೆಯೇ?',
  'How many of today’s tank water checks are recorded?':
    'ಇಂದಿನ ಟ್ಯಾಂಕ್ ನೀರಿನ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಎಷ್ಟು ದಾಖಲಾಗಿವೆ?',
  'Washroom cleanliness': 'ವಾಶ್‌ರೂಮ್ ಸ್ವಚ್ಛತೆ',
  'MDG & Customer Service Standard': 'MDG ಮತ್ತು ಗ್ರಾಹಕ ಸೇವಾ ಮಾನದಂಡ',
  'Branded fuels': 'ಬ್ರ್ಯಾಂಡೆಡ್ ಇಂಧನಗಳು',
  'Dealer commission paid': 'ಡೀಲರ್ ಕಮಿಷನ್ ಪಾವತಿಸಲಾಗಿದೆ',
  'Licence fee (SSLF) recovered': 'ಲೈಸೆನ್ಸ್ ಶುಲ್ಕ (SSLF) ವಸೂಲಿ ಮಾಡಲಾಗಿದೆ',
  'Xtra Power machine monthly rental': 'Xtra Power ಮೆಷಿನ್ ಮಾಸಿಕ ಬಾಡಿಗೆ',
  'K0 merchant consent charge': 'K0 ಮರ್ಚೆಂಟ್ ಒಪ್ಪಿಗೆ ಶುಲ್ಕ',
  'Machinery lease / rental charge': 'ಯಂತ್ರೋಪಕರಣ ಲೀಸ್ / ಬಾಡಿಗೆ ಶುಲ್ಕ',
  'Site modernisation EMI recovered': 'ಸೈಟ್ ಆಧುನೀಕರಣ EMI ವಸೂಲಿ ಆಗಿದೆ',
  'Corpus fund EMI recovered': 'ಕಾರ್ಪಸ್ ಫಂಡ್ EMI ವಸೂಲಿ ಆಗಿದೆ',
  'Fleet card settlement reversed': 'ಫ್ಲೀಟ್ ಕಾರ್ಡ್ ಇತ್ಯರ್ಥ ರದ್ದಾಗಿದೆ',
  'Indian Oil': 'ಇಂಡಿಯನ್ ಆಯಿಲ್',
  'Bharat Petroleum': 'ಭಾರತ್ ಪೆಟ್ರೋಲಿಯಂ',
  'Hindustan Petroleum': 'ಹಿಂದೂಸ್ತಾನ್ ಪೆಟ್ರೋಲಿಯಂ',
  '{0} tank gave no reading and is not counted':
    '{0} ಟ್ಯಾಂಕ್ ಯಾವುದೇ ರೀಡಿಂಗ್ ನೀಡಿಲ್ಲ, ಆದ್ದರಿಂದ ಲೆಕ್ಕಕ್ಕೆ ಸೇರಿಸಿಲ್ಲ',
  '{0} tanks gave no reading and are not counted':
    '{0} ಟ್ಯಾಂಕ್‌ಗಳು ಯಾವುದೇ ರೀಡಿಂಗ್ ನೀಡಿಲ್ಲ, ಆದ್ದರಿಂದ ಲೆಕ್ಕಕ್ಕೆ ಸೇರಿಸಿಲ್ಲ',
  'Complaint filed, number {0}.': 'ದೂರು ದಾಖಲಾಗಿದೆ, ಸಂಖ್ಯೆ {0}.',
  'Complaint filed.': 'ದೂರು ದಾಖಲಾಗಿದೆ.',
  'Complaint filed again, new number {0}.': 'ದೂರು ಮತ್ತೆ ದಾಖಲಾಗಿದೆ, ಹೊಸ ಸಂಖ್ಯೆ {0}.',
  'Complaint filed again.': 'ದೂರು ಮತ್ತೆ ದಾಖಲಾಗಿದೆ.',
  'Complaint filed ({0})': 'ದೂರು ದಾಖಲಾಗಿದೆ ({0})',
  'Engineer {0} ({1}) is on it.': 'ಎಂಜಿನಿಯರ್ {0} ({1}) ಇದನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ.',
  'Engineer {0} is on it.': 'ಎಂಜಿನಿಯರ್ {0} ಇದನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ.',
  'He is expected within {0} hours.': 'ಅವರು {0} ಗಂಟೆಗಳ ಒಳಗೆ ಬರುವ ನಿರೀಕ್ಷೆ ಇದೆ.',
  "Your Dealer's Kavach bill was due on {0}.":
    'ನಿಮ್ಮ Dealer Kavach ಬಿಲ್ ಪಾವತಿಸಬೇಕಾದ ದಿನಾಂಕ {0} ಆಗಿತ್ತು.',
  'Tanker number now: {0} (was {1})': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ ಈಗ: {0} (ಮೊದಲು {1} ಇತ್ತು)',
  'Tanker number now: {0}': 'ಟ್ಯಾಂಕರ್ ಸಂಖ್ಯೆ ಈಗ: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ಟ್ಯಾಂಕರ್ {0} ಗೆ ನಿಮ್ಮ ಪರವಾಗಿ ನಾವು ಸ್ವೀಕೃತಿಯನ್ನು ನಮೂದಿಸಿದ್ದೇವೆ. ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು {1} ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ; ನಾವು ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ಟ್ಯಾಂಕರ್ {0} ({1} ಇನ್ವಾಯ್ಸ್‌ಗಳು) ಗೆ ನಿಮ್ಮ ಪರವಾಗಿ ನಾವು ಸ್ವೀಕೃತಿಯನ್ನು ನಮೂದಿಸಿದ್ದೇವೆ. ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು {2} ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ; ನಾವು ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ಟ್ಯಾಂಕರ್‌ಗೆ ನಿಮ್ಮ ಪರವಾಗಿ ನಾವು ಸ್ವೀಕೃತಿಯನ್ನು ನಮೂದಿಸಿದ್ದೇವೆ. ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು {0} ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ; ನಾವು ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ಟ್ಯಾಂಕರ್‌ಗೆ ({0} ಇನ್ವಾಯ್ಸ್‌ಗಳು) ನಿಮ್ಮ ಪರವಾಗಿ ನಾವು ಸ್ವೀಕೃತಿಯನ್ನು ನಮೂದಿಸಿದ್ದೇವೆ. ವಾಹನದ ಸ್ಥಿತಿಯನ್ನು {1} ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ; ನಾವು ವಾಹನವನ್ನು ತಪಾಸಣೆ ಮಾಡಿಲ್ಲ.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'ದಯವಿಟ್ಟು ಗಮನಿಸಿ: ಪೋರ್ಟಲ್ ಕೊರತೆಯನ್ನು ತೋರಿಸುತ್ತಿದೆ. ನಾವು ಯಾವುದೇ ಕ್ಲೈಮ್ ಸಲ್ಲಿಸಿಲ್ಲ; ಬದಲಾವಣೆ ಬೇಕಿದ್ದರೆ ದಯವಿಟ್ಟು ನಿಮ್ಮ IndianOil ಸೇಲ್ಸ್ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ {0} DU OTP ಸ್ವೀಕೃತಿಗಳು ಬಾಕಿ ಇವೆ:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಒಂದು DU OTP ಸ್ವೀಕೃತಿ ಬಾಕಿ ಇದೆ:',
  '• DU {0}, nozzle {1} — {2}': '• ಡಿಸ್ಪೆನ್ಸರ್ {0}, ನಾಜಲ್ {1} — {2}',
  'Tank {0}': 'ಟ್ಯಾಂಕ್ {0}',
  '{0} total ({1} tanks)': 'ಒಟ್ಟು {0} ({1} ಟ್ಯಾಂಕ್‌ಗಳು)',
  'Read at {0}': '{0} ಕ್ಕೆ ಓದಿದ್ದು',
  '{0} of {1} windows recorded': '{1} ಅವಧಿಗಳ ಪೈಕಿ {0} ದಾಖಲಾಗಿವೆ',
  '{0} to {1}': '{0} ರಿಂದ {1}',
  '{0}evaporation & handling on sales ({1} L)':
    '{0}ಮಾರಾಟದ ಮೇಲೆ ಆವಿಯಾಗುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ ({1} ಲೀಟರ್)',
  'Stock at 6 AM, {0}': 'ಬೆಳಿಗ್ಗೆ 6 ಗಂಟೆಯ ಸ್ಟಾಕ್, {0}',
  'Tanker {0}': 'ಟ್ಯಾಂಕರ್ {0}',
  'Order on {0}': '{0} ರಂದು ಆರ್ಡರ್',
  'Unload on {0}': '{0} ರಂದು ಅನ್‌ಲೋಡ್',
  'Orders for the next {0} days': 'ಮುಂದಿನ {0} ದಿನಗಳ ಆರ್ಡರ್‌ಗಳು',
  'Deposit {0} before ordering': 'ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು {0} ಜಮಾ ಮಾಡಿ',
  'Credit covers this tanker ({0} available)': 'ಕ್ರೆಡಿಟ್ ಈ ಟ್ಯಾಂಕರ್‌ಗೆ ಸಾಕಾಗುತ್ತದೆ ({0} ಲಭ್ಯವಿದೆ)',
  '{0} of {1} · full list in the app': '{1} ರಲ್ಲಿ {0} · ಪೂರ್ಣ ಪಟ್ಟಿ ಆ್ಯಪ್‌ನಲ್ಲಿದೆ',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} ರಲ್ಲಿ ಇತ್ತೀಚಿನ {0} ತೋರಿಸಲಾಗಿದೆ — ಕೆಳಗಿನ ಮೊತ್ತಗಳು ಎಲ್ಲಾ {1} ಅನ್ನೂ ಒಳಗೊಂಡಿವೆ',
  'Charged, of these {0}': 'ಚಾರ್ಜ್ ಮಾಡಲಾಗಿದೆ, ಇವುಗಳಲ್ಲಿ {0}',
  'Paid to you, of these {0}': 'ನಿಮಗೆ ಪಾವತಿಸಲಾಗಿದೆ, ಇವುಗಳಲ್ಲಿ {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} ಸ್ಥಿತಿ(ಗಳನ್ನು) ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಲು ಆಗಲಿಲ್ಲ — ದಯವಿಟ್ಟು ಅವುಗಳನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
  'Short: {0} L': 'ಕೊರತೆ: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: ಒಟ್ಟು ಕೊರತೆ {1} L · ಕ್ಲೈಮ್ ಕೊರತೆ {2} L',
  'and {0} more — see the app': 'ಮತ್ತು ಇನ್ನೂ {0} — ಆ್ಯಪ್‌ನಲ್ಲಿ ನೋಡಿ',
  '{0} items': '{0} ಐಟಂಗಳು',
  '{0} items pending': '{0} ಐಟಂಗಳು ಬಾಕಿ ಇವೆ',
  '{0} acknowledgements': '{0} ಸ್ವೀಕೃತಿಗಳು',
  'Order {0} is cancelled on the portal.': 'ಆರ್ಡರ್ {0} ಅನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಲಾಗಿದೆ.',
  'Your order is cancelled on the portal.': 'ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರದ್ದುಮಾಡಲಾಗಿದೆ.',
  'The portal did not cancel order {0}.': 'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ {0} ಅನ್ನು ರದ್ದುಮಾಡಲಿಲ್ಲ.',
  'The portal did not cancel your order.': 'ಪೋರ್ಟಲ್ ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದುಮಾಡಲಿಲ್ಲ.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ಆರ್ಡರ್ {0} ಗೆ ರದ್ದುಮಾಡಿ ಒತ್ತಲಾಗಿತ್ತು, ಆದರೆ ಪೋರ್ಟಲ್‌ನ ಉತ್ತರವನ್ನು ಓದಲು ಆಗಲಿಲ್ಲ. ನಾವು ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'ನಿಮ್ಮ ಆರ್ಡರ್‌ಗೆ ರದ್ದುಮಾಡಿ ಒತ್ತಲಾಗಿತ್ತು, ಆದರೆ ಪೋರ್ಟಲ್‌ನ ಉತ್ತರವನ್ನು ಓದಲು ಆಗಲಿಲ್ಲ. ನಾವು ಆರ್ಡರ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ಆರ್ಡರ್ {0} ಅನ್ನು ರದ್ದುಮಾಡಲಾಗಿಲ್ಲ — 30 ನಿಮಿಷಗಳೊಳಗೆ ಪೋರ್ಟಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಲು ಆಗಲಿಲ್ಲ.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದುಮಾಡಲಾಗಿಲ್ಲ — 30 ನಿಮಿಷಗಳೊಳಗೆ ಪೋರ್ಟಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಲು ಆಗಲಿಲ್ಲ.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ಆರ್ಡರ್ {0} ಈಗ IndianOil ಆರ್ಡರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ರದ್ದುಮಾಡಲು ಏನೂ ಉಳಿದಿಲ್ಲ. ನಾವು ಏನನ್ನೂ ಬದಲಾಯಿಸಿಲ್ಲ.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ನಿಮ್ಮ ಆರ್ಡರ್ ಈಗ IndianOil ಆರ್ಡರ್ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ರದ್ದುಮಾಡಲು ಏನೂ ಉಳಿದಿಲ್ಲ. ನಾವು ಏನನ್ನೂ ಬದಲಾಯಿಸಿಲ್ಲ.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ಆರ್ಡರ್ {0} ಅನ್ನು ರದ್ದುಮಾಡಲಾಗಿಲ್ಲ — ಪೋರ್ಟಲ್ ಅದನ್ನು ರದ್ದುಮಾಡುವ ಆಯ್ಕೆಯನ್ನು ನೀಡಲಿಲ್ಲ, ಅಥವಾ ನಾವು ಆಯ್ಕೆಮಾಡಬಹುದಾದ ಯಾವುದೇ ಕಾರಣವನ್ನು ನೀಡಲಿಲ್ಲ. ಏನೂ ಬದಲಾಗಿಲ್ಲ.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು ರದ್ದುಮಾಡಲಾಗಿಲ್ಲ — ಪೋರ್ಟಲ್ ಅದನ್ನು ರದ್ದುಮಾಡುವ ಆಯ್ಕೆಯನ್ನು ನೀಡಲಿಲ್ಲ, ಅಥವಾ ನಾವು ಆಯ್ಕೆಮಾಡಬಹುದಾದ ಯಾವುದೇ ಕಾರಣವನ್ನು ನೀಡಲಿಲ್ಲ. ಏನೂ ಬದಲಾಗಿಲ್ಲ.',
  'IndianOil has stopped your supply until it is submitted.':
    'ಸಲ್ಲಿಸುವವರೆಗೆ IndianOil ನಿಮ್ಮ ಪೂರೈಕೆಯನ್ನು ನಿಲ್ಲಿಸಿದೆ.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'ಇದನ್ನು ಬೇಗ ಸಲ್ಲಿಸಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ IndianOil ನಿಮ್ಮ ಪೂರೈಕೆಯನ್ನು ನಿಲ್ಲಿಸಬಹುದು.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'ನಾವು ಇದನ್ನು ನಿಮ್ಮ ಪರವಾಗಿ ಸಲ್ಲಿಸುತ್ತೇವೆ. ಕೆಳಗಿನ “ನನ್ನ ಬದಲು ನೀವು ಮಾಡಿ” ಒತ್ತಿ, ಅದು ಕೇಳುವುದನ್ನು ಕಳುಹಿಸಿ.',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'ನಾವು DU OTP ಸ್ವೀಕೃತಿಯನ್ನು IndianOil ಗೆ ಸಲ್ಲಿಸಿದ್ದೇವೆ:',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಲು ಸಹಾಯ',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: ನಾಜಲ್ ಸಿಬ್ಬಂದಿಯನ್ನು ಸೇರಿಸಿ',
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾಲೀಕ ಹೆಸರು ಮತ್ತು 6 ಅಂಕೆಯ PIN ನೊಂದಿಗೆ ನಾಜಲ್ ಮ್ಯಾನ್‌ನನ್ನು ಸೇರಿಸುತ್ತಾರೆ; ಅವನು ಬಂಕ್‌ನ ಫೋನ್‌ನಲ್ಲಿ ಲಾಗಿನ್ ಆಗುತ್ತಾನೆ, ಅಥವಾ ಮಾಲೀಕರ WhatsApp ಗೆ ಬರುವ ಕೋಡ್‌ನಿಂದ ಅವನ ಸ್ವಂತ ಫೋನ್ ಸೇರುತ್ತದೆ; ಅವನು ಬಿಟ್ಟು ಹೋದಾಗ ಅವನನ್ನು ಆಫ್ ಮಾಡಲಾಗುತ್ತದೆ.',
  'Add a nozzle man': 'ನಾಜಲ್ ಸಿಬ್ಬಂದಿಯನ್ನು ಸೇರಿಸಿ',
  'Menu, then Staff': 'ಮೆನು, ನಂತರ ಸಿಬ್ಬಂದಿ',
  'New person: name and role': 'ಹೊಸ ವ್ಯಕ್ತಿ: ಹೆಸರು ಮತ್ತು ಪಾತ್ರ',
  'A 6-digit PIN, then Save': '6 ಅಂಕೆಯ PIN, ನಂತರ Save',
  'Signing in on the pump phone': 'ಬಂಕ್‌ನ ಫೋನ್‌ನಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡುವುದು',
  'His own phone: send him the steps': 'ಅವರ ಸ್ವಂತ ಫೋನ್: ಅವರಿಗೆ ಹಂತಗಳನ್ನು ಕಳುಹಿಸಿ',
  'On his phone: add it to the pump': 'ಅವರ ಫೋನ್‌ನಲ್ಲಿ: ಅದನ್ನು ಬಂಕ್‌ಗೆ ಸೇರಿಸಿ',
  'The WhatsApp code, then his PIN': 'WhatsApp ಕೋಡ್, ನಂತರ ಅವನ PIN',
  'Switch off one who leaves': 'ಬಿಟ್ಟು ಹೋಗುವವರನ್ನು ಆಫ್ ಮಾಡಿ',
  'After switching off': 'ಆಫ್ ಮಾಡಿದ ನಂತರ',
  'His name on every fill': 'ಪ್ರತಿ ಫಿಲ್‌ನಲ್ಲಿ ಅವರ ಹೆಸರು',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: ಬಿಲ್‌ನ ಲೆಟರ್‌ಹೆಡ್, ಮತ್ತು ಬಿಲ್ ಎಷ್ಟು ಗಂಟೆಯವರೆಗೆ ನಡೆಯುತ್ತದೆ',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"Pump details" ನಲ್ಲಿ ಎರಡು ಲೋಗೋಗಳು, ಹೆಸರಿನ ಕೆಳಗಿನ ಸಾಲು ಮತ್ತು ಬಿಲ್‌ಗಳಲ್ಲಿ ಮುದ್ರಿಸುವ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಿ, ಅಥವಾ ಮುದ್ರಿತ ಲೆಟರ್‌ಹೆಡ್‌ನ ಫೋಟೋ ಸೇರಿಸಿ; "Make a bill" ನಲ್ಲಿ ಬಿಲ್ ಎಷ್ಟು ಗಂಟೆಯವರೆಗೆ ನಡೆಯಬೇಕು ಎಂದು ಆಯ್ಕೆಮಾಡಿ.',
  'the bill’s letterhead, and till what time a bill runs':
    'ಬಿಲ್‌ನ ಲೆಟರ್‌ಹೆಡ್, ಮತ್ತು ಬಿಲ್ ಎಷ್ಟು ಗಂಟೆಯವರೆಗೆ ನಡೆಯುತ್ತದೆ',
  'The two logos': 'ಎರಡು ಲೋಗೋಗಳು',
  'Name and numbers': 'ಹೆಸರು ಮತ್ತು ಸಂಖ್ಯೆಗಳು',
  'Or a picture of the letterhead': 'ಅಥವಾ ಲೆಟರ್‌ಹೆಡ್‌ನ ಚಿತ್ರ',
  'Till what time': 'ಎಷ್ಟು ಗಂಟೆಯವರೆಗೆ',
  'The letterhead on the bill': 'ಬಿಲ್‌ನ ಮೇಲಿನ ಲೆಟರ್‌ಹೆಡ್',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: ದಿನದ ಕೆಲಸ (ಫಿಲ್‌ಗಳು, ಲೈಟ್‌ಗಳು, ಬಿಲ್‌ಗಳು, ಪಾವತಿಗಳು)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'ನಾಜಲ್ ಮ್ಯಾನ್‌ನ ದಿನ: ಹೆಸರು ಮತ್ತು PIN, ಟ್ರಕ್ ನಂಬರ್, ಹಸಿರು ಕಾರ್ಡ್, ರೂಪಾಯಿ ಟೈಪ್ ಮಾಡುವುದು, ಫೋಟೋ ಮತ್ತು Done; ಕೆಂಪು ಮತ್ತು ಹಳದಿ ಕಾರ್ಡ್‌ಗಳು; "My fills today"; ನಂತರ ಮಾಲೀಕರ ದಿನ: ಒಟ್ಟು ಬಾಕಿ, ಬಿಲ್‌ಗಳು ಮತ್ತು ಬಂದ ಪಾವತಿಗಳು.',
  'the daily work (fills, lights, bills, payments)':
    'ದಿನದ ಕೆಲಸ (ಫಿಲ್‌ಗಳು, ಲೈಟ್‌ಗಳು, ಬಿಲ್‌ಗಳು, ಪಾವತಿಗಳು)',
  'At the nozzle': 'ನಾಜಲ್ ಬಳಿ',
  'My fills today': 'ಇಂದಿನ ನನ್ನ ಫಿಲ್‌ಗಳು',
  'The owner’s day': 'ಮಾಲೀಕರ ದಿನ',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: ಹಸಿರು, ಕೆಂಪು ಮತ್ತು ಅಂಬರ್ ಕಾರ್ಡ್, ಹಾಗೂ ತಪ್ಪಾದ ಫಿಲ್ ಸರಿಪಡಿಸುವುದು',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'ನಾಜಲ್‌ನಲ್ಲಿ: ಹಸಿರು ಎಂದರೆ ಫಿಲ್ ಮಾಡಿ; ಕೆಂಪು ಎಂದರೆ ಇಂದು ರಿಕ್ವೆಸ್ಟ್ ಇಲ್ಲ (ಕ್ರೆಡಿಟ್ ಇಲ್ಲ, ನಗದು ಆಗುತ್ತದೆ); ರೂಪಾಯಿ ಉಳಿದಿರುವ ಕ್ರೆಡಿಟ್ ಮೀರಿದರೆ ಮ್ಯಾನೇಜರ್‌ನ PIN ಬೇಕು. ತಪ್ಪಾದ ಫಿಲ್ ಅನ್ನು ಎರಡು ನಿಮಿಷಗಳ ಒಳಗೆ "Fix" ಮೂಲಕ ಸರಿಪಡಿಸಲಾಗುತ್ತದೆ.',
  'the green, red and amber card, and fixing a wrong fill':
    'ಹಸಿರು, ಕೆಂಪು ಮತ್ತು ಅಂಬರ್ ಕಾರ್ಡ್, ಹಾಗೂ ತಪ್ಪಾದ ಫಿಲ್ ಸರಿಪಡಿಸುವುದು',
  'The green card': 'ಹಸಿರು ಕಾರ್ಡ್',
  'The red card': 'ಕೆಂಪು ಕಾರ್ಡ್',
  'More than the credit left': 'ಉಳಿದಿರುವ ಕ್ರೆಡಿಟ್‌ಗಿಂತ ಹೆಚ್ಚು',
  'A wrong fill': 'ತಪ್ಪಾದ ಫಿಲ್',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: ತಪ್ಪಾದ ಅಥವಾ ಮರೆತುಹೋದ PIN (Pump ಆ್ಯಪ್)',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'ತಪ್ಪಾದ PIN ಹಾಕಿದರೆ ಇನ್ನೆಷ್ಟು ಪ್ರಯತ್ನಗಳು ಉಳಿದಿವೆ ಎಂದು ತೋರಿಸುತ್ತದೆ; ಐದು ತಪ್ಪಾದ ಪ್ರಯತ್ನಗಳಾದರೆ ಹದಿನೈದು ನಿಮಿಷ ಲಾಕ್ ಆಗುತ್ತದೆ. ಮಾಲೀಕ PIN ಅನ್ನು Staff ನಿಂದ ಬದಲಾಯಿಸುತ್ತಾರೆ, ನಿಮ್ಮ ಸ್ವಂತ PIN ಅನ್ನು ನೀವು Menu ನಿಂದ ಬದಲಾಯಿಸುತ್ತೀರಿ, ಮತ್ತು ಪ್ರಾಥಮಿಕ ಮಾಲೀಕರು ಲಾಕ್ ಆದರೆ MDG ಗೆ ಕರೆ ಮಾಡಿ.',
  'a wrong or forgotten PIN (Pump app)': 'ತಪ್ಪಾದ ಅಥವಾ ಮರೆತುಹೋದ PIN (Pump ಆ್ಯಪ್)',
  'A wrong PIN': 'ತಪ್ಪಾದ PIN',
  'The owner changes the PIN': 'ಮಾಲೀಕ PIN ಬದಲಾಯಿಸುತ್ತಾರೆ',
  'Try again': 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  'Changing your own PIN': 'ನಿಮ್ಮ ಸ್ವಂತ PIN ಬದಲಾಯಿಸುವುದು',
  'The primary owner’s PIN': 'ಪ್ರಾಥಮಿಕ ಮಾಲೀಕರ PIN',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: ನಿಮ್ಮ ಸ್ವಂತ ಫೋನ್‌ನಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಸೇರಿ (ಯಾವ ಬಟನ್?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'ಈಗಾಗಲೇ Khata Kavach ನಲ್ಲಿರುವ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಸೇರುವುದು: "Add this phone to a pump" ಒತ್ತಿ, ಪ್ರಾಥಮಿಕ ಮಾಲೀಕರ ನಂಬರ್ ಟೈಪ್ ಮಾಡಿ, ಕೋಡ್ ಅವರ WhatsApp ಗೆ ಹೋಗುತ್ತದೆ, ನಂತರ ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು PIN. ಮತ್ತು ತಪ್ಪಾದ ಬಟನ್ ಒತ್ತಿದರೆ ಏನು ಮಾಡಬೇಕು.',
  'join a pump with your own phone (which button?)':
    'ನಿಮ್ಮ ಸ್ವಂತ ಫೋನ್‌ನಿಂದ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗೆ ಸೇರಿ (ಯಾವ ಬಟನ್?)',
  'The right button': 'ಸರಿಯಾದ ಬಟನ್',
  'The owner’s number': 'ಮಾಲೀಕರ ನಂಬರ್',
  'The code': 'ಕೋಡ್',
  'Your name, your PIN': 'ನಿಮ್ಮ ಹೆಸರು, ನಿಮ್ಮ PIN',
  'Tapped the wrong button?': 'ತಪ್ಪು ಬಟನ್ ಒತ್ತಿದಿರಾ?',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: ಮಾಲೀಕರನ್ನಾಗಿ ಮಾಡಿ, ಅಥವಾ ಮ್ಯಾನೇಜರ್ ಸ್ಥಾನಕ್ಕೆ ಇಳಿಯಿರಿ',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾಲೀಕ ಯಾರನ್ನಾದರೂ ಮಾಲೀಕರನ್ನಾಗಿ, ಅಥವಾ ಒಬ್ಬ ಮಾಲೀಕನನ್ನು ಮ್ಯಾನೇಜರ್ ಆಗಿ ಮಾಡಬಹುದು. ಪ್ರಾಥಮಿಕ ಮಾಲೀಕರು (ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಿದವರು) ಮೊದಲು ಈ ಪಾತ್ರವನ್ನು ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರ WhatsApp ಗೆ ಬರುವ ಕೋಡ್ ಮೂಲಕ ಹಸ್ತಾಂತರಿಸುತ್ತಾರೆ, ನಂತರ ಕೆಳಗಿಳಿಯಬಹುದು. ಮ್ಯಾನೇಜರ್‌ಗಳು ಮತ್ತು ನಾಜಲ್ ಮ್ಯಾನ್‌ಗಳು ಹೀಗೆ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
  'Make an owner, or step down': 'ಮಾಲೀಕರನ್ನಾಗಿ ಮಾಡಿ, ಅಥವಾ ಸ್ಥಾನ ಬಿಡಿ',
  'Menu, Staff, and Owner as the role': 'ಮೆನು, ಸಿಬ್ಬಂದಿ, ಮತ್ತು ಪಾತ್ರವಾಗಿ ಮಾಲೀಕ',
  'The app explains first, then Yes': 'ಆ್ಯಪ್ ಮೊದಲು ವಿವರಿಸುತ್ತದೆ, ನಂತರ ಹೌದು ಒತ್ತಿ',
  'Make another owner a manager': 'ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರನ್ನು ಮ್ಯಾನೇಜರ್ ಮಾಡಿ',
  'After he becomes a manager': 'ಅವರು ಮ್ಯಾನೇಜರ್ ಆದ ನಂತರ',
  'The primary owner hands over first': 'ಮುಖ್ಯ ಮಾಲೀಕ ಮೊದಲು ಹಸ್ತಾಂತರಿಸುತ್ತಾರೆ',
  'Make another owner the primary': 'ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರನ್ನು ಮುಖ್ಯ ಮಾಲೀಕರನ್ನಾಗಿ ಮಾಡಿ',
  'Your PIN, then their mobile': 'ನಿಮ್ಮ PIN, ನಂತರ ಅವರ ಮೊಬೈಲ್',
  'The code from their WhatsApp': 'ಅವರ WhatsApp ನಿಂದ ಬಂದ ಕೋಡ್',
  'Now your own name, then Manager': 'ಈಗ ನಿಮ್ಮ ಸ್ವಂತ ಹೆಸರು, ನಂತರ ಮ್ಯಾನೇಜರ್',
  'Step down to manager yourself': 'ನೀವೇ ಮ್ಯಾನೇಜರ್ ಸ್ಥಾನಕ್ಕೆ ಇಳಿಯಿರಿ',
  'Only an owner decides': 'ಮಾಲೀಕ ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತಾರೆ',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: ಹೊಸ ವ್ಯಕ್ತಿಗೆ ಫೋನ್ ಕೊಡಿ (ಮಾಲೀಕರಿಗಾಗಿ)',
  'give a new person a phone (for the owner)': 'ಹೊಸ ವ್ಯಕ್ತಿಗೆ ಫೋನ್ ಕೊಡಿ (ಮಾಲೀಕರಿಗಾಗಿ)',
  'The Phones page': 'ಫೋನ್‌ಗಳ ಪುಟ',
  'Confirm your number first': 'ಮೊದಲು ನಿಮ್ಮ ನಂಬರ್ ಖಚಿತಪಡಿಸಿ',
  'Send it to the new person': 'ಹೊಸ ವ್ಯಕ್ತಿಗೆ ಕಳುಹಿಸಿ',
  'Who gets the code': 'ಕೋಡ್ ಯಾರಿಗೆ ಸಿಗುತ್ತದೆ',
  'His first PIN': 'ಅವನ ಮೊದಲ PIN',
  'Switch a phone off': 'ಫೋನ್ ಆಫ್ ಮಾಡಿ',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: ಬಾಕಿ ಎಷ್ಟು, ಅದನ್ನು ಕೇಳುವುದು, ಬಿಲ್ ಮಾಡುವುದು, ಪಾವತಿ ದಾಖಲಿಸುವುದು',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"Total owed" ನಲ್ಲಿ ಇಂದಿನ ಕ್ರೆಡಿಟ್ ಮತ್ತು ತಿಂಗಳನ್ನು ನೋಡಿ; ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್‌ನ ಪುಟದಿಂದ WhatsApp ನಲ್ಲಿ ಕೇಳಿ; "Make bill" ಮೂಲಕ ನಂಬರ್ ಇರುವ ಬಿಲ್ ಮಾಡಿ ಕಳುಹಿಸಿ; "Money received" ಮೂಲಕ ಹಣವನ್ನು ದಾಖಲಿಸಿ.',
  'what is owed, asking for it, making a bill, recording a payment':
    'ಬಾಕಿ ಎಷ್ಟು, ಅದನ್ನು ಕೇಳುವುದು, ಬಿಲ್ ಮಾಡುವುದು, ಪಾವತಿ ದಾಖಲಿಸುವುದು',
  'How much is owed': 'ಎಷ್ಟು ಬಾಕಿ ಇದೆ',
  'Ask for the money': 'ಹಣ ಕೇಳಿ',
  'Make the bill': 'ಬಿಲ್ ಮಾಡಿ',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: ಬಂಕ್‌ನ ಬ್ಯಾಂಕ್ ಖಾತೆ (ಬ್ಯಾಂಕ್ ಮತ್ತು ಕೊನೆಯ ನಾಲ್ಕು ಅಂಕೆಗಳು)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'ಪಾವತಿ ಆಗಿದೆ ಎಂದು ಒಂದು ಅಲರ್ಟ್ ಹೇಳುತ್ತದೆ; ಹಣ ಖಾತೆಗೆ ತಲುಪಿದೆ ಎಂದು ಬ್ಯಾಂಕ್ ಖಚಿತಪಡಿಸುತ್ತದೆ. ಬಂಕ್‌ನ ಆನ್‌ಲೈನ್ ಹಣ ಹೋಗುವ ಖಾತೆಯ ಬ್ಯಾಂಕ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಅದರ ಕೊನೆಯ ನಾಲ್ಕು ಅಂಕೆಗಳನ್ನು ಮಾತ್ರ ಟೈಪ್ ಮಾಡಿ. ಪೂರ್ಣ ಖಾತೆ ಸಂಖ್ಯೆ, ಪಾಸ್ವರ್ಡ್, PIN ಅಥವಾ OTP ಎಂದಿಗೂ ಬೇಡ.',
  'the pump’s bank account (the bank and last four digits)':
    'ಬಂಕ್‌ನ ಬ್ಯಾಂಕ್ ಖಾತೆ (ಬ್ಯಾಂಕ್ ಮತ್ತು ಕೊನೆಯ ನಾಲ್ಕು ಅಂಕೆಗಳು)',
  Why: 'ಏಕೆ',
  'Pick the bank': 'ಬ್ಯಾಂಕ್ ಆಯ್ಕೆಮಾಡಿ',
  'The last four digits': 'ಕೊನೆಯ ನಾಲ್ಕು ಅಂಕೆಗಳು',
  Done: 'ಆಯಿತು',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: ಕಾರ್ಡ್ ಮಷಿನ್, ಇದರಿಂದ ಕಾರ್ಡ್ ಹಣ ಸರಿಯಾದ ದಿನ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'ಕಾರ್ಡ್ ಹಣ ಮರುದಿನ ಒಂದೇ ಮೊತ್ತವಾಗಿ ಬ್ಯಾಂಕ್‌ಗೆ ಬರುತ್ತದೆ; ಮಷಿನ್ ಸೇರಿಸಿದರೆ ಅದು ಸರಿಯಾದ ದಿನ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ. ಮಷಿನ್‌ನ ಹೆಸರು, ಅದು ಯಾರದ್ದು, ಯಾವ ಖಾತೆ. ಕೀ ಸೇರಿಸಿರುವ Paytm ಅಥವಾ PhonePe ಮಷಿನ್‌ಗೆ ಬೇರೇನೂ ಬೇಕಿಲ್ಲ; ಬೇರೆ ಮಷಿನ್‌ಗಳಿಗೆ ರಾತ್ರಿಯ ಸ್ಲಿಪ್‌ನ ಫೋಟೋ ಬೇಕು.',
  'the card machine, so card money counts on the right day':
    'ಕಾರ್ಡ್ ಮಷಿನ್, ಇದರಿಂದ ಕಾರ್ಡ್ ಹಣ ಸರಿಯಾದ ದಿನ ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತದೆ',
  'Three things': 'ಮೂರು ವಿಷಯಗಳು',
  'The night slip': 'ರಾತ್ರಿಯ ಸ್ಲಿಪ್',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: ಬೆಳಗಿನ ಲೆಕ್ಕ (ಆನ್‌ಲೈನ್ ಹಣ ಮತ್ತು ಡ್ರಾಯರ್‌ನ ನಗದು)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'ಸೆಟಪ್ ಆದ ಮೇಲೆ, ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ: ನಿನ್ನೆಯ ಒಟ್ಟು ಆನ್‌ಲೈನ್ ಹಣ ಮತ್ತು ಡ್ರಾಯರ್‌ನಲ್ಲಿ ಇರಬೇಕಾದ ನಗದು (ಇಂಧನ ಮಾರಾಟದಲ್ಲಿ ಕ್ರೆಡಿಟ್, ಫ್ಲೀಟ್ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಆನ್‌ಲೈನ್ ಕಳೆದು). ಹಣ ಬಂದ ಪ್ರತಿಯೊಂದು ವಿಧಾನವನ್ನು ಬೇರೆಬೇರೆಯಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ; ದಿನನಿತ್ಯದ ಲಿಂಕ್ ಇಲ್ಲದ ಬ್ಯಾಂಕ್ ಕಳೆದ ತಿಂಗಳ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಅನ್ನು 7 ರೊಳಗೆ ಕಳುಹಿಸುತ್ತದೆ.',
  'the morning account (online money and drawer cash)':
    'ಬೆಳಗಿನ ಲೆಕ್ಕ (ಆನ್‌ಲೈನ್ ಹಣ ಮತ್ತು ಡ್ರಾಯರ್‌ನ ನಗದು)',
  'Setup finished': 'ಸೆಟಪ್ ಮುಗಿದಿದೆ',
  'Yesterday’s online money': 'ನಿನ್ನೆಯ ಆನ್‌ಲೈನ್ ಹಣ',
  'Cash in the drawer': 'ಡ್ರಾಯರ್‌ನಲ್ಲಿರುವ ನಗದು',
  'Where it came from': 'ಎಲ್ಲಿಂದ ಬಂತು',
  'Once a month': 'ತಿಂಗಳಿಗೊಮ್ಮೆ',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'Menu ನಲ್ಲಿ Online payments: ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ನಿನ್ನೆಯ ಆನ್‌ಲೈನ್ ಹಣ ಮತ್ತು ಡ್ರಾಯರ್‌ನಲ್ಲಿ ಇರಬೇಕಾದ ನಗದು. ಆ್ಯಪ್ ನೋಡುವುದು ಮಾತ್ರ ಮಾಡುತ್ತದೆ: ಹಣ ಕಳುಹಿಸುವ ಯಾವುದೇ ಬಟನ್ ಇಲ್ಲ, ಮತ್ತು ನಾವು ಬ್ಯಾಂಕ್ ಪಾಸ್ವರ್ಡ್, PIN ಅಥವಾ OTP ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ. ಒಂದು ಬಾರಿಯ ಸೆಟಪ್; ಮೊದಲ ಹಂತ ಮಾತ್ರ ಬೇಕು.',
  'Where to find it': 'ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ',
  'Is it safe?': 'ಇದು ಸುರಕ್ಷಿತವೇ?',
  'What there is to do': 'ಏನು ಮಾಡಬೇಕು',
  Start: 'ಶುರು ಮಾಡಿ',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ತಾನಾಗಿಯೇ',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅನ್ನು ಲಿಂಕ್ ಮಾಡಲು ಸಾಧ್ಯವಾದಾಗ ಮಾತ್ರ ಇದು ಕಾಣುತ್ತದೆ: ಒಮ್ಮೆ ಅನುಮತಿ ನೀಡಿ, ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ತನ್ನಷ್ಟಕ್ಕೇ ಬರುತ್ತದೆ. "Link bank", ನಿಮ್ಮ PIN, ನಂತರ ಬ್ಯಾಂಕ್‌ನ ಸ್ವಂತ ಪುಟದಲ್ಲಿ ಲಾಗಿನ್ ಮತ್ತು OTP ಟೈಪ್ ಮಾಡಿ. ಕೆಲವು ಬ್ಯಾಂಕ್‌ಗಳಿಗೆ ಎರಡು ಅಥವಾ ಮೂರು ದಿನ ಬೇಕು; ನಾವು ನೋಡಲು ಮಾತ್ರ ಸಾಧ್ಯ.',
  'the bank statement every morning, by itself': 'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ತಾನಾಗಿಯೇ',
  'What it does': 'ಇದು ಏನು ಮಾಡುತ್ತದೆ',
  'Your bank’s way': 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ವಿಧಾನ',
  'The bank’s own page': 'ಬ್ಯಾಂಕ್‌ನ ಸ್ವಂತ ಪುಟ',
  Approval: 'ಅನುಮೋದನೆ',
  'Who it is for': 'ಇದು ಯಾರಿಗಾಗಿ',
  'Where the key is': 'ಕೀ ಎಲ್ಲಿದೆ',
  'Enter it here': 'ಇಲ್ಲಿ ನಮೂದಿಸಿ',
  'The key is safe': 'ಕೀ ಸುರಕ್ಷಿತವಾಗಿದೆ',
  'The check': 'ಪರಿಶೀಲನೆ',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: ಕೌಂಟರ್ ಫೋನ್‌ನಲ್ಲಿ ಪಾವತಿ ಅಲರ್ಟ್‌ಗಳು',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'PhonePe, Paytm ಅಥವಾ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನ ಹಣ ಬಂತು ಅಲರ್ಟ್‌ಗಳು ಬರುವ Android ಫೋನ್‌ನಲ್ಲಿ: "Switch on", ನಿಮ್ಮ PIN, ಫೋನ್‌ನ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ Khata Kavach Pump ಆನ್ ಮಾಡಿ, ಬ್ಯಾಟರಿ ನಿರ್ಬಂಧ ಬೇಡ, ಮತ್ತು ಒಂದು ರೂಪಾಯಿಯ ಪರಿಶೀಲನೆ. ಹಣ ಬಂತು ಅಲರ್ಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಓದಲಾಗುತ್ತದೆ.',
  'payment alerts on the counter phone': 'ಕೌಂಟರ್ ಫೋನ್‌ನಲ್ಲಿ ಪಾವತಿ ಅಲರ್ಟ್‌ಗಳು',
  'Which phone': 'ಯಾವ ಫೋನ್',
  'Know this first': 'ಇದನ್ನು ಮೊದಲು ತಿಳಿಯಿರಿ',
  'What we read': 'ನಾವು ಏನನ್ನು ಓದುತ್ತೇವೆ',
  'Your PIN': 'ನಿಮ್ಮ PIN',
  'The phone’s settings': 'ಫೋನಿನ ಸೆಟ್ಟಿಂಗ್ಸ್',
  Battery: 'ಬ್ಯಾಟರಿ',
  'The one-rupee check': 'ಒಂದು ರೂಪಾಯಿಯ ಪರಿಶೀಲನೆ',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: ಪ್ರಾಥಮಿಕ ಮಾಲೀಕ ಯಾರು, ಮತ್ತು ಅದನ್ನು ಹಸ್ತಾಂತರಿಸುವುದು',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಿದವರು ಪ್ರಾಥಮಿಕ ಮಾಲೀಕರು; ಪ್ರತಿ ಹೊಸ ಫೋನ್‌ನ ಕೋಡ್ ಅವರ WhatsApp ಗೆ ಹೋಗುತ್ತದೆ. ಬೇರೆ ಮಾಲೀಕರು ಅವರನ್ನು ಬದಲಾಯಿಸಲು ಅಥವಾ ಆಫ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ಬೇರೆ ಮಾಲೀಕರಿಗೆ ಹಸ್ತಾಂತರಿಸಲು: ನಿಮ್ಮ PIN, ಅವರ ನಂಬರ್ ಮತ್ತು ಅವರ WhatsApp ನಲ್ಲಿರುವ ಕೋಡ್.',
  'who the primary owner is, and handing it on':
    'ಪ್ರಾಥಮಿಕ ಮಾಲೀಕ ಯಾರು, ಮತ್ತು ಅದನ್ನು ಹಸ್ತಾಂತರಿಸುವುದು',
  'Who the primary owner is': 'ಪ್ರಾಥಮಿಕ ಮಾಲೀಕ ಯಾರು',
  'What does not change': 'ಏನು ಬದಲಾಗುವುದಿಲ್ಲ',
  'Hand it to another owner': 'ಇನ್ನೊಬ್ಬ ಮಾಲೀಕರಿಗೆ ಹಸ್ತಾಂತರಿಸಿ',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: ಬೆಳಗಿನ ದರ, ಮತ್ತು ಸಿಗ್ನಲ್ ಇಲ್ಲದಿದ್ದಾಗ',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಇಂದಿನ ರೇಟ್‌ಗಳನ್ನು ಹಾಕಿ (ಅಥವಾ "same as yesterday"); ಫಿಲ್‌ನಲ್ಲಿ ರೂಪಾಯಿ ಟೈಪ್ ಮಾಡಿ, ಆ್ಯಪ್ ಲೀಟರ್ ಲೆಕ್ಕ ಹಾಕುತ್ತದೆ. ವಿಚಿತ್ರ ರೇಟ್ ಇದ್ದರೆ ಕೇಳಲಾಗುತ್ತದೆ. ಸಿಗ್ನಲ್ ಇಲ್ಲದಿದ್ದರೆ ಫಿಲ್ ಫೋನ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ, ಸಿಗ್ನಲ್ ಬಂದಾಗ ಹೋಗುತ್ತದೆ.',
  'the morning rate, and when there is no signal': 'ಬೆಳಗಿನ ದರ, ಮತ್ತು ಸಿಗ್ನಲ್ ಇಲ್ಲದಿದ್ದಾಗ',
  'The morning rate': 'ಬೆಳಗಿನ ದರ',
  'Why the rate': 'ದರ ಯಾಕೆ',
  'No signal': 'ಸಿಗ್ನಲ್ ಇಲ್ಲ',
  'Signal is back': 'ಸಿಗ್ನಲ್ ಮತ್ತೆ ಬಂದಿದೆ',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಿ (ಮೊದಲ ದಿನ)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಮಾಲೀಕರ ಮೊದಲ ದಿನ: ಆ್ಯಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಿ, WhatsApp ಕೋಡ್‌ನಿಂದ ನಿಮ್ಮ ನಂಬರ್ ಖಚಿತಪಡಿಸಿ, ಇಂಧನಗಳು, ಪೆಟ್ರೋಲ್ ಬಂಕ್ ವಿವರಗಳು, ಮೊದಲ ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್, ನಾಜಲ್ ಮ್ಯಾನ್ ಮತ್ತು ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಫೋನ್ ಆಯ್ಕೆಮಾಡಿ.',
  'start your pump (the first day)': 'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರು ಮಾಡಿ (ಮೊದಲ ದಿನ)',
  'The first transporter': 'ಮೊದಲ ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್',
  'A nozzle man and phones': 'ನಾಜಲ್ ಮ್ಯಾನ್ ಮತ್ತು ಫೋನ್‌ಗಳು',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: ಹೊಸ ಫೋನ್, ಮರೆತುಹೋದ PIN, ಅಥವಾ ಎರಡನೇ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'ನಂಬರ್ ಈಗಾಗಲೇ Khata Kavach ನಲ್ಲಿ ಇರುವವರಿಗೆ: "Sign in to your account", ನಿಮ್ಮ ನಂಬರ್ ಮತ್ತು WhatsApp ಕೋಡ್, ನಂತರ ನಿಮ್ಮ PIN. ಮರೆತರೆ, "Forgot your PIN?" ಅದೇ ಕೋಡ್‌ನಿಂದ ಹೊಸದನ್ನು ಮಾಡುತ್ತದೆ; ನಿಮ್ಮ ಬೇರೆ ಫೋನ್‌ಗಳು ಸೈನ್ ಔಟ್ ಆಗುತ್ತವೆ.',
  'new phone, forgotten PIN, or a second pump’s link':
    'ಹೊಸ ಫೋನ್, ಮರೆತುಹೋದ PIN, ಅಥವಾ ಎರಡನೇ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್',
  'A second pump’s link': 'ಎರಡನೇ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್',
  'Mobile and code': 'ಮೊಬೈಲ್ ಮತ್ತು ಕೋಡ್',
  'You are in': 'ನೀವು ಒಳಗೆ ಬಂದಿದ್ದೀರಿ',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'ಪೆಟ್ರೋಲ್ ಬಂಕ್ WhatsApp ನಲ್ಲಿ ಲಿಂಕ್ ಕಳುಹಿಸಿದೆ: ಅದನ್ನು ತೆರೆಯಿರಿ, ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ, ನಿಮ್ಮ ಸ್ವಂತ WhatsApp ನಲ್ಲಿ ಬರುವ ಕೋಡ್‌ನಿಂದ ನಿಮ್ಮ ಮೊಬೈಲ್ ಖಚಿತಪಡಿಸಿ (ನಂಬರ್ ಅನ್ನು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನವರು ಟೈಪ್ ಮಾಡಿದ್ದಾರೆ, ನೀವಲ್ಲ), ನಿಮ್ಮ PIN ಮಾಡಿ, ಮತ್ತು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ನಿಯಮಗಳಿಗೆ "I agree" ಒತ್ತಿ.',
  'the pump’s link, the first time': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್, ಮೊದಲ ಬಾರಿ',
  'Open the link': 'ಲಿಂಕ್ ತೆರೆಯಿರಿ',
  'Confirm your mobile': 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಖಚಿತಪಡಿಸಿ',
  'The pump’s terms': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ನಿಯಮಗಳು',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'Home ನಲ್ಲಿ ಉಳಿದಿರುವ ಕ್ರೆಡಿಟ್ ಮತ್ತು ಬಾಕಿ ಇರುತ್ತದೆ; "Bills" ನಲ್ಲಿ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಬಿಲ್ ಮತ್ತು UPI ಪಾವತಿ ಬಟನ್ ಇದೆ; "See account" ಪ್ರತಿ ಫಿಲ್ ಅನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ, ಮತ್ತು ಒಂದು ಸಾಲಿನಲ್ಲಿ ಇಂಧನ, ಲೀಟರ್, ರೇಟ್, ಯಾವಾಗ ಮತ್ತು ಯಾರು ಫಿಲ್ ಮಾಡಿದರು ಎಂದು ತೋರಿಸುತ್ತದೆ.',
  'read your account, the bill and every fill': 'ನಿಮ್ಮ ಖಾತೆ, ಬಿಲ್ ಮತ್ತು ಪ್ರತಿ ಫಿಲ್ ನೋಡಿ',
  Home: 'ಹೋಮ್',
  'The bill': 'ಬಿಲ್',
  'The account': 'ಖಾತೆ',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್ ಮೊದಲಿನಿಂದ ಈಗಾಗಲೇ ಬಾಕಿ ಇರುವುದನ್ನು ನಮೂದಿಸಿ',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್ ಅನ್ನು ಸೇರಿಸುವಾಗ, "Does he owe from before?" ಗೆ ಹೌದು ಎಂದು ಉತ್ತರಿಸಿ ಮತ್ತು ಪೇಪರ್ ಪುಸ್ತಕದಲ್ಲಿರುವ ಬಾಕಿಯನ್ನು ಟೈಪ್ ಮಾಡಿ; ಮೊದಲೇ ಸೇರಿಸಿದವರಿಗೆ, ಅವನ ಪುಟ → More → Add the old balance; ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್ ನಿಯಮಗಳಿಗೆ ಒಪ್ಪುವ ಮೊದಲು ಮೊತ್ತವನ್ನು ನೋಡುತ್ತಾನೆ.',
  'enter what a transporter already owes from before':
    'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್ ಮೊದಲಿನಿಂದ ಈಗಾಗಲೇ ಬಾಕಿ ಇರುವುದನ್ನು ನಮೂದಿಸಿ',
  'A new transporter': 'ಹೊಸ ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್',
  'Credit from before': 'ಮೊದಲಿನ ಕ್ರೆಡಿಟ್',
  Added: 'ಸೇರಿಸಲಾಗಿದೆ',
  'A transporter added earlier': 'ಮೊದಲೇ ಸೇರಿಸಿದ ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್',
  'On the transporter’s phone': 'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್‌ನ ಫೋನ್‌ನಲ್ಲಿ',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್‌ನ ಮಾಲೀಕ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ People ತೆರೆದು, ಮ್ಯಾನೇಜರ್ ಅನ್ನು ಸೇರಿಸಿ WhatsApp ನಲ್ಲಿ ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತಾರೆ (ಮ್ಯಾನೇಜರ್ ತಮ್ಮದೇ PIN ಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ), ಯಾರನ್ನಾದರೂ ಆಫ್ ಮಾಡುತ್ತಾರೆ, ಮತ್ತು Trucks ನಲ್ಲಿ ಹಲವಾರು ಟ್ರಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಒಮ್ಮೆಗೇ ಪೇಸ್ಟ್ ಮಾಡುತ್ತಾರೆ.',
  'add a manager and trucks': 'ಮ್ಯಾನೇಜರ್ ಮತ್ತು ಟ್ರಕ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
  People: 'ಜನರು',
  'Name and role': 'ಹೆಸರು ಮತ್ತು ಪಾತ್ರ',
  'Send the link': 'ಲಿಂಕ್ ಕಳುಹಿಸಿ',
  'Switching someone off': 'ಒಬ್ಬರನ್ನು ಆಫ್ ಮಾಡುವುದು',
  Trucks: 'ಟ್ರಕ್‌ಗಳು',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: ನೀವೇ ಸೈನ್ ಅಪ್ ಮಾಡಿ, ಪೆಟ್ರೋಲ್ ಬಂಕ್ ನಂತರ ನಿಮ್ಮನ್ನು ಸೇರಿಸುತ್ತದೆ',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'ನಿಮ್ಮ ಸ್ವಂತ ಮೊಬೈಲ್‌ನಿಂದ ನೀವೇ ಸೈನ್ ಅಪ್ ಮಾಡಿ: ನಿಮ್ಮ ನಂಬರ್, ನಿಮ್ಮ WhatsApp ಗೆ ಬರುವ ಕೋಡ್, ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು PIN. ಪೆಟ್ರೋಲ್ ಬಂಕ್ ನಿಮ್ಮ ನಂಬರ್ ಸೇರಿಸಿದಾಗ ಅದರ ಹೆಸರು ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಾಣುತ್ತದೆ: ನಿಯಮಗಳನ್ನು ಓದಿ "I agree" ಒತ್ತಿ.',
  'sign yourself up, a pump adds you later':
    'ನೀವೇ ಸೈನ್ ಅಪ್ ಮಾಡಿ, ಪೆಟ್ರೋಲ್ ಬಂಕ್ ನಂತರ ನಿಮ್ಮನ್ನು ಸೇರಿಸುತ್ತದೆ',
  'Your mobile': 'ನಿಮ್ಮ ಮೊಬೈಲ್',
  'Name and PIN': 'ಹೆಸರು ಮತ್ತು PIN',
  'Waiting for a pump': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  'A pump adds you': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ನಿಮ್ಮನ್ನು ಸೇರಿಸುತ್ತದೆ',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟರ್‌ಗಾಗಿ: ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್‌ನಿಂದ ಮೊದಲ ಬಾರಿ ಒಳಗೆ ಬರುವುದು, ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸುವುದು, "reached the pump" ಮತ್ತು "filled", ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಬಿಲ್ ಮತ್ತು ಖಾತೆ, ಹಾಗೂ ಟ್ರಕ್‌ಗಳನ್ನು ಸೇರಿಸುವುದು.',
  'a tour of the app': 'ಆ್ಯಪ್‌ನ ಪರಿಚಯ',
  'The first time': 'ಮೊದಲ ಬಾರಿ',
  'The daily work': 'ದಿನದ ಕೆಲಸ',
  'Bills and the account': 'ಬಿಲ್‌ಗಳು ಮತ್ತು ಖಾತೆ',
  'Paying your bill: the autopay approval': 'ನಿಮ್ಮ ಬಿಲ್ ಪಾವತಿ: ಆಟೋಪೇ ಅನುಮೋದನೆ',
  'What the bill is for, and the link': 'ಬಿಲ್ ಯಾವುದಕ್ಕಾಗಿ, ಮತ್ತು ಲಿಂಕ್',
  'Open the link, approve once': 'ಲಿಂಕ್ ತೆರೆಯಿರಿ, ಒಮ್ಮೆ ಅನುಮೋದಿಸಿ',
  'The first month, then every month': 'ಮೊದಲ ತಿಂಗಳು, ನಂತರ ಪ್ರತಿ ತಿಂಗಳು',
  'The receipt and GST invoice in the app': 'ರಸೀದಿ ಮತ್ತು GST ಇನ್ವಾಯ್ಸ್ ಆ್ಯಪ್‌ನಲ್ಲಿ',
  'Stop autopay any time': 'ಆಟೋಪೇ ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಲ್ಲಿಸಿ',
  'No autopay: a one-time link': 'ಆಟೋಪೇ ಇಲ್ಲ: ಒಂದು ಬಾರಿಯ ಲಿಂಕ್',
  'Any question, ask in the chat': 'ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಚಾಟ್‌ನಲ್ಲಿ ಕೇಳಿ',
  'A zero is a reading': 'ಸೊನ್ನೆಯೂ ಒಂದು ರೀಡಿಂಗ್',
  'One dead tank gauge can wreck a whole month':
    'ಒಂದು ಕೆಟ್ಟುಹೋದ ಟ್ಯಾಂಕ್ ಗೇಜ್ ಇಡೀ ತಿಂಗಳನ್ನು ಹಾಳು ಮಾಡಬಹುದು',
  'The nozzle sells': 'ನಾಜಲ್ ಮಾರಾಟ ಮಾಡುತ್ತದೆ',
  'sold from a tank that reported empty': 'ಖಾಲಿ ಎಂದು ತೋರಿಸಿದ ಟ್ಯಾಂಕ್‌ನಿಂದ ಮಾರಾಟವಾಗಿದೆ',
  'False "extra stock" alerts': 'ಸುಳ್ಳು "ಹೆಚ್ಚುವರಿ ಸ್ಟಾಕ್" ಎಚ್ಚರಿಕೆಗಳು',
  'Nozzle mapped right': 'ನಾಜಲ್ ಸರಿಯಾಗಿ ಮ್ಯಾಪ್ ಆಗಿದೆ',
  'Dead meter, live nozzle': 'ಮೀಟರ್ ಕೆಟ್ಟಿದೆ, ನಾಜಲ್ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ',
  'A dead gauge shows up on day one': 'ಕೆಟ್ಟ ಗೇಜ್ ಮೊದಲ ದಿನವೇ ಗೊತ್ತಾಗುತ್ತದೆ',
  Recap: 'ಸಾರಾಂಶ',
  'What one litre costs': 'ಒಂದು ಲೀಟರ್‌ಗೆ ಎಷ್ಟು ವೆಚ್ಚ',
  'Read missing fuel in rupees, not in litres':
    'ಕಾಣೆಯಾದ ಇಂಧನವನ್ನು ಲೀಟರ್‌ನಲ್ಲಿ ಅಲ್ಲ, ರೂಪಾಯಿಯಲ್ಲಿ ಓದಿ',
  'The invoice total': 'ಇನ್ವಾಯ್ಸ್ ಒಟ್ಟು',
  'the landed cost of one litre': 'ಒಂದು ಲೀಟರ್‌ನ ತಲುಪಿದ ವೆಚ್ಚ',
  'One litre, two losses': 'ಒಂದು ಲೀಟರ್, ಎರಡು ನಷ್ಟ',
  'just one percent, in litres': 'ಕೇವಲ ಒಂದು ಶೇಕಡಾ, ಲೀಟರ್‌ಗಳಲ್ಲಿ',
  'Sales this month': 'ಈ ತಿಂಗಳ ಮಾರಾಟ',
  'The column that quietly counts the same fuel twice':
    'ಒಂದೇ ಇಂಧನವನ್ನು ಸದ್ದಿಲ್ಲದೆ ಎರಡು ಬಾರಿ ಎಣಿಸುವ ಕಾಲಮ್',
  'the day the count starts again': 'ಎಣಿಕೆ ಮತ್ತೆ ಶುರುವಾಗುವ ದಿನ',
  'Starts at zero': 'ಸೊನ್ನೆಯಿಂದ ಶುರು',
  'The gap: about 3,200 litres': 'ವ್ಯತ್ಯಾಸ: ಸುಮಾರು 3,200 ಲೀಟರ್',
  'The same fuel, counted twice': 'ಒಂದೇ ಇಂಧನ, ಎರಡು ಬಾರಿ ಎಣಿಕೆ',
  "Tonight's check": 'ಇಂದು ರಾತ್ರಿಯ ಪರಿಶೀಲನೆ',
  "Every day's total, reconciled": 'ಪ್ರತಿ ದಿನದ ಒಟ್ಟು ಮೊತ್ತ, ತಾಳೆ ನೋಡಲಾಗಿದೆ',
  'Three books by 10 am': 'ಬೆಳಿಗ್ಗೆ 10 ಗಂಟೆಯೊಳಗೆ ಮೂರು ಪುಸ್ತಕಗಳು',
  'The cheapest work on the whole board': 'ಇಡೀ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಅತ್ಯಂತ ಅಗ್ಗದ ಕೆಲಸ',
  'By 10 am': 'ಬೆಳಿಗ್ಗೆ 10 ಗಂಟೆಗೆ',
  "o'clock, and all three are ready": 'ಗಂಟೆಗೆ, ಮತ್ತು ಮೂರೂ ಸಿದ್ಧ',
  'Dip and density': 'ಡಿಪ್ ಮತ್ತು ಸಾಂದ್ರತೆ',
  'Ten minutes daily': 'ದಿನಕ್ಕೆ ಹತ್ತು ನಿಮಿಷ',
  'One pen, one sitting': 'ಒಂದು ಪೆನ್, ಒಂದೇ ಬಾರಿ ಕುಳಿತು',
  "The day's list, on your phone": 'ದಿನದ ಪಟ್ಟಿ, ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ',
  'Decant a tanker properly': 'ಟ್ಯಾಂಕರ್ ಅನ್ನು ಸರಿಯಾಗಿ ಖಾಲಿ ಮಾಡಿ',
  'The clip, the chain, the dip, the sample, the papers': 'ಕ್ಲಿಪ್, ಚೈನ್, ಡಿಪ್, ಸ್ಯಾಂಪಲ್, ದಾಖಲೆಗಳು',
  'Decanting, done properly': 'ಸರಿಯಾಗಿ ಖಾಲಿ ಮಾಡುವುದು',
  'Dip and check': 'ಡಿಪ್ ಹಾಕಿ ಪರಿಶೀಲಿಸಿ',
  'Before a single drop comes out': 'ಒಂದು ಹನಿಯೂ ಹೊರಬರುವ ಮೊದಲು',
  'The moment it is done, stow both back where they belong':
    'ಕೆಲಸ ಮುಗಿದ ತಕ್ಷಣ, ಎರಡನ್ನೂ ಅವುಗಳ ಜಾಗದಲ್ಲಿ ಮತ್ತೆ ಇಡಿ',
  'Into the sample box': 'ಸ್ಯಾಂಪಲ್ ಬಾಕ್ಸ್‌ಗೆ',
  'Empty tanker, half a record': 'ಖಾಲಿ ಟ್ಯಾಂಕರ್, ಅರ್ಧ ದಾಖಲೆ',
  'Every tanker on record, without chasing anyone':
    'ಯಾರ ಹಿಂದೆಯೂ ಬೀಳದೆ, ದಾಖಲೆಯಲ್ಲಿರುವ ಪ್ರತಿ ಟ್ಯಾಂಕರ್',
  'Six declarations': 'ಆರು ಘೋಷಣೆಗಳು',
  'Each one on its own clock, and nobody sends a reminder':
    'ಪ್ರತಿಯೊಂದಕ್ಕೂ ತನ್ನದೇ ಆದ ಗಡುವು, ಯಾರೂ ನೆನಪಿಸುವುದಿಲ್ಲ',
  'filings, on six separate clocks': 'ಆರು ಬೇರೆ ಬೇರೆ ಗಡುವುಗಳಲ್ಲಿ ಸಲ್ಲಿಕೆಗಳು',
  'Six filings, six clocks': 'ಆರು ಸಲ್ಲಿಕೆಗಳು, ಆರು ಗಡುವುಗಳು',
  'So watch the quarterly and yearly ones hardest':
    'ಆದ್ದರಿಂದ ತ್ರೈಮಾಸಿಕ ಮತ್ತು ವಾರ್ಷಿಕ ಸಲ್ಲಿಕೆಗಳ ಮೇಲೆ ಹೆಚ್ಚು ಗಮನವಿಡಿ',
  'A hole in the record': 'ದಾಖಲೆಯಲ್ಲಿ ಒಂದು ಖಾಲಿ ಜಾಗ',
  'The whole list, one sheet': 'ಇಡೀ ಪಟ್ಟಿ, ಒಂದೇ ಹಾಳೆಯಲ್ಲಿ',
  "Your outlet's own list, with your own dates on it":
    'ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನದೇ ಪಟ್ಟಿ, ನಿಮ್ಮದೇ ದಿನಾಂಕಗಳೊಂದಿಗೆ',
  'The density on the invoice': 'ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿರುವ ಸಾಂದ್ರತೆ',
  'Your proof that what you ordered is what arrived':
    'ನೀವು ಆರ್ಡರ್ ಮಾಡಿದ್ದೇ ಬಂದಿದೆ ಎಂಬುದಕ್ಕೆ ನಿಮ್ಮ ಸಾಕ್ಷಿ',
  'Every product its own figure, every load its own':
    'ಪ್ರತಿ ಉತ್ಪನ್ನಕ್ಕೂ ತನ್ನದೇ ಅಂಕಿ, ಪ್ರತಿ ಲೋಡ್‌ಗೂ ತನ್ನದೇ',
  'degrees — one yardstick for all': 'ಡಿಗ್ರಿ — ಎಲ್ಲದಕ್ಕೂ ಒಂದೇ ಅಳತೆಗೋಲು',
  'The invoice figure': 'ಇನ್ವಾಯ್ಸ್‌ನ ಅಂಕಿ',
  'On one product line': 'ಒಂದೇ ಉತ್ಪನ್ನದ ಸಾಲಿನಲ್ಲಿ',
  'Calibrated instruments': 'ಕ್ಯಾಲಿಬ್ರೇಟ್ ಮಾಡಿದ ಉಪಕರಣಗಳು',
  'Written up afterwards': 'ನಂತರ ಬರೆದಿಡಲಾಗುತ್ತದೆ',
  'The invoice figure and your reading, side by side':
    'ಇನ್ವಾಯ್ಸ್‌ನ ಅಂಕಿ ಮತ್ತು ನಿಮ್ಮ ರೀಡಿಂಗ್, ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ',
  'Let the tank settle': 'ಟ್ಯಾಂಕ್ ನೆಲೆಗೊಳ್ಳಲು ಬಿಡಿ',
  'Why a dip taken straight after a decant lies to you':
    'ಡಿಕಂಟ್ ಆದ ತಕ್ಷಣ ಹಾಕಿದ ಡಿಪ್ ಏಕೆ ಸುಳ್ಳು ಹೇಳುತ್ತದೆ',
  'A settled tank': 'ನಿಂತು ಶಾಂತವಾದ ಟ್ಯಾಂಕ್',
  'over, in a single morning': 'ಒಂದೇ ಬೆಳಿಗ್ಗೆಯಲ್ಲಿ ಹೆಚ್ಚು',
  '+2,500 L': '+2,500 ಲೀ',
  'The arithmetic of one closed day': 'ಮುಗಿದ ಒಂದು ದಿನದ ಲೆಕ್ಕಾಚಾರ',
  'Two false lines': 'ಎರಡು ತಪ್ಪು ಸಾಲುಗಳು',
  "Every day's arithmetic, on your phone": 'ಪ್ರತಿ ದಿನದ ಲೆಕ್ಕಾಚಾರ, ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ',
  'The three-day clock': 'ಮೂರು ದಿನಗಳ ಗಡುವು',
  'Money in the account': 'ಖಾತೆಯಲ್ಲಿರುವ ಹಣ',
  'days to deposit': 'ಜಮಾ ಮಾಡಲು ದಿನಗಳು',
  'These count as holidays': 'ಇವನ್ನು ರಜೆ ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ',
  'Credit taken': 'ತೆಗೆದುಕೊಂಡ ಕ್ರೆಡಿಟ್',
  'Nobody reminds you': 'ಯಾರೂ ನಿಮಗೆ ನೆನಪಿಸುವುದಿಲ್ಲ',
  'On your phone daily: how much, and by when':
    'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಪ್ರತಿದಿನ: ಎಷ್ಟು, ಮತ್ತು ಯಾವ ದಿನದೊಳಗೆ',
  'Seals and the certificate': 'ಸೀಲ್‌ಗಳು ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ',
  'Every quantity argument ends at these two pieces of paper':
    'ಪ್ರಮಾಣದ ಬಗ್ಗೆ ಪ್ರತಿ ವಾದವೂ ಈ ಎರಡು ಕಾಗದಗಳಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ',
  'Both arguments stop right here': 'ಎರಡೂ ವಾದಗಳು ಇಲ್ಲೇ ನಿಲ್ಲುತ್ತವೆ',
  'points, for this one job': 'ಪಾಯಿಂಟ್‌ಗಳು, ಈ ಒಂದು ಕೆಲಸಕ್ಕೆ',
  'Three jobs, one piece of paper': 'ಮೂರು ಕೆಲಸಗಳು, ಒಂದೇ ಕಾಗದ',
  'Intact on every DU': 'ಪ್ರತಿ DU ನಲ್ಲಿ ಹಾಳಾಗದೆ ಹಾಗೇ ಇದೆ',
  'You have it, but it is not shown': 'ನಿಮ್ಮ ಬಳಿ ಇದೆ, ಆದರೆ ತೋರಿಸಲಾಗುತ್ತಿಲ್ಲ',
  'The date, the seal check, and the proof': 'ದಿನಾಂಕ, ಸೀಲ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಸಾಕ್ಷಿ',
  'The electrical audit list': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಆಡಿಟ್ ಪಟ್ಟಿ',
  'Cheap work that sits on somebody else’s list': 'ಬೇರೆಯವರ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕಡಿಮೆ ವೆಚ್ಚದ ಕೆಲಸ',
  'From one working pump’s own sheet': 'ಕೆಲಸ ಮಾಡುತ್ತಿರುವ ಒಂದು ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ತನ್ನದೇ ಹಾಳೆಯಿಂದ',
  'Wipe the electrical panel': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಪ್ಯಾನೆಲ್ ಒರೆಸಿ',
  'To do it': 'ಇದನ್ನು ಮಾಡಲು',
  'condition that can stop supply': 'ಸರಬರಾಜನ್ನು ನಿಲ್ಲಿಸಬಹುದಾದ ಸ್ಥಿತಿ',
  'The proof was never kept': 'ಪುರಾವೆಯನ್ನು ಯಾವತ್ತೂ ಇಟ್ಟುಕೊಂಡಿರಲಿಲ್ಲ',
  'When it was done, by whom, and where the proof is':
    'ಯಾವಾಗ ಮಾಡಲಾಯಿತು, ಯಾರು ಮಾಡಿದರು, ಮತ್ತು ಸಾಕ್ಷಿ ಎಲ್ಲಿದೆ',
  'The count starts again': 'ಎಣಿಕೆ ಮತ್ತೆ ಮೊದಲಿನಿಂದ ಶುರುವಾಗುತ್ತದೆ',
  'The day of an inspection, your old measuring period closes':
    'ತಪಾಸಣೆಯ ದಿನ, ನಿಮ್ಮ ಹಳೆಯ ಅಳತೆಯ ಅವಧಿ ಮುಗಿಯುತ್ತದೆ',
  'permissible on tank stock': 'ಟ್ಯಾಂಕ್ ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಅನುಮತಿಸಲಾದ ಮಿತಿ',
  'From the old date': 'ಹಳೆಯ ದಿನಾಂಕದಿಂದ',
  'What Form SL.5(R) carries': 'Form SL.5(R) ನಲ್ಲಿ ಏನಿರುತ್ತದೆ',
  'The report’s day': 'ರಿಪೋರ್ಟ್‌ನ ದಿನ',
  'The date was never moved': 'ದಿನಾಂಕವನ್ನು ಯಾವತ್ತೂ ಬದಲಾಯಿಸಿರಲಿಲ್ಲ',
  'New date, new dip, new readings — done for you':
    'ಹೊಸ ದಿನಾಂಕ, ಹೊಸ ಡಿಪ್, ಹೊಸ ರೀಡಿಂಗ್‌ಗಳು — ನಿಮಗಾಗಿ ನಾವೇ ಮಾಡುತ್ತೇವೆ',
  'Invoice litres, dip litres': 'ಇನ್ವಾಯ್ಸ್ ಲೀಟರ್, ಡಿಪ್ ಲೀಟರ್',
  'Both numbers are right, and they never agree':
    'ಎರಡೂ ಸಂಖ್ಯೆಗಳು ಸರಿ, ಆದರೂ ಅವು ಎಂದೂ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ',
  'Invoice vs dip': 'ಇನ್ವಾಯ್ಸ್ vs ಡಿಪ್',
  'On the invoice': 'ಇನ್ವಾಯ್ಸ್‌ನಲ್ಲಿ',
  'the gap on that one load': 'ಆ ಒಂದು ಲೋಡ್‌ನ ವ್ಯತ್ಯಾಸ',
  'Pick one basis and keep it': 'ಒಂದು ಆಧಾರವನ್ನು ಆರಿಸಿ, ಅದನ್ನೇ ಇಟ್ಟುಕೊಳ್ಳಿ',
  'Invoice litres in the book': 'ಪುಸ್ತಕದಲ್ಲಿರುವ ಇನ್ವಾಯ್ಸ್ ಲೀಟರ್',
  'Every load, one consistent basis': 'ಪ್ರತಿ ಲೋಡ್‌ಗೂ ಒಂದೇ ಆಧಾರ',
  'What quietly moves money on your oil-company account':
    'ನಿಮ್ಮ ಆಯಿಲ್ ಕಂಪನಿ ಖಾತೆಯಲ್ಲಿ ಹಣವನ್ನು ಸದ್ದಿಲ್ಲದೆ ಏನು ಸರಿಸುತ್ತದೆ',
  'What you assume': 'ನೀವು ಏನನ್ನು ಊಹಿಸುತ್ತೀರಿ',
  'kinds of line on one account': 'ಒಂದೇ ಖಾತೆಯಲ್ಲಿನ ಸಾಲುಗಳ ವಿಧಗಳು',
  'Not fuel, still on the account': 'ಇಂಧನವಲ್ಲ, ಆದರೂ ಖಾತೆಯಲ್ಲಿದೆ',
  'One name, a hundred and fifty fold difference': 'ಒಂದೇ ಹೆಸರು, ನೂರೈವತ್ತು ಪಟ್ಟು ವ್ಯತ್ಯಾಸ',
  'Mark the fuel bills': 'ಇಂಧನ ಬಿಲ್‌ಗಳನ್ನು ಗುರುತಿಸಿ',
  'You matched only two things': 'ನೀವು ಕೇವಲ ಎರಡು ವಿಷಯಗಳನ್ನು ತಾಳೆ ಮಾಡಿದ್ದೀರಿ',
  'Every line named, in your own language': 'ಪ್ರತಿ ಸಾಲಿಗೂ ಹೆಸರು, ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ',
  'The quarterly mock drill': 'ತ್ರೈಮಾಸಿಕ ಮಾಕ್ ಡ್ರಿಲ್',
  'One drill, one declaration, and the indent opens':
    'ಒಂದು ಡ್ರಿಲ್, ಒಂದು ಘೋಷಣೆ, ಮತ್ತು ಇಂಡೆಂಟ್ ತೆರೆಯುತ್ತದೆ',
  'times a year': 'ವರ್ಷಕ್ಕೆ ಬಾರಿ',
  'Run the drill': 'ಡ್ರಿಲ್ ನಡೆಸಿ',
  'Drill done, not filed': 'ಡ್ರಿಲ್ ಮುಗಿದಿದೆ, ಸಲ್ಲಿಸಿಲ್ಲ',
  'A drill usually means': 'ಡ್ರಿಲ್ ಎಂದರೆ ಸಾಮಾನ್ಯವಾಗಿ',
  'The indent will not open': 'ಇಂಡೆಂಟ್ ತೆರೆಯುವುದಿಲ್ಲ',
  'On your phone, before the date arrives': 'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ, ದಿನಾಂಕ ಬರುವ ಮೊದಲೇ',
  'Over and short': 'ಹೆಚ್ಚು ಮತ್ತು ಕಡಿಮೆ',
  'Which way your stock variation runs, and why it matters':
    'ನಿಮ್ಮ ಸ್ಟಾಕ್ ವೇರಿಯೇಷನ್ ಯಾವ ಕಡೆ ಹೋಗುತ್ತದೆ, ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ',
  'variation is permitted': 'ವೇರಿಯೇಷನ್ ಅನುಮತಿ ಇದೆ',
  'Stock over': 'ಸ್ಟಾಕ್ ಹೆಚ್ಚು',
  'When the stock is short': 'ಸ್ಟಾಕ್ ಕಡಿಮೆಯಾದಾಗ',
  'Measure the tank': 'ಟ್ಯಾಂಕ್ ಅಳೆಯಿರಿ',
  'Found out far too late': 'ತುಂಬಾ ತಡವಾಗಿ ಗೊತ್ತಾಯಿತು',
  'Your daily variation, on your phone': 'ನಿಮ್ಮ ದೈನಂದಿನ ವೇರಿಯೇಷನ್, ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ',
  'Prove it with the slip': 'ಸ್ಲಿಪ್‌ನಿಂದ ಸಾಬೀತುಮಾಡಿ',
  'The rupee counter tells you whether the litre counter was read right':
    'ಲೀಟರ್ ಕೌಂಟರ್ ಸರಿಯಾಗಿ ಓದಲಾಗಿದೆಯೇ ಎಂದು ರೂಪಾಯಿ ಕೌಂಟರ್ ಹೇಳುತ್ತದೆ',
  'Two numbers on the slip': 'ಸ್ಲಿಪ್‌ನಲ್ಲಿರುವ ಎರಡು ಸಂಖ್ಯೆಗಳು',
  'Today − yesterday': 'ಇಂದು − ನಿನ್ನೆ',
  'Both are saying the same thing': 'ಎರಡೂ ಒಂದೇ ವಿಷಯವನ್ನು ಹೇಳುತ್ತಿವೆ',
  'One digit, misread': 'ಒಂದು ಅಂಕಿ, ತಪ್ಪಾಗಿ ಓದಿದ್ದು',
  'Keep these three in mind': 'ಈ ಮೂರನ್ನು ನೆನಪಿನಲ್ಲಿಡಿ',
  'And today can never read lower than yesterday':
    'ಮತ್ತು ಇಂದಿನ ರೀಡಿಂಗ್ ನಿನ್ನೆಗಿಂತ ಎಂದೂ ಕಡಿಮೆ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'A wrong digit caught before it is written down': 'ಬರೆಯುವ ಮೊದಲೇ ಸಿಕ್ಕಿಬಿದ್ದ ತಪ್ಪು ಅಂಕಿ',
  'When your day closes': 'ನಿಮ್ಮ ದಿನ ಮುಗಿಯುವಾಗ',
  'A decision you make, not a detail that decides itself':
    'ನೀವೇ ತೆಗೆದುಕೊಳ್ಳುವ ನಿರ್ಧಾರ, ತಾನಾಗಿ ತೀರ್ಮಾನವಾಗುವ ವಿವರವಲ್ಲ',
  'Shift closed first': 'ಮೊದಲು ಶಿಫ್ಟ್ ಮುಗಿಸಲಾಗಿದೆ',
  'Shift closed': 'ಶಿಫ್ಟ್ ಮುಗಿದಿದೆ',
  'The signs to look for': 'ಗಮನಿಸಬೇಕಾದ ಚಿಹ್ನೆಗಳು',
  'Correcting it day by day': 'ದಿನದಿಂದ ದಿನಕ್ಕೆ ಸರಿಪಡಿಸುವುದು',
  'Patched every day': 'ಪ್ರತಿದಿನ ತೇಪೆ ಹಾಕಿದ್ದು',
  'The daily figures, and the reason one looks wrong':
    'ದಿನದ ಅಂಕಿಗಳು, ಮತ್ತು ಒಂದು ತಪ್ಪಾಗಿ ಕಾಣುವುದರ ಕಾರಣ',
  'A value for every job': 'ಪ್ರತಿ ಕೆಲಸಕ್ಕೂ ಒಂದು ಮೌಲ್ಯ',
  'Staff rewards worked out, not guessed at':
    'ಸಿಬ್ಬಂದಿ ರಿವಾರ್ಡ್‌ಗಳನ್ನು ಲೆಕ್ಕ ಹಾಕಿ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ, ಊಹೆಯಿಂದ ಅಲ್ಲ',
  'jobs, each written down by name': 'ಕೆಲಸಗಳು, ಪ್ರತಿಯೊಂದೂ ಹೆಸರಿನೊಂದಿಗೆ ಬರೆಯಲಾಗಿದೆ',
  'Seven groups': 'ಏಳು ಗುಂಪುಗಳು',
  'Job done': 'ಕೆಲಸ ಮುಗಿದಿದೆ',
  'What sets the value': 'ಮೌಲ್ಯ ಯಾವುದರಿಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'ಮೂರನೇ ವಿಧಾನ: ಪ್ರತಿ ವಾಹನಕ್ಕೆ, ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ಗೆ, ಅಥವಾ ಪ್ರತಿ ₹1,000 ಮಾರಾಟಕ್ಕೆ',
  '“Other work” — which work?': '“ಬೇರೆ ಕೆಲಸ” — ಯಾವ ಕೆಲಸ?',
  'The list, ready and yours to change': 'ಪಟ್ಟಿ ಸಿದ್ಧವಾಗಿದೆ, ಬದಲಾಯಿಸುವುದು ನಿಮ್ಮ ಕೈಯಲ್ಲಿ',
  'What the permissible stock variation is actually made of':
    'ಅನುಮತಿ ಇರುವ ಸ್ಟಾಕ್ ವೇರಿಯೇಷನ್ ನಿಜವಾಗಿ ಯಾವುದರಿಂದ ಆಗಿದೆ',
  'The gap between them is the variation': 'ಅವುಗಳ ನಡುವಿನ ಅಂತರವೇ ವೇರಿಯೇಷನ್',
  'allowed on the stock in the tank': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿರುವ ಸ್ಟಾಕ್ ಮೇಲೆ ಅನುಮತಿ ಇರುವುದು',
  'The evaporation and handling allowance': 'ಆವಿಯಾಗುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆಯ ಭತ್ಯೆ',
  'When the second one applies': 'ಎರಡನೆಯದು ಯಾವಾಗ ಅನ್ವಯವಾಗುತ್ತದೆ',
  '4% of stock': 'ಸ್ಟಾಕ್‌ನ 4%',
  'The band is not the same both ways': 'ಎರಡೂ ಕಡೆ ಬ್ಯಾಂಡ್ ಒಂದೇ ಅಲ್ಲ',
  'Your daily variation, with the band already worked out':
    'ನಿಮ್ಮ ದೈನಂದಿನ ವೇರಿಯೇಷನ್, ಮಿತಿಯನ್ನು ಈಗಾಗಲೇ ಲೆಕ್ಕ ಹಾಕಿ',
  'Seven conditions': 'ಏಳು ಷರತ್ತುಗಳು',
  'The short list checked before your next load':
    'ನಿಮ್ಮ ಮುಂದಿನ ಲೋಡ್‌ಗೆ ಮೊದಲು ಪರಿಶೀಲಿಸುವ ಚಿಕ್ಕ ಪಟ್ಟಿ',
  'conditions, before every load': 'ಪ್ರತಿ ಲೋಡ್‌ಗೆ ಮೊದಲು ಪರಿಶೀಲಿಸುವ ಷರತ್ತುಗಳು',
  'The seven': 'ಆ ಏಳು',
  'Either way, it starts with something you can do today':
    'ಹೇಗಿದ್ದರೂ, ಇಂದೇ ನೀವು ಮಾಡಬಹುದಾದ ಒಂದು ಕೆಲಸದಿಂದ ಶುರುವಾಗುತ್ತದೆ',
  'One condition open': 'ಒಂದು ಷರತ್ತು ಬಾಕಿ ಇದೆ',
  'You find out once it is late': 'ತಡವಾದ ಮೇಲೆ ಮಾತ್ರ ನಿಮಗೆ ಗೊತ್ತಾಗುತ್ತದೆ',
  'Which condition is open, in plain words': 'ಯಾವ ಷರತ್ತು ಬಾಕಿ ಇದೆ ಎಂದು ಸರಳ ಮಾತಿನಲ್ಲಿ',
  'Which day does the tanker belong to?': 'ಟ್ಯಾಂಕರ್ ಯಾವ ದಿನಕ್ಕೆ ಸೇರುತ್ತದೆ?',
  'A night delivery, a morning entry, and the day it counts on':
    'ರಾತ್ರಿ ಡೆಲಿವರಿ, ಬೆಳಿಗ್ಗೆ ಎಂಟ್ರಿ, ಮತ್ತು ಅದು ಲೆಕ್ಕಕ್ಕೆ ಬರುವ ದಿನ',
  'Which day is the tanker?': 'ಟ್ಯಾಂಕರ್ ಯಾವ ದಿನದ್ದು?',
  'One tanker, two dates': 'ಒಂದು ಟ್ಯಾಂಕರ್, ಎರಡು ದಿನಾಂಕಗಳು',
  'Tanker emptied': 'ಟ್ಯಾಂಕರ್ ಖಾಲಿ ಮಾಡಲಾಗಿದೆ',
  'days, for a single tanker': 'ದಿನಗಳು, ಒಂದು ಟ್ಯಾಂಕರ್‌ಗೆ',
  'Count it on the day it was emptied': 'ಖಾಲಿ ಮಾಡಿದ ದಿನದಂದೇ ಲೆಕ್ಕ ಹಾಕಿ',
  'A different date each time': 'ಪ್ರತಿ ಬಾರಿ ಬೇರೆ ದಿನಾಂಕ',
  'Every delivery, the same rule every time': 'ಪ್ರತಿ ಡೆಲಿವರಿಗೂ, ಪ್ರತಿ ಬಾರಿಯೂ ಅದೇ ನಿಯಮ',
  'The testing litres': 'ಪರೀಕ್ಷಾ ಲೀಟರ್‌ಗಳು',
  'Through the meter but never sold — and only if it goes back':
    'ಮೀಟರ್ ಮೂಲಕ ಹೋಗಿದೆ ಆದರೆ ಮಾರಾಟ ಆಗಿಲ್ಲ, ಮತ್ತು ಅದು ಹಿಂದೆ ಹೋದರೆ ಮಾತ್ರ',
  'Drawn into the measure': 'ಅಳತೆಗೆ ತೆಗೆದುಕೊಂಡದ್ದು',
  'Put back': 'ಮತ್ತೆ ಹಾಕಿದ್ದು',
  'Four columns in the register': 'ರಿಜಿಸ್ಟರ್‌ನಲ್ಲಿ ನಾಲ್ಕು ಕಾಲಮ್‌ಗಳು',
  'A shortage that was only test fuel': 'ಕೇವಲ ಪರೀಕ್ಷೆಯ ಇಂಧನದಿಂದಾದ ಕೊರತೆ',
  'Test fuel, kept in its own column': 'ಪರೀಕ್ಷೆಯ ಇಂಧನ, ತನ್ನದೇ ಕಾಲಮ್‌ನಲ್ಲಿ',
  'The wall before the books': 'ಪುಸ್ತಕಗಳಿಗಿಂತ ಮೊದಲು ಗೋಡೆ',
  'The papers that must hang, and the sheets that must be filled':
    'ತೂಗು ಹಾಕಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ತುಂಬಬೇಕಾದ ಶೀಟ್‌ಗಳು',
  'What has to be on show': 'ಏನನ್ನು ಪ್ರದರ್ಶಿಸಬೇಕು',
  'papers that carry the most weight': 'ಅತ್ಯಂತ ಮುಖ್ಯವಾದ ದಾಖಲೆಗಳು',
  'The list names both, separately': 'ಪಟ್ಟಿ ಎರಡನ್ನೂ ಬೇರೆಬೇರೆಯಾಗಿ ಹೆಸರಿಸುತ್ತದೆ',
  'The sheets and the housekeeping': 'ಶೀಟ್‌ಗಳು ಮತ್ತು ಸ್ವಚ್ಛತೆಯ ಕೆಲಸ',
  'Fill the sheets': 'ಶೀಟ್‌ಗಳನ್ನು ತುಂಬಿ',
  'Nobody rings you': 'ನಿಮಗೆ ಯಾರೂ ಕರೆ ಮಾಡುವುದಿಲ್ಲ',
  'Every licence date, in one place': 'ಎಲ್ಲಾ ಪರವಾನಗಿ ದಿನಾಂಕಗಳು, ಒಂದೇ ಕಡೆ',
  'The water dip': 'ನೀರಿನ ಡಿಪ್',
  'The reading everyone takes and nobody reads': 'ಎಲ್ಲರೂ ತೆಗೆದುಕೊಳ್ಳುವ, ಆದರೆ ಯಾರೂ ನೋಡದ ರೀಡಿಂಗ್',
  'Every tank, every day': 'ಪ್ರತಿ ಟ್ಯಾಂಕ್, ಪ್ರತಿ ದಿನ',
  'Paste on the rod': 'ರಾಡ್‌ಗೆ ಹಚ್ಚುವ ಪೇಸ್ಟ್',
  'The tank dip': 'ಟ್ಯಾಂಕ್ ಡಿಪ್',
  'You will not see it. It goes out anyway.': 'ನಿಮಗೆ ಅದು ಕಾಣಿಸುವುದಿಲ್ಲ. ಆದರೂ ಅದು ಹೋಗುತ್ತದೆ.',
  'What goes into the register': 'ರಿಜಿಸ್ಟರ್‌ಗೆ ಏನು ಹೋಗುತ್ತದೆ',
  "Every tank's water dip, every single day": 'ಪ್ರತಿ ಟ್ಯಾಂಕ್‌ನ ನೀರಿನ ಡಿಪ್, ಪ್ರತಿ ದಿನವೂ',
  'The two-hour window': 'ಎರಡು ಗಂಟೆಯ ಅವಧಿ',
  'The water check, and why it cannot be filled in later':
    'ನೀರಿನ ತಪಾಸಣೆ, ಮತ್ತು ಅದನ್ನು ನಂತರ ಏಕೆ ತುಂಬಲು ಆಗುವುದಿಲ್ಲ',
  'windows of two hours each': 'ತಲಾ ಎರಡು ಗಂಟೆಗಳ ಅವಧಿಗಳು',
  'What one window records': 'ಒಂದು ಅವಧಿಯಲ್ಲಿ ಏನನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತದೆ',
  'Water-finding paste': 'ನೀರು ಪತ್ತೆ ಮಾಡುವ ಪೇಸ್ಟ್',
  'Inside the window': 'ಅವಧಿಯ ಒಳಗೆ',
  'There is no undo': 'ರದ್ದು ಮಾಡಲು ಆಗುವುದಿಲ್ಲ',
  'Every window, in its own time': 'ಪ್ರತಿ ಅವಧಿ, ತನ್ನದೇ ಸಮಯದಲ್ಲಿ',
  'A short video': 'ಒಂದು ಚಿಕ್ಕ ವಿಡಿಯೋ',
  'Open the app': 'ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
  'a photo': 'ಒಂದು ಫೋಟೋ',
  'a video': 'ಒಂದು ವಿಡಿಯೋ',
  'a voice note': 'ಒಂದು ವಾಯ್ಸ್ ನೋಟ್',
  'a document': 'ಒಂದು ದಾಖಲೆ',
  'This one is not yours to answer': 'ಇದಕ್ಕೆ ಉತ್ತರಿಸುವುದು ನಿಮ್ಮ ಕೆಲಸವಲ್ಲ',
  'Tanker assigned — order {0}.': 'ಟ್ಯಾಂಕರ್ ನೇಮಕವಾಗಿದೆ — ಆರ್ಡರ್ {0}.',
  'Tanker assigned — your order.': 'ಟ್ಯಾಂಕರ್ ನೇಮಕವಾಗಿದೆ — ನಿಮ್ಮ ಆರ್ಡರ್.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ಟ್ಯಾಂಕರ್ ನೇಮಕವಾಗಿತ್ತು — ಆರ್ಡರ್ {0} (ಈಗಷ್ಟೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಂಡಿದೆ).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ಟ್ಯಾಂಕರ್ ನೇಮಕವಾಗಿತ್ತು — ನಿಮ್ಮ ಆರ್ಡರ್ (ಈಗಷ್ಟೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕಂಡಿದೆ).',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} ಗಾಗಿ ನಿಮ್ಮ ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೇಮ್‌ಗೆ ನೀವು ಸಹಿ ಮಾಡಿದ ಪತ್ರ ಬೇಕು. ಪತ್ರವನ್ನು ನಾವೇ ಮಾಡಿದ್ದೇವೆ — ಅದು ಈ ಸಂದೇಶದಲ್ಲಿ ಲಗತ್ತಿಸಲಾಗಿದೆ.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'ಜ್ಞಾಪನೆ — ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಕ್ಲೇಮ್‌ಗಾಗಿ ({en}) ನೀವು ಸಹಿ ಮಾಡಿದ ಪತ್ರಕ್ಕಾಗಿ ನಾವು ಇನ್ನೂ ಕಾಯುತ್ತಿದ್ದೇವೆ.',
  '{0} tanker': '{0} ಟ್ಯಾಂಕರ್',
  '{0} tankers': '{0} ಟ್ಯಾಂಕರ್‌ಗಳು',
  'Your order': 'ನಿಮ್ಮ ಆರ್ಡರ್',
  '{0} thing left today': 'ಇಂದು {0} ಕೆಲಸ ಬಾಕಿ ಇದೆ',
  '{0} things left today': 'ಇಂದು {0} ಕೆಲಸಗಳು ಬಾಕಿ ಇವೆ',
  ' — {0} late': ' — {0} ತಡ',
  'Shipment: {ship}': 'ಸರಕು ಸಾಗಣೆ: {ship}',
  'Delivery asked for: {dateWords}': 'ಡೆಲಿವರಿ ಕೇಳಿದ ದಿನ: {dateWords}',
  'Short by: {rupees}': 'ಕಡಿಮೆ ಇರುವ ಮೊತ್ತ: {rupees}',
  '+{more} more': '+{more} ಇನ್ನೂ ಇವೆ',
  'Next check: {nextWords}': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ: {nextWords}',
  'FY {financialYear}': 'ಆರ್ಥಿಕ ವರ್ಷ {financialYear}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'ಕ್ಯಾಲಿಬ್ರೇಶನ್ ಸಬ್ಸಿಡಿ ಕ್ಲೇಮ್ {financialYear}: {fmtRs}',
  'Next: {nextDate}': 'ಮುಂದಿನದು: {nextDate}',
  '{no} is cancelled ({what})': '{no} ರದ್ದಾಗಿದೆ ({what})',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ಅನ್ನು IndianOil ಇನ್ನೂ ಕಾರ್ಯಗತಗೊಳಿಸಿಲ್ಲ.',
  'Your tanker plan is ready. {headlineSentences}':
    'ನಿಮ್ಮ ಟ್ಯಾಂಕರ್ ಯೋಜನೆ ಸಿದ್ಧವಾಗಿದೆ. {headlineSentences}',
  'Welcome to Dealer Kavach': 'Dealer Kavach ಗೆ ಸ್ವಾಗತ',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ಆ್ಯಪ್‌ಗೆ ಸ್ವಾಗತ',
  'Indian Oil portal': 'Indian Oil ಪೋರ್ಟಲ್',
  'IndianOil portal': 'IndianOil ಪೋರ್ಟಲ್',
  'IndianOil\'s reason: "{reason}"': 'IndianOil ನ ಕಾರಣ: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil ನ ಕಾರಣ: "{notExecutedReason}"',
  'Dealer Kavach: your code': 'Dealer Kavach: ನಿಮ್ಮ ಕೋಡ್',
  'Your Dealer Kavach code': 'ನಿಮ್ಮ Dealer Kavach ಕೋಡ್',
  'IndianOil will do it itself': 'IndianOil ಅವರೇ ಮಾಡುತ್ತಾರೆ',
  'IndianOil contractor': 'IndianOil ಗುತ್ತಿಗೆದಾರ',
  'XtraMile diesel': 'XtraMile ಡೀಸೆಲ್',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat ಗೆ ಸ್ವಾಗತ',
  'From the IndianOil invoice': 'IndianOil ಇನ್ವಾಯ್ಸ್‌ನಿಂದ',
  'IndianOil says': 'IndianOil ಹೇಳುವುದು',
  'IndianOil reference {ref}': 'IndianOil ರೆಫರೆನ್ಸ್ {ref}',
  'IndianOil holds {n} for you': 'IndianOil ನಲ್ಲಿ ನಿಮ್ಮ {n} ಇದೆ',
  "IndianOil's own words": 'IndianOil ನ ಸ್ವಂತ ಮಾತುಗಳು',
  'IndianOil invoice': 'IndianOil ಇನ್ವಾಯ್ಸ್',
  'From the IndianOil invoice.': 'IndianOil ಇನ್ವಾಯ್ಸ್‌ನಿಂದ.',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services ಕೇಳಿದಂತೆ WhatsApp ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ',
  'Send WhatsApp photo to MDG': 'MDG ಗೆ WhatsApp ಫೋಟೋ ಕಳುಹಿಸಿ',
  ' — IndianOil: "{reason}"': ' — IndianOil ಹೇಳಿದ್ದು: "{reason}"',
  'How Dealer Kavach works': 'Dealer Kavach ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
  'Getting started with Dealer Kavach': 'Dealer Kavach ಬಳಸಲು ಶುರು ಮಾಡುವುದು',
  'Kavach photos': 'Kavach ಫೋಟೋಗಳು',
  'What Kavach is': 'Kavach ಎಂದರೇನು',
  'When the pump opens: Dealer Kavach': 'ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಶುರುವಾದಾಗ: Dealer Kavach',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: ಪೆಟ್ರೋಲ್ ಬಂಕ್‌ನ ಲಿಂಕ್, ಮೊದಲ ಬಾರಿ',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: ನಿಮ್ಮ ಖಾತೆ, ಬಿಲ್ ಮತ್ತು ಪ್ರತಿ ಫಿಲ್ ನೋಡಿ',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: ಮ್ಯಾನೇಜರ್ ಮತ್ತು ಟ್ರಕ್‌ಗಳನ್ನು ಸೇರಿಸಿ',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ಆ್ಯಪ್‌ನ ಪರಿಚಯ',
  'With MDG Services': 'MDG Services ಜೊತೆ',
  'IndianOil reference ': 'IndianOil ರೆಫರೆನ್ಸ್ ',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್‌ನ ಅವಧಿ ಮುಗಿಸಿದೆ (ಅದು ಕೆಲವು ತಿಂಗಳಿಗೊಮ್ಮೆ ಹೊಸದನ್ನು ಕೇಳುತ್ತದೆ). ನೀವು ಈಗಾಗಲೇ ಹೊಸದನ್ನು ಮಾಡಿದ್ದರೆ, ಅದನ್ನು ಕೆಳಗೆ ಹಾಕಿ. ಇಲ್ಲದಿದ್ದರೆ "Forgot password?" ಒತ್ತಿ: SDMS ನಲ್ಲಿ ನೋಂದಾಯಿಸಿದ ಮೊಬೈಲ್‌ಗೆ OTP ಬರುತ್ತದೆ; OTP ಮತ್ತು ನಿಮ್ಮ ಹೊಸ ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ, ಉಳಿದದ್ದನ್ನು ನಾವು ಮಾಡುತ್ತೇವೆ.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ಅವು ನಿಮಗೆ ಸಿಗದಿದ್ದರೆ, ಆ್ಯಪ್‌ನಲ್ಲಿ "ಪಾವತಿ ವಿವರಗಳನ್ನು ಮತ್ತೆ ಕಳುಹಿಸಿ" ಒತ್ತಿ.',
  'A payment made in the last day or two may not appear here yet.':
    'ಕಳೆದ ಒಂದು-ಎರಡು ದಿನಗಳಲ್ಲಿ ಮಾಡಿದ ಪಾವತಿ ಇಲ್ಲಿ ಇನ್ನೂ ಕಾಣಿಸದಿರಬಹುದು.',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — ಡೆಲಿವರಿ ದಿನಾಂಕ ಮುಗಿದುಹೋಗಿದೆ, ಮತ್ತು ಪೋರ್ಟಲ್ ಇನ್ನೂ "ORDER NOT EXECUTED" ಎಂದು ಹೇಳುತ್ತಿದೆ.',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿರುವ, ಇಂಧನ ಅಲ್ಲದ, ನಿಮ್ಮ ಜಮಾ ಅಲ್ಲದ ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ ಅಲ್ಲದ ಕೊನೆಯ {n} {n2}.',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ {p} ಇಂಧನ ಅಲ್ಲದ, ನಿಮ್ಮ ಜಮಾ ಅಲ್ಲದ ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ ಅಲ್ಲದ ನಮೂದುಗಳು — ಒಟ್ಟು {all}.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'ನೀವು ಕೋಡ್ ಕೇಳದಿದ್ದರೆ, ಈ ಇಮೇಲ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ. ನಿಮ್ಮ ಪಾಸ್ವರ್ಡ್ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ಅದು ನಿಮಗೆ ತಲುಪದಿದ್ದರೆ, ಆ್ಯಪ್‌ನಿಂದ ಮತ್ತೆ ಕೇಳಬಹುದು.',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'ಪೋರ್ಟಲ್ ನಮಗೆ ಓದಲಾಗದ ರೀತಿಯಲ್ಲಿ ಉತ್ತರಿಸಿತು. ದಯವಿಟ್ಟು ಪೋರ್ಟಲ್ ಅನ್ನು ನೀವೇ ಪರಿಶೀಲಿಸಿ.',
  'Your payment may not be posted yet.': 'ನಿಮ್ಮ ಪಾವತಿ ಇನ್ನೂ ಜಮೆ ಆಗಿಲ್ಲದಿರಬಹುದು.',
  'Position as of {day}, not today.': '{day} ರ ಸ್ಥಿತಿ, ಇಂದಿನದಲ್ಲ.',
  'Payment may not be posted': 'ಪಾವತಿ ಜಮೆ ಆಗಿಲ್ಲದಿರಬಹುದು',
  '{n} entries on your account that are not fuel and not your deposits.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಇಂಧನ ಅಲ್ಲದ ಮತ್ತು ನಿಮ್ಮ ಜಮಾ ಅಲ್ಲದ {n} ಎಂಟ್ರಿಗಳಿವೆ.',
  '1 entry on your account that is not fuel and not your deposit.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಇಂಧನವೂ ಅಲ್ಲದ, ನಿಮ್ಮ ಜಮಾ ಕೂಡ ಅಲ್ಲದ 1 ಎಂಟ್ರಿ ಇದೆ.',
  'Entry we do not know yet': 'ನಮಗೆ ಇನ್ನೂ ಗೊತ್ತಿಲ್ಲದ ಎಂಟ್ರಿ',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'ನಿಮ್ಮ Kavach Shuruaat ಪ್ಲಾನ್ ಪಾವತಿ ಬಾರದ ಕಾರಣ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
  'That is not one of the choices': 'ಅದು ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದಲ್ಲ',
  'Keep insulation mat in panel room': 'ಇನ್ಸುಲೇಷನ್ ಮ್ಯಾಟ್ ಅನ್ನು ಪ್ಯಾನಲ್ ರೂಮ್‌ನಲ್ಲಿ ಇಡಿ',
  'Help when the price does not change in Automation (after dealer approval)':
    'Automation ನಲ್ಲಿ ಬೆಲೆ ಬದಲಾಗದಿದ್ದಾಗ ಸಹಾಯ (ಡೀಲರ್ ಅನುಮೋದನೆಯ ನಂತರ)',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store ನಿಂದ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ, ಆ್ಯಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಅನ್ನು ನೋಂದಾಯಿಸಿ (ಹೆಸರು, ಮೊಬೈಲ್, ಪಾಸ್ವರ್ಡ್, ಸೈಟ್ ಪ್ರಕಾರ, SAP ಕೋಡ್, ನಿಯಮಗಳು), ಖಾತೆ ತಕ್ಷಣ ತೆರೆಯದಿದ್ದರೆ ಏನು ಕಾಣುತ್ತದೆ, ಲಾಗಿನ್ ಆಗುವುದು, ಪಾಸ್ವರ್ಡ್ ಮರೆತರೆ ಕೋಡ್, ಮತ್ತು ಅಧಿಸೂಚನೆಗಳಿಗೆ ಅನುಮತಿ ನೀಡುವುದು.',
  'If the account does not open at once': 'ಖಾತೆ ತಕ್ಷಣ ತೆರೆಯದಿದ್ದರೆ',
  'Not clear? Send it again, then Received':
    'ಸ್ಪಷ್ಟವಾಗಿಲ್ಲವೇ? ಮತ್ತೆ ಕಳುಹಿಸಿ, ನಂತರ ಸ್ವೀಕರಿಸಿದೆ ಒತ್ತಿ',
  'Photo not clear? Send it again': 'ಫೋಟೋ ಸ್ಪಷ್ಟವಿಲ್ಲವೇ? ಮತ್ತೆ ಕಳುಹಿಸಿ',
  'Order today or not': 'ಇಂದು ಆರ್ಡರ್ ಮಾಡಬೇಕೇ ಬೇಡವೇ',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'ಮಾಲೀಕರಿಗೆ: Menu ನಲ್ಲಿ Phones ತೆರೆಯಿರಿ, ಮೊದಲ ಬಾರಿ ನಿಮ್ಮ ನಂಬರ್ ಖಚಿತಪಡಿಸಿ, ಹೊಸ ವ್ಯಕ್ತಿಗೆ WhatsApp ನಲ್ಲಿ ನಾಲ್ಕು ಹಂತಗಳನ್ನು ಕಳುಹಿಸಿ, ಕೋಡ್ ಅನ್ನು ಅವನಿಗೆ ಮಾತ್ರ ಕೊಡಿ. ಸೇರಿದ ಫೋನ್‌ನಲ್ಲಿ "PIN not entered yet" ಎಂದು ಕಾಣುತ್ತದೆ, ಮತ್ತು ಕಳೆದುಹೋದ ಫೋನ್ ಅನ್ನು ಆಫ್ ಮಾಡಬಹುದು.',
  'One percent is not small': 'ಒಂದು ಶೇಕಡಾ ಸಣ್ಣದಲ್ಲ',
  'The lines that are not fuel': 'ಇಂಧನವಲ್ಲದ ಸಾಲುಗಳು',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'ಗ್ರಾಹಕರ ವಾಹನಗಳು ಕಾಯದಂತೆ ಅವನ್ನು ಸರಿಯಾದ ನಾಜಲ್‌ಗೆ ಕಳುಹಿಸಿ.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'ಮಿತಿ ಮೀರಿದ ಋಣಾತ್ಮಕ ವೇರಿಯೇಷನ್: ಪರೀಕ್ಷೆಗಾಗಿ ಮಾದರಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ಡೀಲರ್‌ನ ವಿವರಣೆಯನ್ನು ಕೇಳಲಾಗುತ್ತದೆ; ತೃಪ್ತಿಕರ ಎಂದು ಕಂಡುಬರದಿದ್ದರೆ ಪೂರೈಕೆಯನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಲಾಗುತ್ತದೆ.',
  'HIGH SPEED DIESEL': 'ಹೈ ಸ್ಪೀಡ್ ಡೀಸೆಲ್',
  'MOTOR SPIRIT': 'ಮೋಟಾರ್ ಸ್ಪಿರಿಟ್',
  '1 ITEM NOT CLEAR': '1 ಐಟಂ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ',
  '{0} ITEMS NOT CLEAR': '{0} ಐಟಂಗಳು ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ',
  ' {eta} hours promised.': ' {eta} ಗಂಟೆಗಳ ಮಾತು ಕೊಡಲಾಗಿದೆ.',
  'Fuel taken on credit, and the day it must be paid back':
    'ಕ್ರೆಡಿಟ್‌ನಲ್ಲಿ ತೆಗೆದುಕೊಂಡ ಇಂಧನ, ಮತ್ತು ಅದನ್ನು ಪಾವತಿಸಬೇಕಾದ ದಿನ',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} ರಂದು {expected} ಪರಿಶೀಲನೆಗಳಲ್ಲಿ {recorded} ದಾಖಲಾಗಿವೆ.',
  'Your {paper} — valid till {expiry}.': 'ನಿಮ್ಮ {paper} — {expiry} ರವರೆಗೆ ಮಾನ್ಯ.',
  '{kl} KL in all': 'ಒಟ್ಟು {kl} KL',
  'As of {day}': '{day} ರಂತೆ',
  '{streak} days in a row': 'ಸತತ {streak} ದಿನ',
  'DU {name}': 'ಡಿಯು {name}',
  'As of {when}': '{when} ರಂತೆ',
  'Read from the IndianOil portal: {when}': 'IndianOil ಪೋರ್ಟಲ್‌ನಿಂದ ಓದಿದ್ದು: {when}',
  'IndianOil declarations': 'IndianOil ಘೋಷಣಾ ಪತ್ರಗಳು',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'ಇನ್ಸುಲೇಶನ್ ಮ್ಯಾಟ್ ವಿದ್ಯುತ್ ಪ್ಯಾನಲ್‌ನ ಮುಂದೆ ಹಾಸಿರಬೇಕು. ಫೋಟೋದಲ್ಲಿ ಮ್ಯಾಟ್ ಮತ್ತು ಪ್ಯಾನಲ್ ಎರಡೂ ಕಾಣಬೇಕು.',
  'A shortage that was never there': 'ಇರಲೇ ಇಲ್ಲದ ಕೊರತೆ',
  'Two allowances, not one': 'ಒಂದಲ್ಲ, ಎರಡು ಅನುಮತಿಸಲಾದ ಕೊರತೆಗಳು',
  'Five wrong PINs': 'ಐದು ತಪ್ಪು PIN ಗಳು',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'ಬಿಲ್ ಯಾವುದಕ್ಕಾಗಿ, ಒಂದು ಲಿಂಕ್ ಮತ್ತು ಒಂದು ಅನುಮೋದನೆ, ನಂತರ ಪ್ರತಿ ತಿಂಗಳು ಅದೇ ದಿನಾಂಕದಂದು; ರಸೀದಿ ಮತ್ತು GST ಇನ್ವಾಯ್ಸ್ ಆ್ಯಪ್‌ನಲ್ಲಿ; ಆಟೋಪೇ ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಲ್ಲಿಸಿ; ನಿಮಗೆ ತೃಪ್ತಿ ಇಲ್ಲದಿದ್ದರೆ ಮೊದಲ ತಿಂಗಳ ಹಣ ಪೂರ್ಣವಾಗಿ ಮರುಪಾವತಿ ಆಗುತ್ತದೆ',
  'Not happy: the first month back in full': 'ತೃಪ್ತಿ ಇಲ್ಲದಿದ್ದರೆ: ಮೊದಲ ತಿಂಗಳ ಹಣ ಪೂರ್ತಿ ಮರುಪಾವತಿ',
  '{n} day': '{n} ದಿನ',
  '{n} days': '{n} ದಿನಗಳು',
  '{n} nozzle': '{n} ನಾಜಲ್',
  '{n} nozzles': '{n} ನಾಜಲ್‌ಗಳು',
  '{n} point': '{n} ಪಾಯಿಂಟ್',
  '{n} points': '{n} ಪಾಯಿಂಟ್‌ಗಳು',
  '{n} min': '{n} ನಿಮಿಷ',
  '{n} s': '{n} ಸೆಕೆಂಡ್',
  'morning {time}': 'ಬೆಳಿಗ್ಗೆ {time}',
  'afternoon {time}': 'ಮಧ್ಯಾಹ್ನ {time}',
  'evening {time}': 'ಸಂಜೆ {time}',
  'night {time}': 'ರಾತ್ರಿ {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} ಗೆ ({each} ಪ್ರತಿಯೊಂದಕ್ಕೆ)',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'ಸಬ್ಸಿಡಿ ಕ್ಲೈಮ್ ಸಲ್ಲಿಸಲಾಗಿದೆ {fmtRs}, {fmtNozzles}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'ಲೋಡ್ ಪ್ಲಾನ್‌ನಿಂದ ಸಲಹೆ ({planDay}){n2}: {linesText}',
  'How many KL of {en}?': '{en} ಎಷ್ಟು KL ಬೇಕು?',
  'Page from {portal}': '{portal} ನ ಪುಟ',
  'MDG guideline {GUIDELINE_REF}': 'MDG ಮಾರ್ಗಸೂಚಿ {GUIDELINE_REF}',
  ', for {when}': ', {when} ರಂದು',
  'The earlier order{n1}{n2}: {linesText}': 'ಹಿಂದಿನ ಆರ್ಡರ್{n1}{n2}: {linesText}',
  'A full tanker': 'ಪೂರ್ಣ ಟ್ಯಾಂಕರ್',
  'Half a tanker': 'ಅರ್ಧ ಟ್ಯಾಂಕರ್',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (ನಿಮ್ಮ ಸಾಮಾನ್ಯ {klText} KL ಟ್ಯಾಂಕರ್‌ನಿಂದ)',
  '{a} or {b}': '{a} ಅಥವಾ {b}',
  '{klText} KL for which fuel — {n2}?': '{klText} KL ಯಾವ ಇಂಧನಕ್ಕೆ — {n2}?',
  'shipment {ship}': 'ಸರಕು ಸಾಗಣೆ {ship}',
  '{no} has a tanker{n2} ({what}){checked}': '{no} ಗೆ ಟ್ಯಾಂಕರ್ ನಿಗದಿಯಾಗಿದೆ{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'ನಿಮ್ಮ ಹೌದು ಎಂದ ಅರ್ಧ ಗಂಟೆಯವರೆಗೆ ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತಲೇ ಇರುತ್ತೇವೆ ಮತ್ತು ಇಲ್ಲೇ ತಿಳಿಸುತ್ತೇವೆ. ತುರ್ತು ಇದ್ದರೆ, ನೀವೇ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹಾಕಬಹುದು — ನಂತರ ಇಲ್ಲೇ ನಮಗೆ ತಿಳಿಸಿ, ಆಗ ಅದನ್ನು ಎರಡು ಬಾರಿ ಹಾಕುವುದಿಲ್ಲ.',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿರುವ, ಇಂಧನ ಅಲ್ಲದ, ನಿಮ್ಮ ಡೆಪಾಸಿಟ್ ಅಲ್ಲದ ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ ಅಲ್ಲದ ಕೊನೆಯ {0} ನಮೂದುಗಳು.',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿರುವ, ಇಂಧನ ಅಲ್ಲದ, ನಿಮ್ಮ ಡೆಪಾಸಿಟ್ ಅಲ್ಲದ ಮತ್ತು ನಿಮ್ಮ ಕಾರ್ಡ್ ಮಾರಾಟ ಅಲ್ಲದ ಕೊನೆಯ {0} ನಮೂದು.',
  'Reference: {ref}.': 'ರೆಫರೆನ್ಸ್: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG ಈ ಬಗ್ಗೆ ಗಮನಿಸಿದೆ "{titleEn}":\n{note}',
  'Order a tanker today': 'ಇಂದು ಟ್ಯಾಂಕರ್ ಆರ್ಡರ್ ಮಾಡಿ',
  'Order {0} tankers today': 'ಇಂದು {0} ಟ್ಯಾಂಕರ್‌ಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿ',
  '{fuels} is running out': '{fuels} ಮುಗಿಯುತ್ತಿದೆ',
  '{fuels} are running out': '{fuels} ಮುಗಿಯುತ್ತಿವೆ',
  '{a} and {b}': '{a} ಮತ್ತು {b}',
  '{a}, {b} and {c}': '{a}, {b} ಮತ್ತು {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} ಮತ್ತು {d}',
  'the depot is closed on {days}': '{days} ರಂದು ಡಿಪೋ ಮುಚ್ಚಿದೆ',
  '{0} windows missed': '{0} ಅವಧಿಗಳು ತಪ್ಪಿವೆ',
  '{0} window missed': '{0} ಅವಧಿ ತಪ್ಪಿದೆ',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} ನಾಜಲ್‌ಗಳ ಪೈಕಿ {nozzlesIncluded} ಕ್ಕೆ ({each} ಪ್ರತಿಯೊಂದಕ್ಕೆ)',
  '{fmtNum} rupees': '{fmtNum} ರೂಪಾಯಿ',
  'People present {present}.': 'ಹಾಜರಿದ್ದ ಜನರು {present}.',
  'Head count short {short}.': 'ಹೆಡ್ ಕೌಂಟ್ {short} ಕಡಿಮೆ ಇದೆ.',
  'ran out {fmtDays} ago': '{fmtDays} ಹಿಂದೆ ಮುಗಿದಿದೆ',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} ನ {name} {when}.',
  'Until {fmtDay}': '{fmtDay} ವರೆಗೆ',
  'and {more} more paper': 'ಮತ್ತು ಇನ್ನೂ {more} ದಾಖಲೆ',
  'and {more} more papers': 'ಮತ್ತು ಇನ್ನೂ {more} ದಾಖಲೆಗಳು',
  'and {moreCount} more': 'ಮತ್ತು ಇನ್ನೂ {moreCount} ದಾಖಲೆಗಳು',
  'Tank Hisaab': 'ಟ್ಯಾಂಕ್ ಲೆಕ್ಕ',
  'See tank hisaab': 'ಟ್ಯಾಂಕ್ ಲೆಕ್ಕ ನೋಡಿ',
  'The fuel adds up': 'ಎಣ್ಣೆಯ ಲೆಕ್ಕ ಸರಿಯಾಗಿದೆ',
  '{n} more than it should be': 'ಲೆಕ್ಕಕ್ಕಿಂತ {n} ಹೆಚ್ಚು',
  'On this much sale, a loss of up to {n} is normal.':
    'ಇಷ್ಟು ಮಾರಾಟಕ್ಕೆ {n} ವರೆಗೆ ಕಡಿಮೆಯಾಗುವುದು ಸಾಮಾನ್ಯ.',
  'Was in the tank': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಇದ್ದದ್ದು',
  'Came by tanker': 'ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿ ಬಂದದ್ದು',
  'Sold from the nozzles': 'ನಾಜಲ್‌ಗಳಿಂದ ಮಾರಿದ್ದು',
  'Should be left': 'ಇಷ್ಟು ಉಳಿಯಬೇಕಿತ್ತು',
  'Was left': 'ಇಷ್ಟು ಉಳಿದಿದೆ',
  'What is left in the tank matches the sum.': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಉಳಿದದ್ದು ಲೆಕ್ಕಕ್ಕೆ ಹೊಂದುತ್ತದೆ.',
  'The tank has less fuel than it should.': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಲೆಕ್ಕಕ್ಕಿಂತ ಕಡಿಮೆ ಎಣ್ಣೆ ಇದೆ.',
  'The tank has more fuel than it should.': 'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಲೆಕ್ಕಕ್ಕಿಂತ ಹೆಚ್ಚು ಎಣ್ಣೆ ಇದೆ.',
  'Net difference': 'ಒಟ್ಟು ವ್ಯತ್ಯಾಸ',
  'Within normal loss (up to {n})': 'ಸಾಮಾನ್ಯ ನಷ್ಟದ ಒಳಗೆ ({n} ವರೆಗೆ)',
  'Normal loss is up to {n}': '{n} ವರೆಗೆ ಕಡಿಮೆಯಾಗುವುದು ಸಾಮಾನ್ಯ',
  'This much extra is normal': 'ಇಷ್ಟು ಹೆಚ್ಚಿರುವುದು ಸಾಮಾನ್ಯ',
  'More than is normal': 'ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು',
  'What was actually left?': 'ನಿಜವಾಗಿ ಎಷ್ಟು ಉಳಿದಿತ್ತು?',
  'Should be left (calculated)': 'ಉಳಿಯಬೇಕಿದ್ದದ್ದು (ಲೆಕ್ಕದಿಂದ)',
  'Actually left (dip)': 'ನಿಜವಾಗಿ ಉಳಿದದ್ದು (ಡಿಪ್)',
  Difference: 'ವ್ಯತ್ಯಾಸ',
  'Your tanks': 'ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳು',
  'Adds up': 'ಲೆಕ್ಕ ಸರಿ',
  Extra: 'ಹೆಚ್ಚು',
  '{n} tankers': '{n} ಟ್ಯಾಂಕರ್‌ಗಳು',
  'Tankers and nozzles': 'ಟ್ಯಾಂಕರ್ ಮತ್ತು ನಾಜಲ್',
  'How Tank Hisaab works': 'ಟ್ಯಾಂಕ್ ಲೆಕ್ಕ ಹೇಗೆ ನಡೆಯುತ್ತದೆ',
  'From one low point of the tank to the next':
    'ಟ್ಯಾಂಕ್ ಒಮ್ಮೆ ಕಡಿಮೆಯಾದಾಗಿನಿಂದ ಮತ್ತೆ ಕಡಿಮೆಯಾಗುವವರೆಗೆ',
  'Was in the tank + tanker invoices − nozzle sales':
    'ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಇದ್ದದ್ದು + ಟ್ಯಾಂಕರ್ ಇನ್‌ವಾಯ್ಸ್ − ನಾಜಲ್ ಮಾರಾಟ',
  'That is what should be left': 'ಇಷ್ಟು ಎಣ್ಣೆ ಉಳಿಯಬೇಕು',
  'We match it with the dip and show the difference': 'ಡಿಪ್ ಜೊತೆ ಹೋಲಿಸಿ ವ್ಯತ್ಯಾಸ ತೋರಿಸುತ್ತೇವೆ',
  'Fuel used to test the nozzles is not counted as sold.':
    'ನಾಜಲ್ ಪರೀಕ್ಷೆಯ ಎಣ್ಣೆಯನ್ನು ಮಾರಾಟದಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.',
  'Why it matters': 'ಇದು ಏಕೆ ಮುಖ್ಯ',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ಟ್ಯಾಂಕರ್ 50 ರಿಂದ 100 ಲೀಟರ್ ಕಡಿಮೆ ಬಂದರೆ ತುಂಬಿದ ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ ಗೊತ್ತಾಗುವುದಿಲ್ಲ, ಆ ಕೊರತೆ ಸೇರುತ್ತಾ ಹೋಗುತ್ತದೆ. ನಾವು ಪ್ರತಿದಿನ IRAS ನಿಂದ ಪೂರ್ತಿ ಲೆಕ್ಕ ಹೊಂದಿಸುತ್ತೇವೆ, ನೀವು ಏನೂ ಮಾಡಬೇಕಿಲ್ಲ.',
  'Choose other dates': 'ಬೇರೆ ದಿನಾಂಕ ಆಯ್ಕೆ ಮಾಡಿ',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ಟ್ಯಾಂಕ್ {tank}: ಇದರ ಗೇಜ್ IRAS ನಲ್ಲಿ ರೀಡಿಂಗ್ ಕೊಡುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಎಣ್ಣೆಯ ಲೆಕ್ಕ ಹೊಂದಿಸಲು ಆಗುವುದಿಲ್ಲ.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ಟ್ಯಾಂಕ್ {tank}: ಒಂದು ಟ್ಯಾಂಕರ್ ಇನ್‌ವಾಯ್ಸ್ IRAS ನಲ್ಲಿ ತುಂಬಿಲ್ಲ. ಅಲ್ಲಿ ತುಂಬಿ ಮತ್ತೆ ಕೇಳಿ.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ಟ್ಯಾಂಕ್ {tank}: IRAS ನಲ್ಲಿ ಇದರ ಹೊಸ ಅಂಕಿಗಳು ಒಂದಕ್ಕೊಂದು ಹೊಂದುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಕಳುಹಿಸಿಲ್ಲ.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ಟ್ಯಾಂಕ್ {tank}: ಇದರ ಕೆಲವು ಹೊಸ ಮಾರಾಟ ಇನ್ನೂ IRAS ಗೆ ತಲುಪದಿರಬಹುದು. ನಾಳೆ ಮತ್ತೆ ಕೇಳಿ.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ಟ್ಯಾಂಕ್ {tank}: ಇನ್ನೂ ಲೆಕ್ಕ ಆಗಿಲ್ಲ. ಟ್ಯಾಂಕ್ {litres} L ಗಿಂತ ಕೆಳಗೆ ಹೋಗಿ, ತುಂಬಿ, ಮತ್ತೆ ಕೆಳಗೆ ಹೋದಾಗ ಆಗುತ್ತದೆ.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'ಇದು ಅತ್ಯಂತ ಹೊಸ ಲೆಕ್ಕ, ಈಗಷ್ಟೇ IRAS ನೋಡಿ ಮಾಡಿದ್ದು. ಟ್ಯಾಂಕ್ ಮತ್ತೆ ಕಡಿಮೆಯಾದಾಗ ಮುಂದಿನ ಲೆಕ್ಕ ಆಗುತ್ತದೆ.',
  'We checked IRAS just now. There is no result to send yet.':
    'ನಾವು ಈಗಷ್ಟೇ IRAS ನೋಡಿದೆವು. ಕಳುಹಿಸುವಂಥ ಲೆಕ್ಕ ಇನ್ನೂ ಆಗಿಲ್ಲ.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS ನಲ್ಲಿ ನಿಮ್ಮ ಪಂಪ್‌ನ ಟ್ಯಾಂಕ್ {tank} ಕಾಣುತ್ತಿಲ್ಲ. ಟ್ಯಾಂಕ್ ನಂಬರ್ ಒಮ್ಮೆ ನೋಡಿ.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ಈಗ ಸರಿಯಾಗಿ ತೆರೆಯುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಟ್ಯಾಂಕ್ ಲೆಕ್ಕ ಹೊಂದಿಸಲು ಆಗಲಿಲ್ಲ. 10-15 ನಿಮಿಷದ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS ನಿಮ್ಮ ಲಾಗಿನ್ ಒಪ್ಪಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಟ್ಯಾಂಕ್ ಲೆಕ್ಕ ಹೊಂದಿಸಲು ಆಗಲಿಲ್ಲ. ನಾವು ನೋಡಿ ಇಲ್ಲಿಯೇ ತಿಳಿಸುತ್ತೇವೆ.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'ಇಂದು IRAS ನಲ್ಲಿ ನಿಮ್ಮ ಟ್ಯಾಂಕ್‌ಗಳನ್ನು ಹಲವು ಬಾರಿ ನೋಡಿದ್ದೇವೆ. ನಾಳೆ ಮತ್ತೆ ಕೇಳಿ.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'ನಾವು ಇನ್ನೂ IRAS ನಿಂದ ನಿಮ್ಮ ಪಂಪ್‌ನ ಕಳೆದ ತಿಂಗಳನ್ನು ಓದುತ್ತಿದ್ದೇವೆ. ಒಂದು ಗಂಟೆಯ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
  'Tankers in between': 'ನಡುವೆ ಬಂದ ಟ್ಯಾಂಕರ್‌ಗಳು',
  'Sold from each nozzle': 'ಪ್ರತಿ ನಾಜಲ್‌ನ ಮಾರಾಟ',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'ಈ ಎಣ್ಣೆ ಟ್ಯಾಂಕರ್‌ನಲ್ಲೇ ಕಡಿಮೆ ಬಂದಿರಬೇಕು, ಅಥವಾ ನಂತರ ಕಡಿಮೆಯಾಗಿರಬೇಕು. ಮುಂದಿನ ಟ್ಯಾಂಕರ್ ಇಳಿಸುವ ಮೊದಲು ಮತ್ತು ನಂತರ ಡಿಪ್ ತೆಗೆದುಕೊಳ್ಳಿ.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'ಯಾವುದಾದರೂ ನಾಜಲ್ ಮೀಟರ್‌ಗಿಂತ ಕಡಿಮೆ ಎಣ್ಣೆ ಕೊಡುತ್ತಿದ್ದರೆ, ಅಥವಾ ಟ್ಯಾಂಕರ್‌ನಲ್ಲಿ ಹೆಚ್ಚು ಬಂದಿದ್ದರೆ ಹೀಗಾಗುತ್ತದೆ. 5 ಲೀಟರ್ ಅಳತೆಯಿಂದ ನಾಜಲ್‌ಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.',
  'Tank {t}: the fuel adds up': 'ಟ್ಯಾಂಕ್ {t}: ಲೆಕ್ಕ ಸರಿಯಾಗಿದೆ',
  'Tank {t}: {n} short': 'ಟ್ಯಾಂಕ್ {t}: {n} ಕಡಿಮೆ',
  'Tank {t}: {n} extra': 'ಟ್ಯಾಂಕ್ {t}: {n} ಹೆಚ್ಚು',
  'This is more than the normal loss. Please look at the report.':
    'ಇದು ಸಾಮಾನ್ಯ ಕಡಿತಕ್ಕಿಂತ ಹೆಚ್ಚು. ವರದಿ ನೋಡಿ.',
  'Please get the nozzles checked. The report has the details.':
    'ನಾಜಲ್‌ಗಳನ್ನು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ. ವರದಿಯಲ್ಲಿ ಎಲ್ಲ ವಿವರ ಇದೆ.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ಟ್ಯಾಂಕ್ {tank} ({fuel}) ಲೆಕ್ಕ ನೋಡಿದ್ದೇವೆ. {litres} ಲೀಟರ್ ಎಣ್ಣೆ ಕಡಿಮೆ ಇದೆ. ವರದಿ ನೋಡಿ.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ಟ್ಯಾಂಕ್ {tank} ({fuel}) ಲೆಕ್ಕ ನೋಡಿದ್ದೇವೆ. ಲೆಕ್ಕಕ್ಕಿಂತ {litres} ಲೀಟರ್ ಎಣ್ಣೆ ಹೆಚ್ಚು ಇದೆ. ವರದಿ ನೋಡಿ.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ಟ್ಯಾಂಕ್ {tank} ({fuel}) ಲೆಕ್ಕ ನೋಡಿದ್ದೇವೆ. ಎಣ್ಣೆ ಸರಿಯಾಗಿದೆ, ಏನೂ ಕಡಿಮೆ ಇಲ್ಲ.',
  'Please check the date once more': 'ದಯವಿಟ್ಟು ದಿನಾಂಕವನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the fuel once more': 'ದಯವಿಟ್ಟು ಇಂಧನವನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the quantity once more': 'ದಯವಿಟ್ಟು ಪ್ರಮಾಣವನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the tanker once more': 'ದಯವಿಟ್ಟು ಟ್ಯಾಂಕರ್ ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the split load once more': 'ದಯವಿಟ್ಟು ಲೋಡ್ ವಿಭಜನೆಯನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the pump once more': 'ದಯವಿಟ್ಟು ಪೆಟ್ರೋಲ್ ಬಂಕ್ ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'Please check the order once more': 'ದಯವಿಟ್ಟು ಆರ್ಡರ್ ಅನ್ನು ಇನ್ನೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'ಕೊನೆಯ ಕ್ರೆಡಿಟ್ ರಿಪೋರ್ಟ್‌ನಲ್ಲಿ ({when}) {left} ಉಳಿದಿತ್ತು; ಈ ಆರ್ಡರ್ ಕನಿಷ್ಠ {cost} ಮೌಲ್ಯದ್ದು — ಹಣ ಇದ್ದರೆ ಮಾತ್ರ ಆರ್ಡರ್ ಆಗುತ್ತದೆ',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'ಕೊನೆಯ ಕ್ರೆಡಿಟ್ ರಿಪೋರ್ಟ್ ({when}) ನಂತರ {used} ಮೌಲ್ಯದ ಆರ್ಡರ್‌ಗಳನ್ನು ಮಾಡಲಾಗಿದೆ — ಈಗ ಸುಮಾರು {left} ಉಳಿದಿದೆ; ಈ ಆರ್ಡರ್ ಕನಿಷ್ಠ {cost} ಮೌಲ್ಯದ್ದು — ಹಣ ಇದ್ದರೆ ಮಾತ್ರ ಆರ್ಡರ್ ಆಗುತ್ತದೆ',
  'Credit lifted — try again': 'ಕ್ರೆಡಿಟ್ ಮತ್ತೆ ಶುರುವಾಗಿದೆ — ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  'Money is in — try again': 'ಹಣ ಜಮಾ ಆಗಿದೆ — ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  'The portal did not take the order — IndianOil is holding your credit.':
    'ಪೋರ್ಟಲ್ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಿಲ್ಲ — IndianOil ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಅನ್ನು ತಡೆಹಿಡಿದಿದೆ.',
  'Get the review done with your sales officer, then try again.':
    'ನಿಮ್ಮ ಸೇಲ್ಸ್ ಆಫೀಸರ್ ಬಳಿ ರಿವ್ಯೂ ಮಾಡಿಸಿಕೊಳ್ಳಿ, ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
};
