/**
 * Words overlay for 'mr': exact English text -> the text written for that language (ADR 0062).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * Written as a pilot and NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'We have our own tanker': 'आमचा स्वतःचा टँकर आहे',
  'Hired tanker': 'भाड्याचा टँकर',
  'Our own tanker': 'आमच्या स्वतःच्या टँकरने',
  Yes: 'हो',
  No: 'नाही',
  'Yes, one more': 'हो, आणखी एक',
  'No, that is enough': 'नाही, एवढे पुरे',
  'One more': 'आणखी एक',
  'Cancel one, place new': 'एक रद्द करून नवीन लावा',
  'That is enough': 'एवढे पुरे',
  'Sorry, I did not quite get that. Please pick one below:':
    'माफ करा, मला हे नीट समजले नाही. कृपया खालीलपैकी एक निवडा:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'ही ऑर्डर लावायची असेल तर "हो" लिहा. त्यानंतर संपूर्ण ऑर्डर पुन्हा एकदा दाखवली जाईल.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'ही ऑर्डर लावायची असेल तर "हो" लिहा — आणि दिवसही सांगा. त्यानंतर संपूर्ण ऑर्डर पुन्हा एकदा दाखवली जाईल.',
  'Order no.': 'ऑर्डर क्र.',
  'Delivery date': 'डिलिव्हरीची तारीख',
  'Cancel this order — please check:': 'ही ऑर्डर रद्द करायची आहे — कृपया तपासा:',
  'Once cancelled it cannot be undone.': 'रद्द केल्यानंतर हे परत करता येणार नाही.',
  'Reply "yes" to cancel it': 'रद्द करण्यासाठी "हो" लिहा',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ मागच्या वेळी पैसे कमी होते — पैसे जमा असतील तरच ती लागते',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ठीक आहे — आम्ही तुमची ऑर्डर आता IndianOil च्या पोर्टलवर लावत आहोत. पोर्टल काय सांगते ते आम्ही तुम्हाला इथेच सांगू. ती थांबवायची असेल तर आता "थांबा" लिहा.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'झाले — ऑर्डर थांबवली आहे. ती पोर्टलवर लावली जाणार नाही. कृपया बदललेली ऑर्डर पुन्हा एकदा पूर्ण सांगा.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'झाले — ऑर्डर थांबवली आहे. ती पोर्टलवर लावली जाणार नाही.',
  'Done — the cancel is stopped. The order stays as it was.':
    'झाले — रद्द करणे थांबवले आहे. ऑर्डर होती तशीच राहील.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'रद्द करण्याची विनंती पोर्टलवर आधीच गेली आहे आणि आता थांबवता येणार नाही. पोर्टलचे उत्तर इथेच येईल.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ऑर्डर आता पोर्टलवर लावली जात आहे आणि ती थांबवता येणार नाही. तिचे उत्तर येताच रद्द करण्याचा पर्याय इथेच दिसेल.',
  'Fine — the order was not placed.': 'ठीक आहे — ऑर्डर लावली नाही.',
  'No order is being placed right now, so there is nothing to stop.':
    'सध्या कोणतीही ऑर्डर लावली जात नाही, त्यामुळे थांबवण्यासारखे काहीही नाही.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ठीक आहे — आम्ही आता IndianOil च्या पोर्टलवर ऑर्डर रद्द करत आहोत. पोर्टल काय सांगते ते आम्ही तुम्हाला इथेच सांगू.',
  'How many KL?': 'किती KL?',
  'Do you have your own tanker, or does the load come on a hired one?':
    'तुमचा स्वतःचा टँकर आहे, की लोड भाड्याच्या टँकरने येतो?',
  'Should this load come on your own tanker or a hired one?':
    'हा लोड तुमच्या स्वतःच्या टँकरने आणायचा आहे की भाड्याच्या टँकरने?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'तुमची आधीची ऑर्डर पोर्टलवर पाठवली गेली आहे आणि तिचे उत्तर अजून तपासले जात आहे. हे स्पष्ट होईपर्यंत नवीन ऑर्डर घेता येणार नाही — तोच लोड दोनदा लागू शकतो. हे निश्चित होताच आम्ही तुम्हाला इथेच सांगू.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ऑर्डर रद्द करायची असेल तर "हो" लिहा. नसेल तर "नाही" लिहा.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ऑर्डर लावायची असेल तर "हो" लिहा. काही बदलायचे असेल तर काय ते सांगा.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'हा आणखी एक लोड म्हणून लावायचा असेल तर "हो, आणखी एक" लिहा. नसेल तर "नाही" लिहा.',
  Order: 'ऑर्डर',
  'These orders are still open:': 'या ऑर्डर्स अजून खुल्या आहेत:',
  'Do you still want one more load?': 'तरीही आणखी एक लोड लावायचा आहे का?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'नवीन लोड यांच्याबरोबर आणखी हवा आहे (आणखी एक), यापैकी एकाच्या जागी हवा आहे (जुनी रद्द करून नवीन लावणे), की एवढे पुरे आहे?',
  'Which order should be cancelled? Reply with its number:':
    'कोणती ऑर्डर रद्द करायची आहे? तिचा नंबर लिहा:',
  'valid till': 'पर्यंत वैध',
  "We've told the owners; the order is placed only after an owner says yes.":
    'आम्ही मालकांना सांगितले आहे; मालकाने हो म्हटल्यानंतरच ऑर्डर लावली जाते.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'मालकांना आधीच सांगितले आहे; मालकाने हो म्हटल्यानंतरच ऑर्डर लावली जाते.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'तुमची एक ऑर्डर सध्या तुमच्या "हो" ची वाट पाहत आहे — ही त्यात जोडली गेली नाही. आधी ती पूर्ण करा; मॅनेजरची ऑर्डरही हवी असेल तर ती झाल्यानंतर इंधन, KL आणि दिवस लिहा.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'तुमची एक ऑर्डर आधीपासून तयार होत आहे — ही त्यात जोडली गेली नाही. ती त्या ऑर्डरमध्ये जोडायची असेल तर इंधन आणि KL लिहा; वेगळी ऑर्डर हवी असेल तर तसे सांगा.',
  'To order it, write the fuel, the KL and the day.':
    'ऑर्डर लावायची असेल तर इंधन, KL आणि दिवस लिहा.',
  "We'll check this and reply right here.": 'आम्ही हे तपासून इथेच उत्तर देऊ.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'आम्ही आता थोडे व्यस्त आहोत. तुम्ही विचारलेले सर्व काही आमच्यापर्यंत पोहोचले आहे — आम्ही इथेच उत्तर देऊ.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'नमस्कार! तुम्हाला काय हवे आहे — रिपोर्ट, घनता, कर्मचाऱ्यांचे पॉइंट, किंवा एखादे कागदपत्र?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'आम्ही {date} चा दैनिक विक्री रिपोर्ट पाठवला आहे. आमच्या मेसेजवरील बटणाने तो उघडतो.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} चा रिपोर्ट तयार आहे आणि आम्ही तो तपासत आहोत. तपासून झाल्यावर आम्ही तो इथेच पाठवू.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} चा रिपोर्ट अजून तयार नाही. आम्ही ते पाहत आहोत.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} चा रिपोर्ट दुरुस्त केला जात आहे. तो पूर्ण होताच आम्ही दुरुस्त केलेला रिपोर्ट इथेच पाठवू.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत नवीन रिपोर्ट {have} चा आहे, आणि तो आम्ही आधीच पाठवला आहे — आमच्या मेसेजवरील बटणाने तो उघडतो.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत अलीकडचा रिपोर्ट {have} चा आहे, आणि तो आम्ही तपासत आहोत.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत अलीकडचा रिपोर्ट {have} चा आहे, आणि तो दुरुस्त केला जात आहे.',
  'Sending the report for {date} again.': '{date} चा रिपोर्ट पुन्हा पाठवत आहोत.',
  'The density register page for {date} has reached us.':
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचले आहे.',
  "The density register page for {date} hasn't reached us.":
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचलेले नाही.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचलेले नाही. त्या दिवसाच्या पानाचा फोटो इथेच पाठवा.',
  'The most recent density register page we have is for {date}.':
    'आमच्याकडे असलेले सर्वांत अलीकडचे घनता रजिस्टरचे पान {date} चे आहे.',
  'No density register page has reached us yet.':
    'घनता रजिस्टरचे एकही पान अजून आमच्यापर्यंत पोहोचलेले नाही.',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} साठी {expected} पैकी {recorded} तपासण्या नोंदवल्या गेल्या आहेत.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} साठी {expected} पैकी {recorded} तपासण्या नोंदवल्या गेल्या आहेत. {window} ची तपासणी आता खुली आहे.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} साठी आमच्याकडे अजून काहीही नोंदवलेले नाही. आम्ही ते पाहत आहोत.',
  'Your outlet’s {field}: {value}': 'तुमच्या पेट्रोल पंपासाठी {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'तुमच्या पेट्रोल पंपासाठी {field}: {value} — {expiry} पर्यंत वैध.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'तुमच्या पेट्रोल पंपासाठी {field}: {value} — त्याची मुदत {expiry} रोजी संपली आहे.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'तुमच्या {field} ची नोंद आमच्याकडे अजून नाही. आम्हाला सांगा, आम्ही ती जोडू.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'पेट्रोल पंपाचे हे तपशील आमच्या नोंदीत आहेत: {items}. तुम्हाला कोणता हवा आहे ते सांगा.',
  'No outlet details are recorded with us yet.':
    'पेट्रोल पंपाचे कोणतेही तपशील आमच्याकडे अजून नोंदवलेले नाहीत.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'या गोष्टी अजून बाकी आहेत: {items}. पूर्ण यादी आणि फोटो कुठे पाठवायचे ते खाली असलेल्या Kavach बटणात आहे.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'सध्या तुमच्याकडून काहीही बाकी नाही. MDG अजून काय तपासत आहे ते खाली असलेल्या Kavach बटणात दिसते.',
  'The team has {points} points for {month}.': '{month} साठी टीमचे {points} पॉइंट आहेत.',
  '{name} is marked on leave for {date}.': '{name} ची {date} रोजी रजा नोंदवली आहे.',
  '{name} is not marked on leave for {date}.': '{name} ची {date} रोजी रजा नोंदवलेली नाही.',
  'Points were last submitted for {date} — {points} points.':
    'पॉइंट शेवटचे {date} साठी सादर केले होते — {points} पॉइंट.',
  'No points have been submitted yet.': 'कोणतेही पॉइंट अजून सादर केलेले नाहीत.',
  'These services are running for your outlet: {services}':
    'तुमच्या पेट्रोल पंपावर या सेवा सुरू आहेत: {services}',
  'No services are running for your outlet at the moment.':
    'सध्या तुमच्या पेट्रोल पंपावर कोणतीही सेवा सुरू नाही.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} तुमच्या पेट्रोल पंपावर सुरू नाही. जे सुरू आहेत ते हे आहेत: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} तुमच्या पेट्रोल पंपावर सुरू नाही, आणि इतर कोणतीही सेवाही सुरू नाही.',
  'The last work logged was on {date} — {service}.':
    'शेवटचे काम {date} रोजी नोंदवले गेले — {service}.',
  'No work has been logged yet.': 'अजून कोणतेही काम नोंदवलेले नाही.',
  'We need these papers from you: {items}': 'आम्हाला तुमच्याकडून ही कागदपत्रे हवी आहेत: {items}',
  'No papers are outstanding right now.': 'सध्या कोणतीही कागदपत्रे बाकी नाहीत.',
  'These papers of yours are on our file: {items}':
    'तुमची ही कागदपत्रे आमच्या फाइलमध्ये आहेत: {items}',
  'None of your papers are on our file yet.': 'तुमचे कोणतेही कागदपत्र अजून आमच्या फाइलमध्ये नाही.',
  'These papers are running out: {items}': 'या कागदपत्रांची मुदत संपत आली आहे: {items}',
  'Your {paper} — it expired on {expiry}.': 'तुमचे {paper} — त्याची मुदत {expiry} रोजी संपली.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'तुमचे {paper} आमच्या फाइलमध्ये आहे. त्यावर वैधतेची तारीख नोंदवलेली नाही.',
  'Sending your {paper}.': 'तुमचे {paper} पाठवत आहोत.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'तुमचे {paper} पाठवत आहोत. ते आता वैध नाही — {validity}.',
  "We'll check the rest and reply right here.": 'बाकीचे आम्ही तपासू आणि इथेच उत्तर देऊ.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'सध्या तुमच्याकडून काहीही बाकी नाही — जे उरले आहे ते आमच्याकडे आहे.',
  'We need these from you: {items}': 'आम्हाला तुमच्याकडून हे हवे आहे: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'तुमच्याकडून काहीही बाकी नाही. या गोष्टी आमच्याकडे आहेत आणि आम्ही त्या पाहत आहोत: {items}',
  "You're welcome. Anything else, just say so here.":
    'तुमचे स्वागत आहे. आणखी काही हवे असेल तर इथेच सांगा.',
  'All good here, thank you! What would you like to check about your outlet?':
    'सर्व ठीक आहे, धन्यवाद! तुमच्या पेट्रोल पंपाबद्दल काय तपासायचे आहे?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ही आकडेवारी आम्ही चॅटमध्ये देऊ शकत नाही. आम्ही ती तपासून इथेच उत्तर देऊ.',
  "Right — we'll take this up and reply right here.": 'ठीक आहे — आम्ही हे पाहू आणि इथेच उत्तर देऊ.',
  "Got what you sent. We'll take a look and reply right here.":
    'तुम्ही पाठवलेले मिळाले. आम्ही पाहू आणि इथेच उत्तर देऊ.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'आम्हाला हा व्हॉइस मेसेज समजला नाही. कृपया तो पुन्हा रेकॉर्ड करा, किंवा तुमचा प्रश्न इथे टाइप करा.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'हा व्हॉइस मेसेज आमच्यासाठी खूप मोठा आहे. कृपया छोटा पाठवा, किंवा तुमचा प्रश्न इथे टाइप करा.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'आम्हाला हा व्हॉइस मेसेज समजला नाही. आम्ही तपासू — किंवा तुम्ही तो इथे टाइप करू शकता.',
  "This one needs a proper look from us — we'll reply right here.":
    'हे आम्हाला नीट पाहावे लागेल — आम्ही इथेच उत्तर देऊ.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'याचे उत्तर देण्याआधी आम्हाला खात्री करायची आहे — आम्ही तपासून इथेच उत्तर देऊ.',
  'We will see this in the morning and reply right here.':
    'आम्ही हे सकाळी पाहू आणि इथेच उत्तर देऊ.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'आम्हाला हे समजले नाही, म्हणून आम्ही तुमचे मेसेज स्वतः पाहत आहोत. आम्ही इथे उत्तर देऊ.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'आम्ही फक्त तुमच्या स्वतःच्या पेट्रोल पंपाचे रेकॉर्ड पाहू शकतो. हे दुसऱ्या पेट्रोल पंपाबद्दल असेल तर आम्हाला इथेच सांगा.',
  "Tell us the name and we'll check it for you.": 'नाव सांगा, आम्ही ते तुमच्यासाठी तपासू.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} च्या घनता रजिस्टरचे पान मिळाले आणि ते रेकॉर्डमध्ये नोंदवले आहे. आम्ही एकदा पाहू.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'फोटो मिळाला. अनेक गोष्टी बाकी आहेत — {items} — त्यामुळे तो कशासाठी आहे हे नक्की सांगता येत नाही. ज्यासाठी आहे त्यासाठी आमच्या मेसेजवर “फोटो पाठवा” दाबा. आम्हीही तो पाहू.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'फोटो मिळाला, तो आमच्याकडे आहे. सध्या तुमच्याकडून काहीही बाकी नाही, तरीही आम्ही तो पाहू.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'फोटो मिळाला, आम्ही तो पाहू. पण तुमची ऑर्डर अजून पूर्ण झालेली नाही — कृपया वरील आमच्या प्रश्नाचे उत्तर इथे लिहा.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'फोटो मिळाला, आम्ही तो पाहू. पण तुमची ऑर्डर अजून पूर्ण झालेली नाही — कृपया खाली आमच्या प्रश्नाचे उत्तर निवडा, किंवा इथे टाइप करा.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'फोटो मिळाला, तो आमच्याकडे आहे, पण त्या दिवसाच्या रजिस्टरमध्ये तो जोडता आला नाही. आम्ही ते मार्गी लावू.',
  and: 'आणि',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'तुमचा Kavach Shuruaat प्लॅन अजून सुरू झालेला नाही. पेमेंट होताच तो सुरू होईल, आणि तोपर्यंत इथे उत्तरे मिळणार नाहीत. पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर पाठवली आहे.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ती सापडत नसेल तर ॲपमध्ये "पेमेंटची माहिती पुन्हा पाठवा" दाबा.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'तुमचा Kavach Shuruaat प्लॅन सध्या सुरू नाही. माफ करा, आम्ही आत्ता पेमेंटची माहिती पाठवू शकलो नाही.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' थोड्या वेळाने ॲपमध्ये पेमेंटची माहिती पुन्हा पाठवणारे बटण दाबा.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'तुमचा Kavach Shuruaat प्लॅन थांबला आहे, कारण पेमेंट आले नाही.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' पुन्हा सुरू करायचे असेल तेव्हा इथे काहीही लिहा किंवा ॲपमध्ये "पेमेंटची माहिती पुन्हा मिळवा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर पुन्हा येईल.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' पुन्हा सुरू करण्यासाठी ॲपमध्ये "पेमेंटची माहिती पुन्हा मिळवा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'तुमचा Kavach Shuruaat प्लॅन संपला आहे, त्यामुळे सध्या इथे उत्तरे मिळणार नाहीत.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' तो पुन्हा सुरू करण्यासाठी ॲपमध्ये "पुन्हा सुरू करा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'तुमचा Kavach Shuruaat प्लॅन सुरू नाही, त्यामुळे सध्या इथे उत्तरे मिळणार नाहीत.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' तो सुरू करण्यासाठी ॲपमध्ये "पुन्हा सुरू करा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  "I can't read photos or files. Please type your question.":
    'मी फोटो किंवा फाइल वाचू शकत नाही. कृपया तुमचा प्रश्न टाइप करा.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'मला व्हॉइस मेसेज समजला नाही. कृपया प्रश्न टाइप करा किंवा पुन्हा रेकॉर्ड करा.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'मी पेट्रोल पंप सुरू करणे आणि चालवणे याबद्दलच्या प्रश्नांची उत्तरे देतो. कृपया तुमचा प्रश्न विचारा.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'माफ करा, मला आत्ता उत्तर तयार करता आले नाही. कृपया थोड्या वेळाने पुन्हा विचारा.',
  Autopay: 'ऑटोपे',
  'Autopay is on': 'ऑटोपे सुरू आहे',
  'Autopay stopped': 'ऑटोपे बंद झाले',
  'Autopay did not go through': 'ऑटोपे झाले नाही',
  'Autopay has ended': 'ऑटोपे संपले',
  'We will refund your first month. Our team will call you about it.':
    'आम्ही तुमच्या पहिल्या महिन्याचे पैसे परत करू. आमची टीम याबद्दल तुम्हाला फोन करेल.',
  'Refund done': 'पैसे परत केले',
  'Payment date moved': 'पेमेंटची तारीख बदलली',
  'Payment received': 'पेमेंट मिळाले',
  'Got it, thank you. Anything else you wanted to ask?':
    'ठीक आहे, धन्यवाद. आणखी काही विचारायचे आहे का?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'झाले — MDG टीममधील कोणीतरी तुम्हाला फोन करेल. आम्ही रोज सकाळी 9 ते रात्री 9 पर्यंत असतो.',
  'We have finished this.': 'आम्ही हे पूर्ण केले आहे.',
  'New message': 'नवीन मेसेज',
  'You have a new message': 'तुमच्यासाठी नवीन मेसेज आहे',
  '🎤 Voice message': '🎤 व्हॉइस मेसेज',
  '📷 Photo': '📷 फोटो',
  '🎬 Video': '🎬 व्हिडिओ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'माफ करा, यासाठी थोडा जास्त वेळ लागत आहे. आम्ही यावर काम करत आहोत आणि लवकरच इथे कळवू.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'आम्ही हे आत्ता सुरू करू शकलो नाही, आम्ही ते तपासू. कृपया नंतर पुन्हा प्रयत्न करा, किंवा आम्हाला इथे सांगा.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'कोडची वेळ संपली. नवीन कोड मिळवण्यासाठी OTP पाठवा दाबा.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'हा मोबाइल नंबर वजन आणि मापे वेबसाइटवर नोंदवलेला नाही. नंबर तपासा आणि पुन्हा प्रयत्न करा.',
  'The website did not accept that code. Please try again.':
    'वेबसाइटने तो कोड स्वीकारला नाही. कृपया पुन्हा प्रयत्न करा.',
  'The website did not send a code. Please try again in a few minutes.':
    'वेबसाइटने कोड पाठवला नाही. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.',
  'The website has locked this login. We will help you open it.':
    'वेबसाइटने हे लॉगिन लॉक केले आहे. ते उघडण्यासाठी आम्ही तुम्हाला मदत करू.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'यावेळी पासवर्ड रीसेट करता आला नाही. कृपया पुन्हा प्रयत्न करा, किंवा आम्हाला इथेच सांगा.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. पत्र डाउनलोड करा आणि त्याची प्रिंट काढा.\n2. त्यावर सही करा आणि तुमचा शिक्का मारा.\n3. सही केलेल्या पत्राचा फोटो किंवा स्कॅन खालील बटणाने इथे पाठवा.\nप्रिंटर नाही? इथे उत्तर लिहा, आमची टीम मदत करेल.',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'वजन आणि माप कार्यालयाचे कॅलिब्रेशन प्रमाणपत्र (Certificate of Verification)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'तुम्ही भरलेल्या कॅलिब्रेशन फीची पावती (ट्रेझरी पावती)',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'तुमच्या वार्षिक कॅलिब्रेशन सबसिडी क्लेमसाठी आम्हाला तुमचे eMaaptaul (बिहार वजन आणि माप) लॉगिन हवे आहे, म्हणजे आम्ही तुमचे कॅलिब्रेशन प्रमाणपत्र आणि फीची पावती डाउनलोड करू शकू. खाली भरा.\nपासवर्ड विसरलात? “पासवर्ड विसरलात” दाबा. तुमच्या रजिस्टर्ड मोबाइलवर येणाऱ्या OTP ने आम्ही पासवर्ड रीसेट करू.',
  'We need your eMaaptaul login': 'आम्हाला तुमचे eMaaptaul लॉगिन हवे आहे',
  'We need your eMaaptaul login for the calibration claim':
    'कॅलिब्रेशन क्लेमसाठी आम्हाला तुमचे eMaaptaul लॉगिन हवे आहे',
  'Opening the weights and measures site…': 'वजन आणि माप कार्यालयाची साइट उघडत आहोत…',
  'Checking the OTP…': 'OTP तपासत आहोत…',
  'That OTP did not match. Type the latest OTP again.':
    'तो OTP जुळला नाही. सर्वात नवीन OTP पुन्हा टाका.',
  'Type the OTP and the letters you see in the picture.': 'OTP आणि चित्रात दिसणारी अक्षरे टाका.',
  'Setting the new password…': 'नवीन पासवर्ड सेट करत आहोत…',
  'Done. Your login is saved and we will take it from here.':
    'झाले. तुमचे लॉगिन सेव्ह झाले आहे आणि आता पुढचे काम आम्ही करू.',
  'The reset did not work. Please try again in a few minutes.':
    'रीसेट झाले नाही. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.',
  'The OTP timed out. Send a new one.': 'OTP ची मुदत संपली. नवीन OTP पाठवा.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'तुमच्या रजिस्टर्ड मोबाइलवर OTP पाठवला आहे. तो 2 मिनिटांच्या आत इथे टाका.',
  'Tap “Send photo” below.': 'खालील “फोटो पाठवा” दाबा.',
  'Tap “Send photo” below, or choose a file.': 'खालील “फोटो पाठवा” दाबा, किंवा फाइल निवडा.',
  'We could not open that file. Please send a photo or PDF.':
    'ती फाइल आम्हाला उघडता आली नाही. कृपया फोटो किंवा PDF पाठवा.',
  'We could not open that file. Please send a photo.':
    'ती फाइल आम्हाला उघडता आली नाही. कृपया फोटो पाठवा.',
  'We already have one for this and are checking it.':
    'हे आमच्याकडे आधीच आहे, आम्ही ते तपासत आहोत.',
  'We could not record this photo. We will look at it.':
    'हा फोटो आम्हाला नोंदवता आला नाही. आम्ही तो पाहू.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'तुमचा क्रेडिट आणि DOD रिपोर्ट तयार आहे. आम्ही तो एकदा तपासत आहोत आणि थोड्याच वेळात इथे पाठवू.',
  "We couldn't make your credit and DOD report just now. We're looking into it. Please ask again in 10-15 minutes.":
    'आम्हाला तुमचा क्रेडिट आणि DOD रिपोर्ट आत्ताच तयार करता आला नाही. आम्ही ते पाहत आहोत. कृपया 10-15 मिनिटांनी पुन्हा विचारा.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil पोर्टलवर तुमची कोणतीही बाकी रक्कम दिसत नाही.',
  'The safety declaration is filed': 'सेफ्टी डिक्लेरेशन भरले आहे',
  "Today's safety declaration is filed": 'आजचे सेफ्टी डिक्लेरेशन भरले आहे',
  "This week's washroom declaration is filed": 'या आठवड्याचे वॉशरूम डिक्लेरेशन भरले आहे',
  'The washroom declaration is filed': 'वॉशरूम डिक्लेरेशन भरले आहे',
  Date: 'तारीख',
  'Filed every day': 'रोज भरले जाते',
  'Next: tomorrow': 'पुढील: उद्या',
  Outside: 'बाहेर',
  Inside: 'आत',
  "Filed by MDG's team on IndianOil's portal for you":
    'MDG टीमने तुमच्यासाठी IndianOil च्या पोर्टलवर भरले',
  'Photo not available': 'फोटो उपलब्ध नाही',
  'We filed the safety declaration.': 'आम्ही सेफ्टी डिक्लेरेशन भरले आहे.',
  "We filed today's safety declaration.": 'आम्ही आजचे सेफ्टी डिक्लेरेशन भरले आहे.',
  "We filed this week's washroom declaration.": 'आम्ही या आठवड्याचे वॉशरूम डिक्लेरेशन भरले आहे.',
  'We filed the washroom declaration.': 'आम्ही वॉशरूम डिक्लेरेशन भरले आहे.',
  "The washroom declaration is already on IndianOil's portal.":
    'वॉशरूम डिक्लेरेशन IndianOil च्या पोर्टलवर आधीपासूनच आहे.',
  'We filed your washroom declaration': 'आम्ही तुमचे वॉशरूम डिक्लेरेशन भरले आहे',
  'Please send the 2 washroom photos': 'कृपया वॉशरूमचे 2 फोटो पाठवा',
  'We need 2 washroom photos': 'आम्हाला वॉशरूमचे 2 फोटो हवे आहेत',
  'That photo was not uploaded for this outlet. Send it again.':
    'तो फोटो या पेट्रोल पंपासाठी अपलोड केला नव्हता. तो पुन्हा पाठवा.',
  'The photo did not arrive. Send it again.': 'फोटो पोहोचला नाही. तो पुन्हा पाठवा.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'तो फोटो 500 KB पेक्षा मोठा आहे, आणि IndianOil चे पेज तो स्वीकारत नाही. लहान फोटो पाठवा, किंवा कॅमेराने पुन्हा फोटो काढा.',
  'That file is not a picture. Send a photo of the washroom.':
    'ती फाइल फोटो नाही. वॉशरूमचा फोटो पाठवा.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ती फाइल JPEG फोटो नाही, आणि IndianOil चे पेज फक्त JPEG स्वीकारते. कॅमेराने वॉशरूमचा फोटो काढा आणि पाठवा.',
  'We are not waiting for washroom photos from this outlet right now.':
    'आम्ही सध्या या पेट्रोल पंपाकडून वॉशरूमच्या फोटोंची वाट पाहत नाही आहोत.',
  'The photos have already been sent. We are filing the declaration.':
    'फोटो आधीच पाठवले आहेत. आम्ही डिक्लेरेशन भरत आहोत.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'आम्हाला मागचे डिक्लेरेशन भरता आले नाही, आम्ही ते पाहत आहोत. तुम्हाला अजून काहीही करण्याची गरज नाही.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'आधी दोन्ही फोटो पाठवा, एक वॉशरूमच्या बाहेरून आणि एक आतून.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'कृपया खात्री करा की फोटो आज तुमच्या स्वतःच्या वॉशरूमचे काढलेले आहेत, आणि मग ते पाठवा.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'एक फोटो आधीच्या दिवसाचा आहे. कृपया आज दोन्ही फोटो पुन्हा काढा, किंवा “तेच फोटो वापरा” दाबा.',
  'There are no photos from last time to use. Please send new photos.':
    'वापरण्यासाठी मागच्या वेळचे फोटो नाहीत. कृपया नवीन फोटो पाठवा.',
  'The photos from last time are gone. Please send new photos.':
    'मागच्या वेळचे फोटो आता राहिलेले नाहीत. कृपया नवीन फोटो पाठवा.',
  'The declarations service is not switched on for this outlet.':
    'या पेट्रोल पंपासाठी डिक्लेरेशन सेवा सुरू केलेली नाही.',
  'That just changed. Try again.': 'ते आत्ताच बदलले. पुन्हा प्रयत्न करा.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'आम्हाला ते IndianOil च्या पोर्टलवर भरता आले नाही. आम्ही ते पाहत आहोत.',
  'We have sent the document you asked for in your chat.':
    'तुम्ही मागितलेले कागदपत्र आम्ही तुमच्या चॅटमध्ये पाठवले आहे.',
  "This month's earlier sales": 'या महिन्याची आधीची विक्री',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'महिना बदलला आहे — आता एकूण विक्रीत संपूर्ण महिना येतो, त्यामुळे इथे भरण्यासारखे काही नाही.',
  'Yes, this is right': 'हो, हे बरोबर आहे',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'या महिन्याच्या एकूण विक्रीत आमच्या पहिल्या रिपोर्टच्या आधीचे दिवस समाविष्ट नाहीत. कृपया तुमच्या रजिस्टरमधून तो आकडा खाली भरा.',
  "Fill in this month's earlier sales": 'या महिन्याची आधीची विक्री भरा',
  'The report you asked for.': 'तुम्ही मागितलेला रिपोर्ट.',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ची पोचपावती बाकी आहे आणि IndianOil ने तुमचा पुरवठा थांबवला आहे. खालील “माझ्यासाठी करा” दाबा, बाकी आम्ही करू.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ची पोचपावती बाकी आहे. खालील “माझ्यासाठी करा” दाबा, बाकी आम्ही करू.',
  'A DU OTP acknowledgement is pending': 'DU OTP ची पोचपावती बाकी आहे',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP ची पोचपावती बाकी आहे आणि पुरवठा थांबला आहे. आम्ही ती तुमच्यासाठी सादर करू शकतो.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil च्या पोर्टलवर DU OTP ची पोचपावती बाकी आहे. आम्ही ती तुमच्यासाठी सादर करू शकतो.',
  'We submitted the DU OTP acknowledgement': 'आम्ही DU OTP ची पोचपावती सादर केली आहे',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'आम्ही तुमच्या DU OTP ची पोचपावती IndianOil कडे सादर केली आहे',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil च्या पोर्टलवर सध्या इलेक्ट्रिकल ऑडिटचा कोणताही खुला पॉइंट दिसत नाही, त्यामुळे सादर करण्यासारखे काहीच नव्हते.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS पोर्टलने तुमचे लॉगिन स्वीकारले नाही, म्हणून इलेक्ट्रिकल ऑडिट कंप्लायन्स करता आला नाही. पोर्टलवर काहीही सबमिट झाले नाही. आम्ही तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स आत्ता करता आला नाही. पोर्टलवर काहीही सबमिट झाले नाही. आम्ही तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स मध्येच थांबला: काही पॉइंट सेव्ह झाले आहेत, पण सबमिट झाल्याची खात्री नाही. आम्ही पोर्टल तपासून तुम्हाला इथेच कळवू.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्सवर आत्ता काम सुरू आहे. कृपया थोड्या वेळाने पुन्हा विचारा.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स आज आधीच अनेकदा चालवला गेला आहे. आम्ही तपासत आहोत आणि इथेच उत्तर देऊ.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स सबमिट झाला आहे. IndianOil च्या पोर्टलवर {what} चे {n} पॉइंट "Yes" (पूर्तता झाली) असे चिन्हांकित करून, केलेली कारवाई "Done" भरून, सेव्ह आणि सबमिट केले.',
  'audit no.': 'ऑडिट क्र.',
  'The portal still shows some points as open. We will check and tell you here.':
    'पोर्टलवर अजूनही काही पॉइंट खुले दिसत आहेत. आम्ही तपासून तुम्हाला इथेच कळवू.',
  Page: 'पान',
  'Fuel order — please check:': 'इंधन ऑर्डर — कृपया तपासा:',
  Tanker: 'टँकर',
  'your own tanker': 'तुमचा स्वतःचा टँकर',
  'a hired tanker (IndianOil assigns one)': 'भाड्याचा टँकर (IndianOil नेमून देते)',
  'Split load: yes': 'स्प्लिट लोड: हो',
  Total: 'एकूण',
  'Reply "yes" to place it': 'ऑर्डर देण्यासाठी "हो" असे उत्तर द्या',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ही ऑर्डर वरच्या ऑर्डरव्यतिरिक्त आणखी एक लोड आहे. ती देण्यासाठी "हो, आणखी एक" असे उत्तर द्या',
  today: 'आज',
  tomorrow: 'उद्या',
  'day after tomorrow': 'परवा',
  'Already there': 'आधीच दिलेली',
  'Another order for that day': 'त्याच दिवसाची दुसरी ऑर्डर',
  'An order for a day nearby': 'जवळच्या दिवसाची ऑर्डर',
  'On the way': 'वाटेत',
  'Being cancelled': 'रद्द होत आहे',
  'being placed now': 'आता दिली जात आहे',
  'your order': 'तुमची ऑर्डर',
  "The portal's order list has not been read yet; it is read before placing":
    'पोर्टलवरील ऑर्डरची यादी अजून पाहिलेली नाही; ऑर्डर देण्यापूर्वी ती पाहिली जाते',
  'Understood from a voice note — please check the figures':
    'व्हॉइस नोटवरून समजले — कृपया आकडे तपासा',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil पैसे तपासते; ते कमी असतील तर ऑर्डर स्वीकारली जात नाही',
  date: 'तारीख',
  fuel: 'इंधन',
  quantity: 'मात्रा',
  tanker: 'टँकर',
  'split load': 'स्प्लिट लोड',
  pump: 'पंप',
  order: 'ऑर्डर',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'मागील ऑर्डर पैसे कमी असल्यामुळे नाकारली गेली होती, आणि त्यानंतर क्रेडिट रिपोर्ट आला नाही — पैसे जमा असतील तरच ती दिली जाईल',
  'Tanker changed': 'टँकर बदलला',
  'Tanker details': 'टँकरची माहिती',
  'Tanker was assigned': 'टँकर नेमला गेला होता',
  'Tanker assigned': 'टँकर नेमला गेला',
  'Order number': 'ऑर्डर क्रमांक',
  Shipment: 'शिपमेंट',
  Delivery: 'डिलिव्हरी',
  'Seen on the portal just now.': 'पोर्टलवर आत्ताच दिसले.',
  'Tanker number': 'टँकर क्रमांक',
  'We will tell you here as soon as a tanker is assigned.':
    'टँकर नेमला गेला की आम्ही तुम्हाला इथेच कळवू.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'तुम्ही ऑर्डर थांबवायला सांगितले होते, पण ती आधीच दिली गेली होती. ती रद्द करण्यासाठी "cancel" असे लिहा — तुमच्या "हो" नंतरच ती रद्द केली जाते.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil च्या पोर्टलने तुमची इंधन ऑर्डर स्वीकारली नाही. कोणतीही ऑर्डर दिली गेली नाही.',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'तुमचे खाते कॅश अँड कॅरी वर आहे — क्रेडिट नाही; ऑर्डरपूर्वी पैसे जमा असले पाहिजेत.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'तुमच्या क्रेडिट लिमिटच्या रिव्ह्यूची तारीख उलटून गेली आहे — IndianOil लिमिट रोखू शकते; कृपया सेल्स ऑफिसरशी बोला.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'तेवढी रक्कम जमा करा, मग ऑर्डर पुन्हा मागवा — ती तुम्हाला वाचून दाखवली जाईल आणि तुमच्या "हो" नंतर दिली जाईल.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'आमची टीम तपासत आहे; गरज असेल तर सेल्स ऑफिसरशी बोला.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'तुमची इंधन ऑर्डर पोर्टलवर पाठवली गेली, पण पोर्टलचे उत्तर वाचता आले नाही. आम्ही पोर्टलवरील ऑर्डरची यादी तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'Until then, please do not place the same order on the portal yourself.':
    'तोपर्यंत कृपया तीच ऑर्डर पोर्टलवर स्वतः देऊ नका.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'तुमच्या "हो" नंतर 30 मिनिटांच्या आत ती पोर्टलवर देता आली नाही',
  'placing orders is switched off just now': 'ऑर्डर देणे आत्ता बंद आहे',
  "the portal's form did not match your order, so Submit was not pressed":
    'पोर्टलचा फॉर्म तुमच्या ऑर्डरशी जुळला नाही, म्हणून Submit दाबले गेले नाही',
  'the portal does not offer that fuel for your outlet':
    'ते इंधन पोर्टलवर तुमच्या पेट्रोल पंपासाठी उपलब्ध नाही',
  'the portal did not accept the delivery date': 'पोर्टलने डिलिव्हरीची तारीख स्वीकारली नाही',
  'the portal did not accept the quantity': 'पोर्टलने मात्रा स्वीकारली नाही',
  "the portal's order screen did not look the way it should":
    'पोर्टलची ऑर्डर स्क्रीन जशी दिसायला हवी तशी दिसली नाही',
  'the portal was too slow': 'पोर्टल खूप हळू होते',
  'the last check before pressing Submit did not allow it':
    'Submit दाबण्यापूर्वीच्या शेवटच्या तपासणीने त्याला परवानगी दिली नाही',
  "IndianOil refused the pump's SDMS password": 'IndianOil ने पंपाचा SDMS पासवर्ड नाकारला',
  "we do not have the pump's SDMS login": 'आमच्याकडे पंपाचे SDMS लॉगिन नाही',
  'fuel ordering is paused for this pump on our side':
    'आमच्या बाजूने या पंपासाठी इंधन ऑर्डर देणे थांबवले आहे',
  'placing orders through us is not switched on for this pump yet':
    'या पंपासाठी आमच्यामार्फत ऑर्डर देणे अजून सुरू केलेले नाही',
  'ordering through us is not set up for this pump':
    'या पंपासाठी आमच्यामार्फत ऑर्डर देणे सेट केलेले नाही',
  'we have paused placing orders for now': 'आम्ही सध्या ऑर्डर देणे थांबवले आहे',
  'the portal did not open in the 30 minutes after your "yes"':
    'तुमच्या "हो" नंतरच्या 30 मिनिटांत पोर्टल उघडले नाही',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'तुमच्या "हो" नंतरच्या 30 मिनिटांत पोर्टलचा कॅप्चा पार करता आला नाही',
  'the portal had this login on hold for a while': 'पोर्टलने हे लॉगिन काही वेळ रोखून ठेवले होते',
  'someone was working on the portal with the same login':
    'त्याच लॉगिनने पोर्टलवर कोणीतरी काम करत होते',
  'the delivery date passed before it could be placed':
    'ती देता येण्याआधी डिलिव्हरीची तारीख उलटून गेली',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'पोर्टलवरील ऑर्डरची यादी त्या तारखेपर्यंत पोहोचली नाही, म्हणून डुप्लिकेट ऑर्डर नाही याची खात्री करता आली नाही',
  'after your "yes", another order of the same kind appeared on the portal':
    'तुमच्या "हो" नंतर पोर्टलवर त्याच प्रकारची आणखी एक ऑर्डर दिसली',
  'the old order was not cancelled, so the new one was not placed':
    'जुनी ऑर्डर रद्द झाली नाही, म्हणून नवीन ऑर्डर दिली गेली नाही',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'जुनी ऑर्डर रद्द झाली आहे याची खात्री करता आली नाही, म्हणून नवीन ऑर्डर दिली गेली नाही',
  'you asked to stop it': 'तुम्ही ते थांबवायला सांगितले',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'हे इंधन तुमच्या पेट्रोल पंपावर कॉन्ट्रॅक्टवर आहे; आम्ही कॉन्ट्रॅक्टवरील इंधनाची ऑर्डर देत नाही',
  'our team checked the portal: this order was not placed':
    'आमच्या टीमने पोर्टल तपासले: ही ऑर्डर दिली गेली नाही',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'तुमची आधीची ऑर्डर पोर्टलवर पाठवली होती आणि तिचे उत्तर अजून तपासले जात आहे; तीच ऑर्डर दोनदा दिली जाऊ नये, म्हणून ही पाठवली नाही. आमची टीम तपासून तुम्हाला इथेच सांगेल',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'चॅटमधील SDMS पासवर्ड बॉक्समध्ये नवीन पासवर्ड टाका ("SDMS password" लिहा), मग ऑर्डर पुन्हा सांगा. तोपर्यंत तुम्ही ती पोर्टलवर स्वतः देऊ शकता.',
  'You can place it on the portal yourself, or tell us here.':
    'तुम्ही ती पोर्टलवर स्वतः देऊ शकता, किंवा आम्हाला इथेच सांगा.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'ती तातडीची असेल तर ती पोर्टलवर स्वतः द्या; नाहीतर थोड्या वेळाने पुन्हा सांगा.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'आणखी एक लोड हवा असेल तर पुन्हा सांगा — आधीपासून असलेली ऑर्डर आधी दाखवली जाईल.',
  'Ask again if you still need it.': 'अजूनही हवे असेल तर पुन्हा सांगा.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'पोर्टल पूर्ण न झालेली ऑर्डर रद्द किंवा मागे घेतली की यादीतून काढून टाकते — ती "Cancelled" म्हणून दाखवत नाही. त्या दिवसासाठी अजूनही इंधन हवे असेल तर नवीन ऑर्डर सांगा.',
  'If needed, you can cancel it on the portal yourself.':
    'गरज असल्यास तुम्ही ती पोर्टलवर स्वतः रद्द करू शकता.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'त्यावर टँकर आधीच नेमला आहे, आणि रद्द केल्याने टँकर थांबेल की नाही हे निश्चित नाही',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'कृपया डेपो किंवा सेल्स ऑफिसरशी ताबडतोब बोला; आमची टीमही पाहत आहे.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'पोर्टलवरील रद्द करण्याच्या कारणांच्या यादीत तुमच्या वतीने निवडता येईल असे एकही कारण नव्हते',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'आम्ही ते तपासून तुम्हाला इथेच सांगू. गरज असल्यास तुम्ही ती पोर्टलवर स्वतःही रद्द करू शकता.',
  "this order is no longer on the portal's list — it may already be gone":
    'ही ऑर्डर आता पोर्टलच्या यादीत दिसत नाही — ती कदाचित आधीच काढली गेली असेल',
  "We'll check the portal and tell you here.": 'आम्ही पोर्टल तपासून तुम्हाला इथेच सांगू.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'चॅटमध्ये "SDMS password" लिहा आणि नवीन पासवर्ड टाका. तोपर्यंत तुम्ही ती पोर्टलवर स्वतः रद्द करू शकता.',
  'This order': 'ही ऑर्डर',
  'If needed, speak to the sales officer.': 'गरज असल्यास सेल्स ऑफिसरशी बोला.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'गरज असल्यास डेपो किंवा सेल्स ऑफिसरशी बोला. टँकर नेमला जाताच आम्ही तुम्हाला इथेच सांगू.',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'आता गरज नसेल तर "cancel" लिहा — तुमच्या "हो" नंतरच ती रद्द केली जाते. गरज असेल तर सेल्स ऑफिसरशी बोला.',
  'The tanker told earlier will not come on this order.':
    'आधी सांगितलेला टँकर या ऑर्डरवर येणार नाही.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'इंधन अजूनही हवे असेल तर नवीन ऑर्डर सांगा, किंवा सेल्स ऑफिसरशी बोला.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'दोन्ही हव्या असतील तर काहीही करायचे नाही. एखादी चुकून दिली गेली असेल तर आम्हाला सांगा — आम्ही कधीच स्वतः काहीही रद्द करत नाही.',
  "the portal's captcha is not getting through": 'पोर्टलचा कॅप्चा पास होत नाही',
  'the portal has put the login on hold for a while': 'पोर्टलने काही वेळासाठी लॉगिन थांबवले आहे',
  'someone is working on the portal with the same login':
    'त्याच लॉगिनने पोर्टलवर कोणीतरी काम करत आहे',
  'the portal is not opening just now': 'पोर्टल सध्या उघडत नाही',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'पेट्रोल पंपाचा SDMS पासवर्ड चालत नाही, त्यामुळे आम्ही पोर्टलवर तुमच्या खुल्या ऑर्डर पाहू शकत नाही — सध्या टँकर नेमल्याची बातमी तुम्हाला मिळणार नाही.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'आमच्या बाजूने या पेट्रोल पंपासाठी इंधन ऑर्डरची तपासणी थांबली आहे, त्यामुळे सध्या टँकर नेमल्याची बातमी तुम्हाला मिळणार नाही.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'चॅटमध्ये "SDMS password" लिहा आणि नवीन पासवर्ड टाका; तपासण्या आपोआप पुन्हा सुरू होतील.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'तोपर्यंत तुम्ही पोर्टल स्वतः पाहू शकता, किंवा आम्हाला इथेच सांगा.',
  'There is no open order.': 'कोणतीही खुली ऑर्डर नाही.',
  'Diesel (HSD)': 'डिझेल (HSD)',
  'Petrol (MS)': 'पेट्रोल (MS)',
  'The photo is not clear': 'फोटो स्पष्ट नाही',
  'It is the wrong page': 'हे चुकीचे पान आहे',
  "The numbers don't match": 'आकडे जुळत नाहीत',
  'It is not updated for today': 'आजसाठी अपडेट केलेले नाही',
  'Kavach: please send again': 'Kavach: कृपया पुन्हा पाठवा',
  'Kavach: a note from MDG': 'Kavach: MDG कडून एक निरोप',
  'DTO trade licence': 'DTO ट्रेड लायसन्स',
  'Weights & measures certificate': 'वजन आणि मापे सर्टिफिकेट',
  'PESO licence': 'PESO लायसन्स',
  'Fuel purchase invoice': 'इंधन खरेदीचे इन्व्हॉइस',
  'Deposit from the dealer': 'डीलरकडून डिपॉझिट',
  'Fleet card sales settled': 'फ्लीट कार्ड विक्रीचे पेमेंट जमा झाले',
  'Commission paid to the dealer': 'डीलरला दिलेले कमिशन',
  'Interest charged on the outstanding': 'बाकी रकमेवर आकारलेले व्याज',
  'Charge on the account': 'खात्यावर लावलेले शुल्क',
  'Loan / EMI recovery': 'कर्ज / EMI वसुली',
  'Entry posted on the wrong side': 'चुकीच्या बाजूला नोंदवलेली एन्ट्री',
  'Unrecognised ledger entry': 'ओळख न पटलेली लेजर एन्ट्री',
  'Outstanding does not match the portal': 'बाकी रक्कम पोर्टलशी जुळत नाही',
  Diesel: 'डिझेल',
  Petrol: 'पेट्रोल',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ती तक्रार आधीच पुन्हा नोंदवली जात आहे. वरील सारांश पहा आणि तिथे हो म्हणा.',
  'That question is closed now. Please look at the box above.':
    'तो प्रश्न आता बंद झाला आहे. कृपया वरील बॉक्स पहा.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'तुमचा होकार उशिरा आला, त्यामुळे काहीही नोंदवले गेले नाही. तुम्हाला अजूनही हवे असेल तर मला पुन्हा सांगा.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 मिनिटांत उत्तर आले नाही, त्यामुळे काहीही नोंदवले गेले नाही. तुम्हाला अजूनही हवे असेल तर मला पुन्हा सांगा.',
  'XP petrol': 'XP पेट्रोल',
  Dispenser: 'डिस्पेन्सर',
  Complaint: 'तक्रार',
  'Goes to': 'कुठे जाते',
  Problem: 'समस्या',
  'Which machine': 'कोणते मशीन',
  'E-mail to the card machine company': 'कार्ड मशीन कंपनीला ई-मेल',
  'Product dip': 'इंधनाची डिप',
  'Water dip': 'पाण्याची डिप',
  'Sales stopped': 'विक्री थांबली',
  Fuels: 'इंधन',
  'Dispensers closed': 'डिस्पेन्सर बंद',
  'Nozzles closed': 'नोझल बंद',
  'You said': 'तुम्ही सांगितले',
  'If there is a leak or fire risk right now, stop sales first.':
    'सध्या गळती किंवा आगीचा धोका असेल, तर आधी विक्री थांबवा.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'हे बरोबर आहे का? मी नोंदवू का? "हो" लिहा किंवा बटण दाबा.',
  'I will tell you as soon as an engineer is on it.': 'इंजिनिअर कामाला लागताच मी तुम्हाला कळवेन.',
  'This complaint is already filed': 'ही तक्रार आधीच नोंदवली आहे',
  'Our team is looking into it.': 'आमची टीम ते पाहत आहे.',
  'The complaint could not be filed': 'तक्रार नोंदवता आली नाही',
  'An engineer is on it.': 'इंजिनिअर कामाला लागला आहे.',
  'An engineer is on it': 'इंजिनिअर कामाला लागला',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'आता व्यवस्थित चालू आहे का? अजूनही चालत नसेल, तर "नाही, अजूनही चालत नाही" दाबा, मी तक्रार पुन्हा उघडेन.',
  'Is it working now?': 'आता व्यवस्थित चालू आहे का?',
  'If there is no answer IndianOil may close it by itself.':
    'उत्तर न मिळाल्यास IndianOil ती आपोआप बंद करू शकते.',
  'Complaint closed': 'तक्रार बंद झाली',
  'The complaint has been re-opened.': 'तक्रार पुन्हा उघडली आहे.',
  'The engineer will come again.': 'इंजिनिअर पुन्हा येईल.',
  'Complaint re-opened': 'तक्रार पुन्हा उघडली',
  'Complaint sent back': 'तक्रार परत आली',
  'IndianOil will do this work itself.': 'हे काम IndianOil स्वतः करेल.',
  'I will keep you posted.': 'पुढची माहिती मी तुम्हाला कळवत राहीन.',
  "IndianOil's system closed this complaint.": 'IndianOil च्या सिस्टीमने ही तक्रार बंद केली.',
  'Tell me if the problem is still there.': 'समस्या अजूनही असेल, तर मला सांगा.',
  'Complaint closed by the system': 'सिस्टीमने तक्रार बंद केली',
  'Done, we are taking it up now.': 'ठीक आहे, आम्ही आता हे हाती घेत आहोत.',
  'We already know about this one.': 'आम्हाला याबद्दल आधीच माहिती आहे.',
  'That did not go through just now. Please try again in a little while.':
    'हे आत्ता पोहोचले नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'मी कार्ड मशीन कंपनीला आठवण करून देणारा ई-मेल पाठवला आहे. तुम्ही कॉपीमध्ये आहात.',
  "I do not have the card machine company's address right now.":
    'कार्ड मशीन कंपनीचा पत्ता सध्या माझ्याकडे नाही.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'मी हा ई-मेल आत्ता पाठवू शकत नाही. तुम्ही तो स्वतः पाठवू शकता.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'तुम्ही कार्ड मशीन कंपनीला आठवण करून दिली, हे नोंदवले आहे. मी पाठपुरावा करत राहीन.',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'चाचणी: फॉर्म भरून तपासला, सर्व बरोबर होते, पण IndianOil ला अजून पाठवलेला नाही',
  'What is the problem with?': 'ही समस्या कशाची आहे?',
  'Which card machine?': 'कोणते कार्ड मशीन?',
  'Which dispenser?': 'कोणता डिस्पेन्सर?',
  'Which tank?': 'कोणती टाकी?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'टाकीतील इंधनाची डिप किती आहे? डिप रॉडने मोजून मला सांगा (mm मध्ये).',
  'And the water dip? (in mm, 0 if there is no water)':
    'आणि पाण्याची डिप? (mm मध्ये, पाणी नसेल तर 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'त्या डिस्पेन्सरला एकूण किती नोझल आहेत? (नंबर लिहा)',
  'How many nozzles are not working?': 'किती नोझल चालत नाहीत?',
  All: 'सर्व',
  'Has this stopped sales?': 'यामुळे विक्री थांबली आहे का?',
  'Which fuel is not being sold? (pick one or more)':
    'कोणत्या इंधनाची विक्री होत नाही? (एक किंवा अधिक निवडा)',
  'How many dispensers are closed?': 'किती डिस्पेन्सर बंद आहेत?',
  'Send it for me': 'माझ्या वतीने पाठवा',
  'Your e-mail is copied in': 'तुमचा ई-मेल कॉपीमध्ये आहे',
  "I'll send it myself": 'मी स्वतः पाठवेन',
  'I write the mail, you just send it': 'मेल मी लिहीन, तुम्ही फक्त पाठवा',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'आमचा ई-मेल कदाचित आधीच गेला असेल: मेल सर्व्हरने उत्तर दिले नाही. तुम्ही कॉपीमध्ये आहात, म्हणून आधी तुमचा इनबॉक्स तपासा. तिथे नसेल तर तो स्वतः पाठवा; मी तो तुमच्यासाठी लिहून देईन.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'आम्ही आत्ता ई-मेल पाठवू शकलो नाही. तुम्ही तो स्वतः पाठवू शकता; मी तो तुमच्यासाठी लिहून देईन.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil चे म्हणणे आहे की याबद्दल आधी कार्ड मशीन कंपनीला ई-मेल जावा. तो कसा पाठवायचा?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'संपूर्ण ई-मेल खाली आहे. पाठवल्यानंतर मला सांगा: तुम्ही पाठवला का?',
  'Yes, sent today': 'हो, आज पाठवला',
  'Yes, on another day': 'हो, दुसऱ्या दिवशी',
  'Which day did you send it?': 'तुम्ही तो कोणत्या दिवशी पाठवला?',
  Today: 'आज',
  Yesterday: 'काल',
  'How many nozzles are closed in all?': 'एकूण किती नोझल बंद आहेत?',
  'What should change?': 'काय बदलायचे आहे?',
  'Add something': 'काहीतरी जोडा',
  'What should I add? Write it here.': 'मी काय जोडू? इथे लिहा.',
  'What is still wrong?': 'अजूनही काय समस्या आहे?',
  'Same problem again': 'पुन्हा तीच समस्या',
  'Better, but not fully fixed': 'थोडे बरे झाले, पण पूर्ण ठीक झाले नाही',
  'No engineer came': 'इंजिनिअर आलाच नाही',
  'File a new one anyway': 'तरीही नवीन तक्रार नोंदवा',
  'Leave it': 'राहू द्या',
  'Yes, reopen it': 'हो, पुन्हा उघडा',
  'I will file the same complaint again, with the same details':
    'मी तीच तक्रार त्याच माहितीसह पुन्हा नोंदवेन',
  'IndianOil will be told it is not fixed': 'IndianOil ला कळवले जाईल की ते ठीक झालेले नाही',
  'No, leave it': 'नाही, राहू द्या',
  'Remind the card-machine company': 'कार्ड मशीन कंपनीला आठवण करून द्या',
  'Tell us': 'आम्हाला सांगा',
  "I'll wait": 'मी थांबेन',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'आमचा आठवण करून देणारा ई-मेल कदाचित आधीच गेला असेल: मेल सर्व्हरने उत्तर दिले नाही. तुम्ही कॉपीमध्ये आहात, म्हणून आधी तुमचा इनबॉक्स तपासा. तिथे नसेल तर तो स्वतः पाठवा; मी तो तुमच्यासाठी लिहून देईन.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'आम्ही आठवण करून देणारा ई-मेल आत्ता पाठवू शकलो नाही. तुम्ही तो स्वतः पाठवू शकता; मी तो तुमच्यासाठी लिहून देईन.',
  'How should the reminder e-mail to the card machine company be sent?':
    'कार्ड मशीन कंपनीला आठवण करून देणारा ई-मेल कसा पाठवायचा?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'आठवण करून देणारा ई-मेल खाली आहे. पाठवल्यानंतर मला सांगा: तुम्ही पाठवला का?',
  'Yes, I sent it': 'हो, मी पाठवला',
  'Not now': 'आता नाही',
  'Checking your machines…': 'तुमची मशीन्स तपासत आहोत…',
  'What is wrong?': 'काय समस्या आहे?',
  'Something else': 'आणखी काही',
  'Not fixed, so it was filed again': 'दुरुस्त झाले नाही, म्हणून पुन्हा नोंदवली गेली',
  'Open the app': 'ॲप उघडा',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'मॉक ड्रिल रिपोर्टसाठी खाली कोणत्या आणीबाणीचा सराव केला ते निवडा आणि 2 फोटो पाठवा. बाकी आम्ही भरू.',
  'Please send the mock drill report': 'कृपया मॉक ड्रिल रिपोर्ट पाठवा',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'मॉक ड्रिल रिपोर्टसाठी 2 फोटो पाठवा, बाकी आम्ही भरू',
  'Please send the mock drill photos again': 'कृपया मॉक ड्रिलचे फोटो पुन्हा पाठवा',
  'The mock drill photos need to be sent again, please open the chat':
    'मॉक ड्रिलचे फोटो पुन्हा पाठवावे लागतील, कृपया चॅट उघडा',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'आम्हाला तुमचा मॉक ड्रिल रिपोर्ट मिळाला आहे. आम्ही फोटो तपासत आहोत, आणि त्यानंतर तो IndianOil पोर्टलवर सादर करू.',
  'We have your mock drill report': 'आम्हाला तुमचा मॉक ड्रिल रिपोर्ट मिळाला',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'आम्ही मॉक ड्रिल रिपोर्ट IndianOil पोर्टलवर सादर केला आहे. आता फील्ड ऑफिसरच्या मंजुरीची वाट पाहत आहोत.',
  'We filed the mock drill report': 'आम्ही मॉक ड्रिल रिपोर्ट सादर केला',
  'We filed your mock drill report on the IndianOil portal':
    'आम्ही तुमचा मॉक ड्रिल रिपोर्ट IndianOil पोर्टलवर सादर केला',
  'Pump details': 'पंपाची माहिती',
  'A few things about your pump. Fill them once; you can change them later.':
    'तुमच्या पंपाबद्दल काही गोष्टी. एकदाच भरा; नंतर बदलता येतील.',
  "Please fill in your pump's details — it takes a minute.":
    'कृपया तुमच्या पंपाची माहिती भरा — एक मिनिट लागेल.',
  'Fill in your pump details': 'तुमच्या पंपाची माहिती भरा',
  'Which state is your petrol pump in?': 'तुमचा पेट्रोल पंप कोणत्या राज्यात आहे?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'बँकेच्या सुट्ट्या प्रत्येक राज्यात वेगळ्या असतात. यामुळे तुमच्या क्रेडिटच्या देय तारखा बरोबर राहतात.',
  email: 'ईमेल',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'आम्ही आत्ता तुमचे बिल पुन्हा पाठवू शकलो नाही. थोड्या वेळाने पुन्हा सांगा, किंवा वरच्या बिलाच्या पट्टीवरील "पुन्हा पाठवा" दाबा.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' बिल पुन्हा हवे असल्यास वरच्या बिलाच्या पट्टीवरील "पुन्हा पाठवा" दाबा.',
  'Complete payment': 'पेमेंट पूर्ण करा',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach मध्ये स्वागत आहे! ही MDG टीमशी तुमची थेट चॅट आहे — इथे काहीही विचारा. खाली ॲप कसे चालते याचा एक छोटा व्हिडिओ आहे. त्यात तुमच्या भागीदाराला दुसरा मालक म्हणून कसे जोडायचे हेही दाखवले आहे, म्हणजे तुम्हा दोघांपैकी कोणीही आम्ही विचारलेली माहिती भरू शकेल. सुरू करण्यासाठी, तुमचा पेट्रोल पंप कोणत्या कंपनीचा आहे ते आम्हाला सांगा.',
  'First step: pick your company below.': 'पहिला टप्पा: खाली तुमची कंपनी निवडा.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'बिल कोणत्या नावाने आणि पत्त्यावर बनवायचे? हवे असल्यास GST नंबर टाका, नाहीतर सोडून द्या.',
  'Your bill has been sent.': 'तुमचे बिल पाठवले आहे.',
  'We have received your payment, thank you!': 'आम्हाला तुमचे पेमेंट मिळाले, धन्यवाद!',
  'Thank you! We are now getting your services ready to start.':
    'धन्यवाद! आम्ही आता तुमच्या सेवा सुरू करण्याची तयारी करत आहोत.',
  'We helped you get started in the app.': 'आम्ही तुम्हाला ॲपमध्ये सुरुवात करण्यास मदत केली.',
  "We chose your pump's company for you.": 'आम्ही तुमच्या पंपाची कंपनी तुमच्यासाठी निवडली.',
  'We filled in your bill details for you.': 'आम्ही तुमच्यासाठी तुमच्या बिलाचा तपशील भरला.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'तुमच्या सेवा सुरू झाल्या आहेत. सुरुवातीच्या दिवसांत आमची टीम सर्व गोष्टींवर बारकाईने लक्ष ठेवेल.',
  "Your pump's company": 'तुमच्या पंपाची कंपनी',
  'Bill name and address': 'बिलाचे नाव आणि पत्ता',
  'Your bill': 'तुमचे बिल',
  'Getting your services ready': 'सेवा सुरू होण्याची तयारी',
  'We helped you get started': 'आम्ही सुरुवात करण्यास मदत केली',
  'We chose your company': 'आम्ही कंपनी निवडली',
  'We filled in your bill details': 'आम्ही बिलाचा तपशील भरला',
  'Your services have started': 'तुमच्या सेवा सुरू झाल्या आहेत',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'कृपया तुमचा पेट्रोल पंप कोणत्या कंपनीचा आहे ते सांगा. या चॅटमधील कंपनीचे कार्ड उघडा आणि ती निवडा. काही प्रश्न असल्यास इथेच विचारा.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'तुमच्या बिलाचे नाव आणि पत्ता अजून बाकी आहे. या चॅटमधील बिलाचे कार्ड उघडा आणि ते भरा. काही प्रश्न असल्यास इथेच विचारा.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'तुमचे पोर्टल लॉगिन अजून बाकी आहेत. या चॅटमधील लॉगिन बॉक्स उघडा आणि ते भरा. काही प्रश्न असल्यास इथेच विचारा.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ते तुम्हाला मिळाले नसेल, तर तुम्ही ॲपमधून ते पुन्हा मागवू शकता.',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'कोणता पासवर्ड बदलायचा आहे? खाली तो निवडा — मग तिथेच नवीन पासवर्ड टाका, किंवा "पासवर्ड विसरलात?" दाबा.',
  'Which password to change': 'कोणता पासवर्ड बदलायचा',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'तुमचा टँकरही आहे का? असल्यास आम्हाला तुमचे IndianOil Partners लॉगिनही हवे आहे. खाली हो किंवा नाही दाबा.',
  'Do you also own a tanker?': 'तुमचा टँकरही आहे का?',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'तुमचा पेट्रोल पंप सध्या इंधन उचलू शकत नाही. सप्लाय रिपोर्टमध्ये बाकी असलेले काम दिसत आहे. कृपया ते पूर्ण करा, म्हणजे इंधन पुन्हा उचलता येईल.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'तुमचा सप्लाय रिपोर्ट तयार आहे. सध्या तुमचा सप्लाय कशानेही अडलेला नाही.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'आम्हाला पोर्टलकडून स्पष्ट उत्तर मिळाले नाही. कृपया सप्लाय रिपोर्ट पहा आणि पोर्टलही स्वतः तपासा.',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'रीसेट मध्येच थांबला. पुन्हा सुरू करण्यासाठी "पासवर्ड विसरलात?" पुन्हा दाबा.',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil ने तुमचा SDMS पासवर्ड कालबाह्य केला आहे (ते दर काही महिन्यांनी नवीन पासवर्ड मागतात). तुम्ही आधीच नवीन पासवर्ड बनवला असेल, तर तो खाली टाका. नसेल, तर "पासवर्ड विसरलात?" दाबा — SDMS मध्ये नोंदवलेल्या मोबाइलवर OTP येईल; OTP आणि तुमचा नवीन पासवर्ड इथे टाका, बाकी आम्ही करू.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'तुमचा SDMS पासवर्ड आता चालत नाही — तो बदलला गेला असेल. नवीन पासवर्ड खाली टाका, किंवा OTP ने नवीन पासवर्ड बनवण्यासाठी "पासवर्ड विसरलात?" दाबा.',
  'Your SDMS password has expired': 'तुमचा SDMS पासवर्ड कालबाह्य झाला आहे',
  'Your SDMS password is not working': 'तुमचा SDMS पासवर्ड चालत नाही',
  'Your SDMS password has expired, we need a new one':
    'तुमचा SDMS पासवर्ड कालबाह्य झाला आहे, आम्हाला नवीन पासवर्ड हवा आहे',
  'Your SDMS password is not working, we need a new one':
    'तुमचा SDMS पासवर्ड चालत नाही, आम्हाला नवीन पासवर्ड हवा आहे',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'तुमचा नवीन IRAS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे. तुमचे रिपोर्ट थोड्या वेळात पुन्हा येऊ लागतील.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'आम्ही तुमचा नवीन IRAS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची स्पष्ट खात्री दिली नाही — तुमचे रिपोर्ट पुढच्या वेळी चालतील तेव्हा तो तपासला जाईल, आणि चालला नाही तर पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'तुमचा नवीन Old SDMS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'आम्ही तुमचा नवीन Old SDMS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची स्पष्ट खात्री दिली नाही — तो चालला नाही तर पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'तुमचा नवीन SDMS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे. तुमच्या सेवा थोड्या वेळात पुन्हा चालू होतील.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'आम्ही तुमचा नवीन SDMS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची खात्री दिली नाही, त्यामुळे तुमच्या सेवा पुढच्या वेळी चालतील तेव्हा तो तपासला जाईल.',
  'We saved your new IRAS password': 'आम्ही तुमचा नवीन IRAS पासवर्ड सेव्ह केला',
  'We saved your new Old SDMS password': 'आम्ही तुमचा नवीन Old SDMS पासवर्ड सेव्ह केला',
  'We saved your new SDMS password': 'आम्ही तुमचा नवीन SDMS पासवर्ड सेव्ह केला',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी तो यूझर ID स्वीकारला नाही. बॉक्समध्ये तुमचा IRAS यूझर ID टाका, मग पुन्हा "पासवर्ड विसरलात?" दाबा.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil कडे या IRAS लॉगिनसाठी मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आला नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो जोडण्यास सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवले गेले आहे.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी तो यूझर ID स्वीकारला नाही. बॉक्समध्ये तुमचा Old SDMS यूझर ID टाका, मग पुन्हा "पासवर्ड विसरलात?" दाबा.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil कडे या लॉगिनसाठी मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आला नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो जोडण्यास सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवले गेले आहे.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'या OTP ची वेळ संपली. नवीन OTP मिळवण्यासाठी पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil च्या वेबसाइटने OTP चा फॉर्म बंद केला. नवीन OTP मिळवण्यासाठी पुन्हा “पासवर्ड विसरलात” दाबा.',
  'Stopped: the new password was saved in the box instead.':
    'थांबवले: नवीन पासवर्ड त्याऐवजी बॉक्समध्ये सेव्ह झाला.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'या पेट्रोल पंपाच्या SDMS लॉगिनसाठी IndianOil कडे मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आले नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो नंबर जोडायला सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवण्यात आले आहे.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी या पेट्रोल पंपाचा SAP कोड स्वीकारला नाही. आम्हाला कळवण्यात आले आहे आणि आम्ही ते सोडवू.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil च्या वेबसाइटने आत्ता नीट प्रतिसाद दिला नाही. कृपया काही मिनिटांनी पुन्हा “पासवर्ड विसरलात” दाबा.',
  'The reset could not start just now. Please try again in a minute.':
    'रीसेट आत्ता सुरू होऊ शकला नाही. कृपया एका मिनिटाने पुन्हा प्रयत्न करा.',
  'Last inspection report (HPCL)': 'मागील निरीक्षण रिपोर्ट (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ज्या रिपोर्टच्या पानावर निरीक्षणाची तारीख, वेळ आणि मीटर व टाकीचे रीडिंग लिहिलेले आहे, त्या पानाचा स्पष्ट फोटो पाठवा. पाने अनेक असतील तर प्रत्येक पानाचा फोटो पाठवा.',
  'A reminder: please send a photo of your last inspection report.':
    'आठवण: कृपया तुमच्या मागील निरीक्षण रिपोर्टचा फोटो पाठवा.',
  'Please send a photo of your last inspection report.':
    'कृपया तुमच्या मागील निरीक्षण रिपोर्टचा फोटो पाठवा.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS आत्ता नीट उघडत नाही, त्यामुळे आम्हाला तुमचा स्टॉक पाहता आले नाही. आम्ही ते तपासत आहोत. कृपया 10-15 मिनिटांनी पुन्हा विचारा.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS ने तुमचे लॉगिन स्वीकारले नाही, त्यामुळे आम्हाला तुमचा स्टॉक पाहता आले नाही. आम्ही ते तपासू आणि इथेच कळवू.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'गेल्या 24 तासांत IRAS कडे तुमच्या टाक्यांचे कोणतेही रीडिंग नाही. असे दिसते की पंपाचे ऑटोमेशन (FCC) IRAS ला डेटा पाठवत नाही. आम्ही ते तपासत आहोत.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'आज आम्ही पोर्टलवर तुमचा स्टॉक अनेकदा तपासला आहे, त्यामुळे आज पुन्हा तपासता येणार नाही. कृपया उद्या पुन्हा विचारा.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'तुमच्या टाक्यांमधील स्टॉक, IRAS ने {t} ला दाखवल्याप्रमाणे:',
  Tank: 'टाकी',
  water: 'पाणी',
  'no reading': 'रीडिंग नाही',
  total: 'एकूण',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'कृपया लक्षात घ्या, IRAS कडे असलेले हे शेवटचे रीडिंग आहे. त्यानंतर नवीन रीडिंग आलेले नाही.',
  'Tanker paper expired': 'टँकरच्या कागदपत्राची मुदत संपली',
  'Tanker papers running out': 'टँकरच्या कागदपत्रांची मुदत संपत आहे',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'कृपया ते लवकर रिन्यू करून घ्या. नवीन तारीख IndianOil Partners वर आली की आम्हाला ती दुसऱ्या दिवशी दिसते.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'कृपया वेळेत रिन्यू करा. नवीन तारीख IndianOil Partners वर आली की आम्हाला ती दुसऱ्या दिवशी दिसते.',
  'A DU OTP acknowledgement is waiting': 'DU OTP ची पोचपावती बाकी आहे',
  'Send the mock drill report': 'मॉक ड्रिलचा रिपोर्ट पाठवा',
  'Send 2 washroom photos': 'वॉशरूमचे 2 फोटो पाठवा',
  'Confirm your fuel order': 'तुमच्या इंधन ऑर्डरची पुष्टी करा',
  'Reply “yes” in the chat': 'चॅटमध्ये “हो” असे उत्तर द्या',
  'MDG needs a photo from you': 'MDG ला तुमच्याकडून एक फोटो हवा आहे',
  'Sign the letter and send it back': 'पत्रावर सही करा आणि ते परत पाठवा',
  'Choose your oil company': 'तुमची तेल कंपनी निवडा',
  'Fill in your billing details': 'तुमच्या बिलाची माहिती भरा',
  'See your bill': 'तुमचे बिल पहा',
  'One step of your setup is waiting for you': 'तुमच्या सेटअपची एक पायरी तुमची वाट पाहत आहे',
  Invoice: 'इन्व्हॉइस',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'आम्हाला आत्ता IndianOil पोर्टलवर चलन (TT Acknowledgement) भरता आले नाही. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — आम्ही चलन (TT Acknowledgement) भरले आहे, गाडीची स्थिती Excellent अशी भरली आहे. प्रत्येक टँकरची पावती इथे चॅटमध्ये येत आहे.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — हे चलन आम्हाला अजून भरता आले नाही. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'इतर चलने आम्हाला अजून भरता आली नाहीत. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  "Invoice {n} was not in the portal's list.": 'इन्व्हॉइस {n} पोर्टलच्या यादीत नव्हते.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'तुम्ही सांगितलेली चलने आधीच भरलेली होती. भरायला काहीही बाकी नाही.',
  'No unfilled challan was found on the portal.': 'पोर्टलवर न भरलेले एकही चलन आढळले नाही.',
  'Work permit': 'वर्क परमिट',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'तुमच्या प्रत्येक सेवेसाठी एक छोटा व्हिडिओ आणि या चॅटमध्ये विचारण्यासाठी वापरता येतील अशी वाक्ये येथे आहेत. ✓ मिळवण्यासाठी एक व्हिडिओ पहा.',
  'Your videos': 'तुमचे व्हिडिओ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'मर्यादेपेक्षा जास्त पॉझिटिव्ह व्हेरिएशन: प्रयोगशाळेतील चाचणीसाठी नमुने घेतले जातात आणि सर्व उत्पादनांची विक्री व पुरवठा तात्काळ थांबवला जातो.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'मर्यादेपेक्षा जास्त निगेटिव्ह व्हेरिएशन: चाचणीसाठी नमुने घेतले जातात आणि डीलरकडून स्पष्टीकरण मागवले जाते; ते समाधानकारक आढळले नाही तर पुरवठा थांबवला जातो.',
  English: 'इंग्रजी',
  'What do I need to do now?': 'आता मला काय करायचे आहे?',
  'Where has my setup reached?': 'माझा सेटअप कुठपर्यंत झाला आहे?',
  'When will my services start?': 'माझ्या सेवा कधी सुरू होतील?',
  'When will I get my first report?': 'मला माझा पहिला रिपोर्ट कधी मिळेल?',
  'Where do I enter my login?': 'मी माझे लॉगिन कुठे टाकू?',
  'Where do I fill in the bill name and address?': 'बिलाचे नाव आणि पत्ता मी कुठे भरू?',
  'What is the current stock?': 'सध्याचा स्टॉक किती आहे?',
  'Acknowledge my TT': 'माझ्या TT ची पोचपावती द्या',
  'Create indent': 'इंडेंट तयार करा',
  'Which of my services are running?': 'माझ्या कोणत्या सेवा सुरू आहेत?',
  'How far from a highway junction must a pump be?':
    'हायवेवरील जंक्शनपासून पेट्रोल पंप किती अंतरावर असायला हवा?',
  'How much land does a pump need?': 'पेट्रोल पंपासाठी किती जमीन लागते?',
  'Which licences are needed?': 'कोणते परवाने लागतात?',
  'How does dealer selection work?': 'डीलरची निवड कशी केली जाते?',
  'What does it cost to build a pump?': 'पेट्रोल पंप बांधायला किती खर्च येतो?',
  'What does PESO approve?': 'PESO कशाला मंजुरी देते?',
  'Credit & DOD Monitoring': 'क्रेडिट आणि DOD देखरेख',
  'Custom request': 'खास विनंती',
  'Daily Sales Report': 'दैनिक विक्री रिपोर्ट',
  'Inspection Reports': 'निरीक्षण रिपोर्ट',
  'IRAS shift data': 'IRAS शिफ्ट डेटा',
  'BPCL day readings': 'BPCL दिवसाचे रीडिंग',
  'HPCL day readings': 'HPCL दिवसाचे रीडिंग',
  'HPCL account and orders': 'HPCL खाते आणि ऑर्डर',
  'HPCL inspection reports': 'HPCL निरीक्षण रिपोर्ट',
  'TT Density': 'TT घनता',
  'Tanker documents': 'टँकरची कागदपत्रे',
  'Water ingress testing': 'टाक्यांमधील पाण्याची तपासणी',
  'Calibration subsidy claim': 'कॅलिब्रेशन सबसिडी क्लेम',
  'DU OTP acknowledgement': 'DU OTP पोचपावती',
  'Mock drill report': 'मॉक ड्रिल रिपोर्ट',
  'TT acknowledgement': 'TT पोचपावती',
  'Fuel orders': 'इंधन ऑर्डर',
  'Stock check': 'स्टॉक तपासणी',
  'Electrical audit compliance': 'इलेक्ट्रिकल ऑडिट कंप्लायन्स',
  Complaints: 'तक्रारी',
  'Work permits': 'वर्क परमिट',
  'Forgot SDMS password': 'SDMS पासवर्ड विसरलात',
  'Forgot old SDMS password': 'जुना SDMS पासवर्ड विसरलात',
  'Forgot IRAS password': 'IRAS पासवर्ड विसरलात',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'दिवसाची विक्री आणि टाक्यांमधील स्टॉक, रोज दोन शीटमध्ये',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil च्या खात्यात किती जमा करायचे आहे, आणि कधीपर्यंत',
  'the tank water checks, kept up to date on time':
    'टाक्यांमधील पाण्याच्या तपासण्या, वेळेवर अपडेट ठेवलेल्या',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'प्रत्येक नवीन टँकरची घनता, एका रिपोर्टमध्ये, जो तुमच्या चॅटमधील टीमच्या मेसेजमधून उघडतो',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'तुमच्या टँकरची कागदपत्रे, जसे की रोड परमिट, विमा आणि लायसन्स, एकाच ठिकाणी, आणि त्यातील कोणतेही संपण्यापूर्वी तुमच्या चॅटमध्ये इशारा',
  'whether supply to the pump is open, and what to do if it stops':
    'पेट्रोल पंपाचा पुरवठा सुरू आहे की नाही, आणि तो थांबला तर काय करायचे',
  "the pump's inspection reports, kept in one place":
    'पेट्रोल पंपाचे निरीक्षण रिपोर्ट, एकाच ठिकाणी',
  'when to order the next tanker, planned a few days ahead':
    'पुढचा टँकर कधी मागवायचा, काही दिवस आधी आखलेले नियोजन',
  'the readings of every shift, which the daily sales report is built from':
    'प्रत्येक शिफ्टचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  "the day's meter and tank readings, which the daily sales report is built from":
    'दिवसाचे मीटर आणि टाकीचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL पेट्रोल पंपाचे दिवसभराचे मीटर आणि टाकीचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'पेट्रोल पंपाकडे HPCL ची किती बाकी रक्कम आहे, त्यावर HPCL ने लावलेले व्याज, HPCL ला मिळालेले पेमेंट, आणि प्रत्येक इंधन ऑर्डरची स्थिती',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL पेट्रोल पंपाचे QA निरीक्षण रिपोर्ट, एकाच ठिकाणी',
  'any other piece of work the owner asks MDG for': 'मालकाने MDG ला सांगितलेले इतर कोणतेही काम',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'वार्षिक कॅलिब्रेशन सबसिडी, मालकाच्या वतीने IndianOil कडून क्लेम केलेली',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil च्या DU OTP पोचपावत्या, लक्षात घेऊन मालकाच्या वतीने जमा केलेल्या, जेणेकरून पुरवठा थांबू नये',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'आपत्कालीन मॉक ड्रिलचा रिपोर्ट, दोन फोटो आणि सराव केलेल्या आपत्कालीन परिस्थितीच्या प्रकारावरून, मालकाच्या वतीने IndianOil च्या पोर्टलवर जमा केलेला',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil चे डीलर डिक्लेरेशन मालकाच्या वतीने अपडेट ठेवलेले: रोजचे सेफ्टी डिक्लेरेशन, दर आठवड्याचे वॉशरूमच्या स्वच्छतेचे डिक्लेरेशन दोन फोटोंवरून, आणि एकदाच भरायचा स्टँडर्ड फॉर्म; एकदाच भरायचा ब्रँडेड इंधन फॉर्म अजून रिकामा असल्यास MDG च्या टीमला कळवले जाते',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'दिवसभरात आलेल्या टँकरची पोचपावती मालकाच्या वतीने IndianOil च्या पोर्टलवर देणे, वाहनाची स्थिती उत्कृष्ट म्हणून भरून, आणि MDG ती तपासत नाही, आणि पोर्टलची पुष्टी तुम्हाला चॅटमध्ये सांगणे आणि तुमच्या आज पेजवरील "तुमच्यासाठी केले" मध्ये दाखवणे',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'इंधन ऑर्डर (इंडेंट), चॅटमध्ये ऑर्डर वाचून दाखवल्यानंतर मालकाने "हो" म्हटल्यावर मालकाच्या वतीने IndianOil च्या पोर्टलवर लावणे, प्रत्येक ऑर्डरवर लक्ष ठेवणे, आणि टँकर नेमला जाताच त्याचा नंबर आणि शिपमेंटची वेळ मालकांना आणि मॅनेजरला चॅटमध्ये सांगणे',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'प्रत्येक टाकीत आता किती इंधन आहे, मालकाने किंवा मॅनेजरने चॅटमध्ये विचारताच IRAS मधून पाहून, प्रत्येक टाकी, तिचे लिटर आणि रीडिंगची वेळ यांसह रिपोर्टच्या रूपात दाखवलेले, जो चॅटमधील टीमच्या मेसेजमधून उघडतो',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil च्या इलेक्ट्रिकल ऑडिटचे बाकी मुद्दे, मालकाने किंवा मॅनेजरने चॅटमध्ये सांगताच मालकाच्या वतीने पोर्टलवर बंद करणे: प्रत्येक मुद्द्यावर "पालन केले" आणि केलेली कारवाई "पूर्ण" अशी भरून, सेव्ह करून आणि सबमिट करून, आणि काय जमा केले ते चॅटमध्ये सांगणे',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'पेट्रोल पंपावर काही बिघडल्यास — कार्ड मशीन, ऑटोमेशन, डिस्पेन्सर किंवा इतर सुविधा — चॅटमध्ये तुमच्या शब्दांत सांगणे, तुमच्या "हो" नंतर IndianOil च्या पोर्टलवर नोंदवणे, प्रत्येक टप्प्यावर पाठपुरावा करणे, आणि ते पुन्हा नीट चालते असे तुम्ही सांगताच बंद करणे',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'पेट्रोल पंपावर काम सुरू करण्यापूर्वी इंजिनिअरला लागणारे वर्क परमिट, चॅटमधून SDMS वर जारी केलेले: कोण आले आणि कशासाठी ते सांगा, MDG IndianOil चा फॉर्म भरते, तुमच्या लेटरहेडवर अधिकारपत्र लिहिते, तुम्हाला परमिटची PDF पाठवते, आणि काम पूर्ण झाल्याचे तुम्ही सांगताच ते बंद करते',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil ने जुना SDMS पासवर्ड बंद केला तर नवीन SDMS पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'जुन्या SDMS लॉगिनसाठी (IndianOil चे Business Login) नवीन पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'IRAS पासवर्ड विसरल्यास नवीन IRAS पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  'We have your message': 'तुमचा मेसेज आम्हाला मिळाला आहे',
  'We are looking at it': 'आम्ही ते पाहत आहोत',
  'We are on it': 'आम्ही त्यावर काम करत आहोत',
  Closed: 'बंद केले',
  'We will look at this from 9 am': 'आम्ही हे सकाळी 9 वाजल्यापासून पाहू',
  'We are on it · update by {when}': 'आम्ही त्यावर काम करत आहोत · {when} पर्यंत अपडेट',
  'Taking a little longer than we said': 'आम्ही सांगितल्यापेक्षा थोडा जास्त वेळ लागत आहे',
  'Done ✓': 'पूर्ण झाले ✓',
  "Send yesterday's DSR again": 'कालचा DSR पुन्हा पाठवा',
  'How much diesel did we sell today?': 'आज डिझेलची विक्री किती झाली?',
  'How much variation is there in diesel?': 'डिझेलमध्ये व्हेरिएशन किती आहे?',
  'How much due do I have to pay today?': 'आज मला किती बाकी रक्कम द्यायची आहे?',
  'How much DOD is left?': 'DOD किती शिल्लक आहे?',
  'How much of my credit limit is left?': 'माझ्या क्रेडिट लिमिटपैकी किती शिल्लक आहे?',
  'Place a load of 12 KL HSD': '12 KL HSD चा लोड लावा',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'उद्यासाठी 8 KL डिझेल आणि 4 KL पेट्रोल ऑर्डर करा',
  'Cancel this order': 'ही ऑर्डर रद्द करा',
  'How much stock do I have?': 'माझ्याकडे किती स्टॉक आहे?',
  'How much diesel is left in the tank?': 'टाकीत किती डिझेल शिल्लक आहे?',
  'What does the load plan say?': 'लोड प्लॅन काय सांगतो?',
  'Show me the tanker plan for the next few days': 'पुढच्या काही दिवसांचा टँकर प्लॅन दाखवा',
  'Is my supply open or stopped?': 'माझा पुरवठा सुरू आहे की बंद?',
  'How many of today’s tank water checks are recorded?':
    'आजच्या टाक्यांमधील पाण्याच्या किती तपासण्या नोंदवल्या गेल्या आहेत?',
  'Safety declaration': 'सेफ्टी डिक्लेरेशन',
  'Washroom cleanliness': 'वॉशरूमची स्वच्छता',
  'MDG & Customer Service Standard': 'MDG आणि कस्टमर सर्व्हिस स्टँडर्ड',
  'Branded fuels': 'ब्रँडेड इंधन',
  'Dealer commission paid': 'डीलर कमिशन दिले गेले',
  'Licence fee (SSLF) recovered': 'लायसन्स फी (SSLF) वसूल केली',
  'Xtra Power machine monthly rental': 'Xtra Power मशीनचे मासिक भाडे',
  'K0 merchant consent charge': 'K0 मर्चंट कन्सेंटचे शुल्क',
  'Machinery lease / rental charge': 'मशिनरी लीज / भाड्याचे शुल्क',
  'Site modernisation EMI recovered': 'साइट मॉडर्नायझेशनचा EMI वसूल केला',
  'Corpus fund EMI recovered': 'कॉर्पस फंडाचा EMI वसूल केला',
  'Fleet card settlement reversed': 'फ्लीट कार्ड सेटलमेंट रिव्हर्स केले',
  'Add your manager': 'तुमचा मॅनेजर जोडा',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'तुमच्या टीममध्ये नाव, मोबाइल नंबर आणि तात्पुरता पासवर्ड टाकून तुमचा मॅनेजर जोडा; पहिल्यांदा साइन इन करताना ते स्वतःचा पासवर्ड निवडतात. एका पंपावर एकापेक्षा जास्त मॅनेजर असू शकतात.',
  "Answering a dealer in the Inbox: the Reply helper's drafts, yellow and red marks, changing and sending, the video it suggests and Preview and send, Send a guide video by hand, and the same on WhatsApp with its 24-hour rule":
    'इनबॉक्समध्ये डीलरला उत्तर देणे: Reply helper चे ड्राफ्ट, पिवळ्या आणि लाल खुणा, बदलून पाठवणे, तो सुचवत असलेला व्हिडिओ आणि Preview and send, हाताने Send a guide video, आणि WhatsApp वर तेच, त्याच्या 24 तासांच्या नियमासह',
  'Checking what dealers send: papers, licences and Kavach photos':
    'डीलर काय पाठवतात ते तपासणे: कागदपत्रे, परवाने आणि Kavach फोटो',
  'Credit & DOD — what the service actually does': 'Credit & DOD — ही सेवा प्रत्यक्षात काय करते',
  'For the MDG team: where the number on the report comes from':
    'MDG टीमसाठी: रिपोर्टवरील आकडा कुठून येतो',
  'Running Credit & DOD in the admin portal': 'ॲडमिन पोर्टलमध्ये Credit & DOD चालवणे',
  "From the dealer's Data Vault: generate the Credit & DOD report, check it, and send it to the owners":
    'डीलरच्या Data Vault मधून: Credit & DOD रिपोर्ट तयार करा, तो तपासा आणि मालकांना पाठवा',
  'Typing a day by hand, and a tanker receipt': 'एक दिवस हाताने भरणे, आणि टँकरची पावती',
  'Typing a day into the Shift sheet for an outlet with no portal login, then building the report. Adding a missed tanker, correcting its receipt, and rebuilding the out-of-date reports':
    'पोर्टल लॉगिन नसलेल्या पेट्रोल पंपासाठी Shift sheet मध्ये एक दिवस भरणे, मग रिपोर्ट तयार करणे. राहून गेलेला टँकर जोडणे, त्याची पावती दुरुस्त करणे आणि जुने झालेले रिपोर्ट पुन्हा तयार करणे',
  'Setting up an HPCL pump': 'HPCL पंपाचा सेटअप',
  "An HPCL pump's Standard package: the owner's last inspection report asked for in the chat, Mark received in the Inbox, the inspection's date and time typed into the card, the CRIS figures checked against the paper, Start services, and a watch the team ends":
    'HPCL पंपाचे स्टँडर्ड पॅकेज: चॅटमध्ये मालकाकडे मागितलेला मागील निरीक्षणाचा रिपोर्ट, इनबॉक्समध्ये Mark received, निरीक्षणाची तारीख आणि वेळ कार्डमध्ये टाइप करणे, CRIS चे आकडे कागदाशी जुळवून पाहणे, Start services, आणि टीमने संपवायची निगराणी',
  "Who planners are, the Kavach Shuruaat filter and badge, a planner's page, Closed unpaid (7 days) and the fresh bill when they write again, out of counts and alerts, no phone buzz, a refund question is a ticket, and Switch to Dealer Kavach.":
    'प्लॅनर्स कोण आहेत, Kavach Shuruaat फिल्टर आणि बॅज, प्लॅनरचे पेज, Closed unpaid (7 days) आणि त्यांनी पुन्हा लिहिल्यावर नवे बिल, मोजणी आणि अलर्टमधून बाहेर, फोनवर घंटी नाही, रिफंडचा प्रश्न म्हणजे तिकीट, आणि Switch to Dealer Kavach.',
  'How onboarding works: for the team': 'ऑनबोर्डिंग कसे चालते: टीमसाठी',
  "The registration, the first bill and the start of the services happen by themselves. The team reviews held messages in the watch, records a UPI or bank payment, and takes a stuck dealer's step; Send bill and Start services only when something is stuck":
    'रजिस्ट्रेशन, पहिले बिल आणि सेवा सुरू होणे आपोआप होतात. टीम निगराणीमधील थांबवलेले मेसेज तपासते, UPI किंवा बँक पेमेंट नोंदवते आणि अडलेल्या डीलरचा टप्पा स्वतः करते; Send bill आणि Start services फक्त काही अडले असेल तेव्हा',
  'Sending reports to a dealer: who gets which sheet, and what lands in their chat':
    'डीलरला रिपोर्ट पाठवणे: कोणाला कोणती शीट मिळते, आणि त्यांच्या चॅटमध्ये काय येते',
  "Splitting a DSR's two sheets between owners and the manager (Who gets what, the outlet's rule), sending from the Today board, a corrected report and its old copy, and what each person gets in their chat":
    'DSR च्या दोन शीट मालक आणि मॅनेजर यांच्यात वाटणे (Who gets what, पेट्रोल पंपाचा नियम), Today बोर्डवरून पाठवणे, दुरुस्त केलेला रिपोर्ट आणि त्याची जुनी प्रत, आणि प्रत्येकाला त्यांच्या चॅटमध्ये काय मिळते',
  "The ticket desk: picking up, answering and closing a dealer's ticket":
    'तिकीट डेस्क: डीलरचे तिकीट हाती घेणे, उत्तर देणे आणि बंद करणे',
  "How a dealer's question becomes a ticket, what the Inbox's Tickets tab shows, On it until, what happens when the time runs out, replying and closing. What the dealer sees under the chat name at every step":
    'डीलरचा प्रश्न तिकीट कसा बनतो, इनबॉक्सच्या Tickets टॅबमध्ये काय दिसते, On it until, वेळ संपल्यावर काय होते, उत्तर देणे आणि बंद करणे. प्रत्येक टप्प्यावर डीलरला चॅटच्या नावाखाली काय दिसते',
  "A short tour of the everyday app: the chat list it opens on, your chat with MDG's team, the setup strip, your reports, asking questions, the line under the chat name that shows where your question stands, Settings, and adding a partner as another owner.":
    'रोजच्या ॲपची छोटीशी ओळख: उघडताच दिसणारी चॅटची यादी, MDG टीमसोबतचे तुमचे चॅट, सेटअपची पट्टी, तुमचे रिपोर्ट, प्रश्न विचारणे, चॅटच्या नावाखालील ओळ, जी तुमचा प्रश्न कुठवर पोहोचला ते दाखवते, सेटिंग्ज, आणि भागीदाराला दुसरा मालक म्हणून जोडणे.',
  'Reports and chat basics': 'रिपोर्ट आणि चॅटची मूलभूत माहिती',
  'How to open, zoom and save a report picture in the chat; find an old picture or a word; send a voice note; send photos or a paper with a caption; and read the line under the chat name that shows where your question stands.':
    'चॅटमधील रिपोर्टचे चित्र कसे उघडायचे, मोठे करायचे आणि सेव्ह करायचे; जुने चित्र किंवा शब्द कसा शोधायचा; व्हॉइस नोट कशी पाठवायची; कॅप्शनसह फोटो किंवा कागदपत्र कसे पाठवायचे; आणि तुमचा प्रश्न कुठवर पोहोचला ते दाखवणारी चॅटच्या नावाखालील ओळ कशी वाचायची.',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store वरून इन्स्टॉल करा, ॲपमध्ये तुमचा पंप रजिस्टर करा (नाव, मोबाइल, पासवर्ड, साइटचा प्रकार, SAP कोड, अटी), खाते लगेच उघडले नाही तर काय दिसते, साइन इन करणे, पासवर्ड विसरल्यास कोड, आणि सूचनांना परवानगी देणे.',
  'Send your last inspection report': 'तुमच्या मागील निरीक्षणाचा रिपोर्ट पाठवा',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL पंप: लॉगिननंतर MDG चॅटमध्ये मागील निरीक्षणाचा रिपोर्ट मागते. कोणते पान, तो फोटो किंवा PDF म्हणून कसा पाठवायचा, तो परत आला तर काय करायचे, आणि रिपोर्टनंतरच सेवा का सुरू होतात',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'चॅटमध्ये MDG Kavach च्या कामाचा फोटो मागते: फोटो पाठवा दाबा, स्पष्ट फोटो काढा, MDG टीम तो तपासते आणि काही कमी असल्यास कारणासह परत पाठवते.',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: पेट्रोल पंप सुरू करण्यासाठी मदत',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "पेट्रोल पंप सुरू करायचा विचार आहे? ॲप घेणे, 'मला पेट्रोल पंप सुरू करायचा आहे' निवडणे, छोटा फॉर्म, ₹199 + GST चा मासिक प्लॅन (पेमेंटची माहिती WhatsApp आणि SMS वर), चॅटमध्ये काहीही विचारणे, प्लॅनचे पेज, आणि Dealer Kavach वर जाणे.",
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "पेट्रोल पंप सुरू करायचा विचार आहे? 'मला पेट्रोल पंप सुरू करायचा आहे' निवडणे, छोटा फॉर्म, ₹199 + GST चा मासिक प्लॅन (पेमेंटची माहिती WhatsApp आणि SMS वर), चॅटमध्ये काहीही विचारणे, प्लॅनचे पेज, आणि Dealer Kavach वर जाणे.",
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ॲपमध्ये मालक नोझल मॅनला नाव आणि 6 अंकी PIN देऊन जोडतो; तो पंपाच्या फोनवर साइन इन करतो, किंवा त्याचा स्वतःचा फोन मालकाच्या WhatsApp वर आलेल्या कोडने जोडला जातो, आणि तो काम सोडून गेला की त्याला बंद केले जाते.',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: बिलाचे लेटरहेड, आणि बिल किती वाजेपर्यंतचे',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"पंपाची माहिती" मध्ये दोन लोगो, नावाखालील ओळ आणि बिलांवर छापले जाणारे नंबर भरा, किंवा छापलेल्या लेटरहेडचा फोटो जोडा; "बिल बनवा" मध्ये ते किती वाजेपर्यंतचे असेल ते निवडा.',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: रोजचे काम (भरणी, लाइट, बिले, पेमेंट)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'नोझल मॅनचा दिवस: नाव आणि PIN, ट्रकचा नंबर, हिरवे कार्ड, रुपये लिहिणे, फोटो आणि झाले; लाल आणि पिवळे कार्ड; "आजची माझी भरणी"; मग मालकाचा दिवस: एकूण बाकी, बिले आणि मिळालेले पेमेंट.',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: हिरवे, लाल आणि पिवळे कार्ड, आणि चुकीची भरणी दुरुस्त करणे',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'नोझलवर: हिरवे म्हणजे इंधन भरा; लाल म्हणजे आज विनंती नाही (उधार नाही, रोख चालेल); रुपये उरलेल्या उधारीपेक्षा जास्त झाले तर मॅनेजरचा PIN लागतो. चुकीची भरणी दोन मिनिटांच्या आत "दुरुस्त करा"ने ठीक केली जाते.',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'चुकीचा PIN टाकला तर किती प्रयत्न बाकी आहेत ते दिसते; पाच चुकीचे PIN टाकले तर पंधरा मिनिटांसाठी बंद होते. मालक कर्मचारी मधून PIN बदलतो, तुम्ही तुमचा PIN मेनूमधून बदलता, आणि मुख्य मालक लॉक झाला असेल तर MDG ला फोन करा.',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: तुमच्या स्वतःच्या फोनने पंपात सामील व्हा (कोणते बटन?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'आधीपासून Khata Kavach वर असलेल्या पंपात सामील होणे: "हा फोन पंपात जोडा" दाबा, मुख्य मालकाचा नंबर टाका, कोड त्याच्या WhatsApp वर जातो, मग तुमचे नाव आणि PIN. आणि चुकीचे बटन दाबले गेले तर काय करायचे.',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: मालक बनवा, किंवा मालकपद सोडून मॅनेजर व्हा',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ॲपमध्ये मालक कोणालाही मालक बनवू शकतो, किंवा एखाद्या मालकाला मॅनेजर बनवू शकतो. मुख्य मालक (ज्याने पंप सुरू केला) आधी दुसऱ्या मालकाच्या WhatsApp वर कोड पाठवून ते पद त्याला देतो, मग मालकपद सोडू शकतो. मॅनेजर आणि नोझल मॅन हे करू शकत नाहीत.',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: नवीन माणसाचा फोन जोडा (मालकासाठी)',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'मालकासाठी: मेनूमध्ये फोन उघडा, पहिल्यांदा तुमचा नंबर पक्का करा, नवीन माणसाला WhatsApp वर चार टप्पे पाठवा, कोड फक्त त्यालाच द्या. जोडलेल्या फोनवर "PIN अजून टाकलेला नाही" दिसते, आणि हरवलेला फोन बंद करता येतो.',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: किती बाकी आहे, ते मागणे, बिल बनवणे, पेमेंट नोंदवणे',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"एकूण बाकी" मधून आजचा उधार आणि महिन्याचा हिशेब पहा; ट्रान्सपोर्टरच्या पेजवरून WhatsApp वर मागणी करा; "बिल बनवा"ने नंबर असलेले बिल बनवून पाठवा; "पैसे मिळाले"ने पैसे नोंदवा.',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: पंपाचे बँक खाते (बँक आणि शेवटचे चार अंक)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'सूचना सांगते की पेमेंट झाले; पैसे खात्यात पोहोचले हे बँक पक्के करते. पंपाचे ऑनलाइन पैसे ज्या खात्यात जातात त्या खात्याची बँक निवडा आणि फक्त शेवटचे चार अंक लिहा. पूर्ण खाते नंबर, पासवर्ड, PIN किंवा OTP कधीही नाही.',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: कार्ड मशीन, जेणेकरून कार्डचे पैसे योग्य दिवशी मोजले जातील',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'कार्डचे पैसे दुसऱ्या दिवशी बँकेत एकाच रकमेत येतात; मशीन जोडल्यावर ते योग्य दिवशी मोजले जातात. मशीनचे नाव, कोणाचे मशीन, कोणते खाते. Paytm किंवा PhonePe ची मशीन असेल आणि तिची चावी जोडली असेल तर आणखी काही लागत नाही; इतरांसाठी रात्रीच्या स्लिपचा फोटो लागतो.',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: सकाळचा हिशेब (ऑनलाइन पैसे आणि गल्ल्यातील रोख)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'सेटअपनंतर दर सकाळी: कालचे एकूण ऑनलाइन पैसे आणि गल्ल्यात किती रोख असायला हवी (इंधन विक्री वजा उधार, फ्लीट कार्ड आणि ऑनलाइन). पैसे येण्याचा प्रत्येक मार्ग वेगळा दाखवला जातो; ज्या बँकेची रोजची लिंक नाही ती मागील महिन्याचे स्टेटमेंट 7 तारखेपर्यंत पाठवते.',
  'Khata Kavach Pump: what Online payments is, and is it safe':
    'Khata Kavach Pump: ऑनलाइन पेमेंट म्हणजे काय, आणि ते सुरक्षित आहे का',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'मेनूमधील ऑनलाइन पेमेंट: दर सकाळी कालचे ऑनलाइन पैसे आणि गल्ल्यात किती रोख असायला हवी. ॲप फक्त पाहते: पैसे पाठवणारे कोणतेही बटन नाही, आणि आम्ही बँकेचा पासवर्ड, PIN किंवा OTP कधीही मागत नाही. एकदाच करायचे सेटअप; फक्त पहिला टप्पा गरजेचा आहे.',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: दर सकाळी बँक स्टेटमेंट, आपोआप',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'तुमची बँक जोडता येत असेल तेव्हा हे दिसते: एकदा मंजूर करा आणि स्टेटमेंट दर सकाळी आपोआप येते. "बँक जोडा", तुमचा PIN, मग बँकेच्या स्वतःच्या पेजवर लॉगिन आणि OTP तुम्ही टाकता. काही बँकांना दोन किंवा तीन दिवस लागतात; आम्ही फक्त वाचू शकतो.',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: काउंटरवरील फोनवर पेमेंटच्या सूचना',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'ज्या Android फोनवर PhonePe, Paytm किंवा बँक ॲपच्या पैसे मिळाल्याच्या सूचना येतात त्यावर: "चालू करा", तुमचा PIN, फोनच्या सेटिंग्जमध्ये Khata Kavach Pump चालू करणे, बॅटरीवर कोणताही निर्बंध नाही, आणि एक रुपयाची तपासणी. फक्त पैसे मिळाल्याच्या सूचना वाचल्या जातात.',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: मुख्य मालक कोण, आणि ते पद दुसऱ्याला कसे द्यायचे',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'पंप सुरू करणारी व्यक्ती मुख्य मालक आहे; प्रत्येक नवीन फोनचा कोड त्याच्या WhatsApp वर जातो. इतर मालक त्याला बदलू शकत नाहीत किंवा बंद करू शकत नाहीत. ते दुसऱ्या मालकाला द्यायचे असेल तर: तुमचा PIN, त्याचा नंबर आणि त्याच्या WhatsApp वरचा कोड.',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: सकाळचा दर, आणि सिग्नल नसेल तेव्हा',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'दर सकाळी आजचे दर टाका (किंवा "कालसारखेच"); भरणी करताना रुपये लिहा आणि लिटर ॲप काढते. विचित्र दराबद्दल विचारले जाते. सिग्नल नसेल तर भरणी फोनमध्येच राहते आणि सिग्नल परत आला की जाते.',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: तुमचा पंप सुरू करा (पहिला दिवस)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'पंप मालकाचा पहिला दिवस: ॲपमध्ये तुमचा पंप सुरू करा, WhatsApp कोडने तुमचा नंबर पक्का करा, इंधने निवडा, पंपाची माहिती, पहिला ट्रान्सपोर्टर, एक नोझल मॅन आणि पंपाचा फोन.',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'ज्याचा नंबर आधीपासून Khata Kavach वर आहे अशा व्यक्तीसाठी: "तुमच्या खात्यात साइन इन करा", तुमचा नंबर आणि WhatsApp चा कोड, मग तुमचा PIN. तो विसरलात तर "PIN विसरलात?" त्याच कोडने नवीन PIN बनवते; तुमचे इतर फोन साइन आउट केले जातात.',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'पंपाने WhatsApp वर लिंक पाठवली आहे: ती उघडा, तुमचे नाव लिहा, तुमच्या स्वतःच्या WhatsApp वर आलेल्या कोडने तुमचा मोबाइल पक्का करा (नंबर पंपाने टाकला होता, तुम्ही टाकत नाही), तुमचा PIN बनवा, आणि पंपाच्या अटींवर "मी सहमत आहे" दाबा.',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'होमवर उरलेली उधारी आणि बाकी रक्कम दिसते; “बिले”मध्ये पंपाचे बिल आणि UPI ने पेमेंट करण्याचे बटण आहे; “हिशेब पहा”मध्ये प्रत्येक वेळी इंधन भरल्याची ओळ आहे, आणि एका ओळीत इंधन, लिटर, दर, कधी आणि कोणी इंधन भरले ते दिसते.',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ट्रान्सपोर्टरची आधीची बाकी रक्कम नोंदवा',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ट्रान्सपोर्टर जोडताना “यांच्याकडे आधीपासूनची बाकी रक्कम आहे का?” याला “हो” असे उत्तर द्या आणि कागदी वहीतील बाकी रक्कम लिहा; आधी जोडलेल्या ट्रान्सपोर्टरसाठी यांचे पान → अधिक → जुनी बाकी रक्कम जोडा; ट्रान्सपोर्टर अटी मान्य करण्याआधी ही रक्कम पाहतो.',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ट्रान्सपोर्टरचा मालक सेटिंग्जमध्ये “लोक” उघडतो, मॅनेजर जोडतो आणि WhatsApp वर लिंक पाठवतो (तो स्वतःचा PIN बनवतो), एखाद्याला बंद करतो, आणि “ट्रक”मध्ये अनेक ट्रक नंबर एकाच वेळी पेस्ट करतो.',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'तुमच्या मोबाइलने स्वतः नोंदणी करा: तुमचा नंबर, तुमच्या WhatsApp वरील कोड, तुमचे नाव आणि PIN. पंपाने तुमचा नंबर जोडल्यावर ॲपमध्ये त्याचे नाव दिसते: अटी वाचा आणि “मला मान्य आहे” दाबा.',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ट्रान्सपोर्टरसाठी: पंपाच्या लिंकवरून पहिल्यांदा आत येणे, रोज सकाळी रिक्वेस्ट पाठवणे, “पंपावर पोहोचला” आणि “भरले”, पंपाचे बिल आणि हिशेब, आणि ट्रक जोडणे.',
  "The manager's first day": 'मॅनेजरचा पहिला दिवस',
  "A new manager's first day in Dealer Kavach: sign in with what the owner gave you and choose your own password, the one Manager chat, the reports and photo requests that arrive in it, and Settings.":
    'Dealer Kavach मधील नवीन मॅनेजरचा पहिला दिवस: मालकाने दिलेल्या माहितीसह लॉगिन करा आणि स्वतःचा पासवर्ड निवडा, एकच मॅनेजर चॅट, त्यात येणारे रिपोर्ट आणि फोटोच्या रिक्वेस्ट, आणि सेटिंग्ज.',
  'How to send MDG your papers and licences': 'MDG ला तुमची कागदपत्रे आणि लायसन्स कसे पाठवायचे',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG चॅटमध्ये कागदपत्र मागते: फोटो किंवा PDF पाठवा, आणि कागदपत्राची मुदत संपण्यापूर्वी MDG तुम्हाला आठवण करून देते',
  'Paying your bill: the autopay approval': 'तुमचे बिल भरणे: ऑटोपेची मंजुरी',
  'Payments & receipts: your bills, receipts and GST invoices':
    'पेमेंट आणि पावत्या: तुमची बिले, पावत्या आणि GST इन्व्हॉइस',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ॲपमध्ये तुमची बिले कुठे दिसतात: सेटिंग्जमधील पेमेंट आणि पावत्या (फक्त मालकासाठी), प्रत्येक बिलाची स्थिती, पूर्ण झालेल्या बिलाची पावती, आणि त्याचे GST इन्व्हॉइस उघडणे व डाउनलोड करणे.',
  'A zero is a reading': 'शून्य हे देखील एक रीडिंग आहे',
  'One dead tank gauge can wreck a whole month': 'एक बंद पडलेले टाकीचे गेज पूर्ण महिना बिघडवू शकते',
  'What one litre costs': 'एका लिटरची किंमत',
  'Read missing fuel in rupees, not in litres': 'गायब इंधन लिटरमध्ये नव्हे, रुपयांमध्ये पहा',
  'Sales this month': 'या महिन्याची विक्री',
  'The column that quietly counts the same fuel twice': 'गुपचूप तेच इंधन दोनदा मोजणारा कॉलम',
  'Three books by 10 am': 'सकाळी 10 वाजेपर्यंत तीन रजिस्टर',
  'The cheapest work on the whole board': 'संपूर्ण बोर्डवरील सर्वात स्वस्त काम',
  'Decant a tanker properly': 'टँकर योग्य पद्धतीने उतरवा',
  'The clip, the chain, the dip, the sample, the papers': 'क्लिप, साखळी, डिप, सॅम्पल, कागदपत्रे',
  'Six declarations': 'सहा घोषणापत्रे',
  'Each one on its own clock, and nobody sends a reminder':
    'प्रत्येकाची स्वतःची मुदत, आणि कोणीही आठवण पाठवत नाही',
  'The density on the invoice': 'इन्व्हॉइसवरील घनता',
  'Your proof that what you ordered is what arrived':
    'तुम्ही ऑर्डर केलेले तेच आले, याचा तुमचा पुरावा',
  'Let the tank settle': 'टाकीला स्थिर होऊ द्या',
  'Why a dip taken straight after a decant lies to you':
    'टँकर उतरवल्यानंतर लगेच घेतलेले डिप तुम्हाला खोटे का सांगते',
  'The three-day clock': 'तीन दिवसांची मुदत',
  'Fuel taken on credit, and the day it must be paid back':
    'उधारीवर घेतलेले इंधन, आणि ते परत करावे लागणारा दिवस',
  'Seals and the certificate': 'सील आणि प्रमाणपत्र',
  'Every quantity argument ends at these two pieces of paper':
    'मापाचा प्रत्येक वाद या दोन कागदांवर संपतो',
  'The electrical audit list': 'विजेच्या ऑडिटची यादी',
  'Cheap work that sits on somebody else’s list': 'दुसऱ्या कोणाच्या तरी यादीत असलेले स्वस्त काम',
  'The count starts again': 'मोजणी पुन्हा सुरू होते',
  'The day of an inspection, your old measuring period closes':
    'निरीक्षणाच्या दिवशी तुमचा जुना मोजणीचा कालावधी बंद होतो',
  'Invoice litres, dip litres': 'इन्व्हॉइसचे लिटर, डिपचे लिटर',
  'Both numbers are right, and they never agree': 'दोन्ही आकडे बरोबर आहेत, आणि ते कधीच जुळत नाहीत',
  'What quietly moves money on your oil-company account':
    'तुमच्या ऑइल कंपनीच्या खात्यात गुपचूप पैसे हलवणारी गोष्ट',
  'The quarterly mock drill': 'तिमाही मॉक ड्रिल',
  'One drill, one declaration, and the indent opens': 'एक ड्रिल, एक घोषणापत्र, आणि इंडेंट उघडते',
  'Over and short': 'जास्त आणि कमी',
  'Which way your stock variation runs, and why it matters':
    'तुमचे स्टॉक व्हेरिएशन कोणत्या बाजूला आहे, आणि ते का महत्त्वाचे आहे',
  'Prove it with the slip': 'स्लिपने सिद्ध करा',
  'The rupee counter tells you whether the litre counter was read right':
    'रुपयांचे काउंटर सांगते की लिटरचे काउंटर बरोबर वाचले होते का',
  'When your day closes': 'तुमचा दिवस कधी बंद होतो',
  'A decision you make, not a detail that decides itself':
    'तुम्ही घ्यायचा निर्णय, आपोआप ठरणारा तपशील नव्हे',
  'A value for every job': 'प्रत्येक कामासाठी एक मूल्य',
  'Staff rewards worked out, not guessed at':
    'कर्मचाऱ्यांची बक्षिसे हिशेबाने ठरवलेली, अंदाजाने नव्हे',
  'What the permissible stock variation is actually made of':
    'परवानगी असलेले स्टॉक व्हेरिएशन खरोखर कशापासून बनते',
  'Seven conditions': 'सात अटी',
  'The short list checked before your next load':
    'तुमच्या पुढच्या लोडपूर्वी तपासली जाणारी छोटी यादी',
  'Which day does the tanker belong to?': 'टँकर कोणत्या दिवसाचा आहे?',
  'A night delivery, a morning entry, and the day it counts on':
    'रात्रीची डिलिव्हरी, सकाळची नोंद, आणि ती कोणत्या दिवशी मोजली जाते',
  'The testing litres': 'चाचणीचे लिटर',
  'Through the meter but never sold — and only if it goes back':
    'मीटरमधून गेले पण कधीच विकले नाही — आणि फक्त ते परत टाकले तरच',
  'The wall before the books': 'रजिस्टरच्या आधी भिंत',
  'The papers that must hang, and the sheets that must be filled':
    'जी कागदपत्रे टांगलेली असलीच पाहिजेत, आणि ज्या शीट्स भरल्याच पाहिजेत',
  'The water dip': 'पाण्याचे डिप',
  'The reading everyone takes and nobody reads': 'ते रीडिंग जे प्रत्येकजण घेतो पण कोणीच वाचत नाही',
  'The two-hour window': 'दोन तासांची वेळमर्यादा',
  'The water check, and why it cannot be filled in later':
    'पाण्याची तपासणी, आणि ती नंतर का भरता येत नाही',
  'Adding a warrior': 'योद्धा जोडणे',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'तुमच्या पंपावर काम करणाऱ्या लोकांना (योद्धे) ॲपमध्ये जोडा: नाव लिहा, हवे असल्यास फोन आणि पद लिहा, मग सेव्ह करा',
  'Giving staff points and submitting them': 'कर्मचाऱ्यांना पॉइंट देणे आणि ते सबमिट करणे',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'योद्धा आणि पॉइंटमध्ये: कोणी काम केले आणि काय केले ते निवडा (पॉइंट प्रत्येक ओळीवर लिहिलेले आहेत), ते यादीत जोडा, मग कागदी नोंदीच्या फोटोसह सबमिट करा. सबमिट होताच पॉइंट बोर्डवर जोडले जातात; सबमिट केलेली यादी ॲपमध्ये बदलता येत नाही.',
  'Why we need your login': 'आम्हाला तुमचे लॉगिन का हवे आहे',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'बिलाचा पत्ता सेव्ह होताच चॅटमध्ये येणारा लॉगिन बॉक्स: दोन्ही पोर्टल, SDMS आणि IRAS, यांचा यूझर आयडी आणि पासवर्ड, आणि ते कसे सुरक्षित ठेवले जाते.',
  'The portal login box for BPCL and HPCL pumps': 'BPCL आणि HPCL पंपांसाठी पोर्टल लॉगिन बॉक्स',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'बिलानंतर लगेच चॅटमध्ये येणारा बॉक्स: BPCL पंपासाठी BPCL पोर्टल आणि BROMA/eConnect, HPCL पंपासाठी HPCL पोर्टल; तो भरणे, सेव्ह करणे, आणि पासवर्ड बदलल्यावर काय करायचे.',
  'Settings: profile, password, language and log out':
    'सेटिंग्ज: प्रोफाइल, पासवर्ड, भाषा आणि लॉग आउट',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'सेटिंग्जमध्ये काय आहे आणि ते कसे वापरायचे: तुमचे प्रोफाइल, पासवर्ड बदलणे, भाषा बदलणे, सूचनांची ओळ (चालू, बंद, अजून चालू नाही), एकापेक्षा जास्त पंप असतील तर पंप बदलणे, आणि लॉग आउट करणे.',
  'Your setup, step by step': 'तुमचे सेटअप, टप्प्याटप्प्याने',
  'Credit & DOD: how much to deposit, and by when':
    'क्रेडिट आणि DOD: किती जमा करायचे, आणि कधीपर्यंत',
  'How much to deposit with IndianOil and by when, and how to read the card.':
    'IndianOil कडे किती जमा करायचे आणि कधीपर्यंत, आणि कार्ड कसे वाचायचे.',
  'Daily Sales Report (DSR)': 'रोजचा विक्री रिपोर्ट (DSR)',
  'The two daily sheets (sales, and the stock check), and what comes with them.':
    'रोजच्या दोन शीट (विक्री आणि स्टॉकची तपासणी), आणि त्यांच्यासोबत काय येते.',
  'Fuel orders from the chat': 'चॅटमधून इंधन ऑर्डर',
  'Order and cancel a tanker load in the chat itself — and nothing is placed until you say yes.':
    'चॅटमध्येच टँकर लोड ऑर्डर करा आणि रद्द करा — आणि तुम्ही हो म्हणेपर्यंत कोणतीही ऑर्डर दिली जात नाही.',
  'Load planner': 'लोड प्लॅनर',
  'When to order the next tanker, planned a few days ahead: the card that comes in your chat and how to read it.':
    'पुढचा टँकर कधी मागवायचा, काही दिवस आधी आखलेले: तुमच्या चॅटमध्ये येणारे कार्ड आणि ते कसे वाचायचे.',
  'Stock in your tanks': 'तुमच्या टाक्यांमधील स्टॉक',
  "Ask in the chat how much stock there is: each tank's fuel, the water under it, a fuel's total and the time of the reading, on one card.":
    'चॅटमध्ये विचारा, स्टॉक किती आहे: प्रत्येक टाकीतील इंधन, त्याखालील पाणी, एका इंधनाचा एकूण स्टॉक आणि रीडिंगची वेळ, एका कार्डवर.',
  'RO supply status': 'RO सप्लायची स्थिती',
  'Whether supply to the pump is open, and what to do if it stops: the card that comes in your chat and how to read it.':
    'पेट्रोल पंपाला सप्लाय सुरू आहे की नाही, आणि थांबला तर काय करायचे: तुमच्या चॅटमध्ये येणारे कार्ड आणि ते कसे वाचायचे.',
  'Tank water checks': 'टाकीतील पाण्याची तपासणी',
  "MDG's team keeps your tank water checks up on time, and you can ask in the chat how many are recorded":
    'MDG टीम तुमच्या टाकीतील पाण्याच्या तपासण्या वेळेवर अपडेट ठेवते, आणि किती नोंदवल्या गेल्या हे तुम्ही चॅटमध्ये विचारू शकता',
  'Reading your stock variation sheet': 'तुमची स्टॉक व्हेरिएशन शीट वाचणे',
  'How to read the stock variation sheet in your chat: each product\'s colour, the variation, the permitted band and the "what to do" block, and what to do when it says over the limit.':
    'तुमच्या चॅटमधील स्टॉक व्हेरिएशन शीट कशी वाचायची: प्रत्येक प्रॉडक्टचा रंग, व्हेरिएशन, परवानगी असलेली मर्यादा आणि "काय करायचे" हा भाग, आणि मर्यादेबाहेर असे आले तर काय करायचे.',
  'What MDG does for your pump': 'MDG तुमच्या पेट्रोल पंपासाठी काय करते',
  "In one chat, MDG's team does the pump's daily work: the sales report and stock check, what to deposit and by when, water checks, density, tanker planning, supply, inspections, papers and Kavach, shown with sample work":
    'एका चॅटमध्ये MDG टीम पेट्रोल पंपाचे रोजचे काम करते: विक्री रिपोर्ट आणि स्टॉक तपासणी, किती जमा करायचे आणि कधीपर्यंत, पाण्याची तपासणी, घनता, टँकरचे नियोजन, सप्लाय, निरीक्षणे, कागदपत्रे आणि Kavach, नमुना कामासह दाखवलेले',
  "What's new in the app": 'ॲपमध्ये नवीन काय आहे',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ॲप आता आजच्या पानावर उघडते: तुमचे काम, लक्ष द्यायचे, आज तुमचा पेट्रोल पंप. चॅटमध्ये रिपोर्टचे बटण जे रिपोर्ट ॲपमध्येच उघडते, शेअर आणि बंद, आणि खाली तीन टॅब: आज, चॅट, रिपोर्ट.',
  'The letterhead for the letter of authorization': 'अधिकारपत्रासाठी लेटरहेड',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'प्रत्येक वर्क परमिटसोबत येणारे अधिकारपत्र MDG लिहिते आणि जमा करते; तुम्ही काहीही सही करत नाही. पहिल्यांदा लेटरहेड निवडा: तुमच्या स्वतःच्या कोऱ्या कागदाचा फोटो, किंवा MDG चे स्वतःचे. तुम्ही एकदाच निवडता.',
  'Density register page': 'घनता रजिस्टरचे पान',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'त्या दिवसाच्या घनता रजिस्टरच्या पानाचा एक सरळ फोटो, ज्यात तारीख आणि प्रत्येक ओळ वाचता येईल.',
  'Send this register page?': 'रजिस्टरचे हे पान पाठवायचे का?',
  'Fire NOC': 'फायर NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'फायर NOC ची सर्व पाने, कोणत्या तारखेपर्यंत वैध आहे ती तारीख स्पष्ट वाचता येईल अशी.',
  'Send your fire NOC?': 'तुमचे फायर NOC पाठवायचे का?',
  'A document MDG asked for': 'MDG ने मागितलेले कागदपत्र',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG ने सांगितलेल्या कागदपत्राचा संपूर्ण फोटो काढा, सरळ आणि चांगल्या प्रकाशात.',
  'Send this document?': 'हे कागदपत्र पाठवायचे का?',
  'Explosive (PESO) licence': 'स्फोटक (PESO) लायसन्स',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO लायसन्सची सर्व पाने, लायसन्स ज्या तारखेपर्यंत चालू आहे ती तारीख स्पष्ट वाचता येईल अशी.',
  'Send your explosive licence?': 'तुमचे स्फोटक लायसन्स पाठवायचे का?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'संपूर्ण ट्रेड लायसन्स, ज्या तारखेपर्यंत चालू आहे ती तारीख स्पष्ट वाचता येईल असे.',
  'Send your trade licence?': 'तुमचे ट्रेड लायसन्स पाठवायचे का?',
  'Weights & Measures licence': 'वजन-माप लायसन्स',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'संपूर्ण वजन-माप लायसन्स, ज्या तारखेपर्यंत वैध आहे ती तारीख स्पष्ट वाचता येईल असे.',
  'Send your Weights & Measures licence?': 'तुमचे वजन-माप लायसन्स पाठवायचे का?',
  'Signed calibration claim letter': 'सही केलेले कॅलिब्रेशन क्लेम पत्र',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG ने पाठवलेले, प्रिंट काढलेले, मालकाने सही करून शिक्का मारलेले पत्र — संपूर्ण पान, स्पष्ट वाचता येईल असे.',
  'Send the signed letter?': 'सही केलेले पत्र पाठवायचे का?',
  "Update today's DSR (before 10 am)": 'आजचा DSR अपडेट करा (सकाळी 10 वाजण्यापूर्वी)',
  'Update density book (before 10 am)': 'घनता बुक अपडेट करा (सकाळी 10 वाजण्यापूर्वी)',
  'Update stock board (by 10 am)': 'स्टॉक बोर्ड अपडेट करा (सकाळी 10 वाजेपर्यंत)',
  'Fill toilet inspection sheet': 'शौचालय निरीक्षण शीट भरा',
  'Fill bathroom display sheet outside': 'बाहेर लावायची बाथरूम शीट भरा',
  'Display PESO licence number': 'PESO लायसन्स नंबर लावा',
  'Display emergency number outside': 'इमर्जन्सी नंबर बाहेर लावा',
  'Keep first-aid box stocked': 'फर्स्ट एड बॉक्स भरलेला ठेवा',
  'Keep complaint book ready': 'तक्रार बुक तयार ठेवा',
  'Keep stock variation within limit': 'स्टॉक व्हेरिएशन मर्यादेत ठेवा',
  'Keep DTO trade licence valid': 'DTO ट्रेड लायसन्स वैध ठेवा',
  'Keep weights & measures certificate valid': 'वजन-माप प्रमाणपत्र वैध ठेवा',
  'Upload TDS certificate to IOCL portal': 'IOCL पोर्टलवर TDS प्रमाणपत्र अपलोड करा',
  'File subsidy & claim in SDMS': 'SDMS मध्ये सबसिडी आणि क्लेम भरा',
  'Service the air compressor': 'एअर कॉम्प्रेसरची सर्व्हिस करून घ्या',
  'Clean the underground tank chamber': 'अंडरग्राउंड टाकीचा चेंबर साफ करा',
  'Clean the water cooler area': 'वॉटर कूलरचा परिसर साफ करा',
  'Clean the solar panels': 'सोलर पॅनेल साफ करा',
  'Display Servo neatly on island': 'आयलंडवर Servo नीटनेटके मांडा',
  'Register equipment complaint': 'उपकरणाची तक्रार नोंदवा',
  'Store product samples correctly': 'प्रॉडक्ट सॅम्पल योग्य प्रकारे ठेवा',
  'Do tanker decantation & paperwork': 'टँकर खाली करा आणि कागदपत्रांचे काम करा',
  'Fill mock drill on web portal': 'वेब पोर्टलवर मॉक ड्रिल भरा',
  'Complete safety declaration in SDMS': 'SDMS मध्ये सुरक्षा घोषणा पूर्ण करा',
  'Declare minimum wages in SDMS': 'SDMS मध्ये किमान वेतन घोषित करा',
  'Declare cleanliness in SDMS': 'SDMS मध्ये स्वच्छता घोषित करा',
  'Fill staff evaluation in SDMS': 'SDMS मध्ये कर्मचारी मूल्यमापन भरा',
  'Keep RO matching PESO map': 'RO PESO नकाशाप्रमाणे ठेवा',
  'Renew NH/SH road NOC': 'NH/SH रोड NOC चे नूतनीकरण करा',
  'Keep hydrometer/thermometer calibrated': 'हायड्रोमीटर/थर्मामीटर कॅलिब्रेट केलेले ठेवा',
  'Keep insurance renewed': 'विम्याचे नूतनीकरण करून ठेवा',
  'Keep MDG copy at the RO': 'MDG ची कॉपी RO मध्ये ठेवा',
  'Number the earthing pits': 'अर्थिंग पिटांवर नंबर टाका',
  'Give all staff ID cards': 'सर्व कर्मचाऱ्यांना आयडी कार्ड द्या',
  'Keep staff photos on file': 'कर्मचाऱ्यांचे फोटो फाइलमध्ये ठेवा',
  'File DAR in SDMS': 'SDMS मध्ये DAR भरा',
  'Display trade licence copy': 'ट्रेड लायसन्सची प्रत लावा',
  'Display GST certificate copy': 'GST प्रमाणपत्राची प्रत लावा',
  'Display weights & measures copy': 'वजन आणि मापे प्रमाणपत्राची प्रत लावा',
  'Make work permit in SDMS': 'SDMS मध्ये वर्क परमिट तयार करा',
  'Keep quality & quantity kit ready': 'गुणवत्ता आणि मात्रा किट तयार ठेवा',
  'Display safety signage': 'सुरक्षेचे फलक लावा',
  'Keep crocodile clips & bucket ready': 'क्रोकोडाइल क्लिप आणि बादली तयार ठेवा',
  'Keep tanker crocodile clips ready': 'टँकरच्या क्रोकोडाइल क्लिप तयार ठेवा',
  'Clean the sales building and driveway': 'सेल्स बिल्डिंग आणि ड्राइव्हवे स्वच्छ करा',
  'Clean sales building & driveway': 'सेल्स बिल्डिंग व ड्राइव्हवे स्वच्छ करा',
  'Clean the DU island': 'DU आयलंड स्वच्छ करा',
  'Clean DU island': 'DU आयलंड स्वच्छ करा',
  'Maintain the air machine': 'हवेच्या मशीनची देखभाल करा',
  'Maintain air machine': 'हवेच्या मशीनची देखभाल करा',
  'Give air service to a customer': 'ग्राहकाला हवा भरण्याची सेवा द्या',
  'Give air to a vehicle': 'वाहनात हवा भरा',
  'Clean the men’s and women’s toilets': 'पुरुषांचे आणि महिलांचे शौचालय स्वच्छ करा',
  'Clean the toilets': 'शौचालये स्वच्छ करा',
  'Clean underground tank chamber': 'जमिनीखालील टाकीचा चेंबर स्वच्छ करा',
  'Clean the water cooler outside and its surroundings':
    'वॉटर कूलर बाहेरून आणि आजूबाजूचा परिसर स्वच्छ करा',
  'Clean water cooler (outside)': 'वॉटर कूलर स्वच्छ करा (बाहेरून)',
  'Clean the water cooler from inside': 'वॉटर कूलर आतून स्वच्छ करा',
  'Clean water cooler (inside)': 'वॉटर कूलर स्वच्छ करा (आतून)',
  'Clean solar panels': 'सोलर पॅनल स्वच्छ करा',
  'Stay in proper uniform on the premises during duty hours':
    'ड्युटीच्या वेळेत पेट्रोल पंपाच्या परिसरात योग्य गणवेशात राहा',
  'Proper uniform on duty': 'ड्युटीवर योग्य गणवेश',
  'Clean the CCTV cameras': 'CCTV कॅमेरे स्वच्छ करा',
  'Clean CCTV cameras': 'CCTV कॅमेरे स्वच्छ करा',
  'Clean the electric panel': 'इलेक्ट्रिक पॅनल स्वच्छ करा',
  'Clean electric panel': 'इलेक्ट्रिक पॅनल स्वच्छ करा',
  'Clean and maintain all automation-related equipment':
    'ऑटोमेशनशी संबंधित सर्व उपकरणे स्वच्छ करा आणि त्यांची देखभाल करा',
  'Clean & maintain automation equipment': 'ऑटोमेशन उपकरणे स्वच्छ करा व त्यांची देखभाल करा',
  'Clean the inverter': 'इन्व्हर्टर स्वच्छ करा',
  'Clean inverter': 'इन्व्हर्टर स्वच्छ करा',
  'Clean and maintain the DU': 'DU स्वच्छ करा आणि त्याची देखभाल करा',
  'Clean & maintain DU': 'DU स्वच्छ करा व त्याची देखभाल करा',
  'Maintain the green area — watering, weeding, trimming plants':
    'हिरवळीच्या भागाची देखभाल करा — झाडांना पाणी देणे, तण काढणे, झाडे छाटणे',
  'Maintain green area': 'हिरवळीच्या भागाची देखभाल करा',
  'Fix a technical problem in a tap, motor or flush':
    'नळ, मोटर किंवा फ्लशमधील तांत्रिक समस्या दुरुस्त करा',
  'Fix tap / motor / flush issue': 'नळ / मोटर / फ्लश समस्या दुरुस्त करा',
  'Any other cleaning-related work beyond the above':
    'वरील कामांव्यतिरिक्त स्वच्छतेशी संबंधित इतर कोणतेही काम',
  'Other cleaning work': 'स्वच्छतेशी संबंधित इतर काम',
  'Check the seals of all DUs': 'सर्व DU चे सील तपासा',
  'Check all DU seals': 'सर्व DU चे सील तपासा',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU मधील समस्या/देखभाल हाताळा — पावसापासून बचाव, नोझल/होज बदलणे, तेल गळती दुरुस्त करणे, फिल्टर स्वच्छ करणे इत्यादी.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU देखभाल (नोझल / होज / गळती / फिल्टर)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'नोझलमधून ₹1000 चे HSD & XTRA GREEN विका',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN विका',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'नोझलमधून ₹1000 चे MS & XP-95 विका',
  'Clean the generator inside and out and add diesel':
    'जनरेटर आतून आणि बाहेरून स्वच्छ करा आणि डिझेल भरा',
  'Clean generator & add diesel': 'जनरेटर स्वच्छ करा व डिझेल भरा',
  'Turn electric switches off and on daily': 'रोज इलेक्ट्रिक स्विच बंद आणि चालू करा',
  'Daily electric switch on/off': 'रोज इलेक्ट्रिक स्विच चालू/बंद',
  'Check and fill the battery water': 'बॅटरीचे पाणी तपासा आणि भरा',
  'Check & fill battery water': 'बॅटरीचे पाणी तपासा व भरा',
  'Do proper marshaling': 'योग्य मार्शलिंग करा',
  'Proper marshaling': 'योग्य मार्शलिंग',
  'Welcome a guest properly': 'पाहुण्याचे योग्य प्रकारे स्वागत करा',
  'Welcome a guest': 'पाहुण्याचे स्वागत करा',
  'Inform the dealer and MDG Services in an emergency':
    'आपत्कालीन परिस्थितीत डीलर आणि MDG Services ला कळवा',
  'Report an emergency': 'आपत्कालीन परिस्थितीबद्दल कळवा',
  'Draw oil directly from the tanker lorry into the drum': 'टँकर लॉरीमधून थेट ड्रममध्ये तेल काढा',
  'Tanker → drum oil transfer': 'टँकर → ड्रम तेल काढणे',
  'Accompany the freight oil with the tanker': 'मालवाहतुकीच्या तेलासह टँकरसोबत जा',
  'Accompany freight oil tanker': 'मालवाहतुकीच्या तेलाच्या टँकरसोबत जा',
  'Do a transaction on the swiping machine': 'स्वाइपिंग मशीनवर व्यवहार करा',
  'Swiping-machine transaction': 'स्वाइपिंग मशीन व्यवहार',
  'Any other DU-related work beyond the above':
    'वरील कामांव्यतिरिक्त DU शी संबंधित इतर कोणतेही काम',
  'Other DU work': 'DU शी संबंधित इतर काम',
  'Fill the DSR book': 'DSR बुक भरा',
  'Fill DSR book': 'DSR बुक भरा',
  'Fill the density book': 'घनता बुक भरा',
  'Fill density book': 'घनता बुक भरा',
  'Fill the toilet inspection sheet': 'टॉयलेट निरीक्षण शीट भरा',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'अकाउंट बुक लिहा (क्रेडिट आणि डेबिट, ल्युब्रिकंट, डिजिटल पेमेंट इत्यादी)',
  'Write account book': 'अकाउंट बुक लिहा',
  'Keep the stock board updated': 'स्टॉक बोर्ड अपडेट ठेवा',
  'Update stock board': 'स्टॉक बोर्ड अपडेट करा',
  'Deposit cash in the bank': 'बँकेत रोख रक्कम जमा करा',
  'Deposit cash in bank': 'बँकेत रोख रक्कम जमा करा',
  'Fill the sampling box (complete task)': 'सॅम्पलिंग बॉक्स भरा (पूर्ण काम)',
  'Fill sampling box': 'सॅम्पलिंग बॉक्स भरा',
  'Empty and refill the tanker lorry in Automation':
    'ऑटोमेशनमध्ये टँकर लॉरी रिकामी करा आणि पुन्हा भरा',
  'Automation: empty & refill tanker': 'ऑटोमेशन: टँकर रिकामा करा आणि पुन्हा भरा',
  'Do testing in Automation': 'ऑटोमेशनमध्ये टेस्टिंग करा',
  'Automation testing': 'ऑटोमेशन टेस्टिंग',
  'Help when the price does not change in Automation (after dealer approval)':
    'ऑटोमेशनमध्ये किंमत बदलत नसेल तर मदत करा (डीलरच्या मंजुरीनंतर)',
  'Help with Automation price change': 'ऑटोमेशनमध्ये किंमत बदलण्यात मदत करा',
  'Help with any problem in Automation (after dealer approval)':
    'ऑटोमेशनमध्ये कोणतीही समस्या आली तर मदत करा (डीलरच्या मंजुरीनंतर)',
  'Help with an Automation issue': 'ऑटोमेशनच्या समस्येत मदत करा',
  'Take a manual dip of the underground tank along with the water dip':
    'भूमिगत टाकीचा वॉटर डिपसह मॅन्युअल डिप घ्या',
  'Manual dip + water dip of tank': 'टाकीचा मॅन्युअल डिप + वॉटर डिप',
  'Report an emergency (major)': 'आपत्कालीन स्थिती कळवा (मोठी)',
  'Do all the paperwork for the tanker lorry': 'टँकर लॉरीचे सर्व कागदपत्रांचे काम करा',
  'Tanker paperwork': 'टँकरचे कागदपत्रांचे काम',
  'Take the density of the tanker lorry': 'टँकर लॉरीची घनता घ्या',
  'Take tanker density': 'टँकरची घनता घ्या',
  'Any other office-related work beyond the above':
    'वरील कामांव्यतिरिक्त ऑफिसशी संबंधित इतर कोणतेही काम',
  'Other office work': 'ऑफिसचे इतर काम',
  'Do the customer-attendant accounting (24-hour point)':
    'कस्टमर अटेंडंटचा हिशेब करा (24 तासांचा पॉइंट)',
  'Customer-attendant accounting': 'कस्टमर अटेंडंटचा हिशेब',
  'Shake out the tanker lorry when empty': 'टँकर लॉरी रिकामी झाल्यावर झटकून घ्या',
  'Shake out empty tanker': 'रिकामा टँकर झटकून घ्या',
  'Take the tanker lorry dip (checking water dip too)': 'टँकर लॉरीचा डिप घ्या (वॉटर डिपही तपासा)',
  'Take tanker dip (water + product)': 'टँकरचा डिप घ्या (वॉटर + प्रोडक्ट)',
  'Do the safety check of the tanker lorry': 'टँकर लॉरीची सुरक्षा तपासणी करा',
  'Tanker safety check': 'टँकर सुरक्षा तपासणी',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'टँकर लॉरी रिकामी करताना क्रोकोडाइल क्लिप लावा आणि आवरून ठेवा',
  'Crocodile clip on/off (tanker)': 'क्रोकोडाइल क्लिप लावा/काढा (टँकर)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'टँकर लॉरी रिकामी करताना फेन्सिंग चेन लावा आणि आवरून ठेवा',
  'Fencing chain on/off (tanker)': 'फेन्सिंग चेन लावा/काढा (टँकर)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'टँकर लॉरीचे ई-लॉक उघडण्यात समस्या आल्यास मदत करा',
  'Help open tanker e-lock': 'टँकरचे ई-लॉक उघडण्यात मदत करा',
  'Do any paint-related work inside the petrol pump':
    'पेट्रोल पंपाच्या आत रंगकामाशी संबंधित कोणतेही काम करा',
  'Paint work in the pump': 'पंपामध्ये रंगकाम',
  'Park vehicles properly inside the petrol pump':
    'पेट्रोल पंपाच्या आत गाड्या व्यवस्थित पार्क करवून घ्या',
  'Park vehicles properly': 'गाड्या व्यवस्थित पार्क करवून घ्या',
  'Do electric work': 'इलेक्ट्रिकचे काम करा',
  'Electric work': 'इलेक्ट्रिकचे काम',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'सर्व क्रेडिट ग्राहकांना त्यांच्या क्रेडिटची स्थिती कळवा (SMS, WhatsApp किंवा कॉलद्वारे)',
  'Inform credit customer of balance': 'क्रेडिट ग्राहकाला बाकी रक्कम कळवा',
  'Add a new customer': 'नवीन ग्राहक जोडा',
  'Make the morning breakfast': 'सकाळचा नाश्ता बनवा',
  'Make morning breakfast': 'सकाळचा नाश्ता बनवा',
  'Help make the roti for breakfast': 'नाश्त्यासाठी पोळी बनवण्यात मदत करा',
  'Help make breakfast roti': 'नाश्त्याच्या पोळीत मदत करा',
  'Make the afternoon meal (lunch)': 'दुपारचे जेवण (लंच) बनवा',
  'Make lunch': 'दुपारचे जेवण बनवा',
  'Make the night meal (dinner)': 'रात्रीचे जेवण (डिनर) बनवा',
  'Make dinner': 'रात्रीचे जेवण बनवा',
  'Help make the roti at night': 'रात्रीची पोळी बनवण्यात मदत करा',
  'Help make dinner roti': 'रात्रीच्या पोळीत मदत करा',
  'Wash the kitchen utensils': 'किचनची भांडी धुवा',
  'Wash kitchen utensils': 'किचनची भांडी धुवा',
  'Wash the guest utensils': 'पाहुण्यांची भांडी धुवा',
  'Wash guest utensils': 'पाहुण्यांची भांडी धुवा',
  'Bring the kitchen supplies from the market': 'बाजारातून किचनचे सामान आणा',
  'Bring kitchen supplies': 'किचनचे सामान आणा',
  'Drive the vehicle to the refinery, bring the load and return':
    'गाडी चालवून रिफायनरीला जा, लोड घेऊन परत या',
  'Drive to refinery for load': 'लोडसाठी गाडी चालवून रिफायनरीला जा',
  'Accompany the tanker to the refinery for the load and return':
    'टँकरसोबत रिफायनरीला जा, लोड घेऊन परत या',
  'Accompany tanker for refinery load': 'रिफायनरीच्या लोडसाठी टँकरसोबत जा',
  'Help when the vehicle breaks down': 'गाडीत बिघाड झाल्यास मदत करा',
  'Help with a vehicle breakdown': 'गाडीतील बिघाडात मदत करा',
  'Do some work on the vehicle to keep it from breaking down':
    'गाडीत बिघाड होऊ नये म्हणून गाडीवर काही काम करा',
  'Preventive work on the vehicle': 'गाडीवर प्रतिबंधात्मक काम',
  'Sell oil at the petrol pump from the mobile dispenser':
    'पेट्रोल पंपावर मोबाइल डिस्पेन्सरमधून तेल विका',
  'Sell oil from mobile dispenser': 'मोबाइल डिस्पेन्सरमधून तेलाची विक्री करणे',
  'Help when the mobile dispenser has any kind of fault':
    'मोबाइल डिस्पेन्सरमध्ये कोणताही बिघाड झाल्यास मदत करणे',
  'Help with a mobile dispenser fault': 'मोबाइल डिस्पेन्सरच्या बिघाडात मदत करणे',
  'Load oil into the mobile dispenser': 'मोबाइल डिस्पेन्सरमध्ये तेल भरणे',
  'Load oil into mobile dispenser': 'मोबाइल डिस्पेन्सरमध्ये तेल भरणे',
  'Update the mobile dispenser accounts': 'मोबाइल डिस्पेन्सरचा हिशेब अपडेट करणे',
  'Update mobile dispenser accounts': 'मोबाइल डिस्पेन्सरचा हिशेब अपडेट करणे',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'मोबाइल डिस्पेन्सरचे टोटलायझर रीडिंग WhatsApp वर पाठवणे',
  'Share totalizer reading on WhatsApp': 'टोटलायझर रीडिंग WhatsApp वर पाठवणे',
  "Clean the mobile dispenser's filter": 'मोबाइल डिस्पेन्सरचा फिल्टर साफ करणे',
  'Clean mobile dispenser filter': 'मोबाइल डिस्पेन्सरचा फिल्टर साफ करणे',
  'Go to another place and deliver oil from the mobile dispenser':
    'दुसऱ्या ठिकाणी जाऊन मोबाइल डिस्पेन्सरमधून तेलाची डिलिव्हरी करणे',
  'Deliver oil off-site by mobile dispenser': 'मोबाइल डिस्पेन्सरने पंपाबाहेर तेलाची डिलिव्हरी करणे',
  'STOCK VARIATION': 'स्टॉक तफावत',
  'Stock check — what to do': 'स्टॉक तपासणी — काय करायचे',
  'DAILY SALES REPORT': 'दैनिक विक्री रिपोर्ट',
  'Yesterday and today': 'काल आणि आजचा हिशोब',
  'CURRENT DATE AND TIME': 'तारीख व वेळ',
  'BUSINESS DATE': 'रिपोर्टची तारीख',
  'The evaporation allowance applies to a shortage only':
    'बाष्पीभवनाची परवानगी असलेली मर्यादा फक्त तुटीला लागू होते',
  'Stock is fine': 'स्टॉक बरोबर आहे',
  'WITHIN PERMISSIBLE LIMIT': 'मान्य मर्यादेत',
  'Stock is short beyond the limit': 'स्टॉक मर्यादेबाहेर कमी आहे',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'मर्यादेपेक्षा जास्त तूट',
  'Stock is over beyond the limit': 'स्टॉक मर्यादेबाहेर जास्त आहे',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'मर्यादेपेक्षा जास्त वाढ',
  'EXPLANATION WILL BE CALLED FOR': 'स्पष्टीकरण मागितले जाईल',
  'SALES CAN BE STOPPED IMMEDIATELY': 'विक्री त्वरित थांबू शकते',
  'WHAT TO DO': 'काय करावे',
  VARIATION: 'तफावत',
  'Difference between stock and sales': 'स्टॉक आणि विक्रीतील फरक',
  'PERMISSIBLE VARIATION': 'मान्य तफावत',
  'The allowed band': 'मान्य मर्यादा',
  'VARIATION NOT WITHIN LIMIT': 'तफावत मर्यादेत नाही',
  'How far outside the band': 'मर्यादेबाहेर किती',
  TODAY: 'आज',
  '— today’s sales close on tomorrow’s reading': '— आजची विक्री उद्याच्या रीडिंगवर बंद होईल',
  'receipt entered by hand': 'पावती हाताने भरली',
  'no receipt on the portal; read from the rise in the tank dip':
    'पोर्टलवर पावती नव्हती; टाकीच्या डिपमधील वाढीवरून मोजली',
  'a row with one dip predates per-tank readings':
    'एकच डिप असलेली ओळ टाकीनिहाय रीडिंगच्या आधीची आहे',
  DATE: 'तारीख',
  DIP: 'डिप',
  'WATER<br/>DIP': 'पाणी<br/>डिप',
  STOCK: 'स्टॉक',
  'OPENING<br/>STOCK': 'सुरुवातीचा<br/>स्टॉक',
  RECEIPT: 'आवक',
  'TOTAL<br/>STOCK': 'एकूण<br/>स्टॉक',
  'OPENING METRE READING': 'सुरुवातीचे मीटर रीडिंग',
  TESTING: 'टेस्टिंग',
  SALES: 'विक्री',
  'CUMULATIVE<br/>SALES': 'एकूण<br/>विक्री',
  'this month': 'या महिन्यात',
  REMARKS: 'शेरा',
  'PRODUCT : {1}': 'उत्पादन : {1}',
  '{0} of tank stock ({1} L)': 'टाकीतील स्टॉकच्या {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'विक्रीवरील बाष्पीभवन व हाताळणी {0} ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'मार्गदर्शक {0} — टाकीतील स्टॉकच्या {1} अधिक विक्रीवर बाष्पीभवन/हाताळणीसाठी परवानगी असलेली मर्यादा',
  'MDG GUIDELINE {0}': 'MDG मार्गदर्शक {0}',
  'No action needed — stock is within the allowed limit':
    'कारवाईची गरज नाही — स्टॉक मान्य मर्यादेत आहे',
  'Top up ≈ {1} L from the DU into the underground tank': 'DU मधून भूमिगत टाकीत ≈ {1} L भरा',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'पुढच्या डिकँटपूर्वी ≈ {1} L चा हिशेब द्या (टेस्टिंग दाखवा / काढून घ्या)',
  'Total receipt from {0}': '{0} कडून एकूण आवक',
  'Total test from {0}': '{0} पासून एकूण टेस्ट',
  'SOLD {0}': 'विक्री {0}',
  SOLD: 'विक्री',
  'STOCK IN TANKS NOW': 'टाक्यांमधील सध्याचा स्टॉक',
  'STOCK IN TANK NOW': 'टाकीतील सध्याचा स्टॉक',
  'RECEIVED {0}': 'मिळाले {0}',
  RECEIVED: 'मिळाले',
  '+ sales before {0}': '+ {0} पूर्वीची विक्री',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'या महिन्याची एकूण बेरीज {0} पासून मोजली जाते; त्याआधीची विक्री त्यात नाही. तुमचा स्वतःचा आकडा चॅटमध्ये पाठवा, म्हणजे पूर्ण एकूण दिसेल.',
  'CREDIT & DOD MONITORING': 'क्रेडिट आणि DOD देखरेख',
  'Your daily credit statement': 'तुमचे रोजचे क्रेडिट विवरण',
  'ADVANCE WITH INDIAN OIL': 'इंडियन ऑइलकडे ॲडव्हान्स',
  'Your money held in your Indian Oil account': 'तुमच्या Indian Oil खात्यातील तुमचे पैसे',
  'NOTHING DUE': 'बाकी रक्कम नाही',
  'Your account is settled — nothing to deposit': 'तुमचा हिशेब चुकता आहे — काहीही जमा करायचे नाही',
  'PAST DEADLINE': 'तारीख उलटून गेली',
  'The amount whose deposit date has passed': 'जमा करण्याची तारीख उलटून गेलेली रक्कम',
  'OVERDUE AMOUNT': 'थकबाकी रक्कम',
  'DUE AMOUNT': 'जमा करायची रक्कम',
  'To deposit in your Indian Oil account': 'तुमच्या Indian Oil खात्यात जमा करायची',
  'DUE AMOUNT below is only part of this': 'खालील जमा करायची रक्कम ही यातील फक्त एक भाग आहे',
  'DUE DATE': 'अंतिम तारीख',
  'DEADLINE WAS': 'शेवटची तारीख होती',
  None: 'काहीही नाही',
  'Nothing to pay': 'काही बाकी नाही',
  'Last date to deposit': 'जमा करण्याची अंतिम तारीख',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'क्रेडिट लॉक — रिव्ह्यू तारीख उलटली',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'क्रेडिट बंद आहे — प्रत्येक खरेदीचे पैसे आधीच द्यावे लागतील (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'मर्यादेचा आढावा घेऊन खाते पुन्हा सुरू करण्यासाठी तुमच्या सेल्स ऑफिसरशी संपर्क साधा.',
  'YOUR LIMIT': 'तुमची मर्यादा',
  'CURRENT LIMIT': 'सध्याची मर्यादा',
  'The limit set for you': 'तुमच्यासाठी ठरवलेली मर्यादा',
  'AVAILED LIMIT': 'वापरलेली मर्यादा',
  'Used so far': 'आतापर्यंत वापरलेली रक्कम',
  'AVAILABLE LIMIT': 'उपलब्ध मर्यादा',
  'Still free to use': 'वापरासाठी उरलेली रक्कम',
  'This remaining amount cannot be used while the review is lapsed':
    'रिव्ह्यू लॅप्स असताना ही उरलेली रक्कम वापरता येत नाही',
  'FORM OF LIMIT': 'मर्यादेचा प्रकार',
  'One of these three — yours is highlighted': 'या तीनपैकी एक — तुमचा हायलाइट केला आहे',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'रिव्ह्यू नूतनीकरण होईपर्यंत ही मर्यादा स्थगित आहे — सध्या खरेदी cash & carry आहे',
  'DATA PREPARED AT': 'हिशोबाची वेळ',
  'Figures up to this time · later purchases and payments are not in it':
    'या वेळेपर्यंतचे आकडे · नंतरची खरेदी आणि पेमेंट त्यात नाहीत',
  '{0} day ago': '{0} दिवसापूर्वी',
  '{0} days ago': '{0} दिवसांपूर्वी',
  '{0}% used': '{0}% वापरले',
  '{0}% left': '{0}% उरले',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'मुदत संपून {0} दिवस झाला — पेमेंट अजून दिसत नसेल',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'मुदत संपून {0} दिवस झाले — पेमेंट अजून दिसत नसेल',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'मुदत संपून किमान {0} दिवस झाला — पेमेंट अजून दिसत नसेल',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'मुदत संपून किमान {0} दिवस झाले — पेमेंट अजून दिसत नसेल',
  'Overdue by {0} day — deposit now': '{0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by {0} days — deposit now': '{0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by at least {0} day — deposit now': 'किमान {0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by at least {0} days — deposit now': 'किमान {0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by {0} day': '{0} दिवस उशीर',
  'Overdue by {0} days': '{0} दिवस उशीर',
  'Due today': 'आज देय',
  'Due tomorrow': 'उद्या देय',
  '{0} days left': '{0} दिवस बाकी',
};
