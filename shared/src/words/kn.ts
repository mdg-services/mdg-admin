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
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'ನಿಮ್ಮ ಕ್ರೆಡಿಟ್ ಮತ್ತು DOD ರಿಪೋರ್ಟ್ ಅನ್ನು ಈಗ ತಯಾರಿಸಲು ನಮಗೆ ಆಗಲಿಲ್ಲ. ನಾವು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ. ದಯವಿಟ್ಟು 10-15 ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಕೇಳಿ.',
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
    'ನಿಮ್ಮ ಬಿಲ್ ಅನ್ನು ಈಗ ಮತ್ತೆ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಮತ್ತೆ ಕೇಳಿ, ಅಥವಾ ಮೇಲಿರುವ ಬಿಲ್ ಪಟ್ಟಿಯಲ್ಲಿ "Send again" ಒತ್ತಿ.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ಬಿಲ್ ಮತ್ತೆ ಪಡೆಯಲು, ಮೇಲಿರುವ ಬಿಲ್ ಪಟ್ಟಿಯಲ್ಲಿ "Send again" ಒತ್ತಿ.',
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
    'ಯಾವ ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಬೇಕು? ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ — ನಂತರ ಅಲ್ಲಿ ಹೊಸದನ್ನು ಟೈಪ್ ಮಾಡಿ, ಅಥವಾ "Forgot password?" ಒತ್ತಿ.',
  'Which password to change': 'ಯಾವ ಪಾಸ್ವರ್ಡ್ ಬದಲಾಯಿಸಬೇಕು',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'ನಿಮ್ಮ ಬಳಿ ಟ್ಯಾಂಕರ್ ಕೂಡ ಇದೆಯೇ? ಇದ್ದರೆ, ನಮಗೆ ನಿಮ್ಮ IndianOil Partners ಲಾಗಿನ್ ಕೂಡ ಬೇಕು. ಕೆಳಗೆ ಹೌದು ಅಥವಾ ಇಲ್ಲ ಒತ್ತಿ.',
  'Do you also own a tanker?': 'ನಿಮ್ಮ ಬಳಿ ಟ್ಯಾಂಕರ್ ಕೂಡ ಇದೆಯೇ?',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'ರೀಸೆಟ್ ಅರ್ಧಕ್ಕೇ ನಿಂತುಹೋಯಿತು. ಮತ್ತೆ ಮೊದಲಿನಿಂದ ಶುರು ಮಾಡಲು Forgot password ಒತ್ತಿ.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'ನಿಮ್ಮ SDMS ಪಾಸ್ವರ್ಡ್ ಇನ್ನು ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ — ಅದು ಬದಲಾಗಿರಬಹುದು. ಹೊಸದನ್ನು ಕೆಳಗೆ ಬರೆಯಿರಿ, ಅಥವಾ OTP ಮೂಲಕ ಹೊಸದನ್ನು ಹೊಂದಿಸಲು "Forgot password?" ಒತ್ತಿ.',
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
};
